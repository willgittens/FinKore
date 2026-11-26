// SPDX-License-Identifier: MPL-2.0
/**
 * Maintains a deterministic editorial inbox and isolated local manuscript previews.
 * This developer tool reads sources without changing them. Scan mode writes only
 * the derived inbox and backlog views; review mode writes a new temporary tree, optionally serving
 * it on loopback. Check mode writes nothing. It does not define or execute
 * financial behavior, approve content, contact anyone or publish externally.
 */
import {realpathSync,readFileSync,writeFileSync,mkdirSync,mkdtempSync,readdirSync,copyFileSync,lstatSync,existsSync} from 'node:fs'
import {resolve,join,dirname,relative,isAbsolute,parse} from 'node:path'
import {tmpdir} from 'node:os'
import {pathToFileURL} from 'node:url'
import {readEditorial,EDITORIAL,REGISTRY,serialize,sha256,editorialPath,approvalFingerprint} from './editorial-publications.js'
import {renderArticle,htmlEscape} from './render-editorial.js'
import {shell,buildPortal} from './build-learn-portal.js'
import {readLearnAssetVersion} from './build-learn-assets.js'
import {previewServer} from './preview-learn.js'
const assert=(ok,message)=>{if(!ok)throw new Error(message)}
const ROOT=resolve(import.meta.dirname,'../..')
export const INBOX=EDITORIAL+'/inbox.json'
export function editorialInbox(root=ROOT){
 const registry=readEditorial(root),inventory=JSON.parse(readFileSync(editorialPath(root,'docs/institutional/knowledge-inventory/inventory.json'),'utf8')),projection=JSON.parse(readFileSync(editorialPath(root,'learn/data/portal-content.json'),'utf8'))
 const briefs=inventory.editorial.map(b=>{const id=b.id,body=serialize(b);return {id:'ED-'+id,source_id:id,source_path:'docs/institutional/knowledge-inventory/inventory.json',title:b.title??b.working_title??id,source_fingerprint:sha256(body),reason:'Existing curated editorial opportunity; not a new research finding.',evidence_readiness:b.evidence_readiness??'Retain M02 source assessment',publication_readiness:b.publication_readiness??'Human selection required',publication_ids:registry.publications.filter(p=>p.opportunities.includes(id)).map(p=>p.id),priority:b.priority??'unassessed',review_status:'triage_required',additional_investigation:b.next_action??b.additional_investigation??'Recheck current source scope and channel permissions.'}})
 const sources=projection.sources.map(s=>({id:'ED-SOURCE-'+s.id,source_id:s.id,source_path:s.source_path,title:s.title,source_fingerprint:sha256(serialize(s)),reason:'Saved public source changed or entered selection; an editor decides whether it merits a publication.',evidence_readiness:s.status,publication_readiness:'not_approved',publication_ids:registry.publications.filter(p=>p.sources.some(r=>r.source_id===s.id||r.source_id===s.record_id)).map(p=>p.id),priority:'unassessed',review_status:'triage_required',additional_investigation:'Check source context, rights, original authorship and existing opportunities before drafting.'}))
 const candidates=[...briefs,...sources].sort((a,b)=>a.id.localeCompare(b.id,'en'));assert(new Set(candidates.map(c=>c.id)).size===candidates.length,'Duplicate editorial candidate')
 return {schema_version:'1.0.0',description:'Derived attention queue. A new or changed fingerprint is a request for editorial triage, never approval or an automatically written article.',candidates}
}
export function backlogView(root=ROOT){
 const b=JSON.parse(readFileSync(editorialPath(root,EDITORIAL+'/backlog.json'),'utf8'))
 return '# Editorial backlog\n\nGenerated from `backlog.json`; edit that canonical planning file. Public builds do not read either planning view.\n\n'+b.basis+'\n\n'+b.cadence+'\n\n| Opportunity | Publication drafts | Relative window / hold | Evidence readiness | Next dependency |\n| --- | --- | --- | --- | --- |\n'+b.entries.map(e=>`| ${e.opportunity_id} — ${e.title} | ${e.publication_ids.join(', ')||'No article yet'} | ${e.window} | ${e.evidence_readiness} | ${e.dependencies} |`).join('\n')+'\n'
}
export function syncInbox(root=ROOT,{check=false}={}){
 const outputs=new Map([[INBOX,serialize(editorialInbox(root))],[EDITORIAL+'/backlog.md',backlogView(root)]])
 const rows=[...outputs].map(([path,value])=>{const file=editorialPath(root,path,{missing:true});return {path,file,value,old:existsSync(file)?readFileSync(file,'utf8'):null}})
 let changed=false
 if(check){for(const row of rows)assert(row.value===row.old,'Editorial inbox/backlog is stale; inspect source changes, then run npm run editorial:scan')}
 else for(const row of rows)if(row.value!==row.old){writeFileSync(row.file,row.value);changed=true}

 return {changed}
}
function copyPublic(root,dest){
 function walk(source,target){assert(!lstatSync(source).isSymbolicLink(),'Preview does not follow symlinks');if(lstatSync(source).isDirectory()){mkdirSync(target,{recursive:true});for(const name of readdirSync(source))walk(join(source,name),join(target,name))}else copyFileSync(source,target)}
 walk(editorialPath(root,'learn'),dest)
}
function social(root,p){
 let svg=readFileSync(editorialPath(root,EDITORIAL+'/assets/social-preview.svg'),'utf8')
 const words=p.title.split(/\s+/),lines=[''];for(const word of words){if((lines.at(-1)+' '+word).trim().length>30&&lines.length<3)lines.push(word);else lines[lines.length-1]=(lines.at(-1)+' '+word).trim()}
 const tokens={TITLE:p.title,TYPE:p.type.replaceAll('_',' '),IDENTIFIER:p.id,STATUS:'Draft — approval pending',LINE_1:lines[0]??'',LINE_2:lines[1]??'',LINE_3:lines[2]??'',LOGO_DATA_URL:'data:image/png;base64,'+readFileSync(editorialPath(root,'learn/img/Finkore-Logo.png')).toString('base64'),FONT_DATA_URL:'data:font/woff2;base64,'+readFileSync(editorialPath(root,'learn/fonts/aspekta-variable.woff2')).toString('base64')}
 for(const [key,value]of Object.entries(tokens))svg=svg.replaceAll('{{'+key+'}}',htmlEscape(value));assert(!svg.includes('{{'),'Unfilled social preview token');return svg
}
export function reviewTree(root=ROOT,{directory}={}){
 const registry=readEditorial(root,{verifySources:true,review:true}),dest=directory?resolve(directory):mkdtempSync(join(tmpdir(),'finkore-editorial-review-')),base=resolve(root)
 const rel=relative(realpathSync(base),dest);assert(isAbsolute(dest)&&(rel==='..'||rel.startsWith('../')),'Review output must stay outside the repository')
 let parent=parse(dest).root;for(const part of dest.slice(parent.length).split('/').filter(Boolean)){parent=resolve(parent,part);try{assert(!lstatSync(parent).isSymbolicLink(),'Review destination cannot contain a symlink')}catch(error){if(error.code==='ENOENT')break;throw error}}
 buildPortal(root,{check:true}) // Refuse stale public HTML or indexes before copying a preview.
 if(directory){assert(!existsSync(dest),'Explicit review directory already exists');mkdirSync(dest,{recursive:true})}
 copyPublic(root,dest)
 const review=registry.publications.filter(p=>p.visibility==='review'&&p.format==='article'),available=registry.publications.filter(p=>p.visibility!=='restricted'),version=readLearnAssetVersion(root)
 function page(p,body){return shell({path:'learn/'+p.href,title:p.title,description:p.summary,kind:'article'},body,version).replace(/<link rel="canonical"[^>]+\/>/,'').replace(/<meta property="og:url"[^>]+\/>/,'').replace('</head>','<meta name="robots" content="noindex,nofollow" /></head>')}
 for(const p of review){const rendered=renderArticle(root,p,available,{review:true});writeFileSync(join(dest,p.href),page(p,rendered.body));mkdirSync(join(dest,'img/editorial'),{recursive:true});writeFileSync(join(dest,'img/editorial',p.id+'.svg'),social(root,p))}
 const rows=review.map(p=>`<li><a href="${htmlEscape(p.href)}">${htmlEscape(p.id)} — ${htmlEscape(p.title)}</a><p>${htmlEscape(p.status)} · Permission: ${htmlEscape(p.permission)}. <a href="img/editorial/${p.id}.svg">Social cover draft</a></p></li>`).join('')
 const home={href:'index.html',title:'Manuscripts for founder review',summary:'Private local review only; these drafts are excluded from the deployable public site.'}
 writeFileSync(join(dest,'index.html'),page(home,`<header class="container portal-opening"><p class="eyebrow">Development-only review</p><h1>Manuscripts for founder review</h1><p class="portal-lead">These ${review.length} drafts are outside the deployable site. No publication or external distribution is authorized.</p></header><section class="container section prose"><ol>${rows}</ol><p>Supporting public readers are copied for navigation. No editorial inbox, backlog, distribution package or restricted manuscript is served.</p></section>`))
 writeFileSync(join(dest,'robots.txt'),'User-agent: *\nDisallow: /\n')
 return {directory:dest,drafts:review.length}
}
export function checkEditorial(root=ROOT){
 const registry=readEditorial(root,{verifySources:true,review:true});syncInbox(root,{check:true})
 const opportunities=new Set(JSON.parse(readFileSync(editorialPath(root,'docs/institutional/knowledge-inventory/inventory.json'),'utf8')).editorial.map(e=>e.id));for(const p of registry.publications)for(const id of p.opportunities)assert(opportunities.has(id),'Unknown editorial opportunity reference')
 const backlog=JSON.parse(readFileSync(editorialPath(root,EDITORIAL+'/backlog.json'),'utf8')),ids=new Set(registry.publications.map(p=>p.id));assert(backlog.horizon_weeks>=8&&backlog.horizon_weeks<=12,'Invalid planning horizon')
 for(const row of backlog.entries)for(const id of row.publication_ids)assert(ids.has(id),'Unknown publication in editorial backlog')
 return {publications:registry.publications.length,public:registry.publications.filter(p=>p.visibility==='public').length,drafts:registry.publications.filter(p=>p.visibility==='review').length}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){try{
 const args=process.argv.slice(2),modes=['--check','--scan','--review','--serve','--fingerprint'],mode=args[0];assert(modes.includes(mode),'Choose --check, --scan, --review, --serve or --fingerprint')
 if(mode==='--check'){assert(args.length===1,'Unexpected editorial check arguments');console.log('Editorial checked:',JSON.stringify(checkEditorial()),'No approval or publication performed.')}
 else if(mode==='--scan'){assert(args.length===1,'Unexpected scan arguments');console.log('Editorial inbox:',JSON.stringify(syncInbox()),'Candidates require human triage.')}
 else if(mode==='--fingerprint'){assert(args.length===2,'Supply one publication ID');const p=readEditorial().publications.find(p=>p.id===args[1]);assert(p?.format==='article','Unknown manuscript');console.log(p.id,approvalFingerprint(p,p.status==='withdrawn'?'':readFileSync(editorialPath(ROOT,p.body),'utf8')),'Review fingerprint only; this grants no approval.')}
 else {assert(args.length===1,'Unexpected review arguments');const result=reviewTree();console.log('Local review tree:',result.directory,'Drafts:',result.drafts);if(mode==='--serve'){const port=Number(process.env.FINKORE_EDITORIAL_PORT??8766);assert(Number.isInteger(port)&&port>=1024&&port<=65535,'Invalid review port');previewServer(result.directory).listen(port,'127.0.0.1',()=>console.log(`FinKore draft review: http://127.0.0.1:${port}/`))}}
 }catch(error){console.error('Editorial failed:',error.message);process.exitCode=1}}

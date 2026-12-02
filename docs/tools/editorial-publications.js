// SPDX-License-Identifier: MPL-2.0
/**
 * Validates editorial metadata and prepares an explicit public publication view.
 * This developer tool reads repository sources without changing them, writes
 * nothing, and does not define or execute financial behavior. Approval receipts
 * record accountable decisions; this tool cannot grant human or participant consent.
 */
import {readFileSync,readdirSync,realpathSync,lstatSync,existsSync} from 'node:fs'
import {resolve,dirname,isAbsolute,relative} from 'node:path'
import {createHash} from 'node:crypto'
import Ajv from 'ajv'
import {APPLIED_PUBLICATIONS} from './learn-portal-pages.js'
import {LEARN_PAGES,renderLearnMarkdown} from './build-learn-pages.js'
import {markdownAnchors} from './check-doc-links.js'
export const EDITORIAL='docs/institutional/editorial'
export const REGISTRY=EDITORIAL+'/publications.json'
export const SCHEMA=EDITORIAL+'/publication.schema.json'
export const PUBLIC_STATES=new Set(['approved','published','corrected','superseded','withdrawn'])
const assert=(ok,message)=>{if(!ok)throw new Error(message)}
export const ordered=x=>Array.isArray(x)?x.map(ordered):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,ordered(x[k])])):x
export const serialize=x=>JSON.stringify(ordered(x),null,2)+'\n'
export const sha256=x=>createHash('sha256').update(x).digest('hex')
export function editorialPath(root,path,{missing=false}={}){
 assert(typeof path==='string'&&path&&!isAbsolute(path)&&!path.includes('\\')&&!path.split('/').some(p=>['','.','..'].includes(p)),`Invalid editorial path: ${path}`)
 const base=realpathSync(root);let current=base
 for(const part of path.split('/')){current=resolve(current,part);try{assert(!lstatSync(current).isSymbolicLink(),`Editorial symlink is unsupported: ${path}`)}catch(error){if(missing&&error.code==='ENOENT')return resolve(base,path);throw error}}
 const rel=relative(base,realpathSync(current));assert(rel!=='..'&&!rel.startsWith('../')&&!isAbsolute(rel),'Editorial path escapes repository');return current
}
const read=(root,path)=>readFileSync(editorialPath(root,path),'utf8')
export function validDate(value){return value===null||typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value}
const unique=(rows,label)=>assert(new Set(rows).size===rows.length,`Duplicate ${label}`)
export const TRANSITIONS={candidate:['draft','archived'],draft:['under_review','archived'],under_review:['changes_required','awaiting_permission','awaiting_founder_approval'],changes_required:['draft'],awaiting_permission:['under_review','archived'],awaiting_founder_approval:['approved','changes_required'],approved:['published','under_review','withdrawn'],published:['corrected','superseded','withdrawn'],corrected:['corrected','superseded','withdrawn'],superseded:['withdrawn'],withdrawn:['archived'],archived:[]}
export function validateTransition(from,to){assert(TRANSITIONS[from]?.includes(to),`Invalid editorial transition: ${from} -> ${to}`);return true}
export function approvalFingerprint(publication,body){
 const fields=['id','title','summary','href','type','topics','audiences','language','authors','credits','ai_assistance','body','permission','evidence_status','sources','related','corrections','superseded_by','external_sources','release']
 return sha256(serialize(Object.fromEntries(fields.map(k=>[k,publication[k]])))+sha256(body))
}
export function verifySource(root,source){
 const body=read(root,source.path)
 assert(sha256(body)===source.sha256,`Editorial source changed: ${source.path}; review the dependent publication, never silently renew approval`)
 if(source.source_id)assert(body.includes(source.source_id),`Missing source identity ${source.source_id} in ${source.path}`)
 if(source.fragment)assert(source.path.endsWith('.md')&&markdownAnchors(editorialPath(root,source.path)).has(source.fragment),`Missing source fragment ${source.path}#${source.fragment}`)
 return body
}
const markdownAnchorsForHeading=line=>line.replace(/^#+\s+/,'').toLowerCase().replace(/[`*_~]/g,'').replace(/[^\p{L}\p{N}\s_-]/gu,'').replace(/\s+/g,'-')
function approvalReference(root,p){
 const [path,fragment,...extra]=p.approval.reference.split('#')
 assert(!extra.length&&fragment&&path==='docs/institutional/decision-log.md','Approval must reference the institutional decision record')
 assert(markdownAnchors(editorialPath(root,path)).has(fragment),'Approval reference does not resolve')
 if(['article','release'].includes(p.format)){const log=read(root,path),lines=log.split('\n');const index=lines.findIndex(line=>/^#{1,6} /.test(line)&&markdownAnchorsForHeading(line)===fragment);assert(index>=0,'Publication approval section is unavailable');const level=lines[index].match(/^#+/)[0].length;let end=index+1;while(end<lines.length&&!new RegExp(`^#{1,${level}} `).test(lines[end]))end++;const receipt=lines.slice(index,end).join('\n');assert(receipt.includes(p.id)&&p.approval.fingerprint&&receipt.includes(p.approval.fingerprint),'Publication approval receipt does not bind its identity and fingerprint')}
}
export function canonicalRelease(root,version){
 const path='docs/releases/README.md',source=read(root,path)
 const releases=[...source.matchAll(/^## (FinKore Core (\d+\.\d+\.\d+)) — (\d{4}-\d{2}-\d{2})$/gm)]
 const current=read(root,'spec/README.md').match(/\*\*FinKore Core (\d+\.\d+\.\d+) stable\.\*\*/)?.[1]
 assert(releases.length&&current&&releases[0][2]===current,'Latest dated release differs from the declared stable Core version')
 const matches=releases.filter(m=>m[2]===(version??current));assert(matches.length===1,'Release must identify exactly one canonical dated release')
 const m=matches[0],rest=source.slice(m.index+m[0].length),body=rest.split(/^## /m)[0].trim()
 const heading=renderLearnMarkdown(source,path).headings.find(h=>h.title===m[1]+' — '+m[3])
 assert(validDate(m[3])&&heading&&body,'Canonical release date, body or anchor is unavailable')
 return {version:m[2],title:m[1],date:m[3],href:'releases.html#'+heading.id,body,summary:body.split(/\n\s*\n/)[0].replace(/\s+/g,' '),fragment:heading.id}
}
function verifyRelease(root,p){
 assert(!EXISTING_READERS[p.id],'Original reader identities cannot become release records')
 const event=p.release
 assert(event&&p.body===null&&p.type==='project_update'&&p.status==='published'&&p.visibility==='public'&&p.permission==='existing_public_scope','Release discovery requires a published release event, never an article or date alone')
 const release=canonicalRelease(root,event.tag)
 assert(p.legacy_id==='core-'+release.version&&p.title===release.title&&p.summary===release.summary&&p.href===release.href&&p.publication_date===release.date&&p.revision_date===null,'Release identity, summary, route or date differs from the canonical release')
 assert(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(event.published_at)&&Number.isFinite(Date.parse(event.published_at))&&new Date(event.published_at).toISOString().replace('.000Z','Z')===event.published_at&&event.published_at.slice(0,10)===release.date,'Release event timestamp differs from the canonical publication date')
 assert(event.reference==='https://github.com/willgittens/FinKore/releases/tag/'+release.version,'Release event must reference the official versioned release')
 assert(p.authors.length===1&&p.authors[0].name==='FinKore'&&p.sources.length===1&&p.sources[0].path==='docs/releases/README.md'&&p.sources[0].fragment===release.fragment,'Release attribution or canonical source differs')
 verifySource(root,p.sources[0])
 assert(p.approval.fingerprint===approvalFingerprint(p,release.body),'Release event approval is stale or missing')
}
const EXISTING_READERS={
 'PUB-0001':['CE-FINDING-0001','finding-allocation.html','code_comparison','learn/data/portal-content.json','FinKore'],
 'PUB-0002':['MAP-0001','finding-precision.html','academic_insight','learn/data/portal-content.json','FinKore'],
 'PUB-0003':['MAP-0035','finding-freshness.html','academic_insight','learn/data/portal-content.json','FinKore'],
 'PUB-0004':['core-2.0.5',null,'project_update','docs/releases/README.md','FinKore'],
 'PUB-0005':['existing-legacy-001-elaine-richardson','legacy-001-elaine-richardson.html','legacy_interview','experts/legacy/interviews/001-elaine-richardson.md','Elaine Richardson'],
 'PUB-0006':['existing-legacy-002-otilia-borges','legacy-002-otilia-borges.html','legacy_interview','experts/legacy/interviews/002-otilia-borges.md','Otilia Borges'],
 'PUB-0007':['existing-review-001-vandeir-silva','review-001-vandeir-silva.html','expert_perspective','experts/reviews/reports/001-vandeir-silva.md','Vandeir Silva'],
 'PUB-0008':['existing-founder-cases','founder-cases.html','technical_case_study','docs/institutional/founder/case-studies.md','FinKore'],
}
function verifyExistingReader(root,p){
 const known=EXISTING_READERS[p.id]
 assert(known&&p.legacy_id===known[0]&&(!known[1]||p.href===known[1])&&p.type===known[2]&&p.sources.length===1&&p.sources[0].path===known[3]&&p.authors.length===1&&p.authors[0].name===known[4],'Unregistered existing reader identity, route, type, source or authorship')
 assert(['approved','published'].includes(p.status)&&p.visibility==='public'&&p.permission==='existing_public_scope','Existing reader changes require its owning renderer and approval; article correction/withdrawal is unsupported here')
 if(['PUB-0001','PUB-0002','PUB-0003'].includes(p.id)){const source=JSON.parse(read(root,'docs/institutional/website/selection.json')).findings.find(f=>f.id===p.legacy_id);assert(source&&source.path===p.href&&source.title===p.title,'Existing finding metadata differs from its accepted selection')}
 else if(p.id==='PUB-0004'){const release=canonicalRelease(root,'2.0.5');assert(p.title===release.title&&p.publication_date===release.date&&p.href===release.href,'Existing release identity, route or date differs from the published record')}
 else {const page=LEARN_PAGES.find(page=>page.output==='learn/'+p.href);assert(page&&p.title===page.title,'Existing reader title differs from canonical registered metadata')}
}
export function validatePublicEditorialSources(root=process.cwd()){
 const rows=publicEditorial(root).publications
 for(const p of rows.filter(p=>p.format==='article'&&p.status!=='withdrawn'))for(const source of p.sources)verifySource(root,source)
 return {articles:rows.filter(p=>p.format==='article').length}
}
export function readEditorial(root=process.cwd(),{verifySources=false,review=false}={}){
 const registry=JSON.parse(read(root,REGISTRY)),schema=JSON.parse(read(root,SCHEMA)),validate=new Ajv({allErrors:true,strict:true}).compile(schema)
 assert(validate(registry),'Publication schema failed: '+JSON.stringify(validate.errors))
 const topics=new Set(registry.topics.map(t=>t.id)),ids=new Set(registry.publications.map(p=>p.id))
 unique([...registry.topics.map(t=>t.id)],'topic identities');unique(registry.publications.map(p=>p.id),'publication identifiers');unique(registry.publications.map(p=>p.href),'publication routes')
 for(const p of registry.publications){
  assert(/^[a-z0-9][a-z0-9-]*\.html(?:#[a-z0-9-]+)?$/.test(p.href),'Invalid publication route')
  assert(p.topics.length&&p.topics.every(t=>topics.has(t)),'Unknown or missing publication topic');unique(p.topics,'publication topics')
  assert(p.audiences.length&&p.sources.length,'Publication lacks audience or sources')
  assert(validDate(p.publication_date)&&validDate(p.revision_date)&&validDate(p.approval.date)&&validDate(p.review.date),'Invalid publication date')
  assert(!p.revision_date||p.publication_date&&p.revision_date>=p.publication_date,'Revision precedes publication or lacks original date')
  for(const relation of p.related)assert(ids.has(relation.id)&&relation.id!==p.id,'Dangling or self publication relationship')
  unique(p.related.map(r=>r.id+':'+r.type),'publication relationships')
  if(p.superseded_by)assert(ids.has(p.superseded_by)&&p.superseded_by!==p.id,'Invalid superseding publication')
  if(p.status==='superseded')assert(p.superseded_by,'Superseded publication lacks successor')
  if(['corrected','withdrawn','superseded'].includes(p.status))assert(p.corrections.length,'Material publication change lacks a visible notice')
  for(const c of p.corrections)assert(validDate(c.date),'Invalid correction date')
  let prior
  for(const h of p.history){validateTransition(h.from,h.to);assert(!prior||h.from===prior.to&&h.date>=prior.date,'Discontinuous editorial history');assert(validDate(h.date),'Invalid transition date');if(['approved','published','corrected','withdrawn','superseded'].includes(h.to))assert(!/\bAI\b|assistant|automation/i.test(h.by),'AI cannot authorize a publication transition');prior=h}
  if(prior)assert(prior.to===p.status,'History and current editorial status disagree')
  for(const s of p.sources)assert(/^(?:docs|spec|conformance|agentic|experts|learn)\/[a-zA-Z0-9_./-]+$/.test(s.path)&&!s.path.split('/').includes('..'),'Invalid canonical source reference')
  if(p.format==='article'){
   const applied=APPLIED_PUBLICATIONS[p.id]
   const registered=applied?p.body===applied.body&&p.href===applied.href&&p.type==='engineering_deep_dive':p.body===`${EDITORIAL}/articles/${p.id}.md`&&/^article-[a-z0-9-]+\.html$/.test(p.href)
   assert(!EXISTING_READERS[p.id]&&p.legacy_id===null&&registered,'Article body/route is not explicitly registered')
  }
  else if(p.format==='release')verifyRelease(root,p)
  else {assert(p.body===null&&p.legacy_id,'Existing reader lacks preserved identity');verifyExistingReader(root,p)}
  assert(p.format==='release'||!Object.hasOwn(p,'release'),'Release event metadata belongs only to release records')
  assert(p.permission!=='restricted'||p.visibility==='restricted','Restricted permission requires restricted visibility')
  if(p.format==='article'&&p.publication_date)assert(['published','corrected','superseded','withdrawn'].includes(p.status)&&p.history.some(h=>h.to==='published'&&h.date===p.publication_date),'Article publication date lacks an actual recorded publication event')
  const visible=p.visibility==='public'
  if(visible){
   assert(PUBLIC_STATES.has(p.status),'Draft publication requested public visibility')
   assert(['cleared','existing_public_scope'].includes(p.permission),'Public publication lacks source permission')
   assert(p.approval.state==='recorded'&&p.approval.by&&!/\bAI\b|assistant|automation/i.test(p.approval.by)&&p.approval.date&&p.approval.reference,'Public publication lacks human approval')
   approvalReference(root,p)
   if(p.format==='article')assert(p.approval.fingerprint===approvalFingerprint(p,p.status==='withdrawn'?'':read(root,p.body)),'Public article approval is stale or missing')
   if(p.status==='published')assert(p.publication_date,'Published article lacks a recorded original date')
  }
  if(verifySources&&p.visibility!=='restricted'&&p.status!=='withdrawn')for(const source of p.sources)verifySource(root,source)
  if(review&&p.format==='article'&&p.visibility!=='restricted'&&p.status!=='withdrawn')read(root,p.body)
 }
 const latest=canonicalRelease(root)
 assert(registry.publications.some(p=>p.legacy_id==='core-'+latest.version&&p.visibility==='public'&&p.publication_date===latest.date&&['published','approved'].includes(p.status)),'Current published Core release is missing from editorial discovery')
 return registry
}
export function publicEditorial(root=process.cwd()){
 const registry=readEditorial(root)
 const rows=registry.publications.filter(p=>p.visibility==='public'&&PUBLIC_STATES.has(p.status)),ids=new Set(rows.map(p=>p.id))
 for(const p of rows)if(p.superseded_by)assert(ids.has(p.superseded_by),'Public successor is not available')
 return {topics:registry.topics,publications:rows.map(p=>({...p,related:p.related.filter(r=>ids.has(r.id))}))}
}
export function editorialRoutes(root=process.cwd()){
 const data=publicEditorial(root),topics=new Set(data.publications.flatMap(p=>p.topics))
 return [...data.publications.map(p=>'learn/'+p.href.split('#')[0]),...data.topics.filter(t=>topics.has(t.id)).map(t=>'learn/topic-'+t.id+'.html')]
}
export function rejectStaleEditorialOutputs(root,expected){
 const expectedNames=new Set(expected.map(p=>p.replace(/^learn\//,'')))
 for(const name of readdirSync(resolve(root,'learn')))if(/^(?:article-|applied-|topic-).+\.html$/.test(name))assert(expectedNames.has(name),`Unregistered editorial output: learn/${name}; preserve a withdrawal notice or review local removal`)
}
export function publicPublication(p,{sourceAuthors=[],readingMinutes=null}={}){
 return {id:p.legacy_id??p.id,publication_id:p.id,title:p.title,href:p.href,category:p.type==='project_update'?'project_release':p.type==='code_comparison'?'implementation_comparison':p.type==='academic_insight'?'research_finding':p.type,source_authors:sourceAuthors,editorial_attribution:p.authors.map(a=>a.name+' — '+a.role).join('; '),publication_date:p.publication_date,source_path:p.sources[0].path,review_status:p.evidence_status,topic:p.topics[0],topics:p.topics,summary:p.summary,authors:p.authors,credits:p.credits,ai_assistance:p.ai_assistance,revision_date:p.revision_date,reading_minutes:readingMinutes,status:p.status,permission:p.permission,related:p.related,corrections:p.corrections,superseded_by:p.superseded_by,language:p.language}
}
export function publicationFeed(publications){
 const xml=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;')
 const dated=publications.filter(p=>p.publication_date&&p.status!=='withdrawn').sort((a,b)=>b.publication_date.localeCompare(a.publication_date)||a.publication_id.localeCompare(b.publication_id))
 const guids=new Set()
 const items=dated.map(p=>{const guid=p.id.startsWith('core-')?'finkore-'+p.id:'finkore-publication-'+p.publication_id;assert(!guids.has(guid),'Duplicate publication feed identifier');guids.add(guid);return `<item><title>${xml(p.title)}</title><link>https://finkore.dev/${xml(p.href)}</link><guid isPermaLink="false">${xml(guid)}</guid><description>${xml(p.summary)} Recorded publication date: ${xml(p.publication_date)}.${p.revision_date?' Revised: '+xml(p.revision_date)+'.':''}${['corrected','superseded'].includes(p.status)?' Status: '+xml(p.status)+'. '+p.corrections.map(c=>xml(c.date+' — '+c.summary)).join(' '):''}</description>${p.authors.map(a=>`<dc:creator>${xml(a.name)}</dc:creator>`).join('')}${p.topics.map(t=>`<category>${xml(t)}</category>`).join('')}</item>`}).join('')
 return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>FinKore publications</title><link>https://finkore.dev/publications.html</link><description>Dated public publications; approval, source scope and publication remain distinct. Date-only records do not imply a time of day.</description><language>en</language>${items}</channel></rss>\n`
}

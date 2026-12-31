// SPDX-License-Identifier: MPL-2.0
// Tests explicit publication, rendering, containment and browser-local search
// metadata in disposable fixtures; no financial behavior is defined or executed.
import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {cpSync,mkdirSync,mkdtempSync,readFileSync,writeFileSync,rmSync,symlinkSync,existsSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import vm from 'node:vm'
import {buildPortal,createPublicProjection,validateProjection,contained,PROJECTION,SELECTION,appliedReading,eligibleQuestionReading,shell} from '../build-learn-portal.js'
import {renderHome} from '../learn-home.js'
import {LEARN_PAGES,renderLearnMarkdown,renderLearnPage} from '../build-learn-pages.js'
import {parseCoreDoc,renderReader} from '../build-learn-coredoc.js'
import {readLearnAssetVersion} from '../build-learn-assets.js'
import {PORTAL_PAGES,eligibleInvestigations} from '../learn-portal-pages.js'
import {previewServer} from '../preview-learn.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
const ROOT=resolve(import.meta.dirname,'../../..')
const read=(root,path)=>readFileSync(join(root,path),'utf8'),json=(root,path)=>JSON.parse(read(root,path))
function fixture(t){const root=mkdtempSync(join(tmpdir(),'finkore-portal-'));t.after(()=>rmSync(root,{recursive:true,force:true}));for(const path of ['README.md','docs','spec','conformance','agentic','learn'])cpSync(join(ROOT,path),join(root,path),{recursive:true});return root}
function mutate(root,path,fn){const data=json(root,path);fn(data);writeFileSync(join(root,path),JSON.stringify(data))}
test('complete public projection excludes review reuse and preserves selected historical code interpretation',()=>{
 const result=createPublicProjection(ROOT),source=result.sources.find(s=>s.id==='CE-FINDING-0001')
 assert.equal(result.sources.some(s=>s.kind==='review'),false)
 const rule=json(ROOT,source.source_path),historical=rule.historical_publications.find(p=>p.id===source.id),current=rule.evidence.find(p=>p.id===source.id)
 assert.deepEqual(source.paragraphs,historical.explanation)
 assert.notDeepEqual(source.paragraphs,current.explanation)
 assert.equal(source.execution_status,'not_executed')
 assert.equal(result.projects.some(p=>Object.hasOwn(p,'github_id')),false)
})
test('normal rendering is deterministic and works without optional research/code catalogs',t=>{
 const root=fixture(t);assert.equal(existsSync(join(root,'experts')),false)
 const a=buildPortal(root),b=buildPortal(root);assert.deepEqual(b.changed,[]);buildPortal(root,{check:true})
 assert.equal(a.outputs.get('learn/founder.html').includes('Selected content'),false)
 for(const page of PORTAL_PAGES){const html=a.outputs.get(page.path);assert.equal((html.match(/<h1\b/g)??[]).length,1,page.path);const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,page.path)}
})
test('internal readers and the editorial archive each reuse their global footer',()=>{
 const version=readLearnAssetVersion(ROOT)
 const footer=html=>{
  const matches=[...html.matchAll(/<footer class="site-footer">[\s\S]*?<\/footer>/g)]
  assert.equal(matches.length,1)
  return matches[0][0]
 }
 const internalPage=PORTAL_PAGES.find(p=>p.kind==='academic')
 const expected=footer(shell(internalPage,'',version))
 assert.deepEqual([...expected.matchAll(/<a href="([^"]+)"/g)].map(m=>m[1]),[
  'index.html','methodology.html','governance.html','roadmap.html','transparency.html',
  'contributing.html','releases.html','licensing.html','privacy.html'
 ])
 const archive=LEARN_PAGES.find(p=>p.presentation==='legacy-archive')
 const rendered=renderLearnPage(archive,read(ROOT,archive.source),version)
 const edition=html=>html.match(/<footer class="edition-footer">[\s\S]*?<\/footer>/g)
 assert.equal(edition(rendered).length,1)
 for(const html of [expected,edition(rendered)[0]]){
  assert.match(html,/<img [^>]+loading="lazy"/)
  assert.match(html,/<p>FinKore 3\.0 · Core 2\.1\.0 stable<\/p>/)
  assert.doesNotMatch(html,/Unreleased/i)
  assert.match(html,/Maintained by <strong>Will Gittens<\/strong>/)
  for(const name of ['Governance','Roadmap'])assert.ok(html.includes('href="'+name.toLowerCase()+'.html">'+name+'</a>'))
 }
 assert.deepEqual(edition(rendered),edition(read(ROOT,'learn/index.html')))
 assert.deepEqual(edition(read(ROOT,'learn/core.html')),edition(rendered))
 const document=LEARN_PAGES.find(p=>p.output==='learn/where-to-start.html')
 assert.equal(footer(renderLearnPage(document,read(ROOT,document.source),version)),expected)
 const core=edition(renderReader(parseCoreDoc(read(ROOT,'docs/coreDoc/core-doc.md')),version))
 assert.deepEqual(core,edition(rendered))
})
test('Home follows the editorial order, preserves deep links and renders the two illustrative transfer scenarios',t=>{
 const root=fixture(t),html=buildPortal(root).outputs.get('learn/index.html')
 const order=['featured-investigations','hero-title','concept-video','financial-questions','home-legacy','architecture-entry','founder']
 const positions=order.map(id=>html.indexOf('id="'+id+'"'))
 assert.ok(positions.every((position,index)=>position>(positions[index-1]??-1)))
 assert.match(html,/<h1 id="hero-title">What happens when you <span>transfer €7\?<\/span><\/h1>/)
 assert.match(html,/src="img\/home\/transfer.webp"[^>]+fetchpriority="high"/)
 const teaser=html.match(/<section id="concept-video"[\s\S]*?<\/section>/)[0]
 assert.equal((teaser.match(/<video\b/g)??[]).length,1)
 assert.match(teaser,/aria-describedby="concept-description"/)
 assert.match(teaser,/<p hidden id="concept-description">[^<]+charged twice[^<]+last cent\?/)
 assert.match(teaser,/<video width="1280" height="720" autoplay muted loop playsinline controls preload="auto"/)
 assert.doesNotMatch(teaser,/<video[^>]*\ssrc=/)
 assert.equal((teaser.match(/<source\b/g)??[]).length,1)
 const asset=path=>{
  const hash=createHash('sha256').update(readFileSync(join(root,'learn',path))).digest('hex')
  return path+'?v='+hash.slice(0,12)
 }
 const video=asset('img/FinkoreConcept.mp4')
 assert.ok(teaser.includes('data-poster="'+asset('img/home/concept.webp')+'"'))
 assert.ok(teaser.includes('<source src="'+video+'" type="video/mp4" media="not all and (scripting: enabled)"'))
 assert.ok(teaser.includes('<a href="'+video+'">'))
 assert.equal((html.match(/width="768" height="512"/g)??[]).length,3)
 assert.equal((html.match(/width="384" height="256"/g)??[]).length,5)
 assert.match(html,/srcset="img\/home\/transfer-384.webp 384w, img\/home\/transfer.webp 768w"/)
 assert.match(html,/href="css\/home.css\?v=/)
 for(const path of ['code-evidence.html','academic.html','legacy.html#interviews','reviews.html','finding-allocation.html','architecture.html','coredoc.html','conformance.html'])assert.ok(html.includes('href="'+path+'"'),path)
 for(const id of ['core-explorer','prompt-library','prompt-library-title','prompt-core','prompt-investigations','prompt-rules','prompt-contribute'])assert.ok(html.includes('id="'+id+'"'))
 assert.equal((html.match(/class="prompt-category"/g)||[]).length,4)
 assert.equal((html.match(/class="prompt-copy"/g)||[]).length,4)
 assert.match(html,/FinKore Core 2\.1\.0 stable/)
 const section=html.match(/<section class="policy"[\s\S]*?<\/section>/)[0]
 assert.doesNotMatch(section,/<pre|<code|<form|<input|<select|approval-flow/)
 assert.equal((html.match(/<script /g)??[]).length,3)
 assert.ok(html.includes('<script src="js/header.js" defer></script>'))
 assert.match(section,/Should this transfer pass your test\?/)
 assert.match(section,/What should happen next\?/)
 assert.equal((section.match(/class="answers" [^>]+ hidden>/g)??[]).length,2)
 assert.equal((section.match(/href="article-kofbank-case-study.html"/g)??[]).length,3)
 assert.match(section,/<div class="fallback"><a class="read-on" href="article-kofbank-case-study.html"/)
 const tables=[...section.matchAll(/<table[^>]*>([\s\S]*?)<\/table>/g)].map(m=>m[1].replace(/<[^>]+>|\s/g,''))
 assert.deepEqual(tables,[
  'AccountBeforeChangeAfterAna€30+€7€37Ben€20−€7€13Combinedbalance€50',
  'AccountBeforeChangeAfterAna€30−€7€23Ben€20+€7€27Combinedbalance€50'
 ])
 for(const [href,quote] of [
  ['legacy-001-elaine-richardson.html','I started my career as a developer by blind luck.'],
  ['legacy-002-otilia-borges.html','At just 16 or 17 years old, we were already working with COBOL and Assembler in a major Brazilian bank.']
 ]){
  assert.ok(html.replaceAll(/<\/?span>/g,'').includes('<blockquote cite="'+href+'">“'+quote+'”</blockquote>'))
  assert.ok(read(root,'learn/'+href).includes(quote))
 }
 writeFileSync(join(root,'learn/legacy-001-elaine-richardson.html'),'<p>Changed text</p>')
 assert.throws(()=>buildPortal(root),/Home quotation differs/)
})
test('Evidence owns indexed questions and the approval path keeps technical and contextual destinations',()=>{
 const {outputs}=buildPortal(ROOT,{check:true})
 const evidence=outputs.get('learn/evidence.html')
 const anchors=[...evidence.matchAll(/<li id="([^"]+)"><h3>([^<]+)<\/h3>/g)]
 assert.ok(anchors.some(([,id])=>id==='approval-facts-change'))
 const approval=evidence.match(/id="approval-facts-change"([\s\S]*?)<\/li>/)[1]
 const [rules,context]=approval.split('Professional context and discussion')
 for(const href of ['article-approval-current-effectiveness.html','coredoc.html#core-004-3','spec-approvals-validity.html#approval-validity-003','spec-approvals-decisions.html#approval-decision-003','implementation-guide.html#approval-effectiveness-after-a-fact-change'])assert.ok(rules.includes('href="'+href+'"'),href)
 for(const href of ['review-001-vandeir-silva.html#er-0001-f07','engineering-prompts.html#prompt-approval-changes','https://github.com/willgittens/FinKore/discussions/34','https://github.com/willgittens/FinKore/issues/12'])assert.ok(context.includes('href="'+href+'"'),href)
 const article=outputs.get('learn/article-approval-current-effectiveness.html')
 for(const id of ['approval.validity.stale-revision-not-effective-001','approval.validity.unchanged-relevant-facts-effective-001'])assert.ok(article.includes(id))
 assert.match(article,/href="[^"]+\/conformance\/approvals\/validity.json"/)
 const index=JSON.parse(outputs.get('learn/data/search-index.json')).entries
 const homeRecord=index.find(record=>record.href==='index.html')
 for(const [,id,title] of anchors){
  assert.ok(index.some(record=>record.href==='evidence.html#'+id&&record.title===title))
  assert.ok(!homeRecord.content.includes(title))
 }
})
test('changed mandatory publication input fails before writes and stale outputs remain unchanged in check mode',t=>{
 const root=fixture(t),path='learn/founder.html',before=read(root,path)
 writeFileSync(join(root,'learn/research.md'),read(root,'learn/research.md')+'\nChanged source.\n')
 assert.throws(()=>buildPortal(root),/Public portal input changed/);assert.equal(read(root,path),before)
 writeFileSync(join(root,'learn/research.md'),read(ROOT,'learn/research.md'))
 writeFileSync(join(root,path),before+'tampered');assert.throws(()=>buildPortal(root,{check:true}),/outputs are stale/);assert.equal(read(root,path),before+'tampered')
})
test('independent portal builds reject unaccepted architectural glossary changes before writes',t=>{
 const root=fixture(t),path='docs/institutional/architectural-positioning.md'
 const beforeIndex=read(root,'learn/data/search-index.json'),beforeHome=read(root,'learn/index.html')
 writeFileSync(join(root,path),read(root,path).replace('### Financial Domain Contract Layer','### UNREVIEWED_GLOSSARY_ENTRY'))
 assert.throws(()=>buildPortal(root),/Architecture chapter lacks current exact human acceptance/)
 assert.equal(read(root,'learn/data/search-index.json'),beforeIndex)
 assert.equal(read(root,'learn/index.html'),beforeHome)
})
test('unselected private founder drafts never enter public HTML or search and unaccepted selected biography fails',t=>{
 const root=fixture(t),path='docs/institutional/founder/communication-assets.md'
 writeFileSync(join(root,path),read(root,path)+'\n## BIO-PRIVATE — Not selected\n\nPRIVATE_UNAPPROVED_VALUE\n')
 writeFileSync(join(root,'docs/institutional/founder/private.md'),'# Private\nPRIVATE_UNAPPROVED_VALUE\n')
 const result=buildPortal(root);for(const output of result.outputs.values())assert.doesNotMatch(output,/PRIVATE_UNAPPROVED_VALUE/)
 writeFileSync(join(root,path),read(ROOT,path).replace('**Status: Accepted','**Status: Ready for review'))
 assert.throws(()=>buildPortal(root),/lacks accepted approval/)
})
test('projection rejects unauthorized kinds, unknown private fields, duplicate identities and changed selected code text',t=>{
 const root=fixture(t),original=read(root,PROJECTION)
 for(const change of [p=>{p.sources[0].kind='review'},p=>{p.sources[0].private_notes='PRIVATE'},p=>p.sources.push(p.sources[0]),p=>{p.projects[0].private_contact='PRIVATE'}]){const p=JSON.parse(original);change(p);assert.throws(()=>validateProjection(p),/Restricted|Unexpected|unexpected|Duplicate|Invalid/)}
 mutate(root,PROJECTION,p=>{const s=p.sources.find(s=>s.kind==='code');s.publication.explanation[0]='Changed interpretation';s.paragraphs=s.publication.explanation})
 assert.throws(()=>buildPortal(root),/differs from selected historical/)
})
test('saved public profiles cannot silently change source scope, execution or membership',t=>{
 const root=fixture(t),original=read(root,PROJECTION)
 for(const change of [p=>{p.sources.find(s=>s.kind==='code').commit_sha='b'.repeat(40)},p=>{p.sources.find(s=>s.kind==='code').execution_status='complete'},p=>{p.sources.find(s=>s.kind==='research').reading_extent='full_text_reviewed'},p=>{p.sources.pop()}]){writeFileSync(join(root,PROJECTION),original);mutate(root,PROJECTION,change);assert.throws(()=>buildPortal(root),/differs from|membership/)}
 const invalid=JSON.parse(original);invalid.source_inputs.push({path:'private/notes.md',sha256:'a'.repeat(64)});assert.throws(()=>validateProjection(invalid),/Unexpected public input/)
})
test('zero maintained implementations and unavailable execution/participation stay distinct',t=>{
 const root=fixture(t),html=buildPortal(root).outputs.get('learn/transparency.html')
 assert.match(html,/id="metric-implementations-maintained"><strong>0<\/strong>/)
 assert.match(html,/id="metric-execution-current_financial_cases"><strong>Unavailable · not executed<\/strong>/)
 assert.match(html,/id="metric-institutional-independent_validations"><strong>Unavailable · unavailable<\/strong>/)
 assert.doesNotMatch(html,/growth chart[^<]*<svg/)
})
test('all previous routes and original editorial anchors survive; canonical generated metadata and sitemap agree',t=>{
 const root=fixture(t),result=buildPortal(root),migration=json(root,'docs/institutional/website/url-migration.json')
 const home=result.outputs.get('learn/index.html')
 assert.doesNotMatch(home,/Previously shared reading paths|class="compatibility-links"/)
 assert.match(result.outputs.get('learn/network.html'),/Previously shared reading paths/)
 for(const route of migration.routes){const html=result.outputs.get(route.path)??read(root,route.path);for(const id of route.anchors)assert.ok(html.includes(`id="${id}"`),`${route.path}#${id}`);assert.ok(result.outputs.get('learn/sitemap.xml').includes(route.path==='learn/index.html'?'https://finkore.dev/':`https://finkore.dev/${route.path.split('/').at(-1)}`))}
 for(const page of PORTAL_PAGES){const html=result.outputs.get(page.path);assert.equal((html.match(/rel="canonical"/g)??[]).length,1);assert.match(html,/<meta name="description" content="[^"\n]+"/);assert.equal(hasUnsupportedLearnInteraction(page.path,html),false,page.path)}
})
test('search covers later catalog records and academic findings with their actual collection',t=>{
 const root=fixture(t),result=buildPortal(root),index=JSON.parse(result.outputs.get('learn/data/search-index.json')).entries,projection=json(root,PROJECTION)
 for(const p of projection.projects)assert.ok(index.some(e=>e.title.includes(p.name)&&e.collection==='Code Evidence'))
 for(const s of projection.sources.filter(s=>s.kind==='research'))assert.ok(index.some(e=>e.href===s.href&&e.collection==='Academic Research'))
 assert.equal(index.find(e=>e.href==='finding-precision.html').collection,'Academic Research')
 for(const path of ['agentic.html','conformance.html'])assert.equal(index.find(e=>e.href===path).collection,'Core')
})
test('search metadata separates defining identifiers, declared metadata and public body content',t=>{
 const root=fixture(t),result=buildPortal(root),index=JSON.parse(result.outputs.get('learn/data/search-index.json'))
 assert.equal(index.schema_version,'1.1.0')
 const negative=json(root,'docs/tools/test/fixtures/release-content-negative.json')
 const retiredIds=negative.retirement.match(/[A-Z]+-[A-Z]+-\d{3}/g)??[]
 assert.ok(retiredIds.length,'Retirement fixture must exercise historical identifiers')
 for(const id of retiredIds){assert.ok(read(root,'docs/releases/README.md').includes(id));assert.ok(!JSON.stringify(index).includes(id),'Retired historical identities must not enter current search metadata')}
 for(const entry of index.entries){
  assert.equal(typeof entry.content,'string')
  for(const field of ['headings','identifiers'])assert.ok(Array.isArray(entry[field])&&entry[field].every(value=>typeof value==='string'))
 }
 for(const [id,href] of [['CORE-001.2','coredoc.html#core-001-2'],['MONEY-ROUNDING-003','spec-money-rounding.html#money-rounding-003']]){
  const definitions=index.entries.filter(entry=>entry.identifiers.includes(id))
  assert.equal(definitions.length,1);assert.equal(definitions[0].href,href)
  assert.equal(definitions[0].collection,'Core');assert.match(definitions[0].excerpt,/SHALL|MUST/)
 }
 assert.deepEqual(index.entries.find(entry=>entry.href==='spec-money-rounding.html').identifiers,[])
 const glossary=index.entries.find(entry=>entry.href==='architecture.html#financial-domain-contract-layer')
 assert.equal(glossary.keywords,'');assert.ok(glossary.content.length>glossary.excerpt.length)
})
test('public search indexes approved article prose and selected real fragments without reusing interview quotes',()=>{
 const {outputs}=buildPortal(ROOT,{check:true})
 const entries=JSON.parse(outputs.get('learn/data/search-index.json')).entries
 const records=new Map(entries.map(entry=>[entry.href,entry]))
 assert.equal(records.size,entries.length)
 const java='article-java-payment-core-case-study.html',kofbank='article-kofbank-case-study.html'
 assert.match(records.get(java).content,/idempotency key/i)
 assert.match(records.get(java).content,/extra zero was enough/i)
 assert.match(records.get(kofbank).keywords,/Melissa Monfre dos Santos/)
 assert.doesNotMatch(records.get(kofbank).content,/So I chose to reverse the order|I separate two questions that often get confused/)
 assert.doesNotMatch(records.get(java).content,/All public publications|Challenge a claim or suggest a correction/)
 for(const [href,term] of [[java+'#what-stayed-in-the-database',/one corresponding creation event/i],[kofbank+'#what-recovery-showed',/one debit and one credit/i]]){
  const [page,fragment]=href.split('#')
  assert.ok(outputs.get('learn/'+page).includes('id="'+fragment+'"'))
  assert.match(records.get(href).content,term)
  assert.equal(records.get(href).collection,records.get(page).collection)
 }
 const publications=json(ROOT,'docs/institutional/editorial/publications.json').publications
 for(const article of publications.filter(article=>article.format==='article'&&article.visibility==='public'&&['approved','published','corrected'].includes(article.status)))assert.ok(records.get(article.href)?.content,article.id)
 assert.ok(records.get(java).headings.includes('What stayed in the database?'))
 assert.ok(records.get(kofbank).headings.includes('What recovery showed'))
 assert.ok(!entries.some(entry=>/PUB-0011|PUB-0013/.test(entry.keywords)))
})
test('dangling file/directory symlinks and traversal cannot supply or receive portal content',t=>{
 const root=fixture(t),outside=mkdtempSync(join(tmpdir(),'finkore-portal-outside-'));t.after(()=>rmSync(outside,{recursive:true,force:true}))
 assert.throws(()=>contained(root,'../outside'),/Invalid/)
 const target=join(outside,'not-created.json'),link=join(root,'learn/data/escape.json');symlinkSync(target,link)
 assert.throws(()=>contained(root,'learn/data/escape.json',{missing:true}),/symlink/);assert.equal(existsSync(target),false)
 symlinkSync(join(outside,'absent'),join(root,'external'))
 assert.throws(()=>contained(root,'external/file.json',{missing:true}),/symlink/)
})
function browser(query=''){
 class Element{constructor(tag='div'){this.tagName=tag;this.children=[];this.events={};this.value='';this.options=[];this.textContent=''}append(...children){this.children.push(...children)}replaceChildren(...children){this.children=children}addEventListener(event,fn){this.events[event]=fn}set innerHTML(_){throw new Error('Unsafe HTML assignment')}}
 const ids=Object.fromEntries(['search-form','search-query','search-collection','search-results','search-status'].map(id=>[id,new Element()]));ids['search-collection'].options=[{value:''},{value:'Core'}]
 let resolveFetch,rejectFetch;const promise=new Promise((resolve,reject)=>{resolveFetch=resolve;rejectFetch=reject})
 const location=new URL('https://finkore.dev/search.html'+query),states=[],events={}
 const context={URL,URLSearchParams,location,history:{pushState(_state,_title,href){
  location.href=new URL(href,location).href
  states.push(location.search)
 }},addEventListener(event,fn){events[event]=fn},document:{getElementById:id=>ids[id],createElement:tag=>new Element(tag)},fetch:()=>promise}
 vm.runInNewContext(read(ROOT,'learn/js/search.js'),context)
 return {ids,states,restore(search){location.search=search;events.popstate?.()},load:data=>resolveFetch({ok:true,json:async()=>data}),fail:()=>rejectFetch(new Error('Unavailable'))}
}
const flush=()=>new Promise(resolve=>setImmediate(resolve))
test('search keeps browse links stable on arrival and honors URL and queued user requests',async()=>{
 const index={schema_version:'1.0.0',entries:[{title:'Reference',excerpt:'Public reference',collection:'Core',keywords:'Money',href:'spec-money.html'}]}
 const idle=browser();idle.load(index);await flush()
 assert.equal(idle.ids['search-results'].children.length,0)
 idle.ids['search-form'].events.submit({preventDefault(){}})
 assert.equal(idle.ids['search-results'].children.length,1)
 for(const query of ['?q=Money','?collection=Core']){
  const linked=browser(query);linked.load(index);await flush()
  assert.equal(linked.ids['search-status'].textContent,'1 matching result.')
 }
 const queued=browser();queued.ids['search-query'].value='Money';queued.ids['search-query'].events.input()
 queued.load(index);await flush();assert.equal(queued.ids['search-results'].children.length,1)
})
test('search submits and applies filters to the URL and restores browser history without adding entries',async()=>{
 const b=browser('?q=Money')
 b.load({schema_version:'1.0.0',entries:[{title:'Money',excerpt:'Money',collection:'Core',keywords:'',href:'spec-money.html'},{title:'KofBank',excerpt:'Transfer',collection:'Institutional',keywords:'',href:'article-kofbank-case-study.html'}]});await flush()
 b.ids['search-query'].value='KofBank'
 b.ids['search-query'].events.input()
 assert.deepEqual(b.states,[])
 b.ids['search-form'].events.submit({preventDefault(){}})
 assert.deepEqual(b.states,['?q=KofBank'])
 b.ids['search-collection'].value='Core'
 b.ids['search-collection'].events.change()
 assert.deepEqual(b.states,['?q=KofBank','?q=KofBank&collection=Core'])
 assert.match(b.ids['search-status'].textContent,/^0 matching/)
 b.restore('?q=Money')
 assert.equal(b.ids['search-query'].value,'Money')
 assert.equal(b.ids['search-collection'].value,'')
 assert.match(b.ids['search-status'].textContent,/^1 matching/)
 b.restore('?q=KofBank&collection=Core')
 assert.equal(b.ids['search-collection'].value,'Core')
 assert.match(b.ids['search-status'].textContent,/^0 matching/)
 assert.equal(b.states.length,2)
})
test('search loading and failed fetch states cannot become a misleading zero-result count',async()=>{
 const b=browser();b.ids['search-query'].events.input();assert.match(b.ids['search-status'].textContent,/loading/)
 b.fail();await flush();b.ids['search-query'].events.input();assert.match(b.ids['search-status'].textContent,/unavailable/);assert.doesNotMatch(b.ids['search-status'].textContent,/0 matching/)
})
test('search renders text safely, supports identifiers/filtering/empty states and rejects escaping links',async()=>{
 const b=browser();b.load({schema_version:'1.0.0',entries:[{title:'<img src=x onerror=bad>',excerpt:'Rounding reference',collection:'Core',keywords:'MONEY-ROUNDING-003',href:'spec-money-rounding.html'},{title:'Legacy interview',excerpt:'Mainframes',collection:'Legacy Archive',keywords:'Elaine Richardson',href:'legacy.html'}]});await flush()
 b.ids['search-query'].value='MONEY-ROUNDING-003';b.ids['search-query'].events.input();assert.match(b.ids['search-status'].textContent,/1 matching/)
 const article=b.ids['search-results'].children[0];assert.equal(article.children[1].children[0].textContent,'<img src=x onerror=bad>')
 b.ids['search-query'].value='no-such-term';b.ids['search-query'].events.input();assert.match(b.ids['search-status'].textContent,/0 matching/);assert.match(b.ids['search-results'].children[0].textContent,/No matching/)
 b.ids['search-query'].value='';b.ids['search-collection'].value='Core';b.ids['search-collection'].events.change();assert.match(b.ids['search-status'].textContent,/1 matching/)
 const unsafe=browser();unsafe.load({schema_version:'1.0.0',entries:[{title:'bad',excerpt:'bad',collection:'Core',keywords:'bad',href:'../private.html'}]});await flush();assert.match(unsafe.ids['search-status'].textContent,/unavailable/)
})

test('search rejects malformed extended field types and unsupported schema versions',async()=>{
 const entry={title:'Reference',excerpt:'Public reference',collection:'Core',keywords:'',href:'spec-money.html',headings:[],identifiers:[],content:''}
 for(const change of [value=>{value.entries[0].identifiers='MONEY-ROUNDING-003'},value=>{value.entries[0].headings=[1]},value=>{delete value.entries[0].content},value=>{value.schema_version='9.0.0'}]){
  const value={schema_version:'1.1.0',entries:[{...entry}]};change(value)
  const visitor=browser();visitor.load(value);await flush()
  assert.match(visitor.ids['search-status'].textContent,/unavailable/)
 }
})
test('search counts records pointing to pages and fragments as results rather than distinct pages',async()=>{
 const b=browser()
 b.load({schema_version:'1.0.0',entries:[{title:'Reference',excerpt:'A public page',collection:'Core',keywords:'',href:'spec-money.html'},{title:'Reference section',excerpt:'A section of that page',collection:'Core',keywords:'',href:'spec-money.html#requirements'}]})
 await flush()
 b.ids['search-form'].events.submit({preventDefault(){}})
 assert.equal(b.ids['search-status'].textContent,'2 matching results.')
 assert.equal(b.ids['search-results'].children.length,2)
 b.ids['search-query'].value='Reference section';b.ids['search-query'].events.input()
 assert.equal(b.ids['search-status'].textContent,'1 matching result.')
})

test('Applied knowledge links only eligible existing readings and explicitly selected future guide routes',()=>{
 const p={id:'FIXTURE-GUIDE',title:'Guide <example>',summary:'Interpretation & limits',href:'applied-auditability.html',format:'article',visibility:'public',status:'approved',permission:'cleared'}
 const html=appliedReading([p])
 assert.match(html,/href="applied-auditability.html"/)
 assert.match(html,/Guide &lt;example&gt;/)
 assert.doesNotMatch(html,/applied-monetary-integrity\.html/)
 assert.equal(html.includes('href="knowledge.html"'),PORTAL_PAGES.some(p=>p.path==='learn/knowledge.html'))
 for(const change of [{status:'draft'},{status:'withdrawn'},{status:'superseded'},{visibility:'review'},{permission:'restricted'},{href:'unselected-application.html'}])assert.doesNotMatch(appliedReading([{...p,...change}]),/href="(?:applied-auditability|applied-monetary-integrity|unselected-application)\.html"/)
 // Human-source navigation must retain the original registry credit and eligibility.
 const accounts=json(ROOT,'docs/institutional/editorial/publications.json').publications.filter(p=>['PUB-0005','PUB-0006','PUB-0007','PUB-0008'].includes(p.id))
 const readings=appliedReading(accounts)
 assert.match(readings,/id="professional-accounts"/)
 for(const account of accounts){
  assert.ok(readings.includes(`href="${account.href}"`))
  for(const author of account.authors)assert.ok(readings.includes(author.name+' — '+author.role))
  for(const change of [{status:'draft'},{status:'withdrawn'},{status:'superseded'},{visibility:'review'},{permission:'pending'},{permission:'restricted'},{href:'unselected-person.html'},{format:'article'}])assert.doesNotMatch(appliedReading([{...account,...change}]),/id="professional-accounts"/)
 }
 assert.doesNotMatch(appliedReading([{...accounts[0],id:'UNSELECTED'}]),/id="professional-accounts"/)
})

test('release interaction profile permits only the exact search page, script, targets and controls',()=>{
 const html=read(ROOT,'learn/search.html')
 assert.equal(hasUnsupportedLearnInteraction('learn/search.html',html),false)
 const invalid=[html.replace(' defer></script>','></script>'),html.replace('js/search.','js/other.'),html.replace('</head>','<script>unsafe()</script></head>'),html.replace('data-index="data/','data-index="https://example.org/'),html.replace('id="search-status"','id="missing-status"'),html.replace('name="q"','name="q" onfocus="bad()"'),html.replace('</main>','<input type="password" /></main>'),html.replace('action="search.html"','action="https://example.org/"')]
 for(const source of invalid)assert.equal(hasUnsupportedLearnInteraction('learn/search.html',source),true)
 assert.equal(hasUnsupportedLearnInteraction('learn/founder.html',html),true)
 assert.equal(hasUnsupportedLearnInteraction('learn/search.html',html.replace(/<script[^>]+><\/script>/,'')),true)
})

test('Home prompt controls cannot authorize scripts or controls elsewhere',()=>{
 const html=read(ROOT,'learn/index.html')
 assert.equal(hasUnsupportedLearnInteraction('learn/index.html',html),false)
 for(const invalid of [
  html.replace('js/transfer.','js/search.'),
  html.replace('class="answer"','class="other"'),
  html.replace('class="restart"','class="answer"'),
  html.replace('class="feedback" role="status"','class="feedback" role="note"'),
  html.replace('js/prompts.','js/search.'),
  html.replace(/<script[^>]+><\/script>/,''),
  html.replace('</head>','<script>unsafe()</script></head>'),
  html.replace('id="prompt-rules"','id="missing-prompt"'),
  html.replace('id="prompt-contribute"','id="missing-contribute"'),
  html.replace('aria-controls="prompt-rules"','aria-controls="main"'),
  html.replace('aria-label="Copy Financial rules prompt"','aria-label="Copy Financial rules prompt" onclick="bad()"'),
  html.replace('</main>','<button type="button">Unrelated action</button></main>'),
  html.replace('role="status" aria-live="polite"','role="note"')
 ])assert.equal(hasUnsupportedLearnInteraction('learn/index.html',invalid),true)
 assert.equal(hasUnsupportedLearnInteraction('learn/founder.html',html),true)
 assert.equal(hasUnsupportedLearnInteraction('learn/search.html',html),true)
})

test('Publications decorates its listing and limits filtering to its own page',()=>{
 const path='learn/publications.html',html=read(ROOT,path)
 const rows=[...html.matchAll(/<article class="editorial-row publication-row" data-publication-category="([^"]+)">[\s\S]*?<\/article>/g)]
 const filter=html.match(/<select id="publication-category" aria-controls="publication-results">([\s\S]*?)<\/select>/)[1]
 const options=[...filter.matchAll(/<option value="([^"]+)">/g)].map(match=>match[1])
 assert.equal(options.shift(),'all')
 assert.deepEqual(new Set(options),new Set(rows.map(row=>row[1])))
 assert.ok(!options.includes('project_update'))
 assert.ok(rows.every(row=>row[0].includes('<div class="publication-row-visual"><img ')))
 const interviews=rows.filter(row=>row[1]==='legacy_interview').map(row=>row[0])
 assert.ok(interviews.some(row=>row.includes('bio-Elaine-Richardson.jpg')&&row.includes('legacy-001-elaine-richardson.html')))
 assert.ok(interviews.some(row=>row.includes('bio-Otilia-Borges.jpg')&&row.includes('legacy-002-otilia-borges.html')))

 assert.equal(hasUnsupportedLearnInteraction(path,html),false)
 assert.equal(hasUnsupportedLearnInteraction('learn/topic-architecture.html',html),true)
 for(const invalid of [
  html.replace('js/publications.js','js/search.js'),
  html.replace('aria-controls="publication-results"','aria-controls="main"'),
  html.replace('id="publication-filter-status"','id="unused-status"'),
  html.replace('</main>','<input type="text" /></main>')
 ])assert.equal(hasUnsupportedLearnInteraction(path,invalid),true)
})

test('KofBank renders the approved narrative with section headings and its closing currency note',t=>{
 const path='learn/article-kofbank-case-study.html'
 const html=buildPortal(fixture(t)).outputs.get(path)
 assert.equal(html,read(ROOT,path))
 const manuscript='docs/institutional/editorial/articles/PUB-0023.md'
 const approved=renderLearnMarkdown(read(ROOT,manuscript),manuscript).html.replace(/^<h1\b[^>]*>[^\n]*<\/h1>\n/,'')
 const reading=html.match(/<article id="story" class="prose" tabindex="-1">([\s\S]*?)\n        <p class="scope">/)[1]
   .replace(/<div class="editorial-break">[\s\S]*?<\/div>\n(?=<h2 id=)/g,'')
 const headings=[...reading.matchAll(/<h2 id="([^"]+)">[^<]+<\/h2>\n/g)]
 assert.deepEqual(headings.map(match=>match[1]),[
  'who-decides-when-money-has-moved',
  'why-the-journal-comes-first',
  'what-recovery-showed',
  'two-errors-two-different-outcomes',
  'what-to-verify-in-a-transfer-test'
 ])
 assert.equal(reading.replace(/<h2\b[^>]*>[^<]+<\/h2>\n/g,'').replace('<p class="meta article-editorial-credit">','<p>'),approved)
 assert.match(html,/class="article-reader"/)
 assert.match(reading,/<p class="meta article-editorial-credit">The €7 is an editorial illustration\./)
 assert.doesNotMatch(html,/Citing this publication|AI assisted the source review/)
})

test('featured investigations reuse approved case records and keep article fragments conditional on eligibility',()=>{
 const publications=json(ROOT,'docs/institutional/editorial/publications.json').publications
 const paths=['article-kofbank-case-study.html','article-java-payment-core-case-study.html']
 const featuredInvestigations=records=>paths.filter(path=>eligibleInvestigations(records).some(p=>p.href===path))
 const featured=featuredInvestigations(publications)
 const homeEdition=records=>renderHome(records,href=>read(ROOT,'learn/'+href),'',ROOT)
 const edition=homeEdition(publications)
 assert.equal(edition,homeEdition([...publications].reverse()))
 for(const id of ['PUB-0005','PUB-0006']){
  const restricted=publications.map(p=>p.id===id?{...p,permission:'restricted'}:p)
  assert.throws(()=>homeEdition(restricted),new RegExp('Ineligible Home selection: '+id))
 }
 assert.deepEqual(featured,featuredInvestigations([...publications].reverse()))
 const targets=html=>[...html.matchAll(/href="([^"]+)"/g)].map(match=>match[1])
 assert.deepEqual(featured,paths)
 for(const path of paths)assert.ok(targets(edition).includes(path))
 for(const name of ['Melissa Monfre dos Santos','Leandro Moraes'])assert.ok(edition.includes(name))
 for(const change of [{status:'withdrawn'},{status:'superseded'},{visibility:'review'},{permission:'restricted'},{type:'legacy_interview'}]){
  const filtered=publications.map(p=>p.id==='PUB-0023'?{...p,...change}:p)
  assert.deepEqual(featuredInvestigations(filtered),[paths[1]])
  const fallback=homeEdition(filtered)
  assert.ok(!fallback.includes(paths[0])&&fallback.includes(paths[1]))
  assert.doesNotMatch(fallback,/Melissa Monfre|KofBank|transfer €7/)
  assert.match(fallback,/href="publications.html">Explore publications/)
 }
 const {outputs}=buildPortal(ROOT,{check:true})
 const home=outputs.get('learn/index.html'),catalogue=outputs.get('learn/publications.html')
 for(const path of paths)assert.ok(targets(home).includes(path))
 const picks=catalogue.match(/<section id="featured-investigations">([\s\S]*?)<\/section>/)[1]
 assert.deepEqual([...new Set(targets(picks).filter(path=>path.startsWith('article-')))],featured)
 assert.ok(picks.includes('Explore these two articles with Ask your AI'))
 assert.ok(catalogue.indexOf('id="featured-investigations"')<catalogue.indexOf('id="publication-filter"'))
 const index=JSON.parse(outputs.get('learn/data/search-index.json')).entries
 for(const href of ['index.html','publications.html']){
  const page=index.find(entry=>entry.href===href)
  assert.ok(!page.headings.includes('Featured investigations'))
 }
 const evidence=outputs.get('learn/evidence.html')
 assert.match(evidence,/id="retry-effects"[\s\S]*article-kofbank-case-study\.html#what-recovery-showed/)
 assert.match(evidence,/id="retry-effects"[\s\S]*article-java-payment-core-case-study\.html#what-stayed-in-the-database/)
 assert.match(evidence,/id="rejected-transition"[\s\S]*article-kofbank-case-study\.html#two-errors-two-different-outcomes/)
 assert.match(read(ROOT,'learn/coredoc.html'),/id="core-002-3"[\s\S]*href="evidence\.html#rejected-transition"/)

 const id='PUB-0023',path=paths[0],href=path+'#what-recovery-showed'
 assert.equal(eligibleQuestionReading(href,id,new Map()),false)
 const eligible=new Map([[id,{href:path,content:'<h2 id="what-recovery-showed">Recovery</h2>'}]])
 assert.equal(eligibleQuestionReading(href,id,eligible),true)
 assert.equal(eligibleQuestionReading(paths[1]+'#what-recovery-showed',id,eligible),false)
 assert.throws(()=>eligibleQuestionReading(path+'#missing',id,eligible),/Missing public article question fragment/)
})

test('approval article shows the recorded editorial review while preserving pending technical outcomes',()=>{
 const {outputs}=buildPortal(ROOT,{check:true})
 const html=outputs.get('learn/article-approval-current-effectiveness.html')
 assert.match(html,/The FinKore maintainer approved the article for editorial use/)
 assert.match(html,/Independent specialist validation and consumer-owned financial execution are outside the evidence presented here/)
 assert.match(html,/<code>PENDING<\/code>/)
 assert.doesNotMatch(html,/by this draft|datePublished/)
 const index=JSON.parse(outputs.get('learn/data/search-index.json')).entries
 assert.ok(!index.some(record=>/PUB-0011|PUB-0013/.test(record.keywords)))
})

test('publication metadata derives the canonical release and does not invent finding dates',t=>{
 const root=fixture(t),result=buildPortal(root),manifest=JSON.parse(result.outputs.get('learn/data/publications.json'))
 assert.equal(manifest.schema_version,'1.1.0')
 const findings=manifest.entries.filter(e=>['CE-FINDING-0001','MAP-0001','MAP-0035'].includes(e.id))
 assert.equal(findings.length,3);for(const entry of findings){assert.equal(entry.publication_date,null);assert.deepEqual(entry.source_authors,json(root,PROJECTION).sources.find(s=>s.id===entry.id).authors);assert.equal(entry.review_status,'pending_validation')}
 const release=manifest.entries.find(e=>e.category==='project_release')
 assert.ok(read(root,'docs/releases/README.md').includes(`${release.title} — ${release.publication_date}`))
 assert.match(result.outputs.get('learn/feed.xml'),new RegExp(release.id.replace('core-','finkore-core-')))
 assert.doesNotMatch(result.outputs.get('learn/feed.xml'),/<pubDate>/)
})
test('Home recalculates independent video and poster keys after replacing media in the same tree',t=>{
 const root=mkdtempSync(join(tmpdir(),'finkore-media-'))
 t.after(()=>rmSync(root,{recursive:true,force:true}))
 mkdirSync(join(root,'learn/img/home'),{recursive:true})
 const publications=json(ROOT,'docs/institutional/editorial/publications.json').publications
 const video=join(root,'learn/img/FinkoreConcept.mp4'),poster=join(root,'learn/img/home/concept.webp')
 const render=()=>renderHome(publications,href=>read(ROOT,'learn/'+href),'',root)
 const key=bytes=>createHash('sha256').update(bytes).digest('hex').slice(0,12)
 writeFileSync(video,'first cut')
 writeFileSync(poster,'first frame')
 const first=render()
 assert.equal(first.split('img/FinkoreConcept.mp4?v='+key('first cut')).length-1,2)
 assert.ok(first.includes('data-poster="img/home/concept.webp?v='+key('first frame')+'"'))
 writeFileSync(video,'second cut')
 const second=render()
 assert.equal(second,first.replaceAll(key('first cut'),key('second cut')))
 writeFileSync(poster,'new frame')
 assert.equal(render(),second.replace(key('first frame'),key('new frame')))
})

test('Home teaser keeps the MP4 index before the media payload',()=>{
 const bytes=readFileSync(join(ROOT,'learn/img/FinkoreConcept.mp4'))
 const boxes=[]
 for(let offset=0;offset<bytes.length;){
  const size=bytes.readUInt32BE(offset)
  assert.ok(size>=8 && offset+size<=bytes.length)
  boxes.push(bytes.toString('ascii',offset+4,offset+8))
  offset+=size
 }
 assert.equal(boxes[0],'ftyp')
 assert.ok(boxes.includes('moov') && boxes.indexOf('moov')<boxes.indexOf('mdat'))
})

test('Home teaser prepares once, respects user playback and retains controls after autoplay denial',async()=>{
 for(const mode of ['scroll','direct','manual','blocked','slow','native','no observer']){
  const observers=[],source={media:'not all and (scripting: enabled)',src:'movie.mp4'}
  const events=new Map()
  let plays=0,loads=0
  const video={
   autoplay:true,muted:true,controls:true,dataset:{poster:'still.webp'},
   readyState:mode==='slow'?2:4,HAVE_ENOUGH_DATA:4,buffered:{length:0},
   querySelector:()=>source,hasAttribute:()=>loads>0,
   set src(value){assert.equal(value,source.src);loads++},
   addEventListener(name,fn){events.set(name,fn)},
   removeEventListener(name,fn){if(events.get(name)===fn)events.delete(name)},
   async play(){plays++;if(mode==='blocked')throw Error('Autoplay denied')}
  }
  class Observer {
   constructor(fn,options){this.fn=fn;this.options=options;observers.push(this)}
   observe(node){assert.equal(node,video);this.active=true}
   disconnect(){this.active=false}
   enter(){if(this.active)this.fn([{isIntersecting:true}])}
  }
  const window={removeEventListener(){}}
  if(mode!=='no observer')window.IntersectionObserver=Observer
  vm.runInNewContext(read(ROOT,'learn/js/transfer.js'),{
   document:{readyState:'complete',fonts:{ready:Promise.resolve()},querySelector:s=>s==='#concept-video video'?video:null},
   requestAnimationFrame:callback=>callback(),
   window,IntersectionObserver:Observer,matchMedia:()=>({matches:mode==='native'})
  })
  await Promise.resolve()
  if(mode==='native'||mode==='no observer'){
   assert.equal(observers.length,0)
   assert.equal(loads,mode==='native'?0:1)
   assert.ok(video.autoplay)
   continue
  }
  assert.equal(loads,0)
  const near=observers.find(o=>o.options?.rootMargin==='600px 0px')
  const visible=observers.find(o=>!o.options)
  if(mode!=='direct'){
   near.enter()
   assert.equal(loads,1)
   assert.equal(plays,0)
   assert.equal(video.autoplay,false)
  }
  if(mode==='manual')events.get('play')()
  visible.enter()
  if(mode==='slow'){
   video.buffered={length:1,end:()=>0.5}
   events.get('progress')()
   assert.equal(plays,0)
   video.buffered.end=()=>1
   events.get('progress')()
   assert.ok(!events.has('progress'))
  }
  video.muted=false
  near.enter()
  visible.enter()
  await Promise.resolve()
  assert.equal(video.poster,'still.webp')
  assert.equal(loads,1)
  assert.equal(plays,mode==='manual'?0:1)
  assert.equal(video.muted,false)
  assert.ok(video.controls)
 }
})

test('local MP4 delivery supports native seeking without changing the cache policy for other files',async t=>{
 const root=mkdtempSync(join(tmpdir(),'finkore-video-'))
 t.after(()=>rmSync(root,{recursive:true,force:true}))
 writeFileSync(join(root,'clip.mp4'),'0123456789')
 writeFileSync(join(root,'index.html'),'index')
 const server=previewServer(root)
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 t.after(()=>new Promise(resolve=>server.close(resolve)))
 const base='http://127.0.0.1:'+server.address().port
 const url=base+'/clip.mp4?v=123456abcdef'
 const head=await fetch(url,{method:'HEAD'})
 assert.equal(head.status,200)
 assert.equal(head.headers.get('accept-ranges'),'bytes')
 assert.equal(head.headers.get('content-length'),'10')
 assert.equal(head.headers.get('content-type'),'video/mp4')
 assert.equal(head.headers.get('cache-control'),'private, max-age=3600')
 assert.equal(await head.text(),'')
 const etag=head.headers.get('etag')
 assert.ok(etag)
 for(const [range,expected,body] of [['0-0','0-0','0'],['2-5','2-5','2345'],['7-','7-9','789'],['-2','8-9','89'],['6-25','6-9','6789'],['-20','0-9','0123456789']]){
  const res=await fetch(url,{headers:{Range:'bytes='+range,'If-Range':etag}})
  assert.equal(res.status,206)
  assert.equal(res.headers.get('content-range'),'bytes '+expected+'/10')
  assert.equal(res.headers.get('content-length'),String(body.length))
  assert.equal(res.headers.get('content-encoding'),null)
  assert.equal(await res.text(),body)
 }
 for(const range of ['10-','8-5','-0']){
  const res=await fetch(url,{headers:{Range:'bytes='+range}})
  assert.equal(res.status,416)
  assert.equal(res.headers.get('content-range'),'bytes */10')
  assert.equal(await res.text(),'')
 }
 for(const headers of [{},{Range:'bytes=1-2,4-5'},{Range:'bytes=1-','If-Range':'"old"'}]){
  const res=await fetch(url,{headers})
  assert.equal(res.status,200)
  assert.equal(await res.text(),'0123456789')
 }
 assert.equal((await fetch(url,{headers:{'If-None-Match':etag}})).status,304)
 assert.equal((await fetch(base+'/clip.mp4',{method:'HEAD'})).headers.get('cache-control'),'no-cache')
 const other=await fetch(base+'/',{headers:{Range:'bytes=1-'}})
 assert.equal(other.headers.get('cache-control'),'no-store')
 assert.equal(await other.text(),'index')
})

test('local preview serves static files only and rejects outside symlinks and unsupported methods',async t=>{
 const root=mkdtempSync(join(tmpdir(),'finkore-preview-')),outside=mkdtempSync(join(tmpdir(),'finkore-preview-outside-'))
 t.after(()=>{rmSync(root,{recursive:true,force:true});rmSync(outside,{recursive:true,force:true})})
 writeFileSync(join(root,'index.html'),'<h1>Local review</h1>');writeFileSync(join(outside,'secret.txt'),'PRIVATE_VALUE');symlinkSync(join(outside,'secret.txt'),join(root,'outside.txt'))
 const server=previewServer(root);await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve)});t.after(()=>new Promise(resolve=>server.close(resolve)))
 const base=`http://127.0.0.1:${server.address().port}`
 const home=await fetch(base+'/');assert.equal(home.status,200);assert.match(home.headers.get('content-type'),/text\/html/);assert.equal(home.headers.get('x-content-type-options'),'nosniff');assert.match(await home.text(),/Local review/)
 assert.equal((await fetch(base+'/',{method:'HEAD'})).status,200)
 writeFileSync(join(root,'concept.mp4'),'')
 assert.equal((await fetch(base+'/concept.mp4',{method:'HEAD'})).headers.get('content-type'),'video/mp4')
 assert.equal((await fetch(base+'/',{method:'POST'})).status,405)
 const escaped=await fetch(base+'/outside.txt');assert.equal(escaped.status,404);assert.doesNotMatch(await escaped.text(),/PRIVATE_VALUE/)
 assert.equal((await fetch(base+'/%00')).status,404)
})

// Local preparation must expose real participation routes without leaking relaunch drafts.
test('Network offers scoped review and separate reuse choices without publishing relaunch drafts',t=>{
 const root=fixture(t),draft='docs/institutional/relaunch/communication-package.md'
 writeFileSync(join(root,draft),'# Draft\nPRIVATE_FOUNDER_ANNOUNCEMENT_MARKER\n')
 const result=buildPortal(root),network=result.outputs.get('learn/network.html')
 assert.match(network,/id="scoped-review"/)
 assert.match(network,/review-packages\.md/)
 assert.match(network,/does not automatically authorize quotation/)
 assert.match(network,/href="https:\/\/github\.com\/willgittens\/FinKore\/issues"/)
 assert.match(network,/href="https:\/\/github\.com\/willgittens\/FinKore\/discussions\/42"/)
 assert.match(network,/href="legacy-001-elaine-richardson\.html">Read Elaine Richardson’s interview<\/a>/)
 assert.match(network,/discussions\/42"[^>]*>Share your experience on GitHub \(public\)<\/a> Share only context you have permission to make public\./)
 assert.ok(network.indexOf('Suggest a correction')<network.indexOf('id="club"'))
 const guide=read(ROOT,'learn/contributing.html')
 assert.match(guide,/GitHub restricts upstream Pull Request creation to collaborators/)
 assert.doesNotMatch(guide,/can go straight to a Pull|Anyone may[\s\S]{0,200}submit Pull Requests/)

 for(const value of result.outputs.values())assert.doesNotMatch(value,/PRIVATE_FOUNDER_ANNOUNCEMENT_MARKER/)
})

// The Founder reader consumes only authorized profile sections and the approved career asset.
test('unified About renders the approved career, professional focus and discoverable public text',t=>{
 const root=fixture(t),result=buildPortal(root),html=result.outputs.get('learn/about.html')
 for(const id of ['professional-journey','expertise','work','connect'])assert.match(html,new RegExp(`id="${id}"`))
 for(const phrase of ['In the early years','franchise-network operations','Since 2022','React, Vue and TypeScript','LLM-assisted requirements engineering','teams in the US and UK','film studios and global film','consumers own implementations'])assert.ok(html.includes(phrase),phrase)
 assert.match(html,/href="https:\/\/www.linkedin.com\/in\/will-gittens\/"/)
 assert.equal((html.match(/<h1\b/g)??[]).length,1)
 const entry=JSON.parse(result.outputs.get('learn/data/search-index.json')).entries.find(e=>e.href==='about.html#who')
 assert.match(entry.content,/TypeScript/);assert.match(entry.content,/LLM-assisted requirements/);assert.equal(entry.keywords,'')
})
test('Founder profile cannot inherit authorization from M06 or expose unselected profile material',t=>{
 const root=fixture(t),assets='docs/institutional/founder/communication-assets.md',log='docs/institutional/decision-log.md'
 writeFileSync(join(root,assets),read(root,assets)+'\n### Unselected private profile addition\n\nPRIVATE_PROFILE_MARKER\n')
 const result=buildPortal(root);for(const value of result.outputs.values())assert.doesNotMatch(value,/PRIVATE_PROFILE_MARKER/)
 writeFileSync(join(root,log),read(root,log).replace('> Quero algo como se fosse um perfil profissional tbm.','> Authorization removed in fixture.'))
 assert.throws(()=>buildPortal(root),/profile lacks its own authorization/)
 writeFileSync(join(root,log),read(ROOT,log))
 writeFileSync(join(root,assets),read(ROOT,assets).replace('**Approval:** Accepted scope on 2026-11-26; English rendering of BIO-FINANCE-PT','**Approval:** Proposed scope; English rendering of BIO-FINANCE-PT'))
 assert.throws(()=>buildPortal(root),/asset approval is unavailable/)
})

test('About places the exact locally approved introduction behind its own receipt',t=>{
 const root=fixture(t),assets='docs/institutional/founder/communication-assets.md'
 const out=buildPortal(root).outputs,about=out.get('learn/about.html'),home=out.get('learn/index.html')
 assert.match(about,/id="who"[\s\S]*?Connect on LinkedIn[\s\S]*?I started my career working with COBOL\./)
 assert.match(about,/I maintain FinKore’s technical direction and bring those contributions together with clear attribution\./)
 assert.doesNotMatch(home,/I started my career working with COBOL/)
 writeFileSync(join(root,assets),read(root,assets).replace('I started my career working with COBOL.','I started my career working with COBOL and mainframes.'))
 assert.throws(()=>buildPortal(root),/About introduction lacks exact local approval/)
})

test('About owns What/Who/How while Home ends with the navigation footer',t=>{
 const root=fixture(t),out=buildPortal(root).outputs,about=out.get('learn/about.html'),home=out.get('learn/index.html')
 for(const id of ['what','who','how'])assert.ok(about.includes('id="'+id+'"'))
 for(const image of ['about/ledger.webp','bio-will-gittens.jpg','about/desk.webp'])assert.ok(about.includes('img/'+image))
 assert.ok(about.includes('itemid="https://finkore.dev/#initiative"'));assert.ok(about.includes('itemid="https://finkore.dev/founder.html#person"'))
 assert.deepEqual(about.match(/<script\b[^>]*>/g),['<script src="js/about-prompts.js" defer>','<script src="js/about.js" defer>','<script src="js/header.js" defer>'])
 assert.doesNotMatch(about,/<form\b|<iframe\b/)
 assert.ok(about.includes('<footer class="edition-footer">'))
 assert.doesNotMatch(home,/founder-summary|participation split-panel|class="site-footer"/)
 assert.match(home,/<header id="top" tabindex="-1"/)
 const footer=home.split('<footer class="edition-footer">')[1]
 assert.match(footer,/Maintained by <strong>Will Gittens<\/strong>/)
 for(const href of ['about.html#who','legacy.html#share-your-story','network.html#scoped-review','https://github.com/willgittens/FinKore/discussions','https://www.linkedin.com/in/will-gittens/','#top'])assert.ok(footer.includes('href="'+href+'"'),href)
 assert.doesNotMatch(home,/Visual identity acknowledgment|savoiabarker\.com/)
 assert.ok(home.includes('id="partners"'));assert.ok(about.includes('savoiabarker.com'))
 const entries=JSON.parse(out.get('learn/data/search-index.json')).entries
 assert.ok(entries.some(e=>e.href==='about.html#who'&&e.collection==='Founder'))
 assert.ok(entries.every(e=>!['founder.html','initiative.html'].includes(e.href)))
 for(const href of ['about.html#how','governance.html','roadmap.html','expert-reviewer-program.html']){
  const records=entries.filter(e=>e.href===href)
  assert.equal(records.length,1,href)
  assert.equal(records[0].collection,'Institutional')
  assert.deepEqual(records[0].identifiers,[])
 }
})

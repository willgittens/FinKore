// SPDX-License-Identifier: MPL-2.0
// Tests explicit publication, rendering, containment and browser-local search
// metadata in disposable fixtures; no financial behavior is defined or executed.
import test from 'node:test'
import assert from 'node:assert/strict'
import {cpSync,mkdirSync,mkdtempSync,readFileSync,writeFileSync,rmSync,symlinkSync,existsSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import vm from 'node:vm'
import {buildPortal,createPublicProjection,validateProjection,contained,PROJECTION,SELECTION,appliedReading,shell} from '../build-learn-portal.js'
import {LEARN_PAGES,renderLearnMarkdown,renderLearnPage} from '../build-learn-pages.js'
import {parseCoreDoc,renderReader} from '../build-learn-coredoc.js'
import {readLearnAssetVersion} from '../build-learn-assets.js'
import {PORTAL_PAGES} from '../learn-portal-pages.js'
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
test('portal, document, archive and CoreDoc render the same global footer',()=>{
 const version=readLearnAssetVersion(ROOT)
 const footer=html=>{
  const matches=[...html.matchAll(/<footer class="site-footer">[\s\S]*?<\/footer>/g)]
  assert.equal(matches.length,1)
  return matches[0][0]
 }
 const home=PORTAL_PAGES.find(p=>p.kind==='home')
 const expected=footer(shell(home,'',version))
 assert.equal((expected.match(/<a href="/g)??[]).length,6)
 for(const output of ['learn/where-to-start.html','learn/legacy.html']){
  const page=LEARN_PAGES.find(p=>p.output===output)
  assert.equal(footer(renderLearnPage(page,read(ROOT,page.source),version)),expected)
 }
 const core=footer(renderReader(parseCoreDoc(read(ROOT,'docs/coreDoc/core-doc.md')),version))
 assert.match(core,/<a class="brand" href="#top"/)
 assert.equal(core.replace('href="#top"','href="index.html"'),expected)
})
test('Home offers the architectural journey in its hero while preserving research, Core and prompt controls',t=>{
 const root=fixture(t),html=buildPortal(root).outputs.get('learn/index.html')
 const hero=html.slice(html.indexOf('<div class="container home-opening">'),html.indexOf('<!-- BEGIN GENERATED COREDOC INDEX -->'))
 assert.equal((html.match(/id="architecture-entry"/g)||[]).length,1)
 assert.equal((html.match(/href="architecture.html"/g)||[]).length,1)
 assert.match(hero,/<h1 id="hero-title">Financial software\.<br \/><em>Open to investigation\.<\/em><\/h1>/)
 assert.match(hero,/<p class="opening-links"><a href="evidence.html">Explore evidence<\/a><a href="core.html">Read the contract<\/a><\/p><p class="home-architecture-entry" id="architecture-entry"><strong>Build with FinKore<\/strong> <a class="text-link" href="architecture.html">Explore the architecture/)
 assert.ok(hero.indexOf('id="architecture-entry"')<hero.indexOf('<p class="meta">'))
 assert.match(hero,/src="img\/IndexFinKore.png"/)
 assert.match(hero,/FinKore Core 2\.1\.0 stable/)
 assert.equal((html.match(/class="prompt-category"/g)||[]).length,4)
 assert.equal((html.match(/class="prompt-copy"/g)||[]).length,4)
 for(const id of ['prompt-library','core-explorer','founder'])assert.ok(html.includes('id="'+id+'"'))
 assert.ok(html.indexOf('id="core-explorer"')<html.indexOf('class="collection-directory"'))
 assert.ok(html.indexOf('class="collection-directory"')<html.indexOf('id="prompt-library"'))
 const evidence=html.slice(html.indexOf('<h2>Explore the evidence</h2>'),html.indexOf('class="collection-directory"'))
 assert.match(evidence,/<a href="article-kofbank-case-study.html">What a €7 transfer/)
 const core=html.slice(html.indexOf('id="core-explorer"'),html.indexOf('<!-- END GENERATED COREDOC INDEX -->'))
 assert.doesNotMatch(core,/architecture-entry|href="architecture.html"/)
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
 const context={URLSearchParams,location:{search:query},document:{getElementById:id=>ids[id],createElement:tag=>new Element(tag)},fetch:()=>promise}
 vm.runInNewContext(read(ROOT,'learn/js/search.js'),context)
 return {ids,load:data=>resolveFetch({ok:true,json:async()=>data}),fail:()=>rejectFetch(new Error('Unavailable'))}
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
 const invalid=[html.replace(' defer></script>','></script>'),html.replace('js/search.js','js/other.js'),html.replace('</head>','<script>unsafe()</script></head>'),html.replace('id="search-status"','id="missing-status"'),html.replace('name="q"','name="q" onfocus="bad()"'),html.replace('</main>','<input type="password" /></main>'),html.replace('action="search.html"','action="https://example.org/"')]
 for(const source of invalid)assert.equal(hasUnsupportedLearnInteraction('learn/search.html',source),true)
 assert.equal(hasUnsupportedLearnInteraction('learn/founder.html',html),true)
 assert.equal(hasUnsupportedLearnInteraction('learn/search.html',html.replace('<script src="js/search.js" defer></script>','')),true)
})

test('Home prompt controls cannot authorize scripts or controls elsewhere',()=>{
 const html=read(ROOT,'learn/index.html')
 assert.equal(hasUnsupportedLearnInteraction('learn/index.html',html),false)
 for(const invalid of [
  html.replace('js/prompts.js','js/search.js'),
  html.replace('<script src="js/prompts.js" defer></script>',''),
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
 const reading=html.match(/<article class="prose">([\s\S]*?)<p><a href="publications\.html">All public publications<\/a>/)[1]
 const headings=[...reading.matchAll(/<h2 id="([^"]+)">[^<]+<\/h2>\n/g)]
 assert.deepEqual(headings.map(match=>match[1]),[
  'who-decides-when-money-has-moved',
  'why-the-journal-comes-first',
  'what-recovery-showed',
  'two-errors-two-different-outcomes',
  'what-to-verify-in-a-transfer-test'
 ])
 assert.equal(reading.replace(/<h2\b[^>]*>[^<]+<\/h2>\n/g,'').replace('<p class="meta article-editorial-credit">','<p>'),approved)
 assert.match(html,/class="container article-layout article-layout--narrative"/)
 assert.match(reading,/<p class="meta article-editorial-credit">The €7 is an editorial illustration\./)
 assert.doesNotMatch(html,/<aside\b|Citing this publication|AI assisted the source review/)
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
test('local preview serves static files only and rejects outside symlinks and unsupported methods',async t=>{
 const root=mkdtempSync(join(tmpdir(),'finkore-preview-')),outside=mkdtempSync(join(tmpdir(),'finkore-preview-outside-'))
 t.after(()=>{rmSync(root,{recursive:true,force:true});rmSync(outside,{recursive:true,force:true})})
 writeFileSync(join(root,'index.html'),'<h1>Local review</h1>');writeFileSync(join(outside,'secret.txt'),'PRIVATE_VALUE');symlinkSync(join(outside,'secret.txt'),join(root,'outside.txt'))
 const server=previewServer(root);await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve)});t.after(()=>new Promise(resolve=>server.close(resolve)))
 const base=`http://127.0.0.1:${server.address().port}`
 const home=await fetch(base+'/');assert.equal(home.status,200);assert.match(home.headers.get('content-type'),/text\/html/);assert.equal(home.headers.get('x-content-type-options'),'nosniff');assert.match(await home.text(),/Local review/)
 assert.equal((await fetch(base+'/',{method:'HEAD'})).status,200)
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

test('About owns What/Who/How while Home ends with participation then the existing biography',t=>{
 const root=fixture(t),out=buildPortal(root).outputs,about=out.get('learn/about.html'),home=out.get('learn/index.html')
 for(const id of ['what','who','how'])assert.ok(about.includes('id="'+id+'"'))
 for(const image of ['initiative.jpg','bio-will-gittens.jpg','governance.jpg'])assert.ok(about.includes('img/'+image))
 assert.ok(about.includes('itemid="https://finkore.dev/#initiative"'));assert.ok(about.includes('itemid="https://finkore.dev/founder.html#person"'))
 assert.doesNotMatch(about,/<script\b|<form\b|<input\b|<button\b/)
 assert.ok(home.indexOf('participation split-panel')<home.indexOf('founder-summary'))
 const founder=home.slice(home.indexOf('class="section container founder-summary"'))
 assert.match(founder,/<a href="founder-cases.html">Read the engineering cases<\/a>/)
 assert.doesNotMatch(home,/Visual identity acknowledgment|savoiabarker\.com/)
 assert.ok(home.includes('id="partners"'));assert.ok(about.includes('savoiabarker.com'))
 const entries=JSON.parse(out.get('learn/data/search-index.json')).entries
 assert.ok(entries.some(e=>e.href==='about.html#who'&&e.collection==='Founder'))
 assert.ok(entries.every(e=>!['founder.html','governance.html','initiative.html'].includes(e.href)))
})

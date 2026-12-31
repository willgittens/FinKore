// SPDX-License-Identifier: MPL-2.0
/** Tests discovery regressions in public artifact data; no financial behavior is defined or executed. */
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {validateLearnDiscovery} from '../learn-discovery.js'
import {renderLearnOpenGraph,LEARN_PAGES} from '../build-learn-pages.js'
import {PORTAL_PATHS,ABOUT_ALIASES} from '../learn-portal-pages.js'
import {publicEditorial} from '../editorial-publications.js'
import {renderRecommendedReading} from '../learn-presentation.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
const ROOT=resolve(import.meta.dirname,'../../..'),read=path=>readFileSync(resolve(ROOT,path),'utf8')
function fixture(){
 const editorial=publicEditorial(ROOT)
 const routes=[...new Set([...LEARN_PAGES.map(p=>p.output),...PORTAL_PATHS,'learn/coredoc.html','learn/privacy.html',...editorial.publications.filter(p=>p.format==='article').map(p=>'learn/'+p.href),...editorial.topics.filter(t=>editorial.publications.some(p=>p.topics.includes(t.id))).map(t=>'learn/topic-'+t.id+'.html')])]
 return {pages:new Map(readdirSync(resolve(ROOT,'learn')).filter(p=>p.endsWith('.html')).map(p=>['learn/'+p,read('learn/'+p)])),options:{routes,sitemap:read('learn/sitemap.xml'),robots:read('learn/robots.txt')}}
}
const validate=f=>validateLearnDiscovery(f.pages,f.options)
const mutate=(f,path,change)=>f.pages.set(path,change(f.pages.get(path)))
test('all generator families satisfy metadata and all listed routes remain reachable',()=>{
 const f=fixture(),result=validate(f);assert.equal(result.pages,f.options.routes.length);assert.equal(result.reachable,f.options.routes.length-Object.keys(ABOUT_ALIASES).length)
})

test('architecture is discoverable as a WebPage without article dates and with its isolated local module',()=>{
 const f=fixture(),html=f.pages.get('learn/architecture.html')
 assert.ok(f.pages.get('learn/index.html').includes('href="architecture.html"'))
 assert.ok(f.pages.get('learn/core.html').includes('href="architecture.html"'))
 assert.ok(f.pages.get('learn/evidence.html').includes('href="architecture.html"'))
 assert.match(html,/schema.org\/WebPage/)
 assert.deepEqual(html.match(/<script\b[^>]*>/g),['<script type="module" src="js/architecture.js">','<script src="js/header.js" defer>'])
 assert.doesNotMatch(html,/datePublished|SoftwareApplication/)
 const index=JSON.parse(read('learn/data/search-index.json'))
 assert.ok(index.entries.some(e=>e.href==='architecture.html'))
 assert.ok(index.entries.some(e=>e.href==='architecture.html#financial-domain-contract-layer'))
 assert.equal(index.entries.filter(e=>e.href.startsWith('architecture.html#')).length,8)
 const missing=fixture();mutate(missing,'learn/architecture.html',h=>h.replace('itemprop="url"','data-removed-url="url"'))
 assert.throws(()=>validate(missing),/WebPage lacks URL/)
})

test('all pages omit breadcrumbs and expose at most one consistent recommendation block',()=>{
 const f=fixture()
 for(const [path,html] of f.pages){
  assert.doesNotMatch(html,/aria-label="Breadcrumb"|schema.org\/BreadcrumbList|legacy-breadcrumb/,path)
  const blocks=[...html.matchAll(/class="reading-note"/g)]
  assert.ok(blocks.length<=1,path)
  if(blocks.length){assert.match(html,/id="recommended-reading-title">Recommended reading<\/h2>/);assert.match(html,/class="reading-note-grid"/);assert.match(html,/class="reading-note-card"/)}
 }
 const duplicate=fixture();mutate(duplicate,'learn/core.html',html=>html.replace('</main>','<section class="reading-note"></section></main>'));assert.throws(()=>validate(duplicate),/multiple recommended reading/)
 const breadcrumb=fixture();mutate(breadcrumb,'learn/core.html',html=>html.replace('</main>','<nav aria-label="Breadcrumb"></nav></main>'));assert.throws(()=>validate(breadcrumb),/removed breadcrumb/)
})

test('Roadmap is required and its links must still resolve',()=>{
 const path='learn/roadmap.html'
 const missing=fixture();missing.pages.delete(path)
 assert.throws(()=>validate(missing),/missing HTML output/)
 const broken=fixture();mutate(broken,path,s=>s.replace('href="#chain"','href="#missing"'))
 assert.throws(()=>validate(broken),/missing fragment/)
 const orphan=fixture()
 for(const [p,html] of orphan.pages)orphan.pages.set(p,html.replace(/href="roadmap\.html(?:#[^"]*)?"/g,'href="index.html"'))
 assert.throws(()=>validate(orphan),/orphan public HTML route/)
})
test('current listed routes are reachable within three links and Applied knowledge stays contextual',()=>{
 const f=fixture(),distance=new Map([['learn/index.html',0]]),queue=['learn/index.html']
 for(let i=0;i<queue.length;i++)for(const match of f.pages.get(queue[i]).matchAll(/<a\b[^>]*href="([^"]+)"/g)){
  if(!/^[a-z0-9-]+\.html(?:#[^" ]+)?$/.test(match[1]))continue
  const path='learn/'+match[1].split('#')[0]
  if(f.pages.has(path)&&!distance.has(path)){distance.set(path,distance.get(queue[i])+1);queue.push(path)}
 }
 for(const file of ['roadmap','governance','expert-reviewer-program']){
  const path='learn/'+file+'.html',url='https://finkore.dev/'+file+'.html'
  assert.ok(PORTAL_PATHS.includes(path)&&distance.has(path),path)
  assert.ok(f.options.sitemap.includes('<loc>'+url+'</loc>'),path)
  const html=f.pages.get(path)
  assert.ok(html.includes('rel="canonical" href="'+url+'"'),path)
  assert.ok(html.includes('property="og:url" content="'+url+'"'),path)
  assert.doesNotMatch(html,/noindex|http-equiv="refresh"/)
  assert.equal(html.match(/src="js\/header\.js"/g)?.length,1,path)
 }
 assert.equal(distance.size,f.options.routes.length-Object.keys(ABOUT_ALIASES).length)
 for(const [path,hops] of distance)assert.ok(hops<=3,`${path}: ${hops} links`)
 assert.doesNotMatch(f.pages.get('learn/publications.html'),/id="recommended-reading"/)
 for(const path of ['learn/core.html','learn/evidence.html']){
  const html=f.pages.get(path)
  assert.match(html,/id="applied-knowledge"/)
  assert.doesNotMatch(html.match(/<nav aria-label="Primary navigation">[\s\S]*?<\/nav>/)[0],/Applied knowledge/)
  const eligible=new Set(publicEditorial(ROOT).publications.map(p=>p.href))
  for(const href of ['applied-auditability.html','applied-monetary-integrity.html'])assert.equal(html.includes('href="'+href+'"'),eligible.has(href))
  assert.equal(html.includes('href="knowledge.html"'),PORTAL_PATHS.includes('learn/knowledge.html'))
 }
})
test('editorial journeys continue in the reader, independently of shared menus and footers',()=>{
 const {pages}=fixture()
 for(const [from,...destinations] of [
  ['index','evidence'],
  ['evidence','academic','code-evidence','research','coredoc'],
  ['research','finding-precision'],
  ['reviews','review-001-vandeir-silva','expert-reviewer-program'],
  ['review-001-vandeir-silva','expert-reviewer-program'],
  ['publications','evidence'],
  ['legacy','legacy-001-elaine-richardson','legacy-002-otilia-borges'],
  ['legacy-001-elaine-richardson','evidence'],
  ['legacy-002-otilia-borges','evidence'],
  ['core','coredoc'],
  ['coredoc','specification'],
  ['implementation-guide','specification'],
  ['specification','conformance'],
  ['about','governance','roadmap'],
  ['governance','roadmap','about'],
  ['roadmap','releases'],
  ['releases','roadmap'],
  ['network','contributing','expert-reviewer-program'],
  ['contributing','expert-reviewer-program'],
  ['search','evidence'],
 ]){
  const main=pages.get('learn/'+from+'.html').match(/<main\b[\s\S]*?<\/main>/)[0]
  const links=new Set([...main.matchAll(/<a\b[^>]*href="([a-z0-9-]+)\.html(?:#[^"]*)?"/g)].map(m=>m[1]))
  for(const to of destinations)assert.ok(links.has(to),from+' → '+to)
 }
 for(const [path,html] of pages)assert.doesNotMatch(html,/href="about\.html#how">Governance<\/a>/,path)
})
test('missing metadata in every current generator family is rejected',()=>{
 for(const path of ['learn/roadmap.html','learn/index.html','learn/spec-money-rounding.html','learn/coredoc.html','learn/privacy.html','learn/topic-money.html','learn/article-rounding-boundaries.html']){
  const f=fixture();mutate(f,path,s=>s.replace(/<link rel="canonical"[^>]+>/,''));assert.throws(()=>validate(f),/expected one canonical/,path)
 }
})
test('accessible SVG titles do not replace or duplicate document head metadata',()=>{
 const diagram='<svg role="img" aria-labelledby="discovery-diagram-title"><title id="discovery-diagram-title">Consumer responsibility diagram</title><desc>Guidance beside the runtime.</desc></svg>'
 const accessible=fixture();mutate(accessible,'learn/architecture.html',s=>s.replace('</main>',diagram+'</main>'))
 assert.doesNotThrow(()=>validate(accessible))
 for(const change of [
  s=>s.replace('</head>','<title>Another document title</title></head>'),
  s=>s.replace(/<title>[^<]+<\/title>/,'').replace('</main>',diagram+'</main>'),
  s=>s.replace('</head>','</head><head><title>Another head</title></head>'),
 ]){
  const f=fixture();mutate(f,'learn/architecture.html',change);assert.throws(()=>validate(f),/expected one (?:title|document head)/)
 }
 for(const [pattern,label] of [
  [/<meta name="description"[^>]+>/,'description'],
  [/<link rel="canonical"[^>]+>/,'canonical'],
  [/<meta property="og:title"[^>]+>/,'og:title'],
 ]){
  const f=fixture();mutate(f,'learn/architecture.html',s=>{const metadata=s.match(pattern)[0];return s.replace(metadata,'').replace('</main>',metadata+'</main>')})
  assert.throws(()=>validate(f),new RegExp('expected one '+label))
 }
 const bodyRedirect=fixture();mutate(bodyRedirect,'learn/architecture.html',s=>s.replace('</main>','<meta http-equiv="refresh" content="0; url=about.html" /></main>'))
 assert.throws(()=>validate(bodyRedirect),/unapproved redirect/)
 const bodyNoindex=fixture();mutate(bodyNoindex,'learn/architecture.html',s=>s.replace('</main>','<meta name="robots" content="noindex" /></main>'))
 assert.throws(()=>validate(bodyNoindex),/unexpected indexing directive/)
})
test('duplicate metadata, wrong origin/language and inconsistent social descriptions fail',()=>{
 for(const change of [s=>s.replace('<title>','<meta name="description" content="duplicate" /><title>'),s=>s.replace('https://finkore.dev/"','https://www.finkore.dev/"'),s=>s.replace('lang="en"','lang="pt"'),s=>s.replace(/(<meta property="og:description" content=")[^"]+/, '$1Incorrect')]){
  const f=fixture();mutate(f,'learn/index.html',change);assert.throws(()=>validate(f),/description|canonical|language|social/)
 }
 const f=fixture();mutate(f,'learn/core.html',s=>{const title=f.pages.get('learn/index.html').match(/<title>([^<]+)<\/title>/)[1];return s.replace(/<title>[^<]+<\/title>/,'<title>'+title+'</title>').replace(/(<meta property="og:title" content=")[^"]+/, '$1'+title)});assert.throws(()=>validate(f),/duplicate title/)
})
test('unexpected indexing directives and altered search/training permissions fail',()=>{
 const f=fixture();mutate(f,'learn/about.html',s=>s.replace('</head>','<meta name="robots" content="noindex" /></head>'));assert.throws(()=>validate(f),/indexing directive/)
 for(const robots of ['User-agent: *\nDisallow: /\n','User-agent *\nAllow: /\n',f.options.robots+'User-agent: GPTBot\nDisallow: /\n']){const f=fixture();f.options.robots=robots;assert.throws(()=>validate(f),/robots/)}
})
test('sitemap omissions, duplicates and unexpected public or held HTML fail',()=>{
 for(const change of [s=>s.replace(/<url>[\s\S]*?<\/url>/,''),s=>s.replace('</urlset>',s.match(/<url>[\s\S]*?<\/url>/)[0]+'</urlset>')]){
  const f=fixture();f.options.sitemap=change(f.options.sitemap);assert.throws(()=>validate(f),/sitemap/)
 }
 for(const path of ['learn/unregistered.html','learn/article-modernization-meaning.html','learn/private/nested.html']){const f=fixture();f.pages.set(path,f.pages.get('learn/about.html'));assert.throws(()=>validate(f),/unregistered/)}
})
test('missing fragments and real orphan routes fail independently of sitemap membership',()=>{
 const f=fixture();mutate(f,'learn/index.html',s=>s.replace('href="core.html"','href="core.html#does-not-exist"'));assert.throws(()=>validate(f),/missing fragment/)
 const g=fixture();const path='learn/core.html';for(const [p,html] of g.pages)g.pages.set(p,html.replace(/href="core\.html(?:#[^"]*)?"/g,'href="index.html"'));assert.throws(()=>validate(g),/orphan/)
})
test('malformed structured identity, author and dates fail',()=>{
 const path='learn/article-rounding-boundaries.html'
 for(const change of [s=>s.replace('https://schema.org/Article','https://schema.org/Rating'),s=>s.replace('itemprop="author"','data-removed="author"'),s=>s.replace(' min read</p>',' min read · <time itemprop="datePublished" datetime="2026-02-31">2026-02-31</time></p>'),s=>s.replace('https://finkore.dev/article-rounding-boundaries.html#article','https://unrelated.example/article')]){
  const f=fixture();mutate(f,path,change);assert.throws(()=>validate(f),/microdata|author|breadcrumb|datePublished|identity/)
 }
})
test('metadata and recommended reading escape payloads without permitting executable markup',()=>{
 const payload='\"><script>alert(1)</script>&'
 const graph=renderLearnOpenGraph({title:payload,description:payload,path:'about.html'})
 assert.ok(graph.includes('&lt;script&gt;'));assert.ok(!graph.includes('<script>'))
 const reading=renderRecommendedReading([{label:payload,items:[{href:'publications.html',title:payload,description:payload,meta:payload}]}])
 assert.ok(!reading.includes('<script>'));assert.ok(reading.includes('&lt;script&gt;'))
 for(const href of ['javascript:alert(1)','data:text/html,bad','https://user:password@example.org/'])assert.throws(()=>renderRecommendedReading([{label:'Unsafe',items:[{href,title:'Bad'}]}]))
 assert.equal(renderRecommendedReading([{label:'Empty',items:[]}]),'')
 const html=read('learn/article-rounding-boundaries.html')
 assert.equal(hasUnsupportedLearnInteraction('learn/article-rounding-boundaries.html',html.replace('</head>','<script type="application/ld+json">{"@type":"Article"}</script></head>')),true)
})
test('public article dates follow actual source records and About uses accepted identity',()=>{
 const f=fixture();for(const p of publicEditorial(ROOT).publications.filter(p=>p.format==='article')){
  const html=f.pages.get('learn/'+p.href);assert.ok(html.includes('itemprop="author"'))
  assert.match(html,/<div class="reading">\s*<article id="story" class="prose" tabindex="-1">/,p.href)
  assert.doesNotMatch(html,/aria-label="Article topics"/,p.href)
  assert.equal(html.includes('itemprop="datePublished"'),Boolean(p.publication_date))
  assert.equal(html.includes('itemprop="dateModified"'),Boolean(p.revision_date))
  if(p.publication_date)assert.ok(html.includes('datetime="'+p.publication_date+'"'))
 }
 for(const [path,html] of f.pages){
  assert.doesNotMatch(html,/Evidence &(?:amp;)? attribution|article-citation|No publication date asserted|Publication date not recorded/i,path)
 }
 assert.match(f.pages.get('learn/about.html'),/<title>About FinKore: financial software, open to investigation/)
 assert.ok([...f.pages.values()].every(s=>!s.includes('content="FinKore — Define once. Build many times."')))
})

test('About compatibility metadata is preserved and the Governance reader cannot redirect',()=>{
 const f=fixture();validate(f)
 assert.deepEqual(ABOUT_ALIASES,{'learn/founder.html':'about.html#who','learn/initiative.html':'about.html#what'})
 for(const change of [
  html=>html.replace('</head>','<meta http-equiv="refresh" content="0; url=about.html#how" /></head>'),
  html=>html.replace('</head>','<meta name="robots" content="noindex, follow" /></head>'),
  html=>html.replace('href="https://finkore.dev/governance.html"','href="https://finkore.dev/about.html"'),
 ]){
  const bad=fixture();mutate(bad,'learn/governance.html',change)
  assert.throws(()=>validate(bad),/redirect|indexing|canonical/)
  assert.equal(hasUnsupportedLearnInteraction('learn/governance.html',bad.pages.get('learn/governance.html')),true)
 }
 for(const [path,target]of Object.entries(ABOUT_ALIASES)){
  assert.ok(f.pages.get(path).includes('content="0; url='+target+'"'))
  assert.equal(hasUnsupportedLearnInteraction(path,f.pages.get(path)),false)
  assert.ok(!f.options.sitemap.includes('https://finkore.dev/'+path.slice(6)))
  for(const change of [s=>s.replace('0; url='+target,'0; url=https://unapproved.example/'),s=>s.replace('noindex, follow','index, follow'),s=>s.replace('href="https://finkore.dev/about.html"','href="https://finkore.dev/'+path.slice(6)+'"')]){
   const bad=fixture();mutate(bad,path,change);assert.throws(()=>validate(bad),/redirect|indexing|canonical/)
  }
 }
 const unexpected=fixture();mutate(unexpected,'learn/core.html',s=>s.replace('</head>','<meta http-equiv="refresh" content="0; url=about.html" /></head>'));assert.throws(()=>validate(unexpected),/unapproved redirect/)
 assert.equal(hasUnsupportedLearnInteraction('learn/core.html',unexpected.pages.get('learn/core.html')),true)
})

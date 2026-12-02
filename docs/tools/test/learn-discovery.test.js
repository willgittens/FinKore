// SPDX-License-Identifier: MPL-2.0
/** Tests discovery regressions in public artifact data; no financial behavior is defined or executed. */
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {validateLearnDiscovery} from '../learn-discovery.js'
import {renderLearnOpenGraph,renderLearnBreadcrumbs,LEARN_PAGES} from '../build-learn-pages.js'
import {PORTAL_PATHS} from '../learn-portal-pages.js'
import {publicEditorial} from '../editorial-publications.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
const ROOT=resolve(import.meta.dirname,'../../..'),read=path=>readFileSync(resolve(ROOT,path),'utf8')
function fixture(){
 const editorial=publicEditorial(ROOT)
 const routes=[...new Set([...LEARN_PAGES.map(p=>p.output),...PORTAL_PATHS,'learn/coredoc.html','learn/privacy.html',...editorial.publications.filter(p=>p.format==='article').map(p=>'learn/'+p.href),...editorial.topics.filter(t=>editorial.publications.some(p=>p.topics.includes(t.id))).map(t=>'learn/topic-'+t.id+'.html')])]
 return {pages:new Map(readdirSync(resolve(ROOT,'learn')).filter(p=>p.endsWith('.html')).map(p=>['learn/'+p,read('learn/'+p)])),options:{routes,sitemap:read('learn/sitemap.xml'),robots:read('learn/robots.txt')}}
}
const validate=f=>validateLearnDiscovery(f.pages,f.options)
const mutate=(f,path,change)=>f.pages.set(path,change(f.pages.get(path)))
test('all registered generator families satisfy discovery metadata and are reachable',()=>{
 const f=fixture(),result=validate(f);assert.equal(result.pages,f.options.routes.length);assert.equal(result.reachable,result.pages)
})

test('every non-home page has one typed visible breadcrumb ending at its own route',()=>{
 const f=fixture()
 for(const [path,html] of f.pages){
  const paths=[...html.matchAll(/<nav\b[^>]*aria-label="Breadcrumb"[^>]*>([\s\S]*?)<\/nav>/g)]
  if(path==='learn/index.html'){assert.equal(paths.length,0);continue}
  assert.equal(paths.length,1,path)
  assert.match(paths[0][0],/itemtype="https:\/\/schema.org\/BreadcrumbList"/)
  const links=[...paths[0][1].matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)]
  assert.equal(links[0][1],'index.html',path)
  assert.equal(links.at(-1)[1],path.slice(6),path)
  assert.match(links.at(-1)[0],/aria-current="page"/)
 }
})

test('current public routes are reachable within three links and Applied knowledge stays contextual',()=>{
 const f=fixture(),distance=new Map([['learn/index.html',0]]),queue=['learn/index.html']
 for(let i=0;i<queue.length;i++)for(const match of f.pages.get(queue[i]).matchAll(/<a\b[^>]*href="([^"]+)"/g)){
  if(!/^[a-z0-9-]+\.html(?:#[^" ]+)?$/.test(match[1]))continue
  const path='learn/'+match[1].split('#')[0]
  if(f.pages.has(path)&&!distance.has(path)){distance.set(path,distance.get(queue[i])+1);queue.push(path)}
 }
 assert.equal(distance.size,f.pages.size)
 for(const [path,hops] of distance)assert.ok(hops<=3,`${path}: ${hops} links`)
 for(const path of ['learn/core.html','learn/evidence.html','learn/publications.html']){
  const html=f.pages.get(path)
  assert.match(html,/id="applied-knowledge"/)
  assert.doesNotMatch(html.match(/<nav aria-label="Primary navigation">[\s\S]*?<\/nav>/)[0],/Applied knowledge/)
  const eligible=new Set(publicEditorial(ROOT).publications.map(p=>p.href))
  for(const href of ['applied-auditability.html','applied-monetary-integrity.html'])assert.equal(html.includes('href="'+href+'"'),eligible.has(href))
  assert.equal(html.includes('href="knowledge.html"'),PORTAL_PATHS.includes('learn/knowledge.html'))
 }
})
test('missing metadata in every current generator family is rejected',()=>{
 for(const path of ['learn/index.html','learn/spec-money-rounding.html','learn/coredoc.html','learn/privacy.html','learn/topic-money.html','learn/article-rounding-boundaries.html']){
  const f=fixture();mutate(f,path,s=>s.replace(/<link rel="canonical"[^>]+>/,''));assert.throws(()=>validate(f),/expected one canonical/,path)
 }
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
test('malformed structured identity, author, dates and breadcrumb order fail',()=>{
 const path='learn/article-rounding-boundaries.html'
 for(const change of [s=>s.replace('https://schema.org/Article','https://schema.org/Rating'),s=>s.replace('itemprop="author"','data-removed="author"'),s=>s.replace('itemprop="position" content="2"','itemprop="position" content="9"'),s=>s.replace('No publication date asserted','<time itemprop="datePublished" datetime="2026-02-31">2026-02-31</time>'),s=>s.replace('https://finkore.dev/article-rounding-boundaries.html#article','https://unrelated.example/article')]){
  const f=fixture();mutate(f,path,change);assert.throws(()=>validate(f),/microdata|author|breadcrumb|datePublished|identity/)
 }
})
test('metadata and breadcrumb text escape payloads without permitting executable markup',()=>{
 const payload='\"><script>alert(1)</script>&'
 const graph=renderLearnOpenGraph({title:payload,description:payload,path:'about.html'})
 assert.ok(graph.includes('&lt;script&gt;'));assert.ok(!graph.includes('<script>'))
 const breadcrumbs=renderLearnBreadcrumbs([['index.html','FinKore'],['publications.html',payload]])
 assert.ok(!breadcrumbs.includes('<script>'));assert.ok(breadcrumbs.includes('&lt;script&gt;'))
 assert.throws(()=>renderLearnBreadcrumbs([['index.html','FinKore'],['javascript:alert(1)','Bad']]),/Unsupported breadcrumb/)
 const html=read('learn/article-rounding-boundaries.html')
 assert.equal(hasUnsupportedLearnInteraction('learn/article-rounding-boundaries.html',html.replace('</head>','<script type="application/ld+json">{"@type":"Article"}</script></head>')),true)
})
test('public article dates follow actual source records and About uses accepted identity',()=>{
 const f=fixture();for(const p of publicEditorial(ROOT).publications.filter(p=>p.format==='article')){
  const html=f.pages.get('learn/'+p.href);assert.ok(html.includes('itemprop="author"'))
  assert.equal(html.includes('itemprop="datePublished"'),Boolean(p.publication_date))
  assert.equal(html.includes('itemprop="dateModified"'),Boolean(p.revision_date))
  if(p.publication_date)assert.ok(html.includes('datetime="'+p.publication_date+'"'));else assert.ok(html.includes('No publication date asserted'))
 }
 assert.match(f.pages.get('learn/about.html'),/<title>About FinKore: financial software, open to investigation/)
 assert.ok([...f.pages.values()].every(s=>!s.includes('content="FinKore — Define once. Build many times."')))
})

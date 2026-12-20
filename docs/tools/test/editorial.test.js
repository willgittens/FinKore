// SPDX-License-Identifier: MPL-2.0
// Exercises editorial permissions, source integrity, isolation, revisions and
// generated publication discovery in disposable fixtures; no financial execution.
import test from 'node:test'
import assert from 'node:assert/strict'
import {cpSync,mkdtempSync,mkdirSync,readFileSync,writeFileSync,rmSync,existsSync,symlinkSync,readdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,dirname,resolve} from 'node:path'
import {readEditorial,publicEditorial,REGISTRY,approvalFingerprint,verifySource,validateTransition,editorialPath,publicationFeed,sha256,validatePublicEditorialSources} from '../editorial-publications.js'
import {editorialInbox,INBOX,syncInbox,reviewTree} from '../editorial.js'
import {buildPortal} from '../build-learn-portal.js'
import {LEARN_PAGES,renderLearnPage} from '../build-learn-pages.js'
import {readLearnAssetVersion} from '../build-learn-assets.js'
import {validateReleaseContent} from '../check-release-content.js'
import {readKnowledge,KNOWLEDGE_SELECTION} from '../learn-knowledge.js'
const ROOT=resolve(import.meta.dirname,'../../..')
const read=(root,p)=>readFileSync(join(root,p),'utf8'),json=(root,p)=>JSON.parse(read(root,p))
function fixture(t){const root=mkdtempSync(join(tmpdir(),'finkore-editorial-test-'));t.after(()=>rmSync(root,{recursive:true,force:true}));for(const path of ['README.md','docs','spec','conformance','agentic','learn'])cpSync(join(ROOT,path),join(root,path),{recursive:true});const registry=json(ROOT,REGISTRY);for(const p of registry.publications)for(const s of p.sources)if(s.path.startsWith('experts/')){mkdirSync(dirname(join(root,s.path)),{recursive:true});cpSync(join(ROOT,s.path),join(root,s.path))}
 // Permission/approval boundary tests use a controlled pre-acceptance fixture,
 // independent of the actual project approval history and generated public pages.
 const pending=json(root,REGISTRY)
 for(const p of pending.publications.filter(p=>p.format==='article')){
  p.status=p.permission==='pending'?'awaiting_permission':'awaiting_founder_approval';p.visibility='review'
  p.approval={state:'pending',by:null,date:null,reference:null,fingerprint:null}
  p.history=p.history.filter(h=>!['approved','published','corrected','superseded','withdrawn'].includes(h.to))
  rmSync(join(root,'learn',p.href),{force:true})
 }
 writeFileSync(join(root,REGISTRY),JSON.stringify(pending))
 // This historical pre-article fixture predates the accepted architecture reader,
 // whose real body deliberately requires four approved article destinations.
 // Retain a clearly synthetic static route for portal graph tests; reader source
 // acceptance and restricted recommendations have separate generator tests.
 const architecture=join(root,'learn/architecture.html')
 writeFileSync(architecture,readFileSync(architecture,'utf8').replace(/<main\b[^>]*>[\s\S]*?<\/main>/,'<main id="main"><h1 itemprop="name">Architecture fixture</h1><p>Controlled pre-article portal fixture.</p></main>'))
 // Regenerate the two readers with optional article links using the
 // pre-approval registry. Their technical and professional paths still render.
 for(const presentation of ['engineering-prompts','founder-portfolio']){
  const page=LEARN_PAGES.find(page=>page.presentation===presentation)
  writeFileSync(join(root,page.output),renderLearnPage(page,read(root,page.source),readLearnAssetVersion(root),{root}))
 }
 // This pre-acceptance fixture has no approved article endpoints. Its synthetic
 // human selection narrows the Explorer to public evidence/contract links only.
 const knowledge=json(root,KNOWLEDGE_SELECTION);knowledge.selection=knowledge.selection.filter(s=>s.family!=='editorial');writeFileSync(join(root,KNOWLEDGE_SELECTION),JSON.stringify(knowledge))
 const preview=readKnowledge(root,{review:true});knowledge.approval={state:'recorded',by:'Synthetic fixture human',date:'2026-12-01',reference:'docs/institutional/decision-log.md#fixture-editorial-explorer-selection',fingerprint:preview.fingerprint};writeFileSync(join(root,KNOWLEDGE_SELECTION),JSON.stringify(knowledge))
 writeFileSync(join(root,'docs/institutional/decision-log.md'),read(root,'docs/institutional/decision-log.md')+'\n## Fixture editorial explorer selection\n\nknowledge.html '+preview.fingerprint+'\n')
 buildPortal(root)
 return root}
function mutate(root,fn){const r=json(root,REGISTRY);fn(r);writeFileSync(join(root,REGISTRY),JSON.stringify(r));return r}
function receipt(root,p,body){const fingerprint=approvalFingerprint(p,body),suffix=fingerprint.slice(0,8);p.approval={state:'recorded',by:'Synthetic fixture human approver',date:'2026-11-25',reference:'docs/institutional/decision-log.md#fixture-'+p.id.toLowerCase()+'-approval-'+suffix,fingerprint};const log=join(root,'docs/institutional/decision-log.md');writeFileSync(log,readFileSync(log,'utf8')+`\n## Fixture ${p.id} approval ${suffix}\n\n${p.id}\n\n${p.approval.fingerprint}\n`)}
function approve(root,id='PUB-0009'){return mutate(root,r=>{const p=r.publications.find(p=>p.id===id);p.status='approved';p.visibility='public';p.history.push({from:'awaiting_founder_approval',to:'approved',date:'2026-11-25',by:'Synthetic fixture human approver',reason:'Test receipt only; not approval of real content'});receipt(root,p,read(root,p.body))})}
test('accepted registry preserves six original approved manuscripts and two derivative permission holds',()=>{const all=readEditorial(ROOT,{verifySources:true,review:true}),r={publications:all.publications.filter(p=>Number(p.id.slice(4))<=16)},articles=r.publications.filter(p=>p.format==='article');assert.equal(r.publications.filter(p=>p.visibility==='public').length,14);assert.equal(r.publications.filter(p=>p.visibility==='review').length,2);assert.equal(articles.filter(p=>p.approval.state==='recorded'&&p.status==='approved').length,6);for(const p of articles){assert.equal(p.publication_date,null);if(p.visibility==='review'){assert.equal(p.permission,'pending');assert.equal(p.approval.state,'pending')}else assert.equal(p.approval.date,'2026-11-26')}})
test('engineering questions keep their contract paths when related articles are held',t=>{
 const root=fixture(t),page=read(root,'learn/evidence.html')
 for(const route of ['article-approval-current-effectiveness.html','article-audit-logs-financial-history.html']){
  assert.ok(read(ROOT,'learn/evidence.html').includes(`href="${route}"`))
  assert.ok(!page.includes(`href="${route}"`))
 }
 assert.match(page,/spec-approvals-conditions\.html#approval-condition-006/)
 assert.match(page,/coredoc\.html#core-003-3/)
 const prompts=read(root,'learn/engineering-prompts.html')
 assert.doesNotMatch(prompts,/href="applied-(?:auditability|monetary-integrity)\.html"/)
 assert.match(prompts,/href="evidence\.html#historical-correction"/)
 assert.match(prompts,/id="rounding-pilot"/)
 const portfolio=read(root,'learn/founder-cases.html')
 assert.doesNotMatch(portfolio,/href="article-(?:kofbank|java-payment-core)-case-study\.html"/)
 assert.match(portfolio,/id="engineering-decisions-behind-finkore"/)
})
test('schema rejects duplicate IDs/routes, invalid types/statuses/topics, missing author and private fields',t=>{const root=fixture(t),original=read(root,REGISTRY);for(const change of [r=>r.publications.push(r.publications[0]),r=>{r.publications[1].href=r.publications[0].href},r=>{r.publications[8].type='financial_advice'},r=>{r.publications[8].status='approved_by_ai'},r=>{r.publications[8].topics=['invented']},r=>{r.publications[8].authors=[]},r=>{r.publications[8].private_contact='RESTRICTED'}]){writeFileSync(join(root,REGISTRY),original);mutate(root,change);assert.throws(()=>readEditorial(root),/schema|Duplicate|topic/i)}})
test('dates, revision chronology and invented article publication events fail closed',t=>{const root=fixture(t),original=read(root,REGISTRY);for(const change of [p=>{p.publication_date='2026-02-30'},p=>{p.revision_date='2026-11-25'},p=>{p.publication_date='2026-11-25'}]){writeFileSync(join(root,REGISTRY),original);mutate(root,r=>change(r.publications[8]));assert.throws(()=>readEditorial(root),/date|Revision|event/i)}})
test('workflow rejects skipped approval, discontinuous history and AI authorization',t=>{assert.throws(()=>validateTransition('draft','published'),/transition/);assert.equal(validateTransition('draft','under_review'),true);const root=fixture(t);approve(root);mutate(root,r=>{r.publications[8].history.at(-1).by='AI editorial assistant'});assert.throws(()=>readEditorial(root),/AI cannot/)} )
test('draft visibility and missing permission cannot bypass explicit human approval',t=>{const root=fixture(t),original=read(root,REGISTRY);mutate(root,r=>{r.publications[8].visibility='public'});assert.throws(()=>readEditorial(root),/Draft/);writeFileSync(join(root,REGISTRY),original);approve(root);mutate(root,r=>{r.publications[8].permission='pending'});assert.throws(()=>readEditorial(root),/permission/)} )
test('approval binds body, consequential metadata, source hashes and an attributable receipt',t=>{const root=fixture(t);approve(root);assert.ok(publicEditorial(root).publications.some(p=>p.id==='PUB-0009'));const original=read(root,REGISTRY),body=read(root,'docs/institutional/editorial/articles/PUB-0009.md');writeFileSync(join(root,'docs/institutional/editorial/articles/PUB-0009.md'),body+'\nChanged claim.\n');assert.throws(()=>readEditorial(root),/stale/);writeFileSync(join(root,'docs/institutional/editorial/articles/PUB-0009.md'),body);for(const change of [p=>{p.title='Stronger claim'},p=>{p.sources[0].sha256='a'.repeat(64)},p=>{p.approval.reference='docs/institutional/decision-log.md#m07-acceptance'}]){writeFileSync(join(root,REGISTRY),original);mutate(root,r=>change(r.publications[8]));assert.throws(()=>readEditorial(root),/stale|receipt/)}})
test('changed or missing canonical sources and identifiers cannot be reported as current',t=>{const root=fixture(t),source=json(root,REGISTRY).publications[11].sources[0];writeFileSync(join(root,source.path),read(root,source.path)+'\nChanged source.\n');assert.throws(()=>verifySource(root,source),/source changed/);rmSync(join(root,source.path));assert.throws(()=>verifySource(root,source));assert.throws(()=>verifySource(ROOT,{...json(ROOT,REGISTRY).publications[8].sources[0],source_id:'NONEXISTENT-IDENTITY'}),/Missing source identity/)})
test('public outputs exclude every new manuscript title, route, marker and draft relationship',t=>{const root=fixture(t);mutate(root,r=>{r.publications[8].title='UNAPPROVED_PRIVATE_TITLE';r.publications[0].related.push({id:'PUB-0009',type:'extends',basis:'editorial',reason:'PRIVATE_RELATION_REASON'})});writeFileSync(join(root,'docs/institutional/editorial/articles/PUB-0009.md'),'# UNAPPROVED_PRIVATE_TITLE\n\nPRIVATE_BODY_MARKER\n');const out=buildPortal(root).outputs;for(const value of out.values())assert.doesNotMatch(value,/UNAPPROVED_PRIVATE_TITLE|PRIVATE_BODY_MARKER|PRIVATE_RELATION_REASON|article-last-cent-policy/);assert.equal(out.has('learn/article-last-cent-policy.html'),false)})
test('restricted manuscripts are not opened by ordinary builds or local review',t=>{const root=fixture(t);mutate(root,r=>{r.publications[8].visibility='restricted';r.publications[8].permission='restricted'});rmSync(join(root,'docs/institutional/editorial/articles/PUB-0009.md'));assert.doesNotThrow(()=>buildPortal(root));const result=reviewTree(root);t.after(()=>rmSync(result.directory,{recursive:true,force:true}));assert.equal(result.drafts,json(root,REGISTRY).publications.filter(p=>p.format==='article'&&p.visibility==='review').length);assert.equal(existsSync(join(result.directory,'article-last-cent-policy.html')),false)})
test('approved article drives one route, index, topics, search and sitemap without exposing drafts',t=>{const root=fixture(t);approve(root);const out=buildPortal(root).outputs;assert.ok(out.has('learn/article-last-cent-policy.html'));for(const p of ['learn/publications.html','learn/topic-allocation.html','learn/data/search-index.json','learn/sitemap.xml'])assert.match(out.get(p),/article-last-cent-policy/);const pub=JSON.parse(out.get('learn/data/publications.json')).entries.find(p=>p.publication_id==='PUB-0009');assert.equal(pub.id,'PUB-0009');assert.equal(pub.publication_date,null);assert.equal(pub.related.length,0);assert.doesNotMatch(out.get('learn/feed.xml'),/finkore-publication-PUB-0009/);assert.doesNotMatch(out.get('learn/article-last-cent-policy.html'),/Draft for founder review/)})
test('RSS preserves Core identity, stable article IDs and actual date-only publication semantics',t=>{const root=fixture(t);approve(root);mutate(root,r=>{const p=r.publications[8];p.status='published';p.publication_date='2026-11-25';p.history.push({from:'approved',to:'published',date:'2026-11-25',by:'Synthetic fixture human approver',reason:'Fixture recorded publication event'})});const out=buildPortal(root).outputs,feed=out.get('learn/feed.xml');assert.match(feed,/finkore-core-2.0.5/);assert.equal((feed.match(/finkore-publication-PUB-0009/g)??[]).length,1);assert.match(feed,/2026-11-25/);assert.doesNotMatch(feed,/<pubDate>|T00:00/);assert.throws(()=>publicationFeed([JSON.parse(out.get('learn/data/publications.json')).entries.at(-1),JSON.parse(out.get('learn/data/publications.json')).entries.at(-1)]),/Duplicate/)})
test('material correction retains identity and displays a notice; withdrawal retains a safe tombstone',t=>{const root=fixture(t);approve(root);mutate(root,r=>{const p=r.publications[8];p.status='published';p.publication_date='2026-11-25';p.history.push({from:'approved',to:'published',date:'2026-11-25',by:'Fixture human',reason:'Fixture event'})});mutate(root,r=>{const p=r.publications[8];p.status='corrected';p.revision_date='2026-11-25';p.corrections.push({date:'2026-11-25',kind:'clarification',summary:'Fixture clarification notice'});p.history.push({from:'published',to:'corrected',date:'2026-11-25',by:'Fixture human',reason:'Fixture correction'});receipt(root,p,read(root,p.body))});let out=buildPortal(root).outputs;assert.match(out.get('learn/article-last-cent-policy.html'),/Fixture clarification notice/);assert.match(out.get('learn/feed.xml'),/finkore-publication-PUB-0009/);mutate(root,r=>{const p=r.publications[8];p.status='withdrawn';p.corrections.push({date:'2026-11-25',kind:'withdrawal',summary:'Fixture withdrawal notice'});p.history.push({from:'corrected',to:'withdrawn',date:'2026-11-25',by:'Fixture human',reason:'Fixture withdrawal'});receipt(root,p,'')});rmSync(join(root,'docs/institutional/editorial/articles/PUB-0009.md'));out=buildPortal(root).outputs;assert.match(out.get('learn/article-last-cent-policy.html'),/Fixture withdrawal notice/);assert.doesNotMatch(out.get('learn/article-last-cent-policy.html'),/A payment of 10.00/);assert.doesNotMatch(out.get('learn/feed.xml'),/finkore-publication-PUB-0009/);const entries=JSON.parse(out.get('learn/data/search-index.json')).entries;const records=entries.filter(entry=>entry.href.startsWith('article-last-cent-policy.html'));assert.equal(records.length,1);assert.equal(records[0].content,'');assert.deepEqual(records[0].headings,[]);assert.match(records[0].excerpt,/Withdrawn publication/)})
test('unregistered generated article files are rejected instead of leaving a withdrawn draft accessible',t=>{const root=fixture(t);writeFileSync(join(root,'learn/article-unregistered.html'),'PRIVATE_OR_OBSOLETE');assert.throws(()=>buildPortal(root),/Unregistered editorial output/);assert.equal(read(root,'learn/article-unregistered.html'),'PRIVATE_OR_OBSOLETE')})
test('scan deduplicates candidates, detects changes and never creates or approves a manuscript',t=>{const root=fixture(t),before=read(root,REGISTRY),manuscripts=readdirSync(join(root,'docs/institutional/editorial/articles')).length;const first=editorialInbox(root);assert.equal(first.candidates.length,new Set(first.candidates.map(c=>c.id)).size);syncInbox(root);assert.equal(syncInbox(root).changed,false);mutate(root,r=>{r.publications[8].opportunities=[]});assert.throws(()=>syncInbox(root,{check:true}),/stale/);assert.equal(readdirSync(join(root,'docs/institutional/editorial/articles')).length,manuscripts);assert.notEqual(read(root,REGISTRY),before);assert.equal(json(root,REGISTRY).publications[8].approval.state,'pending')})
test('review output stays outside repository, omits canonical claims and serves no backlog or distribution drafts',t=>{const root=fixture(t);assert.throws(()=>reviewTree(root,{directory:join(root,'learn/review')}),/outside/);const preview=reviewTree(root);t.after(()=>rmSync(preview.directory,{recursive:true,force:true}));assert.match(read(preview.directory,'article-last-cent-policy.html'),/Draft for founder review|noindex/);assert.doesNotMatch(read(preview.directory,'article-last-cent-policy.html'),/rel="canonical"/);for(const p of ['backlog.json','inbox.json','distribution/packages.md'])assert.equal(existsSync(join(preview.directory,p)),false);assert.match(read(preview.directory,'robots.txt'),/Disallow: \//)})
test('source traversal and file/directory symlinks cannot enter editorial reads',t=>{const root=fixture(t),outside=mkdtempSync(join(tmpdir(),'finkore-editorial-outside-'));t.after(()=>rmSync(outside,{recursive:true,force:true}));writeFileSync(join(outside,'private.txt'),'PRIVATE');symlinkSync(join(outside,'private.txt'),join(root,'outside.txt'));assert.throws(()=>editorialPath(root,'../escape'),/Invalid/);assert.throws(()=>editorialPath(root,'outside.txt'),/symlink/);symlinkSync(join(outside,'absent'),join(root,'dangling'));assert.throws(()=>editorialPath(root,'dangling/file.md'),/symlink/)})
test('complete output is deterministic, checks do not write and canonical inputs remain unchanged',t=>{const root=fixture(t),inputs=[REGISTRY,'spec/money/rounding.md','conformance/money/rounding.json','docs/institutional/founder/case-studies.md'],before=inputs.map(p=>sha256(read(root,p)));const first=buildPortal(root),second=buildPortal(root);assert.equal(second.changed.length,0);assert.equal(buildPortal(root,{check:true}).changed.length,0);assert.deepEqual(inputs.map(p=>sha256(read(root,p))),before);assert.equal(first.outputs.get('learn/feed.xml'),second.outputs.get('learn/feed.xml'))})

test('new manuscripts cannot claim the grandfathered existing-reader approval path',t=>{const root=fixture(t);mutate(root,r=>{const p=r.publications[8];p.format='existing_reader';p.body=null;p.legacy_id='invented-existing-reader';p.visibility='public';p.status='approved';p.history=[];p.approval={state:'recorded',by:'Founder',date:'2026-11-25',reference:'docs/institutional/decision-log.md#m07-acceptance',fingerprint:null}});assert.throws(()=>publicEditorial(root),/Unregistered existing reader/)})
test('release discovery preserves historical identity and includes the actual current release once',t=>{
 const root=fixture(t),first=buildPortal(root),second=buildPortal(root)
 assert.deepEqual(second.changed,[])
 const entries=JSON.parse(first.outputs.get('learn/data/publications.json')).entries
 const historical=entries.find(p=>p.publication_id==='PUB-0004'),current=entries.find(p=>p.publication_id==='PUB-0021')
 assert.equal(historical.id,'core-2.0.5');assert.equal(historical.publication_date,'2026-11-24')
 assert.equal(current.id,'core-2.1.0');assert.equal(current.publication_date,'2026-11-30')
 assert.equal(current.href,'releases.html#finkore-core-210-2026-11-30')
 for(const [id,p] of [['2.0.5',historical],['2.1.0',current]]){
  assert.equal((first.outputs.get('learn/feed.xml').match(new RegExp('finkore-core-'+id.replaceAll('.','\\.'),'g'))??[]).length,1)
  assert.ok(!first.outputs.get('learn/publications.html').includes(p.href))
  assert.ok(first.outputs.get('learn/topic-architecture.html').includes(p.href))
  assert.ok(JSON.parse(first.outputs.get('learn/data/search-index.json')).entries.some(e=>e.href===p.href))
 }
 assert.doesNotMatch(first.outputs.get('learn/feed.xml'),/<pubDate>|T00:00/)
})
test('release records reject date-only, invented, changed-event and article-bypass evidence',t=>{
 const root=fixture(t),original=read(root,REGISTRY)
 for(const change of [p=>{delete p.release},p=>{p.release.tag='9.9.9'},p=>{p.release.published_at='2026-11-30T00:00:00Z'},p=>{p.release.published_at='2026-02-30T21:14:12Z'},p=>{p.release.reference='https://example.com/release'},p=>{p.summary='Invented release claims'},p=>{p.publication_date='2026-12-01'},p=>{p.body='docs/institutional/editorial/articles/PUB-0019.md'},p=>{p.format='existing_reader'},p=>{p.approval.reference='docs/institutional/decision-log.md#m08-acceptance'}]){
  writeFileSync(join(root,REGISTRY),original);mutate(root,r=>change(r.publications.find(p=>p.id==='PUB-0021')))
  assert.throws(()=>readEditorial(root),/Release|release|Unregistered|receipt/)
 }
})
test('current-release omission and a future dated heading fail before public writes',t=>{
 const root=fixture(t),registry=read(root,REGISTRY),notes=read(root,'docs/releases/README.md'),before=read(root,'learn/feed.xml')
 mutate(root,r=>{r.publications=r.publications.filter(p=>p.id!=='PUB-0021')})
 assert.throws(()=>buildPortal(root),/Current published Core release is missing/);assert.equal(read(root,'learn/feed.xml'),before)
 writeFileSync(join(root,REGISTRY),registry)
 writeFileSync(join(root,'docs/releases/README.md'),notes.replace('## Unreleased','## FinKore Core 9.9.9 — 2099-01-01\n\nA dated heading alone is not a publication event.\n\n## Unreleased'))
 assert.throws(()=>buildPortal(root),/Latest dated release differs/);assert.equal(read(root,'learn/feed.xml'),before)
})
test('historical release identity cannot be reassigned to the current release profile or an alias',t=>{
 const root=fixture(t),original=read(root,REGISTRY)
 mutate(root,r=>{r.publications.find(p=>p.id==='PUB-0004').href='releases.html#invented-alias'})
 assert.throws(()=>readEditorial(root),/Existing release identity, route or date/)
 writeFileSync(join(root,REGISTRY),original)
 mutate(root,r=>{const current=r.publications.find(p=>p.id==='PUB-0021');r.publications=r.publications.filter(p=>p.id!=='PUB-0004');current.id='PUB-0004'})
 assert.throws(()=>readEditorial(root),/Original reader identities cannot become release records/)
})
test('approved engineering articles retain undated metadata and reach every public discovery surface',()=>{
 const result=buildPortal(ROOT,{check:true}),entries=JSON.parse(result.outputs.get('learn/data/publications.json')).entries
 for(const id of ['PUB-0019','PUB-0020']){
  const p=entries.find(p=>p.publication_id===id);assert.ok(p);assert.equal(p.status,'approved');assert.equal(p.publication_date,null);assert.equal(p.revision_date,null)
  const html=result.outputs.get('learn/'+p.href);assert.match(html,/itemtype="https:\/\/schema.org\/Article"/);assert.doesNotMatch(html,/Draft for founder review|itemprop="datePublished"|itemprop="dateModified"/)
  for(const path of ['learn/publications.html','learn/data/search-index.json','learn/sitemap.xml',...p.topics.map(t=>'learn/topic-'+t+'.html')])assert.ok(result.outputs.get(path).includes(p.href),path)
  assert.ok(!result.outputs.get('learn/feed.xml').includes(id))
 }
 const held=readEditorial(ROOT).publications.filter(p=>p.permission==='pending')
 for(const p of held)for(const value of result.outputs.values())assert.ok(!value.includes(p.href),'Held route leaked: '+p.href)
})
test('existing readers cannot silently change identity or use article-only withdrawal handling',t=>{const root=fixture(t),original=read(root,REGISTRY);for(const change of [p=>{p.authors[0].name='Unapproved person'},p=>{p.href='article-secret.html'},p=>{p.status='withdrawn';p.corrections=[{date:'2026-11-25',kind:'withdrawal',summary:'Notice'}]}]){writeFileSync(join(root,REGISTRY),original);mutate(root,r=>change(r.publications[4]));assert.throws(()=>readEditorial(root),/existing reader|Existing reader/)}})
test('scanner rejects a dangling inbox symlink before any outside file can be created',t=>{
 const root=fixture(t),outside=mkdtempSync(join(tmpdir(),'finkore-inbox-outside-'))
 t.after(()=>rmSync(outside,{recursive:true,force:true}))
 const file=join(root,INBOX),target=join(outside,'inbox.json')
 rmSync(file);symlinkSync(target,file)
 assert.throws(()=>syncInbox(root),/symlink/)
 assert.throws(()=>syncInbox(root,{check:true}),/symlink/)
 assert.equal(existsSync(target),false)
})
test('review destination rejects a symlink ancestor pointing back into the public tree',t=>{const root=fixture(t),outside=mkdtempSync(join(tmpdir(),'finkore-review-link-'));t.after(()=>rmSync(outside,{recursive:true,force:true}));symlinkSync(join(root,'learn'),join(outside,'alias'));assert.throws(()=>reviewTree(root,{directory:join(outside,'alias','unapproved-review')}),/symlink/);assert.equal(existsSync(join(root,'learn/unapproved-review')),false)})
test('stale restricted HTML is refused before a review tree copies any public content',t=>{const root=fixture(t);mutate(root,r=>{r.publications[8].visibility='restricted';r.publications[8].permission='restricted'});writeFileSync(join(root,'learn/article-last-cent-policy.html'),'RESTRICTED_STALE_HTML');assert.throws(()=>reviewTree(root),/Unregistered editorial output/)})
test('publication gate checks current public article sources without making ordinary rendering require optional catalogs',t=>{const root=fixture(t);approve(root);const path='docs/institutional/research-methodology/cases.md';writeFileSync(join(root,path),read(root,path)+'\nChanged source scope.\n');assert.doesNotThrow(()=>buildPortal(root));assert.throws(()=>validatePublicEditorialSources(root),/Editorial source changed/);assert.throws(()=>validateReleaseContent(root),/Editorial source changed/)})

test('historical release navigation and synchronized evaluation examples do not excuse stale current claims',t=>{
 const root=fixture(t);approve(root,'PUB-0016');buildPortal(root)
 const errors=()=>{try{validateReleaseContent(root);return ''}catch(error){return error.message}}
 const article='learn/article-inspectable-conformance-claim.html',index='learn/topic-architecture.html'
 const originalArticle=read(root,article),originalIndex=read(root,index)
 assert.match(originalArticle,/A hypothetical report could say:[\s\S]*was evaluated against Core 2\.0\.5 using/)
 assert.match(originalIndex,/<a href="releases\.html#finkore-core-205-2026-11-24">FinKore Core 2\.0\.5<\/a>/)
 assert.doesNotMatch(errors(),/learn\/(?:article-inspectable-conformance-claim|publications|topic-architecture|topic-conformance)\.html: stale or contradictory Core status/)
 for(const changed of [
  originalArticle.replace('was evaluated against Core 2.0.5 using','was evaluated against Core 2.0.4 using'),
  originalArticle.replace('A hypothetical report could say:','The current release is:'),
  originalArticle.replace('</main>','<p>FinKore Core 2.0.5 stable</p></main>'),
 ]){writeFileSync(join(root,article),changed);assert.match(errors(),/article-inspectable-conformance-claim\.html: stale or contradictory Core status/)}
 writeFileSync(join(root,article),originalArticle)
 for(const changed of [
  originalIndex.replace('>FinKore Core 2.0.5</a>','>FinKore Core 2.0.4</a>'),
  originalIndex.replace('releases.html#finkore-core-205-2026-11-24','releases.html#unregistered-release'),
  originalIndex.replace('</main>','<p>FinKore Core 2.0.5 stable</p></main>'),
 ]){writeFileSync(join(root,index),changed);assert.match(errors(),/topic-architecture\.html: stale or contradictory Core status/)}
})

test('superseded articles link a public successor and retain identity plus feed notice',t=>{const root=fixture(t);approve(root);mutate(root,r=>{const p=r.publications[8];p.status='published';p.publication_date='2026-11-25';p.history.push({from:'approved',to:'published',date:'2026-11-25',by:'Fixture human',reason:'Fixture event'});p.status='superseded';p.superseded_by='PUB-0001';p.revision_date='2026-11-25';p.corrections.push({date:'2026-11-25',kind:'supersession',summary:'Fixture successor notice'});p.history.push({from:'published',to:'superseded',date:'2026-11-25',by:'Fixture human',reason:'Fixture supersession'});receipt(root,p,read(root,p.body))});const out=buildPortal(root).outputs;assert.match(out.get('learn/article-last-cent-policy.html'),/Superseded interpretation[\s\S]*href="finding-allocation.html"/);assert.match(out.get('learn/feed.xml'),/finkore-publication-PUB-0009[\s\S]*Status: superseded/);assert.match(out.get('learn/article-last-cent-policy.html'),/A payment of 10.00/);const entries=JSON.parse(out.get('learn/data/search-index.json')).entries;const records=entries.filter(entry=>entry.href.startsWith('article-last-cent-policy.html'));assert.equal(records.length,1);assert.equal(records[0].content,'');assert.deepEqual(records[0].headings,[]);assert.match(records[0].excerpt,/Superseded publication/)})


test('Applied guides require their exact identity, body, route and engineering type',t=>{
 const root=fixture(t),original=read(root,REGISTRY)
 for(const change of [p=>{p.body='docs/institutional/website/applied/other.md'},p=>{p.href='applied-monetary-integrity.html'},p=>{p.body='docs/institutional/editorial/articles/PUB-0017.md';p.href='article-alias.html'},p=>{p.type='project_update'},p=>{p.id='PUB-0099'}]){
  writeFileSync(join(root,REGISTRY),original);mutate(root,r=>change(r.publications.find(p=>p.id==='PUB-0017')))
  assert.throws(()=>readEditorial(root),/registered|Duplicate/)
 }
})

test('Applied guide public eligibility uses the existing human receipt and source freshness gates',t=>{
 const root=fixture(t)
 approve(root,'PUB-0016') // The real guide links this already approved complementary reading.
 mutate(root,r=>{r.publications.find(p=>p.id==='PUB-0017').visibility='public'})
 assert.throws(()=>readEditorial(root),/Draft/)
 mutate(root,r=>{const p=r.publications.find(p=>p.id==='PUB-0017');p.status='approved';p.history.push({from:'awaiting_founder_approval',to:'approved',date:'2026-12-01',by:'Synthetic fixture human',reason:'Fixture only'});receipt(root,p,read(root,p.body));p.approval.date='2026-12-01'})
 const result=buildPortal(root).outputs
 assert.ok(result.has('learn/applied-auditability.html'))
 assert.match(result.get('learn/core.html'),/href="applied-auditability.html"/)
 assert.doesNotMatch(result.get('learn/sitemap.xml'),/applied-monetary-integrity/)
 const body='docs/institutional/website/applied/auditability.md',before=read(root,body)
 writeFileSync(join(root,body),before+'\nChanged claim.\n');assert.throws(()=>readEditorial(root),/stale/)
 writeFileSync(join(root,body),before)
 const source='docs/institutional/website/responsibilities.md'
 writeFileSync(join(root,source),read(root,source)+'\nChanged responsibility.\n')
 assert.throws(()=>readEditorial(root,{verifySources:true}),/source changed/)
})

test('unapproved or unregistered Applied output is rejected before public preview copying',t=>{
 const root=fixture(t),result=buildPortal(root).outputs
 assert.doesNotMatch(result.get('learn/sitemap.xml'),/applied-auditability|applied-monetary-integrity/)
 assert.doesNotMatch(result.get('learn/data/search-index.json'),/applied-auditability|applied-monetary-integrity/)
 writeFileSync(join(root,'learn/applied-auditability.html'),'UNAPPROVED_GUIDE_BODY')
 assert.throws(()=>reviewTree(root),/Unregistered editorial output/)
})

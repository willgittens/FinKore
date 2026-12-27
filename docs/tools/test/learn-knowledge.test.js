// SPDX-License-Identifier: MPL-2.0
// Exercises selected relationship direction, freshness, permission and rendering
// in disposable fixtures. Does not define or execute financial behavior.
import {globalHeader} from '../learn-header.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {cpSync,mkdtempSync,mkdirSync,readFileSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {resolve,join,dirname} from 'node:path'
import {knowledgeModel,readKnowledge,renderKnowledge,KNOWLEDGE_SELECTION} from '../learn-knowledge.js'
import {serialize,sha256} from '../editorial-publications.js'
import {buildPortal} from '../build-learn-portal.js'
import {validateReleaseContent} from '../check-release-content.js'
const ROOT=resolve(import.meta.dirname,'../../..')
const read=(root,path)=>readFileSync(join(root,path),'utf8')
function fixture(t){const root=mkdtempSync(join(tmpdir(),'finkore-knowledge-test-'));t.after(()=>rmSync(root,{recursive:true,force:true}));for(const path of ['README.md','docs','spec','conformance','agentic','learn'])cpSync(join(ROOT,path),join(root,path),{recursive:true});const code='experts/code-evidence/rules/CE-RULE-0001.json';mkdirSync(dirname(join(root,code)),{recursive:true});cpSync(join(ROOT,code),join(root,code));return root}
function mutate(root,path,change){const value=JSON.parse(read(root,path));change(value);writeFileSync(join(root,path),JSON.stringify(value));return value}
function approve(root){const k=readKnowledge(root,{review:true});mutate(root,KNOWLEDGE_SELECTION,s=>{s.approval={state:'recorded',by:'Synthetic fixture human',date:'2026-12-01',reference:'docs/institutional/decision-log.md#fixture-knowledge-selection',fingerprint:k.fingerprint}});writeFileSync(join(root,'docs/institutional/decision-log.md'),read(root,'docs/institutional/decision-log.md')+'\n## Fixture knowledge selection\n\nknowledge.html '+k.fingerprint+'\n')}
test('seven selected links retain their families, direction and explicit missing reverse directions',()=>{
 const k=readKnowledge(ROOT,{review:true});assert.equal(k.edges.length,7);assert.equal(new Set(k.edges.map(e=>e.family)).size,4)
 const vector=k.edges.find(e=>e.family==='vector_requirement');assert.equal(vector.target.id,'MONEY-ROUNDING-001');assert.match(vector.source.id,/^money\.divide/)
 const code=k.edges.find(e=>e.source.id==='CE-FINDING-0001');assert.match(code.type,/limits_claim.*application_policy.*partial_match/)
 const html=k.body;assert.match(html,/Incoming relationships/);assert.match(html,/No relationship selected in this direction/);assert.doesNotMatch(html,/<script|<button|<input/);assert.ok(Buffer.byteLength(html)<64*1024)
})
test('missing source, missing target, reverse direction and unsupported inference fail closed',t=>{
 const root=fixture(t),original=read(root,KNOWLEDGE_SELECTION)
 for(const change of [s=>{s.selection[0].source='MAP-9999'},s=>{s.selection[0].target='MONEY-ROUNDING-999'},s=>{s.selection[3].source='MONEY-ROUNDING-001';s.selection[3].target='CORE-001.2'},s=>{s.selection[0].family='inferred_support'},s=>{s.selection[0].confidence='proven'},s=>{s.selection=[]},s=>{s.selection.push(s.selection[0])}]){
  writeFileSync(join(root,KNOWLEDGE_SELECTION),original);mutate(root,KNOWLEDGE_SELECTION,change);assert.throws(()=>knowledgeModel(root),/Knowledge Explorer/)
 }
})
test('stale target clauses and changed selected explanations require review',t=>{
 const root=fixture(t),path='spec/money/rounding.md',original=read(root,path)
 writeFileSync(join(root,path),original.replace('Rounding MUST','Rounding MUST NOT'));assert.throws(()=>knowledgeModel(root),/stale target clause hash/);writeFileSync(join(root,path),original)
 mutate(root,'learn/related-evidence.json',p=>{p.bindings.find(b=>b.source_id==='MAP-0001'&&b.target_id==='CORE-001.2').explanation='Changed interpretation'})
 assert.throws(()=>knowledgeModel(root),/selected record changed/)
})
test('a changed historical Code publication and a missing manifest case cannot supply selected links',t=>{
 const root=fixture(t),path='experts/code-evidence/rules/CE-RULE-0001.json',original=read(root,path)
 mutate(root,path,r=>{r.historical_publications.find(p=>p.id==='CE-FINDING-0001').explanation[0]+=' Changed historical publication.'})
 assert.throws(()=>knowledgeModel(root),/stale selected source/);writeFileSync(join(root,path),original)
 mutate(root,'conformance/money/rounded-division.json',r=>{r.vectors=r.vectors.filter(v=>v.id!=='money.divide.rounded-third-half-up-001')})
 assert.throws(()=>knowledgeModel(root),/missing or ambiguous manifest-listed vector/)
})
test('restricted participants and held manuscripts cannot inherit public discovery permission',t=>{
 const root=fixture(t),original=read(root,KNOWLEDGE_SELECTION)
 for(const source of ['LGC-0001','ER-0001-F01']){writeFileSync(join(root,KNOWLEDGE_SELECTION),original);mutate(root,KNOWLEDGE_SELECTION,s=>{s.selection[0].source=source});assert.throws(()=>knowledgeModel(root),/restricted or unselected source/)}
 writeFileSync(join(root,KNOWLEDGE_SELECTION),original);mutate(root,KNOWLEDGE_SELECTION,s=>{s.selection[5].target='PUB-0013'});assert.throws(()=>knowledgeModel(root),/restricted or unapproved publication/)
})
test('optional raw catalogs and changed current curation do not replace the public historical interpretation',t=>{
 const root=fixture(t),before=readKnowledge(root,{review:true});rmSync(join(root,'experts'),{recursive:true});const without=readKnowledge(root,{review:true});assert.equal(before.fingerprint,without.fingerprint)
 mkdirSync(join(root,'experts'),{recursive:true});writeFileSync(join(root,'experts/traceability.json'),'CURRENT_CURATION_IS_NOT_A_PUBLIC_SOURCE');assert.equal(readKnowledge(root,{review:true}).fingerprint,before.fingerprint)
 mutate(root,'learn/data/portal-content.json',p=>{p.sources.find(s=>s.id==='CE-FINDING-0001').version='invented-current-edition'})
 assert.throws(()=>knowledgeModel(root),/historic\/current edition mismatch/)
})
test('exact receipt is mandatory and an edited source cannot silently rebind approval',t=>{
 const root=fixture(t);mutate(root,KNOWLEDGE_SELECTION,s=>{s.approval.state='pending'});assert.throws(()=>readKnowledge(root),/approval is pending or stale/);approve(root);assert.doesNotThrow(()=>readKnowledge(root))
 const path='learn/related-evidence.json';const p=mutate(root,path,p=>{p.bindings.find(b=>b.source_id==='MAP-0001'&&b.target_id==='CORE-001.2').explanation='Changed interpretation'})
 mutate(root,KNOWLEDGE_SELECTION,s=>{s.selection[0].record_sha256=sha256(serialize(p.bindings.find(b=>b.source_id==='MAP-0001'&&b.target_id==='CORE-001.2')))})
 assert.throws(()=>readKnowledge(root),/approval is pending or stale/)
})
test('rendering escapes source text while original arrows and source locators stay visible',()=>{
 const model=knowledgeModel(ROOT);model.edges[0].reason='<img src=x onerror=alert(1)>';const html=renderKnowledge(model);assert.doesNotMatch(html,/<img src=x/);assert.match(html,/&lt;img/);assert.match(html,/learn\/related-evidence.json/);assert.match(html,/MAP-0001 → CORE-001.2/)
})
test('approved static Explorer, stable fragments and contextual discovery share the exact selected model',()=>{
 const k=readKnowledge(ROOT),out=buildPortal(ROOT,{check:true}).outputs,html=out.get('learn/knowledge.html')
 assert.ok(Buffer.byteLength(html)<64*1024);assert.equal((html.match(/<h1\b/g)??[]).length,1);assert.equal((html.match(/aria-label="Breadcrumb"/g)??[]).length,0)
 assert.doesNotMatch(html.replace(globalHeader('learn/knowledge.html'),''),/<script\b|<button\b|noindex/);assert.match(html,/Research &(?:amp;)? Evidence/)
 assert.match(out.get('learn/sitemap.xml'),/https:\/\/finkore.dev\/knowledge.html/)
 const entries=JSON.parse(out.get('learn/data/search-index.json')).entries
 for(const e of k.edges){assert.ok(html.includes('id="'+e.id+'"'));assert.ok(entries.some(x=>x.href==='knowledge.html#'+e.id));assert.ok(html.includes(e.source.id+' → '+e.target.id))}
 for(const page of ['core','evidence'])assert.ok(out.get('learn/'+page+'.html').includes('href="knowledge.html"'))
 assert.doesNotMatch(out.get('learn/publications.html'),/id="recommended-reading"/)
})
test('publication refuses changed Explorer text or a selected article made review-only',t=>{
 const root=fixture(t),path='learn/knowledge.html',original=read(root,path)
 // The publication gate checks all public article source receipts first. Supply
 // those selected source files here; other tests keep raw catalogs absent.
 for(const p of JSON.parse(read(root,'docs/institutional/editorial/publications.json')).publications.filter(p=>p.visibility==='public'&&p.format==='article'))for(const s of p.sources.filter(s=>s.path.startsWith('experts/'))){mkdirSync(dirname(join(root,s.path)),{recursive:true});cpSync(join(ROOT,s.path),join(root,s.path))}
 writeFileSync(join(root,path),original.replace('Keep its meaning.','Invented certainty.'))
 assert.throws(()=>validateReleaseContent(root),/Explorer public reader differs/)
 writeFileSync(join(root,path),original)
 writeFileSync(join(root,path),original.replace('</body>','<a href="https://github.com/willgittens/FinKore/blob/main/docs/institutional/editorial/briefs.md">Unselected source</a></body>'))
 assert.throws(()=>validateReleaseContent(root),/HTML link must name a local destination/)
 writeFileSync(join(root,path),original.replace('</body>','<a href="https://github.com/willgittens/FinKore/blob/main/docs/coreDoc/core-doc.md" target="_blank">Unsafe window</a></body>'))
 assert.throws(()=>validateReleaseContent(root),/HTML link must name a local destination/)
 writeFileSync(join(root,path),original)
 mutate(root,'docs/institutional/editorial/publications.json',r=>{r.publications.find(p=>p.id==='PUB-0017').visibility='review'})
 assert.throws(()=>buildPortal(root),/restricted or unapproved publication/);assert.equal(read(root,path),original)
})

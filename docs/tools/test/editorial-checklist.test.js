// SPDX-License-Identifier: MPL-2.0
// Checks static checklist evidence, safe companion discovery and approval-bound
// publication in disposable fixtures. Does not execute financial behavior.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,cpSync,mkdtempSync,rmSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {tmpdir} from 'node:os'
import {readEditorial,approvalFingerprint,REGISTRY} from '../editorial-publications.js'
import {companionChecklist,renderArticle} from '../render-editorial.js'
import {buildPortal} from '../build-learn-portal.js'
import {requirementClauses} from '../learn-evidence.js'
const ROOT=resolve(import.meta.dirname,'../../..')
const read=(root,path)=>readFileSync(join(root,path),'utf8')
const row=root=>readEditorial(root).publications.find(p=>p.id==='PUB-0022')
const plain=text=>text.replace(/^-\s+/gm,'').replace(/<\/(?:p|li|h[1-6])>/g,' ').replace(/<[^>]*>/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*\*/g,'').replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"').replace(/\s+/g,' ').trim()
test('all sixteen question/source/limit pairs survive the HTML rendering with explicit uncertainty',()=>{
 const p=row(ROOT),body=read(ROOT,p.body),html=renderArticle(ROOT,p,readEditorial(ROOT).publications,{review:true}).body
 const parts=body.split(/^### CHECK-/m).slice(1);assert.equal(parts.length,16)
 assert.match(body,/Not assessed/);assert.match(body,/Unknown/);assert.match(body,/No JSON answer or question\s+export is provided/)
 for(const [i,part] of parts.entries()){
  const id='check-'+String(i+1).padStart(2,'0');assert.ok(body.includes('id="'+id+'"'));assert.ok(html.includes('id="'+id+'"'))
  const text=part.split(/^## /m)[0].split(/^<a id=/m)[0]
  for(const field of ['Question','Evidence / purpose','Source','Limit / owner'])assert.ok(text.includes('**'+field+':**'),id+' '+field)
  assert.ok(plain(html).includes(plain(text)),id+' export text differs')
 }
 assert.doesNotMatch(html,/<script\b|<form\b|<input\b|<button\b|<textarea\b|<select\b/)
 assert.ok(html.includes('https://github.com/willgittens/FinKore/blob/main/'+p.body))
 const clauses=new Set();for(const source of p.sources.filter(s=>s.path==='docs/coreDoc/core-doc.md'||s.path.startsWith('spec/')))for(const id of requirementClauses(read(ROOT,source.path),source.path).keys())clauses.add(id)
 for(const m of body.matchAll(/\b([A-Z]+(?:-[A-Z]+)+)-(\d{3})((?:\/\d{3})*)\b/g))for(const suffix of [m[2],...m[3].split('/').filter(Boolean)])assert.ok(clauses.has(m[1]+'-'+suffix),'Unknown source requirement '+m[1]+'-'+suffix)
 for(const [id]of body.matchAll(/\bCORE-\d{3}\.\d+\b/g))assert.ok(clauses.has(id),'Unknown CoreDoc source '+id)
 assert.ok(p.sources.every(s=>!s.path.startsWith('experts/')))
})
test('companion checklist discovery is explicit and cannot expose draft, held or inactive resources',()=>{
 const p=row(ROOT),guide={id:'PUB-0017'},candidate={...p,status:'approved',visibility:'public'}
 assert.match(companionChecklist(guide,[candidate]),/article-auditability-checklist\.html/)
 assert.equal(companionChecklist({id:'PUB-0018'},[candidate]),'')
 for(const change of [{status:'draft'},{status:'withdrawn'},{status:'superseded'},{visibility:'review'},{permission:'pending'},{permission:'restricted'},{related:[]}])assert.equal(companionChecklist(guide,[{...candidate,...change}]),'')
 const escaped=companionChecklist(guide,[{...candidate,title:'<unsafe>',summary:'Evidence & limits'}]);assert.match(escaped,/&lt;unsafe&gt;/);assert.match(escaped,/Evidence &amp; limits/)
})
test('a checklist receipt cannot authorize added scores, certification claims or restricted sources',t=>{
 const root=mkdtempSync(join(tmpdir(),'finkore-checklist-test-'));t.after(()=>rmSync(root,{recursive:true,force:true}));for(const path of ['README.md','docs','spec','conformance','agentic','learn'])cpSync(join(ROOT,path),join(root,path),{recursive:true})
 const registry=JSON.parse(read(root,REGISTRY)),p=registry.publications.find(p=>p.id==='PUB-0022')
 if(p.status!=='approved')p.history.push({from:'awaiting_founder_approval',to:'approved',date:'2026-12-01',by:'Synthetic fixture human',reason:'Fixture only; no approval of real content'})
 p.status='approved';p.visibility='public';p.approval={state:'recorded',by:'Synthetic fixture human',date:'2026-12-01',reference:'docs/institutional/decision-log.md#fixture-checklist-approval',fingerprint:approvalFingerprint(p,read(root,p.body))}
 writeFileSync(join(root,REGISTRY),JSON.stringify(registry));writeFileSync(join(root,'docs/institutional/decision-log.md'),read(root,'docs/institutional/decision-log.md')+'\n## Fixture checklist approval\n\nPUB-0022 '+p.approval.fingerprint+'\n')
 buildPortal(root);const artifact=read(root,'learn/'+p.href),body=read(root,p.body)
 for(const claim of ['Your aggregate integrity score is 100.','Completing this checklist certifies regulatory compliance.']){
  writeFileSync(join(root,p.body),body+'\n'+claim+'\n');assert.throws(()=>buildPortal(root),/approval is stale/);assert.equal(read(root,'learn/'+p.href),artifact)
 }
 writeFileSync(join(root,p.body),body);p.permission='pending';p.sources.push({path:'experts/legacy/private-unapproved.md',source_id:null,fragment:null,sha256:'a'.repeat(64)});writeFileSync(join(root,REGISTRY),JSON.stringify(registry));assert.throws(()=>buildPortal(root),/source permission/);assert.equal(read(root,'learn/'+p.href),artifact)
})

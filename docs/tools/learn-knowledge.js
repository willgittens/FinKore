// SPDX-License-Identifier: MPL-2.0
/**
 * Projects explicitly selected public relationships into a static reader.
 * This developer tool reads canonical/public artifacts, validates receipts and writes nothing. It
 * cannot grant publication permission and does not define or execute financial
 * behavior. Optional raw Experts catalogs are not discovery inputs.
 */
import {readFileSync,existsSync} from 'node:fs'
import {LEARN_PAGES} from './build-learn-pages.js'
import {loadLearnEvidence,requirementClauses} from './learn-evidence.js'
import {readEditorial,editorialPath,serialize,sha256,validDate} from './editorial-publications.js'
import {markdownAnchors} from './check-doc-links.js'
export {KNOWLEDGE_PAGE} from './learn-portal-pages.js'

export const KNOWLEDGE_SELECTION='docs/institutional/website/knowledge-selection.json'
const assert=(ok,message)=>{if(!ok)throw new Error('Knowledge Explorer: '+message)}
const read=(root,path)=>readFileSync(editorialPath(root,path),'utf8')
const json=(root,path)=>JSON.parse(read(root,path))
const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const repo=path=>'https://github.com/willgittens/FinKore/blob/main/'+path
const fragment=id=>id.toLowerCase().replaceAll('.','-')
const edgeId=s=>'edge-'+fragment(s.family+'-'+s.source+'-'+s.target)
const nodeId=id=>'node-'+fragment(id)
const anchor=(href,label)=>`<a href="${esc(href)}">${esc(label)}</a>`

export function knowledgeModel(root){
 const selection=json(root,KNOWLEDGE_SELECTION)
 assert(Object.keys(selection).sort().join(',')==='approval,core_version,schema_version,selection'&&selection.schema_version==='1.0.0','unsupported selection fields/version')
 const version=read(root,'spec/README.md').match(/FinKore Core (\d+\.\d+\.\d+) stable/)?.[1]
 assert(version===selection.core_version,'selected Core version is stale')
 assert(Array.isArray(selection.selection)&&selection.selection.length>0&&selection.selection.length<=16,'select a bounded nonempty set')
 const publicData=json(root,'learn/related-evidence.json'),projection=json(root,'learn/data/portal-content.json'),evidence=loadLearnEvidence(root),registry=readEditorial(root)
 const clauses=new Map(),core=read(root,'docs/coreDoc/core-doc.md')
 for(const path of ['docs/coreDoc/core-doc.md',...LEARN_PAGES.map(p=>p.source).filter(p=>p.startsWith('spec/'))])for(const [id,c]of requirementClauses(read(root,path),path)){
  assert(!clauses.has(id),'ambiguous clause '+id);clauses.set(id,c)
 }
 const requirement=id=>{
  const c=clauses.get(id);assert(c,'missing target clause '+id)
  const page=c.path==='docs/coreDoc/core-doc.md'?'coredoc.html':LEARN_PAGES.find(p=>p.source===c.path)?.output.slice(6)
  assert(page,'missing target reader '+id)
  return {id,title:id,href:page+'#'+fragment(id),kind:'Contract obligation',collection:'Core',version:'Core '+version,limits:'Current obligation; linked evidence does not establish financial validation.',path:c.path,clause_sha256:c.sha256}
 }
 const publicSource=id=>{
  const source=evidence.sources.get(id),saved=projection.sources.find(s=>s.id===id)
  assert(source&&saved&&['research','code'].includes(source.kind),'missing, restricted or unselected source '+id)
  assert(['id','kind','title','limits','status'].every(k=>source[k]===saved[k])&&source.publication_path===saved.source_path,'public/historical source mismatch '+id)
  if(source.kind==='code')assert(source.version===saved.version&&source.commit_sha===saved.commit_sha&&saved.execution_status==='not_executed','historic/current edition mismatch '+id)
  assert(source.current||source.kind==='code'&&!existsSync(root+'/'+source.publication_path),'stale selected source '+id)
  const finding=json(root,'docs/institutional/website/selection.json').findings.find(f=>f.id===id)
  return {id,title:source.title,href:finding?.path??source.href,kind:source.kind==='code'?'Published code comparison':'Published research consideration',collection:source.kind==='code'?'Code Evidence':'Academic Research',version:source.kind==='code'?source.project+' '+source.version+' · '+source.commit_sha:'Selected publication snapshot; source edition in the original reader',limits:source.limits,path:source.publication_path,attribution:source.kind==='code'?source.repository:(source.authors??[]).join('; '),publication_sha256:source.publication_sha256}
 }
 const publication=id=>{
  const p=registry.publications.find(p=>p.id===id)
  assert(p&&p.format==='article'&&p.visibility==='public'&&['approved','published','corrected'].includes(p.status)&&p.permission==='cleared','restricted or unapproved publication '+id)
  return {id,title:p.title,href:p.href,kind:'Editorial reading',collection:'Institutional',version:p.publication_date??'Publication date unrecorded; exact approval in editorial registry',limits:p.evidence_status,path:p.body,attribution:p.authors.map(a=>a.name).join('; '),approval_fingerprint:p.approval.fingerprint}
 }
 let vectors
 const edges=selection.selection.map(s=>{
  assert(Object.keys(s).sort().join(',')==='family,record_sha256,source,target'&&/^[a-f0-9]{64}$/.test(s.record_sha256),'unsupported selector fields')
  let source,target,row,type,basis,reason,limits,locator
  if(s.family==='public_evidence'){
   source=publicSource(s.source);target=requirement(s.target)
   row=publicData.bindings.find(b=>b.source_id===s.source&&b.target_id===s.target)
   assert(row,'missing directed published binding')
   const c=clauses.get(s.target);assert(row.target_path===c.path&&row.clause_sha256===c.sha256,'stale target clause hash')
   type=row.evidence_role+' / '+row.relationship+(row.implementation_relationship?' / '+row.implementation_relationship:'')
   basis='Published analyst comparison; pending financial validation'
   reason=row.explanation;limits=source.limits;locator='learn/related-evidence.json'
  }else if(s.family==='core_reference'){
   source=requirement(s.source);target=requirement(s.target)
   assert(s.source.startsWith('CORE-')&&!s.target.startsWith('CORE-'),'wrong Core-to-specification direction')
   const line=new RegExp('^### '+s.source.replaceAll('.','\\.')+' [—-] .+$','m'),m=core.match(line)
   assert(m,'missing CoreDoc rule');const block=core.slice(m.index).split(/\n### |\n## /)[0]
   assert(block.includes(s.target)&&block.includes('](../../'+target.path+')'),'missing explicit CoreDoc reference')
   row={source:s.source,target:s.target,source_clause:clauses.get(s.source).sha256,target_clause:clauses.get(s.target).sha256}
   type='references';basis='Explicit canonical document reference';reason='This CoreDoc rule explicitly references the requirement and its specification document.';limits='The link does not replace either obligation or imply a relationship between every clause in those documents.';locator='docs/coreDoc/core-doc.md'
  }else if(s.family==='vector_requirement'){
   if(!vectors){vectors=[];for(const suite of json(root,'conformance/manifest.json').suites)for(const path of suite.vectorFiles){assert(/^\.\/[a-z0-9/-]+\.json$/.test(path),'invalid manifest path');const full='conformance/'+path.slice(2);for(const v of json(root,full).vectors)vectors.push({v,path:full})}}
   const found=vectors.filter(x=>x.v.id===s.source);assert(found.length===1,'missing or ambiguous manifest-listed vector')
   const {v,path}=found[0];assert(v.requirements.includes(s.target),'wrong vector-to-requirement direction or missing mapping');row=v;target=requirement(s.target)
   source={id:s.source,title:s.source,href:repo(path),kind:'Published acceptance case',collection:'Core',version:'Core '+version+'; conformance '+json(root,'conformance/manifest.json').finkoreConformance,limits:'Expected observations only; no financial implementation execution.',path}
   type='tests_requirement';basis='Explicit requirements member in a manifest-listed vector';reason='This acceptance case explicitly names the requirement. Its expected observations are not executed results.';limits=source.limits;locator=path
  }else if(s.family==='editorial'){
   source=publication(s.source);target=publication(s.target)
   row=registry.publications.find(p=>p.id===s.source).related.find(r=>r.id===s.target);assert(row&&row.basis==='editorial','missing directed editorial relationship or unsupported inference basis')
   type=row.type;basis='Editorial discovery inference; no normative or independent-evidence effect';reason=row.reason;limits='Related reading is not financial support, causality or an independent validation.';locator='docs/institutional/editorial/publications.json'
  }else assert(false,'unsupported relationship family')
  assert(sha256(serialize(row))===s.record_sha256,'selected record changed; review selection, never silently renew its receipt')
  return {id:edgeId(s),family:s.family,source,target,type,basis,reason,limits,locator,record_sha256:s.record_sha256}
 })
 assert(new Set(edges.map(e=>e.id)).size===edges.length,'duplicate selected relationship')
 return {version,edges,selection}
}

export function renderKnowledge(model){
 const nodes=[...new Map(model.edges.flatMap(e=>[[e.source.id,e.source],[e.target.id,e.target]])).values()]
 const browse=node=>anchor('#'+nodeId(node.id),node.id)
 const rows=model.edges.map(e=>`<section id="${e.id}" aria-labelledby="${e.id}-title"><p class="eyebrow">${esc(e.family.replaceAll('_',' '))}</p><h3 id="${e.id}-title">${browse(e.source)} → ${browse(e.target)}</h3><p>${esc(e.reason)}</p><dl><dt>Relationship and direction</dt><dd>${esc(e.type)} · ${esc(e.source.id)} → ${esc(e.target.id)}</dd><dt>Basis</dt><dd>${esc(e.basis)}</dd><dt>Scope and limits</dt><dd>${esc(e.limits)}</dd><dt>Original locator</dt><dd>${anchor(repo(e.locator),e.locator)} · ${esc(e.source.id)} → ${esc(e.target.id)}</dd><dt>Version and currentness</dt><dd>Core ${esc(model.version)}; selected record checked. Clause hashes are checked for contract targets. Financial validation is not established.</dd></dl></section>`).join('')
 const reverse=nodes.map(n=>{
  const incoming=model.edges.filter(e=>e.target.id===n.id),outgoing=model.edges.filter(e=>e.source.id===n.id)
  const list=edges=>edges.length?'<ul>'+edges.map(e=>`<li>${anchor('#'+e.id,e.source.id+' → '+e.target.id)} · ${esc(e.type)}</li>`).join('')+'</ul>':'<p>No relationship selected in this direction.</p>'
  return `<section id="${nodeId(n.id)}"><h3>${esc(n.id)}</h3><p>${anchor(n.href,n.title)} · ${esc(n.kind)}</p>${n.attribution?'<p class="meta">'+esc(n.attribution)+'</p>':''}<p class="meta">${esc(n.version)}</p><p>${esc(n.limits)}</p><p>${anchor('search.html?q='+encodeURIComponent(n.id)+'&collection='+encodeURIComponent(n.collection),'Search this identity')}</p><h4>Outgoing relationships</h4>${list(outgoing)}<h4>Incoming relationships</h4>${list(incoming)}</section>`
 }).join('')
 return `<header class="container portal-opening"><p class="eyebrow">Knowledge Explorer</p><h1>Follow the relationship.<br /><span class="heading-accent">Keep its meaning.</span></h1><p class="portal-lead">A small selection of explicit links between public evidence, financial obligations, acceptance cases and related reading.</p><p>Browse a relationship or find a document below. Incoming navigation keeps the original arrow; it does not reverse the claim. This is a selected view, not a complete knowledge graph.</p><nav aria-label="Explorer sections">${anchor('#relationships','Read relationships')} · ${anchor('#documents','Browse by document')} · ${anchor('search.html','Search the site')}</nav></header><div class="container article-layout"><aside><nav aria-label="Selected relationships"><p class="eyebrow">On this page</p><ol>${model.edges.map(e=>'<li>'+anchor('#'+e.id,e.source.id+' → '+e.target.id)+'</li>').join('')}</ol></nav></aside><article class="prose"><section id="relationships"><h2>Read the selected relationships</h2><p>Analyst comparisons, contract references, test mappings and editorial links have different meanings. Published Code Evidence keeps its selected historical interpretation; current collection curation is separate. No link accepts a requirement or proves implementation conformance.</p>${rows}</section><section id="documents"><h2>Browse by document</h2><p>Only relationships selected above appear here. Missing links remain missing; source counts and link counts are not confidence scores.</p>${reverse}</section></article></div>`
}

export function knowledgeFingerprint(model){return sha256(serialize({core_version:model.version,selection:model.selection.selection,edges:model.edges})+renderKnowledge(model))}
export function readKnowledge(root,{review=false}={}){
 const model=knowledgeModel(root),fingerprint=knowledgeFingerprint(model),a=model.selection.approval
 if(!review){
  assert(a&&Object.keys(a).sort().join(',')==='by,date,fingerprint,reference,state'&&a.state==='recorded'&&typeof a.by==='string'&&a.by.trim()&&!/\bAI\b|assistant|automation/i.test(a.by)&&a.date&&validDate(a.date)&&typeof a.reference==='string'&&a.fingerprint===fingerprint,'exact human selection approval is pending or stale')
  const [path,id,...rest]=a.reference.split('#');assert(!rest.length&&path==='docs/institutional/decision-log.md'&&id&&markdownAnchors(editorialPath(root,path)).has(id),'invalid selection receipt')
  const log=read(root,path)
  const lines=log.split('\n'),start=lines.findIndex(line=>/^## /.test(line)&&line.slice(3).toLowerCase().replace(/[^a-z0-9\s-]/g,'').replace(/\s+/g,'-')===id)
  assert(start>=0,'missing selection receipt section');const receipt=lines.slice(start+1).join('\n').split(/\n## /)[0]
  assert(receipt.includes('knowledge.html')&&receipt.includes(fingerprint),'receipt does not bind this exact explorer')
 }
 return {...model,fingerprint,body:renderKnowledge(model)}
}

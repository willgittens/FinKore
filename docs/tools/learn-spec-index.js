// SPDX-License-Identifier: MPL-2.0
/**
 * This developer tool reads registered readers, CoreDoc and manifest-listed vectors.
 * Returns static publication data and writes nothing. It does not define financial behavior.
 */
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {renderLearnMarkdown} from './build-learn-pages.js'
import {parseCoreDoc} from './build-learn-coredoc.js'
import {SPECIFICATION_PAGES} from './learn-specifications.js'
import {requirementClauses} from './learn-evidence.js'

// Retain the reader's heading IDs. Extract complete paragraphs, never character slices.
function readingMaterial(markdown,source) {
  const chapters=renderLearnMarkdown(markdown,source).headings.filter(h=>h.level===2)
    .map(({title,id})=>({title,id}))
  const sections=new Map(markdown.split(/^## /m).slice(1).map(block=>{
    const [heading,...lines]=block.split('\n')
    return [heading,lines.join('\n').trim().split(/\n\n+/)]
  }))
  const excerpt=heading=>sections.get(heading)?.[0].replace(/\s+/g,' ')
  const terms=sections.get('Terms')
  return {chapters,purpose:excerpt('Purpose'),invariant:excerpt('Invariants'),limits:excerpt('Non-Goals'),
    terminology:excerpt('Terminology'),terms,conventions:excerpt('Conventions')}
}

export function specificationData(root) {
  const read=path=>readFileSync(join(root,path),'utf8')
  const core=parseCoreDoc(read('docs/coreDoc/core-doc.md'))
  const rules={}, specs={}, requirements={}, vectors={}, cases={}
  function add(map,id,value) {
    if(!id || Object.hasOwn(map,id)) throw Error('Missing or duplicate Specifications ID: '+id)
    map[id]=value
  }
  for(const {source,output,label,description} of SPECIFICATION_PAGES) {
    if(source==='spec/README.md') continue
    const id=source.slice(5,-3)
    const markdown=read(source)
    const clauses=requirementClauses(markdown,source)
    const status=markdown.match(/^## Status\s+\*\*([^*]+?)\.?\*\*/m)?.[1]??core.status
    add(specs,id,{id,label,description,status,source,...readingMaterial(markdown,source),href:output.slice(6),rules:[],requirements:[...clauses.keys()]})
    for(const [key,{statement}] of clauses) add(requirements,key,{spec:id,statement})
  }
  for(const {id,title,sections} of core.rules) {
    const references=sections.find(s=>s.title==='Relevant FinKore domains').body
    const links=[...references.matchAll(/\]\(\.\.\/\.\.\/spec\/([^)]+)\.md\)/g)].map(m=>m[1])
    add(rules,id,{title,statement:sections.find(s=>s.title==='Rule').body,references,links})
    for(const key of links) {
      if(!specs[key]) throw Error('Unknown CoreDoc destination: '+id+' → '+key)
      specs[key].rules.push(id)
    }
  }
  const manifest=JSON.parse(read('conformance/manifest.json'))
  for(const suite of manifest.suites) for(const file of suite.vectorFiles) {
    const path='conformance/'+file.replace(/^\.\//,'')
    const text=read(path)
    // Keep number tokens exactly as written, even beyond JavaScript's safe integer range.
    const source=JSON.parse(text,(_,value,context)=>typeof value==='number'?JSON.rawJSON(context.source):value)
    for(const v of source.vectors) {
      const {id,operation,requirements:ids}=v
      const spec=v.spec==='shared/conventions'?'conventions':v.spec
      if(!specs[spec] || ids.some(key=>!requirements[key])) throw Error('Unresolved specification or requirement for '+id)
      add(vectors,id,{spec,operation,requirements:ids,path})
      add(cases,id,JSON.stringify(v))
      // A browsing example follows manifest order and the vector's own document only.
      // No claim that this example represents every clause or any particular CoreDoc rule.
      specs[spec].sample??={id,description:v.description,input:JSON.stringify(v.input,null,2),expected:JSON.stringify(v.expected,null,2)}
    }
  }
  for(const key of ['declared-order','intermediate-product-growth']) {
    const id='money.allocate.ratio.'+key+'-001'
    if(vectors[id]?.spec!=='money/allocation') throw Error('Missing published allocation vector: '+id)
    vectors[id].example=JSON.parse(cases[id])
  }
  return {catalog:{version:core.version,date:core.date,format:manifest.finkoreConformance,specs,rules,requirements,vectors},cases}
}

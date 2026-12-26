// SPDX-License-Identifier: MPL-2.0
// Tests public discovery and text composition. No financial behavior is defined or run.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {publicEditorial} from '../editorial-publications.js'
import {records,researchPage} from '../learn-research.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {defaults,modes,methods,findings,filterRecords,normalize,toggle,provenance,compose,
  scenarioFor,study,recovery,paper,stops,phases,snapshot} from '../../../learn/js/evidence-prompts.js'

const read = path=>readFileSync('learn/'+path,'utf8')
const projection=JSON.parse(read('data/portal-content.json'))
const published=JSON.parse(read('related-evidence.json'))
const {publications}=publicEditorial('.')
const catalog=records('.',projection,published,publications)
const html=read('evidence.html')
const lookup=id=>catalog.find(r=>r.id===id)
const fixture=Array.from({length:8},(_,i)=>({
  id:'example-'+i,kind:['Code','Research','Experience'][i%3],by:'Contributor '+i,title:'Record '+i,cite:'Location '+i,
  origins:i===7?[]:['Study '+Math.floor(i/2)],nature:'Summary',fact:'Detail '+i+'. More material.',
  reading:'Interpretation '+i,limit:'Boundary '+i,urls:['https://example.org/'+i],search:normalize('Áccount '+i)
}))

test('Research has one static note per eligible record, a separate review link and a route-specific interaction profile',()=>{
  const ids=[...html.matchAll(/data-record="([^"]+)"/g)].map(m=>m[1])
  assert.deepEqual(ids,catalog.map(r=>r.id))
  for (const {id} of [...projection.sources,...published.conformance_results]) assert.ok(ids.includes(id))
  for (const s of published.sources.filter(s=>s.kind==='review'))assert.ok(!ids.includes(s.id))
  assert.ok(html.includes('href="review-001-vandeir-silva.html"'))
  assert.equal(lookup('MAP-0009').origins.length,2)
  assert.deepEqual(lookup(paper).origins,lookup('MAP-0001').origins)
  assert.deepEqual(lookup('LGC-0004').origins,lookup('001:testing').origins)
  assert.equal(hasUnsupportedLearnInteraction('learn/evidence.html',html),false)
  assert.equal(hasUnsupportedLearnInteraction('learn/evidence.html',html.replace('data-launch','data-preview')),true)
  for(const path of readdirSync('learn').filter(file=>file.endsWith('.html'))) {
    for(const asset of ['css/evidence.css','js/evidence.js'])assert.equal(read(path).includes(asset),path==='evidence.html')
  }
})

test('Empty and single record selections render without requiring drafts, private sources or a case study',()=>{
  const held=publications.map(p=>({...p,visibility:'review'}))
  for(const n of [0,1]) {
    const body=researchPage('.',{sources:projection.sources.slice(0,n)},publishedWithoutRuns(),held,'')
    assert.equal(body.match(/data-record=/g)?.length??0,n)
    assert.doesNotMatch(body,/article-kofbank|data-launch|data-design|legacy-001/)
  }
  function publishedWithoutRuns(){return {...published,conformance_results:[]}}
})

test('Search folds accents, filters by kind and preserves selected excerpts through removal and ordering',()=>{
  assert.equal(filterRecords([],'','').length,0)
  assert.deepEqual(filterRecords(fixture,'3 ACCOUNT','Code'),[fixture[3]])
  assert.equal(filterRecords(fixture,'3 account','Research').length,0)
  const clip={...fixture[0],clip:'Detail 0'}
  const four=[clip,...fixture.slice(1,4)]
  assert.equal(toggle(four,fixture[4]),four)
  assert.equal(compose([...four,fixture[4]],defaults),'')
  assert.equal(compose([clip,clip],defaults),'')
  assert.match(provenance([fixture[7]]),/unknown origin/)
  const prompt=compose([fixture[1],clip],{...defaults,material:1,links:false})
  assert.match(prompt,/B \/ example-0.*Contributor 0/)
  assert.match(prompt,/Reader-selected excerpt from Summary: Detail 0\n/)
  assert.doesNotMatch(prompt,/https:|Interpretation/)
  assert.match(prompt,/A and B share one origin/)
  assert.doesNotMatch(compose(toggle(four,fixture[0]),defaults),/Contributor 0|Detail 0/)
  assert.doesNotMatch(compose([fixture[2]],{...defaults,material:2}),/More material|Interpretation/)
})

test('28 isolated pairs across all ten investigations preserve attribution, limits, task and origin',()=>{
  let count=0
  for(const [i,a] of fixture.entries())for(const b of fixture.slice(i+1))for(const [mode,[,task]] of modes.entries()) {
    const prompt=compose([a,b],{...defaults,mode,claim:'Example claim'})
    for(const term of [task,'A / '+a.id,'B / '+b.id,a.fact,b.fact,a.limit,b.limit,a.urls[0],b.urls[0]])assert.ok(prompt.includes(term),term)
    assert.equal(prompt.includes('share one origin'),a.origins[0]===b.origins[0])
    assert.equal(prompt.includes('Example claim'),mode===9)
    count++
  }
  assert.equal(count,280)
})

test('Four findings and six methods ask for a reasoned judgment without implying execution',()=>{
  let count=0
  for(const finding of findings)for(const [method,[,instruction,question]] of methods.entries()) {
    const rows=finding.ids.map((id,i)=>({...lookup(id),urls:['https://example.org/'+i]}))
    const prompt=compose(rows,{...defaults,mode:9,claim:finding.claim,finding,method,language:1,output:2})
    for(const term of [question,instruction,finding.scope,finding.doubt,finding.check,'Supported within scope',
      'Needs narrowing','Contradicted','Insufficient evidence','No new tests','Brazilian Portuguese','Given / When / Then'])assert.ok(prompt.includes(term),term)
    if(finding.name==='Recovery'){
      assert.notEqual(lookup(recovery).href,lookup(study).href)
      assert.match(prompt,/A and B share one origin \(KofBank study\)/)
      assert.match(prompt,/It did not test KofBank/)
      assert.match(prompt,/Open question, not an observed failure: .*middle of a write/)
    }
    count++
  }
  assert.equal(count,24)
  assert.equal(compose([],{...defaults,mode:9,claim:'claim'}),'')
  assert.equal(compose(fixture.slice(0,1),{...defaults,mode:9,claim:'  '}),'')
})

test('Every phase uses the published snapshot and includes the scenario only when applicable',()=>{
  for(const [stop,name] of stops.entries())for(const [phase,label] of phases.entries()){
    const s=snapshot(stop,phase)
    assert.deepEqual([s.amount,s.rows,s.status],phase?['R$7',2,'Posted']:[['R$0',0,'Authorized'],['R$7',0,'Authorized'],['R$7',2,'Authorized']][stop])
    const row={...fixture[0],id:recovery}, c={...defaults,mode:3,stop,phase,scenario:true}
    const scenario=scenarioFor([row],stop,phase)
    assert.ok(scenario.includes(name) && scenario.includes(label))
    assert.ok(compose([row],c).includes(scenario))
    assert.ok(!compose([row],{...c,scenario:false}).includes(scenario))
    assert.ok(!compose([fixture[0]],c).includes(scenario))
  }
})

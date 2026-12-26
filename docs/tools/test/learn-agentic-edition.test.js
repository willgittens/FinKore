// SPDX-License-Identifier: MPL-2.0
// Local editorial and traceability checks. No financial operation is executed.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {specificationData} from '../learn-spec-index.js'
import {laboratories} from '../../../learn/js/spec-lab.js'
import {operations,objectives,conversations,sources,angles} from '../../../learn/js/agentic-guide.js'
import {initial,record,spec,filters,all,choosePair,difference,orderText,compareNotes,answer,cases,inspect,expected} from '../../../learn/js/agentic-model.js'
import {compareView,flowView,askView,caseView} from '../../../learn/js/agentic-view.js'
import {notebook,context,keys,languages,formats} from '../../../learn/js/agentic-prompts.js'

const read=path=>readFileSync(path,'utf8')
const path='learn/agentic.html'
const html=read(path)
const registry=read('agentic/operations.md')
const {catalog}=specificationData(process.cwd())

test('Agentic exposes only its exact interaction profile and retains the registry beyond Money',()=>{
  assert.equal(hasUnsupportedLearnInteraction(path,html),false)
  assert.equal(hasUnsupportedLearnInteraction(path,html.replace('js/agentic.js','js/other.js')),true)
  assert.equal(hasUnsupportedLearnInteraction(path,html+'<button>unexpected</button>'),true)
  assert.match(html,/id="finkore-agentic-contract"/)
  assert.match(html,/id="deferred-questions"/)
  const ids=[...registry.matchAll(/^## `(finkore\.[^`]+)`$/gm)].map(m=>m[1])
  for(const id of ids)assert.ok(html.includes('>'+id+' ↗</a>'),id)
  assert.equal(operations.length,9)
  assert.deepEqual(filters.map(group=>group.length),[9,7,2,2])
  for(const [i,x] of operations.entries()){
    assert.ok(ids.includes(x.id))
    assert.ok(record(i).endsWith('#'+x.id.replaceAll('.','')))
    const clause=catalog.requirements[x.requirement]
    assert.equal(spec(i),catalog.specs[clause.spec].href+'#'+x.requirement.toLowerCase())
    const descriptor=registry.split('## `'+x.id+'`')[1].split('\n## ')[0]
    assert.ok(descriptor.includes('../'+catalog.specs[clause.spec].source),x.id)
    assert.ok(read('learn/'+spec(i).split('#')[0]).includes('id="'+x.requirement.toLowerCase()+'"'))
  }
  assert.match(operations[8].illustrativeResult,/EUR 11\.00/)
  assert.match(catalog.requirements['MONEY-RATE-003'].statement,/preserve the Money currency/)
})

test('All 36 contrasts work in both orders, including duplicate prevention and prompt order',()=>{
  const seen=new Set(),s=initial()
  for(const a of all)for(const b of all)if(a!==b){
    s.pair=[a,b]
    assert.deepEqual(choosePair(s.pair,0,b),[b,a])
    assert.deepEqual(choosePair(s.pair,1,a),[b,a])
    const text=notebook()(context(s,1)).text()
    const diff=difference(a,b)
    seen.add(diff)
    for(const result of [compareView(s),compareNotes(s.pair),text]){
      assert.ok(result.includes(diff))
      assert.ok(result.indexOf(operations[a].id)<result.indexOf(operations[b].id))
    }
    assert.ok(text.includes(orderText(s.pair)+' · '+diff))
  }
  assert.equal(seen.size,36)
})

test('Reverse flow begins with a local observation and prompts carry the direction and focus',()=>{
  const s={...initial(),reverse:true,stage:3}
  assert.ok(flowView(s).indexOf('Your system')<flowView(s).indexOf('Intent'))
  for(s.stage=0;s.stage<4;s.stage++){
    const text=notebook()(context(s,4,6)).text()
    assert.ok(text.includes('Your system → Specification → Agentic → Intent'))
    assert.match(text,/Mermaid flowchart/)
  }
})

test('Request progress is independent and only revealed replies may reach the editor',()=>{
  const s=initial()
  for(const [i,r] of conversations.entries()){
    s.scenario=i
    for(let n=0;n<3;n++){
      if(n<2)s.dialogs[i]=answer(s.dialogs[i],false)
      assert.equal(s.dialogs[i].progress,n)
      const text=notebook()(context(s,2,2)).text()
      for(const [j,step] of r.steps.entries())assert.equal(text.includes(step.customerReply),j<n)
      if(!n)assert.doesNotMatch(text,/1\.10|half even|2, 1 and 2|two decimal places/i)
      if(n<2)s.dialogs[i]=answer(s.dialogs[i],true)
    }
  }
  assert.deepEqual(s.dialogs.map(x=>x.progress),[2,2,2])
  assert.match(conversations[2].nextCheck,/preserves EUR/)
})

test('Both exercises retain decimal strings, CoreDoc and distinct manifest-backed links',()=>{
  const labs=laboratories(catalog)
  assert.ok(catalog.rules['CORE-001.4'].links.includes('money/allocation'))
  for(const [i,x] of cases.entries()){
    const lab=labs.find(l=>l.label===x.label)
    assert.equal(catalog.vectors[lab.id],undefined)
    assert.deepEqual(x.refs,lab.refs)
    const published=catalog.vectors[x.vector]
    assert.equal(published.operation,operations[0].id)
    assert.equal(published.spec,'money/allocation')
    assert.notEqual(published.example.input.value.amount,x.amount)
    assert.ok(caseView({...initial(),fixture:i}).includes(x.vector))
    assert.equal(x.refs.includes('MONEY-ALLOCATION-010'),i===0)
    const trace=notebook()(context({...initial(),fixture:i},3))
    assert.equal(/money-allocation-010/i.test(trace.text()),i===0)
    trace.config.spec=false
    assert.doesNotMatch(trace.text(),/money-allocation-|core-001/i)
  }
  assert.deepEqual(cases[1].expected,['90071992547409.90'])
  assert.deepEqual(expected,[1n,1n,0n])
})

test('Four proposed receipts distinguish missing from zero and never presume a cause',()=>{
  const s=initial()
  const matrix=[[true,true,false],[true,false,false],[false,true,false],[true,true,true]]
  for(const [i,row] of matrix.entries())assert.deepEqual(inspect(i).match,row)
  s.proposal=1
  const draft=notebook()(context(s,6))
  draft.config.angle=4
  assert.match(draft.text(),/Disconfirming test[\s\S]*0\.00[\s\S]*Cam Absent/)
  s.proposal=3
  assert.match(notebook()(context(s,6)).text(),/What remains unverified\?[\s\S]*Cam 0¢/)
})

test('Agentic objectives, source constraints, settings and ordered adjacent differences',()=>{
  const s=initial(),open=notebook()
  assert.equal(objectives.length,16)
  for(const [i,x] of objectives.entries()){
    const d=open(context(s,i))
    assert.ok(d.text().includes(x.instruction))
    assert.ok(d.text().includes(x.defaultFormat))
  }
  for(const [source] of sources.entries()){
    const ctx=context(s,0,source)
    assert.ok(open(ctx).text().includes(sources[source]))
    if(ctx.required!==null)assert.ok(ctx.ids.includes(ctx.required))
  }
  const b=open(context(s,6))
  for(const [key,items] of [['language',languages],['format',formats],['angle',angles.map(x=>x.instruction)]]){
    items.forEach((v,i)=>{b.config[key]=i;assert.ok(b.text().includes(v))})
  }
  const d=open(context(s,7,5,[0,1]))
  d.config.questions=true
  const markers=['USD 0.02','0.01','Simulated proposal','MONEY-ALLOCATION','One quotient answers','https://','Ask the caller']
  keys.forEach((key,i)=>{
    assert.ok(d.text().includes(markers[i]),key)
    d.config[key]=false
    assert.ok(!d.text().includes(markers[i]),key)
  })
  const a=open(context(s,12,1,[8,7,2]))
  a.draft.notes='Checkout note'
  assert.match(a.text(),/Apply rate → Multiply · [^\n]+\n\nMultiply → Round · /)
  a.edit('Revised')
  const reverse=open(context(s,12,1,[2,7,8]))
  assert.match(reverse.text(),/Round → Multiply · [^\n]+\n\nMultiply → Apply rate · /)
  assert.doesNotMatch(reverse.text(),/Checkout note|Revised/)
  reverse.reset()
  assert.equal(open(context(s,12,1,[8,7,2])).text(),'Revised')
  assert.doesNotMatch(askView(context(s,1),'<script>'),/<script>/)
})

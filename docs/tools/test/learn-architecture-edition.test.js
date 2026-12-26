// SPDX-License-Identifier: MPL-2.0
// Tests local reading interactions and source references without executing financial behavior.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {layers,objectives,challenge,handoffs} from '../../../learn/js/architecture-guide.js'
import {initialState,inspect,expected,snapshot,report,adjust,save,pathLabel,relationship,comparison,checklist,sequence} from '../../../learn/js/architecture-model.js'
import {defaults,investigation,notebook,options,problem,formats,languages} from '../../../learn/js/architecture-prompts.js'
import {handoffView,flowView,mapView,askView} from '../../../learn/js/architecture-view.js'

const read=path=>readFileSync(new URL('../../../'+path,import.meta.url),'utf8')
const json=path=>JSON.parse(read(path))

test('Architecture keeps a static reader, exact module and distinct editorial and published cases',()=>{
  const page='learn/architecture.html',html=read(page)
  assert.equal(hasUnsupportedLearnInteraction(page,html),false)
  assert.equal(hasUnsupportedLearnInteraction(page,html.replace('js/architecture.js','js/other.js')),true)
  assert.equal(hasUnsupportedLearnInteraction(page,html+'<button>unexpected</button>'),true)
  assert.match(html,/Two cents in. Two cents out./)
  assert.match(html,/The two-cent exercise is editorial/)
  assert.match(read('docs/coreDoc/core-doc.md'),/CORE-001\.4 — Allocation conserves/)
  const allocation=read('spec/money/allocation.md')
  for(const n of [4,6,7,8,9,10,13])assert.ok(allocation.includes('MONEY-ALLOCATION-'+String(n).padStart(3,'0')))
  const files=json('conformance/manifest.json').suites.flatMap(x=>x.vectorFiles)
  const file=files.find(path=>path.endsWith('/money/allocation.json'))
  const v=json('conformance/'+file).vectors.find(x=>x.id==='money.allocate.ratio.declared-order-001')
  assert.equal(v.input.value.amount,'10.00')
  assert.deepEqual(v.input.allocation.ratios,[3,2,1])
  assert.equal(v.operation,'finkore.money.allocate')
  assert.ok(v.requirements.includes('MONEY-ALLOCATION-010'))
  assert.ok(read('agentic/operations.md').includes(v.operation))
  assert.ok(html.includes('href="https://github.com/willgittens/FinKore/blob/main/conformance/'+file.slice(2)+'"'))
  assert.doesNotMatch(askView({goal:4,path:[0,1]},'<script>'),/<script>/)
})

test('All seven illustrations distinguish sum, missing position and incorrect ordered amounts',()=>{
  for(const [v,sum,count,ordered] of [
    [[1,1,0],true,true,true],[[2,0,0],true,true,false],[[1,1],true,false,false],
    [[1,1,1],false,true,false],[[0,1,1],true,true,false],[[0,0,0],false,true,false],[[2,0],true,false,false]
  ]){
    const x=inspect(v)
    assert.deepEqual([x.sum,x.count,x.ordered],[sum,count,ordered])
  }
  assert.match(inspect([2,0]).note,/Ana 2¢.*Ben 0¢.*Cam Absent/)
  assert.deepEqual(adjust([1,1],2,1),[1,1,0])
  assert.deepEqual(adjust([9,1,0],0,1),[9,1,0])
  assert.deepEqual(adjust(expected,2,-1),expected)
})

test('saved copy, swap, subsequent changes, text export and prompt all preserve the ordered pair',()=>{
  const s=initialState()
  save(s);save(s);s.current=[2,0,0];save(s)
  assert.equal(s.saved.length,2)
  s.pair=s.saved.slice().reverse()
  s.current[0]=4
  assert.ok(Object.isFrozen(s.pair[0]))
  const draft=notebook(s)(investigation(s,8))
  for(const text of [report(s.pair),draft.text()])assert.match(text,/A · 2¢ \/ 0¢ \/ 0¢[\s\S]*B · 1¢ \/ 1¢ \/ 0¢/)
  assert.match(report([snapshot([2,0]),expected]),/2¢ \/ 0¢ \/ Absent/)
  assert.match(comparison([expected,expected])[2],/identical/)
  draft.config.observed=false
  assert.equal(draft.text(),'')
})

test('both reading directions, handoffs, nine checks and all 30 ordered connections',()=>{
  const s=initialState(),stories=new Set()
  for(const back of [false,true]){
    s.back=s.reverse=back
    for(const i of sequence(back)){
      s.step=i
      const flow=flowView(s)
      assert.ok(flow.includes('data-value="'+i+'" aria-pressed="true"'))
      assert.ok(flow.includes(layers[i].question))
      if(i===3)continue
      s.handoff=i
      const handoff=handoffView(s),ctx=investigation(s,4,'handoff')
      assert.ok(handoff.includes(handoffs[i][back?'reverseQuestion':'forwardQuestion']))
      assert.ok(notebook(s)(ctx).text().includes(ctx.focus))
    }
  }
  for(let i=0;i<9;i++)s.checked.add(i)
  assert.match(checklist(s.checked),/9 of 9 reviewed[\s\S]*No open items/)
  for(let a=0;a<6;a++)for(let b=0;b<6;b++)if(a!==b){
    s.map=[a,b]
    const edge=relationship(a,b)
    stories.add(edge)
    assert.ok(mapView(s).includes(edge))
    assert.ok(notebook(s)(investigation(s,1)).text().includes(pathLabel(s.map)+' · '+edge))
  }
  assert.equal(stories.size,15)
})

test('sixteen investigations, all angles and independent context controls affect generated text',()=>{
  const s=initialState()
  s.current=[2,0,0]
  s.pair=[expected,s.current]
  const open=notebook(s)
  assert.equal(objectives.length,16)
  for(const [i,x] of objectives.entries()){
    const ctx=investigation(s,i)
    const b=open(ctx)
    assert.ok(b.text().includes(x.instruction))
    assert.ok(b.text().includes(x.defaultFormat))
    if([1,2,3,8].includes(i))assert.ok(problem({...ctx,path:[0]},defaults(i),s))
  }
  const b=open(investigation(s,5))
  for(const [key,values] of [['angle',Object.values(challenge)],['language',languages],['format',formats]]){
    values.forEach((value,i)=>{b.config[key]=i;assert.ok(b.text().includes(value))})
  }
  b.config.review=true
  const markers=['0.02','2¢ / 0¢ / 0¢','State the obligation','The principle preserves','https://','CORE-001.4','0 of 9']
  Object.keys(options).forEach((key,i)=>{
    assert.ok(b.text().includes(markers[i]))
    b.config[key]=false
    assert.ok(!b.text().includes(markers[i]))
  })
  assert.doesNotMatch(b.text(),/MONEY-ALLOCATION|0\.01|Ana|consumer-guide/)
})

test('drafts isolate paths, contexts and edits, including empty text and reset',()=>{
  const s=initialState(),open=notebook(s),ctx=investigation(s,5)
  const first=open(ctx)
  first.draft.notes='Reader note'
  first.edit('edited')
  first.config.links=false
  assert.doesNotMatch(first.text(),/edited|https:/)
  first.config.links=true
  assert.equal(first.text(),'edited')
  const other=open({...ctx,path:[3,2,1,0]})
  assert.doesNotMatch(other.text(),/Reader note/)
  assert.ok(other.text().includes('Your system → Conformance ·'))
  other.edit('')
  assert.equal(other.text(),'')
  other.reset()
  assert.ok(open({...ctx,path:[3,2,1,0]}).text())
  assert.equal(open(ctx).text(),'edited')
  s.current=[1,1]
  assert.doesNotMatch(open(ctx).text(),/edited|Reader note/)
})

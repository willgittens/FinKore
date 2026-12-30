// SPDX-License-Identifier: MPL-2.0
// Checks public Governance records and local reader state. The fictional
// exercises do not implement or define financial behavior.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {previewServer} from '../preview-learn.js'
import {withLiveLearnBrowser} from '../live-learn-browser.js'
import {examples,choices,angleNames,ai} from '../../../learn/js/governance-edition.js'
import {documented,newReader,pick,decide,retry,response,changePair,selection,pin,filtered,matrixSet,publicRow,csv} from '../../../learn/js/governance-model.js'
import {sections} from '../../../learn/js/governance-view.js'
import {configure,changeScope,promptState} from '../../../learn/js/governance-prompts.js'

const documents=documented(readFileSync('docs/institutional/decision-log.md','utf8'))
const ids=items=>items.map(n=>n.id)
const selected=text=>[...text.matchAll(/^Case (\d\d) \//gm)].map(m=>m[1])

test('Illustrative outcomes are independent of recommendations, skipping and retrying',()=>{
  const s=newReader()
  for(const n of examples){
    pick(s,n.id)
    pin(s,n.id)
    response(s).note='Private objection'
    for(const [i,title] of choices.entries()){
      s.stage=3
      assert.ok(!sections.chain(s).includes(n.record))
      decide(s,i)
      assert.ok(sections.lab(s).includes('Your call · '+title))
      assert.ok(sections.lab(s).includes('Example · '+n.outcome))
      assert.deepEqual(ids(selection(s,4)),[n.id])
      retry(s)
      assert.equal(response(s).note,'Private objection')
      assert.ok(s.saved.has(n.id))
    }
    decide(s,-1)
    assert.ok(response(s).show)
    assert.deepEqual(selection(s,4),[])
  }
})
test('Governance comparisons preserve distinct ordered pairs across six perspectives',()=>{
  const s=newReader()
  for(const a of examples)for(const b of examples){
    if(a===b)continue
    changePair(s,0,a.id)
    changePair(s,1,b.id)
    assert.equal(changePair(s,1,a.id),false)
    for(const i of angleNames.keys()){
      s.angle=i
      const columns=[...sections.matrix(s).matchAll(/data-record="(\d+)"/g)]
      assert.deepEqual(columns.map(m=>m[1]),[a.id,b.id])
    }
  }
  assert.equal(s.active,'01')
})
test('Project sources, saved sets, exports and prompts stay separate from exercises',()=>{
  const s=newReader(documents)
  for(const id of ['05','01','03','GOV-D002','GOV-D001'])pin(s,id)
  s.span=1
  s.query='unmatched'
  assert.deepEqual(filtered(s),[])
  assert.deepEqual(ids(matrixSet(s)),['01','03','05'])
  s.official=true
  assert.deepEqual(ids(matrixSet(s)),['GOV-D001','GOV-D002'])
  assert.equal(changePair(s,1,'01'),false)
  configure(s,12,{scope:2,project:true})
  const result=promptState(s)
  assert.ok(!result.error)
  assert.match(result.context,/GOV-D001/)
  assert.doesNotMatch(result.context,/Case 01/)
  assert.match(documents.find(n=>n.id==='WEBSITE-D002').outcome,/Pending/)
  assert.ok(documents.every(n=>n.source.includes('decision-log.md#')))
  s.responses['01'].note='Private'
  assert.doesNotMatch(csv(examples.map(publicRow)),/Private/)
  assert.equal(csv([{text:'=1,"x"\n€'}]),'"text"\r\n"\'=1,""x""\n€"')
})
test('All 24 Governance tasks assemble the selected scope and enforce required fields',()=>{
  assert.equal(ai.tasks.length,24)
  for(const [i,n] of examples.entries())for(const [j,task] of ai.tasks.entries()){
    const s=newReader()
    const pair=[n.id,examples[(i+1)%examples.length].id]
    s.pairs[0]=pair
    for(const id of pair){
      pick(s,id)
      decide(s,id===n.id?1:0)
      response(s).note='PRIVATE_CHECK'
    }
    pick(s,n.id)
    for(const id of ['05','01','03'])pin(s,id)
    if(j===11)s.question='What could change this decision?'
    configure(s,j)
    const result=promptState(s)
    assert.ok(!result.error)
    assert.ok(result.text.startsWith(task.instruction))
    assert.doesNotMatch(result.text,/PRIVATE_CHECK/)
    const expected=[[n.id],pair,['01','03','05'],ids(examples),pair.toSorted()]
    assert.deepEqual(selected(result.context),expected[ai.scopes.indexOf(task.scope)])
    for(const field of task.requires.filter(k=>k in s)){
      const previous=s[field]
      s[field]=field==='question'?'':false
      assert.ok(promptState(s).error)
      s[field]=previous
    }
  }
})
test('Private notes and edited prompts require the same selection and consent',()=>{
  const s=newReader()
  configure(s,14)
  pin(s,'03')
  assert.ok(promptState(s).error)
  pin(s,'01')
  response(s).note='Private objection'
  s.objectionNotes=true
  assert.match(promptState(s).text,/Private objection/)
  s.edits.set(promptState(s).key,'Private edit')
  s.objectionNotes=false
  assert.doesNotMatch(promptState(s).text,/Private/)
  s.objectionNotes=true
  assert.equal(promptState(s).text,'Private edit')
  pin(s,'04')
  assert.doesNotMatch(promptState(s).text,/Private/)
  configure(s,2)
  assert.ok(changeScope(s,0))
  const {record,answer}=examples[0]
  assert.ok(!promptState(s).text.includes(record)&&!promptState(s).text.includes(answer))
})
test('Live Governance opens the saved comparison, removes a case and returns to the index',
  {skip:!process.env.FINKORE_TEST_CHROME},async t=>{
  const server=previewServer(resolve('learn'))
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  const path='/governance.html'
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate(path))
    const result=await browser.evaluate(()=>{
      const get=sel=>document.querySelector('.governance '+sel)
      if(!document.getElementById('hn').hasAttribute('data-ready'))throw Error('Missing header interactions')
      for(const id of ['05','01','03'])get('#archive [data-action=pin][data-value="'+id+'"]').click()
      get('[data-action=saved]').click()
      get('#matrix [data-action=compareAI][data-value="12"]').click()
      const before=get('#out').value
      get('dialog [data-field="pin-03"]').click()
      const after=get('#out').value
      get('dialog .close').click()
      return [before,after,get('#archive [data-action=pin][data-value="03"]').getAttribute('aria-pressed')]
    })
    assert.deepEqual(selected(result[0]),['01','03','05'])
    assert.deepEqual(selected(result[1]),['01','05'])
    assert.equal(result[2],'false')
  },[path])
})

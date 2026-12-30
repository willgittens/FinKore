// SPDX-License-Identifier: MPL-2.0
// Tests local editorial simulations and reader state. Does not define financial behavior.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {previewServer} from '../preview-learn.js'
import {withLiveLearnBrowser} from '../live-learn-browser.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {ai} from '../../../learn/js/implementation-edition.js'
import {newDesk,cents,choose,custom,expected,simulate,inputs,observation,observe,diagnosis,plan,csv,suite} from '../../../learn/js/implementation-model.js'
import {configure,promptState} from '../../../learn/js/implementation-prompts.js'

test('Implementation Guide has one interactive profile and preserves technical chapters',()=>{
  const path='learn/implementation-guide.html',html=readFileSync(path,'utf8')
  assert.equal(hasUnsupportedLearnInteraction(path,html),false)
  assert.equal(hasUnsupportedLearnInteraction(path,html.replace('</main>','<input></main>')),true)
  assert.equal(html.match(/<h1\b/g).length,1)
  assert.ok(html.includes('id="implementing-finkore"'))
  assert.equal(html.match(/class="technical-chapter"/g).length,
    readFileSync('docs/implementation-guide.md','utf8').match(/^## /gm).length)
  assert.match(html,/id="worked-examples"/)
  assert.match(html,/\/docs\/implementation-guide.md"/)
})

test('Guide exercises normalize cents, conserve totals and expose misleading matches',()=>{
  for(const text of ['','0','0,00','-1','1.005','1e2','1.000,00','1000000.00','1.'])assert.equal(cents(text),null)
  assert.equal(cents('0',true),0)
  assert.equal(cents('23,45'),2345)
  assert.equal(cents('999999.99'),99999999)
  const s=newDesk()
  assert.match(diagnosis(s),/First difference at A/)
  assert.match(plan(s),/Observed .*€3.34.*sum €10.00/)
  for(let n=1;n<10000;n+=17){
    custom(s,n)
    assert.deepEqual(simulate(s,0),expected(s))
    assert.deepEqual(simulate(s,2),expected(s).reverse())
    assert.equal(simulate(s,1).reduce((a,b)=>a+b),n-n%3)
    assert.equal(expected(s).reduce((a,b)=>a+b),n)
    assert.ok(inputs(s).length<=4)
  }
  custom(s,999)
  assert.ok(suite(s).cases[2].results.every(r=>r.matches))
  choose(s,1,0)
  assert.deepEqual(simulate(s,1),['2','Approved','Yes'])
  choose(s,1,2)
  assert.deepEqual(simulate(s,2),['0','Pending','No'])
  choose(s,2,1)
  assert.deepEqual(simulate(s,2),['Accepted','East','v3'])
  choose(s,2,2)
  assert.deepEqual(expected(s),['Rejected','North','v3'])
})

test('Guide comparisons isolate observations, consent, exports and edits by case',()=>{
  const s=newDesk()
  configure(s,15)
  assert.ok(promptState(s).error)
  custom(s,cents('23,45'))
  const files=()=>[csv(s),suite(s),plan(s)]
  const before=files()
  assert.equal(observe(s,['3','1.000','0']),false)
  assert.ok(observe(s,['0','0','23.45']))
  assert.equal(promptState(s).text,'')
  s.manual=true
  const p=promptState(s)
  assert.match(p.text,/Manual observation/)
  s.revisions.set(p.key,'private edit')
  s.completed[0]=true
  assert.deepEqual(files(),before)
  custom(s,1000)
  assert.equal(observation(s),undefined)
  custom(s,cents('23.45'))
  assert.deepEqual(observation(s),[0,0,2345])
  assert.equal(s.manual,false)
  assert.equal(promptState(s).text,'')
  s.manual=true
  assert.equal(promptState(s).text,'private edit')
  observe(s,null)
  assert.equal(promptState(s).text,'')
  choose(s,1,1)
  assert.ok(observe(s,['0','Approved','No']))
  choose(s,2,0)
  assert.ok(observe(s,['Rejected','East','v4']))
  choose(s,1)
  assert.deepEqual(observation(s),['0','Approved','No'])
})

test('Guide prompts apply the catalog, exclude unselected variants and reject missing context',()=>{
  const s=newDesk()
  assert.equal(ai.tasks.length,24)
  for(const t of ai.tasks){
    configure(s,t.id)
    if(t.id===12){assert.equal(promptState(s).text,'');s.question='What changes?'}
    if(t.id===15){observe(s,['1','2','7']);s.manual=true}
    assert.ok(promptState(s).text.startsWith(t.instruction))
    assert.equal(ai.formats[s.output],t.output)
  }
  configure(s,13)
  s.left=0
  s.model=1
  assert.doesNotMatch(promptState(s).text,/\bII\b|Drops cents|Manual observation/)
  s.right=0
  assert.equal(promptState(s).text,'')
  for(const [task,field] of [[1,'selectedCase'],[5,'useLayers'],[4,'comparisonSet'],[9,'simulations'],[23,'useList']]){
    configure(s,task)
    s[field]=false
    assert.equal(promptState(s).text,'')
  }
  configure(s,6)
  s.stack=5
  assert.match(promptState(s).text,/COBOL/)
  assert.doesNotMatch(promptState(s).text,/language-neutral/)
})

test('Live Implementation Guide handles an old fragment and synchronizes its matrix and prompt',
  {skip:!process.env.FINKORE_TEST_CHROME},async t=>{
  const server=previewServer(resolve('learn'))
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  const path='/implementation-guide.html'
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate(path))
    const result=await browser.evaluate(()=>{
      const get=sel=>document.querySelector('.implementation '+sel)
      document.querySelector('#technical a[href="#worked-examples"]').click()
      window.dispatchEvent(new Event('hashchange'))
      const visible=document.querySelector('#worked-examples').closest('details').open
      get('[data-action=matrix][data-value="2"]').click()
      const wrong=get('.tablewrap .wrong')
      get('[data-action=matrix][data-value="0"]').click()
      get('[data-action=launch][data-value="8"]').click()
      return [visible,!!wrong,get('.diagnose article p').textContent,get('#out').value]
    })
    assert.deepEqual(result.slice(0,2),[true,false])
    assert.match(result[2],/First difference at A/)
    assert.match(result[3],/III observed A = €3.33/)
  },[path])
})

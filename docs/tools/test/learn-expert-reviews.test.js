// SPDX-License-Identifier: MPL-2.0
// Check the public directory and browser exercises without defining financial behavior.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {Script} from 'node:vm'
import {previewServer} from '../preview-learn.js'
import {withLiveLearnBrowser} from '../live-learn-browser.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {expertReviews} from '../learn-expert-reviews.js'
import {points,editor} from '../../../learn/js/reviews-edition.js'
import {question,realPair,provenance,original,approval,report} from '../../../learn/js/reviews-view.js'
import {evidenceCSV,validation} from '../../../learn/js/reviews-prompts.js'

test('Expert Reviews keeps public reports separate from teaching cases',()=>{
  const path='learn/reviews.html'
  const html=readFileSync(path,'utf8')
  assert.equal(hasUnsupportedLearnInteraction(path,html),false)
  for(const changed of [html.replace('reviews-reader.js','academic-reader.js'),html.replace('id="lab"','onclick="alert()"')])
    assert.equal(hasUnsupportedLearnInteraction(path,changed),true)
  assert.doesNotThrow(()=>new Script(readFileSync('learn/js/reviews-reader.js','utf8')))
  const featured={id:'er-0001',name:points[original].credit,title:points[original].name,url:report}
  const other={id:'test',name:'Fixture author',title:'Fixture report',url:'fixture.html',topics:['Fixture topic']}
  const empty=expertReviews([],'test')
  assert.match(empty,/No published reviews/)
  assert.match(empty,/Fictional example/)
  assert.doesNotMatch(empty,/Vandeir Silva/)
  assert.match(expertReviews([featured],'test'),/1 published review\./)
  const multiple=expertReviews([featured,other],'test')
  assert.match(multiple,/2 published reviews\./)
  assert.match(multiple,/href="fixture.html">Fixture author/)
  const reader=readFileSync('learn/'+report,'utf8')
  for(const id of [...realPair,'er-0001-q04']) assert.ok(reader.includes('id="'+id+'"'))
})

test('Expert Reviews compares findings in order and requires distinct identified documents',()=>{
  const pairs=new Set()
  for(const a of Object.keys(points)) for(const b of Object.keys(points)) if(a!==b) {
    const pair=[a,b]
    assert.equal(question(pair),question([b,a]))
    pairs.add(question(pair))
    assert.equal(provenance(pair).count,points[a].doc===points[b].doc?1:2)
    assert.ok(evidenceCSV(pair).split('\r\n')[1].includes(points[a].title))
  }
  assert.equal(pairs.size,15)
  assert.equal(editor.modes.length,13)
  assert.equal(validation(realPair,'Compare findings',''),'')
  assert.match(validation(realPair,'Compare reviews',''),/two identified/)
  assert.equal(validation([approval,'mandate'],'Compare reviews',''),'')
  assert.match(evidenceCSV([approval,'mandate']),/Fictional review A/)
  for(const mode of editor.modes) assert.ok(validation([],mode,''))
  assert.ok(validation([],'Check independence','trail'))
  assert.equal(validation([],'Trace the evidence','trail'),'')
})

test('Expert Reviews synchronizes the evidence, mandate and payment trail in Chrome',
  {skip:!process.env.FINKORE_TEST_CHROME},async t=>{
  const server=previewServer(resolve('learn'))
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate('/reviews.html'))
    assert.ok(await browser.waitFor(()=>!!document.querySelector('.er.ready')))
    const result=await browser.evaluate(()=>{
      const get=s=>document.querySelector('.er '+s)
      const click=(key,v)=>get('[data-do="'+key+'"]'+(v?'[data-value="'+v+'"]':'')).click()
      const lab=[],decisions=[],trail=[]
      for(let mask=0;mask<8;mask++){
        get('#checks').querySelectorAll('input').forEach((t,i)=>{if(t.checked!==!!(mask&(1<<i)))t.click()})
        lab.push([get('.money span:last-child b').textContent,get('.outcome h3').textContent])
      }
      for(const time of ['09:59','10:00','10:01']) for(const value of ['€7.00','€10.00','€10.01']) for(const actor of ['Supervisor B','Operator A']){
        click('time',time)
        click('amount',value)
        click('actor',actor)
        decisions.push(get('#authority .bridge h3').textContent)
      }
      click('authority')
      const prompt=get('#out').value
      click('close')
      for(const step of ['Receipt','Debit','Remittance','Destination','Mismatch','Matched']){
        click(['Mismatch','Matched'].includes(step)?'result':'trail',step)
        trail.push(get('#trail h3').textContent)
      }
      return {lab,decisions,prompt,trail}
    })
    assert.deepEqual(result.lab,[3,2,2,1,2,1,1,0].map(n=>['€63.00',['All three records found.','One question remains.','2 questions remain.','3 questions remain.'][n]]))
    assert.deepEqual(result.decisions,Array.from({length:18},(_,i)=>[0,2].includes(i)?'Within the mandate.':'Outside the mandate.'))
    assert.match(result.prompt,/10:01.*expired at 10:00.*exceeds €10.00.*cannot approve/)
    assert.deepEqual(result.trail,['The customer has a stamped receipt.','The account shows a debit.','An outgoing instruction exists.','Awaiting confirmation','The amount matches. The reference differs.','A matching credit is confirmed.'])
  },['/reviews.html'])
})


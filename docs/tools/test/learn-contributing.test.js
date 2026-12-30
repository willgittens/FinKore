// SPDX-License-Identifier: MPL-2.0
// Tests fictional reader examples and local editing. Does not define financial behavior.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {previewServer} from '../preview-learn.js'
import {withLiveLearnBrowser} from '../live-learn-browser.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {ai,paths,partNames} from '../../../learn/js/contributing-edition.js'
import {newDesk,assess,draft,markdown,parseCents,preset,euro} from '../../../learn/js/contributing-model.js'
import {configure,promptState} from '../../../learn/js/contributing-prompts.js'

test('Contributing keeps its reader anchors and exact interaction profile',()=>{
  const path='learn/contributing.html', text=readFileSync(path,'utf8')
  assert.equal(hasUnsupportedLearnInteraction(path,text),false)
  assert.equal(hasUnsupportedLearnInteraction(path,text.replace('</main>','<input></main>')),true)
  assert.equal(text.match(/<h1\b/g).length,1)
  for(const id of ['contributing-to-finkore','make-your-first-contribution','set-up-and-verify','find-the-source','licensing-of-contributions']){
    assert.ok(text.includes('id="'+id+'"'))
  }
})

test('Contributing rejects imprecise amounts and distinguishes independent checks',()=>{
  for(const [text,n] of [['0',0],['0.01',1],['0,02',2],['9.9',990],['10,01',1001],['9999.99',999999]]){
    assert.equal(parseCents(text),n)
    assert.equal(parseCents(euro(n).slice(1)),n)
  }
  for(const text of ['','-1','1.005','1e2','1.000,00','10000','1.']) assert.equal(parseCents(text),null)
  const s=newDesk()
  assert.deepEqual(assess(s).checks,[true,null,null])
  s.enabled.fill(true)
  assert.deepEqual(assess(s).checks,[true,true,false])
  s.expected=0
  assert.deepEqual(assess(s).checks,[true,true,true])
  preset(s,1)
  assert.deepEqual(assess(s).actual.vals,[0,0,1])
  preset(s,2)
  assert.deepEqual(assess(s).checks,[false,true,false])
  assert.equal(assess(s).actual.total,999)
  preset(s,3)
  assert.deepEqual(assess(s).checks,[true,true,true])
})

test('Contributing scopes edits, prompts and exports to explicit selections',()=>{
  const s=newDesk()
  assert.equal(ai.tasks.length,20)
  for(const [index,task] of ai.tasks.entries()){
    configure(s,index+1)
    if([12,17].includes(s.task)) assert.ok(promptState(s).error)
    if(s.task===12) s.question='Why?'
    if(s.task===17) s.attachments=[true,false,true,false]
    assert.ok(promptState(s).text.startsWith(task.instruction))
    assert.equal(ai.formats[s.output],task.defaultFormat)
  }
  paths.forEach((_,i)=>s.drafts.set(i,'PERSONAL_'+i))
  preset(s,2)
  configure(s,17)
  for(let mask=0;mask<16;mask++){
    s.parts=s.attachments=paths.map((_,i)=>!!(mask & (1<<i)))
    const md=markdown(s), {text}=promptState(s)
    assert.equal(!!md,mask!==0)
    assert.equal(!!text,s.attachments.filter(Boolean).length>=2)
    s.parts.forEach((on,i)=>{
      assert.equal(md.includes('## '+partNames[i]),on)
      assert.equal(md.includes(draft(s,i)),s.parts[0]&&s.route===i)
      assert.equal(text.includes(draft(s,i)),!!text&&on)
    })
  }
  s.drafts.set(0,' ')
  assert.equal(promptState(s).text,'')
  configure(s,10)
  const {key}=promptState(s)
  s.revisions.set(key,'EDITED')
  s.includeDraft=false
  assert.equal(promptState(s).text,'')
  s.includeDraft=true
  assert.equal(promptState(s).text,'EDITED')
  configure(s,6)
  assert.doesNotMatch(promptState(s).text,/EDITED|PERSONAL_/)
})

test('Live Contributing synchronizes the test bench and preserves independent drafts',
  {skip:!process.env.FINKORE_TEST_CHROME},async t=>{
  const server=previewServer(resolve('learn'))
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  const path='/contributing.html'
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate(path))
    const result=await browser.evaluate(()=>{
      const get=sel=>document.querySelector('.contributing '+sel)
      get('#lab [data-field=enabled1]').click()
      get('#lab [data-field=enabled2]').click()
      const verdict=get('#lab').textContent
      const input=get('#draftInput')
      input.value='PRIVATE_LOCAL'
      input.dispatchEvent(new Event('input',{bubbles:true}))
      get('#lab [data-action=preset][data-value="2"]').click()
      get('#draft [data-action=route][data-value="3"]').click()
      const testCase=get('#draftInput').value
      get('#draft [data-action=route][data-value="2"]').click()
      get('#draft [data-action=launch][data-value="10"]').click()
      const included=get('#out').value
      get('[data-field=task]').value='5'
      get('[data-field=task]').dispatchEvent(new Event('change',{bubbles:true}))
      return [verdict,testCase,included,get('#out').value]
    })
    assert.match(result[0],/1 of 3 failed/)
    assert.match(result[1],/€9\.99/)
    assert.match(result[2],/PRIVATE_LOCAL/)
    assert.doesNotMatch(result[3],/PRIVATE_LOCAL/)
  },[path])
})

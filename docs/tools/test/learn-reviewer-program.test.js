// SPDX-License-Identifier: MPL-2.0
// Exercises local editorial scenarios and UI isolation. Does not define financial behavior.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {previewServer} from '../preview-learn.js'
import {withLiveLearnBrowser} from '../live-learn-browser.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {ai,experiments,topics} from '../../../learn/js/reviewer-edition.js'
import {newDesk,observed,draft,noteKey,notebook} from '../../../learn/js/reviewer-model.js'
import {configure,promptState} from '../../../learn/js/reviewer-prompts.js'

const page='learn/expert-reviewer-program.html'
test('Reviewer program has a unique interaction profile and two real passage targets',()=>{
  const text=readFileSync(page,'utf8')
  assert.equal(hasUnsupportedLearnInteraction(page,text),false)
  assert.equal(hasUnsupportedLearnInteraction(page,text.replace('</main>','<input></main>')),true)
  const report=readFileSync('learn/review-001-vandeir-silva.html','utf8')
  for(const id of ['er-0001-f06','er-0001-f09']) assert.ok(report.includes('id="'+id+'"'))
  assert.match(readFileSync('learn/reviews.html','utf8'),/href="expert-reviewer-program.html"/)
})

test('Reviewer variations keep choices, balances, uncertainty and edited slots distinct',()=>{
  const s=newDesk()
  assert.deepEqual(observed(0,0),['€63','€70','€133'])
  assert.deepEqual(observed(0,1),['€70','€63','€133'])
  assert.deepEqual(observed(0,2),['Unknown','Unknown','€133'])
  assert.match(notebook(s),/mandate has expired/)
  assert.match(notebook(s),/credit is unconfirmed/)
  for(const [i,e] of experiments.entries()) {
    s.topic=i
    for(const j of [0,1,2]) {
      s.conditions[i]=j
      for(const k of [0,1,2]) {
        s.choices[i]=k
        for(const route of [0,1,2]) {
          s.route=route
          const text=draft(s)
          if(route!==2) assert.match(text,/Selected record/)
          if(route!==0) assert.ok(text.includes(e.options[j]) && text.includes(e.verdict[j]))
          assert.ok(!text.includes('undefined'))
        }
      }
    }
  }
  s.notes.set(noteKey(s),'')
  s.conditions[2]=0
  assert.equal(draft(s),'')
  s.route=0
  assert.ok(draft(s))
})

test('Prompt defaults, requirements, source attribution and exact context isolation',()=>{
  const s=newDesk()
  s.notes.set(noteKey(s),'NOTE_A')
  s.introductions.set('0-0','INTRO_B')
  for(const [i,t] of ai.tasks.entries()) {
    configure(s,i)
    assert.equal(ai.formats[s.output],t.defaultFormat)
    const {text,error}=promptState(s)
    if(i===15) assert.ok(error)
    else assert.ok(text.startsWith(t.instruction))
    assert.equal(text.includes('NOTE_A'),t.includeDraft)
    assert.ok(!text.includes('INTRO_B'))
    for(const [field,ids] of Object.entries({includeCase:[2,3,5,8,14],includeLab:[11,13],includeRef:[4,9,14],includeDraft:[6,7],useRole:[15]})) {
      if(!ids.includes(t.id)) continue
      s[field]=false
      assert.equal(promptState(s).text,'')
      s[field]=true
    }
  }
  configure(s,8)
  const original=promptState(s)
  assert.match(original.text,/same report/)
  assert.match(original.text,/#er-0001-f06[\s\S]+#er-0001-f09/)
  s.revisions.set(original.key,'personal edit')
  s.showLink=false
  assert.doesNotMatch(promptState(s).text,/https:|personal edit/)
  s.showLink=true
  assert.equal(promptState(s).text,'personal edit')
  configure(s,11)
  for(let mask=0;mask<8;mask++){
    s.against=topics.map((_,i)=>Boolean(mask & (1<<i)))
    const {text,context}=promptState(s)
    assert.equal(!!text,s.against.filter(Boolean).length>=2)
    topics.forEach((name,i)=>assert.equal(context.includes(name),s.against[i]))
  }
})

test('Live reviewer desk synchronizes the drawing and removes detached personal text',
  {skip:!process.env.FINKORE_TEST_CHROME},async t=>{
  const server=previewServer(resolve('learn'))
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  const path='/expert-reviewer-program.html'
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate(path))
    const result=await browser.evaluate(()=>{
      const get=sel=>document.querySelector('.reviewer '+sel)
      get('.pin[data-value="1"]').click()
      const selected=get('.records [aria-pressed=true]').textContent
      const note=get('#draftInput')
      note.value='PRIVATE_A'
      note.dispatchEvent(new Event('input',{bubbles:true}))
      get('#draft [data-value="5"]').click()
      const included=get('#out').value
      get('[data-field=task]').value='2'
      get('[data-field=task]').dispatchEvent(new Event('change',{bubbles:true}))
      return [selected,included,get('#out').value]
    })
    assert.match(result[0],/adjustment slip/)
    assert.match(result[1],/PRIVATE_A/)
    assert.doesNotMatch(result[2],/PRIVATE_A/)
  },[path])
})

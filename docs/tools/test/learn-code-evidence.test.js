// SPDX-License-Identifier: MPL-2.0
// Check the article profile, public directory and local reader interactions.
// These tests do not define financial behavior or validate Core conformance.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {Script} from 'node:vm'
import {previewServer} from '../preview-learn.js'
import {withLiveLearnBrowser} from '../live-learn-browser.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'

test('Code Evidence retains each registered edition and its own exact interaction profile',()=>{
  const path = 'learn/code-evidence.html'
  const html = readFileSync(path,'utf8')
  const {projects} = JSON.parse(readFileSync('learn/data/portal-content.json','utf8'))
  assert.deepEqual([...html.matchAll(/<tr id="(ce-edition-\d+)"/g)].map(m=>m[1]),
    projects.flatMap(p=>p.editions.map(e=>e.id.toLowerCase())))
  assert.equal(hasUnsupportedLearnInteraction(path,html),false)
  assert.ok(html.includes('<script src="js/code-reader.js" defer></script>'))
  assert.doesNotThrow(()=>new Script(readFileSync('learn/js/code-reader.js','utf8')))
  assert.match(html,/<details id="software-editions">[\s\S]*?<table>/)
  for (const altered of [html.replace('js/code-reader.js','js/evidence.js'),html.replace('id="lab"','onclick="alert()"')]) {
    assert.equal(hasUnsupportedLearnInteraction(path,altered),true)
  }
})

test('Allocation reader keeps sellers, independent trials and prompt drafts in context',
  {skip:!process.env.FINKORE_TEST_CHROME},async t=>{
  const server = previewServer(resolve('learn'))
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate('/code-evidence.html'))
    assert.ok(await browser.waitFor(()=>!!document.querySelector('.ce.ready')))
    const layout = await browser.evaluate(async()=>{
      await document.fonts.ready
      const root=document.querySelector('.ce')
      const positions=()=>['#lab','#sides','.face','.tint'].map(selector=>root.querySelector(selector).offsetTop)
      const ready=positions()
      root.classList.remove('ready')
      const initial=positions()
      const visibility=getComputedStyle(root.querySelector('#pick0')).visibility
      root.classList.add('ready')
      return {ready,initial,visibility}
    })
    assert.deepEqual(layout.initial,layout.ready)
    assert.equal(layout.visibility,'hidden')
    const initial = await browser.evaluate(()=>{
      const directory = document.querySelector('#software-editions')
      const row = directory.querySelector('tbody tr')
      const toggle = directory.querySelector('summary')
      const visible = ()=>row.checkVisibility()
      const states = [visible()]
      toggle.click()
      states.push(visible())
      toggle.click()
      states.push(visible())
      return {states,amount:document.querySelector('.ce .money b').textContent,
        modes:document.querySelectorAll('.ce #modes button').length}
    })
    assert.deepEqual(initial,{states:[false,true,false],amount:'€3.34',modes:10})
    assert.ok(await browser.navigate('/code-evidence.html#ce-edition-0001'))
    assert.ok(await browser.waitFor(()=>document.querySelector('#software-editions tr:target')?.checkVisibility()))
    assert.ok(await browser.navigate('/code-evidence.html'))
    assert.ok(await browser.waitFor(()=>!!document.querySelector('.ce.ready')))
    const result = await browser.evaluate(()=>{
      const get = selector=>document.querySelector('.ce '+selector)
      const click = selector=>get(selector).click()
      const fill = (selector,value)=>{
        get(selector).value=value
        get(selector).dispatchEvent(new Event('input',{bubbles:true}))
      }
      const shares = ()=>[...document.querySelectorAll('.ce .money b')].map(b=>b.textContent)
      const before = shares()
      click('#reverse')
      const after = shares()
      click('#expand')
      click('[data-ask="rows"]')
      const four = get('#draft').value
      fill('#draft','Edited')
      click('.close')
      click('[data-guess="C"]')
      click('[data-ask="tests"]')
      const three = get('#draft').value
      click('.close')
      click('[data-ask="rows"]')
      const original = get('#draft').value
      click('.close')
      fill('#amount','1.5')
      return {before,after,four,three,original,blocked:get('#csv').disabled && !get('#matrix').textContent}
    })
    assert.deepEqual(result.before,['€3.34','€6.66','€3.33','€6.67'])
    assert.deepEqual(result.after,['€3.33','€6.67','€3.33','€6.67'])
    assert.match(result.four,/MoneyPHP Docs .*Documentation model/)
    assert.match(result.three,/Seller A = 1, Seller B = 2, Seller C = 2/)
    assert.doesNotMatch(result.three,/MoneyPHP/)
    assert.equal(result.original,'Edited')
    assert.ok(result.blocked)
  },["/code-evidence.html"])
})

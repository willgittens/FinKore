// SPDX-License-Identifier: MPL-2.0
// Check the public directory and local reading controls in the generated page.
// These tests do not define financial behavior or validate Core conformance.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {Script} from 'node:vm'
import {previewServer} from '../preview-learn.js'
import {withLiveLearnBrowser} from '../live-learn-browser.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {papers, bridges, path, methods} from '../../../learn/js/academic-edition.js'
import {question, ids} from '../../../learn/js/academic-view.js'

test('Academic Evidence preserves the catalog and isolates the external reading selection',()=>{
  const file='learn/academic.html'
  const html=readFileSync(file,'utf8')
  const {sources}=JSON.parse(readFileSync('learn/data/portal-content.json','utf8'))
  assert.deepEqual([...html.matchAll(/<article class="editorial-row" id="([^"]+)"/g)].map(m=>m[1]),
    sources.filter(s=>s.kind==='research').map(s=>s.record_id.toLowerCase()))
  assert.equal(hasUnsupportedLearnInteraction(file,html),false)
  assert.equal(hasUnsupportedLearnInteraction(file,html.replace('academic-reader.js','code-reader.js')),true)
  assert.doesNotThrow(()=>new Script(readFileSync('learn/js/academic-reader.js','utf8')))
  assert.equal(new Set(ids.map(id=>papers[id].src)).size,6)
  assert.equal(Object.keys(bridges).length,15)
  for(const a of ids) for(const b of ids) if(a!==b) {
    assert.ok(question([a,b]))
    assert.equal(question([a,b]),question([b,a]))
  }
  assert.equal(methods.length,12)
  assert.deepEqual(path.map(id=>papers[id].answer),['Contradicted','Contradicted','Beyond scope','Supported','Beyond scope','Supported'])
})

test('Academic reader keeps comparison order, claims and local drafts in context',
  {skip:!process.env.FINKORE_TEST_CHROME},async t=>{
  const server=previewServer(resolve('learn'))
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate('/academic.html'))
    assert.ok(await browser.waitFor(()=>!!document.querySelector('.ae.ready')))
    const result=await browser.evaluate(()=>{
      const get=s=>document.querySelector('.ae '+s)
      const click=name=>get('[data-do="'+name+'"]').click()
      click('swap')
      click('both')
      const first=get('#preview').value.split('[1] ')[1].split(' — ')[0]
      get('#preview').value='edited'
      get('#preview').dispatchEvent(new Event('input',{bubbles:true}))
      click('reverse')
      const separate=get('#preview').value!=='edited'
      click('reverse')
      const restored=get('#preview').value
      click('close')
      click('challenge')
      const hidden=!get('#preview').value.includes('Editorial assessment')
      click('close')
      click('answer')
      click('next')
      return {first,separate,restored,hidden,feedback:get('#feedback').textContent}
    })
    assert.deepEqual(result,{first:papers.friedrich.title,separate:true,restored:'edited',hidden:true,feedback:''})
    const trial=await browser.evaluate(()=>{
      const get=s=>document.querySelector('.ae '+s)
      const click=name=>get('[data-do="'+name+'"]').click()
      get('#paper-search').value='Cont'
      get('#paper-search').dispatchEvent(new Event('input',{bubbles:true}))
      const matches=get('#found').textContent
      click('rotate')
      const seller=get('#coins .blue').parentElement.querySelector('span').textContent
      get('#fee').value='5'
      get('#tie').value='Half to even'
      get('#tie').dispatchEvent(new Event('change',{bubbles:true}))
      const amounts=()=>[...document.querySelectorAll('.ae #totals b')].map(e=>e.textContent)
      const fees=amounts()
      get('[data-value="binary"]').click()
      const binary=amounts()
      click('trace')
      const prompt=get('#preview').value
      return {matches,seller,fees,binary,current:prompt.includes(binary[0])&&!prompt.includes('Half to even')}
    })
    assert.deepEqual(trial,{matches:'1 of 6 papers',seller:'Seller B',fees:['€0.00','€1.25','€1.25'],
      binary:['0.9999999999999999','€1.00','100¢'],current:true})
  },['/academic.html'])
})

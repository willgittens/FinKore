// SPDX-License-Identifier: MPL-2.0
// Check the public archive, source groupings and browser-only illustrations.
// These tests do not define financial behavior or validate Core conformance.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {Script} from 'node:vm'
import {previewServer} from '../preview-learn.js'
import {withLiveLearnBrowser} from '../live-learn-browser.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {notes, editor} from '../../../learn/js/research-edition.js'
import {ids, bridge, provenance, groupByWork} from '../../../learn/js/research-view.js'
import {csv, references} from '../../../learn/js/research-prompts.js'

test('Research Notes isolates the edition and groups passages by publication',()=>{
  const path='learn/research.html'
  const html=readFileSync(path,'utf8')
  assert.equal(hasUnsupportedLearnInteraction(path,html),false)
  for(const changed of [html.replace('research-reader.js','academic-reader.js'),html.replace('id="again"','onclick="alert()"')])
    assert.equal(hasUnsupportedLearnInteraction(path,changed),true)
  assert.doesNotThrow(()=>new Script(readFileSync('learn/js/research-reader.js','utf8')))
  assert.equal(groupByWork(ids).size,4)
  assert.equal(Object.keys(editor.tasks).length,12)
  const questions=new Set()
  let common=0
  for(const a of ids) for(const b of ids) if(a!==b) {
    const pair=[a,b]
    assert.ok(bridge(pair))
    assert.equal(bridge(pair),bridge([b,a]))
    questions.add(bridge(pair))
    if(provenance(pair).warning) common++
    assert.ok(csv(pair).split('\r\n')[1].includes(notes[a].q))
    assert.ok(references(pair).startsWith('[1] '+notes[a].q))
  }
  assert.equal(questions.size,15)
  assert.equal(common,6)
  assert.match(provenance(['lag','display','retry']).warning,/\[1\], \[3\]/)
})

test('Research Notes preserves links, selection and independent retry drafts',
  {skip:!process.env.FINKORE_TEST_CHROME},async t=>{
  const server=previewServer(resolve('learn'))
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate('/research.html#rev-0002'))
    assert.ok(await browser.waitFor(()=>!!document.querySelector('#rev-0002 details[open]')))
    const result=await browser.evaluate(()=>{
      const get=s=>document.querySelector('.rn '+s)
      const click=(key,v)=>get('[data-do="'+key+'"]'+(v?'[data-value="'+v+'"]':'')).click()
      click('swap')
      const first=get('#rn-selection [data-do="note"]').dataset.value
      const ledgers=['One order','Duplicate','Two orders','Refund'].map(scenario=>{
        click('journal',scenario)
        const totals=Array.from(get('#rn-journal tfoot').querySelectorAll('td'),t=>t.textContent)
        const summary=Array.from(get('#rn-journal .numbers').querySelectorAll('b'),b=>b.textContent)
        return [...totals,...summary]
      })
      const paths=[]
      for(const path of ['Audit','Allocation','Precision']) {
        click('path',path)
        for(const option of get('#rn-walk').querySelectorAll('[data-do="walk"]')) {
          option.click()
          paths.push(Array.from(get('#rn-run').querySelectorAll('b'),b=>b.textContent))
        }
      }
      const titles=[]
      for(const rule of get('#rn-policy').options) {
        rule.selected=true
        get('#rn-policy').dispatchEvent(new Event('change'))
        for(const value of ['7.00','7.01','7.004']) {
          click('retry',value)
          titles.push(get('#rn-result h3').textContent)
        }
      }
      click('trace')
      get('#rn-preview').value='Edited €7'
      get('#rn-preview').dispatchEvent(new Event('input',{bubbles:true}))
      click('close')
      click('retry','7.01')
      click('trace')
      const fresh=get('#rn-preview').value.includes('Retry €7.01')
      click('close')
      click('retry','7.004')
      click('trace')
      return {first,ledgers,paths,titles,fresh,restored:get('#rn-preview').value}
    })
    assert.deepEqual(result,{
      first:'duplicate',fresh:true,restored:'Edited €7',
      ledgers:[
        ['€7.00','€7.00','€0.00','€7.00','1'],['€14.00','€14.00','€0.00','€14.00','1'],
        ['€14.00','€14.00','€0.00','€14.00','2'],['€21.00','€21.00','€0.00','€7.00','1']
      ],
      paths:[
        ['€107','€100','€7'],['€100','€100','€0'],['€107','€107','€0'],
        ['A','B','1¢ / 1¢'],['B','A','1¢ / 1¢'],['A','A','2¢ / 0¢'],
        ['10¹⁶','0','1'],['0','1','1']
      ],
      titles:[
        'Recognize the repeat.','Flag a conflict.','Reject the input.',
        'Recognize the repeat.','Flag a conflict.','Flag a conflict.',
        'Recognize the repeat.','Flag a conflict.','A difference disappears.'
      ]
    })
  },['/research.html'])
})

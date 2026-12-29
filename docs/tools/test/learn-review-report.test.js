// SPDX-License-Identifier: MPL-2.0
// Tests public report rendering and local reading exercises without defining financial behavior.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {previewServer} from '../preview-learn.js'
import {withLiveLearnBrowser} from '../live-learn-browser.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {LEARN_PAGES,renderLearnMarkdown} from '../build-learn-pages.js'
import {ai,createReport,startReading,targetLabels,actorLabels,times} from '../../../learn/js/report-edition.js'
import {assess,runsText} from '../../../learn/js/report-experiment.js'
import {pageView} from '../../../learn/js/report-view.js'
import {promptState,changeNote,evidenceCSV,references} from '../../../learn/js/report-prompts.js'

const findings=['er-0001-f06','er-0001-f09'].map(id=>({id,title:'Finding'}))
const current=()=>startReading(createReport({id:'ER-0001',title:'Title',name:'Specialist',findings,url:'https://example.org/report'}))
test('Individual reports keep the complete approved source and its permanent links',()=>{
  for(const p of LEARN_PAGES.filter(p=>p.presentation==='review-report')) {
    const html=readFileSync(p.output,'utf8')
    const doc=renderLearnMarkdown(readFileSync(p.source,'utf8'),p.source)
    assert.ok(html.includes(doc.html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>\n?/,'').trim()))
    const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
    assert.equal(new Set(ids).size,ids.length)
    for(const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id),id)
    assert.equal(hasUnsupportedLearnInteraction(p.output,html),false)
    assert.ok(hasUnsupportedLearnInteraction(p.output,html.replace('report-reader.js','reviews-reader.js')))
  }
})

test('Variable finding counts and repeating local IDs stay specific to each report',()=>{
  for(const count of [0,1,2,14]) {
    const r=createReport({id:'fixture',title:'Long title '.repeat(60),name:'Other',role:'',url:'fixture.html',
      findings:Array.from({length:count},(_,i)=>({id:findings[i]?.id||'id'+i,title:'Other subject '+i}))})
    const s=startReading(r)
    const page=pageView(s,'fixture')
    assert.doesNotMatch(page,/Santander|Vandeir|€70|<figure|href="#interview"|data-value="clock"/)
    assert.equal(page.includes('id="duo"'),count>=2)
    assert.equal(page.includes('id="bonus"'),!!count)
    assert.equal(page.match(/data-finding=/g)?.length||0,count)
    if(count) {
      changeNote(s,r.all[0],'Fixture note')
      assert.ok(promptState(s).text.includes('Other subject'))
      assert.deepEqual(current().notes,{})
      s.editor.task=1
      assert.equal(!!promptState(s).error,count<2)
    }
  }
})

test('All fictional adjustment cases distinguish missing evidence from a broken rule',()=>{
  const counts={}
  for(const entry of targetLabels) for(const actor of actorLabels) for(const time of times) {
    const r=assess({entry,actor,time})
    counts[r.verdict]=(counts[r.verdict]||0)+1
    assert.equal(r.total,'€133.00')
    assert.equal(r.issues.length,Number(entry!=='Entry 184')+Number(actor!=='Supervisor B')+Number(time!=='09:59'))
    if(entry==='ID missing') assert.deepEqual(r.entries,['Unknown','Unknown'])
  }
  assert.deepEqual(counts,{'All three checks pass':1,'Evidence missing':3,'Rule broken':23})
})

test('Every prompt attachment subset respects explicit inclusion, order and draft removal',()=>{
  const s=current(),e=s.editor
  for(const id of s.pair) changeNote(s,id,'private '+id)
  const keys=Object.keys(ai.labels)
  for(let n=0;n<128;n++) {
    e.attach=keys.filter((k,i)=>n&(1<<i))
    const {text,context}=promptState(s)
    for(const k of keys) assert.equal(context.includes(ai.labels[k]+'\n'),e.attach.includes(k))
    assert.equal(text.includes('private er-'),e.attach.includes('notes'))
    assert.match(text,/Shared report/)
    assert.equal(text.match(/Fictional FinKore exercise/g)?.length||0,e.attach.some(k=>['runs','time','claim'].includes(k))?1:0)
  }
  e.task=12
  e.attach=['notes']
  assert.match(promptState(s).error,/Runs/)
  e.task=1
  const key=promptState(s).key
  s.drafts.set(key,{text:'sensitive',notes:s.pair})
  s.drafts.set('unrelated',{text:'other',notes:[]})
  assert.equal(promptState(s).text,'sensitive')
  changeNote(s,s.pair[0],'')
  assert.ok(!s.drafts.has(key)&&s.drafts.has('unrelated'))
  assert.match(promptState(s).text,/private er-0001-f09/)
  e.flags=[]
  assert.doesNotMatch(promptState(s).text,/https:/)
  s.report.points[s.pair[0]].title=' =1,"café"\n€'
  const csv=evidenceCSV(s.report,s.pair)
  assert.match(csv,/"' =1,""café""\n€"/)
  assert.doesNotMatch(csv+references(s.report,s.pair)+runsText(s),/private er-/)
})

test('Interview anchors, independent runs and notes work in the live reader',
  {skip:!process.env.FINKORE_TEST_CHROME},async t=>{
  const server=previewServer(resolve('learn'))
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  const path='/review-001-vandeir-silva.html'
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate(path+'#er-0001-f06'))
    assert.ok(await browser.waitFor(()=>document.activeElement?.id==='er-0001-f06'))
    const result=await browser.evaluate(()=>{
      const get=sel=>document.querySelector('.report '+sel)
      get('[data-value="Entry 184"]').click()
      get('[data-action=pin]').click()
      get('.tick [data-value="10:00"]').click()
      const note=get('#personal')
      note.value='Question for later'
      note.dispatchEvent(new Event('input',{bubbles:true}))
      get('[data-value=runs]').click()
      return [get('tbody tr:nth-child(5)').innerText,get('#out').value]
    })
    assert.match(result[0],/09:59.*10:00/)
    assert.match(result[1],/Run A .*09:59[\s\S]+Run B .*10:00.*expired/)
    assert.doesNotMatch(result[1],/Question for later/)
  },[path])
})


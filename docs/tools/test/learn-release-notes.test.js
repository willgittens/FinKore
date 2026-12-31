// SPDX-License-Identifier: MPL-2.0
// Exercises local release-history reading and prompt preparation. Defines no financial behavior.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {renderLearnMarkdown} from '../build-learn-pages.js'
import {previewServer} from '../preview-learn.js'
import {withLiveLearnBrowser} from '../live-learn-browser.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {ai} from '../../../learn/js/release-edition.js'
import {releaseCatalog,newReader,selected,setRange,matrixRows,csv,filtered,checklist,brief,experiment} from '../../../learn/js/release-model.js'
import {configure,promptState} from '../../../learn/js/release-prompts.js'
import {releaseBody} from '../../../learn/js/release-view.js'

const source='docs/releases/README.md'
const read=md=>renderLearnMarkdown(md,source).html
const fixture=names=>read('# History\n\n'+names.map(name=>'## '+name+'\n\nNote about '+name+'.').join('\n\n'))
const four=()=>newReader(releaseCatalog(fixture(['Unreleased','2.10','2.9','2.8','2.7','Draft 0.1'])))

test('Release Notes keeps the original history, anchors and exact interaction profile',()=>{
  const path='learn/releases.html',html=readFileSync(path,'utf8')
  const md=readFileSync(source,'utf8'),records=releaseCatalog(read(md))
  assert.equal(hasUnsupportedLearnInteraction(path,html),false)
  assert.equal(hasUnsupportedLearnInteraction(path,html.replace('</main>','<input></main>')),true)
  assert.equal(html.match(/<h1\b/g).length,1)
  const draft=records.find(n=>n.id==='unreleased')
  assert.ok(draft.draft && !draft.date)
  assert.match(draft.text,/FinKore 3\.0.*2\.4\.0.*FinKore Core 2\.1\.0 remains the stable financial contract/)
  assert.match(draft.body,/id="finkore-240-discovery-simplification"/)
  assert.equal(records.length,md.match(/^## /gm).length)
  for(const n of records){
    assert.ok(html.includes('id="'+n.id+'"'))
    assert.ok(html.includes(n.body.trim()))
  }
  assert.equal(records.find(n=>n.id==='finkore-224-more-focused-evidence').date,'2026-12-17')
  assert.match(html,/id="finkore-222-complexity-reduction"/)
})
test('Source order, future additions, missing dates and short histories need no interface changes',()=>{
  for(const names of [[],['Unreleased'],['2.9'],['2.10','2.9'],['3.0-rc.1','2.10','2.9']]){
    const html=fixture(names),s=newReader(releaseCatalog(html))
    const page=releaseBody('history-title',html)
    assert.equal(page.includes('Compare side by side'),s.editions.length>1)
    assert.deepEqual(s.editions.map(n=>n.name),names.filter(t=>t!=='Unreleased').reverse())
    assert.ok(s.records.every(n=>!n.date))
    if(names.length===3)assert.equal(s.focus.status,'Release candidate')
  }
  const long='a'.repeat(25000)+' last word'
  assert.ok(releaseBody('history-title',fixture(['2.10','2.9'])+'\n<p>'+long+'</p>').includes('2.10'))
  const s=newReader(releaseCatalog(fixture(['2.10'])+'<p>'+long+'</p>'))
  configure(s,2)
  assert.ok(promptState(s).text.includes(long))
})
test('Six pairs, three profiles and 24 tasks select ordered records without drafts',()=>{
  const s=four()
  s.saved=new Set([s.editions[3].id,s.editions[0].id,'unreleased'])
  s.question='Why?'
  assert.equal(ai.tasks.length,24)
  for(let a=0;a<3;a++)for(let b=a+1;b<4;b++){
    assert.ok(setRange(s,a,b))
    assert.ok(!setRange(s,b,a))
    for(s.role=0;s.role<3;s.role++)for(const task of ai.tasks){
      configure(s,task.id)
      const p=promptState(s)
      assert.ok(p.text.includes(p.context)&&p.text.includes(task.instruction))
      assert.equal(ai.scopes[s.scope],task.scope)
      const expected=[[s.editions[b]],[s.editions[a],s.editions[b]],s.editions.slice(a,b+1),[s.editions[0],s.editions[3]]]
      assert.deepEqual(p.notes,expected[s.scope])
      assert.deepEqual([...p.context.matchAll(/releases.html#([^\s]+)/g)].map(m=>m[1]),p.notes.map(n=>n.id))
      assert.equal(ai.formats[s.output],task.output)
    }
  }
})
test('All eleven reading lists survive filtering and use the same matrix, CSV and prompt',()=>{
  const s=four()
  s.mode=2
  configure(s,13)
  for(let mask=0;mask<16;mask++){
    const expected=s.editions.filter((_,i)=>mask&(1<<i)).map(n=>n.id)
    s.saved=new Set(expected.slice().reverse())
    s.onlySaved=true
    const p=promptState(s)
    assert.equal(!!p.text,expected.length>=2)
    if(!p.text)continue
    assert.deepEqual(matrixRows(s).map(n=>n.id),expected)
    assert.deepEqual(p.notes.map(n=>n.id),expected)
    assert.deepEqual(filtered(s).map(n=>n.id).reverse(),expected)
    assert.equal(csv(matrixRows(s)).split('\r\n').length,1+expected.length)
  }
  assert.equal(csv([{a:'=1',b:' -2',c:'"test",\n€'}]),'"a","b","c"\r\n"\'=1","\' -2","""test"",\n€"')
})
test('Draft investigation, checklist, prompt prerequisites and edits stay scoped',()=>{
  const s=four()
  s.focus=s.records[0]
  configure(s,1)
  assert.match(promptState(s).context,/Draft only/)
  for(const [id,key] of [[9,'roleIncluded'],[10,'split'],[11,'checklist'],[20,'split'],[24,'checklist'],[12,'question']]){
    configure(s,id)
    s[key]=id===12?'   ':false
    assert.equal(promptState(s).text,'')
  }
  configure(s,11)
  const p=promptState(s)
  s.edits.set(p.generated,'Édição')
  s.marked.add(checklist(s)[0].key)
  assert.match(promptState(s).text,/\[x\]/)
  assert.ok(promptState(s).context.includes(brief(s,true).split('\n\n').at(-1)))
  s.role=1
  assert.doesNotMatch(brief(s,true),/\[x\]/)
  s.role=0
  setRange(s,0,2)
  assert.doesNotMatch(brief(s,true),/\[x\]/)
  setRange(s,1,3)
  assert.ok(checklist(s)[0].checked)
  s.marked.clear()
  assert.equal(promptState(s).text,'Édição')
  s.from=s.to
  assert.equal(promptState(s).text,'')
})
test('Six fictional examples compare each named recipient as well as both totals',()=>{
  for(const [amount,values] of [[0,[334,333,333]],[1,[334,334,333]],[2,[333,333,333]]]){
    for(const priority of [0,1]){
      const {n,a,b}=experiment({amount,priority})
      assert.deepEqual(a,priority?values.slice().reverse():values)
      assert.deepEqual(b,a.slice().reverse())
      for(const row of [a,b])assert.equal(row.reduce((x,y)=>x+y),n)
    }
  }
})
test('Live release reader links matrix selection, review and editor',
  {skip:!process.env.FINKORE_TEST_CHROME},async t=>{
  const server=previewServer(resolve('learn'))
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  const path='/releases.html'
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate(path))
    const result=await browser.evaluate(()=>{
      const get=sel=>document.querySelector('.release-notes '+sel)
      get('[data-action=useInterval]').click()
      get('[data-action=showMatrix]').click()
      const cells=[...document.querySelectorAll('.columns article')].map(e=>e.dataset.note)
      get('#matrix [data-action=launch]').click()
      const ids=[...get('#out').value.matchAll(/releases.html#([^\s]+)/g)].map(m=>m[1])
      get('dialog .close').click()
      get('[data-field=mark0]').click()
      get('#draft [data-action=launch][data-value="11"]').click()
      return [cells,ids,get('#out').value]
    })
    assert.deepEqual(result[0],result[1])
    assert.match(result[2],/\[x\]/)
  },[path])
})

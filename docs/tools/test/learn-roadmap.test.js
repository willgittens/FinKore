// SPDX-License-Identifier: MPL-2.0
// Tests the editorial Roadmap reader, its generated sources and local-only prompts.
// The example predictions neither implement nor define financial behavior.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {previewServer} from '../preview-learn.js'
import {withLiveLearnBrowser} from '../live-learn-browser.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {ai,studies} from '../../../learn/js/roadmap-edition.js'
import {planTopics,newReader,choose,focusNote,current,selection,rangeChange,matrixRows,csv,filtered,checks,reviewText,scenario,outcome} from '../../../learn/js/roadmap-model.js'
import {configure,changeScope,promptState} from '../../../learn/js/roadmap-prompts.js'
import {roadmapBody,sections} from '../../../learn/js/roadmap-view.js'

const plan=planTopics(readFileSync('docs/institutional/relaunch/operating-model.md','utf8'))
const ids=notes=>notes.map(n=>n.id)
test('Roadmap keeps the planning records distinct from all three fictional studies',()=>{
  const path='learn/roadmap.html',html=readFileSync(path,'utf8')
  assert.equal(hasUnsupportedLearnInteraction(path,html),false)
  assert.equal(hasUnsupportedLearnInteraction(path,html.replace('</main>','<input></main>')),true)
  assert.equal(html.match(/<h1\b/g).length,1)
  assert.ok(html.includes('rel="canonical" href="https://finkore.dev/roadmap.html"'))
  const s=newReader(plan)
  assert.equal(current(s).id,'priorities-deployment')
  assert.deepEqual(plan.map(t=>t.notes.length),[10,6])
  for(const n of s.records){
    assert.ok(html.includes('id="'+n.id+'"'))
    assert.equal(n.example,n.source.includes('roadmap.html#'))
    assert.ok(focusNote(s,n.id))
    configure(s,0)
    const p=promptState(s)
    assert.ok(p.context.includes(n.body)&&p.context.includes(n.source))
    assert.equal(p.context.includes('Fictional editorial study'),n.example)
  }
})
test('Empty, single, repeated-stage and nonnumeric records preserve the source order',()=>{
  const heading='## Consolidated improvement backlog\n\n| Area | Work |\n| --- | --- |\n'
  const first='| Topic α — Under study | A question with no date. |\n'
  const second='| Topic β — Under study | No explicit dependency. |\n'
  assert.match(roadmapBody('', ''),/No current project records/)
  const s=newReader(planTopics(heading+first))
  assert.equal(current(s).id,'priorities-topic-α')
  assert.ok(!rangeChange(s,'to',0))
  assert.match(sections.matrix(s),/needs a second milestone/)
  configure(s,4)
  assert.equal(promptState(s).text,'')
  const more=newReader(planTopics(heading+first+second))
  assert.deepEqual(ids(selection(more,1)),['priorities-topic-α','priorities-topic-β'])
  assert.match(roadmapBody(heading+first+second,''),/No explicit dependency/)
  assert.equal(selection(more,1)[0].id,current(s).id)
})
test('All ordered pairs compare both boundaries or the inclusive interval, independently of the visible field',()=>{
  const s=newReader(plan)
  for(const [index,t] of s.topics.entries()){
    choose(s,index)
    for(let i=0;i<t.notes.length-1;i++)for(let j=i+1;j<t.notes.length;j++){
      assert.ok(rangeChange(s,'from',i)&&rangeChange(s,'to',j))
      assert.ok(!rangeChange(s,'to',i))
      for(const mode of [0,1]){
        s.mode=mode
        configure(s,mode?6:4)
        const expected=ids(mode?t.notes.slice(i,j+1):[t.notes[i],t.notes[j]])
        assert.deepEqual(ids(promptState(s).notes),expected)
        for(s.view=0;s.view<4;s.view++){
          const rows=matrixRows(s)
          assert.deepEqual(ids(rows),expected)
          assert.ok(rows.every(n=>n.purpose&&n.evidence&&n.readyWhen&&n.question&&n.source))
        }
      }
      configure(s,5)
      assert.deepEqual(ids(promptState(s).notes),ids(t.notes))
    }
  }
  assert.equal(csv([{a:'=1',b:' -2',c:'"ação",\n€'}]),'"a","b","c"\r\n"\'=1","\' -2","""ação"",\n€"')
})
test('Three topics, four stages, three roles and 24 tasks resolve 864 initial prompt contexts',()=>{
  const s=newReader([])
  const tests=[2,6,10]
  s.saved=new Set(tests.map(i=>s.records[i].id))
  s.question='Why?'
  assert.equal(ai.tasks.length,24)
  for(let track=0;track<3;track++)for(let stage=0;stage<4;stage++){
    choose(s,track,stage)
    for(s.role=0;s.role<3;s.role++)for(const task of ai.tasks){
      configure(s,task.index)
      const p=promptState(s),start=4*track
      const one=[9,16,17].includes(task.index)?2:stage
      const scope=[0,0,0,0,1,3,2,2,0,0,0,0,0,4,5,0,0,0,0,0,0,0,0,0][task.index]
      const expected=[[start+one],[start+1,start+2],[start+1,start+2],[start,start+1,start+2,start+3],tests,tests][scope]
      assert.equal(s.scope,scope)
      assert.equal(ai.formats[s.output],task.output)
      assert.ok(p.text.includes(task.instruction)&&p.text.includes(p.context))
      assert.deepEqual(p.notes.map(n=>s.records.indexOf(n)),expected)
      assert.deepEqual([...p.context.matchAll(/roadmap.html#([^\s]+)/g)].map(m=>m[1]),ids(p.notes))
    }
  }
})
test('Saved lists, prerequisites, personal checks and edits stay scoped',()=>{
  const s=newReader([])
  s.mode=2
  s.saved=new Set([10,0,6,2,0].map(i=>s.records[i].id))
  s.query='unmatched'
  assert.deepEqual(filtered(s),[])
  assert.deepEqual(ids(matrixRows(s)),[0,2,6,10].map(i=>s.records[i].id))
  s.question='How?'
  for(const task of ai.tasks){
    configure(s,task.index)
    for(let scope=0;scope<6;scope++){
      assert.equal(changeScope(s,scope),!task.fixedScope)
      assert.ok(promptState(s).text)
    }
  }
  s.saved=new Set([s.records[0].id])
  for(const [i,key] of [[11,'question'],[9,'financialCase'],[12,'story'],[14,'twoSaved'],[16,'financialCase'],[17,'financialCase'],[19,'checklist'],[23,'checklist']]){
    configure(s,i)
    s[key]=i===11?'   ':false
    assert.equal(promptState(s).text,'')
  }
  configure(s,19)
  s.marked.add(checks(s)[0].key)
  const p=promptState(s)
  assert.match(p.context,/\[x\]/)
  s.edits.set(p.key,'Édição')
  s.role=1
  assert.doesNotMatch(reviewText(s),/\[x\]/)
  s.role=0
  choose(s,1)
  assert.doesNotMatch(reviewText(s),/\[x\]/)
  choose(s,0)
  assert.equal(promptState(s).text,'Édição')
  configure(s,4)
  s.edits.set(promptState(s).key,'Pair')
  rangeChange(s,'from',0)
  assert.notEqual(promptState(s).text,'Pair')
  rangeChange(s,'from',1)
  assert.equal(promptState(s).text,'Pair')
})
test('All 27 illustrative predictions use named actions, including each named recipient',()=>{
  const s=newReader([])
  const expected=[['replay','conflict','pending'],['first','both','none'],['use','review','late']]
  for(const [i,t] of studies.entries()){
    choose(s,i,0)
    configure(s,17)
    for(let j=0;j<3;j++){
      scenario(s,j)
      assert.match(promptState(s).text,/No reader prediction/)
      for(s.answer of Object.keys(t.choices)){
        const c=outcome(s)
        assert.equal(c.matches,s.answer===expected[i][j])
        assert.ok(promptState(s).text.includes(c.prediction)&&promptState(s).text.includes(c.reference))
        if(i===1){
          assert.deepEqual(c.shares,[[334,333,333],[334,334,333],[333,333,333]][j])
          assert.equal(c.shares.reduce((a,b)=>a+b),c.cents)
        }
      }
    }
  }
})
test('Live Roadmap links the bridge, saved comparison and prompt editor',
  {skip:!process.env.FINKORE_TEST_CHROME},async t=>{
  const server=previewServer(resolve('learn'))
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  const path='/roadmap.html'
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate(path))
    // Chrome sizes the native text differently, so also guard the containment
    // that keeps WebKit's long selected option out of the page scroll area.
    const widths=[320,600,601,1280]
    const sizes=await browser.evaluate(async widths=>{
      const frame=document.createElement('iframe')
      frame.style.border='0'
      frame.src=location.href
      await new Promise(resolve=>{
        frame.onload=resolve
        document.body.append(frame)
      })
      const page=frame.contentDocument,root=page.documentElement
      await page.fonts.ready
      const controls=[...page.querySelectorAll('#matrix .rmselect select')]
      const sizes=widths.map(width=>{
        frame.style.width=width+'px'
        const [from,to]=controls.map(el=>el.getBoundingClientRect())
        const contained=controls.every(el=>getComputedStyle(el).contain==='paint')
        return [frame.contentWindow.innerWidth,root.scrollWidth<=root.clientWidth,contained,to.top>=from.bottom]
      })
      frame.remove()
      return sizes
    },widths)
    assert.deepEqual(sizes.map(([width])=>width),widths)
    for(const [width,fits,contained,stacked] of sizes){
      assert.ok(fits&&contained,`Roadmap controls overflow or lost containment at ${width}px`)
      assert.equal(stacked,width<=600)
    }
    const result=await browser.evaluate(()=>{
      const get=sel=>document.querySelector('.roadmap '+sel)
      get('[data-action=track][data-value="2"]').click()
      get('[data-action=tour]').click()
      get('.bridgeMap button').click()
      get('dialog [data-action=go]').click()
      const focus=get('#chain .step[aria-pressed=true]').textContent
      get('[data-action=saveNext]').click()
      const cells=[...document.querySelectorAll('.panes article')].map(e=>e.dataset.note)
      get('#matrix [data-action=launch]').click()
      const ids=[...get('#out').value.matchAll(/roadmap.html#([^\s]+)/g)].map(m=>m[1])
      get('dialog .picklist input:checked').click()
      get('dialog .close').click()
      const query=text=>{
        get('#query').value=text
        get('#query').dispatchEvent(new Event('input',{bubbles:true}))
        return [...document.querySelectorAll('#archive .entry')].map(e=>e.dataset.note)
      }
      return [focus,cells,ids,document.querySelectorAll('.panes article').length,query('unmatched'),query('A revision test')]
    })
    assert.match(result[0],/written rule/)
    assert.equal(result[1].length,3)
    assert.deepEqual(result[1],result[2])
    assert.equal(result[3],2)
    assert.deepEqual(result[4],[])
    assert.deepEqual(result[5],['approval-up-next'])
  },[path])
})

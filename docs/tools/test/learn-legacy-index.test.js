// SPDX-License-Identifier: MPL-2.0
/** Checks archive discovery, publication boundaries and local prompts without financial execution. */
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {resolve} from 'node:path'
import test from 'node:test'
import {previewServer} from '../preview-learn.js'
import {withLiveLearnBrowser} from '../live-learn-browser.js'
import {LEARN_PAGES} from '../build-learn-pages.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {archiveModel} from '../learn-legacy-index.js'
import guide from '../../institutional/website/legacy-index.json' with {type:'json'}
import {composeArchive,discover,eligible,goals,sourcesFor} from '../../../learn/js/legacy-index.js'

const pages=LEARN_PAGES.filter(p=>p.presentation==='legacy-interview')
const archive=archiveModel(pages,process.cwd())
const byId=id=>archive.excerpts.find(q=>q.id===id)
const read=path=>readFileSync(path,'utf8')
const picks=[{id:'testing'},{id:'collor'}]

test('only the registered archive carries the exact listing, dialog and script',()=>{
  const path='learn/legacy.html'
  const html=read(path)
  assert.equal(hasUnsupportedLearnInteraction(path,html),false)
  assert.equal(hasUnsupportedLearnInteraction(path,html.replace('id="draft"','id="other"')),true)
  for(const file of readdirSync('learn').filter(file=>file.endsWith('.html'))){
    const reader=read('learn/'+file)
    for(const asset of ['js/legacy-index.js','css/legacy-index.css']) assert.equal(reader.includes(asset),file==='legacy.html')
  }
  assert.equal((html.match(/data-profile=/g)??[]).length,pages.length)
  assert.equal((html.match(/data-slide=/g)??[]).length,archive.excerpts.length)
  assert.doesNotMatch(html,/two voices|one question\.|start with\s*<button|href="#(?:compare|pairs)"|data-preset|data:image/i)
  assert.match(html,/<div id="empty"[^>]*>[^]*?<\/div>\s*<\/section>\s*<section class="join" id="share-your-story">/)
  assert.match(html,/<dialog id="builder"[^]*?<details id="sources"[^]*?<\/dialog>/)
  for(const q of archive.excerpts){
    const p=archive.profiles.find(p=>p.id===q.interview)
    assert.ok(read('learn/'+p.href).includes('id="'+q.fragment+'"'))
  }
})

test('Archive controls reserve their space before activation and compare the visible passages',
  {skip:!process.env.FINKORE_TEST_CHROME},async t=>{
  const server=previewServer(resolve('learn'))
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  const path='/legacy.html'
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate(path))
    const result=await browser.evaluate(async()=>{
      await document.fonts.ready
      const root=document.querySelector('.legacy-index[data-ready]')
      const get=selector=>root.querySelector(selector)
      const positions=()=>['#hero','.slides','#interviews','#results'].map(selector=>get(selector).offsetTop)
      const ready=positions()
      root.removeAttribute('data-ready')
      const initial=positions()
      const visibility=getComputedStyle(get('#edit')).visibility
      root.dataset.ready=''
      get('[data-flip]').click()
      const passages=[...root.querySelectorAll('#results blockquote')].map(q=>q.textContent)
      get('#compare-visible').click()
      return {ready,initial,visibility,passages,prompt:get('#draft').value,open:get('#builder').open}
    })
    assert.deepEqual(result.initial,result.ready)
    assert.equal(result.visibility,'hidden')
    assert.ok(result.open)
    assert.equal(result.passages.length,2)
    for (const quote of result.passages) assert.ok(result.prompt.includes(quote))
  },[path])
})

test('rejects altered, missing, duplicate and unapproved source selections',()=>{
  for(const mutate of [
    q=>{q.quote+=' not in this answer'},
    q=>{q.answer=0},
    q=>{q.interview='draft'},
    q=>{q.topics=['unknown']},
    q=>{q.art='legacy/missing'},
    q=>{q.id='testing'}
  ]){
    const bad=structuredClone(guide)
    mutate(bad.excerpts.find(q=>q.id==='first-call'))
    assert.throws(()=>archiveModel(pages,process.cwd(),bad),/archive|quotation/i)
  }
})

test('filters and search combine without changing attribution or catalogue order',()=>{
  for(const text of ['40.000','40,000','40 000','40000']) {
    assert.deepEqual(discover(archive,text).map(r=>r.preferred.id),['testing'])
  }
  assert.equal(discover(archive,'fundacao')[0].profile.name,'Otilia Borges')
  assert.equal(discover(archive,'OTÍLIA','testing').length,0)
  assert.equal(discover(archive,'002','collor')[0].preferred.id,'collor')
  assert.equal(discover(archive,'blind luck')[0].preferred.id,'first-call')
  assert.deepEqual(discover(archive,'','cobol','name').map(r=>r.preferred.id),['readable','assembler'])
  assert.deepEqual(discover(archive,'','','oldest').map(r=>r.profile.id),discover(archive).map(r=>r.profile.id).reverse())
  assert.equal(discover(archive,'no-such-interview').length,0)
})

test('comparison requires distinct interviews and people, including expanded and empty catalogs',()=>{
  const [a,b]=archive.profiles
  const repeat={...a,id:'repeat'}
  const third={...a,person:'fixture',name:'Test author',id:'third',url:'https://example.org/third'}
  const model={...archive,profiles:[a,b,repeat,third],excerpts:[...archive.excerpts,
    {...byId('testing'),id:'second-record',interview:repeat.id},
    {...byId('testing'),id:'third-record',interview:third.id,quote:'Synthetic example.'}]}
  assert.deepEqual(eligible(model.profiles,a),[b,third])
  assert.deepEqual(eligible([a,repeat],a),[])
  assert.deepEqual(discover({profiles:[],excerpts:[],topics:{}}),[])
  assert.equal(discover({...archive,profiles:[a]}).length,1)
  for(const other of ['testing','migration','second-record','missing','']){
    assert.equal(composeArchive(model,{picks:[picks[0],{id:other}]}),'')
  }
  assert.equal(composeArchive({...model,profiles:[]},{picks}),'')
  assert.equal(composeArchive({...model,profiles:[a]},{picks}),'')
  const result=composeArchive(model,{picks:[picks[0],{id:'third-record'}]})
  assert.ok(result.includes(third.name)&&result.includes(third.url)&&!result.includes(b.name))
})

test('all eligible pairs and goals preserve the two voices as separate attributed sources',()=>{
  let pairs=0
  const prompts=new Set()
  for (const [i,a] of archive.excerpts.entries()) for (const b of archive.excerpts.slice(i+1)) {
    const pair=[{id:a.id},{id:b.id}]
    const people=pair.map(p=>archive.profiles.find(person=>person.id===byId(p.id).interview))
    if (people[0].person===people[1].person) continue
    pairs++
    assert.equal(sourcesFor(archive,pair).length,2)
    for (const [goal,[,task]] of goals.entries()) {
      const prompt=composeArchive(archive,{goal,picks:pair})
      for(const token of [a.quote,b.quote,task,...people.flatMap(p=>[p.url,p.name])]) assert.ok(prompt.includes(token))
      assert.ok(prompt.indexOf(a.quote)<prompt.indexOf(b.quote))
      prompts.add(prompt)
    }
  }
  assert.ok(pairs>0)
  assert.equal(goals.length,8)
  assert.equal(prompts.size,pairs*goals.length)
})

test('fragments, order, options and context boundaries produce distinct prompts',()=>{
  const prompts=new Set()
  const question='Is this <example> hypothetical?'
  const partial=[{id:'testing',part:'40,000 accounts'},picks[1]]
  const prompt=composeArchive(archive,{picks:partial,goal:3,audience:1,language:1,format:1,question})
  for(const token of [question,'Reader-selected','40,000 accounts','hypothetical','engineers','Comparison table','Brazilian Portuguese','synthetic data','shared period']) assert.ok(prompt.includes(token))
  assert.ok(!prompt.includes(byId('testing').quote))
  assert.equal(composeArchive(archive,{picks:[{id:'testing',part:'invented'},picks[1]]}),'')
  assert.ok(composeArchive(archive,{picks:[...picks].reverse()}).includes('A / Otilia Borges'))
  for(let language=0;language<5;language++) for(let audience=0;audience<4;audience++)
    for(let format=0;format<4;format++) for(let depth=0;depth<3;depth++)
      for(let context=0;context<3;context++) for(let mask=0;mask<8;mask++){
        const addons=[0,1,2].filter(i=>mask&(1<<i))
        const text=composeArchive(archive,{picks,question,language,audience,format,depth,context,addons})
        assert.equal(text.includes('https://'),context===0)
        assert.equal(text.includes(byId('collor').context),context!==2)
        assert.ok(text.includes(question)&&text.includes(byId('testing').quote)&&text.includes(byId('collor').quote))
        prompts.add(text)
      }
  assert.equal(prompts.size,5760)
})

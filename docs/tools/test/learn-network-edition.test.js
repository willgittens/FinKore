// SPDX-License-Identifier: MPL-2.0
// Check Network's generated reading, editorial data and in-memory writing tools.
// No financial behavior is defined or run.
import {globalHeader} from '../learn-header.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {compileFunction} from 'node:vm'
import {networkModel,networkPage} from '../learn-network.js'
import {renderNetwork} from '../build-learn-portal.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'

const collection=JSON.parse(readFileSync('docs/institutional/website/network-questions.json','utf8'))
const script=readFileSync('learn/js/network-prompts.js','utf8')
const notebook=compileFunction(script+'\nreturn networkNotebook',[])()
const model=networkModel(collection)
const html=readFileSync('learn/network.html','utf8')

test('Network has one exact interaction profile, public channels and complete static readings',()=>{
  assert.equal(html,renderNetwork(process.cwd()))
  assert.equal(hasUnsupportedLearnInteraction('learn/network.html',html),false)
  for(const changed of [html.replace('js/network.js','js/extra.js'),html.replace('</main>','<button>Unexpected</button></main>')]){
    assert.equal(hasUnsupportedLearnInteraction('learn/network.html',changed),true)
  }
  const reader=html.replace(globalHeader('learn/network.html'),'')
  assert.equal(reader.match(/<dialog\b/g).length,1)
  assert.match(html,/id="scoped-review"/)
  assert.match(html,/discussions\/42"/)
  assert.doesNotMatch(html,/early-residual-positions-001|data:image|<iframe/)
  const art=new Set(Array.from(reader.matchAll(/src="(img\/[^"]+)\.webp"/g),m=>m[1]).filter(x=>!x.includes('home/')))
  for(const file of art)for(const suffix of ['','-384'])assert.ok(existsSync('learn/'+file+suffix+'.webp'),file)
  const article=reader.split('<dialog')[0]
  for(const q of model.items){
    assert.ok(article.includes(q.body))
    for(const view of Object.values(q.perspectives))assert.ok(article.includes(view.body))
  }
})

test('Question IDs drive feature, deep link, order and alternate collections without a template change',()=>{
  const data=structuredClone(collection)
  data.items=data.items.filter(x=>x.published).sort((a,b)=>Number(a.id==='migration')-Number(b.id==='migration'))
  data.featuredId='migration'
  data.items.reverse()
  assert.equal(notebook(networkModel(data)).item().id,'migration')
  const extra={...data.items[0],id:'additional-example',name:'Additional example',topic:{label:'Extra',notes:'Local fixture'}}
  data.items.push(extra)
  const extended=networkModel(data)
  assert.match(networkPage(extended,''),/question=additional-example#featured/)
  const book=notebook(extended,extra.id)
  assert.equal(book.item().name,extra.name)
  assert.equal(book.select('format',1).config.ids[0],extra.id)
  data.items[0].published=false
  assert.equal(networkModel(data).featuredId,data.items[1].id)
  data.featuredId='unavailable'
  const one=networkModel({...data,items:[extra]})
  assert.equal(one.featuredId,extra.id)
  assert.doesNotMatch(networkPage(one,''),/data-next="issue"|data-pick="issue"/)
  const none=networkModel({...data,items:[]})
  const empty=networkPage(none,'')
  assert.match(empty,/What was the team trying to do\?/)
  assert.match(empty,/Open GitHub Discussions/)
  assert.doesNotMatch(empty,/href="#(?:write|featured)"|data-next="issue"/)
  assert.ok(notebook(none).open(10).text().includes('legacy-002-otilia-borges.html'))
})

test('Network rejects duplicate, malformed and incomplete questions before generation',()=>{
  for(const patch of [{id:collection.items[1].id},{id:'invalid id'},{source:'javascript:bad'},{art:null},
    {claim:''},{perspectives:{}},{test:''},{research:''},{headlineAccent:'missing'}]){
    const data=structuredClone(collection)
    Object.assign(data.items[0],patch)
    assert.throws(()=>networkModel(data),/Network:/)
  }
})

test('Every question updates all professional readings, examples and sources',()=>{
  const book=notebook(model)
  for(const [i,q] of model.items.entries()){
    book.select('issue',i)
    for(const [j,t] of model.topics.filter(x=>x.art).entries()){
      const d=book.select('role',j)
      assert.equal(d.goal,2)
      assert.equal(d.config.ids[0],t.key)
      assert.ok(d.text().includes(q.perspectives[t.key].body))
      assert.ok(d.text().includes(q.source))
      if(q.id!=='payments')assert.doesNotMatch(d.text(),/€7|discussions\/29/)
      for(const [k,f] of model.contributions.entries()){
        const draft=book.select('format',k)
        assert.equal(draft.goal,f.goal)
        assert.ok(draft.text().includes(book.example()))
        if(f.name==='Discussion')assert.ok(book.example().includes(q.perspectives[t.key].question))
      }
    }
  }
  const allocation=notebook(model,'allocation').select('format',1)
  assert.match(allocation.text(),/weights \[2,1,2\].*\[1,1,0\].*\[2,0,0\].*missing third entry/)
})

test('Network defaults, topic order, minimums and all prompt controls are effective',()=>{
  const book=notebook(model)
  assert.equal(book.current.goal,1)
  assert.deepEqual(book.current.config.ids,['audit','engineering'])
  for(const [i,obj] of model.objectives.entries()){
    const d=book.open(i)
    assert.ok(d.text().includes(obj.instruction))
    assert.ok(d.text().includes(model.formats[obj.format]))
    const min=[2,10,12].includes(i)?2:1
    while(d.config.ids.length>min)assert.ok(d.toggle(d.config.ids[0]))
    assert.equal(d.toggle(d.config.ids[0]),false)
  }
  const d=book.open(5)
  for(const [i,x] of model.angles.entries()){
    d.config.angle=i
    assert.ok(d.text().includes(x.instruction))
  }
  for(const [i,x] of model.languages.entries()){
    d.config.language=i
    assert.ok(d.text().includes('Reply in '+x))
  }
  for(const [i,x] of model.formats.entries()){
    d.config.format=i
    assert.ok(d.text().includes('Requested format: '+x))
  }
  d.config.ids=model.topics.map(x=>x.key)
  assert.ok(d.text().includes(d.config.ids.length+'. '+book.topic(d.config.ids.at(-1)).label))
  d.config.ids.reverse()
  assert.ok(d.text().includes('1. '+book.topic(d.config.ids[0]).label))
  d.config.flags.fill(false)
  assert.doesNotMatch(d.text(),/https:|Illustrative situation|editorial|Connect the topics/)
  d.notes='Reader link https://example.org'
  assert.ok(d.text().includes(d.notes))
})

test('Permissions and edited prompts cannot cross notes, stories, topics or objectives',()=>{
  const book=notebook(model)
  book.write('memo','PRIVATE STORY')
  book.write('note','PRIVATE NOTE')
  const d=book.open(7)
  for(const story of [false,true])for(const note of [false,true]){
    d.config.flags[6]=story
    d.config.flags[7]=note
    const text=d.text()
    assert.equal(text.includes('PRIVATE STORY'),story)
    assert.equal(text.includes('PRIVATE NOTE'),note)
    d.edit(text+'\nEdited')
  }
  d.config.flags[6]=d.config.flags[7]=false
  assert.doesNotMatch(d.text(),/PRIVATE/)
  d.config.flags[7]=true
  assert.doesNotMatch(book.open(14).text(),/PRIVATE/)
  assert.doesNotMatch(book.open(7).text(),/PRIVATE/)
  book.select('issue',1)
  assert.equal(book.note().text,'')
  assert.doesNotMatch(book.open(7).text(),/PRIVATE/)
  book.select('issue',0)
  book.select('format',2)
  assert.equal(book.note().text,'')
  book.select('format',0)
  assert.equal(book.note().text,'PRIVATE NOTE')
  const restored=book.open(7)
  restored.config.flags[7]=true
  assert.match(restored.text(),/PRIVATE NOTE[\s\S]*Edited/)
  restored.reset()
  assert.doesNotMatch(restored.text(),/PRIVATE|Edited/)
  assert.equal(book.note().text,'PRIVATE NOTE')
  assert.match(book.storyText(),/PRIVATE STORY/)
})

test('Writing preserves story order and invalidates only the edited review',()=>{
  const book=notebook(model)
  book.select('memory',2)
  book.write('memo','Lesson')
  book.select('memory',0)
  book.write('memo','Context')
  assert.equal(book.storyText(),'The setting — Context\nThe lesson — Lesson')
  book.write('note','A')
  book.note().checks.fill(true)
  book.select('format',1)
  book.write('note','B')
  book.note().checks.fill(true)
  book.select('format',0)
  book.select('role',2)
  assert.ok(book.note().checks.every(Boolean))
  book.write('note','Changed')
  assert.ok(!book.note().checks.some(Boolean))
  book.select('format',1)
  assert.ok(book.note().checks.every(Boolean))
})

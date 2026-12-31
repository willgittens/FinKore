// SPDX-License-Identifier: MPL-2.0
// Check editorial sources, ordered reading contexts and local text drafts.
// These tests inspect records and examples only. No financial operation is run.
import {globalHeader} from '../learn-header.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {aboutContent} from '../build-learn-portal.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {specificationData} from '../learn-spec-index.js'
import {art,readings,topics,objectives,formats,angles,languages,sections,sample,vector} from '../../../learn/js/about-guide.js'
import {compileFunction} from 'node:vm'
import {withLiveLearnBrowser} from '../live-learn-browser.js'
import * as guide from '../../../learn/js/about-guide.js'

const prompts=readFileSync('learn/js/about-prompts.js','utf8')
const {notebook,order}=compileFunction(prompts+'\nreturn aboutPrompts(model)', ['model'])({...guide,studyTopic:guide.study.topic})

const path='learn/about.html'
const html=readFileSync(path,'utf8')

test('About has an exclusive interaction profile and complete static reading paths',()=>{
  assert.equal(hasUnsupportedLearnInteraction(path,html),false)
  for(const changed of [html.replace('js/about.js','js/other.js'),html.replace('</main>','<button>Unexpected</button></main>')]){
    assert.equal(hasUnsupportedLearnInteraction(path,changed),true)
  }
  const reader=html.replace(globalHeader('learn/about.html'),'')
  assert.equal(reader.match(/<dialog\b/g).length,1)
  assert.equal(Object.keys(art).length,15)
  for(const [file] of Object.values(art)){
    for(const suffix of ['','-384']){
      const src='img/'+file+suffix+'.webp'
      assert.ok(html.includes(src)&&existsSync('learn/'+src),src)
    }
  }
  assert.match(html,/From FinFlow to FinKore\./)
  assert.match(html,/href="article-kofbank-case-study.html"/)
  assert.match(html,/where-to-start.html#walk-through-one-rounding-case/)
  assert.doesNotMatch(html,/data:image|<iframe|early-residual-positions-001|&amp;amp;/)
})

const chrome=process.env.FINKORE_TEST_CHROME
test('Opening the About HTML directly initializes selectors and the editor', {skip:!chrome},async()=>{
  const directory=new URL('../../../learn/',import.meta.url)
  await withLiveLearnBrowser(directory.href,chrome,async browser=>{
    assert.ok(await browser.navigate('about.html'),'Chrome did not load the local About file')
    assert.ok(await browser.waitFor(()=>!!document.querySelector('#about[data-ready]')),'About did not initialize')
    const state=await browser.evaluate(()=>{
      const chapters=[...document.querySelectorAll('#about [data-select="chapter"]')]
      chapters[1]?.click()
      document.querySelector('[data-readings="chapter"] .current [data-ask="chapter"]')?.click()
      return {
        protocol:location.protocol, count:chapters.length,
        selected:chapters.map(b=>b.getAttribute('aria-pressed')),
        editor:!!document.querySelector('dialog[open] textarea#draft:enabled')?.value,
        error:globalThis.finkoreScriptError,
      }
    })
    assert.deepEqual(state,{protocol:'file:',count:4,selected:['false','true','false','false'],editor:true,error:false})
  },[])
})

test('All twenty readings retain their own question, passage, topics and CTA context',()=>{
  const book=notebook()
  assert.deepEqual(Object.values(readings).map(rows=>rows.length),[4,4,3,3,3,3])
  for(const [key,items] of Object.entries(readings))for(const [i,item] of items.entries()){
    const d=book.select(key,i)
    assert.equal(d.ctx.goal,item.goal)
    assert.deepEqual(d.config.ids,item.topics)
    assert.equal(d.config.format,objectives[item.goal].format)
    assert.ok(html.includes(item.title))
    for(const p of item.paragraphs)assert.ok(d.text().includes(p))
    for(const other of items)if(other!==item)assert.ok(!d.text().includes(other.paragraphs[0]))
    assert.equal(d.text(),book.open(key).text())
  }
  assert.deepEqual(book.state,{role:3,chapter:3,split:2,voice:2,work:2,join:2})
})

test('The About observation distinguishes absence from explicit zero and identifies a separate published vector',()=>{
  const {catalog}=specificationData(process.cwd())
  const record=catalog.vectors[vector]
  assert.equal(record.operation,'finkore.money.allocate')
  assert.equal(record.example.input.value.amount,'10.00')
  assert.equal(sample.amount,'0.02')
  assert.equal(sample.scale,2)
  assert.deepEqual(sample.weights,[2,1,2])
  assert.deepEqual(readings.split.map(x=>x.amounts),[[1,1,0],[2,0,0],[1,1]])
  assert.deepEqual(sample.expected,['0.01','0.01','0.00'])
  const book=notebook()
  book.select('role',2)
  const d=book.select('split',2)
  assert.match(d.text(),/How would a test catch Cam’s missing zero\?[\s\S]*Expected \[1,1,0\][\s\S]*Missing zero · \[1,1\] cents/)
  assert.match(html,/Missing entry/)
  d.config.flags[2]=false
  assert.doesNotMatch(d.text(),/\[1,1\]|declared-order-001/)
})

test('Compare accounts keeps source order, credits KofBank separately and enforces the minimum',()=>{
  const book=notebook()
  book.select('voice',2)
  const d=book.open('voice',2)
  assert.equal(order(d.config.ids),'Elaine Richardson → Otilia Borges → KofBank')
  d.config.language=1
  d.draft.notes='Check the overnight cut-off.'
  const t=d.text()
  assert.match(t,/Who owns the balance\?[\s\S]*legacy-001-elaine-richardson.html\nhttps:\/\/finkore.dev\/legacy-002-otilia-borges.html\nhttps:\/\/finkore.dev\/article-kofbank-case-study.html/)
  assert.match(t,/Check the overnight cut-off\.[\s\S]*Português \(Brasil\). Requested format: Comparison table/)
  assert.equal(t.match(/article-kofbank-case-study/g).length,1)
  d.config.ids.reverse()
  assert.match(d.text(),/1\. KofBank[\s\S]*2\. Otilia Borges[\s\S]*3\. Elaine Richardson/)
  assert.ok(d.toggle(6))
  assert.equal(d.toggle(5),false)
  const interview=book.open('voice')
  assert.equal(interview.toggle(6),false)
  assert.doesNotMatch(interview.text(),/cut-off|Connect each topic/)
})

test('About goals, angles, languages and formats change the instructions and optional context',()=>{
  const book=notebook()
  assert.equal(objectives.length,16)
  assert.equal(topics.length,12)
  for(const [i,goal] of objectives.entries()){
    const d=book.open(sections[goal.passage],i)
    assert.ok(d.text().includes(goal.instruction))
    assert.ok(d.text().includes(formats[goal.format]))
  }
  const d=book.select('role',3)
  for(const [i,angle] of angles.entries()){
    d.config.angle=i
    assert.ok(d.text().includes(angle.instruction))
  }
  for(const [i,language] of languages.entries()){
    d.config.language=i
    assert.ok(d.text().includes('Reply in '+language))
  }
  for(const [i,format] of formats.entries()){
    d.config.format=i
    assert.ok(d.text().includes('Requested format: '+format))
  }
  d.config.ids=topics.map((_,i)=>i)
  d.config.flags=[false,false,false,false,false,true]
  assert.doesNotMatch(d.text(),/Editorial passage|Editorial example ·|https:|Connect each topic|Legacy Archive 001/)
  assert.match(d.text(),/12\. Specifications[\s\S]*End with one useful follow-up/)
})

test('About edits survive option round trips and reset stays within one reading',()=>{
  const book=notebook(),d=book.open('role')
  d.draft.notes='Água\n<em>literal</em>'
  assert.ok(d.text().includes(d.draft.notes))
  d.edit('First version')
  d.config.ids.reverse()
  assert.notEqual(d.text(),'First version')
  d.edit('Reverse')
  d.config.ids.reverse()
  const other=book.select('role',1)
  assert.equal(other.draft.notes,'')
  other.edit('Another draft')
  assert.equal(book.select('role',0).text(),'First version')
  d.reset()
  assert.match(d.text(),/What would a test that checks only the total miss/)
  assert.equal(d.draft.notes,'')
  assert.equal(book.select('role',1).text(),'Another draft')
  assert.equal(notebook().open('role').draft.notes,'')
})

test('Held KofBank articles stay out of About and suggested comparisons',()=>{
  const past=aboutContent(process.cwd(),undefined,{publications:[]})
  assert.doesNotMatch(past,/article-kofbank-case-study|Melissa Monfre|Compare three accounts/)
  assert.match(past,/Compare both accounts/)
  const limited=notebook(false)
  const d=limited.launch('voice',2)
  assert.deepEqual(d.config.ids,[4,5])
  assert.equal(d.toggle(6),false)
  assert.ok(!limited.available.includes(6))
  assert.doesNotMatch(d.text(),/KofBank|Melissa/)
  const book=notebook()
  book.select('voice',2)
  const draft=book.launch('voice',2)
  draft.toggle(4)
  draft.edit('Personal comparison')
  assert.deepEqual(book.launch('voice',2).config.ids,[4,5,6])
  draft.toggle(4)
  assert.equal(draft.text(),'Personal comparison')
})

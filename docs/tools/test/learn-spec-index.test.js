// SPDX-License-Identifier: MPL-2.0
/** Tests static publication data and local reading controls. Writes nothing and does not define financial behavior. */
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {specificationData} from '../learn-spec-index.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {SPECIFICATION_PAGES} from '../learn-specifications.js'
import {allocation,lookup,pairs,paths,prepare,rounding} from '../../../learn/js/spec-guide.js'
import {attempt,cents,compareText,inspectAmounts,inspectJSON,laboratories,sampleJSON,single} from '../../../learn/js/spec-lab.js'
import {angles,formats,ordered} from '../../../learn/js/doc-prompts.js'
import {languages} from '../../../learn/js/article.js'
import {compose,goals,initial,problem} from '../../../learn/js/spec-prompts.js'
import {across,laboratory,reading} from '../../../learn/js/spec-view.js'

const {catalog:model,cases}=specificationData(process.cwd())
const {specs,vectors,requirements,rules}=model
const ids=Object.keys(specs)
const read=prepare(model), labs=laboratories(model)
const two=labs.find(x=>x.id===cents), one=labs.find(x=>x.id===single)
test('registered readers, explicit CoreDoc paths and reverse case references stay discoverable',()=>{
  assert.equal(ids.length,SPECIFICATION_PAGES.length-1)
  assert.equal(Object.keys(paths).length,19)
  for(const s of Object.values(specs)) {
    const html=readFileSync('learn/'+s.href,'utf8')
    for(const id of s.requirements) assert.ok(html.includes('id="'+id.toLowerCase()+'"'))
    for(const id of s.rules) assert.ok(rules[id].links.includes(s.id))
  }
  for(const [id,v] of Object.entries(vectors)) {
    const fixture=JSON.parse(cases[id])
    assert.equal(fixture.id,id)
    assert.equal(fixture.operation,v.operation)
    for(const r of v.requirements) assert.ok(specs[requirements[r].spec].cases.includes(id))
  }
  for(const lab of labs.filter(x=>x.path)) assert.deepEqual(lab.record,JSON.parse(cases[lab.id]))
  for(const lab of [one,two]) assert.ok(!vectors[lab.id])
  assert.ok(!one.refs.includes('MONEY-ALLOCATION-010'))
  assert.ok(!read('glossary').principle&&!read('glossary').cases.length)
  assert.equal(lookup(model,labs,'').length,ids.length)
  assert.deepEqual(lookup(model,labs,'not-a-spec-999'),[])
  assert.equal(lookup(model,labs,'Who gets the last cent?')[0].key,allocation)
  for(const id of [cents,single,...Object.keys(vectors).slice(-3)]) assert.equal(lookup(model,labs,id)[0].caseId,id)
  assert.ok(lookup(model,labs,'finkore.money.allocate').length>1)
  assert.equal(lookup(model,labs,'MONEY-ALLOCATION-010')[0].req,'MONEY-ALLOCATION-010')
})
test('compares exact amount strings with independent sum and position diagnostics',()=>{
  const original=JSON.stringify(two)
  assert.match(inspectAmounts(two,two.expected).title,/match/)
  for(const list of [two.alternative,['0.01','0.00','0.01']]) assert.equal(inspectAmounts(two,list).title,'Right total. Wrong positions.')
  assert.match(inspectAmounts(two,['0.01','0.00','0.00']).title,/low/)
  assert.match(inspectAmounts(two,['0.01','0.01','0.01']).title,/high/)
  assert.match(inspectAmounts(one,one.expected).detail,/90071992547409\.90/)
  assert.match(inspectAmounts(one,one.alternative).detail,/Difference 1¢/)
  assert.match(inspectAmounts(one,['9'.repeat(500)+'.90']).title,/high/)
  for(const x of ['90071992547409.9','1.001','+1.00','-1.00','','1e2',1]) assert.match(inspectAmounts(one,[x]).title,/Invalid/)
  assert.equal(JSON.stringify(two),original)
})
test('JSON parsing, structure and isolated observations have distinct outcomes',()=>{
  assert.match(inspectJSON(two,'{').title,/Invalid JSON/)
  assert.match(inspectJSON(two,'[]').title,/structure/)
  for(const lab of labs) {
    const check=patch=>{
      const obj=JSON.parse(sampleJSON(lab,true))
      patch(obj)
      return inspectJSON(lab,JSON.stringify(obj)).checks.flatMap(([k,ok],i)=>ok?[]:[i])
    }
    assert.deepEqual(check(()=>{}),[])
    assert.deepEqual(check(x=>x.status='failure'),[0])
    assert.ok(check(x=>x.value.pop()).includes(1))
    assert.deepEqual(check(x=>x.value[0].currency='EUR'),[2])
    assert.deepEqual(check(x=>x.value[0].amount+='0'),[3])
    for(const field of ['amount','currency']) assert.deepEqual(check(x=>x.observations.operand[field]='?'),[4])
    assert.deepEqual(check(x=>{x.status='failure';x.value[0].currency='EUR';x.value[0].amount='?' }),[0,2,3])
  }
})
test('all illustrative decisions support wrong and right answers and immutable attempts',()=>{
  const exercises=Object.entries(paths).filter(([,p])=>p.answer)
  assert.equal(exercises.length,18)
  for(const [key,g] of exercises) {
    const s=read(g.spec,key),state={answer:g.other}
    const wrong=attempt(s,null,state)
    state.answer=g.answer
    const right=attempt(s,null,state)
    assert.match(wrong.verdict,/Revisit/)
    assert.equal(wrong.output,g.other)
    assert.ok(Object.isFrozen(wrong))
    assert.match(right.verdict,/Matches/)
    assert.match(compareText(wrong,right),/output/)
    assert.match(compareText(right,attempt(read(allocation),one,{mode:'Expected'})),/Premises changed/)
  }
})
test('every ordered pair, shortcuts and growing cross-domain selections',()=>{
  let group=[]
  for(const id of ids) {
    group=ordered(group,id)
    for(const peer of ids) if(id!==peer) {
      const items=[read(id),read(peer)]
      const view=across(...items)
      assert.doesNotMatch(view,/\bundefined\b/)
      for(const s of items) assert.ok(view.includes('data-value="'+s.id+'"'))
      const text=compose(initial(1),{items,model})
      assert.ok(text.indexOf(items[0].source)<text.indexOf(items[1].source))
    }
    const prompt=compose(initial(),{items:group.map(k=>read(k)),model})
    for(const key of group) assert.ok(prompt.includes(specs[key].source))
  }
  assert.deepEqual(ordered(ordered(group,ids.at(-1)),ids.at(-1)),group)
  assert.equal(ordered(group,ids[1],-1)[0],ids[1])
  for(const pair of pairs) assert.ok(across(...pair.ids.map(id=>read(id))).includes(pair.title[0]))
})
test('prompt content, prerequisites, independent inclusions, perspectives and formats',()=>{
  const items=[allocation,rounding,'audit/events'].map(id=>read(id))
  const run=attempt(items[0],two,{mode:'Alternative'})
  const ctx={items,model,lab:two,run,history:[run,attempt(items[0],one,{mode:'Expected'})]}
  assert.equal(goals.length,15)
  for(const [goal,[name,instruction]] of goals.entries()) {
    const text=compose(initial(goal),ctx)
    assert.ok(text.includes(name)&&text.includes(instruction))
  }
  for(const goal of [1,12]) assert.ok(problem(initial(goal),{items:items.slice(0,1)}))
  assert.ok(problem(initial(9),{items}))
  for(const [angle,[,text]] of angles.entries()) assert.ok(compose({...initial(5),angle},ctx).includes(text))
  for(const [format,name] of formats.entries()) for(const [language,label] of languages.entries()) {
    const text=compose({...initial(5),angle:4,language,format},ctx)
    for(const x of [name,label,'checking the sum','audit events','0.02','0.00','Disconfirming test',run.output]) assert.ok(text.includes(x))
  }
  const short=compose({...initial(5),example:false,core:false,related:false,links:false},ctx)
  assert.doesNotMatch(short,/0\.02|CORE-001|Related reading|https:|Selected output/)
  assert.doesNotMatch(compose({...initial(0),result:false},ctx),/Selected output/)
  assert.doesNotMatch(compose(initial(1),{items:pairs[1].ids.map(id=>read(id)),model}),/0\.02|MONEY-ALLOCATION|weights/)
})


test('only the exact generated index receives the Specifications interaction profile',()=>{
  const path='learn/specification.html'
  const html=readFileSync(path,'utf8')
  assert.equal(hasUnsupportedLearnInteraction(path,html),false)
  assert.equal(hasUnsupportedLearnInteraction(path,html.replace('js/specifications.js','js/other.js')),true)
  for(const s of Object.values(specs)) {
    assert.ok(html.includes('href="'+s.href+'"'))
    assert.doesNotMatch(readFileSync('learn/'+s.href,'utf8'),/js\/specifications\.js|css\/specifications\.css/)
  }
  for(const id of ['status','purpose','how-to-read-a-specification','organization','conformance','non-goals'])
    assert.ok(html.includes('id="'+id+'"'))
})

test('static Specifications retains illustrated steps, amounts, comparison and the whole directory',()=>{
  const html=readFileSync('learn/specification.html','utf8')
  const main=html.split('id="specifications"')[1].split('id="original"')[0]
  assert.equal((main.match(/<img /g)??[]).length,8)
  for(const name of ['Money','Workflow','Approvals','Audit','Financial Entities'])
    assert.ok(main.includes('>'+name+'</a>'))
  for(const text of ['Keep the total.','Follow the order.','Check each share.','0.01 / 0.01 / 0.00','Right total. Wrong positions.','One payment.','Does rounding decide'])
    assert.ok(main.includes(text),text)
  assert.ok(html.indexOf('class="reader-list"')<html.indexOf('<details id="original-text"'))
})

test('all readers expose their actual clauses, section targets and published examples',()=>{
  for(const key of ids) {
    const s=read(key)
    const source=readFileSync('learn/'+s.href,'utf8')
    const panel=reading(model,s,null,'Behavior')
    for(const id of s.requirements) assert.ok(panel.includes('#'+id.toLowerCase()),id)
    assert.ok(s.chapters.length)
    for(const {id} of s.chapters) assert.ok(source.includes('id="'+id+'"'),s.href+'#'+id)
    const sample=Object.keys(vectors).find(id=>vectors[id].spec===key)
    assert.equal(s.sample?.id,sample)
    if(sample) {
      const fixture=JSON.parse(cases[sample])
      for(const field of ['input','expected']) assert.deepEqual(JSON.parse(s.sample[field]),fixture[field])
    }
    if(!s.guide) {
      const content=laboratory(model,s,null,labs,{})
      if(sample) assert.ok(content.includes(sample)&&content.includes('Expected observation'))
      if(s.terms) assert.ok(content.includes('Workflow State Conflict'))
      for(const id of s.cases) assert.ok(content.includes(id))
    }
  }
})

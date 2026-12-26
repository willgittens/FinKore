// SPDX-License-Identifier: MPL-2.0
/** Tests local reading exercises and their provenance. Writes nothing and does not define financial behavior. */
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import test from 'node:test'
import {parseCoreDoc} from '../build-learn-coredoc.js'
import {allocationSources} from '../learn-coredoc-edition.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {assessment,attemptText,catalog,compare,normalize,snapshot} from '../../../learn/js/doc-lab.js'
import {angles,blocker,compose,connection,formats,goals,initial,ordered,search,suggestion} from '../../../learn/js/doc-prompts.js'

const root=resolve(import.meta.dirname,'../../..')
const read=file=>readFileSync(resolve(root,file),'utf8')
const doc=parseCoreDoc(read('docs/coreDoc/core-doc.md'))
const edition=doc.status+' · '+doc.date
const cases=catalog(allocationSources(root))
const [cents,single]=cases
const items=doc.principles.map(p=>{
  const rules=p.rules.map(r=>({...r,sections:r.sections.map(s=>s.body),anchor:r.id.toLowerCase().replace('.','-'),links:[]}))
  return {...p,rules,domain:p.title,domains:[p.title],summary:p.content,focus:rules.find(r=>r.id===cases.find(c=>c.principle===p.id)?.rule)??rules[0]}
})
const reference={items:[items[0],items[4],items[2]],edition,case:cents,attempt:assessment(cents,cents.alternative,edition)}

test('CoreDoc discovers the active allocation records and keeps editorial exercises separate',()=>{
  const manifest=JSON.parse(read('conformance/manifest.json'))
  const files=manifest.suites.find(s=>s.id==='money').vectorFiles
  const active=files.flatMap(path=>JSON.parse(read('conformance/'+path)).vectors)
  const spec=read('spec/money/allocation.md')
  const sources=allocationSources(root)
  assert.equal(sources.length,2)
  for(const s of sources) {
    const v=active.find(v=>v.id===s.id)
    assert.equal(v.input.value.amount,s.amount)
    assert.deepEqual(v.input.allocation.ratios,s.weights)
    assert.deepEqual(v.expected.value.map(x=>x.amount),s.expected)
    assert.ok(s.requirements.every(r=>spec.includes('**'+r+'**')))
    assert.ok(s.requirements.every(r=>read('learn/spec-money-allocation.html').includes('id="'+r.toLowerCase()+'"')))
  }
  for(const [i,id] of ['money.allocate.ratio.early-residual-positions-001','money.allocate.ratio.single-recipient-conservation-001'].entries()) {
    const v=active.find(x=>x.id===id)
    assert.ok(!v,'Reassess the editorial exercise against the newly published '+id)
    assert.equal(cases[i].source,'Editorial exercise')
  }
  const html=read('learn/coredoc.html')
  assert.equal(hasUnsupportedLearnInteraction('learn/coredoc.html',html),false)
  assert.equal(hasUnsupportedLearnInteraction('learn/coredoc.html',html.replace('</main>','<button>Other</button></main>')),true)
})
test('CoreDoc lab distinguishes total, order, count and fixed units without rounding',()=>{
  for(const v of ['','-0.01','0.001','1e-2','0,0.1','90071992547409.912','+1','1,000','NaN']) assert.equal(normalize(v),null)
  assert.equal(normalize('0,01'),'0.01')
  assert.equal(normalize('0'),'0.00')
  assert.deepEqual(cents.steps.map(step=>step[2]),[['0.8¢','0.4¢','0.8¢'],['0¢','0¢','0¢'],['1¢','1¢','0¢']])
  for(const [values,total,diff] of [
    [['0.02','0','0'],'0.02',[0,1]],[['0.01','0','0.01'],'0.02',[1,2]],
    [['0,01','0,01','0.00'],'0.02',[]],[['0.01','0','0'],'0.01',[1]]
  ]) {
    const a=assessment(cents,values,edition)
    assert.deepEqual(a.differences,diff)
    assert.equal(a.checks[2].selected,total)
    assert.equal(a.match,diff.length===0)
  }
  assert.equal(assessment(cents,['0.02'],edition).checks[1].match,false)
  assert.equal(assessment(cents,cents.expected,edition,'EUR',3).checks[0].match,false)
  assert.equal(assessment(cents,['.','0','0'],edition),null)
  assert.match(single.steps[1][1],/99079191802150890/)
  for(const c of cases.filter(c=>c.weights)) {
    assert.ok(assessment(c,c.expected,edition).match)
    assert.ok(!assessment(c,c.alternative,edition).match)
  }
  const large=assessment(single,['90071992547409,91'],edition)
  assert.deepEqual(large.checks.map(r=>r.match),[true,true,false,false])
  assert.match(attemptText(large),/90071992547409.91/)
})
test('CoreDoc comparisons retain previous attempts and decision exercises require an answer',()=>{
  const saved=[]
  assert.equal(snapshot(saved,null),null)
  const a=assessment(cents,cents.alternative,edition)
  assert.equal(snapshot(saved,a),0)
  assert.equal(snapshot(saved,a),0)
  a.selected[0]='0.00'
  assert.equal(saved[0].selected[0],'0.02')
  const b=assessment(cents,cents.expected,edition)
  assert.match(compare(b,b).note,/identical/)
  assert.ok(compare(saved[0],b).rows.some(([key,x,y])=>key==='Selected · 1'&&x!==y))
  for (const c of cases.filter(c=>!c.weights)) {
    assert.equal(assessment(c,null,edition),null)
    assert.ok(!assessment(c,c.alternative,edition).match)
    assert.ok(assessment(c,c.expected,edition).match)
    assert.match(compare(b,assessment(c,c.expected,edition)).note,/Different cases/)
  }
})
test('Every real principle, rule, ordered selection and distinct pairing remains discoverable',()=>{
  let count=0
  for (const [i,a] of items.entries()) {
    assert.ok(search(items,a.id).includes(a))
    for(const r of a.rules) {
      assert.ok(search(items,r.id).includes(a))
      assert.ok(search(items,r.title).includes(a))
    }
    for(const b of items.slice(i+1)) {
      count++
      assert.deepEqual(connection(a,b),connection(b,a))
      for(const pair of [[a,b],[b,a]]) {
        const prompt=compose(initial,{items:pair,edition})
        assert.ok(prompt.indexOf(pair[0].id)<prompt.indexOf(pair[1].id))
        assert.ok(!items.filter(x=>!pair.includes(x)).some(p=>prompt.includes(p.id)))
      }
    }
  }
  assert.equal(count,items.length*(items.length-1)/2)
  assert.equal(search(items,'mÓNetAry integrity')[0].id,items[0].id)
  assert.deepEqual(search(items,'unknown-123'),[])
  let ids=[]
  for(const p of items) {
    ids=ordered(ids,p.id)
    assert.equal(new Set(ids).size,ids.length)
  }
  assert.equal(ordered(ids,ids[0],1)[1],ids[0])
  assert.deepEqual(ordered(ids,ids[0]),ids.slice(1))
  assert.ok(blocker(initial,{items:items.slice(0,1)}))
  assert.ok(blocker({...initial,goal:9},reference))
})
test('CoreDoc editor respects objectives, challenge methods, options and case boundaries',()=>{
  const questions=new Set()
  for (const [goal,[,instruction]] of goals.entries()) {
    const cfg={...initial,goal}
    questions.add(suggestion(cfg,reference))
    assert.ok(compose(cfg,reference).includes(instruction))
  }
  assert.equal(questions.size,12)
  angles.forEach(([,instruction],angle)=>assert.ok(compose({...initial,goal:5,angle},reference).includes(instruction)))
  formats.forEach((name,format)=>assert.ok(compose({...initial,format},reference).endsWith(name+'.')))
  ;['English','Brazilian Portuguese','German','Spanish','French'].forEach((name,language)=>assert.ok(compose({...initial,language},reference).includes('Answer in '+name)))
  const config={...initial,goal:5,angle:4,language:1,format:2}
  const text=compose(config,reference,'','ação')
  for(const s of ['Disconfirming test','Brazilian Portuguese','Given / When / Then','MONEY-ALLOCATION-009','[0.02, 0.00, 0.00]','ação',edition]) assert.ok(text.includes(s))
  for (const bits of Array.from({length:16},(_,i)=>i)) {
    const s=compose({...config,example:bits&1,excerpts:bits&2,reasons:bits&4,links:bits&8},reference)
    assert.equal(s.includes('USD'),!!(bits&1))
    assert.equal(s.includes('Boundaries:'),!!(bits&2))
    assert.equal(s.includes('Why this matters:'),!!(bits&4))
    assert.equal(s.includes('https:'),!!(bits&8))
  }
  const invoice=cases.find(c=>c.id==='invoice')
  const ctx={items:[items[3],items[2]],edition,case:invoice,attempt:assessment(invoice,invoice.alternative,edition)}
  assert.doesNotMatch(compose(config,ctx),/cent[s.]|seller|weight|USD|\bCam\b/i)
  assert.throws(()=>compose(config,{...ctx,case:cents}),/same principle/)
  const pair=[reference.attempt,ctx.attempt]
  assert.match(compose(config,{...ctx,pair}),/A \/ [\s\S]*USD[\s\S]*B \/ [\s\S]*€1,250/)
  assert.ok(blocker({...config,goal:9,example:false},{...ctx,pair}))
})

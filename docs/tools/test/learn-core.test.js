// SPDX-License-Identifier: MPL-2.0
/** Checks local teaching examples and published links. Writes nothing and does not define financial behavior. */
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {answer,changeInvoice,comparison,defaults,invoice,mermaid,parseCents,saveRun,split,trace} from '../../../learn/js/core-cases.js'
import {angles,domains,formats,goals,references} from '../../../learn/js/core-guide.js'
import {compose,initialOptions,suggestion} from '../../../learn/js/core-prompts.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'

const flags=[false,true]
const pair=[false,true].map(revised=>invoice({revised,ben:true,tried:true,partial:false}))
const base={...initialOptions,scene:'pair',selected:[3,1,2]}
const read=path=>readFileSync(new URL('../../../'+path,import.meta.url),'utf8')

test('Core invoice separates queue eligibility, versioned decisions and reviewer visibility in all 16 states',()=>{
  for (const ben of flags) for (const revised of flags) for (const tried of flags) for (const partial of flags) {
    const input={ben,revised,tried,partial},r=invoice(input),eligible=ben&&!revised
    assert.deepEqual(r.approvals,revised?{v1:['Ana'],v2:[ben?'Ben':'Ana']}:{v1:ben?['Ana','Ben']:['Ana']})
    assert.equal(r.result,tried?(eligible?'Payment queued':'Queue blocked'):(eligible?'Approved':'Pending'))
    assert.equal(r.events.length,2+Number(revised)+Number(tried))
    assert.deepEqual(r.visible,r.events.slice(Number(partial)))
    assert.equal(r.diagrams[0][4],eligible)
    assert.equal(r.diagrams[1][4],!partial)
    assert.equal(changeInvoice(input,'partial',!partial).tried,tried)
    for (const key of ['ben','revised']) assert.equal(changeInvoice(input,key,!input[key]).tried,false)
    assert.equal(invoice(changeInvoice(input,'tried',false)).result,eligible?'Approved':'Pending')
  }
  assert.equal(invoice().result,'Pending')
  assert.deepEqual(invoice().input,{ben:false,tried:false,revised:false,partial:false})
})
test('Core bill parses exact cents, keeps a visible residual and wraps the starting position',()=>{
  for (const v of ['0','-0.01','10.123','10000','1e2','','.','1,0.1','€2','1.']) assert.equal(parseCents(v),null)
  for (const [v,c] of [['0,01',1],['10.1',1010],['9999.99',999999],['13,01',1301]]) assert.equal(parseCents(v),c)
  const bill=changes=>split({...defaults.split,...changes})
  assert.deepEqual(bill({}).shares,[334,333,333])
  assert.deepEqual(bill({first:1}).shares,[333,334,333])
  assert.equal(bill({down:true}).total,'€9.99')
  assert.equal(bill({down:true}).left,'€0.01')
  assert.deepEqual(bill({cents:1301,count:4,first:3}).shares,[325,325,325,326])
  assert.deepEqual(bill({cents:1303,count:4,first:3}).shares,[326,326,325,326])
  assert.deepEqual(bill({cents:1,count:4}).shares,[1,0,0,0])
  assert.equal(bill({count:2,first:3}).input.first,0)
  for (const cents of [1,2,3,4,12,1000,1301,1303,999999]) for (const count of [2,3,4]) {
    for (let first=0;first<count;first++) for (const down of flags) {
      const r=bill({cents,count,down,first})
      assert.equal(r.shares.reduce((a,b)=>a+b,0)+r.unallocated,cents)
      assert.equal(r.unallocated,down?cents%count:0)
      assert.equal(r.diagrams[0][4],r.unallocated===0)
    }
  }
})
test('Core transfer gates each act and distinguishes an app error from a final posting',()=>{
  let t=defaults.trace
  assert.deepEqual(trace(t).rows.map(r=>r[3]),['€37','€13'])
  for (const i of [0,2]) {t=answer(t,i);assert.equal(t.step,0);assert.ok(t.hint)}
  t=answer(t,1)
  assert.deepEqual(trace(t).rows.map(r=>r[3]),['€23','€27'])
  for (const i of [0,1]) {t=answer(t,i);assert.equal(t.step,1);assert.ok(t.hint)}
  const prompt=compose({...base,scene:'trace',goal:10,links:false},[trace(t)])
  assert.match(prompt,/Authorized. Settlement unconfirmed/)
  assert.doesNotMatch(prompt,/invoice|split a bill|payment failed/i)
  assert.equal(answer(t,2).step,2)
  assert.equal(trace().input.step,0)
})
test('Core snapshots, comparisons and diagrams retain differences independent of totals',()=>{
  const saved=[],r=invoice(),entry=saveRun(saved,r)
  assert.equal(saveRun(saved,r),entry)
  r.visible[0][0]='changed'
  assert.equal(entry.run.visible[0][0],'Ana approves')
  assert.match(comparison(...pair).summary,/changed/)
  assert.match(comparison(pair[0],pair[0]).summary,/match/)
  assert.match(comparison(pair[0],split()).summary,/cannot establish cause/)
  const shares=comparison(split(),split({...defaults.split,first:1})).rows.find(row=>row[0]==='Shares')
  assert.notEqual(shares[1],shares[2])
  assert.match(mermaid(pair[0].diagrams),/Yes - Current path.*Payment queued/)
  assert.match(mermaid(pair[1].diagrams),/No - Current path.*Queue blocked/)
  assert.match(mermaid([['<"','a','b','c',true]]),/#60;#34;/)
})
test('Core prompts cover all domain subsets, goals, formats, challenge angles and response languages',()=>{
  const questions=new Set()
  for (const [goal,[,instruction]] of goals.entries()) {
    questions.add(suggestion({...base,goal},pair))
    for (let bits=1;bits<32;bits++) {
      const selected=domains.map((_,i)=>i).filter(i=>bits&(1<<i))
      const prompt=compose({...base,goal,selected},pair)
      assert.ok(prompt.includes(instruction))
      domains.forEach((d,i)=>assert.equal(prompt.includes(d.prompt),selected.includes(i)))
    }
  }
  assert.equal(questions.size,12)
  angles.forEach(([,instruction],angle)=>assert.ok(compose({...base,goal:6,angle},pair).includes(instruction)))
  formats.forEach((f,format)=>assert.ok(compose({...base,format},pair).endsWith(f+'.')))
  ;['English','Brazilian Portuguese','German','Spanish','French'].forEach((name,language)=>assert.ok(compose({...base,language},pair).includes('Respond in '+name)))
  const challenge=compose({...base,goal:6,angle:4,language:1,format:2},pair)
  for (const part of ['A / Invoice 42','B / Invoice 42','v1 · €1,200','v2 · €1,250','Ana approves','Ben approves','Payment queued','Queue blocked','No money was moved','Approvals','Workflow','Audit','Brazilian Portuguese','Given / When / Then']) assert.ok(challenge.includes(part))
  assert.ok(compose({...base,diagram:true},pair).includes(mermaid(pair[1].diagrams)))
  const omitted=compose({...base,example:false,diagram:true,links:false,verify:false,notes:'ação',goal:4,scene:'invoice',guide:{index:2,tab:3}},[pair[1]])
  assert.match(omitted,/Reader notes \(unverified\)\nação/)
  assert.doesNotMatch(omitted,/https|flowchart TD|€|Queue blocked|Ana|Ben|v2|Cite a clause/)
})
test('Core preserves its editorial boundary, study and traceable reading paths',()=>{
  const html=read('learn/core.html')
  assert.match(html,/article-kofbank-case-study\.html">Read the KofBank study/)
  assert.equal(hasUnsupportedLearnInteraction('learn/core.html',html),false)
  assert.equal(hasUnsupportedLearnInteraction('learn/core.html',html.replace('</main>','<input></main>')),true)
  domains.forEach((d,i)=>{
    const [core,spec,cases]=references(i)
    for (const path of [core,spec]) {
      const [page,id]=path.split('#')
      assert.ok(read('learn/'+page).includes('id="'+id+'"'),path)
    }
    const vectors=JSON.parse(read(cases.split('/blob/main/')[1])).vectors
    assert.ok(vectors.some(v=>v.requirements.includes(d.links[2].toUpperCase())))
  })
})

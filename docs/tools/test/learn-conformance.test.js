// SPDX-License-Identifier: MPL-2.0
// Tests local reader state and comparisons against published data. No financial operation is executed.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {Script} from 'node:vm'
import {selectedCases,edition,conformanceScript} from '../learn-conformance.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {previewServer} from '../preview-learn.js'
import {withLiveLearnBrowser} from '../live-learn-browser.js'

const {matrix,principle,rule}=edition.data
const {compareAmounts,inspect,limit,newLab,remember,report,sample,snapshot}=edition.lab
const {angles,compose,contextKey,formats,goals,initial,languages,options}=edition.prompts
const {challenge,check,editor,findCases}=edition.view

const read=path=>readFileSync(path,'utf8')
const path='learn/conformance.html'
const html=read(path)
const cases=selectedCases(process.cwd())
const [five,one]=cases
const pair=cases.map(c=>snapshot(c,newLab(c)))

test('Conformance keeps the reader and authorizes only its exact page and controls',()=>{
  assert.equal(hasUnsupportedLearnInteraction(path,html),false)
  for(const changed of [html.replace('js/conformance.js','js/other.js'),html+'<button>unexpected</button>'])
    assert.equal(hasUnsupportedLearnInteraction(path,changed),true)
  assert.equal((html.match(/<h1\b/g)??[]).length,1)
  for(const id of ['finkore-conformance-artifacts','start-here','published-artifacts','scope-and-discovery','vector-model','consumer-owned-evaluation'])
    assert.ok(html.includes('id="'+id+'"'))
  assert.match(html,/<details id="original"><summary>Full conformance reference/)
  assert.equal((html.match(/<pre data-record>/g)??[]).length,2)
  assert.match(read('learn/'+principle.split('#')[0]),/id="core-001-4"/)
  const trace=read('conformance/traceability.md').split('\n')
  for(const {record,id} of cases) {
    assert.equal(record.operation,'finkore.money.allocate')
    assert.deepEqual(record.requirements,['004','007','008','009','010','013'].map(n=>'MONEY-ALLOCATION-'+n))
    for(const req of record.requirements) {
      assert.ok(trace.find(line=>line.startsWith('| '+req+' |')).includes(id))
      assert.ok(read('learn/'+rule).includes('id="'+req.toLowerCase()+'"'))
    }
  }
  assert.equal(one.record.pairedControl,'money.allocate.ratio.product-safe-boundary-001')
  assert.ok(findCases(cases,'order MONEY-ALLOCATION-010').includes(five.id))
  assert.ok(!findCases(cases,'precision').includes(five.id))
  assert.ok(findCases(cases,'46116860184273879.04').includes(one.id))
  assert.match(findCases(cases,'<button>'),/No matching pilot/)
  assert.deepEqual(matrix.map(row=>row[1]),[[true,true],[true,false],[false,true],[true,true]])
})

test('amounts preserve order, scale, strings and the extra cent beyond safe integer precision',()=>{
  assert.deepEqual(compareAmounts(five,five.sample).deltas,['−1¢','0¢','+1¢','0¢'])
  assert.deepEqual(compareAmounts(one,one.sample).deltas,['+1¢','+1¢'])
  for(const c of cases) {
    assert.ok(compareAmounts(c,c.expected).match)
    for(const v of [0.01,'1.2','1.200','1',' 1.20','1.20 ','1e2','01.20','+1.00','-0.00',''])
      assert.ok(compareAmounts(c,[v,...c.expected.slice(1)]).error)
  }
})
test('both fixtures distinguish the five controls, malformed JSON and incompatible fields',()=>{
  for(const c of cases) {
    const evaluate=obj=>inspect(c,JSON.stringify(obj))
    const result=evaluate(c.record.expected)
    assert.ok(result.match)
    assert.equal(result.checks.length,5)
    for(const [i,index] of [3,2,1,4,0].entries()) {
      const bad=evaluate(sample(c,i))
      assert.equal(bad.match,false)
      assert.equal(bad.checks[index].match,false)
      if(i===2) assert.equal(bad.checks[3].match,false)
    }
    assert.match(evaluate(c.record).error,/complete case/)
    for(const text of ['{','null','false','[]','{}',' '.repeat(limit+1)]) assert.ok(inspect(c,text).error)
    for(const v of [0.01,'1.0','1.000',' 0.02',null]) {
      const obj=sample(c)
      obj.value[0].amount=v
      assert.match(evaluate(obj).error,/value\[0\]\.amount/)
    }
    const obj=sample(c)
    delete obj.observations
    assert.match(evaluate(obj).error,/observations\.operand/)
    const lab={...newLab(c),mode:'json',origin:'My result',json:'</textarea><img src=x>'}
    assert.ok(!check(cases,c,{lab}).includes(lab.json))
    assert.equal(snapshot(c,lab),null)
  }
})
test('attempts own immutable copies, deduplicate identical saves and report in the selected order',()=>{
  const lab={...newLab(five),origin:'My result',manual:[...five.sample]}
  const saved=[]
  assert.ok(remember(saved,snapshot(five,lab)))
  assert.ok(!remember(saved,snapshot(five,lab)))
  lab.manual[0]='0.02'
  assert.deepEqual(JSON.parse(saved[0].observed),five.sample)
  assert.ok(Object.isFrozen(saved[0]))
  assert.ok(remember(saved,snapshot(five,lab)))
  assert.match(report(saved),/Same input/)
  assert.match(report(pair),/Different inputs/)
  assert.ok(report(pair.toReversed()).indexOf(one.id)<report(pair.toReversed()).indexOf(five.id))
})
test('the prompt respects selected cases, attempts, angles, languages, formats and context boundaries',()=>{
  assert.equal(Object.keys(goals).length,16)
  for(const [id,[,,task]] of Object.entries(goals)) {
    const d=initial(cases,id,'',pair)
    const text=compose(d)
    assert.ok(text.includes(task))
    assert.ok(editor(d,[],'').includes('id="angle"')===(id==='challenge'))
  }
  const d=initial(cases,'challenge','',pair)
  for(const [angle,[,task]] of angles.entries()) assert.ok(compose({...d,angle}).includes(task))
  for(const [language,label] of languages.entries()) assert.ok(compose({...d,language}).includes(label))
  for(const [format,label] of formats.entries()) assert.ok(compose({...d,format}).includes(label))
  const text=compose({...d,angle:4,language:1,format:2})
  assert.match(text,/Could both discrepancies have the same cause/)
  assert.match(text,/independent control per case/)
  assert.match(text,/Disconfirming test/)
  assert.match(text,/Português \(Brasil\).*Given \/ When \/ Then/)
  assert.ok(text.indexOf(five.id)<text.indexOf(pair[0].observed)&&text.indexOf(pair[0].observed)<text.indexOf(one.id))
  const same=initial([five,five],'attempts','',[pair[0],snapshot(five,{...newLab(five),origin:'Expected'})])
  assert.equal(compose(same).split('Input · ').length,2)
  assert.doesNotMatch(compose({...same,goal:'challenge'}),/both discrepancies/)
  assert.throws(()=>compose({...same,goal:'cases'}))
  assert.throws(()=>compose(initial(cases,'attempts')))
  assert.notEqual(contextKey(same),contextKey({...same,pair:same.pair.toReversed()}))
  const reverse=compose(initial(cases.toReversed(),'cases'))
  assert.ok(reverse.indexOf(one.id)<reverse.indexOf(five.id))
})
test('omitted materials stay out of derived blocks and hints never include a solution',()=>{
  const d={...initial(cases,'challenge','',pair),steps:true}
  const keys=['Input ·','Local diagnosis','CORE-001.4','https://','Runner checklist']
  Object.keys(options).forEach((key,i)=>{
    assert.ok(compose(d).includes(keys[i]))
    assert.ok(!compose({...d,[key]:false}).includes(keys[i]))
  })
  assert.doesNotMatch(compose({...d,fixture:false}),/Expected ·|0\.02, 0\.02, 0\.01/)
  assert.doesNotMatch(compose({...d,results:false}),/both discrepancies|negative control|Wrong positions/)
  const hint=initial(cases,'hint','Wrong positions.',pair)
  const text=compose({...hint,notes:'spoiler',...Object.fromEntries(Object.keys(options).map(k=>[k,true]))})
  assert.doesNotMatch(text,/0\.02|0\.01|879\.05|wrong positions|expected|negative control|spoiler|operand|remainder|https:|diagnosis/i)
  for(const c of cases) {
    assert.ok(!challenge(cases,c,{choice:null}).includes(c.follow))
    assert.ok(challenge(cases,c,{choice:c===five?1:0}).includes(c.follow))
  }
})

test('Conformance can open from disk and keeps an illustrated reader before scripts run',()=>{
  const script=read('learn/js/conformance.js')
  assert.equal(script,conformanceScript())
  assert.match(html,/<script src="js\/conformance\.js" defer><\/script>/)
  assert.doesNotThrow(()=>new Script(script))
  const opening=html.split('id="conformance"')[1].split('id="original"')[0]
  assert.equal((opening.match(/class="scene"/g)??[]).length,3)
  assert.equal((opening.match(/<summary>Runner checklist/g)??[]).length,2)
  for(const name of ['runner','sellers','receipt','investigation'])
    assert.ok(opening.includes('img/conformance/'+name+'.webp'))
  for(const id of ['walkthrough','challenge','check','trace','investigate','ask'])
    assert.match(opening.split('id="'+id+'"')[1].split('</section>')[0],/<h2>/)
  assert.equal(opening.match(/loading="eager"/g)?.length,3)
  assert.match(opening.split('id="investigate"')[1],/<img [^>]+loading="lazy"/)
  const comparison=edition.view.comparison([], [0,1], pair)
  for(const side of ['A','B']) assert.ok(comparison.includes('data-side="'+side+'"'))
})

test('Conformance in Chrome keeps case drafts separate and opens deep links',
  {skip:!process.env.FINKORE_TEST_CHROME},async t=>{
    const server=previewServer(resolve('learn'))
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
    t.after(()=>server.close())
    await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
      assert.ok(await browser.navigate('/conformance.html'))
      assert.ok(await browser.waitFor(()=>document.querySelector('#conformance')?.hasAttribute('data-ready')))
      assert.ok(await browser.evaluate(()=>{
        const click=(id,value)=>document.querySelector('#conformance [data-action="'+id+'"][data-value="'+value+'"]').click()
        click('answer',1)
        click('follow',1)
        click('case','one')
        if(document.querySelector('.follow')) return false
        click('case','five')
        if(!document.querySelector('.follow [aria-pressed=true]')) return false
        click('mode','json')
        click('control',3)
        return document.querySelector('#diagnostic').textContent.includes('Original operand')
      }))
      await browser.evaluate(()=>{location.hash='vector-model'})
      assert.ok(await browser.waitFor(()=>document.querySelector('#original').open))
    },['/conformance.html'])
})

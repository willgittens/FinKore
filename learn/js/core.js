// SPDX-License-Identifier: MPL-2.0
// Local Core reader. Snapshots and drafts live only in this tab until reload.
import {languages} from './article.js'
import {escape,tag} from './article-collection.js'
import {defaults,invoice,changeInvoice,names,split,trace,choices,answer,parseCents,euros,saveRun,comparison,describe,flowText,mermaid} from './core-cases.js'
import {domains,chapters,goals,scenes} from './core-guide.js'
import {compose,initialOptions,suggestion} from './core-prompts.js'
import {button,image,diagram,live,logRows,reading,shareButtons,sources} from './core-view.js'

const root=document.querySelector('.core-page')
const get=s=>root.querySelector(s),all=s=>root.querySelectorAll(s)
const control=key=>get('[name="'+key+'"]'),cmd=key=>get('[data-do="'+key+'"]')
const text=(selector,value)=>{ get(selector).textContent=value }
const html=(selector,value)=>{ get(selector).innerHTML=value }
function press(key,selected) {
  for (const el of all(`[data-do="${key}"]`)) el.setAttribute('aria-pressed',[selected].flat().includes(+el.dataset.choice))
}
const runs={invoice:invoice(),split:split(),trace:trace()}
let domain=3,chapter=0
function showGuide() {
  const {input,readings,flows}=runs.invoice
  press('domain',domain)
  html('#reading',reading(domain,chapter,readings[domain]))
  html('#live',live(domain,input[domains[domain].control],readings[domain],flows[domain]))
  html('#sources',sources(domain))
}
function showInvoice(input) {
  const run=runs.invoice=invoice(input)
  const {ben,revised,tried,partial}=input
  press('actor',Number(ben))
  press('log',Number(partial))
  get('#revision').checked=revised
  cmd('queue').textContent=tried?'Undo queue request':'Try to queue payment →'
  html('#decision',diagram(run.diagrams[0]))
  html('#outcome',tried?run.result:revised?'New version. <span>One approval.</span>':ben?'Two people. <span>Approved.</span>':'Two clicks. <span>One person.</span>')
  text('#reason',run.reason+' '+(tried?'No money was moved. ':'')+run.next)
  html('#events',logRows(run.visible))
  text('#gap',partial?run.audit+' The simulation retains the full history.':'')
  showGuide()
}
const setInvoice=(key,value=!runs.invoice.input[key])=>showInvoice(changeInvoice(runs.invoice.input,key,value))

function showBill(changes,typing=false) {
  const run=runs.split=split({...runs.split.input,...changes})
  const {count,first,down,cents}=run.input
  if (!typing) get('#amount').value=euros(cents).slice(1)
  if (changes.count) html('#coin-art',image(count===3?'envelopes':'coins'))
  press('count',count-2)
  press('method',Number(down))
  html('#shares',shareButtons(run.shares.map((s,i)=>[names[i],euros(s)]),first,down))
  text('#order',down?'Round down leaves any extra cents unallocated.':'Choose who comes first in the distribution order.')
  text('#distributed',run.total)
  text('#left',run.left)
  text('#explain',run.reason)
  html('#split-flow',diagram(run.diagrams[0]))
  cmd('minus').disabled=cents===1
  cmd('plus').disabled=cents===999999
  if (!typing) validate(false)
}
function validate(invalid) {
  text('#invalid',invalid?'Enter €0.01 to €9,999.99 with up to two decimals. The last valid split is shown.':'')
  get('#amount').setAttribute('aria-invalid',invalid)
  for(const el of all('#split button:not([data-do="reset"],[data-do="case"],[data-do="first"],[data-do="plus"],[data-do="minus"])')) el.disabled=invalid
}
get('#amount').oninput=e=>{
  const cents=parseCents(e.target.value)
  validate(cents===null)
  if (cents!==null) showBill({cents},true)
}
function showTrace(input) {
  const run=runs.trace=trace(input)
  const {step,hint}=input
  text('#story',step?'A separate test. Ana sends Ben €7 without a fee. The app shows an error. The instruction was authorized, but final posting is unconfirmed.':'Ana sends €7 to Ben. There is no fee. The app reports success. Check both balances.')
  html('#phones',image(step?'error':'transfer'))
  html('#statement',run.rows.map(([name,...cells])=>`<tr><th>${name}</th>${cells.map(c=>`<td>${c}</td>`).join('')}</tr>`).join(''))
  const title=['Can your system pass?','What should happen next?','Check before you retry.'][step]
  html('#quiz',tag(['01　 /　 The transfer','02　 /　 The exception','Case complete'][step])+`<h4 tabindex="-1">${title}</h4>`+
    (step===2?`<p>${run.reason}</p>`:choices[step].map((c,i)=>button(c,'answer','pill','data-choice="'+i+'"')).join('')))
  text('#hint',hint)
  get('#complete').hidden=step!==2
  html('#trace-flow',diagram(run.diagrams[0]))
}

let origin,timer
function openDialog(id) {
  clearTimeout(timer)
  text('#message','')
  const previous=get('dialog[open]')
  if (previous) previous.close()
  else origin=document.activeElement
  const dialog=get('#'+id)
  dialog.querySelector('.feedback').textContent=''
  dialog.showModal()
  dialog.scrollTop=0
}
for (const modal of all('dialog')) modal.onclose=()=>{
  if (!get('dialog[open]')) origin?.focus({preventScroll:true})
}
function notify(message) {
  clearTimeout(timer)
  const feedback=get('dialog[open] .feedback')
  if (feedback) feedback.textContent=message
  else {
    text('#message',message)
    timer=setTimeout(()=>text('#message',''),4000)
  }
}
function download(name,content) {
  if (!content.trim()) return
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}))
  a.download='FinKore-'+name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
async function copy(content,flow=false) {
  if (!content.trim()) return
  try {
    await navigator.clipboard.writeText(content)
    notify('Copied to clipboard.')
  } catch {
    if (!get('dialog[open]')) openDialog('editor')
    const area=get(flow?'#flow textarea':'#draft')
    area.hidden=false
    area.value=content
    area.select()
    area.focus()
    notify('Clipboard unavailable. Copy the selected text manually.')
  }
}

const saved=[]
const presets={accepted:invoice({...defaults.invoice,ben:true,tried:true}),blocked:invoice({ben:true,revised:true,tried:true,partial:false})}
let ids=['accepted','blocked'],flowRun
const lookup=id=>runs[id]??presets[id]??saved.find(entry=>entry.id===id).run
const pair=()=>ids.map(lookup)
function save(type) {
  const length=saved.length
  const {id}=saveRun(saved,runs[type])
  ids=[id,type]
  notify((saved.length===length?'Already saved. ':'Saved. ')+'Compare runs in this tab until you reload.')
}
function showComparison() {
  const [a,b]=pair(),{summary,rows}=comparison(a,b)
  const table=list=>`<table aria-label="Run comparison">
    <thead><tr><th>Field</th><th>A · ${a.name}</th><th>B · ${b.name}</th></tr></thead><tbody>
    ${list.map(([field,x,y])=>`<tr class="${x===y?'':'changed'}"><th>${escape(field)}${x===y?'':'<small>Different</small>'}</th><td>${escape(x)}</td><td>${escape(y)}</td></tr>`).join('')}</tbody></table>`
  const long=['Policy','Known events','Visible records']
  const short=rows.filter(([field])=>!long.includes(field))
  const logs=run=>run.type==='invoice'?(run.input.partial?'Partial log':'Full log'):'—'
  if ([a,b].some(r=>r.type==='invoice')) short.splice(-1,0,['Evidence',logs(a),logs(b)])
  html('#differences',table(short)+`<p>${escape(summary)}</p>
    <details><summary>Policy and records</summary>${table(rows.filter(([field])=>long.includes(field)))}</details>`)
}
function compare() {
  const options=[...Object.entries(presets).map(([id,r])=>[id,'Example · '+r.version+' · '+r.result]),
    ...Object.entries(runs).map(([id,r])=>[id,'Current · '+r.name]),
    ...saved.map(({id,run},i)=>[id,`Saved ${i+1} · ${run.name} · ${run.result}`])]
  ;['a','b'].forEach((key,i)=>{
    const el=control(key)
    el.replaceChildren(...options.map(([id,label])=>new Option(label,id)))
    el.value=ids[i]
    el.onchange=()=>{ids[i]=el.value;showComparison();refresh()}
  })
  showComparison()
  openDialog('compare')
}
function showFlow(type) {
  flowRun=runs[type]
  const {name,reason,diagrams,audit}=flowRun
  text('#flow-title',name)
  html('#flow-body',`${diagrams.map((d,i)=>
    tag(i?'Visible evidence':type==='invoice'?'Queue eligibility':'Decision')+diagram(d)).join('')}
    <p>${escape(reason)} ${audit??''}</p><details><summary>Flow as text and run details</summary>
    <p class="facts">${escape([...diagrams.map(flowText),describe(flowRun)].join('\n\n'))}</p></details>`)
  get('#flow textarea').hidden=true
  openDialog('flow')
}

const options={...initialOptions,scene:'invoice'}
const selections=new Map(),drafts=new Map(),inputs=new Map()
const draft=get('#draft'),question=control('question'),notes=control('notes')
let key,contextKey
function setGoal(goal) {
  options.goal=goal
  options.format=goals[goal][3]
  options.diagram=goal===1
  if (goal===9) {options.scene='pair';options.guide=null}
}
function launch(scene,goal,guide=null) {
  options.scene=scene
  options.guide=guide
  setGoal(goal)
  refresh()
  openDialog('editor')
}
function count() {
  const words=draft.value.trim().match(/\S+/g)?.length??0
  text('#count',words+' words')
  for (const name of ['copy','quick','download']) cmd(name).disabled=!words
}
function refresh(warn=false) {
  const {scene,goal,guide,example}=options
  const current=scene==='pair'?pair():[runs[scene]]
  const scope=scene==='pair'?ids.join('/'):guide?'guide-'+guide.index:scene
  const suggested=[...new Set(guide?[guide.index,3,2]:current.flatMap(r=>r.domains))]
  options.selected=selections.get(scope)??suggested
  const {selected}=options
  const old=key
  contextKey=JSON.stringify([scope,goal,guide,example,example?current.map(r=>r.fields):null])
  const custom=inputs.get(contextKey)
  options.question=custom?.question??''
  options.notes=custom?.notes??''
  const prompt=suggestion(options,current)
  const generated=compose(options,current)
  key=JSON.stringify([contextKey,selected,generated])
  draft.value=drafts.get(key)??generated
  if (old && old!==key && (warn||drafts.has(old))) {
    notify(drafts.has(key)?'Context changed. Restored your saved draft.':'Context changed. Prompt updated. Earlier edits stay with their original settings until reload.')
  }
  question.placeholder=prompt
  if (document.activeElement!==question) question.value=options.question
  if (document.activeElement!==notes) notes.value=options.notes
  control('scene').selectedIndex=Object.keys(scenes).indexOf(scene)
  for (const name of ['angle','goal','language','format']) control(name).value=options[name]
  control('angle').parentElement.hidden=goal!==6
  for (const name of ['example','verify','links','diagram']) control(name).checked=!!options[name]
  control('diagram').disabled=!example
  if (!example) control('diagram').checked=false
  press('select-domain',selected)
  press('goal',goal)
  text('#suggestion',options.question.trim()||prompt)
  text('#objective',goals[goal][1])
  text('#domain-note',goal===5 && selected.length<2?'Choose another domain to compare responsibilities.':'Choose one or more domains.')
  text('#context',[languages[options.language],selected.map(i=>domains[i].name).join(' + '),scenes[scene],goals[goal][0],guide?'Invoice guide · '+chapters[guide.tab]:'',drafts.has(key)?'Edited draft':''].filter(Boolean).join(' · '))
  count()
  return scope
}
function toggleDomain(i) {
  const scope=refresh(),set=new Set(options.selected)
  if (!set.delete(i)) set.add(i)
  if (!set.size) return notify('Keep at least one domain.')
  selections.set(scope,[...set].sort())
  refresh(true)
}
for (const el of all('#editor select,#editor input')) el.onchange=()=>{
  if (el.name==='scene') {
    options.scene=Object.keys(scenes)[el.selectedIndex]
    options.guide=null
    if (options.goal===9 && options.scene!=='pair') setGoal(5)
  } else if (el.name==='goal') setGoal(+el.value)
  else options[el.name]=el.type==='checkbox'?el.checked:+el.value
  refresh(true)
}
for (const field of [question,notes]) field.oninput=()=>{
  inputs.set(contextKey,{question:question.value,notes:notes.value})
  refresh()
}
draft.oninput=()=>{
  drafts.set(key,draft.value)
  count()
  if (!get('#context').textContent.endsWith('Edited draft')) get('#context').textContent+=' · Edited draft'
}

get('#revision').onchange=e=>{setInvoice('revised',e.target.checked);refresh()}
get('[data-money]').onclick=()=>{domain=chapter=0;showGuide()}
root.addEventListener('click',event=>{
  const el=event.target.closest('button[data-do]')
  if (!el) return
  const {do:action,type,choice:index}=el.dataset,i=Number(index)
  switch(action) {
    case 'actor': setInvoice('ben',!!i);break
    case 'queue': setInvoice('tried');break
    case 'log': setInvoice('partial',!!i);break
    case 'reset': ({invoice:showInvoice,split:showBill,trace:showTrace})[type](defaults[type]);break
    case 'minus': case 'plus':showBill({cents:runs.split.input.cents+(action==='plus'?1:-1)});break
    case 'count': showBill({count:i+2});break
    case 'first': showBill({first:i});break
    case 'method': showBill({down:!!i});break
    case 'case':
      get('#split').hidden=!!i
      get('#trace').hidden=!i
      press('case',i)
      if (el.closest('.compact')) {
        get(`.rule [data-do="case"][data-choice="${i}"]`).focus()
        get('#cases').scrollIntoView()
      }
      break
    case 'answer': {
      const next=answer(runs.trace.input,i)
      showTrace(next)
      if (!next.hint) get('#quiz h4').focus()
      break
    }
    case 'domain': case 'next':
      domain=action==='next'?(domain+1)%domains.length:i
      chapter=0
      showGuide()
      break
    case 'chapter': chapter=i;showGuide();break
    case 'try': setInvoice(domains[domain].control);break
    case 'save': return save(type)
    case 'compare': return compare()
    case 'flow': return showFlow(type)
    case 'copy-flow': return copy([describe(flowRun),...flowRun.diagrams.map(flowText)].join('\n\n'),true)
    case 'mermaid': return download(flowRun.type+'.mmd',mermaid(flowRun.diagrams))
    case 'download-pair': {
      const [a,b]=pair(),{summary,rows}=comparison(a,b)
      return download('comparison.txt',[summary,'A / '+describe(a),'B / '+describe(b),'Different fields: '+rows.filter(([,a,b])=>a!==b).map(r=>r[0]).join(', ')].join('\n\n'))
    }
    case 'ask': return launch(type,type==='invoice'?5:type==='trace'&&runs.trace.input.step?10:0)
    case 'ask-flow': return launch(flowRun.type,1)
    case 'ask-pair': return launch('pair',9)
    case 'guide-ask': return launch('invoice',4,{index:domain,tab:chapter})
    case 'select-domain': return toggleDomain(i)
    case 'goal':
      if (i===9) return compare()
      setGoal(i)
      return refresh(true)
    case 'edit': return openDialog('editor')
    case 'close': return el.closest('dialog').close()
    case 'copy':case 'quick':return copy(draft.value)
    case 'download':return download('Core.txt',draft.value)
    case 'reset-draft': drafts.delete(key);refresh();return notify('Draft reset for this configuration.')
  }
  if (!el.isConnected && document.activeElement===document.body) {
    get(`[data-do="${action}"]${index===undefined?'':'[data-choice="'+index+'"]'}`)?.focus({preventScroll:true})
  }
  refresh()
})
get('#amount').addEventListener('input',()=>refresh())
showTrace(defaults.trace)
refresh()
root.dataset.ready=''

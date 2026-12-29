// SPDX-License-Identifier: MPL-2.0
import {papers, art, presets, routes, path, policies} from './academic-edition.js'
import {ids, gallery, lenses, columns, keyFor, question, overlap, byline, original, action, choices, sketch, paperColumn, claimView} from './academic-view.js'
import {split, ledger, fees, binary} from './academic-experiments.js'
import {promptEditor, references, evidenceCSV} from './academic-prompts.js'

const root=document.querySelector('.ae')
const get=selector=>root.querySelector(selector)
const dialog=get('dialog')
const content=get('#ae-content')
const button=name=>get(`[data-do="${name}"]`)
function press(name,value) {
  for(const b of root.querySelectorAll(`[data-do="${name}"]`)) b.setAttribute('aria-pressed',String(b.dataset.value===value))
}
function save(filename,value) {
  const link=document.createElement('a')
  link.download=filename
  link.href=URL.createObjectURL(new Blob([value],{type:filename.endsWith('.csv')?'text/csv;charset=utf-8':'text/plain;charset=utf-8'}))
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
function show(title,html) {
  get('#ae-title').textContent=title
  content.innerHTML=html
  if(!dialog.open) dialog.showModal()
  button('close').focus({preventScroll:true})
  dialog.scrollTop=0
}
function close() {
  dialog.close()
  content.replaceChildren()
}
dialog.oncancel=e=>{ e.preventDefault(); close() }
dialog.onclick=e=>{
  if(e.target!==dialog) return
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) close()
}
function jump(selector) {
  close()
  get(selector).focus({preventScroll:true})
  get(selector).scrollIntoView()
}

let pair=[...presets[0]], lens='what'
let paper=path[0], answer=''
let total=1000, first=0, policy=policies[0], trial='fees'
let payout,book,run
const selected=new Set()
let filter='all',visible=ids
renderSplit()
renderLedger()
renderRun()
const ai=promptEditor({root,get,show,save,current(){
  const p=papers[paper]
  const judgement=answer?` Reader chose ${answer}. Editorial assessment — ${p.answer}. ${p.why}`:''
  return {pair,paper,lens,claim:p.claim,cases:{
    'Current comparison':`${pair.map(id=>papers[id].by).join(' / ')} · ${lenses[lens]}. ${question(pair)}`,
    'Three sellers':payout.text,'Billing experiment':run.text,'Two-day ledger':book.text,
    'Current claim':`Exercise about ${p.by} — “${p.claim}” Evaluate independently.${judgement}`
  }}
}})

function compare(next,move=false) {
  const focus=document.activeElement.id
  pair=[...next]
  get('.twins').innerHTML=pair.map((id,i)=>paperColumn(id,'AB'[i],lens)).join('')
  get('#pair-status').textContent=[...pair.map(byline),lenses[lens],question(pair),overlap(pair)].join('. ')
  get('#bridge').textContent=question(pair)
  get('#overlap').textContent=overlap(pair)
  press('preset',routes[presets.findIndex(v=>keyFor(v)===keyFor(pair))])
  press('lens',lens)
  ai.pairChanged()
  if(move) jump('#compare')
  else if(['paper-A','paper-B'].includes(focus)) get('#'+focus).focus({preventScroll:true})
}
get('.twins').onchange=({target})=>{
  const side=target.id==='paper-A'?0:1
  if(pair[side]===target.value) return
  compare(pair[1-side]===target.value?[...pair].reverse():pair.with(side,target.value))
}
function renderSplit() {
  payout=split(total,first)
  get('#coins').innerHTML=payout.html
  get('#split-status').innerHTML=payout.status
  button('rotate').disabled=total===999
  button('rotate').textContent=total===1001?'Rotate the extra cents ↻':'Rotate the extra cent ↻'
  press('amount',String(total))
}
function renderLedger() {
  book=ledger(policy)
  get('#ledger-view').innerHTML=book.html
  press('policy',policy)
}
function renderRun() {
  const isFee=trial==='fees'
  get('#fees').hidden=!isFee
  get('#binary').hidden=isFee
  run=isFee?fees(+get('#volume').value,+get('#fee').value,get('#tie').value):binary(+get('#additions').value)
  get('#run-intro').textContent=run.intro
  get('#totals').innerHTML=run.html
  get('#totals').classList.toggle('binary',!isFee)
  get('#run-note').textContent=run.note
  press('trial',trial)
}
get('#lab').onchange=()=>{ renderRun(); ai.refresh() }

function step(id,focus=false) {
  paper=id
  answer=''
  get('#claim').innerHTML=claimView(id)
  press('step',id)
  ai.claimChanged()
  if(focus) get('.track [aria-pressed="true"]').focus()
}
function assess(value) {
  answer=value
  press('answer',value)
  const p=papers[paper]
  get('#feedback').innerHTML=`<p><b>${answer===p.answer?'That’s right.':'You chose '+answer+'.'} Editorial assessment — ${p.answer}.</b> ${p.why}</p>
    <p>Check the wording against the original. Look at ${p.loc}.</p>`
  ai.refresh()
}

let plateIndex=0
function illustrate(index) {
  plateIndex=(index+gallery.length)%gallery.length
  const key=gallery[plateIndex]
  const {title,caption}=art[key]
  const id=ids.find(i=>papers[i].icon===key)
  const nav=document.activeElement.dataset.do
  show(`Illustrated note ${plateIndex+1} / ${gallery.length}`,`<div class="gallery">${sketch(key,true)}
    <h3>${title}</h3><p>${caption}</p><div class="row">${action('prev','← Previous')}
    ${id?action('note','Read source note →',id):''}${action('nextArt','Next →')}</div></div>`)
  if(['prev','nextArt'].includes(nav)) button(nav).focus({preventScroll:true})
}
dialog.onkeydown=e=>{
  if(!get('.gallery') || !['ArrowLeft','ArrowRight'].includes(e.key)) return
  e.preventDefault()
  illustrate(plateIndex+(e.key==='ArrowRight'?1:-1))
}
function note(id) {
  const p=papers[id]
  show('External reading / Source note',`<div class="columns source"><div>${sketch(p.icon)}
    <b>${p.author} (${p.year})</b><p>${p.kind} · ${p.ref}</p><p>${p.loc}</p>
    <div class="links">${original(id,'Open publication') }${action('citation','Save citation ↓',id)}</div></div>
    <div><h2>${p.title}</h2>${['What the paper says','How the authors got there','Where our reading stops','A FinKore test idea'].map((label,i)=>
      `<p><b>${label}</b><br>${p[Object.keys(lenses)[i]]}</p>`).join('')}
    <div class="links">${action('solo','Ask your AI',id,'pill') }${action('compareNote','Compare with another paper',id) }${action('goClaim','Check the claim →',id)}</div></div></div>`)
}

let tableList=[]
const tableActions=()=>`<p>${overlap(tableList)}</p><div class="links">${action('tableAsk','Ask your AI','','pill') }${action('tableCite','Citations ↓') }${action('tableCSV','Evidence CSV ↓')}</div>`
function matrix() {
  tableList=[...pair]
  show('Academic Evidence / Four angles',`<h2>Read <em>across the evidence.</em></h2>
    <div class="matrix">${pair.map(id=>`<div><h3>${papers[id].title}</h3><p>${byline(id)} · ${original(id)}</p></div>`).join('')}
    ${Object.entries(lenses).map(([k,label])=>`<div class="angle"><small>${label}</small></div>${pair.map(id=>`<p>${papers[id][k]}</p>`).join('')}`).join('')}</div>
    <p>${question(pair)}</p><p>${overlap(pair)}</p>
    <div class="links">${action('askMatrix','Ask your AI for an evidence matrix ↗','','pill') }${action('tableCite','Save citations ↓') }${action('tableCSV','Evidence CSV ↓')}</div>`)
}
function tableLens(k) {
  press('tableLens',k)
  get('#reading-rows').innerHTML=tableList.map(id=>`<tr><th scope="row"><small>${byline(id)}</small>${original(id,papers[id].title)}</th><td>${papers[id][k]}</td></tr>`).join('')
}
function reading(list) {
  tableList=[...list]
  show('Academic Evidence / Reading room',`<h2>Your <em>reading table.</em></h2>
    <p>Editorial summaries of selected passages. The CSV includes all four angles for these papers.</p>
    <div class="tabs">${choices('tableLens',columns,Object.keys(lenses))}</div>
    <table class="reading" aria-label="Selected publications"><tbody aria-live="polite" id="reading-rows"></tbody></table>${tableActions()}`)
  tableLens('what')
}

function search() {
  const term=get('#paper-search').value.toLowerCase().trim()
  visible=ids.filter(id=>{
    const p=papers[id]
    const haystack=[id,p.title,p.author,p.by,p.topic,p.identifier,p.ref,p.q,p.year,p.what].join(' ').toLowerCase()
    return (filter==='all'||p.kind.startsWith(filter)) && (haystack.includes(term) || p.src.toLowerCase()===term)
  })
  for(const row of get('#papers').children) row.hidden=!visible.includes(row.dataset.id)
  get('#found').textContent=visible.length?`${visible.length} of ${ids.length} papers`:'No matching papers.'
  button('clearSearch').hidden=!term&&filter==='all'
  button('visible').disabled=!visible.length
  press('filter',filter)
}
function selection() {
  for(const t of get('#papers').querySelectorAll('input')) t.checked=selected.has(t.value)
  get('#selection').hidden=!selected.size
  get('#selection p').textContent=`${selected.size} selected · ${[...selected].map(byline).join(' / ')}`
  button('two').hidden=selected.size!==2
}
get('#paper-search').oninput=search
get('#papers').onchange=({target:t})=>{
  if(t.checked) selected.add(t.value)
  else selected.delete(t.value)
  selection()
}
const askList=list=>ai.start(list,list.length>1?'Compare findings':'Explain a paper')
const askPair=mode=>ai.start(pair,mode,'Current comparison')
const actions={
  ...ai.actions,close,note,matrix,
  gallery:key=>illustrate(gallery.indexOf(key)),prev:()=>illustrate(plateIndex-1),nextArt:()=>illustrate(plateIndex+1),
  amount(value){ total=Number(value); first=0; renderSplit(); ai.refresh() },
  rotate(){ first=(first+1)%3; renderSplit(); ai.refresh() },
  split:()=>ai.start(presets[0],'Design tests','Three sellers'),
  preset:value=>compare(presets[routes.indexOf(value)]),swap:()=>compare([...pair].reverse()),
  lens(value){ lens=value; compare(pair) },
  both:()=>askPair({what:'Compare findings',how:'Compare methods',limit:'Find the limits',test:'Design tests'}[lens]),
  dispute:()=>askPair('Challenge a claim'),askMatrix:()=>askPair('Evidence matrix'),
  citePair:()=>save('citations.txt',references(pair)),
  solo:id=>askList([id]),citation:id=>save('citation.txt',references([id])),
  compareNote:id=>compare([id,pair.find(other=>other!==id)],true),
  goClaim(id){ step(id); jump('#trail') },
  policy(value){ policy=value; renderLedger(); ai.refresh() },
  opening:()=>compare(presets[0],true),askLedger:()=>ai.start(presets[0],'Design tests','Two-day ledger'),
  trial(value){ trial=value; renderRun(); ai.refresh() },
  math(){
    show('Academic Evidence / Browser illustration',`<div class="arithmetic"><h2>Check <em>each step.</em></h2>
      ${sketch(run.icon)}<ol>${run.steps.map(s=>`<li>${s}</li>`).join('')}</ol><p>${run.boundary}</p>
      <div class="links">${run.related.map(id=>original(id,papers[id].by)).join('')}</div></div>`)
  },
  related:()=>compare(run.related,true),trace:()=>ai.start(run.related,'Trace the example','Billing experiment'),
  saveRun:()=>save('experiment.txt',['FinKore browser illustration',run.text,run.boundary,references(run.related)].join('\n\n')),
  step:value=>step(value),answer:assess,next:()=>step(path[(path.indexOf(paper)+1)%path.length],true),
  restart:()=>step(path[0],true),challenge:()=>ai.start([paper],'Challenge a claim','Current claim'),
  filter(value){ filter=value; search() },
  clearSearch(){ filter='all'; get('#paper-search').value=''; search(); get('#paper-search').focus() },
  visible(){ visible.forEach(id=>selected.add(id)); selection() },
  clear(){ selected.clear(); selection(); button('visible').focus() },
  two:()=>compare([...selected],true),selected:()=>askList([...selected]),all:()=>askList(ids),
  citations:()=>save('citations.txt',references([...selected])),
  reading:()=>reading(ai.selection()),table:()=>reading(selected),tableLens,
  tableAsk:()=>askList(tableList),tableCite:()=>save('citations.txt',references(tableList)),
  tableCSV:()=>save('evidence.csv',evidenceCSV(tableList))
}
root.addEventListener('click',event=>{
  const b=event.target.closest('button[data-do]')
  if(b) actions[b.dataset.do](b.dataset.value)
})
ai.refresh()
search()
selection()
root.classList.add('ready')

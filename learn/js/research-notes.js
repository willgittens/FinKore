// SPDX-License-Identifier: MPL-2.0
import {notes, art, presets, walks} from './research-edition.js'
import {ids, gallery, work, lenses, bridge, route, provenance, action, choices, picture, drawing, side, credit, sourceLink, readNote, perspectives, number, exercise} from './research-view.js'
import {journal, retry, pathRun} from './research-experiments.js'
import {promptEditor, references, csv} from './research-prompts.js'

const root=document.querySelector('.rn')
const get=s=>root.querySelector(s)
const button=k=>get(`[data-do="${k}"]`)
const dialog=get('dialog')
const body=get('#rn-content')
function mark(key,value) {
  for(const b of root.querySelectorAll(`[data-do="${key}"]`)) b.setAttribute('aria-pressed',String(b.dataset.value===value))
}
function save(name,value) {
  const link=document.createElement('a')
  link.download=name
  link.href=URL.createObjectURL(new Blob([value],{type:name.endsWith('.csv')?'text/csv;charset=utf-8':'text/plain;charset=utf-8'}))
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
function show(title,html) {
  get('#rn-title').textContent=title
  body.innerHTML=html
  if(!dialog.open) dialog.showModal()
  button('close').focus({preventScroll:true})
  dialog.scrollTop=0
}
function close() {
  dialog.close()
  body.replaceChildren()
}
dialog.oncancel=e=>{e.preventDefault();close()}
dialog.onclick=e=>{
  if(e.target!==dialog) return
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) close()
}
function jump(selector) {
  close()
  get(selector).focus({preventScroll:true})
  get(selector).scrollIntoView()
}

// Keep original fragment URLs and the browser's own history. Direct links
// to findings also reveal their source details.
function reveal() {
  const target=document.getElementById(location.hash.slice(1))
  const finding=target?.closest('.research-finding')
  if(!finding) return
  finding.querySelector('details').open=true
  finding.tabIndex=-1
  finding.focus({preventScroll:true})
  finding.scrollIntoView()
}
window.addEventListener('hashchange',reveal)
// Reload can restore a stale scroll offset from previously expanded findings.
window.addEventListener('pageshow',()=>requestAnimationFrame(reveal))

let pair=[...presets[0].pair],lens='source'
let claim='duplicate',answer=''
let scenario='Duplicate',amount='7.01',path='Audit'
const pathOptions=Object.fromEntries(Object.entries(walks).map(([k,w])=>[k,w.choices[0]]))
let filter='All',visible=ids
function current() {
  const n=notes[claim]
  const assessment=answer?` Reader selected ${answer}. Editorial assessment — ${n.answer}. ${n.why}`:''
  const context=`${pair.map(id=>notes[id].label).join(' / ')} · ${lenses[lens]}. ${bridge(pair)}`
  const ledger=journal(scenario)
  const payment=retry(amount,get('#rn-policy').value)
  const walk=pathRun(path,pathOptions[path])
  return {
    'Journal entries':{...ledger,target:ledger.why},
    'Payment retry':{...payment,target:payment.title+' '+payment.why},
    'Reading path':{...walk,target:walk.why},
    Comparison:{list:pair,text:context,target:bridge(pair)},
    'Claim under review':{list:[claim],text:`Editorial exercise about ${n.label} — “${n.claim}”${assessment} Assess this claim independently.`,target:n.claim}
  }
}
const ai=promptEditor({root,get,show,save,current,selectionChanged})
// Announce an action once, without re-reading every cell or the initial examples.
function announce(message) {
  if(root.classList.contains('ready')) get('#rn-live').textContent=message
}
const summary=run=>run.values.map(([label,value])=>label+' '+value).join('. ')+'. '+run.why
const numbers=values=>`<div class="numbers">${values.map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>`
function renderJournal() {
  const run=current()['Journal entries']
  mark('journal',scenario)
  if(get('#rn-ledger-art button').dataset.value!==run.art) get('#rn-ledger-art').innerHTML=drawing(run.art)
  get('#rn-journal').innerHTML=`<table aria-label="Illustrative journal · ${scenario}">
    <thead><tr><th scope="col">Transfer</th><th scope="col">Debit</th><th scope="col">Credit</th></tr></thead>
    <tbody>${run.entries.map(e=>`<tr><th scope="row">${e.label}</th><td><span class="sr">${e.debit.party} </span>${e.debit.value}</td><td><span class="sr">${e.credit.party} </span>${e.credit.value}</td></tr>`).join('')}</tbody>
    <tfoot><tr><th scope="row">Totals</th><td>${run.debits}</td><td>${run.credits}</td></tr></tfoot></table>
    ${numbers(run.values)}<p>${run.why}</p>`
  announce(`Debits ${run.debits}. Credits ${run.credits}. ${summary(run)}`)
  ai.refresh()
}
function renderRetry() {
  const run=current()['Payment retry']
  get('#rn-price').textContent='€'+amount
  mark('retry',amount)
  get('#rn-result').innerHTML=`<h3>${run.title}</h3><p>${run.why}</p>`
  announce(run.title+' '+run.why)
  ai.refresh()
}
get('#rn-policy').onchange=renderRetry
function walkResult() {
  const run=current()['Reading path']
  mark('walk',pathOptions[path])
  get('#rn-run').innerHTML=numbers(run.values)+`<p>${run.why}</p>`
  announce(summary(run))
  ai.refresh()
}
function choosePath(value,move=true) {
  path=value
  const w=walks[path]
  mark('path',path)
  for(const b of get('.paths').querySelectorAll('[data-do="path"]')) b.textContent=b.dataset.value===path?'Selected ↓':'Try it ↓'
  get('#rn-walk').innerHTML=`<small>${path} / Try it</small><h3>${w.title}</h3><p>${w.intro}</p>
    <div class="tabs">${choices('walk',w.choices,pathOptions[path])}</div>`
  walkResult()
  if(move) jump('#walk')
}
function follow(id) {
  if(id==='duplicate') jump('#ledger')
  else if(['retry','display'].includes(id)) jump('#again')
  else choosePath(notes[id].topic)
}
function compare(list,move=false) {
  pair=[...list]
  const preset=route(pair)
  get('#duo h2').innerHTML=preset?.headline||'Two notes. <em>What connects them?</em>'
  mark('preset',preset?.label)
  mark('lens',lens)
  get('.twins').querySelectorAll('article').forEach((col,i)=>{
    col.querySelector('select').value=pair[i]
    col.querySelector('.column').innerHTML=side(pair[i],lens)
  })
  get('#rn-origin').textContent=provenance(pair).warning?'One paper · Two passages':'Two papers · Check their assumptions'
  get('#rn-bridge').textContent=bridge(pair)
  ai.refresh()
  if(move) jump('#duo')
}
get('.twins').onchange=({target:t})=>{
  const i=t.id==='rn-side-0'?0:1
  if(pair[i]!==t.value) compare(pair[1-i]===t.value?[...pair].reverse():pair.with(i,t.value))
}

function step(id,focus=false) {
  claim=id
  answer=''
  get('#rn-step').textContent=`Challenge the reading · Exercise ${number(ids.indexOf(id)+1)} of ${number(ids.length)}`
  get('#rn-claim').innerHTML=exercise(id)
  mark('step',id)
  ai.refresh()
  if(focus) get('#challenge [aria-pressed="true"]').focus()
  announce(notes[id].claim)
}
function assess(value) {
  answer=value
  mark('answer',value)
  const n=notes[claim]
  get('#rn-feedback').innerHTML=`<p><b>${answer===n.answer?'That’s right.':'You chose '+answer+'.'} Editorial assessment — ${n.answer}.</b> ${n.why}</p>`
  ai.refresh()
}

let position=0
function illustrate(index) {
  position=(index+gallery.length)%gallery.length
  const key=gallery[position]
  const a=art[key]
  const nav=document.activeElement.dataset.do
  show(`Illustrated note ${position+1} / ${gallery.length}`,`<div class="gallery">${picture(key,true)}
    <h3>${a.title}</h3><p>${a.caption}</p><div class="row">${action('prev','← Previous') }${readNote(a.note) }${action('nextArt','Next →')}</div></div>`)
  if(['prev','nextArt'].includes(nav)) button(nav).focus({preventScroll:true})
}
dialog.onkeydown=e=>{
  if(!get('.gallery') || !['ArrowLeft','ArrowRight'].includes(e.key)) return
  e.preventDefault()
  illustrate(position+(e.key==='ArrowRight'?1:-1))
}
function note(id) {
  const n=notes[id],w=work(id)
  show('Research Notes / '+n.topic,`<div class="note"><div class="columns"><h2>${n.q}</h2>${picture(n.art)}</div>
    <p class="intro">${n.story}</p><div class="citation"><small>Original publication</small><h3>${sourceLink(id,w.title)}</h3>
    <p>${w.authors} · ${w.by.split(' · ').at(-1)} · DOI ${w.doi}</p>${sourceLink(id,n.loc)}</div>
    ${perspectives(id)}
    <p class="credit">Editorial reading of the indicated passage. The example is hypothetical.
    ${n.record?`<a href="#${n.record}" data-record>Preliminary finding · ${n.record.toUpperCase()} ↓</a>`:''}</p>
    <div class="links">${action('solo','Ask your AI ↗',id,'pill') }${action('counter','Find a counterexample →',id) }
    ${action('try','Try the example ↓',id) }${readNote(ids[(ids.indexOf(id)+1)%ids.length],'Read next →')}</div></div>`)
}
let table=[],pairTable=false
function matrix(list,comparison=false) {
  table=[...list]
  pairTable=comparison
  const {count,warning}=provenance(list)
  show('Reading table / '+count,`<h2>Read <em>across notes.</em></h2>
    ${warning?`<p class="notice">${warning}</p>`:''}
    <div class="tabs">${choices('tableLens',Object.keys(lenses),'source',Object.values(lenses))}</div>
    <div id="rn-table" aria-live="polite"></div><div class="links">${action('map','Ask your AI ↗','','pill') }
    ${action('tableCSV','Evidence CSV ↓') }${action('tableRefs','References ↓')}</div>`)
  tableLens(comparison?lens:'source')
}
function tableLens(k) {
  mark('tableLens',k)
  get('#rn-table').innerHTML=table.map((id,i)=>`<article><div><h3>${i+1}. ${notes[id].q}</h3>${credit(id)}${sourceLink(id)}</div><p>${notes[id][k]}</p></article>`).join('')
}
function selectionChanged(list) {
  for(const t of get('#rn-items').querySelectorAll('input')) t.checked=list.includes(t.value)
  const hidden=list.filter(id=>!visible.includes(id))
  get('#rn-hidden').textContent=hidden.length?'Selected outside this filter — '+hidden.map(id=>notes[id].label).join(', '):''
  get('#rn-found').textContent=`${visible.length?' '+visible.length+' shown':'No matches'} / ${list.length} selected`
  button('compareSelected').hidden=list.length!==2
  for(const b of root.querySelectorAll('[data-do="reading"],[data-do="selected"],[data-do="clear"]')) b.disabled=!list.length
}
function search() {
  const term=get('#rn-query').value.toLowerCase().trim()
  visible=ids.filter(id=>{
    const n=notes[id],w=work(id)
    const haystack=[id,n.label,n.topic,n.q,n.loc,n.story,n.source,n.reading,n.limit,n.test,n.claim,n.record,...Object.values(w)].join(' ').toLowerCase()
    return (filter==='All'||n.topic===filter) && (haystack.includes(term)||n.url.toLowerCase()===term)
  })
  for(const row of get('#rn-items').children) row.hidden=!visible.includes(row.dataset.id)
  button('clearSearch').hidden=!term&&filter==='All'
  button('visible').disabled=!visible.length
  mark('filter',filter)
  selectionChanged(ai.selection())
}
get('#rn-query').oninput=search
get('#rn-items').onchange=({target:t})=>ai.toggle(t.value,t.checked)

const attach=(context,task)=>ai.start(current()[context].list,task,context)
const actions={
  ...ai.actions,close,note,
  gallery:key=>illustrate(gallery.indexOf(key)),prev:()=>illustrate(position-1),nextArt:()=>illustrate(position+1),
  margin(){
    const part=get('#rn-margin details[open]')?.dataset.field
    ai.start(['duplicate'],{reading:'Challenge our reading',limit:'Find missing evidence'}[part]||'Explain the note')
  },
  solo:id=>ai.start([id],'Explain the note'),
  counter:id=>ai.start([id],'Challenge our reading','No case','Find a counterexample'),try:follow,
  journal(value){ scenario=value; renderJournal() },
  retry(value){ amount=value; renderRetry() },
  journalAsk:()=>attach('Journal entries','Challenge our reading'),trace:()=>attach('Payment retry','Trace the example'),
  saveCase(context){
    const {text,list}=current()[context]
    save('case.txt',['FinKore illustration · '+context,text,references(list)].join('\n\n'))
  },
  preset:value=>compare(presets.find(p=>p.label===value).pair),swap:()=>compare([...pair].reverse()),
  lens(value){ lens=value; compare(pair) },
  matrix:()=>matrix(pair,true),both:()=>attach('Comparison','Compare notes'),
  path:value=>choosePath(value),walk(value){ pathOptions[path]=value; walkResult() },
  related:()=>compare(walks[path].pair,true),design:()=>attach('Reading path','Design a test'),
  step:id=>step(id),answer:assess,next:()=>step(ids[(ids.indexOf(claim)+1)%ids.length],true),
  restart:()=>step(ids[0],true),challenge:()=>attach('Claim under review','Challenge our reading'),
  filter(value){ filter=value; search() },
  clearSearch(){ filter='All'; get('#rn-query').value=''; search(); get('#rn-query').focus() },
  visible:()=>ai.select([...ai.selection(),...visible]),clear:()=>ai.select([]),
  compareSelected:()=>compare(ai.selection(),true),
  selected:()=>ai.start(ai.selection(),ai.selection().length>1?'Compare notes':'Explain the note'),
  reading:()=>matrix(ai.selection()),tableLens,map:()=>ai.start(table,'Map the evidence',pairTable?'Comparison':'No case'),
  tableRefs:()=>save('references.txt',references(table)),tableCSV:()=>save('evidence.csv',csv(table))
}
root.addEventListener('click',event=>{
  if(event.target.closest('[data-record]')) {
    dialog.close()
    setTimeout(reveal,0)
    return
  }
  const b=event.target.closest('button[data-do]')
  if(b) actions[b.dataset.do](b.dataset.value)
})
renderJournal()
renderRetry()
choosePath(path,false)
step(claim)
ai.select(pair)
search()
root.classList.add('ready')

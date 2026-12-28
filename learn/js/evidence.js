// SPDX-License-Identifier: MPL-2.0
// Enhance the public notes in place. Selections and drafts live only in this tab.
import {action,escape as esc,letter} from './article-collection.js'
import {study,recovery,opening,methods,phases,stops,snapshot,findings,modes,options,defaults,
  normalize,filterRecords,toggle,provenance,suggested,experiment,illustrate,allocationId,compose} from './evidence-prompts.js'

const root = document.querySelector('.research')
const one = (selector,base=root)=>base.querySelector(selector)
const all = (selector,base=root)=>[...base.querySelectorAll(selector)]
const field = key=>one('[name="'+key+'"]')
const press = (button,on)=>button.setAttribute('aria-pressed',String(on))
const editor = one('#editor'), chooser = one('#chooser'), detail = one('#detail')
const draft = one('#draft')
const sourceIndex = one('.source-index')
const records = all('[data-record]').map(node=>{
  const {record:id,kind,origins} = node.dataset
  const text = selector=>one(selector,node).textContent
  const urls = all('a',node).map(a=>new URL(a.getAttribute('href'),'https://finkore.dev/').href)
  const cite=text('.citation').replace(' · '+id+' · ',' · ')
  return {node,id,kind,origins:JSON.parse(origins),urls,by:text('.by'),cite,
    title:text('h3'),fact:text('.fact'),reading:text('.reading'),limit:text('.limit'),nature:text('.nature'),
    search:normalize([id,kind,...all('.citation,.by,h3,dd,.references',node).map(n=>n.textContent),...urls].join(' '))}
})
const byId = new Map(records.map(r=>[r.id,r]))
const resolve = ids=>ids.map(id=>byId.get(id)).filter(Boolean)
const openingRows = resolve(opening)
const initial = ()=>openingRows.length?openingRows.slice():records.slice(0,1)
let pending=[], current, kind='', limit=20, choiceLimit=20, stop=1, phase=0
const ask={rows:initial(),config:{...defaults,mode:initial().length>1?1:0}}
const review={rows:[],config:{...defaults,mode:9,output:0}}
let active=ask
const drafts=new Map(), questions=new Map()
const launch=dialog=>{
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
}
function edit(work) {
  active=work
  sync()
  launch(editor)
}
function setMode(mode) {
  Object.assign(ask.config,{mode,output:({1:1,3:2,6:4,8:3})[mode]??0,scenario:false,cents:null})
}
function selectRows(work,next) {
  work.rows=next
  const c=work.config
  if(next.length<2 && c.mode===1)setMode(0)
  if(c.finding && !next.some(r=>r.id===c.finding.ids[0])) {
    c.finding=null
    c.claim=''
  }
  if(!experiment(next,c) || (c.scenario && !c.cents && ![study,recovery].every(id=>next.some(r=>r.id===id)))) {
    c.scenario=false
    c.cents=null
  }
  sync()
}
function challenge(finding,rows) {
  Object.assign(review.config,{finding,claim:finding?.claim??''})
  selectRows(review,rows)
}
function chooseCase(index) {
  const finding=findings[index]
  challenge(finding,resolve(finding.ids))
}
function contestSelection() {
  const finding=findings.find(f=>ask.rows.some(r=>r.id===f.ids[0]))
  challenge(finding??null,ask.rows.slice())
  edit(review)
}

// Keys are based on the inputs that affect the prompt. Hidden lab controls
// and the other workspace must never change the identity of this draft.
function prepare(work) {
  const {config:c,rows}=work
  c.stop=stop
  c.phase=phase
  const context=c.scenario?experiment(rows,c):''
  const identity=rows.map(r=>[r.id,r.clip])
  work.questionKey=JSON.stringify([identity,c.mode,c.claim,c.finding?.name,c.method,context])
  c.question=questions.get(work.questionKey)??suggested(rows,c)
  work.key=JSON.stringify([work.questionKey,c.question,c.language,c.output,c.audience,c.depth,
    c.material,c.links,c.core,c.gaps,c.fiction,c.follow])
  work.text=drafts.get(work.key)??compose(rows,c)
}
function sources(base,{rows}) {
  one('.sources',base).innerHTML=rows.map((r,i)=>`<div><span>${letter(i)}</span>
    <button data-inspect="${r.id}">${esc(r.by)} · ${esc(r.title)}</button>
    ${r.clip?`<small>${esc(r.nature)} · “${esc(r.clip)}” ${action('Full note',`data-full="${r.id}"`)}</small>`:''}</div>`).join('')
  one('.origins',base).textContent=rows.length?provenance(rows):'Choose sources or restore the opening selection.'
}
function updateButtons(work) {
  const base=work===ask?one('#ask'):one('#challenge')
  const disabled=!work.text.trim()
  if(base) {
    one('[data-copy]',base).disabled=disabled
    one('[role=status]',base).textContent=''
  }
  if(work!==active)return
  const words=work.text.trim().match(/\S+/gu)?.length??0
  one('#words').textContent=`${drafts.has(work.key)?'Edited':'Generated'} · ${words} words`
  for(const button of all('[data-copy],[data-save]',editor))button.disabled=disabled
  one('[role=status]',editor).textContent=''
}
function sync() {
  for(const work of [ask,review]){
    prepare(work)
    updateButtons(work)
  }
  sources(one('#ask'),ask)
  const analysis=ask.config
  one('#suggestion').textContent=analysis.question||suggested(ask.rows,analysis)
  one('#task').textContent=ask.rows.length?modes[analysis.mode][1]:'Choose one to four sources to begin.'
  one('#settings').textContent=[options.language[analysis.language],options.output[analysis.output],
    drafts.has(ask.key)?'Edited prompt':'Paste into your own AI assistant'].join(' · ')
  all('[data-mode]').forEach(b=>press(b,Number(b.dataset.mode)===analysis.mode))
  one('[data-mode="1"]').disabled=ask.rows.length<2
  for(const button of all('[data-add]')){
    const chosen=ask.rows.some(r=>r.id===button.dataset.add)
    button.textContent=chosen?'Remove from prompt −':'Include in prompt +'
    press(button,chosen)
  }
  if(one('#challenge')) {
    const {finding,claim,method}=review.config
    sources(one('#challenge'),review)
    all('[data-case]').forEach(b=>press(b,findings[b.dataset.case]===finding))
    press(one('[data-own]'),!finding)
    one('#claim').textContent=claim||'Enter your own claim.'
    one('#scope').textContent=finding?.scope??'Reader claim. Define the scope in your own words.'
    one('#doubt').textContent=finding?.doubt??'What other explanation fits these sources?'
    one('#check').textContent=finding?.check??'Identify an observation that would change your assessment.'
    field('strategy').value=method
    all('.instruction').forEach(p=>p.textContent=methods[method][1])
  }
  const {config:c,rows}=active, contest=active===review
  sources(editor,active)
  for(const control of all('[name]',editor)) {
    if(control.type==='checkbox')control.checked=c[control.name]
    else if(control!==document.activeElement||control.tagName==='SELECT')control.value=c[control.name]
  }
  field('mode').options[1].disabled=ask.rows.length<2
  field('scenario').parentElement.hidden=!experiment(rows,c)
  one('#scenario').textContent=c.scenario?experiment(rows,c):''
  one('#contest').hidden=!contest
  one('#context').textContent=c.finding?`FinKore editorial reading · ${c.finding.scope} ${c.finding.doubt} ${c.finding.check}`:'Your claim. State the scope and assumptions you want examined.'
  one('#editor-title').innerHTML=contest?'Review the <span>claim.</span>':'Build your <span>prompt.</span>'
  one('.rubric',editor).textContent=contest?'Challenge our findings':'Ask your AI'
  one('#count').textContent=`Sources · ${rows.length} / 4`
  one('[data-copy]',editor).textContent=contest?'Copy challenge':'Copy prompt'
  draft.disabled=!rows.length||(contest&&!c.claim.trim())
  draft.placeholder=rows.length?'Enter a claim to create a challenge.':'Choose at least one source.'
  draft.value=active.text
}

function lab() {
  if(!one('#test'))return
  const state=snapshot(stop,phase)
  all('[data-stop]').forEach(b=>press(b,Number(b.dataset.stop)===stop))
  all('[data-phase]').forEach(b=>press(b,Number(b.dataset.phase)===phase))
  all('.matrix table').forEach((table,i)=>{
    table.hidden=phase!==i
    all('tbody tr',table).forEach((row,j)=>row.setAttribute('aria-current',String(j===stop)))
  })
  one('#stop-name').textContent='Saved state · Original response 90'
  one('#result').setAttribute('aria-label',stops[stop]+' / '+phases[phase])
  one('#result').innerHTML=`<div><h3>${state.headline}</h3><p>${state.description}</p></div>
    <div class="numbers">${[['Amount moved',state.amount],['Posting rows',state.rows],['Status',state.status]].map(([label,value])=>
      `<div>${label}<b>${value}</b></div>`).join('')}</div>`
  one('#answer').textContent=''
  all('[data-answer]').forEach(b=>press(b,false))
}
function answer(button) {
  const moved=stop>0||phase>0
  const observation=moved?'The balances already reflect R$7.':'The instruction is saved, but neither balance has changed yet.'
  const advice=button.dataset.answer==='0'?
    'A new order could move another R$7 if both orders complete. The study never submitted that second order.':
    'Match the journal to the balances and posting rows. Recovery follows the original instruction.'
  one('#answer').textContent=observation+' '+advice
  all('[data-answer]').forEach(b=>press(b,b===button))
}
function divide() {
  const split=illustrate(one('#amount').value)
  one('[data-split]').disabled=!split
  const output=one('#division')
  if(!split){
    output.textContent='Enter a whole number from 1 to 10,000.'
    if(ask.config.cents){ask.config.scenario=false;ask.config.cents=null;sync()}
    return
  }
  const {first,largest,total,left}=split
  output.innerHTML=`<table><thead><tr><th>Policy</th><th>A</th><th>B</th><th>Total</th></tr></thead>
    <tbody>${[['First in order',first],['Largest fraction',largest]].map(([label,[a,b]])=>
      `<tr><th>${label}</th><td>${a}¢</td><td>${b}¢</td><td>${total}¢</td></tr>`).join('')}</tbody></table>
    <p>${!left?'There is no cent left over.':first[0]===largest[0]?'A comes first and has the larger remainder. Both policies give A the extra cent.':'A comes first, but B has the larger remainder. The last cent changes hands. The total stays the same.'}</p>`
  if(ask.config.cents){ask.config.cents=total;sync()}
}
const gallery=one('#gallery')
const pictures=all('[data-figure]')
let picture=0
function enlarge(index) {
  picture=(index+pictures.length)%pictures.length
  const b=pictures[picture], img=one('img',b.closest('.stops > div')??b)
  one('img',gallery).src=img.src
  one('img',gallery).alt=img.alt
  one('#gallery-title').textContent=`Illustrated field notes / ${picture+1} of ${pictures.length}`
  one('h3',gallery).textContent=img.alt
  one('h3 + p',gallery).textContent=b.dataset.caption
  if(!gallery.open)launch(gallery)
}
gallery.onkeydown=e=>{
  if(['ArrowRight','ArrowLeft'].includes(e.key)) {
    e.preventDefault()
    enlarge(picture+(e.key==='ArrowRight'?1:-1))
  }
}
function goTo(id) {
  const target=document.getElementById(id)
  target.tabIndex=-1
  target.focus({preventScroll:true})
  if(location.hash!=='#'+id)location.hash=id
  else target.scrollIntoView()
}
function showNote(r,focus) {
  current=r
  for(const record of records) record.node.hidden=record!==r
  if(r) r.node.open=true
  one('#empty').hidden=Boolean(r)
  all('[data-focus]').forEach(b=>press(b,b.dataset.focus===r?.id))
  if(focus && r) {
    one('h3',r.node).focus({preventScroll:true})
    r.node.scrollIntoView({block:'start'})
  }
}
function revealCurrentSource() {
  if(!sourceIndex.open)return
  const list=one('#list')
  const item=one('[aria-pressed=true]',list)
  if(item)list.scrollTop=item.offsetTop-list.firstElementChild.offsetTop
}
function browse(reset=true) {
  const term=one('#query').value
  const matches=filterRecords(records,term,kind)
  if(reset) limit=20
  const list=one('#list')
  const scroll=reset?0:list.scrollTop
  all('[data-filter]').forEach(b=>press(b,b.dataset.filter===kind))
  one('#tally').textContent=`${matches.length} of ${records.length} records`
  list.innerHTML=matches.slice(0,limit).map(r=>`<button data-focus="${r.id}"><small>${esc(r.by)} · ${r.id}</small>${esc(r.title)}</button>`).join('')+
    (matches.length>limit?action('Show more','data-more'):'')
  showNote(matches.slice(0,limit).includes(current)?current:matches[0])
  list.scrollTop=scroll
  if(!reset)revealCurrentSource()
}
function deepLink() {
  const target=document.getElementById(location.hash.slice(1))
  if(target?.closest('#preview')){
    edit(review)
    draft.focus()
  }
  const r=byId.get(target?.dataset.record)
  if(r) {
    if(!filterRecords([r],one('#query').value,kind).length)one('#query').value=kind=''
    current=r
    limit=20+records.indexOf(r)
    browse(false)
    showNote(r,true)
  }
  if(target?.closest('.directory')) {
    one('.directory').open=true
    target.scrollIntoView()
  }
}
function choices(restore) {
  const box=one('#choices'), scroll=box.scrollTop
  const matches=filterRecords(records,one('input',chooser).value,field('kind').selectedIndex?field('kind').selectedOptions[0].textContent:'')
  one('#order').innerHTML=pending.map((r,i)=>`<div>
    <strong>${letter(i)} · ${esc(r.title)}${r.clip?` · ${esc(r.nature)} “${esc(r.clip)}”`:''}</strong>
    ${i?action('↑',`data-up="${r.id}" aria-label="Move source ${letter(i)} up"`):''}
    ${i+1<pending.length?action('↓',`data-down="${r.id}" aria-label="Move source ${letter(i)} down"`):''}
    ${action('Remove',`data-remove="${r.id}" aria-label="Remove source ${letter(i)}"`)}</div>`).join('')
  one('.origins',chooser).textContent=`${matches.length} matches. ${pending.length} of 4 selected. `+
    (pending.length===4?'Remove a source before adding another. ':'')+provenance(pending)
  box.innerHTML=matches.slice(0,choiceLimit).map(r=>{
    const i=pending.findIndex(x=>x.id===r.id)
    return `<button data-pick="${r.id}" aria-pressed="${i>=0}" >
      <span>${i<0?'+':letter(i)}</span><strong>${esc(r.title)}<small>${esc(r.by)} · ${r.kind} · ${r.id}</small></strong></button>`
  }).join('')+(matches.length>choiceLimit?action('More records','data-extend'):'')
  box.scrollTop=scroll
  one('[data-apply]').textContent=pending.length?`Apply ${pending.length} record${pending.length===1?'':'s'}`:'Apply empty selection'
  if(restore) (one(restore,chooser)??one('[data-apply]')).focus()
}
function clipText(note,value) {
  const box=one('.clip',note)
  box.hidden=!value.trim()
  one('p',box).textContent=value.trim()
  if(!box.hidden)one('.snippet',note).open=true
}
document.addEventListener('selectionchange',()=>{
  const selection=window.getSelection()
  if(!selection.rangeCount||selection.isCollapsed)return
  const fact=selection.anchorNode?.parentElement?.closest('.research .fact')
  if(fact && fact.contains(selection.focusNode))clipText(fact.closest('.note'),selection.toString())
})
root.addEventListener('toggle',event=>{
  const panel=event.target
  if(!panel.matches('.snippet[open]'))return
  const t=one('textarea',panel)
  t.value=one('.fact',panel.closest('.note')).textContent
  // Keep the native keyboard caret while rejecting edits to the source.
  t.readOnly=false
  t.setAttribute('aria-readonly','true')
  t.onbeforeinput=e=>e.preventDefault()
  t.oninput=()=>{t.value=one('.fact',panel.closest('.note')).textContent}
},true)
root.addEventListener('select',e=>{
  const t=e.target
  if(t.matches('.snippet textarea')&&t.selectionEnd>t.selectionStart)
    clipText(t.closest('.note'),t.value.slice(t.selectionStart,t.selectionEnd))
})
async function copy(button,work) {
  if(!work.text.trim())return
  const status=one('[role=status]',button.closest('dialog,section'))
  try {
    await navigator.clipboard.writeText(work.text)
    status.textContent='Copied. Paste into your preferred AI assistant.'
  } catch {
    edit(work)
    draft.focus()
    draft.select()
    one('[role=status]',editor).textContent='Clipboard unavailable. Copy the selected text manually.'
  }
}
function save() {
  if(!active.text.trim())return
  const a=document.createElement('a')
  a.download='FinKore-'+(active===review?'challenge':'prompt')+'.txt'
  a.href=URL.createObjectURL(new Blob([active.text],{type:'text/plain;charset=utf-8'}))
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}

one('#query').oninput=()=>browse()
chooser.oninput=()=>{choiceLimit=20;one('#choices').scrollTop=0;choices()}
if(one('#amount'))one('#amount').oninput=divide
if(field('strategy'))field('strategy').onchange=e=>{
  review.config.method=Number(e.target.value)
  sync()
}
editor.oninput=event=>{
  const t=event.target, key=t.name, c=active.config
  if(t===draft) {
    drafts.set(active.key,t.value)
    active.text=t.value
    updateButtons(active)
    return
  }
  if(!key)return
  if(key==='mode') {
    if(t.value==='9')return contestSelection()
    active=ask
    setMode(Number(t.value))
  } else if(key==='claim') {
    c.claim=t.value
    c.finding=null
  } else if(key==='question')questions.set(active.questionKey,t.value)
  else c[key]=t.type==='checkbox'?t.checked:Number(t.value)
  sync()
}

root.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#source-"]')
  if(link) {
    link.closest('dialog')?.close()
    if(location.hash===link.hash)deepLink()
    return
  }
  const b=event.target.closest('button')
  if(!b)return
  const d=b.dataset, modal=b.closest('dialog')
  const work=modal===editor?active:b.closest('#challenge')?review:ask
  if(b.matches('.close,.cancel'))return modal.close()
  if(d.open) {
    if(d.open==='allocation')divide()
    launch(one('#'+d.open))
  }
  if(d.cents){one('#amount').value=d.cents;divide()}
  if(d.unit) {
    all('[data-unit]').forEach(n=>press(n,n===b))
    all('[data-view]').forEach(n=>n.hidden=n.dataset.view!==d.unit)
  }
  if(d.figure)enlarge(pictures.indexOf(b))
  if(d.step)enlarge(picture+Number(d.step))
  if('explore' in d) {
    gallery.close()
    const {section,figure}=pictures[picture].dataset
    if(section==='test'&&figure!=='0'){
      stop=Number(figure)-1
      lab()
      sync()
    }
    goTo(section)
    if(section==='test'&&figure!=='0')one('[data-stop="'+stop+'"]').focus()
  }
  if('stop' in d || 'phase' in d) {
    if('stop' in d)stop=Number(d.stop)
    else phase=Number(d.phase)
    lab()
    sync()
  }
  if(d.answer)answer(b)
  if('design' in d||'split' in d) {
    const split='split' in d
    modal?.close()
    setMode(3)
    Object.assign(ask.config,{scenario:true,cents:split?Number(one('#amount').value):null,audience:1})
    selectRows(ask,resolve(split?[allocationId]:[study,recovery]))
    edit(ask)
  }
  if(d.inspect) {
    const r=byId.get(d.inspect)
    const note=one('.note',r.node).cloneNode(true)
    all('button,.snippet,.note-status',note).forEach(n=>n.remove())
    one('#detail-note').replaceChildren(note)
    launch(detail)
  }
  if(d.case)chooseCase(Number(d.case))
  if(d.jump){
    modal?.close()
    chooseCase(Number(d.jump))
    goTo('challenge')
  }
  if('launch' in d)edit(review)
  if('own' in d){
    challenge(null,ask.rows.slice())
    edit(review)
    field('claim').focus()
  }
  if(d.reading) {
    const r=byId.get(d.reading)
    challenge({ids:[r.id],name:'Reading of '+r.id,claim:r.reading,scope:r.limit,
      doubt:'Could the record support a different reading?',check:'Compare the inference with the source in its stated scope.'},[r])
    edit(review)
  }
  if('mode' in d) {
    if(d.mode==='9')return contestSelection()
    setMode(Number(d.mode))
    sync()
  }
  if('edit' in d)edit(ask)
  if('draft' in d){draft.focus();one('#preview').scrollIntoView()}
  if('choose' in d) {
    active=work
    pending=work.rows.slice()
    one('input',chooser).value=''
    field('kind').selectedIndex=0
    choiceLimit=20
    choices()
    launch(chooser)
    one('#choices').scrollTop=0
  }
  if('extend' in d) {
    choiceLimit+=20
    choices()
    one('#choices').children[choiceLimit-20]?.focus()
  }
  if(d.pick||d.remove) {
    const id=d.pick||d.remove
    const next=toggle(pending,active.rows.find(r=>r.id===id)??byId.get(id))
    if(next===pending){
      one('.origins',chooser).textContent='Four sources selected. Remove a source first. '+provenance(pending)
      return
    }
    pending=next
    choices(`[data-pick="${id}"]`)
  }
  if(d.up||d.down) {
    const id=d.up||d.down, i=pending.findIndex(r=>r.id===id)
    pending.splice(i+(d.up?-1:1),0,...pending.splice(i,1))
    choices(`[data-remove="${id}"]`)
  }
  if('opening' in d || 'clear' in d) {
    pending='opening' in d?initial():[]
    one('input',chooser).value=''
    field('kind').selectedIndex=0
    choices()
  }
  if('apply' in d) {
    chooser.close()
    selectRows(active,pending)
  }
  const note=b.closest('.note'), record=byId.get(b.closest('[data-record]')?.dataset.record)
  if(d.add) {
    const next=toggle(ask.rows,record)
    one('.note-status',note).textContent=next===ask.rows?'Four sources selected. Remove a source first.':`${next.length} selected.`
    selectRows(ask,next)
  }
  if('first' in d)clipText(note,record.fact.match(/^.*?[.!?](?=\s|$)/u)?.[0]??record.fact)
  if('include' in d||'clip' in d){
    const clip=one('.clip p',note).textContent
    if(!clip||!record.fact.includes(clip))return
    const item={...record,clip}
    if('clip' in d){
      setMode(0)
      selectRows(ask,[item])
      edit(ask)
    }else{
      const next=ask.rows.some(r=>r.id===record.id)?ask.rows.map(r=>r.id===record.id?item:r):toggle(ask.rows,item)
      one('.note-status',note).textContent=next===ask.rows?'Four sources selected. Remove a source first.':'Excerpt included.'
      selectRows(ask,next)
    }
  }
  if(d.single){
    setMode(0)
    selectRows(ask,[record])
    edit(ask)
  }
  if(d.full){
    clipText(one('.note',byId.get(d.full).node),'')
    selectRows(work,work.rows.map(r=>r.id===d.full?byId.get(d.full):r))
  }
  if('restoreQuestion' in d){questions.delete(active.questionKey);sync()}
  if('copy' in d)copy(b,work)
  if('save' in d)save()
  if('reset' in d){drafts.delete(active.key);sync()}
  if('filter' in d || 'clean' in d) {
    kind=d.filter||''
    if('clean' in d)one('#query').value=''
    browse()
  }
  if('more' in d){limit+=20;browse(false);one('#list').children[limit-20]?.focus()}
  if(d.focus) {
    history.pushState(null,'','#source-'+d.focus)
    showNote(byId.get(d.focus),true)
  }
  if('index' in d){
    sourceIndex.open=true
    const item=one('#list [aria-pressed=true]')
    item.focus()
    item.scrollIntoView({block:'center'})
  }
})

window.addEventListener('hashchange',deepLink)
all('[data-figure],[data-stop]').forEach(b=>b.disabled=false)
if(one('[data-case]'))chooseCase(Number(one('[data-case]').dataset.case))
lab()
browse()
sync()
// Without scripts the disclosure contains the full catalog. With scripts the
// selected note stays readable independently of the collapsible search index.
sourceIndex.after(one('#records'))
sourceIndex.ontoggle=revealCurrentSource
root.dataset.ready=''
deepLink()

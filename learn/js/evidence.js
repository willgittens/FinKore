// SPDX-License-Identifier: MPL-2.0
// Enhance the public notes in place. Selections and drafts live only in this tab.
import {action,escape as esc,letter} from './article-collection.js'
import {study,recovery,opening,stops,snapshot,findings,modes,options,defaults,
  normalize,filterRecords,toggle,provenance,suggested,scenarioFor,compose} from './evidence-prompts.js'

const root = document.querySelector('.research')
const one = (selector,base=root)=>base.querySelector(selector)
const all = (selector,base=root)=>[...base.querySelectorAll(selector)]
const field = key=>one('[name="'+key+'"]')
const press = (button,on)=>button.setAttribute('aria-pressed',String(on))
const editor = one('#editor'), chooser = one('#chooser'), detail = one('#detail'), preview = one('#preview')
const draft = one('#draft')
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
let rows = initial(), pending = [], current, kind='', limit=20, choiceLimit=20
let stop=1, phase=0, selectedCase=Number(one('[data-case]')?.dataset.case)
const c = {...defaults}
const drafts = new Map(), questions = new Map()
const identity = ()=>rows.map(r=>[r.id,r.clip])
const questionKey = ()=>JSON.stringify([identity(),c.mode,c.mode===9?[c.claim,c.method,c.finding]:null,c.scenario?[stop,phase]:null])
// Inactive controls must not split an unrelated draft when a reader returns.
const draftKey = ()=>JSON.stringify([identity(),{...c,method:c.mode===9?c.method:null,
  stop:c.scenario?stop:null,phase:c.scenario?phase:null}])
const valid = ()=>rows.length>0 && (c.mode!==9 || Boolean(c.claim.trim()))
const launch = dialog=>{
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop=0
}
function edit() {
  detail.close()
  preview.close()
  launch(editor)
}
function updatePrompt(editing=false) {
  const key=draftKey()
  if (!editing) draft.value=drafts.get(key)??compose(rows,c)
  const words=draft.value.trim().match(/\S+/gu)?.length??0
  one('#words').textContent=`${drafts.has(key)?'Edited':'Generated'} · ${words} words`
  all('[data-save],[data-copy]').forEach(b=>b.disabled=!valid()||!words)
  all('[role=status]',editor).forEach(n=>n.textContent='')
  one('#ask [role=status]').textContent=''
}
function sync() {
  const challenge=c.mode===9
  const scenario=scenarioFor(rows,stop,phase)
  if (!scenario) c.scenario=false
  c.stop=stop
  c.phase=phase
  c.question=questions.get(questionKey())??suggested(rows,c)
  for(const control of all('[name]',editor)) {
    if(control.type==='checkbox') control.checked=c[control.name]
    else if(control!==document.activeElement) control.value=c[control.name]
  }
  field('scenario').parentElement.hidden=!scenario
  one('#scenario').textContent=c.scenario?scenario:''
  one('#contest').hidden=!challenge
  one('#context').textContent=c.finding?`${c.finding.name} · Scope: ${c.finding.scope} Objection: ${c.finding.doubt} Proposed check: ${c.finding.check}`:'Your claim. State the scope and assumptions you want examined.'
  const title=one('#editor-title')
  title.firstChild.textContent=challenge?'Challenge ':'Ask '
  one('span',title).textContent=challenge?'our findings':'your AI'
  one('#count').textContent=`Sources (${rows.length})`
  one('#suggestion').textContent=c.question || suggested(rows,c)
  one('#task').textContent=rows.length?modes[c.mode][1]:'Choose one to four sources to begin.'
  one('#settings').textContent=`${options.language[c.language]} · ${rows.length} record${rows.length===1?'':'s'} · Paste into your own AI assistant.`
  one('#library [data-edit]').textContent=`Ask your AI (${rows.length}) ↗`
  one('#editor [data-copy]').textContent=challenge?'Copy challenge':'Copy prompt'
  draft.disabled=!valid()
  draft.placeholder=rows.length?'Enter a claim to create a challenge.':'Choose at least one source.'
  for(const node of all('.sources')) {
    node.innerHTML=rows.map((r,i)=>`<div><button data-inspect="${r.id}"><span>${letter(i)}</span>${esc(r.title)}</button>
      ${r.clip?`<small>${esc(r.by)} · ${esc(r.nature)} · “${esc(r.clip)}”</small>${action('Full note',`data-full="${r.id}"`)}`:''}</div>`).join('')
  }
  for(const node of all('#editor .origins,#ask .origins')) node.textContent=rows.length?provenance(rows):'Choose sources or restore the opening selection.'
  all('[data-mode]').forEach(b=>press(b,Number(b.dataset.mode)===c.mode))
  for(const button of all('[data-add]')) {
    const chosen=rows.some(r=>r.id===button.dataset.add)
    button.textContent=chosen?'✓ In prompt':'+ Include in prompt'
    press(button,chosen)
  }
  updatePrompt()
}
function selectRows(next) {
  rows=next
  if(rows.length===1 && c.mode===1) setMode(0)
  if (c.finding?.record && !rows.some(r=>r.id===c.finding.record)) {
    c.finding=null
    c.claim=''
  }
  sync()
}
function setMode(mode) {
  c.mode=mode
  c.output=({1:1,3:2,6:4,8:3})[mode]??0
  if(mode!==3) c.scenario=false
  if(mode!==9) {
    c.finding=null
    c.claim=''
  }
}
function challenge(finding,sourceRows) {
  if (c.mode!==9) setMode(9)
  c.finding=finding
  c.claim=finding?.claim??''
  selectRows(sourceRows)
}
function contestSelection() {
  const finding=findings[selectedCase]
  challenge(finding && rows.some(r=>finding.ids.includes(r.id))?finding:null,rows)
  edit()
}
function chooseCase(index) {
  selectedCase=index
  all('[data-case]').forEach(b=>press(b,Number(b.dataset.case)===index))
  all('[data-finding]').forEach(block=>block.hidden=Number(block.dataset.finding)!==index)
}
function openCase(showPreview) {
  const finding=findings[selectedCase]
  challenge(finding,resolve(finding.ids))
  if (!showPreview) return edit()
  one('#preview-text').textContent=draft.value
  one('[role=status]',preview).textContent=''
  launch(preview)
}

function lab() {
  if(!one('#test'))return
  const state=snapshot(stop,phase)
  all('[data-stop]').forEach(b=>press(b,Number(b.dataset.stop)===stop))
  all('[data-phase]').forEach(b=>press(b,Number(b.dataset.phase)===phase))
  all('.matrix table').forEach((table,i)=>table.hidden=phase!==i)
  one('#stop-name').textContent=`Test 0${stop+1}  /  ${stops[stop]}`
  one('#result').innerHTML=`<div><h3>${state.headline}</h3><p>${state.description}</p></div>
    ${[['Status',state.status],['Amount moved',state.amount],['Posting rows',state.rows]].map(([label,value])=>
      `<div class="small">${label}<b>${value}</b></div>`).join('')}`
}
function lens(id) {
  all('[data-band]').forEach(b=>b.hidden=b.dataset.band!==id)
  all('[data-lens]').forEach(b=>{
    const active=b.dataset.lens===id
    if(b.hasAttribute('aria-pressed')) press(b,active)
    else b.textContent=active?'Selected ↓':'Examine source →'
  })
}
function showNote(r,focus) {
  current=r
  for(const record of records) record.node.hidden=record!==r
  if(r) r.node.open=true
  one('#empty').hidden=Boolean(r)
  all('[data-focus]').forEach(b=>press(b,b.dataset.focus===r?.id))
  if(focus && r) {
    one('h3',r.node).focus({preventScroll:true})
    if(matchMedia('(max-width:750px)').matches) r.node.scrollIntoView({block:'start'})
  }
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
  if(!reset) list.children[limit-20]?.focus()
}
function deepLink() {
  const target=document.getElementById(location.hash.slice(1))
  const r=byId.get(target?.dataset.record)
  if(r) {
    one('#query').value=kind=''
    current=r
    limit=20+records.indexOf(r)
    browse(false)
    showNote(r,true)
    r.node.scrollIntoView()
  }
  if(target?.closest('.directory')) {
    one('.directory').open=true
    target.scrollIntoView()
  }
}
function choices(restore) {
  const box=one('#choices'), scroll=box.scrollTop
  const matches=filterRecords(records,one('input',chooser).value,'')
  one('#order').innerHTML=pending.map((r,i)=>`<div>
    <strong>${letter(i)} · ${esc(r.title)}</strong>
    ${i?action('↑',`data-up="${r.id}" aria-label="Move source ${letter(i)} up"`):''}
    ${i+1<pending.length?action('↓',`data-down="${r.id}" aria-label="Move source ${letter(i)} down"`):''}
    ${action('Remove',`data-remove="${r.id}" aria-label="Remove source ${letter(i)}"`)}</div>`).join('')
  one('.origins',chooser).textContent=`${matches.length} matches. ${pending.length} of 4 selected. `+
    (pending.length===4?'Remove a source before adding another. ':'')+provenance(pending)
  box.innerHTML=matches.slice(0,choiceLimit).map(r=>{
    const i=pending.findIndex(x=>x.id===r.id)
    return `<button data-pick="${r.id}" aria-pressed="${i>=0}" ${i<0&&pending.length===4?'disabled':''}>
      <span>${i<0?'+':letter(i)}</span><strong>${esc(r.title)}<small>${esc(r.by)} · ${r.kind} · ${r.id}</small></strong></button>`
  }).join('')+(matches.length>choiceLimit?action('More records','data-extend'):'')
  box.scrollTop=scroll
  one('[data-apply]').textContent=pending.length?`Use ${pending.length} record${pending.length===1?'':'s'}`:'Apply empty selection'
  if(restore) (one(restore,chooser)??one('[data-apply]')).focus()
}
function clipText(note,value) {
  const box=one('.clip',note)
  box.hidden=!value.trim()
  one('p',box).textContent=value.trim()
}
document.addEventListener('selectionchange',()=>{
  const selection=window.getSelection()
  if(!selection.rangeCount || selection.isCollapsed)return
  const fact=selection.anchorNode?.parentElement?.closest('.research .fact')
  if(fact && fact.contains(selection.focusNode))clipText(fact.closest('.note'),selection.toString())
})
root.addEventListener('select',e=>{
  if(e.target.matches('.selection textarea')) {
    const t=e.target
    if (t.selectionEnd>t.selectionStart) clipText(t.closest('.note'),t.value.slice(t.selectionStart,t.selectionEnd))
  }
})
async function copy(button) {
  const text=draft.value
  const status=one('[role=status]',button.closest('dialog,section'))
  try {
    await navigator.clipboard.writeText(text)
    status.textContent='Copied. Paste into your preferred AI assistant.'
  } catch {
    edit()
    draft.focus()
    draft.select()
    one('[role=status]',editor).textContent='Clipboard unavailable. Copy the selected text manually.'
  }
}
function save() {
  const a=document.createElement('a')
  a.download='FinKore-'+(c.mode===9?'challenge':'evidence')+'.txt'
  a.href=URL.createObjectURL(new Blob([draft.value],{type:'text/plain;charset=utf-8'}))
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}

one('#query').oninput=()=>browse()
one('input',chooser).oninput=()=>{choiceLimit=20;one('#choices').scrollTop=0;choices()}
editor.oninput=event=>{
  const t=event.target, key=t.name
  if(t===draft) {
    drafts.set(draftKey(),t.value)
    updatePrompt(true)
    return
  }
  if(!key)return
  if(key==='mode') {
    if(t.value==='9')return contestSelection()
    setMode(Number(t.value))
  } else if(key==='claim') {
    c.claim=t.value
    c.finding=null
  } else if(key==='question') questions.set(questionKey(),t.value)
  else c[key]=t.type==='checkbox'?t.checked:Number(t.value)
  sync()
}

root.addEventListener('click',event=>{
  const b=event.target.closest('button')
  if(!b)return
  const d=b.dataset
  if(b.matches('.close,.cancel')) return b.closest('dialog').close()
  if(d.lens) {
    lens(d.lens)
    if(matchMedia('(max-width:750px)').matches)one('[data-band]:not([hidden])').scrollIntoView()
  }
  if('stop' in d || 'phase' in d) {
    if('stop' in d) stop=Number(d.stop)
    else phase=Number(d.phase)
    lab()
    sync()
  }
  if('design' in d) {
    setMode(3)
    c.scenario=true
    selectRows(resolve([recovery,study]))
    edit()
  }
  if(d.inspect) {
    one('#detail-note').replaceChildren(one('.note',byId.get(d.inspect).node).cloneNode(true))
    launch(detail)
  }
  if('case' in d) chooseCase(Number(d.case))
  if('preview' in d || 'launch' in d) openCase('preview' in d)
  if('own' in d) {
    challenge(null,rows)
    edit()
    field('claim').focus()
  }
  if(d.reading) {
    const r=byId.get(d.reading)
    challenge({record:r.id,name:'FinKore editorial reading of '+r.id,claim:r.reading,scope:r.limit,
      doubt:'Could the record support a different reading?',check:'Compare the inference with the source in its stated scope.'},[r])
    edit()
  }
  if('mode' in d) {
    if(d.mode==='9')return contestSelection()
    setMode(Number(d.mode))
    sync()
  }
  if('edit' in d)edit()
  if('choose' in d) {
    pending=rows.slice()
    one('input',chooser).value=''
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
  if('pick' in d || 'remove' in d) {
    const id=d.pick||d.remove
    pending=toggle(pending,byId.get(id))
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
    choices()
  }
  if('apply' in d) {
    chooser.close()
    selectRows(pending)
  }
  if(d.add) {
    const next=toggle(rows,byId.get(d.add))
    const message=next===rows?'Four sources selected. Remove a source first.':`${next.length} selected.`
    one('.note-status',b.closest('.note')).textContent=message
    selectRows(next)
  }
  if(d.select) {
    const note=b.closest('.note')
    one('.selection',note).hidden=false
    const t=one('textarea',note)
    // Chrome skips Shift+Arrow selection on readonly textareas. Keep native
    // caret navigation but reject edits, including paste and drag-and-drop.
    t.readOnly=false
    t.setAttribute('aria-readonly','true')
    t.onbeforeinput=e=>e.preventDefault()
    t.oninput=()=>{t.value=byId.get(d.select).fact}
    t.focus()
    t.setSelectionRange(0,0)
  }
  if(d.single||d.clip) {
    const record=byId.get(d.single||d.clip)
    const clip=d.clip?one('.clip p',b.closest('.note')).textContent:''
    if (clip && !record.fact.includes(clip)) return
    const existing=rows.find(r=>r.id===record.id)
    if(clip && !existing && rows.length===4) {
      one('.note-status',b.closest('.note')).textContent='Four sources selected. Remove a source before adding this excerpt.'
      return
    }
    if(clip && existing) selectRows(rows.map(r=>r===existing?{...record,clip}:r))
    else if(clip && rows.length<4 && rows.length) selectRows([...rows,{...record,clip}])
    else {
      setMode(0)
      selectRows([{...record,clip}])
    }
    edit()
  }
  if(d.full)selectRows(rows.map(r=>r.id===d.full?byId.get(d.full):r))
  if('restoreQuestion' in d) {
    questions.delete(questionKey())
    sync()
  }
  if('copy' in d)copy(b)
  if('save' in d)save()
  if('reset' in d) {
    drafts.delete(draftKey())
    updatePrompt()
  }
  if('filter' in d || 'clean' in d) {
    kind=d.filter||''
    if('clean' in d)one('#query').value=''
    browse()
  }
  if('more' in d){limit+=20;browse(false)}
  if(d.focus) showNote(byId.get(d.focus),true)
})

window.addEventListener('hashchange',deepLink)
all('button[data-lens],button[data-stop]').forEach(b=>b.disabled=false)
if (one('[data-lens]'))lens(one('[data-lens]').dataset.lens)
chooseCase(selectedCase)
lab()
browse()
sync()
root.dataset.ready=''
deepLink()

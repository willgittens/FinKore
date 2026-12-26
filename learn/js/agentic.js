// SPDX-License-Identifier: MPL-2.0
// Local controls for the Agentic reader. No financial operations or network requests.
import {escape as e} from './article-collection.js'
import {operations,objectives,angles,sources,inclusionControls} from './agentic-guide.js'
import {labels,all,orderText,initial,filters,choosePair,compareNotes,brief,fresh,answer,inspect,checks} from './agentic-model.js'
import {keys,context,applicable,mandatory,notebook,languages,formats} from './agentic-prompts.js'
import {button,select,pick,indexView,briefView,flowView,compareView,storyView,dialogueView,branchView,
  caseView,matrixView,receiptView,checksView} from './agentic-view.js'

const root=document.querySelector('#agentic')
const q=selector=>root.querySelector(selector)
const dialog=q('dialog')
const s=initial(),openDraft=notebook()
let ctx=context(s,1),book=openDraft(ctx),tab=0,opener,timer
const views={operations:indexView,verification:flowView,compare:compareView,request:storyView,
  conversation:dialogueView,decision:branchView,trace:caseView,matrix:matrixView,proposal:receiptView,checks:checksView}
function selector(node){
  if(node.id)return '#'+node.id
  const {action,value}=node.dataset
  return action?'[data-action="'+action+'"]'+(value===undefined?'':'[data-value="'+value+'"]'):''
}
function refresh(id,view){
  const element=q('#'+id)
  const focus=element.contains(document.activeElement)?selector(document.activeElement):''
  element.innerHTML=view
  if(focus)element.querySelector(focus)?.focus({preventScroll:true})
}
function update(...ids){
  for(const id of ids)refresh(id,views[id](s))
}
function jump(id){
  const node=q('#'+id)
  node.tabIndex=-1
  node.focus({preventScroll:true})
  node.scrollIntoView({block:'start',behavior:'instant'})
}
function notify(text,announceOnly=false){
  const box=q(dialog.open?'#dialog-status':'#doc-feedback')
  box.classList.toggle('announce-only',announceOnly)
  clearTimeout(timer)
  box.textContent=text
  timer=setTimeout(()=>{box.textContent=''},4000)
}
function modal(title,content,focus='[data-action=close]'){
  if(!dialog.open)opener=selector(document.activeElement)
  dialog.innerHTML=`<div class="bar dialog-heading"><h2 id="modal-heading">${title}</h2>${button('Close ×','close')}</div>
    <p id="dialog-status" role="status"></p>${content}`
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
  dialog.querySelector(focus)?.focus({preventScroll:true})
}
dialog.addEventListener('close',()=>{
  dialog.replaceChildren()
  updateAsk()
  if(opener)q(opener)?.focus()
})
function download(name,text){
  if(!text.trim())return
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
  a.download='FinKore-Agentic-'+name+'.txt'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  notify('Download prepared.')
}
async function copy(text,id=false){
  if(!text.trim())return
  try{
    await navigator.clipboard.writeText(text)
    notify('Copied.')
  }catch{
    if(id)modal('Copy name','<label>Operation name<textarea id="manual" readonly rows="2"></textarea></label>')
    else if(!dialog.open)editor()
    const field=q(id?'#manual':'#draft')
    field.value=text
    field.focus()
    field.select()
    notify('Clipboard unavailable. Copy the selected text with Ctrl+C or ⌘C.')
  }
}

function updateAsk(){
  // Keep the illustration and focused controls mounted between investigations.
  const goal=objectives[ctx.goal]
  q('#ask .rubric').textContent='Ask across operations　 /　 '+sources[ctx.source]
  q('#ask h3').textContent=book.question()||goal.label
  q('#ask h3+p').textContent=goal.instruction
  q('#ask .order').textContent=orderText(ctx.ids)
  q('[data-action=quick]').disabled=!book.text().trim()
  for(const chip of q('#ask').querySelectorAll('[data-action=goal]')){
    chip.setAttribute('aria-pressed',String(Number(chip.dataset.value)===ctx.goal))
  }
}
function activate(goal,source){
  ctx=context(s,goal,source)
  book=openDraft(ctx)
  updateAsk()
}
function tick(group,key,label,checked,disabled=false){
  return `<label class="tick"><input type="checkbox" data-${group}="${key}"${checked?' checked':''}${disabled?' disabled':''} /> ${e(label)}</label>`
}
function controls(){
  const {config}=book
  const min=objectives[ctx.goal].minimumOperations
  const locked=ctx.required!==null?' '+labels[ctx.required]+' is required by this source.':''
  return `<div class="row">${pick('tab',['Investigation','Context & notes'],tab)}</div>
  <div id="investigation"${tab?' hidden':''}>
    ${select('goal','Investigation',objectives.map(x=>x.label),ctx.goal)}
    ${ctx.goal===6?select('angle','Challenge angle',angles.map(x=>x.name),config.angle):''}
    <fieldset><legend>Operations in reading order</legend>
      <div class="options">${labels.map((label,i)=>tick('op',i,label,ctx.ids.includes(i),i===ctx.required)).join('')}</div>
      <small>${min===2?'Choose at least two operations.':'Keep at least one operation.'}${locked}</small>
      <div class="row">${button('All nine','all')+button('Current pair','pair')+button('Reverse order','reverse')}</div>
    </fieldset>
    <label>Your question<textarea rows="2" id="question"></textarea></label>
    <div class="grid">${select('language','Answer in',languages,config.language)+select('format','Format',formats,config.format)}</div>
  </div>
  <div id="settings"${tab?'':' hidden'}>
    ${select('source','Example source',sources,ctx.source,ctx.goal===5)}
    ${ctx.goal===5?'<small>Compare cases requires both allocation exercises.</small>':''}
    ${keys.map((key,i)=>{
      if(!applicable(ctx,key))return ''
      const reason=mandatory(ctx,key)
      return tick('include',key,inclusionControls[i],config[key],!!reason)+(reason?'<small>'+reason+'</small>':'')
    }).join('')}
    <label>Reader notes<textarea rows="4" id="notes"></textarea></label>
    <small>Changing settings rebuilds the preview. Edits are kept for each combination until reload.</small>
  </div>`
}
function editor(focus){
  tab=0
  modal('Ask <span>your AI</span>.',`<div class="composer"><div id="controls">${controls()}</div>
    <div><label for="draft">Edit the prompt</label><small class="order" id="order" aria-live="polite"></small>
    <textarea id="draft" rows="14" aria-describedby="order"></textarea>
    <div class="row">${button('Copy prompt','copy','','pill primary')+button('Download .txt ↓','download')+button('Reset','reset')}</div>
    <small id="words"></small></div></div>`,focus)
  preview()
}
function count(){
  const text=q('#draft').value.trim()
  q('#words').textContent=(text?text.split(/\s+/).length:0)+' words · Prepared locally. Edits are lost on reload.'
  for(const action of ['copy','download'])q('[data-action='+action+']').disabled=!text
}
function preview(){
  q('#order').textContent=sources[ctx.source]+' · '+orderText(ctx.ids)
  q('#question').value=book.question()
  q('#notes').value=book.draft.notes
  q('#draft').value=book.text()
  count()
}
function rebuild(focus){
  q('#controls').innerHTML=controls()
  preview()
  if(focus)q(focus)?.focus()
}
function selectContext(next,focus,inherit=false){
  ctx=next
  book=openDraft(ctx,inherit?book.config:undefined)
  rebuild(focus)
}
function group(ids,focus){
  if(ids.length<objectives[ctx.goal].minimumOperations){
    rebuild(focus)
    notify(objectives[ctx.goal].minimumOperations===2?'Choose at least two operations.':'Keep at least one operation.')
    return
  }
  selectContext(context(s,ctx.goal,ctx.source,ids),focus,true)
}
root.addEventListener('input',({target:t})=>{
  if(t.id==='draft'){book.edit(t.value);count()}
  if(t.id==='notes'||t.id==='question'){
    book.draft[t.id]=t.value
    preview()
  }
})
root.addEventListener('change',({target:t})=>{
  const {include,op}=t.dataset
  const n=Number(t.value)
  if(include){
    book.config[include]=t.checked
    preview()
  }else if(op!==undefined){
    group(t.checked?[...ctx.ids,+op]:ctx.ids.filter(i=>i!==+op),'[data-op="'+op+'"]')
  }else if(t.id==='goal'){
    selectContext(context(s,n,ctx.source,ctx.ids),'#goal')
  }else if(t.id==='source'){
    selectContext(context(s,ctx.goal,n),'#source')
  }else if(['angle','language','format'].includes(t.id)){
    book.config[t.id]=n
    preview()
  }else if(t.id==='first'||t.id==='second'){
    s.pair=choosePair(s.pair,t.id==='first'?0:1,n)
    compare()
  }
})
function compare(){
  update('compare')
  activate(1,1)
  notify(orderText(s.pair),true)
}
root.addEventListener('click',event=>{
  const target=event.target.closest('button[data-action]')
  if(!target)return
  const {action,value}=target.dataset,n=Number(value)
  if(!dialog.open)q('#doc-feedback').textContent=''
  switch(action){
    case 'filter':
    case 'op':
      if(action==='filter'){
        s.filter=n
        if(!filters[n].includes(s.op))s.op=filters[n][0]
      }else s.op=n
      update('operations','verification')
      activate(0,0)
      if(action==='op'&&matchMedia('(max-width:700px)').matches)jump('definition')
      else notify(operations[s.op].id+' · '+operations[s.op].question,true)
      return
    case 'suggest':
      s.pair=[s.op,operations[s.op].suggestedComparison]
      compare();return jump('compare')
    case 'name':return copy(operations[s.op].id,true)
    case 'brief':return modal('Operation brief.',briefView(s.op))
    case 'download-brief':return download(labels[s.op],brief(s.op))
    case 'direction':
    case 'stage':
    case 'next':
      if(action==='direction'){s.reverse=!!n;s.stage=s.reverse?3:0}
      else s.stage=action==='stage'?n:(s.stage+(s.reverse?3:1))%4
      update('verification')
      activate(4,6)
      return notify(q('#verification h3').textContent,true)
    case 'swap':s.pair.reverse();return compare()
    case 'download-pair':return download('comparison',compareNotes(s.pair))
    case 'scenario':
    case 'answer':
    case 'restart':
    case 'branch':{
      if(action==='scenario'){s.scenario=n;update('request')}
      const current=s.dialogs[s.scenario]
      if(action==='branch')current.branch=n
      if(action==='answer')s.dialogs[s.scenario]=answer(current,!!n)
      if(action==='restart')s.dialogs[s.scenario]=fresh()
      if(action!=='branch')update('conversation')
      update('decision')
      activate(action==='branch'?4:2,2)
      if(action==='answer'&&n||action==='restart')q('#turn').focus()
      notify(action==='branch'?q('#decision h3').textContent:q('#turn').innerText,true)
      return
    }
    case 'fixture':
    case 'phase':
    case 'inspect':
      if(action==='phase')s.phase=n
      else s.fixture=action==='inspect'?0:n
      update('trace','matrix')
      activate(3,3)
      if(action==='inspect')return jump('trace')
      return notify(q('#trace .facts').innerText+' · '+q('#trace h3').textContent,true)
    case 'proposal':
    case 'check':
      if(action==='proposal'){
        s.proposal=n
        const first=inspect(n).match.indexOf(false)
        s.check=first===-1?2:first
        update('proposal')
      }else s.check=n
      update('checks')
      activate(6,5)
      return notify(checks[s.check]+' · '+q('#proposal h3').textContent,true)
    case 'goal':return activate(n)
    case 'ask':activate(...value.split('-').map(Number));return editor()
    case 'edit':return editor(value==='choose'?'[data-op]:not(:disabled)':undefined)
    case 'quick':return copy(book.text())
    case 'all':return group(all,selector(target))
    case 'pair':return group(s.pair,selector(target))
    case 'reverse':return group([...ctx.ids].reverse(),selector(target))
    case 'tab':
      tab=n
      q('#investigation').hidden=!!tab
      q('#settings').hidden=!tab
      dialog.querySelectorAll('[data-action=tab]').forEach(x=>x.setAttribute('aria-pressed',String(x===target)))
      return
    case 'reset':book.reset();book=openDraft(ctx);rebuild();return notify('Active draft reset.')
    case 'copy':return copy(q('#draft').value)
    case 'download':return download('prompt',q('#draft').value)
    case 'close':return dialog.close()
  }
})
root.querySelectorAll('.node:disabled').forEach(node=>{node.disabled=false})
root.dataset.ready=''

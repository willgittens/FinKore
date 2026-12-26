// SPDX-License-Identifier: MPL-2.0
// Architecture reader. Selections, notes and snapshots live only in this page.
import {escape as e,tag} from './article-collection.js'
import {objectives,challenge,handoffs} from './architecture-guide.js'
import {initialState,contract,names,pathLabel,sample,expected,presets,payout,amount,inspect,adjust,
  save,snapshot,report,comparison,progress,checklist,limits} from './architecture-model.js'
import {formats,languages,options,investigation,notebook,problem} from './architecture-prompts.js'
import {button,select,pick,handoffView,sellerView,flowView,mapView,sideView,askView} from './architecture-view.js'

const root=document.querySelector('#architecture')
const q=selector=>root.querySelector(selector)
const dialog=q('dialog')
const s=initialState(), openDraft=notebook(s)
let ctx=investigation(s,4), book=openDraft(ctx), tab=0
let opener,timer,choices,pairPath
const html=(selector,value)=>{q(selector).innerHTML=value}
const keyFor=node=>node.id?'#'+node.id:['action','value','step'].filter(k=>node.dataset[k]!==undefined)
  .map(k=>'[data-'+k+'="'+node.dataset[k]+'"]').join('')
function refresh(id,markup) {
  const part=q(id)
  const key=part.contains(document.activeElement)?keyFor(document.activeElement):''
  part.innerHTML=markup
  if(key)part.querySelector(key)?.focus({preventScroll:true})
}
function notify(text,announceOnly=false) {
  const node=q(dialog.open?'#dialog-status':'#doc-feedback')
  node.classList.toggle('announce-only',announceOnly)
  clearTimeout(timer)
  node.textContent=text
  timer=setTimeout(()=>{node.textContent=''},4000)
}
function modal(title,body,focus='[data-action=close]') {
  if(!dialog.open){
    opener=keyFor(document.activeElement)
    q('#doc-feedback').textContent=''
  }
  dialog.innerHTML=`<div class="bar dialog-heading"><h2 id="modal-heading">${title}</h2>${button('Close ×','close')}</div>
    <p role="status" id="dialog-status"></p>${body}`
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
  dialog.querySelector(focus)?.focus({preventScroll:true})
}
dialog.addEventListener('close',()=>{
  dialog.replaceChildren()
  updateAsk()
  if(opener)q(opener)?.focus()
})
function download(label,text) {
  if(!text.trim())return
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
  a.download='FinKore-Architecture-'+label+'.txt'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  notify('Download prepared.')
}
async function copy(text) {
  if(!text.trim())return
  try {
    await navigator.clipboard.writeText(text)
    notify('Copied.')
  }catch{
    if(!dialog.open)editor()
    q('#draft').focus()
    q('#draft').select()
    notify('Clipboard unavailable. Copy the selected text with Ctrl+C or ⌘C.')
  }
}

const tick=(key,i,label,checked)=>`<label class="tick"><input type="checkbox" data-${key}="${i}"${checked?' checked':''} /> ${e(label)}</label>`
function review() {
  modal('Review the handoff.',`<p>Mark the checks you have made. Keep an open question for each item you cannot yet answer.</p>
    ${handoffs.map((x,i)=>`<fieldset><legend>${tag(x.team+' · '+x.layer)}</legend>
    ${x.checklist.map((line,j)=>tick('check',i*3+j,line,s.checked.has(i*3+j))).join('')}</fieldset>`).join('')}
    <p id="progress" role="status">${progress(s.checked)}</p>
    <div class="row">${button('Ask about open items ↗','ask','review','pill primary')+button('Download .txt ↓','checklist')+button('Clear checks','clear')}</div>`)
}
function pairTable() {
  const [a,b]=s.pair
  const [left,right]=s.pair.map(inspect)
  const line=(name,...data)=>`<tr><th scope="row">${name}</th>${data.map(v=>'<td>'+v+'</td>').join('')}</tr>`
  return `<table><thead><tr>${['Recipient','A','B','Expected'].map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead>
    <tbody>${sample.people.map((person,i)=>line(person,amount(a[i]),amount(b[i]),amount(expected[i]))).join('')}
    ${line('Total',amount(left.total),amount(right.total),'2¢')+line('Positions',a.length,b.length,3)+line('Local reading',left.title,right.title,'In order')}</tbody></table>
    <p>${comparison(s.pair)[2]}</p><small>A · ${left.note}</small><small>B · ${right.note}</small><small>${limits}</small>`
}
function pair(path) {
  pairPath=path
  s.pair??=[snapshot(s.current),snapshot(presets[1][1])]
  choices=[['Current',s.current],...presets,...s.saved.map((v,i)=>['Saved '+(i+1),v])]
  modal('Compare two payouts.',`<p>Compare two selections for the same USD 0.02 input. Each side keeps its values when the simulator changes.</p>
    <div class="grid" id="pair-fields"></div><div id="pair-table" aria-live="polite"></div>
    <div class="row">${button('Ask about A and B ↗','ask','pair','pill primary')+button('Swap A / B','swap-pair')+button('Download .txt ↓','report')}</div>`)
  updatePair()
}
function updatePair() {
  refresh('#pair-fields',s.pair.map((v,i)=>{
    const label='AB'[i]
    const list=[...choices,['Selection '+label,v]].map(([name,value])=>name+' · '+payout(value))
    return select('pair-'+i,'Observation '+label,list,choices.length)
  }).join(''))
  html('#pair-table',pairTable())
}

function updateAsk() {
  book=openDraft(ctx)
  refresh('#ask',askView(ctx,book.question(),!book.text().trim()))
}
function launch(origin) {
  const goal={handoff:4,review:4,pair:8,split:2,flow:3,side:s.side===4?6:7,compare:1}[origin]
  ctx=investigation(s,goal,origin==='split'?'flow':origin)
  if(origin==='pair'&&pairPath?.length>=2)ctx.path=pairPath
  tab=0
  editor()
}
function controls() {
  const {config}=book
  const keys=Object.keys(options)
  return `<div class="row">${pick('tab',['Investigation','Context & notes'],tab)}</div>
   <div id="investigation"${tab?' hidden':''}>
   ${select('goal','Investigation',objectives.map(x=>x.label),ctx.goal)}
   ${ctx.goal===5?select('angle','Challenge angle',Object.keys(challenge),config.angle):''}
   ${ctx.goal===8?`<small>A · ${payout(s.pair[0])}<br>B · ${payout(s.pair[1])}</small>${button('Choose A and B','pair')}`:''}
   <fieldset id="path"><legend>Layers in reading order</legend>
     <div class="grid">${names.map((name,i)=>tick('layer',i,name,ctx.path.includes(i))).join('')}</div>
     <div class="row">${button('All six','all')+button('Contract path','path')+button('Reverse','flip')}</div>
   </fieldset>
   <label>Your question<textarea rows="2" id="question"></textarea></label>
   <div class="grid">${select('language','Answer in',languages,config.language)+select('format','Format',formats,config.format)}</div>
   </div>
   <div id="notes-panel"${tab?'':' hidden'}>
   ${keys.map(k=>tick('include',k,options[k],config[k])).join('')}
   <label>Notes for this investigation<textarea id="notes" rows="5"></textarea></label>
   <small>Changes rebuild the prompt. Your edits are kept for each combination in this tab.</small></div>`
}
function editor(focus) {
  book=openDraft(ctx)
  modal('Ask <span>your AI</span>.',`<div class="composer"><div id="controls">${controls()}</div>
    <div><label for="draft">Edit the prompt</label><small id="route" aria-live="polite"></small>
    <p id="problem" role="alert"></p><textarea id="draft" rows="13" aria-describedby="problem route"></textarea>
    <div class="row">${button('Copy prompt','copy','','pill primary')+button('Download .txt ↓','download')+button('Reset','reset-draft')}</div>
    <small id="words"></small></div></div>`,focus)
  preview()
}
function count() {
  const text=q('#draft').value.trim()
  q('#words').textContent=(text?text.split(/\s+/).length:0)+' words · Prepared locally. Nothing is sent automatically.'
  for(const key of ['copy','download'])q('[data-action='+key+']').disabled=!text
}
function preview() {
  const issue=problem(ctx,book.config,s)
  q('#route').textContent=pathLabel(ctx.path)+(ctx.path.some(i=>i>3)?' · Agentic and research provide complementary context.':'')
  q('#problem').textContent=issue
  q('#draft').disabled=!!issue
  q('#draft').value=book.text()
  q('#notes').value=book.draft.notes
  q('#question').value=book.question()
  count()
}
function rebuild(focus) {
  html('#controls',controls())
  preview()
  if(focus)q(focus)?.focus()
}
function changePath(path,focus) {
  ctx={...ctx,path}
  book=openDraft(ctx,book.config)
  rebuild(focus)
}
root.addEventListener('input',({target:t})=>{
  if(t.id==='draft'){book.edit(t.value);count()}
  if(t.id==='question'||t.id==='notes'){
    book.draft[t.id]=t.value
    preview()
  }
})
root.addEventListener('change',({target:t})=>{
  const {check,include,layer}=t.dataset
  const n=Number(t.value)
  if(check!==undefined){
    if(t.checked)s.checked.add(+check)
    else s.checked.delete(+check)
    q('#progress').textContent=progress(s.checked)
  }else if(include){
    book.config[include]=t.checked
    preview()
  }else if(layer!==undefined){
    changePath(t.checked?[...ctx.path,+layer]:ctx.path.filter(i=>i!==+layer),'[data-layer="'+layer+'"]')
  }else if(t.id.startsWith('pair-')){
    if(n<choices.length)s.pair[Number(t.id.at(-1))]=snapshot(choices[n][1])
    updatePair()
  }else if(t.id==='from'||t.id==='to'){
    s.map[t.id==='from'?0:1]=n
    updateMap()
  }else if(t.id==='goal'){
    if(n===8)return pair(ctx.path)
    ctx=n===9?investigation(s,n):{...ctx,goal:n}
    book=openDraft(ctx)
    rebuild('#goal')
  }else if(['angle','language','format'].includes(t.id)){
    book.config[t.id]=n
    preview()
  }
})

function setPayout(value) {
  s.current=value
  refresh('#payout',sellerView(s))
  refresh('#flow',flowView(s))
  updateAsk()
  notify(payout(value)+' · '+inspect(value).reading,true)
}
function updateMap() {
  refresh('#layers',mapView(s))
  notify(pathLabel(s.map),true)
}
function move(back,index,length) {
  return (index+(back?-1:1)+length)%length
}
root.addEventListener('click',event=>{
  const target=event.target.closest('button[data-action]')
  if(!target||target.getAttribute('aria-disabled')==='true')return
  const {action,value,step}=target.dataset, n=Number(value)
  if(!dialog.open)q('#doc-feedback').textContent=''
  switch(action){
    case 'back': s.back=!!n;s.handoff=s.back?2:0;break
    case 'handoff': s.handoff=n;break
    case 'next': s.handoff=move(s.back,s.handoff,3);break
    case 'review': return review()
    case 'checklist': return download('review',checklist(s.checked))
    case 'clear':
      s.checked.clear()
      dialog.querySelectorAll('[data-check]').forEach(x=>{x.checked=false})
      q('#progress').textContent=progress(s.checked)
      return
    case 'preset': return setPayout(presets[n][1])
    case 'adjust': return setPayout(adjust(s.current,n,+step))
    case 'restore':
      setPayout(adjust(s.current,2,0))
      return q('[data-action=adjust][data-value="2"][data-step="1"]').focus()
    case 'reset': return setPayout(expected)
    case 'save':
      notify(save(s))
      q('#history').textContent='Local simulation · '+s.saved.length+' saved in this tab until reload.'
      return
    case 'pair': return pair(dialog.open?ctx.path:undefined)
    case 'swap-pair': s.pair.reverse();return updatePair()
    case 'report': return download('comparison',report(s.pair))
    case 'reverse': s.reverse=!!n;s.step=s.reverse?3:0;break
    case 'step': s.step=n;break
    case 'advance': s.step=move(s.reverse,s.step,4);break
    case 'swap': s.map.reverse();return updateMap()
    case 'side': s.side=n+4;refresh('#beside',sideView(s));return notify(names[s.side],true)
    case 'connect': s.map=[s.side,1];updateMap();return q('#from').focus()
    case 'goal': ctx=investigation(s,n);return updateAsk()
    case 'ask': return launch(value)
    case 'quick': return copy(book.text())
    case 'edit': tab=0;return editor(value==='layers'?'[data-layer]':value==='goal'?'#goal':undefined)
    case 'tab':
      tab=n
      q('#investigation').hidden=!!tab
      q('#notes-panel').hidden=!tab
      dialog.querySelectorAll('[data-action=tab]').forEach(b=>b.setAttribute('aria-pressed',String(b===target)))
      return
    case 'all': return changePath(names.map((_,i)=>i),keyFor(target))
    case 'path': return changePath([...contract],keyFor(target))
    case 'flip': return changePath([...ctx.path].reverse(),keyFor(target))
    case 'reset-draft': book.reset();book=openDraft(ctx);rebuild();return notify('Active draft reset.')
    case 'copy': return copy(q('#draft').value)
    case 'download': return download('prompt',q('#draft').value)
    case 'close': return dialog.close()
    default: return
  }
  if(['back','handoff','next'].includes(action)){
    refresh('#handoffs',handoffView(s))
    notify(q('#handoff h3').textContent,true)
  }else{
    refresh('#flow',flowView(s))
    notify(names[s.step]+' · '+q('.trace h3').textContent,true)
  }
})
root.querySelectorAll('button:disabled').forEach(button=>{button.disabled=false})
root.dataset.ready=''

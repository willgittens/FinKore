// SPDX-License-Identifier: MPL-2.0
// Article discovery and in-memory drafts. Only explicit actions copy or save text.
import {action,compose,edition,escape as esc,euros,examples,highlights,letter,matches,
  picture,preview,read,recipients,settings,sources,suggestion,tag,toggle} from './article-collection.js'

function setup(root){
  const model=JSON.parse(root.dataset.model)
  const get=id=>root.querySelector('#'+id)
  const all=selector=>[...root.querySelectorAll(selector)]
  const lookup=id=>model.articles.find(a=>a.id===id)
  const images=model.articles.filter(a=>a.art)
  const indexRows=new Map(all('[data-id]').map(row=>[row.dataset.id,row]))
  const filters=['term','topicfilter','kindfilter','sort'].map(get)
  const editor=get('builder'),picker=get('sources'),gallery=get('gallery'),peek=get('preview')
  const field=get('draft'),custom=get('custom'),goal=get('goal')
  const drafts=new Map(),questions=new Map()
  let topic='All',current=edition(model),recipient=1,manual=false,scene=0,shown
  const suggested=()=>current.path.slice(0,2).map(a=>({id:a.id}))
  let picks=suggested(),pending=[],automatic=false
  const selected=()=>sources(model,picks)
  const scope=()=>JSON.stringify([picks,goal.value,selected().some(a=>a.example==='split')?recipient:null])
  const config=()=>Object.fromEntries(Object.keys(settings).map(k=>[k,Number(get(k).value)]))
  const addons=()=>all('fieldset input:checked').map(e=>Number(e.value))
  const key=()=>JSON.stringify([scope(),custom.value,config(),addons()])
  const notice=message=>{get('notice').textContent=message}
  const origins=new Map()
  function open(dialog){
    if(!dialog.open){
      origins.set(dialog,document.activeElement)
      dialog.showModal()
    }
    dialog.scrollTop=0
  }
  for(const dialog of all('dialog')){
    dialog.querySelector('.close').onclick=()=>dialog.close()
    dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
    dialog.onclose=()=>{
      const origin=origins.get(dialog)
      if(!root.querySelector('dialog[open]')||origin?.closest('dialog[open]'))origin?.focus({preventScroll:true})
    }
  }
  function closeReading(){
    if(gallery.open)gallery.close()
    if(peek.open)peek.close()
  }
  function updateIndex(){
    const [term,filter,kind,sort]=filters.map(e=>e.value)
    const list=[...current.index]
    if(sort==='1')list.sort((a,b)=>a.title.localeCompare(b.title,'en'))
    let visible=0
    for(const a of list){
      const row=indexRows.get(a.id)
      row.hidden=!matches(a,term,filter,kind)
      if(!row.hidden)visible++
      get('results').append(row)
    }
    get('total').textContent=visible+' of '+list.length+(list.length===1?' article':' articles')
    get('empty').hidden=visible>0
  }
  function clear(){
    for(const input of filters)input.value=input.id==='sort'?'0':''
    updateIndex()
    get('term').focus()
  }
  filters.forEach(el=>el.addEventListener(el.type==='search'?'input':'change',updateIndex))
  get('clear').onclick=get('empty').querySelector('[data-clear]').onclick=clear
  function example(){
    all('[data-cent]').forEach((el,i)=>{
      el.textContent=recipients[i]+'  '+euros(examples[recipient][i])
      el.setAttribute('aria-pressed',String(i===recipient))
    })
    if(get('equation'))get('equation').textContent='Who gets the extra cent? '+recipients[recipient]+'. Hypothetical total €10.00.'
  }
  function chooseTopic(name){
    topic=name
    current=edition(model,topic)
    const {cover,trail,features}=highlights(current,topic)
    get('cover').innerHTML=cover
    get('reading').innerHTML=trail
    get('featured-investigations-title').innerHTML=features
    all('[data-topic]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.topic===topic)))
    get('topicfilter').value=topic==='All'?'':topic
    if(!manual)picks=suggested()
    example()
    updateIndex()
    sync()
  }
  function indicators(){
    for(const el of all('[data-add]')){
      const id=el.dataset.add,active=picks.some(p=>p.id===id)
      el.textContent=active?'✓ In prompt':picks.length===4?'Change sources':'+ Ask your AI'
      el.setAttribute('aria-pressed',String(active))
      el.setAttribute('aria-label',(active?'Remove from prompt. ':'Select for prompt. ')+lookup(id).title)
    }
    get('jump').textContent='Ask your AI ('+picks.length+') ↑'
    get('automatic').hidden=!manual
  }
  function stats(){
    const count=field.value.match(/\S+/gu)?.length??0
    const dirty=drafts.has(key())
    get('words').textContent=(dirty?'Edited · ':'')+count+' words'
    for(const id of ['quick','copyfull','download'])get(id).disabled=!count||field.disabled
    get('feedback').textContent=[manual?'Manual selection':'Editor’s selection',settings.language[get('language').value],
      picks.length+(picks.length===1?' source':' sources'),dirty?'Edited draft':'Paste into your own AI assistant.'].join(' · ')
    get('status').textContent=''
    notice('')
  }
  function refresh(){
    const generated=compose(model,{picks,recipient,question:custom.value,goal:Number(goal.value),...config(),addons:addons()})
    field.value=generated?(drafts.get(key())??generated):''
    field.disabled=custom.disabled=get('edit').disabled=get('restore').disabled=get('original').disabled=!generated
    field.scrollTop=0
    get('question').textContent=custom.value.trim()||suggestion(selected(),Number(goal.value))
    stats()
  }
  function sync(){
    const rows=selected()
    indicators()
    get('source-count').textContent='Sources ('+rows.length+')'
    const list=rows.map((a,i)=>`<div class="source"><span>${letter(i)}</span>
      ${action(a.title,`data-preview="${a.id}"`)}
      ${action('×',`data-remove="${a.id}" aria-label="Remove ${esc(a.title)}"`)}
      ${a.clip?`<small>${a.clip.from==='summary'?'Summary':'Body'} fragment · “${esc(a.clip.text)}” ${action('Use full summary',`data-full="${a.id}"`)}</small>`:''}</div>`).join('')
    get('sourcebar').innerHTML=list
    get('active').innerHTML=list
    get('premise').textContent=!rows.length?'Choose one to four published articles to build a prompt.':
      rows.some(a=>a.clip)?'Use the selected text and check what the surrounding article can establish.':
      rows.length===2 && rows.some(a=>a.example==='split') && rows.every(a=>a.topics.includes('Money'))?'Compare the hypothetical €10 split with the published examples. Which decision explains who gets the extra cent?':
      rows.length===2 && rows.some(a=>a.project==='KofBank')&&rows.some(a=>a.project==='java-payment-core')?
        'Follow an interrupted transfer and two competing requests. Check what the records establish in each system.':
        rows.length===1?rows[0].bridge:'Read each account on its own terms. Identify the assumptions and evidence behind each decision.'
    all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===goal.value)))
    custom.value=questions.get(scope())??suggestion(rows,Number(goal.value))
    refresh()
  }
  function apply(next,pinned=true){
    if(next.length && !sources(model,next).length)return
    picks=next
    manual=pinned
    sync()
  }
  function investigate(next){
    closeReading()
    apply(next)
    open(editor)
  }
  function manage(){
    pending=picks.slice()
    automatic=!manual
    showChoices()
    open(picker)
  }
  function showChoices(focus){
    const row=(article,i)=>{
      const chosen=i>=0
      return `<div class="choice"><span>${chosen?letter(i):'+'}</span><div>
        ${action(article.title,`data-switch="${article.id}" aria-pressed="${chosen}"`)}
        <small>${esc(article.format+' · '+article.author)}</small></div>
        ${chosen?`<div class="moves">
        ${action('↑',`data-move="-1" data-at="${i}" aria-label="Move source ${letter(i)} up" ${i?'':'disabled'}`)}
        ${action('↓',`data-move="1" data-at="${i}" aria-label="Move source ${letter(i)} down" ${i===pending.length-1?'disabled':''}`)}
        ${action('×',`data-switch="${article.id}" aria-label="Remove source ${letter(i)}"`)}</div>`:''}</div>`
    }
    get('chosen').innerHTML=pending.map(({id},i)=>row(lookup(id),i)).join('')
    get('available').innerHTML=model.articles.filter(a=>!pending.some(p=>p.id===a.id)).map(a=>row(a,-1)).join('')
    get('apply').textContent=pending.length?'Use '+pending.length+(pending.length===1?' source':' sources'):'Apply empty selection'
    get('choice-status').textContent=automatic?'Suggested sources':pending.length+' of 4 selected'
    if(focus)picker.querySelector('[data-switch="'+focus+'"]').focus()
  }
  get('suggested').onclick=()=>{pending=suggested();automatic=true;showChoices()}
  get('wipe').onclick=()=>{pending=[];automatic=false;showChoices()}
  get('apply').onclick=()=>{
    picker.close()
    apply(pending,!automatic)
    if(peek.open)closeReading()
  }
  get('cancel').onclick=()=>picker.close()
  get('automatic').onclick=()=>{apply(suggested(),false);get('manage').focus()}
  function showPreview(a){
    shown=a
    get('preview-title').textContent=a.title
    const fragment=(name,text)=>`<div>${tag(name==='summary'?'Editorial summary':'Article extract')}
      <p tabindex="0" data-text="${name}">${esc(text)}</p>
      ${action('Use this '+(name==='summary'?'summary':'extract'),`data-use="${name}"`)}</div>`
    get('peek').innerHTML=`<p>${esc(a.format+' · '+a.author)}</p>
      ${a.participant?`<small>${esc(a.credits)}</small>`:''}
      ${a.art?action('Enlarge illustration ↗',`data-gallery="${a.id}"`):''}
      <div id="digest">${fragment('summary',a.summary)}${a.extract?fragment('extract',a.extract):''}</div>
      <small>Select words from one passage or use a whole passage above.</small>
      ${action('Use selected passage →','id="clip" disabled')}
      <div class="actions">${read(a)}${toggle(a)}${action('Ask about this →','id="single"')}</div>
      <small id="clip-status" role="status"></small>`
    indicators()
    open(peek)
  }
  function selection(){
    const sel=getSelection()
    if(!sel.rangeCount||sel.isCollapsed)return
    const node=sel.getRangeAt(0).commonAncestorContainer
    const box=(node.nodeType===3?node.parentElement:node).closest?.('[data-text]')
    const text=sel.toString().trim()
    if(box&&peek.contains(box)&&text&&shown[box.dataset.text].includes(text))return {from:box.dataset.text,text}
  }
  let clip
  document.addEventListener('selectionchange',()=>{
    if(!peek.open || document.activeElement===get('clip'))return
    clip=selection()
    get('clip').disabled=!clip
  })
  peek.onpointerdown=e=>{if(e.target.id==='clip')e.preventDefault()}
  function useClip(fragment){
    const others=picks.filter(p=>p.id!==shown.id)
    if(others.length===4){
      get('clip-status').textContent='Four sources selected. Remove a source before adding another.'
      return
    }
    const next={id:shown.id,clip:fragment}
    investigate(others.length===picks.length?[...others,next]:picks.map(p=>p.id===shown.id?next:p))
  }
  function showScene(index){
    scene=(index+images.length)%images.length
    const a=images[scene]
    const b=edition(model,a.topics[0]).index.find(row=>row.id!==a.id && row.topics.some(t=>a.topics.includes(t)))
      ??model.articles.find(row=>row.id!==a.id)
    get('gallery-title').textContent=a.title
    get('position').textContent='Illustration '+(scene+1)+' / '+images.length
    get('scene').innerHTML=`${picture(a,'large')}<p>${esc(a.bridge)}</p><div class="actions">
      ${read(a)}${preview(a)}${action(b?'Investigate together →':'Ask about this →',`data-pair="${b?a.id+','+b.id:a.id}"`)}</div>
      ${b?`<small>Related reading · ${esc(b.title)}</small>`:''}`
    open(gallery)
  }
  gallery.onkeydown=e=>{
    if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();showScene(scene+(e.key==='ArrowRight'?1:-1))}
  }
  get('prev').onclick=()=>showScene(scene-1)
  get('next').onclick=()=>showScene(scene+1)
  root.addEventListener('click',e=>{
    const button=e.target.closest('button,[data-gallery]')
    if(!button)return
    const d=button.dataset
    if(d.gallery){
      if(e.metaKey||e.ctrlKey||e.shiftKey)return
      e.preventDefault()
      showScene(images.findIndex(a=>a.id===d.gallery))
    }
    if(d.preview){
      if(gallery.open)gallery.close()
      showPreview(lookup(d.preview))
    }
    if(d.topic)chooseTopic(d.topic)
    if(d.cent){recipient=Number(d.cent);example();sync()}
    if(d.mode){goal.value=d.mode;sync()}
    if(d.pair)investigate(d.pair.split(',').map(id=>({id})))
    if('choose' in d)manage()
    if(d.add){
      if(picks.some(p=>p.id===d.add))apply(picks.filter(p=>p.id!==d.add))
      else if(picks.length===4){manage();get('choice-status').textContent='Four sources selected. Remove one to make room.'}
      else apply([...picks,{id:d.add}])
    }
    if(d.remove||d.full){
      apply(d.full?picks.map(p=>p.id===d.full?{id:p.id}:p):picks.filter(p=>p.id!==d.remove))
      ;(editor.open?editor:get('ask')).querySelector('[data-choose]').focus({preventScroll:true})
    }
    if(d.switch){
      const index=pending.findIndex(p=>p.id===d.switch)
      if(index!==-1)pending.splice(index,1)
      else if(pending.length===4){get('choice-status').textContent='Four sources selected. Remove one to make room.';return}
      else pending.push({id:d.switch})
      automatic=false
      showChoices(d.switch)
    }
    if(d.move){
      const i=Number(d.at),j=i+Number(d.move)
      const [moved]=pending.splice(i,1)
      pending.splice(j,0,moved)
      automatic=false
      showChoices(moved.id)
    }
    if(button.id==='single')investigate([{id:shown.id}])
    if(button.id==='clip'&&clip)useClip(clip)
    if(d.use)useClip({from:d.use,text:shown[d.use]})
  })
  goal.onchange=sync
  for(const input of [...Object.keys(settings).map(get),...all('fieldset input')])input.onchange=refresh
  custom.oninput=()=>{questions.set(scope(),custom.value);refresh()}
  get('original').onclick=()=>{questions.delete(scope());sync()}
  field.oninput=()=>{drafts.set(key(),field.value);stats()}
  get('restore').onclick=()=>{drafts.delete(key());refresh();field.focus();get('status').textContent='Prompt restored.'}
  get('edit').onclick=()=>open(editor)
  get('quick').onclick=get('copyfull').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(field.value)
      if(editor.open)get('status').textContent='Copied.'
      else notice('Copied.')
    }catch{
      if(!editor.open)open(editor)
      field.focus()
      field.select()
      get('status').textContent='Clipboard unavailable. Copy the selected text manually.'
    }
  }
  get('download').onclick=()=>{
    const link=document.createElement('a')
    link.download='FinKore-Articles.txt'
    link.href=URL.createObjectURL(new Blob([field.value],{type:'text/plain;charset=utf-8'}))
    link.click()
    get('status').textContent='Download requested.'
    setTimeout(()=>URL.revokeObjectURL(link.href),10000)
  }
  example()
  sync()
  root.dataset.ready=''
}
const root=document.querySelector('.article-index[data-model]')
if(root)setup(root)

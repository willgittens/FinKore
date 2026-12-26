// SPDX-License-Identifier: MPL-2.0
// Enhance the static About reader with one in-memory investigation editor.
'use strict'

;(()=>{
  if(typeof aboutPrompts!=='function')return
  const root=document.querySelector('#about')
  const q=selector=>root.querySelector(selector)
  const dialog=q('dialog')
  const settings=JSON.parse(dialog.dataset.settings)
  const {readings,sections,topics,objectives,angles,flags,formats,languages,passages}=settings
  function readPassage(item,piece){
    item.tag=piece.querySelector('.rubric').textContent
    item.title=piece.querySelector('h3,h4').textContent
    item.paragraphs=Array.from(piece.querySelectorAll('p:not(.rubric)'),p=>p.textContent)
  }
  for(const [key,items] of Object.entries(readings)){
    const pieces=q('[data-readings="'+key+'"]').querySelectorAll('.piece')
    items.forEach((item,i)=>readPassage(item,pieces[i]))
  }
  readPassage(settings.maintainer,q('#maintainer .piece'))
  const {order,minimum,applicable,notebook}=aboutPrompts(settings)
  const e=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  const action=(label,attrs)=>`<button type="button" data-js ${attrs}>${e(label)}</button>`
  const book=notebook(root.dataset.study==='true')
  let current=book.open('role'),opener

  function select(id,label,items){
    return `<label>${label}<select id="${id}">${items.map((x,i)=>`<option value="${i}">${e(x.label??x)}</option>`).join('')}</select></label>`
  }
  const tick=(key,i,label)=>`<label class="tick"><input type="checkbox" data-${key}="${i}" />${e(label)}</label>`
  dialog.innerHTML=`<div class="bar"><h2 id="editor-heading">Ask your AI<span>.</span></h2>${action('Close ×','data-close autofocus')}</div>
    <div class="builder">
      <div><div class="choices tabs">${action('Investigation','data-tab="investigation" aria-controls="investigation"') }
        ${action('Context & notes','data-tab="settings" aria-controls="settings"')}</div>
        <div id="investigation">
          ${select('aim','Investigation',objectives)}${select('angle','Challenge angle',angles)}
          <fieldset><legend>Topics in reading order</legend>
            <div class="topics">${book.available.map(i=>tick('topic',i,topics[i].label)).join('')}</div>
            <div class="links">${action('All topics','data-all')}${action('Suggested topics','data-suggested')}${action('Reverse order','data-reverse')}</div>
            <p role="status" id="minimum"></p>
          </fieldset>
          <label>Your question<textarea id="question" rows="2"></textarea></label>
          <div class="pair">${select('language','Answer in',languages)}${select('format','Format',formats)}</div>
        </div>
        <div id="settings">
          ${select('passage','Passage from this page',passages)}
          ${flags.map((x,i)=>tick('flag',i,x)).join('')}
          <label>Reader notes<textarea rows="4" id="notes" placeholder="Add a local policy or a question. Leave out confidential information."></textarea></label>
          <p>Drafts stay in this tab until you reload or leave. Review the text before sharing.</p>
        </div>
      </div>
      <div>
        <label for="draft">Editable prompt</label><p class="order"></p>
        <textarea id="draft" spellcheck="false"></textarea>
        <div class="links">${action('Copy prompt','data-copy class="primary"')}${action('Download .txt ↓','data-download')}${action('Reset','data-reset')}</div>
        <p class="notice" role="status"></p>
      </div>
    </div>`

  function tab(active){
    for(const button of dialog.querySelectorAll('[data-tab]')){
      const selected=button.dataset.tab===active
      button.setAttribute('aria-pressed',selected)
      q('#'+button.dataset.tab).hidden=!selected
    }
  }
  function stats(message='Nothing is sent automatically.'){
    const value=q('#draft').value.trim()
    for(const button of root.querySelectorAll('[data-copy],[data-download]'))button.disabled=!value
    q('dialog .notice').textContent=(value?value.split(/\s+/).length:0)+' words · '+message
  }
  function preview(){
    const {goal}=current.ctx
    q('#objective').textContent='Ask across topics / '+objectives[goal].label
    q('#suggestion').textContent=current.question().trim()||objectives[goal].question
    q('#instruction').textContent=objectives[goal].instruction
    q('#draft').value=current.text()
    q('#ask .spread .notice').textContent='Copy this prompt into your preferred AI assistant.'
    stats()
  }
  function sync(){
    const {config,ctx,draft}=current
    for(const field of ['angle','language','format'])q('#'+field).value=config[field]
    q('#aim').value=ctx.goal
    q('#angle').parentElement.hidden=ctx.goal!==5
    q('#passage').value=sections.indexOf(ctx.section)
    q('#notes').value=draft.notes
    q('#question').value=current.question()
    q('#minimum').textContent=''
    for(const input of dialog.querySelectorAll('[data-topic]'))input.checked=config.ids.includes(+input.dataset.topic)
    for(const input of dialog.querySelectorAll('[data-flag]')){
      const i=+input.dataset.flag
      input.checked=config.flags[i]
      input.parentElement.hidden=!applicable(ctx,config.ids,i)
    }
    for(const label of root.querySelectorAll('.order'))label.textContent=order(config.ids)
    for(const b of root.querySelectorAll('[data-select="goal"]'))b.setAttribute('aria-pressed',+b.dataset.choice===ctx.goal)
    preview()
  }
  function show(button){
    opener=button
    tab('investigation')
    dialog.showModal()
    dialog.scrollTop=0
  }
  dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}))
  function choose(key,i){
    if(key==='goal'){
      current=book.open(sections[objectives[i].passage],i)
      q('#reading-status').textContent=objectives[i].label+'. '+current.question()
    }else{
      current=book.select(key,i)
      q('[data-readings="'+key+'"]').querySelectorAll('.reading').forEach((panel,n)=>{
        panel.classList.toggle('current',n===i)
      })
      for(const b of root.querySelectorAll('[data-select="'+key+'"]'))b.setAttribute('aria-pressed',+b.dataset.choice===i)
      if(key==='chapter')q('[data-next]').textContent=i===3?'First chapter ↺':'Next chapter →'
      q('#reading-status').textContent=current.ctx.item.title+' '+current.ctx.item.paragraphs.join(' ')
    }
    sync()
  }
  dialog.addEventListener('input',({target:t})=>{
    if(t.id==='draft'){
      current.edit(t.value)
      stats('Edited version saved in this tab.')
    }else if(t.id==='notes'||t.id==='question'){
      current.draft[t.id]=t.value
      preview()
    }
  })
  dialog.addEventListener('change',({target:t})=>{
    if(t.id==='aim')current=book.open(current.ctx.section,+t.value,current)
    else if(t.id==='passage')current=book.open(sections[+t.value],current.ctx.goal,current)
    else if(t.dataset.topic!==undefined){
      if(!current.toggle(+t.dataset.topic)){
        t.checked=true
        q('#minimum').textContent=minimum(current.ctx.goal)===2?'Choose at least two topics.':'Choose at least one topic.'
        return
      }
    }else if(t.dataset.flag!==undefined)current.config.flags[+t.dataset.flag]=t.checked
    else if(['angle','language','format'].includes(t.id))current.config[t.id]=+t.value
    else return
    sync()
  })
  async function copy(button){
    const draft=q('#draft')
    try{
      await navigator.clipboard.writeText(draft.value)
      if(dialog.open)stats('Prompt copied.')
      else q('#ask .spread .notice').textContent='Prompt copied.'
    }catch{
      if(!dialog.open)show(button)
      draft.focus()
      draft.select()
      stats('Clipboard unavailable. Copy the selected prompt manually.')
    }
  }
  root.addEventListener('click',event=>{
    const button=event.target.closest('button')
    if(!button)return
    const d=button.dataset
    if('select' in d)return choose(d.select,+d.choice)
    if('next' in d)return choose('chapter',(book.state.chapter+1)%readings.chapter.length)
    if('ask' in d){
      if(d.ask){
        current=book.launch(d.ask,d.goal===''?undefined:+d.goal)
        sync()
      }
      return show(button)
    }
    if('tab' in d)return tab(d.tab)
    if('close' in d)return dialog.close()
    if('copy' in d)return copy(button)
    if('download' in d){
      const link=document.createElement('a')
      link.href=URL.createObjectURL(new Blob([q('#draft').value],{type:'text/plain;charset=utf-8'}))
      link.download='FinKore-About-Prompt.txt'
      link.click()
      setTimeout(()=>URL.revokeObjectURL(link.href),1000)
      return stats('Prompt exported.')
    }
    if('all' in d)current.config.ids=book.available.slice()
    else if('suggested' in d)current.config.ids=current.defaults.slice()
    else if('reverse' in d)current.config.ids.reverse()
    else if('reset' in d)current.reset()
    else return
    sync()
  })
  sync()
  root.dataset.ready=''
})()

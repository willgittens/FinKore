// SPDX-License-Identifier: MPL-2.0
// Enhance the static Network reader with one in-memory investigation editor.
'use strict'

;(()=>{
  if(typeof networkNotebook!=='function')return
  const root=document.querySelector('#network')
  const q=selector=>root.querySelector(selector)
  const dialog=q('dialog')
  const settings=JSON.parse(dialog.dataset.settings)
  const {items,topics,stories,objectives,angles,flags,formats,languages,passages}=settings
  const book=networkNotebook(settings,new URL(location.href).searchParams.get('question'))
  const {state}=book
  const all=selector=>root.querySelectorAll(selector)
  let current=book.current,opener
  const e=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  const action=(label,attrs)=>`<button type="button" data-js ${attrs}>${e(label)}</button>`
  function select(id,label,items){
    return `<label>${label}<select id="${id}">${items.map((x,i)=>`<option value="${i}">${e(x.label??x)}</option>`).join('')}</select></label>`
  }
  const tick=(key,i,label)=>`<label class="tick"><input type="checkbox" data-${key}="${i}" />${e(label)}</label>`
  dialog.innerHTML=`<div class="bar"><h2 id="editor-heading">Ask your AI<span>.</span></h2>${action('Close ×','data-close autofocus')}</div>
    <div class="builder">
      <div><div class="choices pills tabs">${action('Investigation','data-tab="investigation" aria-controls="investigation"') }
        ${action('Context & notes','data-tab="settings" aria-controls="settings"')}</div>
        <div id="investigation">
          ${select('aim','Investigation',objectives)}${select('angle','Challenge angle',angles)}
          <fieldset><legend>Topics in reading order</legend>
            <div class="topics">${topics.map(t=>tick('topic',t.key,t.label)).join('')}</div>
            <div class="links">${action('All topics','data-all')}${action('Suggested topics','data-suggested')}${action('Reverse order','data-reverse')}</div>
            <p role="status" id="minimum"></p>
          </fieldset>
          <label>Your question<textarea id="question" rows="2"></textarea></label>
          <div class="pair">${select('language','Answer in',languages)}${select('format','Format',formats)}</div>
        </div>
        <div id="settings">
          ${select('passage','Context from this page',passages)}
          ${flags.map((x,i)=>tick('flag',i,x)).join('')}
          <label>Reader notes<textarea rows="4" id="notes" placeholder="Add a local policy or a question. Leave out confidential information."></textarea></label>
          <p>Drafts stay in this tab until you reload or leave. Remove private details before using an external AI assistant.</p>
        </div>
      </div>
      <div>
        <label for="draft">Editable prompt</label><p class="order"></p>
        <textarea id="draft" spellcheck="false"></textarea>
        <div class="links">${action('Copy prompt','data-copy="prompt" class="primary"')}${action('Download .txt ↓','data-download')}${action('Reset','data-reset')}</div>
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
    for(const button of root.querySelectorAll('[data-copy="prompt"],[data-download]'))button.disabled=!value
    q('dialog .notice').textContent=(value?value.split(/\s+/).length:0)+' words · '+message
  }
  function preview(){
    const goal=objectives[current.goal]
    q('#objective').textContent='Network / '+goal.label
    q('#suggestion').textContent=current.question().trim()||goal.question
    q('#instruction').textContent=goal.instruction
    q('#draft').value=current.text()
    q('#ask .spread .notice').textContent='Copy this prompt into your preferred AI assistant.'
    stats()
  }
  function sync(){
    const {config,goal,passage}=current
    for(const field of ['angle','language','format'])q('#'+field).value=config[field]
    q('#aim').value=goal
    q('#angle').parentElement.hidden=goal!==5
    q('#passage').value=passage
    q('#notes').value=current.notes
    q('#question').value=current.question()
    q('#minimum').textContent=''
    for(const input of all('[data-topic]'))input.checked=config.ids.includes(input.dataset.topic)
    for(const input of all('[data-flag]')){
      const i=+input.dataset.flag
      input.checked=config.flags[i]
      input.disabled=!book.applicable(current,i)
      input.parentElement.hidden=input.disabled&&i<6
    }
    for(const label of all('.order'))label.textContent=config.ids.map(key=>book.topic(key).label).join(' → ')
    for(const b of all('[data-pick="goal"]'))b.setAttribute('aria-pressed',+b.dataset.choice===goal)
    preview()
  }
  function show(button,settingsTab=false){
    opener=button
    tab(settingsTab?'settings':'investigation')
    dialog.showModal()
    dialog.scrollTop=0
  }
  dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}))
  function updateWriting(id){
    const value=q('#'+id).value
    q(`[data-copy="${id}"]`).disabled=!(id==='memo'?book.storyText():value.trim())
    q(`[data-fill="${id}"]`).disabled=!!value
    q(`[data-clear="${id}"]`).disabled=!value
    q('#'+id+'-status').replaceChildren()
    if(id==='memo'){
      q('#progress').textContent=book.story.filter(s=>s.trim()).length+' of '+stories.length+' parts written. Copy story includes completed parts.'
    }else{
      const {checks}=book.note()
      for(const check of all('[data-check]'))check.checked=checks[check.dataset.check]
      q('#checks').textContent=checks.filter(Boolean).length+' of '+checks.length+' reviewed · You decide what to share.'
    }
  }
  function paint(){
    for(const el of all('[data-panel]'))el.hidden=state[el.dataset.panel]!==+el.dataset.choice
    for(const b of all('[data-pick]'))b.setAttribute('aria-pressed',state[b.dataset.pick]===+b.dataset.choice)
    q('[data-next="memory"]').textContent=state.memory===stories.length-1?'Back to the start ↺':'Next part →'
    q('#memo').value=book.story[state.memory]
    q('#memo').placeholder=stories[state.memory].sample
    updateWriting('memo')
    const item=book.item()
    if(item){
      for(const el of all('.context'))el.textContent=item.name+' / '+book.contribution().name
      q('#note-title').textContent=item.title
      q('#example').textContent=book.example()
      q('#note').value=book.note().text
      q('#discussion').href=item.discussion||settings.discuss
      updateWriting('note')
    }
    sync()
  }
  function choose(key,i){
    if(key==='goal'){
      current=book.open(i)
      sync()
    }else{
      current=book.select(key,i)
      // Share via the question's stable permalink. Selecting a topic should
      // not navigate, reload a local file or refresh the site's favicon.
      paint()
    }
    q('#network-status').textContent=key==='issue'?book.item().headline+' '+book.item().title:
      objectives[current.goal].label+'. '+current.question()
  }
  function write(id,value){
    book.write(id,value)
    updateWriting(id)
    sync()
  }
  root.addEventListener('input',({target:t})=>{
    if(t.id==='memo'||t.id==='note')write(t.id,t.value)
    else if(t.id==='draft'){
      current.edit(t.value)
      stats('Edited version saved in this tab.')
    }else if(t.id==='notes'||t.id==='question'){
      if(t.id==='notes')current.notes=t.value
      else current.custom=t.value
      preview()
    }
  })
  root.addEventListener('change',({target:t})=>{
    if('check' in t.dataset){
      book.note().checks[t.dataset.check]=t.checked
      return updateWriting('note')
    }
    if(t.id==='aim'){
      current=book.open(+t.value)
      if([7,14].includes(current.goal)&&(book.storyText()||book.note().text.trim()))tab('settings')
    }else if(t.id==='passage')current=book.open(current.goal,+t.value)
    else if('topic' in t.dataset){
      if(!current.toggle(t.dataset.topic)){
        t.checked=true
        q('#minimum').textContent=book.minimum(current.goal)===2?'Choose at least two topics.':'Choose at least one topic.'
        return
      }
    }else if('flag' in t.dataset)current.config.flags[+t.dataset.flag]=t.checked
    else if(['angle','language','format'].includes(t.id))current.config[t.id]=+t.value
    else return
    sync()
  })
  async function copy(button,id){
    const prompt=id==='prompt'
    const text=prompt?q('#draft').value:id==='memo'?book.storyText():book.note().text
    const status=q(prompt?'#ask .spread .notice':'#'+id+'-status')
    try{
      await navigator.clipboard.writeText(text)
      if(prompt&&dialog.open)stats('Prompt copied.')
      else status.textContent='Copied. Review before sharing.'
    }catch{
      let area=q('#draft')
      if(prompt){
        if(!dialog.open)show(button)
        stats('Clipboard unavailable. Copy the selected prompt manually.')
      }else{
        area=document.createElement('textarea')
        area.setAttribute('aria-label','Text to copy')
        area.readOnly=true
        area.value=text
        status.replaceChildren('Select and copy the text below.',area)
      }
      area.focus()
      area.select()
    }
  }
  root.addEventListener('click',event=>{
    const jump=event.target.closest('a[href="#write"]')
    if(jump){
      choose('format',jump.closest('#roles')?3:state.path===1?0:2)
      return
    }
    const button=event.target.closest('button')
    if(!button)return
    const d=button.dataset
    if(d.pick)return choose(d.pick,+d.choice)
    if(d.next)return choose(d.next,(state[d.next]+1)%(d.next==='issue'?items:stories).length)
    if(d.fill||d.clear){
      const id=d.fill||d.clear,area=q('#'+id)
      if(d.fill&&area.value)return
      area.value=d.clear?'':id==='memo'?stories[state.memory].sample:book.example()
      write(id,area.value)
      area.focus()
      return
    }
    if('ask' in d){
      if(d.ask!==''){
        const goal=d.ask==='format'?book.contribution().goal:+d.ask
        current=book.open(goal,+d.passage)
        sync()
      }
      const relevant=[7,14].includes(current.goal)?book.storyText()||book.note().text.trim():
        current.passage===4?book.storyText():current.passage===6&&book.note().text.trim()
      return show(button,!!relevant)
    }
    if(d.tab)return tab(d.tab)
    if('close' in d)return dialog.close()
    if(d.copy)return copy(button,d.copy)
    if('download' in d){
      const link=document.createElement('a')
      link.href=URL.createObjectURL(new Blob([q('#draft').value],{type:'text/plain;charset=utf-8'}))
      link.download='FinKore-Network-Prompt.txt'
      link.click()
      setTimeout(()=>URL.revokeObjectURL(link.href),1000)
      return stats('Prompt exported.')
    }
    if('all' in d)current.config.ids=topics.map(t=>t.key)
    else if('suggested' in d)current.config.ids=current.defaults.slice()
    else if('reverse' in d)current.config.ids.reverse()
    else if('reset' in d)current.reset()
    else return
    sync()
  })
  if(!items.length){
    for(const i of [2,3,6,7])q('#passage').options[i].disabled=true
    for(const i of [2,3,5,11,12]){
      q('#aim').options[i].disabled=true
      q(`[data-pick="goal"][data-choice="${i}"]`).hidden=true
    }
  }
  paint()
  root.dataset.ready=''
})()

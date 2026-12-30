// SPDX-License-Identifier: MPL-2.0
import { ai, examples, gallery } from './governance-edition.js'
import { newReader, newFilters, cases, matrixSet, pick, decide, retry, entry, response, changePair, pin, wordCount, publicRow, csv, noteText, recordText } from './governance-model.js'
import { configure, changeScope, promptState, taskName } from './governance-prompts.js'
import { sections, rows, panel, draftNotice } from './governance-view.js'

function enhance(root){
  const find=q=>root.querySelector(q),modal=find('dialog')
  const documents=JSON.parse(root.dataset.documents)
  let s=newReader(documents),active='',restore
  configure(s,0)
  function render(...ids){
    for(const id of ids){
      if(id==='entries')find('#entries').innerHTML=rows(s)
      else find('#'+id).innerHTML=sections[id](s)
    }
  }
  function syncCase(){
    render('chain','exhibit','lab','fork','ask')
  }
  function selectCase(id){
    if(!pick(s,id))return
    configure(s,0)
    syncCase()
    find('.announcement').textContent=entry(s,id).topic+' · Proposal'
  }
  function collection(official){
    Object.assign(s,newFilters(),{official,span:0})
    render('archive','matrix')
  }
  function remember(el){
    const area=el.closest('section,dialog,.mast,.sources')
    const {action,value,field}=el.dataset
    const selector=field?'[data-field="'+field+'"]':'[data-action="'+action+'"][data-value="'+(value??'')+'"]'
    const i=[...area.querySelectorAll(selector)].indexOf(el)
    const y=el.getBoundingClientRect().top,top=area.getBoundingClientRect().top
    return ()=>{
      const target=el.isConnected?el:area.querySelectorAll(selector)[i]??area.querySelector('[aria-pressed=true]')??area
      if(area!==modal&&!modal.open)window.scrollBy(0,target.matches(selector)?target.getBoundingClientRect().top-y:area.getBoundingClientRect().top-top)
      target.focus({preventScroll:true})
    }
  }
  function refreshPrompt(){
    const {context,error,edited,text}=promptState(s),box=find('#out')
    find('.excerpt').textContent=context
    find('.notice').textContent=error||(!text.trim()?'Enter prompt text or use Reset text.':
      (s.project?'Project records. Verify scope against the decision log.':'Illustrative records. No official decisions or votes.')+
      (s.recommendation?' Includes your calls and reasoning.':'')+(s.objectionNotes?' Includes your objection notes.':''))
    box.disabled=!!error
    if(box.value!==text)box.value=text
    find('#wc').textContent=(text.trim()?text.trim().split(/\s+/).length:0)+' words · '+(edited?'Edited':'Generated')
    for(const el of modal.querySelectorAll('#actions button'))el.disabled=!!error||!text.trim()
    find('#copyMessage').replaceChildren()
  }
  function show(name,keep=false){
    const y=modal.scrollTop,expanded=find('.inspect')?.open
    const [title,body,cls='']=panel(s,name)
    active=name
    modal.className=cls
    find('#dialogtag').textContent=title
    find('.panel').innerHTML=body
    find('#copyMessage').replaceChildren()
    if(name==='editor'){
      find('#question').value=s.question
      find('.inspect').open=keep&&expanded
      refreshPrompt()
    }

    if(!modal.open)modal.showModal()
    modal.scrollTop=keep?y:0
    if(!keep)find('.close').focus({preventScroll:true})
  }
  function close(){
    if(!modal.open)return
    modal.close()
    active=''
    find('.panel').replaceChildren()
    find('#copyMessage').replaceChildren()
    restore?.()
  }
  function go(id){
    close()
    const target=find('#'+id)
    target.focus({preventScroll:true})
    target.scrollIntoView()
  }
  function flip(step){
    s.slide=(s.slide+step+gallery.length)%gallery.length
    show('zoom',true)
  }
  function save(kind){
    let text,ext='txt',mime='text/plain'
    if(['csv','json'].includes(kind)){
      const rows=matrixSet(s).map(publicRow)
      if(rows.length<2)return
      ext=kind
      mime=kind==='csv'?'text/csv':'application/json'
      text=kind==='csv'?csv(rows):JSON.stringify(rows,null,2)
    }else if(kind==='note')text=noteText(s)
    else if(kind==='record')text=recordText(entry(s,s.record))
    else{
      text=promptState(s).text
      if(!text.trim())return
      if(kind==='markdown'){
        ext='md'
        mime='text/markdown'
        text='# '+taskName(s,s.task)+'\n\n'+text
      }
    }
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([text],{type:mime+';charset=utf-8'}))
    a.download='FinKore-governance-'+kind+'.'+ext
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  }
  async function copy(){
    const box=find('#out'),text=promptState(s).text
    if(!text.trim())return
    try{
      await navigator.clipboard.writeText(text)
      if(box.isConnected)find('#copyMessage').textContent='Prompt copied.'
    }catch{
      if(!box.isConnected)return
      box.focus()
      box.select()
      find('#copyMessage').textContent='Clipboard unavailable. Text selected. Use Ctrl+C or ⌘C.'
    }
  }
  function inContext(){
    const g=gallery[s.slide]
    if(g.section==='chain'){
      s.stage=['journal','investigate','interview','postings'].indexOf(g.key)
      render('chain')
    }
    if(g.section==='lab'){
      const id=examples.find(n=>n.art===g.key).id
      if(id!==s.active)selectCase(id)
    }
    go(g.section)
    if(g.key==='table'){
      restore=remember(find('#exhibit [data-action=counter]'))
      show('counter')
    }
  }
  function reveal(){
    const id=location.hash.slice(1),el=document.getElementById(id)
    if(!el||!root.contains(el))return
    if(el.matches('section'))return go(id)
    if(!find('.sources').contains(el))return
    close()
    for(let node=el;node!==root;node=node.parentElement){
      if(node.matches('details'))node.open=true
    }
    el.scrollIntoView()
  }
  window.addEventListener('hashchange',reveal)
  root.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]')
    if(!a)return
    e.preventDefault()
    const hash=a.hash
    close()
    if(location.hash===hash)reveal()
    else location.hash=hash
  })
  reveal()
  root.addEventListener('input',({target:t})=>{
    if(t.id==='query'){
      s.query=t.value
      render('entries')
    }else if(t.id==='reason'){
      response(s).reason=t.value
    }else if(t.id==='note'||t.id==='editorNote'){
      response(s).note=t.value
      if(t.id==='editorNote'){
        find('#note').value=t.value
        refreshPrompt()
      }
      find('#draftNotice').textContent=draftNotice(s)
    }else if(t.id==='question'){
      s.question=t.value
      refreshPrompt()
    }else if(t.id==='out'){
      s.edits.set(promptState(s).key,t.value)
      refreshPrompt()
    }
  })
  root.addEventListener('change',({target:t})=>{
    const field=t.dataset.field
    if(!field)return
    const i=Number(t.value),focus=remember(t)
    if(field==='filter'||field==='onlySaved'){
      s[field]=field==='filter'?i:t.checked
      render('entries')
      return
    }
    if(field==='ground'){
      response(s).ground=i
      return
    }
    if(field.startsWith('side')){
      changePair(s,Number(field.at(-1)),t.value,active?s.project:s.official)
      render('matrix')
    }else if(field.startsWith('pin-')){
      pin(s,field.slice(4))
      render('matrix','entries')
    }else if(field==='current'){
      const n=cases(s,s.project)[i]
      if(s.project)s.document=n.id
      else {pick(s,n.id);syncCase()}
    }else if(field==='task')configure(s,i,{keep:true})
    else if(field==='scope')changeScope(s,i+Number(ai.tasks[s.task].multiOnly))
    else if(field==='call'){
      if(i)decide(s,i-1)
      else retry(s)
      syncCase()
    }else{
      s[field]=t.type==='checkbox'?t.checked:i
      if(field==='outcome'&&!s.outcome)s.exception=false
    }
    render('ask')
    if(active)show(active,true)
    focus()
  })
  modal.addEventListener('cancel',e=>{e.preventDefault();close()})
  modal.addEventListener('keydown',e=>{
    if(active!=='zoom'||!['ArrowRight','ArrowLeft'].includes(e.key))return
    e.preventDefault()
    const focus=remember(e.target)
    flip(e.key==='ArrowRight'?1:-1)
    focus()
  })
  root.addEventListener('click',e=>{
    const el=e.target.closest('button[data-action]')
    if(!el||el.disabled)return
    const {action,value}=el.dataset,i=Number(value),focus=remember(el)
    if(!modal.open)restore=focus
    switch(action){
      case 'close':return close()
      case 'go':return go(value)
      case 'editor':case 'help':case 'counter':return show(action)
      case 'guide':s.guide=value;s.point=0;return show('guide')
      case 'point':s.point=i;show('guide',true);break
      case 'zoom':s.slide=gallery.findIndex(g=>g.key===value);return show('zoom')
      case 'flip':flip(i);break
      case 'context':return inContext()
      case 'step':
        s.stage=i
        render('chain')
        return find('.step[aria-pressed=true]').focus({preventScroll:true})
      case 'evidence':s.stage=1;render('chain');return go('chain')
      case 'case':selectCase(examples[i].id);break
      case 'next':
        selectCase(examples[(examples.findIndex(n=>n.id===s.active)+1)%examples.length].id)
        return go('chain')
      case 'skip':case 'decide':
        decide(s,action==='skip'?-1:i)
        syncCase()
        go('lab')
        return find('#reaction').focus({preventScroll:true})
      case 'retry':
        retry(s)
        configure(s,0)
        syncCase()
        return go('lab')
      case 'extra':
        response(s).reveal=true
        render('lab')
        return find('#exception').focus()
      case 'record':
        s.record=value
        if(!entry(s,value).official&&s.active!==value)selectCase(value)
        return show('record')
      case 'review':selectCase(value);return go('lab')
      case 'compare':
        if(s.official!==!!entry(s,value).official)collection(!s.official)
        changePair(s,0,value)
        s.span=0
        render('matrix','ask')
        return go('matrix')
      case 'saved':s.span=1;render('matrix');return go('matrix')
      case 'span':case 'angle':s[action]=i;render('matrix');break
      case 'collection':collection(!s.official);break
      case 'pin':
        pin(s,value)
        render('matrix','entries','ask')
        find('.announcement').textContent=s.saved.has(value)?'Saved.':'Removed from saved records.'
        break
      case 'clear':Object.assign(s,newFilters());render('archive');break
      case 'inquire':
        if(entry(s,value).official){
          s.document=value
          configure(s,7,{project:true})
        }else selectCase(value)
        render('ask')
        return show('editor')
      case 'compareAI':
        configure(s,i,{scope:s.span+1,project:s.official})
        render('ask')
        return show('editor')
      case 'group':case 'task':case 'launch':
        configure(s,action==='group'?ai.groupsTasks[i][0]:i,{keep:action!=='launch'})
        render('ask')
        if(action==='launch')return show('editor')
        break
      case 'jump':
        find('#out:not(:disabled)')?.focus({preventScroll:true})
        return find('.preview').scrollIntoView()
      case 'clearQuestion':s.question='';find('#question').value='';return refreshPrompt()
      case 'resetText':s.edits.delete(promptState(s).key);return refreshPrompt()
      case 'save':return save(value)
      case 'copy':return copy()
    }
    focus()
  })
  window.addEventListener('pagehide',()=>{
    close()
    s=newReader(documents)
    configure(s,0)
    render(...Object.keys(sections))
    find('.announcement').textContent=''
  })
}
enhance(document.querySelector('.governance'))

// SPDX-License-Identifier: MPL-2.0
import { ai, gallery } from './roadmap-edition.js'
import { planTopics, newReader, topic, study, chapters, choose, current, focusNote, rangeChange, scenario, proposed, checks, reviewText, matrixRows, csv } from './roadmap-model.js'
import { configure, changeScope, promptState, studyTask } from './roadmap-prompts.js'
import { sections, phases, windowStart, results, panel } from './roadmap-view.js'

function enhance(root){
  const find=q=>root.querySelector(q),modal=find('dialog'),planning=find('#planning')
  const plan=planTopics(root.dataset.planning)
  let s=newReader(plan),active='',restore
  configure(s,1)

  function render(...ids){
    for(const id of ids)find('#'+id).innerHTML=sections[id](s)
  }
  function sync(){
    if(!topic(s).example){
      if(studyTask(s.task))configure(s,1)
      s.story=s.financialCase=false
    }
    render(...Object.keys(sections))
  }
  function selectTrack(index){
    const old=current(s)
    choose(s,index)
    if(current(s).phase!==old.phase)find('.announcement').textContent=
      'No matching stage. Showing '+current(s).short+' in '+topic(s).title+'.'
  }
  function activateStudy(){
    if(!topic(s).example){
      focusNote(s,study(s).test)
      sync()
    }
  }
  function deepLink(){
    const id=location.hash.slice(1),target=document.getElementById(id)
    if(!target)return
    if(!planning.contains(target)){
      if(target.matches('.roadmap > section'))go(id)
      return
    }
    close()
    if(focusNote(s,id)){
      sync()
      go('case')
    }else{
      planning.open=true
      target.scrollIntoView()
    }
  }
  window.addEventListener('hashchange',deepLink)
  root.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]')
    if(a?.hash===location.hash){
      e.preventDefault()
      if(planning.contains(document.getElementById(a.hash.slice(1))))deepLink()
      else go(a.hash.slice(1))
    }
  })
  deepLink()
  function remember(el){
    const area=el.closest('section,dialog,.mast')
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
      'Review the sources before sharing. Uncheck optional details to shorten the prompt.')
    box.disabled=!!error
    if(box.value!==text)box.value=text
    find('#wc').textContent=(text.trim()?text.trim().split(/\s+/).length:0)+' words · '+(edited?'Edited':'Generated')
    for(const el of modal.querySelectorAll('#actions button'))el.disabled=!!error||!text.trim()
    find('#copyMessage').replaceChildren()
  }
  function show(name,keep=false){
    const listOpen=find('.picklist')?.parentElement.open
    const y=modal.scrollTop,expanded=find('.inspect')?.open,scroll=find('.picklist')?.scrollTop
    const [title,body,cls='']=panel(s,name)
    active=name
    modal.className=cls
    find('#dialogtag').textContent=title
    find('.panel').innerHTML=body
    find('#copyMessage').replaceChildren()
    if(name==='editor'){
      find('#question').value=s.question
      find('.inspect').open=keep&&expanded
      if(keep&&find('.picklist')){
        find('.picklist').parentElement.open=listOpen??true
        find('.picklist').scrollTop=scroll||0
      }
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
      const rows=matrixRows(s)
      if(rows.length<2)return
      ext=kind
      mime=kind==='csv'?'text/csv':'application/json'
      text=kind==='csv'?csv(rows):JSON.stringify({entries:rows},null,2)
    }else if(kind==='review')text=reviewText(s)
    else{
      text=promptState(s).text
      if(!text.trim())return
      if(kind==='markdown'){
        ext='md'
        mime='text/markdown'
        text='# '+ai.tasks[s.task].title+'\n\n'+text
      }
    }
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([text],{type:mime+';charset=utf-8'}))
    a.download='FinKore-roadmap-'+kind+'.'+ext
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
      const match=chapters(s).find(n=>n.art===g.key)||s.records.find(n=>n.art===g.key)
      if(match)focusNote(s,match.id)
    }else if(['lab','invite'].includes(g.section)){
      const t=s.topics.find(t=>t.example&&(t.lab[3]===g.key||t.cover[6]===g.key))
      if(t&&t!==topic(s))focusNote(s,t.test)
    }
    sync()
    go(g.section)
  }
  function setItem(set,id,on){
    if(on)set.add(id)
    else set.delete(id)
  }
  root.addEventListener('input',({target:t})=>{
    if(t.id==='query'){
      s.query=t.value
      if(s.filter||s.phase){
        const {selectionStart,selectionEnd}=t
        s.filter=s.phase=''
        render('archive')
        find('#query').focus({preventScroll:true})
        find('#query').setSelectionRange(selectionStart,selectionEnd)
      }else find('.results').innerHTML=results(s)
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
    if(field==='from'||field==='to')rangeChange(s,field,field==='to'?s.from+i+1:i)
    else if(field==='track'){
      const topics=studyTask(s.task)?s.topics.filter(t=>t.example):s.topics
      selectTrack(s.topics.indexOf(topics[i]))
    }else if(field==='phase')s.phase=phases(s)[i-1]??''
    else if(field==='task')configure(s,i)
    else if(field==='scenario')scenario(s,i)
    else if(field==='scope')changeScope(s,i)
    else if(field.startsWith('mark'))setItem(s.marked,checks(s)[Number(field.slice(4))].key,t.checked)
    else if(field.startsWith('saved'))setItem(s.saved,s.records[Number(field.slice(5))].id,t.checked)
    else s[field]=t.type==='checkbox'?t.checked:i
    sync()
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
      case 'editor':case 'tour':case 'help':return show(action)
      case 'story':activateStudy();return show(action)
      case 'zoom':s.slide=gallery.findIndex(g=>g.key===value);return show('zoom')
      case 'flip':flip(i);break
      case 'context':return inContext()
      case 'stage':case 'chapter':
        choose(s,s.track,action==='chapter'?i:windowStart(s)+i)
        sync()
        if(active)show(active,true)
        break
      case 'track':selectTrack(i);sync();break
      case 'open':case 'review':case 'detail':case 'contribute':
        if(!focusNote(s,value))return
        if(action==='contribute')configure(s,8)
        sync()
        if(action==='detail')return show('detail')
        if(action==='contribute')return show('editor')
        return go(action==='review'?'review':'case')
      case 'neighbor':
        s.from=Math.max(0,s.stage-1)
        s.to=s.stage||1
        s.mode=0
        sync()
        return go('matrix')
      case 'role':s.role=i;render('review','ask');break
      case 'view':case 'mode':s[action]=i;render('matrix');break
      case 'scenario':activateStudy();scenario(s,i);render('lab');break
      case 'decide':
        activateStudy()
        s.answer=value
        render('lab')
        return find('#reaction').focus()
      case 'filter':s.filter=s.topics[i-1]?.id??'';s.phase='';render('archive');break
      case 'phase':s.phase=phases(s)[i-1]??'';render('archive');break
      case 'clear':s.filter=s.query=s.phase='';render('archive');break
      case 'saveNext':
        proposed(s).forEach(n=>s.saved.add(n.id))
        s.mode=2
        sync()
        return go('matrix')
      case 'pin':case 'clearSaved':
        if(action==='pin')setItem(s.saved,value,!s.saved.has(value))
        else s.saved.clear()
        render('directions','matrix','ask','archive')
        if(active)show(active,true)
        break
      case 'group':case 'task':case 'launch':
        configure(s,action==='group'?ai.groups[i][1][0]:i)
        sync()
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
    s=newReader(plan)
    configure(s,1)
    sync()
    find('.announcement').textContent=''
  })
}
enhance(document.querySelector('.roadmap'))

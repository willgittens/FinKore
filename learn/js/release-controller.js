// SPDX-License-Identifier: MPL-2.0
import { ai, gallery } from './release-edition.js'
import { releaseCatalog, newReader, newFilters, setRange, validRange, selected, checklist, matrixRows, csv, brief } from './release-model.js'
import { configure, promptState } from './release-prompts.js'
import { sections, archiveRows, panel } from './release-view.js'

function enhance(root){
  const find=q=>root.querySelector(q),modal=find('dialog'),history=document.getElementById('history')
  const records=releaseCatalog(history.querySelector('article.learn-document-prose').innerHTML)
  let s=newReader(records),active='',restore
  configure(s,s.editions.length>1?5:1)

  function reveal(target){
    if(!target||!history.contains(target))return
    close()
    history.open=true
    target.scrollIntoView()
  }
  const deepLink=()=>reveal(document.getElementById(location.hash.slice(1)))
  window.addEventListener('hashchange',deepLink)
  root.parentElement.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]')
    if(a)reveal(document.getElementById(a.hash.slice(1)))
  })
  deepLink()

  function render(...ids){
    for(const id of ids){
      if(id==='results')find('.results').innerHTML=archiveRows(s)
      else find('#'+id).innerHTML=sections[id](s)
      if(id==='archive')find('[data-field=query]').value=s.query
    }
  }
  function sync(){render('case','invite','chain','matrix','draft','results','ask')}
  function remember(el){
    const area=el.closest('section,dialog,.mast')
    const {action,value,field}=el.dataset
    const selector=field?'[data-field="'+field+'"]':'[data-action="'+action+'"][data-value="'+(value??'')+'"]'
    const i=[...area.querySelectorAll(selector)].indexOf(el)
    const y=area.getBoundingClientRect().top
    return ()=>{
      const target=el.isConnected?el:area.querySelectorAll(selector)[i]??area.querySelector('[aria-pressed=true]')??area
      if(area!==modal&&!modal.open)window.scrollBy(0,area.getBoundingClientRect().top-y)
      target.focus({preventScroll:true})
    }
  }
  function refreshPrompt(){
    const {context,error,edited,text}=promptState(s),box=find('#out')
    find('.excerpt').textContent=context
    find('.notice').textContent=error||(!text.trim()?'Enter prompt text or use Reset text.':
      s.story?'Uncheck Story details for a shorter prompt with all selected editions.':'Check claims against the original notes before sharing.')
    box.disabled=!!error
    if(box.value!==text)box.value=text
    find('#wc').textContent=(text.trim()?text.trim().split(/\s+/).length:0)+' words · '+(edited?'Edited':'Generated')
    for(const el of modal.querySelectorAll('#actions button'))el.disabled=!!error||!text.trim()
    find('#copyMessage').replaceChildren()
  }
  function show(name,keep=false){
    const y=modal.scrollTop,expanded=find('dialog details')?.open,scroll=find('.selection')?.scrollTop
    const [title,body,cls='']=panel(s,name)
    active=name
    modal.className=cls
    find('#dialogtag').textContent=title
    find('.panel').innerHTML=body
    find('#copyMessage').replaceChildren()
    if(name==='editor'){
      find('#question').value=s.question
      find('dialog details').open=keep&&expanded
      if(keep&&scroll&&find('.selection'))find('.selection').scrollTop=scroll
      refreshPrompt()
    }
    if(name==='detail'){
      // Clone only the generated source. Keep every fragment unique in the document.
      const copy=find('.noteBody')
      for(let node=document.getElementById(s.focus.id).nextElementSibling;node&&node.tagName!=='H2';node=node.nextElementSibling)
        copy.append(node.cloneNode(true))
      for(const node of copy.querySelectorAll('[id]'))node.removeAttribute('id')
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
    s.art=gallery[(gallery.findIndex(g=>g.key===s.art)+step+gallery.length)%gallery.length].key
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
    }else if(['review','pair'].includes(kind))text=brief(s,kind==='review')
    else{
      text=promptState(s).text
      if(!text.trim())return
      if(kind==='markdown'){
        ext='md'
        mime='text/markdown'
        text='# '+ai.tasks[s.task-1].title+'\n\n'+text
      }
    }
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([text],{type:mime+';charset=utf-8'}))
    a.download='FinKore-release-'+kind+'.'+ext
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
  function chapter(i){
    s.reading=i
    s.focus=s.editions[i]
    render('chain','ask')
    find('.announcement').textContent=s.focus.name
  }
  function pin(id,on){
    if(!s.editions.some(n=>n.id===id))return
    if(on)s.saved.add(id)
    else s.saved.delete(id)
    render('matrix','results','ask')
  }
  root.addEventListener('input',({target:t})=>{
    if(t.dataset.field==='query'){
      s.query=t.value
      s.limit=4
      render('results')
    }else if(t.id==='question'){
      s.question=t.value
      refreshPrompt()
    }else if(t.id==='out'){
      s.edits.set(promptState(s).generated,t.value)
      refreshPrompt()
    }
  })
  root.addEventListener('change',({target:t})=>{
    const field=t.dataset.field
    if(!field||field==='query')return
    const i=Number(t.value),focus=remember(t)
    if(field==='chapter'){
      chapter(i)
    }else if(field==='from'||field==='to'){
      const r=active==='range'?s.pending:s
      const from=field==='from'?i:r.from,to=field==='to'?r.from+1+i:r.to
      if(!validRange(s,from,to))return
      if(r===s){
        setRange(s,from,to)
        sync()
      }else Object.assign(r,{from,to})
    }else if(field.startsWith('mark')){
      const {key}=checklist(s)[Number(field.slice(4))]
      if(t.checked)s.marked.add(key)
      else s.marked.delete(key)
      render('draft')
    }else if(field.startsWith('saved'))pin(s.editions[Number(field.slice(5))].id,t.checked)
    else if(field==='onlyRange'||field==='onlySaved'){
      s[field]=t.checked
      s.limit=4
      render('results')
    }else{
      if(field==='focus')s.focus=records[i]
      else if(field==='task')configure(s,i+1)
      else if(field==='scope'){s.scope=i;s.checklist=false}
      else s[field]=t.type==='checkbox'?t.checked:i
      if(field==='role')render('case','matrix','draft')
      render('ask')
    }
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
      case 'pair':case 'roles':case 'editor':return show(action)
      case 'range':s.pending={from:s.from,to:s.to};return show('range')
      case 'apply':
        if(setRange(s,s.pending.from,s.pending.to))sync()
        return close()
      case 'perspective':s.perspective=i;render('case');break
      case 'mode':s.mode=i;render('matrix');break
      case 'showMatrix':s.mode=i;render('matrix');return go('matrix')
      case 'role':
        s.role=i
        render('case','matrix','draft')
        if(active)return close()
        break
      case 'chapter':
        chapter(i)
        break
      case 'detail':case 'investigate':case 'trace':{
        s.focus=records.find(n=>n.id===value)
        if(action==='detail'&&!s.focus.draft)s.reading=s.editions.indexOf(s.focus)
        if(action!=='detail')configure(s,action==='trace'?3:1)
        render('chain','ask')
        return show(action==='detail'?'detail':'editor')
      }
      case 'compare':{
        const index=s.editions.findIndex(n=>n.id===value)
        if(index>=0&&setRange(s,Math.max(0,index-1),index||1)){
          s.mode=1
          sync()
          go('case')
        }
        return
      }
      case 'tour':case 'zoom':s.art=value;s.point=0;return show(action)
      case 'flip':flip(i);break
      case 'point':s.point=i;show('tour',true);break
      case 'amount':case 'priority':s[action]=i;render('lab');break
      case 'topic':s.topic=i;s.limit=4;render('archive');break
      case 'order':s.oldest=!s.oldest;render('archive');break
      case 'clear':Object.assign(s,newFilters());render('archive');break
      case 'more':s.limit=records.length;render('results');break
      case 'pin':pin(value,!s.saved.has(value));break
      case 'useInterval':
        s.saved=new Set(selected(s,2).map(n=>n.id))
        render('matrix','results','ask')
        break
      case 'group':case 'task':case 'launch':
        configure(s,action==='group'?ai.groups[i][1][0]:i)
        render('ask')
        if(action==='launch')return show('editor')
        break
      case 'jump':
        find('#out:not(:disabled)')?.focus({preventScroll:true})
        return find('.preview').scrollIntoView()
      case 'clearQuestion':s.question='';find('#question').value='';return refreshPrompt()
      case 'resetText':s.edits.delete(promptState(s).generated);return refreshPrompt()
      case 'save':return save(value)
      case 'copy':return copy()
    }
    focus()
  })
  window.addEventListener('pagehide',()=>{
    close()
    s=newReader(records)
    configure(s,s.editions.length>1?5:1)
    render(...Object.keys(sections))
    find('.announcement').textContent=''
  })
}
enhance(document.querySelector('.release-notes'))

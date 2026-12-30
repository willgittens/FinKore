// SPDX-License-Identifier: MPL-2.0
import { domains, layers, examples, gallery, ai } from './implementation-edition.js'
import { newDesk, current, inputs, choose, caseKey, custom, observe, observation, cents, quizArt, checklistText, commands, plan, csv, suite } from './implementation-model.js'
import { configure, promptState } from './implementation-prompts.js'
import { sections, panel, searchItems, searchResults } from './implementation-view.js'

function enhance(root){
  const find=q=>root.querySelector(q),modal=find('dialog'),status=find('#copyMessage')
  const guide=document.getElementById('technical')
  const items=searchItems([...guide.querySelectorAll('h2[id],h3[id],h4[id]')])
  let s=newDesk(),active='',trigger,returnToEditor=false
  configure(s,2)

  function reveal(target){
    if(!target||!guide.contains(target))return
    guide.open=true
    const chapter=target.closest('.technical-chapter')
    if(chapter)chapter.open=true
    target.scrollIntoView()
  }
  const deepLink=()=>reveal(document.getElementById(location.hash.slice(1)))
  window.addEventListener('hashchange',deepLink)
  document.querySelector('#main').addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]')
    if(a)reveal(document.getElementById(a.hash.slice(1)))
  })
  deepLink()

  function tableHint(){
    const t=find('.tablewrap')
    t.classList.toggle('scrolling',t.scrollWidth>t.clientWidth+1)
  }
  new ResizeObserver(tableHint).observe(root)
  document.fonts.ready.then(tableHint)
  function render(...ids){
    for(const id of ids)find('#'+id).innerHTML=sections[id](s)
    if(ids.includes('draft'))tableHint()
  }
  function announce(text){find('.announcement').textContent=text}
  function sync(){
    render('case','chain','lab','draft','ask')
    if(!modal.open)announce(find('#case .response').textContent+' '+find('.diagnose article p').textContent)
  }
  function remember(el){
    const area=el.closest('section,dialog,.mast')
    const selector=el.dataset.field?'[data-field="'+el.dataset.field+'"]':
      '[data-action="'+el.dataset.action+'"][data-value="'+(el.dataset.value??'')+'"]'
    const i=[...area.querySelectorAll(selector)].indexOf(el)
    return ()=>{
      const target=el.isConnected?el:area.querySelectorAll(selector)[i]??area
      target.focus({preventScroll:true})
    }
  }
  function refreshPrompt(){
    const {context,error,edited,text}=promptState(s),box=find('#out')
    find('.edit .excerpt').textContent=context||'No additional context.'
    find('.notice').textContent=error||(s.manual&&observation(s)?
      'Your manual result is included. Check it before sharing.':'No manual result in the generated context.')
    box.disabled=!!error
    if(box.value!==text)box.value=text
    find('#wc').textContent=(text.trim()?text.trim().split(/\s+/).length:0)+' words · '+(edited?'Edited':'Generated')
    for(const button of modal.querySelectorAll('#actions button'))button.disabled=!!error||!text.trim()
    status.replaceChildren()
  }
  function progress(){
    find('#progress').textContent=s.completed.filter(Boolean).length+' of 5 marked by you · No automated checks run.'
  }
  function show(name,keep=false){
    const y=modal.scrollTop,expanded=find('dialog details')?.open
    const [title,body,cls='']=panel(s,name)
    active=name
    modal.className=cls
    find('#dialogtag').textContent=title
    find('.panel').innerHTML=body
    status.replaceChildren()
    if(name==='editor'){
      find('#question').value=s.question
      find('dialog details').open=keep&&expanded
      refreshPrompt()
    }
    if(name==='search')find('#found').innerHTML=searchResults(items,'')
    if(name==='checklist')progress()
    if(!modal.open)modal.showModal()
    modal.scrollTop=keep?y:0
    if(!keep)find('.close').focus({preventScroll:true})
    if(name==='custom'||name==='search'){
      const input=find('dialog input')
      input.focus()
      input.select()
    }
  }
  function close(){
    if(!modal.open)return
    modal.close()
    active=''
    find('.panel').replaceChildren()
    status.replaceChildren()
    trigger?.()
  }
  function go(id,target){
    close()
    const el=target||find('#'+id)
    el.focus({preventScroll:true})
    el.scrollIntoView({block:target?'center':'start'})
  }
  function launch(id){
    configure(s,id)
    render('ask')
    show('editor')
  }
  function submit(){
    if(active==='custom'){
      const input=find('#amount'),n=cents(input.value)
      if(n===null){
        input.setAttribute('aria-invalid','true')
        find('#error').textContent='Use a positive amount up to 999999.99 with at most two decimal places.'
        return input.focus()
      }
      custom(s,n)
      sync()
      return go('case')
    }
    const values=[...modal.querySelectorAll('.entries input,.entries select')].map(e=>s.domain?e.selectedOptions[0].text:e.value)
    if(!observe(s,values)){
      find('#error').textContent=s.domain?'Choose a value for each field.':'Enter three non-negative amounts up to 999999.99 with at most two decimals.'
      return
    }
    render('draft','ask')
    if(returnToEditor)return show('editor')
    go('draft',find('.tablewrap'))
    announce(find('.diagnose .response').textContent)
  }

  function payload(type){
    if(type.startsWith('cmd'))return [commands[Number(type.slice(3))]]
    const name=domains[s.domain],prompt=active==='editor'?find('#out').value:''
    switch(type){
      case 'prompt':return [prompt,'IG-Prompt.txt']
      case 'markdown':return [prompt.trim()?'# '+ai.tasks[s.task-1].title+'\n\n'+prompt:'','IG-Prompt.md','text/markdown']
      case 'test':return [plan(s),'Test.txt']
      case 'checklist':return [checklistText(s),'Checklist.txt']
      case 'csv':return [csv(s),name+'-comparison.csv','text/csv']
      case 'json':return [JSON.stringify(suite(s),null,2),name+'-examples.json','application/json']
    }
  }
  async function transfer(type,copy){
    const [text,file,mime='text/plain']=payload(type)
    if(!text.trim())return
    if(copy){
      const start=find('.panel').firstElementChild
      try{
        await navigator.clipboard.writeText(text)
        if(!start.isConnected||payload(type)[0]!==text)return
        status.textContent='Copied.'
      }catch{
        if(!start.isConnected||payload(type)[0]!==text)return
        status.innerHTML='<label>Select and copy this text<textarea readonly rows="3"></textarea></label>'
        const box=status.querySelector('textarea')
        box.value=text
        box.focus()
        box.select()
      }
    }else{
      let message
      try{
        const a=document.createElement('a')
        a.href=URL.createObjectURL(new Blob([text],{type:mime+';charset=utf-8'}))
        a.download='FinKore-'+file
        a.click()
        setTimeout(()=>URL.revokeObjectURL(a.href),2000)
        message='Download requested.'
      }catch{
        message='Unable to prepare the download.'
      }
      if(!modal.open)return announce(message)
      status.textContent=message
    }
    status.scrollIntoView({block:'nearest'})
  }
  root.addEventListener('input',({target})=>{
    switch(target.id){
      case 'query':find('#found').innerHTML=searchResults(items,target.value);break
      case 'question':s.question=target.value;refreshPrompt();break
      case 'out':s.revisions.set(promptState(s).key,target.value);refreshPrompt();break
      case 'amount':target.removeAttribute('aria-invalid');find('#error').textContent='';break
    }
  })
  root.addEventListener('change',({target})=>{
    const field=target.dataset.field
    if(!field||field.startsWith('observed'))return
    const value=target.type==='checkbox'?target.checked:Number(target.value)
    if(field.startsWith('completed')){
      s.completed[Number(field.at(-1))]=value
      return progress()
    }
    const focus=remember(target)
    if(field==='task')configure(s,value+1)
    else if(field==='domain')choose(s,value)
    else if(field==='input')choose(s,s.domain,value)
    else s[field]=value
    if(['language','audience','output','depth','stack','left','right'].includes(field))return refreshPrompt()
    if(['domain','input','model','layer'].includes(field))sync()
    else render('ask')
    show('editor',true)
    focus()
  })
  function flip(step){
    s.slide=(s.slide+step+gallery.length)%gallery.length
    show('zoom',true)
  }
  modal.addEventListener('cancel',e=>{e.preventDefault();close()})
  modal.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&e.target.matches('.entries input')){
      e.preventDefault()
      return submit()
    }
    if(active!=='zoom'||!['ArrowRight','ArrowLeft'].includes(e.key))return
    e.preventDefault()
    const focus=remember(e.target)
    flip(e.key==='ArrowRight'?1:-1)
    focus()
  })

  root.addEventListener('click',event=>{
    const el=event.target.closest('button[data-action]')
    if(!el||el.disabled)return
    const {action,value}=el.dataset,i=Number(value),focus=remember(el)
    if(!modal.open)trigger=focus
    const region=el.closest('section')
    const y=region?.getBoundingClientRect().top
    switch(action){
      case 'close':return close()
      case 'go':return go(value)
      case 'read':close();location.hash=value;return deepLink()
      case 'chapter':{
        const item=root.querySelectorAll('#guide details')[i]
        item.open=true
        return go('guide',item.querySelector('summary'))
      }
      case 'zoom':s.slide=gallery.findIndex(g=>g.key===value);return show('zoom')
      case 'flip':flip(i);break
      case 'context':{
        const {key,section}=gallery[s.slide]
        if(section==='case')choose(s,examples.findIndex(e=>e.hero===key))
        if(section==='lab')choose(s,quizArt.indexOf(key))
        if(section==='chain')s.layer=layers.findIndex(l=>l[1]===key)
        sync()
        return go(section,find(`#${section} [data-action="zoom"][data-value="${key}"]`))
      }
      case 'inspect':
        s.pin=i
        if(active!=='inspect')return show('inspect')
        show('inspect',true)
        find('#dialogtag').textContent+=' · '+find('.inspect .options [aria-pressed=true]').textContent
        break
      case 'example':case 'switchTo':case 'domain':
        choose(s,i)
        sync()
        if(action!=='domain')return go(action==='example'?'case':'chain')
        break
      case 'input':case 'matrix':case 'use':case 'next':
        choose(s,s.domain,action==='next'?(current(s)+1)%inputs(s).length:i)
        sync()
        if(action!=='input')return go({matrix:'draft',use:'case',next:'lab'}[action])
        break
      case 'layer':case 'advance':case 'focusLayer':
        s.layer=i
        render('chain')
        announce(find('.layer article').textContent)
        if(action==='focusLayer')return go('chain')
        if(action==='advance')return find(`.step[data-value="${i}"]`).focus({preventScroll:true})
        break
      case 'predict':case 'retry':
        if(action==='retry')s.predictions.delete(caseKey(s))
        else s.predictions.set(caseKey(s),i)
        render('lab')
        announce(find('#lab .options + div').textContent)
        if(action==='retry')return find('#lab .options button').focus()
        break
      case 'model':
        s.model=i
        render('draft','chain')
        announce(find('.diagnose article p').textContent)
        break
      case 'mine':returnToEditor=active==='editor';return show('mine')
      case 'apply':case 'observe':return submit()
      case 'remove':
        observe(s,null)
        render('draft','ask')
        announce('Your result was removed.')
        return find('#draft [data-action=mine]').focus()
      case 'launch':return launch(i)
      case 'group':case 'task':
        configure(s,action==='task'?i:ai.groups[i][1][0])
        render('ask')
        break
      case 'jump':
        find('#out:not(:disabled)')?.focus({preventScroll:true})
        return find('.preview').scrollIntoView()
      case 'clearQuestion':s.question='';find('#question').value='';return refreshPrompt()
      case 'resetText':s.revisions.delete(promptState(s).key);return refreshPrompt()
      case 'copy':case 'save':return transfer(value,action==='copy')
      default:return show(action)
    }
    if(region&&y<0)window.scrollBy(0,region.getBoundingClientRect().top-y)
    focus()
  })
  window.addEventListener('pagehide',()=>{
    close()
    s=newDesk()
    configure(s,2)
    render(...Object.keys(sections))
    announce('')
  })
}
enhance(document.querySelector('.implementation'))

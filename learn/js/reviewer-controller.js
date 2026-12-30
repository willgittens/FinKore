// SPDX-License-Identifier: MPL-2.0
import { topics, cases, paths, experiments, gallery, settings, ai } from './reviewer-edition.js'
import { newDesk, draft, noteKey, asNote, notebook, introKey, introduction } from './reviewer-model.js'
import { configure, promptState } from './reviewer-prompts.js'
import { sections, panel, hint, counter } from './reviewer-view.js'

function enhance(root) {
  const find=q=>root.querySelector(q), modal=find('dialog'), status=find('#copyMessage')
  let s=newDesk(), active='', trigger
  configure(s,2)

  // A section may have been redrawn while its dialog was open.
  function remember(el) {
    const section=el.closest('section,dialog,.mast')
    const selector=el.dataset.field ? `[data-field="${el.dataset.field}"]` :
      `[data-action="${el.dataset.action}"][data-value="${el.dataset.value}"]`
    return ()=> (el.isConnected?el:section.querySelector(selector)??section).focus({preventScroll:true})
  }
  function updateDraft() {
    const text=draft(s)
    if(find('#draftInput').value!==text) find('#draftInput').value=text
    find('#counter').textContent=counter(s)
    find('#draft .hint').textContent=hint(s)
    root.querySelectorAll('#draft [data-action="preview"],#draft [data-action="launch"]').forEach(el=>el.disabled=!text.trim())
  }
  function render(...ids) {
    for(const id of ids) find('#'+id).innerHTML=sections[id](s)
    if(ids.includes('draft')) updateDraft()
  }
  function editNote(text) {
    if(text===undefined) s.notes.delete(noteKey(s))
    else s.notes.set(noteKey(s),text)
    s.checks.fill(false)
    s.includeDraft=false
    updateDraft()
    render('ask')
  }
  function change(name,value) {
    if(name==='task') configure(s,value)
    else if(name==='condition') s.conditions[s.topic]=value
    else if(name.startsWith('against')) s.against[+name.at(-1)]=value
    else s[name]=value
    if(name==='topic'||name==='route') {
      s.includeDraft=false
      s.checks.fill(false)
      if(name==='topic') render('case','experiment','ways')
      render('draft')
    }
    if(name==='condition') {
      s.checks.fill(false)
      render('experiment','draft')
    }
    if(name==='passage') render('example')
    render('ask')
  }
  function announce(message) {
    find('.announcement').textContent=message
  }
  function enableExports(hasText) {
    modal.querySelectorAll('[data-action="copy"],[data-action="save"]').forEach(el=>el.disabled=!hasText)
    status.replaceChildren()
  }
  function refreshPrompt() {
    const {context,error,edited,text}=promptState(s), out=find('#out')
    find('.edit .excerpt').textContent=context||'No cases selected.'
    find('.notice').textContent=error||(s.includeDraft?'Your draft is included. Check it before sharing.':'Your draft is excluded.')
    if(out.value!==text) out.value=text
    out.disabled=!!error
    find('#wc').textContent=(text.trim()?text.trim().split(/\s+/).length:0)+' words · '+(edited?'Edited':'Generated')
    enableExports(!error && text.trim())
  }
  function checkNote() {
    find('#checkNote').textContent=s.checks.filter(Boolean).length+' of 3 self-checks · No submission.'
  }
  function show(name,keep=false) {
    const y=modal.scrollTop, expanded=find('dialog details')?.open
    const [title,body,cls='']=panel(s,name)
    active=name
    modal.className=cls
    find('#dialogtag').textContent=title
    find('#body').innerHTML=body
    status.replaceChildren()
    if(name==='editor') {
      find('#question').value=s.question
      find('dialog details').open=keep && expanded
      refreshPrompt()
    }
    if(name==='interest') {
      find('#intro').value=introduction(s)
      enableExports(introduction(s).trim())
    }
    if(name==='preview') checkNote()
    if(!modal.open) modal.showModal()
    modal.scrollTop=keep?y:0
    if(!keep) find('.close').focus({preventScroll:true})
  }
  function close() {
    if(!modal.open) return
    modal.close()
    active=''
    find('#body').replaceChildren()
    status.replaceChildren()
    trigger?.()
  }
  function go(id,target) {
    close()
    const section=find('#'+id)
    const el=target||section
    el.focus({preventScroll:true})
    el.scrollIntoView({block:target?'center':'start'})
  }
  function launch(task) {
    change('task',task)
    show('editor')
  }
  function flip(delta) {
    s.slide=(s.slide+delta+gallery.length)%gallery.length
    show('zoom',true)
  }

  async function transfer(kind,copy) {
    const [text,file]={
      prompt:[find('#out')?.value,'Reviewer-Prompt'],note:[asNote(s),'Review-Note'],
      notebook:[notebook(s),'Casebook'],introduction:[introduction(s),'Introduction']
    }[kind]
    if(!text?.trim() || (kind==='prompt' && promptState(s).error)) return
    const current=find('#body').firstElementChild
    if(copy) {
      try {
        await navigator.clipboard.writeText(text)
        if(current.isConnected) status.textContent='Copied.'
      } catch {
        if(!current.isConnected) return
        status.innerHTML='<label>Select and copy this text<textarea readonly rows="3"></textarea></label>'
        const box=status.querySelector('textarea')
        box.value=text
        box.focus()
        box.select()
      }
    } else {
      try {
        const a=document.createElement('a')
        a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
        a.download='FinKore-'+file+'.txt'
        a.click()
        setTimeout(()=>URL.revokeObjectURL(a.href),2000)
        status.textContent='Download requested.'
      } catch {
        status.textContent='Unable to prepare the download.'
      }
    }
    status.scrollIntoView({block:'nearest'})
  }

  root.addEventListener('input',({target})=>{
    switch(target.id) {
      case 'draftInput': editNote(target.value); break
      case 'intro': s.introductions.set(introKey(s),target.value); enableExports(target.value.trim()); break
      case 'question': s.question=target.value; refreshPrompt(); break
      case 'out': s.revisions.set(promptState(s).key,target.value); refreshPrompt(); break
    }
  })
  root.addEventListener('change',({target})=>{
    const name=target.dataset.field
    if(!name) return
    if(name.startsWith('check')) {
      s.checks[+name.at(-1)]=target.checked
      return checkNote()
    }
    const focus=remember(target)
    change(name,target.type==='checkbox'?target.checked:+target.value)
    if(modal.open) show(active,true)
    focus()
  })
  modal.addEventListener('cancel',e=>{ e.preventDefault(); close() })
  modal.addEventListener('keydown',e=>{
    if(active!=='zoom'||!['ArrowRight','ArrowLeft'].includes(e.key)) return
    e.preventDefault()
    const focus=remember(e.target)
    flip(e.key==='ArrowRight'?1:-1)
    focus()
  })
  root.addEventListener('click',event=>{
    const el=event.target.closest('button[data-action]')
    if(!el||el.disabled) return
    const {action,value}=el.dataset, i=+value, focus=remember(el)
    if(!modal.open) trigger=focus
    switch(action) {
      case 'close': return close()
      case 'go': return go(value)
      case 'zoom': s.slide=gallery.findIndex(g=>g.key===value); return show('zoom')
      case 'flip': flip(i); break
      case 'context': {
        const {key,section}=gallery[s.slide]
        if(section==='case') change('topic',cases.findIndex(c=>c.art===key))
        if(section==='ways') change('route',paths.findIndex(v=>v.art===key))
        return go(section,find(`#${section} [data-value="${key}"]`))
      }
      case 'pin': case 'record':
        s.choices[s.topic]=i
        s.checks.fill(false)
        render('case','draft')
        announce(cases[s.topic].feedback[i])
        if(action==='pin' && matchMedia('(max-width:780px)').matches) {
          const record=find(`[data-action="record"][data-value="${i}"]`)
          return go('case',record)
        }
        break
      case 'marks': s.marks=!s.marks; render('case'); break
      case 'inspect': change('topic',i); return go('case')
      case 'start': change('route',i); return go('draft')
      case 'connect': change('topic',i); return launch(13)
      case 'pathAI': change('route',i); return launch([1,2,4][i])
      case 'launch': return launch(i)
      case 'topic': case 'route': case 'passage': case 'task': change(action,i); break
      case 'reset': case 'condition':
        change('condition',action==='reset'?settings[s.topic]:i)
        announce(find('#experiment h3').textContent+' '+find('#experiment aside p').textContent)
        break
      case 'adjust0': case 'adjust1': case 'adjust2': {
        const topic=+action.at(-1)
        s.conditions[topic]=i
        if(topic===s.topic) change('condition',i)
        show('compareCases',true)
        status.textContent=experiments[topic].verdict[i]
        break
      }
      case 'cycle': change('topic',(s.topic+1)%topics.length); return show('formats')
      case 'suggest': change('route',i); return show('suggest')
      case 'clear': return editNote('')
      case 'restore':
        if(!s.notes.has(noteKey(s))||window.confirm('Replace this edit with the current fictional example?')) editNote()
        return
      case 'group': change('task',ai.groupsTasks[i][0]); break
      case 'jump':
        find('#out:not(:disabled)')?.focus({preventScroll:true})
        return find('.preview').scrollIntoView()
      case 'clearQuestion': s.question=''; find('#question').value=''; return refreshPrompt()
      case 'resetText': s.revisions.delete(promptState(s).key); return refreshPrompt()
      case 'copy': case 'save': return transfer(value,action==='copy')
      default: return show(action)
    }
    focus()
  })
  window.addEventListener('pagehide',()=>{
    close()
    s=newDesk()
    configure(s,2)
    render(...Object.keys(sections))
  })
}
enhance(document.querySelector('.reviewer'))

// SPDX-License-Identifier: MPL-2.0
import { paths, layers, gallery, ai, checklist, labels } from './contributing-edition.js'
import { newDesk, parseCents, options, draft, example, asNote, markdown, methods, calculations, assess, preset } from './contributing-model.js'
import { configure, promptState } from './contributing-prompts.js'
import { sections, panel, preservation, counter, attachmentStatus } from './contributing-view.js'

function enhance(root) {
  const find=q=>root.querySelector(q), modal=find('dialog'), status=find('#copyMessage')
  const originalGuide=document.getElementById('original')
  let s=newDesk(), active='', trigger, returnToMethods=false
  configure(s,6)

  function revealSource() {
    const target=document.getElementById(location.hash.slice(1))
    if(!target||!originalGuide.contains(target)) return
    originalGuide.open=true
    target.scrollIntoView()
  }
  window.addEventListener('hashchange',revealSource)
  revealSource()

  // A change can redraw either the dialog or the section that opened it.
  function remember(el) {
    const area=el.closest('section,dialog,.mast')
    const selector=el.dataset.field ? `[data-field="${el.dataset.field}"]` :
      `[data-action="${el.dataset.action}"][data-value="${el.dataset.value}"]`
    const index=[...area.querySelectorAll(selector)].indexOf(el)
    return ()=> (el.isConnected?el:area.querySelectorAll(selector)[index]??area).focus({preventScroll:true})
  }
  function updateDraft() {
    const text=draft(s)
    if(find('#draftInput').value!==text) find('#draftInput').value=text
    find('#counter').textContent=counter(s)
    find('#preserved').textContent=preservation(s)
    root.querySelectorAll('#draft button').forEach(el=>{
      if(el.dataset.action==='preview'||(el.dataset.action==='launch'&&el.dataset.value!=='17')) el.disabled=!text.trim()
    })
  }
  function render(...ids) {
    for(const id of ids) find('#'+id).innerHTML=sections[id](s)
    if(ids.includes('draft')) updateDraft()
  }
  function editNote(text) {
    if(text===undefined) s.drafts.delete(s.route)
    else s.drafts.set(s.route,text)
    s.reviewed.fill(false)
    s.includeDraft=false
    s.attachments.fill(false)
    updateDraft()
    render('ask')
  }
  function choose(i) {
    if(s.route!==i) {
      s.route=i
      s.reviewed.fill(false)
      s.includeDraft=false
      s.attachments.fill(false)
      render('ways','draft','guide','ask')
    }
  }
  function modify(name,value) {
    const before=draft(s)
    if(name==='preset') preset(s,value)
    else if(name==='amount') s.cents=options(s)[value]
    else if(name==='custom') s.cents=s.custom=value
    else if(name.startsWith('enabled')) s.enabled[+name.at(-1)]=value
    else s[name]=value
    if(before!==draft(s)) s.reviewed.fill(false)
    render('case','lab','chain')
    updateDraft()
    find('.announcement').textContent=find('#case .response').textContent+' '+find('#lab .response').textContent
  }
  function enableExports(hasText) {
    modal.querySelectorAll('[data-action="copy"],[data-action="save"]').forEach(el=>el.disabled=!hasText)
    status.replaceChildren()
  }
  function refreshPrompt() {
    const {context,error,edited,text}=promptState(s), out=find('#out')
    find('.edit .excerpt').textContent=context||'No material selected.'
    find('.notice').textContent=error||attachmentStatus(s)
    if(out.value!==text) out.value=text
    out.disabled=!!error
    find('#wc').textContent=(text.trim()?text.trim().split(/\s+/).length:0)+' words · '+(edited?'Edited':'Generated')
    enableExports(!error&&text.trim())
  }
  function progress() {
    const preview=active==='preview', items=preview?s.reviewed:s.completed
    find('#progress').textContent=items.filter(Boolean).length+' of '+items.length+
      (preview?' self-checks · Nothing has been submitted.':' marked by you · No automated checks were run.')
    status.replaceChildren()
  }
  function show(name,keep=false) {
    const y=modal.scrollTop, expanded=find('dialog details')?.open
    const [title,body,cls='']=panel(s,name)
    active=name
    modal.className=cls
    find('#dialogtag').textContent=title
    find('.panel').innerHTML=body
    status.replaceChildren()
    if(name==='editor') {
      find('#question').value=s.question
      find('dialog details').open=keep&&expanded
      refreshPrompt()
    }
    if(name==='preview'||name==='checklist') progress()
    if(name==='bundle') enableExports(markdown(s))
    if(!modal.open) modal.showModal()
    modal.scrollTop=keep?y:0
    if(!keep) find('.close').focus({preventScroll:true})
    if(name==='other') {
      find('#cashInput').focus()
      find('#cashInput').select()
    }
  }
  function close() {
    if(!modal.open) return
    modal.close()
    active=''
    find('.panel').replaceChildren()
    status.replaceChildren()
    trigger?.()
  }
  function go(id,target) {
    close()
    if(id==='original') originalGuide.open=true
    const el=target||(id==='original'?originalGuide.querySelector('summary'):find('#'+id))
    el.focus({preventScroll:true})
    el.scrollIntoView({block:target?'center':'start'})
  }
  function applyAmount() {
    const input=find('#cashInput'), value=parseCents(input.value)
    if(value===null) {
      input.setAttribute('aria-invalid','true')
      find('#moneyWarning').textContent='Use 0.00 to 9999.99 without thousands separators. The previous amount is unchanged.'
      return input.focus()
    }
    modify('custom',value)
    if(returnToMethods) show('methods')
    else go('case')
  }
  function launch(task) {
    configure(s,task)
    render('ask')
    show('editor')
  }
  function flip(delta) {
    s.slide=(s.slide+delta+gallery.length)%gallery.length
    show('zoom',true)
  }

  function payload(type) {
    switch(type) {
      case 'note': return [asNote(s),'Note.txt']
      case 'prompt': return [promptState(s).error?'':find('#out').value,'Prompt.txt']
      case 'markdown': return [markdown(s),'Contribution.md']
      case 'methods': return [methods(s),'Methods.txt']
      case 'calculation': return [[assess(s).detail,...calculations(s).map((text,i)=>labels[i]+' — '+text)].join('\n\n'),'Experiment.txt']
      case 'checklist': return [checklist.map(([name,t],i)=>(s.completed[i]?'[x] ':'[ ] ')+name+'\n'+t).join('\n\n'),'Checklist.txt']
    }
  }
  async function transfer(type,copy) {
    const [text,file]=payload(type)
    if(!text.trim()) return
    const current=find('.panel').firstElementChild
    if(copy) {
      try {
        await navigator.clipboard.writeText(text)
        if(!current.isConnected) return
        status.textContent='Copied.'
      } catch {
        if(!current.isConnected||payload(type)[0]!==text) return
        status.innerHTML='<label>Select and copy this text<textarea readonly rows="3"></textarea></label>'
        const box=status.querySelector('textarea')
        box.value=text
        box.focus()
        box.select()
      }
    } else {
      try {
        const a=document.createElement('a')
        const mime=type==='markdown'?'text/markdown':'text/plain'
        a.href=URL.createObjectURL(new Blob([text],{type:mime+';charset=utf-8'}))
        a.download='FinKore-'+file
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
      case 'cashInput': target.removeAttribute('aria-invalid'); find('#moneyWarning').textContent=''; break
      case 'question': s.question=target.value; refreshPrompt(); break
      case 'out': s.revisions.set(promptState(s).key,target.value); refreshPrompt(); break
    }
  })
  root.addEventListener('change',({target})=>{
    const name=target.dataset.field
    if(!name) return
    const focus=remember(target), value=target.type==='checkbox'?target.checked:+target.value
    const group=name.match(/^(completed|reviewed|parts|attachments)(\d)$/)
    if(group) {
      s[group[1]][+group[2]]=value
      if(['completed','reviewed'].includes(group[1])) return progress()
      if(group[1]==='parts') {
        find('dialog .noteBody').textContent=markdown(s)||'Choose at least one item.'
        return enableExports(markdown(s))
      }
    } else if(name==='task') configure(s,value+1)
    else if(name==='route') choose(value)
    else if(['amount','method','expected'].includes(name)||name.startsWith('enabled')) modify(name,value)
    else {
      s[name]=value
      if(name==='layer') render('chain')
    }
    if(active==='editor') {
      render('ask')
      show('editor',true)
    }
    focus()
  })
  modal.addEventListener('cancel',e=>{ e.preventDefault(); close() })
  modal.addEventListener('keydown',e=>{
    if(active==='other'&&e.key==='Enter'&&e.target.id==='cashInput') {
      e.preventDefault()
      return applyAmount()
    }
    if(active!=='zoom'||!['ArrowRight','ArrowLeft'].includes(e.key)) return
    e.preventDefault()
    const focus=remember(e.target)
    flip(e.key==='ArrowRight'?1:-1)
    focus()
  })
  root.addEventListener('click',event=>{
    if(event.target.closest('a[href="#original"]')) originalGuide.open=true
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
        if(section==='ways') choose(paths.findIndex(v=>v.art===key))
        if(section==='chain') {
          s.layer=layers.findIndex(v=>v[1]===key)
          render('chain')
        }
        return go(section,find(`#${section} [data-value="${key}"]`))
      }
      case 'inspect':
        s.person=i
        if(active!=='inspect') return show('inspect')
        show('inspect',true)
        break
      case 'other': returnToMethods=active==='methods'; return show('other')
      case 'apply': return applyAmount()
      case 'useMethod': modify('method',i); return go('case')
      case 'amount': case 'method': case 'expected': case 'preset':
        modify(action,i)
        if(active==='methods') show('methods',true)
        break
      case 'route': choose(i); break
      case 'begin': choose(i); return go('draft')
      case 'field': case 'suggest': choose(i); return show(action)
      case 'pathAI': choose(i); return launch(paths[i].ai+1)
      case 'layer': case 'focusLayer':
        s.layer=i
        render('chain')
        if(action==='focusLayer') return go('chain',find(`.step[data-value="${i}"]`))
        break
      case 'clear': return editNote('')
      case 'restore':
        if(s.drafts.has(s.route)&&draft(s)!==example(s)) return show('replace')
        return editNote()
      case 'replace': editNote(); return close()
      case 'bundle': s.parts=[!!draft(s).trim(),true,false,false]; return show('bundle')
      case 'launch': return launch(i)
      case 'group': case 'task':
        configure(s,action==='task'?i:ai.groupsTasks[i][0])
        render('ask')
        break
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
    configure(s,6)
    render(...Object.keys(sections))
  })
}
enhance(document.querySelector('.contributing'))

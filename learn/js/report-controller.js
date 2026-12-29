// SPDX-License-Identifier: MPL-2.0
import {createReport,startReading,initialRuns,ai,artwork,claims,questionsFor} from './report-edition.js'
import {assess,runsText} from './report-experiment.js'
import {references,evidenceCSV,promptState,contexts,changeNote,noted} from './report-prompts.js'
import {esc,btn,picture,lead,lab,timeline,duo,challenge,notebook,ask,editorView,card,matrix} from './report-view.js'

const root=document.querySelector('[data-publication].report')
if(root) initReport(root)

function initReport(root) {
  const r=createReport(JSON.parse(root.dataset.publication))
  const s=startReading(r)
  const get=selector=>root.querySelector(selector)
  const dialog=get('dialog')
  const gallery=Object.keys(artwork)
  const focus=node=>node?.focus({preventScroll:true})
  const announce=text=>{
    const live=dialog.open?dialog.querySelector('[role=status]'):get('.announce')
    live.textContent=text
  }
  const sections={story:lead,lab,time:timeline,duo,claim:challenge,bonus:notebook,ask}
  const update=(...ids)=>{
    for(const id of ids) {
      const area=get('#'+id)
      if(!area) continue
      const active=document.activeElement
      const index=[...area.querySelectorAll('button,select,input,textarea')].indexOf(active)
      const details=area.querySelector('details')?.open
      area.innerHTML=sections[id](s)
      if(details) area.querySelector('details').open=true
      if(index>=0) {
        const controls=[...area.querySelectorAll('button,select,input,textarea')]
        const next=controls.find(n=>n.dataset.action && n.dataset.action===active.dataset.action &&
          n.dataset.value===active.dataset.value && n.className===active.className)
        focus(next||controls[index])
      }
    }
    counter()
  }
  function counter() {
    if(!get('#counter')) return
    const n=noted(s,r.all).length
    get('#counter').textContent=n+' of '+r.all.length+' notes written · Cleared when reloaded or leaving.'
    get('[data-value="notes"]').disabled=!n
  }
  function navigate(id) {
    const target=document.getElementById(id)
    if(!target||!document.querySelector('main').contains(target)) return
    if(dialog.open) dialog.close()
    if(!target.matches('a,button,input,textarea,select')) target.tabIndex=-1
    focus(target)
    target.scrollIntoView({block:'start',behavior:'instant'})
  }
  function fragment() {
    if(location.hash) requestAnimationFrame(()=>navigate(location.hash.slice(1)))
  }
  window.addEventListener('hashchange',fragment)
  window.addEventListener('load',fragment)
  window.addEventListener('pagehide',()=>{
    if(dialog.open) dialog.close()
    dialog.replaceChildren()
    if(get('#query')) {get('#query').value='';searchIndex()}
    s.drafts.clear()
    Object.assign(s,startReading(r))
    update(...Object.keys(sections))
  })
  window.addEventListener('pageshow',()=>{
    if(get('#personal')) get('#personal').value=s.notes[s.notebook]||''
    counter()
  })
  function searchIndex() {
    const value=get('#query').value.toLowerCase().trim()
    let count=0
    for(const row of root.querySelectorAll('[data-finding]')) {
      const id=row.dataset.finding
      let text=id+' '+Object.values(r.points[id]).join(' ')
      for(let node=document.getElementById(id).nextElementSibling;node&&!node.matches('span[id],h2');node=node.nextElementSibling) text+=' '+node.textContent
      row.hidden=!text.toLowerCase().includes(value)
      if(!row.hidden) count++
    }
    get('#matches').textContent=count+' of '+r.all.length+' findings'
  }

  function show(kind,keep=false) {
    const active=document.activeElement
    const controls='button,select,input,textarea'
    const oldIndex=[...dialog.querySelectorAll(controls)].indexOf(active)
    const details=[...dialog.querySelectorAll('details')].map(n=>n.open)
    const scroll=dialog.scrollTop
    let label,body,style='note'
    s.modal=kind
    if(kind==='editor') {
      label='Ask your AI / Expert Reviews'
      style='edit'
      body=editorView(s)
    } else if(kind==='matrix') {
      label='Evidence matrix / '+s.matrixIds.length+' selected'
      body=matrix(s)
    } else if(kind==='zoom') {
      style='zoom'
      const key=gallery[s.slide],[title,caption]=artwork[key]
      label='Illustration / '+(s.slide+1)+' of '+gallery.length
      body=`${picture(key,true)}<h3 id="modal-title">${esc(title)}</h3><p>${esc(caption)}</p>
        <div class="row">${btn('move','← Previous',-1)}${btn('return','Read in context ↓',key)}${btn('move','Next →',1)}</div>`
    } else {
      label=kind==='overview'?'Expert review / '+r.id:'Finding / '+r.points[s.card].topic
      body=card(r,kind==='overview'?null:s.card)
    }
    dialog.className=style
    dialog.innerHTML=`<div class="row"><small>${esc(label)}</small>${btn('close','×','','close','aria-label="Close" autofocus')}</div>${body}<p role="status"></p>`
    if(kind==='editor') {
      const blocks=contexts(s)
      for(const check of dialog.querySelectorAll('[data-check=attach]')) check.disabled=!blocks[check.value]&&!check.checked
      preview()
    }
    if(!dialog.open) dialog.showModal()
    if(keep) {
      dialog.querySelectorAll('details').forEach((n,i)=>n.open=details[i])
      const newControl=active.dataset.check?[...dialog.querySelectorAll('[data-check]')].find(n=>n.dataset.check===active.dataset.check&&n.value===active.value&&n.closest('details')?.open===active.closest('details')?.open):
        active.dataset.select?dialog.querySelector('[data-select="'+active.dataset.select+'"]'):dialog.querySelectorAll(controls)[oldIndex]
      focus(newControl||dialog.querySelector('.close'))
    } else focus(dialog.querySelector('.close'))
    dialog.scrollTop=keep?scroll:0
    if(kind==='matrix'&&!s.matrixIds.length) for(const b of dialog.querySelectorAll('[data-action=download]')) b.disabled=true
  }
  function preview(editing=false) {
    const output=get('#out')
    const result=promptState(s)
    if(!editing) output.value=result.error||result.text
    if(result.error) dialog.querySelector('[role=status]').textContent=result.error
    output.disabled=!!result.error
    const empty=!result.text.trim()
    for(const b of dialog.querySelectorAll('[data-action=copy],[data-value=prompt]')) b.disabled=empty
    for(const b of dialog.querySelectorAll('[data-value=csv],[data-value=references]')) b.disabled=!s.editor.ids.length
    get('#wc').textContent=result.error?'Selection incomplete':(result.edited?'Edited':'Generated')+' · '+(result.text.match(/\S+/gu)||[]).length+' words'
  }
  function refreshQuestion() {
    if(s.editor.attach.includes('both') && questionsFor(r,s.pair).includes(s.editor.ask)) {
      s.editor.ask=questionsFor(r,s.pair)[s.q]
    }
  }
  function prune() {
    const available=contexts(s)
    if(s.editor.attach.includes('both')&&!available.both &&
      [r.pair,s.pair].some(ids=>questionsFor(r,ids).includes(s.editor.ask))) s.editor.ask=''
    s.editor.attach=s.editor.attach.filter(k=>available[k])
  }
  function task(index) {
    s.editor.task=index
    s.editor.format=ai.tasks[index].defaultFormat
  }
  function launch(from,id) {
    const notes=noted(s,r.all)
    const actions={
      margin:[0,[s.margin],['note']],challenge:[2,[s.margin],['note']],quick:[3,[s.margin],['trace']],
      interview:[6,r.pair],runs:[12,r.highlights,['runs']],test:[3,r.highlights,['runs']],
      cutoff:[2,r.highlights,['time']],time:[4,r.highlights,['time']],
      both:[[1,2,3][s.q],s.pair,['both']],featured:[1,r.pair],claim:[2,r.highlights,['claim']],
      notes:[notes.length>1?1:0,notes,['notes']],single:[0,[id]],
      matrix:[s.matrixIds?.length>1?1:0,s.matrixIds]
    }
    const [index,ids,attach=[]]=actions[from]
    task(index)
    Object.assign(s.editor,{ids:[...ids],attach,angle:ai.challenges[0],claim:'',ask:''})
    if(from==='both') s.editor.ask=questionsFor(r,s.pair)[s.q]
    if(from==='claim') s.editor.claim='Does the attached claim follow from the evidence?'
    if(from==='cutoff') s.editor.claim='Does the lookup at 10:04 establish whether this approval was timely?'
    if(from==='test') s.editor.ask='Design a test for the observed Run B. Change one field and predict which check would change.'
    show('editor')
  }
  function download(kind) {
    const ids=kind==='all'?r.all:dialog.open&&s.modal==='matrix'?s.matrixIds:s.editor.ids
    const csv=kind==='csv'
    const text=kind==='runs'?runsText(s):kind==='prompt'?promptState(s).text:csv?evidenceCSV(r,ids):references(r,ids)
    if(!text.trim()) return
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([text],{type:csv?'text/csv;charset=utf-8':'text/plain;charset=utf-8'}))
    a.download='FinKore-'+r.id+'-'+kind+(csv?'.csv':'.txt')
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),1000)
    announce('Download prepared.')
  }
  async function copy() {
    const text=promptState(s).text
    if(!text.trim()) return
    try {
      await navigator.clipboard.writeText(text)
      announce('Prompt copied.')
    } catch {
      if(!dialog.open) show('editor')
      const out=get('#out')
      out?.focus()
      out?.select()
      announce('Clipboard unavailable. Copy the selected prompt manually.')
    }
  }
  function artContext(key) {
    dialog.close()
    const id=r.highlights.find(id=>r.points[id].drawing===key)
    if(id) {s.margin=id;update('story');navigate('story');return}
    if(['investigate','compare'].includes(key)) {
      if(!s.pair.some(v=>r.points[v].art===key)) {s.pair=[...r.pair];s.q=0;update('duo')}
      navigate('duo')
      return
    }
    navigate(({human:'profile',postings:'lab',clock:'time',scales:'claim',desk:'ask',interview:'source'})[key])
  }
  function move(n) {
    s.slide=(s.slide+n+gallery.length)%gallery.length
    show('zoom',true)
  }
  dialog.addEventListener('keydown',event=>{
    if(s.modal==='zoom'&&['ArrowLeft','ArrowRight'].includes(event.key)) {
      event.preventDefault()
      move(event.key==='ArrowRight'?1:-1)
    }
  })
  dialog.addEventListener('close',()=>{
    if(!dialog.open) {
      dialog.replaceChildren()
      update('ask')
    }
  })
  root.addEventListener('input',({target:t})=>{
    if(t.id==='query') searchIndex()
    if(t.id==='personal') {
      changeNote(s,s.notebook,t.value)
      counter()
      if(!t.value.trim()) update('ask')
    }
    if(t.dataset.input) {s.editor[t.dataset.input]=t.value;preview()}
    if(t.id==='out') {
      const {key}=promptState(s)
      s.drafts.set(key,{text:t.value,notes:s.editor.attach.includes('notes')?noted(s,s.editor.ids):[]})
      preview(true)
    }
  })
  root.addEventListener('change',({target:t})=>{
    const {check,select}=t.dataset
    const value=t.value
    if(!check&&!select) return
    if(select==='notebook') {s.notebook=value;update('bonus');return}
    if(select?.startsWith('side')) {
      const i=Number(select.at(-1))
      if(s.pair[1-i]===value) s.pair.reverse()
      else s.pair[i]=value
      s.q=0
      prune()
      update('duo','ask')
      return
    }
    if(check) {
      const list=check==='matrix'?s.matrixIds:s.editor[check]
      if(t.checked&&!list.includes(value)) list.push(value)
      if(!t.checked&&list.includes(value)) list.splice(list.indexOf(value),1)
      if(check==='ids') prune()
    } else if(select==='task') task(+value)
    else s.editor[select]=value
    if(dialog.open) show(s.modal,true)
    else update('ask')
  })
  root.addEventListener('click',event=>{
    const anchor=event.target.closest('a[href^="#"]')
    if(anchor) {
      if(dialog.open) dialog.close()
      if(anchor.hash===location.hash) fragment()
      return
    }
    const button=event.target.closest('button[data-action]')
    if(!button) return
    const {action,value:v}=button.dataset
    switch(action) {
      case 'margin':s.margin=v;update('story');prune();update('ask');break
      case 'reading':s.lenses[s.margin]=+v;update('story');break
      case 'reveal':s.revealed[s.margin]=!!+v;update('story');break
      case 'pin':case 'reset':case 'entry':case 'actor':case 'time':
        if(action==='pin') s.A={...s.B}
        else if(action==='reset') Object.assign(s,initialRuns())
        else s.B[action]=v
        update('lab','time')
        announce((action==='pin'?'Run B saved as A. ':'')+assess(s.B).verdict+'. '+assess(s.B).issues.join(' '))
        break
      case 'lens':s.lens=+v;update('duo');break
      case 'nextQ':s.q=(s.q+1)%3;refreshQuestion();update('duo','ask');break
      case 'swap':s.pair.reverse();update('duo');break
      case 'restore':s.pair=[...r.pair];prune();update('duo','ask');navigate('duo');break
      case 'claim':s.claim=+v;update('claim');break
      case 'vote':s.votes[s.claim]=+v;update('claim');announce(claims[s.claim].answer);break
      case 'write':dialog.close();s.notebook=v;update('bonus');get('#personal').focus();break
      case 'notebook':s.notebook=v;update('bonus');break
      case 'clear':changeNote(s,s.notebook,'');update('bonus','ask');announce('Note removed.');break
      case 'task':task(+v);update('ask');break
      case 'launch':launch(v);break
      case 'single':launch('single',v);break
      case 'edit':show('editor');break
      case 'overview':show('overview');break
      case 'finding':s.card=v;show('finding');break
      case 'context':
        dialog.close()
        if(r.exercise&&r.highlights.includes(v)) {s.margin=v;update('story');navigate('story')}
        else navigate(v)
        break
      case 'zoom':s.slide=gallery.indexOf(v);show('zoom');break
      case 'move':move(+v);break
      case 'return':artContext(v);break
      case 'close':dialog.close();break
      case 'matrix':
        s.matrixIds=[...(v==='pair'?s.pair:s.editor.ids)]
        s.view=s.lens
        show('matrix')
        break
      case 'view':s.view=+v;show('matrix',true);break
      case 'reverse':
        if(s.modal==='matrix') s.matrixIds.reverse()
        else s.editor.ids.reverse()
        show(s.modal,true)
        break
      case 'jump':get('#out').focus();get('#out').scrollIntoView({block:'center'});break
      case 'resetText':s.drafts.delete(promptState(s).key);preview();break
      case 'download':download(v);break
      case 'copy':copy();break
    }
  })
  counter()
}

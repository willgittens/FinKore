// SPDX-License-Identifier: MPL-2.0
import {editor, notes, presets} from './research-edition.js'
import {ids, work, provenance, action, field, readNote} from './research-view.js'

export const references=list=>list.map((id,i)=>{
  const n=notes[id], w=work(id)
  return `[${i+1}] ${n.q}\n${w.title}\n${w.by} · ${n.loc}\n${n.url}`
}).join('\n\n')

export function csv(list) {
  const header=['Note','Topic','Authors and year','Publication','Locator','Link','Source summary','FinKore interpretation','Limit','Test idea']
  const rows=list.map(id=>{
    const n=notes[id], w=work(id)
    return [n.q,n.topic,w.by,w.title,n.loc,n.url,n.source,n.reading,n.limit,n.test]
  })
  return [header,...rows].map(row=>row.map(value=>'"'+value.replaceAll('"','""')+'"').join(',')).join('\r\n')
}

const defaults={
  'Map the evidence':'Evidence table','Design a test':'Given / When / Then',
  'Plan a reading list':'Reading plan','Draft a policy':'Decision memo','Review my system':'Review checklist'
}
const directions={
  'Explain the note':'State the premises clearly.',
  'Design a test':'Include a Given / When / Then example.',
  'Trace the example':'Specify units at each step.',
  'Find missing evidence':'Explain what the observation would rule out.',
  'Check independence':'Check different versions of the same publication.'
}

export function buildPrompt(state,attachment,target) {
  const {task,list,include,language,reader,depth,format,angle,question}=state
  const entries=list.map((id,i)=>{
    const n=notes[id], w=work(id)
    return [`[${i+1}] ${n.q}`,`${w.title} · ${w.by} · ${n.loc}`,
      include.Links&&n.url,'Source summary — '+n.source,
      include['Our readings']&&'FinKore interpretation — '+n.reading,
      include.Limits&&'Scope limit — '+n.limit,include['Test ideas']&&'Proposed test — '+n.test
    ].filter(Boolean).join('\n')
  })
  return [
    editor.tasks[task].instruction,directions[task],
    `Write in ${language} for this audience — ${reader}. Depth — ${depth}. Output — ${format}.`,
    task==='Challenge our reading'&&`${angle}. ${editor.directions[angle]}\nEvaluate independently — ${target}`,
    question.trim()&&'Reader question — '+question,
    attachment&&'FinKore context · '+state.context+'\n'+attachment,
    provenance(list).warning,...entries,
    'Cite the notes by number. Identify which originals you can actually consult. Distinguish published claims from FinKore interpretations, reader choices and hypothetical examples. Do not invent quotations, page numbers, results or endorsements. Identify one check I can perform.'
  ].filter(Boolean).join('\n\n')
}

export function promptEditor({root,get,show,save,current,selectionChanged}) {
  const drafts=new Map()
  const state={
    list:[...presets[0].pair],task:'Compare notes',context:'Comparison',angle:'Check the claim',
    claim:'',question:'',language:'English',reader:'General reader',depth:'Standard',format:'Short explanation',
    include:Object.fromEntries(editor.includes.map(k=>[k,k!=='Test ideas']))
  }
  let key,generated,text,error
  const control=(name,label,values)=>field('ai-'+name,label,values,state[name])
  function choose(task) {
    state.task=task
    state.format=defaults[task]||editor.formats[0]
  }
  function updateText() {
    text=error?'':drafts.get(key)??generated
    const preview=get('#rn-preview')
    if(preview) {
      if(preview.value!==text) preview.value=text
      const count=text.trim()?text.trim().split(/\s+/).length:0
      get('#rn-words').textContent=error||`${count} words · ${drafts.has(key)?'Edited':'Generated'}${!count?' · Enter text or reset to copy.':''}`
      preview.disabled=!!error
      get('[data-do="resetText"]').disabled=!!error
      get('[data-do="savePrompt"]').disabled=!text.trim()
      get('#rn-message').textContent=''
    }
    get('#rn-copied').textContent=''
    for(const button of root.querySelectorAll('[data-do="copy"]')) button.disabled=!text.trim()
  }

  function refresh() {
    const {list,task,context}=state
    const {count,warning}=provenance(list)
    const attached=current()[context]
    const material=attached?.text||''
    const target=state.claim.trim()?'Reader claim — '+state.claim:
      attached?.target || (list.length?`Challenge the interpretation in note [1] about “${notes[list[0]].q}”`:'')
    const mismatch=attached?.list.some(id=>!list.includes(id))
    error=!list.length?'Select at least one note.':list.length<editor.tasks[task].minimum?'Select two or more notes for '+task+'.':
      mismatch?'Select '+attached.list.map(id=>notes[id].label).join(' and ')+' or remove the attached case.':''
    key=JSON.stringify([state,material])
    generated=error?'':buildPrompt(state,material,target)
    get('#rn-count').textContent=count
    get('#rn-warning').textContent=warning
    get('#rn-instruction').textContent=error||editor.tasks[task].instruction
    for(const b of get('#rn-modes').children) b.setAttribute('aria-pressed',String(b.dataset.value===task))
    if(get('#rn-preview')) {
      get('#rn-challenge').hidden=task!=='Challenge our reading'
      get('#rn-target').textContent=target
      get('#rn-attached').textContent=material
      get('#rn-case').hidden=!material
      get('#rn-chosen').textContent=[count,list.map(id=>notes[id].label).join(' → '),warning].filter(Boolean).join(' · ')
      for(const b of get('#rn-files').querySelectorAll('button')) b.disabled=!list.length
      get('[data-do="reverse"]').disabled=list.length<2
      for(const t of get('#rn-checks').querySelectorAll('input')) t.checked=list.includes(t.value)
    }
    updateText()
  }

  function select(list,manual=true) {
    state.list=[...new Set(list)]
    if(manual && current()[state.context]?.list.some(id=>!state.list.includes(id))) state.context='No case'
    if(get('#ai-context')) get('#ai-context').value=state.context
    get('#rn-selection').innerHTML=state.list.map((id,i)=>`<li><b>${i+1}</b>${readNote(id,notes[id].q)}
      ${i?`<button type="button" aria-label="Move ${notes[id].label} up" data-do="up" data-value="${id}">↑</button>`:''}
      <button type="button" data-do="remove" data-value="${id}" aria-label="Remove ${notes[id].label}">×</button></li>`).join('')
    selectionChanged(state.list)
    refresh()
  }
  function toggle(id,checked) {
    select(checked?[...state.list,id]:state.list.filter(v=>v!==id))
  }
  function edit() {
    show('Ask your AI / Local editor',`<h2>Make the <em>question yours.</em></h2>
      <div class="editor"><div><div class="row"><small>Select notes</small>${action('jump','Jump to prompt ↓')}</div>
      <div id="rn-checks">${ids.map(id=>`<label><input type="checkbox" value="${id}"> ${notes[id].label}</label>`).join('')}</div>
      <div class="links">${action('reverse','Reverse order ⇄') }${action('all','All six') }${action('usePair','Use current pair')}</div>
      ${control('task','Task',Object.keys(editor.tasks))}
      <div id="rn-challenge">${control('angle','Challenge angle',Object.keys(editor.directions))}
      <label>Your own claim (optional)<textarea id="ai-claim" rows="2" placeholder="State a claim to test"></textarea></label><p id="rn-target"></p></div>
      ${control('context','Attach a case',editor.attachLabels)}
      <div id="rn-case"><p id="rn-attached"></p>${action('detach','Remove case')}</div>
      <label>Your question<textarea id="ai-question" rows="2" placeholder="What should the AI look for?"></textarea></label>
      <div class="fields">${control('language','Answer language',editor.langs)}${control('reader','Audience',editor.readers)}
      ${control('depth','Depth',editor.depths)}${control('format','Output',editor.formats)}</div>
      <div class="checks">${editor.includes.map(k=>`<label><input type="checkbox" data-option="${k}" ${state.include[k]?'checked':''}> ${k}</label>`).join('')}</div></div>
      <div class="wash"><p id="rn-chosen" role="status"></p><div class="row"><small>Editable prompt</small>${action('resetText','Reset text')}</div>
      <textarea aria-label="Editable prompt" id="rn-preview" spellcheck="false"></textarea>
      <p role="status" id="rn-words"></p><div class="links">${action('copy','Copy prompt','','pill') }${action('savePrompt','Save TXT ↓')}</div>
      <p role="status" id="rn-message"></p>
      <div id="rn-files" class="links">${action('references','References ↓') }${action('csv','Evidence CSV ↓')}</div>
      <p>These files follow the selected notes in order, independently of your edits. The CSV includes all four perspectives. Nothing is sent automatically.</p></div></div>`)
    get('#ai-question').value=state.question
    get('#ai-claim').value=state.claim
    get('.editor').oninput=({target:t})=>{
      if(t.id==='rn-preview') {
        drafts.set(key,t.value)
        updateText()
        return
      }
      if(t.closest('#rn-checks')) return toggle(t.value,t.checked)
      if(t.dataset.option) state.include[t.dataset.option]=t.checked
      else if(t.id==='ai-task') {
        choose(t.value)
        get('#ai-format').value=state.format
      } else state[t.id.slice(3)]=t.value
      refresh()
    }
    refresh()
  }
  function start(list,task,context='No case',angle='Check the claim') {
    choose(task)
    Object.assign(state,{context,angle,claim:'',question:''})
    select(list,false)
    edit()
  }
  async function copy() {
    if(!text.trim()) return
    const value=text
    try {
      await navigator.clipboard.writeText(value)
      if(value===text) (get('#rn-message')||get('#rn-copied')).textContent='Prompt copied.'
    } catch {
      if(value!==text) return
      if(!get('#rn-preview')) edit()
      get('#rn-preview').focus()
      get('#rn-preview').select()
      get('#rn-message').textContent='Copy unavailable. Use Ctrl+C, ⌘C or the Copy menu on the selected text.'
    }
  }
  return {
    selection:()=>[...state.list],start,select,toggle,refresh,
    actions:{
      edit,copy,task(value){ choose(value); refresh() },
      jump(){ const el=error?get('#rn-words'):get('#rn-preview'); el.scrollIntoView({block:'center'}); if(!error) el.focus() },
      detach(){ state.context='No case'; get('#ai-context').value=state.context; refresh(); get('#ai-context').focus() },
      resetText(){ drafts.delete(key); updateText() },
      reverse(){ select([...state.list].reverse()) },
      up(id){
        const list=[...state.list],i=list.indexOf(id)
        list.splice(i,1)
        list.splice(i-1,0,id)
        select(list)
        get(`#rn-selection [data-do="note"][data-value="${id}"]`).focus()
      },
      remove(id){
        const i=state.list.indexOf(id)
        toggle(id,false)
        const buttons=get('#rn-selection').querySelectorAll('[data-do="remove"]')
        ;(buttons[Math.min(i,buttons.length-1)]||get('[data-do="usePair"]')).focus()
      },
      all(){ select(ids) },
      usePair(){
        state.context='Comparison'
        select(current().Comparison.list)
      },
      savePrompt(){ if(text.trim()) save('prompt.txt',text) },
      references(){ save('references.txt',references(state.list)) },
      csv(){ save('evidence.csv',csv(state.list)) }
    }
  }
}

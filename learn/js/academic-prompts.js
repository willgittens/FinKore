// SPDX-License-Identifier: MPL-2.0
import {papers, methods, languages, readers, outputs, depths, challenges, contexts} from './academic-edition.js'
import {action, field, byline, ids, overlap} from './academic-view.js'

const multi = new Set(['Compare findings','Compare methods','Evidence matrix','Check independence','Reconcile differences'])
const instructions = new Map(methods.map(([mode,q,task])=>[mode,{q,task}]))
const optional = ['Links','Methods','Limits','Test ideas']
const cite = p=>`${p.title} — ${p.author} (${p.year}). ${p.kind}. ${p.ref}.`
export const references = list=>list.map((id,i)=>`[${i+1}] ${cite(papers[id])}\n${papers[id].loc}\n${papers[id].src}`).join('\n\n')

export function evidenceCSV(list) {
  const header=['Title','Authors','Year','Type','Source','Locator','Finding (summary)','Method (summary)','Editorial limit','Test idea (FinKore)']
  const rows=list.map(id=>['title','author','year','kind','src','loc','what','how','limit','test'].map(k=>papers[id][k]))
  return [header,...rows].map(row=>row.map(cell=>'"'+cell.replaceAll('"','""')+'"').join(',')).join('\r\n')
}

function generate(state,attached,target) {
  const {mode,query,focus,language,reader,depth,output,list,include}=state
  const notes=list.map((id,i)=>{
    const p=papers[id]
    return [`[${i+1}] ${cite(p)}`,p.loc+'. '+p.what,
      include.Methods && 'Method — '+p.how, include.Limits && 'Editorial limit — '+p.limit,
      include['Test ideas'] && 'FinKore test idea — '+p.test,include.Links && p.src].filter(Boolean).join('\n')
  })
  return [
    query.trim()||instructions.get(mode).q,instructions.get(mode).task,
    mode==='Explain a paper' && 'Name the assumptions that the result depends on.',
    mode==='Compare methods' && 'Identify surveys and distinguish review evidence from primary results.',
    mode==='Challenge a claim' && `${focus}. Evaluate this independently — ${target}`,
    `Reply in ${language}. Audience — ${reader}. Depth — ${depth}.${output==='Default'?'':' Format — '+output+'.'}`,
    attached && 'FinKore illustration or reading question — '+attached,
    'Selected publications. These are editorial summaries of the indicated passages. Treat examples as FinKore illustrations unless the original reports them.',
    ...notes,overlap(list),
    'Reference each paper by its number. Distinguish results, assumptions, editorial inferences and hypothetical tests. State whether you had access to the original. Never invent quotes, page numbers, implementations, tests or a FinKore endorsement. Give one check a reader could perform against the source.'
  ].filter(Boolean).join('\n\n')
}

export function promptEditor({root,get,show,save,current}) {
  const drafts=new Map()
  const state={
    list:[...current().pair],mode:'Compare findings',context:'Current comparison',
    query:'',claim:'',focus:challenges[0],language:languages[0],reader:readers[0],depth:depths[0],output:outputs[0],
    include:Object.fromEntries(optional.map(key=>[key,key!=='Test ideas']))
  }
  let key,generated,text,error
  const control=(name,label,options)=>field('ai-'+name,label,options,state[name])
  function choose(mode) {
    state.mode=mode
    state.query=instructions.get(mode).q
    state.claim=''
    state.focus=challenges[0]
  }
  choose(state.mode)

  function updateText() {
    text=error?'':drafts.get(key)??generated
    const editor=get('#preview')
    if(editor) {
      if(editor.value!==text) editor.value=text
      const count=text.trim()?text.trim().split(/\s+/).length:0
      get('#words').textContent=error||`${count} words · ${drafts.has(key)?'Edited':'Generated'}${!count?' · Enter text or reset to copy.':''}`
      editor.disabled=!!error
      get('[data-do="resetText"]').disabled=!!error
      get('[data-do="savePrompt"]').disabled=!text.trim()
      get('#ai-message').textContent=''
    }
    get('#copy-result').textContent=''
    for(const button of root.querySelectorAll('[data-do="copy"]')) button.disabled=!text.trim()
  }

  function refresh() {
    const {list,context,mode}=state
    const {cases,lens,claim}=current()
    const attached=cases[context]||''
    const target=state.claim.trim() || (context==='Current claim'?claim:
      context==='Current comparison'?attached:list.length?'Editorial summary of [1] — '+papers[list[0]].what:'')
    error=!list.length?'Select at least one paper.':multi.has(mode)&&list.length<2?'Select at least two papers for '+mode+'.':''
    key=JSON.stringify([state,lens,attached])
    generated=error?'':generate(state,attached,target)
    get('#sources').innerHTML=list.map(id=>`<li>${byline(id)} · ${papers[id].topic}</li>`).join('')
    get('#attached').textContent=[attached,overlap(list)].filter(Boolean).join(' ')
    get('#question').textContent=state.query.trim()||instructions.get(mode).q
    get('#options').textContent=error||`${list.length} selected · ${state.language} · ${state.reader} · ${state.depth}`
    get('[data-do="reading"]').disabled=!list.length
    for(const b of get('#modes').children) b.setAttribute('aria-pressed',String(b.dataset.value===mode))
    if(get('#preview')) {
      get('#challenge-fields').hidden=mode!=='Challenge a claim'
      get('#target').textContent='For independent review — '+target
      get('#case-text').textContent=attached
      get('#remove-case').hidden=!attached
      get('#chosen').textContent=`${list.length} selected · ${list.map(id=>papers[id].by).join(' → ')} ${overlap(list)}`
      for(const b of get('#ai-files').querySelectorAll('button')) b.disabled=!list.length
      get('[data-do="reverse"]').disabled=list.length<2
    }
    updateText()
  }

  function edit() {
    show('Academic Evidence / Ask your AI',`<h2>Build your <em>research prompt.</em></h2>
      <div class="editor"><div><small>Select publications</small>
      <div id="ai-list">${ids.map(id=>`<label><input type="checkbox" value="${id}" ${state.list.includes(id)?'checked':''}> ${byline(id)} <span>${papers[id].topic}</span></label>`).join('')}</div>
      <p id="chosen" role="status"></p><div class="fields">
      ${control('mode','Question type',methods.map(m=>m[0]))}${control('context','Attach a case',contexts)}</div>
      <div id="remove-case"><p id="case-text"></p>${action('detach','Remove case')}</div>
      <div id="challenge-fields">${control('focus','Challenge the finding',challenges)}
      <label>Your claim (optional)<textarea id="ai-claim" rows="2" placeholder="Use the suggested claim or write one here"></textarea></label><p id="target"></p></div>
      <label>Your question<textarea id="ai-query" rows="2"></textarea></label>
      <div class="fields">${control('language','Answer language',languages)}${control('output','Output',outputs)}
      ${control('reader','Audience',readers)}${control('depth','Depth',depths)}</div>
      <div class="tabs">${optional.map(k=>`<label><input type="checkbox" data-option="${k}" ${state.include[k]?'checked':''}> ${k}</label>`).join('')}</div></div>
      <div class="wash"><div class="row"><small>Editable prompt</small>${action('resetText','Reset text')}</div>
      <textarea aria-label="Editable prompt" id="preview" spellcheck="false"></textarea>
      <p role="status" id="words"></p><div class="links">${action('copy','Copy prompt','','pill') }${action('savePrompt','Save TXT ↓') }${action('reverse','Reverse order')}</div>
      <p role="status" id="ai-message"></p>
      <div id="ai-files" class="links">${action('aiCite','Citations ↓') }${action('aiCSV','Evidence CSV ↓')}</div>
      <p>These two files use the selected papers in order, independently of your edits. The CSV includes all four angles. Nothing is sent automatically.</p></div></div>`)
    get('#ai-query').value=state.query
    get('#ai-claim').value=state.claim
    get('.editor').oninput=({target:t})=>{
      if(t.id==='preview') {
        drafts.set(key,t.value)
        updateText()
        return
      }
      if(t.closest('#ai-list')) {
        state.list=t.checked?[...state.list,t.value]:state.list.filter(id=>id!==t.value)
        if(['Current comparison','Current claim'].includes(state.context)) detach()
      } else if(t.dataset.option) state.include[t.dataset.option]=t.checked
      else if(t.id==='ai-mode') {
        choose(t.value)
        get('#ai-query').value=state.query
        get('#ai-claim').value=''
      } else state[t.id.slice(3)]=t.value
      refresh()
    }
    refresh()
  }
  function detach() {
    state.context='No case'
    get('#ai-context').value=state.context
  }
  function start(list,mode,context='No case',open=true) {
    state.list=[...list]
    choose(mode)
    state.context=context
    state.output=mode==='Evidence matrix'?'Evidence table':'Default'
    refresh()
    if(open) edit()
  }
  async function copy() {
    if(!text.trim()) return
    const value=text
    try {
      await navigator.clipboard.writeText(value)
      if(value===text) (get('#ai-message')||get('#copy-result')).textContent='Prompt copied.'
    } catch {
      if(value!==text) return
      if(!get('#preview')) edit()
      get('#preview').focus()
      get('#preview').select()
      get('#ai-message').textContent='Copy unavailable. Use Ctrl+C, ⌘C or the Copy menu on the selected text.'
    }
  }
  return {
    refresh,start,
    pairChanged() {
      if(state.context==='Current comparison' && state.list.length) state.list=[...current().pair]
      refresh()
    },
    claimChanged() {
      if(state.context==='Current claim' && state.list.length) state.list=[current().paper]
      refresh()
    },
    actions:{
      edit,choose:edit,copy,
      mode(value){ choose(value); refresh() },
      usePair(){ start(current().pair,'Compare findings','Current comparison',false) },
      detach(){ detach(); refresh(); get('#ai-context').focus() },
      resetText(){ drafts.delete(key); updateText() },
      reverse(){ state.list.reverse(); refresh() },
      savePrompt(){ if(text.trim()) save('prompt.txt',text) },
      aiCite(){ save('citations.txt',references(state.list)) },
      aiCSV(){ save('evidence.csv',evidenceCSV(state.list)) }
    },
    selection:()=>[...state.list]
  }
}

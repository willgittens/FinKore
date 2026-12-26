// SPDX-License-Identifier: MPL-2.0
// Local editorial reader. Canonical sections, evidence and legacy fragments stay in the document.
import {escape as e,tag} from './article-collection.js'
import {languages} from './article.js'
import {assessment,attemptText,catalog,compare,snapshot} from './doc-lab.js'
import {angles,blocker,compose,connection,formats,goals,initial,ordered,search,suggestion} from './doc-prompts.js'

const root=document.querySelector('.doc-page'),modal=root.querySelector('dialog')
const q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
const html=(s,value)=>{q(s).innerHTML=value}
const clean=el=>el.textContent.replace(/\s+/g,' ').trim()
const edition='FinKore CoreDoc · '+root.dataset.status+' · '+root.dataset.date
const cases=catalog(JSON.parse(root.dataset.vectors))
const taxonomy={money:'Money',workflow:'Workflow',audit:'Audit',approvals:'Approvals',entities:'Financial Entities'}
const group={'CORE-001':'money','CORE-002':'workflow','CORE-003':'audit','CORE-004':'approvals','CORE-005':'entities'}
const preferred={'CORE-001':'CORE-001.4','CORE-002':'CORE-002.3','CORE-003':'CORE-003.1','CORE-004':'CORE-004.3','CORE-005':'CORE-005.3'}
const tabs=['Rule','Why it matters','In practice','Limits']
const principles=[...document.querySelectorAll('#original .core-principle')].map(node=>{
  const id=node.getAttribute('aria-labelledby').toUpperCase()
  const rules=[...node.querySelectorAll('.core-rule')].map(el=>{
    const sections=[...el.querySelectorAll('.core-rule-section')]
    return {id:clean(el.querySelector('header .eyebrow')),title:clean(el.querySelector('h3')),anchor:el.id,
      sections:sections.map(s=>[...s.children].slice(1).map(clean).join('\n\n')),
      links:[...sections.at(-1).querySelectorAll('a')].map(a=>a.getAttribute('href'))}
  })
  const focus=rules.find(r=>r.id===preferred[id])??rules[0]
  const domain=taxonomy[group[id]]??'Other'
  const domains=[...new Set([domain,...rules.flatMap(r=>r.links.map(l=>taxonomy[l.split('-')[1]]).filter(Boolean))])]
  return {id,domain,domains,anchor:node.id,title:clean(node.querySelector('h2')),summary:clean(node.querySelector('.core-principle-heading>p:not(.eyebrow)')),rules,focus}
})
const byId=id=>principles.find(p=>p.id===id)
const read=(p,focus=p.focus)=>({...p,focus})
const first=byId('CORE-001')??principles[0]
const companion=p=>byId(({'CORE-001':'CORE-005','CORE-005':'CORE-001','CORE-003':'CORE-004','CORE-004':'CORE-003'})[p.id])??principles.find(x=>x!==p)
const short=p=>p.id+' · '+p.title
const anchor=r=>'#read-'+r.anchor
const link=(r,label)=>`<a href="${anchor(r)}">${e(label)}</a>`
const original=r=>`<a href="#${r.anchor}" data-action="original" data-value="${r.anchor}">Original text ↗</a>`
function button(label,key,value='',cls='',pressed,disabled=false) {
  return `<button type="button" class="${cls}" data-action="${key}" data-value="${e(value)}"${pressed===undefined?'':' aria-pressed="'+pressed+'"'}${disabled?' disabled':''}>${e(label)}</button>`
}
const pills=(items,key,active,cls='pill')=>items.map((s,i)=>button(s,key,i,cls,i===active)).join('')
const bar=(title,actions='')=>`<div class="bar rule"><h2>${title}</h2><div class="row">${actions}</div></div>`
const pictures={
  sellers:['coredoc/sellers','Three sellers checking a receipt and counting coins'],
  precision:['coredoc/precision','A large coin beside a calculating machine'],
  documents:['coredoc/documents','Two people checking separate statements side by side'],
  envelopes:['article-index/envelopes','Three envelopes awaiting the remaining coins'],
  postings:['evidence/postings','A calculation and its printout'],
  workflow:['core/workflow','A coin moving between ledger entries'],
  register:['article-index/register','A register with a printed record'],
  ledger:['article-index/ledger','A reviewer checking the record'],
  journal:['evidence/journal','An open financial journal'],
  approval:['article-index/approval','Two reviewers discussing a decision'],
  invoice:['core/invoice','An invoice with approval stamps'],
  inspection:['article-index/inspection','A magnifying glass in front of a laptop']
}
function picture(name,size=460) {
  const [path,alt]=pictures[name]
  return `<img src="img/${path}.webp" srcset="img/${path}-384.webp 384w, img/${path}.webp 768w" sizes="(max-width:700px) 78vw, ${size}px" loading="lazy" decoding="async" width="768" height="512" alt="${alt}">`
}

let current=read(first),tab=0,step=0,active,mode,attempt,dirty=false
let sides=[current,companion(first)],selected=sides.slice(),pair=null,origin='Connected principles'
const saved=[],drafts=new Map(),notes=new Map()
let config={...initial},draftKey,contextKey,prompt,problem,selection,side,options,returnTo,noticeTimer
const scope=(p=current)=>cases.filter(c=>c.principle===p.id&&c.rule===p.focus.id)
function renderReading() {
  html('#domains',tag('Explore by domain')+`<div class="row">${Object.values(taxonomy).map((name,i)=>{
    const p=principles.find(x=>x.domain===name)
    return p?button(name,'domain',p.id,'pill',p.id===current.id):''
  }).join('')}</div>${button('All principles ('+principles.length+') ↗','find')}`)
  const r=current.focus
  html('#reading',`<div class="bar">${tag(current.domain+'　 /　 '+current.id)}${original(r)}</div>
    <h2>${e(current.title)}</h2><div class="row tabs">${pills(tabs,'tab',tab,'')}</div>
    <div aria-live="polite"><a class="focus-rule" href="${anchor(r)}">${e(short(r))} #</a><p>${e(r.sections[tab])}</p></div>
    <div class="row">${active?'<a href="#story">Read the story ↓</a>':link(byId(current.id).focus,'Explore this domain’s example →')}${button('Ask about this ↗','ask-rule','','dark')}</div>
    <nav class="row nearby" aria-label="Rules in this principle">${current.rules.map(x=>`<a href="${anchor(x)}" ${r===x?'aria-current="true"':''}>${e(x.id)} · ${e(x.title)}</a>`).join('')}</nav>`)
}
function renderStory() {
  const c=active
  if (!c) return html('#story','<p class="unlinked">No exercise is linked to this rule. Read the original for its scope and specification references.</p>')
  const [a,b]=c.headline,[title,body,shares]=c.steps[step]
  html('#story',bar('The <span>story</span>',scope().length>1?scope().map(x=>button(x.label,'case',x.id,'pill',x===c)).join(''):'')+`
    <div class="spread"><div>${tag(c.rule+'　 /　 '+c.source)}
      <h3>${e(a)}<br><span>${e(b)}</span></h3><p>${e(c.story)}</p>
      <div class="row"><a href="#lab">Try the case ↓</a>${button('Ask about this ↗','ask-story','','dark')}</div></div>${picture(c.art)}</div>
    <div class="row tabs steps">${pills(c.steps.map(([name],i)=>'0'+(i+1)+'　 '+name),'step',step,'')}</div>
    <div class="stage"><div>${picture(c.detail,285)}
      ${shares?`<div class="shares">${shares.map((v,i)=>`<div>${c.people[i]}<strong>${v}</strong></div>`).join('')}</div>`:''}</div>
      <div aria-live="polite">${tag('Step '+(step+1)+' of '+c.steps.length)}<h3>${e(title)}</h3><p>${e(body)}</p>
      <div class="row">${step?button('← Back','step',step-1,'dark'):''}${button(step===2?'Start again ↺':'Next step →','advance')}
      ${step===1?button('Restart ↺','step',0,'dark'):''}<a class="dark" href="#lab">Check the outcome ↓</a></div></div></div>`)
}
function resetCase(c) {
  active=c
  step=0
  mode=0
  dirty=false
  attempt=c?.weights?assessment(c,c.alternative,edition):null
}
function renderLab() {
  const c=active
  if (!c) return html('#lab','')
  const amounts=!!c.weights
  const actions=amounts?pills(['Alternative','Expected','Try your own'],'mode',mode)
    :pills([c.alternative[0],c.expected[0]],'decision',attempt?Number(attempt.match):-1)
  html('#lab',bar('Acceptance <span>lab</span>',button('Reset case ↺','reset-case'))+`
    <div class="bar experiment"><div>${tag(c.source+'　 /　 '+current.domain)}<h3>${e(c.title)}</h3>
      <p>${amounts?e(attempt.input):e(c.story+' '+c.policy)}</p></div><div class="row">${actions}</div></div>
    ${mode===2?`<form id="values"><div class="row">${c.people.map((name,i)=>`<label>${name} · USD<input inputmode="decimal" autocomplete="off" aria-describedby="lab-error" value="${attempt.selected[i]}"></label>`).join('')}
      <button class="pill primary" type="submit">Check amounts</button></div><p role="alert" id="lab-error"></p></form>`:''}
    <div id="review" aria-live="polite"></div>
    <details><summary>Inspect the case and its limits</summary>
      <p>${e(c.policy)} ${amounts?'Currency, scale and recipient count are fixed. Check every position, including zeros.':'The choices illustrate this policy.'}</p>
      <p>${c.url?'Published vector · '+e(c.id):'Editorial example. No identical published vector is claimed.'} This local exercise moves no money and does not establish conformance.</p>
      <div class="row"><a href="#${c.rule.toLowerCase().replace('.','-')}">${c.rule} ↗</a>
      <a href="${e(c.spec)}">Read specification ↗</a>
      ${c.url?`<a href="${e(c.url)}" target="_blank" rel="noopener noreferrer">Vector file ↗</a>`:'<a href="conformance.html">Browse acceptance cases ↗</a>'}</div>
      ${c.url?`<p>Requirements · ${c.requirements.map(id=>`<a href="spec-money-allocation.html#${id.toLowerCase()}">${id}</a>`).join(' · ')}</p>`:''}
    </details>
    <div class="bar under"><div class="row">${button('Save attempt +','save')}${button('Compare attempts ↗','compare')}</div>
      ${button('Ask about this result ↗','ask-result')}</div>`)
  showResult()
}
function showResult() {
  const a=attempt
  const title=!a?'Choose an answer.':a.match?(active.weights?'All four checks <span>match.</span>':'This decision <span>matches.</span>')
    :!active.weights?'Try <span>again.</span>':a.checks[2].match?'Same total. <span>Wrong order.</span>':'Different <span>total.</span>'
  html('#review',`${dirty?'<p class="warning">Unchecked changes. Last checked result below.</p>':''}
    ${a?`<table class="matrix"><thead><tr><th>Check</th><th>Expected</th><th>Selected result</th><th>Match</th></tr></thead><tbody>
      ${a.checks.map(r=>`<tr class="${r.match?'':'diff'}"><th scope="row">${r.label}</th><td>${e(r.expected)}</td><td>${e(r.selected)}</td><td>${r.match?'Yes':'No'}</td></tr>`).join('')}</tbody></table>`:''}
    <div class="bar result"><div><h3>${title}</h3>${a?`<p>${e(a.why)}${a.differences.length&&active.weights?' Different positions · '+a.differences.map(i=>i+1).join(', ')+'.':''}</p>`:''}</div>${button('Design tests ↗','tests')}</div>`)
  for(const name of ['ask-result','save','tests']) q(`[data-action="${name}"]`).disabled=dirty||(!a&&name!=='tests')
}
root.addEventListener('input',event=>{
  if (!event.target.closest('#values')) return
  dirty=true
  q('#lab-error').textContent=''
  showResult()
  refresh()
})
root.addEventListener('submit',event=>{
  event.preventDefault()
  const values=all('#values input').map(el=>el.value)
  const checked=assessment(active,values,edition)
  if (!checked) {
    q('#lab-error').textContent='Use non-negative amounts with a dot or comma and at most two decimal places. All positions are required.'
    return
  }
  attempt=checked
  dirty=false
  renderLab()
  q('#values button').focus({preventScroll:true})
  refresh()
})
function connected() {
  const pair=connection(...sides)
  html('#connected',bar('Connected <span>principles</span>',button('Choose principles ↗','choose'))+`
    <div class="spread"><div>${tag('Side by side　 /　 Editorial reading')}<h3>${pair.headline[0]}<br><span>${pair.headline[1]}</span></h3>
      <p>${pair.story}</p></div>${picture('documents',405)}</div>
    <div class="columns">${sides.map((p,i)=>`<div>
      <div class="bar">${tag(p.domain+'　 /　 '+p.id)}${button('Change ↗','change',i)}</div>
      <h3>${e(pair.questions[p.id]??p.focus.title)}</h3><p>${e(p.focus.sections[0])}</p>
      <div class="row">${original(p.focus)}${link(p.focus,'Explore '+p.focus.id+' ↑')}</div></div>`).join('')}</div>
    <div class="join"><h3>What connects <span>the two?</span></h3><p>${pair.note}</p></div>
    <div class="bar under">${button('Compare these rules with AI ↗','ask-pair')}
      <div class="row">${button('Swap sides ⇄','swap','', 'dark')}${button('Money + Determinism →','shortcut',0,'dark')}${button('Approvals + Audit →','shortcut',1,'dark')}</div></div>`)
}

let caller,back,dialogName
function notify(message) {
  clearTimeout(noticeTimer)
  const target=modal.open?q('#dialog-status'):q('#doc-feedback')
  target.textContent=message
  noticeTimer=setTimeout(()=>target.textContent='',4500)
}
function dialog(name,title,content) {
  if (!modal.open) caller=document.activeElement
  dialogName=name
  html('#reader-dialog',`<div class="bar dialog-heading"><div>${tag('CoreDoc　 /　 '+edition)}
    <h2 id="modal-heading">${title}</h2></div><button type="button" aria-label="Close" data-action="close" autofocus>×</button></div>
    ${content}<p role="status" id="dialog-status"></p>`)
  if (!modal.open) modal.showModal()
  modal.scrollTop=0
  q('[data-action=close]').focus()
}
function close() {
  if (back) {back=false;editor();return}
  modal.close()
  const previous=caller?.isConnected?caller:all('[data-action]').find(el=>!modal.contains(el)&&el.dataset.action===caller?.dataset.action&&el.dataset.value===caller?.dataset.value)
  ;(previous??q('#find')).focus({preventScroll:true})
}
modal.addEventListener('keydown',event=>{
  if (event.key==='Escape'&&event.target.type==='search') { event.preventDefault();close() }
})
modal.oncancel=event=>{event.preventDefault();close()}
function source(value) {
  const node=document.getElementById(value)
  const p=principles.find(p=>p.rules.some(r=>r.anchor===value))
  const r=p.rules.find(r=>r.anchor===value)
  const excerpt=node.cloneNode(true)
  excerpt.querySelectorAll('aside,nav,header').forEach(el=>el.remove())
  excerpt.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
  excerpt.querySelector('details').open=true
  dialog('source',e(short(r)),`<div class="verbatim">${tag(short(p))}<p>${e(p.summary)}</p>${excerpt.innerHTML}</div>
    <div class="row">${button('Ask about this rule ↗','source-ask',value)}<a href="#${value}">Read in full CoreDoc ↗</a></div>`)
}
function find(index) {
  side=index
  dialog('find',index===undefined?'All <span>principles</span>':'Change <span>principle</span>',`<div class="row search-line">
    <label>Search by ID, domain, name or phrase<input type="search" id="query" autocomplete="off"></label>${button('Clear','clear')}</div>
    <div id="results" aria-live="polite"></div>`)
  q('#query').oninput=results
  results()
  q('#query').focus()
}
function results() {
  const found=search(principles,q('#query').value).filter(p=>side===undefined||p.id!==sides[1-side].id)
  html('#results',found.map(p=>`<div>${tag(p.domains.join(' · '))}
    ${side===undefined?link(p.focus,short(p)):button(short(p),'replace',p.id)}
    <p>${e(p.summary)}</p>
    ${side===undefined?`<div class="row">${p.rules.map(r=>link(r,short(r))).join('')}</div>`:''}</div>`).join('')||'<p>No matching principle. Clear the search or try another phrase.</p>')
}
function choose(forGoal=false) {
  back=modal.open&&dialogName==='editor'
  selection=selected.map(p=>p.id)
  returnTo=forGoal
  dialog('choose','Connect <span>principles</span>',`<p>Choose and reorder principles. The first sets the story and case. A new selection leaves any attempt comparison.</p>
    <div id="selection" aria-live="polite"></div><div class="row">${button('Ask across principles ↗','ask-group','','pill primary')}${button('Read side by side ↗','read-group')}${button('Cancel','close')}</div>
    <div id="picks"></div>`)
  renderSelection()
}
function renderSelection() {
  html('#selection',selection.map((id,i)=>`<div class="bar"><span>${i+1}. ${e(short(byId(id)))}</span><div class="row">
    ${['Move up','Move down','Remove'].map((name,k)=>`<button aria-label="${name} ${id}" data-action="move" data-value="${id}:${k}" ${k===0&&!i||k===1&&i===selection.length-1?'disabled':''}>${['↑','↓','×'][k]}</button>`).join('')}</div></div>`).join('')||'<p>Choose at least one principle.</p>')
  html('#picks',principles.map(p=>`<div>${tag(p.domain)}${button(short(p),'pick',p.id,'pill',selection.includes(p.id))}</div>`).join(''))
  q('[data-action=read-group]').disabled=selection.length!==2
  q('[data-action=ask-group]').disabled=selection.length<(returnTo?2:1)
}
function applyGroup(asPair) {
  const group=selection.map(id=>selected.find(p=>p.id===id)??byId(id))
  if (current.id!==group[0].id||current.focus!==group[0].focus) {
    loadReading(group[0])
    history.pushState(null,'',anchor(group[0].focus))
  }
  selected=group
  pair=null
  origin='Selected principles'
  if (selected.length>=2) sides=group.slice(0,2)
  connected()
  back=false
  if (returnTo||asPair) setGoal(1)
  if (config.goal===9||config.goal===1&&group.length===1) setGoal(group.length>1?1:0)
  refresh()
  if (asPair) {modal.close();jump('connected')}
  else editor()
}
function download(name,content) {
  if (!content.trim()) return
  const link=document.createElement('a')
  link.download='CoreDoc-'+name+'.txt'
  link.href=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}))
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
function select(name,label,items,index=0) {
  return `<label>${label}<select name="${name}">${items.map((s,i)=>`<option value="${i}" ${index===i?'selected':''}>${e(s)}</option>`).join('')}</select></label>`
}
let recent
function compareAttempts() {
  back=modal.open&&dialogName==='editor'
  const c=active
  options=[]
  const add=(label,a)=>options.push({label:label+' · '+a.title,a})
  if (!dirty&&attempt) add('Current',attempt)
  if (c) {
    add('Alternative',assessment(c,c.alternative,edition))
    add('Expected',assessment(c,c.expected,edition))
  }
  saved.forEach((s,i)=>add('Saved '+(i+1),s))
  if (options.length<2) return notify('Choose a case with two results first.')
  const labels=options.map(o=>o.label)
  const savedIndex=recent===undefined?-1:options.findIndex(o=>o.a===saved[recent])
  const a=savedIndex>=0?savedIndex:Math.max(0,labels.findIndex(l=>l.startsWith('Alternative')))
  const b=savedIndex>=0&&a!==0?0:Math.min(a+1,options.length-1)
  dialog('attempts','Compare <span>attempts</span>',`<p>Saved attempts stay in this tab until reload.</p>
    <div class="grid">${select('a','Attempt A',labels,a)}${select('b','Attempt B',labels,b)}</div>
    <div id="comparison" aria-live="polite"></div><div class="row">${button('Ask about both ↗','both','','pill primary')}
    ${button('Swap A/B','reverse')}${button('Download comparison ↓','export-pair')}</div>`)
  for(const el of all('#reader-dialog select')) el.onchange=showComparison
  showComparison()
}
const chosen=()=>['a','b'].map(n=>options[q(`[name="${n}"]`).selectedIndex].a)
function showComparison() {
  const {rows,note}=compare(...chosen())
  const table=list=>`<table><thead><tr><th>Compare</th><th>A</th><th>B</th></tr></thead><tbody>
    ${list.map(([name,a,b])=>`<tr class="${a===b?'':'diff'}"><th>${e(name)}${a===b?'':'<small>Different</small>'}</th><td>${e(a)}</td><td>${e(b)}</td></tr>`).join('')}</tbody></table>`
  html('#comparison',table(rows.slice(3,4).concat(rows.slice(7)))+`<p>${note}</p><details><summary>Inputs, sources and policies</summary>${table(rows.slice(0,7))}</details>`)
}

function context() {
  const result=!pair&&!dirty&&selected[0].id===current.id?attempt:null
  const c=pair?null:selected[0].focus===current.focus?active:scope(selected[0])[0]
  return {edition,items:selected,pair,attempt:c?.id===result?.id?result:null,case:c,step:origin==='Story'?step:undefined,
    tab:origin==='Rule'?tabs[tab]:undefined}
}
const prefs=[['example','Case and result'],['excerpts','Rule and boundaries'],['reasons','Rationale and interpretation'],['links','Reference links'],['includeNotes','Include reader notes']]
function setGoal(goal) {
  config.goal=goal
  config.format=goals[goal][3]
}
function launch(items,goal,from,attempts=null) {
  selected=items
  origin=from
  pair=attempts
  setGoal(goal)
  if (attempts||['Lab','Story'].includes(from)) config.example=true
  back=false
  refresh()
  editor()
}
function changeGoal(goal) {
  if (goal===1&&selected.length<2) return choose(true)
  if (goal===9&&!pair) return compareAttempts()
  setGoal(goal)
  refresh(true)
  if (modal.open) editor()
}
function promptSummary(ctx) {
  const content=!config.example?'No case':pair?pair.map((a,i)=>(i?'B':'A')+' · '+a.title+' · '+a.selected.join(' / ')).join(' — ')
    :ctx.case?[ctx.case.source,ctx.case.title,ctx.step===undefined?'':'Step '+(ctx.step+1),ctx.attempt?'Checked '+ctx.attempt.selected.join(' / '):'No checked answer'].filter(Boolean).join(' · '):'No linked case'
  return [languages[config.language],origin,ctx.tab,goals[config.goal][0],content].filter(Boolean).join(' · ')
}
function refresh(warn=false) {
  const ctx=context(),old=draftKey
  const {includeNotes,...settings}=config
  contextKey=JSON.stringify([edition,origin,selected.map(p=>p.focus.id),ctx.tab,ctx.step,ctx.case?.id,ctx.attempt?.selected,pair,settings])
  const custom=notes.get(contextKey)??{}
  const generated=compose(config,ctx,custom.question,custom.notes)
  draftKey=JSON.stringify([contextKey,includeNotes,generated])
  prompt=drafts.get(draftKey)??generated
  problem=blocker(config,ctx)
  if (!pair&&dirty&&config.example&&ctx.case===active) problem='Check the changed amounts or remove the case before copying.'
  const question=custom.question?.trim()||suggestion(config,ctx)
  html('#ask',bar('Ask <span>your AI</span>',button('Choose principles ↗','choose'))+`
    <div class="spread"><div>${tag('From the rule to your system')}<h3>${e(question)}</h3><p>${e(goals[config.goal][1])}</p>
    <div class="row">${button('Copy prompt','quick','','pill primary')}${button('Review & edit →','edit','', 'dark')}</div>
    <small id="context">${e(promptSummary(ctx))}</small></div>${picture('inspection',305)}</div>
    <div class="row chips">${selected.map(p=>button(short(p),'choose','','pill selected')).join('')}${button('+ Add principle','choose')}</div>
    <div class="row chips">${pills(goals.map(g=>g[0]),'goal',config.goal)}</div><p role="status" id="problem">${e(problem)}</p>`)
  if (modal.open&&dialogName==='editor') q('#draft').value=prompt
  stats()
  if (old&&old!==draftKey&&(warn||drafts.has(old))) notify(drafts.has(draftKey)?'Restored this configuration’s draft.':'Context changed. Previous edits remain with their settings until reload.')
}
function stats() {
  const count=prompt.match(/\S+/g)?.length??0
  for(const btn of all('[data-action=quick],[data-action=copy],[data-action=download]')) btn.disabled=!count||!!problem
  if (modal.open&&dialogName==='editor') {
    q('#count').textContent=count+' words'
    q('#compatibility').textContent=problem||(count>700?'Long prompt. Reduce excerpts in Case, excerpts & notes.':'')
  }
}
function editor() {
  const ctx=context(),custom=notes.get(contextKey)??{}
  dialog('editor','Ask <span>across principles</span>',`<div class="composer"><div>
    <div class="grid">${select('goal','Goal',goals.map(g=>g[0]),config.goal)}${select('language','Response language',languages,config.language)}</div>
    <div class="ordered">${selected.map(p=>`<div>${e(short(p))}</div>`).join('')}</div>
    ${button('Choose principles ↗','choose')}<small>${e(promptSummary(ctx))}</small>
    ${config.goal===5?select('angle','Challenge from',angles.map(a=>a[0]),config.angle):''}
    <label>Your question<textarea rows="2" name="question" placeholder="${e(suggestion(config,ctx))}">${e(custom.question??'')}</textarea></label>
    ${select('format','Format',formats,config.format)}
    <details id="preferences"><summary>Case, excerpts &amp; notes</summary>
      ${prefs.map(([name,label])=>`<label class="tick"><input type="checkbox" name="${name}" ${config[name]?'checked':''}> ${label}</label>`).join('')}
      <label>Reader notes · use synthetic data only<textarea rows="3" name="notes">${e(custom.notes??'')}</textarea></label>
    </details></div>
    <div><div class="bar"><label for="draft">Editable prompt</label><small id="count"></small></div>
      <textarea id="draft" rows="15"></textarea>
      <p role="status" id="compatibility"></p>
      <div class="row">${button('Copy prompt','copy','','pill primary')}${button('Download TXT ↓','download')}${button('Reset draft','reset-draft')}</div>
      <small>Only this tab holds your draft. You choose where to paste it.</small></div></div>`)
  q('#draft').value=prompt
  stats()
  for (const el of all('.composer select,.composer input')) el.onchange=()=>{
    const keep=q('#preferences').open, scroll=modal.scrollTop
    if (el.name==='goal') {
      const eventValue=el.selectedIndex
      el.selectedIndex=config.goal
      changeGoal(eventValue)
    } else {
      config[el.name]=el.type==='checkbox'?el.checked:el.selectedIndex
      refresh()
      editor()
    }
    if (dialogName==='editor') {
      q('#preferences').open=keep
      modal.scrollTop=scroll
      q(`[name="${el.name}"]`).focus({preventScroll:true})
      notify('Context changed. Edits stay with their original settings until reload.')
    }
  }
  for(const field of all('.composer textarea[name]')) field.oninput=()=>{
    notes.set(contextKey,{question:q('[name=question]').value,notes:q('[name=notes]').value})
    refresh()
  }
  q('#draft').oninput=event=>{
    prompt=event.target.value
    drafts.set(draftKey,prompt)
    stats()
  }
}
async function copy() {
  if (problem||!prompt.trim()) return
  try {
    await navigator.clipboard.writeText(prompt)
    notify('Copied to clipboard.')
  } catch {
    if (!modal.open) editor()
    q('#draft').focus()
    q('#draft').select()
    notify('Clipboard unavailable. Copy the selected text manually.')
  }
}

function jump(id) {
  const section=q('#'+id)
  section.focus({preventScroll:true})
  section.scrollIntoView({block:'start'})
}
function loadReading(p) {
  current=p
  tab=0
  resetCase(scope()[0])
  renderReading()
  renderStory()
  renderLab()
}
function route() {
  const hash=location.hash.slice(1)
  const id=hash.replace(/^read-/,'')
  const target=document.getElementById(id)
  const parent=target?.closest('.core-principle')
  if (!parent&&hash) {
    if (target?.closest('#original')) {
      for(let node=target;node;node=node.parentElement) if(node.tagName==='DETAILS') node.open=true
      target.scrollIntoView()
    } else if (/^(read-|core-)/i.test(id)||hash.startsWith('read-')) notify('Rule not found. Use All principles to search the current edition.')
    return
  }
  const p=parent?principles.find(p=>p.anchor===parent.id):first
  const focus=p.rules.find(r=>r.anchor===target?.closest('.core-rule')?.id)??p.focus
  if (current.id!==p.id||current.focus!==focus) {
    loadReading(read(p,focus))
    sides=[current,companion(p)]
    selected=sides.slice()
    pair=null
    origin='Connected principles'
    setGoal(1)
    connected()
    refresh()
  }
  if (hash.startsWith('read-')) jump('find')
  else if (parent) {
    document.getElementById('original').open=true
    target.scrollIntoView()
    target.closest('.core-rule')?.focus({preventScroll:true})
  }
}
function setSides(next) {
  sides=next
  selected=next.slice()
  pair=null
  origin='Connected principles'
  setGoal(1)
  connected()
  refresh()
}
function act(key,v) {
  const i=Number(v)
  switch (key) {
    case 'domain': {
      const hash=anchor(byId(v).focus)
      if (hash!==location.hash) history.pushState(null,'',hash)
      route();break
    }
    case 'find': find();break
    case 'clear': q('#query').value='';results();q('#query').focus();break
    case 'original':source(v);break
    case 'close':close();break
    case 'tab':tab=i;renderReading();refresh();break
    case 'case':
      resetCase(cases.find(c=>c.id===v))
      renderStory();renderLab();refresh();break
    case 'step':case 'advance':
      step=key==='advance'?(step+1)%active.steps.length:i
      renderStory();refresh();break
    case 'mode':case 'decision':
      mode=i
      if (i!==2) attempt=assessment(active,i?active.expected:active.alternative,edition)
      dirty=false
      renderLab();refresh();break
    case 'reset-case':
      mode=0;dirty=false
      attempt=active.weights?assessment(active,active.alternative,edition):null
      renderLab();refresh();break
    case 'save': {
      if (dirty||!attempt) return
      const count=saved.length
      recent=snapshot(saved,attempt)
      notify((saved.length===count?'Already saved. ':'Saved. ')+'Attempts stay in this tab until reload.')
      break
    }
    case 'compare':compareAttempts();break
    case 'reverse': {
      const a=q('[name=a]'),b=q('[name=b]'),old=a.value
      a.value=b.value;b.value=old;showComparison();break
    }
    case 'export-pair': {
      const [a,b]=chosen()
      download('attempts','A / '+attemptText(a)+'\n\nB / '+attemptText(b)+'\n\n'+compare(a,b).note);break
    }
    case 'both': {
      const copies=structuredClone(chosen())
      launch([...new Set(copies.map(a=>a.principle))].map(byId),9,'Attempts',copies);break
    }
    case 'change':find(i);break
    case 'replace':
      close()
      setSides(sides.map((p,n)=>n===side?byId(v):p));jump('connected');break
    case 'swap':setSides([...sides].reverse());break
    case 'shortcut':setSides((i?['CORE-004','CORE-003']:['CORE-001','CORE-005']).map(byId));jump('connected');break
    case 'choose':choose();break
    case 'pick':selection=ordered(selection,v);renderSelection();break
    case 'move': {
      const [id,n]=v.split(':')
      selection=ordered(selection,id,[-1,1,undefined][n])
      renderSelection()
      q(`[data-action="pick"][data-value="${id}"]`).focus({preventScroll:true})
      break
    }
    case 'read-group':case 'ask-group':applyGroup(key==='read-group');break
    case 'ask-rule':launch([current],tab===3?10:0,'Rule');break
    case 'source-ask': {
      const p=principles.find(p=>p.rules.some(r=>r.anchor===v))
      launch([read(p,p.rules.find(r=>r.anchor===v))],0,'Original text');break
    }
    case 'ask-story':launch([current],0,'Story');break
    case 'ask-result':case 'tests':launch([current],key==='tests'?3:2,'Lab');break
    case 'ask-pair':launch(sides.slice(),1,'Connected principles');break
    case 'goal':changeGoal(i);break
    case 'edit':editor();break
    case 'quick':case 'copy':copy();break
    case 'download':if (!problem) download('Ask-your-AI',prompt);break
    case 'reset-draft':drafts.delete(draftKey);refresh();notify('Draft reset for this configuration.');break
  }
}
root.addEventListener('click',event=>{
  if (event.ctrlKey||event.metaKey||event.shiftKey||event.altKey) return
  const target=event.target.closest('[data-action],a')
  if (!target) return
  const {action,value}=target.dataset
  if (!action) {
    if (modal.open) modal.close()
    if (target.hash===location.hash&&target.getAttribute('href').startsWith('#')) route()
    return
  }
  event.preventDefault()
  const section=target.closest('section')?.id
  act(action,value)
  if (!target.isConnected&&document.activeElement===document.body) {
    const area=modal.open?modal:section?q('#'+section):root
    area.querySelector(`[data-action="${action}"][data-value="${value}"]`)?.focus({preventScroll:true})
  }
})
document.getElementById('core-mobile-index').addEventListener('click',event=>{
  if (event.target.closest('a')&&!event.ctrlKey&&!event.metaKey) event.currentTarget.open=false
})
window.addEventListener('hashchange',route)
loadReading(current)
connected()
refresh()
root.dataset.ready=''
route()

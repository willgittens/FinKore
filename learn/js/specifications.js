// SPDX-License-Identifier: MPL-2.0
// Static Specifications reader. Only public reading choices enter browser history.
import {escape as e,tag} from './article-collection.js'
import {languages} from './article.js'
import {angles,formats,ordered} from './doc-prompts.js'
import {allocation,coreHref,defaultPeer,domains,github,lookup,pairs,paths,prepare} from './spec-guide.js'
import {attempt,cents,compareText,laboratories,pretty,sampleJSON} from './spec-lab.js'
import {compose,goals,initial,problem,question} from './spec-prompts.js'
import {across,bar,button,laboratory,link,navigation,picture,reading,reqLink,requirement,select,story,verdict} from './spec-view.js'

const root=document.querySelector('#specifications')
const q=selector=>root.querySelector(selector)
const dialog=q('dialog')
const html=(selector,value)=>{q(selector).innerHTML=value}
let timer,opener,returnTo
function notify(text) {
  const box=q(dialog.open?'#dialog-status':'#doc-feedback')
  box.textContent=text
  clearTimeout(timer)
  timer=setTimeout(()=>{box.textContent=''},4000)
}
function jump(node) {
  if(!node) return
  node.tabIndex=-1
  node.focus({preventScroll:true})
  node.scrollIntoView({block:'start',behavior:'instant'})
}
function modal(title,content,focus='[data-action=close]') {
  if(!dialog.open) {
    returnTo=null
    opener=document.activeElement
    if(opener?.dataset.action) returnTo=`[data-action="${opener.dataset.action}"][data-value="${CSS.escape(opener.dataset.value??'')}"]`
  }
  dialog.innerHTML=`<div class="bar dialog-heading"><div>${tag('Specifications　 /　 '+model.version)}<h2 id="modal-heading">${e(title)}</h2></div>
    <button type="button" aria-label="Close" data-action="close">×</button></div><p id="dialog-status" role="status"></p>${content}`
  if(!dialog.open) dialog.showModal()
  dialog.scrollTop=0
  dialog.querySelector(focus)?.focus({preventScroll:true})
}
function download(name,text) {
  if(!text.trim()) return notify('Nothing to download.')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([text],{type:name.endsWith('.json')?'application/json':'text/plain;charset=utf-8'}))
  a.download=name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  notify('Download prepared.')
}
async function copy(text) {
  if(!text.trim()) return notify('Nothing to copy.')
  try {await navigator.clipboard.writeText(text);notify('Copied.')}
  catch {
    if(q('#draft')?.value!==text) {
      modal('Copy manually','<label>Selected text<textarea rows="14" id="manual-copy" readonly></textarea></label>')
      q('#manual-copy').value=text
    }
    const field=q('#manual-copy')??q('#draft')
    field.focus()
    field.select()
    notify('Clipboard unavailable. Copy the selected text with Ctrl+C or ⌘C.')
  }
}

async function data(file) {
  const response=await fetch('data/'+file+'.json',{credentials:'omit',referrerPolicy:'no-referrer'})
  if(!response.ok) throw Error('Unavailable publication data')
  return response.json()
}
const model=await data('specifications').catch(()=>null)
if(!model) {
  q('#doc-feedback').textContent='Interactive index unavailable. Read the full catalogue below.'
} else {
  startReader()
}

function startReader() {
  dialog.addEventListener('close',()=>{
    if(dialog.open) return
    dialog.replaceChildren()
    const restore=document.activeElement===document.body||q('#ask').contains(document.activeElement)
    renderAsk()
    if(restore) {
      const target=opener?.isConnected?opener:(returnTo&&q(returnTo))||q('#ask [data-action=edit]')
      target?.focus({preventScroll:true})
    }
  })
  const read=prepare(model), labs=laboratories(model)
  const {specs,vectors,requirements,rules}=model
  const saved=[],work=new Map(),drafts=new Map()
  let a,b,lab,state,route,selection,stepQuestion,ctx,draft,rawCases
  const active=()=>lab||a.guide?attempt(a,lab,state):null
  function fresh() {
    return {mode:'Alternative',values:lab?.people.map(()=>''),jsonMode:false,json:'',origin:'Alternative',answer:''}
  }
  function address() {
    const url=new URL(location.href)
    const params=url.searchParams
    const get=k=>params.get(k)
    const valid=(map,k)=>Object.hasOwn(map,k)?k:undefined
    const req=valid(requirements,get('req'))
    const sample=labs.find(x=>x.id===get('case'))
    const official=valid(vectors,get('case'))
    const key=sample?allocation:official?vectors[official].spec:req?requirements[req].spec:valid(specs,get('spec'))??allocation
    const rule=sample?'CORE-001.4':valid(rules,get('rule'))
    const peer=valid(specs,get('peer'))
    const tab=['Behavior','Input','CoreDoc','Scope'].find(t=>t===get('tab'))??'Behavior'
    const group=[...new Set((get('sources')??'').split(',').filter(id=>Object.hasOwn(specs,id)))]
    return {sources:group[0]===key?group.join(','):undefined,spec:key,rule,req,case:sample?.id??official,peer:peer&&peer!==key?peer:defaultPeer(key),second:valid(rules,get('second')),
      tab,step:['0','1','2'].includes(get('step'))?+get('step'):1}
  }
  function go(next,anchor,focus) {
    if(dialog.open) dialog.close()
    const url=new URL(location.href)
    for(const k of Object.keys(route)) {
      if(next[k]===undefined) url.searchParams.delete(k)
      else url.searchParams.set(k,next[k])
    }
    url.hash=anchor
    history.pushState(null,'',url)
    paint()
    if(dialog.open) return
    if(focus&&q(focus)) q(focus).focus({preventScroll:true})
    else jump(document.getElementById(anchor))
  }
  function explore(key,rule,anchor='catalog') {
    go({spec:key,rule,peer:key===b.id?a.id:defaultPeer(key)},anchor)
  }
  function renderLab() {
    html('#cases',laboratory(model,a,lab,labs,state))
  }
  function paint() {
    route=address()
    lab=route.spec===allocation&&(!route.rule||route.rule==='CORE-001.4')?labs.find(x=>x.id===route.case)??labs.find(x=>x.id===cents):null
    const focusReq=lab?.weights.length===1?'MONEY-ALLOCATION-009':null
    a=read(route.spec,route.rule,route.req??focusReq)
    b=read(route.peer,route.second)
    const id=lab?.id??a.id+':'+a.focus
    if(!work.has(id)) work.set(id,fresh())
    state=work.get(id)
    html('#domains',navigation(a))
    html('#reading',reading(model,a,lab,route.tab,route.req))
    const steps=story(model,a,lab,labs,route.step)
    stepQuestion=steps.question
    html('#practice',steps.html)
    renderLab()
    html('#across',across(a,b))
    const group=route.sources?.split(',').map(id=>id===a.id?a:id===b.id?b:read(id))??[a,b]
    setContext(group,group.length===1?0:1)
    if(route.case&&route.case!==lab?.id) {
      const selected=route.case
      showVector(selected)
      dialog.addEventListener('close',()=>{
        if(route.case!==selected) return
        const url=new URL(location.href)
        url.searchParams.delete('case')
        history.replaceState(null,'',url)
        route.case=undefined
      },{once:true})
    }
  }
  function legacyAnchor() {
    const el=document.getElementById(location.hash.slice(1))
    if(el?.closest('#original-text')) {
      document.getElementById('original-text').open=true
      el.scrollIntoView()
    }
  }
  window.addEventListener('hashchange',legacyAnchor)
  window.addEventListener('popstate',()=>{
    if(dialog.open) dialog.close()
    if(JSON.stringify(route)!==JSON.stringify(address())) paint()
    legacyAnchor()
  })

  // Local catalog and direct source inspection.
  function find(group='',side) {
    const heading=side===undefined?'Find a specification':'Change side '+(side?'B':'A')
    modal(heading,'<label>Search by subject, ID, operation or question<input type="text" inputmode="search" id="query" autocomplete="off"></label><div id="results"></div>','#query')
    function search() {
      const term=q('#query').value
      let matches=group==='paths'&&!term?Object.entries(paths).map(([rule,g])=>({rule,key:g.spec,label:rule+' · '+g.question})):lookup(model,labs,term)
      if(!term&&domains[group]) matches=matches.filter(r=>specs[r.key].group===group)
      if(side!==undefined) {
        const keys=new Set(matches.map(r=>r.key))
        keys.delete(side?a.id:b.id)
        matches=[...keys].map(key=>({key,label:specs[key].label}))
      }
      let count=0
      const list=q('#results')
      list.innerHTML=`<p role="status">${matches.length?matches.length+' results':'No results. Try a domain or a shorter phrase.'}</p>`
      function more() {
        const end=Math.min(matches.length,count+50)
        while(count<end) {
          const {key,rule,req,caseId,label}=matches[count++]
          const s=read(key,rule)
          const row=document.createElement('div')
          row.innerHTML=`<button type="button">${e(label)}</button><small>${e(s.domain+' / '+s.label+' · '+(rule??(s.rules.join(', ')||'No direct principle')))}</small>`
          row.firstChild.onclick=()=>{
            if(side!==undefined) go({spec:side?a.id:key,peer:side?key:b.id,rule:side?a.focus:undefined,second:side?undefined:b.focus},'across')
            else go({spec:key,rule,req,case:caseId},caseId?'cases':'catalog')
          }
          list.append(row)
        }
        if(count<matches.length) {
          const next=document.createElement('button')
          next.textContent='More results ↓'
          next.onclick=()=>{next.remove();const prev=list.lastChild;more();prev.nextSibling.firstChild.focus()}
          list.append(next)
        }
      }
      more()
    }
    q('#query').oninput=search
    search()
  }
  function sources(s) {
    const reqs=s.requirements
    const example=s.id===a.id&&lab
    modal(s.label,tag(s.status)+`<h3>Editorial reading</h3><p>${e(s.why)}</p>
      <div class="row">${link(s.href,'Read specification')}${link(github+s.source,s.source)}${button('Ask your AI ↗','source-ask',s.id)}${button('Explore →','explore',s.id)}</div>
      ${s.guide?.situation?`<h3>Illustrative scenario</h3><p>${e(s.guide.situation)}</p>`:''}
      <h3>CoreDoc</h3>${s.rules.map(id=>{
        const r=rules[id]
        return `<details ${id===s.focus?'open':''}><summary>${e(id+' · '+r.title)}</summary><p>${e(r.statement)}</p><p>${e(r.references.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1'))}</p>
          <div class="row">${link(coreHref(id),'CoreDoc')}${button('Read this path','read-rule',s.id+':'+id)}${r.links.filter(k=>k!==s.id).map(k=>link(specs[k].href,specs[k].label)).join('')}</div></details>`
      }).join('')||'<p>No direct reference in the current CoreDoc.</p>'}
      ${s.req?requirement(model,s.req):''}
      ${example?`<h3>${example.path?'Published case':'Editorial pilot'}</h3><p>${example.id}</p><div class="row">${example.refs.map(id=>reqLink(model,id)).join('')}</div>`:''}
      <details><summary>All requirements (${reqs.length})</summary>${reqs.map(id=>requirement(model,id)).join('')||'No numbered clauses in this reader.'}</details>
      <details><summary>Linked published cases (${s.cases.length})</summary>${s.cases.map(id=>`<div>${button(id,'case',id)}<small>${e(vectors[id].operation)}</small></div>`).join('')||'No manifest match for this reader or its requirements.'}</details>`)
  }
  async function showVector(id) {
    const v=vectors[id]
    if(!v) return
    modal('Published vector',tag(v.operation)+`<p>${e(id)}</p><div class="row">${link(github+v.path,v.path)}${link(a.href,a.label)}
      ${v.requirements.map(k=>reqLink(model,k)).join('')}</div><div id="case-content" role="status">Loading case…</div>`)
    const target=q('#case-content')
    try {
      rawCases??=await data('specification-cases')
      if(!target.isConnected) return
      const raw=rawCases[id]
      if(!raw) throw Error('Missing published case')
      // Preserve numeric tokens on browsers without lossless JSON transforms.
      const display=JSON.rawJSON?pretty(JSON.parse(raw,(_,x,c)=>typeof x==='number'?JSON.rawJSON(c.source):x)):raw
      target.innerHTML=`<div class="row">${button('Copy case','copy-vector',id)}${button('Download case .json','download-vector',id)}${button('Ask your AI ↗','vector-ask',id)}</div><pre>${e(display)}</pre>`
    } catch {target.textContent='Could not load this case. Read the linked source file.'}
  }


  // Drafts are scoped by the ordered sources and the observation that the reader chose.
  function setContext(items,goal,extra={}) {
    ctx={items,model,...extra}
    if(items[0].id===a.id&&!extra.vector&&!extra.history) {
      ctx.lab=lab
      ctx.run=active()
    }
    const editKey=JSON.stringify([items.map(s=>[s.id,s.focus,s.req]),ctx.step,ctx.run,ctx.history,ctx.vector?.id])
    draft=drafts.get(editKey)
    if(!draft) {
      draft={config:initial(goal),manual:new Map(),base:goal}
      drafts.set(editKey,draft)
    } else if(extra.force&&draft.config.goal!==goal) changeGoal(goal)
    renderAsk()
  }
  function changeGoal(goal) {
    Object.assign(draft.config,{goal,format:goals[goal][2],question:''})
    if([2,9].includes(goal)) Object.assign(draft.config,{example:true,result:true})
    if(goal===4) draft.config.core=true
  }
  function currentText() {
    const c=draft.config
    if(problem(c,ctx)) return ''
    return draft.manual.get(JSON.stringify(c))??compose(c,ctx)
  }
  function renderAsk() {
    const c=draft.config
    const heading=c.question||question(c,ctx)
    html('#ask',bar('Ask <span>your AI</span>',button('Choose specifications +','group'))+
      `<div class="spread"><div>${tag('Investigate across specifications')}<h3>${e(heading)}</h3><p>${e(goals[c.goal][1])}</p>
        <div class="row">${button('Copy prompt','quick','','pill primary')}${button('Review & edit ↗','edit','','dark')}</div>
        <small id="context">${e(languages[c.language])} · ${ctx.items.length} selected · ${e(ctx.lab?.label??ctx.items[0].domain)}</small></div>
        ${picture('article-index/approval')}</div>
      <div class="row chips">${ctx.items.map(s=>button((s.focus??s.source)+' · '+s.name,'sources',s.id,'pill selected')).join('')}
        ${button('+ Add specification','group')}</div>
      <div class="row chips">${goals.map(([name],i)=>button(name,'goal',i,'pill',i===c.goal)).join('')}</div>`)
  }
  function editor() {
    const c=draft.config
    const option=(id,title)=>`<label class="tick"><input type="checkbox" id="${id}" ${c[id]?'checked':''}> ${title}</label>`
    modal('Ask across specifications',`<div class="composer"><div>
      <div class="grid">${select('goal','Goal',goals.map(g=>g[0]),c.goal)}${select('language','Response language',languages,c.language)}</div>
      <div class="ordered">${ctx.items.map(s=>`<div>${e(s.label+' · '+s.source+' · '+s.status)}</div>`).join('')}</div>
      ${button('Choose specifications +','group')}
      <small id="needed"></small>
      <div id="angle-wrap" ${c.goal===5?'':'hidden'}>${select('angle','Challenge from',angles.map(x=>x[0]),c.angle)}</div>
      <label>Your question<textarea rows="2" id="question">${e(c.question||question(c,ctx))}</textarea></label>
      ${select('format','Output',formats,c.format)}
      <details><summary>Case, sources &amp; notes</summary>
        ${option('example','Case and expected outcome')+option('result','Selected result with case')+option('core','CoreDoc principle')+option('related','Related sources')+option('links','Source links')}
        <label>Notes · synthetic data only<textarea rows="3" id="notes">${e(c.notes)}</textarea></label>
      </details><small>Use synthetic data only. Drafts and attempts last until reload. Return to earlier settings to recover manual edits.</small>
      ${button('Go to preview ↓','preview','','mobile-preview')}</div>
      <div><div class="bar"><label for="draft">Editable prompt</label><small id="words" role="status"></small></div>
        <div id="problem" role="status"></div>
        <textarea id="draft" rows="16" spellcheck="false"></textarea>
        <div class="row">${button('Copy prompt','quick','','pill primary')}${button('Download .txt','txt')}${button('Reset draft','reset-draft')}</div>
        <small id="size-note"></small></div></div>`)
    updatePrompt()
  }
  function count() {
    const value=q('#draft').value
    q('#words').textContent=(value.match(/\S+/g)?.length??0)+' words · '+value.length+' characters'
    q('#size-note').textContent=value.length>6000?'Long prompt. Reduce the selection or uncheck optional material under Case, sources & notes.':''
    for(const el of dialog.querySelectorAll('[data-action=quick],[data-action=txt]')) el.disabled=!value.trim()
  }
  function updatePrompt() {
    const issue=problem(draft.config,ctx)
    q('#needed').textContent=[2,9].includes(draft.config.goal)?'This goal requires the case and selected result.':''
    const controls=ctx.run?button('Compare attempts','history'):button('Choose an exercise','find','paths')
    html('#problem',issue?e(issue)+' '+(draft.config.goal===9||draft.config.goal===2?controls:button('Choose specifications','group')):'')
    q('#draft').disabled=!!issue
    q('#draft').value=currentText()
    count()
  }
  function group() {
    selection=ctx.items.map(s=>s.id)
    modal('Connect specifications',`<p>The first source anchors the story. Select exactly two to read side by side.</p>
      <div id="selection" aria-live="polite"></div><div class="row">${button('Ask across specifications ↗','apply','','pill primary')}
      ${button('Read side by side ↗','side')}${button('Cancel','close')}</div>
      <label>Search specifications<input id="filter" type="text" inputmode="search" autocomplete="off"></label><div id="picks"></div>`)
    renderGroup()
  }
  function renderGroup() {
    html('#selection',selection.map((id,i)=>`<div class="bar"><span>${i+1}. ${e(specs[id].label+' · '+id)}</span><div class="row">
      ${['Move up','Move down','Remove'].map((name,k)=>`<button aria-label="${name} ${e(specs[id].label)}" data-action="move" data-value="${id}:${k}" ${(!i&&!k||k===1&&i===selection.length-1||k===2&&selection.length===1)?'disabled':''}>${['↑','↓','×'][k]}</button>`).join('')}</div></div>`).join(''))
    q('[data-action=side]').disabled=selection.length!==2
    const ids=new Set(lookup(model,labs,q('#filter').value).map(r=>r.key))
    html('#picks',Object.entries(domains).map(([key,title])=>{
      const list=Object.values(specs).filter(s=>s.group===key&&ids.has(s.id))
      return list.length?tag(title)+`<div class="row">${list.map(s=>button(s.name,'pick',s.id,'pill',selection.includes(s.id))).join('')}</div>`:''
    }).join('')||'<p>No matching specification.</p>')
  }
  function applyGroup(side) {
    const [spec,peer]=selection
    const prev=ctx.items
    const same=spec===a.id
    const keep=id=>prev.find(s=>s.id===id)?.focus
    go({...(same?route:{}),sources:selection.join(','),spec,rule:keep(spec),peer,second:keep(peer),case:same&&lab?lab.id:undefined},side?'across':'ask')
    if(!side) editor()
  }

  function historyDialog() {
    const current=active()
    if(!current) return find('paths')
    const other=attempt(a,lab,{...fresh(),mode:state.mode==='Expected'?'Alternative':'Expected',
      answer:state.answer===a.guide?.answer?a.guide?.other:a.guide?.answer})
    const entries=[current,other,...saved]
    const labels=entries.map((r,i)=>(i===0?'Current':i===1?'Demo counterpart':'Saved '+(i-1))+' · '+r.id+' · '+r.mode)
    modal('Compare attempts',`<div class="grid">${select('left','Attempt A',labels,saved.length?2:0)}${select('right','Attempt B',labels,saved.length>1?3:saved.length?0:1)}</div>
      <div id="comparison" aria-live="polite"></div><div class="row">${button('Ask about both ↗','both','','pill primary')}${button('Download .txt','compare-txt')}</div>
      <small>Saved attempts stay in this tab until reload. The demo counterpart is a supplied example.</small>`)
    function compare() {
      const ids=[+q('#left').value,+q('#right').value]
      const [x,y]=ids.map(i=>entries[i])
      const text=compareText(x,y)
      const same=ids[0]===ids[1]
      html('#comparison',same?'<p>Choose two distinct entries.</p>':`<p>${e(text.split('\n\n')[0])}</p><table><thead><tr><th>Observation</th><th>A</th><th>B</th></tr></thead><tbody>
        ${['mode','output','verdict','id','expected','input','source','spec','version','rule'].map(k=>`<tr class="${x[k]===y[k]?'':'diff'}"><th>${k}${x[k]!==y[k]?' Δ':''}</th><td>${e(x[k])}</td><td>${e(y[k])}</td></tr>`).join('')}</tbody></table>`)
      const ask=q('[data-action=both]'),save=q('[data-action=compare-txt]')
      ask.disabled=save.disabled=same
      save.onclick=()=>download('Specifications-attempts.txt',text)
      ask.onclick=()=>{
        const items=[...new Set([x.spec,y.spec])].map(id=>read(id,id===x.spec?x.rule:y.rule))
        setContext(items,9,{history:[x,y],force:true})
        editor()
      }
    }
    q('#left').onchange=q('#right').onchange=compare
    compare()
  }
  function refreshResult() {
    html('#review',verdict(a,lab,state))
    if(ctx.items[0].id===a.id&&!ctx.history&&!ctx.vector) setContext(ctx.items,draft.config.goal,{step:ctx.step})
  }
  function replaceLab(el) {
    renderLab()
    refreshResult()
    if(el) q(el)?.focus({preventScroll:true})
  }
  const currentItem=key=>[a,b,...ctx.items].find(s=>s.id===key)??read(key)
  root.addEventListener('input',({target:t})=>{
    if(t.hasAttribute('data-slot')) {state.values[+t.dataset.slot]=t.value;refreshResult()}
    if(t.id==='observation') {state.json=t.value;state.origin='My result';q('.outputs>div+div .rubric').textContent='Selected JSON · My result';refreshResult()}
    if(t.id==='filter') renderGroup()
    if(t.id==='draft') {draft.manual.set(JSON.stringify(draft.config),t.value);count()}
    if(['question','notes'].includes(t.id)) {
      draft.config[t.id]=t.value
      updatePrompt()
    }
  })
  dialog.addEventListener('change',({target:t})=>{
    const c=draft.config
    if(t.id==='goal') {
      changeGoal(+t.value)
      q('#angle-wrap').hidden=c.goal!==5
      q('#question').value=question(c,ctx)
      q('#format').value=c.format
      for(const id of ['example','result','core']) q('#'+id).checked=c[id]
    } else if(t.type==='checkbox') {
      c[t.id]=t.checked
      q('#question').value=c.question||question(c,ctx)
    } else if(['angle','language','format'].includes(t.id)) c[t.id]=+t.value
    else return
    updatePrompt()
  })

  root.addEventListener('click',event=>{
    const el=event.target.closest('[data-action]')
    if(!el) return
    const {action,value:v=''}=el.dataset
    const self=`[data-action="${action}"][data-value="${CSS.escape(v)}"]`
    event.preventDefault()
    switch(action) {
      case 'close': dialog.close();break
      case 'find': find(v);break
      case 'start': go({spec:allocation,case:cents},'practice');break
      case 'reader': explore(v);break
      case 'domain':
      case 'path': explore(paths[v].spec,v);break
      case 'tab': go({...route,tab:v},'catalog',self);break
      case 'sources': sources(currentItem(v));break
      case 'read-rule': explore(...v.split(':'));break
      case 'explore': explore(v,currentItem(v).focus);break
      case 'compare': go({...route,case:lab?.id},'across');break
      case 'change': find('',+v);break
      case 'swap': go({spec:b.id,peer:a.id,rule:b.focus,second:a.focus,
        sources:[b.id,a.id,...(route.sources?.split(',').filter(id=>![a.id,b.id].includes(id))??[])].join(',')},'across');break
      case 'preset': {
        const pair=pairs.find(p=>p.name===v)
        go({spec:pair.ids[0],peer:pair.ids[1],rule:pair.rules?.[0],second:pair.rules?.[1]},'across')
        break
      }
      case 'step': go({...route,step:+v},'practice','#practice '+self);break
      case 'case': {
        const fromSource=dialog.open
        const sample=labs.some(x=>x.id===v)
        const anchor=el.closest('#practice')?'practice':'cases'
        go({spec:sample?allocation:vectors[v].spec,case:v,peer:sample&&a.id===allocation?b.id:undefined,sources:sample?route.sources:undefined},anchor,fromSource?null:'#'+anchor+' '+self)
        break
      }
      case 'answer': state.answer=v;replaceLab(self);break
      case 'mode': state.mode=v;state.jsonMode=false;state.json='';replaceLab(v==='My result'?'[data-slot="0"]':self);break
      case 'json':
        state.jsonMode=!state.jsonMode
        if(state.jsonMode&&state.json==='') {
          state.origin=state.mode
          state.json=state.mode==='My result'?pretty({...lab.record.expected,value:state.values.map(amount=>({amount,currency:'USD'}))}):sampleJSON(lab,state.mode==='Expected')
        }
        replaceLab(self)
        break
      case 'sample':
        state.json=sampleJSON(lab,v==='expected')
        state.origin=v==='expected'?'Expected':'Alternative'
        replaceLab(self)
        break
      case 'reset': Object.assign(state,fresh());replaceLab(self);notify('Active exercise reset.');break
      case 'save': saved.push(active());notify('Saved attempt '+saved.length+'.');break
      case 'history': historyDialog();break
      case 'copy-case': copy(pretty(lab.record));break
      case 'download': download(lab.id+'.json',pretty(lab.record));break
      case 'copy-vector': copy(rawCases[v]);break
      case 'download-vector': download(v+'.json',rawCases[v]);break
      case 'vector-ask': setContext([a],0,{vector:{...vectors[v],id:v,raw:rawCases[v]}});editor();break
      case 'source-ask': setContext([currentItem(v)],4,{force:true});editor();break
      case 'ask':
        if(v==='pair') setContext([a,b],1,{force:true})
        else setContext([a],({tests:3,result:2})[v]??0,{step:v==='step'?stepQuestion:undefined,force:true})
        editor()
        break
      case 'group': group();break
      case 'move':
      case 'pick': {
        const [id,key]=v.split(':')
        const next=ordered(selection,id,key==='0'?-1:key==='1'?1:undefined)
        if(next.length) selection=next
        else notify('Keep at least one source.')
        renderGroup()
        const target=q(self)
        if(target&&!target.disabled) target.focus()
        else q('[data-action=apply]').focus()
        break
      }
      case 'apply':
      case 'side': applyGroup(action==='side');break
      case 'goal': changeGoal(+v);editor();break
      case 'edit': editor();break
      case 'preview': q('#draft').focus();break
      case 'quick': if(problem(draft.config,ctx)) editor();else copy(currentText());break
      case 'txt': download('Specifications-Ask-your-AI.txt',currentText());break
      case 'reset-draft': draft.manual.clear();draft.config=initial(draft.base);editor();notify('Draft reset.');break
    }
  })
  root.dataset.ready=''
  paint()
  legacyAnchor()
  if(!dialog.open&&location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
}

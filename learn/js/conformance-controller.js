// SPDX-License-Identifier: MPL-2.0
// Local controls only. All observations, selections and prompt drafts live in this tab.
export function mountConformance(guideData,lab,prompts,view) {
  const {stories,amounts,checklist,stages,outcomes,matrix}=guideData
  const {limit,newLab,displayed,pretty,snapshot,remember,report,controls}=lab
  const {options:viewOptions,initial,question,summary,contextKey}=prompts

  const root=document.querySelector('#conformance')
  const q=selector=>root.querySelector(selector)
  const dialog=q('dialog')
  const records=[...root.querySelectorAll('[data-record]')].map(pre=>JSON.parse(pre.textContent))
  const list=stories.map(story=>{
    const record=records.find(r=>r.id===story.id)
    return record && {...story,record,expected:amounts(record.expected)}
  }).filter(Boolean)
  const byKey=key=>list.find(c=>c.key===key)
  const challenges=()=>({choice:null,follow:null,hint:false})
  const fresh=c=>({...challenges(),step:0,outcome:0,ticks:new Set(),lab:newLab(c)})
  const states=new Map(list.map(c=>[c,fresh(c)]))
  const attempts=[],drafts=new Map()
  let current=list[0],example=list.at(-1),column=current,criterion=0,note=0
  let entries=[],picks=[],lastPair,active,opener,noticeTimer
  const state=()=>states.get(current)
  const pair=()=>picks.map(i=>entries[i].entry)
  const sample=c=>snapshot(c,newLab(c))
  const caseOf=entry=>list.find(c=>c.id===entry.id)

  function announce(message) {
    const box=q(dialog.open?'#dialog-status':'#doc-feedback')
    box.textContent=message
    clearTimeout(noticeTimer)
    noticeTimer=setTimeout(()=>{box.textContent=''},5000)
  }
  function jump(node) {
    if(dialog.open) dialog.close()
    node.tabIndex=-1
    node.focus({preventScroll:true})
    node.scrollIntoView({block:'start',behavior:'instant'})
  }
  function focusKey(element) {
    if(!element || !root.contains(element)) return null
    if(element.id) return '#'+CSS.escape(element.id)
    const {action,value}=element.dataset
    return action?`[data-action="${action}"][data-value="${CSS.escape(value??'')}"]`:null
  }
  const sections={
    walkthrough:()=>view.walkthrough(list,current,state()),
    challenge:()=>view.challenge(list,current,state()),
    check:()=>view.check(list,current,state()),
    trace:()=>list.length===2?view.trace(list,column,criterion):'<h2>Specification × cases</h2><p>The matrix needs both records. See the <a href="spec-money-allocation.html">allocation specification</a>.</p>',
    investigate:()=>view.investigation(list,example,note),
    ask:()=>view.ask(active,list.length===2)
  }
  function render(...ids) {
    for(const id of ids) {
      const node=q('#'+id)
      const key=node.contains(document.activeElement)&&focusKey(document.activeElement)
      node.innerHTML=sections[id]()
      if(key) node.querySelector(key)?.focus({preventScroll:true})
      if(opener && !opener.isConnected && opener.dataset.action) {
        const match=node.querySelector('[data-action="'+opener.dataset.action+'"][data-value="'+CSS.escape(opener.dataset.value??'')+'"]')
        if(match) opener=match
      }
    }
  }
  function choose(c) {
    current=c
    column=c
    render('walkthrough','challenge','check','trace')
  }
  function modal(label,title,body,kind='') {
    const open=dialog.open
    const key=open&&focusKey(document.activeElement)
    if(!open) opener=document.activeElement
    const scroll=dialog.dataset.kind===kind&&open?dialog.scrollTop:0
    dialog.dataset.kind=kind
    dialog.innerHTML=`<div class="bar dialog-heading"><div><p class="rubric">${label}</p><h2 id="modal-heading">${title}</h2></div>
      ${view.btn('×','close')}</div><p role="status" id="dialog-status"></p>${body}`
    const close=dialog.querySelector('[data-action=close]')
    close.setAttribute('aria-label','Close')
    if(!open) dialog.showModal()
    dialog.scrollTop=scroll
    ;(key&&dialog.querySelector(key)||close).focus({preventScroll:true})
  }
  dialog.addEventListener('close',()=>{
    if(dialog.open) return
    if(document.activeElement===document.body) opener?.focus({preventScroll:true})
    dialog.replaceChildren()
  })
  function download(name,text) {
    const a=document.createElement('a')
    a.download=name
    a.href=URL.createObjectURL(new Blob([text],{type:name.endsWith('.json')?'application/json':'text/plain;charset=utf-8'}))
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),1000)
    announce('Download prepared.')
  }
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text)
      announce('Copied. Review before sharing.')
    } catch {
      const area=document.createElement('textarea')
      area.setAttribute('aria-label','Text for manual copy')
      area.value=text
      if(!dialog.open) modal('Manual copy','Select and copy','')
      q('#dialog-status').after(area)
      area.focus()
      area.select()
      area.addEventListener('blur',()=>area.remove(),{once:true})
      announce('Clipboard unavailable. Press Ctrl+C or ⌘C, or use Copy.')
    }
  }
  function runner() {
    modal('Local execution　 /　 Runner kit','Run it <span>in your suite.</span>',view.kit(list,current,state()),'kit')
  }
  function listText() {
    return [current.id,current.record.operation,...checklist(current).map((text,i)=>
      (state().ticks.has(i)?'[x] ':'[ ] ')+text)].join('\n')
  }
  function showPair() {
    modal('Casebook　 /　 Local observations','Compare <span>A and B.</span>',view.comparison(entries,picks,pair()),'compare')
  }
  function compare(samples=false) {
    entries=[]
    const add=(name,entry)=>{
      if(entry) entries.push({name:name+' · '+caseOf(entry).label+' · '+entry.source,entry})
    }
    for(const c of [current,...list.filter(v=>v!==current)]) {
      add('Current',snapshot(c,states.get(c).lab))
    }
    const count=entries.length
    for(const c of list) add('Control',sample(c))
    for(const c of list) {
      add('Control',snapshot(c,{...newLab(c),origin:'Expected'}))
      controls.forEach((name,control)=>add('JSON',snapshot(c,{...newLab(c),mode:'json',control})))
    }
    attempts.forEach((entry,i)=>add('Saved '+(i+1),entry))
    if(samples) picks=[count,count+1]
    else if(lastPair) {
      picks=lastPair.map((v,i)=>{
        const index=entries.findIndex(x=>x.entry===v)
        if(index!==-1) return index
        add('Previous '+'AB'[i],v)
        return entries.length-1
      })
    } else picks=attempts.length>=2?[entries.length-2,entries.length-1]:[0,1]
    showPair()
  }
  function save() {
    const entry=snapshot(current,state().lab)
    if(!entry) return announce('Correct the editor input before saving.')
    if(!remember(attempts,entry)) return announce('This observation is already saved.')
    lastPair=null
    announce('Saved attempt '+attempts.length+' for this tab until reload.')
  }
  function clear() {
    if(!confirm('Clear all attempts, local inputs, drafts and answers in this tab?')) return
    dialog.close()
    attempts.length=0
    lastPair=null
    entries=[]
    picks=[]
    drafts.clear()
    list.forEach(c=>states.set(c,fresh(c)))
    criterion=note=0
    example=list.at(-1)
    active=draft(list,list.length===2?'cases':'explain')
    choose(list[0])
    render('ask','investigate')
    jump(q('#check'))
    announce('Session cleared.')
  }

  // Context identity includes observation snapshots, never mutable editor references.
  function draft(items,goal,context='',observations=null) {
    const d=initial(items,goal,context,observations)
    const key=contextKey(d)
    if(!drafts.has(key)) drafts.set(key,{...d,versions:new Map()})
    return drafts.get(key)
  }
  function edit() {
    const scopes=list.map(c=>[c.key,c.label])
    if(list.length===2) scopes.push(['both','Both · Five cents first'],['back','Both · One recipient first'])
    if(lastPair) scopes.push(['pair','Selected comparison · A and B'])
    let scope=active.items.length===2?(active.items[0]===list[0]?'both':'back'):active.items[0].key
    if(active.pair?.length===2) scope='pair'
    else if(active.pair || active.context) {
      scope='focus'
      scopes.push([scope,active.items.map(c=>c.label).join(' + ')+' · '+(active.context||active.pair[0].source)])
    }
    const expanded=dialog.querySelector('details')?.open
    modal('Conformance　 /　 Prompt editor','Ask <span>your AI</span>',view.editor(active,scopes,scope,expanded),'editor')
  }
  function openPrompt(items,goal,context='',observations=null) {
    if(observations?.length===2) lastPair=observations
    active=draft(items,goal,context,observations)
    render('ask')
    edit()
  }
  function goalChange(goal) {
    if(goal==='cases') return openPrompt(active.items.length===2&&active.items[0]!==active.items[1]?active.items:list,goal)
    if(goal==='attempts') {
      if(!lastPair) return compare()
      return openPrompt(lastPair.map(caseOf),goal,'',lastPair)
    }
    if(goal==='hint') return openPrompt([...new Set(active.items)],goal)
    openPrompt(active.items,goal,active.context,active.pair)
  }
  function scopeChange(scope) {
    if(scope==='pair') return openPrompt(lastPair.map(caseOf),active.goal==='cases'?'attempts':active.goal,'',lastPair)
    const items=scope==='both'?list:scope==='back'?list.toReversed():[byKey(scope)]
    const goal=active.goal==='attempts'||(active.goal==='cases'&&items.length===1)?'explain':active.goal
    openPrompt(items,goal)
  }
  function contextual(goal) {
    if(goal==='trace'||goal==='gaps') return openPrompt(goal==='trace'?[column]:[column,...list.filter(c=>c!==column)],goal,
      'Editorial scope · '+matrix[criterion][0]+' · '+matrix[criterion][3])
    if(goal==='challenge') return openPrompt([example],goal,'Illustrative discrepancy', [sample(example)])
    if(goal==='hint'||goal==='boundary') return openPrompt([current],goal,goal==='hint'?'':'Reader challenge')
    if(goal==='plan'||goal==='classify') {
      const {step,outcome}=state()
      return openPrompt([current],goal,stages[step]+(step===2?' · '+outcomes[outcome][0]:''))
    }
    const entry=snapshot(current,state().lab)
    if(!entry) return announce('Correct the result before including it in a prompt.')
    openPrompt([current],goal,'Local comparison',[entry])
  }
  function updateDraft(change) {
    const d=active
    const previous=question(d)
    const version=()=>JSON.stringify([d.question,d.notes,d.format,d.language,d.angle,...Object.keys(viewOptions).map(key=>d[key])])
    if(d.edited!==undefined) d.versions.set(version(),d.edited)
    change()
    if(d.question===previous) d.question=question(d)
    d.edited=d.versions.get(version())
    const text=view.draftText(d)
    q('#question').value=d.question
    q('#draft').value=text
    q('#words').textContent=view.wordCount(text)
    q('#summary').textContent=summary(d)
    render('ask')
  }
  function updateLab(change) {
    change(state().lab)
    render('check')
  }
  async function importFile(file) {
    if(!file) return
    if(file.size>limit) return announce('File exceeds 16 KiB. Choose a smaller result.')
    const lab=state().lab
    try {
      const value=await file.text()
      if(lab!==state().lab) return
      if(lab.json && lab.json!==value && !confirm('Replace your current JSON draft with this file?')) return
      updateLab(l=>Object.assign(l,{json:value,origin:'My result',jsonOrigin:'Imported file'}))
      q('#observed').focus()
      announce(displayed(current,lab).error||'Local file loaded.')
    } catch {announce('Unable to read this file. Paste a JSON result instead.')}
  }

  const actions={
    close:()=>dialog.close(),
    find:()=>{
      modal('Conformance　 /　 Index','Find <span>a case.</span>',
        `<label>Search by topic or number<input id="case-query" type="text" role="searchbox" autocomplete="off"
          placeholder="Case name, input, question or requirement ID"></label>
        <div id="case-results" aria-live="polite">${view.findCases(list)}</div>
        <a href="#published-artifacts" data-action="original">All published artifacts ↓</a>`)
      q('#case-query').focus()
    },
    original:()=>{dialog.close();document.querySelector('#original').open=true;location.hash='published-artifacts'},
    case:key=>choose(byKey(key)),
    'kit-case':key=>{choose(byKey(key));runner()},
    kit:runner,
    history:()=>modal('Historical snapshots','Runner <span>history.</span>',view.history),
    step:i=>{state().step=+i;render('walkthrough')},
    'kit-step':i=>{actions.step(i);runner()},
    outcome:i=>{state().outcome=+i;runner()},
    untick:()=>{state().ticks.clear();runner()},
    'list-copy':()=>copy(listText()),
    'list-download':()=>download(current.key+'-checklist.txt',listText()),
    'case-copy':()=>copy(pretty(current.record)),
    'case-download':()=>download(current.id+'.json',pretty(current.record)),
    go:id=>jump(q('#'+id)),
    requirement:()=>{criterion=current.key==='five'?1:2;column=current;render('trace');jump(q('#trace'))},
    hint:()=>{state().hint=true;render('challenge')},
    answer:i=>{Object.assign(state(),{choice:+i,follow:null});render('challenge')},
    follow:i=>{state().follow=+i;render('challenge')},
    restart:()=>{Object.assign(state(),challenges());render('challenge');jump(q('#challenge'))},
    'check-choice':()=>{updateLab(l=>Object.assign(l,{mode:'amounts',origin:'Expected'}));jump(q('#check'))},
    origin:i=>updateLab(l=>{l.origin=['Sample','Expected','My result'][i];l.control=0}),
    mode:mode=>{
      updateLab(l=>{l.mode=mode})
      ;(q('#observed')||q('#check [data-action=mode]')).focus({preventScroll:true})
    },
    control:i=>updateLab(l=>{l.origin='Sample';l.control=+i}),
    file:()=>q('#import-result').click(),
    reset:()=>{
      const {manual,json}=state().lab
      if((manual.some(Boolean)||json)&&!confirm('Discard this case’s manual amounts and JSON draft?')) return
      state().lab=newLab(current)
      render('check')
    },
    save,compare:()=>compare(),both:()=>compare(true),clear,
    swap:()=>{picks.reverse();showPair()},
    report:()=>download('comparison.txt',report(pair())),
    'ask-pair':()=>openPrompt(pair().map(caseOf),'attempts','',pair()),
    criterion:i=>{
      criterion=+i
      if(!matrix[criterion][1][list.indexOf(column)]) column=list[1-list.indexOf(column)]
      render('trace')
    },
    column:key=>{column=byKey(key);render('trace')},
    relevant:key=>{choose(byKey(key));jump(q('#check'))},
    'sample-case':key=>{example=byKey(key);note=0;render('investigate')},
    note:i=>{note=+i;render('investigate')},
    inspect:key=>{choose(byKey(key));updateLab(l=>Object.assign(l,{origin:'Sample',mode:'amounts',control:0}));jump(q('#check'))},
    prompt:contextual,goal:goalChange,editor:edit,
    reverse:()=>openPrompt(active.items.toReversed(),active.goal,active.context,active.pair?.toReversed()),
    copy:()=>copy(view.draftText(active)),
    export:()=>download('conformance-prompt.txt',view.draftText(active)),
    restore:()=>{active.edited=undefined;active.versions.clear();edit();announce('Current generated draft restored.')}
  }
  root.addEventListener('click',event=>{
    const button=event.target.closest('[data-action]')
    if(!button||!list.length) return
    event.preventDefault()
    actions[button.dataset.action](button.dataset.value)
  })
  root.addEventListener('change',({target:t})=>{
    if(t.id==='import-result') {importFile(t.files[0]);t.value='';return}
    if(t.dataset.tick!==undefined) {
      const ticks=state().ticks
      ticks[t.checked?'add':'delete'](+t.dataset.tick)
      q('#progress').textContent=ticks.size+' of '+checklist(current).length+' complete'
    }
    if(t.id.startsWith('pick-')) {picks[+t.id.slice(-1)]=+t.value;showPair()}
    if(t.id==='goal') goalChange(t.value)
    if(t.id==='scope') scopeChange(t.value)
    if(['language','format','angle'].includes(t.id)) updateDraft(()=>{active[t.id]=+t.value})
    if(t.dataset.include) updateDraft(()=>{active[t.dataset.include]=t.checked})
  })
  root.addEventListener('beforeinput',event=>{
    if(event.target.id!=='observed') return
    const lab=state().lab
    if(lab.origin!=='My result' && lab.json) {
      if(!confirm('Replace your saved JSON draft with an edit of this control?')) event.preventDefault()
    }
  })
  root.addEventListener('input',({target:t})=>{
    if(t.id==='case-query') q('#case-results').innerHTML=view.findCases(list,t.value)
    if(t.id==='observed' || t.dataset.position!==undefined) {
      const {lab}=state()
      if(t.id==='observed') {
        Object.assign(lab,{origin:'My result',json:t.value,jsonOrigin:'Pasted or edited'})
        t.previousElementSibling.textContent='My result · Synthetic data only'
        q('#check .controls [aria-pressed=true]')?.setAttribute('aria-pressed','false')
        q('#check .experiment .switches').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===2)))
      } else lab.manual[+t.dataset.position]=t.value
      const result=displayed(current,lab)
      q('#deltas').innerHTML=view.changes(current,result)
      q('#diagnostic').innerHTML=view.diagnostic(current,result)
    }
    if(t.id==='draft') {
      active.edited=t.value
      q('#words').textContent=view.wordCount(t.value)
    }
    if(['question','notes'].includes(t.id)) updateDraft(()=>{active[t.id]=t.value})
  })
  function reveal() {
    const target=document.getElementById(location.hash.slice(1))
    const original=document.querySelector('#original')
    if(target&&original.contains(target)) {
      original.open=true
      target.scrollIntoView({block:'start',behavior:'instant'})
    }
  }
  window.addEventListener('hashchange',reveal)
  window.addEventListener('pageshow',reveal)
  if(list.length) {
    const warning=q('#check [role=status]')
    if(warning) root.insertBefore(warning,q('#walkthrough'))
    active=draft(list,list.length===2?'cases':'explain')
    render(...Object.keys(sections))
    root.dataset.ready=''
  }
  reveal()
}

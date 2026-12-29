// SPDX-License-Identifier: MPL-2.0
import {points,art,lenses,presets,exercises,stages,editor} from './reviews-edition.js'
import {report,original,approval,realPair,keys,esc,btn,choices,options,labels,source,read,lensTabs,caption,drawing,image,route,question,provenance,column,checkboxes,directory} from './reviews-view.js'
import {adjustment,mandate,paymentTrail,euros} from './reviews-experiments.js'
import {promptTool,references,evidenceCSV} from './reviews-prompts.js'

const root=document.querySelector('[data-edition="reviews"]')
if(root) initReviews()
const practice=document.querySelector('[data-edition="practice"]')
if(practice) {
  const fieldValue=id=>practice.querySelector('#'+id).value
  const run=()=>{
    const outcome=mandate(fieldValue('time'),Number(fieldValue('amount')),fieldValue('actor'))
    practice.querySelector('[role="status"]').textContent=outcome.title+' '+outcome.why
  }
  practice.addEventListener('change',run)
  run()
}
function initReviews() {
  const get=selector=>root.querySelector(selector)
  const all=selector=>[...root.querySelectorAll(selector)]
  const control=action=>get(`[data-do="${action}"]`)
  const dialog=get('dialog')
  const content=get('#er-content')
  const announce=text=>{if(root.classList.contains('ready')) get('.er-live').textContent=text}
  function mark(action,value) {
    for(const b of all(`[data-do="${action}"]`)) b.setAttribute('aria-pressed',String(b.dataset.value===value))
  }
  function show(title,html,style='note') {
    dialog.className=style
    get('#er-title').textContent=title
    content.innerHTML=html+'<div role="status" id="download-status"></div>'
    if(!dialog.open) dialog.showModal()
    control('close').focus({preventScroll:true})
    dialog.scrollTop=0
  }
  function close() {
    if(dialog.open) dialog.close()
    content.replaceChildren()
  }
  dialog.oncancel=e=>{e.preventDefault();close()}
  dialog.onclick=e=>{
    if(e.target!==dialog) return
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) close()
  }
  function jump(id) {
    close()
    const target=get('#'+id)
    target.tabIndex=-1
    target.focus({preventScroll:true})
    target.scrollIntoView()
  }
  function save(name,value) {
    const link=document.createElement('a')
    const output=get('#download-status')||get('#message')
    try {
      link.href=URL.createObjectURL(new Blob([value],{type:name.endsWith('.csv')?'text/csv;charset=utf-8':'text/plain;charset=utf-8'}))
      link.download=name
      link.click()
      output.textContent='Download requested · '+name
      if(!dialog.open) announce(output.textContent)
    } catch {
      output.textContent='Download unavailable. Check your browser settings.'
      if(!dialog.open) announce(output.textContent)
    } finally {
      if(link.href) setTimeout(()=>URL.revokeObjectURL(link.href),30000)
    }
  }

  let inside=original,pair=[...realPair],lens='summary',index=0,vote=''
  let stage='Receipt',result='Pending',time='09:59',cents=700,actor='Supervisor B'
  let filter='All',visible=keys(points),table=[],pairTable=false,tableView='summary',position=0
  const storyText='FinKore summary of ER-0001, answer 4. In the published interview Vandeir Silva describes a tax payment processed at a branch without the corresponding remittance. The document confirmed processing. The following record trail is a separate hypothetical exercise.'
  const labRun=()=>adjustment(all('#checks input').map(t=>t.checked))
  const authorityRun=()=>mandate(time,cents,actor)
  const trailRun=()=>paymentTrail(stage,result)
  function contexts() {
    const exercise=exercises[index]
    const assessment=vote?` Reader chose ${vote}. FinKore’s assessment — ${exercise.answer}. ${exercise.reason}`:''
    return {
      lab:{...labRun(),list:realPair},
      authority:{...authorityRun(),list:[approval,'mandate']},
      trail:{...trailRun(),list:['dispatch','destination']},
      case:{text:storyText,link:'https://finkore.dev/'+report+'#er-0001-q04',list:[]},
      both:{list:pair,text:`Cross-reading · ${lenses[lens]} · ${pair.map(labels).join(' / ')}. ${question(pair)}`,target:question(pair)},
      claim:{list:[exercise.id],text:'Editorial claim to evaluate — '+exercise.claim+assessment,target:exercise.claim}
    }
  }
  const ai=promptTool({root,get,show,save,contexts,updateDirectory,openTable})
  function attach(context,task) {
    ai.start(contexts()[context].list,task,context)
  }
  function outcome(selector,run) {
    get(selector+' h3').textContent=run.title
    get(selector+' p').textContent=run.why
    announce(run.title+' '+run.why)
    ai.refresh()
  }
  function lab() {
    const run=labRun()
    all('.money b').forEach((el,i)=>el.textContent=run.amounts[i])
    outcome('.outcome',run)
  }
  function authority() {
    mark('time',time)
    mark('amount',euros(cents))
    mark('actor',actor)
    outcome('#authority .bridge',authorityRun())
  }
  function trail(value) {
    stage=value
    const run=trailRun()
    mark('trail',stage)
    mark('result',result)
    get('#trail small').textContent='Illustrative trail / Step 0'+run.step
    get('#destination').hidden=stage!=='Destination'
    control('advance').textContent=stage==='Destination'?'Back to receipt ↺':'Next record →'
    get('#trail-art').innerHTML=drawing(stages[stage].art)
    outcome('#trail',run)
  }
  function margin(id) {
    inside=id
    mark('inside',id)
    get('#inside h3').textContent=points[id].title
    get('#inside h3+p').textContent=points[id].summary
    get('#inside details p').textContent=points[id].limit
    get('#inside .by').innerHTML='Review summary · '+source(id)
  }
  function overview() {
    show('Published review / ER-0001',`<h2>${points[original].name}</h2><p><b>Vandeir Silva</b> · Banking operations and accounting reconciliation</p>
      <p>This edition follows two findings about investigating discrepancies and preparing adjustments. Both come from one consultation. The full report includes the translated interview, all 22 answers and the scope of each comparison.</p>
      ${realPair.map(id=>`<div class="detail"><small>${points[id].topic}</small><h3>${points[id].title}</h3><p>${points[id].summary}</p>
      <div class="links">${read(id)}${source(id)}</div></div>`).join('')}
      <p>These are editorial summaries. The exercises and proposed tests are FinKore’s.</p>
      <div class="links"><a href="${report}">Full report ↗</a>${btn('reviewAsk','Ask about both ↗','','pill')}${btn('preset','Compare →','One adjustment')}</div>`)
  }
  function finding(id) {
    const p=points[id],local=p.kind==='Local'
    const back=get('.matrix')?btn('backTable','← Back to matrix',id):''
    show(p.credit+' / '+p.topic,`${back}<div class="notehead"><h2>${esc(p.title)}</h2>${image(p.art)}</div>
      <small>${p.kind==='Featured'?'Review summary / Editorial paraphrase':caption(id)}</small>
      <p class="excerpt">${esc(p.summary)}</p>
      <div class="links">${source(id)}${p.source?btn('overview','Report overview →'):''}</div>
      ${['reading','limit','test'].map((k,i)=>`<h3>${['FinKore’s reading','Scope limit','Test idea'][i]}</h3><p>${esc(p[k])}</p>`).join('')}
      <div class="links">${btn('solo','Ask your AI ↗',id,'pill')}${btn('counter','Question this reading →',id)}
      ${local?btn('remove','Remove excerpt',id):btn('try','Try the example ↓',id)}${btn('with','Compare ↓',id)}</div>`)
  }
  function selectPair(list,move=false) {
    const changed=pair.join()!==list.join()
    pair=[...list]
    const preset=route(pair)
    const group=provenance(pair)
    get('#duo small').textContent=pair.every(id=>points[id].kind==='Featured')?'Two findings / One review':
      pair.some(id=>points[id].kind==='Local')?'Two findings / Local material included':
        group.count===1?'Two findings / One fictional review':'Two documents / Fictional material included'
    get('#duo h2').innerHTML=preset==='One adjustment'?'One adjustment. <em>Two questions.</em>':'Where do the <em>reviews meet?</em>'
    mark('preset',preset)
    mark('lens',lens)
    all('#duo article').forEach((col,i)=>{
      col.querySelector('select').innerHTML=options(keys(points),pair[i],keys(points).map(labels))
      col.querySelector('div').innerHTML=column(pair[i],lens)
    })
    get('#duo .bridge h3').textContent=question(pair)
    get('#duo .bridge p').textContent=group.warning
    if(changed) ai.pairChanged()
    else ai.refresh()
    if(move) jump('duo')
  }
  get('#duo .columns').onchange=e=>{
    const i=Number(e.target.id.slice(-1)),id=e.target.value
    const next=[...pair]
    if(next[1-i]===id) next.reverse()
    else next[i]=id
    selectPair(next)
  }
  function openTable(ids,comparison=false,view=comparison?lens:'summary') {
    table=[...ids]
    pairTable=comparison
    const {label,warning}=provenance(table)
    show('Evidence matrix / '+label,`<h2>Read <em>across sources.</em></h2>
      <p class="notice">${warning}</p><div class="options">${lensTabs('tableLens','summary')}</div><div class="matrix"></div>
      <div class="links">${btn('map','Ask your AI ↗','','pill')}${btn('tableCSV','Save CSV ↓')}${btn('tableRefs','References ↓')}</div>`)
    tableLens(view)
  }
  function tableLens(k) {
    tableView=k
    mark('tableLens',k)
    get('.matrix').innerHTML=table.map((id,i)=>`<div><div><small>${i+1} / ${caption(id)}</small><h3>${esc(points[id].title)}</h3>
      ${read(id,'Open →')} ${source(id)}</div><p class="excerpt">${esc(points[id][k])}</p></div>`).join('')
  }
  function step(i) {
    index=Number(i)
    vote=''
    const item=exercises[index]
    get('#claim small').textContent=`Challenge the interpretation / 0${index+1} of 05`
    get('.quiz .by').textContent=points[item.id].credit+' · Editorial exercise'
    get('.quiz h3').textContent=item.claim
    get('#feedback').textContent=''
    mark('step',String(index))
    mark('vote','')
    announce(item.claim)
    ai.refresh()
  }
  function assess(v) {
    vote=v
    mark('vote',v)
    const item=exercises[index]
    get('#feedback').innerHTML=`<p><b>${v===item.answer?'Agreed.':'You chose '+v+'.'} Editorial assessment — ${item.answer}.</b> ${item.reason}</p>`
    ai.refresh()
  }

  function updateDirectory() {
    const list=ai.list()
    const hidden=list.filter(id=>!visible.includes(id))
    get('#hidden-count').textContent=hidden.length?'Selected outside this filter — '+hidden.map(labels).join(', '):''
    get('#tray small').textContent=`${visible.length} shown / ${list.length} selected`
    control('compare').hidden=list.length!==2
    control('visible').disabled=!visible.length
  }
  function search() {
    const q=get('#query').value.toLowerCase().trim()
    visible=keys(points).filter(id=>{
      const p=points[id]
      return (filter==='All'||p.kind===filter)&&[id,...Object.values(p)].join(' ').toLowerCase().includes(q)
    })
    for(const row of all('[data-report]')) row.hidden=filter!=='All'||!row.textContent.toLowerCase().includes(q)
    mark('filter',filter)
    get('#directory').innerHTML=directory(visible,ai.list())
    updateDirectory()
  }
  function clearSearch() {
    filter='All'
    get('#query').value=''
    search()
  }
  function reveal() {
    const id=location.hash.slice(1)
    if(!id) return
    if(id==='reports'||id.startsWith('report-')) clearSearch()
    const target=document.getElementById(id)
    if(!target||(!target.closest('.er-program')&&id!=='reports'&&!id.startsWith('report-'))) return
    const details=target.closest('.er-program')
    if(details) details.open=true
    target.tabIndex=-1
    target.focus({preventScroll:true})
    target.scrollIntoView()
  }
  window.addEventListener('hashchange',reveal)
  window.addEventListener('pageshow',()=>requestAnimationFrame(reveal))

  let serial=0
  function add() {
    const docs=new Map()
    for(const p of Object.values(points)) if(p.kind==='Local'&&p.doc) docs.set(p.doc,p.name)
    show('Local comparison',`<h2>Bring another <em>review.</em></h2>
      <p>Paste only an authorized or public, anonymized excerpt. Leave out personal and confidential details. It stays in this tab until removed or reloaded. Copied and downloaded materials can include it.</p>
      <div id="localForm"><label>Short title<input id="local-title" autocomplete="off" maxlength="70" required></label>
      <label>Passage<textarea id="local-text" rows="7" maxlength="4000" autocomplete="off" required></textarea></label>
      ${field('local-origin','Source document',['','new',...docs.keys()],'',['Unknown origin','A distinct local document',...docs.values()])}
      <p class="by">Choose an existing document for another passage from it. Origin and independence are unverified.</p>
      <p role="status" id="invalid"></p>${btn('insert','Add and compare →','','pill')}</div>`)
  }
  function insert() {
    const title=get('#local-title').value,summary=get('#local-text').value
    if(!title.trim()||!summary.trim()||title.length>70||summary.length>4000) {
      get('#invalid').textContent='Enter a title of 1–70 characters and a passage of 1–4,000 characters.'
      return
    }
    const id='excerpt-'+(++serial),value=get('#local-origin').value
    const doc=value==='new'?'local-'+serial:value
    points[id]={kind:'Local',doc,credit:'Local excerpt · Unverified',topic:'Reader material',code:id,title,summary,
      name:doc?'Local document '+doc.slice(6):'Unknown origin · '+serial,art:'type',source:'',
      reading:'What does the supplied passage actually establish?',
      limit:'Source and scope are unverified. This excerpt is not confirmation.',
      test:'Request the original document and check the surrounding passage.'}
    get('#ask .checks').innerHTML=checkboxes(ai.list())
    search()
    selectPair([pair[0],id],true)
  }
  function remove(id) {
    if(points[id]?.kind!=='Local') return
    if(dialog.open) close()
    table=table.filter(item=>item!==id)
    const next=pair.filter(item=>item!==id)
    if(next.length===1) next.push(realPair.find(item=>!next.includes(item)))
    pair=next
    delete points[id]
    ai.forget(id)
    get('#ask .checks').innerHTML=checkboxes(ai.list())
    selectPair(pair)
    get('#query').value=''
    search()
    get('#query').focus()
    announce('Local excerpt removed.')
  }

  const gallery=keys(art)
  function illustrate(i) {
    position=(i+gallery.length)%gallery.length
    const k=gallery[position],a=art[k],active=document.activeElement.dataset.do
    show(`Illustration / ${position+1} of ${gallery.length}`,`${image(k,true)}<h3>${a.title}</h3><p>${a.caption}</p>
      <div class="kicker">${btn('prev','← Previous')}${btn('context','Read in context ↓')}${btn('nextArt','Next →')}</div>`,'zoom')
    if(active==='prev'||active==='nextArt') control(active).focus({preventScroll:true})
  }
  function context() {
    const k=gallery[position]
    const stageKey=keys(stages).find(s=>stages[s].art===k)
    const target={correction:'story',postings:'lab',clock:'authority',handoff:'casefile',desk:'ask',archive:'source',scales:'claim',interview:'program'}
    if(k==='type') return add()
    if(stageKey) {trail(stageKey);jump('trail')}
    else if(k==='investigate'||k==='compare') {margin(k==='investigate'?original:approval);jump('story')}
    else if(k==='ledger'||k==='register') selectPair(presets[k==='ledger'?'Authority':'Payment trail'],true)
    else jump(target[k])
  }
  dialog.onkeydown=e=>{
    if(!dialog.classList.contains('zoom')||!['ArrowLeft','ArrowRight'].includes(e.key)) return
    e.preventDefault()
    illustrate(position+(e.key==='ArrowRight'?1:-1))
  }
  const actions={
    ...ai.actions,close,inside:margin,current:()=>finding(inside),margin:()=>ai.start([inside],'Explain the review'),
    overview,finding,reviewAsk:()=>ai.start(realPair,'Compare findings'),
    solo:id=>ai.start([id],'Explain the review'),counter:id=>ai.start([id],'Challenge our reading','','Find a counterexample'),
    try(id){if(id==='dispatch'||id==='destination') {trail(id==='dispatch'?'Remittance':'Destination');jump('trail')}else jump(points[id].dest)},
    with:id=>selectPair([id,pair.find(other=>other!==id)],true),
    reset(){all('#checks input').forEach((t,i)=>t.checked=i<2);lab()},
    lab:()=>attach('lab','Design an acceptance test'),authority:()=>attach('authority','Challenge our reading'),
    time(v){time=v;authority()},amount(v){cents=Number(v.slice(1).replace('.',''));authority()},actor(v){actor=v;authority()},
    saveRun:k=>save(k+'.txt',contexts()[k].text),
    story:()=>show('Case note / Published interview',`<h2>What did the <em>receipt prove?</em></h2><p>${storyText}</p>
      <div class="links"><a href="${report}#er-0001-q04">Read answer 4 ↗</a>${btn('caseAsk','Ask your AI ↗')}${btn('follow','Follow the payment ↓')}</div>`),
    caseAsk:()=>attach('case','Trace the evidence'),follow:()=>jump('trail'),
    trail,result(v){result=v;trail('Destination')},advance:()=>trail(keys(stages)[trailRun().step%4]),trace:()=>attach('trail','Trace the evidence'),
    preset:k=>selectPair(k==='Policy'?['mandate','separation']:presets[k],true),
    swap:()=>selectPair([...pair].reverse()),lens(k){lens=k;selectPair(pair)},
    both:()=>attach('both','Compare findings'),challengePair:()=>attach('both','Challenge our reading'),
    pairTable:()=>openTable(pair,true),tableLens,map:()=>ai.start(table,'Map the evidence',pairTable?'both':''),
    backTable(id){
      openTable(table,pairTable,tableView)
      get(`.matrix [data-value="${id}"]`).focus()
    },
    tableCSV:()=>save('evidence.csv',evidenceCSV(table)),tableRefs:()=>save('references.txt',references(table)),
    step,vote:assess,basis:()=>finding(exercises[index].id),challenge:()=>attach('claim','Challenge our reading'),
    next(){step((index+1)%exercises.length);get('#claim [aria-pressed="true"]').focus()},
    filter(k){filter=k;search()},clearSearch(){clearSearch();get('#query').focus()},
    clear:()=>ai.select([]),visible:()=>ai.select([...ai.list(),...visible]),compare:()=>selectPair(ai.list(),true),
    selected:()=>ai.start(ai.list(),ai.list().length>1?'Compare findings':'Explain the review'),
    add,insert,remove,gallery:k=>illustrate(gallery.indexOf(k)),prev:()=>illustrate(position-1),nextArt:()=>illustrate(position+1),context
  }
  root.addEventListener('click',event=>{
    const button=event.target.closest('button[data-do]')
    if(button) actions[button.dataset.do](button.dataset.value)
  })
  root.addEventListener('input',event=>{
    const t=event.target
    if(t.id==='query') search()
    else if(t.closest('#checks')) lab()
    else ai.onInput(t)
  })
  control('close').setAttribute('aria-label','Close')
  ai.select(realPair)
  search()
  root.classList.add('ready')
}

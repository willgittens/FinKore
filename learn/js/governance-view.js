// SPDX-License-Identifier: MPL-2.0
import { examples, notice, phases, parties, choices, grounds, angleNames, gallery, guidePoints, ai } from './governance-edition.js'
import { documented, historical, logUrl, newReader, num, wordCount, reading, response, entry, cases, matrixSet, filtered, saved, labels } from './governance-model.js'
import { configure, scopeNames, purpose, promptSet, taskName } from './governance-prompts.js'
const repo='https://github.com/willgittens/FinKore'
const tag=t=>'<small>'+t+'</small>'
const esc = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const links = (...items) => '<div class="links">'+items.join('')+'</div>'
const button = (label,action,value='',cls='') => `<button type="button" class="${cls}" data-action="${action}" data-value="${value}">${label}</button>`
const pill = (label,action,value) => button(label,action,value,'pill')
const link = (text,href) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`
const askAI = (task,label='Ask your AI ↗') => button(label,'launch',task)
const select = (name,label,values,current) => `<label>${label}<select data-field="${name}">${values.map((t,i)=>
  `<option value="${i}"${i===current?' selected':''}>${t}</option>`).join('')}</select></label>`
const tabs = (action,values,current) => `<div class="options">${values.map((t,i)=>
  `<button data-action="${action}" data-value="${i}" aria-pressed="${i===current}">${t}</button>`).join('')}</div>`
const check = (name,label,on,disabled=false) => `<label><input type="checkbox" data-field="${name}"${on?' checked':''}${disabled?' disabled':''}>${label}</label>`
const row = (label,action,i,active,n=i) => `<button data-action="${action}" data-value="${i}" aria-pressed="${active}"><span>0${n+1}</span>${label}<b aria-hidden="true">${active?'✓':'→'}</b></button>`
const art = key => gallery.find(g=>g.key===key)
function drawing(key,large=false,early=false) {
  const {image,title,width,height,small}=art(key)
  const src='img/'+image, special=image.startsWith('governance/')||image.startsWith('roadmap/')||image.startsWith('release/')||image==='implementation/trays'||image==='contributing/edit'
  const candidates=special?[384,768,1536].map(w=>src+'-'+w+'.webp '+w+'w') :
    small?[src+'-384.webp 384w',src+'.webp '+width+'w']:[]
  const size=large?'90vw':special?'(max-width:780px) 90vw, 48vw':'(max-width:780px) 75vw, 32vw'
  const sources=candidates.length ? ` srcset="${candidates.join(', ')}" sizes="${size}"` : ''
  const loading=large?'':early?' fetchpriority="high"':' loading="lazy"'
  return `<img src="${src}${special?'-768':''}.webp"${sources} width="${width}" height="${height}" alt="${title}"${loading}>`
}

const attr=t=>esc(t).replaceAll('"','&quot;')
const photo=(key,early=false)=>`<button class="drawing" data-action="${guidePoints[key]?'guide':'zoom'}" data-value="${key}" aria-label="Explore · ${attr(art(key).title)}">${drawing(key,false,early)}</button>`
const anchor=(text,id)=>`<a href="#${id}">${text} ↓</a>`
const label=(t,official=false)=>`<div class="kicker">${tag(esc(t))}${official?anchor('Official policy','how'):button('Illustrative case ⓘ','help')}</div>`
const line=(name,value)=>`<p><b>${name}.</b> ${esc(value)}</p>`
const read=(n,title='Read record ↗')=>button(title,'record',n.id)
const saveButton=(s,n)=>`<button data-action="pin" data-value="${n.id}" aria-pressed="${s.saved.has(n.id)}" aria-label="Save · ${attr(n.name)}">${s.saved.has(n.id)?'✓ Saved':'+ Save'}</button>`
const arts=['journal','investigate','interview','postings']
const roles=[parties[0],parties[1],parties[1],parties[2]]
const cues=['Propose a change','Check the facts','Hear the challenge','Record the reason']
const stageLabel=['Rationale','What remains uncertain','An alternative','Reopen if the answer changes']
const stageText=(n,i)=>[n.proposal,n.evidence,n.objection,n.record][i]
const stageReason=(n,i)=>[n.reason,n.limit,n.alternative,n.reopen][i]
const reviewQuestions=['Which limit would you write into the rule?','Which part needs rewriting before it can move forward?','Which assumption makes the proposal unacceptable?']

function timeline(s){
  const n=reading(s),i=s.stage,blind=i===3&&!response(s).show
  const next=[button('Next step →','step',i+1),button('Next step →','step',i+1),button('Review it yourself ↓','go','lab'),
    blind?pill('Make a call ↓','go','lab'):button('Reopen the case ↓','go','fork')]
  return `${label('The decision process / Case '+n.id+' of '+num(examples.length-1))}<h2>From proposal <em>to decision.</em></h2>
    <div class="four">${phases.map((name,j)=>`<article>${photo(arts[j],true)}
      <button class="step" aria-pressed="${i===j}" data-action="step" data-value="${j}"><span>${num(j)}</span>${name}<b>${i===j?'↓':'→'}</b></button>
      <div class="stage">${cues[j]}</div></article>`).join('')}</div>
    <div class="layer" aria-live="polite"><article>${tag(roles[i]+' / '+n.topic)}
      <h3>${i===3&&!blind?n.outcome:n.headline}</h3>
      <p>${blind?'Consider the proposal before you read the sample outcome. You can also go straight to the record.':stageText(n,i)}</p></article>
      <aside><b>${blind?'Your call':stageLabel[i]}</b><p>${blind?n.proposal:stageReason(n,i)}</p>
      ${links(next[i],blind?button('Show outcome ↗','skip'):askAI([0,2,8,7][i]))}</aside></div>
    <div class="gvstrip">${tag('Choose a case')}${tabs('case',examples.map(x=>x.topic),examples.indexOf(n))}${read(n,'Read full record ↗')}</div>`
}
const exhibitTable=n=>`<table><caption>Illustrative inputs · ${n.name}</caption>${n.table.map((row,i)=>'<tr>'+row.map((v,j)=>
  i&&j?'<td>'+esc(v)+'</td>':'<th scope="'+(i?'row':'col')+'">'+esc(v)+'</th>').join('')+'</tr>').join('')}</table>`
const figure=(key,i)=>`${photo(key)}<div class="figline">Fig. 0${i} &nbsp; / &nbsp; ${art(key).title} ${button('Explore ↗','guide',key)}</div>`
function exhibit(s){
  const n=reading(s)
  return `${label('The evidence / '+n.topic)}<div class="twopage"><article><h2>What does the <em>example prove?</em></h2>${figure('weigh',1)}</article>
    <aside><h3>${n.headline}</h3><p>${n.hook}</p>${exhibitTable(n)}
    ${line('What we can see',n.evidence)}${line('The limit',n.limit)}
    ${links(pill('Hear the objection ↗','counter'),askAI(2,'Check with AI ↗'))}</aside></div>`
}
function lab(s){
  const n=reading(s),r=response(s),v=r.call
  const vote=`<div class="decisions">${choices.map((x,i)=>button('<span>'+num(i)+'</span>'+x+'<b>→</b>','decide',i)).join('')}</div>
    ${links(button('Review the evidence ↑','go','exhibit'),button('Skip to outcome ↗','skip'),askAI(2))}`
  const result=`<div id="reaction" tabindex="-1" aria-live="polite"><b>${v<0?'Read without a recommendation':'Your call · '+choices[v]}</b>
    <h3>Example · ${n.outcome}</h3><p>${n.record}</p>
    ${v<0?'':`<p>${reviewQuestions[v]}</p><label>My reasoning<textarea id="reason" autocomplete="off" placeholder="Optional, private to this tab" rows="2">${esc(r.reason)}</textarea></label>`}</div>
    ${links(pill(v<0?'Explain with AI ↗':'Review with AI ↗','launch',v<0?7:9),button('Try again ↺','retry'),read(n))}`
  const more=`<div class="extra"><article>${tag('One more question')}<h3>${n.second}</h3></article>
    <aside>${r.reveal?`<p tabindex="-1" id="exception">${n.answer}</p>${links(askAI(17,'Draft a test ↗'),button('Next case ↑','next'))}`:pill('Reveal the exception →','extra')}</aside></div>`
  return `<div class="testgrid"><article>${tag('Your review / '+n.topic)}<h2>Would you <em>approve it?</em></h2>
    ${photo(n.art)}<p class="stand">${n.hook}</p></article><aside>${label('Reader exercise')}
    <h3>${n.headline}</h3>${line('The proposal',n.proposal)}${r.show?result:vote}
    <p class="by">Private exercise · No vote is submitted.</p></aside></div>${r.show?more:''}`
}
export const draftNotice=s=>'Private draft · '+wordCount(response(s).note)+' words. Nothing sent.'
function fork(s){
  const n=reading(s),r=response(s)
  return `${label('After the review / '+n.topic)}<div class="twopage"><article><h2>What would <em>change our mind?</em></h2>${figure('drawer',2)}</article>
    <aside><h3>${n.reopen}</h3><details${r.show?' open':''}><summary>Original reasoning</summary><p>${n.record}</p></details>
    ${line('Suggested check',n.test)}${select('ground','Grounds for reconsideration',grounds,r.ground)}
    <label>Your objection<textarea id="note" rows="3" autocomplete="off" placeholder="Describe a concrete exception. Omit private details.">${esc(r.note)}</textarea></label>
    <p class="by" id="draftNotice" role="status">${draftNotice(s)}</p>
    ${links(pill('Prepare with AI ↗','launch',10),button('Save TXT ↓','save','note'),button('Return to evidence ↑','evidence'))}</aside></div>`
}

const fields=['proposal','evidence','objection','alternative','record','reopen']
const toggle=s=>button(s.official?'Illustrative cases':'Project decisions','collection')
function axis(s,official){
  const pair=s.pairs[Number(official)]
  return '<div class="rmselect">'+pair.map((id,i)=>`<label>${i?'Second':'First'} case<select data-field="side${i}">
    ${cases(s,official).filter(n=>!i||n.id!==pair[0]).map(n=>
      `<option value="${n.id}"${n.id===id?' selected':''}>${esc(n.name)}</option>`).join('')}</select></label>`).join('')+'</div>'
}
function matrix(s){
  const items=matrixSet(s),valid=items.length>=2
  return `${label(s.official?'Compare project decisions':'Compare the records',s.official)}
    <div class="comphead"><h2>Same process. <em>Different calls.</em></h2>${s.span===0?axis(s,s.official):tag(items.length+' decisions')}</div>
    <div class="chooseview">${tabs('span',scopeNames(s.official).slice(1,4),s.span)}<div class="perspectives">${tabs('angle',angleNames,s.angle)}</div></div>
    ${valid?`<div class="setgrid" tabindex="0" style="--n:${Math.min(3,items.length)}" role="region" aria-label="Comparison by case">
      ${items.map(n=>`<article data-record="${n.id}">${tag(n.id+' / '+n.topic)}<h3>${esc(n.name)}</h3>
        <p>${s.angle===4?'<b>'+esc(n.outcome)+'</b> ':''}${esc(n[fields[s.angle]])}</p>
        ${links(read(n),saveButton(s,n),n.official?link('Source',n.source):'')}</article>`).join('')}</div>
      ${links(pill('Compare with AI ↗','compareAI',[4,14,15][s.span]),button('Find tensions ↗','compareAI',12),button('Save CSV ↓','save','csv'),button('Save JSON ↓','save','json'))}`:
      `<p role="status">Save at least two records in this collection. ${button('Choose cases ↓','go','archive')}</p>`}
    <div class="gvstrip">${tag('Saved / '+saved(s).length)}${button('Compare saved decisions ↗','span',1)}${toggle(s)}${button('Illustrated notes ↗','zoom','research')}</div>`
}
export function rows(s){
  const found=filtered(s),list=saved(s)
  return `<div class="gvstrip"><div role="status">${tag(found.length+' of '+cases(s).length+' records · '+list.length+' saved')}</div>
    ${button('Compare saved ↑','saved') }${list.length>1?button('Ask across saved ↗','compareAI',14):''}</div>
    ${found.map(n=>`<article class="entry" data-record="${n.id}"><div><b>${n.id}</b><p>${n.topic}</p></div>
      ${n.official?link('Source',n.source):photo(n.art)}<div>${tag(esc(n.outcome))}<h3>${esc(n.headline||n.name)}</h3><p>${esc(n.record)}</p></div>
      ${links(read(n),n.official?button('Compare ↑','compare',n.id):button('Review it ↑','review',n.id),saveButton(s,n),button('Ask your AI ↗','inquire',n.id))}</article>`).join('')||
      '<p>No records match. Try a different term. '+button('Clear filters','clear')+'</p>'}`
}
function archive(s){
  return `${label(s.official?'Decision index / Project records':'Decision index / Five examples',s.official)}
    <div class="archiveTitle"><h2>Read the <em>record.</em></h2>${photo('books')}</div>
    <div class="arcFilters"><input type="search" id="query" aria-label="Search decisions" autocomplete="off" value="${attr(s.query)}" placeholder="Search records, topics or questions">
    ${select('filter','Outcome',['Any outcome',...labels(s).map(esc)],s.filter)}${check('onlySaved','Saved only',s.onlySaved)}${button('Clear filters','clear')}</div>
    <div id="entries">${rows(s)}</div>
    <div class="idx">${tag('Reading room')}${toggle(s)}${button('All illustrations ↗','zoom','journal')}${button('About the examples ⓘ','help')}${anchor('Official policy','how')}${link('Repository',repo)}</div>`
}
function ask(s){
  const group=ai.groupsTasks.findIndex(g=>g.includes(s.task))
  return `<article>${tag('Ask your AI / 24 prompts')}<h2>What would you <em>ask next?</em></h2>
    <p>Trace a proposal, compare decisions or prepare an objection. You choose the context. Copy a prompt into your own AI. Nothing is sent from this page.</p>${photo('desk')}</article>
    <div>${tag('Choose a starting point') }${tabs('group',ai.groups,group)}
    <div class="taskrows">${ai.groupsTasks[group].map((id,i)=>row(taskName(s,id),'task',id,id===s.task,i)).join('')}</div>
    <p class="guide">${esc(purpose(s))}</p><p class="by">${s.project?'Project records · ':''}${promptSet(s).map(n=>esc(n.name)).join(' → ')||'Choose your records'}</p>
    ${links(pill('Review & edit prompt ↗','editor'),button('Read case records ↑','go','archive'))}</div>`
}
export const sections={chain:timeline,exhibit,lab,fork,matrix,archive,ask}
const titles=['Decision process','Evidence','Your call','Reopen','Compare','Records','Ask your AI']
function recordBody(n){
  if(n.official)return `<h2>${esc(n.name)}</h2><p>${historical}</p>${line('Status',n.outcome)}
    ${fields.map((field,i)=>line(angleNames[i],n[field])).join('')}${line('Limits',n.limit)}${line('Suggested test',n.test)}
    ${links(link('Original record',n.source),link('Full log',logUrl))}`
  return `<h2>${n.headline}</h2>${photo(n.art)}<p>${n.hook}</p><p class="by">${notice}</p>
    ${phases.map((name,i)=>`<div class="moment">${tag(num(i)+' / '+name+' · '+roles[i])}<p>${stageText(n,i)}</p>
    ${line(stageLabel[i],stageReason(n,i))}</div>`).join('')}<h3>${n.outcome}</h3>${line('Suggested check',n.test)}${line('Missing evidence',n.gap)}`
}
export function governanceBody(policy,log){
  const documents=documented(log),s=newReader(documents)
  configure(s,0)
  return `<div class="governance" data-documents="${attr(JSON.stringify(documents))}">
    <div class="row mast"><h1>Govern<em>ance</em></h1>
    <nav class="links" aria-label="Governance">${anchor('Process','chain')}${anchor('Your call','lab')}${anchor('Reopen','fork')}${anchor('Compare','matrix')}${anchor('Records','archive')}${button('Ask your AI ↗','editor')}</nav></div>
    <noscript>Read the project policy and the five fictional cases below. The interactive exercises require JavaScript.</noscript>
    ${Object.entries(sections).map(([id,render],i)=>`<section id="${id}" aria-label="${titles[i]}" tabindex="-1">${render(s)}</section>`).join('\n')}
    <div class="announcement" role="status"></div>
    <dialog aria-labelledby="dialogtag"><div class="row"><small id="dialogtag"></small><button aria-label="Close" data-action="close" class="close">×</button></div>
    <div class="panel"></div><div id="copyMessage" role="status"></div></dialog>
    <div class="sources"><details id="how"><summary>Official governance policy and sources</summary>
      ${links('<a href="roadmap.html">Roadmap →</a>','<a href="about.html#how">Continue to About FinKore ↗</a>',link('Governance source',repo+'/blob/main/docs/governance/README.md'),link('Full decision log',logUrl))}
      ${policy}</details>
      <details id="project-decisions"><summary>Selected project decisions</summary><p>Governance, website and architecture decisions from the institutional log. ${link('Read the full history',logUrl)}</p>
      ${documents.map(n=>`<details id="${n.id}"><summary>${n.id} · ${esc(n.name)}</summary>${recordBody(n)}</details>`).join('')}</details>
      <details id="illustrations"><summary>Five illustrative cases · reading edition</summary>
      ${examples.map(n=>`<details id="case-${n.topic.toLowerCase()}"><summary>${n.id} · ${n.topic}</summary>${recordBody(n)}
        ${exhibitTable(n)}${line('Exception',n.second)}<p>${n.answer}</p></details>`).join('')}</details>
    </div></div>`
}

function editor(s){
  const task=ai.tasks[s.task],single=s.scope===0,pool=cases(s,s.project)
  const options=scopeNames(s.project)
  const switcher=task.fixedScope?tag(options[s.scope]):select('scope','Include decisions from',options.slice(+task.multiOnly),s.scope-Number(task.multiOnly))
  const controls=single?select('current',s.project?'Project record':'Case',pool.map(n=>esc(n.name)),pool.findIndex(n=>n.id===(s.project?s.document:s.active))):
    s.scope===1?axis(s,s.project):s.scope===2?`<div class="checks picks">${pool.map(n=>check('pin-'+n.id,esc(n.name),s.saved.has(n.id))).join('')}</div>`:
    `<p class="by">${promptSet(s).map(n=>esc(n.name)).join(' · ')||button('Your call ↑','go','lab')}</p>`
  const fields=[['evidence','Evidence'],['outcome',s.project?'Recorded outcome':'Sample outcome'],['roles','Roles'],
    ['exception','Test & exception'],['recommendation','My calls & reasons'],['objectionNotes','My objection notes']]
  const r=response(s)
  return [s.project?'Ask your AI / Project records':'Ask your AI / Governance',
    `<h2>Prepare <em>your prompt.</em></h2>${button('Jump to prompt ↓','jump','','jump')}<div class="editgrid"><div>
    ${s.project?'<p><b>'+taskName(s,s.task)+'</b></p>':select('task','Task',ai.tasks.map(t=>t.title),s.task)}
    ${switcher}${controls}
    <div class="checks">${fields.slice(0,s.project?2:6).map(([field,title])=>check(field,title,s[field],field==='exception'&&!s.outcome)).join('')}</div>
    ${s.recommendation&&single?select('call','Your recommendation',['Choose…',...choices],r.call+1):''}
    ${s.objectionNotes&&single?`<label>Objection<textarea rows="2" id="editorNote" autocomplete="off">${esc(r.note)}</textarea></label>`:''}
    <details class="inspect"><summary>Inspect context</summary><p id="context" class="by excerpt"></p></details>
    <label>Your question<textarea rows="2" id="question" autocomplete="off" placeholder="What evidence would a reader need?"></textarea></label>
    <div class="half">${select('language','Language',ai.languages,s.language)}${select('audience','Audience',ai.audiences,s.audience)}
    ${select('output','Output',ai.formats,s.output)}${select('depth','Depth',ai.depthNames,s.depth)}</div></div>
    <div class="preview"><p class="notice" role="status"></p>
    <label>Editable prompt<textarea id="out" rows="16" autocomplete="off"></textarea></label>
    <div class="kicker"><span id="wc"></span>${button('Reset text','resetText')}</div>
    <div id="actions">${links(pill('Copy prompt','copy'),button('Save TXT ↓','save','prompt'),button('Save MD ↓','save','markdown'))}</div>
    <p class="by">Nothing is sent. Review private details before sharing. Edits expire on reload.</p>
    ${links(button('Read case records ↑','go','archive'),button('Clear question','clearQuestion'))}</div></div>`,'edit']
}
function guide(s,n){
  const key=s.guide,points=guidePoints[key],image=art(key)
  const descriptions={
    weigh:[n.proposal,n.evidence,n.objection],drawer:[n.record,n.reopen,n.test],
    table:[n.proposal,n.objection,'Record the reason, the limits of this example and the conditions for another review.']
  }
  return ['Illustrated guide / '+n.topic,`<h2>${image.title}</h2><div class="artguide" style="--ratio:${image.width/image.height}">${drawing(key,true)}
    ${points.map(({label,x,y},i)=>`<button aria-label="${label}" aria-pressed="${i===s.point}" style="left:${x};top:${y}" data-action="point" data-value="${i}">${i+1}</button>`).join('')}</div>
    ${tabs('point',points.map(p=>p.label),s.point)}<p aria-live="polite">${descriptions[key][s.point]}</p>
    ${links(s.point<2?pill('Next detail →','point',s.point+1):pill('Follow the case ↓','go',key==='drawer'?'fork':'lab'),button('All illustrations ↗','zoom',key))}`,'gvguide']
}
export function panel(s,name){
  const n=reading(s),g=gallery[s.slide]
  switch(name){
    case 'editor':return editor(s)
    case 'guide':return guide(s,n)
    case 'record':{
      const item=entry(s,s.record)
      return [item.official?item.id+' / Project decision':'Case '+item.id+' / Illustrative record',
        recordBody(item)+links(item.official?pill('Explain with AI ↗','inquire',item.id):pill('Challenge with AI ↗','launch',3),
        button('Save TXT ↓','save','record'),button('Compare ↓','compare',item.id),item.official?'':button('Reopen ↓','go','fork')),'feature']
    }
    case 'counter':return [n.topic+' / Review',`<h2>What might <em>break?</em></h2>${photo('table')}
      ${line('Objection',n.objection)}${line('Alternative',n.alternative)}${line('Missing evidence',n.gap)}
      ${links(pill('Make a recommendation ↓','go','lab'),askAI(1,'Compare roles with AI ↗'))}`,'feature']
    case 'help':return ['About the cases',`<h2>Five cases. <em>One process.</em></h2><p>${notice}</p>
      <p>The four stages illustrate how to reason about a proposal. Actual review depends on the type of change, the applicable policy and the rights of the people involved. The lead maintainer makes the final integration decision.</p>
      ${links(anchor('Official policy','how'),anchor('Project records','project-decisions'))}`]
    case 'zoom':return ['Illustration / '+num(s.slide)+' of '+gallery.length,
      `${drawing(g.key,true)}<h3>${g.title}</h3><p>${g.caption}</p><div class="kicker">${button('← Previous','flip',-1)}${button('Read in context ↓','context')}${button('Next →','flip',1)}</div>`,'zoom']
  }
}

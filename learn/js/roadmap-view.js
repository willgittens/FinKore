// SPDX-License-Identifier: MPL-2.0
import { gallery, bridgePoints, ai } from './roadmap-edition.js'
import { planTopics, planUrl, roles, newReader, topic, chapters, current, study, proposed, saved, nameOf, experimentTask, selection, matrixScope, filtered, checks, outcome, fictional, boundary } from './roadmap-model.js'
import { configure, scopeName, studyTask } from './roadmap-prompts.js'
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
function drawing(key,large=false) {
  const {image,title,width,height,small}=art(key)
  const src='img/'+image, special=image.startsWith('roadmap/')||image.startsWith('release/')||image==='implementation/trays'||image==='contributing/edit'
  const candidates=special?[384,768,1536].map(w=>src+'-'+w+'.webp '+w+'w') :
    small?[src+'-384.webp 384w',src+'.webp '+width+'w']:[]
  const size=large?'90vw':special?'(max-width:780px) 90vw, 48vw':'(max-width:780px) 75vw, 32vw'
  const sources=candidates.length ? ` srcset="${candidates.join(', ')}" sizes="${size}"` : ''
  const loading=large?'':key==='bridge'?' fetchpriority="high"':' loading="lazy"'
  return `<img src="${src}${special?'-768':''}.webp"${sources} width="${width}" height="${height}" alt="${title}"${loading}>`
}
const photo = key => `<button class="drawing" data-action="${key==='bridge'?"tour":"zoom"}" data-value="${key}" aria-label="Explore · ${art(key).title}">${drawing(key)}</button>`

const anchor=(label,id)=>`<a href="#${id}">${label} ↓</a>`


const num=i=>String(i+1).padStart(2,'0')
const attr=text=>esc(text).replaceAll('"','&quot;')
const label=(t,example=false)=>`<div class="kicker">${tag(esc(t))}${example?button('Fictional study ⓘ','help'):anchor('Official plan','planning')}</div>`
const read=(n,title='Read milestone ↗')=>button(title,'detail',n.id)
const pin=(s,n)=>`<button data-action="pin" data-value="${n.id}" aria-pressed="${s.saved.has(n.id)}" aria-label="Save · ${attr(nameOf(n))}">${s.saved.has(n.id)?'✓ Saved':'+ Save'}</button>`
const question=n=>`<div class="quote"><b>Open question</b><p>${esc(n.gap)}</p></div>`
const source=n=>n.example?`<a href="#${n.id}">Study brief ↗</a>`:link('Source',n.source)
const topicTabs=s=>tabs('track',s.topics.map(t=>esc(t.title)),s.track)
const names=s=>chapters(s).map((n,i)=>(n.example?'':num(i)+' · ')+esc(n.short))
const focusSelect=s=>select('stage','Milestone',names(s),s.stage)
export const windowStart=s=>Math.floor(s.stage/bridgePoints.length)*bridgePoints.length
const visible=s=>chapters(s).slice(windowStart(s),windowStart(s)+bridgePoints.length)
function stageTabs(s){
  const offset=windowStart(s)
  return tabs('stage',visible(s).map((n,i)=>n.example?esc(n.phase):num(offset+i)),s.stage-offset)
}
function opening(s){
  const n=current(s),count=chapters(s).length
  if(!n)return '<h2>What comes <em>next?</em></h2><p>No planning records available. '+link('Check the source',planUrl)+'</p>'
  return `<div class="readgrid"><article>${tag((n.example?'Fictional study':'Project direction')+' / '+esc(n.topic))}
    <h2>What comes <em>next?</em></h2>${photo('bridge')}
    <div class="figrow"><span>Fig. 01 &nbsp; / &nbsp; The unfinished span</span>${button('Explore the drawing ↗','tour','bridge')}</div>
    <p class="stand">${esc(topic(s).lead)}</p></article><aside>
    ${label('Milestone '+num(s.stage)+' of '+num(count-1),n.example)}
    ${count>4?focusSelect(s):stageTabs(s)}
    <div aria-live="polite"><div class="rubric">${esc(n.example?n.area:n.phase)}</div>
    <h3>${esc(n.title)}</h3><p>${esc(n.body)}</p>
    <div class="gate"><b>${n.example?'Ready when':n.track==='evaluation'?'Possible decision':'Readiness'}</b><p>${esc(n.check)}</p></div></div>
    ${links(pill('Read milestone ↗','detail',n.id),askAI(1))}</aside></div>
    <div class="paths">${tag('Follow a topic')}${topicTabs(s)}${anchor('All proposals','directions')}</div>`
}
function timeline(s){
  const n=current(s),group=chapters(s),count=group.length,start=windowStart(s)
  return `${label((n.example?'Illustrated history / ':'Planning notes / ')+n.topic,n.example)}
    <h2>${n.example?'From the first rule <em>to the audit trail.</em>':'From a question <em>to a decision.</em>'}</h2>
    <div class="four steps">${visible(s).map((item,i)=>`<article>${photo(item.art)}
    <button class="step" data-action="chapter" data-value="${start+i}" aria-pressed="${item===n}"><span>${num(start+i)}</span>${esc(item.short)}<b>${item===n?'↓':'↗'}</b></button>
    <div class="stage">${esc(item.phase)}</div></article>`).join('')}</div>
    <div class="layer" aria-live="polite"><article>${tag('Chapter '+num(s.stage)+' / '+esc(n.area))}<h3>${esc(n.title)}</h3><p>${esc(n.body)}</p></article>
    <aside><b>What we still need</b><p>${esc(n.need)}</p>${links(read(n),count>1?button('Compare ↓','neighbor'):'',askAI(5,'Trace with AI ↗'))}</aside></div>
    ${count>1?`<div class="navline">${button(s.stage?'← Previous':'← Last chapter','chapter',(s.stage+count-1)%count)}
    <span>${num(s.stage)} / ${num(count-1)}</span>${button(s.stage===count-1?'Start again →':'Next →','chapter',(s.stage+1)%count)}</div>`:''}`
}
function directions(s){
  const tests=proposed(s)
  if(!tests.length)return ''
  return `${label('Up next / Proposed tests',true)}<h2>${tests.length===3?'Three questions':'Questions'} <em>worth testing.</em></h2>
    <div class="tri">${tests.map((n,i)=>{
      const t=s.topics.find(t=>t.id===n.track)
      return `<article>${tag(num(i)+' / '+esc(n.topic))}${photo(t.lab[3])}<h3>${esc(n.title)}</h3><p>${esc(n.body)}</p>
        <div class="prereq"><b>Before the test</b>${esc(t.notes[t.notes.findIndex(x=>x.id===t.test)-1]?.need||n.need)}</div>
        ${links(button('Follow this path ↑','open',n.id),pin(s,n))}</article>`
    }).join('')}</div>
    <div class="idx">${tag('Across topics')}${askAI(13,'Compare all three ↗')}${button('Save all three ↓','saveNext')}${button('Inspect the project library ↗','zoom','books')}</div>`
}
function cover(s){
  const t=study(s)
  if(!t)return ''
  const c=t.cover,n=topic(s)===t?current(s):t.notes.find(n=>n.id===t.test)
  return `<div class="coverStory"><article>${tag('The cover story / '+t.title+' · Fiction')}
    <h2>${c[0]} <em>${c[1]}</em></h2><p>${c[2]}</p>${links(pill('Read the story ↗','story'),askAI(12))}</article>
    <figure>${photo(c[6])}<figcaption>Fig. 02 &nbsp; / &nbsp; ${art(c[6]).title}</figcaption></figure></div>
    <div class="idx">${tag('At this stage')}<b>${esc(n.gap)}</b>${button('Review milestone ↓','review',n.id)}</div>`
}
function lab(s){
  const t=study(s),c=outcome(s)
  if(!t)return ''
  const [title,end,lead,image]=t.lab
  const answer=`<div id="reaction" tabindex="-1" role="status"><b>${c.matches?'That fits this example.':'You chose '+c.prediction+'. Check the policy.'}</b>
    <h3>${c.headline}.</h3>${c.distribution?'<p>'+c.distribution+'</p>':''}<p>${c.reason}</p><p>${c.follow}</p></div>`
  const choices=`<div class="decisions">${Object.entries(t.choices).map(([id,title],i)=>button('<span>'+num(i)+'</span>'+title+'<b>→</b>','decide',id)).join('')}</div>`
  return `<div class="testgrid"><article>${tag('The reader test / Fictional policy')}<h2>${title}<br><em>${end}</em></h2>
    ${photo(image)}<p class="stand">${lead}</p></article><aside>${label('Try the next milestone',true)}
    <h3>What should happen?</h3>${tabs('scenario',t.cases.map(item=>item.label),s.scenario)}
    <p>${c.question}</p>${s.answer===null?choices:answer}
    ${links(s.answer!==null?pill('Next case →','scenario',(s.scenario+1)%t.cases.length)+button('Try again','scenario',s.scenario):'',
      button('Read the proposed test ↗','detail',t.test),askAI(9),askAI(17,'Draft a test ↗'))}
    <p class="by">Fictional policy · No transaction or conformance test runs here.</p></aside></div>`
}
function axis(s){
  const titles=names(s)
  if(titles.length<2)return '<p>This topic needs a second milestone for comparison.</p>'
  return `<div class="rmselect">${select('from','From',titles.slice(0,-1),s.from)}
    ${select('to','To',titles.slice(s.from+1),s.to-s.from-1)}</div>`
}
function matrix(s){
  const notes=selection(s,matrixScope(s)),list=saved(s)
  return `${label('Compare milestones / '+(s.mode===2?'Reading list':topic(s).title),s.mode===2?list.some(n=>n.example):topic(s).example)}
    <div class="topcmp"><h2>What has <em>to change?</em></h2>${s.mode===2?button('Clear saved milestones','clearSaved'):axis(s)}</div>
    <div class="switchesRM">${tabs('mode',['Endpoints','Full path','Saved milestones'],s.mode)}
    ${tabs('view',['Purpose','Evidence','Ready when','Questions'],s.view)}</div>
    ${notes.length>=2?`<div class="panes" tabindex="0" role="region" aria-label="Milestone comparison" style="--cols:${Math.min(notes.length,4)}">
      ${notes.map(n=>`<article data-note="${n.id}">${tag(esc(n.topic+' / '+n.phase)+(n.example?' · Fiction':' '))}
        <h3>${esc(n.short)}</h3><p>${esc([n.body,n.need,n.check,n.gap][s.view])}</p>
        ${links(button('Open ↑','open',n.id),pin(s,n),source(n))}</article>`).join('')}</div>
      ${links(pill('Compare with AI ↗','launch',[4,6,14][s.mode]),button('Export CSV ↓','save','csv'),button('Export JSON ↓','save','json'))}`:
      s.mode!==2?'<p>Use saved milestones to compare across topics.</p>':
      `<p>Save at least two milestones. ${anchor('Choose in the index','archive')}</p>${notes.map(n=>links(button(esc(nameOf(n)),'open',n.id),pin(s,n))).join('')}`}
    <p class="by">${boundary}</p>
    <div class="idx">${tag('Your selection / '+list.length)}${button('View saved milestones ↗','mode',2)}${askAI(13,'Compare proposed tests ↗')}</div>`
}
function review(s){
  const n=current(s),items=checks(s)
  return `${label('Review notebook / '+n.topic,n.example)}<div class="twocol"><article><h2>What would it <em>take?</em></h2>
    ${photo('edit')}<p><b>${esc(n.short)}.</b> ${esc(n.check)}</p></article>
    <aside>${focusSelect(s)}${tabs('role',roles,s.role)}<p>${esc(n.gap)}</p>
    <div class="todo">${items.map((c,i)=>check('mark'+i,'<span>'+esc(c.text)+'</span>',c.checked)).join('')}</div>
    <p class="by" id="progress" role="status">${items.filter(c=>c.checked).length} of ${items.length} reviewed · Personal notes only</p>
    ${links(pill('Review with AI ↗','launch',19),button('Save TXT ↓','save','review'))}</aside></div>`
}
export const phases=s=>[...new Set(s.records.filter(n=>!s.filter||n.track===s.filter).map(n=>n.phase))]
export function results(s){
  const list=filtered(s)
  return `<p class="by" role="status">${list.length} milestones · ${saved(s).length} saved</p>
    ${list.map(n=>`<article class="entry" data-note="${n.id}"><div><b>${num(s.records.filter(a=>a.track===n.track).indexOf(n))}</b><p>${esc(n.phase)}</p></div>
      ${photo(n.art)}<div>${tag(esc(n.topic+' / '+(n.track==='evaluation'?n.short:n.area))+(n.example?' · Fiction':''))}<h3>${esc(n.short)}</h3><p>${esc(n.contribute)}</p></div>
      ${links(read(n,'Read brief ↗'),pin(s,n),button('Ask your AI ↗','contribute',n.id))}</article>`).join('')||
      '<p>No matching milestones. '+button('Clear filters','clear')+'</p>'}`
}
function archive(s){
  const stageNames=phases(s)
  return `${label('Project index / Contributions')}<h2>Where can you <em>help?</em></h2>
    <label>Search all topics<input type="search" id="query" autocomplete="off" placeholder="Search milestones, areas or questions…" value="${attr(s.query)}"></label>
    ${tabs('filter',['All topics',...s.topics.map(t=>esc(t.title))],s.topics.findIndex(t=>t.id===s.filter)+1)}
    ${stageNames.length>4?select('phase','Stage or priority',['All',...stageNames.map(esc)],stageNames.indexOf(s.phase)+1):tabs('phase',['All',...stageNames.map(esc)],stageNames.indexOf(s.phase)+1)}
    ${button('Clear filters','clear')}<div class="results">${results(s)}</div>
    <div class="idx">${tag('Reading room')}${button('All illustrations ↗','zoom','bridge')}${anchor('Official plan','planning')}
    <a href="contributing.html">Contributing ↗</a>${link('Repository',repo)}</div>`
}

function ask(s){
  const group=ai.groups.findIndex(([,ids])=>ids.includes(s.task))
  return `<article>${tag('Ask your AI / 24 prompts')}<h2>What would you <em>ask next?</em></h2>
    <p>Explore a milestone, compare acceptance criteria or prepare a review. You choose the context. Copy a prompt into your own AI. Nothing is sent from this page.</p>${photo('desk')}</article>
    <div>${tag('Choose a starting point')}${tabs('group',ai.groups.map(g=>g[0]),group)}
    <div class="taskrows">${ai.groups[group][1].map((id,i)=>row(ai.tasks[id].title,'task',id,id===s.task,i)).join('')}</div>
    <p class="guide">${ai.tasks[s.task].instruction}</p><p class="by">${scopeName(s)} · ${selection(s,s.scope).map(n=>esc(nameOf(n))).join(' · ')||'Choose your milestones'}</p>
    ${links(pill('Review & edit prompt ↗','editor'),button('Compare milestones ↑','go','matrix'))}</div>`
}
export const sections={case:opening,chain:timeline,directions,invite:cover,lab,matrix,review,archive,ask}
const titles=['Overview','Evolution','Up next','Cover story','Financial experiment','Comparison','Review notebook','Contribution index','Ask your AI']
export function roadmapBody(markdown,original){
  const plan=planTopics(markdown),s=newReader(plan)
  configure(s,1)
  return `<div class="roadmap" data-planning="${attr(markdown)}"><div class="row mast"><h1>Road<em>map</em></h1>
    <nav class="links" aria-label="Roadmap">${anchor('Evolution','chain')}${anchor('Up next','directions')}${anchor('Try it','lab')}${anchor('Compare','matrix')}${anchor('Contribute','archive')}${button('Ask your AI ↗','editor')}</nav></div>
    ${plan.length?'':'<p>No current project records are available. Only fictional studies are shown.</p>'}
    <noscript>Read project priorities and sources below. Interactive studies require JavaScript.</noscript>
    ${Object.entries(sections).map(([id,render],i)=>`<section id="${id}" aria-label="${titles[i]}" tabindex="-1">${render(s)}</section>`).join('\n')}
    <div class="announcement" role="status"></div>
    <dialog aria-labelledby="dialogtag"><div class="row"><small id="dialogtag"></small><button aria-label="Close" data-action="close" class="close">×</button></div>
      <div class="panel"></div><div id="copyMessage" role="status"></div></dialog>
    <details id="planning"><summary>Official priorities, evaluation windows and sources</summary>
      <p>The operating model records opportunities and conditions for review. The financial studies above are fictional. ${link('Read the complete operating model',planUrl)}</p>
      ${original}
      <h3>Milestone links</h3>${s.topics.map(t=>`<h4>${esc(t.title)}${t.example?' · Fictional study':''}</h4>
        ${t.notes.map(n=>`<p id="${n.id}"><a href="#${n.id}">${esc(n.short)}</a> · ${esc(n.phase)} · ${esc(n.body)}</p>`).join('')}`).join('')}
      <a href="releases.html">Release Notes ↗</a></details></div>`
}

function editor(s){
  const task=ai.tasks[s.task],single=s.scope===0,financial=single&&topic(s).example
  const topics=studyTask(s.task)?s.topics.filter(t=>t.example):s.topics
  const controls=single?(experimentTask(s.task)?`<p>Fictional test · ${esc(selection(s,0)[0].short)}</p>`:focusSelect(s)):
    [1,2].includes(s.scope)?axis(s):s.scope===5?`<details open><summary>Saved milestones</summary>
      <div class="picklist">${s.records.map((n,i)=>check('saved'+i,esc(nameOf(n)),s.saved.has(n.id))).join('')}</div></details>`:''
  return ['Ask your AI / Roadmap',`<h2>Prepare <em>your prompt.</em></h2>
    ${button('Jump to prompt ↓','jump','','jump')}<div class="editgrid"><div>
    ${select('task','Task',ai.tasks.map(t=>t.title),s.task)}
    ${task.fixedScope?'<p class="by">Scope · '+scopeName(s)+'</p>':select('scope','Scope',ai.scopes.map((_,i)=>scopeName(s,i)),s.scope)}
    ${s.scope<4?select('track','Topic',topics.map(t=>esc(t.title)),topics.indexOf(topic(s))):''}${controls}
    ${s.roleIncluded||s.checklist?select('role','Review role',roles,s.role):''}
    <div class="checks">${check('evidence','Evidence needed',s.evidence)}${check('questions','Open questions',s.questions)}${check('roleIncluded','Review role',s.roleIncluded)}
    ${financial?check('story','Cover story',s.story)+check('financialCase','Financial case',s.financialCase):''}
    ${single&&!experimentTask(s.task)?check('checklist','My checklist',s.checklist):''}</div>
    ${financial&&s.financialCase?select('scenario','Example',topic(s).cases.map(c=>c.label),s.scenario):''}
    <details class="inspect"><summary>Inspect context</summary><p class="by excerpt"></p></details>
    <label>Your question<textarea rows="2" id="question" autocomplete="off" placeholder="What evidence would a reader need?"></textarea></label>
    <div class="half">${select('language','Language',ai.languages,s.language)}${select('audience','Audience',ai.audiences,s.audience)}
    ${select('output','Output',ai.formats,s.output)}${select('depth','Depth',ai.depthNames,s.depth)}</div></div>
    <div class="preview"><p class="notice" role="status"></p><label>Editable prompt<textarea id="out" rows="16" autocomplete="off"></textarea></label>
    <div class="kicker"><span id="wc"></span>${button('Reset text','resetText')}</div>
    <div id="actions">${links(pill('Copy prompt','copy'),button('Save TXT ↓','save','prompt'),button('Save MD ↓','save','markdown'))}</div>
    <p class="by">Edits stay with these settings until reload. Check for private details before sharing. No automatic AI requests.</p>
    ${links(button('Compare milestones →','go','matrix'),button('Clear question','clearQuestion'))}</div></div>`,'edit']
}
function guide(s){
  const n=current(s),offset=windowStart(s)
  return ['Fig. 01 / '+n.topic,`<h2>How far <em>can we go?</em></h2><div class="bridgeMap">${drawing('bridge',true)}
    ${visible(s).map((item,i)=>{
      const {x,y}=bridgePoints[i]
      return `<button aria-pressed="${n===item}" aria-label="${attr(item.example?item.phase:item.short)}" data-action="stage" data-value="${i}" style="left:${x};top:${y}">${offset+i+1}</button>`
    }).join('')}</div>
    ${stageTabs(s)}${chapters(s).length>4?focusSelect(s):''}<h3>${esc(n.title)}</h3><p>${esc(n.body)}</p><p><b>What we need.</b> ${esc(n.need)}</p>
    ${links(pill('Follow this milestone ↓','go','chain'),askAI(2,'What is missing? ↗'),button('All illustrations ↗','zoom','bridge'))}`,'mapdialog']
}
export function panel(s,name){
  const n=current(s),g=gallery[s.slide],c=study(s)?.cover
  switch(name){
    case 'editor':return editor(s)
    case 'tour':return guide(s)
    case 'story':return ['Fictional cover story / '+n.topic,`<h2>${c[0]} <em>${c[1]}</em></h2>${photo(c[6])}
      <p>${c[3]}</p><p>${c[4]}</p>${question(n)}<p>${c[5]}</p><p><b>At this milestone.</b> ${esc(n.need)}</p>
      ${links(pill('Try the case ↓','go','lab'),askAI(12,'Ask about the story ↗'),button('Review ↓','go','review'))}`,'feature']
    case 'detail':return ['Milestone '+num(s.stage)+' / '+n.phase+(n.example?' · Fiction':''),`<h2>${esc(n.title)}</h2>${photo(n.art)}
      <p>${esc(n.body)}</p><p><b>What we need.</b> ${esc(n.need)}</p><p><b>${n.track==='evaluation'?'Possible decision':'Ready when'}.</b> ${esc(n.check)}</p>
      ${question(n)}<p><b>How to help.</b> ${esc(n.contribute)}</p>
      <p class="by">${n.example?fictional:'Editorial review questions do not establish completion.'} ${source(n)}</p>
      ${links(pill('Ask your AI ↗','launch',0),chapters(s).length>1?button(s.stage?'Compare with previous ↓':'Compare with next ↓','neighbor'):'',pin(s,n))}`,'brief']
    case 'help':return ['Editorial studies',`<h2>Reading the <em>roadmap.</em></h2><p>${fictional}</p>
      <p>The four stages describe a possible investigation. They do not assign work or change the financial contract.</p>${anchor('Official priorities','planning')}`]
    case 'zoom':return ['Illustration / '+num(s.slide)+' of '+gallery.length,
      `${drawing(g.key,true)}<h3>${g.title}</h3><p>${g.caption}</p><div class="kicker">${button('← Previous','flip',-1)}${button('Read in context ↓','context') }${button('Next →','flip',1)}</div>`,'zoom']
  }
}

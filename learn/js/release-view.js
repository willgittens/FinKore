// SPDX-License-Identifier: MPL-2.0
import { gallery, ai } from './release-edition.js'
import { releaseCatalog, newReader, roles, profiles, selected, pair, filtered, checklist, sums, euros, experiment, fields, matrixRows, limit, dateOf, nextStep } from './release-model.js'
import { configure } from './release-prompts.js'

const repo='https://github.com/willgittens/FinKore'
const markdown=repo+'/blob/main/docs/releases/README.md'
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
  const src='img/'+image, special=image.startsWith('release/')||image==='implementation/trays'||image==='contributing/edit'
  const candidates=special?[384,768,1536].map(w=>src+'-'+w+'.webp '+w+'w') :
    small?[src+'-384.webp 384w',src+'.webp '+width+'w']:[]
  const size=large?'90vw':special?'(max-width:780px) 90vw, 48vw':'(max-width:780px) 75vw, 32vw'
  const sources=candidates.length ? ` srcset="${candidates.join(', ')}" sizes="${size}"` : ''
  const loading=large?'':key==='lens'?' fetchpriority="high"':' loading="lazy"'
  return `<img src="${src}${special?'-768':''}.webp"${sources} width="${width}" height="${height}" alt="${title}"${loading}>`
}
const photo = key => `<button class="drawing" data-action="${art(key).points.length?"tour":"zoom"}" data-value="${key}" aria-label="Explore · ${art(key).title}">${drawing(key)}</button>`

const anchor=(label,id)=>`<a href="#${id}">${label} ↓</a>`

const heading=n=>esc(n.headline).replace('|',' <em>')+(n.headline.includes('|')?'</em>':'')
const source=n=>`<a href="#${n.id}">Source ↗</a>`
const read=(n,t='Read note ↗')=>button(t,'detail',n.id)
const investigate=n=>button('Ask your AI ↗','investigate',n.id)
const compare=(s,n)=>s.editions.length>1?button('Compare →','compare',n.id):''
const label=t=>`<div class="kicker">${tag(t)}${anchor('Official notes','history')}</div>`
const numbered=i=>String(i+1).padStart(2,'0')
const listName=notes=>notes.map(n=>esc(n.label)).join(' / ')
function range(s,values=s){
  const names=s.editions.map(n=>esc(n.label))
  if(names.length<2)return '<p>Comparisons need two editions.</p>'
  return `<div class="range">${select('from','From',names.slice(0,values.to),values.from)}<span>→</span>
    ${select('to','To',names.slice(values.from+1),values.to-values.from-1)}</div>`
}
function opening(s){
  const [a,b]=selected(s,1),changes=selected(s,2).slice(1),v=s.perspective
  return `<div class="readgrid"><article>${tag('Compare editions / Release history')}
    <h2>${a?'What changed <em>since '+esc(a.label)+'?</em>':'Explore the <em>release history.</em>'}</h2>${photo('lens')}
    <p class="stand">${['Follow the changes between editions and find the checks that matter to your team.','Which claims can you trace back to a source?','Choose a role to see what deserves a second look.'][v]}</p></article>
    <aside>${label('Your reading range')}${range(s)}${a?`${tabs('perspective',['Changes','Evidence','Next steps'],v)}
    <div class="diff" aria-live="polite">${v===2?button('Reading as '+roles[s.role]+' · change ↗','roles'):''}
    ${changes.map(n=>read(n,`<b>${esc(n.label)}</b><span>${esc([n.change,n.evidence,nextStep(n,s.role)][v])}</span><i>↗</i>`)).join('')}</div>
    ${links(pill('Compare side by side ↗','pair'),askAI(5))}
    <p class="by">Selected notes after ${esc(a.label)} through ${esc(b.label)}. Drafts excluded.</p>`:
    s.focus?links(read(s.focus),investigate(s.focus)):'<p>No editions available. Check the original history below.</p>'}</aside></div>`
}
function cover(s){
  const n=s.editions[s.to],draft=s.records.find(t=>t.id==='unreleased')
  if(!n)return ''
  return `<div class="release-cover"><article>${tag('The cover story / '+esc(n.label)+' · '+n.status)}
    <h2>${heading(n)}</h2><p>${esc(n.question+' '+n.change)}</p>
    ${links(pill('Read the story ↗','detail',n.id),investigate(n))}</article><figure>${photo('press')}
    <figcaption>Fig. 02 &nbsp; / &nbsp; ${dateOf(n)} · ${n.topic} &nbsp; ${button('Explore ↗','tour','press')}</figcaption></figure></div>
    <div class="idx">${tag('In this edition')}${anchor('The timeline','chain')}${anchor('Version matrix','matrix')}
    ${anchor('Your review','draft')}${draft?read(draft,'Unreleased ↗'):''}</div>`
}
function timeline(s){
  const n=s.editions[s.reading],count=s.editions.length
  if(!n)return ''
  const start=Math.max(0,Math.min(count-4,s.reading-2))
  const phase=i=>i===s.from?'From':i===s.to?'To':i>s.from&&i<s.to?'In range':'Outside range'
  const chapters=s.editions.slice(start,start+4).map((t,j)=>{
    const i=start+j
    return `<article>${photo(t.art)}<button class="step" data-action="chapter" data-value="${i}" aria-pressed="${i===s.reading}"><span>${esc(t.label)}</span>${t.short}<b>${i===s.reading?'↓':'→'}</b></button>
      <span class="phase ${i>=s.from&&i<=s.to?'active':''}">${phase(i)} · ${dateOf(t)}</span></article>`
  })
  return `${label('Illustrated history / '+esc(pair(s)||n.label))}<h2>One archive. <em>Many chapters.</em></h2>
    <p class="stand">Follow the financial contract and the project that documents it. Earlier snapshots describe tooling that may have since been retired.</p>
    <div class="four steps">${chapters.join('')}</div>
    <div class="layer"><article>${tag(esc(n.label)+' / '+n.status)}<h3>${esc(n.headline.replace('|',' '))}</h3><p>${esc(n.change)}</p></article>
    <aside><b>${esc(n.question)}</b><p>${esc(n.evidence)}</p>${links(read(n),compare(s,n),button('Ask your AI ↗','trace',n.id))}</aside></div>
    <div class="track">${s.reading?button('← Previous','chapter',s.reading-1):'<span></span>'}
    <label>Chapter <select data-field="chapter" aria-label="Timeline chapter">${s.editions.map((item,i)=>
      `<option value="${i}"${i===s.reading?' selected':''}>${i+1} of ${count} · ${esc(item.label)}</option>`).join('')}</select></label>${s.reading<count-1?button('Next →','chapter',s.reading+1):button('Back to start ↺','chapter',0)}</div>`
}
function matrix(s){
  if(s.editions.length<2)return '<h2>Version <em>matrix.</em></h2><p>A comparison needs two editions.</p>'
  const notes=selected(s,s.mode+1),rows=matrixRows(s)
  return `${label('Version matrix / '+roles[s.role])}<h2>What did each <em>edition add?</em></h2>
    <div class="switches">${tabs('mode',['Endpoints','Full interval','Reading list'],s.mode)}${tabs('role',roles,s.role)}</div>
${notes.length<2?'<p class="response">Choose at least two editions to compare. '+anchor('Choose editions','archive')+'</p>':`
    <p class="by cue">Scroll across to see more editions →</p>
    <div tabindex="0" role="region" aria-label="Comparison by edition" class="columns" style="--num:${notes.length}">
    ${notes.map((n,i)=>`<article data-note="${n.id}">${tag(esc(n.label)+' / '+n.status)}<h3>${n.short}</h3>
      ${fields.map(k=>`<div class="rowNote"><b>${k}</b><p>${esc(rows[i][k])}</p></div>`).join('')}
      <div class="links">${read(n,'Open edition ↗')}${source(n)}</div></article>`).join('')}</div>
    <p class="response"><b>Check compatibility.</b> ${limit}</p>
    <div class="strip">${links(pill('Compare with AI ↗','launch',[5,6,13][s.mode]),button('Export CSV ↓','save','csv'),button('Export JSON ↓','save','json'))}
    ${anchor('Review with your team','draft')}</div>`}`
}
function impact(s){
  const [title,end,lead,image]=profiles[s.role],items=checklist(s)
  return `<div class="writing"><article>${tag('Impact review / '+roles[s.role])}<h2>${title} <em>${end}</em></h2>
    ${photo(image)}<p class="stand">${lead}</p>${links(anchor('Try the split','lab'),askAI(9))}</article>
    <aside>${label('Review checklist')}${tabs('role',roles,s.role)}
    ${!items.length?'<p>Review requires a pair of editions.</p>':`<div class="kicker"><h3>${esc(pair(s))}</h3>${button('Change range ↗','range')}</div>
    <div class="todo">${items.map((c,i)=>check('mark'+i,'<span>'+esc(c.text)+'</span>',c.checked)).join('')}</div>
    <p class="by" id="progress" role="status">${items.filter(c=>c.checked).length} of ${items.length} reviewed · ${roles[s.role]}</p>
    ${links(pill('Save review ↓','save','review'),askAI(11,'Review with AI ↗'))}<p class="by">Personal checks only. Confirm changes in the official notes.</p>`}</aside></div>`
}
function lab(s){
  const {a,b,n,rule,note}=experiment(s)
  return `<article>${tag('Reader exercise / Fictional policy')}<h2>Same total. <em>Same split?</em></h2>
    <p>Two teams divide a payment between three people. Could both pass a test that checks only the sum?</p>
    ${photo(s.priority?'balances':'envelopes')}<p class="by">A test design example. The two splits do not represent release behavior.</p></article>
    <aside><b>Split a payment</b>${tabs('amount',sums.map(euros),s.amount)}<b>Who has priority?</b>${tabs('priority',['A first','C first'],s.priority)}
    <div aria-live="polite"><table class="delta"><caption>${rule}</caption><thead><tr><th>Account</th><th>Expected</th><th>Reversed</th></tr></thead>
    <tbody>${['A','B','C','Total'].map((t,j)=>`<tr><th scope="row">${t}</th><td>${euros(a[j]??n)}</td><td class="${a[j]!==b[j]?'wrong':''}">${a[j]!==b[j]?'≠ ':''}${euros(b[j]??n)}</td></tr>`).join('')}</tbody></table>
    <p class="response">${note}</p></div>${links(pill('Ask about this split ↗','launch',10),askAI(20,'Draft a test ↗'))}</aside>`
}

function entry(s,n){
  const saved=s.saved.has(n.id)
  return `<article class="entry" data-note="${n.id}"><div><b>${esc(n.label)}</b><p>${dateOf(n)}</p>
    ${n.draft?'':`<button class="save" aria-pressed="${saved}" aria-label="Reading list · ${esc(n.label).replaceAll('"','&quot;')}" data-action="pin" data-value="${n.id}">${saved?'✓ Saved':'+ Save'}</button>`}</div>
    ${photo(n.art)}<div>${tag(n.topic)}<h3>${esc(n.headline.replace('|',' '))}</h3><p>${esc(n.change)}</p></div>
    ${n.draft?links(read(n,'Preview draft ↗'),investigate(n)):links(read(n,'Read ↗'),compare(s,n),investigate(n))}</article>`
}
export function archiveRows(s){
  const saved=selected(s,3),matches=filtered(s),rows=matches.filter(n=>!n.draft),drafts=matches.filter(n=>n.draft)
  const shown=matches.filter(n=>n.id!=="unreleased").slice(0,s.limit)
  const pending=drafts.find(n=>n.id==='unreleased')
  if(pending){
    if(s.topics[s.topic]==='Draft'&&!s.oldest)shown.unshift(pending)
    else shown.push(pending)
  }
  const more=matches.length-shown.length
  return `<div id="bookmarks"><div class="strip"><b>Reading list · ${listName(saved)||'Empty'}</b>
    ${links(s.editions.length>1?button('Use interval','useInterval'):'',saved.length>1?button('Compare list ↑','showMatrix',2)+askAI(13):'')}</div>
    ${saved.length<2?'<p class="by">Choose at least two editions to compare.</p>':''}</div>
    <div id="indexRows"><p class="by" role="status">${rows.length} editions (including ${rows.filter(n=>n.status==='Release candidate').length} candidates) · ${drafts.length} separate drafts · Showing ${shown.length} of ${matches.length}</p>
    ${shown.map(n=>entry(s,n)).join('')||'<p>No editions found. '+button('Clear filters','clear')+'</p>'}
    ${more?button('Show all '+matches.length+' results ↓','more'):''}</div>`
}
function archive(s){
  return `<div class="archiveHead"><article>${tag('Archive / Release history')}<h2>Find <em>an edition.</em></h2>
    <p>Search by version, date or subject. Add editions to a reading list to compare them, even when they are not consecutive.</p>
    ${links(button('Illustrated guide ↗','tour','books'),button('All illustrations ↗','zoom','books'))}</article>${photo('books')}</div>
    <div class="filterrow"><input type="search" aria-label="Search release archive" placeholder="Search versions, dates or subjects…" autocomplete="off" data-field="query">
    ${tabs('topic',s.topics,s.topic)}${button(s.oldest?'Oldest first ↑':'Newest first ↓','order')}</div>
    <div class="filters">${check('onlyRange','Selected interval only',s.onlyRange)}${check('onlySaved','Reading list only',s.onlySaved)}${button('Clear filters','clear')}</div>
    <div class="results">${archiveRows(s)}</div>
    <div class="idx"><a href="roadmap.html">Roadmap →</a>${tag('Verify at source')}${anchor('Original notes','history')}${link('Repository',repo)}${link('Markdown',markdown)}<a href="#top">Back to top ↑</a></div>`
}
function ask(s){
  const group=ai.groups.findIndex(([,ids])=>ids.includes(s.task))
  return `<article>${tag('Ask your AI / 24 prompts')}<h2>What would you <em>ask next?</em></h2>
    <p>Compare a pair, trace an interval or bring your reading list. Review the text and take it to your own AI.</p>${photo('desk')}
    <p class="by">Nothing is sent automatically. Your choices stay in this tab until reload.</p></article>
    <div>${tag('Choose a starting point')}${tabs('group',ai.groups.map(g=>g[0]),group)}
    <div class="taskrows">${ai.groups[group][1].map((id,i)=>row(ai.tasks[id-1].title,'task',id,id===s.task,i)).join('')}</div>
    <p class="guide">${ai.tasks[s.task-1].instruction}</p><p class="by">${ai.scopes[s.scope]} · ${listName(selected(s,s.scope))||'Choose your notes'}</p>
    ${links(pill('Review & edit prompt ↗','editor'),button('Back to comparison ↑','go','case'))}</div>`
}
export const sections={case:opening,invite:cover,chain:timeline,matrix,draft:impact,lab,archive,ask}
export function releaseBody(id,html){
  const s=newReader(releaseCatalog(html))
  configure(s,s.editions.length>1?5:1)
  return `<div class="release-notes"><div class="row mast"><h1 id="${id}">Release <em>Notes</em></h1>
    <nav class="links" aria-label="Release Notes">${anchor('Compare','case')}${anchor('Timeline','chain')}${anchor('Impact','draft')}${anchor('Archive','archive')}${button('Ask your AI ↗','editor')}</nav></div>
    <noscript>Read the complete history and source below. Interactive comparisons need JavaScript. ${anchor('Read notes','history')}</noscript>
    ${Object.entries(sections).map(([name,render])=>`<section id="${name}" tabindex="-1" aria-label="${({case:'Comparison',invite:'Cover story',chain:'Timeline',matrix:'Version matrix',draft:'Impact review',lab:'Split exercise',archive:'Release archive',ask:'Ask your AI'})[name]}">${render(s)}</section>`).join('\n')}
    <div class="announcement" role="status"></div>
    <dialog aria-labelledby="dialogtag"><div class="row"><small id="dialogtag"></small><button aria-label="Close" data-action="close" class="close">×</button></div>
    <div class="panel"></div><div id="copyMessage" role="status"></div></dialog></div>`
}

function editor(s){
  const task=ai.tasks[s.task-1]
  const scope=task.fixedScope?`<p class="by">Scope · ${task.scope}</p>`:select('scope','Scope',ai.scopes,s.scope)
  const controls=s.scope===0?select('focus','Focus edition',s.records.map(n=>esc(n.label)),s.records.indexOf(s.focus)):
    s.scope===3?`<div class="checks selection">${s.editions.map((n,i)=>check('saved'+i,esc(n.label),s.saved.has(n.id))).join('')}</div>`:range(s)
  return ['Ask your AI / Release Notes',`<h2>Prepare <em>your prompt.</em></h2>
    ${button('Jump to prompt ↓','jump','','jump')}<div class="editgrid"><div>
    ${select('task','Task',ai.tasks.map(t=>t.title),s.task-1)}${scope}${controls}
    ${s.roleIncluded||s.checklist?select('role','Review role',roles,s.role):''}
    <div class="checks">${check('story','Story details',s.story)}${check('questions','Open questions',s.questions)}
    ${check('roleIncluded','Review role',s.roleIncluded)}${check('split','Split example',s.split)}
    ${s.scope===2?check('checklist','My checklist',s.checklist):''}</div>
    ${s.split?button('Change the split →','go','lab'):''}
    <details><summary>Inspect context</summary><p class="by excerpt"></p></details>
    <label>Your question<textarea rows="2" id="question" autocomplete="off" placeholder="What evidence would a reader need?"></textarea></label>
    <div class="half">${select('language','Language',ai.languages,s.language)}${select('audience','Audience',ai.audiences,s.audience)}
    ${select('output','Output',ai.formats,s.output)}${select('depth','Depth',ai.depthNames,s.depth)}</div></div>
    <div class="preview"><p class="notice" role="status"></p><label>Editable prompt<textarea id="out" rows="16" autocomplete="off"></textarea></label>
    <div class="kicker"><span id="wc"></span>${button('Reset text','resetText')}</div>
    <div id="actions">${links(pill('Copy prompt','copy'),button('Save TXT ↓','save','prompt'),button('Save MD ↓','save','markdown'))}</div>
    <p class="by">Edits stay with these settings until reload. Check for private details before sharing. No automatic AI requests.</p>
    ${links(button('Review comparison →','go','case'),button('Clear question','clearQuestion'))}</div></div>`,'edit']
}
function story(s){
  const n=s.focus,i=s.editions.indexOf(n)
  return ['Edition / '+n.label,`<div class="story">${tag(dateOf(n)+' / '+n.status)}
    <h2>${esc(n.headline.replace('|',' '))}</h2>${photo(n.art)}<p>${esc(n.change)}</p>
    <div class="pull">${esc(n.question)}</div><details><summary>What the note supports</summary>
    <p>${esc(n.evidence)}</p><p><b>${roles[s.role]}.</b> ${esc(nextStep(n,s.role))}</p></details>
    <p class="by">${n.draft?'Draft only. Excluded from release comparisons.':limit}</p>
    ${links(i<0?button('Back to archive ↓','go','archive'):s.editions.length>1?pill(i?'Compare with previous →':'Compare with next →','compare',n.id):'',
      investigate(n),source(n),link('Markdown',markdown))}
    <details class="original" open><summary>Full note · ${esc(n.name)}</summary><div class="noteBody"></div></details>
    ${links(i>0?read(s.editions[i-1],'← Older'):'',i>=0&&i<s.editions.length-1?read(s.editions[i+1],'Newer →'):'',button('All notes ↓','go','archive'))}</div>`]
}
function side(s){
  const middle=selected(s,2).slice(1,-1)
  return ['Side by side / Release history',`<h2>${esc(pair(s)).replace('→','<em>→')}</em></h2><div class="twin">
    ${selected(s,1).map((n,i)=>`<article>${tag((i?'To ':'From ')+esc(n.label)+' · '+n.status)}
    ${photo(n.art)}<h3>${esc(n.headline.replace('|',' '))}</h3><p>${esc(n.change)}</p><p>${esc(n.evidence)}</p>
    ${links(read(n),source(n))}</article>`).join('')}</div>
    ${middle.length?'<p class="by">Between these editions · '+middle.map(n=>read(n,esc(n.label))+' '+esc(n.change)).join(' ')+'</p>':''}
    <p class="response">${limit}</p>${links(pill('Compare with AI ↗','launch',5),button('Full interval ↓','showMatrix',1),button('Save TXT ↓','save','pair'))}`,'pairDialog']
}
export function panel(s,name){
  const g=art(s.art)
  switch(name){
    case 'detail':return story(s)
    case 'pair':return side(s)
    case 'roles':return ['Your role',`<h2>What do you <em>work on?</em></h2>${tabs('role',roles,s.role)}`]
    case 'range':return ['Reading range',`<h2>Change <em>the range.</em></h2>${range(s,s.pending)}${links(pill('Use this range →','apply'),button('Cancel','close'))}`]
    case 'editor':return editor(s)
    case 'tour':return ['Illustrated guide / '+(s.point+1)+' of 3',`<h3>${g.title}</h3>
      <div class="diagram">${drawing(g.key,true)}${g.points.map((p,i)=>`<button class="pin" data-action="point" data-value="${i}" aria-label="${p.name}" aria-pressed="${s.point===i}" style="left:${p.xPercent}%;top:${p.yPercent}%">${i+1}</button>`).join('')}</div>
      ${tabs('point',g.points.map(p=>p.name),s.point)}<p>${g.points[s.point].text}</p>
      <p class="by">${g.key==='books'?'Reading list · '+(listName(selected(s,3))||'Empty'):g.key==='press'?esc(s.editions[s.to].name):esc(pair(s))}</p>
      ${links(s.point<2?pill('Next detail →','point',s.point+1):pill('Read in context ↓','go',g.section),button('All illustrations ↗','zoom',g.key))}`,'inspect']
    case 'zoom':return ['Illustration / '+numbered(gallery.indexOf(g))+' of '+gallery.length,
      `${drawing(g.key,true)}<h3>${g.title}</h3><p>${g.caption}</p><div class="kicker">${button('← Previous','flip',-1)}${button('Read in context ↓','go',g.section)}${button('Next →','flip',1)}</div>`,'zoom']
  }
}

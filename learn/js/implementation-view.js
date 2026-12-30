// SPDX-License-Identifier: MPL-2.0
import { domains, examples, layers, checklist, gallery, labels, coords, detail, bios, ai } from './implementation-edition.js'
import { newDesk, current, inputs, fields, sample, expected, display, matches, simulate, variants, modelName, observation, manualDelta, manualOptions, quiz, quizArt, layerText, money, plan, diagnosis, commands } from './implementation-model.js'
import { configure, scope } from './implementation-prompts.js'

const repo='https://github.com/willgittens/FinKore'
const nextSteps=[['Understand the rule','chain'],['Predict a result','lab'],['Compare outputs','draft'],['Prepare a prompt','ask'],['Plan a test','guide']]
const references=['coredoc.html','specification.html','conformance.html']
const headline=s=>s.domain?examples[s.domain].title:['No remainder.','One cent.','Two cents.'][s.amounts[current(s)]%3]
const numbered=i=>String(i+1).padStart(2,'0')
const tag=t=>'<small>'+t+'</small>'

const escapeText = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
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
  const src='img/'+image, special=image.startsWith('implementation/')||image==='contributing/edit'
  const candidates=special?[384,768,1536].map(w=>src+'-'+w+'.webp '+w+'w') :
    small?[src+'-384.webp 384w',src+'.webp '+width+'w']:[]
  const size=large?'90vw':special?'(max-width:780px) 90vw, 48vw':'(max-width:780px) 75vw, 32vw'
  const sources=candidates.length ? ` srcset="${candidates.join(', ')}" sizes="${size}"` : ''
  const loading=large?'':key==='trays'?' fetchpriority="high"':' loading="lazy"'
  return `<img src="${src}${special?'-768':''}.webp"${sources} width="${width}" height="${height}" alt="${title}"${loading}>`
}
const photo = key => `<button class="drawing" data-action="zoom" data-value="${key}" aria-label="Enlarge · ${art(key).title}">${drawing(key)}</button>`

const anchor=(label,id)=>`<a href="#${id}">${label} ↓</a>`
const domainTabs=s=>tabs('domain',domains,s.domain)
const inputTabs=s=>tabs('input',inputs(s),current(s))

function opening(s){
  const d=s.domain,e=examples[d],v=sample(s)
  return `<div class="readgrid"><article>${tag('Worked example / '+domains[d])}<h2>${headline(s)} <em>${e.emphasis}</em></h2>
    <figure class="postal"><button class="drawing" data-action="inspect" data-value="0" aria-label="Explore the illustration">${drawing(e.hero)}</button>
    <figcaption>${fields[d].map((n,j)=>'<span>'+n+' &nbsp;<b>'+v.values[j]+'</b></span>').join('')}</figcaption></figure>
    <div class="figlinks">${button('Explore the drawing ↗','inspect',0)}${button('All illustrations ↗','zoom',e.hero)}</div></article>
    <aside>${tag('Try it / Fictional exercise')}${domainTabs(s)}<p class="stand">${e.question}</p><p class="rule">${e.rule}</p>
    <div class="kicker"><h3>${e.input}</h3>${d?'':button('Custom +','custom')}</div>${inputTabs(s)}
    <div><div class="summary"><span>${['Total allocated','Decision','Write'][d]}</span><strong>${v.summary}</strong></div><p class="response">${v.note}</p></div>
    ${links(pill('Compare implementations ↓','go','draft'),button('All inputs ↗','all'))}
    ${links(button('Trace the rule ↓','go','chain'),askAI(2))}</aside></div>`
}
function paths(){
  return `<div class="idx"><small>${button('Choose a task · Find ↗','search')}</small>
    ${nextSteps.map(([n,k],j)=>button('<span>'+numbered(j)+'</span> '+n+' →','go',k)).join('')}</div>`
}
function chain(s){
  const i=s.layer,e=examples[s.domain],v=sample(s)
  const ref=i===3?anchor('Open implementation workflow','recommended-workflow'):
    link('Open '+['CoreDoc','Specifications','Conformance'][i],references[i])
  return `<div class="kicker">${tag('Illustrated reading order / '+domains[s.domain])}${button('Switch example ↗','switch')}</div>
    <h2>From the rule <em>to your code.</em></h2><p class="stand">${e.question} Select a step to see what it adds.</p>
    <div class="four steps">${layers.map(([n,k],j)=>`<article>${photo(k)}<button class="step" aria-pressed="${i===j}" data-action="layer" data-value="${j}"><span>${numbered(j)}</span>${n}<b>${i===j?'↓':'→'}</b></button></article>`).join('')}</div>
    <div class="layer"><article>${tag(numbered(i)+' / '+layers[i][0]+' · illustrative')}<h3>${layers[i][2]}</h3>
    <p>${layerText(s)[i]}</p>${links(ref)}</article><aside><b>${v.input}</b><p>${[e.rule,v.text,e.adapter,modelName(s.domain,s.model)+' · '+diagnosis(s)][i]}</p>
    ${links(i<3?button('Next step →','advance',i+1):button('Check adapter →','go','draft'),button('Try it →','go','case'),askAI(5))}</aside></div>`
}
function challenge(s){
  const d=s.domain,v=sample(s),{options,right,guess}=quiz(s)
  const q=['How much should A receive?','Should the payment go through?','What stays on file?'][d]
  const feedback=guess==null?'<p class="by">Choose an answer to reveal the reasoning.</p>':
    `<p class="response"><b>${options[guess]===right?'Exactly.':'The expected result is '+right+'.'}</b> ${v.note}</p>`
  return `<article>${tag('A quick check / '+domains[d])}<h2>${q}</h2><p>${v.input}. ${examples[d].rule}</p>
    ${tabs('predict',options,guess)}<div>${feedback}</div>
    ${links(button('Next input →','next'),askAI(10),guess==null?'':button('Try again','retry'))}</article>
    <aside>${photo(quizArt[d])}<p class="by">${['Who gets the difference?','How many distinct people signed?','Did the version change?'][d]}</p></aside>`
}

const headers=names=>'<thead><tr>'+names.map(n=>'<th scope="col">'+n+'</th>').join('')+'</tr></thead>'
const verdict=ok=>ok?'<td>Match</td>':'<td class="wrong">Differs</td>'
function comparisonTable(s){
  const d=s.domain,v=sample(s),mine=observation(s)
  const names=[...variants],raw=variants.map((_,m)=>simulate(s,m))
  if(mine){names.push('Yours');raw.push(mine)}
  const cols=raw.map(r=>display(d,r))
  const numeric=values=>d?values:[...values,values.reduce((sum,n)=>sum+n,0)]
  const baseline=numeric(v.raw),observed=raw.map(numeric)
  const rows=v.values.map((value,i)=>{
    const label=(!d&&i<3?'<span class="acct">Account </span>':'')+(fields[d][i]??'Total')
    const cells=cols.map((col,j)=>observed[j][i]!==baseline[i]?
      '<td class="wrong">≠ '+col[i]+'</td>':'<td>'+col[i]+'</td>').join('')
    return `<tr><th scope="row">${label}</th><td>${value}</td>${cells}</tr>`
  })
  return `<table class="delta wide"><caption>${v.input}</caption>${headers(['Field','Expected',...names])}
    <tbody>${rows.join('')}<tr class="verdict"><th scope="row">Result</th><td>—</td>
    ${raw.map(r=>verdict(matches(v.raw,r))).join('')}</tr></tbody></table>`
}
function matrix(s){
  return `<table class="delta wide"><caption>Each row starts from the same initial state.</caption>
    ${headers(['Input',...variants])}<tbody>${inputs(s).map((n,i)=>`<tr>
      <th scope="row">${button(n+(i===current(s)?' ✓':''),'matrix',i)}</th>
      ${variants.map((_,m)=>verdict(matches(expected(s,s.domain,i),simulate(s,m,s.domain,i)))).join('')}</tr>`).join('')}</tbody></table>`
}
function compare(s){
  const d=s.domain,mine=observation(s)
  return `<div class="kicker">${tag('Comparison / Local simulation')}${button('How to read this ↗','legend')}</div>
    <h2>Same input. <em>Same result?</em></h2><p class="stand">${['An extra cent can land in the wrong account even when the books balance.','Two sign-offs can hide a single reviewer. Look at the release decision as well as the count.','A successful write can hide a stale version. Check what the next reader would see.'][d]}</p>
    <div class="selector">${domainTabs(s)}${inputTabs(s)}</div>
    <div class="roster">${examples[d].implementations.map((n,j)=>`<button aria-pressed="${j===s.model}" data-action="model" data-value="${j}"><strong>${variants[j]}</strong><span>${n}<i>${bios[d][j]}</i></span></button>`).join('')}</div>
    <div class="tablewrap" tabindex="0" role="region" aria-label="Compare implementation outputs">${comparisonTable(s)}</div>
    <div class="strip">${links(button(mine?'Edit your result ↗':'+ Add your result','mine'),mine?button('Remove mine','remove'):'',button('Download CSV ↓','save','csv'))}${askAI(9,'Compare with AI ↗')}</div>
    <div class="diagnose"><article>${tag('Inspect / '+modelName(d,s.model))}<h3>${matches(expected(s),simulate(s))?'What could this input miss?':'Where does it diverge?'}</h3><p>${diagnosis(s)}</p>
${mine?'<p class="response"><b>Your result.</b> '+manualDelta(s)+'</p>':''}
    ${links(pill('Inspect test ↗','test'),askAI(8),mine?askAI(15,'Review my result ↗'):'')}</article>
    <aside>${tag('Across all inputs')}${matrix(s)}<p class="by">Select an input to see its values. A match here covers only the fields in this exercise.</p></aside></div>
    <div class="idx">${tag('Take it with you')}${button('All simulations · JSON ↓','save','json')}${askAI(14,'Build a regression test ↗')}${button('Start a checklist ↓','go','guide')}</div>`
}
function ask(s){
  const task=ai.tasks[s.task-1],group=ai.groups.findIndex(([name])=>name===task.group)
  return `<article>${tag('Ask your AI / 24 prompts')}<h2>What would you <em>ask next?</em></h2>
    <p>Trace a rule, compare adapters or investigate a mismatch. You choose the context. Copy a prompt into your own AI. Nothing is sent from this page.</p>${photo('desk')}</article>
    <div>${tag('Choose a starting point')}${tabs('group',ai.groups.map(g=>g[0]),group)}
    <div class="taskrows">${ai.groups[group][1].map((id,i)=>row(ai.tasks[id-1].title,'task',id,s.task===id,i)).join('')}</div>
    <p class="guide">${task.instruction}</p><p class="by">${s.simulations?'Simulated results included · Check the wording before copying.':'Simulated results excluded.'}</p>
    ${links(pill('Review &amp; edit prompt ↗','editor'),button('Comparison ↑','go','draft'))}</div>`
}
function guide(){
  return `<article>${tag('Reference / Read by task')}<h2>Ready to <em>implement?</em></h2>
    <p>Keep one acceptance case beside you. Decide what a reader could observe without knowing which language you chose.</p>
    ${photo('edit')}${links(anchor('Full technical guide','technical'),link('Repository',repo))}</article>
    <aside>${tag('Chapter index')}${checklist.map(([n,t],i)=>`<details><summary>${numbered(i)} &nbsp; ${n}</summary><p>${t}</p>
    ${i===4?button('View commands ↗','commands'):button('Inspect this step →','focusLayer',[0,3,2,2][i])}</details>`).join('')}
    ${links(pill('My checklist ↗','checklist'),askAI(11))}</aside>`
}

export const sections={case:opening,paths,chain,lab:challenge,draft:compare,ask,guide}
export function implementationBody(id){
  const s=newDesk()
  configure(s,2)
  return `<div class="implementation"><div class="row mast"><h1 id="${id}">Implementation <em>Guide</em></h1>
    ${links(anchor('Examples','case'),anchor('Steps','chain'),anchor('Compare','draft'),anchor('Checklist','guide'),button('Ask your AI ↗','editor'))}</div>
    ${Object.entries(sections).map(([name,render])=>`<section id="${name}" tabindex="-1">${render(s)}</section>`).join('\n')}
    <div class="announcement" role="status"></div>
    <dialog aria-labelledby="dialogtag"><div class="row"><small id="dialogtag"></small><button aria-label="Close" data-action="close" class="close">×</button></div>
    <div class="panel"></div><div id="copyMessage" role="status"></div></dialog></div>`
}

function editor(s){
  const models=examples[s.domain].implementations
  const focus=!s.simulations?'':s.task===13?
    `<div class="half">${select('left','First implementation',models,s.left)}${select('right','Second implementation',models,s.right)}</div>`:
    scope(s).length===1?select('model','Simulation',models,s.model):''
  return ['Ask your AI / '+domains[s.domain],`<h2>Prepare <em>your prompt.</em></h2>
    ${button('Jump to prompt ↓','jump','','jump')}<div class="editgrid"><div>
    ${select('task','Task',ai.tasks.map(t=>t.title),s.task-1)}
    <div class="half">${select('domain','Domain',domains,s.domain)}${select('input','Input',inputs(s),current(s))}</div>
    ${focus}<div class="checks">${check('selectedCase','Selected case',s.selectedCase)}
    ${check('comparisonSet',s.task===4?'All domains':'All inputs',s.comparisonSet)}
    ${check('useLayers','Four layers',s.useLayers)}${check('simulations','Simulations',s.simulations)}
    ${check('useList','Checklist',s.useList)}${observation(s)?check('manual','Your result',s.manual):''}</div>
    ${s.task===15&&!observation(s)?button('Add my result ↗','mine'):''}
    ${s.useLayers?select('layer','Focus layer',layers.map(l=>l[0]),s.layer):''}
    <details><summary>Inspect context</summary><p class="by excerpt"></p></details>
    <label>Your question<textarea rows="2" id="question" autocomplete="off" placeholder="What evidence would a reader need?"></textarea></label>
    <div class="half">${select('language','Language',ai.languages,s.language)}${select('audience','Audience',ai.audiences,s.audience)}
    ${select('output','Output',ai.formats,s.output)}${select('depth','Depth',ai.depthNames,s.depth)}</div>
    ${select('stack','Code preference',ai.stacks,s.stack)}</div>
    <div class="preview"><p class="notice" role="status"></p><label>Editable prompt<textarea id="out" rows="16" autocomplete="off"></textarea></label>
    <div class="kicker"><span id="wc"></span>${button('Reset text','resetText')}</div>
    <div id="actions">${links(pill('Copy prompt','copy','prompt'),button('Save TXT ↓','save','prompt'),button('Save MD ↓','save','markdown'))}</div>
    <p class="by">Edits stay with these settings until reload. Check for private details before sharing. No automatic AI requests.</p>
    ${links(button('Review comparison →','go','draft'),button('Clear question','clearQuestion'))}</div></div>`,'edit']
}

function inspect(s){
  const d=s.domain,e=examples[d],v=sample(s)
  return ['Reading the drawing / '+domains[d],`<h3>${headline(s)} <em>${e.emphasis}</em></h3>
    <div class="diagram">${drawing(e.hero,true)}${coords[d].map(([x,y],i)=>`<button class="pin" aria-label="${labels[d][i]}" aria-pressed="${i===s.pin}" style="left:${x}%;top:${y}%" data-action="inspect" data-value="${i}">${i+1}</button>`).join('')}</div>
    ${tabs('inspect',labels[d],s.pin)}<p>${detail[d][s.pin]}</p><p class="by">${v.input} → ${v.text}</p>
    ${links(s.pin<2?pill('Next detail →','inspect',s.pin+1):pill('Compare results →','go','draft'),askAI(2),button('Gallery ↗','zoom',e.hero))}`,'inspect']
}

export function searchItems(headings){
  return [...nextSteps.map(([n,k])=>[n,'go',k]),['Ask your AI','go','ask'],['Commands','commands'],['Checklist','checklist'],
    ['All inputs','all'],['Add your result','mine'],['Inspect test','test'],['Illustrations','zoom','trays'],
    ...domains.map((name,i)=>[name,'example',i]),...layers.map(([n],i)=>[n,'focusLayer',i]),
    ...checklist.map(([name],i)=>[name,'chapter',i]),...headings.map(h=>[h.textContent,'read',h.id]),
    ...ai.tasks.map(t=>[t.title,'launch',t.id])]
}
export function searchResults(items,query){
  return items.filter(([n])=>n.toLowerCase().includes(query.trim().toLowerCase()))
    .map(([n,action,value])=>'<p>'+button(escapeText(n)+' →',action,value)+'</p>').join('')||'<p>No results. Try “state”.</p>'
}

function manual(s){
  const d=s.domain,mine=observation(s)
  const controls=fields[d].map((name,i)=>{
    if(!d)return `<label>Account ${name} · EUR<input type="text" inputmode="decimal" autocomplete="off" placeholder="0.00" value="${mine?money(mine[i]).slice(1):''}"></label>`
    const values=['Choose…',...manualOptions[d][i]]
    return select('observed'+i,name,values,mine?values.indexOf(mine[i]):0)
  })
  return ['Manual observation / Local only',`<h2>Add <em>your result.</em></h2>
    <p>${sample(s).input}. Enter synthetic values only. Your entry stays with this input until reload. CSV and JSON include simulations only. You can include this result in a prompt for review.</p>
    <div class="entries">${controls.join('')}<p role="alert" id="error"></p>${pill('Compare my result →','observe')}</div>`]
}

export function panel(s,name){
  const d=s.domain
  switch(name){
    case 'editor':return editor(s)
    case 'inspect':return inspect(s)
    case 'mine':return manual(s)
    case 'search':return ['Find in this guide',`<label>Search tasks, domains, chapters and tools<input id="query" type="search" autocomplete="off" placeholder="Money, adapter, state…"></label><div id="found"></div>`]
    case 'custom':return ['Money / Split a payment',`<h2>Try <em>another amount.</em></h2>
      <p>Use a positive amount up to €999,999.99 with at most two decimal places. Use a point or comma for decimals, without thousands separators.</p>
      <div class="entries"><label>Amount in euros<input type="text" inputmode="decimal" autocomplete="off" id="amount" aria-describedby="error" value="${money(s.amounts[current(s)]).slice(1)}"></label>
      <p role="alert" id="error"></p>${pill('Split equally →','apply')}</div>`]
    case 'all':return [domains[d]+' / Sample cases',`<h2>Change <em>one input.</em></h2><p>${examples[d].rule}</p>
      ${inputs(s).map((_,i)=>{
        const v=sample(s,d,i)
        return `<article class="compareRow"><b>${v.input}</b><p>${v.text}</p><p>${v.note}</p>${button('Use this case →','use',i)}</article>`
      }).join('')}${links(askAI(3,'Compare with AI ↗'))}`]
    case 'switch':return ['Choose a worked example',`<h2>What needs <em>to hold?</em></h2>
      ${domains.map((n,i)=>`<article class="compareRow">${button(n+' →','switchTo',i)}<p>${examples[i].principle}</p></article>`).join('')}`]
    case 'legend':return ['Compare / Field notes',`<h2>Read <em>across a row.</em></h2>${photo('investigate')}
      <p>Expected comes from the example contract. I, II and III are fictional implementations. Select one to inspect its behavior. The ≠ mark flags an individual difference.</p>
      <p>Try a second input in the matrix. A single match cannot establish that two implementations are equivalent.</p>
      ${links(pill('Compare now ↓','go','draft'),askAI(9))}`]
    case 'test':return ['Test plan / '+domains[d],`<h2>Reproduce <em>the result.</em></h2>
      <p class="noteBody" tabindex="0">${plan(s)}</p>${links(pill('Save test ↓','save','test'),button('Copy test','copy','test'),askAI(7,'Draft with AI ↗'))}
      <p class="by">This test contains only the focused simulation. ${button('Illustration ↗','zoom','type')}</p>`]
    case 'checklist':return ['Implementation guide / Local checklist',`<h2>Before a <em>test run.</em></h2>
      <p>Use the repository guide for exact paths, commands and case IDs. This checklist is for preparation only.</p>
      <div class="reviewchecks">${checklist.map(([n,t],i)=>`<article class="compareRow">${check('completed'+i,'<b>'+n+'</b>',s.completed[i])}<p>${t}</p></article>`).join('')}</div>
      <p class="by" id="progress" role="status"></p>
      ${links(pill('Save checklist ↓','save','checklist'),link('Project files',repo),askAI(23,'Review with AI ↗'),button('View commands ↗','commands'))}`]
    case 'commands':return ['Local verification / Repository',`<h2>Check <em>your checkout.</em></h2>
      <p>Use Node 24.11.0 or later within the 24.x line. From the repository root, install locked dependencies and check the published artifacts.</p>
      ${commands.map((cmd,i)=>`<p><code>${cmd}</code> &nbsp; ${button('Copy','copy','cmd'+i)}</p>`).join('')}
      <p>These commands do not execute your implementation. Record its observed behavior separately.</p>
      ${links(link('Repository',repo),link('Contributor guide','contributing.html#set-up-and-verify'),button('Checklist ↗','checklist'))}`]
    case 'zoom':{
      const g=gallery[s.slide]
      return ['Illustration / '+numbered(s.slide)+' of '+gallery.length,
        `${drawing(g.key,true)}<h3>${g.title}</h3><p>${g.caption}</p><div class="kicker">
        ${button('← Previous','flip',-1)}${button('Read in context ↓','context')}${button('Next →','flip',1)}</div>`,'zoom']
    }
  }
}

// SPDX-License-Identifier: MPL-2.0
import { topics, cases, paths, experiments, perspectives, annotations, positions, gallery, paraphrase, reportURL, discuss, ai } from './reviewer-edition.js'
import { newDesk, observed, draft, exampleText, asNote, noteKey, introduction } from './reviewer-model.js'
import { passageLink, configure } from './reviewer-prompts.js'

const escapeText = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const links = (...items) => '<div class="links">'+items.join('')+'</div>'
const button = (label,action,value='',cls='') => `<button type="button" class="${cls}" data-action="${action}" data-value="${value}">${label}</button>`
const pill = (label,action,value) => button(label,action,value,'pill')
const link = (text,href) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`
const network = link('Visit Network','network.html#join')
const offer = pill('Offer to review ↗','interest')
const choose = button('Help me choose ↗','chooser')
const askAI = (task,label='Ask your AI ↗') => button(label,'launch',task)
const passages = ['Original entry','Approval']
const select = (name,label,values,current) => `<label>${label}<select data-field="${name}">${values.map((t,i)=>
  `<option value="${i}"${i===current?' selected':''}>${t}</option>`).join('')}</select></label>`
const tabs = (action,values,current) => `<div class="options">${values.map((t,i)=>
  `<button data-action="${action}" data-value="${i}" aria-pressed="${i===current}">${t}</button>`).join('')}</div>`
const check = (name,label,on,disabled=false) => `<label><input type="checkbox" data-field="${name}"${on?' checked':''}${disabled?' disabled':''}>${label}</label>`
const row = (label,action,i,active,n=i) => `<button data-action="${action}" data-value="${i}" aria-pressed="${active}"><span>0${n+1}</span>${label}<b aria-hidden="true">${active?'✓':'→'}</b></button>`

function drawing(key, large=false) {
  const {image,title}=gallery.find(g=>g.key===key)
  const src='img/'+image, responsive=['joint','human','clock','handoff'].includes(key)
  const sources=responsive ? ` srcset="${[384,768,1536].map(w=>src+'-'+w+'.webp '+w+'w').join(', ')}" sizes="${large?'90vw':'(max-width:780px) 90vw, (max-width:1280px) 55vw, 744px'}"` : ''
  const loading=large?'':key==='joint'?' fetchpriority="high"':' loading="lazy"'
  return `<img src="${src}${responsive?'-768':''}.webp"${sources} width="768" height="512" alt="${title}"${loading}>`
}
const photo = key => `<button class="drawing" data-action="zoom" data-value="${key}" aria-label="Enlarge · ${gallery.find(g=>g.key===key).title}">${drawing(key)}</button>`

function opening(s) {
  const i=s.topic, c=cases[i], picked=s.choices[i]
  const pins=positions[i].map(([x,y],j)=>`<button class="pin" data-action="pin" data-value="${j}" aria-label="Inspect ${c.options[j]}" title="${annotations[i][j]}" style="left:${x}%;top:${y}%" aria-pressed="${picked===j}">${j+1}</button>`)
  return `<div class="readgrid"><article><small>From the review desk &nbsp;/&nbsp; Fictional case 0${i+1}</small>
    <h2>${c.title}</h2><figure class="ill"><div class="board">${photo(c.art)}${s.marks?pins.join(''):''}</div>
    <figcaption><span>Fig. 0${i+1} &nbsp; / &nbsp; ${s.marks?'Select a number to inspect a record.':'Illustration only'}</span>${button(s.marks?'Hide notes':'Show notes','marks')}</figcaption></figure>
    <p class="stand">${c.text}</p></article><aside><small>Your turn / Choose a topic</small>${tabs('topic',topics,i)}
    <h3>${c.q}</h3><div class="records">${c.options.map((o,j)=>row(o,'record',j,j===picked)).join('')}</div>
    <div class="response">${c.feedback[picked]??'Pick a record to see what it can establish and what you would still need.'}</div>
    ${links(pill('Try the experiment ↓','go','experiment'),askAI(2))}
    ${links(button('Next case →','inspect',(i+1)%3),button('Draft a review ↓','start',1))}</aside></div>`
}

function lab(s) {
  const i=s.topic, e=experiments[i], j=s.conditions[i], values=observed(i,j)
  return `<article><small>Try it / Fictional variation 0${i+1}</small><h2>${e.title}</h2><p>${e.setup}</p>
    <div class="controlName">${e.label}</div>${tabs('condition',e.options,j)}</article>
    <aside><div class="kicker"><small>Observed records</small>${button('Reset ↺','reset')}</div>
    <div class="amounts">${e.cols.map((n,k)=>`<div>${n}<b>${values[k]}</b></div>`).join('')}</div>
    <h3>${e.verdict[j]}</h3><p>${e.why[j]}</p>
    ${links(button('Compare cases ↗','compareCases'),button('Draft this test ↓','start',2),askAI(10))}</aside>`
}

function invite() {
  return `<div class="invitation"><article><small>An invitation to practitioners</small>
    <h2>What did you <em>learn the hard&nbsp;way?</em></h2>
    <p>The first thing you checked may be the very thing another team forgot to record.</p>
    <p>The FinKore Expert Reviewer Program brings practical experience into the review of financial software. Start with one decision you know well. Explain what you would need to see before trusting it.</p>
    ${links(offer,askAI(0,'Find my angle ↗'))}</article>
    <figure>${photo('human')}<figcaption>Field notes &nbsp; / &nbsp; A second look at the books.</figcaption></figure></div>`
}

function reading(s) {
  const j=s.passage, local=href=>href.split('/').pop()
  return `<div><small>From Expert Reviews</small><h2>What a reviewer <em>brings.</em></h2>
    <p>Vandeir Silva’s review draws on his experience in banking operations and accounting reconciliation. These two observations come from the same report.</p>
    ${links(link('Read the original review',local(reportURL)),askAI(8,'Read both with AI ↗'))}</div>
    <article>${tabs('passage',passages,j)}<div class="sample"><div><h3>${j?'Who made the decision?':'Which entry changed?'}</h3>
    <p>${paraphrase[j]}</p></div>${photo('compare')}</div><p class="by">Editorial paraphrase · ${link('Source passage',local(passageLink(j)))}</p>
    ${links(button('Try a related example →','inspect',j),askAI(3,'Question this reading ↗'),button('Connect to case ↗','connect',j))}</article>`
}

function ways(s) {
  return `<div class="kicker"><small>Ways to contribute / Suggested formats</small>${choose}</div>
    <h2>One experience. <em>Three ways in.</em></h2>
    <div class="routes">${paths.map((v,j)=>`<article>${photo(v.art)}<small>0${j+1} / ${v.label}</small>
    <h3>${v.title}</h3><p>${v.copy}</p>${links(button(v.cta+' →','start',j),button('Ask your AI ↗','pathAI',j))}</article>`).join('')}</div>
    <div class="idx"><small>Try the same case three ways</small>${tabs('topic',topics,s.topic)}${button('Compare formats ↗','formats')}</div>`
}

export function hint(s) {
  if (!draft(s).trim()) return 'Write a note or use the live example to preview or review it.'
  return paths[s.route].why+(s.notes.has(noteKey(s))?' Your edit stays here until you replace it.':'')
}
export const counter = s => (s.notes.has(noteKey(s))?'Edited':'Example')+' · '+draft(s).length+' / 1600'
function writing(s) {
  const v=paths[s.route]
  return `<div class="writing"><article><small>The writing desk / Private draft</small><h2>What would <em>you add?</em></h2>
    <p class="stand">Leave the names out. Keep the decision, the evidence and the question someone else could test.</p>
    ${photo('type')}${links(button('See an expert review ↑','go','example'),choose)}</article>
    <aside><small>Prepare a contribution</small>${tabs('route',paths.map(x=>x.label),s.route)}
    ${select('topic','Start with a fictional case',topics,s.topic)}
    <label for="draftInput">${v.out}</label><textarea rows="5" id="draftInput" maxlength="1600" autocomplete="off">${escapeText(draft(s))}</textarea>
    <div class="kicker"><span id="counter">${counter(s)}</span>${button('Use live example','restore')}</div>
    <p class="hint">${hint(s)}</p>${links(pill('Preview note ↗','preview'),askAI(5),button('Clear','clear'))}
    <p class="by">Only in this tab. Nothing is sent. Closing or reloading clears your drafts.</p></aside></div>
    <div class="idx"><small>What to leave out</small><p>Customer names, account numbers and confidential records.</p>${askAI(6,'Check my draft ↗')}</div>`
}

function ask(s) {
  const task=ai.tasks[s.task], group=ai.groups.indexOf(task.group)
  return `<article><small>Ask your AI / 16 prompts</small><h2>What would you <em>ask next?</em></h2>
    <p>Follow a clue, compare cases or prepare a note. You choose the context. Your AI receives only what you decide to share.</p>${photo('desk')}</article>
    <div><small>Choose a starting point</small>${tabs('group',ai.groups,group)}
    <div class="taskrows">${ai.groupsTasks[group].map((j,i)=>row(ai.tasks[j].task,'task',j,j===s.task,i)).join('')}</div>
    <p class="guide">${task.instruction}</p><p class="by">${s.includeDraft?'Draft included · Check the wording before copying.':'Draft excluded.'}</p>
    ${links(pill('Review &amp; edit prompt ↗','editor'),button('Writing desk ↑','go','draft'))}</div>`
}

function contact() {
  return `<article><small>Next steps / Contact</small><h2>Start a <em>conversation.</em></h2>
    <p>Use the project network to explore participation. For a public question, check the project discussions first. A note prepared here stays on your device.</p>
    ${links(offer,network,`<a href="${discuss}" target="_blank" rel="noopener noreferrer">Project discussions ↗</a>`,button('Discuss the terms ↗','terms'))}</article>
    <div>${photo('scales')}
    <details><summary>What should I leave out?</summary><p>Skip names, customer records, internal documents and any details you are not allowed to share. Agree on a private channel first if needed.</p></details>
    <details><summary>What does a review establish?</summary><p>It records a perspective on a defined question. Its scope and limitations matter. A single review cannot certify a system. ${link('How the program works','reviews.html#how-the-expert-review-program-works')}</p></details>
    <details><summary>How do I join?</summary><p>${link('Explore the review areas','reviews.html#expert-review-areas-title')} and share a public question in Discussions. Agree separately on attribution, quotation, publication, reuse and future contact. Preparing a note here does not register you.</p></details></div>`
}

export const sections={case:opening,experiment:lab,invite,example:reading,ways,draft:writing,ask,send:contact}

export function programBody() {
  const s=newDesk()
  configure(s,2)
  return `<div class="reviewer"><div class="row mast"><h1>Expert Reviewer <em>Program</em></h1>
    ${links('<a href="#ways">Take part ↓</a>','<a href="#draft">Draft ↓</a>',button('Offer to review ↗','interest'),button('Ask your AI ↗','editor'))}</div>
    ${Object.entries(sections).map(([id,render])=>`<section id="${id}" tabindex="-1">${render(s)}</section>`).join('\n')}
    <div class="announcement" role="status"></div>
    <dialog aria-labelledby="dialogtag"><div class="row"><small id="dialogtag"></small><button aria-label="Close" data-action="close" class="close">×</button></div>
    <div id="body"></div><div id="copyMessage" role="status"></div></dialog></div>`
}

function editor(s) {
  const compared=s.task===11, e=experiments[s.topic]
  const inputs=compared ? `<div class="checks">${topics.map((t,i)=>check('against'+i,t,s.against[i])).join('')}</div>` :
    `${select('topic','Topic',topics,s.topic)}
    ${select('route','Contribution format',paths.map(v=>v.title),s.route)}
    <div class="checks">
      ${check('includeCase','Fictional case',s.includeCase)}
      ${check('includeAnswer','My choice',s.includeAnswer && s.includeCase && s.choices[s.topic]>=0,!s.includeCase||s.choices[s.topic]<0)}
      ${check('includeLab','Experiment',s.includeLab)}
      ${check('includeRef','Review passage',s.includeRef)}
      ${check('showLink','Source links',s.showLink && s.includeRef,!s.includeRef)}
      ${check('includeDraft','Include draft',s.includeDraft)}
      ${check('useRole','Perspective',s.useRole)}
    </div>
    ${s.useRole?select('perspective','Perspective',perspectives,s.perspective):''}
    ${s.includeLab?select('condition',e.label,e.options,s.conditions[s.topic]):''}
    ${s.includeRef && s.task!==8?select('passage','Passage',passages,s.passage):''}`
  return ['Ask your AI / Expert Reviewer Program',`<h2>Prepare <em>your prompt.</em></h2>
    ${button('Jump to prompt ↓','jump','','jump')}<div class="editgrid"><div>
    ${select('task','Task',ai.tasks.map(t=>t.task),s.task)}${inputs}
    <details><summary>Inspect context</summary><p class="by excerpt"></p></details>
    <label>Your question<textarea rows="2" id="question" autocomplete="off" placeholder="What evidence would a reader need?"></textarea></label>
    <div class="half">${select('language','Language',ai.languages,s.language)}${select('audience','Audience',ai.audiences,s.audience)}
    ${select('output','Output',ai.formats,s.output)}${select('depth','Depth',ai.depthNames,s.depth)}</div></div>
    <div class="preview"><p class="notice" role="status"></p>
    <label>Editable prompt<textarea id="out" rows="16" autocomplete="off"></textarea></label>
    <div class="kicker"><span id="wc"></span>${button('Reset text','resetText')}</div>
    <div id="actions">${exportsFor('prompt')}</div>
    <p class="by">Edits stay with these settings. Check for private details before sharing. A review cannot guarantee anonymity. No automatic AI requests.</p>
    ${links(button('Return to the writing desk →','go','draft'),button('Clear question','clearQuestion'))}</div></div>`,'edit']
}

const exportsFor = (kind,...extra) => links(pill('Copy '+kind,'copy',kind),button('Save TXT ↓','save',kind),...extra)
const fields = ['I removed confidential and identifying details.','I marked any fictional example as hypothetical.','I can explain the limits of this observation.']
const terms = [
  ['Scope','Which question and which records would I be asked to examine? What is outside that scope?'],
  ['Sharing','What material can be shared, who will see it, and how should sensitive details be handled?'],
  ['Attribution','How would my contribution be credited? Could I review the wording before publication?'],
  ['Terms','What timing, independence, compensation and disclosure terms apply to this review?']
]

export function panel(s,name) {
  const v=paths[s.route], topic=topics[s.topic]
  switch(name) {
    case 'editor': return editor(s)
    case 'zoom': {
      const g=gallery[s.slide]
      return [`Illustration / ${String(s.slide+1).padStart(2,'0')} of ${gallery.length}`,
        `${drawing(g.key,true)}<h3>${g.title}</h3><p>${g.caption}</p><div class="kicker">
        ${button('← Previous','flip',-1)}${button('Read in context ↓','context') }${button('Next →','flip',1)}</div>`,'zoom']
    }
    case 'compareCases': return ['Review notebook / Current experiments',`<h2>What did each <em>record prove?</em></h2>
      <p>Change one detail in each fictional case. Compare the limits of the three results.</p>
      ${experiments.map((e,i)=>`<article class="compareRow"><b>0${i+1} &nbsp; ${topics[i]}</b>
      ${tabs('adjust'+i,e.options,s.conditions[i])}<p>${e.verdict[s.conditions[i]]} ${e.why[s.conditions[i]]}</p>
      ${button('Inspect this case →','inspect',i)}</article>`).join('')}
      ${links(pill('Compare with AI ↗','launch',11),button('Save notebook ↓','save','notebook'))}`]
    case 'formats': return ['Compare formats / '+topic,`<h2>What would <em>you send?</em></h2>
      ${paths.map((path,i)=>`<article class="compareRow"><b>${path.title}</b><p>${exampleText(s,i)}</p>
      ${button('Use this format →','start',i)}</article>`).join('')}
      ${links(pill('Compare with AI ↗','launch',7),button('Change topic →','cycle'))}`]
    case 'chooser': return ['Choose a contribution',`<h2>What do you <em>already have?</em></h2>
      ${['A question I keep coming back to','A claim I can qualify from experience','An exception I can reproduce'].map((t,j)=>'<p>'+button(t+' →','suggest',j)+'</p>').join('')}
      <p class="by">These are suggested starting points. You can change formats in the writing desk.</p>`]
    case 'suggest': return ['Suggested route / 0'+(s.route+1),`<h2>${v.title}</h2>${drawing(v.art,true)}
      <p>${v.why}</p><p><b>Example · ${topic}</b><br>${exampleText(s)}</p>
      ${links(pill(v.cta+' →','go','draft'),button('Choose again','chooser'))}`]
    case 'interest': return ['Expert Reviewer Program / Local draft',`<h2>Offer to <em>review.</em></h2>
      <p>You can introduce your perspective without sharing a real case. Closing or reloading clears this draft. No registration is submitted. Plan with AI uses your perspective and topic. Your introduction is kept separate.</p>
      <div class="introBox">${select('topic','Topic',topics,s.topic)}${select('perspective','Your perspective',perspectives,s.perspective)}
      <label>Introduction<textarea rows="7" id="intro" maxlength="1600" autocomplete="off">${escapeText(introduction(s))}</textarea></label>
      ${exportsFor('introduction')}</div>${links(askAI(14,'Plan with AI ↗'),button('Discuss terms ↗','terms'),network)}`]
    case 'terms': return ['Participation / Discussion guide',`<h2>Before you <em>commit.</em></h2>
      ${terms.map(([label,t])=>`<article class="compareRow"><b>${label}</b><p>${t}</p></article>`).join('')}
      ${links(pill('Draft an introduction →','interest'),askAI(9,'Prepare with AI ↗'))}`]
    case 'preview': return ['Your contribution / Local preview',`<h2>Ready for <em>a second look?</em></h2>
      <p class="by">Review the wording before sharing.</p><div class="excerpt noteBody" tabindex="0">${escapeText(asNote(s))}</div>
      <div class="reviewchecks">${fields.map((t,i)=>check('check'+i,t,s.checks[i])).join('')}</div>
      <div class="by" id="checkNote" role="status"></div>
      ${exportsFor('note',button('Edit →','go','draft'))}
      ${links(button('Explore next steps ↓','go','send'),askAI(5,'Review with AI ↗'),askAI(6,'Check for sensitive details ↗'))}`]
  }
}

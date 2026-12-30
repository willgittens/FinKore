// SPDX-License-Identifier: MPL-2.0
import { original, amounts, rules, labels, checksNames, examples, paths, layers, checklist, gallery, partNames, ai, discuss, repo } from './contributing-edition.js'
import { newDesk, split, euro, assess, calculations, people, orders, options, layerLine, example, asNote, draft, markdown } from './contributing-model.js'
import { configure } from './contributing-prompts.js'

const escapeText = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const links = (...items) => '<div class="links">'+items.join('')+'</div>'
const button = (label,action,value='',cls='') => `<button type="button" class="${cls}" data-action="${action}" data-value="${value}">${label}</button>`
const pill = (label,action,value) => button(label,action,value,'pill')
const link = (text,href) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`
const choose = button('Help me choose ↗','chooser')
const askAI = (task,label='Ask your AI ↗') => button(label,'launch',task)
const select = (name,label,values,current) => `<label>${label}<select data-field="${name}">${values.map((t,i)=>
  `<option value="${i}"${i===current?' selected':''}>${t}</option>`).join('')}</select></label>`
const tabs = (action,values,current) => `<div class="options">${values.map((t,i)=>
  `<button data-action="${action}" data-value="${i}" aria-pressed="${i===current}">${t}</button>`).join('')}</div>`
const check = (name,label,on,disabled=false) => `<label><input type="checkbox" data-field="${name}"${on?' checked':''}${disabled?' disabled':''}>${label}</label>`
const row = (label,action,i,active,n=i) => `<button data-action="${action}" data-value="${i}" aria-pressed="${active}"><span>0${n+1}</span>${label}<b aria-hidden="true">${active?'✓':'→'}</b></button>`

const layerLinks = ['coredoc.html','specification.html','conformance.html','implementation-guide.html']

const headings = ['Write down <em>what happened.</em>','Name <em>the source.</em>','Make one line <em>clearer.</em>','Propose <em>a test.</em>']
const numbered = i => String(i+1).padStart(2,'0')
const art = key => gallery.find(g=>g.key===key)
function drawing(key,large=false) {
  const {image,title,width,height,small}=art(key)
  const src='img/'+image, special=image.startsWith('contributing/')
  const candidates=special?[384,768,1536].map(w=>src+'-'+w+'.webp '+w+'w') :
    small?[src+'-384.webp 384w',src+'.webp '+width+'w']:[]
  const size=large?'90vw':special?'(max-width:780px) 90vw, 48vw':'(max-width:780px) 75vw, 32vw'
  const sources=candidates.length ? ` srcset="${candidates.join(', ')}" sizes="${size}"` : ''
  const loading=large?'':key==='coin'?' fetchpriority="high"':' loading="lazy"'
  return `<img src="${src}${special?'-768':''}.webp"${sources} width="${width}" height="${height}" alt="${title}"${loading}>`
}
const photo = key => `<button class="drawing" data-action="zoom" data-value="${key}" aria-label="Enlarge · ${art(key).title}">${drawing(key)}</button>`

function opening(s) {
  const v=split(s.cents,s.method)
  const pins=people.map((name,i)=>`<button class="person" data-action="inspect" data-value="${i}" aria-label="Inspect ${name} · ${euro(v.vals[i])}">${name}</button>`)
  return `<div class="readgrid"><article><small>Your first contribution / Fictional exercise</small>
    <h2>Who gets <em>the last cent?</em></h2>
    <figure class="postal"><div class="sheet">${photo('coin')}${pins.join('')}</div>
    <figcaption>${people.map((name,i)=>button(name+' &nbsp;<b>'+euro(v.vals[i])+'</b>','inspect',i)).join('')}</figcaption></figure>
    <p class="stand">“${original}” Try it with ${euro(s.cents)}. Would two teams agree on each share?</p></article>
    <aside><small>Try the split / Three equal shares</small><h3>Choose an amount.</h3>
    <div class="cash">${tabs('amount',amounts.map(euro),amounts.indexOf(s.cents))}
    ${button(amounts.includes(s.cents)?'Other +':euro(s.cents)+' ✎','other','','more')}</div>
    <div class="labnode"><b>What happens to the remainder?</b>${tabs('method',rules,s.method)}</div>
    <div><div class="summary"><span>Total paid</span><strong>${euro(v.total)}</strong></div><p class="response">${v.verdict}</p></div>
    ${links(pill('Test this split ↓','go','lab'),button('Compare methods ↗','methods'))}
    ${links(button('Clarify the rule ↓','begin',2),button('Propose a test ↓','begin',3),askAI(6))}</aside></div>`
}

const stateName = value => value===null?'Off':value?'Pass':'Fail'
function lab(s) {
  const {expected,actual,checks,title,why}=assess(s)
  const expectedRow=[...expected.vals,expected.total]
  return `<div class="testpage"><article><small>The second experiment / Fictional checks</small>
    <h2>Would your test <em>catch it?</em></h2><p>A team checks the sum. A customer checks their envelope. Here’s how both can be right.</p>${photo('inspect')}
    <div class="preset"><small>Try another input</small>${links(button('One cent →','preset',1),button('Two cents left →','preset',2),button('No remainder →','preset',3))}</div></article>
    <aside><div class="kicker"><small>Test bench / ${euro(s.cents)}</small>${button('Reset ↺','preset',0)}</div>
    <div class="line"><b>Agreed order</b>${tabs('expected',rules.slice(0,2),s.expected)}</div>
    <div class="line"><b>Actual split</b>${tabs('method',rules,s.method)}</div>
    <table class="results${s.cents>=100000?' large':''}" aria-label="Expected and actual shares in euros"><thead><tr><th scope="col">Recipient</th>${[...people,'Sum'].map(n=>'<th scope="col">'+n+'</th>').join('')}</tr></thead><tbody>
    ${[expectedRow,[...actual.vals,actual.total]].map((values,k)=>`<tr><th scope="row">${k?'Actual':'Expected'}</th>${values.map((n,j)=>`<td${k&&n!==expectedRow[j]?' class="diff"':''}>${euro(n)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <div class="checksList">${labels.map((t,i)=>check('enabled'+i,t+'<span>'+stateName(checks[i])+'</span>',s.enabled[i])).join('')}</div>
    <div class="response"><strong>${title}</strong> ${why}</div>
    ${links(button('Show the calculations ↗','calculations'),button('Propose a test ↓','begin',3),askAI(14))}</aside></div>`
}

function invite() {
  return `<div class="invitation"><article><small>An invitation / From the editors</small>
    <h2>What did <em>we miss?</em></h2><p>A sentence that could mean two things. A payment that behaved differently. A source we overlooked. Start with the detail you noticed.</p>
    ${links(pill('Find my first contribution ↗','chooser'),askAI(1))}</article>
    <figure>${photo('edit')}<figcaption>Field notes &nbsp; / &nbsp; A second reader spots a missing condition.</figcaption></figure></div>
    <div class="idx"><small>Start with what you have</small>${paths.map((v,j)=>button(v.name+' →','begin',j)).join('')}</div>`
}

function ways(s) {
  return `<div class="kicker"><small>Ways to contribute</small>${choose}</div>
    <h2>One detail. <em>Four ways to help.</em></h2>
    <div class="four">${paths.map((v,j)=>`<article>${photo(v.art)}<small>${numbered(j)} / ${v.name}</small>
    <h3>${v.title}</h3><p>${v.copy}</p>${links(button('See example ↗','field',j),button('Ask your AI ↗','pathAI',j))}</article>`).join('')}</div>
    <div class="idx"><small>Your current path</small><b>${paths[s.route].title}</b>${button('Compare formats ↗','formats')}${button('Start my note ↓','go','draft')}</div>`
}

function chain(s) {
  const i=s.layer, [name,,title,text,question]=layers[i]
  return `<div class="kicker"><small>An illustrated guide / From principle to practice</small>${button('Compare layers ↗','layers')}</div>
    <h2>Follow <em>one change.</em></h2><p class="stand">How does a sentence about splitting money become a test that any team can run?</p>
    <div class="four steps">${layers.map(([n,key],j)=>`<article>${photo(key)}
    <button class="step" data-action="layer" data-value="${j}" aria-pressed="${i===j}"><span>${numbered(j)}</span>${n}<b>${i===j?'↓':'→'}</b></button></article>`).join('')}</div>
    <div class="layer"><article><small>${numbered(i)} / ${name}</small><h3>${title}.</h3><p>${text}</p></article>
    <aside><b>${question}</b><p>${layerLine(s,i)}</p>${links(button(i<2?'Draft a clarification →':'Suggest a test →','begin',i<2?2:3),askAI(8),link(name,layerLinks[i]))}</aside></div>`
}

export const counter = s => (s.drafts.has(s.route)?'Edited':'Example')+' · '+draft(s).length+' / 1600'
export function preservation(s) {
  if(!draft(s).trim()) return 'Write a note or use the live example to continue.'
  return s.drafts.has(s.route)?'Your edit is preserved when the example changes.':''
}

function writing(s) {
  const v=paths[s.route]
  return `<div class="writing"><article><small>The writing desk / Private draft</small><h2>${headings[s.route]}</h2>
    <div class="quote"><small>Fictional source text</small><p>“${original}”</p></div>${photo('type')}
    ${links(button('Test the wording →','go','case'),choose)}</article>
    <aside><small>Prepare your contribution</small>${tabs('route',paths.map(x=>x.name),s.route)}
    <label for="draftInput">${v.out}</label><textarea rows="7" id="draftInput" maxlength="1600" autocomplete="off">${escapeText(draft(s))}</textarea>
    <div class="kicker"><span id="counter">${counter(s)}</span>${button('Use live example','restore')}</div>
    <p class="hint">${v.why} <span id="preserved">${preservation(s)}</span></p>
    ${links(pill('Preview note ↗','preview'),askAI(10),button('Clear','clear'))}
    <p class="by">Local draft only. Closing or reloading clears your notes.</p></aside></div>
    <div class="idx extra"><small>Before you share</small>${askAI(17,'Compare my notes ↗')}${askAI(16,'Check privacy ↗')}${askAI(18,'Prepare a pull request ↗')}${button('Export Markdown ↗','bundle')}</div>`
}

function ask(s) {
  const task=ai.tasks[s.task-1], group=ai.groups.indexOf(task.group)
  return `<article><small>Ask your AI / 20 prompts</small><h2>What would you <em>ask next?</em></h2>
    <p>Explore a question, compare approaches or review a draft. You choose the context. Copy the prompt into your own AI when you’re ready.</p>${photo('desk')}</article>
    <div><small>Choose a starting point</small>${tabs('group',ai.groups,group)}
    <div class="taskrows">${ai.groupsTasks[group].map((id,i)=>row(ai.tasks[id-1].task,'task',id,id===s.task,i)).join('')}</div>
    <p class="guide">${task.instruction}</p><p class="by">${attachmentStatus(s)}</p>
    ${links(pill('Review &amp; edit prompt ↗','editor'),button('Writing desk ↑','go','draft'))}</div>`
}
export function attachmentStatus(s) {
  if(s.task===17) return s.attachments.filter(Boolean).length+' notes selected. Check the wording before sharing.'
  return s.includeDraft?'Draft included · Check the wording before copying.':'Draft excluded.'
}

function guide(s) {
  const v=paths[s.route]
  return `<article><small>Next steps / ${v.name}</small><h2>Where does <em>it go?</em></h2>
    <p>${v.offer}</p>${links(link('Open '+v.dest,v.href),askAI(20,'Plan my next step ↗'))}${photo('envelopes')}</article>
    <aside><small>Contributor reference</small>
    <details><summary>Where should I start?</summary><p>Use Discussions for early ideas. For a reproducible defect, focused change or code proposal, open an Issue and link your patch if you have one. GitHub restricts upstream Pull Request creation to collaborators. <a href="#make-your-first-contribution">First contribution ↓</a> · <a href="expert-reviewer-program.html">Expert Reviewer Program →</a></p></details>
    <details><summary>Source files &amp; generated readers</summary><p>Start with the <a href="#find-the-source">maintained source</a>. This reader comes from CONTRIBUTING.md. ${checklist[2][1]}</p></details>
    <details><summary>Commands &amp; verification</summary><p>${checklist[3][1]} <a href="#set-up-and-verify">Set up and verify ↓</a></p></details>
    <details><summary>Licensing &amp; privacy</summary><p>Credit sources, protect confidential details and confirm permission to share. Check the <a href="#licensing-of-contributions">contribution terms</a> and ${link('licensing guide','licensing.html')}.</p></details>
    ${links(pill('Open checklist ↗','checklist'),askAI(11))}
    ${links(link('Network','network.html'),link('Discussions',discuss),link('Repository',repo))}
    ${links('<a href="#original">Full guide ↓</a>',link('View Markdown source',repo+'/blob/main/CONTRIBUTING.md'))}</aside>`
}

export const sections={case:opening,lab,invite,ways,chain,draft:writing,ask,guide}
export function contributingBody(id) {
  const s=newDesk()
  configure(s,6)
  return `<div class="contributing"><div class="row mast"><h1 id="${id}">Contributing <em>to FinKore</em></h1>
    ${links('<a href="#ways">Ways in ↓</a>','<a href="#draft">Draft ↓</a>','<a href="#original">Guide ↓</a>',button('Checklist ↗','checklist'),button('Ask your AI ↗','editor'))}</div>
    ${Object.entries(sections).map(([name,render])=>`<section id="${name}" tabindex="-1">${render(s)}</section>`).join('\n')}
    <div class="announcement" role="status"></div>
    <dialog aria-labelledby="dialogtag"><div class="row"><small id="dialogtag"></small><button aria-label="Close" data-action="close" class="close">×</button></div>
    <div class="panel"></div><div id="copyMessage" role="status"></div></dialog></div>`
}

function editor(s) {
  const compared=s.task===17, values=options(s)
  const inputs=`${compared ? `<p class="by">Choose two or more notes. Only checked texts are attached.</p>
    <div class="checks">${paths.map((v,i)=>check('attachments'+i,v.name+' · '+(s.drafts.has(i)?'edited':'example'),s.attachments[i])).join('')}</div>` :
    select('route','Contribution format',paths.map(v=>v.title),s.route)}
    <div class="checks">${check('includeCase','Fictional split',s.includeCase)}
    ${check('useWays','Four formats',s.useWays)}${check('useChain','Four layers',s.useChain)}
    ${check('includeBench','Test bench',s.includeBench)}${compared?'':check('includeDraft','Include draft',s.includeDraft)}</div>
    ${s.includeBench?'<p class="by">The bench includes amounts, shares and results.</p>':''}
    ${s.includeCase||s.includeBench?select('amount','Amount',values.map(euro),values.indexOf(s.cents)):''}
    ${s.includeBench||(s.includeCase&&![7,13].includes(s.task))?select('method','Method',rules,s.method):''}
    ${s.includeBench?select('expected','Agreed order',rules.slice(0,2),s.expected)+
      '<div class="checks">'+labels.map((n,j)=>check('enabled'+j,n,s.enabled[j])).join('')+'</div>':''}
    ${s.task===13?select('person','Envelope',people,s.person):''}
    ${s.useChain?select('layer','Focus layer',layers.map(l=>l[0]),s.layer):''}`
  return ['Ask your AI / Contributing',`<h2>Prepare <em>your prompt.</em></h2>
    ${button('Jump to prompt ↓','jump','','jump')}<div class="editgrid"><div>
    ${select('task','Task',ai.tasks.map(t=>t.task),s.task-1)}${inputs}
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

const fields = ['I separated the example from my own observation.','I removed confidential and identifying details.','I verified the source and stated what is still uncertain.']
const exportButton = button('Export Markdown ↗','bundle')

function envelope(s) {
  const v=split(s.cents,s.method), i=s.person, name=people[i]
  const order=s.method===2?'This method discards any remainder. No recipient has priority.':
    `The order is ${orders[s.method]}. ${name} is ${['first','second','third'][s.method===0?i:2-i]}. ${v.vals[i]>v.base?'This envelope gets an extra cent.':'This envelope keeps its initial share.'}`
  return ['Inside the envelope / '+rules[s.method],`<h2>Why did ${name} get <em>${euro(v.vals[i])}?</em></h2>
    ${tabs('inspect',people,i)}<p>Each envelope starts with ${euro(v.base)}. That leaves ${euro(v.extra)} to allocate.</p>
    <p class="response">${order}</p>
    ${rules.map((t,j)=>`<div class="bill"><b>${t}</b><strong>${euro(split(s.cents,j).vals[i])}</strong></div>`).join('')}
    ${links(pill('Ask about '+name+' ↗','launch',13),button('Compare all three →','methods'))}`]
}

function compareMethods(s) {
  const values=options(s)
  return ['The split / Fictional methods',`<h2>Same amount. <em>Same result?</em></h2>
    ${tabs('amount',values.map(euro),values.indexOf(s.cents))}${button('Other +','other')}
    ${rules.map((t,j)=>{
      const v=split(s.cents,j)
      return `<article class="compareRow"><b>${t} · ${euro(v.total)}</b><p>${v.vals.map((n,k)=>people[k]+' '+euro(n)).join(' &nbsp; / &nbsp; ')}</p>
      <p>${v.verdict}</p>${button('Use this method →','useMethod',j)}</article>`
    }).join('')}
    <p class="by">A first follows A, B, C. C first follows C, B, A. Drop cents deliberately ignores any remainder. These are illustrative choices.</p>
    ${links(pill('Compare with AI ↗','launch',7),button('Save TXT ↓','save','methods'))}`]
}

function computation(s) {
  const {actual:v,checks}=assess(s), lines=calculations(s)
  return ['Test bench / Example only',`<h2>Inside <em>the calculation.</em></h2>
    <p>${s.cents} cents ÷ 3 gives ${v.base} cents each, with ${v.extra} left over.</p>
    ${checksNames.map((x,i)=>`<article class="compareRow"><b>${labels[i]} · ${stateName(checks[i])}</b><p>${x}</p><p>${lines[i]}</p></article>`).join('')}
    <p class="by">Off means the arithmetic is shown for reference only. No external implementation has been run.</p>
    ${links(pill('Find an exception ↗','launch',15),button('Export TXT ↓','save','calculation'),button('Propose a test ↓','begin',3))}`]
}

export function panel(s,name) {
  const v=paths[s.route]
  switch(name) {
    case 'editor': return editor(s)
    case 'inspect': return envelope(s)
    case 'methods': return compareMethods(s)
    case 'calculations': return computation(s)
    case 'zoom': {
      const g=gallery[s.slide]
      return [`Illustration / ${numbered(s.slide)} of ${gallery.length}`,
        `${drawing(g.key,true)}<h3>${g.title}</h3><p>${g.caption}</p><div class="kicker">
        ${button('← Previous','flip',-1)}${button('Read in context ↓','context')}${button('Next →','flip',1)}</div>`,'zoom']
    }
    case 'other': return ['Your own amount / EUR',`<h2>Try a <em>different split.</em></h2>
      <p>Enter up to €9,999.99 with at most two decimal places. Use a point or comma and no thousands separator.</p>
      <div class="introBox"><label>Amount in euros<input type="text" inputmode="decimal" autocomplete="off" id="cashInput" aria-describedby="moneyWarning" value="${euro(s.cents).slice(1)}"></label>
      <p id="moneyWarning" role="status"></p>${pill('Use amount →','apply')}</div>`]
    case 'chooser': return ['Your first contribution',`<h2>What caught <em>your attention?</em></h2>
      ${paths.map((p,j)=>'<p>'+button(p.lead+' →','suggest',j)+'</p>').join('')}
      <p class="by">Choose the closest match. You can switch at any time.</p>`]
    case 'suggest': return ['Suggested contribution / '+numbered(s.route),`<h2>${v.title}</h2>${drawing(v.art,true)}
      <p>${v.why} ${v.offer}</p>${links(pill('Start a note ↓','go','draft'),button('See example ↗','field',s.route),askAI(v.ai+1),button('Choose again','chooser'))}`]
    case 'field': return ['Contributor notes / '+v.name,`<h2>${v.title}</h2><p>${v.copy}</p>
      ${examples[s.route].map((q,i)=>`<div class="bill"><span>${numbered(i)}</span><b>${q}</b></div>`).join('')}
      <p class="noteBody">${escapeText(example(s))}</p><p>${v.offer}</p>
      ${links(pill('Start my note ↓','go','draft'),askAI(v.ai+1),link('Explore '+v.dest,v.href))}`]
    case 'formats': return ['Four formats / One fictional example',`<h2>How would <em>you share it?</em></h2>
      ${paths.map((p,i)=>`<article class="compareRow"><b>${p.out}</b><p class="excerpt">${escapeText(example(s,i))}</p>
      ${button('Use this format →','begin',i)}</article>`).join('')}
      ${links(pill('Compare with AI ↗','launch',9))}`]
    case 'layers': return ['One input / Four layers',`<h2>Trace <em>the proposal.</em></h2>
      <p>The exercise uses ${euro(s.cents)} and an example agreement of ${rules[s.expected]}. A maintainer still needs to confirm the intended policy.</p>
      ${layers.map((l,i)=>`<article class="compareRow"><b>${l[0]}</b><p>${layerLine(s,i)}</p><p>${l[4]}</p>${button('Focus here ↓','focusLayer',i)}</article>`).join('')}
      ${links(pill('Trace with AI ↗','launch',8),askAI(18,'Prepare a change ↗'))}`]
    case 'replace': return ['Replace current text',`<h2>Use the <em>live example?</em></h2>
      <p class="noteBody">${escapeText(example(s))}</p>${links(pill('Replace draft','replace'),button('Keep my text','close'))}`]
    case 'preview': return ['Local preview / '+v.name,`<h2>Ready to <em>share?</em></h2>
      <p class="noteBody" tabindex="0">${escapeText(asNote(s))}</p><div class="reviewchecks">
      ${fields.map((t,i)=>check('reviewed'+i,t,s.reviewed[i])).join('')}</div>
      <p class="by" id="progress" role="status"></p>${exportsFor('note',button('Edit →','go','draft'))}
      ${links(askAI(10,'Review with AI ↗'),exportButton,button('Next steps ↓','go','guide'))}`]
    case 'bundle': return ['Export / Review your selection',`<h2>Your contribution <em>file.</em></h2>
      <p>Only selected items will be exported. A personal draft may describe an earlier split. Check it against the current numbers.</p>
      <div class="reviewchecks">${partNames.map((x,i)=>check('parts'+i,x,s.parts[i],!i&&!draft(s).trim())).join('')}</div>
      <div class="noteBody" tabindex="0">${escapeText(markdown(s))||'Choose at least one item.'}</div>
      ${links(pill('Save Markdown ↓','save','markdown'),button('Copy text','copy','markdown'))}
      ${links(button('Return to draft →','go','draft'),button('Open checklist ↗','checklist'))}`]
    case 'checklist': return ['Contributor guide / Local checklist',`<h2>Before a <em>pull request.</em></h2>
      <p>Check the guide before proposing changes. Only collaborators can open upstream pull requests. You can share a patch through an Issue.</p>
      <div class="reviewchecks">${checklist.map(([n,t],i)=>`<article class="compareRow">${check('completed'+i,'<b>'+n+'</b>',s.completed[i])}<p>${t}</p></article>`).join('')}</div>
      <p class="by" id="progress" role="status"></p>
      ${links(pill('Save checklist ↓','save','checklist'),link('Project files',repo),askAI(11,'Prepare with AI ↗'),button('Full guide ↓','go','original'))}`]
  }
}

// SPDX-License-Identifier: MPL-2.0
import {ai,props,artwork,perspectives,targetLabels,actorLabels,times,claims,verdicts,questionsFor,samePair} from './report-edition.js'
import {assess,differences,eventLog} from './report-experiment.js'
import {noted,promptState,contexts} from './report-prompts.js'

export const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const btn=(action,text,value='',style='',attrs='')=>`<button type="button" class="${style}" data-action="${action}" data-value="${esc(value)}" ${attrs}>${esc(text)}</button>`
const link=(id,text)=>`<a href="#${esc(id)}">${esc(text)}</a>`
const source=id=>link(id,'Source passage ↗')
const finding=id=>btn('finding','Read finding →',id)
const options=(action,items,current,values=items)=>`<div class="options">${items.map((item,i)=>btn(action,item,values[i],'','aria-pressed="'+(current===values[i])+'"')).join('')}</div>`
const select=(key,label,values,current,names=values)=>`<label>${esc(label)}<select data-select="${key}">${values.map((v,i)=>`<option value="${esc(v)}"${v===current?' selected':''}>${esc(names[i])}</option>`).join('')}</select></label>`
const checks=(key,values,selected,names=values)=>`<div class="checks">${values.map((v,i)=>`<label><input type="checkbox" data-check="${key}" value="${esc(v)}"${selected.includes(v)?' checked':''}>${esc(names[i])}</label>`).join('')}</div>`
const labels=(r,ids)=>ids.map(id=>r.points[id].code)
const list=(r,ids,key)=>checks(key,[...ids,...r.all.filter(id=>!ids.includes(id))],ids,labels(r,[...ids,...r.all.filter(id=>!ids.includes(id))]))
const lensButtons=(action,n)=>options(action,perspectives,n,[0,1,2,3])
export function picture(key,large=false) {
  const [,alt,path]=artwork[key]
  const local=!path.endsWith('.webp')
  const src=local?path+(large?'-1536.webp':'-768.webp'):path
  const responsive=local&&!large?` srcset="${[384,768,1536].map(w=>'img/'+path+'-'+w+'.webp '+w+'w').join(', ')}" sizes="(max-width:780px) 90vw, 43vw"`:''
  return `<img src="img/${src}"${responsive} alt="${esc(alt)}" width="${large&&local?1536:key==='compare'?660:768}" height="${large&&local?1024:key==='compare'?440:512}" ${key==='correction'||large?'fetchpriority="high"':'loading="lazy"'}>`
}
const drawing=key=>key?`<button type="button" class="drawing" data-action="zoom" data-value="${key}" aria-label="Enlarge · ${esc(artwork[key][0])}">${picture(key)}</button>`:''
const nameplate=name=>esc(name).replace(/(\S+)$/, '<em>$1</em>')
export function lead(s) {
  const {report:r,margin:id}=s,p=r.points[id],n=s.lenses[id]??1,show=!!s.revealed[id]
  const entry=p.drawing==='correction'
  const slips=entry?[['Entry 184',show?'€63.00':'€70.00'],['Entry 185','€70.00']]:
    [['Requested by',show?'Operator A':'Unknown'],['Approved by',show?'Supervisor B':'Unknown']]
  return `<div class="readgrid"><article><small>${esc(r.name)} / ${esc(p.topic)} / ${entry?'01':'02'}</small>
    <h2>${p.headline[0]}<br><em>${p.headline[1]}</em></h2>${drawing(p.drawing)}<p class="stand">${p.story}</p></article>
    <aside><small>Inside the review</small>${options('margin',labels(r,r.highlights),id,r.highlights)}
    <h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><p class="by">Editorial paraphrase · ${source(id)}</p>
    <div class="anno">${options('reading',['Reading','Limit','Test'],n,[1,2,3])}<p aria-live="polite">${esc(p[props[n]])}</p></div>
    <div class="links">${btn('launch','Ask your AI ↗','margin','pill')}${btn('launch','Challenge ↗','challenge')}</div>
    <div class="links">${link('profile','The reviewer ↓')}${btn('margin','Next finding →',r.highlights.find(v=>v!==id),'next')}</div></aside></div>
    <div id="trace"><div><small>Try it / Fictional record</small><h3>${entry?'Follow the reference.':'Open the decision log.'}</h3>
    ${options('reveal',p.toggle,+show,[0,1])}</div><div class="slips">${slips.map(([label,value])=>`<div>${label}<b class="${show?'ink':''}">${value}</b></div>`).join('')}</div>
    <div><p aria-live="polite">${p.states[+show]}</p><div class="links">${btn('launch','Ask about this test ↗','quick')}${link(entry?'lab':'time',entry?'Compare entries ↓':'Check the time ↓')}</div></div></div>`
}

export function lab(s) {
  const a=assess(s.A),b=assess(s.B)
  const rows=[['Entry 184',a.entries[0],b.entries[0]],['Entry 185',a.entries[1],b.entries[1]],['Total',a.total,b.total],
    ['Approver',a.actor,b.actor],['Decision',a.time,b.time],['Assessment',a.verdict,b.verdict]]
  return `<div class="experimentTitle"><div><small>Experiment 01 / Fictional entries</small>
    <h2>The total is <em>€133.</em><br>Which entry is wrong?</h2>
    <p>Two entries start at €70 each. Operator A requests €7 off entry 184. Both runs show a total of €133. Change the record in B and check what the total hides.</p></div>${drawing('postings')}</div>
    <div class="choiceset"><div><small>Run B / Posted against</small>${options('entry',targetLabels,b.entry)}</div>
    <div><small>Approved by</small>${options('actor',actorLabels,b.actor)}</div><div><small>Approval time</small>${options('time',times,b.time)}</div></div>
    <p class="policy by">For this exercise the entry must match the request, a different person must approve, and the decision must precede 10:00. A missing record leaves that check open.</p>
    <div class="runbox"><div><table aria-label="Comparison of fictional runs"><thead><tr>${['Evidence','Run A · Saved','Run B · Live'].map(t=>'<th scope="col">'+t+'</th>').join('')}</tr></thead>
    <tbody>${rows.map(([title,x,y])=>`<tr><th scope="row">${title}</th><td>${x}</td><td class="${x!==y?'diff':''}">${y}</td></tr>`).join('')}</tbody></table>
    <p class="by">${differences(s)}</p></div><aside><small>Run B / Our reading</small><h3>${b.verdict}</h3>
    ${b.issues.map(t=>'<p>'+t+'</p>').join('')||'<p>The posting matches the request. A different person approved it in time.</p>'}
    <div class="links">${btn('pin','Save B as A')}${btn('reset','Reset both ↺')}</div></aside></div>
    <div class="strip">${btn('launch','Compare runs with AI ↗','runs','pill')}${btn('launch','Design a test ↗','test')}${btn('download','Save runs TXT ↓','runs')}${link('time','Inspect the timeline ↓')}</div>`
}
export function timeline(s) {
  const b=assess(s.B),expired=b.time>='10:00'
  return `<div class="clockgrid"><figure>${drawing('clock')}<figcaption>02　/　Signing a correction under a time limit.</figcaption></figure>
    <article><small>Experiment 02 / Run B / Fictional policy</small><h2>What changed <em>at ten?</em></h2>
    <p class="stand">The approval must precede 10:00. Move just the decision time. Watch the same record change in the comparison above.</p>
    <div class="tick">${times.map(t=>btn('time',t,t,'','aria-pressed="'+(t===b.time)+'"')).join('')}</div>
    <div class="tresult"><h3>${expired?'The mandate has expired.':'Within the time limit.'}</h3>
    <p>${expired?'The decision falls outside the mandate.':'This decision preceded the cut-off.'} Overall result · ${b.verdict}. ${b.issues.join(' ')}</p></div>
    <div class="links">${btn('finding','Read the finding →','er-0001-f09','pill')}${btn('launch','Challenge with AI ↗','cutoff')}</div></article></div>
    <div class="logflex"><div><small>Run B / Decision log</small><h3>Which timestamp matters?</h3>
    <div class="links">${btn('launch','Trace with AI ↗','time')}${link('lab','Back to both runs ↑')}</div></div>
    <div class="log">${eventLog(b).map(([time,text])=>`<p><b>${time}</b>${text}</p>`).join('')}</div></div>`
}

export function duo(s) {
  const {report:r,pair,lens,q}=s
  const featured=samePair(r,pair)
  return `<div class="row"><small>${esc(r.name)} / Two findings from one review</small>${btn('matrix','Open matrix ↗','pair')}</div>
    <div class="twinhead"><h2>${featured?'One correction.':'One report.'} <em>Two questions.</em></h2>${lensButtons('lens',lens)}</div>
    <div class="twins">${pair.map((id,i)=>{
      const p=r.points[id]
      return `<article><div><small>0${i+1} / ${esc(p.topic)}</small><h3>${esc(p.title)}</h3><p>${esc(p[props[lens]])}</p>
      <div class="links">${finding(id)}${source(id)}</div></div>${drawing(p.art)}</article>`
    }).join('')}</div>
    <div class="pairtools">${pair.map((id,i)=>select('side'+i,i?'B':'A',r.all,id,labels(r,r.all))).join('')}${btn('swap','Swap sides ⇄')}</div>
    <div class="qbar"><div><small>Ask your AI / Question 0${q+1} of 03</small><h3>${questionsFor(r,pair)[q]}</h3></div>
    <div class="links">${btn('nextQ','Next question →')}${btn('launch','Ask about both ↗','both','pill')}</div></div>`
}
export function challenge(s) {
  const c=claims[s.claim],vote=s.votes[s.claim]
  return `<div><small>Challenge the inference / 0${s.claim+1} of 03</small><h2>Can both findings <em>prove this?</em></h2>${drawing('scales')}</div>
    <article>${options('claim',['Amount','Authority','Decision'],s.claim,[0,1,2])}<h3>${c.text}</h3>
    ${options('vote',verdicts,vote,[0,1,2])}${vote===undefined?'<p class="by">Choose a verdict to reveal the editorial reading.</p>':
    `<div class="tresult"><b>FinKore’s reading · ${c.answer}</b><p>${c.rationale}</p></div>`}
    <div class="links">${btn('launch','Challenge with AI ↗','claim','pill')}${btn('restore','Check both findings ↑')}${btn('claim','Next →',(s.claim+1)%3,'next')}</div></article>`
}
export function notebook(s) {
  const {report:r,notebook:id}=s
  return `<div><small>Your notebook / This tab only</small><h2>A question <em>for later.</em></h2>
    <p>Keep a question beside each finding. Use one or both in a prompt when you’re ready. Leave out confidential information.</p></div>
    <article>${options('notebook',labels(r,r.pair),id,r.pair)}
    ${r.all.length>2?select('notebook','Finding',r.all,id,labels(r,r.all)):''}
    <label>${esc(r.points[id].code)} · Your question<textarea id="personal" autocomplete="off" rows="3" maxlength="850" placeholder="What evidence would I look for in my own records?">${esc(s.notes[id]||'')}</textarea></label>
    <p class="by" id="counter"></p><div class="links">${btn('launch','Ask with notes ↗','notes','pill','disabled')}${btn('clear','Clear this note')}${link(id,'View passage ↓')}</div></article>`
}


const notice=ids=>`<p class="notice">${ids.length>1?ids.length+' findings from one report. They share a source.':ids.length?'One finding from this report.':'Select a finding to continue.'}</p>`
const exportLinks=()=>btn('download','References ↓','references')+btn('download','Evidence CSV ↓','csv')
const reviewSelection=(r,ids)=>`<details class="pickmore"><summary>All ${r.all.length} findings</summary>${list(r,ids,'ids')}</details>`
export function ask(s) {
  const {report:r,editor:e}=s
  const {error,text,instruction}=promptState(s)
  return `<div><small>Ask your AI / ${esc(r.name)}</small><h2>One report. <em>What can it prove?</em></h2>
    <p>Prepare a prompt locally for your own AI. You choose which notes and examples to include.</p>
    ${r.exercise?drawing('desk')+'<div class="links">'+btn('launch','Compare both findings ↗','featured')+btn('launch','Compare runs ↗','runs')+'</div>':''}</div>
    <div><small>Select findings from this review</small>${checks('ids',[...new Set([...e.ids,...r.pair])],e.ids,labels(r,[...new Set([...e.ids,...r.pair])]))}
    ${r.all.length>2?reviewSelection(r,e.ids):''}${notice(e.ids)}
    ${options('task',ai.tasks.map(t=>t.task),e.task,ai.tasks.map((_,i)=>i))}
    <p class="by">${esc(instruction)}</p><p class="by">${esc(error||e.attach.map(k=>ai.labels[k]).join(' · '))}</p>
    <div class="links">${btn('edit','Review & edit ↗','','pill')}${btn('copy','Copy prompt','','',text.trim()?'':'disabled')}${btn('matrix','Matrix →','editor')}</div></div>`
}

export function editorView(s) {
  const {report:r,editor:e}=s
  const available=contexts(s)
  const controls=[...new Set([...e.ids,...r.pair])]
  return `<h2 id="modal-title">Take the <em>next question.</em></h2>${btn('jump','Jump to prompt ↓')}
    <div class="editgrid"><div>${checks('ids',controls,e.ids,labels(r,controls))}
    ${r.all.length>2?reviewSelection(r,e.ids):''}${btn('reverse','Reverse order ⇄')}
    ${select('task','Task',ai.tasks.map((_,i)=>i),e.task,ai.tasks.map(t=>t.task))}
    ${e.task===2?select('angle','Angle',ai.challenges,e.angle)+`<label>Claim to challenge<textarea autocomplete="off" data-input="claim" placeholder="Optional">${esc(e.claim)}</textarea></label>`:''}
    <fieldset><legend>Attach context</legend>
    ${checks('attach',Object.keys(ai.labels),e.attach,Object.values(ai.labels))}
    <details><summary>Inspect attached context (${e.attach.length})</summary><div class="excerpt" tabindex="0">${esc(promptState(s).context||'No context attached.')}</div></details>
    <p class="by">${Object.keys(available).length<7?'Choose the matching findings or add a note to enable more contexts. ':''}Private notes are included only when checked. Review before sharing.</p></fieldset>
    <label>Your question<textarea autocomplete="off" data-input="ask" placeholder="What evidence would change the conclusion?">${esc(e.ask)}</textarea></label>
    <div class="half">${select('language','Language',ai.languages,e.language)}${select('audience','Audience',ai.audiences,e.audience)}
    ${select('format','Output',ai.formats,e.format)}${select('depth','Depth',ai.depths,e.depth)}</div>
    ${checks('flags',ai.flags,e.flags)}</div>
    <div class="preview">${notice(e.ids)}<p class="by">${esc(promptState(s).instruction)}</p>
    <label>Editable prompt<textarea id="out" autocomplete="off"></textarea></label>
    <div class="row"><span id="wc"></span>${btn('resetText','Reset text')}</div>
    <div class="links">${btn('copy','Copy prompt','','pill')}${btn('download','Save TXT ↓','prompt')}</div>
    <div class="links">${exportLinks()}${btn('matrix','Matrix →','editor')}</div>
    <p class="by">No automatic AI requests. Review the text and paste it into your own tool.</p></div></div>`
}

export function matrix(s) {
  const {report:r,matrixIds:ids,view}=s
  return `<h2 id="modal-title">Read <em>${ids.length===2?'both':'the'} findings.</em></h2>${notice(ids)}
    <details class="pickmore"><summary>Choose findings</summary>${list(r,ids,'matrix')}</details>
    ${lensButtons('view',view)}<div class="matrix">${ids.map((id,i)=>{
      const p=r.points[id]
      return `<div><div><small>0${i+1} / ${esc(p.topic)}</small><h3>${esc(p.title)}</h3>
      ${btn('finding','Open →',id)} · ${source(id)}</div><p>${esc(p[props[view]])}</p></div>`
    }).join('')}</div>
    <div class="links">${btn('launch','Ask your AI ↗','matrix','pill',ids.length?'':'disabled')}${exportLinks()}${btn('reverse','Reverse order ⇄')}</div>`
}
export function card(r,id) {
  const p=r.points[id]
  if(!p) return `<h2 id="modal-title">${esc(r.title)}</h2><p>${esc(r.name)} · ${esc(r.role)}</p>
    <p>${esc(r.introduction)}</p><p>These are editorial readings of a single report. Exercises are hypothetical.</p>
    <div class="srcs">${r.all.map(k=>`<div>${btn('finding',r.points[k].title+' →',k)}${source(k)}</div>`).join('')}</div>
    <div class="links">${link('original-report','Open original report ↓')}${link('source','Read the source notes ↓')}</div>`
  return `<div class="notehead"><h2 id="modal-title">${esc(p.title)}</h2>${drawing(p.art)}</div>
    <small>Editorial paraphrase / ${esc(r.name)}</small><p>${esc(p.summary)}</p>
    ${['FinKore’s reading','Scope limit','Test idea'].map((title,i)=>`<h3>${title}</h3><p>${esc(p[props[i+1]])}</p>`).join('')}
    <div class="links">${source(id)}${btn('context','Read in context ↓',id)}${btn('single','Ask your AI ↗',id,'pill')}${btn('write','Write a note',id)}</div>`
}

export function pageView(s,titleId) {
  const {report:r}=s
  const group=(id,html)=>`<section id="${id}">${html}</section>`
  return `<div class="report" data-publication="${esc(JSON.stringify({id:r.id,title:r.title,name:r.name,role:r.role,introduction:r.introduction,findings:r.findings,url:r.url}))}">
    <div class="mast row"><h1 id="${esc(titleId)}">${nameplate(r.name)}</h1><div class="links">${link('profile','Reviewer ↓')}
    ${r.exercise?link('lab','Try it ↓'):''}${r.all.length>1?link('duo','Compare ↓'):''}
    ${link('report-index','Index ↓')}${r.all.length?btn('edit','Ask your AI ↗'):''}</div></div>
    ${r.exercise?group('story',lead(s)):''}
    <section id="profile">${r.exercise?`<figure>${drawing('human')}<figcaption>01　/　A reconciliation desk, illustrated by FinKore.</figcaption></figure>`:''}
    <article><small>The reviewer / ${esc(r.name)}</small><h2>${r.exercise?'After the books <em>balance.</em>':esc(r.title)}</h2>
    <p>${r.exercise?'Vandeir Silva spent 14 years in banking, mainly at Banco Santander. His work included investigating discrepancies and preparing accounting adjustments.':esc(r.introduction||r.role)}</p>
    ${r.exercise?'<p>Imagine opening a file a month after someone corrected a charge. The numbers add up. A colleague asks which entry changed, then who authorized it. Can you answer both questions from the same file?</p>':''}
    <div class="links">${btn('overview','Explore the review ↗','','pill')}${r.all.length?btn('launch','Prepare an interview ↗','interview'):''}</div></article></section>
    ${r.exercise?group('lab',lab(s))+group('time',timeline(s)):''}
    ${r.all.length>1?group('duo',duo(s)):''}
    ${r.exercise?group('claim',challenge(s)):''}
    ${r.all.length?group('bonus',notebook(s))+group('ask',ask(s)):''}
    <section id="source"><div><small>Source notes / Expert review</small><h2>${nameplate(r.name)}</h2><p class="by">${esc(r.role)}</p>
    ${r.exercise?drawing('interview'):''}</div><div><h3>${esc(r.title)}</h3>
    ${r.exercise?'<p>This edition follows two findings from one review. The paraphrases, illustrations and acceptance tests are editorial. The cut-off, the two operators and the €7 correction belong to the exercise.</p>':''}
    <p>Read the full account for the original scope and limitations. A professional consultation does not certify an implementation.</p>
    <div class="srcs">${r.pair.map(id=>`<div>${btn('finding',r.points[id].title+' →',id)}${source(id)}</div>`).join('')}</div>
    <div class="links">${link('original-report','Original report ↓')}${r.interview?link('interview','Read the complete interview ↓'):''}
    ${r.all.length?btn('download','Save references ↓','all')+btn('launch','Interview questions ↗','interview'):''}</div></div></section>
    <section id="report-index"><small>${esc(r.id)} / Complete report</small><h2>In this <em>report.</em></h2>
    ${r.all.length?`<label>Find a passage<input type="search" id="query" placeholder="Topic, finding ID or passage text"></label>
    <p role="status" id="matches"></p><div class="srcs">${r.all.map(id=>`<div data-finding="${esc(id)}">${btn('finding',id.split('-').at(-1).toUpperCase()+' · '+r.points[id].title,id)}${source(id)}</div>`).join('')}</div>`:''}
    <div class="links">${link('original-report','Read the report ↓')}<a href="expert-reviewer-program.html">Expert Reviewer Program →</a>${r.interview?link('interview','Read the complete interview ↓'):''}</div></section>
    <dialog aria-labelledby="modal-title"></dialog><div class="announce" role="status"></div></div>`
}

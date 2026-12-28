// SPDX-License-Identifier: MPL-2.0
/**
 * This developer tool reads selected public records and renders the Research
 * page without changing its sources. It does not define financial behavior.
 */
import {readFileSync} from 'node:fs'
import {GUIDES} from './article-reader.js'
import {editorialPath} from './editorial-publications.js'
import {eligibleReadings,eligibleInvestigations} from './learn-portal-pages.js'
import {escape as esc,action,tag} from '../../learn/js/article-collection.js'
import {allocationId as allocation,opening,study,recovery,paper,findings,phases,stops,snapshot,options,modes,methods,extras} from '../../learn/js/evidence-prompts.js'

const read = (root,path)=>JSON.parse(readFileSync(editorialPath(root,path),'utf8'))
const values = (body,key)=>[...body.matchAll(new RegExp('^- \\*\\*'+key+':\\*\\* (.+)$','gm'))].map(m=>m[1])
const paragraphs = (body,key)=>[...body.matchAll(new RegExp('^\\*\\*'+key+'\\.\\*\\* (.+)$','gm'))].map(m=>m[1].replaceAll('**','')).join(' ')
const edition = s=>s.repository+' @ '+s.commit_sha.slice(0,12)
const kinds = {code:'Code', research:'Research', legacy:'Experience'}

// These are editorial descriptions of existing public mappings. No material
// from unpublished follow-ups or unapproved report derivatives is read here.
const accounts = {
  'LGC-0001':'Elaine recalls an amount that exceeded the capacity of a field in a COBOL program.',
  'LGC-0002':'Elaine describes the risk of overlooking exceptional cases during a change.',
  'LGC-0003':'Elaine recommends changing one small part at a time and having a way back.',
  'LGC-0005':'Elaine describes unexpected entries in numeric fields and the complexity of names and addresses.',
  'LGC-0006':'Elaine describes the operational problem of rerunning a batch when work may already have taken place.',
  'LGC-0007':'Elaine describes batch processes that depend on earlier work finishing as expected.',
  'LGC-0008':'Otilia describes the difficulty of preserving business rules embedded in older programs.',
  'LGC-0009':'Otilia distinguishes the practices of a particular bank from general business rules.',
  'LGC-0010':'Otilia discusses the developer’s responsibility for reviewing generated code.'
}
function projected(s,bindings,excerpts) {
  const links = bindings.filter(b=>b.source_id===s.id)
  const base = {id:s.id, title:s.title, kind:kinds[s.kind], by:s.authors.join(', '), href:s.href,
    limit:s.limits, status:s.status.replaceAll('_',' '), nature:'Source summary',
    relations:links.map(b=>b.target_id+' · '+b.evidence_role.replaceAll('_',' ')+' · '+b.relationship.replaceAll('_',' '))}
  if (s.kind==='code') return {...base, by:s.project, origins:[edition(s)], action:'Open record',
    cite:`${s.repository} · ${s.version} · ${s.commit_sha} · ${s.execution_status.replaceAll('_',' ')}`,
    references:s.functions, fact:s.paragraphs[0], reading:links[0].explanation, nature:'Published code reading'}
  if (s.kind==='legacy') {
    const errors = s.id==='LGC-0004'
    const interview = s.href.match(/^legacy-(\d+)/)[1]
    return {...base, origins:['Legacy interview '+interview], action:'Read interview',
      cite:'Legacy Archive · Interview '+interview+' · '+(s.href.match(/#(\d+)-/) ? 'Answer '+s.href.split('#')[1][0] : 'Follow-up on batch processing'),
      title:errors?'What should an error tell you?':s.title,
      fact:errors?excerpts.errors.context:accounts[s.id],
      reading:errors?'Ask what an operator could reconstruct from the message and the log.':links[0].explanation,
      limit:errors?'This is professional advice. The interview does not evaluate KofBank. '+s.limits:s.limits}
  }
  // One consideration can discuss several papers. Keep both citations and locations.
  const studies = values(s.body,'Study').map(x=>x.replaceAll('*',''))
  const authors = values(s.body,'Authors'), versions = values(s.body,'Version'), locations = values(s.body,'Location')
  const references = values(s.body,'Source').map((line,i)=>({
    name:studies[i],href:line.match(/\]\((https:\/\/.+)\)$/)[1]
  }))
  const cite = studies.map((name,i)=>[name,authors[i],versions[i].replace('benchmark version ', 'benchmark v'),locations[i]].join(' · ')).join(' / ')
  return {...base, action:'Read consideration', references, origins:references.map((ref,i)=>studies[i]+' · '+versions[i].split(';')[0]), cite:s.record_id+' · '+s.reading_extent+' · '+cite,
    title:s.id===paper?'What makes a retry different?':s.title,
    fact:s.id===paper?'The authors propose a conflict when the same request key arrives with different normalized content.':paragraphs(s.body,'Source context'),
    reading:s.id===paper?'If the amount changes, check whether a repeated key still identifies the same instruction.':paragraphs(s.body,'Editorial interpretation'),
    limit:(s.id===paper?'The paper proposes an architecture. It did not test KofBank. ':'')+s.limits,
    relations:[s.title,s.topic,...base.relations,...values(s.body,'Evidence record').map(line=>line.match(/\[(.+?)\]/)[1])]}
}

function comparison(s) {
  const operations = [...new Set(s.test_ids.map(id=>id.split('.')[1]))]
  return {id:s.id, kind:'Tests', by:s.project, origins:[edition(s)], title:`${s.project} · ${operations.join(' / ')} · ${s.version}`,
    cite:s.finding_id+' · '+s.repository+' · '+s.commit_sha, nature:'Historical execution summary',
    fact:s.conformance.description[0], status:'Published comparison', href:s.href, action:'Open record',
    reading:`Inspect the individual outcomes for ${operations.join(', ')} in this revision before applying the comparison to another implementation.`,
    limit:'Only the listed cases and the recorded profile are covered. This page runs no tests and establishes no certification.',
    references:s.functions, relations:[...s.targets.map(t=>t.target_id),...s.test_ids]}
}

export function records(root,projection,published,publications) {
  const eligible = eligibleReadings(publications)
  const excerpts = Object.fromEntries(read(root,'docs/institutional/website/legacy-index.json').excerpts.map(e=>[e.id,e]))
  const rows = projection.sources.filter(s=>s.kind!=='legacy' || eligible.some(p=>p.href===s.href.split('#')[0]))
    .map(s=>projected(s,published.bindings,excerpts))
  for (const result of published.conformance_results??[]) rows.push(comparison(result))
  const guides = read(root,GUIDES)
  for (const p of eligibleInvestigations(eligible)) {
    const guide = guides[p.id]
    const base = {id:p.id, kind:'Code', by:guide.name, cite:'FinKore case study · '+p.authors.map(a=>a.name).join(', '),
      href:p.href, action:'Open study', status:p.status+' for publication', nature:'Study summary', limit:guide.limits}
    if (p.id===study) {
      const test = guide.sources.find(s=>s.title==='Recovery tests')
      const origin = ['KofBank study']
      rows.push({...base, origins:origin, title:'One error, three outcomes', art:'evidence/transfer',
        fact:'Three separate R$7 transfers returned code 90. One stopped before the balances changed. The other two stopped after the change.',
        reading:'A response code alone cannot establish whether the transfer changed the balances.',
        limit:'The study used controlled stops between steps. It did not simulate a crash in the middle of a write.'},
      {...base, id:recovery, origins:origin, by:'KofBank recovery', title:'What changed after the second run?', art:'evidence/journal',
        cite:base.cite+' · tests/run.sh · '+test.href.split('/blob/')[1], href:test.href, action:'Inspect tests',
        references:[{href:p.href+'#what-recovery-showed',name:'Local observations'}],
        fact:'Recovery completed each original transfer once in the local study. Running recovery again left both balances and both posting rows unchanged.',
        reading:'Check both balances and posting rows. A second recovery run differs from a new payment request.'})
    } else if (p.id==='PUB-0024') {
      const revision = p.external_sources.find(url=>url.includes('/tree/')).split('/tree/')[1]
      rows.push({...base, by:'java-payment-core', origins:['lmoraesdev/java-payment-core @ '+revision.slice(0,12)],
        title:'Two requests, one payment', cite:base.cite+' · '+revision, art:'articles/counter',
        fact:p.summary, reading:'A counter can include an attempt that rolls back. Check the committed charge separately.'})
    }
  }
  const account = rows.find(s=>s.id==='LGC-0004')
  if (account) {
    const e = excerpts.testing
    rows.push({id:e.interview+':'+e.id, by:account.by, origins:account.origins, kind:'Experience', title:'How many accounts would you test?',
      cite:'Legacy Archive · Interview '+e.interview+' · Answer '+e.answer, art:'article-index/checklist',
      status:'Published interview excerpt', href:account.href.split('#')[0], action:account.action,
      fact:e.quote, nature:'Literal interview excerpt', reading:'An account count alone cannot show which exceptions were tested.',
      limit:e.context+' This is one recollection, not a recommended minimum.'})
  }
  const order = [...opening,recovery,'PUB-0024','001:testing']
  const rank = s=>order.includes(s.id)?order.indexOf(s.id):order.length
  if (new Set(rows.map(r=>r.id)).size!==rows.length || rows.some(r=>!r.fact||!r.reading||!r.limit||!r.cite))
    throw new Error('Duplicate or incomplete public evidence note')
  return rows.sort((a,b)=>rank(a)-rank(b))
}

const link = (href,label)=>`<a href="${esc(href)}"${href.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':''}>${esc(label)}</a>`
const image = (art,alt='',size='284px')=>{
  const small = art==='home/research'?'articles/research':art+'-384'
  return `<img src="img/${art}.webp" width="768" height="512" alt="${esc(alt)}"
    ${art.startsWith('articles/')?'':`srcset="img/${small}.webp 384w, img/${art}.webp 768w" sizes="${size}"`}
    loading="lazy" decoding="async">`
}
const original = r=>link(r.href,r.action+' ↗')

const payment = 'PUB-0024'
const artById = {[allocation]:'articles/cent',[paper]:'home/research','LGC-0004':'about/interview',
  '001:testing':'articles/interruption',[payment]:'article-index/register'}
const source = (id,label)=>link('#source-'+id,label)
const dialog = (id,title,body,rubric='Research & Evidence')=>`<dialog id="${id}" aria-labelledby="${id}-title">
  <div class="dialog-bar">${tag(rubric)}<button class="close" aria-label="Close" autofocus>×</button></div>
  <h2 id="${id}-title">${title}</h2>${body}</dialog>`

// Each figure has a single destination, even when opened from another section.
const figures = [
  ['','A transfer, from screen to ledger','The response on the screen is one part of the story. Follow the saved instruction, the account balances and the ledger separately.','test'],
  ['evidence/journal','A saved instruction','The journal contains the instruction. At this stop, the sender and recipient still have their original balances.','test'],
  ['evidence/balances','Two balances change','The sender has R$7 less and the recipient R$7 more. At this stop there are still no posting rows.','test'],
  ['evidence/postings','One debit and one credit','The two rows describe one transfer. Counting the rows as separate payments would misread the record.','test'],
  ['about/interview','A question for the operator','A conversation about error handling prompts a new question. Which clues beyond the code could the operator see?','sources'],
  ['evidence/transfer','A message and a receipt','A warning alone cannot settle whether value moved. Compare the saved state of each test.','direct'],
  ['home/research','A different kind of evidence','A paper about retry handling gives us a related question. It provides no direct observation of this transfer.','related'],
  ['article-index/investigate','Two records can share one origin','The initial stop and recovery notes come from the same investigation. Check for dependence before counting corroborating evidence.','ask'],
  ['evidence/scales','What might change our minds?','Weigh an observation against the strongest plausible alternative. What would let you distinguish the two?','challenge']
]
function figure(i,size) {
  const [art,title,caption,destination]=figures[i]
  const zoomOnly=i>=1&&i<=3
  return `<button disabled data-figure="${i}" data-caption="${esc(caption)}" data-section="${destination}" aria-label="Enlarge illustration · ${title}" aria-haspopup="dialog">
    ${zoomOnly?'⤢':art?image(art,title,size):'<img src="img/kofbank-case-study.jpg" alt="A transfer, from screen to ledger" width="1200" height="630" fetchpriority="high">'}</button>`
}
const gallery = ()=>dialog('gallery','Illustrated field notes',`<img alt="">
  <h3 aria-live="polite"></h3><p></p><div class="between">${action('← Previous','data-step="-1"')}
  ${action('Explore this section ↓','data-explore')}${action('Next →','data-step="1"')}</div>`)

function note(r) {
  const art=artById[r.id]??r.art
  return `<details id="source-${r.id}" data-record="${r.id}" data-kind="${r.kind}" data-origins="${esc(JSON.stringify(r.origins))}">
    <summary>${esc(r.by)} · ${esc(r.title)}</summary>
    <div class="note">
      <div class="cardlead"><div>${tag(r.kind+' / '+r.id)}<h3 tabindex="-1">${esc(r.title)}</h3>
        <p class="small by">${esc(r.by)}</p></div>${art?image(art):''}</div>
      <dl>${['What the source says','Our reading','What remains open'].map((title,i)=>`<div><dt>${title}</dt><dd class="${['fact','reading','limit'][i]}">${esc([r.fact,r.reading,r.limit][i])}</dd></div>`).join('')}</dl>
      <div class="actions">${r.kind==='Research'?link(r.href,'Read research note ↗'):original(r)}
        ${action('+ Include in prompt',`data-add="${r.id}"`)}${action('Ask about this ↗',`data-single="${r.id}"`)}
        ${action('Challenge this reading ↗',`data-reading="${r.id}"`)}</div>
      <p class="note-status" role="status"></p>
      <details class="snippet" data-js><summary>Use an excerpt in your prompt</summary>
        <p><span class="nature">${r.nature}</span> · ${esc(r.by)} · ${r.id}</p>
        <label>Select words here with touch, a mouse or Shift and the arrow keys.<textarea readonly rows="4"></textarea></label>
        <div class="actions">${action('First sentence','data-first') }${action('Full note',`data-full="${r.id}"`)}</div>
        <div hidden class="clip"><p></p>${action('Include excerpt +','data-include')} ${action('Ask about excerpt ↗','data-clip')}</div>
      </details>
      <details class="references"><summary>References &amp; connections</summary>
        <p class="small citation">${esc(r.cite)} · ${r.id} · ${esc(r.status)}</p>
        ${(r.references??[]).map(ref=>link(ref.href,ref.name)).join(' · ')}
        <p>${(r.relations??[]).map(esc).join(' · ')}</p></details>
      ${action('Back to index ↑','data-index')}
    </div></details>`
}

function sidebar(id) {
  const split=id===allocation
  const label=split?'Allocation':'Payments'
  const title=split?'Who gets the last cent?':'Two requests.<br> One charge?'
  const name=split?'allocation':'payments'
  return `<article>${image('article-index/'+(split?'envelopes':'register'),'','200px')}
    <div><small>${label}</small><h3>${title}</h3>
    ${action(split?'Try two policies →':'Follow the counter →',`data-open="${name}" aria-haspopup="dialog"`)}
    <noscript>${source(id,'Read the note ↓')}</noscript></div></article>`
}
function experiments(has) {
  return (has(allocation)?dialog('allocation','Who gets the <span>last cent?</span>',`
    ${image('articles/cent')}
    <p>Divide whole cents between A and B in a 1:2 ratio. Give each their whole cents first. Who gets any cent left over?</p>
    <label>Amount in cents (1–10,000)<input id="amount" type="text" inputmode="numeric" value="7" autocomplete="off"></label>
    <div class="actions">${[6,7,8,1000].map(n=>action(n+'¢',`data-cents="${n}"`)).join('')}</div>
    <div id="division" aria-live="polite"></div><p class="small">Hypothetical arithmetic. No library runs here.</p>
    <div class="actions">${action('Design a test ↗','data-split')}${source(allocation,'Read the finding ↓')}</div>`,'Try a second case / Allocation'):'')+
    (has(payment)?dialog('payments','Two requests.<br><span>One charge?</span>',`
    ${image('article-index/register')}<p>Two requests reached java-payment-core in one local test. What did each record count?</p>
    <div class="pills">${['Request counter','Payment history'].map((label,i)=>action(label,`data-unit="${i}" aria-pressed="${!i}"`)).join('')}</div>
    <div aria-live="polite"><div data-view="0"><h3>2 requests</h3><p>The creation counter rose twice. It included an attempt that rolled back.</p></div>
    <div data-view="1" hidden><h3>1 stored charge</h3><p>PostgreSQL kept one charge. The final history counts committed charges in this test.</p></div></div>
    <div class="actions">${action('Challenge this finding →','data-jump="2"')}${source(payment,'Read the case ↓')}</div>`,'Try a second case / Payments'):'')
}

function investigation(has) {
  if (!has(study)||!has(recovery)) return ''
  return `<section class="story cover"><article>${tag('The investigation  /  KofBank')}
    <h2>The app says it failed. <span>Did the money move?</span></h2>
    ${figure(0)}
    <p>Three R$7 transfers returned error 90. All three still said “Authorized”. In two of the tests, the balances had already changed.</p>
    <div class="actions"><a href="#test">Inspect the three stops ↓</a>${source(study,'Read the case note ↓')}</div></article>
    <aside>${tag('Also in this edition')}${[allocation,payment].filter(has).map(sidebar).join('')}</aside></section>
  <section class="stat"><strong>2<em>/</em>3</strong><div><h3>The money had already moved.</h3>
    <p>Only one of those two transfers had both ledger entries. We chose the three interruption points. The fraction describes these tests and cannot predict a future failure.</p></div>
    ${action('Challenge this finding →','data-jump="1"')}</section>
  <section id="test">${tag('Inside the test  /  KofBank')}
    <div class="between"><h2>Would you send <span>R$7 again?</span></h2>${source(recovery,'Study scope ↓')}</div>
    <p class="introtext">Pick a stopping point, then follow the original transfer through recovery. These are recorded outcomes from a local study with synthetic accounts.</p>
    <div class="stops">${stops.map((name,i)=>`<div>
      <button disabled data-stop="${i}" aria-pressed="${i===1}">
        ${image(figures[i+1][0],figures[i+1][1],'(max-width: 750px) 28vw, 270px')}
        <span><small>0${i+1}</small> ${name}</span></button>${figure(i+1)}</div>`).join('')}</div>
    <div class="snapshot"><div class="between" data-js><p id="stop-name" class="rubric">Saved state</p>
      <div class="pills">${phases.map((name,i)=>action(name,`data-phase="${i}" aria-pressed="${!i}"`)).join('')}</div></div>
      <div id="result" aria-live="polite" data-js></div>
      <div class="matrix"><details><summary>Compare all three stops</summary>
      ${phases.map((name,i)=>`<table><caption>${name} · Original response 90</caption><thead><tr>${['Stop','Moved','Rows','Status'].map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead>
        <tbody>${stops.map((stop,j)=>{
          const s=snapshot(j,i)
          return `<tr><th scope="row">${stop}</th><td>${s.amount}</td><td>${s.rows}</td><td>${s.status}</td></tr>`
        }).join('')}</tbody></table>`).join('')}
        <p>Totals are cumulative. Recovery finished each order with one debit and one credit. The second run moved an additional R$0. A failure during a write was outside these tests.</p>
      </details>${action('Turn this into a test with AI ↗','data-design')}</div>
    </div>
    <div class="call between" data-js><div>${tag('Your call')}<h3>After error 90, what would you do?</h3></div>
      <div class="pills">${action('Send a new transfer','data-answer="0"') }${action('Check the original','data-answer="1"')}</div></div>
    <p id="answer" role="status"></p>
    <p class="small">The €7 in the article headline illustrates the story. These tests used BRL 7.00. Recovering a saved order and submitting a new one are different operations.</p>
  </section>`
}

function voices(has,excerpts) {
  if(!opening.every(has))return ''
  const quote=excerpts.find(e=>e.id==='errors').quote
  return `<section id="sources"><div class="quote"><div>${tag('From the Legacy Archive')}
    <h2>“${esc(quote).replace('meaningful.','<span>meaningful.</span>')}”</h2>
    <p><b>Elaine Richardson</b>　/　Legacy Archive 001</p></div>${figure(4,'420px')}</div>
    <div class="between context"><p>What could an operator reconstruct from the message and the log? Elaine’s advice gives us a practical question to ask. Her interview did not evaluate KofBank.</p>
      <a href="legacy-001-elaine-richardson.html#passage-errors">Read Elaine’s account →</a></div>
    <div class="reports"><article id="direct">${figure(5)}<div>${tag('Direct observation')}
      <h3>Did the money move?</h3><p>The balances tell us what changed. The study stopped between steps, leaving interruptions during writes untested.</p>${source(study,'Read source note →')}</div></article>
      <article id="related">${figure(6)}<div>${tag('Related research')}<h3>What if the amount changes on retry?</h3>
      <p>The paper considers a reused key with different content. It did not test KofBank.</p>${source(paper,'Read source note →')}</div></article></div></section>`
}
const choose = (key,label,list=options[key])=>`<label>${label}<select name="${key}">${list.map((name,i)=>`<option value="${i}">${esc(name)}</option>`).join('')}</select></label>`
const copy = label=>action(label,'class="primary" data-copy')

const selection = '<div class="sources"></div><p class="origins small"></p>'
const strategy = methods.map(m=>m[0])
function tools(kinds) {
  return `<section id="ask" data-js>${tag('Ask your AI')}
    <div class="between"><h2>Put the sources <span>side by side.</span></h2>${action('Choose sources +','data-choose')}</div>
    <div class="aigrid"><div>${figure(7,'380px')}${selection}</div>
      <div><div class="pills">${modes.map(([label],i)=>action(label,`data-mode="${i}"`)).join('')}</div>
      <h3 id="suggestion"></h3><p id="task"></p><p class="small" id="settings"></p>
      <div class="actions">${copy('Copy prompt')}${action('Review & edit ↗','data-edit')}</div><p role="status"></p></div></div>
  </section>
  ${dialog('editor','Build your <span>prompt.</span>',`<p>Prepared locally. Copy the text into your own AI assistant. Drafts stay in this tab until reload.</p>
    ${action('Jump to preview ↓','data-draft')}<div class="editgrid"><div>
    <div class="between"><strong id="count"></strong>${action('Choose sources +','data-choose')}</div>${selection}
    ${choose('mode','Investigation mode',modes.map(m=>m[0]))}
    <div id="contest"><label>Claim under review<textarea autocomplete="off" name="claim" rows="3"></textarea></label>
      <div id="context" class="small"></div>${choose('method','Review method',strategy)}<p class="small instruction"></p></div>
    <label>Question<textarea autocomplete="off" rows="3" name="question"></textarea></label>${action('Restore suggested question','data-restore-question')}
    <div class="pair">${choose('language','Answer language')}${choose('output','Output')}
      ${choose('audience','Audience')}${choose('depth','Depth')}</div>${choose('material','Material')}
      <div class="switches">${Object.entries(extras).map(([key,label])=>`<label><input type="checkbox" name="${key}"> ${label}</label>`).join('')}</div>
    <p id="scenario" class="small"></p></div>
    <div id="preview"><div class="between"><label for="draft" id="preview-title">Prompt preview</label>${action('Reset text','data-reset')}</div>
      <div id="preview-text"><textarea id="draft" rows="17" autocomplete="off" spellcheck="false"></textarea></div><p class="small" id="words"></p>
      <div class="actions">${copy('Copy prompt')}${action('Download .txt ↓','data-save')}</div>
      <p role="status"></p>
      <details><summary>What to check in the answer</summary>
        <ul><li>Who made each claim?</li><li>Which records share an origin?</li><li>Which statements are observations and which are assumptions?</li><li>What evidence would change the conclusion?</li></ul></details></div>
    </div>`,'Ask your AI')}
  ${dialog('chooser','Choose up to <span>four.</span>',`<div class="editgrid"><div>
    <input type="search" aria-label="Find a record" placeholder="Find a source…" autocomplete="off">
    ${choose('kind','Type',['All sources',...kinds])}<div id="choices"></div></div>
    <div><h3>Your selection</h3><div id="order"></div><p class="origins small" role="status"></p>
    <div class="actions">${action('Clear','data-clear')}${action('Restore opening selection','data-opening')}</div></div></div>
    <div class="actions">${action('Apply selection','class="primary" data-apply')}${action('Cancel','class="cancel"')}</div>`,'Ask your AI / Sources')}
  ${dialog('detail','Source <span>notes</span>','<div id="detail-note"></div>')}`
}

function challenge(has) {
  const cases=findings.map((f,i)=>({...f,i})).filter(f=>has(f.ids[0]))
  if(!cases.length)return ''
  return `<section id="challenge">${tag('Challenge our findings')}
    <h2>What would change <span>our conclusion?</span></h2>
    <div class="pills" data-js>${cases.map(({name,i})=>action(name,`data-case="${i}"`)).join('')}${action('Write your own claim +','data-own')}</div>
    <div class="finding"><div>${figure(8,'320px')}${tag('Finding under review')}
      <h3 id="claim" aria-live="polite">${cases[0].claim}</h3><p id="scope">${cases[0].scope}</p>${selection}</div>
      <div><h3>A reason to question it</h3><p id="doubt">${cases[0].doubt}</p>
      <h3>What to check</h3><p id="check">${cases[0].check}</p>
      <div data-js>${choose('strategy','Review method',strategy)}<p class="small instruction"></p>
      <div class="actions">${action('Preview challenge ↗','data-launch class="primary"')}${action('Copy challenge','data-copy')}</div><p role="status"></p></div></div></div>
    <noscript>${cases.map(f=>`<details><summary>${f.name}</summary><p>${f.claim} ${f.scope} ${f.doubt} ${f.check}</p>
      ${f.ids.filter(has).map(id=>source(id,id)).join(' · ')}</details>`).join('')}</noscript>
  </section>`
}

export function researchPage(root,projection,published,publications,directory) {
  const rows = records(root,projection,published,publications)
  const review = eligibleReadings(publications).find(p=>p.id==='PUB-0007')
  const kinds = [...new Set(rows.map(r=>r.kind))]
  const excerpts = read(root,'docs/institutional/website/legacy-index.json').excerpts
  const has=id=>rows.some(r=>r.id===id)
  const contest=challenge(has)
  return `<div class="research">
    <div class="mast"><h1>Research <span>&amp; Evidence</span></h1>
      <div><a href="#library">Explore sources ↓</a>${contest?'<a href="#challenge">Challenge ↓</a>':''}${action('Ask your AI ↗','data-edit')}</div></div>
    ${investigation(has)}${voices(has,excerpts)}${tools(kinds)}${contest}
    <section id="library">${tag('Evidence Explorer  /  Selected notes')}
      <div class="between"><h2>Go back to <span>the source.</span></h2>${action('Choose sources for AI +','data-choose')}</div>
      <div class="explorer"><details class="source-index">
        <summary>Browse ${rows.length} ${rows.length===1?'source':'sources'}</summary>
        <aside data-js>
        <input id="query" type="search" aria-label="Find a source" placeholder="Find a source…" autocomplete="off">
        <div class="pills">${['',...kinds].map(k=>action(k||'All sources',`data-filter="${k}"`)).join('')}</div>
        <div class="between"><span id="tally" class="small" role="status"></span>${action('Clear','data-clean')}</div>
        <div id="list"></div></aside>
        <div id="records">${rows.map(note).join('')}<p id="empty"${rows.length?' hidden':''}>No matching sources. ${action('Clear filters','data-clean')}</p></div>
      </details></div>
      ${tag('Collections & reading paths')}
      <div class="collections"><a href="code-evidence.html">Code Evidence</a><a href="academic.html">Academic Research</a>
        <a href="research.html">Research notes</a><a href="legacy.html#interviews">Legacy Archive</a><a href="reviews.html">Expert Reviews</a>
        ${review?link(review.href,review.title+' ↗'):''}
        <a href="coredoc.html">CoreDoc</a><a href="methodology.html">Methodology</a><a href="transparency.html">Transparency</a></div>
      <details class="directory"><summary>Engineering questions, selected findings &amp; reading paths</summary>${directory}</details>
      <p class="small">${rows.length} records from ${new Set(rows.flatMap(r=>r.origins)).size} identifiable origins. We group readings by study, interview or pinned software edition. Historical test summaries are separate records. Expert reviews are linked for reading only. Editorial comparisons create no new requirements.</p>
    </section>${experiments(has)}${gallery()}</div>`.replace(/[ \t]+$/gm,"")
}

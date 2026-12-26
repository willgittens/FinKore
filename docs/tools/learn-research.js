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
import {opening,study,recovery,paper,findings,phases,stops,snapshot,options,modes,methods,extras} from '../../learn/js/evidence-prompts.js'

const read = (root,path)=>JSON.parse(readFileSync(editorialPath(root,path),'utf8'))
const values = (body,key)=>[...body.matchAll(new RegExp('^- \\*\\*'+key+':\\*\\* (.+)$','gm'))].map(m=>m[1])
const paragraphs = (body,key)=>[...body.matchAll(new RegExp('^\\*\\*'+key+'\\.\\*\\* (.+)$','gm'))].map(m=>m[1].replaceAll('**','')).join(' ')
const edition = s=>s.repository+' @ '+s.commit_sha.slice(0,12)
const kinds = {code:'Code', research:'Research', legacy:'Experience'}
const artwork = {Code:'article-index/inspection',Research:'home/research',Experience:'article-index/approval',Tests:'article-index/checklist'}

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
const image = (art,alt='',size='284px',eager=false)=>{
  const small = art==='home/research'?'articles/research':art+'-384'
  return `<img src="img/${art}.webp" width="768" height="512" alt="${esc(alt)}"
    ${art.startsWith('articles/')?'':`srcset="img/${small}.webp 384w, img/${art}.webp 768w" sizes="${size}"`}
    ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`
}
const original = r=>link(r.href,r.action+' ↗')
const inspect = (r,label)=>action(label,`data-inspect="${r.id}" aria-haspopup="dialog"`)
const single = r=>action('Ask about this →',`data-single="${r.id}" aria-haspopup="dialog"`)

function note(r) {
  return `<details id="source-${r.id}" data-record="${r.id}" data-kind="${r.kind}" data-origins="${esc(JSON.stringify(r.origins))}">
    <summary>${esc(r.by)} · ${esc(r.title)}</summary>
    <div class="note">
      <p class="rubric">${r.kind} / <span class="by">${esc(r.by)}</span></p>
      <p class="small citation">${esc(r.cite)} · ${r.id} · ${esc(r.status)}</p>
      <div class="cardlead"><h3 tabindex="-1">${esc(r.title)}</h3>${image(r.art??artwork[r.kind])}</div>
      <dl>${['What the source says','Our reading','What remains open'].map((title,i)=>`<div><dt>${title}</dt><dd class="${['fact','reading','limit'][i]}">${esc([r.fact,r.reading,r.limit][i])}</dd></div>`).join('')}</dl>
      <div class="actions">${original(r)}${action('+ Include in prompt',`data-add="${r.id}"`)}${single(r)}</div>
      <p class="note-status" role="status"></p><div class="snippet" data-js>
        ${action('Challenge this reading →',`data-reading="${r.id}"`)}
        <p class="small"><span class="nature">${r.nature}</span> · Select text in the source note or use the keyboard.</p>
        ${action('Select excerpt',`data-select="${r.id}"`)}
        <div hidden class="selection"><label>Highlight part of this note with Shift and the arrow keys<textarea readonly rows="4">${esc(r.fact)}</textarea></label></div>
        <div hidden class="clip"><p></p>${action('Ask about excerpt →',`data-clip="${r.id}"`)}</div>
      </div>
      ${r.references?.length||r.relations?.length?`<details class="references"><summary>References &amp; connections</summary>
        ${(r.references??[]).map(ref=>link(ref.href,ref.name)).join(' · ')}
        <p>${(r.relations??[]).map(esc).join(' · ')}</p></details>`:''}
    </div></details>`
}

function perspectives(rows,excerpts) {
  const lenses = [
    ['Code observation','Read the','test.','A transfer can change both balances before the posting rows appear.','KofBank · Controlled test'],
    ['Academic research','Read the','paper.','What if a request comes back with a different amount?','Bogdan, Akzholbek & Iusup · 2026'],
    ['Practitioner account','Hear the','developer.','“'+excerpts.find(e=>e.id==='errors').quote+'”','Elaine Richardson · Legacy Archive']
  ]
  const visible = opening.flatMap((id,i)=>rows.filter(r=>r.id===id).map(r=>[r,lenses[i]]))
  if (!visible.length) return ''
  return `<section><div class="lenshead"><h2>What counts<br> as <span>evidence?</span></h2>
    <p>A transfer reports an error. Did the money move? Start with a test, a paper or a practitioner’s account.</p></div>
    <div class="lenses">${visible.map(([r,[category,start,end,phrase,credit]],i)=>`<article>
      <h3><button disabled data-lens="${r.id}" aria-pressed="${i===0}">
        ${image(artwork[r.kind],'','(max-width: 750px) 36vw, 328px',true)}
        <span class="rubric">${category}</span>${start} <span>${end}</span></button></h3>
      <p>${esc(phrase)}</p><p class="small">${esc(credit)}</p>
      ${action(i?'Examine source →':'Selected ↓',`data-lens="${r.id}"`)}
      <noscript>${original(r)}</noscript></article>`).join('')}</div>
    ${visible.map(([r])=>`<div class="reading-band" data-band="${r.id}">
      <div>${tag('Our reading')}<p>${esc(r.reading)}</p></div><div>${tag('The limit')}<p>${esc(r.id===study?r.limit:r.limit.split('. ').slice(0,2).join('. ').replace(/\.$/,'')+'.')}</p></div>
      <div>${original(r)}${inspect(r,'Source notes →')}${single(r)}</div></div>`).join('')}</section>`
}

function investigation(rows) {
  const test = rows.find(r=>r.id===recovery)
  if (!test) return ''
  const tabs = phases.map((name,i)=>action(name,`data-phase="${i}" aria-pressed="${!i}"`)).join('')
  return `<section class="story"><div><div>${tag('The investigation  /  KofBank')}
    <h2>The app says it failed. <span>Did the money move?</span></h2>
    <p>Three separate R$7 transfers returned error 90. All three still said “authorized”. A look at the balances told a different story.</p>
    <div class="actions">${link(rows.find(r=>r.id===study).href,'Read the case study ↗')}<a href="#test">Inspect the test ↓</a></div>
    </div>${image('evidence/transfer','A magnifying glass over a receipt beside a phone displaying an error','(max-width: 750px) 80vw, 595px')}</div>
    <div class="ratio"><strong><span>2</span> / 3</strong><div>${tag('What the records show')}<h3>In two tests, the money had already moved.</h3>
    <p>Only one of those two had both posting entries. This count describes three controlled stops. It gives no odds for a future transfer.</p></div></div></section>
    <section id="test">${tag('Inside a test  /  KofBank')}<h2>Three stops. <span>One error code.</span></h2>
    <p>Pick an interruption point. Compare the saved records before and after recovery.</p>
    <div class="stops">${stops.map((name,i)=>`<button disabled data-stop="${i}" aria-pressed="${i===1}">${image('evidence/'+['journal','balances','postings'][i],'','(max-width: 750px) 27vw, 295px')}<span><small>0${i+1}</small> ${name}</span></button>`).join('')}</div>
    <div data-js><div class="between"><p id="stop-name" class="rubric"></p><div class="tabs">${tabs}</div></div>
      <div id="result" aria-live="polite"></div></div>
    <div class="actions">${link(test.href,'Inspect recovery tests ↗')}${action('Turn this into a test with AI ↗','data-design')}</div>
    <details class="matrix"><summary>Compare all three stops</summary><div class="tabs">${tabs}</div>
    ${phases.map((name,i)=>`<table><caption>${name}</caption><thead><tr>${['Stop','Status','Moved','Rows'].map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead>
      <tbody>${stops.map((stop,j)=>{
        const s=snapshot(j,i)
        return `<tr><th scope="row">${stop}</th><td>${s.status}</td><td>${s.amount}</td><td>${s.rows}</td></tr>`
      }).join('')}</tbody></table>`).join('')}
      <p>Amounts are cumulative. Recovery finished each original instruction with one debit and one credit. Running it again changed neither balances nor entries. Sending a new order is a different operation.</p>
      <p>${esc(test.limit)} ${original(test)}</p></details></section>`
}

const dialog = (id,title,body)=>`<dialog id="${id}" aria-labelledby="${id}-title">
  <button class="close" aria-label="Close" autofocus>×</button>${tag('Research & Evidence')}
  <h2 id="${id}-title">${title}</h2>${body}</dialog>`
const choose = (key,label,list=options[key])=>`<label>${label}<select name="${key}">${list.map((name,i)=>`<option value="${i}">${esc(name)}</option>`).join('')}</select></label>`
const copy = label=>action(label,'class="primary" data-copy')
function tools() {
  return `<section id="ask" data-js>
    <div class="ruler"><h2>Ask <span>your AI</span></h2>${action('Choose sources +','data-choose')}</div>
    <div class="feature"><div>${tag('Across sources')}<h3 id="suggestion"></h3><p id="task"></p>
      <div class="actions">${copy('Copy prompt')}${action('Review & edit →','data-edit')}</div>
      <p class="small" id="settings"></p><p role="status"></p></div>
      ${image('article-index/investigate','', '320px')}</div>
    <div class="sources"></div><p class="origins small"></p>
    <div class="pills">${modes.map(([label],i)=>action(label,`data-mode="${i}"`)).join('')}</div>
  </section>
  ${dialog('editor','Ask <span>your AI</span>',`<div class="editgrid"><div>
    <div class="between"><strong id="count"></strong>${action('Change +','data-choose')}</div>
    <div class="sources"></div><p class="origins small"></p>
    ${choose('mode','Investigation',modes.map(m=>m[0]))}
    <div id="contest"><label>Claim to examine<textarea name="claim" rows="3"></textarea></label>
      <div id="context" class="small"></div>${choose('method','Challenge method',methods.map(m=>m[0]))}</div>
    <label>Your question<textarea rows="3" name="question"></textarea></label>${action('Restore suggested question','data-restore-question')}
    <div class="pair">${choose('language','Language')}${choose('output','Output')}</div>
    <details><summary>Audience, depth &amp; source context</summary>
      <div class="pair">${choose('audience','Audience')}${choose('depth','Depth')}</div>${choose('material','Material')}
      ${Object.entries(extras).map(([key,label])=>`<label><input type="checkbox" name="${key}"> ${label}</label>`).join('')}</details>
    <p id="scenario" class="small"></p></div>
    <div><label for="draft" class="between">Editable prompt <span class="small" id="words"></span></label>
      <textarea id="draft" rows="17" spellcheck="false"></textarea>
      <div class="actions">${copy('Copy prompt')}${action('Download .txt ↓','data-save')}${action('Reset','data-reset')}</div>
      <p role="status"></p><p class="small">Drafts stay in this tab until reload. Nothing is sent automatically.</p>
      <details><summary>What to check in the answer</summary>
        <ul><li>Who made each claim?</li><li>Which records share an origin?</li><li>Which statements are observations and which are hypotheses?</li><li>What evidence would change the conclusion?</li></ul></details></div>
    </div>`)}
  ${dialog('chooser','Choose <span>sources.</span>',`<p>Choose up to four records. Move them to change their order.</p>
    <input type="search" aria-label="Find a record" placeholder="Find a source…" autocomplete="off">
    <div id="order"></div><p class="origins small" role="status"></p><div id="choices"></div>
    <div class="actions">${action('Apply','class="primary" data-apply') }${action('Clear','data-clear') }${action('Opening selection','data-opening') }${action('Cancel','class="cancel"')}</div>`)}
  ${dialog('preview','Preview <span>challenge</span>',`<div id="preview-text"></div>
    <div class="actions">${copy('Copy challenge')}${action('Review & edit →','data-edit')}</div><p role="status"></p>`)}
  ${dialog('detail','Source <span>notes</span>','<div id="detail-note"></div>')}`
}

function challenge(rows) {
  const cases = findings.map((f,i)=>({...f,i,refs:f.ids.map(id=>rows.find(r=>r.id===id)).filter(Boolean)}))
    .filter(f=>f.refs[0]?.id===f.ids[0])
  if (!cases.length) return ''
  return `<section id="challenge"><div class="ruler"><h2>Challenge <span>our findings</span></h2>${action('Write your own claim →','data-own')}</div>
    <div class="tabs">${cases.map(({name,i})=>action(name,`data-case="${i}"`)).join('')}</div>
    ${cases.map(f=>`<div data-finding="${f.i}"><div class="feature"><div>${tag('Finding under review')}<h3>${esc(f.claim)}</h3>
      <p>${esc(f.scope)}</p><div class="actions">${f.refs.map(r=>inspect(r,(r.id===paper?'Bogdan et al. · 2026':r.by)+' ↗')+`<noscript>${original(r)}</noscript>`).join('')}</div>
      </div>${image('evidence/scales','','(max-width: 750px) 60vw, 417px')}</div>
      <div class="objection"><div>${tag('A reason to question it')}<h4>${esc(f.doubt)}</h4></div>
      <div>${tag('What to check next')}<p>${esc(f.check)}</p></div></div></div>`).join('')}
    <div class="actions">${action('Challenge with your AI →','data-launch class="primary"') }${action('Preview challenge','data-preview')}<span class="small">A proposed check. No new test has been run.</span></div></section>`
}

export function researchPage(root,projection,published,publications,directory) {
  const rows = records(root,projection,published,publications)
  const review = eligibleReadings(publications).find(p=>p.id==='PUB-0007')
  const kinds = [...new Set(rows.map(r=>r.kind))]
  const excerpts = read(root,'docs/institutional/website/legacy-index.json').excerpts
  return `<div class="research">
    <div class="mast"><h1>Research <span>&amp; Evidence</span></h1>
      <div><a href="#library">Explore sources ↓</a>${findings.some(f=>rows.some(r=>r.id===f.ids[0]))?'<a href="#challenge">Challenge ↓</a>':''}${action('Ask your AI ↗','data-edit')}</div></div>
    ${perspectives(rows,excerpts)}${investigation(rows)}${tools()}${challenge(rows)}
    <section id="library">${tag('Evidence Explorer')}<div class="between"><h2>Go back to <span>the source.</span></h2>${action('Ask your AI ↗','data-edit')}</div>
      <p>Read the observation, our interpretation and the questions left open.</p>
      <div class="explorer"><aside data-js>
        <input id="query" type="search" aria-label="Find a source" placeholder="Find a source…" autocomplete="off">
        <div class="pills">${['',...kinds].map(k=>action(k||'All sources',`data-filter="${k}"`)).join('')}</div>
        <div class="between"><span id="tally" class="small" role="status"></span>${action('Clear','data-clean')}</div>
        <div id="list"></div></aside>
      <div id="records">${rows.map(note).join('')}<p id="empty"${rows.length?' hidden':''}>No matching sources. ${action('Clear filters','data-clean')}</p></div></div>
      <div class="collections"><a href="code-evidence.html">Code Evidence</a><a href="academic.html">Academic Research</a>
        <a href="research.html">Research notes</a><a href="legacy.html#interviews">Legacy Archive</a><a href="reviews.html">Expert Reviews</a>
        ${review?link(review.href,review.title+' ↗'):''}</div>
      <details class="directory"><summary>Engineering questions, selected findings &amp; reading paths</summary>${directory}</details>
      <div class="method">${tag('About this selection')}<p>${rows.length} records from ${new Set(rows.flatMap(r=>r.origins)).size} identifiable origins. We group readings by study, interview or pinned software edition. Historical test summaries are separate records. Expert reviews are linked for reading only. Editorial comparisons create no new requirements.</p>
        <a href="coredoc.html">Explore CoreDoc ↗</a></div>
    </section></div>`.replace(/[ \t]+$/gm,"")
}

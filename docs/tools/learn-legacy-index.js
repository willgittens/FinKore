// SPDX-License-Identifier: MPL-2.0
/**
 * This developer tool reads public Markdown and artwork without changing them.
 * It validates and renders the archive index and does not define financial behavior.
 */
import {readFileSync,existsSync} from 'node:fs'
import {join,basename} from 'node:path'
import guide from '../institutional/website/legacy-index.json' with {type:'json'}
import {escapeHtml as esc,renderLearnMarkdown,GITHUB_FILE_BASE_URL} from './build-learn-pages.js'
import {audiences,languages} from '../../learn/js/article.js'
import {goals,formats,contexts,depths,extras,discover} from '../../learn/js/legacy-index.js'

const button = (label,attrs)=>`<button type="button" data-js ${attrs}>${esc(label)}</button>`
const options = labels=>labels.map((label,i)=>`<option value="${i}">${esc(label)}</option>`).join('')
const pick = (label,id,labels)=>`<label>${label}<select id="${id}">${options(labels)}</select></label>`
const tag = text=>`<p class="rubric">${esc(text)}</p>`
const pad = n=>String(n).padStart(2,'0')
const slug = /^[a-z][a-z0-9-]*$/

export function archiveModel(pages,root,selection=guide) {
  const {topics,excerpts} = selection
  const profiles = []
  const passages = []
  const seen = new Set()
  const checkArt = art=>{
    if (!/^(interviews|legacy)\/[a-z0-9-]+$/.test(art) ||
        ['','-384'].some(size=>!existsSync(join(root,'learn/img/'+art+size+'.webp')))) {
      throw new Error('Invalid or missing archive illustration: '+art)
    }
  }
  checkArt('legacy/recorder')
  for (const page of pages) {
    const {name,number:id,topics:keywords} = page.interview
    const profile = selection.profiles[id]
    const rows = excerpts.filter(q=>q.interview===id)
    if (!profile || !slug.test(profile.person) || !profile.summary || !profile.alt ||
        !rows.some(q=>q.id===profile.cover) || profiles.some(p=>p.id===id)) throw new Error('Invalid archive profile: '+id)
    checkArt(profile.art)
    const source = readFileSync(join(root,page.source),'utf8')
    if (!source.includes('**Interviewee:** '+name)) throw new Error('Archive interviewee differs from source')
    const answers = source.split(/^### .+$/m).slice(1)
    const questions = renderLearnMarkdown(source,page.source).headings.filter(h=>h.level===3)
    const href = basename(page.output)
    profiles.push({...profile,id,name,href,keywords,url:new URL(href,'https://finkore.dev/').href})
    for (const q of rows) {
      const index = q.answer-1
      const paragraphs = answers[index]?.split(/^## |^---$/m)[0].trim().split(/\n\n+/)
      if (!q.quote || !q.accent || !q.quote.includes(q.accent) || !questions[index] ||
          !paragraphs?.some(p=>(!p.startsWith('*') || p.startsWith('**')) && p.includes(q.quote))) {
        throw new Error('Archive quotation differs from public answer: '+q.id)
      }
      if (!slug.test(q.id) || seen.has(q.id) || !q.label || !q.alt || !q.context ||
          !q.topics.length || q.topics.some(t=>!Object.hasOwn(topics,t))) throw new Error('Invalid archive excerpt: '+q.id)
      seen.add(q.id)
      checkArt(q.art)
      passages.push({...q,fragment:questions[index].id})
    }
  }
  if (excerpts.length!==seen.size || profiles.length!==Object.keys(selection.profiles).length) throw new Error('Unregistered archive selection')
  const byId = new Map(passages.map(q=>[q.id,q]))
  return {topics,profiles,excerpts:excerpts.map(q=>byId.get(q.id))}
}

function dialogs() {
  const close = button('×','class="close" aria-label="Close"')
  return `<dialog id="gallery" aria-labelledby="gallery-title"><div class="inside">
    ${close}<p class="rubric" id="position" role="status"></p><div id="drawing"></div>
    <h2 id="gallery-title"></h2><p id="caption"></p><blockquote></blockquote>
    <p id="background"></p>
    <div class="between">${button('←','id="prev" class="arrow" aria-label="Previous illustration"')}
      ${button('Compare this passage ↗','id="galask" data-compare') }
      ${button('→','id="next" class="arrow" aria-label="Next illustration"')}</div>
  </div></dialog>
  <dialog id="excerpts" aria-labelledby="excerpt-title"><div class="inside">
    ${close}${tag('All excerpts')}<h2 id="excerpt-title"></h2><div id="passages"></div>
  </div></dialog>
  <dialog id="builder" aria-labelledby="editor-title"><div class="inside">
    ${close}${tag('Ask your AI  /  Legacy Archive')}<h2 id="editor-title">Read across interviews.</h2>
    <div class="editor-grid">
      <div>
        <div class="settings">
          ${pick('Goal','goal',goals.map(([label])=>label))}${pick('Reply in','language',languages)}
          ${pick('Audience','audience',audiences)}${pick('Format','format',formats)}
          ${pick('Context','context',contexts)}${pick('Depth','depth',depths)}
        </div>
        <details id="sources" open><summary>Selected passages</summary><div class="source-grid">
          ${['A','B'].map(side=>`<div class="source">
            <label>Source ${side}<select class="person"></select></label>
            <label>Passage ${side}<select class="choice"></select></label>
            <blockquote></blockquote>${button('Use full passage','class="unclip" hidden')}
            <a target="_blank" rel="noopener noreferrer"></a>
          </div>`).join('')}
        </div></details>
        <label>Your question<textarea id="custom" autocomplete="off" rows="3"></textarea></label>
        <div class="between">${button('Use suggested question','id="original"') }${button('Reverse order ⇄','id="exchange"')}</div>
        <fieldset><legend>Also include</legend>${extras.map((label,i)=>`<label><input type="checkbox" value="${i}"> ${label}</label>`).join('')}</fieldset>
      </div>
      <div class="output">
        <div class="between"><label for="draft">Your prompt</label>${button('Reset to original','id="restore"')}</div>
        <textarea id="draft" rows="17" autocomplete="off" spellcheck="false"></textarea>
        <div class="links">${button('Copy prompt','id="copyfull" class="primary"')}${button('Save .txt ↓','id="download"')}<small id="words"></small></div>
        <small role="status" id="status"></small><small>Drafts stay in this tab until reload. Nothing is sent automatically.</small>
      </div>
    </div>
  </div></dialog>`
}

function art(image,lead=false) {
  const path = 'img/'+image.art
  return `<a class="zoom" href="${path}.webp" aria-label="Enlarge illustration. ${esc(image.alt)}">
    <img width="768" height="512" src="${path}.webp" srcset="${path}-384.webp 384w, ${path}.webp 768w" sizes="(max-width: 720px) 90vw, 480px" alt="${esc(image.alt)}" ${lead?'fetchpriority="high"':'loading="lazy"'}></a>`
}

function quote(q) {
  const text = esc(q.quote).replace(esc(q.accent),s=>`<em>${s}</em>`)
  return `<blockquote data-line="${q.id}">${text}</blockquote>`
}

function profileCard({profile:p},model) {
  const q = model.excerpts.find(q=>q.id===p.cover)
  return `<article class="legacy-feature" data-profile="${p.id}" aria-labelledby="interview-${p.id}">
    ${art(p)}
    <div class="between">${tag('Interview  /  '+p.id)}${button('Another quote ↻','data-flip')}</div>
    <h3 id="interview-${p.id}"><a href="${p.href}">${esc(p.name)}</a></h3>
    <div aria-live="polite">${quote(q)}</div><p class="summary">${esc(p.summary)}</p>
    <div class="links"><a href="${p.href}">Read the interview →</a>
      ${button('All excerpts','data-excerpts') }${button('Compare ↗','data-compare')}</div>
  </article>`
}

function opening(model) {
  const {profiles,excerpts} = model
  if (!excerpts.length) return ''
  const [q] = excerpts
  const p = profiles.find(row=>row.id===q.interview)
  return `<section class="opening" aria-label="In their words" aria-roledescription="carousel">
    <div id="hero" aria-live="polite" aria-atomic="true">
      ${art(q,true)}<div>
        <p class="rubric">In their words &nbsp; / &nbsp; <span id="theme">${esc(q.label)}</span></p>
        ${quote(q)}
        <p class="credit"><strong>${esc(p.name)}</strong><span>Interview ${p.id}</span></p>
        <div class="links"><a href="${p.href}">Read the interview →</a>${button('Compare this quote ↗','data-compare')}</div>
      </div>
    </div>
    <div class="slides" data-js>
      ${button('←','class="arrow" id="back" aria-label="Previous quote"')}
      <div class="frames">${excerpts.map((item,i)=>`<button type="button" data-slide="${item.id}" aria-pressed="${i===0}" aria-label="${esc(profiles.find(p=>p.id===item.interview).name+' · '+item.label)}"><img alt="" width="384" height="256" src="img/${item.art}-384.webp"></button>`).join('')}</div>
      <span class="count"><b>01</b> / ${pad(excerpts.length)}</span>
      ${button('→','class="arrow" id="forward" aria-label="Next quote"')}
    </div>
  </section>`
}

export function archiveReader(page,doc,model,notes,discussion) {
  const rows = discover(model)
  const comparable = new Set(model.profiles.map(p=>p.person)).size>1
  const suitable = rows.length===2 && comparable
  const filters = [['','All interviews'],...Object.entries(model.topics)].map(([key,title])=>
    button(title,`data-topic="${esc(key)}" aria-pressed="${!key}"`)).join('')
  return `<div class="legacy-index" data-model="${esc(JSON.stringify(model))}" data-comparable="${comparable}">
    <div class="between trail"><nav aria-label="Publication path"><a href="publications.html">Publications</a> / Legacy Archive</nav>
      <div class="links"><a href="#interviews">All interviews ↓</a>${button('Ask your AI ↗','id="edit" aria-haspopup="dialog"')}</div>
    </div>
    <div class="between headline"><h1 id="${esc(doc.titleId)}">Legacy <em>Archive</em></h1><p>Banking software, in the words of the people who built it.</p></div>
    ${opening(model)}
    <section id="interviews" aria-labelledby="collection">
      <div class="between">
        <h2 id="collection">Interviews <sup id="total" aria-live="polite">${pad(rows.length)}</sup></h2>
        <div class="links" data-js>
          ${button('Compare visible quotes ↗',`id="compare-visible"${suitable?'':' hidden'}`)}
          ${button('Search interviews','id="find" aria-controls="search-tools" aria-expanded="false"')}
        </div>
      </div>
      <div class="between" id="search-tools" hidden>
        <input type="search" id="term" autocomplete="off" aria-label="Search interviews" placeholder="Search a name, number, topic or quote">
        ${button('Clear all','data-clear')}
      </div>
      <div class="between filters" data-js>
        <div role="group" aria-label="Filter by topic">${filters}</div>
        <select id="order" aria-label="Sort interviews"><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="name">Name A–Z</option></select>
        ${button('Clear all','data-clear hidden')}
      </div>
${comparable?'':'<p>Comparison requires interviews with two different people.</p>'}
      <div id="results">${rows.map(row=>profileCard(row,model)).join('')}</div>
      <div id="empty" role="status"${rows.length?' hidden':''}>No interviews found. ${button('Clear all','data-clear')}</div>
    </section>
    <section class="join" id="share-your-story">
      <div>${tag('Contribute to the archive')}<h2>Which story would you tell?</h2>
        <p>A first program, a difficult migration or a night on call. Start with a moment you still remember.</p>
        <div class="links"><a href="${esc(discussion)}" target="_blank" rel="noopener noreferrer">Share your story ↗</a></div>
      </div>
      <img src="img/legacy/recorder.webp" srcset="img/legacy/recorder-384.webp 384w, img/legacy/recorder.webp 768w" sizes="260px" width="768" height="512" alt="" loading="lazy">
      <details class="archive-info"><summary>About the archive and participation</summary>
        ${notes}
        <a href="${GITHUB_FILE_BASE_URL}${page.source}" target="_blank" rel="noopener noreferrer">View Markdown source ↗</a>
        <a href="network.html#legacy">Contribute to the Legacy Archive</a>
      </details>
    </section>
    ${button('Compare selection ↗','id="selection" hidden')}
    ${dialogs()}
  </div>`
}

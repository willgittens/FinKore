// SPDX-License-Identifier: MPL-2.0
/**
 * Renders an eligible article and its local reading aids. This developer tool
 * reads editorial data without changing it and writes nothing. It does not
 * define or execute financial behavior.
 */
import {readFileSync} from 'node:fs'
import {escapeHtml as esc, GITHUB_FILE_BASE_URL} from './build-learn-pages.js'
import {editorialPath} from './editorial-publications.js'
import {audiences, compose, contexts, languages} from '../../learn/js/article.js'

export const GUIDES = 'docs/institutional/editorial/reader-guides.json'
const text = value => typeof value === 'string' && value.trim().length > 0
const strings = rows => Array.isArray(rows) && rows.length && rows.every(text)
const indices = (rows, length) => Array.isArray(rows) && rows.length &&
  rows.every(n => Number.isInteger(n) && n >= 0 && n < length)
const local = /^[a-z0-9-]+\.html(?:#[a-z0-9-]+)?$/
const artwork = ['balance','cent','research','transfer','counter']
const rubric = label => `<p class="rubric"><span>${esc(label)}</span></p>`
const action = (goal, label) => `<button type="button" data-js data-goal="${goal}">${esc(label)} →</button>`
const link = (href, label) => `<a href="${esc(href)}"${href.startsWith('https:') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(label)} ↗</a>`

function image(name, lead = false) {
  const thumb = ['interruption','research'].includes(name) ? 'articles/' + name :
    name === 'transfer' ? 'home/transfer-384' : 'home/' + name
  const full = ['transfer','research'].includes(name) ? 'home/' + name : 'articles/' + name
  const src = `img/${lead ? full : thumb}.webp`
  const responsive = lead
    ? ` srcset="img/${thumb}.webp 384w, ${src} 768w" sizes="(max-width: 42rem) 85vw, (max-width: 64rem) 40vw, 518px"` : ''
  return `<img src="${src}"${responsive} width="${lead ? 768 : 384}" height="${lead ? 512 : 256}" alt="" decoding="async" ${lead ? 'fetchpriority="high"' : 'loading="lazy"'} />`
}

// Derive citations from the actual manuscript. Extra pointers in the recovery
// study must stay on the two revisions already recorded for that publication.
function sourceNotes(p, guide, content) {
  const citations = new Map()
  for (const [, href, label] of content.matchAll(/<a href="([^"]+)"[^>]*>(.*?)<\/a>/g)) {
    if (!citations.has(href)) citations.set(href, label.replace(/<[^>]+>/g, '').replaceAll('&#39;', "'").replaceAll('&amp;', '&'))
  }
  if (!guide.sources) return [...citations].slice(0, guide.feature === 'counter' ? 10 : 6).map(([href, title]) => ({href, title}))
  for (const {title, href} of guide.sources) {
    const pinned = p.external_sources.some(url => {
      const match = url.match(/^(https:\/\/github\.com\/[\w-]+\/[\w-]+)\/(?:tree|blob)\/([a-f0-9]{40})/)
      return match && href.startsWith(match[1] + '/blob/' + match[2] + '/')
    })
    if (!text(title) || !pinned || !/^https:\/\/github\.com\/[\w./-]+(?:#L\d+-L\d+)?$/.test(href) ||
        href.includes('..')) throw new Error('Unbound source in ' + p.id)
  }
  return guide.sources
}

export function readerModel(p, guide, content) {
  if (!guide || !artwork.includes(guide.art) || !text(guide.accent) || !p.title.includes(guide.accent) ||
      !text(guide.name) || !text(guide.limits) || !text(guide.method) || !text(guide.referenceTitle) ||
      !local.test(guide.reference) || guide.reference.split('#')[0] === p.href ||
      (guide.next && (!/^PUB-\d{4}$/.test(guide.next) || guide.next === p.id)) ||
      !strings(guide.checklist) || !strings(guide.facts) || guide.goals?.length !== 6 ||
      !['recovery','counter',undefined].includes(guide.feature) ||
      (!guide.feature && !text(guide.pause))) throw new Error('Invalid article guide: ' + p.id)
  const notes = sourceNotes(p, guide, content)
  const url = 'https://finkore.dev/' + p.href
  const links = notes.map(({href}) => new URL(href, url).href)
  if (new Set(guide.goals.map(goal => goal.label)).size !== 6 || !guide.goals.every(goal =>
    text(goal.label) && text(goal.question) && text(goal.instructions) &&
    indices(goal.facts, guide.facts.length) && indices(goal.sources, links.length))) {
    throw new Error('Invalid goals or source references: ' + p.id)
  }
  return {notes, model: {title: p.title, url, links, facts: guide.facts, limits: guide.limits, goals: guide.goals}}
}

function records(notes) {
  const stages = [
    ['Before recovery', 'All three transfers returned code 90. Only two had already changed the balances.'],
    ['After recovery', 'Each original transfer reached Posted with one debit and one credit. Each sender paid R$7 once.'],
    ['Run it again', 'No additional movement. The balances and both posting rows stayed the same for each transfer.']
  ]
  const stops = ['Journal', 'Balance update', 'Posting entries']
  return `<section class="records">${rubric('Inspect the records')}<h3>What did each stop leave behind?</h3>
    <div data-js class="switches" role="group" aria-label="Recovery stage">${stages.map(([label], i) =>
      `<button type="button" data-stage="${i}" aria-pressed="${i === 0}">${label}</button>`).join('')}</div>
    ${stages.map(([label, explanation], i) => `<div class="snapshot">
      <table><caption>${label}</caption>
        <thead><tr>${['Stopped after','Money moved?','Posting rows','Status'].map(s => `<th scope="col">${s}</th>`).join('')}</tr></thead>
        <tbody>${stops.map((stop, j) => `<tr><th scope="row">${stop}</th><td>${i || j ? 'Yes' : 'No'}</td><td>${i || j === 2 ? 2 : 0}</td><td>${i ? 'Posted' : 'Authorized'}</td></tr>`).join('')}</tbody>
      </table><p>${explanation}</p></div>`).join('')}
    <p data-js id="observed" role="status"></p>
    <div class="reader-actions">${link(notes[2].href,'See the recovery tests')}${action(2,'Turn this into tests')}</div>
  </section>`
}

function illustrate(content, guide, notes) {
  const blocks = new Map()
  if (guide.feature === 'recovery') {
    blocks.set('why-the-journal-comes-first', `<div class="sequence">${['Request','Interruption','Recovery'].map((name,i) =>
      `<figure>${image(['counter','interruption','balance'][i])}<figcaption><span>0${i+1}</span> ${name}</figcaption></figure>`).join('')}</div>`)
    blocks.set('what-recovery-showed', `<div class="finding"><strong>90</strong><div>${rubric('The return code')}
      <h3>One error. <span>Three different outcomes.</span></h3><p>Three separate R$7 transfers stopped at different points. All three still showed “Authorized”.</p></div></div>${records(notes)}`)
    blocks.set('two-errors-two-different-outcomes', `<div class="pause"><div>${rubric('Before you retry')}
      <h3>Are you finishing the first transfer <span>or starting a second one?</span></h3></div>${image('research')}</div>`)
    blocks.set('what-to-verify-in-a-transfer-test', `<div class="boundary">${rubric('A detail worth checking')}
      <h3>Does 100 mean R$1 or R$100?</h3><p>The integration source describes cents. At the raw COBOL boundary, 100 with BRL moved R$100 in the local test. The end-to-end HTTP path was outside the experiment.</p>
      ${action(3,'Review the boundaries in my system')}</div>`)
  } else if (guide.feature === 'counter') {
    blocks.set('what-was-the-counter-counting', `<div class="finding"><strong>+2</strong><div>${rubric('Creation counter')}
      <h3>Two increments. <span>One committed charge.</span></h3><p>The losing write rolled back with its event. Its counter increment survived.</p>
      ${action(2,'Turn this into tests')}</div></div>`)
    blocks.set('does-a-trailing-zero-change-the-instruction', `<div class="boundary">${rubric('Request identity')}
      <h3>100.0 or 100.00?</h3><p>The same number of centavos can have two different representations in a request.</p>${action(3,'Review the boundaries in my system')}</div>`)
  } else {
    const headings = [...content.matchAll(/<h2 id="([^"]+)"/g)]
    blocks.set(headings[1]?.[1], `<div class="pause"><div>${rubric('A question to test')}<h3>${esc(guide.pause)}</h3>
      ${action(2,'Turn this into tests')}</div>${image(guide.art === 'research' ? 'balance' : 'research')}</div>`)
  }
  for (const [id, block] of blocks) {
    if (!id) continue
    const heading = `<h2 id="${id}">`
    if (!content.includes(heading)) throw new Error('Missing article insertion point: ' + id)
    content = content.replace(heading, () => `<div class="editorial-break">${block}</div>\n${heading}`)
  }
  return content
}

const select = (name, title, labels) => `<label>${title}<select id="${name}"${name === 'goal' ? ' autofocus' : ''}>${labels.map(label =>
  `<option>${esc(label)}</option>`).join('')}</select></label>`

function tools(model, guide) {
  const titles = guide.goals.map(g => g.label)
  return `<div id="article-data" hidden data-model="${esc(JSON.stringify(model))}"></div>
    <button type="button" id="ask-passage" aria-keyshortcuts="Alt+a" hidden>Ask about this passage ↗</button>
    <dialog id="builder" aria-labelledby="builder-title"><div class="inside">
      <button type="button" class="close" aria-label="Close prompt editor">×</button>
      ${rubric('Ask your AI / ' + guide.name)}<h2 id="builder-title">Make it your own.</h2>
      <p>Edit the prompt and paste it into your own AI assistant. Nothing is sent from this page. Use synthetic data only.</p>
      <div id="excerpt" hidden><button type="button" id="remove">Remove</button><strong>Selected passage</strong><p></p></div>
      <div class="settings">${select('goal','Goal',titles)}${select('language','Reply in',languages)}
        ${select('audience','Audience',audiences)}${select('context','Context',contexts)}</div>
      <div class="reader-actions"><label for="draft">Your prompt</label><button type="button" id="reset">Reset to original</button></div>
      <textarea id="draft" spellcheck="false" autocomplete="off"></textarea>
      <div class="reader-actions"><button type="button" class="primary" id="copyfull">Copy prompt</button>
        <button type="button" id="download">Save .txt ↓</button><small id="words"></small></div>
      <small id="editor-status" role="status"></small><small>Edits stay in this tab. Changing a setting opens a separate draft.</small>
    </div></dialog>
    <dialog id="article-search" aria-labelledby="search-title"><div class="inside">
      <button type="button" class="close" aria-label="Close search">×</button>
      ${rubric(guide.name)}<h2 id="search-title">Search this article</h2>
      <input autofocus id="term" aria-label="Search this article" type="search" autocomplete="off" />
      <p role="status" id="search-count"></p><div id="matches"></div>
    </div></dialog>`
}

function panel(guide, model) {
  return `<section id="prompt" tabindex="-1">${rubric('Ask your AI')}<h2>Go a little deeper.</h2>
    <div data-js>${select('intent','What would you like to do?',guide.goals.map(g => g.label))}
      <p id="question"></p><div class="reader-actions"><button type="button" class="primary" id="quick">Copy prompt</button>
      <button type="button" id="edit">Review &amp; edit</button></div>
      <small role="status" id="feedback"></small><small id="configuration"></small>
      <small>Select text in the story and choose “Ask about this passage” or press Alt+A.</small>
    </div><div id="prompt-fallback"><p>Copy this prompt into your own AI assistant.</p><pre>${esc(compose(model))}</pre></div>
  </section>`
}

function team(guide) {
  return `<div class="workshop" id="team"><section>${rubric('Take it to your team')}
    <h2>Could your system <span>pass?</span></h2><p>Use a synthetic example. Mark each step as you go.</p>
    ${guide.checklist.map(item => `<label><input data-js type="checkbox" />${esc(item)}</label>`).join('')}
    <div class="reader-actions" data-js><button type="button" id="save">Download checklist ↓</button><small id="checked" role="status"></small></div>
    <small role="status" id="save-status"></small></section>
    <section data-js>${rubric('Ask your AI')}<h2>Where would you go next?</h2>
      <p>Choose a short prompt. You can add case details and sources in the editor.</p>
      ${guide.goals.map(({label},i) => action(i,label)).join('')}
    </section></div>`
}

function nextReading(p, publications, guides, guide) {
  const rows = [...p.related]
  if (guide.next && !rows.some(r => r.id === guide.next)) rows.push({id: guide.next})
  const links = rows.flatMap(r => {
    const other = publications.find(x => x.id === r.id && x.id !== p.id && ['approved','published','corrected'].includes(x.status))
    if (!other) return []
    return [{title:other.title, href:other.href, art:guides[other.id]?.art ?? 'research',
      label: other.type === 'technical_case_study' ? 'Next case study' : 'Related reading', reason:r.reason, basis:r.basis}]
  })
  links.push({title:guide.referenceTitle, href:guide.reference, art:'research', label:'Reference'})
  return `<section class="next-reading" id="recommended-reading" aria-labelledby="recommended-reading-title">
    <h2 class="visually-hidden" id="recommended-reading-title">Recommended reading</h2>
${p.related.length ? '<h3 class="visually-hidden">Related publications</h3>' : ''}
    <div id="reading-related-publications">${links.map(item => `<div><div>${rubric(item.label)}<h3><a href="${esc(item.href)}">${esc(item.title)}</a></h3>
      ${item.reason ? `<small>${esc(item.basis)} relationship</small><p>${esc(item.reason)}</p>` : ''}<a href="${esc(item.href)}">${item.label === 'Reference' ? 'Explore the reference' : 'Read the story'} →</a></div>${image(item.art)}</div>`).join('')}</div>
  </section>`
}

export function renderReader(root, p, publications, content, metadata, notices, extra) {
  const guides = JSON.parse(readFileSync(editorialPath(root, GUIDES), 'utf8'))
  const guide = guides[p.id]
  const {notes, model} = readerModel(p, guide, content)
  const category = p.type === 'technical_case_study' ? 'Case study' : p.type.replaceAll('_',' ')
  const toc = [...content.matchAll(/<h2 id="([^"]+)">(.+?)<\/h2>/g)].map(([,id,title]) =>
    `<li><a href="#${id}">${title.replace(/<[^>]+>/g, '')}</a></li>`)
  const highlight = esc(p.title).replace(esc(guide.accent), value => `<span>${value}</span>`)
  return `<div class="article-reader">
    <div class="trail"><nav aria-label="Publication path"><a href="publications.html">Publications</a> / ${esc(category)} / ${esc(guide.name)}</nav>
      <div class="reader-actions"><button type="button" data-js id="find">Search this article</button>
        <button type="button" data-js id="share">Copy article link</button><a href="#prompt">Ask your AI ↓</a></div>
    </div><small role="status" id="link-status"></small><input type="text" id="manual-link" aria-label="Article link" readonly hidden />
    <header class="opening" itemscope itemtype="https://schema.org/Article" itemid="${esc(model.url)}#article">
      <div>${rubric(category + ' / ' + guide.name)}<h1 itemprop="headline">${highlight}</h1>
        <p itemprop="description">${esc(p.summary)}</p>${metadata}</div>${image(guide.art,true)}
    </header>
    <div class="reading">
      <article id="story" class="prose" tabindex="-1">${notices}${illustrate(content,guide,notes)}
        ${extra}<p class="scope"><strong>Scope and limits.</strong> ${esc(guide.limits)}</p>
        <p class="resources">${link('publications.html','All public publications')} ${link(GITHUB_FILE_BASE_URL+'CONTRIBUTING.md#contribute-knowledge','Challenge a claim or suggest a correction')}</p>
      </article>
      <aside class="margin">
        <nav aria-label="In this story"><details id="contents" open><summary class="rubric">In this story</summary><ol>${toc.join('')}<li><a href="#team">Take it to your team</a></li></ol></details></nav>
        ${panel(guide,model)}
${guide.person ? `<section class="person">${image(guide.feature === 'recovery' ? 'collor' : 'counter')}${rubric('Project creator')}
          <h2>${esc(guide.person)}</h2><p>${esc(p.credits.join(' · '))}</p>${link(p.external_sources[0],'Explore '+guide.name)}</section>` : ''}
        <section class="sources">${rubric('Source notes')}
          ${notes.map(n => link(n.href,n.title)).join('')}
${guide.person ? '' : `<p>${esc(p.credits.join(' · '))}</p>`}
        </section>
        <div class="method"><section>${rubric('Method')}<h2>What we could see</h2><p>${esc(guide.method)}</p>
          <p>${esc(p.evidence_status)}</p>${action(1,'Challenge the evidence')}</section>
        <details class="site-notes"><summary>Editorial and site information</summary>
          <a href="methodology.html">Methodology</a><a href="about.html#how">Review process</a>
          <a href="transparency.html">Transparency</a><a href="contributing.html">Contributing</a>
          <a href="licensing.html">Licensing</a><a href="privacy.html">Privacy</a>
        </details></div>
      </aside>
    </div>
    ${team(guide)}${nextReading(p,publications,guides,guide)}${tools(model,guide)}
  </div>`
}

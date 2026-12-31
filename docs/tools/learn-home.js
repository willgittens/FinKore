// SPDX-License-Identifier: MPL-2.0
/**
 * Renders the editorial Home. This developer tool reads selected public records
 * without changing them and writes nothing. The static example does not define
 * or execute financial behavior.
 */
import { readFileSync } from 'node:fs'
import { GITHUB_PROJECT_URL, escapeHtml } from './build-learn-pages.js'
import { editorialPath, sha256 } from './editorial-publications.js'
import { eligibleInvestigations, eligibleReadings } from './learn-portal-pages.js'
import { projectDirection, renderFooterIdentity } from './learn-presentation.js'

const cover = {
  lead: {
    id: 'PUB-0023', art: 'transfer', label: 'Case study / KofBank',
    title: 'What happens when you', accent: 'transfer €7?',
    summary: 'Follow a transfer through KofBank with Melissa Monfre dos Santos, from the first request to the COBOL code that updates both balances.'
  },
  stories: [
    { id: 'PUB-0006', art: 'collor', label: 'Legacy Archive',
      title: 'Rewriting banking software during the Collor Plan',
      summary: 'What happens when a team has one weekend to rewrite the rules for bank accounts across Brazil?',
      credit: 'Interview with', name: 'Otilia Borges' },
    { id: 'PUB-0024', art: 'counter', label: 'Engineering',
      title: 'One payment. Why did the counter say two?', credit: 'With', name: 'Leandro Moraes' },
    { href: 'finding-allocation.html', art: 'cent', label: 'Money',
      title: 'Who gets the extra cent?',
      summary: 'Split €10 three ways. Two people get €3.33. Who gets €3.34, and who decides?' }
  ]
}
const questions = [
  ['Code Evidence', 'Does every library split €10 the same way?', 'code-evidence.html', 'Compare implementations'],
  ['Academic Evidence', 'How do small rounding errors add up?', 'academic.html', 'Browse publications'],
  ['Expert Reviews', 'What should an audit trail tell us about a payment?', 'reviews.html', 'Explore expert reviews']
]
const interviews = [
  { id: 'PUB-0005', number: '001', art: 'elaine',
    quote: 'I started my career as a developer by ', accent: 'blind luck.',
    context: 'In 1984, Elaine was managing a pizza restaurant. A call on Friday afternoon put her in a programming course the following Monday.' },
  { id: 'PUB-0006', number: '002', art: 'otilia',
    quote: 'At just 16 or 17 years old, we were already working with COBOL and Assembler in a major Brazilian bank.' }
]

function art(name, loading = 'lazy') {
  const size = ['transfer', 'research', 'elaine'].includes(name) ? 'width="768" height="512"' : 'width="384" height="256"'
  const source = `img/home/${name}`
  const fetch = loading === 'lead'
    ? `srcset="${source}-384.webp 384w, ${source}.webp 768w" sizes="(max-width: 424px) calc(100vw - 40px), 505px" fetchpriority="high"`
    : `loading="${loading}" fetchpriority="low"`
  return `<img src="${source}.webp" ${size} alt="" ${fetch} decoding="async" />`
}
const label = text => `<p class="rubric">${escapeHtml(text)}</p>`
const action = (href, text, attributes = '') =>
  `<a class="read-on" href="${escapeHtml(href)}"${attributes}>${escapeHtml(text)} <span aria-hidden="true">→</span></a>`
const heading = (title, href, more) =>
  `<div class="section-title"><h2>${escapeHtml(title)}</h2>${action(href, more)}</div>`
const newTab = ' target="_blank" rel="noopener noreferrer"'

function renderCover(records) {
  const { lead, stories } = cover
  const story = records.get(lead.id)
  const rows = stories.filter(item => !item.id || records.has(item.id)).map(item => {
    const href = item.id ? records.get(item.id).href : item.href
    return `<article>
      <div>${label(item.label)}
        <h2><a href="${escapeHtml(href)}">${escapeHtml(item.title)}</a></h2>
        ${item.summary ? `<p class="deck">${escapeHtml(item.summary)}</p>` : ''}
        ${item.credit ? `<p class="credit">${escapeHtml(item.credit)} <strong>${escapeHtml(item.name)}</strong></p>` : ''}
      </div>
      ${art(item.art)}
    </article>`
  })
  return `<section class="cover" id="featured-investigations" aria-labelledby="hero-title">
    <article class="lead-story">
      ${story ? `
      ${art(lead.art, 'lead')}
      <div id="featured-investigations-title">${label(lead.label)}</div>
      <h1 id="hero-title">${escapeHtml(lead.title)} <span>${escapeHtml(lead.accent)}</span></h1>
      <p class="deck">${escapeHtml(lead.summary)}</p>
      <div class="byline"><p>By <strong>${escapeHtml(story.authors[0].name)}</strong></p>${action(story.href, 'Read the story')}</div>` :
      `<h1 id="hero-title">Financial software. <span>Open to investigation.</span></h1>
      ${action('publications.html', 'Explore publications')}`}
    </article>
    <div class="cover-stories">${rows.join('\n')}</div>
  </section>`
}

function research() {
  return `<section class="investigation" id="financial-questions">
    ${heading('Research & Evidence', 'evidence.html', 'Explore the research')}
    <div class="research-grid">
      <div>${art('research')}
        <h3>Where does a financial rule come from?</h3>
        <p class="deck">Start with a question. Trace it through the code, the literature and the people who work with it.</p>
      </div>
      <ol role="list">${questions.map(([category, question, href, text]) =>
        `<li><p class="category">${escapeHtml(category)}</p><h3>${escapeHtml(question)}</h3>${action(href, text)}</li>`).join('\n')}
      </ol>
    </div>
  </section>`
}

function legacy(records, readReader) {
  const rows = interviews.map(item => {
    const { href, authors } = records.get(item.id)
    const name = authors[0].name
    if (!readReader(href).includes(item.quote + (item.accent ?? ''))) {
      throw new Error(`Home quotation differs from the published interview: ${item.id}`)
    }
    const read = action(href, 'Read the interview', ` aria-label="Read the interview with ${escapeHtml(name)}"`)
    return `<article>
      <div>
        <h3 class="rubric">Interview ${item.number} / ${escapeHtml(name)}</h3>
        <blockquote cite="${escapeHtml(href)}"><span>“</span>${escapeHtml(item.quote)}<span>${escapeHtml(item.accent ?? '')}”</span></blockquote>
        ${item.context ? `<p class="deck">${escapeHtml(item.context)}</p>${read}` : ''}
      </div>
      ${art(item.art)}
      ${item.context ? '' : read}
    </article>`
  })
  return `<section class="archive" id="home-legacy">
    ${heading('Legacy Archive', 'legacy.html#interviews', 'All interviews')}
    ${rows.join('\n')}
  </section>`
}

// Published scenarios are fixed editorial illustrations. The browser only changes
// which story, table and feedback are visible.
const transfer = [
  {
    label: '01 / The transfer', title: 'Did the €7 go', accent: 'the right way?',
    story: 'Ana asks to send Ben €7 with no fee. The app says it worked. Here’s what happened to both accounts.',
    rows: [['Ana', '€30', '+ €7', '€37'], ['Ben', '€20', '− €7', '€13']],
    question: 'Should this transfer pass your test?',
    answers: [
      ['Yes, the total is still €50.', 'The total is right. Which account gained €7?'],
      ['No, Ben paid Ana.'],
      ['No, €7 is missing.', '€37 plus €13 still makes €50. Look at who paid whom.']
    ],
    feedback: 'Select an answer to see what happens next.'
  },
  {
    label: '02 / The exception', title: 'The app reports', accent: 'an error.',
    story: 'In a new test, both balances changed. The transfer is authorized but not yet posted.',
    rows: [['Ana', '€30', '− €7', '€23'], ['Ben', '€20', '+ €7', '€27']],
    question: 'What should happen next?',
    answers: [
      ['Send another €7.', 'Ben already has €27. A new transfer could pay him twice.'],
      ['Tell Ana the transfer failed.', 'The balances changed. An error alone cannot tell Ana whether the transfer failed.'],
      ['Check the original transfer first.']
    ],
    feedback: 'You spotted the reversal. Now consider a different outcome.'
  }
]

function balances({rows}, index) {
  return `<table aria-label="Illustrative balances in euros"${index ? ' hidden' : ''}>
    <thead><tr>${['Account', 'Before', 'Change', 'After'].map(text => `<th scope="col">${text}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([name, ...values]) =>
      `<tr><th scope="row">${escapeHtml(name)}</th>${values.map(value => `<td>${escapeHtml(value)}</td>`).join('')}</tr>`).join('')}</tbody>
    <tfoot><tr><th scope="row" colspan="3">Combined balance</th><td>€50</td></tr></tfoot>
  </table>`
}

function challenge(href) {
  const read = action(href, 'Read the KofBank case study')
  return `<div class="transfer">
    <div class="scenario">
      ${label('Money / Transfer')}
      ${transfer.map((step, i) => `<div${i ? ' hidden' : ''}>
        <h3 tabindex="-1"${i ? ' aria-describedby="reversal-feedback"' : ''}>${escapeHtml(step.title)} <span>${escapeHtml(step.accent)}</span></h3>
        <p class="deck">${escapeHtml(step.story)}</p>
        ${i ? read : ''}
      </div>`).join('')}
    </div>
    ${art('balance')}
    <div class="balances">${transfer.map(balances).join('')}</div>
    <div class="challenge">
      ${transfer.map((step, i) => `<div class="question"${i ? ' hidden' : ''}>
        ${label(step.label)}
        <h3>Can your system pass?</h3>
        <p id="question-${i}" class="deck">${escapeHtml(step.question)}</p>
        <div class="answers" role="group" aria-labelledby="question-${i}" hidden>
          ${step.answers.map(([answer, hint], j) =>
            `<button type="button" class="answer"><span aria-hidden="true">${'ABC'[j]}</span>${escapeHtml(answer)}${hint ? `<span hidden><strong>Try again.</strong> ${escapeHtml(hint)}</span>` : ''}</button>`).join('\n')}
        </div>
        <p class="feedback" role="status" aria-atomic="true" hidden${i ? ' id="reversal-feedback"' : ''}>${i ? '<strong>Correct.</strong> ' : ''}${escapeHtml(step.feedback)}</p>
      </div>`).join('')}
      <div class="result" hidden>
        ${label('Case complete')}
        <h3 tabindex="-1"><span>Correct.</span> The money moved.</h3>
        <p class="deck">Check the original transfer before sending more money. In the KofBank experiment, recovery finished the transfer. Running recovery again left both balances unchanged.</p>
        ${read}
        <button type="button" class="restart">Start over <span aria-hidden="true">↻</span></button>
      </div>
      <div class="fallback">${read}</div>
    </div>
    <p class="currency-note" hidden>Euro balances are illustrative. The local KofBank test used BRL 7.00.</p>
  </div>`
}

function core(article) {
  return `<section class="policy" id="architecture-entry">
    ${heading('FinKore Core', 'architecture.html', 'Open the technical reference')}
    ${article ? challenge(article.href) : ''}
    <nav aria-label="Explore the Core">${label('Explore the Core')}
      ${action('coredoc.html', 'Read CoreDoc')}
      ${action('conformance.html', 'Browse acceptance cases')}
      ${action(GITHUB_PROJECT_URL, 'View code on GitHub', newTab)}
    </nav>
  </section>`
}

// Use independent content keys so a new cut does not invalidate shared styles.
function mediaUrl(root, path) {
  const bytes = readFileSync(editorialPath(root, 'learn/' + path))
  return path + '?v=' + sha256(bytes).slice(0, 12)
}

export function renderHome(publications, readReader, compatibility, root) {
  const teaser = mediaUrl(root, 'img/FinkoreConcept.mp4')
  const poster = mediaUrl(root, 'img/home/concept.webp')
  const accounts = eligibleReadings(publications).filter(p => p.type === 'legacy_interview' && p.format === 'existing_reader')
  const records = new Map([...eligibleInvestigations(publications), ...accounts].map(p => [p.id, p]))
  for (const { id } of interviews) {
    if (!records.has(id)) throw new Error(`Ineligible Home selection: ${id}`)
  }
  return `<div class="edition">
    <div class="masthead"><p>Financial software. <span>Open to investigation.</span></p>
      <p>Independent research, interviews and verifiable rules for financial software.</p></div>
    ${renderCover(records)}
    <section id="concept-video" aria-label="FinKore concept">
      <video width="1280" height="720" autoplay muted loop playsinline controls preload="auto" data-poster="${poster}" aria-label="FinKore concept" aria-describedby="concept-description">
        <source src="${teaser}" type="video/mp4" media="not all and (scripting: enabled)" />
        <a href="${teaser}">Watch the FinKore concept video</a>
      </video>
      <p hidden id="concept-description">A traveller hears stories about financial software. One customer clicked once and was charged twice. In the 1980s, overnight processing had to account for every cent across millions of transactions. An approval needed to identify exactly what was approved. When three people split ten euros, who gets the last cent? The same questions recur decades later. The traveller is asked what he would consider when designing a financial system. The FinKore logo appears.</p>
    </section>
    ${research()}
    ${legacy(records, readReader)}
    ${compatibility}
    ${core(records.get(cover.lead.id))}
  </div>`.replace(/^ +\n/gm, '')
}

export function homeFooter() {
  return `<footer class="edition-footer">
    <div class="footer-columns">
      <div id="founder">
        ${renderFooterIdentity()}
      </div>
      <nav aria-label="Read"><h2 class="rubric">Read</h2>
        <a href="publications.html">Articles</a>
        <a href="evidence.html">Research &amp; Evidence</a>
        <a href="legacy.html">Legacy Archive</a>
        <a href="core.html">FinKore Core</a>
      </nav>
      <nav aria-label="About"><h2 class="rubric">About</h2>
        <a href="about.html">About FinKore</a>
        <a href="about.html#who">Meet the maintainer</a>
        ${projectDirection}
      </nav>
      <nav aria-label="Participate"><h2 class="rubric">Participate</h2>
        <a href="network.html">Network</a>
        <a href="expert-reviewer-program.html">Expert Reviewer Program</a>
        <a href="legacy.html#share-your-story">Share your story</a>
        <a href="network.html#scoped-review">Review a rule</a>
        <a href="${GITHUB_PROJECT_URL}/discussions"${newTab}>GitHub Discussions ↗</a>
      </nav>
    </div>
    <div class="colophon">
      <p>© 2026 FinKore</p>
      <nav aria-label="Site links">
        <a href="search.html">Search</a>
        <a href="${GITHUB_PROJECT_URL}"${newTab}>GitHub ↗</a>
        <a href="https://www.linkedin.com/in/will-gittens/"${newTab}>LinkedIn ↗</a>
      </nav>
      <a href="#top">Back to top ↑</a>
    </div>
  </footer>`
}

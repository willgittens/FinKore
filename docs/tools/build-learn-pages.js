// SPDX-License-Identifier: MPL-2.0
/**
 * Generates Learn readers for project documents, curated research and approved interviews.
 * This developer tool reads canonical sources without changing them. Build mode
 * writes derived HTML and the Conformance script. Check mode writes nothing. It does not define or execute
 * financial behavior.
 */
import {releaseBody} from '../../learn/js/release-view.js'
import {implementationBody} from '../../learn/js/implementation-view.js'
import {contributingBody} from '../../learn/js/contributing-view.js'
import {globalHeader,headerStyle,primaryNavigation} from './learn-header.js'
import {opening as agenticOpening} from '../../learn/js/agentic-view.js'
import {operations as moneySelection} from '../../learn/js/agentic-guide.js'
import {opening as architectureOpening} from '../../learn/js/architecture-view.js'
import {archiveModel,archiveReader} from './learn-legacy-index.js'
import {interviewReader} from './learn-interviews.js'
import {createReport,startReading} from '../../learn/js/report-edition.js'
import {pageView} from '../../learn/js/report-view.js'
import {expertReviews} from './learn-expert-reviews.js'
import {researchFeature} from './learn-research-notes.js'
import {conformanceOpening,conformanceScript} from './learn-conformance.js'
import {homeFooter} from './learn-home.js'
import {projectResources,renderLearnPlaceholder,renderLearnCollectionImage,renderLearnHeading,renderLearnFooter,renderRecommendedReading} from './learn-presentation.js'
import { renderArchitectureIllustration, renderArchitectureOverview, decorateArchitectureDiagrams, decorateArchitecturePilotNavigation } from './learn-architecture.js'
import {createHash} from 'node:crypto'
import {readPromptLibrary} from './learn-prompts.js'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { posix, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { readLearnAssetVersion, versionLearnStylesheets, interactionAssetPath } from './build-learn-assets.js'
import {specificationOpening} from '../../learn/js/spec-view.js'
import { SPECIFICATION_PAGES } from './learn-specifications.js'
import { PORTAL_DOCUMENTS, APPLIED_PUBLICATIONS, aboutHref, eligibleInvestigations, isActivePublicArticle } from './learn-portal-pages.js'
import { decorateSpecification, loadLearnEvidence } from './learn-evidence.js'

export const LEARN_PAGES = [
  ...PORTAL_DOCUMENTS,
  { source: 'docs/where-to-start.md', output: 'learn/where-to-start.html', label: 'Where to start', title: 'Start with FinKore: from a financial rule to its cases', description: 'Choose a reading path and follow one rounding example from its financial principle to the specification and portable acceptance cases.' },
  { source: 'LICENSING.md', output: 'learn/licensing.html', label: 'Licensing', title: 'Licensing: using FinKore materials in your project', description: 'Read the MPL-2.0 policy, practical examples of using repository materials and the distinction between covered files and your own implementation.' },
  { source: 'CONTRIBUTING.md', output: 'learn/contributing.html', label: 'Contributing', title: 'Contributing: help clarify and review financial rules', description: 'Find your first contribution, locate the right source files and learn how to propose changes, regenerate readers and verify your work.' },
  { source: 'docs/implementation-guide.md', output: 'learn/implementation-guide.html', label: 'Implementation Guide', title: 'Implementing FinKore in your own language and stack', description: 'Follow the implementation reading order and worked examples for Money, Approvals and Entities, with guidance on errors, state and deterministic behavior.' },
  { source: 'docs/releases/README.md', output: 'learn/releases.html', label: 'Release Notes', title: 'Release Notes: changes across FinKore versions', description: 'Read published changes, compatibility notes and migration guidance, with earlier repository capabilities preserved as historical context.' },
  { source: 'experts/legacy/README.md', output: 'learn/legacy.html', label: 'Legacy Archive', title: 'Legacy: stories from financial software engineers', description: 'Read personal accounts of building and maintaining financial systems, from COBOL and mainframes to migrations, production failures and lessons learned.', presentation: 'legacy-archive' },
  { source: 'learn/research.md', output: 'learn/research.html', label: 'Research Notes', title: 'Research Notes: studies behind financial software questions', description: 'Explore academic findings on monetary precision, consistency, audit and approvals, with source passages, FinKore connections and review limitations.', presentation: 'research-archive', documentNavigation: false },
  { source: 'learn/reviews.md', output: 'learn/reviews.html', label: 'Expert Reviews', title: 'Expert Reviews: financial controls in practice', description: 'Read specialist consultations about financial operations, compare their experience with FinKore principles and find areas open for expert discussion.', presentation: 'review-archive', documentNavigation: false },
  { source: 'experts/reviews/reports/001-vandeir-silva.md', output: 'learn/review-001-vandeir-silva.html', label: 'Vandeir Silva — Banking operations and financial control', title: 'Vandeir Silva: reconciliation and financial controls', description: 'Vandeir Silva discusses reconciliation, accounting adjustments and approval evidence in banking, with the complete consultation and comparisons to FinKore.', presentation: 'review-report', documentNavigation: false,
    review: { id: 'ER-0001', name: 'Vandeir Silva', role: 'Banking operations and accounting reconciliation', questions: 22,
      topics: ['Banking operations', 'Reconciliation', 'Accounting adjustments', 'Approval evidence'],
      introduction: 'Fourteen years in banking, developed primarily at Banco Santander. Vandeir connects the daily work of investigating discrepancies and preparing adjustments to the financial controls those processes depend on.',
      quote: 'What identified and linked the cases was the description of the adjustment entry.' } },
  ...SPECIFICATION_PAGES,
  // Register interviews explicitly after editorial approval; never publish drafts by directory discovery.
  // Archive and interview quotes must preserve the interviewee's words and focus on financial systems, rules, or operational risk.
  { source: 'experts/legacy/interviews/001-elaine-richardson.md', output: 'learn/legacy-001-elaine-richardson.html', label: 'Elaine Richardson — Interview #001', title: 'Elaine Richardson: COBOL, mainframes and migrations', description: 'Elaine Richardson shares lessons from maintaining financial systems: mainframe migrations, unexpected failures, exception handling and batch processing.', presentation: 'legacy-interview', documentNavigation: false,
    interview: { name: 'Elaine Richardson', number: '001', portrait: 'img/bio-Elaine-Richardson.jpg', quote: 'Bank’s back-end systems are full of exception handling, covering the exceptions consultants say will “never happen”, but that will happen day 1 of go live, usually with your biggest, most important customer.', featureQuote: 'Bank’s back-end systems are full of exception handling, covering the exceptions consultants say will “never happen”, but that will happen day 1 of go live, usually with your biggest, most important customer.', introduction: 'From a chance opening as a trainee programmer to mainframe migrations and live support. Elaine reflects on a career spent working with the systems people depend on.', topics: ['Mainframes', 'COBOL', 'Migrations', 'Error handling', 'Batch processing'], chapters: ['Finding a way into finance', 'A migration to remember', 'The lessons in unusual code', 'Modernization & recovery', 'What we should never forget', 'A withheld account', 'The dependencies between batch runs'] } },
  { source: 'experts/legacy/interviews/002-otilia-borges.md', output: 'learn/legacy-002-otilia-borges.html', label: 'Otilia Borges — Interview #002', title: 'Otilia Borges: COBOL and preserving banking rules', description: 'Otilia Borges recalls banking systems, the Collor Plan and mainframe modernization, sharing lessons on preserving business behavior during migrations.', presentation: 'legacy-interview', documentNavigation: false,
    interview: { name: 'Otilia Borges', number: '002', portrait: 'img/bio-Otilia-Borges.jpg', quote: "When we migrate a system to a modern technology, we must make sure we don't accidentally change its business behavior or compromise the integrity of its rules.", featureQuote: "When we migrate a system to a modern technology, we must make sure we don't accidentally change its business behavior or compromise the integrity of its rules.", introduction: 'From COBOL and Assembler at Banco Bradesco to the Collor Plan and mainframe modernization. Otilia reflects on preserving business rules, operational lessons, and a lifetime of learning.', topics: ['COBOL', 'Mainframes', 'Collor Plan', 'Business rules', 'Legacy modernization', 'Generative AI'], chapters: ['Starting young at Bradesco', 'A weekend during the Collor Plan', 'A counter and a thousand pages', 'Preserving business knowledge', 'Learning how to learn'] } },
]
// Portal generation owns editorial bodies; this stage shares navigation and CSS versions.
export const LEARN_EDITORIAL_PAGES = ['learn/index.html', 'learn/network.html']
const destinations = new Map(LEARN_PAGES.map(page => [page.source, page.output]))
for (const page of Object.values(APPLIED_PUBLICATIONS)) destinations.set(page.body, 'learn/'+page.href)
destinations.set('README.md', 'learn/about.html')
destinations.set('docs/coreDoc/core-doc.md', 'learn/coredoc.html')
export const GITHUB_PROJECT_URL = 'https://github.com/willgittens/FinKore'
export const GITHUB_FILE_BASE_URL = `${GITHUB_PROJECT_URL}/blob/main/`

export function renderExpertsNavigation(current) {
  return `<nav class="experts-navigation" aria-label="Experts navigation">${[['evidence', 'Research & Evidence'], ['code-evidence', 'Code Evidence'], ['academic', 'Academic Evidence'], ['research','Research Notes'], ['legacy', 'Legacy Archive'], ['reviews', 'Expert Reviews']].map(([path, label]) => `<a href="${path}.html"${current === path ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>`
}

export const escapeHtml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')

export function renderLearnOpenGraph({ title, description, path, type = 'website' }) {
  const url = new URL(path, 'https://finkore.dev/').href
  return `<link rel="canonical" href="${escapeHtml(url)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta property="og:type" content="${escapeHtml(type)}" />
  <meta property="og:site_name" content="FinKore" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(url)}" />
  <meta property="og:image" content="https://finkore.dev/img/imageOpenGraph.jpg" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="FinKore — Financial software. Open to investigation." />`
}


// Only registered readers are redirected. Conformance and other repository
// references retain their original destinations and fragments.
// Learn is the published site root. Keep readers and assets inside it local;
// link repository files outside Learn to GitHub, preserving fragments.
export function learnLink(source, href) {
  if (/^https:\/\/[^\\\s"'<>]+$/.test(href)) return href
  if (/^[a-z][a-z0-9+.-]*:|^\/|[\\\s]/i.test(href)) throw new Error(`Unsupported Learn link: ${href}`)
  if (href.startsWith('#')) return href
  const [path, fragment] = href.split('#')
  const target = posix.normalize(posix.join(posix.dirname(source), path))
  if (target === '..' || target.startsWith('../')) throw new Error(`Escaping Learn link: ${href}`)
  const destination = destinations.has(target) ? posix.relative('learn', destinations.get(target)) :
    target.startsWith('learn/') ? posix.relative('learn', target) : GITHUB_FILE_BASE_URL + target
  return aboutHref(destination + (fragment === undefined ? '' : `#${fragment}`))
}
const linkAttributes = (source, href) => {
  const destination = learnLink(source, href)
  return `href="${escapeHtml(destination)}"${destination.startsWith('https://') ? ' target="_blank" rel="noopener noreferrer"' : ''}`
}

function inline(text, source, autolinks = true) {
  const tokens = /(`[^`]+`|\*\*[^*]+\*\*|\*(?:\*\*[^*]+\*\*|[^*\n])+\*|\[[^\]]+\]\([^)]+\)|https:\/\/[^\s<>"']+| {2,}\n)/g
  let output = '', last = 0
  for (const match of text.matchAll(tokens)) {
    output += escapeHtml(text.slice(last, match.index))
    const token = match[0]
    if (token.startsWith('`')) output += `<code>${escapeHtml(token.slice(1, -1))}</code>`
    else if (token.startsWith('**')) output += `<strong>${inline(token.slice(2, -2), source, autolinks)}</strong>`
    else if (token.startsWith('*')) output += `<em>${inline(token.slice(1, -1), source, autolinks)}</em>`
    else if (token.startsWith('https://')) {
      const href = token.replace(/[.,;:!?]+$/, '')
      output += autolinks ? `<a ${linkAttributes(source, href)}>${escapeHtml(href)}</a>${escapeHtml(token.slice(href.length))}` : escapeHtml(token)
    }
    else if (token.endsWith('\n')) output += '<br />\n'
    else {
      const [, label, href] = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      output += `<a ${linkAttributes(source, href)}>${inline(label, source, false)}</a>`
    }
    last = match.index + token.length
  }
  return output + escapeHtml(text.slice(last))
}

export function renderLearnMarkdown(markdown, source) {
  const lines = markdown.trim().split('\n')
  const used = new Set(), counts = new Map(), headings = []
  function headingId(text) {
    const slug = text.toLowerCase().replace(/[`*_~]/g, '').replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s+/g, '-')
    let number = counts.get(slug) ?? 0
    let id = slug + (number ? `-${number}` : '')
    while (used.has(id)) {
      number++
      id = `${slug}-${number}`
    }
    counts.set(slug, number + 1)
    used.add(id)
    return id
  }
  const blocks = []
  let title, titleId
  for (let i = 0; i < lines.length;) {
    const line = lines[i]
    if (!line.trim()) { i++; continue }
    if (/^ {0,3}(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
      blocks.push('<hr />')
      i++; continue
    }
    if (line.startsWith('<!--')) {
      while (i < lines.length && !lines[i].includes('-->')) i++
      if (i === lines.length) throw new Error(`Unclosed Learn comment: ${source}`)
      i++; continue
    }
    if (line.startsWith('```')) {
      const language = line.slice(3)
      if (!/^[a-z]*$/.test(language)) throw new Error(`Unsupported Learn code fence: ${line}`)
      const code = []
      for (i++; i < lines.length && lines[i] !== '```'; i++) code.push(lines[i])
      if (i === lines.length) throw new Error(`Unclosed Learn code fence: ${source}`)
      blocks.push(`<pre><code${language ? ` class="language-${language}"` : ''}>${escapeHtml(code.join('\n'))}</code></pre>`)
      i++; continue
    }
    const namedAnchor = line.match(/^<a id="([a-z][a-z0-9-]*)"><\/a>$/)
    if (namedAnchor) {
      if (used.has(namedAnchor[1])) throw new Error(`Duplicate Learn anchor: ${namedAnchor[1]}`)
      used.add(namedAnchor[1])
      blocks.push(`<span id="${namedAnchor[1]}"></span>`)
      i++; continue
    }
    const heading = line.match(/^(#{1,6}) (.+)$/)
    if (heading) {
      const level = heading[1].length, id = headingId(heading[2])
      if (level === 1) {
        if (title) throw new Error(`Multiple Learn document titles: ${source}`)
        title = heading[2]
        titleId = id
      } else headings.push({ level, id, title: heading[2] })
      blocks.push(`<h${level} id="${escapeHtml(id)}">${inline(heading[2], source)}</h${level}>`)
      i++; continue
    }
    if (line.startsWith('|')) {
      const rows = []
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++].split('|').slice(1, -1).map(cell => cell.trim()))
      if (rows.length < 3 || !rows[1].every(cell => /^:?-+:?$/.test(cell)) || rows.some(row => row.length !== rows[0].length)) throw new Error(`Unsupported Learn table: ${source}`)
      blocks.push(`<div class="core-table"><table><thead><tr>${rows[0].map(cell => `<th scope="col">${inline(cell, source)}</th>`).join('')}</tr></thead><tbody>${rows.slice(2).map(row => `<tr>${row.map(cell => `<td>${inline(cell, source)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)
      continue
    }
    if (/^>(?: |$)/.test(line)) {
      const paragraphs = [], paragraph = []
      while (i < lines.length && /^>(?: |$)/.test(lines[i])) {
        const text = lines[i++].replace(/^> ?/, '')
        if (/^(?:>|#{1,6} |\d+\. |[-*] |\||```| {4})/.test(text)) throw new Error(`Unsupported Learn blockquote in ${source}: ${text}`)
        if (text.trim()) paragraph.push(text)
        else if (paragraph.length) paragraphs.push(paragraph.splice(0).join(' '))
      }
      if (paragraph.length) paragraphs.push(paragraph.join(' '))
      blocks.push(`<blockquote>${paragraphs.map(text => `<p>${inline(text, source)}</p>`).join('')}</blockquote>`)
      continue
    }
    const list = line.match(/^(\d+\.|-) (.+)$/)
    if (list) {
      const ordered = list[1] !== '-', items = []
      const pattern = ordered ? /^\d+\. (.+)$/ : /^- (.+)$/
      while (i < lines.length && pattern.test(lines[i])) {
        let item = lines[i++].replace(pattern, '$1')
        while (i < lines.length && /^ {2,}\S/.test(lines[i])) item += ' ' + lines[i++].trim()
        items.push(`<li>${inline(item, source)}</li>`)
      }
      const tag = ordered ? 'ol' : 'ul'
      blocks.push(`<${tag}${ordered && list[1] !== '1.' ? ` start="${parseInt(list[1], 10)}"` : ''}>${items.join('')}</${tag}>`)
      continue
    }
    // README's existing local logos and two links are the only raw HTML forms.
    // Reconstruct attributes rather than forwarding arbitrary markup or scripts.
    if (/^<p(?: align="center")?>$/.test(line)) {
      const raw = []
      for (i++; i < lines.length && lines[i] !== '</p>'; i++) raw.push(lines[i].trim())
      if (i === lines.length) throw new Error(`Unclosed Learn image paragraph: ${source}`)
      let content = raw.join(' ')
      const themePair = content.match(/^<img src="([^"]+)#gh-light-mode-only" alt="([^"]+)" width="(\d+)" \/> <img src="([^"]+)#gh-dark-mode-only" alt="\2" width="\3" \/>$/)
      if (themePair) {
        // Learn's document surface is light; GitHub's theme markers do not apply.
        learnLink(source, themePair[4])
        content = `<img src="${themePair[1]}" alt="${themePair[2]}" width="${themePair[3]}" />`
      }
      const image = /<img src="([^"]+)" alt="([^"]+)" width="(\d+)" \/>/
      const match = content.match(image)
      const wrapper = content.replace(image, '').trim()
      if (!match || !/^(?:|<a href="https:\/\/savoiabarker\.com\/" target="_blank" rel="noopener noreferrer">\s*<\/a>)$/.test(wrapper)) throw new Error(`Unsupported Learn image markup: ${source}`)
      const img = `<img class="learn-document-image" src="${escapeHtml(learnLink(source, match[1]))}" alt="${escapeHtml(match[2])}" width="${match[3]}" loading="lazy" decoding="async" />`
      blocks.push(`<p>${wrapper ? `<a ${linkAttributes(source, 'https://savoiabarker.com/')}>${img}</a>` : img}</p>`)
      i++; continue
    }
    const paragraph = []
    do { paragraph.push(lines[i++]) } while (i < lines.length && lines[i].trim() && !/^(?:#{1,6} |\d+\. |- |---|\*\*\*|___|\||```|<!--|>)/.test(lines[i]))
    let text = paragraph.map((line, index) => line + (index < paragraph.length - 1 ? (/ {2,}$/.test(line) ? '\n' : ' ') : '')).join('')
    // Preserve README's canonical website link using the same safe link renderer.
    text = text.replace(/<a href="(https:\/\/finkore\.dev)" target="_blank" rel="noopener noreferrer">https:\/\/finkore\.dev<\/a>/g, '[$1]($1)')
    if (/^(?:>|\* | {4}|<)/.test(text)) throw new Error(`Unsupported Learn block in ${source}: ${text.slice(0, 80)}`)
    blocks.push(`<p>${inline(text, source)}</p>`)
  }
  if (!title) throw new Error(`Missing Learn document title: ${source}`)
  return { title, titleId, headings, html: blocks.join('\n') }
}

// Legacy uses an editorial presentation while retaining canonical text and anchors.
function legacySections(doc) {
  const [introduction, ...parts] = doc.html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>\n?/, '').split(/(?=<h2\b)/)
  return { introduction, sections: parts.map(part => {
    const match = part.match(/^<h2 id="([^"]+)">([\s\S]*?)<\/h2>\n?([\s\S]*)$/)
    if (!match) throw new Error('Unsupported Legacy section structure')
    return { id: match[1], title: match[2], body: match[3] }
  }) }
}

function legacyTags(topics) {
  return `<ul class="legacy-tags" aria-label="Topics">${topics.map(topic => `<li>${escapeHtml(topic)}</li>`).join('')}</ul>`
}

function legacyWelcome() {
  return `<section class="legacy-welcome" aria-labelledby="legacy-welcome-title"><div class="container legacy-welcome-layout">
    <div><p class="eyebrow">New to FinKore?</p><h2 id="legacy-welcome-title">Experience starts the conversation.</h2></div>
    <div><p>FinKore is an open-source specification for predictable, auditable, portable financial software behavior. The archive preserves professional history and brings real experience into the conversation.</p><p>Interviews are personal accounts. Any proposed financial rule follows the project's specification and review process.</p><a class="text-link" href="where-to-start.html">Get to know FinKore <span aria-hidden="true">→</span></a></div>
  </div></section>`
}

function renderLegacyArchive(page, doc, root) {
  const { introduction, sections } = legacySections(doc)
  const find = id => {
    const section = sections.find(section => section.id === id)
    if (!section) throw new Error(`Missing Legacy Archive section: ${id}`)
    return section
  }
  const registered = LEARN_PAGES.filter(p=>p.presentation==='legacy-interview')
  const rows = new Set()
  const catalogue = find('interviews').body.replace(/<div class="core-table"><table>[\s\S]*?<tbody>([\s\S]*?)<\/tbody><\/table><\/div>/, (_, table) => {
    for (const row of table.matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
      const cells = [...row[1].matchAll(/<td>([\s\S]*?)<\/td>/g)].map(cell => cell[1])
      const destination = cells[0]?.match(/href="([^"]+)"/)?.[1]
      const entry = registered.find(p=>posix.basename(p.output)===destination)
      if (!entry || rows.has(entry) || cells.length!==3 || cells[1]!==escapeHtml(entry.interview.name)) throw new Error('Legacy index must reference registered interviews and their approved names')
      if (cells[2].toLowerCase() !== escapeHtml(entry.interview.topics.join(', ').toLowerCase())) throw new Error('Legacy index topics differ from the registered editorial topics')
      rows.add(entry)
    }
    return ''
  })
  if (rows.size!==registered.length) throw new Error('Legacy Archive requires an approved interview index')
  const discussion = find('share-your-story').body.match(/href="(https:\/\/github\.com\/[^"]+\/discussions\/\d+)"/)?.[1]
  if (!discussion) throw new Error('Missing Legacy Archive participation link')
  const otherSections = sections.filter(section => !['interviews', 'why-this-archive-exists'].includes(section.id)).map(section => {
    let body = section.body
    if (section.id === 'editorial-principles') {
      const consent = body.match(/<p><strong>Consent and review\.<\/strong>[\s\S]*?<\/p>/)?.[0]
      if (!consent) throw new Error('Legacy Archive requires visible consent and review guidance')
      body = `<div class="legacy-prose">${consent}</div><details class="legacy-principles"><summary>How we protect people's voices and their trust <span aria-hidden="true">+</span></summary><div>${body.replace(consent, '')}</div></details>`
    } else {
      if (section.id === 'share-your-story') body = body.replace('<p>Start with the ', '<p>The GitHub discussion is public. Start with the ')
      body = `<div class="legacy-prose">${body}</div>`
    }
    return `<section class="legacy-section legacy-${section.id}"><div class="container"><h2 id="${section.id==='share-your-story'?'participation':section.id}">${section.title}</h2>${body}</div></section>`
  }).join('\n')
  const notes = `${renderExpertsNavigation('legacy')}
    <div class="archive-notes">${catalogue}</div>
    <h2 id="why-this-archive-exists">${find('why-this-archive-exists').title}</h2>
    ${introduction}${find('why-this-archive-exists').body}${otherSections}${legacyWelcome()}`
  return archiveReader(page,doc,archiveModel([...rows],root),notes,discussion)
}

function renderResearchArchive(doc) {
  const { introduction, sections } = legacySections(doc)
  const pending = sections.find(section => section.id === 'further-investigation')
  const method = sections.find(section => section.id === 'reading-the-evidence')
  const groups = sections.filter(section => !['further-investigation', 'reading-the-evidence'].includes(section.id))
  if (!pending || !method || !groups.length) throw new Error('Research requires findings, follow-up and evidence guidance')
  const seen = new Set()
  const cards = groups.map(group => {
    const entries = group.body.split(/(?=<h3\b)/).filter(entry => entry.trim())
    const content = entries.map(entry => {
      const heading = entry.match(/^<h3 id="[^"]+">(REV-\d{4}) — ([\s\S]*?)<\/h3>/)
      if (!heading || seen.has(heading[1])) throw new Error('Research findings require unique review IDs')
      const id = heading[1].toLowerCase()
      seen.add(heading[1])
      let body = entry.slice(heading[0].length)
      const authors = [...body.matchAll(/<li><strong>Authors:<\/strong> ([\s\S]*?)<\/li>/g)].map(match => match[1])
      const quotes = [...body.matchAll(/<blockquote>[\s\S]*?<\/blockquote>/g)].map(match => match[0])
      const studies = [...body.matchAll(/<li><strong>Study:<\/strong> ([\s\S]*?)<\/li>/g)].map(match => match[1])
      const locations = [...body.matchAll(/<li><strong>Location:<\/strong> ([\s\S]*?)<\/li>/g)]
      const benefit = body.match(/<p><strong>FinKore benefit\.<\/strong> ([\s\S]*?)<\/p>/)?.[0]
      if (!authors.length || quotes.length !== authors.length || studies.length !== authors.length || locations.length !== authors.length || !benefit || !body.includes('<strong>Conditions and limits.</strong>')) throw new Error(`Incomplete Research attribution or limits: ${heading[1]}`)
      body = body.replace(benefit, '')
      for (const quote of quotes) body = body.replace(quote, '')
      return `<article class="research-finding" id="${id}" aria-labelledby="${id}-title">
        <header><p class="eyebrow">Research note / ${heading[1].slice(4)}</p><h3 id="${id}-title">${heading[2]}</h3><p class="research-status">Preliminary finding · pending validation</p></header>
        ${quotes.map((quote, index) => `<figure class="research-quotation">${quote}<figcaption>${authors[index]}<span>${studies[index]}</span></figcaption></figure>`).join('')}
        <div class="research-benefit">${benefit}</div>
        <details class="research-evidence"><summary>Study, source &amp; scope <span aria-hidden="true">+</span></summary><div class="research-evidence-body">${body}</div></details>
      </article>`
    }).join('\n')
    return `<section class="research-topic" aria-labelledby="${group.id}"><div class="research-topic-heading"><h2 id="${group.id}">${group.title}</h2><span>${entries.length} ${entries.length === 1 ? 'finding' : 'findings'}</span></div><div class="research-findings-grid">${content}</div></section>`
  }).join('\n')
  const waiting = [...pending.body.matchAll(/<td>Needs more evidence<\/td>/g)].length
  const excluded = [...pending.body.matchAll(/<td>Not recommended for reuse<\/td>/g)].length
  return `<header class="legacy-archive-hero research-hero"><div class="container">

    ${renderExpertsNavigation('research')}
    <p class="eyebrow">FinKore Experts / Research</p>
    <div class="legacy-hero-layout"><h2 id="${escapeHtml(doc.titleId)}">Research behind<br /><span>the rules.</span></h2><div><p class="legacy-deck">Read the findings.<br />Follow the evidence.</p><p>Explore what published work can contribute to predictable, auditable financial software. Source passages, their context, and their relevance to FinKore, together in one place.</p><div class="actions"><a class="button" href="#findings">Explore the findings <span aria-hidden="true">↓</span></a><a class="text-link" href="#reading-the-evidence">How to read the evidence</a></div></div>${renderLearnCollectionImage('academic')}</div>
    <dl class="research-overview"><div><dt>Findings to explore</dt><dd>${seen.size}</dd></div><div><dt>Need more evidence</dt><dd>${waiting}</dd></div><div><dt>Not recommended for reuse</dt><dd>${excluded}</dd></div></dl>
  </div></header>
  <div class="container research-catalogue" id="findings"><div class="legacy-section-heading"><div><p class="eyebrow">The collection</p><h2>Questions worth investigating.</h2></div><p>Academic evidence.<br />Careful interpretation.</p></div>
    <nav class="research-topics" aria-label="Research topics">${groups.map(group => `<a href="#${group.id}">${group.title}</a>`).join('')}<a href="#further-investigation">Further investigation</a></nav>
    <p class="research-intro">Every note is preliminary. A quotation supports a discussion; it does not make the interpretation an accepted FinKore rule.</p>${cards}
  </div>
  <section class="legacy-section research-pending"><div class="container"><p class="eyebrow">The open questions</p><h2 id="further-investigation">${pending.title}</h2><details><summary>${waiting} considerations need more evidence; ${excluded} is not recommended for reuse <span aria-hidden="true">+</span></summary><div class="research-evidence-body">${pending.body}</div></details></div></section>
  <section class="legacy-section legacy-purpose"><div class="container legacy-purpose-layout"><div><p class="eyebrow">From a paper to a discussion</p><h2 id="reading-the-evidence">${method.title}</h2><div class="legacy-prose">${introduction}</div></div><div class="legacy-prose">${method.body}</div></div></section>
  <section class="legacy-welcome"><div class="container legacy-welcome-layout"><div><p class="eyebrow">New to FinKore?</p><h2>Financial behavior,<br />made explicit.</h2></div><div><p>FinKore is an open-source specification for predictable, auditable, portable financial domain behavior. Research helps us ask better questions about that behavior.</p><p>Explore the foundation, read a practitioner's story, or bring your own expertise to a discussion.</p><div class="actions"><a class="text-link" href="where-to-start.html">Get to know FinKore <span aria-hidden="true">→</span></a><a class="text-link" href="reviews.html">Explore Reviews <span aria-hidden="true">→</span></a></div></div></div></section>`
}

function renderLegacyInterview(page, markdown, doc) {
  const interview = page.interview
  if (!markdown.includes(`**Interviewee:** ${interview.name}`) || !markdown.includes(interview.quote) || !interview.featureQuote || !markdown.includes(interview.featureQuote)) throw new Error(`Legacy editorial name or quotation differs from its source: ${page.source}`)
  const { introduction, sections } = legacySections(doc)
  const questions = doc.headings.filter(heading => heading.level === 3)
  if (questions.length !== interview.chapters.length) throw new Error(`Update Legacy chapter labels after changing questions: ${page.source}`)
  const chapterLinks = questions.map((heading, index) => `<a href="#${escapeHtml(heading.id)}"><span>${String(index + 1).padStart(2, '0')}</span>${escapeHtml(interview.chapters[index])}</a>`).join('') + '<a href="#editorial-note-privacy-and-confidentiality"><span>—</span>Editorial note</a>'
  const readingMinutes = Math.ceil(markdown.split(/\s+/).length / 200)
  const portrait = interview.portrait ? `<img class="legacy-portrait" src="${escapeHtml(interview.portrait)}" alt="Portrait of ${escapeHtml(interview.name)}" width="600" height="600" decoding="async" />` : ''
  const body = sections.map(section => `<section class="legacy-conversation"><h2 id="${section.id}">${section.title}</h2>${section.body.replace(/(<h3\b[\s\S]*?)(?=<h3\b|<hr \/>|$)/g, '<section class="legacy-question">$1</section>')}</section>`).join('\n')
  return interviewReader(page, markdown, LEARN_PAGES, {
    introduction, portrait, body, chapterLinks, readingMinutes, titleId:doc.titleId
  })
}

export function renderReviewArchive(doc, search = false) {
  const reports = []
  const { introduction, sections } = legacySections(doc)
  const find = id => {
    const section = sections.find(section => section.id === id)
    if (!section) throw new Error(`Missing Reviews section: ${id}`)
    return section
  }
  const rows = find('reports').body.match(/<tbody>([\s\S]*?)<\/tbody>/)?.[1]
  const cards = [...(rows ?? '').matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(row => {
    const cells = [...row[1].matchAll(/<td>([\s\S]*?)<\/td>/g)].map(cell => cell[1])
    const destination = cells[0]?.match(/href="([^"]+)"/)?.[1]
    const page = LEARN_PAGES.find(page => page.presentation === 'review-report' && posix.basename(page.output) === destination)
    if (!page || cells.length !== 3 || cells[1] !== escapeHtml(page.review.name) || cells[2] !== escapeHtml(page.review.topics.join(', '))) throw new Error('Reviews index must reference registered reports, specialist names and topics')
    const review = page.review
    if (reports.some(r => r.url === destination)) throw new Error('Reviews requires unique registered reports')
    reports.push({ ...review, id:review.id.toLowerCase(), url:destination, title:cells[0].replace(/<[^>]+>/g, '') })
    const initials = review.name.split(' ').map(part => part[0]).join('')
    return `<article class="legacy-feature review-feature" aria-labelledby="report-${review.id.toLowerCase()}">
      <div class="legacy-feature-art review-feature-art" aria-hidden="true"><span>FinKore<br />Expert Reviews</span><span class="legacy-feature-number">${escapeHtml(initials)}</span><span>${escapeHtml(review.id)}<br />Banking operations</span></div>
      <div class="legacy-feature-copy"><p class="eyebrow">Specialist report / ${escapeHtml(review.id)}</p><h3 id="report-${review.id.toLowerCase()}"><a href="${escapeHtml(destination)}">${cells[1]}</a></h3><p class="review-report-title">${cells[0].replace(/<\/?a\b[^>]*>/g, '')}</p><p class="legacy-feature-intro">${escapeHtml(review.introduction)}</p>${legacyTags(review.topics)}
      <blockquote><p>“${escapeHtml(review.quote)}”</p><cite>${cells[1]} · From the translated interview</cite></blockquote><a class="button" href="${escapeHtml(destination)}">Read the report</a><p class="review-card-note">Full professional profile · ${review.questions} questions and answers</p></div>
    </article>`
  }).join('')
  if (!cards && find('reports').body.trim() !== '<p>No published reviews.</p>') throw new Error('Reviews requires an explicitly registered report index')
  const areas = find('expert-review-areas')
  const areaAliases = ['accounting', 'audit', 'approvals', 'legal', 'payments', 'tax', 'identity', 'risk']
  const areaParts = areas.body.split(/(?=<h3\b)/).filter(part => part.trim())
  if (areaParts.length !== areaAliases.length) throw new Error('Reviews requires the eight consultation areas')
  const areaCards = areaParts.map((part, index) => `<article class="review-area" id="review-${areaAliases[index]}-title">${part}</article>`).join('')
  const section = (id, extraClass = '', alias = '') => {
    const item = find(id)
    return `<section class="legacy-section ${extraClass}"><div class="container"><h2 id="${item.id}">${alias ? `<span id="${alias}"></span>` : ''}${item.title}</h2><div class="legacy-prose">${item.body}</div></div></section>`
  }
  // Retain the canonical search text without adding illustrative reviews to the index.
  const opening = search ? `<header class="legacy-archive-hero"><div class="container">
    ${renderExpertsNavigation('reviews')}
    <p class="eyebrow">Specialist experience / Financial controls</p><div class="legacy-hero-layout"><h1 id="${escapeHtml(doc.titleId)}">Experience that<br /><span>explains the rules.</span></h1><div><p class="legacy-deck">Professional experience, connected to the financial principles it helps explain.</p><p>Meet the specialists, follow the comparisons and read the complete conversations.</p><div class="actions"><a class="button" href="#reports">Explore the reports</a><a class="text-link" href="#expert-review-areas-title">Contribute your expertise</a></div></div>${renderLearnCollectionImage('reviews')}</div>
  </div></header>
  <section class="legacy-section legacy-catalogue"><div class="container"><div class="legacy-section-heading"><div><p class="eyebrow">The collection</p><h2 id="reports">${renderLearnHeading('From practice to principle.')}</h2></div><p>Professional context.<br />Explicit connections. Complete interviews.</p></div>${cards}</div></section>` : expertReviews(reports,doc.titleId) + `
  <details class="er-program"><summary>Program, discussion areas &amp; methodology</summary>
  <div class="container">${renderExpertsNavigation('reviews')}</div>`
  return `${opening}
  <section id="expert-review" class="legacy-section legacy-purpose"><div class="container legacy-purpose-layout"><div><p class="eyebrow">FinKore Expert Review Program</p><h2 id="why-expert-consultation-matters"><span id="expert-review-title"></span>${find('why-expert-consultation-matters').title}</h2><div class="legacy-prose">${introduction}</div></div><div class="legacy-prose">${find('why-expert-consultation-matters').body}</div></div></section>
  <section class="legacy-section"><div class="container"><p class="eyebrow">Bring your perspective</p><h2 id="${areas.id}"><span id="expert-review-areas-title"></span>${areas.title}</h2><div class="review-areas-grid">${areaCards}</div></div></section>
  ${section('how-the-expert-review-program-works', 'review-process', 'expert-review-process-title')}
  ${section('contribute-your-experience', 'legacy-share-your-story')}
  ${section('reading-the-comparisons', 'review-method')}${search?'':'</details>'}`
}

function renderReviewReport(page, markdown, doc) {
  const review = page.review
  const interview = markdown.split('<a id="interview"></a>')[1]
  const questions = [...(interview ?? '').matchAll(/<a id="(er-\d{4}-q\d{2})"><\/a>\s*### ([^\n]+)/g)]
  if (!markdown.startsWith(`# ${review.id} — `) || markdown.match(/^\*\*Specialist:\*\* ([^·\n]+)/m)?.[1].trim() !== review.name || (review.quote && !interview?.includes(review.quote))) throw new Error(`Review editorial name or quotation differs from its source: ${page.source}`)
  if (questions.length !== (review.questions ?? 0) || questions.some((question, index) => question[1] !== `${review.id.toLowerCase()}-q${String(index + 1).padStart(2, '0')}`)) throw new Error('Review must retain its complete, sequential interview')
  const navigation = doc.headings.filter(heading => heading.level === 2).map(heading => `<a href="#${heading.id === 'interview-1' ? 'interview' : escapeHtml(heading.id)}">${escapeHtml(heading.title)}</a>`).join('')
  const questionLinks = questions.map(question => `<a href="#${question[1]}">${escapeHtml(question[2])}</a>`).join('')
  const contents = !questions.length ? navigation : `${navigation}<details class="review-question-index"><summary>All ${review.questions} questions</summary>${questionLinks}</details>`
  const title = doc.title.replace(`${review.id} — `, '')
  const body = doc.html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>\n?/, '')
  const reading = `  <div class="container legacy-reading-layout"><aside class="legacy-chapters"><p class="eyebrow">In this report</p><nav aria-label="Report navigation">${contents}</nav><a class="legacy-all-interviews" href="reviews.html#reports">All specialist reports</a></aside>
  <div class="legacy-reading-main"><details class="legacy-mobile-index"><summary>In this report</summary><nav aria-label="Mobile report navigation">${contents}</nav></details><article class="legacy-story review-story" aria-label="${escapeHtml(doc.title)}">${body}</article><div class="legacy-reading-end"><p class="eyebrow">Continue exploring</p><h2>Follow the principle behind the experience.</h2><div class="actions"><a class="button" href="coredoc.html">Explore CoreDoc</a><a class="text-link" href="reviews.html#reports">Back to Reviews</a></div></div></div></div>`

  const findings = [...markdown.matchAll(/<a id="(er-\d{4}-f\d{2})"><\/a>\s*### ([^\n]+)/g)]
    .map(([,id,title]) => ({id,title}))
  if (findings.some(({id})=>!id.startsWith(review.id.toLowerCase()+'-') || !body.includes(`id="${id}"`))) throw new Error('Review finding lacks a matching passage')
  const report = createReport({...review, role:review.role ?? '', introduction:review.introduction ?? '',
    url:new URL(posix.basename(page.output),'https://finkore.dev/').href,title,findings,interview:!!interview})
  return `${pageView(startReading(report),doc.titleId)}
    <div class="container report-navigation">${renderExpertsNavigation('reviews')}</div>
    <div class="container" id="original-report"><h2>${escapeHtml(doc.title)}</h2>${legacyTags(review.topics ?? [])}</div>${reading}`
}

function renderLegacyPage(page, markdown, doc, assetVersion, root) {
  const research = page.presentation === 'research-archive'
  const reviews = page.presentation.startsWith('review-')
  const original = research ? renderResearchArchive(doc) : page.presentation === 'review-archive' ? renderReviewArchive(doc) : page.presentation === 'review-report' ? renderReviewReport(page, markdown, doc) : page.presentation === 'legacy-archive' ? renderLegacyArchive(page,doc,root) : renderLegacyInterview(page, markdown, doc)
  const content = research ? researchFeature() + '<!-- Research archive -->' + original : original
  const edition = {'legacy-interview':'interview','legacy-archive':'legacy-index'}[page.presentation]
  const head = `<!doctype html>
<!-- SPDX-License-Identifier: MPL-2.0 -->
<!-- Generated from ${page.source} by npm run learn:build. Do not edit this file directly. -->
<html lang="en"><head>
  <meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#f9f7f2" /><title>${escapeHtml(page.title ?? page.label)} — FinKore</title>
  <meta name="description" content="${escapeHtml(page.description)}" />
  ${renderLearnOpenGraph({ title: `${page.title ?? page.label} — FinKore`, description: page.description, path: posix.basename(page.output) })}
  <link rel="icon" type="image/png" href="img/Finkore_Favicon.png" />
  <link rel="stylesheet" href="css/styles.css" />`
  if (edition) return versionLearnStylesheets(`${head}<link rel="stylesheet" href="css/home.css" />
  <link rel="stylesheet" href="css/${edition}.css" /><script type="module" src="js/${edition}.js"></script>
  ${headerStyle}
</head><body class="${edition}-page">
  <a class="skip-link" href="#main">Skip to content</a>
  ${globalHeader(page.output)}
  <main id="main">${content}</main>
  ${homeFooter()}
</body></html>`, assetVersion)
  return versionLearnStylesheets(`${head}<link rel="stylesheet" href="css/legacy.css" />${research ? '\n  <link rel="stylesheet" href="css/research.css" />' : ''}${reviews ? '\n  <link rel="stylesheet" href="css/reviews.css" />' : ''}
  <link rel="stylesheet" href="css/design.css" />${research ? '\n  <link rel="stylesheet" href="css/research-notes.css" /><script src="js/research-reader.js" defer></script>' : ''}${page.presentation === 'review-archive' ? '\n  <link rel="stylesheet" href="css/expert-reviews.css" /><script src="js/reviews-reader.js" defer></script>' : ''}${page.presentation === 'review-report' ? '\n  <link rel="stylesheet" href="css/report.css" /><script src="js/report-reader.js" defer></script>' : ''}
  ${headerStyle}
</head><body class="legacy-page ${research ? 'research-page ' : ''}${page.presentation}">
  <a class="skip-link" href="#main">Skip to content</a>
  ${globalHeader(page.output)}
  <main id="main">${content}</main>
  <div class="container legacy-colophon"><a href="${GITHUB_FILE_BASE_URL}${page.source}" target="_blank" rel="noopener noreferrer">View Markdown source ↗</a>${page.presentation==='review-report'?'<a href="reviews.html#reports">All reviews</a>':''}<a href="#top">Back to the top ↑</a></div>
  ${renderLearnFooter()}
</body></html>`, assetVersion)
}

const DOCUMENT_IMAGES = {
  'learn/engineering-prompts.html': 'implementation-guide',
  'learn/responsibilities.html': 'implementation-guide',
  'learn/founder-cases.html': 'founder-cases',
  'learn/agentic.html': 'agentic',
  'learn/conformance.html': 'conformance',
  'learn/where-to-start.html': 'where-to-start',
  'learn/about.html': 'repository-about',
  'learn/licensing.html': 'licensing',
  'learn/implementation-guide.html': 'implementation-guide',
  'learn/releases.html': 'releases',
  'learn/contributing.html': 'contributing'
}

// Reuse this check for reader and independent search-index generation. A
// fingerprint detects drift; it cannot authenticate consent or accept content.
export function assertArchitectureAcceptance(root, markdown) {
  const log = readFileSync(resolve(root, 'docs/institutional/decision-log.md'), 'utf8')
  const receipt = log.split(/^## Architectural chapter and reader acceptance$/m)[1]?.split(/^## /m)[0]
  const fingerprint = createHash('sha256').update(markdown).digest('hex')
  if (!receipt?.includes('Founder / lead maintainer') || !receipt.includes('learn/architecture.html') || !receipt.includes(`**Public source SHA-256:** \`${fingerprint}\``)) throw new Error('Architecture chapter lacks current exact human acceptance')
}

// Select existing public metadata; full source/permission checks retain their
// independent lifecycle in the existing portal/editorial gates.
export function architectureReading(root, markdown) {
  assertArchitectureAcceptance(root, markdown)
  const registry = JSON.parse(readFileSync(resolve(root, 'docs/institutional/editorial/publications.json'), 'utf8'))
  const routes = new Map([['PUB-0017','applied-auditability.html'],['PUB-0018','applied-monetary-integrity.html'],['PUB-0015','article-contract-execution-boundary.html'],['PUB-0016','article-inspectable-conformance-claim.html']])
  const selected = [...routes].map(([id, href]) => {
    const records = registry.publications.filter(p => p.id === id)
    const p = records[0]
    if (records.length !== 1 || p.href !== href || p.format !== 'article' || p.visibility !== 'public' || p.permission !== 'cleared' || !['approved','published','corrected'].includes(p.status) || p.approval?.state !== 'recorded') throw new Error(`Ineligible architectural reading: ${id}`)
    return {href,title:p.title,description:p.summary,meta:p.authors.map(a=>a.name+' — '+a.role).join('; ')}
  })
  return renderRecommendedReading([
    {id:'architecture-applied-reading',label:'Applied knowledge',layout:'applied',items:selected.slice(0,2).map(p=>({...p,featured:true}))},
    {id:'architecture-context-reading',label:'Contract and evaluation context',layout:'context',items:selected.slice(2)}
  ])
}

// Keep the portfolio source readable on its own. Learn displays the two
// investigation entries only while their registered articles remain eligible.
function portfolioMarkdown(root, markdown) {
  const registry = JSON.parse(readFileSync(resolve(root, 'docs/institutional/editorial/publications.json'), 'utf8'))
  const eligible = eligibleInvestigations(registry.publications)
  const section = /^## Featured engineering investigations\n([\s\S]*?)(?=^## Engineering decisions behind FinKore$)/m.exec(markdown)
  if (!section) throw new Error('Missing guarded portfolio investigation section')
  const cases = [...section[1].trim().matchAll(/^<!-- (PUB-\d{4}) -->\n\n(### [\s\S]*?)(?=^<!-- PUB-|(?![\s\S]))/gm)]
  const expected = new Set(['PUB-0023', 'PUB-0024'])
  const remainder = markdown.replace(section[0], '')
  if (cases.length !== expected.size || !cases.every(([,id]) => expected.delete(id)) ||
      cases.map(([entry]) => entry).join('') !== section[1].trim() ||
      /^## Featured engineering investigations$|^<!-- PUB-|article-(?:kofbank|java-payment-core)-case-study\.html/m.test(remainder)) {
    throw new Error('Malformed guarded portfolio investigation section')
  }
  const featured = cases.filter(([,id,entry]) => eligible.some(p => p.id === id && entry.includes(`](../../../learn/${p.href})`)))
  return markdown.replace(section[0], featured.length
    ? '## Featured engineering investigations\n\n' + featured.map(([, ,entry]) => entry.trim()).join('\n\n') + '\n\n'
    : '')
}

const promptScenarios = {
  'PROMPT-AUDITABILITY': {
    label: 'Review financial auditability',
    scenario: 'A later correction changes what a customer sees. What must a reviewer be able to reconstruct from the original financial history?',
    input: 'The original event, later correction, known actor or missing attribution, rejected path and the records your system retains.',
    output: 'A source table, missing evidence and questions about capture and persistence for your engineering team.',
    reading: ['../../../learn/evidence.html#historical-correction', 'Financial history and corrections'],
  },
  'PROMPT-APPROVAL-CHANGES': {
    label: 'Review changed approval facts',
    scenario: 'An invoice can be edited after approval. Which changes could affect whether the recorded decision contributes to the current evaluation?',
    input: 'A synthetic invoice, original and current facts, your policy for selecting relevant facts or revisions, and any lifecycle or timing context.',
    output: 'Source-backed alternatives, missing policy decisions and questions to check against the existing acceptance cases.',
    reading: ['../../../learn/evidence.html#approval-facts-change', 'Approval sources and acceptance cases'],
  },
  'PROMPT-AI-BOUNDARIES': {
    label: 'Review an AI operation boundary',
    scenario: 'An assistant proposes a financial operation. Which effects and preconditions are documented, and what facts or decisions does your system still need to supply?',
    input: 'The proposed operation, explicit facts and state, and your consumer-owned authorization or confirmation policy.',
    output: 'A map of source-defined effects, missing evidence, decisions your team owns and checks before execution.',
    reading: ['../../../agentic/README.md#agentic-readiness', 'Agentic readiness and execution boundaries'],
  },
}

function engineeringPromptReader(model, doc, source, root) {
  const link = (href, label) => `<a ${linkAttributes(source, href)}>${escapeHtml(label)}</a>`
  const registry = JSON.parse(readFileSync(resolve(root, 'docs/institutional/editorial/publications.json'), 'utf8'))
  const availableGuide = (id, label) => {
    const guide = APPLIED_PUBLICATIONS[id]
    return registry.publications.some(record => record.id === id && record.href === guide.href &&
      record.body === guide.body && isActivePublicArticle(record))
      ? `<li>${link('../../../learn/' + guide.href, label)}</li>`
      : ''
  }
  const headingId = title => escapeHtml(doc.headings.find(heading => heading.title === title).id)
  const promptTextHeadings = doc.headings.filter(heading => heading.title === 'Prompt text')
  const pilot = '../knowledge-interface-pilot.md'
  const navigation = model.applied.map(prompt => link('#' + prompt.anchor, promptScenarios[prompt.id].label)).concat(link('#rounding-pilot', 'Review Money rounding locally')).join('\n')
  const prompts = model.applied.map((prompt, index) => {
    const scenario = promptScenarios[prompt.id]
    const bodyId = prompt.anchor + '-body'
    const sourceLinks = prompt.paths.map(path => {
      const label = path === 'docs/coreDoc/core-doc.md' ? 'CoreDoc' : LEARN_PAGES.find(page => page.source === path)?.label ?? ({
        'agentic/operations.md': 'Agentic operation registry',
        'agentic/effects.md': 'Agentic effects',
        'agentic/safety.md': 'Agentic safety',
      })[path]
      return `<li>${link('../../../' + path, label)}</li>`
    }).join('')
    return `<section class="engineering-prompt" id="${prompt.anchor}">
      <h2 id="${headingId(prompt.heading)}">${escapeHtml(prompt.heading)}</h2>
      <p>${escapeHtml(scenario.scenario)}</p>
      <dl class="engineering-prompt-brief"><dt>What to provide</dt><dd>${escapeHtml(scenario.input)}</dd><dt>What to ask for</dt><dd>${escapeHtml(scenario.output)}</dd></dl>
      <p class="meta">${escapeHtml(prompt.metadata['Limits/privacy'])}</p>
      <h3 id="${escapeHtml(promptTextHeadings[index].id)}">Prompt text</h3>
      <div class="engineering-prompt-action"><button type="button" class="prompt-copy" aria-controls="${bodyId}" aria-label="Copy ${escapeHtml(prompt.heading.toLowerCase())} prompt" hidden>Copy prompt</button><p class="prompt-status" id="${prompt.anchor}-status" role="status" aria-live="polite"></p></div>
      <blockquote id="${bodyId}">${escapeHtml(prompt.copyText)}</blockquote>
      <h3>Sources and examples</h3>
      <ul class="engineering-source-links">${sourceLinks}<li>${link(...scenario.reading)}</li>${prompt.id === 'PROMPT-AUDITABILITY' ? availableGuide('PUB-0017', 'Worked auditability review') : ''}</ul>
      <details class="engineering-prompt-record">
        <summary>Revision and review</summary>
        <p><code>${escapeHtml(prompt.id)}</code> · Revision ${prompt.revision} · FinKore Core ${escapeHtml(prompt.version)}</p>
        <p>${escapeHtml(prompt.metadata.History)}</p><p>${escapeHtml(prompt.metadata.Evaluation)}</p>
      </details>
    </section>`
  }).join('\n')
  const originals = model.records.filter(record => !record.anchor).map(record => `<h3 id="${headingId(record.heading)}">${escapeHtml(record.heading)}</h3><p>${escapeHtml(record.text)}</p>`).join('')
  const body = `${prompts}
    <section class="engineering-prompt-followup" id="rounding-pilot">
      <h2>Review a rounding decision locally</h2>
      <p>The experimental Money rounding Skill compares a proposed rounding decision with pinned FinKore sources. Start from a local checkout with file access and read-only Git access. The workflow currently covers Money rounding and reads sources without running financial cases.</p>
      <p>FinKore internally reviewed instruction handling on Codex using 18 frozen synthetic responses. The exact model is unconfirmed and human outcome review remains pending for all 18.</p>
      <ul class="engineering-source-links">
        <li>${link(pilot + '#use-the-local-pilot', 'Use the local pilot')}</li>
        <li>${link('../../../.agents/skills/finkore-money-rounding-review/SKILL.md', 'Read the Skill instructions')}</li>
        <li>${link('../../../.agents/skills/finkore-money-rounding-review/references/sources.md', 'Inspect the pinned sources')}</li>
        <li>${link(pilot + '#frozen-internal-evaluation--2026-12-10', 'Read the evaluation and its limits')}</li>
        ${availableGuide('PUB-0018', 'See the applied monetary integrity guide')}
      </ul>
    </section>
    <section class="engineering-prompt-followup" id="consumer-verification">
      <h2>Check the behavior in your own system</h2>
      <p>Read CoreDoc for financial obligations, the specifications for defined behavior and the Agentic Contract for operation semantics. Use Conformance for portable expected observations. Your team determines policy, authorizes operations, runs the cases and evaluates actual results in its own system.</p>
      <ul class="engineering-source-links">
        <li>${link('../../../learn/coredoc.html', 'CoreDoc')}</li>
        <li>${link('../../../spec/README.md', 'Specifications')}</li>
        <li>${link('../../../agentic/README.md', 'Agentic Contract')}</li>
        <li>${link('../../../conformance/README.md', 'Conformance artifacts')}</li>
        <li>${link('../../../conformance/consumer-guide.md', 'Consumer verification guide')}</li>
        <li>${link('../research-methodology/ai-and-ethics.md', 'AI assistance methodology')}</li>
      </ul>
    </section>
    <details class="engineering-prompt-record">
      <summary>Exploration prompts and source model</summary>
      <h2 id="${headingId('Source model and retained prompt records')}">Source model and retained prompt records</h2>
      <p>Explore the four original discovery prompts on ${link('../../../learn/index.html#prompt-library', 'Home')}. The ${link('prompt-maintenance.md', 'prompt maintenance guide')} records their identities and the applied prompts’ review scope. FinKore editorial prompts retain original source attribution and disclose AI assistance in drafting and internal checks.</p>
      <p><a href="${GITHUB_FILE_BASE_URL}${source}" target="_blank" rel="noopener noreferrer">Read the canonical Markdown</a></p>
      ${originals}
    </details>`
  return {navigation,body}
}

function operationDirectory(root) {
  const registry=readFileSync(resolve(root,'agentic/operations.md'),'utf8')
  const ids=[...registry.matchAll(/^## `(finkore\.[a-z.]+)`$/gm)].map(m=>m[1])
  for(const {id} of moneySelection) {
    if(!ids.includes(id)) throw Error('Unregistered Agentic reading: '+id)
  }
  const links=ids.map(id=>`<a href="${GITHUB_FILE_BASE_URL}agentic/operations.md#${id.replaceAll('.','')}" target="_blank" rel="noopener noreferrer">${id} ↗</a>`)
  return `<nav class="operation-directory" aria-label="All canonical operations">${links.join('')}</nav>`
}

function technicalIndex(source, directory='') {
  const agentic=Boolean(directory)
  const edition=agentic?'agentic':'architecture'
  const title=agentic?'Agentic':'Architecture'
  const summary=agentic?'All canonical operations &amp; full Agentic Contract':'Where FinKore fits · Architecture overview &amp; full technical reference'
  const technical=source.replace('<h1 ', '<h2 ').replace(' itemprop="name"','').replace('</h1>', '</h2>')
  return `  <link rel="stylesheet" href="css/coredoc.css" />
  <link rel="stylesheet" href="css/documents.css" />
  <link rel="stylesheet" href="css/design.css" />
  <link rel="stylesheet" href="css/home.css" />
  <link rel="stylesheet" href="css/coredoc-edition.css" />
  <link rel="stylesheet" href="css/${edition}.css" />
  <script type="module" src="js/${edition}.js"></script>
  ${headerStyle}
</head>
${agentic?'<body class="doc-edition">' : `<body class="doc-edition" itemscope itemtype="https://schema.org/WebPage" itemid="https://finkore.dev/architecture.html">
  <meta itemprop="url" content="https://finkore.dev/architecture.html" />`}
  <a class="skip-link" href="#main">Skip to content</a>
  ${globalHeader(agentic?'learn/agentic.html':'learn/architecture.html')}
  <main id="main">
    ${agentic?agenticOpening():architectureOpening()}
    <details id="original" class="core-reader learn-document">
      <summary>${summary}</summary>${directory}
      <!-- ${title} source -->${technical}<!-- End ${edition} source -->
    </details>
  </main>
  ${homeFooter()}
</body>
</html>
`
}


function specificationIndex(source) {
  const {content,directory}=specificationOpening(SPECIFICATION_PAGES)
  return `  <link rel="stylesheet" href="css/home.css" />
  <link rel="stylesheet" href="css/coredoc-edition.css" />
  <link rel="stylesheet" href="css/specifications.css" />
  <script type="module" src="js/specifications.js"></script>
  ${headerStyle}
</head>
<body class="doc-edition">
  <a class="skip-link" href="#main">Skip to content</a>
  ${globalHeader('learn/specification.html')}
  <main id="main">
    <div class="doc-page" id="specifications">
      <div class="bar mast"><h1>Specifications<span>.</span></h1>
        <nav class="row" aria-label="Reader shortcuts"><a href="#original" data-action="find">Find a spec</a><a href="#domains">Domains ↓</a><a href="#ask">Ask your AI ↓</a></nav>
      </div>
      <div class="spread opening"><div>
        <p class="rubric">Field guide　 /　 Five domains</p>
        <h2>What must your<br>software <span>do?</span></h2>
        <p>From a principle in CoreDoc to the exact result on a receipt. Pick a domain, follow a case and check your own output.</p>
        <div class="row"><a class="pill primary" href="#original" data-action="find">Search specifications ↗</a><a href="#practice" data-action="start" class="dark">Try two cents ↓</a></div>
      </div><img src="img/specifications/cover.webp" srcset="img/specifications/cover-384.webp 384w, img/specifications/cover.webp 1152w" sizes="(max-width:700px) 85vw, 45vw" width="1152" height="768" alt="A machine sorts coins into separate trays on an open technical manual." fetchpriority="high" /></div>
      <p id="doc-feedback" role="status"></p>
      ${content}
      <div class="bar under"><a href="#original">Full specification index &amp; references ↓</a>
        <div class="row"><a href="coredoc.html">CoreDoc ↗</a><a href="${GITHUB_FILE_BASE_URL}spec/README.md" target="_blank" rel="noopener noreferrer">Specifications ↗</a><a href="conformance.html">Conformance ↗</a></div></div>
      <dialog aria-labelledby="modal-heading"></dialog>
    </div>
    <section id="original" aria-labelledby="all-readers">
      <h2 id="all-readers">Specifications by <span>domain</span></h2>
      <nav class="reader-list" aria-label="All specifications">${directory}</nav>
      <details id="original-text"><summary>Read the original specification index</summary>
      <!-- Specification source -->${source.replace('<h1 ', '<h2 ').replace('</h1>', '</h2>')}<!-- End specification source -->
      <div class="doc-resources">${projectResources()}</div>
      </details>
    </section>
  </main>
  ${homeFooter()}
</body>
</html>
`
}


function implementationReader(doc,content) {
  // Retain every generated heading and its fragment in the original reading order.
  let caption = ''
  const source = content.replace(/<h1 [^>]+>/, '<h2>').replace('</h1>', '</h2>').replace('<img ', '<img loading="lazy" ')
    .replace(/(<h2 id="[^"]+">.*?<\/h2>)([\s\S]*?)(?=<h2 id=|        <\/article>)/g,
      '<details class="technical-chapter"><summary>$1</summary>$2</details>\n')
    .replace(/<h[34] id="[^"]+">(.+?)<\/h[34]>|<div class="core-table"><table>/g, (tag,title) => {
      if (title) {
        caption = title
        return tag
      }
      return `<div class="core-table" tabindex="0"><table><caption class="implementation-caption">${caption}</caption>`
    })
    .replaceAll('<pre>', '<pre tabindex="0">')
  return `${implementationBody(doc.titleId)}
    <details class="implementation-source" id="technical"><summary>Full Implementation Guide, chapters and Markdown source</summary>
      <!-- Implementation source -->${source}<!-- End implementation source -->
    </details>
`
}

export function renderLearnPage(page, markdown, assetVersion, { evidence, root = process.cwd() } = {}) {
  const portfolio = page.presentation === 'founder-portfolio'
  const doc = renderLearnMarkdown(portfolio ? portfolioMarkdown(root, markdown) : markdown, page.source)
  if (portfolio) {
    doc.html = doc.html.replace(/(<h2 id="featured-engineering-investigations">[\s\S]*?)(?=<h2 id="engineering-decisions-behind-finkore">)/, '<section id="portfolio-investigations">$1</section>\n')
  }
  const readerTitle = `${page.readerTitle ?? page.title ?? page.label} — FinKore`
  const architecture = page.presentation === 'architecture'
  const engineering = page.presentation === 'engineering-prompts' ? engineeringPromptReader(readPromptLibrary(root), doc, page.source, root) : null
  const promptScript = engineering
    ? interactionAssetPath('js/prompts.js', readFileSync(resolve(root, 'learn/js/prompts.js')))
    : ''
  const reading = architecture ? architectureReading(root, markdown) : ''
  if (page.presentation === 'responsibility-view') doc.html = doc.html.replaceAll('<div class="core-table">', '<div class="core-table" tabindex="0" role="region" aria-label="Scrollable responsibility table">').replaceAll('<pre>', '<pre tabindex="0" role="region" aria-label="Responsibility diagram; explanation follows">')
  if (architecture) doc.html = decorateArchitectureDiagrams(doc.html.replaceAll('<div class="core-table">', '<div class="core-table" tabindex="0" role="region" aria-label="Scrollable architectural reference table">').replaceAll('<pre>', '<pre tabindex="0" role="region" aria-label="Responsibility diagram; explanation follows">'))
  if (architecture) doc.html = decorateArchitecturePilotNavigation(doc.html, GITHUB_FILE_BASE_URL)
  if (page.presentation?.startsWith('legacy-') || page.presentation?.startsWith('review-') || page.presentation === 'research-archive') return renderLegacyPage(page, markdown, doc, assetVersion, root)
  const imageKind = page.presentation === 'specification' ? 'specification' : DOCUMENT_IMAGES[page.output]
  const portfolioActions = portfolio ? `<div class="actions opening-links">${doc.headings.some(h => h.id === 'featured-engineering-investigations') ? '<a href="#featured-engineering-investigations">Explore the investigations</a>' : ''}<a href="#engineering-decisions-behind-finkore">Inspect the engineering decisions</a></div>` : ''
  const navigation = (architecture ? '<a class="core-nav-intro" href="#where-finkore-fits">Where FinKore fits</a>\n' : '') + doc.headings.filter(h => h.level >= 2 && h.level <= (page.tocDepth ?? 2)).map(h => `<a class="core-nav-intro${h.level === 3 ? ' learn-nav-question' : ''}" href="#${escapeHtml(h.id)}">${escapeHtml(h.title)}</a>`).join('\n')
  const head=`<!doctype html>
<!-- SPDX-License-Identifier: MPL-2.0 -->
<!-- Generated from ${page.source} by npm run learn:build. Do not edit this file directly. -->
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#ffffff" />
  <title>${escapeHtml(readerTitle)}</title>
  <meta name="description" content="${escapeHtml(page.description)}" />
  ${renderLearnOpenGraph({ title: readerTitle, description: page.description, path: posix.basename(page.output) })}
  <link rel="icon" type="image/png" href="img/Finkore_Favicon.png" />
  <link rel="stylesheet" href="css/styles.css" />
`
  const content=`
    <header class="container core-reader-heading${architecture ? ' architecture-heading' : ''}">
      <div class="reader-opening"><div>
      <p class="eyebrow">${escapeHtml(page.label)}</p>
      <h1 id="${escapeHtml(doc.titleId)}"${architecture ? ' itemprop="name"' : ''}>${architecture ? 'Build financial software on <span class="heading-accent">shared knowledge</span>' : renderLearnHeading(doc.title)}</h1>
      <p class="core-reader-lead">${engineering ? 'Use these prompts to check financial questions against FinKore’s sources in your own AI assistant. Start with synthetic or sanitized context.' : portfolio ? 'See how Will Gittens tests financial behavior and inspect the decisions he maintains in FinKore.' : escapeHtml(page.description)}</p>${portfolioActions ? '\n      ' + portfolioActions : ''}
      ${architecture ? '<div class="actions opening-links"><a href="#rounding-example">See the rounding example</a><a href="#executive-summary">Open the technical reference</a></div>' : engineering ? '<p><a class="text-link" href="#consumer-verification">How to verify the result in your own system</a></p>' : `<div class="actions"><a class="text-link" href="${GITHUB_FILE_BASE_URL}${page.source}" target="_blank" rel="noopener noreferrer">View Markdown source <span aria-hidden="true">↗</span></a></div>`}${page.parent ? `\n      <p class="learn-parent"><a class="text-link" href="${escapeHtml(page.parent.href)}">← ${escapeHtml(page.parent.label)}</a></p>` : ''}
      </div>${architecture ? renderArchitectureIllustration() : imageKind ? renderLearnCollectionImage(imageKind) : renderLearnPlaceholder()}</div>${architecture ? '' : engineering ? `\n      <nav class="learn-document-links" aria-label="Engineering scenarios">${engineering.navigation}</nav>` : `\n      <nav class="learn-document-links" aria-label="Learn documents">${LEARN_PAGES.filter(p => p.documentNavigation !== false).map(p => `<a href="${posix.basename(p.output)}"${p === page ? ' aria-current="page"' : ''}>${escapeHtml(p.label)}</a>`).join('')}<a href="coredoc.html">CoreDoc</a></nav>`}${page.presentation === 'specification' ? `\n      <nav class="learn-document-links spec-domain-links" aria-label="Specification domains">${SPECIFICATION_PAGES.filter(p => /\/README\.md$/.test(p.source)).map(p => `<a href="${posix.basename(p.output)}"${p === page ? ' aria-current="page"' : ''}>${escapeHtml(p.label)}</a>`).join('')}</nav>` : ''}
    </header>${architecture ? `
${renderArchitectureOverview(GITHUB_FILE_BASE_URL)}
    <details class="container architecture-reference">
      <summary>Read the full technical reference</summary>
      <p class="architecture-markdown"><a class="text-link" href="${GITHUB_FILE_BASE_URL}${page.source}" target="_blank" rel="noopener noreferrer">View Markdown source <span aria-hidden="true">↗</span></a></p>` : ''}
    ${engineering ? `<article id="engineering-prompt-reader" class="container core-prose learn-document-prose" aria-label="Engineering prompt reader">
      ${engineering.body}
      <p>The <a class="text-link" href="${GITHUB_FILE_BASE_URL}${page.source}" target="_blank" rel="noopener noreferrer">canonical prompt library</a> describes the original manual-copy format. On this page, use the copy controls when available or select the prompt text directly.</p>
      <a class="text-link core-back-top" href="#top">Back to the top ↑</a>
    </article>` : `<div class="${architecture ? '' : 'container '}core-reader-layout">
      <aside class="core-sidebar"><nav aria-label="Table of contents"><p class="eyebrow">On this page</p>${navigation}</nav></aside>
      <div class="core-reader-content">
        <details class="learn-document-index"><summary>On this page</summary><nav aria-label="Mobile table of contents">${navigation}</nav></details>
        <article class="core-prose learn-document-prose" aria-label="${escapeHtml(doc.title)}">
${(page.presentation === 'specification' ? decorateSpecification(doc.html, markdown, page.source, evidence) : doc.html).replace(/<h1\b[^>]*>[\s\S]*?<\/h1>\n?/, '')}
        </article>${reading}
        <a class="text-link core-back-top" href="#top">Back to the top ↑</a>
      </div>
    </div>`}${architecture ? '\n    </details>' : ''}
`
  if(page.output==='learn/conformance.html') return versionLearnStylesheets(head+`  <link rel="stylesheet" href="css/home.css" />
  <link rel="stylesheet" href="css/coredoc-edition.css" />
  <link rel="stylesheet" href="css/conformance.css" />
  <script src="js/conformance.js" defer></script>
  ${headerStyle}
</head>
<body class="doc-edition">
  <a class="skip-link" href="#main">Skip to content</a>
  ${globalHeader(page.output)}
  <main id="main">
    ${conformanceOpening(root)}
    <details id="original"><summary>Full conformance reference</summary>
      <!-- Conformance source -->${content.replace('<h1 ', '<h2 ').replace('</h1>', '</h2>')}<!-- End conformance source -->
      <div class="doc-resources">${projectResources()}</div>
    </details>
  </main>
  ${homeFooter()}
</body>
</html>
`,assetVersion)
  const releases = page.output === 'learn/releases.html'
  const implementation = page.output === 'learn/implementation-guide.html'
  const contributing = page.output === 'learn/contributing.html'
  const editionAssets = releases ? '\n  <link rel="stylesheet" href="css/release.css" /><script src="js/release-reader.js" defer></script>'
    : implementation ? '\n  <link rel="stylesheet" href="css/implementation.css" /><script src="js/implementation-reader.js" defer></script>'
    : contributing ? '\n  <link rel="stylesheet" href="css/contributing.css" /><script src="js/contributing-reader.js" defer></script>' : ''
  const reader = releases ? `${releaseBody(doc.titleId,doc.html)}
    <details class="release-notes-source" id="history"><summary>Complete release notes, index and Markdown source</summary>
      <!-- Release source -->${content.replace(/<h1 [^>]+>/, '<h2>').replace('</h1>', '</h2>').replace('<img ', '<img loading="lazy" ')}<!-- End release source -->
    </details>
` : implementation ? implementationReader(doc,content) : contributing ? `${contributingBody(doc.titleId)}
    <details class="contribution-source" id="original"><summary>Full contribution guide, index and Markdown source</summary>
      <!-- Contributing source -->${content.replace(/<h1 [^>]+>/, '<h2>').replace('</h1>', '</h2>').replace('<img ', '<img loading="lazy" ')}<!-- End contributing source -->
    </details>
` : content
  if(architecture) return versionLearnStylesheets(head+technicalIndex(content),assetVersion)
  if(page.output==='learn/agentic.html') return versionLearnStylesheets(head+technicalIndex(content,operationDirectory(root)),assetVersion)
  if(page.output==='learn/specification.html') return versionLearnStylesheets(head+specificationIndex(content),assetVersion)
  return versionLearnStylesheets(head+`  <link rel="stylesheet" href="css/coredoc.css" />
  <link rel="stylesheet" href="css/documents.css" />
  <link rel="stylesheet" href="css/design.css" />${editionAssets}${engineering ? `\n  <script src="${promptScript}" defer></script>` : ''}
  ${headerStyle}
</head>
<body class="core-reader learn-document">
  <a class="skip-link" href="#main">Skip to content</a>
  ${globalHeader(page.output)}
  <main id="main">${reader}  </main>
  ${renderLearnFooter()}
</body>
</html>
`, assetVersion)
}

export function buildLearnPages(root = process.cwd(), { check = false } = {}) {
  const assetVersion = readLearnAssetVersion(root)
  const evidence = loadLearnEvidence(root)
  const outputs = LEARN_PAGES.map(page => [page.output, renderLearnPage(page, readFileSync(resolve(root, page.source), 'utf8'), assetVersion, { evidence, root })])
  outputs.push(['learn/js/conformance.js',conformanceScript()])
  for (const path of LEARN_EDITORIAL_PAGES) {
    const html = readFileSync(resolve(root, path), 'utf8')
    const next = html.replace(/<nav aria-label="Primary navigation">[\s\S]*?<\/nav>/, primaryNavigation(path)).replace(/<nav class="experts-navigation" aria-label="Experts navigation">[\s\S]*?<\/nav>/, renderExpertsNavigation(path === 'learn/reviews.html' ? 'reviews' : undefined)).replace(/href="([^"]+)"/g, (match, href) => {
      if (/^[a-z][a-z0-9+.-]*:|^#|^\//i.test(href)) return match
      return learnLink(path, href) !== href ? linkAttributes(path, href) : match
    })
    outputs.push([path, versionLearnStylesheets(next, assetVersion)])
  }
  if (check) {
    const stale = outputs.filter(([path, html]) => !existsSync(resolve(root, path)) || readFileSync(resolve(root, path), 'utf8') !== html).map(([path]) => path)
    if (stale.length) throw new Error(`Learn pages are out of date: ${stale.join(', ')}. Run npm run learn:build and review the generated changes.`)
  } else for (const [path, html] of outputs) writeFileSync(resolve(root, path), html)
  return { pages: LEARN_PAGES.length }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    if (process.argv.slice(2).some(arg => arg !== '--check')) throw new Error('Usage: node docs/tools/build-learn-pages.js [--check]')
    const result = buildLearnPages(process.cwd(), { check: process.argv.includes('--check') })
    console.log(`Learn pages ${process.argv.includes('--check') ? 'check passed' : 'generated'}: ${result.pages} documents. Financial behavior was not executed.`)
  } catch (error) { console.error(error.message); process.exitCode = 1 }
}

// SPDX-License-Identifier: MPL-2.0
/**
 * Renders shared Learn presentation, including headings, illustrations and the footer.
 * This developer tool reads fixed presentation metadata without changing it,
 * writes nothing and does not define or execute financial behavior.
 */
export function homeLogo({lazy=false} = {}) {
  return `<img src="img/home/logo.webp" alt="FinKore" width="1013" height="226"${lazy?' loading="lazy" decoding="async"':''} />`
}

export function renderFooterIdentity(backToTop = false) {
  return `<a href="${backToTop ? '#top' : 'index.html'}" aria-label="${backToTop ? 'Back to top' : 'FinKore home'}">${homeLogo({lazy:true})}</a>
        <p>Independent research into financial software and the people who build it.</p>
        <p>Maintained by <strong>Will Gittens</strong></p>
        <p>FinKore 3.0 (Unreleased) · Core 2.1.0 stable</p>`
}

export const projectDirection = `<a href="governance.html">Governance</a>
      <a href="roadmap.html">Roadmap</a>`

export function projectResources() {
  return `<nav aria-label="Project resources">
      <a href="methodology.html">Methodology</a>
      ${projectDirection}
      <a href="transparency.html">Transparency</a>
      <a href="contributing.html">Contributing</a>
      <a href="releases.html">Release Notes</a>
      <a href="licensing.html">Licensing</a>
      <a href="privacy.html">Privacy</a>
    </nav>`
}

export function renderLearnFooter({ backToTop = false } = {}) {
  return `<footer class="site-footer">
  <div class="container footer-layout">
    <div class="footer-identity">${renderFooterIdentity(backToTop)}</div>
    ${projectResources()}
  </div>
</footer>`
}

const slots = {
  hero: { width: 600, height: 480 },
  card: { width: 480, height: 360 },
  wide: { width: 640, height: 360 }
}

// Explicit editorial selections preserve each title's original wording.
const headingHighlights = {
  'Who receives the remaining cent?': 'remaining cent?',
  'Research & Evidence': 'Evidence',
  'The financial contract': 'financial',
  'An open inquiry into financial software': 'financial software',
  'Contribute a perspective': 'perspective',
  'Published work & reading paths': 'Published work',
  'What real implementations choose': 'implementations',
  'Read the argument. Keep the context.': 'context',
  'How a question becomes inspectable work': 'inspectable work',
  'What the numbers can tell you': 'numbers',
  'Decisions, open to challenge': 'open to challenge',
  'Find a question, source or rule': 'question',
  'Six demonstrations through inspectable work': 'inspectable work',
  'Privacy and site boundaries': 'Privacy',
  'Will Gittens': 'Gittens',
  'FinKore': 'FinKore',
  'FinKore CoreDoc': 'CoreDoc',
  'Where to start': 'start',
  'FinKore Licensing': 'Licensing',
  'Contributing to FinKore': 'Contributing',
  'Implementing FinKore': 'Implementing',
  'FinKore Release Notes': 'Release Notes',
  'FinKore Specification': 'Specification',
  'FinKore Conformance Artifacts': 'Conformance',
  'FinKore Agentic Contract': 'Agentic Contract',
  'Knowledge worth examining.': 'Knowledge',
  'Choose a source of knowledge.': 'knowledge',
  'Read the context alongside the conclusion.': 'context',
  'Start with a financial problem.': 'financial problem',
  'Knowledge and a foundation.': 'foundation',
  'Values in practice.': 'practice',
  'A useful contribution can begin with a question.': 'question',
  'Review one thing.': 'one thing',
  'Read the work, with its context.': 'context',
  'Follow a reading path.': 'reading path',
  'The edition matters.': 'edition',
  'A finding can preserve a disagreement.': 'disagreement',
  'Published cases are not passed tests.': 'passed tests.',
  'Counts describe a bounded corpus.': 'bounded corpus.',
  'Keep corrections possible.': 'corrections',
  'The method is visible in the work.': 'visible',
  'Inspect each definition.': 'definition',
  'Responsibilities, not departments.': 'Responsibilities',
  'The work behind FinKore.': 'FinKore',
  'Conversations worth keeping.': 'Conversations',
  'From practice to principle.': 'principle'
}

const escapeHeading = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')

export function renderLearnHeading(text) {
  const highlight = headingHighlights[text]
  if (typeof highlight !== 'string') return escapeHeading(text)
  const start = text.indexOf(highlight)
  return `${escapeHeading(text.slice(0, start))}<span class="heading-accent">${escapeHeading(highlight)}</span>${escapeHeading(text.slice(start + highlight.length))}`
}

const collectionImages = {
  'founder-cases': { file: 'founder-cases.jpg', alt: 'Open case-study book connected to six illustrations of engineering, architecture, investigation and verification.' },
  core: { file: 'Infog-FinKore.png', width: 900, height: 675, alt: 'FinKore infographic with CoreDoc at the center and Research, Legacy, Reviews and Code around it.' },
  specification: { file: 'specification.jpg', alt: 'Checklist connected to symbols for money, approvals, people, workflow and financial entities.' },
  agentic: { file: 'agentic-contract.jpg', alt: 'Layered contract documents with input and output arrows and a verification shield.' },
  conformance: { file: 'conformance.jpg', alt: 'Acceptance case documents connected to three verification marks.' },
  governance: { file: 'governance.jpg', alt: 'People gathered around a table with the FinKore foundation symbol.' },
  methodology: { file: 'methodology.jpg', alt: 'Question bubble and documents examined through a magnifying glass with verification marks.' },
  transparency: { file: 'transparency.jpg', alt: 'Laptop with charts, a verification checklist and a measurement gauge.' },
  'where-to-start': { file: 'where-to-start.jpg', alt: 'Route map and compass above financial documents and verification checklists.' },
  'repository-about': { file: 'about.jpg', alt: 'Foundation blocks connected to code, research and collaboration documents.' },
  licensing: { file: 'licensing.jpg', alt: 'License document with a verification seal, source folders and balance scales.' },
  'implementation-guide': { file: 'implementation-guide.jpg', alt: 'Implementation checklist surrounded by code, connected components and an archive.' },
  releases: { file: 'releases.jpg', alt: 'Code window surrounded by layered components, change indicators and verification symbols.' },
  contributing: { file: 'contributing.jpg', alt: 'Magnifying glass over checklists, code and verification symbols.' },
  about: { file: 'initiative.jpg', alt: 'Archive box connected to code, balance scales and database symbols.' },
  network: { file: 'network.jpg', alt: 'Illustrated profile cards with quotation marks and stars.' },
  publications: { file: 'publications.jpg', alt: 'Publications, research notes, books and a laptop with a magnifying glass.' },
  evidence: { file: 'research-evidence.jpg', alt: 'People discussing documents and research around a table.' },
  code: { file: 'code-evidence.jpg', alt: 'Code branching into two implementation paths.' },
  academic: { file: 'academic-research.jpg', alt: 'Open research book with charts and a magnifying glass.' },
  legacy: { file: 'legacy-archive.jpg', alt: 'Three people connected around the FinKore symbol.' },
  reviews: { file: 'expert-reviews.jpg', alt: 'Specialist beside a review checklist and verification mark.' }
}

export function renderLearnCollectionImage(kind, { thumbnail = false } = {}) {
  const image = collectionImages[kind]
  if (!image) throw new Error('Unknown Learn collection image')
  const accessibility = thumbnail ? 'alt="" aria-hidden="true" loading="lazy"' : `alt="${image.alt}"`
  return `<img class="image-placeholder image-placeholder-${thumbnail ? 'card' : 'hero'}" src="img/${image.file}" width="${image.width ?? 1402}" height="${image.height ?? 1122}" ${accessibility} decoding="async" />`
}

export function renderLearnPlaceholder(shape = 'hero') {
  const slot = slots[shape]
  if (!slot) throw new Error('Unknown Learn image placeholder shape')
  return `<img class="image-placeholder image-placeholder-${shape}" src="img/placeholders/${slot.width}x${slot.height}.svg" width="${slot.width}" height="${slot.height}" alt="" aria-hidden="true" decoding="async"${shape === 'hero' ? '' : ' loading="lazy"'} />`
}

// Balance supporting rows without sorting or changing the source reading order.
function readingSpans(count) {
  const spans = []
  while (count > 0) {
    const columns = count === 4 ? 2 : Math.min(count, 3)
    spans.push(...Array(columns).fill(6 / columns))
    count -= columns
  }
  return spans
}

// Every recommendation block uses this template; callers own the approved selection.
// Featured status is explicit presentation metadata, never inferred from array position.
export function renderRecommendedReading(groups) {
  const layouts = new Set(['applied', 'accounts', 'context', 'related'])
  const selected = groups.filter(group => group.items.length).map((group, index) => {
    const layout = group.layout ?? 'related', id = group.id ?? `reading-category-${index + 1}`
    if (!layouts.has(layout) || !/^[a-z][a-z0-9-]*$/.test(id)) throw new Error('Unsupported reading group identifier or layout')
    return { ...group, layout, id }
  })
  if (!selected.length) return ''
  if (new Set(selected.map(group => group.id)).size !== selected.length) throw new Error('Duplicate reading group identifier')
  const safeHref = href => {
    if (/^[a-z0-9][a-z0-9-]*\.html(?:#[a-zA-Z0-9_.-]+)?$/.test(href) || href === 'data/metrics.json') return href
    const url = new URL(href)
    if (url.protocol !== 'https:' || url.username || url.password) throw new Error('Unsupported recommended reading destination')
    return href
  }
  const navigation = selected.length > 1 ? `<nav class="reading-note-topics" aria-label="Recommended reading categories">${selected.map(group => `<a href="#${group.id}" data-reading-topic="${group.layout}">${escapeHeading(group.label)}</a>`).join('')}</nav>` : ''
  const content = selected.map(group => {
    // Leading guides can share two tall columns with a compact neighbouring pair.
    // Other selections keep natural flow; no dense packing or visual reordering.
    const leading = group.items.findIndex(item => item.featured !== true)
    const bento = group.layout === 'applied' && group.items.length >= 4 && [1, 2].includes(leading) && group.items.slice(leading, 4).every(item => item.featured !== true) ? leading : 0
    const mainCount = bento ? 4 : 0
    const spans = readingSpans(group.items.length - mainCount)
    return `<div class="reading-note-group" id="${group.id}" data-reading-layout="${group.layout}" tabindex="-1"><h3>${escapeHeading(group.label)}</h3><ul class="reading-note-grid"${bento ? ` data-reading-bento="${bento}"` : ''}>${group.items.map((item, index) => {
      const featured = group.layout === 'applied' && item.featured === true
      const span = index < mainCount ? bento === 1 && index === 3 ? 4 : 2 : spans[index - mainCount]
      const tabletSpan = group.items.length % 2 && index === group.items.length - 1 ? 6 : 3
      const artwork = featured && item.illustration ? `<span class="reading-note-art" aria-hidden="true">${renderLearnCollectionImage(item.illustration, { thumbnail: true })}</span>` : ''
      return `<li class="reading-note-item${featured ? ' reading-note-featured' : ''}" data-reading-span="${span}" data-reading-tablet-span="${tabletSpan}"${index < mainCount ? ' data-reading-primary="true"' : ''}><a class="reading-note-card" href="${escapeHeading(safeHref(item.href))}"${item.href.startsWith('https:') ? ' target="_blank" rel="noopener noreferrer"' : ''}><span class="reading-note-title">${escapeHeading(item.title)}<span aria-hidden="true">↗</span></span>${item.description ? `<span class="reading-note-description">${escapeHeading(item.description)}</span>` : ''}${item.meta ? `<span class="reading-note-meta">${escapeHeading(item.meta)}</span>` : ''}${artwork}</a></li>`
    }).join('')}</ul></div>`
  }).join('')
  return `<section class="reading-note" id="recommended-reading" aria-labelledby="recommended-reading-title"><div class="reading-note-heading"><p class="eyebrow">Keep exploring</p><h2 id="recommended-reading-title">Recommended reading</h2><p>Continue with the sources, context and related work.</p></div>${navigation}${content}<p class="reading-note-limits">These are reading paths. They do not establish an implementation, adoption or independent validation.</p></section>`
}

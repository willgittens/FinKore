// SPDX-License-Identifier: MPL-2.0
/**
 * Renders selected heading accents, local collection images and Learn image slots.
 * This developer tool reads fixed presentation metadata without changing it,
 * writes nothing and does not define or execute financial behavior.
 */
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

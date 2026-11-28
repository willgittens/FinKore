// SPDX-License-Identifier: MPL-2.0
/**
 * Renders local collection images and dimension-labelled Learn image slots.
 * This developer tool reads fixed presentation metadata without changing it,
 * writes nothing and does not define or execute financial behavior.
 */
const slots = {
  hero: { width: 600, height: 480 },
  card: { width: 480, height: 360 },
  wide: { width: 640, height: 360 }
}

const collectionImages = {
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
  return `<img class="image-placeholder image-placeholder-${thumbnail ? 'card' : 'hero'}" src="img/${image.file}" width="1402" height="1122" ${accessibility} decoding="async" />`
}

export function renderLearnPlaceholder(shape = 'hero') {
  const slot = slots[shape]
  if (!slot) throw new Error('Unknown Learn image placeholder shape')
  return `<img class="image-placeholder image-placeholder-${shape}" src="img/placeholders/${slot.width}x${slot.height}.svg" width="${slot.width}" height="${slot.height}" alt="" aria-hidden="true" decoding="async"${shape === 'hero' ? '' : ' loading="lazy"'} />`
}

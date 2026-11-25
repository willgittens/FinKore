// SPDX-License-Identifier: MPL-2.0
/**
 * This developer tool reads metadata without changing its canonical sources.
 * It checks institutional curation and optionally writes three derived inventory
 * views. It does not define or execute financial behavior. This is optional
 * inventory maintenance, not a normative verification gate.
 */
import { readFileSync, readdirSync, realpathSync, statSync, writeFileSync } from 'node:fs'
import { dirname, isAbsolute, relative, resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import Ajv from 'ajv'
import { markdownAnchors } from './check-doc-links.js'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const DIR = 'docs/institutional/knowledge-inventory'
const read = (root, path) => readFileSync(containedPath(root, path), 'utf8')
const json = (root, path) => JSON.parse(read(root, path))
const tally = values => Object.fromEntries([...new Set(values)].sort().map(v => [v, values.filter(x => x === v).length]))

export function containedPath(root, path) {
  if (isAbsolute(path) || path.split('/').includes('..')) throw new Error(`Source must be repository-relative: ${path}`)
  const base = realpathSync(root), target = realpathSync(resolve(base, path))
  const rel = relative(base, target)
  if (rel === '..' || rel.startsWith('../') || isAbsolute(rel) || !statSync(target).isFile()) throw new Error(`Invalid source destination: ${path}`)
  return target
}

export function resolvePointer(value, pointer) {
  if (pointer === '') return value
  if (!pointer.startsWith('/')) throw new Error(`Invalid JSON pointer: ${pointer}`)
  return pointer.slice(1).split('/').reduce((v, part) => {
    const key = part.replace(/~1/g, '/').replace(/~0/g, '~')
    if (v === null || typeof v !== 'object' || !Object.hasOwn(v, key)) throw new Error(`Unresolved JSON pointer: ${pointer}`)
    return v[key]
  }, value)
}

export function validateInventory(root, data) {
  const validate = new Ajv({ allErrors: true, strict: true }).compile(json(root, `${DIR}/inventory.schema.json`))
  if (!validate(data)) throw new Error(`Inventory schema: ${JSON.stringify(validate.errors)}`)
  const ids = new Set(), assetIds = new Set(data.assets.map(a => a.id))
  const cache = new Map()
  for (const item of [...data.collections, ...data.assets, ...data.relationships, ...data.editorial]) {
    if (ids.has(item.id)) throw new Error(`Duplicate inventory ID: ${item.id}`)
    ids.add(item.id)
  }
  const reference = ref => {
    containedPath(root, ref.path)
    if (ref.pointer !== undefined) {
      if (!cache.has(ref.path)) cache.set(ref.path, json(root, ref.path))
      const record = resolvePointer(cache.get(ref.path), ref.pointer)
      if (ref.id_field && record[ref.id_field] !== ref.canonical_id) throw new Error(`Canonical record mismatch: ${ref.canonical_id}`)
    } else if (ref.anchor) {
      if (!markdownAnchors(containedPath(root, ref.path)).has(ref.anchor)) throw new Error(`Missing source anchor: ${ref.path}#${ref.anchor}`)
    } else if (ref.canonical_id && !read(root, ref.path).includes(ref.canonical_id)) {
      throw new Error(`Canonical identifier absent: ${ref.canonical_id}`)
    }
  }
  const collectionIds = new Set(data.collections.map(c => c.id))
  for (const c of data.collections) c.sources.forEach(reference)
  for (const a of data.assets) {
    if (!collectionIds.has(a.collection)) throw new Error(`Unknown collection: ${a.collection}`)
    a.sources.forEach(reference)
    if (!a.sources.length && !a.external_sources.length) throw new Error(`Asset needs a source: ${a.id}`)
    if (a.classification.normative === 'Normative' && !a.sources.some(s => s.path.startsWith('spec/') || s.path === 'docs/coreDoc/core-doc.md')) throw new Error(`Normative classification lacks an owning Core source: ${a.id}`)
    for (const id of [...a.related_assets, ...a.contradictory_assets]) if (!assetIds.has(id)) throw new Error(`Unknown asset: ${id}`)
  }
  for (const r of data.relationships) {
    for (const id of [r.from, r.to]) if (!assetIds.has(id)) throw new Error(`Unknown relationship endpoint: ${id}`)
    r.sources.forEach(reference)
    if (r.confidence === 'Existing explicitly documented relationship' && !r.existing_relationship_id) throw new Error(`Existing relationship needs canonical ID: ${r.id}`)
  }
  for (const e of data.editorial) {
    for (const id of e.assets) if (!assetIds.has(id)) throw new Error(`Unknown editorial asset: ${id}`)
    if (e.publication_readiness === 'Brief ready for review' && e.evidence_readiness !== 'Sufficient for bounded explanation') throw new Error(`Editorial readiness exceeds evidence: ${e.id}`)
  }
  return data
}

export function sourceSnapshot(root, data) {
  const libraries = json(root, 'experts/code-evidence/repositories.json').libraries
  const editions = libraries.flatMap(l => l.editions)
  const rules = readdirSync(resolve(root, 'experts/code-evidence/rules')).filter(f => /^CE-RULE-.*\.json$/.test(f)).sort().map(f => json(root, `experts/code-evidence/rules/${f}`))
  const observations = rules.flatMap(r => r.evidence)
  const seen = json(root, 'experts/research/allSeen.json').works
  const research = json(root, 'experts/research/allFindings.json')
  const currentReviews = research.reviews.filter(r => r.is_current)
  const manifest = json(root, 'conformance/manifest.json')
  const vectorPaths = manifest.suites.flatMap(s => s.vectorFiles.map(p => `conformance/${p.replace(/^\.\//, '')}`))
  const vectors = vectorPaths.flatMap(p => json(root, p).vectors)
  const specFiles = (dir) => readdirSync(resolve(root, dir), { withFileTypes: true }).flatMap(e => e.isDirectory() ? specFiles(`${dir}/${e.name}`) : e.name.endsWith('.md') ? [`${dir}/${e.name}`] : [])
  const specifications = specFiles('spec')
  const specText = specifications.map(p => read(root, p)).join('\n')
  const req = [...specText.matchAll(/^\s*-\s+\*\*([A-Z][A-Z0-9-]+-\d{3})\*\*\s*[—-]\s*(.+)$/gm)].filter(m => /\b(?:MUST|SHOULD|MAY)\b/.test(m[2]))
  const core = read(root, 'docs/coreDoc/core-doc.md')
  const agentic = read(root, 'agentic/operations.md')
  const global = json(root, 'experts/traceability.json')
  const legacy = json(root, 'experts/legacy/traceability.json')
  const reviews = json(root, 'experts/reviews/traceability.json')
  return {
    baseline: data.baseline,
    source_validation: data.source_validation,
    scope: 'Repository record counts and selected inventory classifications; not financial execution, independent studies or validation results.',
    code: { projects: new Set(libraries.map(l => l.repository)).size, editions: editions.length, scoped_readings: tally(editions.map(e => e.reading_status)), families: rules.length, family_scopes: tally(rules.map(r => r.scope)), observations: observations.length, qualifications: tally(observations.map(e => e.qualification)), stored_result_summaries: observations.filter(e => e.conformance).length, curated_comparisons: json(root, 'experts/code-evidence/traceability.json').records.length },
    research: { publication_identities: json(root, 'experts/research/allPublications.json').publications.length, work_reading_extents: tally(seen.map(w => w.status.best_reported_reading_extent)), original_findings: research.findings.filter(f => f.is_current).length, review_versions: research.reviews.length, current_considerations: currentReviews.length, current_evidence_records: research.evidence.filter(e => e.is_current).length, readiness: tally(currentReviews.map(r => r.readiness)) },
    legacy: legacy.resolved.counts,
    specialist_reviews: reviews.resolved.counts,
    experts_navigation: global.counts,
    core: { principles: [...core.matchAll(/^## CORE-\d{3} — /gm)].length, foundational_rules: [...core.matchAll(/^### CORE-\d{3}\.\d+ — /gm)].length, specification_documents: specifications.length, specification_requirements: new Set(req.map(m => m[1])).size, suites: manifest.suites.length, vector_files: vectorPaths.length, vectors: vectors.length, canonical_operations: [...agentic.matchAll(/^## `(finkore\.[^`]+)`/gm)].length, manifest_operation_labels: new Set(vectors.map(v => v.operation)).size, portable_error_catalog: new Set([...read(root, 'spec/conventions.md').matchAll(/\| `(?<code>FINKORE_[A-Z_]+)` \|/g)].map(m => m.groups.code)).size, agentic_error_references: new Set([...['agentic/README.md','agentic/conventions.md','agentic/discovery.md','agentic/operations.md','agentic/errors.md','agentic/effects.md','agentic/safety.md','agentic/examples.md','agentic/capabilities.md'].map(p => read(root,p)).join('\n').matchAll(/\bFINKORE_[A-Z0-9_]+\b/g)].map(m => m[0])).size },
    selected_inventory: { assets: data.assets.length, categories: tally(data.assets.flatMap(a => a.categories)), areas: tally(data.assets.map(a => a.area)), investigation: tally(data.assets.map(a => a.classification.investigation)), evidence: tally(data.assets.map(a => a.classification.evidence)), normative: tally(data.assets.map(a => a.classification.normative)), publication: tally(data.assets.map(a => a.classification.publication)), relationships: tally(data.relationships.map(r => r.confidence)), editorial_briefs: data.editorial.length, flagship_assets: data.assets.filter(a => a.flagship).length }
  }
}

const sourceLink = ref => `[${ref.canonical_id || ref.path}](../../../${ref.path}${ref.anchor ? `#${ref.anchor}` : ''})${ref.pointer !== undefined ? ` (JSON pointer \`${ref.pointer}\`)` : ''}`
const cell = value => String(value).replaceAll('|', '\\|').replaceAll('\n', ' ')
function assetsView(data) {
  let md = '# Selected knowledge assets\n\nGenerated from inventory.json. Curate there, then rebuild with the optional inventory tool.\n\nThis is selective deep investigation, not an exhaustive catalog or new normative traceability. Source-specific limitations and publication permissions remain authoritative.\n\n'
  for (const a of data.assets) {
    md += `## ${a.id}\n\n**${a.title}**${a.flagship ? ' — flagship selection' : ''}\n\n${a.description}\n\n`
    for (const [key, value] of Object.entries({ Categories: a.categories.join(', '), Domain: a.domain, 'Institutional area': a.area, Classification: Object.entries(a.classification).map(([k,v]) => `${k}: ${v}`).join('; '), 'Source status': a.source_status, Context: a.context, Limitations: a.limitations.join(' '), Attribution: a.attribution, 'Founder relationship': a.founder_relationship, Audiences: a.audiences.join(', '), Accessibility: a.accessibility, Visibility: a.visibility, 'Editorial potential': a.editorial_potential, 'Publication restrictions': a.publication_restrictions, 'Related assets': a.related_assets.join(', ') || 'None selected', 'Contradictory assets': a.contradictory_assets.join(', ') || 'No contradiction asserted', 'Last inventory review': a.last_verified })) md += `- **${key}:** ${value}\n`
    md += `\n**Canonical sources:** ${a.sources.map(sourceLink).concat(a.external_sources.map(url => `[External project discussion](${url})`)).join('; ')}.\n\n`
  }
  return md.trimEnd()+'\n'
}
function editorialView(data) {
  let md = '# Editorial opportunity register\n\nGenerated from inventory.json. These are briefs for Milestone 08, not publication approvals or full articles. H/M/L ratings are editorial judgments. Evidence readiness and publication readiness are separate.\n\n'
  for (const e of data.editorial) {
    md += `## ${e.id}\n\n**${e.title}**\n\n${e.question}\n\n${e.interest}\n\n`
    for (const [k,v] of Object.entries({ Assets: e.assets.map(id => `[${id}](assets.md#${id.toLowerCase()})`).join(', '), Audiences: e.audiences.join(', '), Format: e.format, Background: e.background, Area: e.area, 'CoreDoc relationship': e.coredoc_relationship, Priority: e.priority, 'Evidence readiness': e.evidence_readiness, 'Publication readiness': e.publication_readiness, Risks: e.risks, 'Additional investigation': e.next_action, Attribution: e.attribution, 'Publication restrictions': e.publication_restrictions })) md += `- **${k}:** ${v}\n`
    md += '\n| Criterion | Assessment |\n| --- | --- |\n'
    for (const [k,v] of Object.entries(e.assessment)) md += `| ${cell(k)} | ${cell(v)} |\n`
    md += '\n'
  }
  return md.trimEnd()+'\n'
}

export function findAssets(data, { audience, query } = {}) {
  return data.assets.filter(a => (!audience || a.audiences.includes(audience)) && (!query || JSON.stringify(a).toLowerCase().includes(query.toLowerCase())))
}

export function run(args = process.argv.slice(2), root = ROOT) {
  const data = validateInventory(root, json(root, `${DIR}/inventory.json`))
  const allowed = new Set(['--check', '--write', '--audience', '--find'])
  for (let i=0;i<args.length;i++) {
    if (!allowed.has(args[i])) throw new Error(`Unknown option: ${args[i]}`)
    if (['--audience','--find'].includes(args[i]) && !args[++i]) throw new Error('Filter value required')
  }
  if (args.includes('--write') && args.some(a => ['--check','--find','--audience'].includes(a))) throw new Error('--write cannot be combined with checks or filters')
  if (args.includes('--audience') || args.includes('--find')) {
    const val = key => args.includes(key) ? args[args.indexOf(key)+1] : undefined
    console.log(JSON.stringify(findAssets(data, { audience: val('--audience'), query: val('--find') }), null, 2)); return
  }
  const sourcePaths = new Set(data.baseline.source_scopes.concat(data.collections.flatMap(c => c.sources.map(s => s.path)), data.assets.flatMap(a => a.sources.map(s => s.path)), data.relationships.flatMap(r => r.sources.map(s => s.path))))
  const changed = execFileSync('git', ['diff', '--name-only', data.baseline.commit, '--', ...sourcePaths], { cwd: root, encoding: 'utf8' }).trim()
  if (changed) throw new Error(`Source differs from inventory baseline; review before rebasing:\n${changed}`)
  const outputs = { 'snapshot.json': JSON.stringify(sourceSnapshot(root, data), null, 2)+'\n', 'assets.md': assetsView(data), 'editorial-opportunities.md': editorialView(data) }
  for (const [file, content] of Object.entries(outputs)) {
    if (args.includes('--write')) writeFileSync(resolve(root, DIR, file), content)
    else if (read(root, `${DIR}/${file}`) !== content) throw new Error(`Stale inventory view: ${file}`)
  }
  console.log(`Knowledge inventory ${args.includes('--write') ? 'built' : 'checked'}: ${data.assets.length} selected assets, ${data.relationships.length} relationships, ${data.editorial.length} editorial briefs. Financial behavior was not executed.`)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { run() } catch (error) { console.error(error.message); process.exitCode = 1 }
}

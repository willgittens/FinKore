// SPDX-License-Identifier: MPL-2.0
/**
 * This developer tool reads public repository metadata without changing sources.
 * Explicit write mode writes derived metrics, documentation and bounded README
 * sections; check mode writes nothing. It does not define or execute financial
 * behavior, validate research conclusions or authorize publication.
 */
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, isAbsolute, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { execFileSync } from 'node:child_process'
import Ajv2020 from 'ajv/dist/2020.js'
import { loadEvidence, agenticOperationIds } from '../../experts/code-evidence/tools/evidence.js'
import { requirementClauses } from './learn-evidence.js'
import { parseCoreDoc } from './build-learn-coredoc.js'
import { LEARN_PAGES } from './build-learn-pages.js'
import { validateConformance } from './validate-conformance.js'
import { validateTraceability } from './check-traceability.js'
import { validateAgenticConsistency } from './check-agentic.js'
import { validateRepositoryArchitecture } from './check-architecture.js'

export const METRICS_DIR = 'docs/institutional/metrics'
export const MANIFEST = 'learn/data/metrics.json'
export const HISTORY = 'learn/data/metrics-history'
const CALCULATION_TYPES = Object.fromEntries([
  ["research_consideration", "derived_count", "available", "research.considerations_bound"],
  ["research_question", "direct_count", "unavailable", "research.open_questions"],
  ["canonical_operation", "direct_count", "available", "agentic.canonical_operations"],
  ["referenced_error_code", "direct_count", "available", "agentic.error_references"],
  ["code_observation", "derived_count", "available", "code.bound_findings"],
  ["curated_comparison", "distribution", "available", "code.comparison_disposition"],
  ["curated_comparison", "direct_count", "available", "code.comparisons"],
  ["software_edition", "direct_count", "available", "code.editions code.readings_complete code.readings_partial code.readings_pending"],
  ["historical_result_summary", "direct_count", "historical", "code.execution_summaries"],
  ["rule_family", "distribution", "available", "code.family_scope"],
  ["code_observation", "direct_count", "available", "code.observations"],
  ["software_project", "direct_count", "available", "code.projects"],
  ["code_observation", "distribution", "available", "code.qualifications"],
  ["software_edition", "distribution", "available", "code.reading_status"],
  ["rule_family", "direct_count", "available", "code.rule_families"],
  ["percent_of_registered_editions", "ratio", "available", "code.scoped_reading_ratio"],
  ["selected_interpretation", "direct_count", "available", "code.selected_comparisons"],
  ["percent_of_specification_requirements", "ratio", "available", "conformance.coverage_ratio"],
  ["conformance_local_label", "direct_count", "available", "conformance.local_labels"],
  ["operation_label", "direct_count", "available", "conformance.manifest_operation_labels"],
  ["specification_requirement", "distribution", "available", "conformance.requirement_coverage"],
  ["conformance_suite", "direct_count", "available", "conformance.suites"],
  ["vector_file", "direct_count", "available", "conformance.vector_files"],
  ["conformance_vector", "direct_count", "available", "conformance.vectors"],
  ["foundation_rule", "direct_count", "available", "core.foundation_rules"],
  ["foundation_principle", "direct_count", "available", "core.principles"],
  ["coverage_percent", "execution_result", "unavailable", "execution.branch_coverage execution.function_coverage execution.line_coverage execution.statement_coverage"],
  ["executed_case", "execution_result", "not_executed", "execution.current_financial_cases"],
  ["mutation_percent", "execution_result", "not_executed", "execution.mutation_score"],
  ["maintained_implementation", "direct_count", "available", "implementations.maintained"],
  ["active_initiative", "direct_count", "unavailable", "institutional.active_initiatives"],
  ["external_contributor", "direct_count", "unavailable", "institutional.external_contributors"],
  ["external_platform_measure", "direct_count", "unavailable", "institutional.github_popularity"],
  ["independent_validation", "direct_count", "unavailable", "institutional.independent_validations"],
  ["registered_interviewee_name", "direct_count", "available", "legacy.interviewee_names"],
  ["public_interview", "direct_count", "available", "legacy.interviews"],
  ["legacy_comparison", "direct_count", "available", "legacy.lessons"],
  ["publication_identity", "direct_count", "available", "research.abstract_reviewed research.full_text research.inaccessible research.metadata_only research.partial_text research.publications"],
  ["research_consideration", "direct_count", "available", "research.current_considerations"],
  ["origin_finding", "direct_count", "available", "research.origin_findings"],
  ["research_consideration", "distribution", "available", "research.readiness"],
  ["publication_identity", "distribution", "available", "research.reading_extent"],
  ["publication_identity", "derived_count", "available", "research.source_text_seen"],
  ["review_version", "direct_count", "available", "research.stored_review_versions"],
  ["specialist_comparison", "direct_count", "available", "reviews.comparisons"],
  ["consultation_engagement", "direct_count", "unavailable", "reviews.completed_consultations"],
  ["professional_discipline", "distribution", "unavailable", "reviews.discipline_distribution"],
  ["numbered_answer", "direct_count", "available", "reviews.numbered_answers"],
  ["public_report", "direct_count", "available", "reviews.public_reports"],
  ["registered_report", "direct_count", "available", "reviews.registered_reports"],
  ["specification_artifact", "direct_count", "available", "spec.artifacts"],
  ["financial_domain", "direct_count", "available", "spec.domains"],
  ["portable_error_code", "direct_count", "available", "spec.portable_errors"],
  ["specification_requirement", "direct_count", "available", "spec.requirements"],
].flatMap(([unit, kind, availability, ids]) => ids.split(' ').map(id => [id, { unit, kind, availability }])))
const RATIO_INPUTS = {
  'code.scoped_reading_ratio': { numerator: 'code.readings_complete', denominator: 'code.editions' },
  'conformance.coverage_ratio': { numerator: 'conformance.requirement_coverage.COVERED', denominator: 'spec.requirements' },
}
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const PUBLIC = new Set(['public_headline', 'public_detailed'])
const COVERAGE = ['COVERED', 'PARTIAL', 'UNCOVERED', 'NOT DIRECTLY TESTABLE', 'DEFERRED', 'BLOCKING SPEC GAP']
const EXTENTS = ['metadata_only', 'abstract_only', 'partial_text', 'full_text_reviewed', 'inaccessible', 'unknown']
const assert = (condition, message) => { if (!condition) throw new Error(message) }
export const canonical = value => Array.isArray(value) ? value.map(canonical) : value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map(k => [k, canonical(value[k])])) : value
export const serialize = value => JSON.stringify(canonical(value), null, 2) + '\n'
export const sha256 = value => createHash('sha256').update(value).digest('hex')

export function contained(root, path, { missing = false } = {}) {
  assert(typeof path === 'string' && path.length && !isAbsolute(path) && !path.includes('\\') && !path.split('/').some(p => p === '..' || p === '.' || !p), `Invalid metrics path: ${path}`)
  const base = realpathSync(root), target = resolve(base, path)
  let parent = target
  while (missing && !existsSync(parent)) parent = dirname(parent)
  const actual = realpathSync(parent), rel = relative(base, actual)
  assert(rel !== '..' && !rel.startsWith('../') && !isAbsolute(rel), `Metrics path escapes repository: ${path}`)
  return target
}
const unique = (rows, key, label) => {
  assert(Array.isArray(rows), `${label}: expected array`)
  const ids = rows.map(row => key(row))
  assert(ids.every(id => typeof id === 'string' && id.length) && new Set(ids).size === ids.length, `${label}: duplicate or missing identity`)
  return new Set(ids)
}
export function distribution(rows, key, allowed, label) {
  const result = Object.fromEntries(allowed.map(k => [k, 0]))
  for (const row of rows) {
    const k = key(row)
    assert(allowed.includes(k), `${label}: unknown status ${String(k)}`)
    result[k]++
  }
  return canonical(result)
}
export function ratio(numerator, denominator) {
  assert(Number.isSafeInteger(numerator) && Number.isSafeInteger(denominator) && numerator >= 0 && denominator >= numerator, 'Invalid ratio numerator/denominator')
  // Record-count presentation only: nearest hundredth of a percent, ties upward.
  const scaled = denominator === 0 ? null : (BigInt(numerator) * 20000n + BigInt(denominator)) / (BigInt(denominator) * 2n)
  return { numerator, denominator, percent: scaled === null ? null : Number(scaled) / 100 }
}
export function classifyExecution(receipt, expectedFingerprint, { revision } = {}) {
  if (receipt === null) return { availability: 'not_executed', value: null }
  const provenance = ['source_fingerprint', 'repository_revision', 'implementation', 'implementation_version', 'suite', 'scope', 'environment', 'executed_on', 'result_source', 'tool_version']
  const required = [...provenance, 'status', 'passed', 'failed', 'skipped']
  assert(required.every(k => Object.hasOwn(receipt, k)), 'Execution result lacks provenance')
  assert(['complete', 'incomplete', 'failed'].includes(receipt.status), 'Unknown execution status')
  assert(['passed', 'failed', 'skipped'].every(k => Number.isSafeInteger(receipt[k]) && receipt[k] >= 0), 'Invalid execution counts')
  assert(provenance.every(k => typeof receipt[k] === 'string' && receipt[k].length), 'Empty execution provenance')
  assert(/^[0-9a-f]{64}$/.test(receipt.source_fingerprint) && /^[0-9a-f]{40}$/.test(receipt.repository_revision) && Number.isFinite(Date.parse(receipt.executed_on)), 'Invalid execution identity or date provenance')
  const current = receipt.source_fingerprint === expectedFingerprint && (!revision || receipt.repository_revision === revision)
  const availability = receipt.status === 'complete' ? current ? 'available' : 'stale' : receipt.status
  return { availability, value: { passed: receipt.passed, failed: receipt.failed, skipped: receipt.skipped }, provenance: receipt }
}

function reader(root) {
  const inputs = new Map(), ajv = new Ajv2020({ allErrors: true, strict: true })
  const bytes = path => { const data = readFileSync(contained(root, path)); inputs.set(path, sha256(data)); return data }
  const text = path => bytes(path).toString('utf8')
  const json = path => { try { return JSON.parse(text(path)) } catch (error) { throw new Error(`Cannot read metrics source ${path}: ${error.message}`) } }
  const validate = (path, value, label) => {
    const schema = json(path), check = ajv.getSchema(schema.$id) ?? ajv.compile(schema)
    assert(check(value), `${label}: schema validation failed: ${ajv.errorsText(check.errors)}`)
  }
  const files = path => readdirSync(contained(root, path), { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0).flatMap(e => e.isDirectory() ? files(`${path}/${e.name}`) : [`${path}/${e.name}`])
  return { inputs, bytes, text, json, validate, files }
}

export function codeValues(catalog, rules, trace) {
  unique(catalog.libraries, x => x.id, 'code projects')
  unique(catalog.libraries, x => x.repository.toLowerCase(), 'code repository identities')
  const editions = catalog.libraries.flatMap(l => l.editions.map(e => ({ ...e, project_id: l.id })))
  unique(editions, x => x.id, 'code editions')
  unique(editions, x => `${x.project_id}@${x.commit_sha}`, 'pinned editions')
  unique(rules, x => x.id, 'code families')
  const observations = rules.flatMap(r => r.evidence)
  const findings = unique(observations, x => x.id, 'code observations')
  unique(trace.records, x => x.id, 'code comparisons')
  assert(trace.records.every(x => findings.has(x.finding_id)), 'Code comparison references a missing observation')
  const selections = trace.publications.sources
  unique(selections, x => x.id, 'selected code comparisons')
  assert(selections.every(x => findings.has(x.id)), 'Selected comparison references missing observation')
  const statuses = distribution(editions, e => e.reading_status, ['complete', 'partial', 'not_started'], 'code readings')
  return {
    projects: catalog.libraries.length, editions: editions.length, readings_complete: statuses.complete,
    readings_partial: statuses.partial, readings_pending: statuses.not_started, reading_status: statuses,
    scoped_reading_ratio: ratio(statuses.complete, editions.length), observations: observations.length,
    rule_families: rules.length, family_scope: distribution(rules, x => x.scope, ['existing_core_subject', 'candidate_rule'], 'code family scope'),
    comparisons: trace.records.length, selected_comparisons: selections.length,
    comparison_disposition: distribution(trace.records, x => x.disposition, ['mapped', 'not_mapped'], 'code comparisons'),
    bound_findings: new Set(trace.records.filter(x => x.bindings.length).map(x => x.finding_id)).size,
    qualifications: distribution(observations, x => x.qualification, ['support', 'partial_support', 'alternative_policy', 'suspected_defect', 'potential_conflict', 'candidate', 'open_question', 'not_critically_reviewed'], 'code qualifications'),
    execution_summaries: observations.filter(x => x.conformance).length,
  }
}

export function researchValues(publications, seen, findings) {
  assert(publications.generation_id === seen.generation_id && seen.generation_id === findings.generation_id, 'Research views belong to different catalog generations')
  const works = unique(publications.publications, x => x.work_id, 'research publications')
  const seenIds = unique(seen.works, x => x.work_id, 'research reading identities')
  assert(works.size === seenIds.size && [...works].every(id => seenIds.has(id)), 'Research reading/catalog identities disagree')
  assert(publications.total === works.size && seen.total === seenIds.size, 'Research catalog totals disagree with identities')
  for (const [key, id] of [['reviews', 'id'], ['evidence', 'id'], ['findings', 'origin_id']]) {
    unique(findings[key], x => `${x[id]}@${x.source.sha256}`, `research ${key} versions`)
    unique(findings[key].filter(x => x.is_current), x => x[id], `current research ${key}`)
    assert(findings[key].every(x => x.work_ids.every(w => works.has(w))), `Research ${key} references an unknown work`)
  }
  const extent = distribution(seen.works, x => x.status.best_reported_reading_extent, EXTENTS, 'research reading extent')
  const current = findings.reviews.filter(x => x.is_current)
  return {
    publications: works.size, reading_extent: extent, abstract_reviewed: extent.abstract_only,
    partial_text: extent.partial_text, full_text: extent.full_text_reviewed, metadata_only: extent.metadata_only,
    inaccessible: extent.inaccessible, source_text_seen: extent.abstract_only + extent.partial_text + extent.full_text_reviewed,
    origin_findings: findings.findings.filter(x => x.is_current).length, current_considerations: current.length,
    stored_review_versions: findings.reviews.length,
    readiness: distribution(current, x => x.readiness, ['evidence_ready', 'needs_more_evidence', 'not_recommended'], 'research readiness'),
  }
}

function researchSources(root, r, requirementIds) {
  // Reuse the canonical consolidator rather than treating tampered/stale views as
  // fresh, or reimplementing its notebook parsers and snapshot/version semantics.
  try {
    execFileSync('python3', [resolve(ROOT, 'experts/research/tools/consolidate_research.py'), '--research-root', resolve(root, 'experts/research'), '--check'], {
      env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' }, stdio: 'pipe', timeout: 60000,
    })
  } catch {
    throw new Error('Research catalog source validation failed; run python3 experts/research/tools/consolidate_research.py --check. Python 3.10+ and current catalog views/snapshots are required; no stale fallback is used.')
  }
  const state = r.json('experts/research/catalog/state.json')
  const pubs = r.json('experts/research/allPublications.json'), seen = r.json('experts/research/allSeen.json'), findings = r.json('experts/research/allFindings.json')
  for (const [label, doc] of [['state', state], ['publications', pubs], ['seen', seen], ['findings', findings]]) r.validate('experts/research/schemas/catalog.schema.json', doc, `research ${label}`)
  assert(state.generation_id === pubs.generation_id, 'Research state/view generation mismatch')
  // The consolidator checks the complete active selection against the current
  // review. The backing registry also knows identities from archived sessions.
  assert(pubs.publications.every(work => Object.hasOwn(state.identities, work.work_id)), 'Research identity registry/view mismatch')
  const checked = new Set()
  function checkSnapshots(value) {
    if (!value || typeof value !== 'object') return
    if (value.snapshot) {
      assert(/^catalog\/snapshots\/[0-9a-f]{64}\.gz$/.test(value.snapshot) && /^[0-9a-f]{64}$/.test(value.sha256), 'Invalid retained research snapshot reference')
      if (!checked.has(value.snapshot)) {
        r.bytes(`experts/research/${value.snapshot}`)
        checked.add(value.snapshot)
      }
    }
    for (const v of Object.values(value)) checkSnapshots(v)
  }
  for (const doc of [state, pubs, seen, findings]) checkSnapshots(doc)
  const currentReview = findings.reviews.find(x => x.is_current)
  if (currentReview) assert(sha256(r.bytes('experts/research/allFindings.md')) === currentReview.source.sha256, 'Current research review text differs from retained catalog')
  const comparisons = r.json('experts/research/traceability.json')
  r.validate('experts/research/schemas/traceability.schema.json', comparisons, 'research comparison curation')
  unique(comparisons.curation.mappings, x => x.id, 'research comparison identities')
  unique(comparisons.curation.mappings, x => x.review_id, 'research consideration mappings')
  const current = new Set(findings.reviews.filter(x => x.is_current).map(x => x.id))
  for (const mapping of comparisons.curation.mappings) {
    assert(current.has(mapping.review_id), 'Research mapping references a noncurrent consideration')
    assert(mapping.bindings.every(b => requirementIds.has(b.target_id)), 'Research mapping references an unknown normative target')
  }
  return { ...researchValues(pubs, seen, findings), considerations_bound: new Set(comparisons.curation.mappings.filter(x => x.bindings.length).map(x => x.review_id)).size }
}

function humanSources(root, r) {
  const legacy = r.json('experts/legacy/traceability.json'), reviews = r.json('experts/reviews/traceability.json')
  r.validate('experts/legacy/schemas/traceability.schema.json', legacy, 'Legacy registry')
  r.validate('experts/reviews/schemas/traceability.schema.json', reviews, 'Reviews registry')
  const interviews = legacy.curation.interviews, reports = reviews.curation.reports
  unique(interviews, x => x.id, 'registered public interviews'); unique(interviews, x => x.source, 'registered interview paths')
  unique(legacy.curation.mappings, x => x.id, 'Legacy comparisons')
  unique(reports, x => x.id, 'registered reports'); unique(reviews.curation.mappings, x => x.id, 'specialist comparisons')
  const names = new Set()
  for (const item of interviews) {
    assert(/^experts\/legacy\/interviews\/[A-Za-z0-9-]+\.md$/.test(item.source), 'Interview source outside registered public collection')
    const source = r.text(item.source)
    assert(/^\*\*Status:\*\* (Approved by Interviewee on .+|Approved for publication — confirmed by the project maintainer on \d{2}\.\d{2}\.\d{4})$/m.test(source), `Unapproved registered interview: ${item.id}`)
    assert(source.match(/^\*\*Interviewee:\*\*\s*(.+)$/m)?.[1].trim() === item.name, `Interview attribution mismatch: ${item.id}`)
    assert(LEARN_PAGES.some(p => p.source === item.source && p.output === item.reader), `Unregistered interview reader: ${item.id}`)
    contained(root, item.reader)
    names.add(item.name.normalize('NFKC').trim().toLowerCase())
  }
  let answers = 0, publicReports = 0
  for (const item of reports) {
    assert(/^experts\/reviews\/reports\/[A-Za-z0-9-]+\.md$/.test(item.path), 'Review source outside public collection')
    const text = r.text(item.path)
    const ids = [...text.matchAll(/^<a id="(er-\d{4}-q\d{2})"><\/a>$/gm)].map(x => x[1])
    assert(new Set(ids).size === ids.length && ids.length === item.question_count, `Numbered report answers disagree: ${item.id}`)
    assert(ids.every((id, i) => id === `${item.id.toLowerCase()}-q${String(i + 1).padStart(2, '0')}`), `Nonconsecutive report answers: ${item.id}`)
    const page = LEARN_PAGES.find(p => p.source === item.path && p.presentation === 'review-report')
    if (page) { contained(root, page.output); publicReports++; answers += ids.length }
  }
  return {
    legacy: { interviews: interviews.length, interviewee_names: names.size, lessons: legacy.curation.mappings.length },
    reviews: { registered_reports: reports.length, public_reports: publicReports, numbered_answers: answers, comparisons: reviews.curation.mappings.length },
  }
}

function validateHumanCuration(root, r) {
  // Preview recomputes each collection's curation without rewriting its saved
  // navigation/revision metadata. Reuse quote, binding and consent safeguards.
  const script = `import importlib.util,json,sys
from pathlib import Path
repo=Path(sys.argv[1]); inputs={}
for path in sys.argv[2:]:
 spec=importlib.util.spec_from_file_location('metrics_source_'+str(len(inputs)),path)
 module=importlib.util.module_from_spec(spec); spec.loader.exec_module(module)
 document=module.build(repo,preview=True)
 inputs.update(document['resolved']['inputs'])
print(json.dumps(inputs))`
  let inputs
  try {
    inputs = JSON.parse(execFileSync('python3', ['-c', script, root,
      resolve(ROOT, 'experts/legacy/tools/build_legacy_traceability.py'),
      resolve(ROOT, 'experts/reviews/tools/build_review_traceability.py')], {
      env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' }, encoding: 'utf8', stdio: 'pipe', timeout: 60000,
    }))
  } catch {
    throw new Error('Legacy/Reviews source curation validation failed; inspect the owning collection validator in preview mode. No navigation or source records were rewritten.')
  }
  for (const [path, digest] of Object.entries(inputs)) assert(sha256(r.bytes(path)) === digest, `Human collection input changed during validation: ${path}`)
}

function contractSources(root, r) {
  const core = parseCoreDoc(r.text('docs/coreDoc/core-doc.md'))
  const specFiles = r.files('spec').filter(p => p.endsWith('.md'))
  const requirements = new Map()
  for (const path of specFiles) for (const [id, clause] of requirementClauses(r.text(path), path)) {
    assert(!requirements.has(id), `Duplicate specification requirement: ${id}`); requirements.set(id, clause)
  }
  const index = r.text('spec/README.md')
  const domains = [...index.matchAll(/^\| \[[^\]]+\]\(([a-z]+)\/README\.md\) \|/gm)].map(m => m[1])
  unique(domains, x => x, 'specification domains')
  domains.forEach(d => contained(root, `spec/${d}/README.md`))
  const errors = [...r.text('spec/conventions.md').matchAll(/^\|\s*[^|]+\|\s*`(FINKORE_[A-Z0-9_]+)`\s*\|/gm)].map(x => x[1])
  unique(errors, x => x, 'portable error catalog')
  const manifest = r.json('conformance/manifest.json'), files = manifest.suites.flatMap(s => s.vectorFiles.map(p => `conformance/${p.replace(/^\.\//, '')}`))
  unique(files, x => x, 'manifest vector files')
  const vectors = files.flatMap(p => r.json(p).vectors)
  unique(vectors, x => x.id, 'manifest vector identities')
  r.json(`conformance/${manifest.vectorSchema.replace(/^\.\//, '')}`)
  const validation = validateConformance(resolve(root, 'conformance/manifest.json'), root)
  assert(validation.vectorCount === vectors.length, 'Conformance validator/count disagreement')
  const traced = validateTraceability(root), agentic = validateAgenticConsistency(root)
  const mapping = r.text('conformance/traceability.md').split('## Requirement mapping\n')[1]?.split('\n## ')[0]
  assert(mapping, 'Missing requirement traceability mapping')
  const rows = [...mapping.matchAll(/^\| ([A-Z][A-Z0-9-]+-\d{3}) \| ([^|]+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$/gm)]
  const coverage = distribution(rows, x => x[4].trim(), COVERAGE, 'requirement coverage')
  assert(rows.length === requirements.size && requirements.size === traced.requirementCount, 'Traceability/specification count disagreement')
  const operations = agenticOperationIds(r.text('agentic/operations.md')), labels = new Set(vectors.map(v => v.operation))
  assert(operations.size === agentic.operationCount, 'Canonical operation count disagreement')
  for (const path of r.files('agentic').filter(p => p.endsWith('.md'))) r.bytes(path)
  r.bytes('conformance/operations.md'); r.bytes('conformance/conventions.md'); r.bytes('conformance/consumer-guide.md')
  validateRepositoryArchitecture(root); r.json('package.json'); r.json('package-lock.json')
  return {
    core: { principles: core.principles.length, foundation_rules: core.rules.length },
    spec: { domains: domains.length, requirements: requirements.size, artifacts: specFiles.length, portable_errors: errors.length },
    conformance: { suites: manifest.suites.length, vector_files: files.length, vectors: vectors.length, requirement_coverage: coverage, coverage_ratio: ratio(coverage.COVERED, requirements.size), manifest_operation_labels: labels.size, local_labels: [...labels].filter(x => !operations.has(x)).length },
    agentic: { canonical_operations: operations.size, error_references: agentic.portableErrorReferenceCount },
    implementations: { maintained: 0 }, coreVersion: core.version,
    requirementIds: new Set([...requirements.keys(), ...core.rules.map(x => x.id)]),
  }
}

export function collectMetrics(root = ROOT) {
  const r = reader(root)
  const code = loadEvidence(root)
  for (const path of Object.keys(code.inputs)) r.bytes(path)
  for (const path of r.files('experts/code-evidence/schemas')) {
    assert(sha256(r.bytes(path)) === sha256(readFileSync(resolve(ROOT, path))), `Code source schema differs at ${path}; use the matching validator checkout`)
  }
  const { requirementIds, ...contract } = contractSources(root, r)
  const result = { code: codeValues(code.catalog, code.rules, code.trace), research: researchSources(root, r, requirementIds), ...humanSources(root, r), ...contract }
  validateHumanCuration(root, r)
  for (const path of [
    'docs/tools/metrics.js', 'docs/tools/learn-evidence.js', 'docs/tools/code-evidence-publication.js',
    'docs/tools/build-learn-coredoc.js', 'docs/tools/build-learn-pages.js', 'docs/tools/learn-portal-pages.js', 'docs/tools/build-learn-assets.js',
    'docs/tools/learn-specifications.js', 'docs/tools/validate-conformance.js', 'docs/tools/check-traceability.js',
    'docs/tools/check-agentic.js', 'docs/tools/check-architecture.js', 'experts/code-evidence/tools/evidence.js',
    'experts/research/tools/consolidate_research.py',
    'experts/legacy/tools/build_legacy_traceability.py', 'experts/reviews/tools/build_review_traceability.py',
    'experts/tools/expert_common.py',
  ]) {
    const bytes = r.bytes(path)
    assert(sha256(bytes) === sha256(readFileSync(resolve(ROOT, path))), `Calculation implementation differs at ${path}; use the matching tool checkout`)
  }
  return { values: result, reader: r }
}

const MARKERS = ['<!-- BEGIN GENERATED FINKORE METRICS -->', '<!-- END GENERATED FINKORE METRICS -->']
const field = (object, path) => path.split('.').reduce((v, k) => v && Object.hasOwn(v, k) ? v[k] : undefined, object)
const link = (from, to) => relative(dirname(from), to).split('\\').join('/')
const slug = id => id.replaceAll('.', '-').replaceAll('_', '-')
const number = value => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

export function replaceSection(markdown, content, label) {
  const start = markdown.indexOf(MARKERS[0]), end = markdown.indexOf(MARKERS[1])
  assert(start >= 0 && end > start && markdown.lastIndexOf(MARKERS[0]) === start && markdown.lastIndexOf(MARKERS[1]) === end, `${label}: missing, duplicate or reversed metrics boundaries`)
  assert((start === 0 || markdown[start - 1] === '\n') && markdown[start + MARKERS[0].length] === '\n' && markdown[end - 1] === '\n', `${label}: metrics markers must occupy separate lines`)
  return markdown.slice(0, start + MARKERS[0].length) + '\n' + content.trim() + '\n' + markdown.slice(end)
}

function validateRegistry(root, r) {
  const registry = r.json(`${METRICS_DIR}/metric-registry.json`)
  r.validate(`${METRICS_DIR}/metric-registry.schema.json`, registry, 'metric registry')
  unique(registry.collections, x => x.id, 'metric source collections')
  const ids = unique(registry.metrics, x => x.id, 'metric definitions')
  const collections = new Set(registry.collections.map(c => c.id))
  for (const c of registry.collections) for (const source of c.sources) {
    const target = contained(root, source.path)
    if (statSync(target).isFile()) r.bytes(source.path)
  }
  for (const def of registry.metrics) {
    assert(collections.has(def.collection), `${def.id}: unknown source collection`)
    const type = CALCULATION_TYPES[def.selector]
    assert(type && ['unit', 'kind', 'availability'].every(k => def[k] === type[k]), `${def.id}: calculation unit, kind or availability mismatch`)
    assert(def.kind !== 'ratio' || def.denominator, `${def.id}: ratio lacks a denominator definition`)
    assert(def.kind === 'ratio' || def.denominator === null, `${def.id}: denominator on a non-ratio metric`)
    if (def.kind === 'ratio') {
      const inputs = RATIO_INPUTS[def.selector]
      assert(inputs && def.denominator.numerator === inputs.numerator && def.denominator.denominator === inputs.denominator,
        `${def.id}: numerator or denominator selector does not match the calculation`)
    }
    assert(/^\d+\.\d+\.\d+$/.test(def.version), `${def.id}: invalid definition version`)
    assert(def.id === def.selector, `${def.id}: selector must preserve canonical calculation identity`)
  }
  unique(registry.readme_sections, x => x.path, 'README generation targets')
  for (const section of registry.readme_sections) for (const id of section.metric_ids) {
    const def = registry.metrics.find(m => m.id === id)
    assert(ids.has(id) && PUBLIC.has(def.publication) && ['implemented', 'validated', 'publicly_available'].includes(def.lifecycle), `${section.path}: selected metric ${id} is not eligible for public output`)
  }
  return registry
}

export function definitionHash(def) {
  const keys = ['id', 'version', 'collection', 'selector', 'unit', 'kind', 'definition', 'inclusion', 'exclusion', 'deduplication', 'scope', 'filters', 'aggregation', 'denominator']
  return sha256(serialize(Object.fromEntries(keys.map(k => [k, def[k]]))))
}

export function validatePublicManifest(manifest, registry, r) {
  r.validate(`${METRICS_DIR}/public-metrics.schema.json`, manifest, 'public metrics manifest')
  unique(manifest.metrics, x => x.id, 'public metrics')
  unique(manifest.source_baseline.inputs, x => x.path, 'source baseline inputs')
  assert(manifest.source_baseline.digest === sha256(serialize(manifest.source_baseline.inputs)), 'Source baseline fingerprint disagreement')
  const eligible = registry.metrics.filter(d => PUBLIC.has(d.publication) && ['implemented', 'validated', 'publicly_available'].includes(d.lifecycle))
  assert(manifest.metrics.length === eligible.length, 'Public metric selection mismatch')
  for (const m of manifest.metrics) {
    const def = eligible.find(d => d.id === m.id)
    assert(def && m.unit === def.unit && m.kind === def.kind && m.definition_hash === definitionHash(def), `${m.id}: definition/unit/visibility mismatch`)
    if (['available', 'historical'].includes(m.availability)) {
      if (m.kind === 'ratio') {
        assert(serialize(m.value) === serialize(ratio(m.value.numerator, m.value.denominator)), `${m.id}: inconsistent ratio`)
        assert(m.value.denominator > 0, `${m.id}: zero denominator must be not_applicable`)
      } else if (m.kind === 'distribution') assert(m.value && Object.values(m.value).every(v => Number.isSafeInteger(v) && v >= 0), `${m.id}: invalid distribution`)
      else assert(Number.isSafeInteger(m.value) && m.value >= 0, `${m.id}: invalid count`)
    } else if (m.kind === 'ratio' && m.availability === 'not_applicable') {
      assert(m.value.denominator === 0 && m.value.numerator === 0 && m.value.percent === null, `${m.id}: invalid empty-inventory ratio`)
    } else assert(m.value === null, `${m.id}: unavailable value must be null`)
  }
}

function display(metric) {
  if (metric.value === null) return `Unavailable (${metric.availability})`
  if (metric.kind === 'ratio') return `${number(metric.value.numerator)} / ${number(metric.value.denominator)} (${metric.value.percent === null ? 'not applicable' : metric.value.percent.toFixed(2) + '%'})`
  if (metric.kind === 'distribution') return Object.entries(metric.value).map(([k, v]) => `${k}: ${number(v)}`).join('; ')
  return number(metric.value)
}

function renderReadme(section, manifest) {
  const metrics = section.metric_ids.map(id => manifest.metrics.find(m => m.id === id))
  const definitions = link(section.path, `${METRICS_DIR}/metric-definitions.md`)
  const label = m => `[${m.label}](${definitions}#${slug(m.id)})`
  const head = `Source snapshot \`${manifest.source_baseline.digest.slice(0, 12)}\` (content fingerprint; no financial execution).`
  let body
  if (section.style === 'headline') body = metrics.map(m => `**${display(m)}** ${label(m).replace(m.label, m.label.toLowerCase())}`).join(' · ') + '.'
  else body = metrics.map(m => `- **${display(m)}** — ${label(m)}.`).join('\n')
  return `${head}\n\n${body}\n\n[Definitions and interpretation](${link(section.path, `${METRICS_DIR}/README.md`)}) · [Public data](${link(section.path, MANIFEST)}).\nThese units are separate: recorded activity and published cases do not establish\nindependence, financial correctness, completed audits or implementation conformance.`
}

function renderAudit(manifest, registry) {
  const path = `${METRICS_DIR}/metric-definitions.md`
  const lines = ['# Metric definitions and public audit', '', '<!-- Generated by docs/tools/metrics.js. Edit the registry and canonical sources. -->', '',
    `Definitions ${manifest.definition_version}; source snapshot \`${manifest.source_baseline.digest}\`.`, '',
    'Values are derived repository metadata. Availability, technical validation and maintainer approval are separate.',
    'See [transparency and reproduction](README.md) and [the exact registry](metric-registry.json).', '']
  for (const m of manifest.metrics) {
    lines.push(`<a id="${slug(m.id)}"></a>`, `## ${m.label}`, '',
      `**${m.id}** — ${display(m)}; unit: \`${m.unit}\`; availability: \`${m.availability}\`.`, '',
      `${m.definition} Counting identity: ${m.deduplication}`, '',
      `Include: ${m.inclusion} Exclude: ${m.exclusion} Filter: ${m.filters}`, '',
      `Scope: ${m.scope} Category: \`${m.category}\`; calculation: \`${m.kind}\`.`, '',
      `Publication: \`${m.publication}\`. Presentation: public manifest, this audit${registry.readme_sections.filter(s => s.metric_ids.includes(m.id)).map(s => `, [${s.path}](${link(path, s.path)})`).join('')}.`, '',
      ...(m.denominator ? [`Denominator: ${m.denominator.eligibility}`, ''] : []),
      `Sources: ${m.sources.map(s => `[${s.path}](${link(path, s.path)}) (${s.locator})`).join('; ')}.`, '',
      `Limits: ${m.limitations.join(' ')} ${m.unsupported_interpretations.join(' ')}`, '',
      `Review: calculation validated by the metrics checks; institutional status: \`${m.approval_status}\`. Definition version: ${m.version}.`, '')
  }
  return lines.join('\n')
}

function historyEntries(root, r, { newId } = {}) {
  if (!existsSync(resolve(root, HISTORY))) return []
  const files = readdirSync(contained(root, HISTORY)).sort()
  const indexPath = `${HISTORY}/index.json`
  const registered = existsSync(resolve(root, indexPath)) ? JSON.parse(readFileSync(contained(root, indexPath), 'utf8')) : { schema_version: '0.1.0', snapshots: [] }
  assert(registered.schema_version === '0.1.0' && Array.isArray(registered.snapshots), 'Invalid metrics history index')
  unique(registered.snapshots, x => x.id, 'registered history snapshots')
  const entries = []
  for (const name of files) {
    if (name === 'index.json') continue
    assert(/^[a-z0-9][a-z0-9-]{0,63}\.json$/.test(name), 'Unexpected metrics history artifact')
    const path = `${HISTORY}/${name}`, raw = readFileSync(contained(root, path), 'utf8'), snapshot = JSON.parse(raw)
    r.validate(`${METRICS_DIR}/snapshot.schema.json`, snapshot, `metrics snapshot ${name}`)
    assert(snapshot.id + '.json' === name, 'Snapshot identity/path mismatch')
    assert(snapshot.source_baseline.digest === sha256(serialize(snapshot.source_baseline.inputs)), 'Snapshot source fingerprint mismatch')
    unique(snapshot.metrics, x => x.id, 'snapshot metrics')
    const digest = sha256(raw), previous = registered.snapshots.find(s => s.id === snapshot.id)
    if (previous) assert(previous.sha256 === digest, `Historical snapshot changed: ${snapshot.id}; ordinary regeneration cannot approve a rewrite`)
    else assert(newId === snapshot.id, `Unregistered historical snapshot: ${snapshot.id}; use the explicit snapshot command`)
    entries.push({ id: snapshot.id, date: snapshot.date, kind: snapshot.kind, path: name, definition_version: snapshot.definition_version, source_fingerprint: snapshot.source_baseline.digest, sha256: digest })
  }
  assert(registered.snapshots.every(s => entries.some(e => e.id === s.id)), 'Registered historical snapshot is missing; do not silently discard history')
  unique(entries, x => x.id, 'metrics history')
  return entries.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : 1)
}

export function prepareMetrics(root = ROOT, { newSnapshotId } = {}) {
  const { values, reader: r } = collectMetrics(root)
  const registry = validateRegistry(root, r)
  // Schema bytes affect validation semantics and are included before fingerprinting.
  for (const path of [`${METRICS_DIR}/public-metrics.schema.json`, `${METRICS_DIR}/snapshot.schema.json`]) r.bytes(path)
  const versions = { code: r.json('experts/code-evidence/repositories.json').schema_version, research: r.json('experts/research/allPublications.json').schema_version, legacy: r.json('experts/legacy/traceability.json').schema_version, reviews: r.json('experts/reviews/traceability.json').schema_version, conformance_manifest: r.json('conformance/manifest.json').finkoreConformance }
  const metrics = registry.metrics.filter(d => PUBLIC.has(d.publication) && ['implemented', 'validated', 'publicly_available'].includes(d.lifecycle)).map(def => {
    const { selector, ...record } = def
    const value = ['available', 'historical'].includes(def.availability) ? field(values, selector) : null
    assert(value !== undefined, `${def.id}: unsupported calculation selector`)
    if (def.kind === 'ratio' && def.availability === 'available') {
      const expected = ratio(field(values, def.denominator.numerator), field(values, def.denominator.denominator))
      assert(serialize(value) === serialize(expected), `${def.id}: ratio definition and calculation disagree`)
    }
    return { ...record, lifecycle: 'validated', value, availability: def.kind === 'ratio' && value?.denominator === 0 ? 'not_applicable' : def.availability, definition_hash: definitionHash(def), sources: registry.collections.find(c => c.id === def.collection).sources }
  }).sort((a, b) => a.id < b.id ? -1 : 1)
  const inputs = [...r.inputs].sort(([a], [b]) => a < b ? -1 : 1).map(([path, sha256]) => ({ path, sha256 }))
  const manifest = { schema_version: registry.schema_version, definition_version: registry.definition_version, repository: registry.repository, contract_version: values.coreVersion, generation_status: 'complete', source_baseline: { algorithm: 'sha256', digest: sha256(serialize(inputs)), inputs }, collection_versions: versions, history_index: 'metrics-history/index.json', definitions_url: `${registry.repository}/blob/main/${METRICS_DIR}/metric-definitions.md`, metrics }
  validatePublicManifest(manifest, registry, r)
  const outputs = new Map([[MANIFEST, serialize(manifest)], [`${METRICS_DIR}/metric-definitions.md`, renderAudit(manifest, registry)]])
  for (const section of registry.readme_sections) {
    const text = readFileSync(contained(root, section.path), 'utf8')
    outputs.set(section.path, replaceSection(text, renderReadme(section, manifest), section.path))
  }
  outputs.set(`${HISTORY}/index.json`, serialize({ schema_version: '0.1.0', snapshots: historyEntries(root, r, { newId: newSnapshotId }) }))
  return { manifest, registry, outputs, inputs }
}

export function applyOutputs(root, outputs, { check = true } = {}) {
  const stale = []
  for (const [path, text] of outputs) {
    const target = contained(root, path, { missing: true })
    if (!existsSync(target) || readFileSync(target, 'utf8') !== text) stale.push(path)
  }
  if (check) {
    let detail = ''
    if (stale.includes(MANIFEST) && existsSync(resolve(root, MANIFEST))) {
      try {
        const actual = JSON.parse(readFileSync(contained(root, MANIFEST), 'utf8')), expected = JSON.parse(outputs.get(MANIFEST))
        const ids = [...new Set([...actual.metrics, ...expected.metrics].map(m => m.id))].filter(id => serialize(actual.metrics.find(m => m.id === id)) !== serialize(expected.metrics.find(m => m.id === id)))
        detail = ids.length ? ` Affected metrics: ${ids.slice(0, 8).join(', ')}${ids.length > 8 ? ', …' : ''}.` : ' Source baseline or manifest metadata changed.'
      } catch { detail = ' Existing public manifest is malformed.' }
    }
    assert(stale.length === 0, `Metrics outputs are stale: ${stale.join(', ')}.${detail} Run npm run metrics:build, regenerate affected Learn readers, and review the diff.`)
    return []
  }
  for (const path of stale) {
    const target = contained(root, path, { missing: true })
    mkdirSync(dirname(target), { recursive: true })
    const temporary = target + '.metrics-tmp'
    assert(!existsSync(temporary), `Refusing existing metrics temporary file: ${path}`)
    try { writeFileSync(temporary, outputs.get(path), { flag: 'wx' }); renameSync(temporary, target) } finally { rmSync(temporary, { force: true }) }
  }
  return stale
}

export function runMetrics(root = ROOT, { check = true } = {}) {
  const prepared = prepareMetrics(root)
  for (const { path, sha256: digest } of prepared.inputs) assert(sha256(readFileSync(contained(root, path))) === digest, `Metrics input changed during generation: ${path}`)
  return { manifest: prepared.manifest, changed: applyOutputs(root, prepared.outputs, { check }) }
}

export function createSnapshot(root, { id, date, kind, revision, note }) {
  assert(/^[a-z0-9][a-z0-9-]{0,63}$/.test(id), 'Invalid snapshot identity')
  assert(/^\d{4}-\d{2}-\d{2}$/.test(date) && new Date(date + 'T00:00:00Z').toISOString().slice(0, 10) === date, 'Invalid snapshot date')
  assert(['contemporaneous', 'reconstructed'].includes(kind) && /^[0-9a-f]{40}$/.test(revision) && typeof note === 'string' && note.trim(), 'Snapshot needs explicit kind, revision context and limitations note')
  const actual = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim()
  assert(actual === revision, 'Snapshot revision context must match the source checkout; never invent historical values')
  const prepared = prepareMetrics(root, { newSnapshotId: id }), { manifest } = prepared
  applyOutputs(root, new Map([...prepared.outputs].filter(([path]) => path !== `${HISTORY}/index.json`)))
  for (const { path, sha256: digest } of prepared.inputs) assert(sha256(readFileSync(contained(root, path))) === digest, `Snapshot input changed during calculation: ${path}`)
  if (kind === 'contemporaneous') assert(date === new Date().toISOString().slice(0, 10), 'A contemporaneous snapshot must use the actual UTC creation day; use a verified reconstruction for historical dates')
  else {
    const commitDate = execFileSync('git', ['show', '-s', '--format=%cs', revision], { cwd: root, encoding: 'utf8' }).trim()
    assert(date === commitDate, 'Reconstructed snapshot date must identify the source commit date')
    for (const input of manifest.source_baseline.inputs.filter(x => /^(?:experts|spec|conformance|agentic|docs\/coreDoc)\//.test(x.path))) {
      const original = execFileSync('git', ['show', `${revision}:${input.path}`], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] })
      assert(sha256(original) === input.sha256, `Historical source differs from checkout commit: ${input.path}`)
    }
  }
  const snapshot = { schema_version: '0.1.0', id, date, kind, repository_revision_context: revision, revision_scope: 'Source checkout context; content hashes identify inputs, not the future commit containing this snapshot.', source_baseline: manifest.source_baseline, definition_version: manifest.definition_version, contract_version: manifest.contract_version, note, metrics: manifest.metrics.map(m => Object.fromEntries(['id', 'version', 'definition_hash', 'unit', 'availability', 'value'].map(k => [k, m[k]]))) }
  const r = reader(root); r.validate(`${METRICS_DIR}/snapshot.schema.json`, snapshot, 'snapshot')
  const path = `${HISTORY}/${id}.json`, target = contained(root, path, { missing: true }), text = serialize(snapshot)
  if (existsSync(target)) assert(readFileSync(target, 'utf8') === text, 'Existing snapshot is immutable; choose a new snapshot identity')
  else applyOutputs(root, new Map([[path, text]]), { check: false })
  applyOutputs(root, new Map([[`${HISTORY}/index.json`, serialize({ schema_version: '0.1.0', snapshots: historyEntries(root, r, { newId: id }) })]]), { check: false })
  return snapshot
}

export function compareSnapshots(before, after) {
  return [...new Set([...before.metrics, ...after.metrics].map(m => m.id))].sort().map(id => {
    const m = after.metrics.find(x => x.id === id), previous = before.metrics.find(x => x.id === id)
    const comparable = previous && m && previous.definition_hash === m.definition_hash && previous.unit === m.unit && previous.availability === m.availability && ['available', 'historical'].includes(m.availability)
    const ratioValues = comparable && m.value && previous.value && typeof m.value === 'object' && Object.hasOwn(m.value, 'denominator') && Object.hasOwn(previous.value, 'denominator')
    return { id, comparable: Boolean(comparable), delta: comparable && typeof previous.value === 'number' && typeof m.value === 'number' ? m.value - previous.value : null,
      numerator_delta: ratioValues ? m.value.numerator - previous.value.numerator : null,
      denominator_delta: ratioValues ? m.value.denominator - previous.value.denominator : null,
      before: previous?.value ?? null, after: m?.value ?? null,
      interpretation: comparable ? 'Describe inventory, classification, correction and scope changes before interpreting a delta as progress. A larger denominator may lower a percentage without loss of completed work.' : 'Unavailable or changed definition/unit/status: do not infer a growth rate.' }
  })
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const args = process.argv.slice(2), options = {}, flags = new Set()
    for (let i = 0; i < args.length; i++) {
      const arg = args[i]
      if (['--write', '--check'].includes(arg)) flags.add(arg)
      else if (['--repo-root', '--snapshot', '--date', '--kind', '--revision', '--note', '--compare', '--with'].includes(arg)) {
        assert(args[i + 1] && !args[i + 1].startsWith('--') && !Object.hasOwn(options, arg), `Missing or repeated argument: ${arg}`); options[arg] = args[++i]
      } else throw new Error(`Unknown metrics argument: ${arg}`)
    }
    assert(!(flags.has('--write') && flags.has('--check')), 'Choose --write or --check')
    const root = options['--repo-root'] ? realpathSync(options['--repo-root']) : ROOT
    if (options['--compare']) {
      assert(options['--with'] && !flags.size && !options['--snapshot'], 'Comparison needs --compare FILE --with FILE only')
      const r = reader(root), first = r.json(options['--compare']), second = r.json(options['--with'])
      const entries = historyEntries(root, r)
      assert([options['--compare'], options['--with']].every(path => entries.some(e => path === `${HISTORY}/${e.path}`)), 'Compare only registered, integrity-checked snapshots')
      r.validate(`${METRICS_DIR}/snapshot.schema.json`, first, 'before snapshot'); r.validate(`${METRICS_DIR}/snapshot.schema.json`, second, 'after snapshot')
      console.log(serialize(compareSnapshots(first, second)).trimEnd())
    } else if (options['--snapshot']) {
      assert(!flags.size, 'Snapshot creation is separate from generation/check mode')
      const snapshot = createSnapshot(root, { id: options['--snapshot'], date: options['--date'], kind: options['--kind'], revision: options['--revision'], note: options['--note'] })
      console.log(`Metrics snapshot recorded: ${snapshot.id}; ${snapshot.kind}. No financial behavior was executed.`)
    } else {
      assert(Object.keys(options).every(k => k === '--repo-root'), 'Snapshot/comparison options need their corresponding command')
      const result = runMetrics(root, { check: !flags.has('--write') })
      console.log(`Metrics ${flags.has('--write') ? 'generated' : 'checked'}: ${result.manifest.metrics.length} public indicators; source ${result.manifest.source_baseline.digest.slice(0, 12)}. No financial behavior was executed.`)
      if (result.changed.length) console.log(`Updated: ${result.changed.join(', ')}`)
    }
  } catch (error) { console.error(`Metrics failed: ${error.message}`); process.exitCode = 1 }
}

// SPDX-License-Identifier: MPL-2.0
// Exercises metadata integrity in controlled fixtures; no financial behavior runs.
import test from 'node:test'
import assert from 'node:assert/strict'
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { execFileSync, spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import {
  codeValues, researchValues, distribution, ratio, classifyExecution, replaceSection,
  definitionHash, serialize, sha256, prepareMetrics, runMetrics, createSnapshot,
  compareSnapshots, contained, METRICS_DIR, MANIFEST, HISTORY,
} from '../../../tools/metrics.js'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..')
const read = (root, path) => readFileSync(join(root, path), 'utf8')
const json = (root, path) => JSON.parse(read(root, path))
const put = (root, path, value) => { mkdirSync(dirname(join(root, path)), { recursive: true }); writeFileSync(join(root, path), typeof value === 'string' ? value : serialize(value)) }
const originalTasks = () => ({ findings: [], reviews: [], evidence: [], generation_id: 'g' })
const source = id => ({ sha256: id, snapshot: 'fixture' })
function codeFixture() {
  return {
    catalog: { libraries: [{ id: 'p', repository: 'owner/project', editions: [
      { id: 'e1', commit_sha: 'a', reading_status: 'complete' }, { id: 'e2', commit_sha: 'b', reading_status: 'partial' },
    ] }] },
    rules: [{ id: 'family', scope: 'candidate_rule', evidence: [{ id: 'finding', qualification: 'alternative_policy', functions: [{ id: 'helper-1' }, { id: 'helper-2' }] }] }],
    trace: { records: [{ id: 'comparison', finding_id: 'finding', disposition: 'mapped', bindings: [{ target: 'x' }] }], publications: { sources: [{ id: 'finding' }] } },
  }
}
const code = f => codeValues(f.catalog, f.rules, f.trace)
function researchFixture() {
  return {
    publications: { generation_id: 'g', total: 2, publications: [{ work_id: 'one', title: 'Same title' }, { work_id: 'two', title: 'Same title' }] },
    seen: { generation_id: 'g', total: 2, works: [{ work_id: 'one', status: { best_reported_reading_extent: 'partial_text' } }, { work_id: 'two', status: { best_reported_reading_extent: 'inaccessible' } }] },
    findings: { ...originalTasks(), findings: [{ origin_id: 'session/FND-1', is_current: true, source: source('a'), work_ids: ['one'] }], reviews: [
      { id: 'REV-1', source: source('old'), work_ids: ['one'], is_current: false, readiness: 'needs_more_evidence' },
      { id: 'REV-1', source: source('new'), work_ids: ['one'], is_current: true, readiness: 'evidence_ready' },
    ] },
  }
}
const research = f => researchValues(f.publications, f.seen, f.findings)

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'finkore-metrics-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, encoding: 'utf8' }).split('\0').filter(Boolean)
  const wanted = tracked.filter(p => /^(?:experts|spec|conformance|agentic|docs|learn)\//.test(p) || ['README.md', 'AGENTS.md', 'package.json', 'package-lock.json'].includes(p))
  wanted.push('docs/tools/metrics.js', 'docs/tools/learn-portal-pages.js', ...readdirSync(join(ROOT, METRICS_DIR)).filter(n => n.endsWith('.json')).map(n => `${METRICS_DIR}/${n}`))
  for (const p of new Set(wanted)) {
    if (!existsSync(join(ROOT, p))) continue
    mkdirSync(dirname(join(root, p)), { recursive: true }); copyFileSync(join(ROOT, p), join(root, p))
  }
  // Negative-write tests start with no generated manifest, even when the real
  // repository now tracks its public output. Other fixtures retain canonical inputs.
  rmSync(join(root, MANIFEST), { force: true })
  return root
}
const mutateRegistry = (root, fn) => { const d = json(root, `${METRICS_DIR}/metric-registry.json`); fn(d); put(root, `${METRICS_DIR}/metric-registry.json`, d) }

test('projects, editions, functions and publication selections remain different units', () => {
  const v = code(codeFixture())
  assert.equal(v.projects, 1); assert.equal(v.editions, 2); assert.equal(v.observations, 1)
  assert.equal(v.comparisons, 1); assert.equal(v.selected_comparisons, 1)
  assert.deepEqual(v.scoped_reading_ratio, { numerator: 1, denominator: 2, percent: 50 })
})

test('empty source inventories produce actual zero counts and no invented completion percentage', () => {
  const v = codeValues({ libraries: [] }, [], { records: [], publications: { sources: [] } })
  assert.equal(v.observations, 0); assert.equal(v.projects, 0)
  assert.deepEqual(v.scoped_reading_ratio, { numerator: 0, denominator: 0, percent: null })
})

test('duplicate identities and dangling references cannot inflate code totals', () => {
  for (const change of [
    f => f.catalog.libraries.push(f.catalog.libraries[0]),
    f => f.catalog.libraries[0].editions.push(f.catalog.libraries[0].editions[0]),
    f => f.catalog.libraries[0].editions.push({ ...f.catalog.libraries[0].editions[0], id: 'e3' }),
    f => f.rules[0].evidence.push(f.rules[0].evidence[0]),
    f => f.trace.records.push(f.trace.records[0]),
    f => f.trace.publications.sources.push(f.trace.publications.sources[0]),
    f => { f.trace.records[0].finding_id = 'absent' },
  ]) { const f = codeFixture(); change(f); assert.throws(() => code(f), /duplicate|missing/i) }
})

test('unknown reading and qualification statuses fail instead of silently dropping records', () => {
  const a = codeFixture(); a.catalog.libraries[0].editions[0].reading_status = 'validated_financially'
  assert.throws(() => code(a), /unknown status/)
  const b = codeFixture(); b.rules[0].evidence[0].qualification = 'certified'
  assert.throws(() => code(b), /unknown status/)
  assert.deepEqual(distribution([], x => x, ['unknown'], 'empty'), { unknown: 0 })
})

test('research counts canonical works and current considerations without fuzzy title deduplication', () => {
  const v = research(researchFixture())
  assert.equal(v.publications, 2); assert.equal(v.current_considerations, 1)
  assert.equal(v.stored_review_versions, 2); assert.equal(v.source_text_seen, 1)
  assert.equal(v.full_text, 0); assert.equal(v.inaccessible, 1)
})

test('research rejects conflicting current versions, duplicate works and mixed catalog generations', () => {
  for (const change of [
    f => { f.findings.reviews[0].is_current = true },
    f => f.findings.reviews.push(f.findings.reviews[0]),
    f => f.publications.publications.push(f.publications.publications[0]),
    f => { f.seen.generation_id = 'other' },
    f => { f.findings.reviews[0].work_ids = ['absent'] },
  ]) { const f = researchFixture(); change(f); assert.throws(() => research(f), /duplicate|disagree|different|unknown/i) }
})

test('ratios preserve eligibility, reject invalid denominators and format record percentages explicitly', () => {
  assert.deepEqual(ratio(1, 3), { numerator: 1, denominator: 3, percent: 33.33 })
  assert.equal(ratio(1, 4).percent, 25)
  assert.equal(ratio(1, 32).percent, 3.13)
  assert.equal(ratio(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER).percent, 100)
  for (const pair of [[-1, 3], [4, 3], [1, 0], [1, 1.2], [NaN, 3]]) assert.throws(() => ratio(...pair), /Invalid ratio/)
})

test('missing, incomplete, failed and different-source execution receipts never become current passes or zero', () => {
  const receipt = { source_fingerprint: 'a'.repeat(64), repository_revision: 'c'.repeat(40), implementation: 'fixture implementation', implementation_version: 'fixture version', scope: 'Synthetic metadata only', suite: 'fixture suite', environment: 'synthetic metadata only', executed_on: '2026-11-25', result_source: 'fixture receipt', tool_version: '1', status: 'complete', passed: 0, failed: 1, skipped: 2 }
  assert.deepEqual(classifyExecution(null, receipt.source_fingerprint), { availability: 'not_executed', value: null })
  assert.equal(classifyExecution(receipt, receipt.source_fingerprint).availability, 'available')
  assert.equal(classifyExecution(receipt, 'b'.repeat(64)).availability, 'stale')
  assert.equal(classifyExecution(receipt, receipt.source_fingerprint, { revision: 'd'.repeat(40) }).availability, 'stale')
  assert.equal(classifyExecution({ ...receipt, status: 'incomplete' }, receipt.source_fingerprint).availability, 'incomplete')
  assert.equal(classifyExecution({ ...receipt, status: 'failed' }, receipt.source_fingerprint).availability, 'failed')
  assert.throws(() => classifyExecution({ passed: 0 }, 'a'), /provenance/)
})

test('bounded README replacement preserves editorial content and rejects malformed boundaries', () => {
  const begin = '<!-- BEGIN GENERATED FINKORE METRICS -->', end = '<!-- END GENERATED FINKORE METRICS -->'
  const source = `Editorial before.\n${begin}\nold\n${end}\nEditorial after.\n`
  assert.equal(replaceSection(source, 'new', 'fixture'), source.replace('\nold\n', '\nnew\n'))
  for (const text of [source.replace(begin, ''), source + begin, source.replace(end, begin), source.replace(begin, 'inline ' + begin)]) assert.throws(() => replaceSection(text, 'new', 'fixture'), /boundar|markers/)
})

test('definition display changes preserve comparability; counting semantics changes do not', () => {
  const def = json(ROOT, `${METRICS_DIR}/metric-registry.json`).metrics.find(m => m.id === 'code.observations')
  assert.equal(definitionHash(def), definitionHash({ ...def, label: 'A clearer label' }))
  assert.notEqual(definitionHash(def), definitionHash({ ...def, inclusion: 'Only selected observations.' }))
})

test('snapshot comparison preserves missing values, removed metrics and denominator growth', () => {
  const metric = { id: 'reading', version: '1', definition_hash: 'x', unit: 'ratio', availability: 'available', value: ratio(1, 2) }
  const first = { metrics: [metric, { ...metric, id: 'removed', value: 0 }] }
  const second = { metrics: [{ ...metric, value: ratio(1, 3) }, { ...metric, id: 'unknown', value: null, availability: 'unavailable' }] }
  const result = compareSnapshots(first, second)
  assert.equal(result.find(m => m.id === 'reading').denominator_delta, 1)
  assert.equal(result.find(m => m.id === 'reading').numerator_delta, 0)
  assert.equal(result.find(m => m.id === 'removed').before, 0)
  assert.equal(result.find(m => m.id === 'removed').after, null)
  assert.equal(result.find(m => m.id === 'unknown').comparable, false)
  assert.equal(compareSnapshots({ metrics: [metric] }, { metrics: [{ ...metric, definition_hash: 'changed' }] })[0].comparable, false)
})

test('complete generation is deterministic, excludes experimental data and is read-only in check mode', t => {
  const root = fixture(t)
  const result = runMetrics(root, { check: false }), bytes = read(root, MANIFEST)
  assert.equal(result.manifest.metrics.some(m => m.id === 'institutional.github_popularity'), false)
  const m = id => result.manifest.metrics.find(m => m.id === id)
  assert.equal(m('implementations.maintained').value, 0)
  assert.equal(m('reviews.completed_consultations').value, null)
  assert.equal(m('execution.current_financial_cases').availability, 'not_executed')
  assert.equal(m('code.execution_summaries').availability, 'historical')
  assert.deepEqual(runMetrics(root, { check: false }).changed, [])
  runMetrics(root); assert.equal(read(root, MANIFEST), bytes)
  const damaged = JSON.parse(bytes); damaged.metrics[0].value = 999999; put(root, MANIFEST, damaged)
  assert.throws(() => runMetrics(root), /stale/)
  assert.equal(json(root, MANIFEST).metrics[0].value, 999999)
})

test('a bad marker prevents all generated writes, rather than publishing a partial source calculation', t => {
  const root = fixture(t), before = read(root, 'README.md')
  put(root, 'experts/research/README.md', read(root, 'experts/research/README.md').replace('<!-- END GENERATED FINKORE METRICS -->', ''))
  assert.throws(() => runMetrics(root, { check: false }), /boundaries/)
  assert.equal(existsSync(join(root, MANIFEST)), false)
  assert.equal(read(root, 'README.md'), before)
})

test('registry integrity rejects duplicate IDs, wrong units, unknown metadata and invalid denominator definitions', t => {
  const root = fixture(t), original = read(root, `${METRICS_DIR}/metric-registry.json`)
  const repositoriesPath = 'experts/code-evidence/repositories.json'
  const repositories = json(root, repositoriesPath)
  // Completed readings and registered editions must have equal values in this fixture.
  for (const project of repositories.libraries) {
    for (const edition of project.editions) edition.reading_status = 'complete'
  }
  put(root, repositoriesPath, repositories)
  for (const change of [
    d => d.metrics.push(d.metrics[0]),
    d => { d.metrics.find(m => m.id === 'code.observations').unit = 'specification_requirement' },
    d => { d.metrics[0].private_notes = 'RESTRICTED_VALUE' },
    d => { d.metrics.find(m => m.id === 'code.scoped_reading_ratio').denominator = null },
    d => { d.metrics.find(m => m.id === 'code.scoped_reading_ratio').denominator.denominator = 'code.readings_complete' },
    d => { d.metrics.find(m => m.id === 'code.scoped_reading_ratio').denominator.numerator = 'code.editions' },
  ]) {
    put(root, `${METRICS_DIR}/metric-registry.json`, original); mutateRegistry(root, change)
    assert.throws(() => prepareMetrics(root), /duplicate|unit|schema|denominator|disagree/i)
    assert.equal(existsSync(join(root, MANIFEST)), false)
  }
})

test('restricted indicators cannot leak into public JSON, documentation or a headline selection', t => {
  const root = fixture(t)
  mutateRegistry(root, d => { const m = d.metrics.find(x => x.id === 'code.qualifications'); m.publication = 'restricted'; m.description = 'RESTRICTED_VALUE' })
  const result = prepareMetrics(root)
  assert.equal(result.manifest.metrics.some(m => m.id === 'code.qualifications'), false)
  for (const output of result.outputs.values()) assert.doesNotMatch(output, /RESTRICTED_VALUE/)
  mutateRegistry(root, d => { d.metrics.find(x => x.id === 'code.observations').publication = 'restricted' })
  assert.throws(() => prepareMetrics(root), /not eligible/)
})

test('tampered research views and missing sources fail instead of using cached results or zero', t => {
  const root = fixture(t), path = 'experts/research/allSeen.json', original = read(root, path)
  const doc = JSON.parse(original); doc.works[0].status.best_reported_reading_extent = 'full_text_reviewed'; put(root, path, doc)
  assert.throws(() => prepareMetrics(root), /Research catalog source validation failed/)
  put(root, path, original); rmSync(join(root, path))
  assert.throws(() => prepareMetrics(root), /Research catalog source validation failed/)
  assert.equal(existsSync(join(root, MANIFEST)), false)
})

test('unapproved registered interview text cannot become a published interview count', t => {
  const root = fixture(t), path = 'experts/legacy/interviews/001-elaine-richardson.md'
  put(root, path, read(root, path).replace(/\*\*Status:\*\*[^\n]+/, '**Status:** Draft'))
  assert.throws(() => prepareMetrics(root), /Unapproved registered interview/)
})

test('unregistered private drafts are never discovered as metrics sources', t => {
  const root = fixture(t)
  put(root, 'experts/legacy/interviews/private-unapproved.md', 'RESTRICTED_VALUE')
  const prepared = prepareMetrics(root)
  assert.equal(prepared.manifest.metrics.find(m => m.id === 'legacy.interviews').value, json(root, 'experts/legacy/traceability.json').curation.interviews.length)
  assert.equal(prepared.inputs.some(p => p.path.includes('private-unapproved')), false)
  assert.doesNotMatch(serialize(prepared.manifest), /RESTRICTED_VALUE/)
})

test('unknown curated targets and mismatched specialist answer inventories fail validation', t => {
  const root = fixture(t), path = 'experts/reviews/traceability.json'
  const doc = json(root, path); doc.curation.reports[0].question_count++; put(root, path, doc)
  assert.throws(() => prepareMetrics(root), /Numbered report answers disagree/)
  put(root, path, read(ROOT, path))
  const researchPath = 'experts/research/traceability.json', mappings = json(root, researchPath)
  mappings.curation.mappings.find(x => x.bindings.length).bindings[0].target_id = 'MONEY-ROUNDING-999'
  put(root, researchPath, mappings)
  assert.throws(() => prepareMetrics(root), /unknown normative target/)
})

test('path traversal and external symlinks cannot supply or receive public metrics', t => {
  const root = fixture(t), outside = mkdtempSync(join(tmpdir(), 'finkore-metrics-outside-'))
  t.after(() => rmSync(outside, { recursive: true, force: true }))
  put(outside, 'secret.json', '{}')
  assert.throws(() => contained(root, '../outside'), /Invalid metrics path/)
  symlinkSync(outside, join(root, 'external'))
  assert.throws(() => contained(root, 'external/secret.json'), /escapes/)
  assert.throws(() => contained(root, 'external/new.json', { missing: true }), /escapes/)
})

test('source fingerprint is independent of repository HEAD, wall clock and generated outputs', t => {
  const root = fixture(t)
  const a = prepareMetrics(root)
  assert.equal(a.inputs.some(x => x.path === MANIFEST || x.path.startsWith(HISTORY) || x.path === 'README.md'), false)
  assert.equal(a.manifest.source_baseline.digest, sha256(serialize(a.inputs)))
  assert.equal(a.manifest.source_baseline.digest, prepareMetrics(root).manifest.source_baseline.digest)
})

test('snapshot creation is explicit, immutable and cannot backfill fabricated historical dates', t => {
  const root = fixture(t)
  execFileSync('git', ['init', '--quiet'], { cwd: root })
  execFileSync('git', ['-c', 'user.name=Metrics Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '--allow-empty', '-qm', 'Synthetic metadata fixture'], { cwd: root })
  const revision = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim()
  runMetrics(root, { check: false })
  const options = { id: 'fixture-baseline', date: new Date().toISOString().slice(0, 10), kind: 'contemporaneous', revision, note: 'Synthetic fixture, never public project data.' }
  createSnapshot(root, options); runMetrics(root)
  const path = `${HISTORY}/fixture-baseline.json`, bytes = read(root, path)
  createSnapshot(root, options); assert.equal(read(root, path), bytes)
  assert.throws(() => createSnapshot(root, { ...options, note: 'Changed' }), /immutable/)
  const tampered = JSON.parse(bytes); tampered.metrics[0].value = 999999; put(root, path, tampered)
  assert.throws(() => runMetrics(root), /Historical snapshot changed/)
  assert.throws(() => runMetrics(root, { check: false }), /Historical snapshot changed/)
  put(root, path, bytes)
  assert.throws(() => createSnapshot(root, { ...options, id: 'fake-history', date: '2000-01-01' }), /actual UTC creation day/)
  assert.throws(() => createSnapshot(root, { ...options, revision: '0'.repeat(40) }), /must match/)
  assert.throws(() => createSnapshot(root, { ...options, id: '../escape' }), /Invalid snapshot identity/)
})

test('CLI rejects conflicting modes and leaves data untouched', () => {
  const result = spawnSync(process.execPath, [join(ROOT, 'docs/tools/metrics.js'), '--write', '--check'], { encoding: 'utf8' })
  assert.equal(result.status, 1); assert.match(result.stderr, /Choose --write or --check/)
})

test('CI keeps metrics independent from Verify repository and conservatively handles changed paths', t => {
  const workflow = read(ROOT, '.github/workflows/verify.yml')
  const core = workflow.split('  verify:\n')[1].split('  metrics:\n')[0]
  assert.match(core, /run: npm run verify/); assert.doesNotMatch(core, /metrics:/)
  assert.match(workflow, /contents: read/); assert.doesNotMatch(workflow, /contents: write|secrets\.|git push/)
  const script = workflow.split('        run: |\n')[1].split('\n      - name: Set up Node.js 24')[0].split('\n').map(l => l.replace(/^          /, '')).join('\n')
  const root = mkdtempSync(join(tmpdir(), 'finkore-metrics-ci-')); t.after(() => rmSync(root, { recursive: true, force: true }))
  execFileSync('git', ['init', '--quiet'], { cwd: root })
  const commit = () => { execFileSync('git', ['add', '.'], { cwd: root }); execFileSync('git', ['-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-qm', 'Synthetic CI scope fixture'], { cwd: root }); return execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim() }
  put(root, 'unrelated.txt', 'first'); const before = commit()
  put(root, 'unrelated.txt', 'second'); commit()
  const evaluate = (event, revision) => {
    const output = join(root, 'scope-output'); put(root, 'scope-output', '')
    execFileSync('bash', ['-c', script], { cwd: root, env: { ...process.env, METRICS_EVENT: event, METRICS_BEFORE: revision, GITHUB_OUTPUT: output } })
    return read(root, 'scope-output').trim()
  }
  assert.equal(evaluate('push', before), 'required=false')
  put(root, 'README.md', 'A changed generated section'); commit()
  assert.equal(evaluate('pull_request', ''), 'required=true')
  assert.equal(evaluate('push', '0'.repeat(40)), 'required=true')
  assert.equal(evaluate('workflow_dispatch', ''), 'required=true')
})

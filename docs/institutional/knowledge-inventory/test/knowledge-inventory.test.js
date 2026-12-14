// SPDX-License-Identifier: MPL-2.0
/** Optional inventory-metadata tests; no financial behavior is defined or executed. */
import assert from 'node:assert/strict'
import { readFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import { containedPath, findAssets, sourceSnapshot, validateInventory } from '../../../tools/knowledge-inventory.js'

const root = fileURLToPath(new URL('../../../../', import.meta.url))
const data = () => JSON.parse(readFileSync(join(root, 'docs/institutional/knowledge-inventory/inventory.json'), 'utf8'))

test('current curation resolves canonical records and independent classification axes', () => {
  const d = validateInventory(root, data())
  assert.equal(d.assets.length, 27)
  assert.equal(d.assets.find(a => a.id === 'KI-ASSET-0007').classification.evidence, 'Contradicted')
  assert.equal(d.assets.find(a => a.id === 'KI-ASSET-0007').classification.publication, 'Publicly available')
})

test('an existing source file cannot hide a wrong canonical record ID', () => {
  const d = data()
  d.assets[1].sources[0].canonical_id = 'CE-FINDING-NOT-REAL'
  assert.throws(() => validateInventory(root, d), /Canonical record mismatch/)
})

test('dangling relationships and duplicate IDs are rejected', () => {
  const d = data()
  d.relationships[0].to = 'KI-ASSET-9999'
  assert.throws(() => validateInventory(root, d), /Unknown relationship endpoint/)
  d.relationships[0].to = d.assets[0].id
  d.assets[1].id = d.assets[0].id
  assert.throws(() => validateInventory(root, d), /Duplicate inventory ID/)
})

test('evidence records cannot acquire normative authority or publication readiness by classification', () => {
  const d = data()
  d.assets[1].classification.normative = 'Normative'
  assert.throws(() => validateInventory(root, d), /Normative classification lacks/)
  const e = data()
  e.editorial.find(e => e.publication_readiness === 'Hold for evidence review').publication_readiness = 'Brief ready for review'
  assert.throws(() => validateInventory(root, e), /Editorial readiness exceeds evidence/)
})

test('inferred links cannot declare a normative effect', () => {
  const d = data()
  d.relationships[0].normative_effect = 'accept_requirement'
  assert.throws(() => validateInventory(root, d), /Inventory schema/)
})

test('source paths reject traversal and symlinks escaping the repository', t => {
  const dir = mkdtempSync(join(tmpdir(), 'finkore-inventory-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  mkdirSync(join(dir, 'repo'))
  writeFileSync(join(dir, 'outside.md'), '# Outside\n')
  symlinkSync('../outside.md', join(dir, 'repo/alias.md'))
  assert.throws(() => containedPath(join(dir, 'repo'), '../outside.md'), /repository-relative/)
  assert.throws(() => containedPath(join(dir, 'repo'), 'alias.md'), /Invalid source destination/)
})

test('current counts distinguish registered editions, scoped readings and review versions', () => {
  const s = sourceSnapshot(root, data())
  const { libraries } = JSON.parse(readFileSync(join(root, 'experts/code-evidence/repositories.json'), 'utf8'))
  const editions = libraries.flatMap(library => library.editions)
  const { reviews } = JSON.parse(readFileSync(join(root, 'experts/research/allFindings.json'), 'utf8'))
  assert.equal(s.code.editions, editions.length)
  assert.equal(s.code.scoped_readings.complete, editions.filter(edition => edition.reading_status === 'complete').length)
  assert.equal(s.research.review_versions, reviews.length)
  assert.equal(s.research.current_considerations, reviews.filter(review => review.is_current).length)
  assert.equal(s.core.vectors, 1874)
  assert.equal(s.core.canonical_operations, 20)
  assert.equal(s.core.portable_error_catalog, 32)
  assert.equal(s.core.agentic_error_references, 24)
  assert.ok(findAssets(data(), { audience: 'Auditors', query: 'approval' }).length)
})

test('the frozen inventory keeps its original evidence measurements', () => {
  const baseline = JSON.parse(readFileSync(join(root, 'docs/institutional/knowledge-inventory/snapshot.json'), 'utf8'))
  assert.equal(baseline.code.editions, 115)
  assert.equal(baseline.code.scoped_readings.complete, 38)
  assert.equal(baseline.research.review_versions, 114)
  assert.equal(baseline.research.current_considerations, 38)
})

test('derived metadata retains failed source synchronization without promoting it to approval', () => {
  const d = data(), s = sourceSnapshot(root, d)
  assert.deepEqual(s.source_validation, d.source_validation)
  assert.ok(s.source_validation.some(check => check.result.startsWith('Failed')))
  assert.match(d.assets.find(a => a.id === 'KI-ASSET-0021').source_status, /stale/)
})

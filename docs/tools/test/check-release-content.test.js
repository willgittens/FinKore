// SPDX-License-Identifier: MPL-2.0
/** Tests publication boundaries as data without defining or executing financial behavior. */
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { createHash } from 'node:crypto'
import { gzipSync } from 'node:zlib'
import test from 'node:test'
import { interactionAssetPath } from '../build-learn-assets.js'
import { TARGET_CORE_VERSION, runReleaseContentCli, validateReleaseContent } from '../check-release-content.js'

const negative = JSON.parse(readFileSync(new URL('./fixtures/release-content-negative.json', import.meta.url), 'utf8'))
const stable = '# Contract\n\nFinKore Core 2.1.0 stable.\n'
function put(root, path, content) {
  mkdirSync(dirname(join(root, path)), { recursive: true })
  writeFileSync(join(root, path), content)
}
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'finkore-release-content-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  for (const path of ['README.md', 'spec/README.md', 'conformance/README.md', 'agentic/README.md',
    ...['money', 'workflow', 'audit', 'approvals', 'entities'].map((d) => `spec/${d}/README.md`)]) put(root, path, stable)
  put(root, 'docs/coreDoc/core-doc.md', `${stable}\n**CoreDoc version:** FinKore Core 2.1.0\n**Status:** FinKore Core 2.1.0 stable\n**Introduced:** Draft 0.4\n**Last updated:** Draft 0.9\n**Last updated on:** 2026-09-20\n`)
  put(root, 'docs/releases/README.md', `# Release history\n\n${negative.retirement}\n\n## Core 0.9 release candidate\n\nHistorical scope only.\n`)
  put(root, 'package.json', JSON.stringify({ private: true, version: '0.1.0' }))
  put(root, 'conformance/manifest.json', JSON.stringify({ finkoreConformance: '0.1' }))
  put(root, 'conformance/vector.schema.json', JSON.stringify({ finkoreVectorFile: '0.1' }))
  put(root, 'conformance/example.json', JSON.stringify({ vectors: [{ id: 'entity.boundary097.control-001' }] }))
  put(root, 'learn/index.html', '<h1 id="start">FinKore Core 2.1.0 stable</h1><a href="#start">Start</a><a href="https://github.com/willgittens/FinKore/blob/main/spec/README.md#contract" target="_blank" rel="noopener noreferrer">Spec</a><a href="https://github.com/willgittens/FinKore/blob/main/README.md" target="_blank" rel="noopener noreferrer">Home</a>')
  return root
}
function run(root) {
  const out = [], errors = []
  const status = runReleaseContentCli(root, { log: (s) => out.push(s), error: (s) => errors.push(s) })
  return { status, output: out.join('\n'), error: errors.join('\n') }
}

test('permits the observed participation and historical release destinations on their own readers',t=>{
 const root=fixture(t),project='https://github.com/willgittens/FinKore'
 const link=href=>`<a href="${href}" target="_blank" rel="noopener noreferrer">Read</a>`
 put(root,'learn/contributing.html',`<h1>Contributing</h1>${link(project+'/issues')}${link(project+'/discussions')}${link(project+'/discussions/42')}`)
 put(root,'learn/network.html',`<h1>Network</h1>${link(project+'/issues')}`)
 put(root,'learn/releases.html',`<h1>Release notes</h1>${link(project+'/releases/tag/2.2.4')}`)
 assert.doesNotMatch(run(root).error, /HTML link must name a local destination/)
 put(root,'learn/network.html',`<h1>Network</h1>${link(project+'/issues/new')}`)
 assert.match(run(root).error,/HTML link must name a local destination/)
})

test('Roadmap permits only the two exact footer destinations with protected new tabs', t => {
  const root = fixture(t)
  const link = href => `<a href="${href}" target="_blank" rel="noopener noreferrer">Read</a>`
  const path = 'learn/roadmap.html'
  const rejected = /learn\/roadmap\.html: HTML link must name a local destination/
  for (const href of ['https://github.com/willgittens/FinKore/discussions', 'https://www.linkedin.com/in/will-gittens/']) {
    const page = '<h1>Roadmap</h1><footer>' + link(href) + '</footer>'
    put(root, path, page)
    // This small link fixture omits the generated reader. Its separate
    // interaction diagnostic must not mask external destination checks.
    assert.doesNotMatch(run(root).error, rejected)
    for (const invalid of [
      ...['new', '/42', '?redirect=other', '#other'].map(suffix => page.replace(href, href + suffix)),
      page.replace('https:', 'http:'),
      page.replace('.com/', '.com.example.org/'),
      page.replace(href, 'https://example.org/'),
      page.replace('target="_blank"', 'target="_self"'),
      page.replace('target="_blank"', ''),
      page.replace('noopener noreferrer', 'noopener'),
      page.replace('noopener noreferrer', 'noreferrer'),
      page.replace('target="_blank"', `target="_blank" href="${href}"`),
      page.replace('<a href=', '<img src='),
    ]) {
      put(root, path, invalid)
      assert.match(run(root).error, rejected)
    }
    put(root, 'learn/other.html', page)
    assert.match(run(root).error, /learn\/other\.html: HTML link must name a local destination/)
  }
})

test('release check binds search to the exact script and index bytes', t => {
  const root = fixture(t)
  const script = '// Test search client'
  const index = '{"schema_version":"1.1.0","entries":[]}'
  const scriptPath = interactionAssetPath('js/search.js', script)
  const indexPath = interactionAssetPath('data/search-index.json', index)
  put(root, 'learn/js/search.js', script)
  put(root, 'learn/data/search-index.json', index)
  put(root, 'learn/' + scriptPath, script)
  put(root, 'learn/' + indexPath, index)
  put(root, 'learn/search.html', `<script src="${scriptPath}" data-index="${indexPath}" defer></script>`)
  assert.doesNotMatch(run(root).error, /learn\/search.html: (missing or mismatched|interaction assets differ)/)
  put(root, 'learn/' + indexPath, '{}')
  assert.match(run(root).error, /learn\/search.html: missing or mismatched versioned asset data\/search-index/)
  put(root, 'learn/' + indexPath, index)
  put(root, 'learn/search.html', `<script src="${scriptPath}" data-index="data/search-index.json" defer></script>`)
  assert.match(run(root).error, /learn\/search.html: interaction assets differ/)
})

test('allows only the exact approval discussion and issue destinations on Evidence',t=>{
 const root=fixture(t),project='https://github.com/willgittens/FinKore'
 const page='<h1>Research &amp; Evidence</h1>'+['/discussions/34','/issues/12'].map(path=>`<a href="${project+path}" target="_blank" rel="noopener noreferrer">Read</a>`).join('')
 put(root,'learn/evidence.html',page)
 assert.equal(run(root).status,0)
 for(const wrong of [page.replace('/issues/12','/issues/13'),page.replace('/discussions/34','/discussions/35'),page.replace('noopener noreferrer','noopener')]){
  put(root,'learn/evidence.html',wrong)
  assert.match(run(root).error,/learn\/evidence.html: HTML link must name a local destination/)
 }
 put(root,'learn/evidence.html',page)
 put(root,'learn/other.html',page)
 assert.match(run(root).error,/learn\/other.html: HTML link must name a local destination/)
})

test('validates every responsive image candidate as a local asset',t=>{
 const root=fixture(t),path='learn/index.html',home=readFileSync(join(root,path),'utf8')
 const image='<img src="img/hero.webp" srcset="img/hero-small.webp 350w, img/hero.webp 1050w" alt="Example" />'
 put(root,'learn/img/hero.webp','large')
 put(root,'learn/img/hero-small.webp','small')
 put(root,path,home+image)
 assert.equal(run(root).status,0)
 put(root,path,home+image.replace('hero-small.webp','missing.webp'))
 assert.match(run(root).error,/broken or escaping HTML link: img\/missing.webp/)
 put(root,path,home+image.replace('img/hero-small.webp','https://example.com/image.webp'))
 assert.match(run(root).error,/HTML link must name a local destination: https:\/\/example\.com\/image\.webp/)
})

test('validates the GitHub fragment for a heading with spaced punctuation',t=>{
 const root=fixture(t),path='learn/index.html',home=readFileSync(join(root,path),'utf8')
 const href='https://github.com/willgittens/FinKore/blob/main/docs/local-pilot.md#frozen-evaluation--2026-12-10'
 put(root,'docs/local-pilot.md','# Pilot\n\n## Frozen evaluation — 2026-12-10\n')
 const link=`<a href="${href}" target="_blank" rel="noopener noreferrer">Read the evaluation</a>`
 put(root,path,home+link)
 assert.equal(run(root).status,0)
 put(root,path,home+link.replace('2026-12-10','2026-12-11'))
 assert.match(run(root).error,/missing HTML link fragment/)
})

test('allows Network discussion links only on that page with safe new-tab attributes', t => {
  const root = fixture(t)
  const href = 'https://github.com/willgittens/FinKore/discussions'
  const link = destination => `<a href="${destination}" target="_blank" rel="noopener noreferrer">Discuss</a>`
  const page = `<h1>FinKore Network</h1>${[href, ...Array.from({ length: 8 }, (_, index) => `${href}/${32 + index}`)].map(link).join('')}`
  put(root, 'learn/network.html', page)
  assert.equal(run(root).status, 0)
  for (const invalid of [
    page.replace('target="_blank"', 'target="_self"'),
    page.replace('noopener noreferrer', 'noopener'),
    page.replace('target="_blank"', ''),
    page.replace('noopener noreferrer', 'noreferrer'),
    page.replace(`${href}/32`, `${href}/32" href="${href}/33`),
    page.replace(`${href}/32`, `${href}/32" src="${href}/32`),
    ...['0', '032', '-32', '32/new', '32?redirect=other', '32#comment', '32abc'].map(id => page.replace(`${href}/32`, `${href}/${id}`)),
    page.replace(href, href + '/new'),
    page.replace('/willgittens/', '/another-owner/'),
  ]) {
    put(root, 'learn/network.html', invalid)
    assert.match(run(root).error, /HTML link must name a local destination/)
  }
  put(root, 'learn/network.html', page)
  put(root, 'learn/other.html', page)
  assert.match(run(root).error, /learn\/other.html: HTML link must name a local destination/)
})

test('architectural terminology references remain exact, page-scoped and safe new-tab links', t => {
  const root = fixture(t), href = 'https://www.w3.org/TR/rdf11-concepts/'
  const page = `<h1>Architecture</h1><a href="${href}" target="_blank" rel="noopener noreferrer">RDF concepts</a>`
  put(root, 'learn/architecture.html', page)
  assert.doesNotMatch(run(root).error, /HTML link must name a local destination/)
  for (const changed of [page.replace(href, href+'other'), page.replace('target="_blank"','target="_self"'), page.replace('noopener noreferrer','noopener')]) {
    put(root, 'learn/architecture.html', changed)
    assert.match(run(root).error, /learn\/architecture.html: HTML link must name a local destination/)
  }
  put(root, 'learn/architecture.html', page)
  put(root, 'learn/other.html', page)
  assert.match(run(root).error, /learn\/other.html: HTML link must name a local destination/)
})

test('verified project release link is exact, releases-only and requires safe attributes', t => {
  const root = fixture(t), href = 'https://github.com/willgittens/FinKore/releases/tag/2.2'
  const page = `<h1>FinKore release notes</h1><a href="${href}" target="_blank" rel="noopener noreferrer">Published FinKore 2.2.0</a>`
  put(root, 'learn/releases.html', page)
  // This focused link fixture omits the complete generated reader and registry;
  // their synchronization diagnostics must not mask the external-link policy.
  assert.doesNotMatch(run(root).error, /HTML link must name a local destination/)
  for (const changed of [
    ...['2.2.0', '2.2.1', '2.2/', '2.2?redirect=other', '2.2#other'].map(tag => page.replace(href, href.replace(/2\.2$/, tag))),
    page.replace('/willgittens/', '/another-owner/'),
    page.replace('/releases/tag/', '/tree/'),
    page.replace('target="_blank"', 'target="_self"'),
    page.replace(' target="_blank"', ''),
    page.replace('target="_blank"', 'target="_blank" target="_self"'),
    page.replace(' rel="noopener noreferrer"', ''),
    page.replace('noopener noreferrer', 'noopener'),
    page.replace('noopener noreferrer', 'noreferrer'),
    page.replace('rel="noopener noreferrer"', 'rel="noopener noreferrer" rel="opener"'),
    page.replace(`href="${href}"`, `href="${href}" href="${href}"`),
    page.replace('<a href=', '<img src='),
    page.replace('target="_blank"', `target="_blank" src="${href}"`),
  ]) {
    put(root, 'learn/releases.html', changed)
    assert.match(run(root).error, /learn\/releases.html: HTML link must name a local destination/)
  }
  put(root, 'learn/releases.html', page)
  for (const path of ['learn/index.html', 'learn/architecture.html', 'learn/other.html']) {
    const original = path === 'learn/index.html' ? readFileSync(join(root, path), 'utf8') : null
    put(root, path, page)
    assert.ok(run(root).error.includes(`${path}: HTML link must name a local destination`))
    if (original === null) rmSync(join(root, path))
    else put(root, path, original)
  }
})

test('upstream code links require a current registered source, the CoreDoc page and safe attributes', t => {
  const root = fixture(t)
  const data = JSON.parse(readFileSync(new URL('../../../learn/related-evidence.json', import.meta.url), 'utf8'))
  const source = data.sources.find(source => source.kind === 'code')
  const index = { schema_version: data.schema_version, sources: [source], bindings: [] }
  const publication = readFileSync(new URL(`../../../${source.publication_path}`, import.meta.url), 'utf8')
  put(root, source.publication_path, publication)
  put(root, 'learn/related-evidence.json', JSON.stringify(index))
  const href = source.functions[0].href
  const page = `<h1>FinKore Core 2.1.0 stable</h1><a href="${href}" target="_blank" rel="noopener noreferrer">Function</a>`
  put(root, 'learn/coredoc.html', page)
  // This small link fixture is intentionally not a synchronized CoreDoc reader.
  // Its unrelated generation diagnostic must not mask the external-link policy.
  assert.doesNotMatch(run(root).error, /HTML link must name a local destination/)
  for (const invalid of [
    page.replace(source.commit_sha, 'main'),
    page.replace(source.commit_sha, 'b'.repeat(40)),
    page.replace(source.repository, 'another/repository'),
    page.replace('target="_blank"', 'target="_self"'),
    page.replace('noopener noreferrer', 'noopener'),
    page.replace('target="_blank"', ''),
    page.replace(`href="${href}"`, `href="${href}" href="${href}"`),
  ]) {
    put(root, 'learn/coredoc.html', invalid)
    assert.match(run(root).error, /HTML link must name a local destination/)
  }
  put(root, 'learn/coredoc.html', page)
  put(root, 'learn/other.html', page)
  assert.match(run(root).error, /learn\/other.html: HTML link must name a local destination/)
  rmSync(join(root, 'learn/other.html'))
  put(root, source.publication_path, publication + '\nChanged interpretation.\n')
  assert.match(run(root).error, /learn\/coredoc.html: HTML link must name a local destination/)
})

test('accepts stable publication while preserving format versions, vector IDs, release history and CoreDoc evolution metadata', (t) => {
  assert.equal(TARGET_CORE_VERSION, '2.1.0')
  const root = fixture(t)
  put(root, 'docs/tools/check-release-content.js', readFileSync(new URL('../check-release-content.js', import.meta.url), 'utf8'))
  put(root, 'docs/tools/test/check-release-content.test.js', readFileSync(new URL('./check-release-content.test.js', import.meta.url), 'utf8'))
  assert.equal(validateReleaseContent(root).htmlLinkCount, 3)
  assert.equal(run(root).status, 0)
  assert.match(run(root).output, /Financial behavior was not executed/)
})

function upstreamFixture(t) {
  const root = fixture(t), repository_id = 'CE-REPO-0001', edition_id = 'CE-EDITION-0001', commit_sha = 'a'.repeat(40)
  const prefix = 'experts/code-evidence/', stem = `${repository_id}/${edition_id}`
  const target = negative.emptyPlanDirectory + '/upstream-proposal.md'
  const archive = `https://codeload.github.com/example/project/tar.gz/${commit_sha}`
  const url = `https://github.com/example/project/blob/${commit_sha}/${target}#L1-L4`
  const inventory = { schema_version: '1.1.0', repository_id, edition_id, commit_sha, source_url: archive,
    source_files: [], other_files: [[target, 'regular', 128]] }
  const analysis = prefix + `analyses/${stem}/extensive.md`
  const body = '# Attributed upstream reading\n\n`' + target + '` is an upstream proposal only.\n\n[Pinned source](' + url + ').\n'
  const evaluation = { repository_id, edition_id, commit_sha, file_groups: [{ paths: [target] }], file_observations: [{ path: target }],
    constructs: [{ name: 'Proposal only: ' + target, location: { path: target, source_url: url } }], tests: [] }
  put(root, prefix + 'repositories.json', JSON.stringify({ repositories: [{ id: repository_id, full_name: 'example/project', editions: [{ id: edition_id, commit_sha }] }] }))
  put(root, prefix + `inventories/${stem}.json`, JSON.stringify(inventory))
  put(root, prefix + `evaluations/${stem}.json`, JSON.stringify(evaluation))
  put(root, prefix + 'rule-library.json', JSON.stringify({ sources: [{ repository_id, edition_id,
    inventory: `inventories/${stem}.json`, analysis_records: [analysis.slice(prefix.length)] }] }))
  put(root, analysis, body)
  return { root, prefix, stem, analysis, body, target, url, inventory, evaluation }
}

test('pinned upstream inventory, evaluation and registered reading paths are not local working plans', t => {
  const f = upstreamFixture(t)
  const before = readFileSync(join(f.root, f.analysis))
  assert.equal(run(f.root).status, 0, run(f.root).error)
  assert.deepEqual(readFileSync(join(f.root, f.analysis)), before)
  // A plain upstream directory mention is contextual only beside its pinned citation.
  put(f.root, f.analysis, f.body + '\nThe source proposal directory ' + negative.emptyPlanDirectory + '/ contains alternatives.\n')
  assert.equal(run(f.root).status, 0)
  mkdirSync(join(f.root, negative.emptyPlanDirectory), { recursive: true })
  assert.match(run(f.root).error, /planning artifact is forbidden/)
})

test('upstream-path exception requires matching catalog, archive pin and registered reading', t => {
  for (const mutate of [
    f => { f.inventory.commit_sha = 'b'.repeat(40) },
    f => { f.inventory.source_url = f.inventory.source_url.replace('example/project', 'other/project') },
    f => { f.inventory.source_url = f.inventory.source_url.replace('a'.repeat(40), 'main') },
    f => { put(f.root, f.prefix + 'rule-library.json', JSON.stringify({ sources: [] })) },
    f => { put(f.root, f.prefix + 'repositories.json', JSON.stringify({ repositories: [] })) },
  ]) {
    const f = upstreamFixture(t); mutate(f)
    put(f.root, f.prefix + `inventories/${f.stem}.json`, JSON.stringify(f.inventory))
    assert.match(run(f.root).error, /active planning reference/)
  }
})

test('upstream citations cannot hide moved pins, relative links, unknown paths or URL prefixes', t => {
  for (const mutation of [
    f => f.body.replace(f.url, f.url.replace('a'.repeat(40), 'main')),
    f => f.body.replace(f.url, f.url.replace('a'.repeat(40), 'b'.repeat(40))),
    f => f.body.replace(f.url, 'https://other.invalid/?redirect=' + f.url),
    f => f.body + '\n[Local plan](' + f.target + ')\n',
    f => f.body + '\n[Local plan](../../' + f.target + ')\n',
    f => f.body + '\n`' + f.target + '.local.md`\n',
    f => f.body + '\n`' + negative.emptyPlanDirectory + '/local-only.md`\n',
  ]) {
    const f = upstreamFixture(t)
    put(f.root, f.analysis, mutation(f))
    assert.match(run(f.root).error, /active planning reference/)
  }
})

test('upstream metadata exception never masks arbitrary prose, copied milestones or another collection', t => {
  const f = upstreamFixture(t)
  f.inventory.classification = 'Follow ' + f.target
  put(f.root, f.prefix + `inventories/${f.stem}.json`, JSON.stringify(f.inventory))
  assert.match(run(f.root).error, /active planning reference/)
  delete f.inventory.classification
  put(f.root, f.prefix + `inventories/${f.stem}.json`, JSON.stringify(f.inventory))
  put(f.root, f.analysis, f.body + '\n## Milestone 1\n\nCopied local work.\n')
  assert.match(run(f.root).error, /copied planning content/)
  put(f.root, f.analysis, f.body)
  put(f.root, 'experts/research/unregistered.md', f.body)
  assert.match(run(f.root).error, /active planning reference/)
})

test('an evaluation path with the wrong upstream commit remains a forbidden reference', t => {
  const f = upstreamFixture(t)
  f.evaluation.constructs[0].location.source_url = f.url.replace('a'.repeat(40), 'b'.repeat(40))
  put(f.root, f.prefix + `evaluations/${f.stem}.json`, JSON.stringify(f.evaluation))
  assert.match(run(f.root).error, /active planning reference/)
})

test('Git-tree-only upstream paths require the same catalog commit and tree source', t => {
  const f = upstreamFixture(t)
  f.inventory.other_files = []
  f.inventory.repository_tree = { commit_sha: 'a'.repeat(40), tree_sha: 'c'.repeat(40),
    source_url: 'https://github.com/example/project/tree/' + 'a'.repeat(40),
    files: [[f.target, '100644', 'd'.repeat(40), 128, 4]] }
  put(f.root, f.prefix + `inventories/${f.stem}.json`, JSON.stringify(f.inventory))
  assert.equal(run(f.root).status, 0)
  f.inventory.repository_tree.commit_sha = 'b'.repeat(40)
  put(f.root, f.prefix + `inventories/${f.stem}.json`, JSON.stringify(f.inventory))
  assert.match(run(f.root).error, /active planning reference/)
})

test('rejects each reintroduced artifact, dependency, status and HTML defect with its intended CLI diagnostic', (t) => {
  for (const sample of negative.cases) {
    const root = fixture(t)
    assert.equal(run(root).status, 0, sample.name)
    put(root, sample.path, sample.content)
    const result = run(root)
    assert.equal(result.status, 1, sample.name)
    assert.ok(result.error.includes(`${sample.path}:`), result.error)
    assert.ok(result.error.includes(sample.diagnostic), `${sample.name}: ${result.error}`)
    assert.equal(result.output, '')
  }
})

test('publication still rejects internal and external symlinks', (t) => {
  const root = fixture(t)
  assert.equal(run(root).status, 0)
  put(root, 'target.txt', 'Internal control.\n')
  symlinkSync('./target.txt', join(root, 'internal-link.txt'), 'file')
  const internal = run(root)
  assert.equal(internal.status, 1)
  assert.match(internal.error, /internal-link\.txt: symlinks are not supported/)
  rmSync(join(root, 'internal-link.txt'))
  const outside = mkdtempSync(join(tmpdir(), 'finkore-release-symlink-'))
  t.after(() => rmSync(outside, { recursive: true, force: true }))
  symlinkSync(outside, join(root, 'external-directory'), 'dir')
  const external = run(root)
  assert.equal(external.status, 1)
  assert.match(external.error, /external-directory: symlinks are not supported/)
})

test('publication inspects registered research snapshots and rejects opaque, corrupt or missing archives', t => {
  const root = fixture(t)
  const contents = Buffer.from('# Historical research notes\n\nA source-reading record.\n')
  const hash = createHash('sha256').update(contents).digest('hex')
  const snapshot = `catalog/snapshots/${hash}.gz`
  const reference = { path: 'allFindings.md', snapshot, sha256: hash, size_bytes: contents.length }
  put(root, `experts/research/${snapshot}`, gzipSync(contents))
  assert.match(run(root).error, /opaque archives cannot be reviewed/)
  put(root, 'experts/research/catalog/state.json', JSON.stringify({ schema_version: '1.1.0', current_review: reference }))
  assert.equal(run(root).status, 0)
  put(root, `experts/research/${snapshot}`, gzipSync('Different content.'))
  assert.match(run(root).error, /cannot inspect registered snapshot/)
  rmSync(join(root, `experts/research/${snapshot}`))
  assert.match(run(root).error, /registered snapshot is missing/)
})

test('registered snapshots cannot hide forbidden planning references or invalid text', t => {
  for (const contents of [Buffer.from(negative.emptyPlanDirectory), Buffer.from([0xff, 0xfe]), Buffer.from('text\0binary')]) {
    const root = fixture(t)
    const hash = createHash('sha256').update(contents).digest('hex')
    const snapshot = `catalog/snapshots/${hash}.gz`
    put(root, `experts/research/${snapshot}`, gzipSync(contents))
    put(root, 'experts/research/catalog/state.json', JSON.stringify({ schema_version: '1.1.0', current_review: { path: 'allFindings.md', snapshot, sha256: hash, size_bytes: contents.length } }))
    assert.equal(run(root).status, 1)
    assert.match(run(root).error, /active planning reference|cannot inspect registered snapshot/)
  }
})

test('rejects even an empty planning directory and missing stable publication documents', (t) => {
  const root = fixture(t)
  mkdirSync(join(root, negative.emptyPlanDirectory), { recursive: true })
  assert.match(run(root).error, /planning artifact is forbidden/)
  rmSync(join(root, negative.emptyPlanDirectory), { recursive: true })
  rmSync(join(root, 'spec/money/README.md'))
  assert.match(run(root).error, /required publication document is missing/)
})

test('does not accept a version marker without stable status or incoherent CoreDoc fields', (t) => {
  const root = fixture(t)
  put(root, 'spec/README.md', '# Specification\nFinKore Core 2.1.0\n')
  assert.match(run(root).error, /missing explicit FinKore Core 2.1.0 stable declaration/)
  put(root, 'spec/README.md', stable)
  put(root, 'docs/coreDoc/core-doc.md', stable)
  assert.match(run(root).error, /CoreDoc version\/status fields/)

  const preparationRoot = fixture(t)
  put(preparationRoot, 'spec/README.md', stable + '\n**Status:** FinKore Core 2.1.0 release preparation (unpublished).\n')
  assert.match(run(preparationRoot).error, /stale or contradictory Core status/)
})

test('rejects stale, candidate, and arbitrary matching Core versions', (t) => {
  const staleRoot = fixture(t)
  put(staleRoot, 'spec/README.md', '# Specification\n\nFinKore Core 1.0 stable.\n')
  assert.match(run(staleRoot).error, /stale or contradictory Core status/)

  const candidateRoot = fixture(t)
  put(candidateRoot, 'spec/README.md', '# Specification\n\nFinKore Core 2.1.0 release candidate.\n')
  assert.match(run(candidateRoot).error, /stale or contradictory Core status/)

  for (const version of ['2.0', '2.0.1', '2.0.2', '2.0.3', '2.0.4', '2.0.5', '2.1']) {
    const priorPatchRoot = fixture(t)
    put(priorPatchRoot, 'spec/README.md', `# Specification\n\nFinKore Core ${version} stable.\n`)
    assert.match(run(priorPatchRoot).error, /stale or contradictory Core status/)
  }

  const arbitraryRoot = fixture(t)
  for (const path of ['README.md', 'spec/README.md', 'conformance/README.md', 'agentic/README.md',
    ...['money', 'workflow', 'audit', 'approvals', 'entities'].map((d) => `spec/${d}/README.md`)]) {
    put(arbitraryRoot, path, '# Contract\n\nFinKore Core 9.9 stable.\n')
  }
  put(arbitraryRoot, 'docs/coreDoc/core-doc.md', '# CoreDoc\n\nFinKore Core 9.9 stable.\n\n**CoreDoc version:** FinKore Core 9.9\n**Status:** FinKore Core 9.9 stable\n')
  assert.match(run(arbitraryRoot).error, /stale or contradictory Core status/)
  assert.match(run(arbitraryRoot).error, /missing explicit FinKore Core 2.1.0 stable declaration/)
})

test('permits compatible major-baseline scope wording without accepting its old stable status', (t) => {
  const root = fixture(t)
  put(root, 'conformance/scope.md', 'Core 2.0 introduced this compatible contract boundary.\n')
  assert.equal(run(root).status, 0)

  put(root, 'spec/README.md', '# Specification\n\nFinKore Core 2.0x3 stable.\n')
  assert.match(run(root).error, /missing explicit FinKore Core 2\.1\.0 stable declaration/)
})

test('limits retired-rule exceptions to the concise release note and designated negative fixture data', (t) => {
  const root = fixture(t)
  put(root, 'docs/tools/test/fixtures/release-content-negative.json', JSON.stringify(negative))
  assert.equal(run(root).status, 0)
  put(root, 'docs/releases/README.md', negative.badRetirement)
  assert.match(run(root).error, /retired freeze definition or reference is forbidden/)
  put(root, 'docs/releases/README.md', `${negative.retirement}\n\n${negative.retirement}`)
  assert.match(run(root).error, /retain only one concise retirement note/)
  put(root, 'docs/releases/README.md', negative.retirement)
  put(root, 'docs/tools/test/other.json', negative.retirement)
  assert.match(run(root).error, /retired freeze definition or reference is forbidden/)
})

test('ignores only local checkout state and supports a release without the optional Learn index', (t) => {
  const root = fixture(t)
  put(root, '.tools/local.md', negative.badRetirement)
  rmSync(join(root, 'learn'), { recursive: true })
  assert.equal(validateReleaseContent(root).htmlLinkCount, 0)
})

test('accepts a static Learn video preview and rejects scripts and unsupported controls', (t) => {
  const root = fixture(t)
  const script = '<script src="js/examples.js" defer></script>'
  const controls = ['toggle', 'previous', 'next'].map(action =>
    `<button type="button" data-carousel-action="${action}" aria-controls="example-slides">${action}</button>`).join('')
  const page = '<h1>FinKore Core 2.1.0 stable</h1><figure><div class="video-frame" role="img" aria-label="Video preview; playback unavailable">FinKore</div><figcaption>Introduction video · Coming soon</figcaption></figure>'
  put(root, 'learn/js/examples.js', '// Presentation only.\n')
  put(root, 'learn/index.html', page)
  assert.equal(run(root).status, 0)
  assert.equal(validateReleaseContent(root).htmlLinkCount, 0)

  for (const invalid of [
    page + '<script>document.title = "inline"</script>',
    page + '<script src="js/other.js" defer></script>',
    page + '<script src="https://example.org/examples.js" defer></script>',
    page + script,
    page + controls,
    page + `<div id="example-slides">Authored examples</div>${controls}${script}`,
    page.replace('class="video-frame"', 'class="video-frame" onclick="alert(1)"'),
    page + '<button type="button">Unwired control</button>',
    page + '<form><input type="search"></form>',
  ]) {
    put(root, 'learn/index.html', invalid)
    const result = run(root)
    assert.equal(result.status, 1, invalid)
    assert.match(result.error, /interactive HTML is outside/, invalid)
  }
  put(root, 'learn/index.html', page)
  put(root, 'learn/other.html', page + script)
  assert.match(run(root).error, /learn\/other.html: interactive HTML is outside/)
  rmSync(join(root, 'learn/other.html'))
})

test('permits only the homepage founder profile destination with the required new-tab attributes', t => {
  const root = fixture(t)
  const link = '<a href="https://www.linkedin.com/in/will-gittens/" target="_blank" rel="noopener noreferrer">Connect with Will on LinkedIn</a>'
  const page = `<h1>FinKore Core 2.1.0 stable</h1><section id="founder">${link}</section>`
  put(root, 'learn/index.html', page)
  assert.equal(run(root).status, 0)
  assert.equal(validateReleaseContent(root).htmlLinkCount, 1)

  for (const invalid of [
    page.replace(' target="_blank"', ''),
    page.replace('target="_blank"', 'target="_self"'),
    page.replace('target="_blank"', 'target="_blank" target="_self"'),
    page.replace(' rel="noopener noreferrer"', ''),
    page.replace('noopener noreferrer', 'noopener'),
    page.replace('noopener noreferrer', 'noreferrer'),
    page.replace('rel="noopener noreferrer"', 'rel="noopener noreferrer" rel="opener"'),
    page.replace('/in/will-gittens/', '/in/another-person/'),
    page.replace('https://www.linkedin.com', 'http://www.linkedin.com'),
    page.replace('https://www.linkedin.com', 'https://www.linkedin.com.example.org'),
    page.replace('<a href=', '<img src='),
    page.replace('target="_blank"', 'target="_blank" src="https://www.linkedin.com/in/will-gittens/"'),
  ]) {
    put(root, 'learn/index.html', invalid)
    const result = run(root)
    assert.equal(result.status, 1, invalid)
    assert.match(result.error, /HTML link must name a local destination/, invalid)
  }
  put(root, 'learn/index.html', page)
  put(root, 'learn/other.html', page)
  assert.match(run(root).error, /learn\/other.html: HTML link must name a local destination/)
})

test('permits the homepage partner destination while rejecting other remote links and resources', t => {
  const root = fixture(t)
  const link = '<a href="https://savoiabarker.com/" target="_blank" rel="noopener noreferrer">Savoia Barker</a>'
  const page = `<h1>FinKore Core 2.1.0 stable</h1><section id="partners">${link}</section>`
  put(root, 'learn/index.html', page)
  assert.equal(run(root).status, 0)
  assert.equal(validateReleaseContent(root).htmlLinkCount, 1)

  for (const invalid of [
    page.replace(' target="_blank"', ''),
    page.replace('target="_blank"', 'target="_self"'),
    page.replace('target="_blank"', 'target="_blank" target="_self"'),
    page.replace(' rel="noopener noreferrer"', ''),
    page.replace('noopener noreferrer', 'noopener'),
    page.replace('noopener noreferrer', 'noreferrer'),
    page.replace('rel="noopener noreferrer"', 'rel="noopener noreferrer" rel="opener"'),
    page.replace('https://savoiabarker.com/', 'http://savoiabarker.com/'),
    page.replace('https://savoiabarker.com/', 'https://savoiabarker.com.example.org/'),
    page.replace('https://savoiabarker.com/', 'https://savoiabarker.com/other'),
    page.replace('<a href=', '<img src='),
    page.replace('target="_blank"', 'target="_blank" src="https://savoiabarker.com/"'),
  ]) {
    put(root, 'learn/index.html', invalid)
    const result = run(root)
    assert.equal(result.status, 1, invalid)
    assert.match(result.error, /HTML link must name a local destination/, invalid)
  }
  put(root, 'learn/index.html', page)
  put(root, 'learn/other.html', page)
  assert.match(run(root).error, /learn\/other.html: HTML link must name a local destination/)
})

test('rejects an unsynchronized CoreDoc reader even when historical metadata is marked', t => {
  const root = fixture(t)
  put(root, 'docs/coreDoc/core-doc.md', readFileSync(new URL('../../coreDoc/core-doc.md', import.meta.url), 'utf8'))
  put(root, 'learn/coredoc.html', '<h1>FinKore Core 2.1.0 stable</h1><p class="core-governance"><strong>Introduced:</strong> Draft 0.4</p>')
  assert.match(run(root).error, /learn\/coredoc.html:/)
  assert.match(run(root).error, /generated CoreDoc index markers/)
})

test('limits the CoreDoc reader enhancement to its exact deferred local script and target', t => {
  const root = fixture(t)
  const script = '<script src="js/coredoc.js" defer></script>'
  const page = '<h1>FinKore Core 2.1.0 stable</h1><details id="core-mobile-index"><summary>Browse</summary></details>' + script
  put(root, 'learn/js/coredoc.js', '// presentation only\n')
  put(root, 'learn/coredoc.html', page)
  // Synchronization still rejects this incomplete reader; the exact script is permitted.
  assert.doesNotMatch(run(root).error, /interactive HTML/)
  for (const variant of [page.replace(' defer', ''), page + script, page.replace('js/coredoc.js', 'js/other.js'), page.replace('core-mobile-index', 'other-index'), page.replace('</details>', '</details><button>Other action</button>')]) {
    put(root, 'learn/coredoc.html', variant)
    assert.match(run(root).error, /interactive HTML/)
  }
  put(root, 'learn/index.html', page)
  assert.match(run(root).error, /learn\/index.html: interactive HTML/)
})


test('permits the official GitHub project link only on known Learn pages with safe new-tab attributes', t => {
  const root = fixture(t)
  const link = '<a class="nav-start" href="https://github.com/willgittens/FinKore" target="_blank" rel="noopener noreferrer">Github Project</a>'
  const page = `<h1>FinKore Core 2.1.0 stable</h1>${link}`
  put(root, 'learn/index.html', page)
  assert.equal(run(root).status, 0)
  for (const invalid of [
    page.replace('github.com/willgittens/FinKore', 'github.com/another-person/FinKore'),
    page.replace('https://github.com', 'http://github.com'),
    page.replace('target="_blank"', 'target="_self"'),
    page.replace('rel="noopener noreferrer"', 'rel="opener"'),
    page.replace('target="_blank"', 'target="_blank" target="_self"'),
    page.replace('href="https:', 'src="https:'),
  ]) {
    put(root, 'learn/index.html', invalid)
    assert.match(run(root).error, /HTML link must name a local destination/)
  }
  put(root, 'learn/index.html', page)
  put(root, 'learn/other.html', page)
  assert.match(run(root).error, /learn\/other.html: HTML link must name a local destination/)
})

test('repeated fragment checks detect same-size edits and removed targets on each validation', t => {
  const root = fixture(t)
  const html = '<h1 id="first">First</h1><a name="second">Second</a>'
  put(root, 'learn/reader.html', html)
  put(root, 'learn/links.html', '<a href="reader.html#first">First</a><a href="reader.html#second">Second</a>')
  assert.equal(run(root).status, 0)
  put(root, 'learn/reader.html', html.replace('second', 'absent'))
  put(root, 'spec/README.md', stable.replace('Contract', 'Contrary'))
  const changed = run(root)
  assert.match(changed.error, /missing HTML link fragment: reader\.html#second/)
  assert.match(changed.error, /missing HTML link fragment: .*spec\/README\.md#contract/)
  assert.doesNotMatch(changed.error, /missing HTML link fragment: reader\.html#first/)
  put(root, 'spec/README.md', stable)
  rmSync(join(root, 'learn/reader.html'))
  assert.match(run(root).error, /broken or escaping HTML link: reader\.html#first/)
  put(root, 'learn/reader.html', html)
  assert.equal(run(root).status, 0)
})

test('validates official GitHub file links and fragments against the local tree', t => {
  const root = fixture(t)
  const url = 'https://github.com/willgittens/FinKore/blob/main/spec/README.md#contract'
  const page = `<h1>FinKore Core 2.1.0 stable</h1><a href="${url}" target="_blank" rel="noopener noreferrer">Specification</a>`
  put(root, 'learn/index.html', page)
  assert.equal(run(root).status, 0)
  for (const invalid of [
    page.replace('/willgittens/', '/another-person/'),
    page.replace('/blob/main/', '/blob/other/'),
    page.replace('target="_blank"', 'target="_self"'),
    page.replace('rel="noopener noreferrer"', 'rel="opener"'),
  ]) {
    put(root, 'learn/index.html', invalid)
    assert.match(run(root).error, /HTML link must name a local destination/)
  }
  for (const file of ['LICENSE', 'conformance/manifest.json', '.github/CODEOWNERS']) {
    put(root, file, file.endsWith('.json') ? '{"finkoreConformance":"0.1"}' : 'Repository file\n')
    put(root, 'learn/index.html', page.replace('spec/README.md#contract', file))
    assert.equal(run(root).status, 0, file)
  }
  for (const [invalid, diagnostic] of [
    [page.replace('spec/README.md', 'spec/missing.md'), /broken or escaping HTML link/],
    [page.replace('#contract', '#missing'), /missing HTML link fragment/],
    [page.replace('spec/README.md', '%2e%2e/outside.md'), /broken or escaping HTML link/],
  ]) {
    put(root, 'learn/index.html', invalid)
    assert.match(run(root).error, diagnostic)
  }
})


test('accepts versioned local CSS while retaining missing, escaping and remote asset checks', t => {
  const root = fixture(t)
  const version = '00000000-0000-4000-8000-000000000001'
  const page = `<h1>FinKore Core 2.1.0 stable</h1><link rel="stylesheet" href="css/styles.css?v=${version}" />`
  put(root, 'learn/css/styles.css', 'body { color: black; }\n')
  put(root, 'learn/index.html', page)
  assert.equal(run(root).status, 0)
  for (const [path, diagnostic] of [
    ['css/missing.css', /broken or escaping HTML link/],
    ['../README.md', /HTML link escapes the Learn site root/],
    ['https://example.org/styles.css', /HTML link must name a local destination/],
  ]) {
    put(root, 'learn/index.html', page.replace('css/styles.css', path))
    assert.match(run(root).error, diagnostic)
  }
})

test('rejects links outside the published Learn directory even when files exist', t => {
  const root = fixture(t)
  for (const href of ['../README.md', '../spec/README.md', '%2e%2e/README.md']) {
    put(root, 'learn/index.html', `<h1>FinKore Core 2.1.0 stable</h1><a href="${href}">Repository file</a>`)
    assert.match(run(root).error, /HTML link escapes the Learn site root/)
  }
})

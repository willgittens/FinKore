// SPDX-License-Identifier: MPL-2.0
/** Tests Learn cache invalidation and read-only validation without financial execution. */
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join } from 'node:path'
import test from 'node:test'
import { LEARN_PAGES, LEARN_EDITORIAL_PAGES, buildLearnPages, renderLearnMarkdown } from '../build-learn-pages.js'
import { globalHeader } from '../learn-header.js'
import { PORTAL_PATHS, ABOUT_ALIASES } from '../learn-portal-pages.js'
import { readLearnAssetVersion, versionLearnStylesheets } from '../build-learn-assets.js'
import { renderRoadmap } from '../build-learn-portal.js'
import { comparisonFingerprint } from '../build-learn-evidence.js'
import { approvalFingerprint } from '../editorial-publications.js'
import { readKnowledge, KNOWLEDGE_SELECTION } from '../learn-knowledge.js'

const repository = new URL('../../../', import.meta.url)
const releaseNegative = JSON.parse(readFileSync(new URL('docs/tools/test/fixtures/release-content-negative.json', repository), 'utf8'))
const pages = ['learn/index.html', 'learn/coredoc.html', ...LEARN_PAGES.map(page => page.output), ...LEARN_EDITORIAL_PAGES.filter(page => page !== 'learn/index.html')]
const deploymentDirectories = ['docs', 'spec', 'conformance', 'agentic', 'experts', 'learn/css', 'learn/fonts', 'learn/img', 'learn/js', 'learn/data']
function fixture(t, { deployment = false } = {}) {
  const root = mkdtempSync(join(tmpdir(), 'finkore-learn-assets-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const sources = ['docs/tools/learn-conformance.js', 'learn/js/conformance-cases.js',
    'learn/img/FinkoreConcept.mp4',
    ...['edition','view','controller','prompts','experiment'].map(name=>'learn/js/report-'+name+'.js'),
    ...['edition','model','prompts','view','controller'].map(name=>'learn/js/governance-'+name+'.js'),
    ...['edition','model','prompts','view','controller'].map(name=>'learn/js/roadmap-'+name+'.js'),
    ...['edition','model','prompts','view','controller'].map(name=>'learn/js/release-'+name+'.js'),
    ...['edition','model','prompts','view','controller'].map(name=>'learn/js/implementation-'+name+'.js'),
    'learn/js/contributing-edition.js', 'learn/js/contributing-model.js', 'learn/js/contributing-prompts.js', 'learn/js/contributing-view.js', 'learn/js/contributing-controller.js',
    'learn/js/reviewer-edition.js', 'learn/js/reviewer-model.js', 'learn/js/reviewer-prompts.js', 'learn/js/reviewer-view.js', 'learn/js/reviewer-controller.js',
    'docs/tools/learn-expert-reviews.js', 'learn/js/reviews-edition.js', 'learn/js/reviews-view.js',
    'learn/js/reviews-experiments.js', 'learn/js/reviews-prompts.js', 'learn/js/reviews-controller.js',
    'docs/tools/learn-research-notes.js', 'learn/js/research-edition.js', 'learn/js/research-view.js',
    'learn/js/research-experiments.js', 'learn/js/research-prompts.js', 'learn/js/research-notes.js',
    'docs/tools/learn-academic.js', 'learn/js/academic-edition.js', 'learn/js/academic-view.js',
    'learn/js/academic-experiments.js', 'learn/js/academic-prompts.js', 'learn/js/academic.js',
    'learn/js/code-allocation.js', 'learn/js/code-notes.js', 'learn/js/code-prompts.js', 'learn/js/code-samples.js', 'learn/js/code-evidence.js',
    'learn/js/conformance-lab.js','learn/js/conformance-prompts.js','learn/js/conformance-view.js',
    'learn/js/conformance-controller.js','learn/js/doc-prompts.js',
    'package.json', 'README.md', ...LEARN_EDITORIAL_PAGES, 'docs/coreDoc/core-doc.md', 'learn/related-evidence.json', 'learn/js/prompts.js', 'learn/js/transfer.js', 'learn/js/search.js', ...LEARN_PAGES.map(page => page.source),
    'docs/tools/build-learn-evidence.js', 'docs/tools/build-learn-assets.js', 'docs/tools/build-learn-coredoc.js', 'docs/tools/learn-coredoc-edition.js', 'docs/tools/build-learn-pages.js', 'docs/tools/learn-architecture.js', 'docs/tools/learn-evidence.js', 'docs/tools/code-evidence-publication.js', 'docs/tools/learn-specifications.js', 'docs/tools/learn-spec-index.js', 'docs/tools/learn-portal-pages.js', 'docs/tools/build-learn-portal.js', 'docs/tools/learn-discovery.js', 'docs/tools/learn-home.js', 'docs/tools/learn-header.js', 'learn/js/header-menus.js', 'docs/tools/learn-interviews.js', 'docs/tools/learn-core.js', 'docs/tools/learn-network.js', 'docs/tools/learn-search.js', 'learn/js/network-guide.js', 'learn/js/about-guide.js', 'learn/js/about-view.js', 'learn/js/agentic-model.js', 'learn/js/agentic-guide.js', 'learn/js/agentic-view.js', 'learn/js/architecture-model.js', 'learn/js/architecture-guide.js', 'learn/js/architecture-view.js', 'learn/js/spec-view.js', 'learn/js/spec-guide.js', 'learn/js/spec-lab.js', 'learn/js/doc-lab.js', 'learn/js/core-view.js', 'learn/js/core-guide.js', 'docs/tools/learn-code-evidence.js', 'learn/js/code-readings.js', 'docs/tools/learn-research.js', 'learn/js/evidence-prompts.js', 'docs/tools/learn-article-index.js', 'learn/js/article-collection.js', 'docs/tools/learn-legacy-index.js', 'learn/js/legacy-index.js', 'docs/tools/learn-knowledge.js', 'docs/tools/learn-prompts.js', 'docs/tools/editorial-publications.js', 'docs/tools/render-editorial.js', 'docs/tools/article-reader.js', 'learn/js/article.js', 'docs/tools/learn-presentation.js', 'docs/tools/check-doc-links.js']
  const directories = deployment ? deploymentDirectories :
    ['docs/institutional','docs/governance','conformance','agentic','learn/data','learn/img/legacy','learn/img/interviews','learn/img/home','learn/img/articles','learn/img/article-index']
  for (const path of sources) {
    // The deployment fixture stages its complete directories below.
    if (directories.some(directory => path.startsWith(directory + '/'))) continue
    mkdirSync(dirname(join(root, path)), { recursive: true })
    writeFileSync(join(root, path), readFileSync(new URL(path, repository)))
  }
  // Public portal rendering uses explicitly selected documents and a saved public
  // projection. Raw optional catalogs remain outside normative verification.
  if (!deployment) for (const path of directories) {
    cpSync(new URL(path, repository), join(root,path), {recursive:true})
  }
  symlinkSync(new URL('node_modules', repository), join(root, 'node_modules'), 'dir')
  return root
}
const run = (root, command) => execFileSync('npm', ['run', command], { cwd: root, encoding: 'utf8', stdio: 'pipe' })
const snapshot = root => pages.map(path => readFileSync(join(root, path), 'utf8'))

function stablePublicationFixture(root) {
  // Deployment tests need a proposed stable tree even while the checkout is
  // unpublished. Promote only this disposable fixture and bind synthetic
  // receipts to its changed source bytes; real approval records stay untouched.
  for (const path of ['README.md', 'docs/coreDoc', 'spec', 'conformance', 'agentic', 'learn/index.html']) {
    const promote = path => {
      const location = join(root, path)
      if (!existsSync(location)) return
      if (statSync(location).isDirectory()) {
        for (const name of readdirSync(location)) promote(path + '/' + name)
        return
      }
      if (!/\.(?:md|html)$/.test(path)) return
      const source = readFileSync(location, 'utf8')
      writeFileSync(location, source.replaceAll('FinKore Core 2.1.0 release preparation (unpublished)', 'FinKore Core 2.1.0 stable'))
    }
    promote(path)
  }
  const registryPath = join(root, 'docs/institutional/editorial/publications.json')
  const registry = JSON.parse(readFileSync(registryPath, 'utf8'))
  const receipts = []
  for (const publication of registry.publications) {
    let changed = false
    for (const source of publication.sources) {
      if (!existsSync(join(root, source.path))) continue
      const digest = createHash('sha256').update(readFileSync(join(root, source.path))).digest('hex')
      if (digest !== source.sha256) { source.sha256 = digest; changed = true }
    }
    if (changed && publication.format === 'article' && publication.visibility === 'public') {
      const fingerprint = approvalFingerprint(publication, readFileSync(join(root, publication.body), 'utf8'))
      publication.approval = { ...publication.approval, by: 'Synthetic fixture human approver',
        reference: 'docs/institutional/decision-log.md#fixture-stable-source-receipts', fingerprint }
      receipts.push(publication.id + ': ' + fingerprint)
    }
  }
  writeFileSync(registryPath, JSON.stringify(registry))
  const log = join(root, 'docs/institutional/decision-log.md')
  writeFileSync(log, readFileSync(log, 'utf8') + '\n## Fixture stable source receipts\n\n' + receipts.join('\n') + '\n')
}

function publicationEvidenceFixture(root) {
  // Derive test comparisons from the independent published snapshot, never
  // requiring the real optional Experts index or its editorial selection.
  const published = JSON.parse(readFileSync(join(root, 'learn/related-evidence.json'), 'utf8'))
  const source = published.sources.find(source => source.kind === 'review' && published.bindings.filter(binding => binding.source_id === source.id).length > 1)
  const bindings = published.bindings.filter(binding => binding.source_id === source.id)
  const local = 'experts/reviews/traceability.json'
  const record = { key: `reviews/${source.id}`, id: source.id, collection: 'reviews', claim: source.title,
    source: { kind: 'specialist_consultation', id: source.report_id, groups: [source.report_id],
      references: [{ path: source.publication_path, anchor: source.id.toLowerCase() }],
      reviewed_fingerprints: { report_sha256: source.publication_sha256 },
      details: { specialist: source.authors[0], original_language: source.original_language,
        interview_language: source.interview_language, translation_status: source.translation_status } },
    assessment: { curation: 'reviewed', freshness: 'current', independent_validation: 'pending_validation',
      publication_authorization: source.publication_authorization, editorial_eligible: null },
    bindings: bindings.map(({ source_id, clause_sha256, ...binding }) => ({ ...binding,
      reviewed_clause_sha256: clause_sha256, current_clause_sha256: clause_sha256, limits: source.limits })) }
  const index = { schema_version: '1.0.0', records: [record],
    collections: { reviews: { status: 'current', index: local } },
    inputs: { [local]: createHash('sha256').update('{}\n').digest('hex'), [source.publication_path]: source.publication_sha256 } }
  writeFileSync(join(root, local), '{}\n')
  writeFileSync(join(root, 'experts/traceability.json'), JSON.stringify(index))
  writeFileSync(join(root, 'learn/evidence-selection.json'), JSON.stringify({ schema_version: '1.0.0', selections: [{
    comparison_key: record.key, reviewed_comparison_sha256: comparisonFingerprint(record),
    target_ids: bindings.map(binding => binding.target_id), publication: source }] }))
}

test('each full build changes every page CSS URL, even with unchanged sources; checks preserve the built version', t => {
  const root = fixture(t)
  run(root, 'learn:build')
  const firstVersion = readLearnAssetVersion(root)
  const first = snapshot(root)
  run(root, 'learn:build')
  const secondVersion = readLearnAssetVersion(root)
  const second = snapshot(root)
  assert.notEqual(secondVersion, firstVersion)
  for (const [i, html] of second.entries()) {
    const urls = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(match => match[1])
    const editorial = i === 0 || pages[i] === 'learn/network.html' || LEARN_PAGES.some(page => page.output === pages[i] && page.presentation?.startsWith('legacy-'))
    if (pages[i] === 'learn/architecture.html' || pages[i] === 'learn/agentic.html') {
      assert.deepEqual(urls.map(url => url.split('?')[0]), ['styles','coredoc','documents','design','home','coredoc-edition',pages[i].slice(6,-5),'header','header-menus'].map(name => 'css/'+name+'.css'))
    } else if (LEARN_PAGES.some(p=>p.output===pages[i] && p.presentation==='review-report')) {
      assert.deepEqual(urls.map(url => url.split('?')[0]), ['styles','legacy','reviews','design','report','header','header-menus'].map(name => 'css/'+name+'.css'))
    } else if (pages[i] === 'learn/releases.html') {
      assert.deepEqual(urls.map(url => url.split('?')[0]), ['styles','coredoc','documents','design','release','header','header-menus'].map(name => 'css/'+name+'.css'))
    } else if (pages[i] === 'learn/implementation-guide.html') {
      assert.deepEqual(urls.map(url => url.split('?')[0]), ['styles','coredoc','documents','design','implementation','header','header-menus'].map(name => 'css/'+name+'.css'))
    } else if (pages[i] === 'learn/contributing.html') {
      assert.deepEqual(urls.map(url => url.split('?')[0]), ['styles','coredoc','documents','design','contributing','header','header-menus'].map(name => 'css/'+name+'.css'))
    } else if (pages[i] === 'learn/reviews.html') {
      assert.deepEqual(urls.map(url => url.split('?')[0]), ['styles','legacy','reviews','design','expert-reviews','header','header-menus'].map(name => 'css/'+name+'.css'))
    } else if (pages[i] === 'learn/research.html') {
      assert.deepEqual(urls.map(url => url.split('?')[0]), ['styles','legacy','research','design','research-notes','header','header-menus'].map(name => 'css/'+name+'.css'))
    } else if (pages[i] === 'learn/coredoc.html') {
      assert.deepEqual(urls.map(url => url.split('?')[0]), ['styles','coredoc','design','home','coredoc-edition','header','header-menus'].map(name => 'css/'+name+'.css'))
    } else assert.equal(urls.length, editorial ? 5 : 6, pages[i])
    for (const url of urls) assert.ok(url.endsWith(`?v=${secondVersion}`), `${pages[i]}: ${url}`)
    assert.equal(html.replaceAll(secondVersion, ''), first[i].replaceAll(firstVersion, ''), pages[i])
  }
  run(root, 'learn:check')
  run(root, 'learn:check')
  assert.deepEqual(snapshot(root), second)
})

test('checks reject absent, malformed and mixed CSS versions without modifying output', t => {
  const root = fixture(t)
  run(root, 'learn:build')
  const version = readLearnAssetVersion(root)
  const built = snapshot(root)
  for (const [i, before] of built.entries()) {
    const changed = before.replace(`?v=${version}`, '')
    assert.notEqual(changed, before, pages[i])
    writeFileSync(join(root, pages[i]), changed)
    // Keep the CLI path for Home, CoreDoc, Network and a registered reader.
    // Exercise every other reader separately through the same read-only
    // validator, without starting npm and the CoreDoc process per mutation.
    if (pages[i] === 'learn/coredoc.html' || pages[i] === LEARN_PAGES[0].output || LEARN_EDITORIAL_PAGES.includes(pages[i])) {
      assert.throws(() => run(root, 'learn:check'), /CSS build version|out of date/, pages[i])
    } else {
      assert.throws(() => buildLearnPages(root, { check: true }),
        error => error.message.startsWith(`Learn pages are out of date: ${pages[i]}.`), pages[i])
    }
    assert.equal(readFileSync(join(root, pages[i]), 'utf8'), changed)
    writeFileSync(join(root, pages[i]), before)
  }
  for (const replacement of ['invalid', '00000000-0000-4000-8000-000000000001']) {
    const changed = built[0].replace(`home.css?v=${version}`, `home.css?v=${replacement}`)
    writeFileSync(join(root, pages[0]), changed)
    assert.throws(() => run(root, 'learn:check'), /out of date/)
    assert.equal(readFileSync(join(root, pages[0]), 'utf8'), changed)
  }
  writeFileSync(join(root, pages[0]), built[0].replace(`styles.css?v=${version}`, 'styles.css?v=invalid'))
  assert.throws(() => readLearnAssetVersion(root), /CSS build version/)
})

test('deployment gates reject stale readers, broken HTML links and unpublished evidence selections without rebuilding', t => {
  const root = fixture(t, { deployment: true })
  // Exercise the actual publication checks with published sources and their
  // destinations, keeping optional catalogs out of normative verification.
  for (const path of ['AGENTS.md', 'LICENSE', 'SECURITY.md', 'TRADEMARKS.md', 'THIRD_PARTY_LICENSES.md',
    '.github', '.agents', ...deploymentDirectories]) {
    cpSync(new URL(path, repository), join(root, path), { recursive: true,
      // Stage publication content independently of active development plans.
      // The publication gate still rejects plans in the actual proposed tree.
      // This fixture selects a review report below. Optional code-source
      // analyses are not publication inputs to that report, and may quote
      // upstream planning paths while their own editorial review is pending.
      filter: source => (path !== 'docs' || basename(source) !== 'plans') &&
        (path !== 'experts' || (basename(source) !== 'catalog' &&
          !(basename(source) === 'analyses' && basename(dirname(source)) === 'code-evidence') &&
          !source.endsWith('.json'))) })
  }
  stablePublicationFixture(root)
  publicationEvidenceFixture(root)
  // This fixture deliberately publishes one report only. Select the Explorer's
  // canonical Core/vector links, with its own synthetic human receipt; do not
  // pretend the omitted public research/code records remain available.
  const knowledge=JSON.parse(readFileSync(join(root,KNOWLEDGE_SELECTION),'utf8'))
  knowledge.selection=knowledge.selection.filter(s=>['core_reference','vector_requirement'].includes(s.family))
  writeFileSync(join(root,KNOWLEDGE_SELECTION),JSON.stringify(knowledge))
  const explorer=readKnowledge(root,{review:true})
  knowledge.approval={state:'recorded',by:'Synthetic fixture human',date:'2026-12-01',reference:'docs/institutional/decision-log.md#fixture-deployment-explorer',fingerprint:explorer.fingerprint}
  writeFileSync(join(root,KNOWLEDGE_SELECTION),JSON.stringify(knowledge))
  const decisionLog=join(root,'docs/institutional/decision-log.md')
  writeFileSync(decisionLog,readFileSync(decisionLog,'utf8')+'\n## Fixture deployment explorer\n\nknowledge.html '+explorer.fingerprint+'\n')
  // This isolated publication fixture intentionally replaces the public evidence
  // snapshot with one report. Portal publication integrity is tested separately
  // against a complete selected snapshot, including its no-catalog control.
  for (const page of [...new Set(PORTAL_PATHS.concat('learn/privacy.html'))]) {
    if (['learn/index.html','learn/network.html'].includes(page)) continue
    if(ABOUT_ALIASES[page]){
      writeFileSync(join(root,page),`<!doctype html><html lang="en"><head><title>Fixture compatibility destination</title><meta http-equiv="refresh" content="0; url=${ABOUT_ALIASES[page]}" /></head><body><h1>Continue to About</h1></body></html>`);continue
    }
    if(page==='learn/about.html'){
      // Portal-owned About keeps these actual source anchors in its technical notes.
      const source=renderLearnMarkdown(readFileSync(join(root,'README.md'),'utf8'),'README.md')
      const ids=[...new Set(['what','who','how','finkore',...source.headings.map(h=>h.id)])]
      writeFileSync(join(root,page),'<!doctype html><html lang="en"><head><title>Fixture About destination</title></head><body><h1>Public reading destination</h1>'+ids.map(id=>`<span id="${id}"></span>`).join('')+'</body></html>');continue
    }
    if(page==='learn/knowledge.html'){writeFileSync(join(root,page),'<!doctype html><html lang="en"><head><title>Fixture Explorer</title></head><body>'+explorer.body+'</body></html>');continue}
    // Minimal destinations keep this single-report fixture isolated from other
    // publication selections. Complete portal rendering has its own tests.
    const anchors=page==='learn/evidence.html'
      ? [...readFileSync(new URL(page,repository),'utf8').replace(globalHeader(page),'').matchAll(/\bid="([a-z0-9-]+)"/g)].map(([,id])=>`<span id="${id}"></span>`).join('')
      : ''
    writeFileSync(join(root,page), `<!doctype html><html lang="en"><head><title>Fixture destination</title></head><body><h1>Public reading destination</h1>${anchors}</body></html>`)
  }
  for (const asset of ['learn/feed.xml','learn/robots.txt','learn/sitemap.xml']) cpSync(new URL(asset,repository),join(root,asset))
  const fixturePackage=join(root,'package.json'), fixtureMetadata=JSON.parse(readFileSync(fixturePackage,'utf8'))
  fixtureMetadata.scripts['website:build']=fixtureMetadata.scripts['website:build'].replace(' && node docs/tools/build-learn-portal.js --write','')
  fixtureMetadata.scripts['learn:check']=fixtureMetadata.scripts['learn:check'].replace(' && node docs/tools/build-learn-portal.js --check','')
  writeFileSync(fixturePackage,JSON.stringify(fixtureMetadata))
  run(root, 'learn:build')
  // Roadmap has a route-specific interaction profile. Exercise its exact reader.
  writeFileSync(join(root, 'learn/roadmap.html'), renderRoadmap(root))
  const search = readFileSync(new URL('learn/search.html', repository), 'utf8')
  writeFileSync(join(root, 'learn/search.html'), versionLearnStylesheets(search, readLearnAssetVersion(root)))
  // The architectural reader's four public articles link further public articles
  // and topics. Retain the registered public subgraph, excluding held drafts.
  const editorial=JSON.parse(readFileSync(join(root,'docs/institutional/editorial/publications.json'),'utf8'))
  const publicArticles=editorial.publications.filter(p=>p.format==='article'&&p.visibility==='public')
  const articleDestinations=['publications.html',...publicArticles.map(p=>p.href),...new Set(editorial.publications.filter(p=>p.visibility==='public').flatMap(p=>p.topics).map(id=>'topic-'+id+'.html'))]
  for (const path of articleDestinations) {
    writeFileSync(join(root,'learn',path),versionLearnStylesheets(readFileSync(new URL('learn/'+path,repository),'utf8'),readLearnAssetVersion(root)))
  }
  // Public readers now link explicit canonical JSON artifacts. Copy real link
  // targets without loading their optional catalog pipelines into this check.
  const referenced=new Set()
  for (const path of pages) for (const match of readFileSync(join(root,path),'utf8').matchAll(/href="https:\/\/github\.com\/willgittens\/FinKore\/blob\/main\/([^"#]+\.json)(?:#[^"]*)?"/g)) referenced.add(match[1])
  for (const path of referenced) if(!existsSync(join(root,path))) {mkdirSync(dirname(join(root,path)),{recursive:true});cpSync(new URL(path,repository),join(root,path))}
  const built = snapshot(root)
  const version = readLearnAssetVersion(root)
  const workflow = readFileSync(new URL('.github/workflows/deploy-learn.yml', repository), 'utf8')
  const validation = workflow.match(/      - name: Verify the committed site\n        run: \|\n((?:          .+\n)+)/)?.[1]
  assert.ok(validation, 'The deployment must validate the committed site')
  assert.match(validation, /npm run verify/)
  assert.match(validation, /npm run learn:evidence:check/)
  assert.match(validation, /npm run release:check/)
  assert.match(validation, /git diff --exit-code -- learn\//)
  assert.doesNotMatch(validation, /learn:build|experts:(?:build|check)|python/)
  // The enclosing suite runs the full checks. This isolated fixture exercises
  // Learn validation only and skips dependency installation to stay local.
  const packagePath = join(root, 'package.json')
  const metadata = JSON.parse(readFileSync(packagePath, 'utf8'))
  metadata.scripts.verify = 'npm run learn:check'
  writeFileSync(packagePath, JSON.stringify(metadata))
  execFileSync('git', ['init', '--quiet', root], { stdio: 'pipe' })
  execFileSync('git', ['add', '.'], { cwd: root, stdio: 'pipe' })
  const commands = validation.split('\n').map(line => line.trim()).filter(line => line && !line.startsWith('npm ci ')).join('\n')
  const validate = () => execFileSync('sh', ['-ec', commands], { cwd: root, stdio: 'pipe' })
  validate()
  assert.equal(readLearnAssetVersion(root), version)
  assert.deepEqual(snapshot(root), built)
  const activePlanDirectory = join(root, releaseNegative.emptyPlanDirectory)
  mkdirSync(activePlanDirectory, { recursive: true })
  writeFileSync(join(activePlanDirectory, 'active-work.md'), '# Active working plan\n')
  assert.throws(validate, /planning artifact is forbidden/)
  rmSync(activePlanDirectory, { recursive: true })
  validate()
  const stale = built[2] + '\n'
  writeFileSync(join(root, pages[2]), stale)
  assert.throws(validate, /Learn pages are out of date/)
  assert.equal(readFileSync(join(root, pages[2]), 'utf8'), stale)
  assert.equal(readLearnAssetVersion(root), version)
  writeFileSync(join(root, pages[2]), built[2])

  const networkPath = join(root, 'learn/network.html')
  const network = readFileSync(networkPath, 'utf8')
  const broken = network.replace('</main>', '<p><a href="deployment-missing-page.html">Missing page</a></p></main>')
  writeFileSync(networkPath, broken)
  run(root, 'learn:check')
  assert.throws(validate, /broken or escaping HTML link: deployment-missing-page.html/)
  assert.equal(readFileSync(networkPath, 'utf8'), broken)
  writeFileSync(networkPath, network)

  const selectionPath = join(root, 'learn/evidence-selection.json')
  const selectionBytes = readFileSync(selectionPath, 'utf8')
  const selection = JSON.parse(selectionBytes)
  selection.selections.find(item => item.target_ids.length > 1).target_ids.pop()
  const unpublished = JSON.stringify(selection, null, 2) + '\n'
  const snapshotPath = join(root, 'learn/related-evidence.json')
  const snapshotBytes = readFileSync(snapshotPath, 'utf8')
  writeFileSync(selectionPath, unpublished)
  run(root, 'learn:check')
  run(root, 'release:check')
  assert.throws(validate, /Learn evidence snapshot is stale/)
  assert.equal(readFileSync(snapshotPath, 'utf8'), snapshotBytes)
  assert.equal(readFileSync(selectionPath, 'utf8'), unpublished)
  assert.deepEqual(snapshot(root), built)
  assert.equal(readLearnAssetVersion(root), version)
  writeFileSync(selectionPath, selectionBytes)

  // Published readers and deployment retain their independent snapshot when
  // the optional global catalog is absent. A malformed present index still fails.
  const globalPath = join(root, 'experts/traceability.json')
  const globalBytes = readFileSync(globalPath, 'utf8')
  writeFileSync(globalPath, '{}')
  assert.throws(validate, /Unsupported Experts editorial selection format/)
  rmSync(globalPath)
  validate()
  assert.equal(readFileSync(snapshotPath, 'utf8'), snapshotBytes)
  assert.deepEqual(snapshot(root), built)
  writeFileSync(globalPath, globalBytes)
})

test('replaces an old stylesheet query once and preserves non-CSS references', () => {
  const version = '00000000-0000-4000-8000-000000000001'
  const other = '<link rel="icon" href="img/icon.png" /><a href="css/styles.css">Source</a><script src="js/coredoc.js" defer></script>'
  const html = versionLearnStylesheets('<link rel="stylesheet" href="css/styles.css?old=1&amp;v=old" />' + other, version)
  assert.equal(html, `<link rel="stylesheet" href="css/styles.css?v=${version}" />${other}`)
  assert.throws(() => versionLearnStylesheets(html, 'invalid'), /Invalid Learn CSS build version/)
})

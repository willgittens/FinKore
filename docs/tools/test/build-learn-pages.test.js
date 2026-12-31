// SPDX-License-Identifier: MPL-2.0
/** Tests generated documentation, link routing and drift detection without financial execution. */
import { globalHeader, primaryNavigation } from '../learn-header.js'
import assert from 'node:assert/strict'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { LEARN_PAGES, LEARN_EDITORIAL_PAGES, GITHUB_FILE_BASE_URL, buildLearnPages, learnLink, renderLearnMarkdown, renderLearnPage } from '../build-learn-pages.js'
import { interviewTranscript } from '../learn-interviews.js'
import { validateReleaseContent } from '../check-release-content.js'
import { readLearnAssetVersion, refreshLearnAssetVersion } from '../build-learn-assets.js'
import { decorateArchitectureDiagrams, decorateArchitecturePilotNavigation, renderArchitectureOverview } from '../learn-architecture.js'

const repository = new URL('../../../', import.meta.url)
function put(root, path, content) {
  mkdirSync(dirname(join(root, path)), { recursive: true })
  writeFileSync(join(root, path), content)
}
function fixture(t, { publication = false } = {}) {
  const root = mkdtempSync(join(tmpdir(), 'finkore-learn-pages-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  for (const page of LEARN_PAGES) put(root, page.source, readFileSync(new URL(page.source, repository), 'utf8'))
  // The registered prompt reader validates its complete approved financial-source set.
  for (const path of ['docs/coreDoc', 'conformance', 'agentic', 'learn/img/interviews', 'learn/img/legacy']) cpSync(new URL(path, repository), join(root, path), { recursive: true })
  put(root, 'learn/js/prompts.js', readFileSync(new URL('learn/js/prompts.js', repository), 'utf8'))
  put(root, 'docs/institutional/decision-log.md', readFileSync(new URL('docs/institutional/decision-log.md', repository), 'utf8'))
  put(root, 'docs/institutional/editorial/publications.json', readFileSync(new URL('docs/institutional/editorial/publications.json', repository), 'utf8'))
  put(root, 'learn/index.html', '<h1>Keep this content</h1><link rel="stylesheet" href="css/styles.css" /><nav aria-label="Primary navigation"><a href="#start">Start reading</a></nav><a href="../LICENSING.md">License</a><a href="../spec/README.md#status">Spec</a><a href="../conformance/README.md">Cases</a><a href="../LICENSE">Full license</a>')
  for (const page of LEARN_EDITORIAL_PAGES.filter(page => page !== 'learn/index.html')) put(root, page, readFileSync(new URL(page, repository), 'utf8'))
  refreshLearnAssetVersion(root)
  if (publication) {
    // The architectural reader selects canonical publication metadata. A release
    // fixture containing that registry must retain its real source/permission
    // inputs too; missing schemas must not mask the release diagnostics tested.
    for (const path of ['docs','spec','conformance','agentic']) cpSync(new URL(path, repository), join(root,path), {recursive:true})
    const registry=JSON.parse(readFileSync(new URL('docs/institutional/editorial/publications.json',repository),'utf8'))
    for (const path of new Set(registry.publications.flatMap(p=>p.sources.map(s=>s.path)))) {
      mkdirSync(dirname(join(root,path)),{recursive:true});cpSync(new URL(path,repository),join(root,path))
    }
    for (const path of ['AGENTS.md','BRANDING.md','CONTRIBUTING.md','FOR_DESIGNERS.md','LICENSE','LICENSING.md','NOTICE.md','README.md','SECURITY.md','THIRD_PARTY_LICENSES.md','TRADEMARKS.md','package.json']) put(root,path,readFileSync(new URL(path,repository),'utf8'))
  }
  return root
}

test('keeps site readers and assets local and routes repository files to GitHub', () => {
  assert.equal(learnLink('docs/implementation-guide.md', 'coreDoc/core-doc.md'), 'coredoc.html')
  assert.equal(learnLink('README.md', './docs/releases/README.md#draft-01'), 'releases.html#draft-01')
  assert.equal(learnLink('docs/coreDoc/core-doc.md', '../releases/README.md'), 'releases.html')
  assert.equal(learnLink('README.md', './LICENSING.md'), 'licensing.html')
  assert.equal(learnLink('README.md', './experts/legacy/README.md'), 'legacy.html')
  assert.equal(learnLink('experts/legacy/README.md', './interviews/001-elaine-richardson.md'), 'legacy-001-elaine-richardson.html')
  assert.equal(learnLink('experts/legacy/interviews/001-elaine-richardson.md', '../README.md#interviews'), 'legacy.html#interviews')
  assert.equal(learnLink('README.md', './spec/money/README.md#scope'), 'spec-money.html#scope')
  assert.equal(learnLink('README.md', './conformance/README.md'), 'conformance.html')
  assert.equal(learnLink('README.md', './agentic/README.md'), 'agentic.html')
  assert.equal(learnLink('docs/coreDoc/core-doc.md', '../../spec/money/rounding.md'), 'spec-money-rounding.html')
  assert.equal(learnLink('README.md', './conformance/manifest.json'), GITHUB_FILE_BASE_URL + 'conformance/manifest.json')
  assert.equal(learnLink('README.md', './LICENSE'), GITHUB_FILE_BASE_URL + 'LICENSE')
  assert.equal(learnLink('CONTRIBUTING.md', '.github/CODEOWNERS'), GITHUB_FILE_BASE_URL + '.github/CODEOWNERS')
  assert.equal(learnLink('README.md', './learn/img/Finkore.png'), 'img/Finkore.png')
  assert.equal(learnLink('README.md', './learn/index.html#core-explorer'), 'index.html#core-explorer')
  assert.equal(learnLink('README.md', '#local'), '#local')
  for (const href of ['javascript:alert', '../../../outside.md', '/etc/passwd', 'https://example.org/" onclick="bad']) {
    assert.throws(() => learnLink('README.md', href), /Unsupported|Escaping/)
  }
})

test('preserves code, ordered list continuations, inline wording, tables and heading fragments', () => {
  const doc = renderLearnMarkdown('# Guide\n\n## A question?\n\n1. Read [CoreDoc](docs/coreDoc/core-doc.md).\n   Keep **exact `values`**.\n2. Observe.\n\n| Topic | Detail |\n| --- | --- |\n| A | <b> & value |\n\n```text\nx < y\n\nkeep blank lines\n```\n\n## A question?\n', 'README.md')
  assert.match(doc.html, /<ol><li>Read <a href="coredoc.html">CoreDoc<\/a>\. Keep <strong>exact <code>values<\/code><\/strong>\.<\/li><li>Observe\.<\/li><\/ol>/)
  assert.match(doc.html, /<td>&lt;b&gt; &amp; value<\/td>/)
  assert.match(doc.html, /<pre><code class="language-text">x &lt; y\n\nkeep blank lines<\/code><\/pre>/)
  const external = renderLearnMarkdown('# Guide\n\n[Rule](spec/money/rounding.md#requirements)', 'README.md')
  assert.ok(external.html.includes('href="spec-money-rounding.html#requirements"'))
  assert.deepEqual(doc.headings.map(h => h.id), ['a-question', 'a-question-1'])
  for (const malformed of ['# Title\n\n```text\nunclosed', '# Title\n\n| A | B |\n| --- |\n| x | y |', '# Title\n\n> > unsupported', '# Title\n\n<script>unsafe</script>']) {
    assert.throws(() => renderLearnMarkdown(malformed, 'README.md'), /Unclosed|Unsupported/)
  }
})

test('renders paragraph blockquotes with safe inline content and preserves surrounding blocks', () => {
  const render = content => renderLearnMarkdown(`# Guide\n\n${content}`, 'README.md')
  const doc = render('Before.\n> FinKore Core 2.0.2 stable.\n> See [status](./spec/README.md#status).\n>\n> Keep **format `versions`** separate.\n\nAfter.\n\n## Next step\n')
  assert.match(doc.html, /<p>Before\.<\/p>\n<blockquote><p>FinKore Core 2\.0\.2 stable\. See /)
  assert.ok(doc.html.includes('href="specification.html#status"'))
  assert.match(doc.html, /<p>Keep <strong>format <code>versions<\/code><\/strong> separate\.<\/p><\/blockquote>\n<p>After\.<\/p>/)
  assert.deepEqual(doc.headings.map(h => h.id), ['next-step'])
  assert.match(render('> <script>unsafe</script> & value').html, /&lt;script&gt;unsafe&lt;\/script&gt; &amp; value/)
  for (const href of ['javascript:alert', '../../../outside.md']) {
    assert.throws(() => render(`> [unsafe](${href})`), /Unsupported|Escaping/)
  }
  for (const content of ['> > Nested', '> ## Heading', '> - List', '> 1. List', '> ```text', '> | Table |', '>     Indented code']) {
    assert.throws(() => render(content), /Unsupported Learn blockquote/)
  }
})

test('preserves interview emphasis, hard breaks, thematic breaks and safe profile links', () => {
  const doc = renderLearnMarkdown('# Interview\n\n**Name:** Elaine  \n**Profile:** https://www.linkedin.com/in/example/  \n**Series:** Legacy\n\n*An editorial note with **distinct wording**.*\n\n---\n\n[https://finkore.dev](https://finkore.dev)\n\nSee https://finkore.dev/.', 'experts/legacy/interviews/example.md')
  assert.match(doc.html, /<strong>Name:<\/strong> Elaine<br \/>\n<strong>Profile:<\/strong> <a href="https:\/\/www.linkedin.com\/in\/example\/" target="_blank" rel="noopener noreferrer">/)
  assert.match(doc.html, /<em>An editorial note with <strong>distinct wording<\/strong>\.<\/em>/)
  assert.match(doc.html, /<hr \/>/)
  assert.match(doc.html, /<p><a href="https:\/\/finkore.dev" target="_blank" rel="noopener noreferrer">https:\/\/finkore.dev<\/a><\/p>/)
  assert.match(doc.html, /<p>See <a href="https:\/\/finkore.dev\/" target="_blank" rel="noopener noreferrer">https:\/\/finkore.dev\/<\/a>\.<\/p>/)
  assert.doesNotMatch(doc.html, /<a\b[^>]*>\s*<a\b/)
  const unsafe = renderLearnMarkdown('# Interview\n\n*<script>unsafe</script>*\n\nhttps://example.org/\"onclick=bad', 'experts/legacy/README.md')
  assert.doesNotMatch(unsafe.html, /<script| onclick=/)
  assert.match(unsafe.html, /&lt;script&gt;/)
  assert.throws(() => renderLearnMarkdown('# Interview\n\n*[Profile](javascript:alert)*', 'experts/legacy/README.md'), /Unsupported/)
})

test('connects the illustrated rounding example to the existing walkthrough', () => {
  const overview = renderArchitectureOverview('https://github.com/willgittens/FinKore/blob/main/')
  assert.match(overview, /id="rounding-example"[\s\S]*?10\.005 EUR[\s\S]*?href="where-to-start.html#walk-through-one-rounding-case"/)
  const start = readFileSync(new URL('../../../docs/where-to-start.md', import.meta.url), 'utf8')
  assert.match(start, /^## Walk through one rounding case$/m)
})

test('publishes registered Legacy sources with return links and question navigation, excluding unregistered drafts and the invitation', t => {
  const root = fixture(t)
  put(root, 'experts/legacy/interviews/002-draft.md', '# Private draft\n\nUnapproved content.')
  put(root, 'experts/legacy/INTERVIEW-TEMPLATE.md', 'Invitation only; not a public reader.')
  buildLearnPages(root)
  const archive = readFileSync(join(root, 'learn/legacy.html'), 'utf8')
  const interview = readFileSync(join(root, 'learn/legacy-001-elaine-richardson.html'), 'utf8')
  assert.match(archive, /href="legacy-001-elaine-richardson.html">Elaine Richardson<\/a>/)
  assert.match(archive, /href="network.html#legacy"/)
  assert.match(archive, /<em>Only interviews approved for publication are listed here\.<\/em>/)
  assert.match(interview, /href="legacy.html#interviews"/)
  assert.match(interview, /href="#1-first-tell-us[^\"]*"><span>01<\/span>Finding a way into finance/)
  assert.match(interview, /<strong>Status:<\/strong> Approved by Interviewee on 12\.11\.2026 17:46 Berlin Time/)
  assert.match(interview, /<em>The interviewee shared additional context[\s\S]+?<\/em>/)
  assert.match(interview, /not a quotation or paraphrase of the withheld account/)
  assert.match(interview, /<hr \/>/)
  assert.doesNotMatch(archive + interview, /class="(?:core-sidebar|learn-document-links|learn-document-prose)"/)
  assert.match(interview, /aria-label="Interview navigation"/)
  assert.match(interview, /class="legacy-mobile-index"/)
  assert.match(archive, /class="legacy-feature"/)
  assert.match(archive, /<h2 id="editorial-principles">Editorial principles<\/h2><div class="legacy-prose"><p><strong>Consent and review\.<\/strong>[\s\S]*?<\/p><\/div><details/)
  assert.match(archive, /The GitHub discussion is public\. Start with the <a href="https:\/\/github\.com\/willgittens\/FinKore\/discussions\/42"/)
  assert.equal(LEARN_PAGES.some(page => /002-draft|INTERVIEW-TEMPLATE/.test(page.source)), false)
  assert.doesNotMatch(archive + interview, /Unapproved content|Invitation only/)
  const archivePage = LEARN_PAGES.find(page => page.presentation === 'legacy-archive')
  const source = readFileSync(join(root, archivePage.source), 'utf8')
  assert.throws(() => renderLearnPage(archivePage, source.replace('migrations,', 'settlement,'), readLearnAssetVersion(root)), /index topics differ/)
  assert.throws(() => renderLearnPage(archivePage, source.replace('001-elaine-richardson.md', '002-draft.md'), readLearnAssetVersion(root)), /registered interviews/)
})

test('editorial interview rendering retains every question, response, omission note and anchor from the canonical text', () => {
  const page = LEARN_PAGES.find(page => page.presentation === 'legacy-interview')
  const markdown = readFileSync(new URL(page.source, repository), 'utf8')
  const doc = renderLearnMarkdown(markdown, page.source)
  const html = renderLearnPage(page, markdown, '00000000-0000-4000-8000-000000000001')
  const canonical = doc.html.slice(doc.html.indexOf('<h2'))
  const prose = interviewTranscript(html)
  const normalize = text => text.replace(/>\s+</g, '><').trim()
  assert.equal(normalize(prose), normalize(canonical))
  const preamble = doc.html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>\n?/, '').split('<h2')[0]
  assert.ok(html.includes(preamble))
  assert.match(html, /id="finkore-legacy-archive-interview-001">Elaine <em>Richardson<\/em><\/h1>/)
  assert.match(html, /New to FinKore\?/)
  assert.throws(() => renderLearnPage(page, markdown.replace(page.interview.quote, 'Changed response.'), '00000000-0000-4000-8000-000000000001'), /quotation differs/)
  assert.throws(() => renderLearnPage(page, markdown.replace(page.interview.featureQuote, 'Changed financial excerpt.'), '00000000-0000-4000-8000-000000000001'), /quotation differs/)
  assert.throws(() => renderLearnPage(page, markdown + '\n### An extra question\n', '00000000-0000-4000-8000-000000000001'), /chapter labels/)
})

test('Research retains attributable findings, scope limits and a separate follow-up queue', () => {
  const page = LEARN_PAGES.find(page => page.presentation === 'research-archive')
  const markdown = readFileSync(new URL(page.source, repository), 'utf8')
  const render = source => renderLearnPage(page, source, '00000000-0000-4000-8000-000000000001')
  const html = render(markdown)
  assert.equal([...html.matchAll(/class="research-finding"/g)].length, 23)
  assert.equal([...html.matchAll(/class="research-topic"/g)].length, 6)
  assert.match(html.replace(globalHeader(page.output), ''), /<a href="research.html" aria-current="page">Research Notes<\/a>/)
  assert.match(html, /14 considerations need more evidence; 1 is not recommended for reuse/)
  assert.match(html, /id="rev-0001"[\s\S]*Higher accuracy may be used for internal calculations\./)
  assert.match(html, /Mikhaylov Bogdan; Omorov Akzholbek; Izripov Iusup/)
  assert.match(html, /Physical PDF p\. 5; printed p\. 86/)
  assert.match(html, /HTML §4\.5[\s\S]*PDF page not available/)
  assert.match(html, /<strong>Reading extent:<\/strong> Selected passages/)
  assert.match(html, /<strong>Conditions and limits\.<\/strong>/)
  assert.match(html, /<strong>FinKore benefit\.<\/strong>/)
  assert.match(html, /class="research-evidence"><summary>Study, source &amp; scope/)
  const reader = html.replace(globalHeader('learn/research.html'), '')
  assert.deepEqual(reader.match(/<script\b[^>]*>/g), ['<script src="js/research-reader.js" defer>'])
  assert.doesNotMatch(reader, /<form| on\w+=|<article[^>]+id="rev-0003"|(?:href|src)="\.\.\//)
  assert.doesNotMatch(reader.split('<!-- Research archive -->')[1], /<article[^>]+id="rev-0003"|<script|<input|<button|(?:href|src)="\.\.\//)
  assert.throws(() => render(markdown.replace('### REV-0002 —', '### REV-0001 —')), /unique review IDs/)
  assert.throws(() => render(markdown.replace('- **Location:** Physical PDF p. 5;', '- **Missing locator:** Physical PDF p. 5;')), /Incomplete Research attribution/)
  assert.throws(() => render(markdown.replace('https://ppublishing.org/media/uploads/journals/article/EJT-4-26_p82-90.pdf', 'javascript:alert')), /Unsupported Learn link/)
})

test('Reviews publishes registered reports with their complete canonical interview and comparison anchors', t => {
  const root = fixture(t)
  put(root, 'experts/reviews/reports/002-draft.md', '# Unregistered specialist draft\n\nPrivate response.')
  buildLearnPages(root)
  const archive = readFileSync(join(root, 'learn/reviews.html'), 'utf8')
  const page = LEARN_PAGES.find(page => page.presentation === 'review-report')
  const markdown = readFileSync(join(root, page.source), 'utf8')
  const html = readFileSync(join(root, page.output), 'utf8')
  const canonical = renderLearnMarkdown(markdown, page.source).html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>\n?/, '')
  const story = html.match(/<article class="legacy-story review-story"[^>]*>([\s\S]*?)<\/article>/)[1]
  assert.equal(story, canonical)
  assert.match(archive, /href="review-001-vandeir-silva.html">Vandeir Silva/)
  assert.match(html, /href="reviews.html#reports"/)
  assert.match(html, /Mobile report navigation/)
  assert.match(html, /translation[\s\S]*Portuguese/i)
  for (let number = 1; number <= 22; number++) assert.ok(html.includes(`id="er-0001-q${String(number).padStart(2, '0')}"`))
  for (let number = 1; number <= 12; number++) assert.ok(html.includes(`id="er-0001-f${String(number).padStart(2, '0')}"`))
  for (const area of ['accounting', 'audit', 'approvals', 'legal', 'payments', 'tax', 'identity', 'risk']) assert.ok(archive.includes(`id="review-${area}-title"`))
  assert.doesNotMatch(archive + html, /Unregistered specialist draft|Private response/)
  const render = text => renderLearnPage(page, text, readLearnAssetVersion(root))
  assert.throws(() => render(markdown.replace('**Specialist:** Vandeir Silva', '**Specialist:** Someone Else')), /name or quotation differs/)
  assert.throws(() => render(markdown.replaceAll(page.review.quote, 'Changed interview excerpt.')), /name or quotation differs/)
  assert.throws(() => render(markdown.replace('er-0001-q22', 'er-0001-q23')), /complete, sequential interview/)
  const index = LEARN_PAGES.find(page => page.presentation === 'review-archive')
  const source = readFileSync(join(root, index.source), 'utf8')
  assert.throws(() => renderLearnPage(index, source.replace('001-vandeir-silva.md', '002-draft.md'), readLearnAssetVersion(root)), /registered reports/)
})

test('stable source anchors render safely and cannot duplicate an existing destination', () => {
  const source = '# Report\n\n<a id="interview"></a>\n## Interview\n\n<a id="er-0001-q01"></a>\n### First question\n\nAnswer.'
  const doc = renderLearnMarkdown(source, 'experts/reviews/reports/example.md')
  assert.match(doc.html, /<span id="interview"><\/span>\n<h2 id="interview-1">/)
  assert.match(doc.html, /<span id="er-0001-q01"><\/span>/)
  assert.throws(() => renderLearnMarkdown(source + '\n\n<a id="interview"></a>', 'example.md'), /Duplicate Learn anchor/)
  assert.throws(() => renderLearnMarkdown('# Report\n\n<a id="safe" onclick="bad"></a>', 'example.md'), /Unsupported Learn block/)
})

test('heading suffixes avoid explicit anchors and previously generated IDs', () => {
  for (const [body, expected] of [
    ['<a id="interview-1"></a>\n## Interview\n\n## Interview', ['report', 'interview-1', 'interview', 'interview-2']],
    ['<a id="interview"></a>\n<a id="interview-1"></a>\n## Interview\n\n## Interview', ['report', 'interview', 'interview-1', 'interview-2', 'interview-3']],
    ['## Topic\n\n## Topic\n\n## Topic-1\n\n## Topic', ['report', 'topic', 'topic-1', 'topic-1-1', 'topic-2']],
  ]) {
    const doc = renderLearnMarkdown(`# Report\n\n${body}`, 'example.md')
    const ids = [...doc.html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1])
    assert.deepEqual(ids, expected)
    assert.equal(new Set(ids).size, ids.length)
    for (const heading of doc.headings) assert.ok(ids.includes(heading.id))
  }
  assert.throws(() => renderLearnMarkdown('# Report\n\n## Topic\n\n## Topic\n\n<a id="topic-1"></a>', 'example.md'), /Duplicate Learn anchor: topic-1/)
})

test('Experts groups three independent collections and Reviews preserves the existing discussion destinations', t => {
  const root = fixture(t)
  buildLearnPages(root)
  const network = readFileSync(join(root, 'learn/network.html'), 'utf8')
  const collections = network
  for (const path of ['academic', 'legacy', 'reviews']) assert.ok(collections.includes(`href="${path}.html"`))
  assert.match(collections, /id="contributors"/)
  assert.match(collections, /id="legacy"/)
  assert.match(collections, /id="expert-review"/)
  assert.doesNotMatch(network, /Five initiatives|class="section expert-review"/)
  const reviews = readFileSync(join(root, 'learn/reviews.html'), 'utf8')
  assert.match(reviews.replace(globalHeader('learn/reviews.html'), ''), /<a href="reviews.html" aria-current="page">Expert Reviews<\/a>/)
  for (let id = 32; id <= 39; id++) assert.ok(reviews.includes(`href="https://github.com/willgittens/FinKore/discussions/${id}"`))
  assert.match(reviews, /does not automatically constitute normative approval/)
})

test('renders GitHub theme logos as one light-surface image and rejects unsafe or incomplete pairs', () => {
  const markup = `<p align="center">
  <img src="./learn/img/Finkore.png#gh-light-mode-only"
       alt="FinKore" width="480" />
  <img src="./learn/img/Finkore_White.png#gh-dark-mode-only"
       alt="FinKore" width="480" />
</p>`
  const render = content => renderLearnMarkdown(`# Guide\n\n${content}`, 'README.md').html
  const html = render(markup)
  assert.match(html, /src="img\/Finkore\.png" alt="FinKore" width="480"/)
  assert.equal([...html.matchAll(/<img\b/g)].length, 1)
  assert.doesNotMatch(html, /gh-(?:light|dark)-mode-only|Finkore_White/)
  for (const invalid of [
    markup.replace('./learn/img/Finkore_White.png', 'javascript:alert(1)'),
    markup.replace('gh-dark-mode-only', 'gh-light-mode-only'),
    markup.replace('alt="FinKore"', 'alt="Different logo"'),
    markup.replace('</p>', '<script>unsafe</script>\n</p>'),
  ]) {
    assert.throws(() => render(invalid), /Unsupported Learn/)
  }
})

test('founder portfolio opens with eligible credited investigations and retains the six case anchors', t => {
  const root = fixture(t)
  const page = LEARN_PAGES.find(page => page.presentation === 'founder-portfolio')
  const source = readFileSync(new URL(page.source, repository), 'utf8')
  const render = (markdown = source) => renderLearnPage(page, markdown, readLearnAssetVersion(root), { root })
  const registryPath = 'docs/institutional/editorial/publications.json'
  const registry = JSON.parse(readFileSync(join(root, registryPath), 'utf8'))
  const html = render()
  assert.match(html, /id="portfolio-investigations"[\s\S]*Melissa Monfre dos Santos[\s\S]*href="article-kofbank-case-study.html"[\s\S]*Leandro Moraes[\s\S]*href="article-java-payment-core-case-study.html"[\s\S]*id="engineering-decisions-behind-finkore"/)
  assert.match(html, /href="https:\/\/github\.com\/willgittens\/FinKore\/discussions\/29" target="_blank" rel="noopener noreferrer"/)
  assert.match(html, /href="about\.html#who">Find Will’s professional contact on About/)
  const compat = [
    ['case-a-financial-domain-complexity', 'making-monetary-rounding-predictable'],
    ['case-b-engineering-architecture', 'keeping-a-financial-contract-portable'],
    ['case-c-research-methodology', 'comparing-real-allocation-policies'],
    ['case-d-multidisciplinary-collaboration', 'bringing-banking-practice-into-approval-design'],
    ['case-e-legacy-preservation', 'preserving-business-knowledge-through-modernization'],
    ['case-f-ai-assisted-engineering', 'making-ai-assisted-engineering-reviewable'],
  ]
  for (const [anchor, slug] of compat) {
    assert.ok(html.includes(`id="${anchor}"`), anchor)
    assert.ok(html.includes(`<h3 id="${slug}">`), slug)
  }
  registry.publications.find(record => record.id === 'PUB-0023').visibility = 'restricted'
  put(root, registryPath, JSON.stringify(registry))
  const oneCase = render()
  assert.doesNotMatch(oneCase, /Melissa Monfre dos Santos|id="kofbank"|article-kofbank-case-study/)
  assert.match(oneCase, /id="portfolio-investigations"[\s\S]*id="java-payment-core"/)
  registry.publications.find(record => record.id === 'PUB-0024').status = 'withdrawn'
  put(root, registryPath, JSON.stringify(registry))
  assert.doesNotMatch(render(), /id="portfolio-investigations"|id="java-payment-core"|discussions\/29/)
  assert.throws(() => render(source.replace('## Featured engineering investigations', '## Featured investigations')), /portfolio investigation/i)
})

test('generates registered canonical documents deterministically and checks drift without writing', t => {
  const root = fixture(t)
  assert.throws(() => buildLearnPages(root, { check: true }), /out of date/)
  assert.deepEqual(buildLearnPages(root), { pages: LEARN_PAGES.length })
  const home = readFileSync(join(root, 'learn/index.html'), 'utf8')
  assert.match(home, /Keep this content/)
  assert.ok(home.includes(primaryNavigation('learn/index.html')))
  assert.match(home, /href="network.html">Network<\/a>/)
  assert.match(home, /href="licensing.html"/)
  assert.ok(home.includes('href="specification.html#status"'))
  assert.ok(home.includes('href="conformance.html"'))
  assert.ok(home.includes(`href="${GITHUB_FILE_BASE_URL}LICENSE" target="_blank" rel="noopener noreferrer"`))
  assert.doesNotMatch(home, /(?:href|src)="\.\.\//)
  for (const page of LEARN_PAGES) {
    const source = readFileSync(join(root, page.source), 'utf8')
    const full = readFileSync(join(root, page.output), 'utf8')
    assert.equal(full, renderLearnPage(page, source, readLearnAssetVersion(root)))
    assert.ok(full.includes(globalHeader(page.output)))
    const html = full.replace(globalHeader(page.output), '')
    if (page.presentation === 'legacy-interview') {
      assert.match(html, /<body class="interview-page">/)
      assert.match(html, /href="css\/interview.css\?v=/)
      assert.doesNotMatch(html, /href="css\/(?:legacy|coredoc|documents).css|<form/)
      assert.deepEqual(html.match(/<script\b[^>]*>/g), ['<script type="module" src="js/interview.js">'])
      assert.match(html, /<button type="button" data-js class="primary" id="quick">Copy prompt<\/button>/)
    } else if (page.presentation === 'legacy-archive') {
      assert.match(html, /<body class="legacy-index-page">/)
      assert.match(html, /href="css\/legacy-index.css\?v=/)
      assert.doesNotMatch(html, /href="css\/(?:legacy|coredoc|documents|interview).css|<form/)
      assert.deepEqual(html.match(/<script\b[^>]*>/g), ['<script type="module" src="js/legacy-index.js">'])
      assert.match(html, /<button type="button" data-js id="compare-visible">/)
    } else if ( page.presentation?.startsWith('review-') || page.presentation === 'research-archive') {
      assert.match(html, /class="legacy-page /)
      assert.match(html, /href="css\/legacy.css\?v=/)
      assert.doesNotMatch(html, /href="css\/(?:coredoc|documents).css/)
    } else if (page.presentation === 'engineering-prompts') {
      assert.match(html, /aria-label="Engineering scenarios"/)
      assert.match(html, /<article id="engineering-prompt-reader"/)
      assert.match(html, /<script src="js\/prompts\.[a-f0-9]{64}\.js" defer><\/script>/)
      assert.equal((html.match(/<button\b/g) ?? []).length, 3)
      assert.doesNotMatch(html, /<form\b/)
    } else {
      assert.match(html, /aria-label="Table of contents"/)
      assert.match(html, /<details class="learn-document-index">/)
    }
    assert.ok(html.includes(`href="${GITHUB_FILE_BASE_URL}${page.source}" target="_blank" rel="noopener noreferrer"`))
    assert.doesNotMatch(html, /(?:href|src)="\.\.\//)
    if (page.output === 'learn/agentic.html') {
      assert.deepEqual(html.match(/<script\b[^>]*>/g), ['<script type="module" src="js/agentic.js">'])
      assert.doesNotMatch(html, /<form|onclick=/)
    } else if (page.presentation === 'architecture') {
      assert.deepEqual(html.match(/<script\b[^>]*>/g), ['<script type="module" src="js/architecture.js">'])
      assert.doesNotMatch(html, /<form|onclick=/)
    } else if (page.output === 'learn/releases.html') {
      assert.deepEqual(html.match(/<script\b[^>]*>/g), ['<script src="js/release-reader.js" defer>'])
      assert.match(html, /<details class="release-notes-source" id="history">/)
      assert.doesNotMatch(html, /<form| on\w+=/)
    } else if (page.output === 'learn/implementation-guide.html') {
      assert.deepEqual(html.match(/<script\b[^>]*>/g), ['<script src="js/implementation-reader.js" defer>'])
      assert.match(html, /<details class="implementation-source" id="technical">/)
      assert.doesNotMatch(html, /<form| on\w+=/)
    } else if (page.output === 'learn/contributing.html') {
      assert.deepEqual(html.match(/<script\b[^>]*>/g), ['<script src="js/contributing-reader.js" defer>'])
      assert.match(html, /<details class="contribution-source" id="original">/)
      assert.doesNotMatch(html, /<form| on\w+=/)
    } else if (page.output === 'learn/conformance.html') {
      assert.deepEqual(html.match(/<script\b[^>]*>/g), ['<script src="js/conformance.js" defer>'])
      assert.match(html, /<summary>Full conformance reference<\/summary>/)
      assert.doesNotMatch(html, /<button|<form|onclick=/)
    } else if (page.output === 'learn/specification.html') {
      assert.deepEqual(html.match(/<script\b[^>]*>/g), ['<script type="module" src="js/specifications.js">'])
      assert.doesNotMatch(html, /<button|<form/)
    } else if (page.presentation === 'review-report') {
      assert.deepEqual(html.match(/<script\b[^>]*>/g), ['<script src="js/report-reader.js" defer>'])
      assert.doesNotMatch(html, /<form| on\w+=/)
    } else if (page.presentation === 'review-archive') {
      assert.deepEqual(html.match(/<script\b[^>]*>/g), ['<script src="js/reviews-reader.js" defer>'])
      assert.doesNotMatch(html, /<form| on\w+=/)
    } else if (page.presentation === 'research-archive') {
      assert.deepEqual(html.match(/<script\b[^>]*>/g), ['<script src="js/research-reader.js" defer>'])
      assert.doesNotMatch(html, /<form| on\w+=/)
    } else if (!['engineering-prompts','legacy-interview','legacy-archive'].includes(page.presentation)) assert.doesNotMatch(html, /<script|<button|<form/)
    assert.ok(full.includes(primaryNavigation(page.output)))
    buildLearnPages(root)
    assert.equal(readFileSync(join(root, page.output), 'utf8'), full)
    for (const [path, original, changed] of [[page.output, full, full + '\n'], [page.source, source, source + '\nAn editorial addition.\n']]) {
      writeFileSync(join(root, path), changed)
      // Receipt-bound chapter drift is rejected before output comparison.
      const diagnostic = page.presentation === 'architecture' && path === page.source ? /Architecture chapter lacks current exact human acceptance/ : /out of date|Prompt library: exact source\/version approval is stale/
      assert.throws(() => buildLearnPages(root, { check: true }), diagnostic)
      assert.equal(readFileSync(join(root, path), 'utf8'), changed)
      writeFileSync(join(root, path), original)
    }
  }
  buildLearnPages(root, { check: true })
  const networkPath = join(root, 'learn/network.html')
  const network = readFileSync(networkPath, 'utf8')
  assert.match(network, /href="network.html" aria-current="page">Network<\/a>/)
  const originalNetwork = readFileSync(new URL('learn/network.html', repository), 'utf8')
  assert.equal(network.match(/<main\b[\s\S]*?<\/main>/)[0], originalNetwork.match(/<main\b[\s\S]*?<\/main>/)[0])
  for (const staleNetwork of [network.replace('aria-current="page"', ''), network.replace(/network-edition.css\?v=[^"]+/, 'network-edition.css?v=invalid')]) {
    writeFileSync(networkPath, staleNetwork)
    assert.throws(() => buildLearnPages(root, { check: true }), /learn\/network.html/)
    assert.equal(readFileSync(networkPath, 'utf8'), staleNetwork)
    buildLearnPages(root)
    assert.equal(readFileSync(networkPath, 'utf8'), network)
  }
  writeFileSync(join(root, 'learn/index.html'), home.replace('licensing.html', '../LICENSING.md'))
  assert.throws(() => buildLearnPages(root, { check: true }), /learn\/index.html/)
})

test('publication accepts synchronized release history but rejects changed history or unsafe external links', t => {
  const root = fixture(t, { publication: true })
  buildLearnPages(root)
  const diagnostics = () => {
    try { validateReleaseContent(root); return '' } catch (error) { return error.message }
  }
  // Collect all diagnostics for each individual mutation in one validation.
  // Restore the exact input before changing another page.
  const changedDiagnostics = (path, original, changed) => {
    assert.notEqual(changed, original, path)
    writeFileSync(path, changed)
    try {
      const result = diagnostics()
      assert.equal(readFileSync(path, 'utf8'), changed)
      return result
    } finally {
      writeFileSync(path, original)
    }
  }
  // This small fixture lacks the full release tree; inspect the relevant diagnostics.
  const initial = diagnostics()
  assert.doesNotMatch(initial, /learn\/releases.html:.*(?:stale|retired|unfinished)/)
  assert.doesNotMatch(initial, /HTML link must name a local destination/)
  const page = LEARN_PAGES.find(p => p.label === 'Release Notes')
  const html = readFileSync(join(root, page.output), 'utf8')
  const directoryLink = html.match(/<a href="https:\/\/github.com\/willgittens\/FinKore\/discussions"[^>]*>[^<]+<\/a>/)[0]
  const link = changedDiagnostics(join(root, page.output), html, html.replace('</main>', directoryLink+'</main>'))
  assert.match(link, /learn\/releases.html: HTML link must name a local destination: .*\/discussions/)
  const history = changedDiagnostics(join(root, page.output), html, html.replace(page.description, 'Changed release history.'))
  assert.match(history, /Learn pages are out of date/)
  assert.match(history, /learn\/releases.html: stale or contradictory/)
  // About is now portal-owned; retain its actual output for external-link checks.
  put(root, 'README.md', readFileSync(new URL('README.md', repository), 'utf8'))
  put(root, 'learn/about.html', readFileSync(new URL('learn/about.html', repository), 'utf8'))
  const aboutPath = join(root, 'learn/about.html')
  const about = readFileSync(aboutPath, 'utf8')
  const current = diagnostics()
  assert.doesNotMatch(current, /learn\/legacy[^:]*: HTML link must name a local destination/)
  assert.doesNotMatch(current, /learn\/research.html: unfinished or ambiguous HTML content/)
  assert.doesNotMatch(current, /learn\/research.html: HTML link must name a local destination/)
  assert.doesNotMatch(current, /learn\/reviews.html: HTML link must name a local destination/)
  for (const changed of [about.replace('href="https://finkore.dev"', 'href="https://example.org"'), about.replace('target="_blank"', 'target="_self"')]) {
    assert.match(changedDiagnostics(aboutPath, about, changed), /learn\/about.html: HTML link must name a local destination/)
  }
  const interviewPath = join(root, 'learn/legacy-001-elaine-richardson.html')
  const interview = readFileSync(interviewPath, 'utf8')
  for (const changed of [
    interview.replace('href="https://www.linkedin.com/in/elainecrichardson/"', 'href="https://example.org/"'),
    interview.replace('target="_blank"', 'target="_self"'),
  ]) {
    assert.match(changedDiagnostics(interviewPath, interview, changed), /learn\/legacy-001-elaine-richardson.html: HTML link must name a local destination/)
  }
  const researchPath = join(root, 'learn/research.html')
  const research = readFileSync(researchPath, 'utf8')
  for (const changed of [
    research.replace('href="https://ppublishing.org/media/uploads/journals/article/EJT-4-26_p82-90.pdf"', 'href="https://example.org/unreviewed-study.pdf"'),
    research.replace('target="_blank"', 'target="_self"'),
  ]) {
    assert.match(changedDiagnostics(researchPath, research, changed), /learn\/research.html: HTML link must name a local destination/)
  }
  assert.match(changedDiagnostics(researchPath, research, research + '<p>Version 0.1.0</p>'), /learn\/research.html: unfinished or ambiguous HTML content/)
})


test('responsibility diagrams and the boundary table remain keyboard-scrollable with textual explanations',()=>{
 const page=LEARN_PAGES.find(p=>p.output==='learn/responsibilities.html')
 const markdown=readFileSync(new URL(page.source,repository),'utf8')
 const html=renderLearnPage(page,markdown,'00000000-0000-4000-8000-000000000001')
 assert.equal((html.match(/<pre tabindex="0" role="region" aria-label="Responsibility diagram; explanation follows">/g)||[]).length,2)
 assert.match(html,/<div class="core-table" tabindex="0" role="region" aria-label="Scrollable responsibility table">/)
 assert.match(html,/The diagram separates published meaning/)
 assert.match(html,/The diagram describes evaluation and evidence collection/)
 assert.doesNotMatch(html,/IMAGE PLACEHOLDER|600 × 480 px/)
})

test('accepted architectural reader preserves accessible diagrams, one reading block and ordinary page identity',()=>{
 const page=LEARN_PAGES.find(p=>p.output==='learn/architecture.html')
 const markdown=readFileSync(new URL(page.source,repository),'utf8')
 const html=renderLearnPage(page,markdown,'00000000-0000-4000-8000-000000000001')
 assert.match(html,/itemtype="https:\/\/schema.org\/WebPage"/)
 assert.match(html,/itemprop="name"/)
 assert.match(html,/rel="canonical" href="https:\/\/finkore.dev\/architecture.html"/)
 assert.equal((html.match(/<pre tabindex="0" role="region"/g)||[]).length,4)
 assert.equal((html.match(/class="reading-note"/g)||[]).length,1)
 for(const href of ['applied-auditability.html','applied-monetary-integrity.html','article-contract-execution-boundary.html','article-inspectable-conformance-claim.html'])assert.ok(html.includes('href="'+href+'"'))
 assert.deepEqual(html.match(/<script\b[^>]*>/g),['<script type="module" src="js/architecture.js">','<script src="js/header.js" defer>'])
 assert.doesNotMatch(html,/SoftwareApplication|datePublished|noindex|Review draft/)
})

test('architecture introduction links existing financial sources and preserves the complete accepted chapter',()=>{
 const page=LEARN_PAGES.find(p=>p.output==='learn/architecture.html')
 const markdown=readFileSync(new URL(page.source,repository),'utf8')
 const html=renderLearnPage(page,markdown,'00000000-0000-4000-8000-000000000001')
 const overview=html.slice(html.indexOf('class="container architecture-overview"'),html.indexOf('<details class="container architecture-reference">'))
 assert.match(html,/<figure class="architecture-illustration">\s*<img src="img\/architecture-reference\.jpg"[^>]+alt="[^"]+"[^>]*>\s*<figcaption id="architecture-fit-caption">[^<]+<\/figcaption>/)
 assert.match(html,/<details class="container architecture-reference">\s*<summary>Read the full technical reference<\/summary>/)
 for(const label of ['Financial Domain Contract Layer','Financial Domain Knowledge Layer','CoreDoc','Specifications','Portable acceptance cases','Agentic Contract','Transactions run in that consumer-owned software.'])assert.ok(overview.includes(label))
 for(const href of ['where-to-start.html','implementation-guide.html','#adoption-modes','#responsibility-diagrams','spec-money-rounding.html#money-rounding-003',GITHUB_FILE_BASE_URL+'conformance/money/rounding.json'])assert.ok(overview.includes('href="'+href+'"'))
 const cases=JSON.parse(readFileSync(new URL('conformance/money/rounding.json',repository),'utf8')).vectors
 const example=overview.match(/<section class="architecture-example"[\s\S]*?<\/section>/)[0]
 for(const mode of ['HALF_UP','HALF_EVEN']){
  const rounding=cases.find(({input})=>input.value.amount==='10.005'&&input.value.currency==='EUR'&&input.scale===2&&input.mode===mode)
  assert.ok(example.includes(`<dt><code>${mode}</code></dt><dd>${rounding.expected.value.amount} EUR</dd>`))
 }
 assert.doesNotMatch(overview,/<table\b|<script\b|onclick=/)
 const body=renderLearnMarkdown(markdown,page.source).html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>\n?/,'').replaceAll('<div class="core-table">','<div class="core-table" tabindex="0" role="region" aria-label="Scrollable architectural reference table">').replaceAll('<pre>','<pre tabindex="0" role="region" aria-label="Responsibility diagram; explanation follows">')
 const article=html.match(/<article class="core-prose learn-document-prose"[^>]*>\n([\s\S]*?)\n        <\/article>/)[1].replace(/<figure class="architecture-diagram"[\s\S]*?<\/figure><details class="architecture-diagram-original"><summary>Original text diagram<\/summary>(<pre\b[\s\S]*?<\/pre>)<\/details>/g,'$1').replace(/<nav class="architecture-pilot-navigation"[\s\S]*?<\/nav>/,'')
 assert.equal(article,body)
 const other=LEARN_PAGES.find(p=>p.output==='learn/implementation-guide.html')
 assert.doesNotMatch(renderLearnPage(other,readFileSync(new URL(other.source,repository),'utf8'),'00000000-0000-4000-8000-000000000001'),/architecture-overview|where-finkore-fits/)
})

test('four architectural figures preserve the accepted relationship directions and textual alternatives',()=>{
 const page=LEARN_PAGES.find(p=>p.output==='learn/architecture.html')
 const markdown=readFileSync(new URL(page.source,repository),'utf8')
 const html=renderLearnPage(page,markdown,'00000000-0000-4000-8000-000000000001')
 const figures=[...html.matchAll(/<figure class="architecture-diagram" data-diagram="([^"]+)"[\s\S]*?<\/figure>/g)]
 assert.deepEqual(figures.map(match=>match[1]),['traditional','engineering','ai-engineering','dependencies'])
 const expected=[
  ['presentation>application:solid','application>domain:solid','domain>infrastructure:solid','infrastructure>persistence:solid','infrastructure>integrations:solid','reference>application:dotted','reference>domain:dotted'],
  ['sources>proposal:dotted','proposal>governance:solid','governance>coredoc:solid','coredoc>specifications:solid','specifications>conformance:solid','specifications>implementation:solid','specifications>agentic:solid','implementation>verification:solid','conformance>verification:dotted','agentic>verification:dotted'],
  ['requirements>task:solid','task>knowledge:solid','knowledge>canonical:solid','canonical>proposal:solid','proposal>review:solid','review>observations:solid','observations>report:solid'],
  ['a-implementation>a-libraries:solid','a-libraries>a-behavior:solid','b-implementation>b-libraries:solid','b-libraries>b-behavior:solid','reference>decisions:dotted'],
 ]
 for(const [index,figure] of figures.entries()){
  const markup=figure[0]
  assert.deepEqual([...markup.matchAll(/class="architecture-diagram-edge (solid|dotted)" data-from="([^"]+)" data-to="([^"]+)"/g)].map(edge=>edge[2]+'>'+edge[3]+':'+edge[1]),expected[index])
  assert.match(markup,/tabindex="0" role="region"/)
  const identifiers=markup.match(/role="img" aria-labelledby="([^"]+)"/)[1].split(' ')
  assert.equal(identifiers.length,2)
  for(const id of identifiers)assert.ok(markup.includes('id="'+id+'"'))
  assert.match(markup,/<figcaption>[^<]+<\/figcaption>/)
 }
 assert.equal((html.match(/<details class="architecture-diagram-original"><summary>Original text diagram<\/summary><pre tabindex="0" role="region"/g)||[]).length,4)
 assert.throws(()=>decorateArchitectureDiagrams('<pre>Missing three diagrams</pre>'),/Expected four/)
 assert.throws(()=>decorateArchitectureDiagrams('<pre>extra</pre>'.repeat(5)),/additional architectural/)
})

test('AI-assisted engineering adds only bounded navigation to existing local pilot sources',()=>{
 const page=LEARN_PAGES.find(p=>p.output==='learn/architecture.html')
 const html=renderLearnPage(page,readFileSync(new URL(page.source,repository),'utf8'),'00000000-0000-4000-8000-000000000001')
 const navigation=html.match(/<nav class="architecture-pilot-navigation"[\s\S]*?<\/nav>/g)
 assert.equal(navigation.length,1)
 assert.ok(html.indexOf(navigation[0])>html.indexOf('id="ai-assisted-financial-engineering"'))
 assert.ok(html.indexOf(navigation[0])<html.indexOf('<h3 id="knowledge-dependency-versus-runtime-dependency">'))
 for(const path of ['docs/institutional/knowledge-interface-pilot.md#use-the-local-pilot','docs/institutional/knowledge-interface-pilot-cases.json'])assert.ok(navigation[0].includes('href="'+GITHUB_FILE_BASE_URL+path+'" target="_blank" rel="noopener noreferrer"'))
 for(const boundary of ['repository-local, read-only','covers Money rounding','internal instruction-set handling','human outcome review remains pending'])assert.ok(navigation[0].includes(boundary))
 assert.doesNotMatch(navigation[0],/<h[1-6]\b|<script\b|<button\b|<form\b/)
 assert.throws(()=>decorateArchitecturePilotNavigation('<h3>Unrecognized source</h3>',GITHUB_FILE_BASE_URL),/accepted AI-assisted engineering section boundary/)
})

test('changed or unaccepted architectural content stops reader generation before writes',t=>{
 const root=fixture(t),source='docs/institutional/architectural-positioning.md'
 buildLearnPages(root)
 const before=readFileSync(join(root,'learn/architecture.html'),'utf8'),original=readFileSync(join(root,source),'utf8')
 put(root,source,original+'\nUnreviewed architectural claim.\n')
 assert.throws(()=>buildLearnPages(root),/Architecture chapter lacks current exact human acceptance/)
 assert.equal(readFileSync(join(root,'learn/architecture.html'),'utf8'),before)
 put(root,source,original)
 const log='docs/institutional/decision-log.md'
 put(root,log,readFileSync(join(root,log),'utf8').replace('## Architectural chapter and reader acceptance','## Removed receipt control'))
 assert.throws(()=>buildLearnPages(root),/Architecture chapter lacks current exact human acceptance/)
 assert.equal(readFileSync(join(root,'learn/architecture.html'),'utf8'),before)
})

test('architectural recommendations cannot expose restricted, duplicate or swapped publication identities',t=>{
 const root=fixture(t),path='docs/institutional/editorial/publications.json',original=readFileSync(join(root,path),'utf8')
 for(const change of [p=>{p.permission='restricted'},p=>{p.status='draft'},p=>{p.href='another-article.html'},p=>{p.approval.state='pending'}]){
  const registry=JSON.parse(original);change(registry.publications.find(p=>p.id==='PUB-0017'));put(root,path,JSON.stringify(registry))
  assert.throws(()=>buildLearnPages(root),/Ineligible architectural reading: PUB-0017/)
 }
 const registry=JSON.parse(original);registry.publications.push(registry.publications.find(p=>p.id==='PUB-0017'));put(root,path,JSON.stringify(registry))
 assert.throws(()=>buildLearnPages(root),/Ineligible architectural reading: PUB-0017/)
})

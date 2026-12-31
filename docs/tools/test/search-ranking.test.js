// SPDX-License-Identifier: MPL-2.0
// Verifies browser-local discovery against generated public records in a disposable
// tree; writes only temporary fixtures and defines or executes no financial behavior.
import assert from 'node:assert/strict'
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import test, { after, before } from 'node:test'
import vm from 'node:vm'
import { buildPortal } from '../build-learn-portal.js'
import { SPECIFICATION_PAGES } from '../learn-specifications.js'

const repository = resolve(import.meta.dirname, '../../..')
const relevanceFixture = JSON.parse(readFileSync(join(import.meta.dirname, 'fixtures/search-relevance.json'), 'utf8'))
const exactJavaQueries = new Set(['idempotency', 'idempotency key', 'duplicate charge'])
const projectQueries = [
  ['Governance', 'governance.html'],
  ['Roadmap', 'roadmap.html'],
  ...['Expert reviewer', 'Reviewer program', 'Become a reviewer', 'Financial expert',
    'Review financial software', 'Participate in FinKore'].map(query => [query, 'expert-reviewer-program.html']),
]
const client = () => readFileSync(join(repository, 'learn/js/search.js'), 'utf8')
let temporaryRoot, generated, index
before(() => {
  temporaryRoot = mkdtempSync(join(tmpdir(), 'finkore-search-ranking-'))
  for (const path of ['README.md', 'docs', 'spec', 'conformance', 'agentic', 'learn']) cpSync(join(repository, path), join(temporaryRoot, path), { recursive: true })
  generated = buildPortal(temporaryRoot).outputs
  index = JSON.parse(generated.get('learn/data/search-index.json'))
})
after(() => { if (temporaryRoot) rmSync(temporaryRoot, { recursive: true, force: true }) })

function browser(indexAttribute = null) {
  class Element {
    constructor(tag = 'div') { this.tagName = tag; this.children = []; this.events = {}; this.value = ''; this.options = []; this.textContent = '' }
    append(...children) { this.children.push(...children) }
    replaceChildren(...children) { this.children = children }
    addEventListener(event, callback) { this.events[event] = callback }
    set innerHTML(_) { throw new Error('Search must render text without HTML interpolation') }
  }
  const ids = Object.fromEntries(['search-form', 'search-query', 'search-collection', 'search-results', 'search-status'].map(id => [id, new Element()]))
  ids['search-collection'].options = ['', 'Core', 'Institutional', 'Legacy Archive', 'Founder', 'Code Evidence', 'Academic Research'].map(value => ({ value }))
  let resolveIndex, indexUrl
  const pendingIndex = new Promise(resolve => { resolveIndex = resolve })
  vm.runInNewContext(client(), {
    URL, URLSearchParams, location: new URL('https://finkore.dev/search.html'), history: { pushState() {} }, addEventListener() {},
    document: {
      currentScript: { getAttribute: name => name === 'data-index' ? indexAttribute : null },
      getElementById: id => ids[id], createElement: tag => new Element(tag),
    },
    fetch: url => { indexUrl = url; return pendingIndex },
  })
  return {
    ids, indexUrl,
    async load(data) { resolveIndex({ ok: true, json: async () => data }); await new Promise(resolve => setImmediate(resolve)) },
    search(query, collection = '') {
      ids['search-query'].value = query; ids['search-collection'].value = collection
      ids['search-form'].events.submit({ preventDefault() {} })
      return ids['search-results'].children.filter(element => element.tagName === 'article').map(article => ({ href: article.children[1].children[0].href, title: article.children[1].children[0].textContent, collection: article.children[0].textContent }))
    },
  }
}

function assertTarget(href) {
  const [path, fragment] = href.split('#')
  const html = generated.get('learn/' + path) ?? readFileSync(join(temporaryRoot, 'learn', path), 'utf8')
  if (fragment) assert.ok(html.includes('id="' + fragment + '"'), 'Missing indexed fragment: ' + href)
  return html
}

test('search fetches the page-paired index and keeps the legacy same-site fallback', () => {
  const versioned = 'data/search-index.' + 'a'.repeat(64) + '.json'
  assert.equal(browser(versioned).indexUrl, versioned)
  assert.equal(browser().indexUrl, 'data/search-index.json')
  for (const indexAttribute of ['', '../' + versioned, 'https://other.invalid/' + versioned, versioned + '?v=1']) {
    const visitor = browser(indexAttribute)
    assert.equal(visitor.indexUrl, undefined)
    assert.match(visitor.ids['search-status'].textContent, /unavailable/)
  }
})

test('integrated index resolves every page and fragment, including eight architectural definitions', () => {
  for (const entry of index.entries) assertTarget(entry.href)
  const glossary = index.entries.filter(entry => entry.href.startsWith('architecture.html#') && !entry.identifiers?.length)
  for (const title of ['Financial Domain Contract Layer', 'Financial Domain Knowledge Layer', 'Design-time dependency', 'Knowledge dependency', 'Runtime dependency', 'Consumer-owned implementation', 'Financial domain obligations', 'Financial behavior verification']) {
    const definition = glossary.find(entry => entry.title === title)
    assert.ok(definition, 'Missing definition: ' + title)
    assertTarget(definition.href)
  }
  assert.ok(generated.get('learn/sitemap.xml').includes('https://finkore.dev/architecture.html'))
})

test('exact architectural definitions and full reader title precede general mentions', async () => {
  const visitor = browser(); await visitor.load(index)
  for (const [query, href] of [
    ['Financial Domain Contract Layer', 'architecture.html#financial-domain-contract-layer'],
    ['Financial Domain Knowledge Layer', 'architecture.html#financial-domain-knowledge-layer'],
    ['Building financial software with FinKore', 'architecture.html'],
  ]) assert.equal(visitor.search(query)[0]?.href, href, query)
  const broad = visitor.search('financial software architecture')
  assert.ok(broad.slice(0, 5).some(entry => entry.href === 'architecture.html'), JSON.stringify(broad.slice(0, 5)))
})

test('project decisions, priorities and reviewer participation lead to the independent readers', async () => {
  const visitor = browser()
  await visitor.load(index)
  for (const [query, href] of projectQueries) {
    assertTarget(href)
    assert.equal(visitor.search(query)[0]?.href, href, query)
    assert.equal(visitor.search(query, 'Institutional')[0]?.href, href, query)
  }
})

test('exact financial identifiers lead to their defining fragment with original requirement text', async () => {
  const visitor = browser(); await visitor.load(index)
  for (const [query, href] of [['CORE-001.2', 'coredoc.html#core-001-2'], ['MONEY-ROUNDING-003', 'spec-money-rounding.html#money-rounding-003']]) {
    const winner = visitor.search(query)[0]
    assert.equal(winner?.href, href, query)
    assert.equal(winner.collection, 'Core')
    assert.ok(index.entries.find(entry => entry.href === winner.href)?.identifiers.includes(query))
    const html = assertTarget(winner.href)
    const clause = html.slice(html.indexOf('id="' + href.split('#')[1] + '"'))
    assert.ok(clause.slice(0, 1000).includes(query), 'Owning fragment must contain the requested identity')
  }
})

test('every canonical CoreDoc and specification definition ranks first independently of the index inventory', async () => {
  const sources = new Map(SPECIFICATION_PAGES.map(page => [page.source, page.output.slice('learn/'.length)]))
  const ids = new Map()
  for (const file of readdirSync(join(repository, 'spec'), { recursive: true }).filter(file => file.endsWith('.md'))) {
    const source = 'spec/' + file
    const text = readFileSync(join(repository, source), 'utf8')
    for (const [, id] of text.matchAll(/^\s*-\s+\*\*([A-Z][A-Z0-9-]+-\d{3})\*\*\s*[—-]/gm)) {
      assert.ok(sources.has(source), `A defining source has no reader: ${source}`)
      assert.ok(!ids.has(id), `Duplicate defining identifier: ${id}`)
      ids.set(id, sources.get(source) + '#' + id.toLowerCase())
    }
  }
  const doc = readFileSync(join(repository, 'docs/coreDoc/core-doc.md'), 'utf8')
  for (const [, id] of doc.matchAll(/^### (CORE-\d{3}\.\d+) — /gm)) {
    assert.ok(!ids.has(id))
    ids.set(id, 'coredoc.html#' + id.toLowerCase().replaceAll('.', '-'))
  }
  assert.ok(ids.size > 400, 'The independent inventory must cover more than a small sample')
  assert.deepEqual(index.entries.flatMap(entry => entry.identifiers).sort(), [...ids.keys()].sort())
  const visitor = browser(); await visitor.load(index)
  for (const [id, href] of ids) {
    for (const query of [id, id.toLowerCase(), `  ${id}  `, `${id}?`, `(${id})`]) {
      assert.equal(visitor.search(query)[0]?.href, href, query)
    }
    assert.equal(visitor.search(id, 'Core')[0]?.href, href, id)
  }
  for(const [query,collection] of [['APPROVAL-VALIDITY-999',''],['CORE-999',''],['CORE-002','Founder'],['MONEY-ROUNDING-003.5','']]){
    assert.equal(visitor.search(query,collection).length,0,query)
  }
  assert.ok(visitor.search('APPROVAL-VALIDITY-00').filter(result => result.href.includes('#approval-validity-00')).length > 1)
})

test('a full dotted conformance case identifier resolves its existing Knowledge Explorer relationship', async () => {
  const visitor=browser(); await visitor.load(index)
  const id='money.divide.rounded-third-half-up-001'
  const vectors=JSON.parse(readFileSync(join(repository,'conformance/money/rounded-division.json'),'utf8')).vectors
  assert.ok(vectors.some(vector=>vector.id===id))
  const href='knowledge.html#edge-vector_requirement-money-divide-rounded-third-half-up-001-money-rounding-001'
  assertTarget(href)
  for(const query of [id,`(${id.toUpperCase()})?`])assert.equal(visitor.search(query)[0]?.href,href,query)
  assert.equal(visitor.search('money.divide.rounded-third-half-up-999').length,0)
  assert.equal(visitor.search(`${id}-extra`).length,0)
  assert.equal(visitor.search(`${id}.2`).length,0)
  assert.ok(visitor.search('finkore.money').some(result=>result.href==='agentic.html'))
  assert.ok(visitor.search('finkore.money.add').some(result=>result.href==='agentic.html'))
  assert.equal(visitor.search('finkore.unknown').length,0)
})

test('bounded technical-reader sampling includes examples and discovery instructions beyond the opening', () => {
  const cases=[
    ['spec-entities-validation.html', /proposed 20 EUR amount and 20 EUR limit/],
    ['spec-entities-mutability.html', /update to delivery metadata/],
    ['spec-workflow-guards.html', /live clock/],
    ['conformance.html', /Filesystem traversal order carries no meaning/],
  ]
  for(const [href, evidence] of cases){
    assert.match(index.entries.find(entry=>entry.href===href).content,evidence)
  }
})

test('source-backed development queries meet the problem discovery target', async () => {
  const visitor = browser(); await visitor.load(index)
  const seen = new Set(), misses = []
  let answerable = 0
  for (const { query, collection, category, classification, expected, maxRank, intent, evidence } of relevanceFixture) {
    const key = JSON.stringify([query, collection])
    assert.ok(!seen.has(key), `Duplicate query and filter: ${query}`)
    seen.add(key)
    assert.ok(intent && classification && evidence.length, query)
    for (const source of evidence) readFileSync(join(repository, source.split('#')[0]), 'utf8')
    for (const href of expected) assertTarget(href)
    const actual = visitor.search(query, collection).map(result => result.href)
    if (!expected.length) {
      assert.equal(actual.length, 0, `Negative/unsupported control: ${query}`)
      continue
    }
    const hit = actual.slice(0, maxRank).some(href => expected.includes(href))
    if (category === 'technical-identifier' || exactJavaQueries.has(query)) assert.ok(hit, `${query}: ${actual.slice(0, maxRank)}`)
    if (category !== 'technical-identifier') {
      answerable++
      if (!hit) misses.push(query)
    }
  }
  assert.ok(answerable >= 50, 'Keep a meaningful number of distinct answerable queries')
  assert.ok((answerable - misses.length) / answerable >= 0.9, `${misses.length}/${answerable} misses: ${misses.join(' | ')}`)
})

test('engineering questions are discoverable in English and Portuguese alongside exact requirements', async () => {
  const visitor = browser(); await visitor.load(index)
  const questions = [
    ['arredondamento', 'rounding'],
    ['centavos residuais', 'residual-allocation'],
    ['transição rejeitada', 'rejected-transition'],
    ['aprovação fatos alterados', 'approval-facts-change'],
    ['histórico após correção', 'historical-correction'],
    ['reprocessar sem duplicar', 'retry-effects'],
    ['identidade da entidade', 'entity-identity'],
    ['modernização regras de negócio', 'modernization'],
    ['política de negócio', 'consumer-policy'],
    ['aprovação fato ausente', 'approval-fact-missing'],
    ['retry duplicate', 'retry-effects'],
    ['Can I retry without duplicating an effect?', 'retry-effects'],
    ['Does retrying repeat the financial effect?', 'retry-effects'],
    ['What happens after a rejected financial transition?', 'rejected-transition'],
    ['How can financial identity survive migration?', 'entity-identity'],
    ['What if a required approval fact is missing?', 'approval-fact-missing'],
  ]
  for (const [query, id] of questions) {
    const href = 'evidence.html#' + id
    assert.equal(visitor.search(query)[0]?.href, href, query)
    assertTarget(href)
  }
  assert.equal(visitor.search('APPROVAL-CONDITION-006?')[0]?.href, 'spec-approvals-conditions.html#approval-condition-006')
  assert.equal(visitor.search('CORE-004.2')[0]?.href, 'coredoc.html#core-004-2')
})

test('general, partial, filtered, unknown and empty queries preserve public search behavior', async () => {
  const visitor = browser(); await visitor.load(index)
  assert.equal(visitor.ids['search-results'].children.length, 0, 'Loading alone must preserve browse links without rendering search results')
  const money = visitor.search('Money')
  assert.equal(money[0]?.href, 'topic-money.html', 'The existing exact Money topic title is relevant')
  assert.ok(money.slice(0, 3).some(entry => entry.href === 'spec-money.html'), 'The owning Money domain should be immediately discoverable')
  assert.ok(money.some(entry => entry.collection === 'Core' && /Money/.test(entry.title)))
  assert.equal(visitor.search('Legacy Archive')[0]?.href, 'legacy.html')
  assert.equal(visitor.search('Will Gittens')[0]?.href, 'about.html#who')
  assert.ok(visitor.search('founder engineering portfolio').slice(0, 3).some(entry => entry.href === 'founder-cases.html'))
  assert.equal(visitor.search('financial rounding')[0]?.href, 'spec-money-rounding.html')
  for (const partial of ['financial dom', 'MONEY-ROUND']) assert.ok(visitor.search(partial).length, partial)
  const filtered = visitor.search('Money', 'Core')
  assert.ok(filtered.length); assert.ok(filtered.every(entry => entry.collection === 'Core'))
  assert.equal(visitor.search('Financial Domain Contract Layer', 'Legacy Archive').length, 0)
  assert.equal(visitor.search('qzxv-no-public-match-97531').length, 0)
  assert.match(visitor.ids['search-status'].textContent, /^0 matching results\./)
  assert.equal(visitor.search('').length, Math.min(40, index.entries.length))
  assert.match(visitor.ids['search-status'].textContent, /showing the first 40/)
})

test('generic relevance outranks filename ordering and defining identifiers outrank mentions', async () => {
  const entry = (title, href, fields = {}) => ({ title, href, excerpt: '', collection: 'Core', keywords: '', headings: [], identifiers: [], content: '', ...fields })
  const visitor = browser(); await visitor.load({ schema_version: '1.1.0', entries: [
    entry('Unrelated document', 'a-body.html', { content: 'precision policy' }),
    entry('Further documentation', 'a-broader-heading.html', { headings: ['Precision policy patterns'] }),
    entry('Another document', 'b-heading.html', { headings: ['Precision policy'] }),
    entry('Precision policy handbook', 'c-phrase.html'),
    entry('Precision policy', 'z-exact.html'),
    entry('ROUND-TEST-001', 'a-mention.html'),
    entry('Defining requirement', 'z-definition.html#round-test-001', { identifiers: ['ROUND-TEST-001'] }),
  ] })
  assert.deepEqual(visitor.search('precision policy').map(entry => entry.href), ['z-exact.html', 'c-phrase.html', 'b-heading.html', 'a-broader-heading.html', 'a-body.html'])
  assert.equal(visitor.search('ROUND-TEST-001')[0]?.href, 'z-definition.html#round-test-001')
})

test('topical questions and short inflections recover matches while unknown identifiers stay strict', async () => {
  const entry = (title, href, fields = {}) => ({ title, href, excerpt: '', collection: 'Core', keywords: '', headings: [], identifiers: [], content: '', ...fields })
  const visitor = browser(); await visitor.load({ schema_version: '1.1.0', entries: [
    entry('Unrelated document', 'a-body.html', { content: 'posting the reserve' }),
    entry('Reserve review', 'b-review.html', { content: 'posting policy', collection: 'Institutional' }),
    entry('Posting a reserve', 'c-reserve.html'),
  ] })
  const query = 'Could the reserves we posted be inspected?'
  assert.equal(visitor.search(query)[0]?.href, 'c-reserve.html')
  assert.deepEqual(visitor.search(query, 'Core').map(entry => entry.href), ['c-reserve.html'])
  assert.deepEqual(visitor.search(query, 'Institutional').map(entry => entry.href), ['b-review.html'])
  assert.equal(visitor.search('posted reserves')[0]?.href, 'c-reserve.html')
  assert.equal(visitor.search('Can you find posted reserves for RESERVE-RULE-999?').length, 0)
  assert.equal(visitor.search('How is the reserve connected to surflax in xenodors?').length, 0)
})

test('financial questions find relevant sources through bilingual and related terminology', async () => {
  const visitor = browser(); await visitor.load(index)
  const queries = [
    ['double charge', 'article-java-payment-core-case-study.html'],
    ['cobrado duas vezes', 'article-java-payment-core-case-study.html'],
    ['payment concurrency', 'article-java-payment-core-case-study.html'],
    ['quórum de aprovação', 'spec-approvals-composition.html'],
    ['negate money', 'spec-money-arithmetic.html#money-arithmetic-003'],
    ['importar workflow', 'spec-workflow-import.html'],
    ['Can a rejected workflow import leave a partial instance?', 'spec-workflow-import.html'],
  ]
  for (const [query, href] of queries) {
    assert.equal(visitor.search(query)[0]?.href, href, query)
    assertTarget(href)
  }
  assert.equal(visitor.search('reconciliação', 'Core').some(result => result.href === 'review-001-vandeir-silva.html'), false)
})

test('related terminology does not turn distinct unsupported payment intents into case matches', async () => {
  const visitor = browser(); await visitor.load(index)
  for (const query of [
    'crypto payment settlement',
    'does FinKore settle card payments',
    'duplicate charge refund',
    'is it safe to charge twice and refund one',
    'do we check financial crime monitoring for bank payments',
  ]) {
    assert.equal(visitor.search(query).length, 0, query)
  }
  assert.ok(visitor.search('roundin')[0]?.href)
  assert.ok(visitor.search('Approva')[0]?.href)
  for (const query of ['KofBank', 'KofBan']) {
    assert.equal(visitor.search(query)[0]?.href, 'article-kofbank-case-study.html')
  }
  const java = visitor.search('Java Payment Core').filter(result => result.href.startsWith('article-java-payment-core-case-study.html'))
  assert.equal(java[0]?.href, 'article-java-payment-core-case-study.html')
})

test('normalized matching and title/fragment tie-breaking remain deterministic under input reorder', async () => {
  const entries = ['zeta.html', 'alpha.html#b', 'alpha.html#a'].map(href => ({ title: 'Café policy', href, excerpt: '', collection: 'Core', keywords: '', headings: [], identifiers: [], content: '' }))
  const forward = browser(), reversed = browser()
  await Promise.all([forward.load({ schema_version: '1.1.0', entries }), reversed.load({ schema_version: '1.1.0', entries: [...entries].reverse() })])
  const expected = ['alpha.html#a', 'alpha.html#b', 'zeta.html']
  assert.deepEqual(forward.search('CAFE policy').map(entry => entry.href), expected)
  assert.deepEqual(reversed.search('café policy').map(entry => entry.href), expected)
})

test('Search paths and pairings resolve public sources and every published vector', () => {
  const {metadata,extra,checks,paths,pairings}=index.archive
  const owners=new Set(index.entries.flatMap(e=>e.identifiers))
  const ids=new Set([...owners,...Object.values(metadata).map(e=>e.uid)])
  for(const href of Object.keys(metadata))assert.ok(index.entries.some(e=>e.href===href),href)
  for(const e of extra){
    assert.ok(!ids.has(e.uid),e.uid)
    ids.add(e.uid)
    if(e.kind==='Discussions'){
      assert.ok(['network','reviews'].some(page=>(generated.get('learn/'+page+'.html')??readFileSync(join(temporaryRoot,'learn',page+'.html'),'utf8')).includes(e.href)),e.href)
    }else assertTarget(e.href)
  }
  const specs=JSON.parse(generated.get('learn/data/specifications.json'))
  assert.deepEqual(checks.map(row=>row[0]).sort(),Object.keys(specs.vectors).sort())
  for(const [id,operation,path,refs,summary] of checks){
    assert.ok(summary&&operation&&path&&!ids.has(id))
    ids.add(id)
    assert.deepEqual(refs,specs.vectors[id].requirements)
    for(const ref of refs)assert.ok(owners.has(ref),ref)
  }
  assert.equal(paths.length,3)
  assert.equal(pairings.length,4)
  for(const path of paths){
    assert.equal(path.steps.length,4)
    for(const id of path.steps.flatMap(step=>step[2]))assert.ok(ids.has(id),id)
  }
  for(const id of pairings.flatMap(pair=>pair[3]))assert.ok(ids.has(id),id)
  assert.ok(Buffer.byteLength(generated.get('learn/data/search-index.json'))<2_000_000)
  const allocation=specs.vectors['money.allocate.ratio.declared-order-001'].example
  assert.deepEqual(allocation.input.allocation.ratios,[3,2,1])
  assert.deepEqual(allocation.expected.value.map(x=>x.amount),['5.01','3.33','1.66'])
  assert.ok(!ids.has('money.allocate.ratio.early-residual-positions-001'))
})

test('Chrome finds project readers in both search views and only includes queries by consent', {skip:!process.env.FINKORE_TEST_CHROME}, async t=>{
  const {previewServer}=await import('../preview-learn.js')
  const {withLiveLearnBrowser}=await import('../live-learn-browser.js')
  const server=previewServer(join(repository,'learn'))
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate('/index.html'))
    assert.ok(await browser.waitFor(()=>!!document.querySelector('#hn[data-ready]')))
    await browser.evaluate(()=>document.querySelector('.hn-mast [data-hn-open=search]').click())
    assert.ok(await browser.waitFor(()=>!!document.querySelector('#hn [data-hit="0"]')))
    const instant=await browser.evaluate(queries=>{
      const field=document.querySelector('#hn input[name=q]')
      return queries.map(([query])=>{
        field.value=query
        field.dispatchEvent(new Event('input',{bubbles:true}))
        return document.querySelector('#hn [data-hit="0"]')?.getAttribute('href')
      })
    },projectQueries)
    assert.deepEqual(instant,projectQueries.map(([,href])=>href))

    assert.ok(await browser.navigate('/search.html'))
    assert.ok(await browser.waitFor(()=>!!document.querySelector('#archive[data-loaded]')))
    const report=await browser.evaluate(queries=>{
      const q=selector=>document.querySelector(selector)
      const search=value=>{
        q('#search-query').value=value
        q('#search-form').requestSubmit()
        return q('#search-results article h2 a')?.getAttribute('href')
      }
      const results=queries.map(([query],i)=>{
        const href=search(query)
        if(i<2)q('#search-results article [data-do=select]').click()
        return href
      })
      search('PRIVATE_SEARCH_TERM')
      q('#ask [data-do=quick]').click()
      q('#ask [data-do=edit]').click()
      const option=q('[data-option=query]'),draft=q('#draft')
      const initial=draft.value
      option.click()
      const optedIn=draft.value
      option.click()
      const optedOut=draft.value
      q('#order [data-do=drop]').click()
      const remaining=draft.value
      q('#panel [data-do=restart]').click()
      return {results,initial,optedIn,optedOut,remaining,reset:q('#draft').value,copied:globalThis.finkoreProbeWrites}
    },projectQueries)
    assert.deepEqual(report.results,instant)
    assert.match(report.initial,/https:\/\/finkore\.dev\/governance\.html/)
    assert.doesNotMatch(report.initial,/PRIVATE_SEARCH_TERM|Search context:/)
    assert.deepEqual(report.copied,[report.initial])
    assert.match(report.optedIn,/Search context: PRIVATE_SEARCH_TERM/)
    assert.equal(report.optedOut,report.initial)
    assert.doesNotMatch(report.remaining,/governance\.html|PRIVATE_SEARCH_TERM/)
    assert.match(report.remaining,/https:\/\/finkore\.dev\/roadmap\.html/)
    assert.equal(report.reset,report.initial)
  },['/index.html','/search.html'])
})

test('Search in Chrome keeps the notebook independent of temporary cross-source prompts', {skip:!process.env.FINKORE_TEST_CHROME}, async t=>{
  const {previewServer}=await import('../preview-learn.js')
  const {withLiveLearnBrowser}=await import('../live-learn-browser.js')
  const server=previewServer(join(repository,'learn'))
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate('/search.html'))
    assert.ok(await browser.waitFor(()=>!!document.querySelector('#archive[data-loaded]')))
    const result=await browser.evaluate(()=>{
      const q=selector=>document.querySelector(selector)
      const search=value=>{
        q('#search-query').value=value
        q('#search-form').requestSubmit()
        return q('article h2 a')?.getAttribute('href')
      }
      const href=search('  OTÍLIA   Borges ')
      q('article [data-do=select]').click()
      const spec=search('spec/money/allocation.md')
      q('article [data-do=select]').click()
      const vector=search('money.allocate.ratio.declared-order-001')
      q('[data-do=pair]').click()
      const prompt=q('#draft').value
      q('#draft').value='Local draft'
      q('#draft').dispatchEvent(new Event('input',{bubbles:true}))
      q('[data-option=links]').click()
      const withoutLinks=q('#draft').value
      q('[data-option=links]').click()
      return {href,spec,vector,prompt,withoutLinks,restored:q('#draft').value,count:q('[data-count]').textContent,url:location.search}
    })
    assert.equal(result.href,'legacy-002-otilia-borges.html')
    assert.equal(result.spec,'spec-money-allocation.html')
    assert.equal(result.vector,'specification.html?case=money.allocate.ratio.declared-order-001#cases')
    assert.match(result.prompt,/Shared origin/)
    assert.doesNotMatch(result.withoutLinks,/https:|Otilia/)
    assert.equal(result.restored,'Local draft')
    assert.equal(result.count,'2')
    assert.equal(result.url,'?q=money.allocate.ratio.declared-order-001')
    const consent=await browser.evaluate(async()=>{
      const q=selector=>document.querySelector(selector)
      const dialog=q('#archive dialog')
      const close=()=>new Promise(resolve=>{
        dialog.addEventListener('close',()=>resolve(),{once:true})
        dialog.close()
      })
      await close()
      const pair=async (query,optIn=false)=>{
        q('#search-query').value=query
        q('#search-form').requestSubmit()
        q('[data-do=pair]').click()
        const option=q('[data-option=query]')
        if(optIn)option.click()
        const report=[option.checked,q('#draft').value.includes(query)]
        await close()
        return report
      }
      return [await pair('PRIVATE_ALPHA',true),await pair('PRIVATE_BRAVO'),await pair('PRIVATE_ALPHA')]
    })
    assert.deepEqual(consent,[[true,true],[false,false],[true,true]])
  },['/search.html'])
})

// SPDX-License-Identifier: MPL-2.0
// Verifies browser-local discovery against generated public records in a disposable
// tree; writes only temporary fixtures and defines or executes no financial behavior.
import assert from 'node:assert/strict'
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import test, { after, before } from 'node:test'
import vm from 'node:vm'
import { buildPortal } from '../build-learn-portal.js'

const repository = resolve(import.meta.dirname, '../../..')
const client = () => readFileSync(join(repository, 'learn/js/search.js'), 'utf8')
let temporaryRoot, generated, index
before(() => {
  temporaryRoot = mkdtempSync(join(tmpdir(), 'finkore-search-ranking-'))
  for (const path of ['README.md', 'docs', 'spec', 'conformance', 'agentic', 'learn']) cpSync(join(repository, path), join(temporaryRoot, path), { recursive: true })
  generated = buildPortal(temporaryRoot).outputs
  index = JSON.parse(generated.get('learn/data/search-index.json'))
})
after(() => { if (temporaryRoot) rmSync(temporaryRoot, { recursive: true, force: true }) })

function browser() {
  class Element {
    constructor(tag = 'div') { this.tagName = tag; this.children = []; this.events = {}; this.value = ''; this.options = []; this.textContent = '' }
    append(...children) { this.children.push(...children) }
    replaceChildren(...children) { this.children = children }
    addEventListener(event, callback) { this.events[event] = callback }
    set innerHTML(_) { throw new Error('Search must render text without HTML interpolation') }
  }
  const ids = Object.fromEntries(['search-form', 'search-query', 'search-collection', 'search-results', 'search-status'].map(id => [id, new Element()]))
  ids['search-collection'].options = ['', 'Core', 'Institutional', 'Legacy Archive', 'Founder'].map(value => ({ value }))
  let resolveIndex
  const pendingIndex = new Promise(resolve => { resolveIndex = resolve })
  vm.runInNewContext(client(), {
    URLSearchParams, location: { search: '' },
    document: { getElementById: id => ids[id], createElement: tag => new Element(tag) },
    fetch: () => pendingIndex,
  })
  return {
    ids,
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

test('long queries can recover topical word matches while short and identifier searches stay strict', async () => {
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
  assert.equal(visitor.search('posted reserves').length, 0)
  assert.equal(visitor.search('Can you find posted reserves for RESERVE-RULE-999?').length, 0)
  assert.equal(visitor.search('How is the reserve connected to surflax in xenodors?').length, 0)
})

test('normalized matching and title/fragment tie-breaking remain deterministic under input reorder', async () => {
  const entries = ['zeta.html', 'alpha.html#b', 'alpha.html#a'].map(href => ({ title: 'Café policy', href, excerpt: '', collection: 'Core', keywords: '', headings: [], identifiers: [], content: '' }))
  const forward = browser(), reversed = browser()
  await Promise.all([forward.load({ schema_version: '1.1.0', entries }), reversed.load({ schema_version: '1.1.0', entries: [...entries].reverse() })])
  const expected = ['alpha.html#a', 'alpha.html#b', 'zeta.html']
  assert.deepEqual(forward.search('CAFE policy').map(entry => entry.href), expected)
  assert.deepEqual(reversed.search('café policy').map(entry => entry.href), expected)
})

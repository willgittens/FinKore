// SPDX-License-Identifier: MPL-2.0
// Tests public delivery verification against controlled local representations.
import test from 'node:test'
import assert from 'node:assert/strict'
import { fetchLiveLearnAssets, inspectLiveLearnBrowser } from '../check-live-learn.js'

const origin = 'http://127.0.0.1:8765'
const entries = [
  ['/', '<main>Learn</main>', 'text/html'],
  ['/index.html', '<main>Learn</main>', 'text/html'],
  ['/js/search.version.js', 'current script', 'text/javascript'],
  ['/data/search-index.version.json', '{"entries":[]}', 'application/json'],
]
const assets = new Map(entries.map(([path, body]) => [path, Buffer.from(body)]))
function simulate(change = {}) {
  return async (url, options) => {
    assert.equal(url.origin, origin)
    assert.equal(options.credentials, 'omit')
    assert.equal(options.redirect, 'manual')
    const row = entries.find(([path]) => path === url.pathname)
    const { body = row[1], type = row[2], status = 200, location } = change[url.pathname] ?? {}
    const headers = { 'content-type': type }
    if (location) headers.location = location
    return new Response(body, { status, headers })
  }
}

test('live verification accepts decompressed expected bytes and a redirect from root to the same index', async () => {
  const match = await fetchLiveLearnAssets(origin, assets, simulate({ '/': { status: 301, location: '/index.html' } }))
  assert.equal(match.length, entries.length)
  assert.equal(match[0].sha256, match[1].sha256)
})

test('live verification accepts the script media type observed in production', async () => {
  const match = await fetchLiveLearnAssets(origin, assets, simulate({
    '/js/search.version.js': { type: 'application/x-javascript' },
  }))
  assert.equal(match.find(row => row.path === '/js/search.version.js').bytes, Buffer.byteLength('current script'))
})

test('live verification distinguishes stale script, incompatible index, missing resource and an HTML error with status 200', async () => {
  for (const [path, alteration, code] of [
    ['/js/search.version.js', { body: 'old script' }, 'REVISION_MISMATCH'],
    ['/data/search-index.version.json', { body: '{"different":true}' }, 'INDEX_INCOMPATIBLE'],
    ['/js/search.version.js', { status: 404 }, 'HTTP'],
    ['/data/search-index.version.json', { type: 'text/html', body: '<html>Error</html>' }, 'CONTENT_TYPE'],
    ['/', { status: 301, location: 'https://other.invalid/' }, 'HTTP'],
  ]) {
    await assert.rejects(fetchLiveLearnAssets(origin, assets, simulate({ [path]: alteration })), { code, path })
  }
})

test('byte-identical assets still fail delivery if a required prompt cannot copy', async () => {
  const contract = {
    assets: new Map([
      ...assets,
      ['/search.html', Buffer.from('search')],
      ['/engineering-prompts.html', Buffer.from('prompts')],
      ['/js/prompts.version.js', Buffer.from('current prompt script')],
    ]),
    searchClient: '/js/search.version.js',
    index: '/data/search-index.version.json',
    promptClient: '/js/prompts.version.js',
    prompts: [
      { id: 'Home', text: 'home prompt' }, {}, {}, {},
      { id: 'Applied', anchor: 'prompt-auditability', copyText: 'applied prompt' },
    ],
  }
  const browser = {
    navigate: async () => true,
    response: async path => ({
      status: 200,
      type: path.endsWith('.js') ? 'text/javascript' : path.endsWith('.json') ? 'application/json' : 'text/html',
      body: contract.assets.get(path),
    }),
    waitFor: async () => true,
    evaluate: async (method, input) => {
      if (Array.isArray(input)) return input.map(() => ({ passed: true }))
      return input.home ? { visible: true, writes: ['home prompt'], status: 'Prompt copied.' } : { visible: false }
    },
  }
  await assert.rejects(inspectLiveLearnBrowser(browser, contract), { code: 'INTERACTION', path: '/engineering-prompts.html' })
})

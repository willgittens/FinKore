// SPDX-License-Identifier: MPL-2.0
// Tests public delivery verification against controlled local representations.
import test from 'node:test'
import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { once } from 'node:events'
import { mkdir, mkdtemp, readdir, readFile, rm, symlink, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { extname, join, resolve } from 'node:path'
import { promisify } from 'node:util'
import { brotliCompressSync, constants as zlibConstants } from 'node:zlib'
import { LiveLearnBrowserError, withLiveLearnBrowser } from '../live-learn-browser.js'
import { fetchLiveLearnAssets, inspectLiveLearnBrowser, probePrompt, readLiveLearnContract } from '../check-live-learn.js'

const origin = 'http://127.0.0.1:8765'
const entries = [
  ['/', '<main>Learn</main>', 'text/html'],
  ['/index.html', '<main>Learn</main>', 'text/html'],
  ['/search.html', '<main>Search</main>', 'text/html'],
  ['/engineering-prompts.html', '<main>Prompts</main>', 'text/html'],
  ['/js/search.version.js', 'current search script', 'text/javascript'],
  ['/js/transfer.version.js', 'current case script', 'text/javascript'],
  ['/js/prompts.version.js', 'current prompt script', 'text/javascript'],
  ['/data/search-index.version.json', '{"entries":[]}', 'application/json'],
]
const assets = new Map(entries.map(([path, body]) => [path, Buffer.from(body)]))
const searchPage = '/search.html'
const promptsPage = '/engineering-prompts.html'
const searchClient = '/js/search.version.js'
const promptClient = '/js/prompts.version.js'
const index = '/data/search-index.version.json'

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

test('live verification accepts the expected bytes and a redirect from root to the same index', async () => {
  const match = await fetchLiveLearnAssets(origin, assets, simulate({ '/': { status: 301, location: '/index.html' } }))
  assert.equal(match.length, entries.length)
  assert.equal(match[0].sha256, match[1].sha256)
})

test('live verification accepts the script media type observed in production', async () => {
  const match = await fetchLiveLearnAssets(origin, assets, simulate({
    [searchClient]: { type: 'application/x-javascript' },
    [promptClient]: { type: 'application/x-javascript' },
  }))
  for (const path of [searchClient, promptClient]) {
    assert.equal(match.find(row => row.path === path).bytes, assets.get(path).length)
  }
})

test('live verification rejects stale HTML and scripts, an incompatible index and wrong media types', async () => {
  for (const [path, alteration, code] of [
    ['/index.html', { body: '<main>Old release</main>' }, 'REVISION_MISMATCH'],
    [searchClient, { body: 'old search script' }, 'REVISION_MISMATCH'],
    [promptClient, { body: 'old prompt script' }, 'REVISION_MISMATCH'],
    [index, { body: '{"different":true}' }, 'INDEX_INCOMPATIBLE'],
    [index, { body: '{"schema_version":"1.0.0","entries":[]}' }, 'INDEX_INCOMPATIBLE'],
    [searchClient, { type: 'text/html', body: '<html>Error</html>' }, 'CONTENT_TYPE'],
    [index, { type: 'text/html', body: '<html>Error</html>' }, 'CONTENT_TYPE'],
    [searchClient, { type: 'application/x-javascript', body: '<html>Error</html>' }, 'REVISION_MISMATCH'],
  ]) {
    await assert.rejects(fetchLiveLearnAssets(origin, assets, simulate({ [path]: alteration })), { code, path })
  }
})

test('live verification classifies failed HTTP responses and rejects unapproved redirects', async () => {
  for (const [path, alteration, code] of [
    [searchPage, { status: 403 }, 'HTTP_ACCESS_DENIED'],
    [searchPage, { status: 429 }, 'HTTP_RATE_LIMITED'],
    [searchPage, { status: 503 }, 'HTTP_UNAVAILABLE'],
    [searchClient, { status: 404 }, 'HTTP'],
    ['/', { status: 301, location: 'https://other.invalid/' }, 'UNEXPECTED_REDIRECT'],
    ['/', { status: 301, location: '/index.html?different' }, 'UNEXPECTED_REDIRECT'],
    [searchPage, { status: 302, location: '/index.html' }, 'UNEXPECTED_REDIRECT'],
    [searchPage, { status: 302 }, 'UNEXPECTED_REDIRECT'],
  ]) {
    await assert.rejects(fetchLiveLearnAssets(origin, assets, simulate({ [path]: alteration })), { code, path })
  }
})

test('HTTP diagnostics identify connection errors, a redirect destination and a stalled body', async () => {
  const marker = 'PRIVATE_FIXTURE_SECRET\n::warning::fake'
  const transportError = new TypeError(marker, { cause: new AggregateError([
    Object.assign(new Error(marker), { code: 'ETIMEDOUT' }),
    Object.assign(new Error(marker), { code: 'ENETUNREACH' }),
    Object.assign(new Error(marker), { code: marker }),
  ], marker) })
  const front = new Map([['/', assets.get('/')]])
  const failures = [
    [async () => { throw transportError }, /before response headers after \d+ ms \(ETIMEDOUT, ENETUNREACH\)/],
    [async url => {
      if (url.pathname === '/') return new Response(null, { status: 308, headers: { Location: '/index.html' } })
      throw new DOMException(marker, 'TimeoutError')
    }, /before response headers after \d+ ms \(redirect destination \/index\.html\)/],
    [async () => new Response(new ReadableStream({
      start(controller) { controller.error(new DOMException(marker, 'TimeoutError')) },
    })), /while reading the HTTP 200 body after \d+ ms/],
  ]
  for (const [get, detail] of failures) {
    await assert.rejects(fetchLiveLearnAssets(origin, front, get), error => {
      assert.equal(error.code, 'HTTP_TIMEOUT')
      assert.equal(error.path, '/')
      assert.match(error.message, detail)
      assert.doesNotMatch(error.message, /PRIVATE_FIXTURE_SECRET|::warning::/)
      return true
    })
  }
})

test('an accepted root redirect cannot hide an unapproved second hop or a stale destination', async () => {
  for (const [destination, code] of [
    [{ status: 302, location: 'https://other.invalid/' }, 'UNEXPECTED_REDIRECT'],
    [{ body: '<main>Stale homepage</main>' }, 'REVISION_MISMATCH'],
  ]) {
    await assert.rejects(fetchLiveLearnAssets(origin, assets, simulate({
      '/': { status: 308, location: '/index.html' }, '/index.html': destination,
    })), { code, path: '/' })
  }
})

const interactionContract = {
  assets, searchClient, index, promptClient, transferClient: '/js/transfer.version.js',
  prompts: [
    { id: 'Home', text: 'home prompt' }, {}, {}, {},
    { id: 'Applied', anchor: 'prompt-auditability', copyText: 'applied prompt' },
  ],
}

function browserFixture({ ready = true, searchPass = true, prompt = {} } = {}) {
  return {
    navigate: async () => true,
    response: async path => {
      const row = entries.find(([candidate]) => candidate === path)
      return { status: 200, type: row[2], body: assets.get(path) }
    },
    waitFor: async () => ready,
    evaluate: async (_method, input) => {
      if (Array.isArray(input)) return input.map(row => ({ ...row, rank: 1, passed: searchPass }))
      const result = {
        visible: true,
        writes: [input.home ? 'home prompt' : 'applied prompt'],
        status: 'Prompt copied.',
        accessible: true,
      }
      return input.home ? result : { ...result, ...prompt }
    },
  }
}

test('byte-identical browser responses still require initialized search and mandatory rankings', async () => {
  await assert.rejects(inspectLiveLearnBrowser(browserFixture({ ready: false }), interactionContract),
    { code: 'SEARCH_INITIALIZATION', path: searchPage })
  await assert.rejects(inspectLiveLearnBrowser(browserFixture({ searchPass: false }), interactionContract),
    { code: 'SEARCH_RELEVANCE', path: searchPage })
})

test('byte-identical browser responses still require visible prompt controls, exact text and a success announcement', async () => {
  for (const [prompt, code] of [
    [{ visible: false }, 'PROMPT_VISIBILITY'],
    [{ writes: ['incorrect text'] }, 'CLIPBOARD_VERIFICATION'],
    [{ status: '' }, 'CLIPBOARD_VERIFICATION'],
    [{ accessible: false }, 'CLIPBOARD_VERIFICATION'],
  ]) {
    await assert.rejects(inspectLiveLearnBrowser(browserFixture({ prompt }), interactionContract),
      { code, path: promptsPage })
  }
})

const repository = resolve(import.meta.dirname, '../../..')
const commit = 'a'.repeat(40)
const chrome = process.env.FINKORE_TEST_CHROME
const runFile = promisify(execFile)

test('a single miss on a mandatory first-ranked query fails the full corpus gate', async () => {
  const { fixture, exact } = readLiveLearnContract(repository)
  const browser = browserFixture()
  browser.evaluate = async (_method, input) => input.map(row => {
    const required = row.query === 'idempotency key'
    return { ...row, rank: required ? 2 : 1, passed: !required }
  })
  await assert.rejects(inspectLiveLearnBrowser(browser, { ...interactionContract, fixture, exact }, { full: true }),
    { code: 'SEARCH_RELEVANCE', path: searchPage })
})

test('bounded search batches preserve every row and catch a final misdirected identifier', async () => {
  const { fixture, exact } = readLiveLearnContract(repository)
  const browser = browserFixture()
  const seen = []
  const evaluate = browser.evaluate
  browser.evaluate = async (probe, batch, remaining) => {
    assert.ok(batch.length <= 16)
    assert.ok(remaining > 0 && remaining <= 60_000)
    seen.push(...batch)
    const rows = await evaluate(probe, batch)
    if (batch.at(-1) === exact.at(-1)) rows.at(-1).passed = false
    return rows
  }
  await assert.rejects(inspectLiveLearnBrowser(browser, { ...interactionContract, fixture, exact }, { full: true }),
    { code: 'SEARCH_RELEVANCE', path: searchPage, message: /canonical identifier/ })
  assert.deepEqual(seen.slice(4), [...fixture, ...exact])
})

test('search reports the affected batch on a timeout or incomplete or reordered results', async () => {
  const { fixture, exact } = readLiveLearnContract(repository)
  for (const [fail, reason] of [
    [() => { throw new LiveLearnBrowserError('Chrome command timed out (Runtime.evaluate).') }, /timed out/],
    [rows => rows.slice(1), /Missing/],
    [rows => rows.reverse(), /out-of-order/],
  ]) {
    const browser = browserFixture()
    const evaluate = browser.evaluate
    browser.evaluate = async (probe, batch) => {
      const rows = await evaluate(probe, batch)
      return batch[0] === fixture[16] ? fail(rows) : rows
    }
    await assert.rejects(inspectLiveLearnBrowser(browser, { ...interactionContract, fixture, exact }, { full: true }),
      error => {
        assert.equal(error.code, 'SEARCH_RELEVANCE')
        assert.equal(error.path, searchPage)
        assert.match(error.message, /Corpus rows 17–32 of 109/)
        assert.match(error.message, reason)
        return true
      })
  }
})

test('Chrome bounds a stalled interaction by the remaining probe budget', { skip: !chrome }, async () => {
  await withLiveLearnBrowser(origin, chrome, async browser => {
    await assert.rejects(browser.evaluate(() => new Promise(resolve => setTimeout(resolve, 30_000)), null, 100),
      /Chrome command timed out \(Runtime\.evaluate\)/)
    assert.equal(await browser.evaluate(() => true), true)
  }, [])
})

async function localSite(t, intercept = () => false) {
  const contract = readLiveLearnContract(repository)
  const types = { '': 'text/html', '.html': 'text/html', '.js': 'application/x-javascript', '.json': 'application/json' }
  const compression = { params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 1 } }
  const compressed = new Map([...contract.assets].map(([path, body]) => [path, brotliCompressSync(body, compression)]))
  const server = createServer((request, response) => {
    const path = new URL(request.url, origin).pathname
    if (intercept(path, request, response)) return
    if (!contract.assets.has(path)) {
      response.writeHead(404).end()
      return
    }
    const headers = {
      'Content-Type': types[extname(path)],
      'Content-Encoding': 'br',
      'Cache-Control': 'no-store',
    }
    response.writeHead(200, headers).end(compressed.get(path))
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => new Promise(resolve => server.close(resolve)))
  return 'http://127.0.0.1:' + server.address().port
}

async function runVerifier(t, site, args = [], { actions = true, env = {} } = {}) {
  const temporary = await mkdtemp(join(tmpdir(), 'finkore-live-test-'))
  t.after(() => rm(temporary, { recursive: true, force: true }))
  const summaryPath = join(temporary, 'summary.md')
  const options = {
    cwd: repository,
    env: { ...process.env, GITHUB_ACTIONS: String(actions), GITHUB_SHA: commit,
      GITHUB_STEP_SUMMARY: summaryPath, FINKORE_LEARN_TRANSFER: 'success', ...env },
    // Full search has a 60-second budget, plus local startup, copy and cleanup.
    timeout: args.includes('--full') ? 75_000 : 35_000,
  }
  const argv = ['docs/tools/check-live-learn.js', site, ...args]
  const { code = 0, stdout, stderr } = await runFile(process.execPath, argv, options).catch(error => {
    if (typeof error.code === 'number') return error
    throw error
  })
  const summary = await readFile(summaryPath, 'utf8')
  return { code, stdout, diagnostics: stdout + stderr, summary }
}

test('an access refusal stops retries and emits one safe Actions annotation and an inconclusive summary', async t => {
  const marker = 'PRIVATE_FIXTURE_SECRET'
  let requests = 0
  const site = await localSite(t, (_path, _request, response) => {
    requests++
    response.writeHead(403, { 'Content-Type': 'text/html', 'Set-Cookie': 'probe=' + marker })
      .end(marker + '\n::warning::fake%0Aannotation')
    return true
  })
  const { code, diagnostics, summary } = await runVerifier(t, site, ['--attempts', '3'])
  assert.equal(code, 1)
  assert.equal(requests, 1)
  assert.match(diagnostics, /Attempt 1\/3.*HTTP_ACCESS_DENIED.*\//)
  assert.match(diagnostics, /HTTP_ACCESS_DENIED.*403/)
  assert.equal(diagnostics.split('\n').filter(line => line.startsWith('::error')).length, 1)
  assert.doesNotMatch(diagnostics + summary, /PRIVATE_FIXTURE_SECRET|::warning::|fake%0Aannotation/)
  for (const label of ['Transfer', 'HTTP verification', 'Browser verification', 'Search verification',
    'Prompt verification', 'Attempts', 'Failed phase', 'Delivery']) assert.ok(summary.includes(label), label)
  assert.ok(summary.includes(commit))
  assert.match(summary, /- Delivery: INCONCLUSIVE/)
  assert.match(summary, /- Transfer: COMPLETED/)
  assert.match(summary, /- HTTP verification: INCONCLUSIVE/)
  assert.match(summary, /- Browser verification: NOT RUN/)
  assert.match(summary, /- Attempts: 1\/3/)
  assert.match(summary, /- Failed phase: HTTP verification/)
})

test('an unexpected redirect never prints a server-supplied target or follows it', async t => {
  let requests = 0
  const site = await localSite(t, (_path, _request, response) => {
    requests++
    response.writeHead(302, { Location: '/PRIVATE_FIXTURE_SECRET%0A::warning::fake' }).end()
    return true
  })
  const { code, diagnostics, summary } = await runVerifier(t, site)
  assert.equal(code, 1)
  assert.equal(requests, 1)
  assert.match(diagnostics, /UNEXPECTED_REDIRECT/)
  assert.doesNotMatch(diagnostics + summary, /PRIVATE_FIXTURE_SECRET|::warning::|fake/)
})

test('persistent HTTP unavailability fails after the requested bounded attempts', async t => {
  let requests = 0
  const site = await localSite(t, (_path, _request, response) => {
    requests++
    response.writeHead(503).end('Unavailable')
    return true
  })
  const { code, diagnostics, summary } = await runVerifier(t, site, ['--attempts', '2'])
  assert.equal(code, 1)
  assert.equal(requests, 2)
  assert.match(diagnostics, /Attempt 1\/2.*HTTP_UNAVAILABLE/)
  assert.match(diagnostics, /Attempt 2\/2.*HTTP_UNAVAILABLE/)
  assert.equal(diagnostics.split('\n').filter(line => line.startsWith('::error')).length, 1)
  assert.match(summary, /INCONCLUSIVE/)
})

test('a missing Chrome executable remains a failure after exact HTTP verification', async t => {
  const site = await localSite(t)
  const { code, diagnostics, summary } = await runVerifier(t, site,
    ['--chrome', '/missing/PRIVATE_FIXTURE_CHROME'])
  assert.equal(code, 1)
  assert.match(diagnostics, /BROWSER_STARTUP/)
  assert.doesNotMatch(diagnostics + summary, /PRIVATE_FIXTURE_CHROME/)
  assert.match(summary, /FAILED/)
})

test('invalid HTTP content encoding fails before Chrome starts', async t => {
  const site = await localSite(t, (path, _request, response) => {
    if (path !== searchPage) return false
    response.writeHead(200, { 'Content-Type': 'text/html', 'Content-Encoding': 'br' }).end('Invalid Brotli content')
    return true
  })
  const { code, diagnostics, summary } = await runVerifier(t, site)
  assert.equal(code, 1)
  assert.match(diagnostics, /HTTP_UNAVAILABLE\s+\/search\.html/)
  assert.match(summary, /- HTTP verification: INCONCLUSIVE/)
  assert.match(summary, /- Browser verification: NOT RUN/)
  assert.doesNotMatch(diagnostics + summary, /Invalid Brotli content/)
})

test('an unresponsive Chrome fails after exact HTTP verification and cleans up its profile', async t => {
  const site = await localSite(t)
  const temporary = await mkdtemp(join(tmpdir(), 'finkore-inert-chrome-'))
  t.after(() => rm(temporary, { recursive: true, force: true }))
  const profiles = join(temporary, 'profiles')
  await mkdir(profiles)
  const binary = join(temporary, 'chrome')
  await writeFile(binary, '#!/usr/bin/env node\nsetTimeout(() => {}, 30_000)\n', { mode: 0o700 })
  const start = performance.now()
  const { code, diagnostics, summary } = await runVerifier(t, site, ['--chrome', binary], { env: { TMPDIR: profiles } })
  assert.equal(code, 1)
  assert.match(diagnostics, /BROWSER_STARTUP.*timed out \(Target\.createTarget\)/)
  assert.match(summary, /- HTTP verification: PASSED/)
  assert.match(summary, /- Browser verification: FAILED/)
  assert.match(summary, /- Search verification: NOT RUN/)
  assert.match(summary, /- Prompt verification: NOT RUN/)
  assert.deepEqual(await readdir(profiles), [])
  assert.ok(performance.now() - start < 23_000, 'cleanup should not wait for a second full CDP command deadline')
})

test('direct-file Chrome navigation rejects files outside the test directory, including symlinks',
  { skip: !chrome }, async t => {
    const root = await mkdtemp(join(tmpdir(), 'finkore-local-browser-'))
    t.after(() => rm(root, { recursive: true, force: true }))
    const directory = join(root, 'reader')
    await mkdir(directory)
    await writeFile(join(directory, 'inside.html'), '<title>Reader</title>')
    await writeFile(join(root, 'outside.html'), '<title>External fixture</title>')
    await symlink('../outside.html', join(directory, 'link.html'))
    await withLiveLearnBrowser(pathToFileURL(directory + '/').href, chrome, async browser => {
      assert.ok(await browser.navigate('inside.html'))
      assert.equal(await browser.navigate('../outside.html'), false)
      assert.equal(await browser.navigate('link.html'), false)
    }, [])
  })

test('Chrome waits for delayed Home initialization and repeated fragment selection before copying',
  { skip: !chrome }, async t => {
    const { assets, promptClient, prompts } = readLiveLearnContract(repository)
    // Load the actual client only after the first fragment change. Controls
    // remain in their original, uninitialized HTML state until it runs.
    const delayed = assets.get('/').toString().replace(
      `<script src="${promptClient.slice(1)}" defer></script>`,
      `<script>addEventListener('hashchange', () => {
        const client = document.createElement('script')
        client.src = '${promptClient}'
        document.head.append(client)
      }, {once: true})</script>`)
    assert.ok(delayed.includes('document.head.append(client)'))
    const site = await localSite(t, (path, request, response) => {
      if (path !== '/') return false
      response.writeHead(200, { 'Content-Type': 'text/html' }).end(delayed)
      return true
    })
    await withLiveLearnBrowser(site, chrome, async browser => {
      assert.ok(await browser.navigate('/'))
      assert.ok(await browser.evaluate(() => document.querySelector('.prompt-categories').hidden))
      for (const i of [1, 2, 1]) {
        const { id, heading, text } = prompts[i]
        const result = await browser.evaluate(probePrompt, { home: true, label: heading, panel: id.toLowerCase() })
        assert.ok(result.visible && result.accessible)
        assert.deepEqual(result.writes, [text])
        await browser.evaluate(() => new Promise(resolve => {
          addEventListener('hashchange', () => resolve(true), { once: true })
          location.hash = 'prompt-core'
        }))
      }
      const manual = await browser.evaluate(async () => {
        navigator.clipboard.writeText = async () => { throw new Error('Denied') }
        document.querySelector('#prompt-core .prompt-copy').click()
        await Promise.resolve()
        return [getSelection().toString().trim(), document.querySelector('#prompt-library .prompt-status').textContent]
      })
      assert.equal(manual[0], prompts[0].text)
      assert.match(manual[1], /^Copy unavailable/)
    }, [])
  })

test('Chrome refuses hidden panels, disabled copy controls and incorrect category state',
  { skip: !chrome }, async t => {
    const site = await localSite(t)
    const { id, heading } = readLiveLearnContract(repository).prompts[1]
    await withLiveLearnBrowser(site, chrome, async browser => {
      for (const reason of ['hidden', 'disabled', 'category']) {
        assert.ok(await browser.navigate('/'))
        await browser.evaluate(reason => {
          const tab = document.querySelector('[aria-controls="prompt-rules"]')
          tab.addEventListener('click', () => {
            const panel = document.getElementById('prompt-rules')
            if (reason === 'hidden') panel.hidden = true
            if (reason === 'disabled') panel.querySelector('.prompt-copy').disabled = true
            if (reason === 'category') tab.setAttribute('aria-pressed', 'false')
          })
        }, reason)
        const result = await browser.evaluate(probePrompt, { home: true, label: heading, panel: id.toLowerCase() })
        assert.equal(result.visible, false, reason)
        assert.equal(await browser.evaluate(() => globalThis.finkoreProbeWrites.length), 0)
      }
    }, [])
  })

test('Chrome rejects denied public Home access even when direct index and HTTP root are correct',
  { skip: !chrome }, async t => {
    let rootDocuments = 0
    const site = await localSite(t, (path, request, response) => {
      if (path !== '/' || request.headers['sec-fetch-dest'] !== 'document') return false
      rootDocuments++
      response.writeHead(403, { 'Content-Type': 'text/html' }).end('<!doctype html><title>Denied</title>')
      return true
    })
    const { code, diagnostics, summary } = await runVerifier(t, site, ['--chrome', chrome])
    assert.equal(code, 1)
    assert.equal(rootDocuments, 1)
    assert.match(diagnostics, /HTTP_ACCESS_DENIED\s+\/.*403/)
    assert.match(summary, /- HTTP verification: PASSED/)
    assert.match(summary, /- Browser verification: INCONCLUSIVE/)
    assert.match(summary, /- Failed phase: Browser verification/)
  })

test('Chrome identifies browser-only search index access refusal before the search interaction',
  { skip: !chrome }, async t => {
    const { index: indexPath } = readLiveLearnContract(repository)
    let browserIndexRequests = 0
    const site = await localSite(t, (path, request, response) => {
      if (path !== indexPath || request.headers['sec-fetch-dest'] !== 'empty') return false
      browserIndexRequests++
      response.writeHead(403, { 'Content-Type': 'text/html' }).end('<!doctype html><title>Denied</title>')
      return true
    })
    const { code, diagnostics, summary } = await runVerifier(t, site, ['--chrome', chrome])
    assert.equal(code, 1)
    assert.equal(browserIndexRequests, 1)
    assert.match(diagnostics, /HTTP_ACCESS_DENIED\s+\/data\/search-index\..*403/)
    assert.match(summary, /INCONCLUSIVE/)
  })

test('a browser-only UTF-16LE search script fails exact byte verification',
  { skip: !chrome }, async t => {
    const { searchClient: scriptPath, assets: expected } = readLiveLearnContract(repository)
    const script = Buffer.from(expected.get(scriptPath).toString('utf8'), 'utf16le')
    const site = await localSite(t, (path, request, response) => {
      if (path !== scriptPath || request.headers['sec-fetch-dest'] !== 'script') return false
      response.writeHead(200, { 'Content-Type': 'application/x-javascript; charset=utf-16le' }).end(script)
      return true
    })
    const { code, diagnostics } = await runVerifier(t, site, ['--chrome', chrome])
    assert.equal(code, 1)
    assert.match(diagnostics, /REVISION_MISMATCH\s+\/js\/search\./)
  })

test('a cached Home script baseline cannot hide incompatible script bytes on Engineering Prompts',
  { skip: !chrome }, async t => {
    const { promptClient: scriptPath, assets: expected } = readLiveLearnContract(repository)
    let engineeringScripts = 0
    const site = await localSite(t, (path, request, response) => {
      if (path !== scriptPath || request.headers['sec-fetch-dest'] !== 'script') return false
      const engineering = request.headers.referer?.endsWith('/engineering-prompts.html')
      if (engineering) engineeringScripts++
      response.writeHead(200, {
        'Content-Type': 'application/x-javascript',
        'Cache-Control': 'public, max-age=3600',
      }).end(engineering ? '// Stale script variant' : expected.get(scriptPath))
      return true
    })
    const { code, diagnostics } = await runVerifier(t, site, ['--chrome', chrome])
    assert.equal(code, 1)
    assert.equal(engineeringScripts, 1)
    assert.match(diagnostics, /REVISION_MISMATCH\s+\/js\/prompts\./)
  })

test('Chrome rejects a copy control hidden by CSS even when all checked resource bytes match',
  { skip: !chrome }, async t => {
    const site = await localSite(t, (path, _request, response) => {
      if (path !== '/css/styles.css') return false
      response.writeHead(200, { 'Content-Type': 'text/css' }).end('.prompt-copy { visibility: hidden }')
      return true
    })
    const { code, diagnostics, summary } = await runVerifier(t, site, ['--chrome', chrome])
    assert.equal(code, 1)
    assert.match(diagnostics, /PROMPT_VISIBILITY\s+\//)
    assert.match(summary, /FAILED/)
  })

test('Chrome verifies exact redirected Home, a delayed search index and all seven copied prompts',
  { skip: !chrome }, async t => {
    const { index: indexPath, assets: expected } = readLiveLearnContract(repository)
    let delayed = false
    const site = await localSite(t, (path, request, response) => {
      if (path === '/') {
        response.writeHead(308, { Location: '/index.html' }).end()
        return true
      }
      if (path === indexPath && request.headers['sec-fetch-dest'] === 'empty') {
        delayed = true
        response.writeHead(200, { 'Content-Type': 'application/json' }).flushHeaders()
        setTimeout(() => response.end(expected.get(indexPath)), 500)
        return true
      }
      return false
    })
    const { code, stdout, summary } = await runVerifier(t, site, ['--chrome', chrome, '--full'], { actions: false })
    assert.equal(code, 0)
    assert.ok(delayed)
    const report = JSON.parse(stdout)
    assert.equal(report.assets.length, 8)
    assert.ok(report.checks.every(check => check.passed))
    for (const [group, minimum, total] of [
      ['all', 108, 109], ['general', 90, 91], ['natural', 33, 34], ['negative', 13, 13], ['identifiers', 5, 5],
    ]) {
      assert.equal(report.scores[group][1], total)
      assert.ok(report.scores[group][0] >= minimum, group)
    }
    assert.deepEqual(report.canonical, [466, 466])
    assert.equal(report.prompts.length, 7)
    assert.ok(report.prompts.every(prompt => prompt.passed))
    assert.match(summary, /PASSED/)
  })

test('temporary delivery unavailability can resolve before Chrome completes verification',
  { skip: !chrome }, async t => {
    let rootRequests = 0
    const site = await localSite(t, (path, request, response) => {
      if (path !== '/' || request.headers['sec-fetch-dest'] === 'document' || ++rootRequests !== 1) return false
      response.writeHead(429).end('Try again later')
      return true
    })
    const { code, stdout, diagnostics, summary } = await runVerifier(t, site,
      ['--chrome', chrome, '--attempts', '2'])
    assert.equal(code, 0)
    assert.equal(rootRequests, 2)
    assert.match(stdout, /Verified 8 HTTP resources, 4 smoke searches and 4 clipboard actions/)
    assert.match(diagnostics, /Attempt 1\/2.*HTTP_RATE_LIMITED/)
    assert.doesNotMatch(diagnostics, /^::error/m)
    assert.match(summary, /PASSED/)
    assert.match(summary, /- Attempts: 2\/2/)
  })

test('Home transfer case keeps retries local, completes and restarts in Chrome', { skip: !chrome }, async t => {
  const site = await localSite(t)
  const { assets } = readLiveLearnContract(repository)
  await withLiveLearnBrowser(site, chrome, async browser => {
    assert.ok(await browser.navigate('/index.html'))
    const states = await browser.evaluate(() => {
      const root = document.querySelector('.transfer')
      const current = () => root.querySelector('.question:not([hidden])')
      const answer = i => current().querySelectorAll('button')[i].click()
      const feedback = () => current().querySelector('[role=status]').textContent
      const hints = []
      for (const i of [0, 2]) {
        answer(i)
        hints.push(feedback())
      }
      answer(1)
      const second = document.activeElement.textContent
      for (const i of [0, 1]) {
        answer(i)
        hints.push(feedback())
      }
      answer(2)
      const result = document.activeElement.textContent
      root.querySelector('.restart').click()
      return { hints, second, result, reset: feedback(), retries: root.querySelectorAll('.retry').length }
    })
    assert.deepEqual(states.hints, [
      'Try again. The total is right. Which account gained €7?',
      'Try again. €37 plus €13 still makes €50. Look at who paid whom.',
      'Try again. Ben already has €27. A new transfer could pay him twice.',
      'Try again. The balances changed. An error alone cannot tell Ana whether the transfer failed.'
    ])
    assert.equal(states.second, 'The app reports an error.')
    assert.equal(states.result, 'Correct. The money moved.')
    assert.equal(states.reset, 'Select an answer to see what happens next.')
    assert.equal(states.retries, 0)
  }, assets.keys())
})

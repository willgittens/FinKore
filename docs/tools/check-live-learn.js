// SPDX-License-Identifier: MPL-2.0
/**
 * Checks a public Learn delivery against the expected local tree.
 * This developer tool reads public resources and local files without changing
 * them, writes only a disposable browser profile and an optional CI summary,
 * and does not define or execute financial behavior.
 */
import { createHash } from 'node:crypto'
import { appendFileSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { pathToFileURL } from 'node:url'
import { withLiveLearnBrowser } from './live-learn-browser.js'
import { readPromptLibrary } from './learn-prompts.js'

const searchPage = '/search.html'
const promptsPage = '/engineering-prompts.html'
const promptsScript = /<script src="(js\/prompts\.[a-f0-9]{64}\.js)" defer><\/script>/
const searchScript = /<script src="(js\/search\.[a-f0-9]{64}\.js)" data-index="(data\/search-index\.[a-f0-9]{64}\.json)" defer><\/script>/
const mime = {
  html: ['text/html'],
  js: ['application/javascript', 'text/javascript', 'application/ecmascript', 'text/ecmascript', 'application/x-javascript'],
  json: ['application/json'],
}
const hash = body => createHash('sha256').update(body).digest('hex')

class DeliveryError extends Error {
  constructor(code, path, detail) {
    super(`${code} ${path}: ${detail}`)
    this.code = code
    this.path = path
    this.detail = detail
  }
}

function require(condition, code, path, detail) {
  if (!condition) throw new DeliveryError(code, path, detail)
}

export function readLiveLearnContract(root) {
  const read = path => readFileSync(join(root, 'learn', path))
  const home = read('index.html')
  const search = read('search.html')
  const prompts = read('engineering-prompts.html')
  const searchLinks = searchScript.exec(search.toString('utf8'))
  const homeLink = promptsScript.exec(home.toString('utf8'))
  const promptsLink = promptsScript.exec(prompts.toString('utf8'))
  require(searchLinks && homeLink && promptsLink?.[1] === homeLink[1], 'EXPECTED_TREE', '/', 'Generate Learn with matching versioned search and prompt assets.')
  const [searchClient, index, promptClient] = [searchLinks[1], searchLinks[2], homeLink[1]].map(path => '/' + path)
  const assets = new Map([
    ['/', home], ['/index.html', home], [searchPage, search], [promptsPage, prompts],
    ...[searchClient, index, promptClient].map(path => [path, read(path.slice(1))]),
  ])
  for (const path of [searchClient, index, promptClient]) {
    require(path.split('.')[1] === hash(assets.get(path)), 'EXPECTED_TREE', path, 'Content does not match the filename digest.')
  }
  const fixture = JSON.parse(readFileSync(join(root, 'docs/tools/test/fixtures/search-relevance.json'), 'utf8'))
  const exact = JSON.parse(assets.get(index)).entries.flatMap(entry =>
    entry.identifiers.map(id => ({ query: id, expected: [entry.href], maxRank: 1, category: 'canonical-id' })))
  const promptsModel = readPromptLibrary(root)
  return { assets, searchClient, index, promptClient, fixture, exact, prompts: promptsModel.records }
}

function checkRepresentation(assets, path, response, browser = false) {
  const label = browser ? 'Chrome' : 'HTTP'
  require(response, 'INTERACTION', path, `${label} did not request the expected resource.`)
  require(response.status === 200, 'HTTP', path, `${label} returned status ${response.status}.`)
  const kind = path === '/' ? 'html' : path.split('.').at(-1)
  const type = (response.type ?? '').split(';')[0].trim().toLowerCase()
  require(mime[kind].includes(type), 'CONTENT_TYPE', path, `${label} did not return the expected ${kind.toUpperCase()} media type.`)
  const actual = hash(response.body)
  const expected = hash(assets.get(path))
  require(actual === expected, kind === 'json' ? 'INDEX_INCOMPATIBLE' : 'REVISION_MISMATCH',
    path, `${label} body SHA-256 ${actual} differs from expected ${expected}.`)
  return { path, sha256: actual, bytes: response.body.length }
}

export async function fetchLiveLearnAssets(origin, assets, get = fetch) {
  const results = []
  for (const path of assets.keys()) {
    let response, body
    try {
      response = await get(new URL(path, origin), {
        credentials: 'omit', redirect: 'manual', signal: AbortSignal.timeout(8000),
      })
      // A host may redirect the root to its exact same-origin index document.
      if (path === '/' && [301, 302, 307, 308].includes(response.status) &&
          new URL(response.headers.get('location') ?? '', origin).href === new URL('/index.html', origin).href) {
        await response.body?.cancel()
        response = await get(new URL('/index.html', origin), {
          credentials: 'omit', redirect: 'manual', signal: AbortSignal.timeout(8000),
        })
      }
      body = Buffer.from(await response.arrayBuffer())
    } catch {
      throw new DeliveryError('HTTP', path, 'Request failed or timed out.')
    }
    results.push(checkRepresentation(assets, path, { status: response.status, type: response.headers.get('content-type'), body }))
  }
  return results
}

const example = 'Can I retry a financial operation without charging twice?'
const smoke = [
  { query: example, expected: ['evidence.html#retry-effects', 'article-java-payment-core-case-study.html'], maxRank: 5 },
  { query: 'idempotency', expected: ['article-java-payment-core-case-study.html'], maxRank: 1 },
  { query: 'CORE-002.3', expected: ['coredoc.html#core-002-3'], maxRank: 1 },
  { query: 'qzxv-no-public-match-97531', expected: [], maxRank: 0 },
]

function runQueries(tests) {
  const input = document.getElementById('search-query')
  const collection = document.getElementById('search-collection')
  const form = document.getElementById('search-form')
  const results = document.getElementById('search-results')
  const status = document.getElementById('search-status')
  return tests.map(test => {
    const filter = test.collection ?? ''
    if (![...collection.options].some(option => option.value === filter)) return { ...test, passed: false }
    const previous = results.firstElementChild
    input.value = test.query
    collection.value = filter
    form.querySelector('button').click()
    const match = /^(\d+) matching results?\b/i.exec(status.textContent.trim())
    const total = match && previous !== results.firstElementChild ? Number(match[1]) : null
    const hrefs = [...results.querySelectorAll('article h2 a, article h3 a')].map(a => a.getAttribute('href'))
    const position = hrefs.findIndex(href => test.expected.includes(test.allowFragment ? href.split('#')[0] : href))
    const rank = position < 0 ? null : position + 1
    const passed = test.maxRank === 0 ? total === 0 : total !== null && rank !== null && rank <= test.maxRank
    return { query: test.query, category: test.category, collection: filter, maxRank: test.maxRank, expected: test.expected, rank, total, top: hrefs.slice(0, 5), passed }
  })
}

function queryScores(rows) {
  const categories = {
    all: () => true,
    general: row => !['technical-identifier', 'negative'].includes(row.category) && row.maxRank > 0,
    natural: row => row.category === 'natural-language',
    negative: row => row.maxRank === 0,
    identifiers: row => row.category === 'technical-identifier',
  }
  return Object.fromEntries(Object.entries(categories).map(([name, select]) => {
    const group = rows.filter(select)
    return [name, [group.filter(row => row.passed).length, group.length]]
  }))
}

async function probePrompt({ home, label, anchor }) {
  const library = document.getElementById('prompt-library')
  let card
  if (home) {
    const tab = [...library.querySelectorAll('.prompt-category')].find(button => button.textContent.trim() === label)
    if (!tab || tab.hidden || !tab.getClientRects().length) return { visible: false }
    tab.click()
    card = document.getElementById(tab.getAttribute('aria-controls'))
  } else card = document.getElementById(anchor)
  const button = card?.querySelector('.prompt-copy')
  if (!button || button.hidden || !button.getClientRects().length) return { visible: false }
  globalThis.finkoreProbeWrites.length = 0
  button.click()
  // The intercepted clipboard resolves successfully. Observe the accessible
  // announcement after it resolves instead of granting host clipboard access.
  await Promise.resolve()
  const status = (home ? library : card).querySelector('.prompt-status')
  return { visible: true, writes: globalThis.finkoreProbeWrites, status: status.textContent.trim() }
}

export async function inspectLiveLearnBrowser(browser, contract, { full = false } = {}) {
  const { assets, searchClient, index, promptClient, fixture, exact, prompts } = contract
  const verifyBody = async path => checkRepresentation(assets, path, await browser.response(path), true)
  const open = async path => {
    require(await browser.navigate(path), 'INTERACTION', path, 'Chrome could not load the expected page.')
    await verifyBody(path)
  }
  await open(searchPage)
  await verifyBody(searchClient)
  require(await browser.waitFor(() => {
    const status = document.getElementById('search-status')
    const form = document.getElementById('search-form')
    if (!form || !status) return false
    document.getElementById('search-query').value = 'CORE-002.3'
    form.querySelector('button').click()
    return /^\d+ matching results?\b/.test(status.textContent)
  }), 'INTERACTION', searchPage, 'Search did not initialize.')
  await verifyBody(index)
  const checks = await browser.evaluate(runQueries, smoke)
  require(checks?.every(row => row.passed), 'INTERACTION', searchPage, 'A mandatory search or result destination failed.')

  let results, scores, canonical
  if (full) {
    results = await browser.evaluate(runQueries, fixture)
    require(results?.length === 109, 'INTERACTION', searchPage, 'The 109-case corpus did not run.')
    scores = queryScores(results)
    require(scores.all[0] >= 108 && scores.general[0] >= 90 && scores.natural[0] >= 33 &&
      scores.negative[0] === 13 && scores.identifiers[0] === 5, 'INTERACTION', searchPage, 'Full search acceptance thresholds failed.')
    const exactRows = await browser.evaluate(runQueries, exact)
    canonical = [exactRows?.filter(row => row.passed).length ?? 0, exact.length]
    require(canonical[0] === canonical[1] && canonical[1] === 466, 'INTERACTION', searchPage, 'A canonical identifier did not resolve first.')
  }

  const promptResults = []
  for (const [path, records] of [['/index.html', full ? prompts.slice(0, 4) : prompts.slice(0, 1)], [promptsPage, prompts.slice(4)]]) {
    await open(path)
    await verifyBody(promptClient)
    for (const { id, heading, anchor, text, copyText } of records) {
      const probe = await browser.evaluate(probePrompt, { home: !anchor, label: heading, anchor })
      require(probe?.visible && probe.writes.length === 1 && probe.writes[0] === (copyText ?? text) && /^Prompt copied\b/.test(probe.status),
        'INTERACTION', path, `Visible copy, exact text, or success announcement failed for ${id}.`)
      promptResults.push({ id, passed: true })
    }
  }
  return { checks, results, scores, canonical, prompts: promptResults }
}

function cliOptions(args) {
  const [raw, ...options] = args
  const url = new URL(raw)
  if (url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw new Error('Provide an origin without credentials, path, query or fragment.')
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname))) {
    throw new Error('HTTPS is required except for a loopback test server.')
  }
  const flags = new Set()
  const config = { origin: url.origin, chrome: process.env.FINKORE_CHROME || 'google-chrome', attempts: 1, full: false }
  for (let i = 0; i < options.length; i++) {
    const flag = options[i]
    if (flags.has(flag)) throw new Error('Duplicate command option.')
    flags.add(flag)
    if (flag === '--full') config.full = true
    else if (flag === '--chrome' && options[i + 1] && !options[i + 1].startsWith('--')) config.chrome = options[++i]
    else if (flag === '--attempts' && /^[123]$/.test(options[i + 1] ?? '')) config.attempts = Number(options[++i])
    else throw new Error('Usage: node docs/tools/check-live-learn.js ORIGIN [--full] [--attempts 1–3] [--chrome path]')
  }
  return config
}

async function main() {
  const config = cliOptions(process.argv.slice(2))
  const commit = /^[a-f0-9]{40}$/.test(process.env.GITHUB_SHA ?? '') ? process.env.GITHUB_SHA : null
  const contract = readLiveLearnContract(process.cwd())
  const summarize = line => {
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY,
      `\n## Learn public verification\n\n${commit ? 'Commit: `' + commit + '`\n\n' : ''}${line}\n`)
  }
  for (let attempt = 1; attempt <= config.attempts; attempt++) {
    try {
      const assets = await fetchLiveLearnAssets(config.origin, contract.assets)
      let interaction
      try {
        interaction = await withLiveLearnBrowser(config.origin, config.chrome,
          browser => inspectLiveLearnBrowser(browser, contract, config))
      } catch (error) {
        if (error instanceof DeliveryError) throw error
        throw new DeliveryError('BROWSER', '/', 'Chrome could not complete the read-only interaction checks.')
      }
      summarize(`Public verification passed for ${assets.length} resources, ${interaction.checks.length} smoke searches and ${interaction.prompts.length} clipboard actions.`)
      console.log(JSON.stringify({ commit, attempt, assets, ...interaction }, null, 2))
      return
    } catch (error) {
      if (!(error instanceof DeliveryError)) throw error
      console.error(`Attempt ${attempt}/${config.attempts}: ${error.message}`)
      if (attempt === config.attempts) {
        summarize(`Transfer may have completed. Public verification failed with **${error.code}** at \`${error.path}\`. ${error.detail}`)
        process.exitCode = 1
        return
      }
      await sleep(5000 * attempt)
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(error => {
    console.error(error instanceof DeliveryError ? error.message : 'Unable to verify Learn. Check the command options and generated checkout.')
    process.exitCode = 1
  })
}

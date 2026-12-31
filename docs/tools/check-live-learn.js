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
import { LiveLearnBrowserError, withLiveLearnBrowser } from './live-learn-browser.js'
import { readPromptLibrary } from './learn-prompts.js'

const searchPage = '/search.html'
const promptsPage = '/engineering-prompts.html'
const indexPage = '/index.html'
const indexRedirectStatuses = [301, 302, 307, 308]
const httpDeadlineMs = 8000
const transportTimeouts = new Set(['ETIMEDOUT', 'UND_ERR_CONNECT_TIMEOUT', 'UND_ERR_HEADERS_TIMEOUT', 'UND_ERR_BODY_TIMEOUT'])
const safeTransportCodes = new Set([
  ...transportTimeouts, 'EAI_AGAIN', 'ENOTFOUND', 'ECONNREFUSED', 'ECONNRESET', 'ENETUNREACH', 'EHOSTUNREACH',
  'UND_ERR_SOCKET', 'CERT_HAS_EXPIRED', 'ERR_TLS_CERT_ALTNAME_INVALID', 'UNABLE_TO_VERIFY_LEAF_SIGNATURE',
])
const transferScript = /<script src="(js\/transfer\.[a-f0-9]{64}\.js)" defer><\/script>/
const promptsScript = /<script src="(js\/prompts\.[a-f0-9]{64}\.js)" defer><\/script>/
const searchScript = /<script src="(js\/search\.[a-f0-9]{64}\.js)" data-index="(data\/search-index\.[a-f0-9]{64}\.json)" defer><\/script>/
const mime = {
  html: ['text/html'],
  js: ['application/javascript', 'text/javascript', 'application/ecmascript', 'text/ecmascript', 'application/x-javascript'],
  json: ['application/json'],
}
const hash = body => createHash('sha256').update(body).digest('hex')

const guidance = {
  HTTP_ACCESS_DENIED: 'Check public hosting access from the verification runner.',
  HTTP_RATE_LIMITED: 'Check the public host rate limit and retry later.',
  HTTP_TIMEOUT: 'Check DNS, connectivity and hosting response times.',
  HTTP_UNAVAILABLE: 'Check public hosting availability and runner connectivity.',
  HTTP: 'Check that the exact resource was published and is publicly available.',
  UNEXPECTED_REDIRECT: 'Check the public routing for the requested resource.',
  CONTENT_TYPE: 'Check the media type configured by the host.',
  REVISION_MISMATCH: 'Compare the published resource with this checkout and check cache propagation.',
  INDEX_INCOMPATIBLE: 'Check that Search uses the index paired with this checkout.',
  BROWSER_STARTUP: 'Check the Chrome executable and runner browser setup.',
  BROWSER_NAVIGATION: 'Check whether Chrome can open this public page.',
  BROWSER_RESOURCE_CAPTURE: 'Check resource loading and Chrome DevTools support.',
  SEARCH_INITIALIZATION: 'Check whether the paired script and index initialize Search.',
  SEARCH_RELEVANCE: 'Run the full search corpus against the published checkout.',
  PROMPT_VISIBILITY: 'Check prompt controls and the associated reader in Chrome.',
  CLIPBOARD_VERIFICATION: 'Check the exact copy payload and accessible status in Chrome.',
  EXPECTED_TREE: 'Run the Learn build and checks from the exact published checkout.',
  OPTIONS: 'Check the origin and verifier options.',
  VERIFIER: 'Check the local verifier setup and the workflow step logs.',
}
const external = new Set(['HTTP_ACCESS_DENIED', 'HTTP_RATE_LIMITED', 'HTTP_TIMEOUT', 'HTTP_UNAVAILABLE'])

class DeliveryError extends Error {
  constructor(code, path, detail) {
    super(`${code} ${path}: ${detail}`)
    this.code = code
    this.path = path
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
  const transferLink = transferScript.exec(home.toString('utf8'))
  require(transferLink, 'EXPECTED_TREE', '/', 'Generate Learn with the versioned Home case script.')
  const transferClient = '/' + transferLink[1]
  require(searchLinks && homeLink && promptsLink?.[1] === homeLink[1], 'EXPECTED_TREE', '/', 'Generate Learn with matching versioned search and prompt assets.')
  const [searchClient, index, promptClient] = [searchLinks[1], searchLinks[2], homeLink[1]].map(path => '/' + path)
  const assets = new Map([
    ['/', home], [indexPage, home], [searchPage, search], [promptsPage, prompts],
    ...[searchClient, index, promptClient, transferClient].map(path => [path, read(path.slice(1))]),
  ])
  for (const path of [searchClient, index, promptClient, transferClient]) {
    require(path.split('.')[1] === hash(assets.get(path)), 'EXPECTED_TREE', path, 'Content does not match the filename digest.')
  }
  const fixture = JSON.parse(readFileSync(join(root, 'docs/tools/test/fixtures/search-relevance.json'), 'utf8'))
  const exact = JSON.parse(assets.get(index)).entries.flatMap(entry =>
    entry.identifiers.map(id => ({ query: id, expected: [entry.href], maxRank: 1, category: 'canonical-id' })))
  const promptsModel = readPromptLibrary(root)
  return { assets, searchClient, index, promptClient, transferClient, fixture, exact, prompts: promptsModel.records }
}

function checkRepresentation(assets, path, response, browser = false) {
  const label = browser ? 'Chrome' : 'HTTP'
  require(response, 'BROWSER_RESOURCE_CAPTURE', path, 'Chrome did not capture the expected resource.')
  const status = response.status
  const code = [401, 403].includes(status) ? 'HTTP_ACCESS_DENIED'
    : status === 429 ? 'HTTP_RATE_LIMITED'
    : status >= 500 && status <= 599 ? 'HTTP_UNAVAILABLE'
    : status >= 300 && status < 400 && status !== 304 ? 'UNEXPECTED_REDIRECT' : 'HTTP'
  require(status === 200, code, path, `${label} expected HTTP 200 and received ${status}.`)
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
    let requestPath = path
    let readingBody = false
    const started = performance.now()
    const options = { credentials: 'omit', redirect: 'manual', signal: AbortSignal.timeout(httpDeadlineMs) }
    try {
      let response = await get(new URL(requestPath, origin), options)
      // A host may redirect the root to its exact same-origin index document.
      const location = response.headers.get('location')
      if (path === '/' && indexRedirectStatuses.includes(response.status) && location &&
          URL.parse(location, origin)?.href === new URL(indexPage, origin).href) {
        await response.body?.cancel().catch(() => {})
        requestPath = indexPage
        response = await get(new URL(requestPath, origin), options)
      }
      if (response.status !== 200) {
        await response.body?.cancel().catch(() => {})
        checkRepresentation(assets, path, { status: response.status })
      }
      readingBody = true
      const body = Buffer.from(await response.arrayBuffer())
      results.push(checkRepresentation(assets, path, { status: response.status, type: response.headers.get('content-type'), body }))
    } catch (error) {
      if (error instanceof DeliveryError) throw error
      const cause = error?.cause
      const transportErrors = cause instanceof AggregateError ? cause.errors : []
      const codes = [...new Set([error, cause, ...transportErrors].map(item => item?.code).filter(code => safeTransportCodes.has(code)))]
      const deadlineReached = options.signal.aborted
      const timeout = deadlineReached || ['TimeoutError', 'AbortError'].includes(error?.name) ||
        codes.some(code => transportTimeouts.has(code))
      const outcome = timeout ? 'HTTP timed out' : 'HTTP request failed'
      const stage = readingBody ? 'while reading the HTTP 200 body' : 'before response headers'
      const elapsed = Math.round(performance.now() - started)
      const details = requestPath === path ? [] : [`redirect destination ${requestPath}`]
      if (deadlineReached) details.push(`${httpDeadlineMs} ms verifier deadline reached`)
      details.push(...codes)
      const context = details.length ? ` (${details.join(', ')})` : ''
      throw new DeliveryError(timeout ? 'HTTP_TIMEOUT' : 'HTTP_UNAVAILABLE', path,
        `${outcome} ${stage} after ${elapsed} ms${context}.`)
    }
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
const mandatoryJavaQueries = ['idempotency', 'idempotency key', 'duplicate charge']
// Each submission renders the reader, moves focus and scrolls the results.
// Bound both work per CDP command and total time across all three groups.
const searchBatchSize = 16
const searchBudgetMs = 60_000

function runQueries(tests) {
  const input = document.getElementById('search-query')
  const collection = document.getElementById('search-collection')
  const submit = document.querySelector('#search-form button[type=submit]')
  const results = document.getElementById('search-results')
  const status = document.getElementById('search-status')
  return tests.map(test => {
    const filter = test.collection ?? ''
    if (![...collection.options].some(option => option.value === filter)) return { ...test, passed: false }
    const previous = results.firstElementChild
    input.value = test.query
    collection.value = filter
    submit.click()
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

export async function probePrompt({ home, label, anchor, panel }) {
  // Share one deadline across the transition, selection and copy. Never
  // repeat a click while waiting for the result of that action.
  const deadline = performance.now() + 4000
  const until = async ready => {
    do {
      if (ready()) return true
      await new Promise(requestAnimationFrame)
    } while (performance.now() < deadline)
    return false
  }
  const visible = element => element && !element.matches(':disabled') &&
    !element.closest('[hidden], [inert], [aria-hidden=true]') &&
    element.checkVisibility({ opacityProperty: true, visibilityProperty: true }) &&
    [...element.getClientRects()].some(rect => rect.width && rect.height)
  const library = document.getElementById('prompt-library')
  const card = document.getElementById(anchor ?? panel)
  let tab
  if (home) {
    // The page's hashchange handler selects the default category. Wait for
    // that handler before clicking another category, even if :target matches.
    let settled = location.hash === '#prompt-library'
    if (!settled) {
      addEventListener('hashchange', () => { settled = true }, { once: true })
      location.hash = 'prompt-library'
    }
    tab = [...(library?.querySelectorAll('.prompt-category') ?? [])].find(button => button.textContent.trim() === label)
    if (!await until(() => settled && library?.matches(':target') && visible(tab) &&
      tab.getAttribute('aria-controls') === panel && library.contains(card))) return { visible: false }
    tab.click()
  }
  const button = card?.querySelector('.prompt-copy')
  const selected = () => visible(card) && visible(button) && (!home ||
    (visible(tab) && tab.getAttribute('aria-pressed') === 'true' &&
      library.querySelectorAll('.prompt-category[aria-pressed=true]').length === 1))
  if (!await until(selected)) return { visible: false }
  const status = (home ? library : card).querySelector('.prompt-status')
  // A stale success message cannot acknowledge a new clipboard write.
  if (status?.textContent.trim()) return { visible: true, writes: [], accessible: false }
  globalThis.finkoreProbeWrites.length = 0
  button.click()
  const announced = await until(() => visible(status) && /^Prompt copied\b/.test(status.textContent.trim()) &&
    status.getAttribute('role') === 'status' && status.getAttribute('aria-live') === 'polite')
  return {
    visible: !!selected(), writes: globalThis.finkoreProbeWrites, status: status?.textContent.trim(),
    accessible: announced,
  }
}

function browserFailure(error, code, path, context = '') {
  if (error instanceof DeliveryError) return error
  const detail = error instanceof LiveLearnBrowserError ? error.message : 'Chrome check did not complete.'
  return new DeliveryError(code, path, context + detail)
}

async function browserCheck(code, path, operation, context) {
  try {
    return await operation()
  } catch (error) {
    throw browserFailure(error, code, path, context)
  }
}

export async function inspectLiveLearnBrowser(browser, contract, { full = false, phase = () => {} } = {}) {
  const { assets, searchClient, index, promptClient, transferClient, fixture, exact, prompts } = contract
  const capture = (path, wait) => browserCheck('BROWSER_RESOURCE_CAPTURE', path, () => browser.response(path, wait))
  const verifyBody = async path => checkRepresentation(assets, path, await capture(path), true)
  const open = async path => {
    phase('browser')
    const loaded = await browserCheck('BROWSER_NAVIGATION', path, () => browser.navigate(path, indexRedirectStatuses))
    const response = await capture(path, loaded)
    if (response && response.status !== 200) checkRepresentation(assets, path, response, true)
    require(loaded, 'BROWSER_NAVIGATION', path, 'Chrome did not finish loading the expected page.')
    checkRepresentation(assets, path, response, true)
  }
  await open(searchPage)
  await verifyBody(searchClient)
  await verifyBody(index)
  phase('search')
  require(await browserCheck('SEARCH_INITIALIZATION', searchPage, () => browser.waitFor(() => {
    const status = document.getElementById('search-status')
    return !!document.querySelector('#archive[data-loaded] #search-form button[type=submit]:enabled') &&
      /^\d+ matching results?\b/.test(status?.textContent)
  })), 'SEARCH_INITIALIZATION', searchPage, 'Search did not initialize.')
  const deadline = performance.now() + searchBudgetMs
  const evaluateQueries = async (group, tests) => {
    const rows = []
    for (let start = 0; start < tests.length; start += searchBatchSize) {
      const batch = tests.slice(start, start + searchBatchSize)
      const context = `${group} rows ${start + 1}–${start + batch.length} of ${tests.length}: `
      const remaining = Math.ceil(deadline - performance.now())
      require(remaining > 0, 'SEARCH_RELEVANCE', searchPage, context + 'Search time budget exhausted.')
      const observed = await browserCheck('SEARCH_RELEVANCE', searchPage,
        () => browser.evaluate(runQueries, batch, remaining), context)
      const complete = Array.isArray(observed) && observed.length === batch.length &&
        observed.every((row, i) => row?.query === batch[i].query)
      require(complete, 'SEARCH_RELEVANCE', searchPage, context + 'Missing or out-of-order results.')
      rows.push(...observed)
    }
    return rows
  }
  const checks = await evaluateQueries('Smoke', smoke)
  require(checks?.length === smoke.length && checks.every(row => row.passed),
    'SEARCH_RELEVANCE', searchPage, 'A mandatory search or result destination failed.')

  let results, scores, canonical
  if (full) {
    results = await evaluateQueries('Corpus', fixture)
    require(results?.length === 109, 'SEARCH_RELEVANCE', searchPage, 'The 109-case corpus did not run.')
    require(mandatoryJavaQueries.every(query => results.some(row => row.query === query && row.passed && row.rank === 1)),
      'SEARCH_RELEVANCE', searchPage, 'A required exact Java Payment Core result did not rank first.')
    scores = queryScores(results)
    require(scores.all[0] >= 108 && scores.general[0] >= 90 && scores.natural[0] >= 33 &&
      scores.negative[0] === 13 && scores.identifiers[0] === 5, 'SEARCH_RELEVANCE', searchPage, 'Full search acceptance thresholds failed.')
    const exactRows = await evaluateQueries('Canonical', exact)
    canonical = [exactRows?.filter(row => row.passed).length ?? 0, exact.length]
    require(canonical[0] === canonical[1] && canonical[1] === 466, 'SEARCH_RELEVANCE', searchPage, 'A canonical identifier did not resolve first.')
  }
  phase('search', 'PASSED')

  const promptResults = []
  await open(indexPage)
  await verifyBody(transferClient)
  await verifyBody(promptClient)
  for (const [path, records] of [['/', full ? prompts.slice(0, 4) : prompts.slice(0, 1)], [promptsPage, prompts.slice(4)]]) {
    await open(path)
    await verifyBody(promptClient)
    if (path === promptsPage) phase('browser', 'PASSED')
    phase('prompts')
    for (const { id, heading, anchor, text, copyText } of records) {
      const probe = await browserCheck('CLIPBOARD_VERIFICATION', path,
        () => browser.evaluate(probePrompt, { home: !anchor, label: heading, anchor, panel: id.toLowerCase() }))
      require(probe?.visible, 'PROMPT_VISIBILITY', path, `Copy control is not visible or enabled for ${id}.`)
      require(probe.writes?.length === 1 && probe.writes[0] === (copyText ?? text),
        'CLIPBOARD_VERIFICATION', path, `Exact clipboard text did not match for ${id}.`)
      require(probe.accessible && /^Prompt copied\b/.test(probe.status),
        'CLIPBOARD_VERIFICATION', path, `Accessible copy success announcement was missing for ${id}.`)
      promptResults.push({ id, passed: true })
    }
  }
  phase('prompts', 'PASSED')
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

const phaseLabels = {
  setup: 'Verifier setup',
  http: 'HTTP verification',
  browser: 'Browser verification',
  search: 'Search verification',
  prompts: 'Prompt verification',
}
const escapeCommand = text => text.replaceAll('%', '%25').replaceAll('\r', '%0D').replaceAll('\n', '%0A')

async function main() {
  const commit = /^[a-f0-9]{40}$/.test(process.env.GITHUB_SHA ?? '') ? process.env.GITHUB_SHA : null
  const transfer = process.env.FINKORE_LEARN_TRANSFER === 'success' ? 'COMPLETED'
    : process.env.FINKORE_LEARN_TRANSFER === 'not-applicable' ? 'NOT APPLICABLE' : 'UNKNOWN'
  const status = { http: 'NOT RUN', browser: 'NOT RUN', search: 'NOT RUN', prompts: 'NOT RUN' }
  let active = 'setup', attempt = 0, config
  const phase = (name, value = 'INCOMPLETE') => {
    status[name] = value
    active = name
  }
  const summarize = (delivery, detail, failure = false) => {
    if (!process.env.GITHUB_STEP_SUMMARY) return
    const lines = [
      '## Learn public verification', '',
      `- Commit: ${commit ?? 'UNKNOWN'}`,
      `- Transfer: ${transfer}`, `- Delivery: ${delivery}`,
      ...Object.entries(status).map(([name, value]) => `- ${phaseLabels[name]}: ${value}`),
      `- Attempts: ${attempt}${config ? '/' + config.attempts : ''}`,
      `- Failed phase: ${failure ? phaseLabels[active] : 'NONE'}`, '', detail, '',
    ]
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n')
  }
  const describe = error => `${error.message} ${guidance[error.code]}`
  const fail = error => {
    const delivery = external.has(error.code) ? 'INCONCLUSIVE' : 'FAILED'
    if (active !== 'setup') phase(active, delivery)
    if (process.env.GITHUB_ACTIONS === 'true') {
      const count = attempt ? `Attempt ${attempt}/${config.attempts}: ` : ''
      console.log('::error title=Learn public verification::' + escapeCommand(count + describe(error)))
    }
    summarize(delivery, describe(error), true)
    process.exitCode = 1
  }
  let contract
  try {
    config = cliOptions(process.argv.slice(2))
    contract = readLiveLearnContract(process.cwd())
  } catch (cause) {
    const error = cause instanceof DeliveryError ? cause
      : new DeliveryError(config ? 'EXPECTED_TREE' : 'OPTIONS', '/',
        config ? 'The expected Learn tree could not be read.' : 'Invalid verifier arguments.')
    console.error(describe(error))
    fail(error)
    return
  }
  for (attempt = 1; attempt <= config.attempts; attempt++) {
    for (const name of Object.keys(status)) status[name] = 'NOT RUN'
    let result
    try {
      phase('http')
      const assets = await fetchLiveLearnAssets(config.origin, contract.assets)
      phase('http', 'PASSED')
      phase('browser')
      let entered = false
      const interaction = await withLiveLearnBrowser(config.origin, config.chrome, browser => {
        entered = true
        return inspectLiveLearnBrowser(browser, contract, { ...config, phase })
      }, contract.assets.keys()).catch(error => {
        throw browserFailure(error, entered ? 'VERIFIER' : 'BROWSER_STARTUP', '/')
      })
      result = { commit, attempt, assets, ...interaction }
    } catch (cause) {
      const error = cause instanceof DeliveryError ? cause : new DeliveryError('VERIFIER', '/', 'Verification could not complete.')
      console.error(`Attempt ${attempt}/${config.attempts}: ${describe(error)}`)
      if (attempt === config.attempts || error.code === 'HTTP_ACCESS_DENIED') {
        fail(error)
        return
      }
      await sleep(5000 * attempt)
      continue
    }
    let detail = `Verified ${result.assets.length} HTTP resources, ${result.checks.length} smoke searches and ${result.prompts.length} clipboard actions.`
    if (result.scores) {
      const { all, general, natural, negative, identifiers } = result.scores
      detail += `\n\nFull search: corpus ${all.join('/')}, general ${general.join('/')}, natural language ${natural.join('/')}, ` +
        `negative controls ${negative.join('/')}, technical samples ${identifiers.join('/')}, canonical identifiers ${result.canonical.join('/')}.`
    }
    summarize('PASSED', detail)
    if (process.env.GITHUB_ACTIONS === 'true') console.log(detail)
    else console.log(JSON.stringify(result, null, 2))
    return
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(() => {
    console.error('Unable to write the Learn verification result.')
    process.exitCode = 1
  })
}

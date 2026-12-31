// SPDX-License-Identifier: MPL-2.0
/**
 * Drives a temporary Chrome session for the public Learn developer tool.
 * It reads public HTTP resources or local test files, writes only a disposable browser profile,
 * does not change repository or remote content, and does not define financial behavior.
 */
import { spawn } from 'node:child_process'
import { mkdtemp, realpath, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, sep } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'

// Only fixed diagnostics and verifier-owned CDP method names cross into CI logs.
export class LiveLearnBrowserError extends Error {}

const maxResourceBytes = 2_000_000
const commandTimeoutMs = 12000

export async function withLiveLearnBrowser(origin, chrome, evaluateSite, paths) {
  // Direct-file tests opt into one local directory. File URLs have opaque
  // origins, so comparing their origin strings cannot enforce this boundary.
  const localRoot = origin.startsWith('file:') ? await realpath(new URL(origin)) + sep : null
  const profile = await mkdtemp(join(tmpdir(), 'finkore-live-chrome-'))
  const child = spawn(chrome, [
    '--headless', '--disable-dev-shm-usage', '--disable-background-networking',
    '--disable-breakpad', '--no-first-run', '--no-default-browser-check',
    '--remote-debugging-pipe', '--user-data-dir=' + profile,
  ], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] })
  const pending = new Map()
  const expected = new Map([...paths].map(path => [
    new URL(path, origin).href, path.endsWith('.js') ? 'Script' : path.endsWith('.json') ? 'Fetch' : 'Document',
  ]))
  const responses = new Map()
  const duplicates = new Set()
  const redirects = new Map()
  const bodies = new Map()
  const completed = new Map()
  let sequence = 0
  let buffer = ''
  let browserError
  let sessionId, frameId
  const tracked = (url, type, frame) => type !== undefined && frame === frameId && expected.get(url) === type
  function failPending(detail) {
    browserError ??= detail
    for (const callback of pending.values()) callback(undefined)
  }
  child.on('error', error => failPending(error.code === 'ENOENT'
    ? 'Chrome executable was not found.' : 'Chrome process could not start or be signaled.'))
  child.stdio[3].on('error', () => failPending('Chrome command pipe closed.'))
  child.stdio[4].on('error', () => failPending('Chrome response pipe closed.'))
  const closed = new Promise(resolve => child.once('close', () => {
    failPending('Chrome exited.')
    resolve()
  }))
  function send(method, params = {}, session, timeoutMs = commandTimeoutMs) {
    if (browserError) return Promise.reject(new LiveLearnBrowserError(browserError))
    const id = ++sequence
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        pending.delete(id)
        reject(new LiveLearnBrowserError(`Chrome command timed out (${method}).`))
      }, timeoutMs)
      pending.set(id, message => {
        clearTimeout(timeout)
        pending.delete(id)
        if (!message || message.error) reject(new LiveLearnBrowserError(browserError ?? `Chrome rejected ${method}.`))
        else resolve(message.result)
      })
      child.stdio[3].write(JSON.stringify({ id, method, params, sessionId: session }) + '\0')
    })
  }
  child.stdio[4].setEncoding('utf8')
  child.stdio[4].on('data', data => {
    buffer += data
    let end
    while ((end = buffer.indexOf('\0')) !== -1) {
      let event
      try {
        event = JSON.parse(buffer.slice(0, end))
      } catch {
        failPending('Chrome emitted an invalid protocol message.')
        return
      }
      buffer = buffer.slice(end + 1)
      if (event.id) pending.get(event.id)?.(event)
      if (event.sessionId !== sessionId) continue
      if (event.method === 'Network.responseReceived') {
        const { requestId, response, type } = event.params
        if (tracked(response.url, type, event.params.frameId)) {
          if (responses.has(response.url) && responses.get(response.url).id !== requestId) duplicates.add(response.url)
          responses.set(response.url, { id: requestId, status: response.status, type: response.mimeType })
        }
      }
      if (event.method === 'Network.requestWillBeSent' && event.params.redirectResponse) {
        const { redirectResponse, request, type } = event.params
        if (tracked(redirectResponse.url, type, event.params.frameId)) {
          redirects.set(redirectResponse.url, { status: redirectResponse.status, to: request.url })
        }
      }
      if (event.method === 'Network.loadingFinished' || event.method === 'Network.loadingFailed') {
        completed.set(event.params.requestId, event.method === 'Network.loadingFinished')
      }
      if (event.method === 'Fetch.requestPaused') {
        resumeRequest(event.params).catch(() => failPending('Chrome could not apply the read-only request policy.'))
      }
    }
  })
  async function resumeRequest({ request, requestId, networkId, frameId: requestFrame, resourceType, responseStatusCode, responseErrorReason }) {
    const url = new URL(request.url)
    const allowed = localRoot
      ? url.protocol === 'file:' && await realpath(url).then(path => path.startsWith(localRoot), () => false)
      : url.origin === origin
    const safe = allowed && ['GET', 'HEAD'].includes(request.method)
    if (!safe) {
      await send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' }, sessionId)
      return
    }
    if (responseStatusCode !== undefined || responseErrorReason) {
      if (responseStatusCode === 200) {
        // Fetch returns decoded HTTP bytes before the renderer strips BOMs
        // or transcodes text. The response is then delivered unmodified.
        const result = await send('Fetch.getResponseBody', { requestId }, sessionId).catch(() => undefined)
        if (result?.base64Encoded && result.body.length <= Math.ceil(maxResourceBytes / 3) * 4) {
          bodies.set(networkId, Buffer.from(result.body, 'base64'))
        }
      }
      await send('Fetch.continueRequest', { requestId }, sessionId)
      return
    }
    // Fetch.requestPaused labels fetch() requests XHR on Chrome 146.
    // Network.responseReceived still identifies the visitor's fetch() as Fetch.
    const type = resourceType === 'XHR' ? 'Fetch' : resourceType
    await send('Fetch.continueRequest', { requestId, interceptResponse: tracked(request.url, type, requestFrame) }, sessionId)
  }
  try {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
    const session = await send('Target.attachToTarget', { targetId, flatten: true })
    sessionId = session.sessionId
    const command = (method, params) => send(method, params, sessionId)
    await command('Page.enable')
    const { frameTree } = await command('Page.getFrameTree')
    frameId = frameTree.frame.id
    await command('Network.enable', { maxTotalBufferSize: 12000000, maxResourceBufferSize: maxResourceBytes })
    await command('Network.setCacheDisabled', { cacheDisabled: true })
    await command('Fetch.enable')
    await command('Page.addScriptToEvaluateOnNewDocument', { source: `
      if (location.protocol === 'file:') {
        globalThis.finkoreScriptError = false;
        const recordError = () => { globalThis.finkoreScriptError = true; };
        addEventListener('error', recordError);
        addEventListener('unhandledrejection', recordError);
      }
      globalThis.finkoreProbeWrites = [];
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async text => { globalThis.finkoreProbeWrites.push(text); } }
      });
    ` })
    const evaluate = async (fn, input, remainingMs = commandTimeoutMs) => {
      const { result, exceptionDetails } = await send('Runtime.evaluate', {
        expression: `(${fn.toString()})(${JSON.stringify(input)})`, returnByValue: true, awaitPromise: true,
      }, sessionId, Math.min(remainingMs, commandTimeoutMs))
      if (exceptionDetails) throw new LiveLearnBrowserError('Chrome could not evaluate the interaction probe.')
      return result.value
    }
    const until = async probe => {
      const deadline = Date.now() + 10000
      do {
        if (browserError) throw new LiveLearnBrowserError(browserError)
        const value = await probe()
        if (value) return value
        await sleep(100)
      } while (Date.now() < deadline)
    }
    const waitFor = (fn, input) => until(() => evaluate(fn, input))
    let redirectedRoot
    const navigate = async (path, acceptedRootStatuses = []) => {
      responses.clear()
      duplicates.clear()
      redirects.clear()
      bodies.clear()
      completed.clear()
      redirectedRoot = undefined
      const url = new URL(path, origin).href
      const { errorText } = await command('Page.navigate', { url })
      const redirect = redirects.get(url)
      const index = new URL('/index.html', origin).href
      if (path === '/' && redirect?.to === index && acceptedRootStatuses.includes(redirect.status) && !redirects.has(index)) {
        redirectedRoot = index
      }
      if (errorText || (redirect && !redirectedRoot)) return false
      return waitFor(expected => location.href === expected && document.readyState === 'complete', redirectedRoot ?? url)
    }
    const response = async (path, wait = true) => {
      const url = path === '/' && redirectedRoot ? redirectedRoot : new URL(path, origin).href
      const read = () => {
        if (duplicates.has(url)) throw new LiveLearnBrowserError('Chrome captured multiple matching responses for the resource.')
        const redirect = redirects.get(url)
        if (redirect) return { status: redirect.status }
        const observed = responses.get(url)
        if (observed && (observed.status !== 200 || completed.has(observed.id))) return observed
      }
      const found = wait ? await until(read) : read()
      if (!found) return
      if (found.status !== 200) return { status: found.status }
      const body = bodies.get(found.id)
      if (!completed.get(found.id) || !body || body.length > maxResourceBytes) {
        throw new LiveLearnBrowserError('Chrome could not capture the complete response bytes with CDP.')
      }
      return { status: found.status, type: found.type, body }
    }
    return await evaluateSite({ navigate, response, evaluate, waitFor })
  } finally {
    if (!browserError) await send('Browser.close', {}, undefined, 2000).catch(() => {})
    // Bound cleanup if Chrome or a descendant keeps the debug pipes open.
    const kill = setTimeout(() => child.kill('SIGKILL'), 2000)
    if (child.exitCode === null && child.signalCode === null) child.kill()
    await Promise.race([closed, sleep(3000, undefined, { ref: false })])
    clearTimeout(kill)
    await rm(profile, { recursive: true, force: true, maxRetries: 3 })
  }
}

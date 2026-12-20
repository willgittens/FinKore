// SPDX-License-Identifier: MPL-2.0
/**
 * Drives a temporary Chrome session for the public Learn developer tool.
 * It reads public HTTP resources, writes only a disposable browser profile,
 * does not change repository or remote content, and does not define financial behavior.
 */
import { spawn } from 'node:child_process'
import { mkdtemp, rm } from 'node:fs/promises'
import { once } from 'node:events'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'

export async function withLiveLearnBrowser(origin, chrome, evaluateSite) {
  const profile = await mkdtemp(join(tmpdir(), 'finkore-live-chrome-'))
  const child = spawn(chrome, [
    '--headless', '--disable-dev-shm-usage', '--disable-background-networking',
    '--disable-breakpad', '--no-first-run', '--no-default-browser-check',
    '--remote-debugging-pipe', '--user-data-dir=' + profile,
  ], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] })
  const pending = new Map()
  const responses = new Map()
  let sequence = 0
  let buffer = ''
  let browserError = false
  let sessionId
  function failPending() {
    browserError = true
    for (const callback of pending.values()) callback(undefined)
  }
  child.on('error', failPending)
  child.stdio[3].on('error', failPending)
  const closed = new Promise(resolve => child.once('close', resolve))
  child.on('close', failPending)
  function send(method, params = {}, session) {
    if (browserError) return Promise.reject(new Error('Chrome is unavailable'))
    const id = ++sequence
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        pending.delete(id)
        reject(new Error('Chrome command timed out: ' + method))
      }, 12000)
      pending.set(id, message => {
        clearTimeout(timeout)
        pending.delete(id)
        if (!message || message.error) reject(new Error('Chrome command failed: ' + method))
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
      const event = JSON.parse(buffer.slice(0, end))
      buffer = buffer.slice(end + 1)
      if (event.id) pending.get(event.id)?.(event)
      if (event.sessionId !== sessionId) continue
      if (event.method === 'Network.responseReceived') {
        responses.set(event.params.response.url, { id: event.params.requestId, ...event.params.response })
      }
      if (event.method === 'Fetch.requestPaused') {
        const { request, requestId } = event.params
        const safe = new URL(request.url).origin === origin && ['GET', 'HEAD'].includes(request.method)
        const command = safe ? ['Fetch.continueRequest', { requestId }] : ['Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' }]
        send(...command, sessionId).catch(failPending)
      }
    }
  })
  try {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
    const session = await send('Target.attachToTarget', { targetId, flatten: true })
    sessionId = session.sessionId
    const command = (method, params) => send(method, params, sessionId)
    await command('Page.enable')
    await command('Network.enable', { maxTotalBufferSize: 12000000, maxResourceBufferSize: 2000000 })
    await command('Fetch.enable')
    await command('Page.addScriptToEvaluateOnNewDocument', { source: `
      globalThis.finkoreProbeWrites = [];
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async text => { globalThis.finkoreProbeWrites.push(text); } }
      });
    ` })
    const evaluate = async (fn, input) => {
      const { result, exceptionDetails } = await command('Runtime.evaluate', {
        expression: `(${fn.toString()})(${JSON.stringify(input)})`, returnByValue: true, awaitPromise: true,
      })
      return exceptionDetails ? undefined : result.value
    }
    const waitFor = async (fn, input) => {
      const deadline = Date.now() + 10000
      do {
        const value = await evaluate(fn, input)
        if (value) return value
        await sleep(100)
      } while (Date.now() < deadline)
    }
    const navigate = async path => {
      responses.clear()
      const url = new URL(path, origin).href
      const { errorText } = await command('Page.navigate', { url })
      return !errorText && waitFor(expected => location.href === expected && document.readyState === 'complete', url)
    }
    const response = async path => {
      const found = responses.get(new URL(path, origin).href)
      if (!found) return
      const { body, base64Encoded } = await command('Network.getResponseBody', { requestId: found.id })
      return { status: found.status, type: found.mimeType, body: Buffer.from(body, base64Encoded ? 'base64' : 'utf8') }
    }
    return await evaluateSite({ navigate, response, evaluate, waitFor })
  } finally {
    if (!browserError) await send('Browser.close').catch(() => {})
    if (child.exitCode === null) child.kill()
    await closed
    await rm(profile, { recursive: true, force: true, maxRetries: 3 })
  }
}

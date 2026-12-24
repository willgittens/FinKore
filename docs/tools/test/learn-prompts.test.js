// SPDX-License-Identifier: MPL-2.0
// Exercises Home prompt selection and clipboard outcomes with a browser facade.
// These tests write no visitor data and define or execute no financial behavior.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

function browser(writeText, hash = '') {
  const element = (attributes = {}) => ({
    attributes, hidden: false, events: {}, textContent: '',
    getAttribute(name) { return this.attributes[name] },
    setAttribute(name, value) { this.attributes[name] = value },
    addEventListener(name, callback) { this.events[name] = callback }
  })
  const cards = ['rules', 'investigations', 'core', 'contribute'].map(id => {
    const card = element();card.id = 'prompt-' + id
    card.copy = element();card.copy.hidden = true
    card.quote = {textContent: 'Explain ' + id + ' in simple terms.'}
    card.querySelector = name => name === '.prompt-copy' ? card.copy : card.quote
    return card
  })
  const buttons = cards.map(card => element({'aria-controls': card.id}))
  const categories = element();categories.hidden = true;categories.querySelectorAll = () => buttons
  const status = element(), library = {
    querySelector: name => name === '.prompt-categories' ? categories : status,
    querySelectorAll: () => cards
  }
  let selected
  const selection = {removeAllRanges() {}, addRange(range) { selected = range.card }}
  const window = {location: {hash}, getSelection: () => selection, addEventListener(event, fn) { this[event] = fn }}
  vm.runInNewContext(readFileSync(new URL('../../../learn/js/prompts.js', import.meta.url), 'utf8'), {
    document: {getElementById: () => library, createRange: () => ({selectNodeContents(card) { this.card = card }})},
    navigator: {clipboard: {writeText}}, window
  })
  return {cards, buttons, categories, status, window, selected: () => selected}
}

test('topic selection reveals one prompt and copying includes only its visible text', async () => {
  let copied
  const b = browser(async text => { copied = text })
  assert.equal(b.categories.hidden, false)
  assert.equal(b.cards.filter(card => !card.hidden).length, 1)
  b.buttons[1].events.click()
  assert.equal(b.cards[1].hidden, false)
  assert.equal(b.buttons[0].attributes['aria-pressed'], 'false')
  assert.equal(b.buttons[1].attributes['aria-pressed'], 'true')
  assert.equal(b.cards[1].copy.hidden, false)
  await b.cards[1].copy.events.click()
  assert.equal(copied, 'Explain investigations in simple terms.')
  assert.match(b.status.textContent, /Prompt copied/)
  b.buttons[3].events.click()
  assert.equal(b.status.textContent, '')
  assert.equal(b.cards[3].hidden, false)
  await b.cards[3].copy.events.click()
  assert.equal(copied, 'Explain contribute in simple terms.')
})

test('clipboard denial selects only the prompt text for manual copying', async () => {
  const b = browser(async () => { throw new Error('Denied') })
  await b.cards[0].copy.events.click()
  assert.match(b.status.textContent, /Copy unavailable/)
  assert.equal(b.selected(), b.cards[0].quote)
  assert.equal(b.cards[0].hidden, false)
})

test('a pending copy cannot announce success for a different topic or start a second write', async () => {
  let finish, writes = 0
  const b = browser(() => { writes++;return new Promise(resolve => { finish = resolve }) })
  const copy = b.cards[0].copy.events.click()
  b.buttons[2].events.click()
  await b.cards[2].copy.events.click()
  assert.equal(writes, 1)
  finish();await copy
  assert.equal(b.status.textContent, '')
})

test('direct Home fragments open the requested prompt, including history navigation', () => {
  const b = browser(async () => {}, '#prompt-contribute')
  assert.deepEqual(b.cards.filter(card => !card.hidden).map(card => card.id), ['prompt-contribute'])
  b.window.location.hash = '#prompt-investigations'
  b.window.hashchange()
  assert.deepEqual(b.cards.filter(card => !card.hidden).map(card => card.id), ['prompt-investigations'])
})

// SPDX-License-Identifier: MPL-2.0
// Bind the independent prediction and the shared comparison to this reader only.
import {readings, name, basis, versions, plate} from './code-readings.js'
import {initial, originalPair, releases, trials, trialRecord, split, differs, recipient,
  euro, findNext, order, parameters, parseAmount, ratios, sellers, csv, download} from './code-allocation.js'
import {notes} from './code-notes.js'
import {composer} from './code-prompts.js'

const root = document.querySelector('.ce')
const get = selector => root.querySelector(selector)
const input = initial()
let pair = originalPair(), all = false, reasoning = false
const trial = {cents:5, edition:versions[0]}
const rows = () => all ? [...new Set([...pair,...versions,'moneyphpDocs'])] : pair
const active = (selector,test) => {
  for (const button of root.querySelectorAll(selector)) button.setAttribute('aria-pressed',test(button.dataset))
}
function go() {
  get('#lab').focus({preventScroll:true})
  get('#lab').scrollIntoView()
}
const open = notes(root,input,go)
const ai = composer(root,open,()=>({input,pair,rows:rows(),trial}))

function table(result) {
  const values = rows().map(id=>{
    const extra = recipient(result,id)
    return `<tr><th scope="row"><button data-note="${id}">${name(id)}</button>
      <span>${readings[id].rule} · ${basis(id)}</span></th>
      ${result.values[id].map((n,i)=>i===extra ? `<td class="blue">${euro(n)} <em>+1¢</em></td>` : `<td>${euro(n)}</td>`).join('')}
      <td>${euro(input.cents)}</td><td>${extra<0?'None':'Seller '+sellers[extra]}</td></tr>`
  }).join('')
  return `<table aria-label="Payouts by seller"><thead><tr><th>Edition</th><th>Seller A</th><th>Seller B</th><th>Total</th><th>Extra cent</th></tr></thead><tbody>${values}</tbody></table>`
}

function decision(id,seller) {
  switch (id) {
    case 'dinero191': return `Seller ${seller} comes first in the list and gets the extra cent.`
    case 'dinero200': return `Seller ${seller} gets the extra cent because their weight is larger.`
    case 'moneyphpDocs': return `Seller ${seller} lost the larger fraction and gets the extra cent.`
    case 'dintero1119': return `Rounding each share to the nearest cent gives ${seller} the extra cent.`
  }
}

function explain(result) {
  const {base,lost,divisor,remaining,values} = result
  const exact = base.map((n,i)=>`Seller ${sellers[i]} gets ${n} + ${lost[i]}/${divisor} cents before rounding down, losing ${lost[i]}/${divisor} of a cent.`)
  return `<div class="why">${plate(4)}<div><small>Exact shares · ${parameters(input)}</small><p>${exact.join(' ')}</p>
    ${rows().map(id=>`<p><button data-note="${id}">${name(id)}</button> · ${basis(id)} · ${values[id].map(euro).join(' + ')}.
      ${readings[id].note} ${remaining ? 'Seller '+sellers[recipient(result,id)]+' receives it.' : 'No cent remains.'}</p>`).join('')}</div></div>`
}

function compare(result) {
  const changed = result && differs(result,pair)
  get('#headline').textContent = result ? euro(input.cents) : 'the payout'
  get('#case').textContent = parameters(input)
  get('#verdict').textContent = !result ? 'Check the amount.' : changed ? 'One cent changes hands.' :
    result.remaining ? 'Same split for this input.' : 'Exact split. No cent left over.'
  get('#sequence').textContent = order(input.first)
  get('#find').textContent = changed ? 'Find a match' : 'Find a difference'
  get('#expand').textContent = all ? 'Show pair only' : 'Show all four'
  get('#ratio').value = input.weights.join(':')
  get('#amount').setAttribute('aria-invalid',!result)
  get('#warn').textContent = result ? '' : 'Enter a whole number from 1 to 10,000 cents.'
  for (const b of root.querySelectorAll('#find,#csv,[data-step],[data-single],[data-ask="pair"],[data-ask="rows"],[data-ask="upgrade"]')) {
    b.disabled = !result || (b.dataset.step === '-1' && input.cents===1) || (b.dataset.step === '1' && input.cents===10000)
  }
  active('[data-total]',data=>Number(data.total)===input.cents)
  active('[data-view]',data=>reasoning === (data.view==='why'))
  pair.forEach((id,index)=>{
    const select = get('#pick'+index), side = select.closest('article')
    select.value = id
    side.querySelector('label').textContent = readings[id].tag+'  /  '+basis(id)
    side.querySelector('h3').textContent = readings[id].rule
    if (+side.querySelector('[data-art]').dataset.art !== readings[id].art) {
      side.querySelector('.face > div').innerHTML = plate(readings[id].art,true)
    }
    const extra = result ? recipient(result,id) : -1
    side.querySelector('.money').innerHTML = [0,1].map(i=>`<div>Seller ${sellers[i]}<b class="${i===extra?'blue':''}">${result?euro(result.values[id][i]):'—'}</b></div>`).join('')
    side.querySelector('p').textContent = extra<0 ? readings[id].note : decision(id,sellers[extra])
  })
  get('#matrix').innerHTML = result ? (reasoning ? explain(result) : table(result)) : ''
  get('#basis').textContent = !result ? '' : (result.remaining ?
    'The marked amount includes the extra cent. ' : 'Both shares are whole cents. ')+
    'Local arithmetic follows earlier package checks. Totals are in euros.'
}

function upgrade(result) {
  get('#parameters').textContent = parameters(input)
  const release = get('#release')
  if (!result) {
    release.replaceChildren()
    get('#notice').textContent = 'Correct the amount to compare individual payouts.'
    return
  }
  const delta = result.values.dinero200[0]-result.values.dinero191[0]
  function column(id,label) {
    const extra = recipient(result,id)
    return `<div><small>${label} &nbsp; / &nbsp; ${readings[id].version}</small>
      <h3>${readings[id].rule}</h3>
      <b>${result.values[id].map((n,i)=>`<span class="${extra===i?'blue':''}">${euro(n)}</span>`).join(' + ')}</b>
      <p>${extra<0?'No extra cent.':'Seller '+sellers[extra]+' gets the extra cent.'}</p></div>`
  }
  release.innerHTML = column(releases[0],'Before')+
    `<div class="delta">${Math.abs(delta)}¢<small>${delta>0?'B → A':delta<0?'A → B':'No shift'}</small></div>`+column(releases[1],'After')
  get('#notice').textContent = 'A total-only test passes both releases. '+(delta ?
    'A test that fixes each seller’s share to the previous payout would flag this change.' :
    'The payouts also match here. Include a case where order and weight favor different sellers and a cent remains.')+' The first number always belongs to A.'
}

function refresh() {
  const result = split(input)
  compare(result)
  upgrade(result)
  ai.reset('pair')
}
function setAmount(cents) {
  input.cents = cents
  get('#amount').value = cents
  refresh()
}
function restore(action) {
  pair = originalPair()
  all = reasoning = false
  Object.assign(input,initial())
  if (action==='first') input.first='B'
  setAmount(action==='add'?1001:1000)
  if (action) go()
}

function predict(guess) {
  const {cents,edition} = trial
  const base = Math.floor(cents/3), remainder = cents%3
  const odd = remainder===2?'less':'more'
  get('#trial').value = cents
  get('#odd').textContent = odd+'?'
  get('#division').innerHTML = `<b>${euro(cents)} ÷ 3</b> ${base}¢ each, with ${remainder}¢ left if rounded down.`
  get('#question').textContent = name(edition)+' · Who gets one cent '+odd+'?'
  active('[data-guess]',data=>data.guess===guess)
  const answer = get('#answer')
  answer.replaceChildren()
  if (!guess) return
  const record = trialRecord(cents)
  const actual = record[edition].indexOf(remainder===2?base:base+1)
  const explanation = remainder===2 ?
    `Both Dinero.js releases start at ${base}¢ each and give one extra cent to A and B. Dintero rounds each share to ${base+1}¢. That totals ${cents+1}¢, one too high, so it subtracts a cent from A to reach ${cents}¢.` :
    `Both Dinero.js releases start at ${base}¢ each and give the last cent to A. Dintero rounds each share to ${base}¢. That leaves one cent to add to A.`
  answer.innerHTML = `<h3>${guess===sellers[actual]?'You called it.':'You picked '+guess+'.'} <span>${name(edition)} pays ${sellers[actual]} ${euro(record[edition][actual])}.</span></h3>
    <p>${explanation}</p><table aria-label="Three equal shares"><thead><tr><th>Package check</th><th>A</th><th>B</th><th>C</th></tr></thead>
    <tbody>${versions.map(id=>`<tr><th scope="row">${name(id)}</th>${record[id].map(n=>`<td>${euro(n)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <div class="links"><button class="primary" data-ask="tests">Turn this run into tests ↗</button><button data-ask="challenge">Challenge the result ↗</button>
    <button id="again">Try again</button><button id="other">Try ${cents===5?'€0.07':'€0.05'} →</button></div>`
}

get('#ratio').innerHTML = ratios.map(weights=>`<option value="${weights.join(':')}">${weights.join(' : ')}</option>`).join('')
get('#trial').innerHTML = trials.map(n=>`<option value="${n}">${euro(n)}</option>`).join('')
get('#amount').addEventListener('input',event=>{
  input.cents = parseAmount(event.target.value)
  refresh()
})
get('#ratio').addEventListener('change',event=>{
  input.weights = event.target.value.split(':').map(Number)
  refresh()
})
pair.forEach((_,index)=>get('#pick'+index).addEventListener('change',event=>{
  if (pair[1-index]===event.target.value) pair.reverse()
  else pair[index] = event.target.value
  refresh()
}))
function changeTrial(cents) {
  trial.cents = cents
  trial.edition = get('#engine').value
  predict()
  ai.clearTrial()
}
get('#predict').addEventListener('change',()=>changeTrial(+get('#trial').value))
root.addEventListener('click',event=>{
  const button = event.target.closest('button')
  if (!button) return
  const {id,dataset:data} = button
  if (id==='reset' || data.story) restore(data.story)
  if (data.step) setAmount(input.cents+Number(data.step))
  if (data.total) setAmount(+data.total)
  if (id==='reverse') { input.first = input.first==='A'?'B':'A'; refresh() }
  if (id==='find') {
    const next = findNext(input,pair)
    if (next) setAmount(next)
    else get('#warn').textContent = 'No different split in 1 to 10,000 cents for this pair, order and weights.'
  }
  if (id==='expand') { all = !all; refresh() }
  if (data.view) { reasoning = data.view==='why'; compare(split(input)) }
  if (id==='csv') download('allocation.csv',csv(input,rows()),'text/csv')
  if (data.guess) predict(data.guess)
  if (id==='again' || id==='other') {
    changeTrial(id==='again'?trial.cents:trial.cents===5?7:5)
    get('[data-guess]').focus()
  }
  if (data.version) {
    Object.assign(input,initial())
    setAmount(+data.version)
  }
  if (id==='inspect') { pair = [...releases]; all = false; refresh(); go() }
})
refresh()
predict()
root.classList.add('ready')

// A direct link from search is an explicit request to see one edition.
function revealEdition() {
  const row = document.querySelector('#software-editions tr:target')
  if (row) row.closest('details').open = true
}
revealEdition()
window.addEventListener('hashchange',revealEdition)

// The browser can restore a pre-render scroll offset before the comparison
// and fonts take their final height. Keep history traversal under its control.
if (location.hash && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
  const fragment = location.hash
  window.addEventListener('load',async()=>{
    await document.fonts.ready
    requestAnimationFrame(()=>{
      if (location.hash === fragment) document.querySelector('#main :target')?.scrollIntoView()
    })
  },{once:true})
}

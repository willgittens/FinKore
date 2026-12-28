// SPDX-License-Identifier: MPL-2.0
// Local detail views for the allocation article.
import {figures, image, ids, readings, name, basis, link} from './code-readings.js'
import {observed} from './code-samples.js'
import {parameters, euro, split, download} from './code-allocation.js'

const captions = [
  'The sellers have agreed on weights of 1 and 2. They still need a rule for a fraction of a cent.',
  'Once the whole cents have been assigned, the first eligible recipient takes the remaining cent.',
  'Measure how much of a cent each seller lost. The larger fractional loss takes the cent.',
  'The seller with the greater weight receives the remainder. The largest fraction can belong to the other seller.',
  'Both initial shares have been rounded down to whole cents. The remaining cent must be assigned exactly once.',
  'Two versions can print the same total while changing who receives a cent. Compare the entries before approving an upgrade.',
  'A comparison of two releases traces a change in a project. It is not evidence from two independent projects.',
  'Round each exact share. Compare their sum with the original amount. Even a single cent of difference needs an explicit correction.',
  'Three sellers have equal weights. When five cents are split, exactly one seller must receive less if each share stays within a cent of its exact value.',
  'Match rows by seller identity before comparing the two outputs. Adding the rows can hide a change.'
]

const count = n => n.toLocaleString('en-US')
const sampleSize = 10000
const differences = row => sampleSize-row.same
const limits = 'These examples cover positive EUR totals from 1 to 10,000 cents, two decimal places and six unequal weight pairs. Other currencies, ties, refunds and other releases need separate checks.'

export function methodTable() {
  return `<table aria-label="Totals where individual payouts differ"><thead><tr><th>A : B</th><th>v1 / D</th><th>v2 / D</th><th>v1 / v2</th></tr></thead>
    <tbody>${observed.counts.map(row=>`<tr><th scope="row">${row.x} : ${row.y}</th><td>${count(differences(row))}</td><td>${count(row.dv2)}</td><td>${count(row.up)}</td></tr>`).join('')}</tbody></table>`
}

export function notes(root,input,go) {
  const dialog = root.querySelector('dialog')
  const fixed = observed.counts.find(row=>row.x===1 && row.y===2)
  root.querySelector('#differences').textContent = count(differences(fixed))+' of '+count(sampleSize)
  let index
  function open(type,heading,body) {
    dialog.className = type
    dialog.innerHTML = `<div class="between"><small>${heading}</small><button aria-label="Close" class="close">×</button></div>${body}`
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    dialog.querySelector('.close').focus({preventScroll:true})
  }
  function gallery(i,direction) {
    index = (i+captions.length)%captions.length
    open('gallery',`Illustrated notes / ${index+1} of ${captions.length}`,
      `${image(index,true,true)}<h2 id="modal-title">${figures[index][1]}</h2><p>${captions[index]}</p>
      <div class="between"><button data-move="-1">← Previous</button><button id="back">Back to comparison ↑</button><button data-move="1">Next →</button></div>`)
    if (direction) dialog.querySelector(`[data-move="${direction}"]`).focus({preventScroll:true})
  }
  function source(id) {
    const item = readings[id], result = split(input)
    open('source','Source note / '+basis(id),`<h2 id="modal-title">${name(id)}</h2>${image(item.art)}
      <small>${item.rule}</small><p>${item.note}</p>
      <p><b>Current example</b> · ${parameters(input)}${result ? ' · Seller A '+euro(result.values[id][0])+' + Seller B '+euro(result.values[id][1]) : ''}</p>
      <p>${id==='moneyphpDocs' ? 'Documentation model. No PHP package was run.' :
        'Package check. This local illustration follows earlier checks on the named release.'} ${limits}</p>
      <div class="links">${link(item.url,item.method)}<button data-single="${id}" ${result?'':'disabled'}>Ask your AI ↗</button></div>`)
  }
  function method() {
    open('method','Method / Money allocation',`<h2 id="modal-title">Follow <span>the evidence.</span></h2>
      <p>We reproduced the supplied package checks using six ordered weight pairs and every whole cent from €0.01 to €100.00. That makes 60,000 cases per release. Each cell counts totals where the two payouts differ, with A first.</p>
      ${methodTable()}
      <p>v1 and v2 are Dinero.js 1.9.1 and 2.0.0, two releases of one project. D is @dintero/money 1.1.19. Every split preserved the total.</p>
      <p>The comparison runs local arithmetic. Package check refers to a previous run. Dintero rounds half up and reconciles in order. Here it agrees with the largest fractional loss. That agreement need not hold elsewhere. MoneyPHP Docs is a documentation model. No PHP was run.</p>
      <p>${limits} The marketplace story is hypothetical. These checks do not establish conformance.</p>
      <p>The JSON contains ${observed.data.length} two-seller samples, six aggregate rows and ${observed.diff3.length} separate equal-weight trials with three sellers. Trial rows follow v1, v2, D in that order. All values are integer cents.</p>
      <div class="links">${ids.map(id=>link(readings[id].url,name(id)+' · '+basis(id))).join('')}</div>
      <div class="links"><button id="samples">Download samples and counts (JSON) ↓</button><button data-ask="method">Check the evidence ↗</button></div>`)
  }
  dialog.addEventListener('keydown',event=>{
    if (dialog.className !== 'gallery' || !['ArrowLeft','ArrowRight'].includes(event.key)) return
    event.preventDefault()
    const offset = event.key === 'ArrowLeft' ? -1 : 1
    gallery(index+offset,offset)
  })
  const search = root.querySelector('#readings')
  let filter = 'all'
  function update() {
    const term = search.value.trim().toLowerCase()
    let shown = 0
    for (const row of root.querySelectorAll('[data-source]')) {
      const id = row.dataset.source
      const matches = (name(id)+' '+Object.values(readings[id]).join(' ')+' '+basis(id)).toLowerCase().includes(term)
      row.hidden = !matches || (filter !== 'all' && (id==='moneyphpDocs') !== (filter==='docs'))
      if (!row.hidden) shown++
    }
    for (const button of root.querySelectorAll('[data-filter]')) button.setAttribute('aria-pressed',button.dataset.filter===filter)
    root.querySelector('#matches').textContent = shown ? `${shown} of ${ids.length} readings` : 'No readings match.'
    root.querySelector('#clear').hidden = !term && filter === 'all'
  }
  search.addEventListener('input',update)
  update()
  root.addEventListener('click',event=>{
    const button = event.target.closest('button')
    if (!button) return
    const data = button.dataset
    if (button.matches('.close')) dialog.close()
    if (data.art) gallery(+data.art)
    if (data.move) gallery(index+Number(data.move),data.move)
    if (button.id === 'back') { dialog.close(); go() }
    if (data.note) source(data.note)
    if ('method' in data) method()
    if (button.id === 'samples') download('observed.json',JSON.stringify(observed,null,2),'application/json')
    if (data.filter) { filter = data.filter; update() }
    if (button.id === 'clear') { filter = 'all'; search.value = ''; update(); search.focus() }
  })
  return open
}

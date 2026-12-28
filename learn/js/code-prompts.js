// SPDX-License-Identifier: MPL-2.0
// Local prompt composition. Drafts live only in this page's memory.
import {ids, readings, name, basis, versions} from './code-readings.js'
import {initial, originalPair, releases, split, parameters, trialRecord, euro, sellers, download} from './code-allocation.js'
import {observed} from './code-samples.js'

const modes = [
  ['Compare results','Which rules explain where the money goes?',
    'Compare individual shares, totals and rules at the same precision, weights and order. Explain any agreement or difference.'],
  ['Explain the split','How did each seller get that amount?',
    'Explain step by step in everyday language. Show exact shares, rounding, the decision about leftover cents and the final total.'],
  ['Design tests','Would a total-only test catch a change of recipient?',
    'Write Given / When / Then tests with exact inputs and expected amounts for each seller and policy. Add an exact split with no remainder.'],
  ['Review an upgrade','What should we verify before changing the implementation?',
    'Compare the two releases by seller identity. Write a migration checklist with regression tests, an order reversal and a case a total-only test would miss.'],
  ['Find a counterexample','When do the rules agree or disagree?',
    'Find both an agreement and a divergence within the stated scope. Give reproducible inputs and results or justify why a case is impossible.'],
  ['Check the evidence','What can we verify from these readings?',
    'Build an evidence table separating package observations, documentation models, derived results and verification gaps. Specify how to repeat each check.'],
  ['Trace the flow','How does each rule reach a balanced total?',
    'Write a Mermaid flowchart for each policy. Show the decision points, recipient order, rounding, reconciliation and final sum check.'],
  ['Challenge the finding','Does a different split establish a defect?',
    'Give the strongest supported claim, the best alternative interpretation, missing evidence and an observable test that could refute the claim. Treat changed precision and extrapolations as hypotheses.'],
  ['Audit independence','How many independent sources support the conclusion?',
    'Group editions by project. Audit shared assumptions, dependencies and limits on independent corroboration. Suggest an independent check.'],
  ['Draft a policy','What should the payout contract say?',
    'Draft two alternative contract clauses. Specify precision, order, tie breaking, remainder handling and acceptance tests for each. Identify decisions still open.']
]
const angles = ['Find a counterexample','Reverse the recipient order','Change the precision','Question the contract','Check shared assumptions','Look for missing evidence']
const fields = {
  language:['Answer language','English','Português (Brasil)','Deutsch','Español','Français'],
  format:['Output','Use the mode’s default','Evidence table','Given / When / Then','Review checklist','Short analysis','Decision memo'],
  reader:['Reader','General reader','Developer','Test engineer','Product owner','Auditor'],
  depth:['Depth','Concise','Step by step','Detailed with edge cases']
}
const includes = {links:'Source links',amounts:'Amounts',rules:'Rule notes'}
const origins = {pair:'Comparison',rows:'Visible rows',story:'Marketplace story',method:'Method',upgrade:'Upgrade',single:'Source note',tests:'Experiment',challenge:'Experiment'}
const shared = selected => releases.every(id=>selected.includes(id))

export function context(origin,{input,pair,rows,trial},single) {
  const three = origin==='tests'||origin==='challenge'
  const fixed = origin==='story'||origin==='method'
  const example = fixed ? initial() : input
  const selected = three || origin==='method' ? versions : origin==='upgrade' ? releases :
    origin==='story' ? originalPair() : origin==='single' ? [single] : origin==='rows' ? rows : pair
  const mode = {tests:2,challenge:7,upgrade:3,single:1,story:7,method:5}[origin] ?? 0
  const description = three ? euro(trial.cents)+' · Weights A, B, C = 1, 1, 1 · A → B → C' : parameters(example)
  const values = three ? trialRecord(trial.cents) : split(example)?.values
  return {origin,three,description,values,selected:[...selected],mode,
    focus:three ? trial.edition : single, available:three ? versions : ids}
}

function validation(c) {
  if (!c.values) return 'Correct the comparison amount first.'
  if (c.mode===3 && !shared(c.selected)) return 'Select both Dinero.js releases for an upgrade review.'
  if ([0,4,8].includes(c.mode) && c.selected.length<2) return 'Select at least two readings for this mode.'
  return c.selected.length ? '' : 'Select at least one reading.'
}

function relationship(selected) {
  const notes = []
  if (shared(selected)) notes.push('Two releases of Dinero.js share one project.')
  if (selected.includes('moneyphpDocs')) notes.push('MoneyPHP Docs is a documentation model. No PHP package was run.')
  if (selected.some(id=>versions.includes(id))) notes.push('Package checks refer to earlier runs.')
  return notes.join(' ')
}

function suggestion(c) {
  if (c.three) return 'Equal weights guarantee the same odd share under every policy.'
  if (c.origin==='story') return 'The sellers’ agreement alone determines who gets the extra cent.'
  if (c.origin==='method') return 'The tested totals predict the frequency of real disputes.'
  if (c.origin==='upgrade') return 'Preserving the total is enough to approve an upgrade.'
  if (c.selected.length<2) return 'This reading establishes the only correct payout policy.'
  return 'Agreement on the total guarantees agreement on individual payouts.'
}

function summary(c) {
  const focus = c.focus && c.selected.includes(c.focus) ? ' · Focus '+name(c.focus) : ''
  return origins[c.origin]+' · '+c.description+focus
}

function aggregate(selected) {
  const [a,b,d] = versions.map(id=>selected.includes(id))
  const columns = []
  if (a&&d) columns.push(['S1/S4',row=>10000-row.same])
  if (b&&d) columns.push(['S3/S4',row=>row.dv2])
  if (a&&b) columns.push(['S1/S3',row=>row.up])
  if (!columns.length) return ''
  return 'Differences per 10,000 totals, A first. Weights · '+columns.map(([label])=>label).join(' · ')+'\n'+
    observed.counts.map(row=>row.x+':'+row.y+' · '+columns.map(([,value])=>value(row)).join(' · ')).join('\n')
}

export function promptText(c,prefs) {
  if (validation(c)) return ''
  const [,question,task] = modes[c.mode]
  const records = c.selected.map(id=>{
    const item = readings[id]
    const rule = c.three && releases.includes(id) ? 'Floor the three equal shares and distribute leftover cents in list order.' : item.note
    return [
      `[${item.tag}] ${name(id)} · ${item.kind} · ${basis(id)}`,
      prefs.amounts && c.values[id].map((n,i)=>'Seller '+sellers[i]+' = '+n).join(', '),
      prefs.rules && item.method+' · '+rule,
      prefs.links && item.url
    ].filter(Boolean).join('\n')
  })
  return [
    c.question.trim() || question,task,
    c.mode===7 && `Challenge the claim “${c.claim.trim() || suggestion(c)}” with this approach — ${c.angle}.`,
    `Reply in ${prefs.language} for a ${prefs.reader}. Depth — ${prefs.depth}.`+
      (prefs.format===fields.format[1]?'':' Output — '+prefs.format+'.'),
    'FinKore · Code Evidence / '+summary(c)+'. EUR, 2 decimal places. Weights belong to seller identities regardless of processing order.'+
      (prefs.amounts?' Payouts are integer cents by seller.':' Payouts are omitted. Derive hypotheses and state uncertainty explicitly.'),
    ...records,relationship(c.selected),
    c.origin==='method' && prefs.amounts && aggregate(c.selected),
    c.three ? 'Separate recorded trial with three equal claims. Keep any proposed tests separate from the observed run.' :
      'Two sellers, 1 to 10,000 EUR cents, ordered weights 1:2, 2:1, 2:3, 3:2, 1:4 or 4:1. The browser uses local arithmetic for this illustration.',
    'Cite each source by its S identifier. Separate facts, arithmetic, interpretation and hypotheses. Identify missing contract terms. Do not assume links were opened or packages executed. Do not infer a defect or conformance without evidence and a contract. Stay within these releases and inputs.'
  ].filter(Boolean).join('\n\n')
}

const options = choices => choices.map(choice=>`<option>${choice}</option>`).join('')
const editor = `<h2 id="modal-title">Take the <span>comparison further.</span></h2>
  <div class="edit-grid"><div>
    <small id="origin"></small><div id="sources"></div><p class="fine" id="related"></p>
    <label>Investigation mode<select id="mode">${options(modes.map(([title])=>title))}</select></label>
    <div id="challenge"><label>Challenge our findings<select id="angle">${options(angles)}</select></label>
      <label>Claim to challenge<textarea id="claim" rows="2"></textarea></label></div>
    <label>Your question<textarea id="custom" rows="2"></textarea></label>
    <div class="preferences">${Object.entries(fields).map(([id,[label,...choices]])=>
      `<label>${label}<select id="${id}">${options(choices)}</select></label>`).join('')}</div>
    <div class="checks">${Object.entries(includes).map(([id,label])=>
      `<label><input type="checkbox" id="${id}" /> ${label}</label>`).join('')}</div>
  </div>
  <div class="preview">
    <div class="between"><small><label for="draft">Editable prompt</label></small><button id="reset-text">Reset text</button></div>
    <textarea id="draft" spellcheck="false"></textarea><p class="fine" id="words"></p>
    <div class="links"><button class="primary" data-copy>Copy prompt</button><button id="save">Save .txt</button><button id="invert">Reverse sources</button></div>
    <p role="status" id="status"></p><p class="fine">Each configuration keeps its edits until you reload. Copy only what you want to share with your AI.</p>
  </div></div>`

export function composer(root,open,state) {
  const get = selector=>root.querySelector(selector)
  const dialog = get('dialog')
  const drafts = new Map()
  const prefs = {language:'English',reader:'General reader',depth:'Concise',format:fields.format[1],links:true,amounts:true,rules:true}
  let c,key,text
  const editing = ()=>dialog.open && dialog.className==='editor'
  const feedback = ()=>get(editing()?'#status':'#feedback')
  get('#modes').innerHTML = modes.map(([label],i)=>`<button data-mode="${i}">${label}</button>`).join('')

  function status() {
    const error = validation(c) || (!text.trim()?'Enter a prompt before copying or saving.':'')
    for (const button of root.querySelectorAll('[data-copy],#save')) button.disabled = Boolean(error)
    get('#feedback').textContent = error
    if (editing()) {
      get('#words').textContent = (text.match(/\S+/g)?.length || 0)+' words · '+(drafts.has(key)?'Edited':'Based on your selection')
      get('#status').textContent = error
      get('#draft').disabled = !!validation(c)
      get('#invert').disabled = c.selected.length<2
    }
  }
  function update() {
    key = JSON.stringify([c,prefs])
    text = drafts.get(key) ?? promptText(c,prefs)
    const description = summary(c)
    const info = relationship(c.selected)
    const payout = id => c.values ? c.values[id].map(euro).join(' + ') : '—'
    get('#selection').innerHTML = `<small>${description}</small>${c.selected.map(id=>
      `<p><b>${readings[id].tag}</b> ${name(id)} · ${payout(id)} · ${basis(id)}</p>`).join('')}<p class="fine">${info}</p>`
    for (const button of get('#modes').children) button.setAttribute('aria-pressed',+button.dataset.mode===c.mode)
    get('#aim').textContent = c.question || modes[c.mode][1]
    get('#settings').textContent = [prefs.language,prefs.reader,prefs.depth].join(' · ')
    if (editing()) {
      get('#origin').textContent = description
      get('#related').textContent = info
      get('#mode').selectedIndex = c.mode
      get('#custom').placeholder = modes[c.mode][1]
      get('#claim').placeholder = suggestion(c)
      get('#challenge').hidden = c.mode!==7
      get('#draft').value = text
    }
    status()
  }
  function reset(origin,single) {
    c = {...context(origin,state(),single),question:'',claim:'',angle:angles[0]}
    update()
  }
  function sources() {
    const order = [...c.selected,...c.available.filter(id=>!c.selected.includes(id))]
    const focus = document.activeElement.dataset.reading
    get('#sources').innerHTML = order.map(id=>`<label>
      <input type="checkbox" data-reading="${id}" ${c.selected.includes(id)?'checked':''} />
      ${readings[id].tag} · ${name(id)} <span>${basis(id)}</span></label>`).join('')
    if (focus) get(`[data-reading="${focus}"]`).focus()
  }
  function edit() {
    open('editor','Code Evidence / Ask your AI',editor)
    sources()
    get('#custom').value = c.question
    get('#angle').value = c.angle
    get('#claim').value = c.claim
    for (const id of Object.keys(fields)) get('#'+id).value = prefs[id]
    for (const id of Object.keys(includes)) get('#'+id).checked = prefs[id]
    update()
  }
  async function copy() {
    const original = text
    try {
      await navigator.clipboard.writeText(original)
      if (text===original) feedback().textContent = 'Prompt copied.'
    } catch {
      if (text!==original) return
      if (!editing()) edit()
      get('#draft').focus()
      get('#draft').select()
      feedback().textContent = 'Clipboard unavailable. The prompt is selected. Copy it manually.'
    }
  }
  dialog.addEventListener('input',event=>{
    if (!editing()) return
    const field = event.target, id = field.id, reading = field.dataset.reading
    if (id==='draft') {
      text = field.value
      drafts.set(key,text)
      status()
      return
    }
    if (reading) {
      c.selected = field.checked ? [...c.selected,reading] : c.selected.filter(id=>id!==reading)
      sources()
    }
    if (id==='mode') c.mode = field.selectedIndex
    if (id==='custom') c.question = field.value
    if (id==='angle' || id==='claim') c[id] = field.value
    if (id in prefs) prefs[id] = id in includes ? field.checked : field.value
    update()
  })
  root.addEventListener('click',event=>{
    const button = event.target.closest('button')
    if (!button) return
    const {id,dataset:data} = button
    if (data.ask || data.single) {
      reset(data.ask || 'single',data.single)
      edit()
    }
    if ('edit' in data) edit()
    if (id==='pair') reset('pair')
    if (data.mode) { c.mode = +data.mode; update() }
    if (id==='invert') { c.selected.reverse(); sources(); update() }
    if (id==='reset-text') { drafts.delete(key); update() }
    if ('copy' in data) copy()
    if (id==='save') {
      try {
        download('code-evidence.txt',text,'text/plain')
        feedback().textContent = 'Text download started.'
      } catch {
        feedback().textContent = 'Download failed. Copy the text manually.'
      }
    }
  })
  return {reset,clearTrial(){ if (c.three) reset('pair') }}
}

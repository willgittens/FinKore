// SPDX-License-Identifier: MPL-2.0
// Local reading tools. Scenarios transcribe a published study. No transactions run here.
import {letter} from './article-collection.js'
import {languages} from './article.js'

export const study = 'PUB-0023', recovery = 'PUB-0023:recovery', paper = 'MAP-0002'
export const opening = [study, paper, 'LGC-0004']
export const stops = ['Journal saved','Balances updated','Entries recorded']
export const phases = ['Before recovery','After recovery','Second run']
const before = [
  ['The instruction was saved.', 'Neither balance had changed. The journal held the instruction.', 'R$0', 0],
  ['The money moved.', 'The sender had paid R$7. No posting rows existed yet.', 'R$7', 0],
  ['Both entries were there.', 'The balances had changed. The ledger showed one debit and one credit.', 'R$7', 2]
]
export function snapshot(stop, phase) {
  const [headline, description, amount, rows] = [
    before[stop],
    ['Recovery finished the transfer.', 'The original transfer ended with one debit and one credit. The sender paid R$7 once.', 'R$7', 2],
    ['Nothing moved again.', 'Balances and both posting rows stayed the same. Additional amount moved: R$0.', 'R$7', 2]
  ][phase]
  return {headline, description, amount, rows, status:phase ? 'Posted' : 'Authorized'}
}

export const findings = [
  {name:'Recovery', claim:'A second recovery run left the balances unchanged.',
    scope:'In the three controlled KofBank tests, repeating recovery changed neither balances nor posting rows.',
    doubt:'Would the same hold after an interruption in the middle of a write?',
    check:'Compare the original journal, balances and postings with a separate run interrupted during a write. That scenario lies beyond the recorded tests.',
    ids:[study,recovery]},
  {name:'Error codes', claim:'Error 90 alone could not tell us whether money moved.',
    scope:'All three transfers returned the same code. Only two had already changed the balances.',
    doubt:'What else could the operator see?',
    check:'Compare the full response with the journal and saved balances. Separate the code from any other clues.',
    ids:[study,recovery,'LGC-0004']},
  {name:'Payment counts', claim:'Two requests can correspond to one recorded payment.',
    scope:'In the java-payment-core study, the counter rose by two while the database held one charge.',
    doubt:'Would a different observation window change the count?',
    check:'Match request identifiers to the final history after both calls finish. A higher counter alone cannot establish a second charge.',
    ids:['PUB-0024',paper]},
  {name:'Test coverage', claim:'An account count alone cannot show which exceptions were tested.',
    scope:'This is an editorial inference from one recollection about a test pack. Elaine did not assess the coverage of our study.',
    doubt:'Was there a separate inventory of cases and expected outcomes?',
    check:'Look for documented exceptions and a matching test for each one. Distinguish the size of the data set from the range of cases.',
    ids:['001:testing','LGC-0002']}
]

export const modes = [
  ['Explain the finding','Explain the finding in plain language. Define technical terms and give a clearly hypothetical example.','What does this finding mean in practice?'],
  ['Compare sources','Compare the scope, method and claim of each source. Identify connections and limits. Do not treat different systems as corroboration.','What can we learn by comparing these records?'],
  ['Find gaps','Find gaps and alternative explanations. Specify evidence that could distinguish them.','What is still missing?'],
  ['Design tests','Design portable tests with synthetic inputs, initial state, actions, expected results and repetition. List untested conditions.','Which test could expose a mistaken assumption?'],
  ['Trace a claim','Map each part of the claim to its sources. Classify observation, report, inference and unknowns.','Which parts of the claim can we trace?'],
  ['Review a rule','Propose a candidate rule, state its assumptions and give a counterexample. Do not imply FinKore approval.','Where would a proposed rule break down?'],
  ['Map the flow','Draw a Mermaid flowchart of decisions, exceptions and recovery. Cite supported steps and label hypothetical ones.','Where can this process branch or recover?'],
  ['Check independence','Group common origins, data and assumptions. Propose an independent replication.','Which observations share a common origin?'],
  ['Plan a review','Plan a reading order, questions for the team and a checklist with observable results.','What should our team check first?'],
  ['Challenge our findings','Give the strongest version supported by the sources first, then the strongest plausible objection. Do not assume a flaw exists.']
]
export const methods = [
  ['Full review','Examine support, counterexamples, scope, shared origins and alternative explanations.','How well does the evidence support this claim?'],
  ['Counterexample','Describe a minimal hypothetical counterexample within the stated scope.','What is the smallest case that would contradict this claim?'],
  ['Boundary conditions','Change one assumption at a time to find the boundary of the claim.','Where does the claim stop holding?'],
  ['Alternative explanation','Propose another reading consistent with the facts and an observation that distinguishes the explanations.','What else could explain the result?'],
  ['Independent replication','Identify dependencies and design a way for an independent reviewer to reproduce the investigation.','How could another reviewer reproduce the finding?'],
  ['Disconfirming test','Propose a falsifiable test with synthetic data, preconditions, action, measurable outcome and explicit rejection criterion.','Which result would force us to revise the claim?']
]
export const options = {
  language:languages,
  output:['Short analysis','Evidence table','Given / When / Then','Review checklist','Mermaid flowchart','Decision memo'],
  audience:['General readers','Engineering','Product & operations','Audit & risk','Team leads'],
  depth:['Standard','Brief','In depth'],
  material:['Source notes + interpretation','Source notes only','Short excerpts + limits']
}
export const extras = {
  links:'Include source links', core:'Check CoreDoc', gaps:'Identify missing evidence',
  fiction:'Add a fictional example', follow:'Suggest two follow-up questions', scenario:'Include experiment context'
}
export const defaults = {mode:1, method:0, language:0, output:1, audience:0, depth:0, material:0,
  links:true, gaps:true, core:false, fiction:false, follow:false, scenario:false, claim:'', question:''}
export const normalize = value => value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim()
export function filterRecords(records, query, kind) {
  const words = normalize(query).split(/\s+/)
  return records.filter(r => (!kind || r.kind===kind) && words.every(word => r.search.includes(word)))
}
export function toggle(rows, record) {
  if (rows.some(r=>r.id===record.id)) return rows.filter(r=>r.id!==record.id)
  return rows.length<4 ? [...rows,record] : rows
}
export function provenance(rows) {
  const groups = new Map(), notes = []
  rows.forEach(({origins},i)=>{
    if (!origins.length) notes.push(letter(i)+' has an unknown origin.')
    for (const origin of new Set(origins)) {
      if (!groups.has(origin)) groups.set(origin,[])
      groups.get(origin).push(letter(i))
    }
  })
  for (const [name,letters] of groups) if (letters.length>1) {
    notes.push(letters.join(' and ')+` share one origin (${name}). Do not count them as independent confirmations.`)
  }
  return [`${rows.length} record${rows.length===1?'':'s'} · ${groups.size} identified origin${groups.size===1?'':'s'}.`,...notes,'Methodological independence is undetermined.'].join(' ')
}
export function suggested(rows, config) {
  if (config.mode===9) return methods[config.method][2]
  if (config.mode===3 && config.scenario) {
    if (config.cents) return 'How would you test both policies for '+config.cents+' cents?'
    return 'How would you test “'+stops[config.stop]+'” at “'+phases[config.phase]+'”?'
  }
  if (config.mode===1 && rows.map(r=>r.id).join()===opening.join()) return 'Which source can actually tell us whether the money moved?'
  if (rows.length===1 && config.mode===0) return `How would you explain “${rows[0].title}”?`
  return modes[config.mode][2]+(rows.length?' Focus on '+rows.map(r=>r.title).join(' / ')+'.':'')
}
export function scenarioFor(rows, stop, phase) {
  if (!rows.some(r=>[study,recovery].includes(r.id))) return ''
  const s = snapshot(stop,phase)
  return `KofBank · Stop 0${stop+1} · ${stops[stop]} · ${phases[phase]}. Original response 90. ${s.status}, total moved ${s.amount}, posting rows ${s.rows}. ${s.description} Recovery resumes the original order.`
}
const verdict = 'For every letter, say whether it supports, contradicts, contextualizes or cannot address the claim. Identify shared origins and separate direct observations from context. State an observable criterion that would change your assessment. Distinguish a counterexample within scope from a new scenario requiring another test. Missing evidence alone does not contradict a claim. Give a reasoned provisional judgment (Supported within scope, Needs narrowing, Contradicted or Insufficient evidence) and a cautious rewrite. No new tests ran and this exercise does not change FinKore’s position.'

export function compose(rows,c) {
  const challenge = c.mode===9
  if ((c.mode===1 && rows.length<2) || !rows.length || rows.length>4 || new Set(rows.map(r=>r.id)).size!==rows.length || (challenge && !c.claim.trim())) return ''
  const parts = [c.question.trim() || suggested(rows,c), modes[c.mode][1]]
  if (challenge) {
    parts.push(`Claim under review (${c.finding ? 'FinKore editorial finding · '+c.finding.name : 'reader claim'}, not a premise): ${c.claim}`)
    if (c.finding) parts.push(`Scope: ${c.finding.scope}\nOpen question, not an observed failure: ${c.finding.doubt}\nProposed check: ${c.finding.check}`)
    parts.push(methods[c.method][1])
  }
  if (c.scenario) parts.push(experiment(rows,c))
  const sourceText = value => c.links ? value : value.replace(/https?:\/\/[^\s]+/gu,'[link omitted]')
  rows.forEach((r,i)=>{
    const short = c.material===2
    const excerpt = r.clip || (short && r.fact.match(/^.*?[.!?](?=\s|$)/u)?.[0])
    parts.push([
      `${letter(i)} / ${r.id} · ${r.kind} · ${r.title} · ${r.by} · ${r.cite}`,
      'Origin: '+(r.origins.join(' / ') || 'unknown'),
      (r.clip?'Reader-selected excerpt from ':short?'Excerpt from ':'')+r.nature+': '+(excerpt || r.fact),
      c.material===0 && 'FinKore interpretation: '+r.reading,
      'Limit: '+r.limit,
      c.links && r.urls.join('\n')
    ].filter(Boolean).map(sourceText).join('\n'))
  })
  parts.push(sourceText(provenance(rows)),
    'Attribute each assertion by letter. Separate observations, personal accounts, editorial interpretations and hypotheses. Flag irrelevant material and inaccessible links. If originals are unavailable, rely only on these notes. Do not invent facts, quotations, consensus or test runs.',
    challenge && verdict,
    c.core && 'Check CoreDoc'+(c.links?' (https://finkore.dev/coredoc.html)':'')+' and cite a verified section and version or say the association could not be confirmed.',
    c.gaps && 'Identify missing evidence and how to obtain it.',
    c.fiction && 'Add a clearly fictional example.', c.follow && 'Suggest two follow-up questions.',
    `Respond in ${['English','Brazilian Portuguese','German','Spanish','French'][c.language]} for ${options.audience[c.audience]}. Format: ${options.output[c.output]}. ${['Use clear sections.','Use at most 200 words.','Go in depth with explicit assumptions.'][c.depth]}`)
  return parts.filter(Boolean).join('\n\n')
}

// A hypothetical split for the reader, independent of all published observations.
export const allocationId='CE-FINDING-0001'
export function illustrate(value) {
  if(!/^[0-9]+$/.test(String(value)))return null
  const total=Number(value)
  if(total<1 || total>10000)return null
  const a=Math.floor(total/3), b=Math.floor(2*total/3)
  const left=total-a-b
  const toB=total%3 < (2*total)%3 ? left : 0
  return {total,left,first:[a+left,b],largest:[a+left-toB,b+toB]}
}
export function experiment(rows,c) {
  if(c.mode!==3)return ''
  if(!c.cents)return scenarioFor(rows,c.stop,c.phase)
  const split=illustrate(c.cents)
  if(!split || !rows.some(r=>r.id===allocationId))return ''
  return `Hypothetical split of ${split.total} whole cents with weights A:B = 1:2. After whole shares, assign the remaining cent by first in order (A, B: ${split.first.join(', ')}) or largest fraction (A, B: ${split.largest.join(', ')}). These are illustrations, not library test results.`
}

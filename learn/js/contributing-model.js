// SPDX-License-Identifier: MPL-2.0
import { original, amounts, rules, labels, paths, layers, checklist, partNames } from './contributing-edition.js'

// A local teaching example. Both priority orders are hypothetical.
export function newDesk() {
  return {
    cents:amounts[0], custom:null, method:0, expected:1, enabled:[true,false,false],
    person:0, route:2, layer:0, drafts:new Map(), reviewed:[false,false,false],
    completed:checklist.map(()=>false), parts:[], revisions:new Map(),
    question:'', language:0, audience:0, depth:1
  }
}

export function parseCents(input) {
  const match=/^(\d+)(?:[.,](\d{1,2}))?$/.exec(input.trim())
  if(!match) return null
  const cents=Number(match[1])*100 + Number((match[2]??'').padEnd(2,'0'))
  return cents<=999999 ? cents : null
}
export const euro = n => '€'+Math.floor(n/100)+'.'+String(n%100).padStart(2,'0')
export const orders = ['A, B, C','C, B, A']
export const people = ['A','B','C']
export const perPerson = v => v.vals.map((n,i)=>people[i]+' '+euro(n)).join(' · ')
export const options = s => s.custom===null || amounts.includes(s.custom) ? amounts : [...amounts,s.custom]

export function split(n,method) {
  const base=Math.floor(n/3), extra=n%3
  const vals=people.map((_,i)=>base+Number(method===0 ? i<extra : method===1 && 2-i<extra))
  const total=vals.reduce((sum,value)=>sum+value,0)
  const first=method===0?'A':'C'
  const verdict=!extra ? 'Every method gives the same result. Try an amount with a remainder.'
    : method===2 ? 'The split is short by '+euro(n-total)+'. A test of the sum would catch it.'
    : 'The total matches. '+first+(extra===1?' gets the extra cent.':' and B get an extra cent each.')+' The order matters.'
  const detail=[euro(n)+' split three ways',rules[method],vals.map((v,i)=>people[i]+' '+euro(v)).join(', '),'Sum '+euro(total)+'. '+verdict].join(' · ')
  return {n,base,extra,vals,total,verdict,detail}
}

export function assess(s) {
  const actual=split(s.cents,s.method), expected=split(s.cents,s.expected)
  const gap=Math.max(...actual.vals)-Math.min(...actual.vals)
  const results=[actual.total===s.cents,gap<=1,actual.vals.every((v,i)=>v===expected.vals[i])]
  const checks=results.map((ok,i)=>s.enabled[i]?ok:null)
  const count=s.enabled.filter(Boolean).length, failed=checks.filter(v=>v===false).length
  const title=!count?'Select a check.':failed?`${failed} of ${count} failed.`:`${count} of ${count} passed.`
  const why=!count?'Choose what your test should inspect.'
    : !actual.extra?'No remainder. This input cannot distinguish the methods. Try €0.01.'
    : !failed && !results[2]?'The selected checks pass, yet the recipients differ. Compare each share to catch the mismatch.'
    : !results[0]?'The allocation lost '+euro(s.cents-actual.total)+'. A small gap between shares does not guarantee that the sum is correct.'
    : !results[2]?'The total is exact, but the extra money went to the wrong recipient under this example agreement.'
    : 'The shares match the agreed order for this input. Try a different order or a smaller amount.'
  const selected=labels.flatMap((name,i)=>s.enabled[i]?[name+(results[i]?' PASS':' FAIL')]:[]).join(', ')||'none selected'
  const summary=selected+'.\n'+title+' '+why
  const detail=['Fictional agreement — '+rules[s.expected]+' with all cents distributed.',
    'Expected — '+expected.detail,'Observed — '+actual.detail,'Checks — '+summary].join('\n')
  return {actual,expected,gap,checks,count,failed,title,why,detail,summary}
}

export function preset(s,index) {
  const [cents,method,expected]=[[1000,0,1],[1,1,0],[1001,2,0],[999,2,0]][index]
  Object.assign(s,{cents,method,expected,enabled:[true,index!==0,index!==0]})
  if(index===1) s.custom=cents
}

export const methods = s => ['Fictional methods. No official policy is implied.',
  ...rules.map((_,i)=>split(s.cents,i).detail)].join('\n\n')

export function calculations(s) {
  const {actual:v,expected,gap}=assess(s)
  return [v.vals.join(' + ')+' = '+v.total+' cents. Expected '+s.cents+'.',
    'Largest minus smallest = '+gap+' cent(s).',
    'Expected '+perPerson(expected)+'. Observed '+perPerson(v)+'.']
}

export function example(s,index=s.route) {
  const {actual:v,expected,summary}=assess(s)
  return [
    'Fictional field note. A team has to explain why three recipients may receive different amounts.\n\n'+v.detail+'\n\nWhat did the original agreement say about ordering?',
    'Source to check — [public link, version and passage].\n\nQuestion — Does the source define how to handle the remainder?\n\nIllustration only — '+v.detail+'\n\nLimit — This example cannot establish what the source says.',
    'Example wording — “'+original+'”\n\nProposed wording — Divide in whole cents. Assign any extra cents one at a time in '+orders[s.expected]+' order.\n\nObserved — '+v.detail+'\n\nConfirm the intended order before adopting this wording.',
    `Given ${euro(s.cents)} and three recipients A, B and C, with ${rules[s.expected]} in the example agreement.
When the observed method is “${rules[s.method]}”.
Then expect ${perPerson(expected)} and a total of ${euro(s.cents)}.

Observed — ${perPerson(v)}. Total ${euro(v.total)}.
Selected checks — ${summary}`
  ][index]
}

export const draft = (s,i=s.route) => s.drafts.get(i) ?? example(s,i)
export const kind = (s,i=s.route) => s.drafts.has(i)?'Personal draft':'Fictional example'
export const asNote = (s,i=s.route) => paths[i].out+' · '+kind(s,i)+'\n\n'+draft(s,i)
export const checklistText = s => checklist.map(([name],i)=>(s.completed[i]?'[x] ':'[ ] ')+name).join('\n')

export function layerLine(s,i) {
  const {actual,expected,title}=assess(s)
  return [
    `In this example, the shares should add up to ${euro(s.cents)}. The observed sum is ${euro(actual.total)}.`,
    'Our example puts '+orders[s.expected]+' in priority order. Confirm that decision before changing a rule.',
    'Expected '+perPerson(expected)+'. The active checks report “'+title+'”',
    'The simulated output is '+perPerson(actual)+'. No external implementation has been run.'
  ][i]
}

export function markdown(s) {
  const parts=[asNote(s),assess(s).detail,layers.map(([name],i)=>name+' — '+layerLine(s,i)).join('\n'),checklistText(s)]
  const selected=parts.flatMap((text,i)=>s.parts[i] && (i!==0||draft(s).trim())?['## '+partNames[i]+'\n\n'+text]:[])
  if(!selected.length) return ''
  return ['# FinKore · Contribution draft','Local preparation only. Calculations are fictional. No repository check or submission was performed.',...selected].join('\n\n')
}

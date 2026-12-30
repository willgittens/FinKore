// SPDX-License-Identifier: MPL-2.0
import { topics, cases, paths, experiments, perspectives, settings } from './reviewer-edition.js'

// All state belongs to this page instance, including deliberately empty edits.
export function newDesk() {
  return {
    topic:0, route:1, passage:0, perspective:0, marks:true,
    choices:topics.map(()=>-1), conditions:[...settings], checks:[false,false,false],
    notes:new Map(), introductions:new Map(), revisions:new Map(),
    against:topics.map(()=>true), question:'', language:0, audience:0, depth:1, showLink:true
  }
}

// Only the three illustrated variations are supported. Amounts are whole euros in cents.
export function observed(topic, option) {
  const euros = cents => '€' + cents / 100
  const amount = 7000, adjustment = 700
  if (topic === 0) {
    const balance = entry => option === 2 ? 'Unknown' : euros(amount - (option === entry ? adjustment : 0))
    return [balance(0), balance(1), euros(amount * 2 - adjustment)]
  }
  if (topic === 1) return ['09:00','10:00',['09:59','10:00','Unknown'][option]]
  return [euros(amount),option === 2 ? 'None' : euros(amount),['TX-42','TX-43','—'][option]]
}

export function experimentText(s, i=s.topic) {
  const e=experiments[i], j=s.conditions[i], row=observed(i,j)
  return [e.setup, e.label+' — '+e.options[j]+'.', e.cols.map((n,k)=>n+' = '+row[k]).join(' · ')+'.',
    e.verdict[j], e.why[j]].join(' ')
}

export function notebook(s) {
  return topics.map((title,i)=>['Fictional exercise · '+title,cases[i].text,experimentText(s,i)].join('\n')).join('\n\n')
}

export function response(s) {
  const c=cases[s.topic], i=s.choices[s.topic]
  return i<0 ? '' : 'Selected record: '+c.options[i]+'. Editorial response: '+c.feedback[i]
}

export function exampleText(s, route=s.route) {
  const c=cases[s.topic], e=experiments[s.topic], j=s.conditions[s.topic]
  if (route===2) return `Given — ${e.setup}\nWhen — ${e.label} is set to “${e.options[j]}”.\nThen — ${e.verdict[j]} ${e.why[j]}`
  const variation=route===1 ? [`In the variation I tried, ${e.label.toLowerCase()} was set to “${e.options[j]}”.`,e.verdict[j],e.why[j]] : []
  return [c.point,response(s),...variation,c.ask].filter(Boolean).join(' ')
}

export const noteKey = s => s.topic+'-'+s.route
export const draft = s => s.notes.get(noteKey(s)) ?? exampleText(s)
export const asNote = s => [s.notes.has(noteKey(s))?'Personal draft':'Fictional example',
  paths[s.route].title+' · '+topics[s.topic],draft(s)].join('\n\n')

export const introKey = s => s.topic+'-'+s.perspective
export function introduction(s) {
  const role=s.perspective===4 ? '' : ' from a perspective in '+perspectives[s.perspective].toLowerCase()
  return s.introductions.get(introKey(s)) ?? `Hello FinKore,

I would like to explore a review of ${topics[s.topic].toLowerCase()}${role}. Here is a question I could examine. ${cases[s.topic].ask}

Could we discuss the scope, attribution and publication process before I share any material?`
}

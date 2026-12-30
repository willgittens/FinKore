// SPDX-License-Identifier: MPL-2.0
import { ai } from './roadmap-edition.js'
import { topic, study, chapters, choose, selection, experimentTask, outcome, roles, checkText, fictional, boundary, nameOf } from './roadmap-model.js'

export const studyTask=i=>experimentTask(i)||i===12
export const scopeName=(s,i=s.scope)=>i===3&&chapters(s).length!==4?'Whole topic':ai.scopes[i]
export function configure(s,index){
  const task=ai.tasks[index],{role,...options}=task.include
  if(studyTask(index)&&!topic(s)?.example&&study(s))choose(s,s.topics.indexOf(study(s)))
  Object.assign(s,options,{roleIncluded:role,task:index,scope:ai.scopes.indexOf(task.scope),output:ai.formats.indexOf(task.output)})
}
export function changeScope(s,scope){
  if(ai.tasks[s.task].fixedScope||!ai.scopes[scope])return false
  Object.assign(s,{scope,financialCase:false,story:false,checklist:false})
  return true
}
function invalid(s,task,notes){
  if(task.fixedScope&&ai.scopes[s.scope]!==task.scope)return 'Use '+task.scope+' for this task.'
  if(s.scope===5&&notes.length<2)return 'Save at least two different milestones.'
  if([1,2].includes(s.scope)&&notes.length<2)return 'Choose two different milestones in source order.'
  if(s.scope===4&&notes.length<2)return 'Choose a scope with available studies.'
  if(!notes.length)return 'Choose an available milestone.'
  if(task.requires.includes('question')&&!s.question.trim())return 'Enter your question first.'
  if(task.requires.includes('financialCase')&&(!s.financialCase||!outcome(s)))return 'Include the financial case.'
  if(task.requires.includes('story')&&(!s.story||!topic(s).cover))return 'Include the cover story.'
  if(task.requires.includes('checklist')&&!s.checklist)return 'Include your review checklist.'
  if((s.roleIncluded||s.checklist)&&!roles[s.role])return 'Select your review role.'
  return ''
}
function caseText(s){
  const c=outcome(s)
  return [fictional,c.question,c.prediction?'Reader prediction — '+c.prediction:'No reader prediction.',
    'Illustrative policy — '+c.reference+'. '+c.reason,c.distribution,c.follow].filter(Boolean).join('\n')
}
export function promptState(s){
  const task=ai.tasks[s.task],notes=selection(s,s.scope),error=invalid(s,task,notes)
  if(error)return {notes,error,context:'',text:'',edited:false}
  const individual=s.scope===0,example=individual&&notes[0].example
  const context=[scopeName(s),boundary,...notes.map(n=>[
    '['+n.id+'] '+nameOf(n)+' / '+n.phase,n.example?fictional:'Project planning record. Questions and verification suggestions are editorial.',
    n.source,n.title,n.body,s.evidence?'Evidence needed — '+n.need:'',
    (n.example?'Proposed criterion':n.track==='evaluation'?'Possible decision':'Readiness prompt')+' — '+n.check,
    s.questions?'Open question — '+n.gap:'',s.task===8?'Contribution idea — '+n.contribute:''
  ].filter(Boolean).join('\n')),
    s.roleIncluded?'Review role — '+roles[s.role]:'',
    example&&s.story?'Fictional cover story\n'+topic(s).cover.slice(0,6).join(' '):'',
    example&&s.financialCase?caseText(s):'',
    individual&&s.checklist?checkText(s):''].filter(Boolean).join('\n\n')
  const generated=[task.instruction,
    `Reply in ${ai.languages[s.language]}. Audience — ${ai.audiences[s.audience]}. Depth — ${ai.depthNames[s.depth]}. Format — ${ai.formats[s.output]}.`,
    s.question.trim()?'Reader question — '+s.question:'',context,
    'Separate recorded facts, proposals, inferred dependencies and unknowns. Do not invent dates, decisions, commitments, evidence or sources. Do not claim Git access, test execution, conformance or validation. Finish with one concrete next step.'].filter(Boolean).join('\n\n')
  const key=JSON.stringify([generated,s.role,s.scenario,s.answer,s.checklist&&individual?checkText(s):null])
  return {notes,context,generated,key,text:s.edits.get(key)??generated,edited:s.edits.has(key)}
}

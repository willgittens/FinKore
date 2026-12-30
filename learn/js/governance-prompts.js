// SPDX-License-Identifier: MPL-2.0
import { ai, choices, grounds, notice, parties, responsibilities } from './governance-edition.js'
import { historical, selection } from './governance-model.js'

export const scopeNames=official=>official?['Project record','Two decisions','Saved set','All project records']:ai.scopes
export const taskName=(s,i)=>s.project&&i===15?'Examine all project decisions':ai.tasks[i].title
export const purpose=s=>s.project&&s.task===15?
  'Map the supplied project decisions. Compare their authority, scope, limitations and the evidence recorded for each.':ai.tasks[s.task].instruction
export const promptSet=s=>selection(s,s.scope,s.project)

export function configure(s,i,{keep=false,scope,project=false}={}){
  const task=ai.tasks[i]
  let next=ai.scopes.indexOf(task.scope)
  if(!task.fixedScope){
    const previous=scope??(keep&&project===s.project?s.scope:next)
    if(scopeNames(project)[previous]&&(!task.multiOnly||previous!==0))next=previous
  }
  Object.assign(s,task.include,{task:i,scope:next,project,output:ai.formats.indexOf(task.output),objectionNotes:false})
}
export function changeScope(s,i){
  const task=ai.tasks[s.task]
  if(task.fixedScope||!scopeNames(s.project)[i]||(task.multiOnly&&i===0))return false
  Object.assign(s,{scope:i,objectionNotes:false,recommendation:false})
  return true
}
const required={
  evidence:'Include the evidence.',outcome:'Include the outcome.',roles:'Include the roles.',
  exception:'Include the test and exception.',recommendation:'Include your recommendation.'
}
function invalid(s,items){
  const task=ai.tasks[s.task]
  if(task.fixedScope&&ai.scopes[s.scope]!==task.scope)return 'Restore the required selection.'
  if(s.scope===4&&!items.length)return 'Make a recommendation in Your call first.'
  if(s.scope===2&&items.length<2)return 'Save at least two records in this collection.'
  if((task.multiOnly||s.scope===1)&&new Set(items.map(n=>n.id)).size<2)return 'Choose at least two different decisions.'
  if(!items.length)return 'Choose a decision first.'
  if(task.requires.includes('question')&&!s.question.trim())return 'Enter your question first.'
  if(!s.outcome&&task.requires.includes('exception'))return 'Include the sample outcome, then the test and exception.'
  for(const field of task.requires)if(required[field]&&!s[field])return required[field]
  if(s.recommendation&&items.some(n=>!s.responses[n.id]||s.responses[n.id].call<0))
    return 'Make a recommendation for each included case or choose a reviewed case.'
  return ''
}
function facts(s,n){
  const r=s.responses[n.id]
  if(n.official)return [n.id+' / '+n.name,n.source,'Proposal — '+n.proposal,
    s.evidence?'Evidence — '+n.evidence+'\nLimits — '+n.limit:'',
    'Objection — '+n.objection,'Alternatives — '+n.alternative,
    s.outcome?'Recorded status — '+n.outcome+'\nReason or scope — '+n.record+'\nReopen — '+n.reopen:''].filter(Boolean).join('\n')
  return ['Case '+n.id+' / '+n.name+' / '+n.topic,n.source,n.hook,'Proposal — '+n.proposal,'Rationale — '+n.reason,
    s.evidence?'Observation — '+n.evidence+' '+n.limit+'\n'+n.table.map(row=>row.join(' | ')).join('\n')+'\nMissing — '+n.gap:'',
    'Objection — '+n.objection,'Alternative — '+n.alternative,
    s.outcome?'Sample outcome — '+n.outcome+'. '+n.record+'\nReopen — '+n.reopen:'',
    s.outcome&&s.exception?'Suggested check — '+n.test+'\nException — '+n.second+' '+n.answer:'',
    s.recommendation?'My personal recommendation — '+choices[r.call]+(r.reason.trim()?'\nMy reasoning — '+r.reason.trim():''):'',
    s.objectionNotes||s.task===10?'Grounds for review — '+grounds[r.ground]:'',
    s.objectionNotes&&r.note.trim()?'My draft — '+r.note.trim():''].filter(Boolean).join('\n')
}
export function promptState(s){
  const items=promptSet(s),error=invalid(s,items)
  if(error)return {items,error,context:'',text:'',edited:false}
  const context=[s.project?historical:notice,scopeNames(s.project)[s.scope],...items.map(n=>facts(s,n)),
    s.roles&&!s.project?parties.map((p,i)=>p+' — '+responsibilities[i].slice(1).join(' ')).join('\n'):''].filter(Boolean).join('\n\n')
  const generated=[purpose(s),
    s.task===12&&['01','05'].every(id=>items.some(n=>n.id===id))?'Distinguish priority in an allocation from authority in a sequence of events. Could the difference in scope explain the apparent conflict?':'',
    `Reply in ${ai.languages[s.language]}. Audience — ${ai.audiences[s.audience]}. Format — ${ai.formats[s.output]}. Depth — ${ai.depthNames[s.depth]}.`,
    s.question.trim()?'Reader question — '+s.question:'',context,
    'Use only these records. Separate observations, interpretations, alternatives and unknowns. Do not infer votes, official approval, a financial rule or test execution. End with a concrete next check.'].filter(Boolean).join('\n\n')
  const key=JSON.stringify([generated,s.task,s.objectionNotes,s.recommendation,s.exception,s.roles,s.evidence,s.outcome])
  return {items,context,key,generated,text:s.edits.get(key)??generated,edited:s.edits.has(key)}
}

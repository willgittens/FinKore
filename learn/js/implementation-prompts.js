// SPDX-License-Identifier: MPL-2.0
import { ai, domains, examples, layers } from './implementation-edition.js'
import { current, inputs, sample, variants, suite, layerText, checklistText, observation, manualDelta, description, caseKey } from './implementation-model.js'

export function configure(s,id){
  const task=ai.tasks[id-1]
  const {selectedCase,layer,comparisonSet,simulations,checklist}=task
  Object.assign(s,{task:id,output:ai.formats.indexOf(task.output),selectedCase,useLayers:layer,
    comparisonSet,simulations,useList:checklist,manual:false})
}
export function scope(s){
  if(s.task===13)return [s.left,s.right]
  return [9,14,17].includes(s.task)?[0,1,2]:[s.model]
}
function missing(s){
  const id=s.task
  if(id===12&&!s.question.trim())return 'Enter your question first.'
  if([8,9,13,14,17,21].includes(id)&&!s.simulations)return 'Include simulated results.'
  if([5,18].includes(id)&&!s.useLayers)return 'Include the four layers.'
  if([3,4,13,14,17].includes(id)&&!s.comparisonSet)return id===4?'Include all domains.':'Include all inputs.'
  if(!s.selectedCase&&[1,2,5,6,7,10,15,16,18,19,20,21,22,24].includes(id))return 'Include the selected case.'
  if(id===13&&s.left===s.right)return 'Select two different implementations.'
  if(id===15&&!observation(s))return 'Add your result first.'
  if(id===15&&!s.manual)return 'Check “Your result” to include your observation.'
  if(id===23&&!s.useList)return 'Include the checklist to review it.'
  return ''
}
function exampleText(s,d=s.domain,i=s.choices[d]){
  const v=sample(s,d,i)
  return domains[d]+' / '+examples[d].rule+' Input — '+v.input+'. Expected — '+v.text+'.'
}
function comparison(s){
  const data=suite(s), ids=scope(s)
  const rows=s.comparisonSet&&s.task!==4?data.cases:[data.cases[current(s)]]
  return ['Simulations / '+data.domain+' / '+data.rule,
    ...ids.map(m=>rows[0].results[m].implementation+' — '+rows[0].results[m].behavior),
    rows.map(({input,expected,results})=>[input,'Expected '+expected,...ids.map(m=>
      variants[m]+' observed '+results[m].observed+' ('+(results[m].matches?'match':'differs')+')'
    )].join('\n')).join('\n\n')].join('\n')
}
export function contextText(s){
  const data=[]
  if(s.selectedCase)data.push(exampleText(s))
  if(s.useLayers)data.push('Illustrative layers, focus on '+layers[s.layer][0]+'\n'+
    layerText(s).map((text,j)=>layers[j][0]+' — '+text).join('\n'))
  if(s.comparisonSet){
    if(s.task===4)data.push('Examples across domains\n'+domains.map((_,d)=>exampleText(s,d)).join('\n'))
    else if(!s.simulations)data.push('Input set\n'+inputs(s).map((_,i)=>exampleText(s,s.domain,i)).join('\n'))
  }
  if(s.simulations)data.push(comparison(s))
  if(s.manual&&observation(s))data.push('Manual observation for '+sample(s).input+' — '+
    description(s.domain,observation(s))+'. '+manualDelta(s))
  if(s.useList)data.push('Reader self-checks only\n'+checklistText(s))
  return data.join('\n\n')
}
export function promptState(s){
  const context=contextText(s), error=missing(s)
  const code=ai.stacks[s.stack], format=ai.formats[s.output]
  let instruction=ai.tasks[s.task-1].instruction
  if(s.task===6)instruction=instruction.replace('language-neutral pseudocode',
    format==='Pseudocode'?(s.stack?code+'-style pseudocode':'language-neutral pseudocode'):
      (s.stack?code+' code':'a language-neutral outline'))
  const preference=!s.stack?'Keep the answer language-neutral.':
    (format==='Pseudocode'?'Use '+code+' conventions in pseudocode only.':'Use '+code+' for any code.')+' Label invented interfaces as illustrative.'
  const generated=[instruction,
    `Reply in ${ai.languages[s.language]}. Audience — ${ai.audiences[s.audience]}. Depth — ${ai.depthNames[s.depth]}. Format — ${format}. ${preference}`,
    s.question.trim()&&'Reader question — '+s.question.trim(),context,
    'These are fictional exercises for a FinKore implementation guide. Separate example policy, observations and assumptions. Do not claim to have inspected sources or executed a runner. Ask for the versioned specification when needed. End with one concrete next step.'
  ].filter(Boolean).join('\n\n')
  const key=JSON.stringify([generated,caseKey(s),s.layer,s.model,s.task,s.question,s.manual])
  return {context,error,key,edited:s.revisions.has(key),text:error?'':s.revisions.get(key)??generated}
}

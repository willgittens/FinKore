// SPDX-License-Identifier: MPL-2.0
// Local editorial exercises only. None of these examples executes a payment.
import {records,stages,outcomes} from './reviews-edition.js'

export const euros=cents=>'€'+Math.floor(cents/100)+'.'+String(cents%100).padStart(2,'0')
export function adjustment(available) {
  const charge=7000,change=700
  const amounts=[euros(charge),'−'+euros(change),euros(charge-change)]
  const missing=['Which entry did the correction change?','Who requested this change?','Who authorized this change?'].filter((_,i)=>!available[i])
  const title=['All three records found.','One question remains.','2 questions remain.','3 questions remain.'][missing.length]
  const why=missing.length?missing.join(' '):'The three links are present. Check the approver’s authority at the time of the decision.'
  const evidence=records.map(([label,value],i)=>label+' — '+(available[i]?value:'missing')+'.').join(' ')
  return {amounts,title,why,text:`Hypothetical adjustment. Original ${amounts[0]}. Change ${amounts[1]}. Result ${amounts[2]}. ${evidence} Investigation — ${why}`}
}
export function mandate(time,cents,actor) {
  const issues=[]
  if(time>='10:00') issues.push('The mandate expired at 10:00.')
  if(cents>1000) issues.push('The adjustment exceeds €10.00.')
  if(actor==='Operator A') issues.push('The requester cannot approve their own adjustment.')
  const title=issues.length?'Outside the mandate.':'Within the mandate.'
  const why=issues.length?issues.join(' '):'The approval precedes the cut-off, the amount is within the limit and the actors are different.'
  return {issues,title,why,text:`Fictional mandate. Both operators may approve changes up to €10 before 10:00, except their own. Operator A requests ${euros(cents)}. ${actor} approves at ${time}. ${title} ${why}`}
}
export function paymentTrail(stage,result) {
  const {title,why}=stage==='Destination'?outcomes[result]:stages[stage]
  const step=Object.keys(stages).indexOf(stage)+1
  return {title,why,step,text:`Hypothetical evidence trail, separate from the reported incident. Step ${step} of 4 — ${stage}. ${title} ${why}`}
}

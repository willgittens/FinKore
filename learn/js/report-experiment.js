// SPDX-License-Identifier: MPL-2.0
// Local editorial exercise. Only integer cents enter the fictional example.
import {policy} from './report-edition.js'

const amount=cents=>'€'+Math.floor(cents/100)+'.'+String(cents%100).padStart(2,'0')
export function assess({entry,actor,time}) {
  const unknown=entry==='ID missing'
  const issues=[]
  if(unknown) issues.push('The recorded total cannot identify the entry that changed.')
  if(entry==='Entry 185') issues.push('The correction hit 185. The request names 184.')
  if(actor==='Name missing') issues.push('The approver is unknown. Separation cannot be checked.')
  if(actor==='Operator A') issues.push('Operator A approved their own request.')
  if(time>='10:00') issues.push('The mandate expired at 10:00.')
  const broken=entry==='Entry 185'||actor==='Operator A'||time>='10:00'
  const entries=['Entry 184','Entry 185'].map(id=>unknown?'Unknown':amount(7000-(id===entry?700:0)))
  return {entry,actor,time,issues,entries,total:amount(2*7000-700),
    verdict:broken?'Rule broken':issues.length?'Evidence missing':'All three checks pass'}
}
export function eventLog(b) {
  return [
    ['09:58','Operator A requests a €7 adjustment to entry 184.'],
    [b.time,b.actor==='Name missing'?'Approval recorded without the approver’s name.':b.actor+' approves the adjustment.'],
    ['10:04','A clerk opens the posting. '+(b.entry==='ID missing'?'The entry ID is missing.':'The affected record is '+b.entry+'.')]
  ]
}
export function differences(s) {
  const changed=Object.keys(s.A).filter(k=>s.A[k]!==s.B[k]).map(k=>k==='actor'?'approver':k)
  return (changed.length?'Changed in B — '+changed.join(', ')+'.':'Both runs match.')+' The reported total stays the same.'
}
export function runSummary(run) {
  const r=assess(run)
  return [r.entry,'Entry 184 = '+r.entries[0]+', entry 185 = '+r.entries[1],'Combined total '+r.total,'Approver — '+r.actor,'Decision — '+r.time,r.verdict].join('. ')+'. '+r.issues.join(' ')
}
export const runsText=s=>[policy,'Run A (saved). '+runSummary(s.A),'Run B (current). '+runSummary(s.B),differences(s)].join('\n')
export const logText=s=>['Run B',...eventLog(s.B).map(row=>row.join(' · ')),runSummary(s.B),'The later lookup cannot change the decision time.'].join('\n')


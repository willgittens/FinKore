// SPDX-License-Identifier: MPL-2.0
// Local teaching examples only. No payments, Core operations or conformance execution.
export const names = ['Ana','Ben','Cam','Dee']
export const defaults = {
  invoice:{ben:false,revised:false,tried:false,partial:false},
  split:{cents:1000,count:3,first:0,down:false},
  trace:{step:0,hint:''}
}
export function changeInvoice(input,key,value) {
  const next = {...input,[key]:value}
  if ((key==='ben'||key==='revised') && input[key]!==value) next.tried=false
  return next
}
export function invoice(input=defaults.invoice) {
  const {ben,revised,tried,partial}=input
  const person=ben?'Ben':'Ana', version=revised?'v2':'v1', amount=revised?'€1,250':'€1,200'
  const approvals={v1:['Ana']}
  if (revised) approvals.v2=[person]
  else if (ben) approvals.v1.push(person)
  const ready=approvals[version].length===2
  const result=tried?(ready?'Payment queued':'Queue blocked'):(ready?'Approved':'Pending')
  const events=[['Ana approves','v1 · €1,200']]
  if (revised) events.push(['Lee revises the amount','v2 · €1,250'])
  events.push([person+' approves',version+' · '+amount])
  if (tried) events.push(['You request payment · '+result,version+' · '+amount])
  const visible=events.slice(partial?1:0)
  const log=list=>list.map(e=>e.join(' on ')).join(' / ')
  const reason=revised?`Ana’s first approval stays on v1. Only ${person} has approved v2.`
    :ready?'Ana and Ben both approved €1,200 on v1.':'Ana’s second click still leaves this invoice one reviewer short.'
  const next=ready?(tried?'Inspect the queue record.':'Try to queue the payment.')
    :revised?'Remove the edit and try Ben.':'Try Ben instead.'
  const audit=partial?'The first approval is missing. A reviewer cannot reconstruct both decisions.':'Both decisions are visible with their amounts and versions.'
  const decision=[`Ana · v1 → ${person} · ${version}`,`Two distinct reviewers on ${version}?`,tried?'Payment queued':'Approved',tried?'Queue blocked':'Pending',ready]
  const records=['Invoice 42 · '+version,'Both decisions visible?','Both recorded','Evidence gap',!partial]
  const readings=[
    revised?`Ana approved €1,200. ${person} approved €1,250. The amounts differ.`:'Both clicks refer to €1,200 on v1.',
    result+'. '+reason+' No money was moved.',audit,reason,
    revised?'Invoice 42 now has two versions. Lee changed the amount, keeping the invoice number.':'Invoice 42 has one version, v1. Try changing the amount.'
  ]
  const flows=[
    ['Invoice 42','Same amount on both decisions?','Both €1,200','€1,200 → €1,250',!revised],
    [version+' · '+amount,'Eligible for the queue?',tried?'Payment queued':'Ready to queue',tried?'Queue blocked':'Pending',ready],
    records,['Invoice 42 · '+version,...decision.slice(1)],
    ['Invoice 42','Amount revised?','Same invoice · v2','Same invoice · v1',revised]
  ]
  return {type:'invoice',name:'Invoice 42',input:{...input},version,approvals,events,visible,ready,result,reason,next,audit,readings,flows,
    domains:[3,1,2],diagrams:[decision,records],
    fields:{Amount:amount,Version:version,Participants:'Ana → '+person,'Distinct reviewers by version':Object.entries(approvals).map(([v,a])=>v+' · '+a.join(', ')).join(' / '),
      Policy:'Two distinct reviewers must approve the same version before queueing. An edit starts a new version without inherited approvals.',
      'Known events':log(events),'Visible records':(partial?'Partial log missing the first decision · ':'Full log · ')+log(visible),
      'Queue request':tried?'Attempted':'None',Outcome:result+'. No money was moved.'}}
}

export function parseCents(text) {
  const match=/^(\d+)(?:[.,](\d{1,2}))?$/.exec(text.trim())
  if (!match) return null
  const cents=Number(match[1])*100+Number((match[2]??'').padEnd(2,'0'))
  return cents>=1 && cents<=999999?cents:null
}
export const euros=c=>'€'+Math.floor(c/100)+'.'+String(c%100).padStart(2,'0')
export function split(input=defaults.split) {
  const {cents,count,down}=input, first=input.first<count?input.first:0
  const remainder=cents%count, unallocated=down?remainder:0
  const people=names.slice(0,count)
  const shares=people.map((_,i)=>Math.floor(cents/count)+Number(!down && (i-first+count)%count<remainder))
  const total=euros(cents-unallocated), left=euros(unallocated)
  const result=unallocated?'Review the split':total+' allocated'
  const reason=unallocated?left+' still needs a destination. Review the split before settling.'
    :!remainder?'The shares are equal. No cents remain.':`The total matches. The extra ${remainder===1?'cent goes':'cents go'} to ${Array.from({length:remainder},(_,i)=>people[(first+i)%count]).join(', ')}.`
  return {type:'split',name:'Split a bill',input:{...input,first},shares,unallocated,total,left,reason,result,domains:[0,2],
    diagrams:[[`${cents} cents ÷ ${count}`,'Do the shares add up?',euros(cents)+' allocated','Review the split',!unallocated]],
    fields:{Amount:euros(cents),Participants:people.join(', '),Policy:down?'Round down and show leftover cents as unallocated.':'Distribute remainder in circular order starting with '+people[first]+'.',
      Shares:shares.map((s,i)=>people[i]+' '+euros(s)).join(' / '),Distributed:total,Unallocated:left,Outcome:result}}
}

export const choices=[
  ['Yes, the total is still €50.','No, Ben paid Ana.','No, €7 is missing.'],
  ['Send another €7.','Tell Ana the transfer failed.','Check the original transfer first.']
]
const hints=[
  ['The total stayed the same. Which balance went up?','','Add €37 and €13. Then look at the signs.'],
  ['A second instruction could pay Ben twice. What can you check first?','An error message leaves the outcome open. Look at the changed balances.','']
]
export function answer(input,index) {
  if (input.step===2 || !choices[input.step][index]) return input
  const hint=hints[input.step][index]
  return hint?{...input,hint}:{step:input.step+1,hint:''}
}
export function trace(input=defaults.trace) {
  const {step}=input,second=step>0
  const rows=second?[['Ana','€30','− €7','€23'],['Ben','€20','+ €7','€27']]:[['Ana','€30','+ €7','€37'],['Ben','€20','− €7','€13']]
  const reason=second?'Both balances changed. Authorization does not confirm settlement. Check the original transfer and its posting history. A new instruction could move the money twice.'
    :'The combined balance is €50, but Ben paid Ana. Check each change against the instruction.'
  const result=second?'Settlement unconfirmed. Check before retrying.':'Direction reversed'
  return {type:'trace',name:'Trace €7',input:{...input},rows,result,reason,domains:[0,1,2],
    diagrams:[second?['Error after authorization','Final posting confirmed?','Review the receipt','Check the original transfer',false]
      :['Ana sends Ben €7','Did Ben receive €7?','Direction matches','Ben paid Ana',false]],
    fields:{Amount:'€7',Participants:'Ana → Ben',Stage:['Direction','Independent retry case','Retry reviewed'][step],
      Policy:'Ana should send €7 to Ben with no fee. Check the original outcome before any retry.',
      'Visible records':(second?'App error. Authorized. Settlement unconfirmed. ':'App reports success. ')+rows.map(r=>r.join(' ')).join(' / '),
      'Combined balance':'€50',Outcome:result}}
}

export function saveRun(saved,run) {
  const existing=saved.find(item=>JSON.stringify(item.run)===JSON.stringify(run))
  if (existing) return existing
  const entry={id:'saved-'+(saved.length+1),run:structuredClone(run)}
  saved.push(entry)
  return entry
}
export function comparison(a,b) {
  const rows=[...new Set(Object.keys(a.fields).concat(Object.keys(b.fields)))].map(key=>[key,a.fields[key]??'—',b.fields[key]??'—'])
  const summary=a.type!==b.type?'Different cases. Compare assumptions and evidence only. A change across cases cannot establish cause.'
    :rows.every(([,x,y])=>x===y)?'These runs match. Choose another run to see a difference.'
    :'Compare the changed fields. Repeat with one input changed to isolate its effect.'
  return {summary,rows}
}
export function describe(run) {
  return [run.name,...Object.entries(run.fields).map(([key,value])=>key+': '+value)].join('\n')
}
export function flowText([start,check,yes,no,pass]) {
  return `${start} → ${check} Yes → ${yes}. No → ${no}. Current path: ${pass?'Yes → '+yes:'No → '+no}.`
}
export function mermaid(diagrams) {
  const label=s=>s.replace(/[#"<>&\r\n]/g,c=>'#'+c.charCodeAt(0)+';')
  const lines=['flowchart TD']
  diagrams.forEach(([start,check,yes,no,pass],i)=>{
    lines.push(`  S${i}["${label(start)}"] --> Q${i}{"${label(check)}"}`)
    for (const [yesPath,text] of [[true,yes],[false,no]]) {
      lines.push(`  Q${i} -->|${yesPath?'Yes':'No'}${pass===yesPath?' - Current path':''}| ${yesPath?'Y':'N'}${i}["${label(text)}"]`)
    }
  })
  return lines.join('\n')
}

// SPDX-License-Identifier: MPL-2.0
// Local reading state and comparisons of fixed editorial observations.
// No operation dispatch, quote retrieval or financial implementation.
import {operations, conversations, differences, proposals} from './agentic-guide.js'
import {examples} from './doc-lab.js'

export const site='https://finkore.dev/'
export const registry='https://github.com/willgittens/FinKore/blob/main/agentic/operations.md'
export const record=i=>registry+'#'+operations[i].id.replaceAll('.','')
export const spec=i=>'spec-money-'+operations[i].specLabel.toLowerCase()+'.html#'+operations[i].requirement.toLowerCase()
export const labels=operations.map(x=>x.label)
export const all=operations.map((_,i)=>i)
export const filters=[all,[1,2,4,5,6,7,8],[0,1],[2,3]]
export const orderText=ids=>ids.map(i=>labels[i]).join(' → ')
export const difference=(a,b)=>differences.find(([i,j])=>i===Math.min(a,b)&&j===Math.max(a,b))[2]
export const rows=[['Clarify','clarify'],['Result shape','resultShape'],['Example','example'],['Illustrative result','illustrativeResult'],['Check','review']]
export function brief(i){
  const op=operations[i]
  return [op.id,op.question,op.explanation,...rows.map(([label,key])=>label+' · '+op[key]),
    op.requirement,record(i),site+spec(i),'Editorial reading guide. Check the published contract.'].join('\n')
}
export const compareNotes=([a,b])=>[orderText([a,b]),difference(a,b),
  'Independent examples. Check input and output compatibility before proposing a sequence.',
  'A · '+brief(a),'B · '+brief(b)].join('\n\n')
export function choosePair(pair,index,value){
  if(pair[1-index]===value)return [...pair].reverse()
  return pair.with(index,value)
}
export const stages=['Intent','Agentic','Specification','Your system']
export const branches=['Missing detail','Request clarified','Application decision']
export const phases=['Operation','Specification','Conformance']
export const checks=['Total','Recipient count','Ordered amounts']
export const fresh=()=>({progress:0,branch:0,retry:false})
export const initial=()=>({filter:0,op:0,pair:[0,1],reverse:false,stage:0,
  scenario:0,dialogs:conversations.map(fresh),fixture:0,phase:1,proposal:0,check:2})
export function answer(state,clarified){
  if(state.progress===2)return state
  const progress=state.progress+(clarified?1:0)
  return {progress,retry:!clarified,branch:progress===2?1:0}
}
export const disclosed=(i,n)=>[conversations[i].request,...conversations[i].steps.slice(0,n).map(x=>x.customerReply)]
export function flow(i,reverse) {
  const x=operations[i]
  const forward=[
    ['What is the requested outcome?',x.question],
    ['Find the exact name.',x.id+' describes the action. Clarify '+x.clarify.toLowerCase()+'.'],
    ['Which behavior is required?',x.requirement+' · '+x.explanation],
    ['What should the application verify?',x.review+' Your system controls permission and execution.']
  ]
  const backward=[
    ['Was that the original request?','Return to the caller’s words. '+x.question],
    ['Was this the right verb?','Compare the recorded action with '+x.id+'. Did the caller expect '+x.resultShape.toLowerCase()+'?'],
    ['Which rule explains the result?','Compare the observation with '+x.requirement+'. '+x.explanation],
    ['Start with the observation.','Capture the raw return before display formatting. '+x.review]
  ]
  return reverse?backward:forward
}

// Same editorial examples used by CoreDoc and Specifications. The related
// published vectors exercise similar risks with different inputs.
export const cases=['cents','single'].map((id,i)=>({
  ...examples.find(x=>x.id===id),
  vector:'money.allocate.ratio.'+(i?'intermediate-product-growth':'declared-order')+'-001',
  refs:[4,6,7,8,9,...(i?[]:[10]),13].map(n=>'MONEY-ALLOCATION-'+String(n).padStart(3,'0')),
  question:i?'Can a cent appear in transit?':'Who gets the remainder?',
  explanation:i?'One recipient receives the full amount. Multiplying the integer cents by 11 and dividing by 11 must recover the original value, including the final zero. No residue remains.':
    'The exact shares are 0.8¢, 0.4¢ and 0.8¢. Each whole share is zero. Two cents remain. The first two positions receive one each. Cam’s zero stays in the list.'
}))
export const vectorLink=i=>'specification.html?case='+cases[i].vector+'#cases'
export const coreLink='coredoc.html#core-001-4'
export const input=x=>x.currency+' '+x.amount+' · scale '+x.scale+' · weights ['+x.weights.join(', ')+']'
export const expected=cases[0].expected.map(x=>BigInt(x.replace('.','')))
export const cents=n=>n===undefined?'Absent':n+'¢'
export const limits='Simulated amounts only. Check status, returned currencies and the original operand in the actual implementation.'
export function inspect(index){
  const values=proposals[index].illustrativeCents.map(n=>BigInt(n))
  const total=values.reduce((sum,n)=>sum+n,0n)
  const count=values.length===expected.length
  const match=[total===BigInt(cases[0].amount.replace('.','')),count,count&&expected.every((v,i)=>v===values[i])]
  const receipt=cases[0].people.map((person,i)=>person+' '+cents(values[i])).join(' / ')
  return {values,total,match,receipt}
}

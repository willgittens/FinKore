// SPDX-License-Identifier: MPL-2.0
// Local editorial observations only. No allocation operation or conformance execution.
import {examples} from './doc-lab.js'
import {layers, edges, handoffs} from './architecture-guide.js'

export const sample = examples.find(x=>x.id==='cents')
export const names = layers.map(x=>x.layer)
export const pathLabel = path=>path.map(i=>names[i]).join(' → ')
export const contract = [0,1,2,3]
export const sequence = (reverse,length=4)=>Array.from({length},(_,i)=>reverse ? length-1-i : i)
export function relationship(a,b) {
  return edges.find(([i,j])=>i===Math.min(a,b)&&j===Math.max(a,b))[2]
}

const units = amount=>Number(amount.replace('.',''))
const source = units(sample.amount)
export const expected = sample.expected.map(units)
export const presets = [
  ['Split the cents',expected], ['Both to Ana',sample.alternative.map(units)],
  ['Drop the zero',[1,1]], ['Extra cent',[1,1,1]]
]
export const amount = n=>n===undefined ? 'Absent' : n+'¢'
export const payout = a=>sample.people.map((_,i)=>amount(a[i])).join(' / ')
export const same = (a,b)=>a.length===b.length && a.every((v,i)=>v===b[i])
export function adjust(values,index,change) {
  const next=values.slice()
  // An omitted position must first be restored as an explicit zero.
  next[index]=values[index]===undefined ? 0 : Math.max(0,Math.min(9,values[index]+change))
  return next
}
export function inspect(values) {
  const total=values.reduce((a,b)=>a+b,0)
  const sum=total===source, count=values.length===expected.length, ordered=same(values,expected)
  const title=ordered?'Two cents in. Two cents out.':!sum?total>source?'More than two cents.':'Less than two cents.':
    !count?'Right total. Missing position.':'Right total. Wrong split.'
  const differences=sample.people.flatMap((name,i)=>{
    if(values[i]===expected[i])return []
    return [name+' '+amount(values[i])+' (expected '+amount(expected[i])+')']
  })
  const note=ordered?'Ana and Ben each get a cent. Cam keeps a place in the result, even with zero.':
    (!sum?'Total differs by '+(total-source>0?'+':'')+(total-source)+'¢. ':'A sum-only test would pass. ')+differences.join(', ')+'.'
  const reading=`${amount(total)} total · ${values.length}/3 positions · ${ordered?'Ordered amounts match':'Check ordered amounts'}`
  return {total,sum,count,ordered,title,note,reading,differences}
}
export const snapshot=values=>Object.freeze(values.slice())
export function initialState() {
  return {back:false,handoff:0,reverse:false,step:0,map:[1,2],side:4,checked:new Set(),
    current:expected,saved:[],pair:null}
}
export function save(s) {
  const at=s.saved.findIndex(a=>same(a,s.current))
  if(at>=0)return 'Already saved as payout '+(at+1)+'.'
  s.saved.push(snapshot(s.current))
  return 'Saved payout '+s.saved.length+'.'
}
export function comparison(pair,includeExpected=true) {
  const [a,b]=pair
  const lines=pair.map((v,i)=>{
    const x=inspect(v)
    return `${'AB'[i]} · ${payout(v)}\n${x.reading}.`+(includeExpected?' '+x.title+' '+x.note:'')
  })
  const diff=sample.people.filter((_,i)=>a[i]!==b[i])
  lines.push(diff.length?'A and B differ for '+diff.join(', ')+'.':'A and B are identical.')
  return lines
}
export const sampleText=`Editorial example · ${sample.currency} ${sample.amount} at scale ${sample.scale}, ordered weights [${sample.weights.join(', ')}] for Ana, Ben and Cam. Expected USD amounts in order [${sample.expected.map(x=>'"'+x+'"').join(', ')}]. Preserve the original amount and currency.`
export const limits='Local simulation of amounts, order and count only. Your team must run its own code and observe status, currencies and the original operand.'
export const report=pair=>[sampleText,...comparison(pair),limits].join('\n\n')
export const progress=checked=>checked.size+' of 9 reviewed'
export function checklist(checked) {
  return [progress(checked),...handoffs.map(({team,checklist},i)=>team+'\n'+checklist.map((text,j)=>
    (checked.has(i*3+j)?'[x] ':'[ ] ')+text).join('\n')),
    checked.size===9?'No open items. Review the evidence for completed checks.':'Prioritize the open items.'].join('\n\n')
}

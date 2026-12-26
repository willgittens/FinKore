// SPDX-License-Identifier: MPL-2.0
// Local comparison against supplied outcomes. No operation dispatch or financial implementation.
import {examples} from './doc-lab.js'

export const cents='money.allocate.ratio.early-residual-positions-001'
export const single='money.allocate.ratio.single-recipient-conservation-001'
const money=amount=>({amount,currency:'USD'})
export const pretty=v=>JSON.stringify(v,null,2)
export function laboratories({vectors,requirements}) {
  const illustrative=examples.map(x=>{
    const id={cents,single}[x.id]
    if(!id||vectors[id]) throw Error('Review pilot identity '+id)
    const value=money(x.amount)
    const input={value,allocation:{method:'RATIO',ratios:x.weights},scale:2}
    const expected={status:'success',value:x.expected.map(money),observations:{operand:value}}
    const refs=[4,6,7,8,9,...(id===cents?[10]:[]),13].map(n=>'MONEY-ALLOCATION-'+String(n).padStart(3,'0'))
    return {...x,id,refs,record:{id,input,expected}}
  })
  const published=Object.values(vectors).filter(v=>v.example).map(({example:v,path})=>{
    const order=v.id==='money.allocate.ratio.declared-order-001'
    return {id:v.id,record:v,path,refs:v.requirements,expected:v.expected.value.map(x=>x.amount),
      amount:v.input.value.amount,weights:v.input.allocation.ratios,story:v.description,
      people:v.expected.value.map((_,i)=>'Position '+(i+1)),label:order?'Order vector':'Product vector',
      title:order?'Declared order, three positions':'A large intermediate product',
      alternative:order?['5.00','3.33','1.67']:['46116860184273879.05']}
  })
  for(const lab of [...illustrative,...published]) {
    if(lab.refs.some(id=>!requirements[id]) || lab.expected.length!==lab.alternative.length ||
      lab.record.input.scale!==2||lab.record.input.value.currency!=='USD') throw Error('Review case '+lab.id)
  }
  return [...illustrative,...published]
}

export function inspectAmounts(lab,values) {
  const error=values.findIndex(v=>typeof v!=='string'||!/^\d+\.\d{2}$/.test(v))
  if(error!==-1||values.length!==lab.expected.length) return {
    title:'Invalid amount.',detail:error<0?'Keep all positions, including zero.':
      'Position '+(error+1)+' needs a nonnegative USD amount in plain digits with exactly two decimal places. No signs, exponents or missing values.'}
  const units=v=>BigInt(v.replace('.',''))
  const total=values.reduce((sum,v)=>sum+units(v),0n)
  const diff=total-units(lab.amount)
  const positions=values.flatMap((v,i)=>v===lab.expected[i]?[]:[
    'Position '+(i+1)+' expected '+lab.expected[i]+', saw '+v+' ('+(units(v)-units(lab.expected[i]))+'¢).'])
  const title=diff>0n?'Total too high.':diff<0n?'Total too low.':positions.length?'Right total. Wrong positions.':'All amounts match.'
  const detail=`Sum USD ${total/100n}.${String(total%100n).padStart(2,'0')} · Difference ${diff}¢. ${positions.join(' ')}`
  const hint=values.length===1?'Check the exact intermediate product and the last digit.':
    'Check the base shares and distribute remaining cents in declared order. Keep the final position.'
  return {title,detail:detail+' '+hint}
}
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value)
export function inspectJSON(lab,text) {
  let obj
  try {obj=JSON.parse(text)} catch {return {title:'Invalid JSON.',detail:'Check quotes, commas and brackets.'}}
  if(!object(obj)) return {title:'Incompatible structure.',detail:'Paste a result object with status, value and observations.'}
  const {expected}=lab.record
  const list=Array.isArray(obj.value)?obj.value:[]
  const operand=obj.observations?.operand
  const checks=[
    ['Status',obj.status===expected.status],
    ['Recipients including zero',Array.isArray(obj.value)&&list.length===expected.value.length],
    ['Output currency',list.length>0&&list.every(x=>x?.currency==='USD')],
    ['Ordered amounts',list.length===lab.expected.length&&list.every((x,i)=>x?.amount===lab.expected[i])],
    ['Original operand',operand?.amount===expected.observations.operand.amount&&operand?.currency===expected.observations.operand.currency]
  ]
  const bad=checks.filter(([,ok])=>!ok)
  const structure=typeof obj.status==='string'&&Array.isArray(obj.value)&&object(operand)&&
    [...list,operand].every(x=>object(x)&&typeof x.amount==='string'&&typeof x.currency==='string')
  return {checks,title:!structure?'Incompatible structure.':bad.length?bad.length+' of 5 checks differ.':'All 5 fields match.',
    detail:!structure?'Use Money objects with string amounts and currencies, including observations.operand.':
      bad.length?'Check '+bad.map(([name])=>name.toLowerCase()).join(', ')+'. '+(!checks[3][1]?inspectAmounts(lab,list.map(x=>x.amount)).detail:''):
      'The selected fields match this example. Other properties were outside this check.'}
}
export function sampleJSON(lab,expected) {
  const sample=structuredClone(lab.record.expected)
  if(!expected) sample.value=lab.alternative.map(money)
  return pretty(sample)
}
export function assess(s,lab,state) {
  if(lab) {
    if(state.jsonMode) return {...inspectJSON(lab,state.json),mode:'JSON · '+state.origin,output:state.json}
    const values=state.mode==='My result'?state.values:state.mode==='Expected'?lab.expected:lab.alternative
    return {...inspectAmounts(lab,values),mode:state.mode,output:JSON.stringify(values)}
  }
  const g=s.guide
  return {title:!state.answer?'Choose an outcome.':state.answer===g.answer?'Matches this example.':'Revisit the decision.',
    detail:state.answer?g.why+' '+g.next:'Which choice fits the illustrated policy?',mode:'Illustrative check',output:state.answer||'No choice yet'}
}
export function attempt(s,lab,state) {
  const result=assess(s,lab,state)
  const g=s.guide
  return Object.freeze({spec:s.id,version:s.status,rule:s.focus,id:lab?.id??s.focus,
    source:lab?.path?'Published vector':'Editorial illustration',mode:result.mode,
    input:lab?JSON.stringify(lab.record.input):g.situation,expected:lab?JSON.stringify(lab.record.expected):g.answer,
    output:result.output,verdict:result.title+' '+result.detail})
}
export function compareText(a,b) {
  const changes=Object.keys(a).filter(k=>a[k]!==b[k])
  return [a.id===b.id?'Same case.':'Different cases. Premises changed. Compare each against its own reference.',
    changes.length?'Changed fields — '+changes.join(', '):'No changed fields.',
    'A — '+pretty(a),'B — '+pretty(b)].join('\n\n')
}

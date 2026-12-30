// SPDX-License-Identifier: MPL-2.0
// Local editorial examples only. No consumer code or FinKore operation runs here.
import { domains, units, amounts, examples, checklist, bios } from './implementation-edition.js'

export const variants=['I','II','III']
export const fields=[['A','B','C'],['Votes','State','Release'],['Write','Name','Version']]
export const manualOptions=[[],[['0','1','2'],['Approved','Pending'],['Yes','No']],
  [['Accepted','Rejected'],['East','North'],['v2','v3','v4','v5']]]
export const quizArt=['balances','register','journal']
export const commands=['node --version','npm ci --no-audit','npm run verify']

export function newDesk(){
  return {
    domain:0, choices:[0,0,0], amounts:[...amounts], layer:0, model:2,
    predictions:new Map(), observations:new Map(), completed:checklist.map(()=>false),
    task:2, left:1, right:2, language:0, audience:1, depth:1, stack:0,
    question:'', revisions:new Map()
  }
}
export const money=n=>'€'+Math.floor(n/100)+'.'+String(n%100).padStart(2,'0')
export function cents(text,allowZero=false){
  const parts=/^(\d{1,6})(?:[.,](\d{1,2}))?$/.exec(text.trim())
  if(!parts)return null
  const n=Number(parts[1])*100+Number((parts[2]??'').padEnd(2,'0'))
  return n||allowZero?n:null
}
export const inputs=(s,d=s.domain)=>d?units[d]:s.amounts.map(money)
export const current=s=>s.choices[s.domain]
export const caseKey=s=>s.domain+'/'+(s.domain?current(s):s.amounts[current(s)])
export const observation=s=>s.observations.get(caseKey(s))
export function choose(s,domain,index=s.choices[domain]){
  s.manual=false
  s.domain=domain
  s.choices[domain]=index
}
export function custom(s,value){
  let i=s.amounts.indexOf(value)
  if(i<0){
    i=amounts.length
    s.amounts[i]=value
  }
  choose(s,0,i)
}
export function observe(s,values){
  if(values===null)s.observations.delete(caseKey(s))
  else{
    if(values.length!==3)return false
    const raw=values.map((v,i)=>s.domain?(manualOptions[s.domain][i].includes(v)?v:null):cents(v,true))
    if(raw.includes(null))return false
    s.observations.set(caseKey(s),raw)
  }
  s.manual=false
  return true
}

function votes(n){return [String(n),n>=2?'Approved':'Pending',n>=2?'Yes':'No']}

// Build the expectation independently of the three strategies being compared.
export function expected(s,d=s.domain,i=s.choices[d]){
  if(d===0){
    const n=s.amounts[i]
    return [Math.floor((n+2)/3),Math.floor((n+1)/3),Math.floor(n/3)]
  }
  if(d===1)return i===1?['2','Approved','Yes']:['1','Pending','No']
  return i+2===3?['Accepted','East','v4']:['Rejected','North','v3']
}
export function simulate(s,m=s.model,d=s.domain,i=s.choices[d]){
  if(d===0){
    const n=s.amounts[i], shares=Array(3).fill(Math.floor(n/3))
    if(m!==1)for(let k=0;k<n%3;k++)shares[m===2?2-k:k]++
    return shares
  }
  if(d===1){
    const history=m===2?[]:['Alice']
    if(i!==2)history.push(i===0?'Alice':'Ben')
    return votes(m===1?history.length:new Set(history).size)
  }
  const version=3
  if(m!==1&&i+2!==version)return ['Rejected','North','v'+version]
  return ['Accepted','East','v'+(m===2?version:version+1)]
}
export const matches=(a,b)=>a.every((v,i)=>v===b[i])
export const display=(d,raw)=>d?raw:[...raw,raw.reduce((a,b)=>a+b,0)].map(money)
export const description=(d,raw)=>{
  const v=display(d,raw)
  return fields[d].map((name,i)=>name+' = '+v[i]).join(', ')+(d?'':' (sum '+v[3]+')')
}
export function sample(s,d=s.domain,i=s.choices[d]){
  const raw=expected(s,d,i), values=display(d,raw)
  const input=[money(s.amounts[i])+' ÷ 3, in order A, B, C',
    'Alice approved, then '+['Alice again','Ben approved','no new vote'][i],
    'Stored North v3. Rename to East using v'+(i+2)][d]
  const note=[
    ['All three shares are equal. A divisible amount can hide a faulty adapter.','One cent remains. A receives it because A comes first.','Two cents remain. A and B each receive one.'][s.amounts[i]%3],
    ['Alice cannot fill both roles. Her second vote adds no new reviewer.','Ben is the second distinct reviewer. The payment can proceed.','Without a second reviewer, Alice’s vote stays on file.'][i],
    ['The edit is stale. Keep North at version 3.','The versions match. The name changes once and the version advances.','Version 4 is ahead of the stored version. A mismatch in either direction blocks the write.'][i]
  ][d]
  return {input,raw,values,note,summary:values[[3,1,0][d]],text:description(d,raw)}
}
export function quiz(s){
  const d=s.domain,{values}=sample(s)
  const options=d===0?[0,1,2].map(n=>money(Math.floor(s.amounts[current(s)]/3)+n)):
    d===1?['Yes','No']:['East · v3','North · v3','East · v4']
  const right=[values[0],values[2],values.slice(1).join(' · ')][d]
  return {options,right,guess:s.predictions.get(caseKey(s))}
}
export function layerText(s){
  const e=examples[s.domain],v=sample(s)
  return [e.principle,e.rule,v.input+' → '+v.text+'.',e.adapter]
}
export const modelName=(d,m)=>variants[m]+' · '+examples[d].implementations[m]
export function diagnosis(s){
  const d=s.domain,m=s.model,a=expected(s),b=simulate(s)
  const i=a.findIndex((v,j)=>v!==b[j])
  if(i<0)return 'All three fields match for this input. Try a different case before drawing conclusions.'
  const hint=[m===1?'Check where the remainder went.':'The total balances. Check recipient order.',
    m===1?'Check whether the same reviewer was counted twice.':'Check that the prior vote survives.',
    m===1?'Check the version guard before writing.':'Check the stored version after the edit.'][d]
  return 'First difference at '+fields[d][i]+'. Expected '+display(d,a)[i]+', observed '+display(d,b)[i]+'. '+hint
}
export function manualDelta(s){
  const d=s.domain,a=expected(s),b=observation(s)
  return fields[d].flatMap((f,i)=>a[i]===b[i]?[]:[f+' was '+display(d,b)[i]+' instead of '+display(d,a)[i]+'.']).join(' ')||'All three fields match for this input.'
}
export const checklistText=s=>checklist.map(([n,t],i)=>(s.completed[i]?'[x] ':'[ ] ')+n+' — '+t).join('\n')
export function plan(s){
  const d=s.domain,v=sample(s),raw=simulate(s)
  return ['FinKore / '+domains[d]+' / Fictional exercise',examples[d].rule,'Given '+v.input,
    'When the adapter applies the operation','Then '+v.text,'Simulated adapter — '+modelName(d,s.model),
    'Observed — '+description(d,raw),(matches(v.raw,raw)?'MATCH':'MISMATCH')+' · '+diagnosis(s),
    'Verify the applicable specification, case and version before use. No runner was executed.'].join('\n')
}
export function suite(s,d=s.domain){
  return {scope:'Fictional local comparison only. No runner executed.',domain:domains[d],rule:examples[d].rule,
    cases:inputs(s,d).map((_,i)=>{
      const v=sample(s,d,i)
      return {input:v.input,expected:v.text,results:variants.map((_,m)=>{
        const raw=simulate(s,m,d,i)
        return {implementation:modelName(d,m),behavior:bios[d][m],observed:description(d,raw),matches:matches(v.raw,raw)}
      })}
    })}
}
export function csv(s){
  const d=s.domain,v=sample(s),cols=variants.map((_,m)=>display(d,simulate(s,m)))
  return [['Sample input','Field','Expected',...variants.map((_,m)=>modelName(d,m))],
    ...v.values.map((value,i)=>[v.input,fields[d][i]??'Total',value,...cols.map(col=>col[i])])]
    .map(row=>row.map(t=>'"'+t.replaceAll('"','""')+'"').join(',')).join('\r\n')
}

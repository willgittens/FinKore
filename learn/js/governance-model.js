// SPDX-License-Identifier: MPL-2.0
import { examples, notice, choices, grounds } from './governance-edition.js'

export const logUrl='https://github.com/willgittens/FinKore/blob/main/docs/institutional/decision-log.md'
export const missing='Not specified in this record.'
export const historical='Documented project decision. Read the status within its original scope. No new approval or execution is implied.'
const plain=t=>t.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/[*`]/g,'').replace(/\s+/g,' ').trim()

// Select only the governance, site and architecture decisions. Do not copy
// participant drafts, private evidence or the entire log into the public page.
export function documented(log){
  const rows=[]
  const add=record=>rows.push({official:true,evidence:missing,limit:missing,objection:missing,alternative:missing,
    reopen:missing,test:missing,reason:missing,...record})
  if(!log.includes('GOV-D001–002 are accepted as delivered')||!log.includes('## M06 acceptance'))throw Error('Review M06 governance status')
  for(const id of ['GOV-D001','GOV-D002']){
    const row=log.split('\n').find(line=>line.startsWith('| '+id+' — '))
    if(!row)throw Error('Missing governance decision '+id)
    const [,label,proposal,alternative,limit]=row.split('|').map(plain)
    add({id,topic:'Governance',name:label.split(' — ')[1],proposal,alternative,limit,
      evidence:'Founder acceptance on 2026-11-25. '+logUrl+'#m06-acceptance',
      outcome:'Accepted as delivered under M06',record:'The governance overview, independence and continuity refinements apply prospectively. Changes to remote authority require separate authorization.',
      reopen:plain(log.match(/Reopen relevant items when the founder[^.]+\./)?.[0]||missing),
      source:logUrl+'#founder-and-governance-review-items'})
  }
  for(const id of ['WEBSITE-D001','WEBSITE-D002']){
    const part=log.split(/^###? /m).find(t=>t.startsWith(id+' — '))
    if(!part)throw Error('Missing site decision '+id)
    const [label,status,body]=part.split('\n\n')
    const name=label.split(' — ')[1]
    add({id,name,topic:'Website',proposal:name,outcome:plain(status.replace('**Status:**','')),record:plain(body),
      source:logUrl+'#'+label.toLowerCase().replace(/[^a-z0-9 -]/g,'').replaceAll(' ','-')})
  }
  for(const [id,name] of [['FK221-D01','Architectural vocabulary'],['FK221-D03','Technical wording'],['FK221-D02','Architecture chapter and reader']]){
    const part=log.split(/^## /m).find(t=>t.startsWith(id+'\n'))
    if(!part)throw Error('Missing architecture decision '+id)
    const fields=Object.fromEntries([...part.matchAll(/^- \*\*([^:]+):\*\* ([^\n]+(?:\n  [^\n]+)*)/gm)].map(([,k,v])=>[k,plain(v)]))
    add({id,name,topic:'Architecture',proposal:fields.Proposal,reason:fields.Motivation,evidence:fields.Evidence||missing,
      alternative:fields.Alternatives,outcome:fields.Status,record:fields.Motivation,limit:fields.Consequences||fields['Consequences and recommendation']||missing,
      source:logUrl+'#'+id.toLowerCase()})
  }
  if(rows.some(n=>Object.values(n).some(v=>!v)))throw Error('Incomplete decision log selection')
  return rows
}

export const cases=(s,official=s.official)=>official?s.documents:examples
export const reading=s=>examples.find(n=>n.id===s.active)
export const entry=(s,id)=>examples.find(n=>n.id===id)||s.documents.find(n=>n.id===id)
export const response=s=>s.responses[s.active]
export const newFilters=()=>({query:'',onlySaved:false,filter:0})
export const labels=s=>s.official?[...new Set(cases(s).map(n=>n.outcome))]:choices
export const saved=(s,official=s.official)=>cases(s,official).filter(n=>s.saved.has(n.id))
export const num=i=>String(i+1).padStart(2,'0')
export const wordCount=t=>t.trim()?t.trim().split(/\s+/).length:0
const fresh=()=>({call:-1,show:false,reveal:false,reason:''})
export function newReader(documents=[]){
  return {documents,active:examples[0].id,stage:0,official:false,span:0,angle:0,
    pairs:[examples,documents].map(list=>list.slice(0,2).map(n=>n.id)),saved:new Set(),...newFilters(),
    responses:Object.fromEntries(examples.map(n=>[n.id,{...fresh(),note:'',ground:0}])),
    slide:0,point:0,task:0,language:0,audience:1,depth:1,question:'',edits:new Map()}
}
export function pick(s,id){
  if(!examples.some(n=>n.id===id))return false
  Object.assign(s,{active:id,stage:0,objectionNotes:false})
  return true
}
export function decide(s,i){
  if(i!==-1&&!choices[i])return
  const r=response(s)
  Object.assign(r,{show:true,reveal:false,call:i})
  if(i===-1)r.reason=''
  s.stage=3
  s.objectionNotes=false
}
export function retry(s){
  Object.assign(response(s),fresh())
  s.stage=2
  s.objectionNotes=false
}
export function changePair(s,side,id,official=s.official){
  const pair=s.pairs[Number(official)]
  if(!cases(s,official).some(n=>n.id===id)||![0,1].includes(side))return false
  if(pair[1-side]===id){
    if(side===1)return false
    pair[1]=pair[0]
  }
  pair[side]=id
  s.objectionNotes=false
  return true
}
export function selection(s,scope,official=false){
  const list=cases(s,official)
  switch(scope){
    case 0:return list.filter(n=>n.id===(official?s.document:s.active))
    case 1:return s.pairs[Number(official)].map(id=>list.find(n=>n.id===id)).filter(Boolean)
    case 2:return saved(s,official)
    case 3:return list
    case 4:return official?[]:list.filter(n=>s.responses[n.id].call>=0)
    default:return []
  }
}
export const matrixSet=s=>selection(s,s.span+1,s.official)
export function pin(s,id){
  if(!entry(s,id))return
  if(s.saved.has(id))s.saved.delete(id)
  else s.saved.add(id)
  s.objectionNotes=false
}
export function filtered(s){
  const outcome=labels(s)[s.filter-1],query=s.query.trim().toLowerCase()
  return cases(s).filter(n=>(!s.onlySaved||s.saved.has(n.id))&&(!outcome||n.outcome===outcome)&&
    Object.values(n).join(' ').toLowerCase().includes(query))
}
export function publicRow(n){
  const {id,topic,name,headline,hook,proposal,reason,evidence,limit,gap,objection,alternative,outcome,record,reopen,test,table,second,answer,source}=n
  return {notice:n.official?historical:notice,caseNumber:id,topic,name,question:headline||missing,hook:hook||missing,proposal,reason,
    inputs:table?.map(row=>row.join(' | ')).join('\n')||missing,evidence,limit,gap:gap||missing,objection,alternative,
    outcome,record,reopen,test,exception:second||missing,answer:answer||missing,source}
}
export const recordText=n=>Object.entries(publicRow(n)).map(([k,v])=>k+' — '+v).join('\n\n')
export function noteText(s){
  const n=reading(s),r=response(s)
  return [notice,n.id+' / '+n.name,n.reopen,grounds[r.ground],r.note.trim()||'No note yet.',n.test,n.source].join('\n\n')
}
export function csv(rows){
  if(!rows.length)return ''
  const cell=value=>'"'+String(value).replace(/^(?=\s*[=+@-]|[\t\r\n])/,"'").replaceAll('"','""')+'"'
  return [Object.keys(rows[0]),...rows.map(row=>Object.values(row))].map(row=>row.map(cell).join(',')).join('\r\n')
}

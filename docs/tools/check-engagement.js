// SPDX-License-Identifier: MPL-2.0
/**
 * This developer tool reads public-safe engagement records without changing them.
 * It validates structure, consent references, bounded adoption claims and feedback
 * history; it writes nothing, contacts nobody and does not define financial behavior.
 * A structural pass cannot establish real consent, independence or external use.
 */
import Ajv from 'ajv'
import {readFileSync,lstatSync,realpathSync} from 'node:fs'
import {resolve,relative,isAbsolute} from 'node:path'
import {pathToFileURL} from 'node:url'

export const RECORDS='docs/institutional/relaunch/engagement.json'
export const SCHEMA='docs/institutional/relaunch/engagement.schema.json'
const ensure=(condition,message)=>{if(!condition)throw new Error(message)}
const load=(root,path)=>JSON.parse(readFileSync(localFile(root,path),'utf8'))
function localFile(root,path){
 ensure(typeof path==='string'&&path&&!isAbsolute(path)&&!path.includes('\\')&&!path.split('/').some(p=>['','.','..'].includes(p)),'Invalid engagement path')
 const base=realpathSync(root);let cursor=base
 for(const part of path.split('/')){cursor=resolve(cursor,part);ensure(!lstatSync(cursor).isSymbolicLink(),'Engagement symlink is forbidden')}
 const rel=relative(base,realpathSync(cursor));ensure(!isAbsolute(rel)&&rel!=='..'&&!rel.startsWith('../')&&lstatSync(cursor).isFile(),'Engagement reference escapes repository or is not a file')
 return cursor
}
function reference(root,ref){
 if(ref.startsWith('https://')){const u=new URL(ref);ensure(!u.username&&!u.password,'Credential-bearing reference');return}
 const [path,fragment,...extra]=ref.split('#');ensure(!extra.length,'Invalid engagement reference')
 const content=readFileSync(localFile(root,path),'utf8')
 if(fragment){const anchors=[...content.matchAll(/^#{1,6} (.+)$/gm)].map(m=>m[1].toLowerCase().replace(/[^\p{L}\p{N}_\s-]/gu,'').replace(/\s/g,'-'))
  ensure(anchors.includes(fragment)||content.includes(`id="${fragment}"`),'Missing engagement reference fragment')}
}
const human=by=>ensure(!/\b(?:AI|assistant|model|synthetic|simulation|bot)\b/i.test(by),'An actual human receipt is required')
function date(value){const d=new Date(value+'T00:00:00Z');ensure(Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===value,'Invalid calendar date')}
function consent(root,c){
 human(c.by);date(c.date);reference(root,c.reference)
}
const transitions={
 received:['awaiting_triage'],awaiting_triage:['requires_clarification','under_investigation','deferred'],
 requires_clarification:['under_investigation','deferred'],under_investigation:['requires_clarification','accepted','partially_accepted','disputed','rejected_with_rationale','deferred'],
 accepted:['resolved','under_investigation'],partially_accepted:['resolved','under_investigation'],disputed:['under_investigation','deferred','closed'],
 rejected_with_rationale:['closed','under_investigation'],deferred:['awaiting_triage','under_investigation','closed'],resolved:['closed','under_investigation'],closed:['under_investigation']
}
export function validateEngagement(root=process.cwd(),data=load(root,RECORDS)){
 const ajv=new Ajv({allErrors:true,strict:true}),validate=ajv.compile(load(root,SCHEMA))
 ensure(validate(data),'Engagement schema failed: '+ajv.errorsText(validate.errors))
 const ids=new Set()
 for(const [collection,records] of Object.entries(data).filter(([,v])=>Array.isArray(v)))for(const record of records){
  ensure(!ids.has(record.id),'Duplicate engagement identifier');ids.add(record.id)
  date(record.date);reference(root,record.artifact.path);reference(root,record.source_ref)
  for(const item of record.evidence)reference(root,item)
  consent(root,record.consent.public_record)
  for(const receipt of Object.values(record.consent))if(receipt!==null)consent(root,receipt)
  if(record.attribution!==null)ensure(record.consent.named_attribution!==null,'Named attribution lacks separate consent')
  if(collection==='feedback'){
   if(record.quotation!==null)ensure(record.consent.quotation!==null,'Quotation lacks separate consent')
   let state='received',previous=record.date
   for(const event of record.history){
    date(event.date);human(event.by)
    ensure(event.from===state&&transitions[state].includes(event.to),'Invalid feedback transition')
    ensure(event.date>=previous,'Feedback history is out of order');previous=event.date;state=event.to
   }
   ensure(record.review_status===state,'Feedback state differs from its history')
   if(['rejected_with_rationale','resolved','closed'].includes(state))ensure(record.resolution!==null,'Feedback disposition requires rationale')
   if(record.independence==='independent_external')ensure(record.independence_basis!==null,'Independence requires review conditions')
  }else if(collection==='adoption'){
   ensure(record.evidence.length>0,'Adoption requires evidence of actual use')
   if(['conformance_execution','independent_implementation','workflow_integration','production_use'].includes(record.level)){
    ensure(record.execution!==null,'Technical adoption needs a bounded execution/use record')
    ensure(record.execution.tested.length>0,'Technical use must identify its tested or used scope')
    reference(root,record.execution.result_ref);date(record.execution.date)
   }
   if(record.level==='production_use')ensure(record.consent.production_statement!==null,'Production use requires a separately authorized statement')
  }else{
   consent(root,record.authorization)
   ensure(record.authorization.date<=record.date,'Outreach predates authorization')
   ensure(record.evidence.length>0,'Outreach action needs an actual sent-action receipt')
   if(record.follow_up==='permitted')ensure(record.consent.follow_up!==null,'Follow-up consent is separate')
  }
 }
 return {feedback:data.feedback.length,adoption:data.adoption.length,outreach:data.outreach.length}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 try{ensure(process.argv.length===2,'Usage: node docs/tools/check-engagement.js');const result=validateEngagement();console.log('Public engagement records checked: '+JSON.stringify(result)+'. Empty registries mean no recorded M09 events, not zero real-world activity. No contact, validation or publication performed.')}
 catch(error){console.error(error.message);process.exitCode=1}
}

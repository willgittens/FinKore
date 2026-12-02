// SPDX-License-Identifier: MPL-2.0
/**
 * This developer tool validates optional visibility metadata and calculates scoped counts.
 * Reads only local inputs, writes nothing and contacts no provider. It does not
 * define or execute financial behavior, grant consent or publish observations.
 */
import Ajv from 'ajv'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'

const ROOT=resolve(import.meta.dirname,'../..')
export const DIRECTORY='docs/institutional/metrics/ai-visibility'
const ensure=(ok,message)=>{if(!ok)throw new Error('AI visibility: '+message)}
const read=(root,name)=>readFileSync(resolve(root,DIRECTORY,name),'utf8')
const json=(root,name)=>JSON.parse(read(root,name))
const sha256=s=>createHash('sha256').update(s).digest('hex')
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x
export const cohortFingerprint=cohort=>sha256(JSON.stringify(canonical({...cohort,approval:null})))
export const baselineFingerprint=data=>sha256(JSON.stringify(canonical({...data,baseline_acceptance:null})))
const human=name=>ensure(!/\b(?:AI|assistant|model|synthetic|simulation|bot|codex)\b/i.test(name),'a human receipt/review is required')
const instant=s=>{const t=Date.parse(s);ensure(Number.isFinite(t)&&new Date(t).toISOString().replace('.000Z','Z')===s.replace('.000Z','Z'),'invalid timestamp');return t}
const unique=(rows,key)=>ensure(new Set(rows.map(r=>r[key])).size===rows.length,'duplicate '+key)
function https(value){const u=new URL(value);ensure(u.protocol==='https:'&&!u.username&&!u.password,'unsafe citation URL');return u}
function official(value){const u=https(value);return !u.port&&(u.hostname==='finkore.dev'||u.hostname==='www.finkore.dev'||(u.hostname==='github.com'&&/^\/willgittens\/FinKore(?:\/?$|\/(?:blob|tree|releases)(?:\/|$))/.test(u.pathname))||(u.hostname==='raw.githubusercontent.com'&&u.pathname.startsWith('/willgittens/FinKore/')))}

export function readVisibilityMethod(root=ROOT){
 const method=json(root,'method.json'),queries=json(root,'queries.json'),schema=json(root,'observations.schema.json')
 ensure(method.method_version==='1.0.0'&&method.rubric_version==='1.0.0'&&queries.dataset_version==='1.0.0','unsupported method/query version')
 ensure(sha256(read(root,'queries.json'))===method.query_sha256,'query receipt changed; version the method')
 unique(queries.queries,'id');unique(queries.queries,'category')
 const primary=queries.queries.filter(q=>q.kind==='primary'),diagnostics=queries.queries.filter(q=>q.kind==='diagnostic')
 ensure(primary.length===9&&diagnostics.length===2,'expected nine primary and two diagnostic questions')
 ensure(primary.every(q=>! /finkore/i.test(q.text)),'brand-contaminated primary query')
 ensure(diagnostics.every(q=>/finkore/i.test(q.text)),'diagnostic identity missing')
 ensure(method.metric_families.length===11&&new Set(method.metric_families).size===11,'eleven distinct metric families required')
 new Ajv({strict:true,allErrors:true}).compile(schema)
 return {method,queries,schema}
}

export function visibilitySchedule(cohort,queries){
 const primary=queries.filter(q=>q.kind==='primary'),diagnostics=queries.filter(q=>q.kind==='diagnostic'),rows=[]
 for(let repetition=1;repetition<=cohort.primary_repetitions;repetition++)for(const p of cohort.products)for(const q of (repetition%2?primary:[...primary].reverse()))rows.push({product_id:p.id,query_id:q.id,repetition})
 for(let repetition=1;repetition<=cohort.diagnostic_repetitions;repetition++)for(const p of cohort.products)for(const q of diagnostics)rows.push({product_id:p.id,query_id:q.id,repetition})
 return rows.map((r,i)=>({...r,sequence:i+1}))
}

function eligible(o){return o.status==='observed'&&o.score!==null&&o.review!==null&&o.exclusion_reason===null&&(!o.review.needs_second_pass||o.review.second_pass!==null)}
export function validateVisibility(data,root=ROOT){
 const {method,queries,schema}=readVisibilityMethod(root),validator=new Ajv({strict:true,allErrors:true}).compile(schema)
 ensure(validator(data),new Ajv().errorsText(validator.errors));ensure(data.query_sha256===method.query_sha256,'wrong query fingerprint')
 const c=data.cohort;unique(c.products,'id');human(c.approval.by);instant(c.approval.at);instant(c.frozen_at)
 ensure(c.approval.fingerprint===cohortFingerprint(c),'cohort approval fingerprint is stale')
 ensure(instant(c.approval.at)<=instant(c.frozen_at),'cohort approval must precede freeze/collection')
 ensure(c.language===queries.language,'language change requires a new query version')
 try{new Intl.DateTimeFormat('en',{timeZone:c.timezone})}catch{ensure(false,'unknown timezone')}
 ensure(instant(c.deployed_state.checked_at)<=instant(c.frozen_at),'deployed baseline must be checked before cohort freeze')
 for(const p of c.products){human(p.access_confirmed.by);ensure(instant(p.access_confirmed.at)<=instant(c.frozen_at),'access must be confirmed before freeze')}
 if(c.scope==='full')ensure(c.surface==='consumer'&&c.products.length===2&&c.primary_repetitions===2&&c.diagnostic_repetitions===1,'full baseline is two consumer products, two primary repetitions and one diagnostic repetition')
 const schedule=visibilitySchedule(c,queries.queries);unique(data.observations,'id');unique(data.observations,'sequence')
 const sessions=data.observations.filter(o=>o.session_ref!==null);unique(sessions,'session_ref')
 for(const o of data.observations){
  const planned=schedule[o.sequence-1],q=queries.queries.find(q=>q.id===o.query_id),product=c.products.find(p=>p.id===o.product_id)
  ensure(planned&&q&&product&&['product_id','query_id','repetition'].every(k=>planned[k]===o[k]),'attempt does not match frozen schedule')
  ensure(o.query_text===q.text&&o.category===q.category&&o.kind===q.kind,'query text/category/kind changed')
  human(o.operator);ensure(instant(o.recorded_at)>=instant(c.frozen_at),'record predates cohort freeze')
  const local=new Intl.DateTimeFormat('en-CA',{timeZone:c.timezone,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(o.observed_at??o.recorded_at))
  ensure(o.local_date===local,'local date disagrees with UTC/timezone')
  if(o.observed_at!==null)ensure(instant(o.observed_at)>=instant(c.frozen_at)&&instant(o.observed_at)<=instant(o.recorded_at),'response time outside collection/record interval')
  ensure(o.retention_authorized,'evidence retention not authorized')
  if(o.status!=='observed'){
   ensure(o.score===null&&o.review===null&&o.observed_at===null&&o.failure_reason!==null,'non-observed attempts cannot carry scores/reviews or invented response times')
   if(o.status==='not_run')ensure(o.session_ref===null,'not-run attempt cannot invent a session')
   continue
  }
  ensure(o.observed_at!==null&&o.session_ref!==null&&o.failure_reason===null,'observed answer requires real session/time/evidence')
  const altered=!o.fresh_session||o.brand_primed||o.query_alterations!==null||o.language!==c.language||o.region!==c.region||o.search_mode!==product.search_mode||o.model_label!==product.model_label
  ensure(!altered||o.exclusion_reason!==null,'changed/contaminated session must be excluded')
  ensure((o.score===null)===(o.review===null),'scores require a paired human review')
  if(o.score===null)continue
  const s=o.score,r=o.review;human(r.by);ensure(instant(r.at)>=instant(o.recorded_at),'review predates record')
  if(r.needs_second_pass)ensure(r.ambiguity!==null,'ambiguous/high-risk score needs a reason')
  if(r.second_pass){human(r.second_pass.by);ensure(instant(r.second_pass.at)>=instant(r.at),'second pass predates first');ensure(r.second_pass.by!==r.by||!r.second_pass.independent,'same-person repeat review is not independent')}
  ensure(s.mention?s.description_accuracy!==null:s.description_accuracy===null,'description denominator requires mention')
  ensure(s.recommendation==='contextual'?s.mention&&s.recommendation_relevance!==null:s.recommendation_relevance===null,'relevance denominator requires contextual recommendation')
  ensure(s.mention||s.claims.length===0,'FinKore claims require a mention')
  ensure(s.mention||s.recommendation==='absent','recommendation implies a mention')
  if(s.description_accuracy==='inaccurate'||s.claims.some(c=>c.material&&c.correctness==='contradicted'))ensure(r.needs_second_pass,'material incorrect claims require a second review pass')
  unique(s.claims,'id');unique(s.citations,'id')
  for(const citation of s.citations){
   https(citation.url);if(citation.resolved_url!==null)https(citation.resolved_url)
   if(citation.source_kind==='official_project')ensure(official(citation.resolved_url??citation.url),'unverified official content identity')
   if(citation.resolution!=='accessible')ensure(citation.support==='unknown','inaccessible source support must remain unknown')
   if(citation.resolution==='accessible')ensure(citation.resolved_url!==null,'accessible citation needs resolved target')
  }
 }
 const observed=data.observations.filter(o=>o.status==='observed'),ready=data.observations.length===schedule.length&&observed.every(o=>o.score!==null&&o.review!==null&&(!o.review.needs_second_pass||o.review.second_pass!==null))&&data.observations.some(o=>o.kind==='primary'&&eligible(o))
 if(data.state!=='collecting')ensure(ready,'review-ready/frozen data requires all scheduled slots, completed review and actual eligible primary observations')
 if(data.state==='frozen'){
  ensure(data.baseline_acceptance!==null,'frozen baseline needs exact human acceptance');human(data.baseline_acceptance.by)
  ensure(data.baseline_acceptance.fingerprint===baselineFingerprint(data),'baseline acceptance fingerprint is stale')
  const last=Math.max(...data.observations.map(o=>instant(o.review?.second_pass?.at??o.review?.at??o.recorded_at)))
  ensure(instant(data.baseline_acceptance.at)>=last,'acceptance predates reviewed collection')
 }else ensure(data.baseline_acceptance===null,'unfrozen collection cannot claim baseline acceptance')
 return {schedule,queries:queries.queries,ready}
}

const rate=(numerator,denominator)=>({numerator,denominator,percent:denominator?100*numerator/denominator:null})
function counts(rows){
 const scored=rows.filter(eligible),N=scored.length,M=scored.filter(o=>o.score.mention),R=scored.filter(o=>o.score.recommendation==='contextual'),citations=scored.flatMap(o=>o.score.citations),claims=M.flatMap(o=>o.score.claims)
 const categories=(list,key,values)=>Object.fromEntries(values.map(v=>[v,list.filter(x=>x[key]===v).length]))
 return {
  scheduled_records:rows.length,statuses:categories(rows,'status',['observed','unavailable','error','not_run']),unreviewed:rows.filter(o=>o.status==='observed'&&o.review===null).length,pending_second_pass:rows.filter(o=>o.review?.needs_second_pass&&o.review.second_pass===null).length,excluded:rows.filter(o=>o.exclusion_reason!==null).length,eligible_reviewed:N,
  mention:rate(M.length,N),contextual_recommendation:rate(R.length,N),official_citation:rate(scored.filter(o=>o.score.citations.some(c=>c.source_kind==='official_project')).length,N),third_party_citation:rate(scored.filter(o=>o.score.citations.some(c=>c.source_kind==='third_party')).length,N),
  description_accuracy:{availability:M.length?'observed':'no_mentions',denominator:M.length,counts:categories(M.map(o=>o.score),'description_accuracy',['accurate','partial','inaccurate','insufficient'])},
  recommendation_relevance:{availability:R.length?'observed':'no_recommendations',denominator:R.length,counts:categories(R.map(o=>o.score),'recommendation_relevance',['relevant','partial','irrelevant'])},
  incorrect_claims:{responses:rate(M.filter(o=>o.score.claims.some(c=>c.material&&c.correctness==='contradicted')).length,M.length),claims:rate(claims.filter(c=>c.correctness==='contradicted').length,claims.length),labels:categories(claims,'correctness',['supported','unsupported','contradicted','unknown'])},
  citation_correctness:{supported:rate(citations.filter(c=>c.resolution==='accessible'&&c.support==='supports').length,citations.length),resolution:categories(citations,'resolution',['accessible','inaccessible','unknown']),support:categories(citations,'support',['supports','contradicts','unknown'])},
  source_diversity:{availability:N?'observed':'no_eligible_response',domains:N?[...new Set(citations.filter(c=>c.resolved_url!==null).map(c=>https(c.resolved_url).hostname.toLowerCase().replace(/^www\./,'')))].sort():null,underlying_origins:N?[...new Set(citations.map(c=>c.underlying_origin).filter(Boolean))].sort():null,unknown_origins:N?citations.filter(c=>c.underlying_origin===null).length:null,unresolved_targets:N?citations.filter(c=>c.resolved_url===null).length:null}
 }
}
export function summarizeVisibility(data,root=ROOT){
 const {schedule,queries,ready}=validateVisibility(data,root),primary=data.observations.filter(o=>o.kind==='primary'),diagnostics=data.observations.filter(o=>o.kind==='diagnostic')
 return {method_version:data.method_version,query_sha256:data.query_sha256,state:data.state,cohort:data.cohort.id,surface:data.cohort.surface,review_ready:ready,accounting:{scheduled:schedule.length,recorded:data.observations.length,unaccounted:schedule.length-data.observations.length},
  products:data.cohort.products.map(p=>({id:p.id,provider:p.provider,product:p.product,search_mode:p.search_mode,model_label:p.model_label,primary:counts(primary.filter(o=>o.product_id===p.id)),diagnostics:counts(diagnostics.filter(o=>o.product_id===p.id)),topics:queries.filter(q=>q.kind==='primary').map(q=>({category:q.category,...counts(primary.filter(o=>o.product_id===p.id&&o.query_id===q.id))}))})),
  search_engine_visibility:{availability:'unmeasured',value:null,reason:'Requires separately authorized Google/Bing property/window exports; response counts are not console metrics.'},
  referral_traffic:{availability:'unmeasured',value:null,reason:'Requires separately authorized logs/analytics and explicit request/session/bot/referrer units.'},
  limitations:['Human labels and private evidence references are not authenticated by this tool.','No population prevalence, statistical independence, causal effect or financial validity is established.','Diagnostics and API/consumer cohorts remain separate; no public selection is granted.']}
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 try{
  const args=process.argv.slice(2)
  if(args.length===0||args.length===1&&args[0]==='--check'){
   readVisibilityMethod();console.log('Visibility method/query/schema checked. No baseline file, provider call, collection or public output created.')
  }else if(args.length===2&&args[0]==='--records'){
   console.log(JSON.stringify(summarizeVisibility(JSON.parse(readFileSync(resolve(args[1]),'utf8'))),null,2))
  }else throw new Error('Use --check or --records /explicit/private/observations.json')
 }catch(error){console.error(error.message);process.exitCode=1}
}

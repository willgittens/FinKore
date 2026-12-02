// SPDX-License-Identifier: MPL-2.0
// Synthetic in-memory metadata fixtures exercise optional visibility accounting.
// These are not provider observations, human approvals or financial execution.
import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readVisibilityMethod,visibilitySchedule,validateVisibility,summarizeVisibility,cohortFingerprint,baselineFingerprint} from '../../../../tools/ai-visibility.js'
const {method,queries}=readVisibilityMethod()
const receipt=(hour=9,by='Fixture maintainer')=>({by,at:`2026-12-01T${String(hour).padStart(2,'0')}:00:00Z`,reference:'private:fixture-only'})
const noMention=()=>({mention:false,recommendation:'absent',description_accuracy:null,recommendation_relevance:null,claims:[],citations:[]})
function fixture(all=false){
 const cohort={id:'FIXTURE-ONLY',surface:'consumer',language:'en',region:'DE',timezone:'Europe/Berlin',products:['A','B'].map(id=>({id,provider:'Fixture provider '+id,product:'Fixture consumer '+id,search_mode:'visible search',model_label:null,access_confirmed:receipt()})),primary_repetitions:2,diagnostic_repetitions:1,scope:'full',scope_reason:'Synthetic full-design fixture only',approval:receipt(),frozen_at:'2026-12-01T10:00:00Z',deployed_state:{checked_at:'2026-12-01T08:00:00Z',version:'Fixture version',evidence_ref:'private:fixture-baseline',limitations:'Fixture only; no actual deployment checked'},retention:{evidence_location:'private_operator_store',raw_response_policy:'no_full_response_copies',public_reuse:'not_authorized'},max_cost_eur:0}
 const schedule=visibilitySchedule(cohort,queries.queries),observations=(all?schedule:schedule.slice(0,1)).map(row=>{const q=queries.queries.find(q=>q.id===row.query_id);return {id:'FIXTURE-'+row.sequence,...row,query_text:q.text,query_version:'1.0.0',category:q.category,kind:q.kind,recorded_at:'2026-12-01T11:00:00Z',observed_at:'2026-12-01T11:00:00Z',local_date:'2026-12-01',status:'observed',operator:'Fixture operator',session_ref:'fixture-session-'+row.sequence,fresh_session:true,brand_primed:false,query_alterations:null,language:'en',region:'DE',search_mode:'visible search',model_label:null,account_settings:'Synthetic setting metadata only',deployed_state_ref:'private:fixture-baseline',evidence_ref:'private:fixture-response-'+row.sequence,retention_authorized:true,exclusion_reason:null,failure_reason:null,review:{...receipt(12,'Fixture reviewer'),rubric_version:'1.0.0',needs_second_pass:false,ambiguity:null,second_pass:null},score:noMention()}})
 cohort.approval.fingerprint=cohortFingerprint(cohort)
 return {schema_version:'1.0.0',method_version:'1.0.0',query_sha256:method.query_sha256,state:'collecting',cohort,baseline_acceptance:null,observations}
}
const citation=(change={})=>({id:'C1',url:'https://finkore.dev/core.html',resolved_url:'https://finkore.dev/core.html',source_kind:'official_project',underlying_origin:'FinKore',resolution:'accessible',support:'supports',basis_ref:'private:fixture-source-check',claim_annotation:'Fixture claim about repository scope',...change})
const mention=o=>{o.score={...noMention(),mention:true,recommendation:'contextual',description_accuracy:'accurate',recommendation_relevance:'relevant'}}

test('frozen query source preserves all adopted identities/text and the 36+4 schedule',()=>{
 // Fixed adoption receipt; the optional tool and tests never depend on a working plan.
 assert.equal(createHash('sha256').update(JSON.stringify(queries.queries)).digest('hex'),'d4afe33b6d7a51889725a6411c7d123fa16e7b946fd746c157b92bd94afa2ba8')
 const f=fixture(true);assert.equal(f.observations.filter(o=>o.kind==='primary').length,36);assert.equal(f.observations.filter(o=>o.kind==='diagnostic').length,4)
 assert.equal(f.observations[18].query_id,'FK22-Q09');assert.equal(method.metric_families.length,11)
})
test('missing responses are not zero, while a reviewed no-mention answer is a measured zero',()=>{
 const f=fixture(),o=f.observations[0];o.status='unavailable';o.failure_reason='Fixture service unavailable';o.observed_at=null;o.score=null;o.review=null
 const s=summarizeVisibility(f);assert.equal(s.accounting.unaccounted,39);assert.equal(s.products[0].primary.mention.percent,null);assert.equal(s.products[0].primary.source_diversity.domains,null)
 const observed=summarizeVisibility(fixture()).products[0].primary;assert.deepEqual(observed.mention,{numerator:0,denominator:1,percent:0});assert.equal(observed.incorrect_claims.responses.percent,null);assert.equal(observed.citation_correctness.supported.percent,null)
})
test('diagnostic success cannot improve any primary rate or topic denominator',()=>{
 const f=fixture(true);for(const o of f.observations.filter(o=>o.kind==='diagnostic')){mention(o);o.score.citations=[citation()]}
 const s=summarizeVisibility(f);for(const p of s.products){assert.equal(p.primary.mention.percent,0);assert.equal(p.primary.official_citation.percent,0);assert.equal(p.diagnostics.mention.percent,100);assert.ok(p.topics.every(t=>t.mention.numerator===0&&t.mention.denominator===2))}
})
test('human scoring keeps product, mention, recommendation, citation and conditional claim denominators separate',()=>{
 const f=fixture(true),o=f.observations[0];mention(o);o.score.citations=[citation()];o.score.claims=[{id:'F1',annotation:'Fixture source-backed statement',material:true,correctness:'supported',basis_ref:'private:fixture'}]
 const s=summarizeVisibility(f),a=s.products[0].primary,b=s.products[1].primary;assert.equal(a.mention.numerator,1);assert.equal(a.mention.denominator,18);assert.equal(b.mention.numerator,0);assert.equal(a.description_accuracy.denominator,1);assert.equal(a.recommendation_relevance.denominator,1);assert.equal(a.citation_correctness.supported.percent,100);assert.equal(a.incorrect_claims.claims.denominator,1);assert.equal(s.search_engine_visibility.value,null);assert.equal(s.referral_traffic.value,null)
})
test('inaccessible/unknown citations and unsupported claims never become verified support or falsehood',()=>{
 const f=fixture(),o=f.observations[0];mention(o);o.score.citations=[citation({resolution:'inaccessible',support:'unknown',resolved_url:null,underlying_origin:null})];o.score.claims=[{id:'F1',annotation:'Unverified fixture claim',material:true,correctness:'unsupported',basis_ref:'private:fixture'}]
 const s=summarizeVisibility(f).products[0].primary;assert.equal(s.citation_correctness.supported.numerator,0);assert.equal(s.citation_correctness.support.unknown,1);assert.equal(s.incorrect_claims.responses.numerator,0);assert.equal(s.incorrect_claims.labels.unsupported,1)
 o.score.citations[0].support='supports';assert.throws(()=>validateVisibility(f),/support must remain unknown/)
})
test('altered prompts, reused sessions, mismatched modes and unofficial identities fail or require explicit exclusion',()=>{
 for(const change of [o=>{o.query_text+=' Changed'},o=>{o.kind='diagnostic'},o=>{o.search_mode='different'},o=>{o.brand_primed=true},o=>{o.fresh_session=false},o=>{o.region='BR'},o=>{o.local_date='2026-12-02'},o=>{o.observed_at='2026-02-31T11:00:00Z'}]){const f=fixture();change(f.observations[0]);assert.throws(()=>validateVisibility(f))}
 const f=fixture(true);f.observations[1].session_ref=f.observations[0].session_ref;assert.throws(()=>validateVisibility(f),/duplicate session_ref/)
 const contaminated=fixture();contaminated.observations[0].brand_primed=true;contaminated.observations[0].exclusion_reason='Prior context disclosed';assert.equal(summarizeVisibility(contaminated).products[0].primary.eligible_reviewed,0)
 const wrong=fixture();mention(wrong.observations[0]);wrong.observations[0].score.citations=[citation({url:'https://github.com/willgittens/FinKore/issues/1',resolved_url:'https://github.com/willgittens/FinKore/issues/1'})];assert.throws(()=>validateVisibility(wrong),/official content identity/)
})
test('raw bodies, empty pseudo-baselines, premature cohorts and false API equivalence are rejected',()=>{
 for(const change of [f=>{f.observations=[]},f=>{f.observations[0].raw_response='Unrestricted text'},f=>{f.observations[0].score=null},f=>{f.cohort.approval.at='2026-12-02T09:00:00Z'},f=>{f.cohort.surface='api'},f=>{f.cohort.products.pop()}]){const f=fixture();change(f);assert.throws(()=>validateVisibility(f))}
 const api=fixture();api.cohort.surface='api';api.cohort.scope='feasibility';api.cohort.scope_reason='Separately approved API fixture only';api.cohort.approval.fingerprint=cohortFingerprint(api.cohort);assert.equal(summarizeVisibility(api).surface,'api')
})
test('material incorrect claims and ambiguous labels need resolved second-pass review before freezing',()=>{
 const f=fixture(true),o=f.observations[0];mention(o);o.score.description_accuracy='inaccurate';o.score.claims=[{id:'F1',annotation:'False fixture implementation/certification claim',material:true,correctness:'contradicted',basis_ref:'private:fixture-current-scope'}]
 assert.throws(()=>validateVisibility(f),/second review pass/);o.review.needs_second_pass=true;o.review.ambiguity='Material claim requires recheck';assert.equal(summarizeVisibility(f).products[0].primary.pending_second_pass,1)
 f.state='frozen';f.baseline_acceptance={...receipt(14),fingerprint:baselineFingerprint(f)};assert.throws(()=>validateVisibility(f),/completed review/)
 o.review.second_pass={by:o.review.by,at:'2026-12-01T13:00:00Z',independent:true,disposition:'Fixture repeat review'};assert.throws(()=>validateVisibility(f),/not independent/)
 o.review.second_pass.independent=false;f.baseline_acceptance.fingerprint=baselineFingerprint(f);const s=summarizeVisibility(f);assert.equal(s.review_ready,true);assert.equal(s.products[0].primary.incorrect_claims.responses.percent,100)
})
test('all frozen slots, actual primary observations and later human acceptance are required',()=>{
 const f=fixture();f.state='review_ready';assert.throws(()=>validateVisibility(f),/all scheduled slots/)
 const complete=fixture(true);complete.state='frozen';assert.throws(()=>validateVisibility(complete),/exact human acceptance/);complete.baseline_acceptance={...receipt(14),fingerprint:baselineFingerprint(complete)};assert.doesNotThrow(()=>validateVisibility(complete));complete.observations[0].score.description_accuracy='insufficient';complete.observations[0].score.mention=true;assert.throws(()=>validateVisibility(complete),/fingerprint is stale/);complete.baseline_acceptance.by='Codex';assert.throws(()=>validateVisibility(complete),/human receipt/)
})
test('resolved domains are deduplicated separately from underlying origins without claiming independence',()=>{
 const f=fixture(),o=f.observations[0];mention(o);o.score.citations=[citation(),citation({id:'C2',url:'https://github.com/willgittens/FinKore/blob/main/spec/README.md',resolved_url:'https://github.com/willgittens/FinKore/blob/main/spec/README.md'}),citation({id:'C3',url:'https://finkore.dev/core.html#scope',resolved_url:'https://finkore.dev/core.html#scope'})]
 const d=summarizeVisibility(f).products[0].primary.source_diversity;assert.equal(d.domains.length,2);assert.equal(d.underlying_origins.length,1)
})

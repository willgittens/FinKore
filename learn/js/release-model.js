// SPDX-License-Identifier: MPL-2.0
import { ai } from './release-edition.js'

// Reading aids keyed to canonical headings. The Markdown reader owns the records,
// order, dates and complete bodies, including entries without editorial material.
const readings = {
  'finkore-224-more-focused-evidence': ['Research','Evidence','A closer look at|the evidence.','Questions now lead to rules and evidence.','The note links the research workflow. Human review of the rounding pilot remains open.','Which findings have independent support?','investigate'],
  'finkore-220-2026-12-08': ['Editorial','Discovery','A new route to|the same Core.','The website and technical discovery changed.','The note compares the Core trees across tags. The release page has no body.','Which project changes are visible to readers?','postings'],
  'finkore-core-210-2026-11-30': ['Editorial','Research','How research|reaches readers.','The release scope adds local search and an editorial workflow.','The entry records authorization. Publication and deployment are separate steps.','Which sources have permission to appear?','interview'],
  'finkore-core-205-2026-11-24': ['Research','Cases','More cases for|existing rules.','The patch adds 51 Money cases.','The note identifies the manifest scope. Further validation remains separate.','Does your suite include the additional cases?','research'],
  'finkore-core-204-2026-11-18': ['Research','Links','Where evidence|meets a rule.','Experts connects research and practitioner accounts to rules.','The links carry scope limits. Specialist review is separate.','Which source supports the rule you use?'],
  'finkore-core-203-2026-11-09': ['Core','Checks','Checking the|references.','Maintenance checks cover paths and operation references.','A regression covers selectors without current facts. Guard evidence remains partial.','Who supplies the guard declarations?'],
  'finkore-core-202-2026-10-04': ['Core','History','What survives|rejection?','Approval cases preserve committed Decision identities.','The note identifies rejected record and withdrawal cases.','Which identities should a rejected request preserve?'],
  'finkore-core-201-2026-10-04': ['Core','Approval','One context,|several requirements.','The patch clarifies the Approval history boundary.','The note describes the shared context and subject.','How do you distinguish Requirement identities?'],
  'finkore-core-20-2026-10-04': ['Core','Contract','A new boundary|for identities.','This major release changes Approval identities and rejection precedence.','The note explicitly identifies incompatibility. Local effects need review.','Which stored identities need investigation?'],
  'finkore-core-11-2026-10-03': ['Core','Division','Making division|explicit.','The release adds rounded Money division and Entity validation.','The note also describes failure observations.','What happens when the operation fails?'],
  'finkore-core-10-2026-10-03': ['Core','Baseline','A stable|starting point.','The first stable baseline covers five domains.','The entry inventories requirements, vectors and operations.','Which domains does your system use?'],
  'finkore-core-097-release-candidate': ['Candidates','Quorum','What counts as|quorum evidence?','The candidate corrects Approval composition and history validation.','The note discusses explicit quorum evidence and changes to accepted inputs.','Which prior inputs are now unsupported?','investigate'],
  'finkore-core-096-release-candidate': ['Candidates','Context','What belongs|in the context?','The candidate revisits Approval context and lifecycle history.','The record also discusses native Money and Workflow construction.','Can you trace a decision through its history?','postings'],
  'finkore-core-095-release-candidate': ['Candidates','Money','Preserving|an exact amount.','The candidate corrects Money serialization and portable failures.','The record covers Workflow preconditions and Approval history too.','Which boundary cases expose a loss of precision?','research'],
  'finkore-core-094-release-candidate': ['Candidates','History','When histories|disagree.','The candidate addresses lifecycle preservation and Entity history.','The entry names two Entity evolution requirements.','What makes an evolution history contradictory?','investigate'],
  'finkore-core-093-release-candidate': ['Candidates','Import','What survives|an import?','The candidate corrects Entity imports and Audit comparisons.','The historical note distinguishes markers from production encodings.','Which representation does the implementation own?','postings'],
  'finkore-core-092-release-candidate': ['Candidates','Precision','Whose precision|applies?','The historical Python corrections address dependence on the caller’s decimal context.','The note lists subtraction, negation and allocation.','Can changing context alter your result?','research'],
  'finkore-core-091-release-candidate': ['Candidates','Time','Comparing|timestamps.','The candidate defines a portable timestamp profile.','The entry specifies exact comparison at nanosecond precision.','Where could an integration lose precision?','investigate'],
  'finkore-core-09-release-candidate': ['Candidates','Freeze','What did the|freeze cover?','The candidate freezes a baseline for five domains.','The entry lists narrow grounds for corrections before 1.0.','Which identifiers were covered?','research'],
  'finkore-core-08': ['Core','Scope','Five domains,|one baseline.','Core brings Money, Workflow, Audit, Approvals and Financial Entities together.','The entry identifies compatibility and conformance boundaries.','What was the scope of a conformance claim?','postings'],
  unreleased: ['Draft','Draft','FinKore 3.0|for readers.','The website connects investigations, reviews and financial rules. Core 2.1.0 remains stable.','Scope and publication can still change.','Which changes will appear in a finalized note?','journal']
}
const plain = html => html.replace(/<[^>]+>/g,' ').replaceAll('&lt;','<').replaceAll('&gt;','>')
  .replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&amp;','&').replace(/\s+/g,' ').trim()

export function releaseCatalog(html) {
  const records=[]
  for(const [,id,heading,body] of html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>([\s\S]*?)(?=<h2 id="|$)/g)){
    const name=plain(heading), text=plain(body)
    const draft=/\b(draft|unreleased)\b/i.test(name)
    const version=name.match(/\b\d+(?:\.\d+)+(?:-[a-z\d.-]+)?/i)?.[0]??name
    const candidate=/release candidate|\brc\b|-(rc|alpha|beta|pre)/i.test(name)
    const status=draft?'Draft':candidate?'Release candidate':/\bCore\b/.test(name)?'Core':'Project'
    const date=name.match(/\b\d{4}-\d\d-\d\d\b/)?.[0] ??
      text.match(/published on GitHub.*? at (\d{4}-\d\d-\d\d)T/)?.[1] ?? ''
    const label=(draft&&version!==name?'Draft ':'')+version+(candidate&&!version.includes('-')?' RC':'')
    const excerpt=plain(body.match(/<(?:p|li)>([\s\S]*?)<\/(?:p|li)>/)?.[1]??body)
    const [topic,short,headline,change,evidence,question,art='research']=readings[id]??[
      draft?'Draft':candidate?'Candidates':status,candidate?'Candidate':status,name,excerpt||'No description recorded.',
      draft?'Historical draft only.':'See the original entry for scope. Current execution remains unverified.',
      'Which claims still apply to your system?',draft?'journal':'research']
    records.push({id,name,version,label,status,draft,date,topic,short,headline,change,evidence,question,art,
      text,body,source:'https://finkore.dev/releases.html#'+id})
  }
  return records
}

export const roles=ai.roles
export const profiles=[
  ['Does this affect','my code?','Two splits add up to €10.00. Only one gives the extra cent to the first recipient. What should you test?','trays','Compare the relevant specification and run a discriminating case.'],
  ['Can I trace','the claim?','An interpretation can sound like an observation. Which source would you keep?','edit','Record the source revision, its limits and who verified the result.'],
  ['What changes','for customers?','A clearer explanation can change a customer’s expectations. Who owns the decision?','scales','Confirm the visible outcome and assign an owner to each open decision.']
]
export const newFilters=()=>({query:'',topic:0,onlyRange:false,onlySaved:false,oldest:false,limit:4})
export function newReader(records){
  const editions=records.filter(n=>!n.draft).reverse(),to=editions.length-1
  const topics=['All',...new Set(editions.map(n=>n.topic).reverse())]
  if(records.some(n=>n.draft))topics.push('Draft')
  return {records,editions,topics,...newFilters(),from:Math.max(0,to-2),to,reading:to,focus:editions[to]??records[0],
    perspective:0,role:0,mode:1,saved:new Set(),marked:new Set(),amount:0,priority:0,
    question:'',language:0,audience:1,depth:1,edits:new Map()}
}
export const validRange=(s,a,b)=>Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&a<b&&b<s.editions.length
export function setRange(s,from,to){
  if(!validRange(s,from,to))return false
  Object.assign(s,{from,to,reading:to,focus:s.editions[to]})
  return true
}
export function selected(s,scope){
  if(scope===0)return s.records.includes(s.focus)&&s.focus?[s.focus]:[]
  if(scope===3)return s.editions.filter(n=>s.saved.has(n.id))
  if(!validRange(s,s.from,s.to))return []
  if(scope===1)return [s.editions[s.from],s.editions[s.to]]
  if(scope===2)return s.editions.slice(s.from,s.to+1)
  return []
}
export const pair=s=>selected(s,1).map(n=>n.label).join(' → ')
export const dateOf=n=>n.date?new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',dateStyle:'medium'}).format(new Date(n.date)):'Date unavailable'
export function filtered(s){
  const q=s.query.trim().toLowerCase(),range=selected(s,2)
  const rows=s.records.filter(n=>(!s.topic||s.topics[s.topic]===n.topic)&&(!s.onlyRange||range.includes(n))&&
    (!s.onlySaved||s.saved.has(n.id))&&[n.label,n.name,n.date,dateOf(n),n.text,n.topic,n.headline,n.change].join(' ').toLowerCase().includes(q))
  return s.oldest?rows.reverse():rows
}
const checks={
  Evidence:['Check the requirement behind a finding.','Follow a claim to its pinned source.','Ask which findings affect a customer decision.'],
  Discovery:['Compare the Core trees across the cited tags.','Record the tag and the limits of its release page.','Review changes to the reader journey.'],
  Research:['Check which contract version your tests use.','Distinguish approval from publication.','Confirm which sources can be shared.'],
  Cases:['Locate the added Money cases in the manifest.','Trace the cases to existing requirements.','Identify the scenarios your customers use.'],
  Draft:['Look for a finalized contract reference.','Flag the missing publication decision.','Keep draft material out of customer commitments.']
}
export function nextStep(n,role){
  if(checks[n.short])return checks[n.short][role]
  const subject=n.label
  return ['Check a contract case against the scope of '+subject+'.',
    'Record a source and any missing date for '+subject+'.',
    'Identify a user-visible effect of '+subject+' or record the uncertainty.'][role]
}
export const limit='Check the versioned specification and acceptance cases before inferring compatibility or a migration. Project editions and Core versions have distinct scopes.'
export function checklist(s){
  const range=selected(s,2)
  if(!range.length||!profiles[s.role])return []
  const key=[range[0].id,range.at(-1).id,roles[s.role]].join('/')+'/'
  return [...range.map(n=>[n.id,n.label+' · '+nextStep(n,s.role)]),['verify',profiles[s.role][4]]]
    .map(([id,text])=>({key:key+id,text,checked:s.marked.has(key+id)}))
}
export function reviewText(s){
  return ['Reader checklist (self-reported, unverified)',roles[s.role]+' / '+pair(s),
    ...checklist(s).map(c=>(c.checked?'[x] ':'[ ] ')+c.text)].join('\n')
}
export const sums=[1000,1001,999]
export const euros=n=>'€'+Math.floor(n/100)+'.'+String(n%100).padStart(2,'0')
// Fictional test-design exercise, independent of every release and operation.
export function experiment(s){
  const n=sums[s.amount],r=n%3
  const split=reverse=>[0,1,2].map(i=>Math.floor(n/3)+Number((reverse?2-i:i)<r))
  return {n,r,a:split(s.priority),b:split(!s.priority),rule:'Give extra cents in '+(s.priority?'C, B, A':'A, B, C')+' order.',
    note:r?'Both totals match. Accounts A and C differ by one cent each. Check the recipient order.':'All three shares match. A divisible amount can hide a difference in priority.'}
}
export const fields=['Change','Evidence and limits','Next step','Open question']
export function matrixRows(s){
  return selected(s,s.mode+1).map(n=>({id:n.id,version:n.version,status:n.status,date:n.date,source:n.source,role:roles[s.role],
    Change:n.change,'Evidence and limits':n.evidence,'Next step':nextStep(n,s.role),'Open question':n.question}))
}
export function csv(rows){
  const cell=value=>'"'+String(value).replace(/^(?=\s*[=+@-]|[\t\r\n])/,"'").replaceAll('"','""')+'"'
  return [Object.keys(rows[0]),...rows.map(row=>Object.values(row))].map(row=>row.map(cell).join(',')).join('\r\n')
}
export function brief(s,review){
  const notes=selected(s,2).map(n=>[n.name,dateOf(n),n.change,n.evidence,n.question,n.source].join('\n'))
  return ['FinKore / '+pair(s),limit,...notes,review?reviewText(s):''].filter(Boolean).join('\n\n')
}

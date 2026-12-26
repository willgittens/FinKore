// SPDX-License-Identifier: MPL-2.0
// Editorial paths. Each exercise is a policy illustration keyed to a reader and a CoreDoc rule.
export const paths={
  'CORE-001.1':{spec:'money/representation',req:'MONEY-REPRESENTATION-001',question:'What can an amount alone tell me?',
    situation:'A ledger export shows 100 without a currency.',
    why:'Keep the currency with the amount. USD 100 and EUR 100 describe different balances.',
    next:'Can a missing currency be recovered from an account record?',title:'Keep the unit.',
    answer:'Export 100 with its currency',other:'Merge both balances as 200',
    art:['home/transfer', 'specifications/record']},
  'CORE-001.2':{spec:'money/rounding',req:'MONEY-ROUNDING-001',question:'Who chose the last digit?',
    situation:'USD 1.005 must be displayed at two decimal places.',
    why:'Half-even yields 1.00. Half-up yields 1.01. Record the chosen policy and the point where it applies.',
    next:'Who chooses the rounding mode?',title:'Name the rounding mode.',
    answer:'Record 1.00 under half-even',other:'Record 1.01 under half-even',
    art:['article-index/register', 'article-index/ledger']},
  'CORE-001.3':{spec:'money/currency',req:'MONEY-CURRENCY-004',question:'Which totals may I compare?',
    situation:'The basket contains USD 10 and EUR 10.',
    why:'Keep the subtotals separate until an explicit conversion is defined.',
    next:'What conversion rate and date would be needed?',title:'Separate the currencies.',
    answer:'Show USD 10 and EUR 10',other:'Show USD 20',
    art:['article-index/scales', 'home/transfer']},
  'CORE-001.4':{spec:'money/allocation',req:'MONEY-ALLOCATION-010',question:'Who receives each cent and does the total survive?',
    why:'Work in cents. Round each share down, then assign the remaining cents in the declared order. Keep all three positions.'},
  'CORE-002.1':{spec:'workflow/transitions',req:'WORKFLOW-TRANSITION-001',question:'Can a submitted object go back?',
    situation:'A draft invoice receives a payment command.',
    why:'Look up the allowed transition from draft. In this example, only approved invoices can be paid.',
    next:'Can a terminal state be reopened?',title:'Check the transition.',
    answer:'Reject payment from draft',other:'Pay directly from draft',
    art:['specifications/manuals', 'core/invoice']},
  'CORE-002.2':{spec:'workflow/guards',req:'WORKFLOW-GUARD-002',question:'What exactly was checked?',
    situation:'An expense submission lacks its cost center.',
    why:'Evaluate the required facts before changing the expense. Keep the draft intact during validation.',
    next:'What if another required field is missing?',title:'Validate first.',
    answer:'Keep the draft unchanged',other:'Apply a fee during validation',
    art:['evidence/transfer', 'specifications/record']},
  'CORE-002.3':{spec:'workflow/transitions',req:'WORKFLOW-TRANSITION-007',question:'What will be there after rejection?',
    situation:'Submission fails after a fee is calculated.',
    why:'Reopen the draft and check that the fee has not been posted. Inspect financial effects separately from operational logs.',
    next:'What did the rejection leave behind?',title:'Reject the whole change.',
    answer:'Keep the draft fee-free',other:'Leave the new fee posted',
    art:['specifications/operator', 'core/workflow']},
  'CORE-002.4':{spec:'entities/mutability',req:'ENTITY-MUTABILITY-001',question:'Which edits remain possible after finalization?',
    situation:'A clerk edits the total of an approved claim.',
    why:'Consult the field permissions for the approved state. This example locks the amount but allows a reference note.',
    next:'Which fields can change without reopening the claim?',title:'Check field permissions.',
    answer:'Allow a note, lock the total',other:'Allow every field to change',
    art:['specifications/reviewer', 'coredoc/documents']},
  'CORE-003.1':{spec:'audit/events',req:'AUDIT-EVENT-001',question:'Can I tell what happened and to what?',
    situation:'A payment was released at 09:00.',
    why:'Preserve enough event details to identify the action, its subject and the actor who released it.',
    next:'Could an automated process be the actor?',title:'Preserve event details.',
    answer:'Retain the action, subject and actor',other:'Store the release time alone',
    art:['specifications/auditor', 'article-index/ledger']},
  'CORE-003.2':{spec:'audit/append-only',req:'AUDIT-APPEND-001',question:'Can a later row replace an earlier event?',
    situation:'An approved €1,200 invoice is revised to €1,250.',
    why:'Keep the original €1,200 record. Append the revision so a reviewer can reconstruct both amounts.',
    next:'What would disappear if the original event were overwritten?',title:'Append the revision.',
    answer:'Keep both versions',other:'Replace the €1,200 entry',
    art:['specifications/record', 'specifications/auditor']},
  'CORE-003.3':{spec:'audit/relationships',req:'AUDIT-RELATIONSHIP-001',question:'What identifies the correction?',
    situation:'A booking is corrected the next morning.',
    why:'Keep the original entry and link the correction to it. A reviewer should be able to follow the change.',
    next:'Can a correction be corrected?',title:'Connect corrections.',
    answer:'Link the two entries',other:'Delete the earlier booking',
    art:['core/workflow', 'coredoc/documents']},
  'CORE-003.4':{spec:'audit/redaction',req:'AUDIT-REDACTION-006',question:'Can I tell that an omission was intentional?',
    situation:'An authorized reviewer removes a private field.',
    why:'Preserve evidence that a redaction occurred without exposing the removed content.',
    next:'How does an intentional removal differ from an empty field?',title:'Preserve the removal.',
    answer:'Record the redaction event',other:'Leave an unexplained blank',
    art:['evidence/transfer', 'specifications/record']},
  'CORE-004.1':{spec:'approvals/requirements',req:'APPROVAL-REQUIREMENT-003',question:'Who may make which decision?',
    situation:'A team lead reviews an invoice.',
    why:'Identify the invoice version, the eligible approver and the outcome required by this policy.',
    next:'What happens when the reviewer has no authority?',title:'Identify the reviewer.',
    answer:'Check eligibility for this version',other:'Accept any signature',
    art:['specifications/reviewer', 'core/invoice']},
  'CORE-004.2':{spec:'approvals/conditions',req:'APPROVAL-CONDITION-006',question:'Can a blank field waive review?',
    situation:'A threshold depends on an amount that is missing.',
    why:'Treat the condition as unresolved. A missing amount cannot establish an exemption.',
    next:'What is the difference between zero and missing?',title:'Keep the check open.',
    answer:'Wait for the missing amount',other:'Assume zero and skip review',
    art:['article-index/register', 'specifications/reviewer']},
  'CORE-004.3':{spec:'approvals/decisions',req:'APPROVAL-DECISION-002',question:'Does the old approval cover this change?',
    situation:'Ana approves €1,200. The invoice is then revised to €1,250.',
    why:'Keep Ana’s decision attached to the €1,200 version. Our example policy requires a new decision when the amount changes.',
    next:'Which version did Ana approve?',title:'Bind the decision.',
    answer:'Request a new decision',other:'Reuse the €1,200 decision',
    art:['specifications/reviewer', 'core/invoice']},
  'CORE-004.4':{spec:'approvals/chains',req:'APPROVAL-CHAIN-005',question:'When have all applicable reviews finished?',
    situation:'Two reviewers are required. Only Ana has approved.',
    why:'Under this two-person policy the chain remains incomplete until the other required decision arrives.',
    next:'What if a reviewer withdraws a decision?',title:'Count the decisions.',
    answer:'Wait for the second approval',other:'Mark the chain complete',
    art:['core/invoice', 'coredoc/documents']},
  'CORE-005.1':{spec:'entities/identity',req:'ENTITY-IDENTITY-001',question:'What survives a rename or move?',
    situation:'An invoice keeps its number after a correction.',
    why:'Follow the same financial subject across its revisions. Distinguish the invoice identifier from the version reviewed.',
    next:'Could two invoices share a human-readable reference?',title:'Track one subject.',
    answer:'Keep identity and distinguish versions',other:'Use the version as a new identity',
    art:['coredoc/documents', 'specifications/record']},
  'CORE-005.2':{spec:'approvals/conditions',req:'APPROVAL-CONDITION-003',question:'Are blank and zero the same?',
    situation:'A review threshold changes from €1,200 to €1,250.',
    why:'Record which condition applied at each evaluation so that the two decisions can be distinguished.',
    next:'Which condition would a replay use?',title:'Keep both conditions.',
    answer:'Retain the threshold used each time',other:'Apply today’s threshold to both',
    art:['article-index/ledger', 'specifications/auditor']},
  'CORE-005.3':{spec:'money/allocation',req:'MONEY-ALLOCATION-012',question:'Why might replay give a different result?',
    situation:'Two reviewers replay the same allocation.',
    why:'Keep the amount, weights, order, scale and policy fixed. Compare the resulting ordered amounts.',
    next:'What if the recipients change order?',title:'Hold inputs fixed.',
    answer:'Preserve order in both runs',other:'Reorder the second run',
    art:['core/workflow', 'article-index/envelopes']},
}

export const domains={money:'Money',workflow:'Workflow',audit:'Audit',approvals:'Approvals',entities:'Financial Entities',shared:'Shared references'}
export const starts={money:'CORE-001.4',workflow:'CORE-002.1',audit:'CORE-003.2',approvals:'CORE-004.3',entities:'CORE-005.1'}
export const allocation='money/allocation'
export const rounding='money/rounding'
export const pairs=[
  {name:'Allocation × Rounding',ids:[allocation,rounding],title:['One payment.','Two decisions.'],
    story:'Choosing the precision and distributing the money are different decisions. Which one explains the result on your screen?',
    questions:['Who gets the remainder?','Who chooses the precision?'],ask:'Does a rounding mode tell us who should be paid?'},
  {name:'Approvals × Audit',ids:['approvals/decisions','audit/append-only'],title:['One invoice.','Two questions.'],
    story:'Ana approved €1,200. The invoice now says €1,250. Which decision is still on record, and can it authorize payment?',
    questions:['Which amount did Ana approve?','Can we reconstruct the change?'],ask:'Which record links Ana to the original amount?'},
  {name:'Workflow × Audit',ids:['workflow/transitions','audit/events'],rules:['CORE-002.3','CORE-003.1'],title:['One rejection.','Two records.'],
    story:'Submission failed. A reviewer sees a log entry. Was a fee posted?',
    questions:['What must remain unchanged?','What may still be recorded?'],ask:'How would we distinguish financial effects from an operational log?'},
  {name:'Identity × Mutability',ids:['entities/identity','entities/mutability'],title:['One subject.','Which changes?'],
    story:'A clerk edits a claim. Its identity persists. Does that make every field editable?',
    questions:['Which subject survives?','What can still change?'],ask:'Which edits preserve identity and respect field permissions in this state?'}
]
export const coreHref=id=>'coredoc.html#'+id.toLowerCase().replace('.','-')
export const github='https://github.com/willgittens/FinKore/blob/main/'
export const defaultPeer=id=>pairs.find(p=>p.ids.includes(id))?.ids.find(k=>k!==id)??allocation
export function prepare(model) {
  const {specs,rules,requirements,vectors}=model
  for(const s of Object.values(specs)) {
    s.group=s.id.includes('/')?s.id.split('/')[0]:'shared'
    s.domain=domains[s.group]
    s.name=s.label.replace(/^(Money|Entity|Audit|Approval|Workflow) /,'')||s.label
    s.paths=[]
    s.cases=[]
  }
  for(const [id,path] of Object.entries(paths)) {
    const s=specs[path.spec]
    if(!s?.rules.includes(id)||requirements[path.req]?.spec!==s.id) throw Error('Unresolved editorial reference '+id+' / '+path.req)
    s.paths.push(id)
  }
  for(const [id,v] of Object.entries(vectors)) {
    for(const key of new Set([v.spec,...v.requirements.map(k=>requirements[k].spec)])) specs[key].cases.push(id)
  }
  return (key,rule,req)=>{
    const s=specs[key]
    const focus=s.rules.includes(rule)?rule:s.paths[0]??s.rules[0]
    const guide=s.paths.includes(focus)?paths[focus]:null
    return {...s,focus,principle:rules[focus],guide,req:s.requirements.includes(req)?req:guide?.req,
      question:guide?.question??'What does '+s.label+' cover?',why:guide?.why??s.invariant??s.purpose??s.description}
  }
}
export function lookup(model,labs,input) {
  const term=input.trim().toLowerCase()
  const results=[]
  const match=(...values)=>values.join(' ').toLowerCase().includes(term)
  for(const s of Object.values(model.specs)) {
    if(match(s.domain,s.label,s.id,s.description,s.purpose,s.invariant,...(s.terms??[]),...s.paths.map(id=>paths[id].question),s.id===allocation?'who gets the last cent? last penny share split remainder':''))
      results.push({key:s.id,label:s.label})
    if(!term) continue
    for(const rule of s.rules) if(match(rule,model.rules[rule].title)) results.push({key:s.id,rule,label:rule+' · '+s.label})
    for(const req of s.requirements) if(match(req,model.requirements[req].statement)) results.push({key:s.id,req,label:req})
  }
  if(term) {
    for(const lab of labs) if(match(lab.id,lab.label,lab.title)) results.push({key:allocation,caseId:lab.id,label:lab.id})
    for(const [id,v] of Object.entries(model.vectors)) {
      if(match(id,v.operation)&&!labs.some(l=>l.id===id&&results.some(r=>r.caseId===id)))
        results.push({key:v.spec,caseId:id,label:id+' · '+v.operation})
    }
  }
  return results.sort((a,b)=>Number(b.label.toLowerCase().startsWith(term))-Number(a.label.toLowerCase().startsWith(term)))
}

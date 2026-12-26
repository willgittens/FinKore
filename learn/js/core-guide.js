// SPDX-License-Identifier: MPL-2.0
// Editorial reading paths. The proposed checks are examples for the invoice, separate from published vectors.
export const chapters=['Principle','Example policy','Acceptance case','Your run']
export const domains=[
  {
    name:'Money',question:'Which amount was approved?',art:'postings',control:'revised',title:'Change the amount',
    actions:['Add €50','Undo €50 change'],
    copy:['A monetary amount needs its currency. Keep the exact value and the currency together.',
      'An extra €50 creates a new invoice version. The first decision keeps its original euro amount.',
      'Proposed test — change the amount between clicks. Expect the first decision to show €1,200 and the second €1,250.'],
    prompt:'Which amounts and currencies are involved? Where should value be conserved?',
    links:['001-1','money-representation','money-representation-001','money/representation']
  },
  {
    name:'Workflow',question:'Can it enter the payment queue?',art:'workflow',control:'tried',title:'Try the queue',
    actions:['Try to queue payment','Undo queue request'],
    copy:['A lifecycle change needs a declared transition from the current state. Its guards must pass.',
      'The queue accepts a request only after two different people approve the current version. Queueing moves no funds.',
      'Proposed test — ask to queue after two clicks by Ana. Expect a blocked request and an invoice still awaiting approval.'],
    prompt:'Which transitions are allowed, and what must be checked before each change?',
    links:['002-1','workflow-transitions','workflow-transition-001','workflow/transitions']
  },
  {
    name:'Audit',question:'Could you reconstruct the decision?',art:'ledger',control:'partial',title:'Check the record',
    actions:['Hide first approval','Restore first approval'],
    copy:['A committed event needs stable identity, type, subject and time. Preserve attribution when the actor is known.',
      'This simplified view shows the actor, action, version and amount. Hiding an entry changes what a reviewer can verify.',
      'Proposed test — hide the first decision. Expect a gap in the review history and the same queue outcome.'],
    prompt:'Which records are visible, which facts are inferred and which records are missing?',
    links:['003-1','audit-events','audit-event-001','audit/history']
  },
  {
    name:'Approvals',question:'Do two clicks count as two people?',art:'invoice',control:'ben',title:'Test both reviewers',
    actions:['Replace Ana with Ben','Replace Ben with Ana'],
    copy:['Check who decided and which facts the decision covers. A decision tied to an outdated relevant revision cannot satisfy the current requirement.',
      'Count two distinct eligible reviewers on the same version. Repeated actions by one person still identify a single reviewer.',
      'Proposed test — let Ana and Ben approve v1, then repeat with an edit between decisions. Expect only the first run to qualify.'],
    prompt:'Who is eligible to decide, and do the actors and relevant facts match the decision?',
    links:['004-3','approvals-validity','approval-validity-003','approvals/validity']
  },
  {
    name:'Financial Entities',question:'Is it still the same invoice?',art:'approval',control:'revised',title:'Follow the identity',
    actions:['Create v2','Undo v2'],
    copy:['A continuing financial subject keeps its stable identity throughout its lifecycle. Revisions track changes.',
      '42 identifies one invoice in this example. Lee’s change creates v2 of that same invoice.',
      'Proposed test — revise the amount once. Expect one invoice with two versions and the original decision linked to v1.'],
    prompt:'What identifies each subject, and which versions are relevant to the decision?',
    links:['005-1','entities-identity','entity-identity-001','entities/behavior']
  }
]
export function references(index) {
  const [chapter,page,id,vectors]=domains[index].links
  return ['coredoc.html#core-'+chapter,'spec-'+page+'.html#'+id,'https://github.com/willgittens/FinKore/blob/main/conformance/'+vectors+'.json']
}
export const scenes={invoice:'Invoice 42',split:'Split a bill',trace:'Trace €7',pair:'Runs A and B'}
export const goals=[
  ['Explain simply','Explain the steps in plain language and give one simple check.','How does it work?',0],
  ['Map the flow','Map the decisions, alternate paths, exceptions and a proposed recovery.','Where does the flow branch?',4],
  ['Design tests','Propose three portable tests with synthetic inputs and expected observations, including a negative case.','Which three tests would expose a mistake?',2],
  ['Find an exception','Change one assumption. Give a counterexample and a test that distinguishes it.','When would the reasoning fail?',2],
  ['Read CoreDoc','Separate the foundation in CoreDoc, the precise specification and what acceptance cases can check.','Where would we verify the rule?',3],
  ['Compare domains','Show what each domain can decide, what it needs from the others and which facts a reviewer would need to check.','How do the domains interact?',1],
  ['Challenge the policy','Give the strongest argument for the policy, a reasoned objection and an observation that would change your assessment. Do not force a defect or mistake missing evidence for a contradiction.','Which assumption should we challenge?',2],
  ['Apply to my system','Prepare a team review plan with synthetic data, responsibilities and observable checks.','What should our team check first?',3],
  ['Trace the evidence','Separate known events, visible records, inferences and unsupported claims.','What can a reviewer prove?',1],
  ['Compare runs','Contrast A and B. Identify differences and propose a controlled repeat changing one input.','Which difference matters most?',1],
  ['Review a retry','Examine an uncertain outcome, possible duplicate effects and reconciliation before repeating an action.','What should we verify before trying again?',3],
  ['Write a decision memo','Draft alternatives, trade-offs, a candidate policy, open questions and the evidence needed.','Which policy should we choose?',5]
]
export const angles=[
  ['Counterexample','Construct the smallest in-scope example that could undermine the policy.'],
  ['Boundary condition','Vary one premise at a time to locate the boundary where the conclusion stops holding.'],
  ['Alternative explanation','Find another interpretation consistent with the facts and a way to distinguish it.'],
  ['Missing evidence','Identify the record needed and explain how its absence limits the conclusion.'],
  ['Test that could falsify the policy','Propose a concrete test and an observable rejection condition that would falsify the policy.']
]
export const formats=['Short explanation','Comparison table','Given / When / Then','Review checklist','Mermaid flowchart','Decision memo']

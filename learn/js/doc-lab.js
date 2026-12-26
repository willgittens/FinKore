// SPDX-License-Identifier: MPL-2.0
// Local reading exercises. Compare a reader's answer with an explicit reference.
// These functions neither implement allocation nor run conformance operations.
const allocation='The ratio method takes whole units first, then assigns residual units to successive positions in declared order. This comes from MONEY-ALLOCATION-009 and -010. Conservation alone cannot choose the recipients.'
const money={principle:'CORE-001',rule:'CORE-001.4',currency:'USD',scale:2,policy:allocation,
  source:'Editorial exercise',spec:'spec-money-allocation.html#money-allocation-009'}
export const examples=[
  {...money,id:'cents',label:'Two cents',title:'Two cents, three recipients',amount:'0.02',weights:[2,1,2],people:['Ana','Ben','Cam'],
    expected:['0.01','0.01','0.00'],alternative:['0.02','0.00','0.00'],
    headline:['Two cents.','Three sellers.'],art:'sellers',detail:'envelopes',
    story:'At closing time, Ana, Ben and Cam share two cents in a 2:1:2 ratio. Why does Ben receive a cent while Cam, with twice the weight, receives nothing?',
    steps:[
      ['Calculate the shares','The weights add up to five. Ana and Cam are each due two fifths of the two cents. Ben is due one fifth. These are theoretical shares.',['0.8¢','0.4¢','0.8¢']],
      ['Keep whole cents','Each share is below one whole cent. Keeping only whole units leaves two cents to distribute.',['0¢','0¢','0¢']],
      ['Follow the declared order','Ana comes first and Ben second. Ben receives a cent before Cam because the declared order governs this remainder, regardless of weight. Cam keeps a place in the result. Nothing remains.',['1¢','1¢','0¢']]
    ]},
  {...money,id:'single',label:'One recipient',title:'One recipient, a large amount',amount:'90071992547409.90',weights:[11],people:['Ana'],
    expected:['90071992547409.90'],alternative:['90071992547409.91'],headline:['One seller.','One extra cent?'],
    art:'precision',detail:'postings',story:'Ana receives the whole payout. A deliberately large amount tests whether an intermediate step can change the last cent.',
    steps:[
      ['Read the input','The source is USD 90071992547409.90. There is one recipient with weight 11.'],
      ['Follow the calculation','In cents, 9007199254740990 × 11 = '+(9007199254740990n*11n)+'. Dividing that exact product by 11 returns the original number of cents.'],
      ['Check the last cent','The result must end in .90. A single recipient gets the full amount. There is no remainder to distribute.']
    ]}
]
const decisions=[
  ['CORE-002','CORE-002.3','state','A rejected transition','workflow','register','A request failed.','What changed?',
    'Ben asks to release an invoice. A required check fails. The screen still says “Ready”. Should the application keep a partial update?',
    'The example allows release only after a successful check.','Preserve the previous financial state','Apply part of the change',
    'Rejection must leave the financial state intact. A failure record can still describe the request.','spec-workflow-transitions.html#workflow-transition-006'],
  ['CORE-003','CORE-003.1','record','A missing event time','ledger','journal','A decision.','Which record?',
    'Lee finds Ana’s approval of an invoice. The export names the actor and invoice but omits the event time. Can Lee establish when it happened?',
    'The sample export is the only evidence available to Lee.','Request the original event record','Use the export time',
    'Export time cannot establish occurrence time. Check the original event before reconstructing the sequence.','spec-audit-events.html#audit-event-001'],
  ['CORE-004','CORE-004.3','invoice','A revised invoice','invoice','approval','An invoice changed.','What survives?',
    'Ana approves €1,200. Lee changes the invoice to €1,250. Can the team use the original decision to release the revised amount?',
    'The example treats amount as a relevant fact and requires fresh approval after an amount change.','Keep the record and seek fresh approval','Reuse the original approval',
    'Ana’s decision still records what she approved. The revised amount falls outside that decision under this policy.','spec-approvals-validity.html#approval-validity-003'],
  ['CORE-005','CORE-005.3','context','A changed context','journal','inspection','Same request.','Same facts?',
    'Cam repeats a review with the same invoice number. The second review uses a later policy revision. Can Cam assume both evaluations had identical inputs?',
    'The policy revision is a relevant input to this example.','Compare the two policy revisions','Rely on the invoice number alone',
    'The subject can stay the same while the context changes. Reproduce the original context before drawing conclusions.','spec-approvals-conditions.html#approval-condition-005']
]
export function catalog(vectors) {
  const cases=decisions.map(([principle,rule,id,title,art,detail,a,b,story,policy,yes,no,why,spec])=>({
    principle,rule,id,title,art,detail,headline:[a,b],story,policy,expected:[yes],alternative:[no],why,spec,source:'Illustrative policy',
    steps:[['Identify the facts',story],['Check the assumption',policy],['Review the decision',why]]
  }))
  const published=vectors.flatMap((v,i)=>{
    if (!v) return []
    const people=v.weights.map((_,j)=>'Position '+(j+1))
    return [{...money,...v,people,source:'Published vector',label:i?'Precision vector':'Order vector',
      title:i?'A large intermediate product':'Declared order in three positions',
      alternative:i?['46116860184273879.05']:['5.00','3.33','1.67'],
      art:i?'precision':'sellers',detail:i?'postings':'envelopes',
      headline:i?['One position.','An exact result.']:['Three weights.','One remainder.'],
      story:i?'Ana checks the last cent of a published one-recipient example. Can a large product change her payout?':'Ana, Ben and Cam check a different split. The published case tests the order of the three results.',
      steps:[['Read the source',v.currency+' '+v.amount+' at scale '+v.scale+'.'],['Inspect the weights','Declared weights in order — '+v.weights.join(', ')+'.'],['Check each position','The published result is '+v.expected.join(' / ')+'.']]
    }]
  })
  return [...examples,...published,...cases]
}

export function normalize(value) {
  const match=/^(\d+)(?:[.,](\d{1,2}))?$/.exec(value.trim())
  if (!match) return null
  return match[1].replace(/^0+(?=\d)/,'')+'.'+(match[2]??'').padEnd(2,'0')
}
const sum=values=>{
  const cents=values.reduce((n,value)=>n+BigInt(value.replace('.','')),0n)
  return cents/100n+'.'+String(cents%100n).padStart(2,'0')
}
const list=values=>'['+values.join(', ')+']'
const check=(label,expected,selected)=>({label,expected,selected,match:expected===selected})
export function assessment(c,values,edition,unit=c.currency,places=c.scale) {
  if (!values?.length) return null
  const amounts=!!c.weights
  const selected=amounts?values.map(normalize):[...values]
  if (selected.includes(null)) return null
  const checks=amounts?[
    check('Currency and scale',c.currency+' · '+c.scale+' places',unit+' · '+places+' places'),
    check('Recipient count',String(c.expected.length),String(selected.length)),
    check('Total',c.amount,sum(selected)),
    check('Ordered output',list(c.expected),list(selected))
  ]:[check('Decision',c.expected[0],selected[0])]
  const differences=Array.from({length:Math.max(c.expected.length,selected.length)},(_,i)=>i).filter(i=>c.expected[i]!==selected[i])
  const match=checks.every(row=>row.match)
  const why=!amounts?c.why:match?'The currency, scale, total and every ordered position match the reference.'
    :!checks[0].match||!checks[1].match?'Check the unit, scale and number of recipients.'
    :!checks[2].match?'The selected total is '+checks[2].selected+'. The source is '+c.amount+'.'
    :'The sum is right, but the declared order requires '+list(c.expected)+'.'
  const input=amounts?c.currency+' '+c.amount+' · weights '+list(c.weights)+' · scale '+c.scale:c.story
  return {edition,principle:c.principle,rule:c.rule,id:c.id,title:c.title,policy:c.policy,source:c.source,input,expected:[...c.expected],selected,checks,match,differences,why,spec:c.spec,url:c.url}
}
export function snapshot(saved,attempt) {
  if (!attempt) return null
  const existing=saved.find(item=>JSON.stringify(item)===JSON.stringify(attempt))
  if (existing) return saved.indexOf(existing)
  saved.push(structuredClone(attempt))
  return saved.length-1
}
export function attemptText(a) {
  return [a.edition,a.principle+' / '+a.rule+' · '+a.title,a.source+' · '+a.id,a.input,'Policy — '+a.policy,
    'Expected: '+list(a.expected),'Selected: '+list(a.selected),...a.checks.map(r=>r.label+': '+r.expected+' / '+r.selected+' — '+(r.match?'matches':'differs')),a.why].join('\n')
}
export function compare(a,b) {
  const fields={edition:'Edition',principle:'Principle',rule:'Rule',id:'Case',source:'Source',policy:'Policy',input:'Input'}
  const rows=Object.entries(fields).map(([k,label])=>[label,a[k],b[k]])
  for (const [label,key] of [['Expected','expected'],['Selected','selected']]) {
    for(let i=0;i<Math.max(a[key].length,b[key].length);i++) rows.push([label+' · '+(i+1),a[key][i]??'—',b[key][i]??'—'])
  }
  for(const name of new Set([...a.checks,...b.checks].map(c=>c.label))) {
    rows.push([name,...[a,b].map(x=>{
      const c=x.checks.find(c=>c.label===name)
      return c?c.selected+' · '+(c.match?'Matches':'Differs'):'—'
    })])
  }
  const note=a.id!==b.id?'Different cases. The inputs and policies may differ. Compare the contexts before inferring a cause.'
    :rows.every(([,x,y])=>x===y)?'These attempts are identical.':'Compare the changed fields and repeat with one change at a time.'
  return {rows,note}
}

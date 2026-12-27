// SPDX-License-Identifier: MPL-2.0
// Editorial context for two published observations. Only the fixture supplies the expected result.
export function caseGuide() {
  const stories = [
    {
      key:'five', label:'Five cents', title:'Five cents, three recipients',
      id:'money.allocate.ratio.small-equal-weights-remainder-001',
      people:['Ana','Ben','Cam'], sample:['0.01','0.02','0.02'], art:'sellers',
      alt:'Three sellers compare their shares at a market stall.',
      headline:'The total is right.<br><span>Who got paid?</span>',
      lead:'Ana, Ben and Cam share five cents in a 1 : 1 : 1 ratio. Both payouts below add up. Only one follows the specification.',
      hint:'Which information would you lose by checking only the total?',
      explanation:'Each seller gets one cent first. Two cents remain. Give one to Ana and one to Ben, the first two sellers in the declared order.',
      follow:'If Cam is listed first, should Cam still get just one cent?',
      reason:'The first two positions receive the remainder. With Cam first, Cam gets two cents.'
    },
    {
      key:'one', label:'One recipient', title:'One recipient, no remainder',
      id:'money.allocate.ratio.intermediate-product-growth-001',
      people:['Recipient'], sample:['46116860184273879.05'], art:'receipt',
      alt:'A reader checks a long receipt.',
      headline:'Where did the <span>extra cent</span> come from?',
      lead:'One recipient has a weight of 2. Two payouts differ by a cent. Which amount belongs on the receipt?',
      hint:'What role does the weight play when there is only one recipient?',
      explanation:'A single recipient gets the full amount. The weight of 2 cancels out, leaving no remainder. A one-cent gain changes the total.',
      follow:'Can a JSON number replace the amount string?',
      reason:'Keep the exact decimal string at scale 2. A numeric conversion can lose digits or the required scale.'
    }
  ]
  const guide = 'https://github.com/willgittens/FinKore/blob/main/conformance/consumer-guide.md'
  const source = 'https://github.com/willgittens/FinKore/blob/main/conformance/money/allocation.json'
  const rule = 'spec-money-allocation.html'
  const principle = 'coredoc.html#core-001-4'
  const stages = ['Take the case','Run your code','Check the output']
  const outcomes = [
    ['Comparable result','Compare the complete normalized observation. Your suite can report PASS for equality with expected or FAIL for a different portable observation after execution.'],
    ['UNSUPPORTED','The implementation does not expose this operation. Record the missing capability and review the scope of the claim.'],
    ['INFRASTRUCTURE_ERROR','Invocation or faithful observation failed. Inspect the test environment and capture step, then repeat the call.']
  ]
  const amounts = result => result.value.map(item=>item.amount)
  const describe = ({input}) => `USD ${input.value.amount} · weights [${input.allocation.ratios.join(', ')}] · scale ${input.scale}`
  function checklist(c) {
    return [
      'Save the case ID, implementation version and environment.',
      describe(c.record)+'. Preserve every decimal digit and the weight order.',
      `Call ${c.record.operation} with input only in your suite. Capture status, ordered payouts and the operand after the call.`,
      `Assert success and exactly ${c.people.length} ordered USD payout${c.people.length===1?'':'s'}.`,
      `Check the exact amounts [${c.expected.join(', ')}] and the unchanged original operand including currency.`,
      `Try [${c.sample.join(', ')}] as a negative control. Confirm the test rejects it for the intended reason.`
    ]
  }
  const matrix = [
    ['Conservation', [true,true], 'Keep the full amount.', 'Each case can reveal a change in the total. The same total alone cannot establish that the right person was paid.', '008'],
    ['Residual order', [true,false], 'Who receives the last two cents?', 'Only Five cents produces a remainder. Both vectors cite requirement 010, but One recipient cannot show who gets a residual unit.', '010'],
    ['Large product', [false,true], 'Can the intermediate product fit?', 'One recipient crosses a signed 64-bit boundary before division. A correct final amount alone cannot tell us how that product was represented.', '009'],
    ['Original operand', [true,true], 'Did the source change?', 'Both cases check the original amount and currency after success. Neither shows what happens to the operand after a failed call.', '013']
  ]

  return {stories,guide,source,rule,principle,stages,outcomes,amounts,describe,checklist,matrix}
}

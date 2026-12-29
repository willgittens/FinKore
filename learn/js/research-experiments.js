// SPDX-License-Identifier: MPL-2.0
// Hypothetical classroom examples. No account or payment service is connected.
import {walks} from './research-edition.js'

const money=cents=>'€'+Math.floor(cents/100)+'.'+String(cents%100).padStart(2,'0')
const scenarios={
  'One order':{art:'postings',orders:[42],why:'One order, one transfer. The debits match the credits and the payment matches the instruction.'},
  Duplicate:{art:'scales',orders:[42,42],why:'The customer paid €14 for one €7 order. Each transfer balances on its own.'},
  'Two orders':{art:'envelopes',orders:[42,43],why:'The amounts match the duplicate case. This time, two authorized orders explain the two charges.'},
  Refund:{art:'balances',orders:[42,42],why:'The refund brings the net charge back to €7. The history still shows two payments against one order.'}
}
export function journal(scenario) {
  const {art,orders,why}=scenarios[scenario]
  const movements=orders.map(id=>({id,amount:700}))
  if(scenario==='Refund') movements.push({id:42,amount:-700})
  const entries=movements.map(({id,amount})=>({
    label:(amount<0?'Refund':'Sale')+' · Order '+id,
    debit:{party:amount<0?'Café':'Customer',cents:Math.abs(amount)},
    credit:{party:amount<0?'Customer':'Café',cents:Math.abs(amount)}
  }))
  const sum=side=>entries.reduce((total,row)=>total+row[side].cents,0)
  const debits=money(sum('debit')),credits=money(sum('credit'))
  const difference=money(Math.abs(sum('debit')-sum('credit')))
  const net=movements.reduce((total,m)=>total+m.amount,0)
  const count=new Set(orders).size
  for(const entry of entries) {
    for(const side of [entry.debit,entry.credit]) side.value=money(side.cents)
  }
  const values=[['Difference',difference],['Net charge',money(net)],['Orders',String(count)]]
  const text=`Illustrative ledger. Authorizations · ${count}. Sales · ${orders.length}. Refunds · ${movements.length-orders.length}. Each transfer is €7.00. ${entries.map(e=>e.label).join(' / ')}. Debits ${debits}, credits ${credits}, difference ${difference}. Net customer charge ${money(net)}. ${why}`
  return {art,entries,debits,credits,values,why,text,list:['duplicate','retry']}
}

export function retry(input,policy) {
  const [whole,fraction]=input.split('.')
  const mills=Number(whole)*1000+Number(fraction.padEnd(3,'0'))
  const compared=policy==='Round first'?Math.floor((mills+5)/10)*10:mills
  let title,why
  if(policy==='Reject extra decimals' && fraction.length>2) {
    title='Reject the input.'
    why='This policy accepts at most two decimal places. The request fails validation before the key is compared.'
  } else if(compared!==7000) {
    title='Flag a conflict.'
    why=mills===7010?'The key matches, but the amount has changed by one cent. Keep the original charge and report a conflict.':
      'The comparison keeps all three decimal places. The amount differs by €0.004, even if the receipt shows €7.00.'
  } else if(mills!==compared) {
    title='A difference disappears.'
    why='Rounding to cents before comparison turns €7.004 into €7.00. The service treats the request as a repeat. Is that what the customer intended?'
  } else {
    title='Recognize the repeat.'
    why='The key and the content match a completed payment. Return the prior result without another debit.'
  }
  const text=`Completed payment €7.00. Same key and currency. Retry €${input}. Policy — ${policy}. ${title} ${why} This is an illustrative input policy. The paper does not prescribe it.`
  return {title,why,text,list:['retry','display']}
}

function audit(choice) {
  const j=choice==='Compare at 41'?41:42
  const r=choice==='Report at 42'?42:41
  const cents=pos=>10000+(pos===42?700:0)
  const gap=cents(j)-cents(r)
  return {
    values:[['Journal · '+j,'€'+cents(j)/100],['Report · '+r,'€'+cents(r)/100],['Gap','€'+gap/100]],
    why:gap?'The report ends one entry earlier. A gap at different positions cannot prove a missing sale.':
      r===41?'Both totals agree at 41. The report still has to catch up.':'The report now includes the €7 sale. The totals agree at the later position too.'
  }
}
function allocation(choice) {
  const recipients={'A first':['A','B'],'B first':['B','A'],'A both days':['A','A']}[choice]
  const a=recipients.filter(id=>id==='A').length
  return {
    values:[['Day 1',recipients[0]],['Day 2',recipients[1]],['A / B',a+'¢ / '+(2-a)+'¢']],
    why:a===1?'Each seller receives one cent. The totals leave the first recipient undecided.':'Both cents went to A. The grand total still matches, but the agreement fails.'
  }
}
function precision(choice) {
  const operands=choice==='Cancel first'?[10n**16n,-(10n**16n),1n]:[10n**16n,1n,-(10n**16n)]
  const [a,b,c]=operands.map(Number)
  const first=a+b
  const exact=operands.reduce((sum,n)=>sum+n,0n)
  return {
    values:[['First sum',first===1e16?'10¹⁶':String(first)],['Binary64',String(first+c)],['Exact',String(exact)]],
    why:first===0?'The large values cancel before the unit is added.':'At this scale the first addition rounds back to 10¹⁶. Subtracting 10¹⁶ leaves zero.'
  }
}
export function pathRun(path,choice) {
  const {title,intro,pair}=walks[path]
  const {values,why}={Audit:audit,Allocation:allocation,Precision:precision}[path](choice)
  const text=[title,intro,choice,...values.map(v=>v.join(' = ')),why].join(' · ')
  return {values,why,text,list:pair}
}

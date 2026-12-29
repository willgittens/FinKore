// SPDX-License-Identifier: MPL-2.0
// Local illustrations for the reading, independent of the financial contract.
import {policies, tables} from './academic-edition.js'

const euros = cents=>'€'+Math.floor(cents/100)+'.'+String(cents%100).padStart(2,'0')
const numberBox = (label,value,extra=false)=>`<div><span>${label}</span><b class="${extra?'blue':''}">${value}</b></div>`

export function split(total,start) {
  const base=Math.floor(total/3)
  const names=['A','B','C']
  const paid=names.map((_,i)=>base+Number((i-start+3)%3<total%3))
  const extra=names.filter((_,i)=>paid[i]>base)
  const who=extra.length?'Extra cent for '+extra.join(' and ')+'. Circular order illustrates one way to break the tie.':'All three shares are equal. No extra cent.'
  const amounts=paid.map((n,i)=>names[i]+' '+euros(n)).join(', ')
  return {
    html:paid.map((n,i)=>numberBox('Seller '+names[i],euros(n),n>base)).join(''),
    status:`<b>${euros(total)} accounted for.</b> ${who}`,
    text:`Three sellers share ${total} cents (${euros(total)}) equally. ${amounts}. ${who}`
  }
}

export function ledger(policy) {
  const index=policies.indexOf(policy)
  const cells=tables[index]
  const rows=cells.map(([a,b])=>a+b)
  const days=cells[0].map((n,i)=>n+cells[1][i])
  const total=days[0]+days[1]
  const margin=(n,target=1)=>`<td class="${n===target?'':'off'}">${n}¢</td>`
  const lines=cells.map(([a,b],i)=>`<tr><th scope="row">${'AB'[i]}</th><td>${a}¢</td><td>${b}¢</td>${margin(rows[i])}</tr>`)
  const note=[
    'All four halves round up. Each seller and day is 1¢ over. The bill doubles to 4¢.',
    'Each day balances. A gets 1¢ too much and B gets 1¢ too little.',
    'Every total balances. A gets the first cent and B the second.',
    'Every total still balances. B gets the first cent and A the second.'
  ][index]
  return {
    html:`<table><caption>${policy} · Amounts in cents</caption>
      <thead><tr>${['Seller','Day 1','Day 2','Total'].map(v=>`<th scope="col">${v}</th>`).join('')}</tr></thead>
      <tbody>${lines.join('')}</tbody><tfoot><tr><th scope="row">Total</th>${margin(days[0])}${margin(days[1])}${margin(total,2)}</tr></tfoot></table><p>${note}</p>`,
    text:`Two-day ledger in cents. Exact share 0.5¢ per cell. ${policy}. Rows are sellers, columns are days 1 and 2. A [${cells[0].join(', ')}] totals ${rows[0]}¢. B [${cells[1].join(', ')}] totals ${rows[1]}¢. Day totals ${days[0]}¢ and ${days[1]}¢. Grand total ${total}¢. ${note}`
  }
}

export function fees(count,rate,tie) {
  function rounded(mills) {
    const cents=Math.floor(mills/10)
    const rest=mills%10
    const up=rest>5 || (rest===5 && (tie==='Half up' || cents%2===1))
    return cents+Number(up)
  }
  const each=rounded(rate)
  const lines=each*count
  const batch=rounded(rate*count)
  const difference=Math.abs(lines-batch)
  const note=`${tie}. Rounding each line ${lines===batch?'leaves the bill unchanged':lines<batch?'reduces the bill':'increases the bill'}. The arithmetic uses exact thousandths of a euro.`
  const steps=[
    `${count} transfers × €0.00${rate} each. ${tie}. One cent is ten thousandths of a euro.`,
    'Round to the nearest cent. At exactly five remaining thousandths, '+(tie==='Half up'?'round up.':'choose the even cent.'),
    `Each line rounds from ${rate} thousandths to ${each}¢. ${count} × ${each}¢ = ${euros(lines)}.`,
    `The batch is ${count*rate} thousandths. Rounded once it comes to ${euros(batch)}. Absolute difference ${euros(difference)}.`
  ]
  return {
    intro:'A processor charges less than a cent per transfer. The invoice changes depending on when the system rounds each fee.',
    html:numberBox('Round each fee',euros(lines))+numberBox('Round the batch',euros(batch))+numberBox('Difference',euros(difference),true),
    note,steps,text:[...steps,note].join(' '),icon:'receipt',related:['cont','ogita'],
    boundary:'These papers discuss constrained rounding and accurate sums. To check a bill, inspect the agreed rounding point, tie rule and actual fee records.'
  }
}

export function binary(count) {
  let raw=0
  for(let i=0;i<count;i++) raw+=0.1
  const display='€'+raw.toFixed(2)
  const control=count*10
  const note='The display rounds to two places. The raw value shows the effect of binary representation and repeated addition.'
  const steps=[
    `Start at zero in binary64. Add 0.1 euro ${count} times, one addition at a time.`,
    `The shortest decimal representation of the raw result is ${raw}. The two-place display is ${display}.`,
    `Integer control — ${count} × 10¢ = ${control}¢ (${euros(control)}).`
  ]
  return {
    intro:'Add ten cents at a time. Does the amount printed on a statement tell you exactly what the computer stored?',
    html:numberBox('Raw binary64',String(raw))+numberBox('Displayed',display)+numberBox('Exact control',control+'¢',true),
    note,steps,text:steps.join(' '),icon:'machine',related:['goldberg','higham'],
    boundary:'The papers cover representation and summation. To establish a posting error, inspect the stored amounts, addition order and posting rule.'
  }
}

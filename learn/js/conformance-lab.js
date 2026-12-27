// SPDX-License-Identifier: MPL-2.0
// Local comparisons of supplied observations. No operation dispatch or allocation.
export function observationLab({amounts}) {
  const limit=16*1024
  const controls=['Wrong amount','Currency','Missing item','Operand','Status']
  const pretty=value=>JSON.stringify(value,null,2)
  const decimal=value=>typeof value==='string' && /^(?:0|[1-9]\d*)\.\d{2}$/.test(value)
  const cents=value=>BigInt(value.replace('.',''))
  const signed=n=>n===0n?'0¢':(n>0n?'+'+n:'−'+(-n))+'¢'
  const object=x=>x!==null && typeof x==='object' && !Array.isArray(x)
  const error=message=>({error:message})

  function compareAmounts(c,values) {
    if (values.length!==c.expected.length) return error('Keep all recipient positions in order.')
    const invalid=values.findIndex(v=>!decimal(v))
    if (invalid!==-1) return error(`Position ${invalid+1} needs a nonnegative USD string with exactly two decimal places. Use plain digits without spaces or redundant leading zeros.`)
    const differences=values.map((v,i)=>cents(v)-cents(c.expected[i]))
    const total=differences.reduce((sum,n)=>sum+n,0n)
    const changed=differences.flatMap((n,i)=>n===0n?[]:[i+1])
    const title=total>0n?`Over by ${total}¢.`:total<0n?`Short by ${-total}¢.`:
      changed.length?'Right total. Wrong positions.':'All amounts match.'
    const detail=changed.length?`Check position${changed.length>1?'s':''} ${changed.join(' and ')}. `:''
    return {title,detail,values,deltas:[...differences,total].map(signed),match:!changed.length}
  }

  function sample(c,control=-1) {
    const result=structuredClone(c.record.expected)
    switch(control) {
      case 0: result.value.forEach((v,i)=>{v.amount=c.sample[i]}); break
      case 1: result.value[0].currency='EUR'; break
      case 2: result.value.pop(); break
      case 3: result.observations.operand.amount='0.00'; break
      case 4: result.status='error'; break
    }
    return result
  }

  function shapeError(result) {
    if (!object(result)) return 'Use a result object with status, value and observations.operand.'
    if ('expected' in result || 'input' in result) return 'This looks like a complete case. Import only the observed result object from your suite.'
    if (typeof result.status!=='string' || !result.status) return 'status must be a nonempty string.'
    if (!Array.isArray(result.value)) return 'value must be an ordered array of payouts.'
    const extra=(item,keys)=>Object.keys(item).find(k=>!keys.includes(k))
    const unexpected=extra(result,['status','value','observations'])
    if (unexpected!==undefined) return 'Unexpected result field · '+unexpected
    if (object(result.observations)) {
      const field=extra(result.observations,['operand'])
      if (field!==undefined) return 'Unexpected result field · observations.'+field
    }
    function money(item,path) {
      if (!object(item)) return path+' must contain amount and currency.'
      const field=extra(item,['amount','currency'])
      if (field!==undefined) return 'Unexpected result field · '+path+'.'+field
      if (!decimal(item.amount)) return path+'.amount must be a plain nonnegative decimal string with exactly two fractional digits.'
      if (typeof item.currency!=='string' || !/^[A-Z]{3}$/.test(item.currency)) return path+'.currency must be a three-letter uppercase code.'
    }
    for(const [i,v] of result.value.entries()) {
      const message=money(v,`value[${i}]`)
      if(message) return message
    }
    return money(result.observations?.operand,'observations.operand')
  }

  function inspect(c,text) {
    if (new TextEncoder().encode(text).length>limit) return error('The result exceeds 16 KiB.')
    let obj
    try {obj=JSON.parse(text)} catch {return error('Invalid JSON. Check quotes, commas and brackets in the editor.')}
    const message=shapeError(obj)
    if (message) return error(message)
    const expected=c.record.expected
    const operand=obj.observations.operand
    const original=expected.observations.operand
    const values=amounts(obj)
    const money=v=>v.currency+' '+v.amount
    const row=(name,want,got,reason,match=want===got)=>({name,want,got,reason,match})
    const checks=[
      row('Success status',expected.status,obj.status,'These cases require a successful observation.'),
      row('Recipient count',expected.value.length,values.length,'Every weight needs a position. A missing payout also changes the ordered list.'),
      row('USD at every position','USD',obj.value.map(v=>v.currency).join(' / ')||'No payouts','Check each payout against the source currency.',obj.value.length>0&&obj.value.every(v=>v.currency===c.record.input.value.currency)),
      row('Exact amounts in order',c.expected.join(' / '),values.join(' / ')||'No payouts','Compare each string at the specified scale, including zeros.'),
      row('Original operand',money(original),money(operand),'Compare both the amount and currency after the call.')
    ]
    const bad=checks.filter(check=>!check.match)
    const diff=compareAmounts(c,values)
    return {match:!bad.length,checks,values,observed:obj,
      title:bad.length?`${bad.length} of 5 checks differ${bad.length===1?'s':''}.`:'All 5 checks match.',
      detail:bad.length?`${5-bad.length} of 5 match. First difference · ${bad[0].name}. ${bad[0].reason}`:'Only these five checks on this case were compared.',
      deltas:checks[2].match?diff.deltas:undefined}
  }

  function newLab(c) {
    return {mode:'amounts',origin:'Sample',manual:c.people.map(()=>''),json:'',jsonOrigin:'My result',control:0}
  }
  function displayed(c,lab) {
    const {origin,mode,manual,json,control,jsonOrigin}=lab
    if (mode==='amounts') {
      const values=origin==='Expected'?c.expected:origin==='Sample'?c.sample:manual
      return {...compareAmounts(c,values),source:origin,values}
    }
    const text=origin==='My result'?json:pretty(sample(c,origin==='Expected'?-1:control))
    const source=origin==='My result'?jsonOrigin:origin==='Expected'?origin:'Sample · '+controls[control]
    return {...inspect(c,text),text,source}
  }

  // Flatten all mutable form and observation data to strings before saving it.
  function snapshot(c,lab) {
    const result=displayed(c,lab)
    if(result.error) return null
    return Object.freeze({id:c.id,source:result.source,format:lab.mode,
      input:JSON.stringify(c.record.input),expected:JSON.stringify(c.record.expected),
      observed:JSON.stringify(result.observed??result.values),match:result.match,
      diagnosis:[result.title,result.detail,result.deltas?.join(' / ')].filter(Boolean).join(' ').trim()})
  }
  function remember(attempts,entry) {
    if(!entry || attempts.some(item=>JSON.stringify(item)===JSON.stringify(entry))) return false
    attempts.push(entry)
    return true
  }
  function limits([a,b]) {
    return a.id===b.id?'Same input. Check which fields each format actually captures.':
      'Different inputs. Compare the behavior each case probes before drawing conclusions. These are not repeat runs of one case.'
  }
  function fields(entry) {
    const rows={'Case ID':entry.id,Source:entry.source,Format:entry.format,
      Input:entry.input,'Expected USD':amounts(JSON.parse(entry.expected)).join(' / ')}
    const obj=JSON.parse(entry.observed)
    if(entry.format==='json') {
      rows.Status=obj.status
      rows.Currencies=obj.value.map(v=>v.currency).join(' / ')||'No payouts'
      rows.Operand=JSON.stringify(obj.observations.operand)
    }
    rows.Observed=(entry.format==='json'?amounts(obj):obj).join(' / ')||'No payouts'
    rows['Local check']=entry.diagnosis
    return rows
  }
  function report(pair) {
    const [a,b]=pair.map(fields)
    const lines=[...new Set([...Object.keys(a),...Object.keys(b)])].map(key=>
      `${key} · ${a[key]===b[key]?'Same':'Different'}\nA  ${a[key]??'Not observed'}\nB  ${b[key]??'Not observed'}`)
    return ['Local comparison only',limits(pair),...lines,...pair.map((v,i)=>'AB'[i]+' · '+pretty(v))].join('\n\n')
  }

  return {limit,controls,pretty,signed,compareAmounts,sample,inspect,newLab,displayed,snapshot,remember,limits,fields,report}
}

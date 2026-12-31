// SPDX-License-Identifier: MPL-2.0
// Section markup for the local edition. Reader text is escaped before insertion.
export function readerView(guideData,lab,prompts,{action,escape:e,tag}) {
  const {stories,guide,source,principle,rule,describe,matrix,stages,outcomes,checklist}=guideData
  const {controls,pretty,displayed,fields,limits}=lab
  const {goals,angles,languages,formats,options,summary,compose}=prompts

  const btn=(text,key,value='',cls='',pressed)=>action(text,`data-action="${key}" data-value="${e(value)}" class="${cls}"${pressed===undefined?'':' aria-pressed="'+pressed+'"'}`)
  const segments=(names,key,selected,cls='pill')=>names.map((name,i)=>btn(name,key,i,cls,i===selected)).join('')
  const link=(href,text)=>`<a href="${e(href)}"${href.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':''}>${e(text)} ↗</a>`
  const spec=link(rule,'Read specification')
  const core=link(principle,'CoreDoc · CORE-001.4')
  const download=btn('Download case .json ↓','case-download')
  const cases=(list,c,key='case')=>`<div class="row switches">${list.map(v=>btn(v.label,key,v.key,'pill',c===v)).join('')}</div>`
  const bar=(title,actions)=>`<div class="bar rule"><h2>${title}</h2>${actions}</div>`
  const tabs=(labels,key,active)=>`<div class="row tabs">${segments(labels,key,active,'')}</div>`
  const json=value=>`<pre tabindex="0">${e(pretty(value))}</pre>`
  const picture=(name,alt='',size='(max-width:700px) 72vw, (max-width:1280px) 37vw, 464px',loading='lazy')=>{
    const small=name==='articles/research'
    return `<img src="img/${name}.webp"${small?'':` srcset="img/${name}-384.webp 384w, img/${name}.webp 768w" sizes="${size}"`}
      width="${small?384:768}" height="${small?256:name==='specifications/manuals'?472:512}" alt="${e(alt)}" loading="${loading}" decoding="async">`
  }
  const illustration=c=>picture('conformance/'+c.art,c.alt)
  const requirements=c=>`<details><summary>${c.record.requirements.length} traced requirements</summary>
    <div class="row">${c.record.requirements.map(id=>link(rule+'#'+id.toLowerCase(),id)).join('')}</div>
    ${c.record.pairedControl?`<p>Published paired control · <code>${e(c.record.pairedControl)}</code>. The one-cent discrepancy here is a separate editorial sample.</p>`:''}
    ${link(source,'Source vectors')}</details>`

  function findCases(list,query='') {
    const terms=query.trim().toLowerCase().split(/\s+/)
    return list.filter(c=>{
      const text=[c.title,c.id,c.lead,c.follow,c.record.operation,...c.record.requirements,
        'CORE-001.4 Money allocation',describe(c.record),c.key==='five'?'remainder order sellers':'precision extra cent'].join(' ').toLowerCase()
      return terms.every(term=>text.includes(term))
    }).map(c=>`<div class="under">${btn(c.title+' →','relevant',c.key)}<small>${e(c.id)}</small></div>`).join('') ||
      '<p>No matching pilot case. Try “money” or “order”.</p>'
  }

  function scenes(step) {
    const visuals=['articles/research','conformance/runner','core/invoice']
    const labels=['Portable case','Your runner','Observations']
    const lines=['Keep the input and the expected result together.','Pass the input to the operation your team already tests.','Inspect every amount, currency and position.']
    const element=step===undefined?'div':'button'
    return stages.map((title,i)=>{
      const attrs=step===undefined?'':` type="button" data-action="step" data-value="${i}" aria-pressed="${step===i}"`
      return `<${element} class="scene"${attrs}>
        <span class="rubric">0${i+1}　 /　 ${labels[i]}</span>
        ${picture(visuals[i],i===1?'A hand crank feeds a test slip through a machine.':'','(max-width:700px) 110px, (max-width:1280px) 26vw, 330px','eager')}
        <strong>${title}.</strong><span>${lines[i]}</span></${element}>`
    }).join('')
  }

  function walkthrough(list,c,state) {
    const {step}=state
    const explanations=[
      describe(c.record)+'. Keep the exact decimal string. Pass the original weights in order. Reserve the expected fields for assertions.',
      'Call '+c.record.operation+' in your test suite. Capture the ordered payouts and original operand after the call.',
      'Did you capture a comparable observation? Review the outcome before checking individual fields.'
    ]
    return bar('Runner <span>walkthrough</span>',cases(list,c))+`
      <div class="track" role="progressbar" aria-label="Runner walkthrough" aria-valuemin="1" aria-valuemax="3" aria-valuenow="${step+1}"><span class="stage-${step}"></span></div>
      <div class="scenes">${scenes(step)}</div>
      <div class="instruction">
        <div>${tag(['01 / Prepare','02 / Execute','03 / Review'][step])}
          ${step===0?download:btn(step===1?'Open checklist ↗':'Choose outcome ↗','kit')}</div>
        <p aria-live="polite">${e(explanations[step])}</p>
        <div class="row">${step?btn('← Back','step',step-1):''}${step<2?btn('Next step →','step',step+1):btn('Check a result ↓','go','check')}</div>
      </div>
      <div class="bar under"><div class="row">${btn('Open runner kit ↗','kit')}${btn('Runner history ↗','history')}${link(guide,'Consumer guide')}</div>
        ${btn('Plan my runner test ↗','prompt','plan')}</div>`
  }

  function kit(list,c,state) {
    const {step,ticks,outcome}=state
    const heading=cases(list,c,'kit-case')+tabs(['01 · Take the case','02 · Run it','03 · Review'],'kit-step',step)
    if(step===0) return heading+`<div class="kit-intro"><div><h3>${c.title}</h3>
      <p>${e(describe(c.record))} · ${c.people.join(' / ')}</p>
      <p>Pass only input to <code>${e(c.record.operation)}</code>. Keep expected for assertions.</p></div>${picture('specifications/manuals')}</div>
      <div class="row">${download}${btn('Copy case','case-copy')}${btn('Open checklist →','kit-step',1)}</div>
      ${json(c.record)}${requirements(c)}`
    if(step===1) return heading+`<h3>Set up your test</h3><p>Use these checks in your own runner. Ticks are private notes for this tab.</p>
      <div class="checklist">${checklist(c).map((text,i)=>`<label class="tick"><input type="checkbox" data-tick="${i}" ${ticks.has(i)?'checked':''}>${e(text)}</label>`).join('')}</div>
      <div class="bar"><small id="progress" role="status">${ticks.size} of ${checklist(c).length} complete</small>${btn('Reset checklist','untick')}</div>
      <div class="row">${btn('Save checklist .txt ↓','list-download','','pill primary')}${btn('Copy checklist','list-copy')}${btn('Plan my test ↗','prompt','plan')}${btn('Review →','kit-step',2)}</div>`
    return heading+`<h3>Do you have an observation?</h3>
      <div class="row">${segments(outcomes.map(row=>row[0]),'outcome',outcome)}</div>
      <div class="kit-intro"><div><p>${outcomes[outcome][1]}</p>
        <p>Missing support and infrastructure problems do not establish a financial violation. Invalid JSON is an editor issue.</p>
        <div class="row">${!outcome?btn('Check a result ↓','go','check','pill primary'):''}${btn('Classify the outcome ↗','prompt','classify')}${link(guide+'#execution-outcomes','Consumer guide')}</div></div>
      ${picture(['core/invoice','specifications/manuals','specifications/operator'][outcome])}</div>`
  }
  const history=`<p>Historical snapshots included a Conformance Runner and language adapters. The 0.9.8 transition removed the maintained runner. Today the manifest supplies portable cases and your own suite invokes the implementation.</p>
    <div class="row">${link('releases.html#draft-05','Historical adapters')}${link('releases.html','Repository transition')}${link(guide,'Consumer evaluation')}</div>`

  function challenge(list,c,state) {
    const {choice,follow,hint}=state
    const five=c.key==='five'
    const correct=choice===(five?1:0)
    const answers=five?[c.sample,c.expected]:[c.expected,c.sample]
    const label=values=>five?values.map((v,i)=>c.people[i]+' '+v.replace('.','').replace(/^0+(?=\d)/,'')+'¢').join(' · '):'USD '+values[0]
    return `<div class="spread"><div>${tag('Can your system pass?　 /　 Money')}
      <h2>${c.headline}</h2><p>${c.lead}</p>
      <div class="row"><a href="#trace" data-action="requirement">Follow the requirement ↓</a>${btn('Ask for a hint ↗','hint','','dark')}</div>
      ${hint&&!correct?`<p>${c.hint}</p>${btn('Ask your AI for a hint ↗','prompt','hint')}`:''}</div>
      ${illustration(c)}</div>
      ${bar('Which output <span>matches?</span>',cases(list,c))}
      <div class="answers">${answers.map((values,i)=>`<button type="button" data-action="answer" data-value="${i}" aria-pressed="${i===choice}"><b>${'AB'[i]}</b>${e(label(values))}</button>`).join('')}</div>
      <p role="status">${choice===null?'Choose a payout to see the reasoning and unlock a follow-up question.':correct?'<strong>That matches.</strong> '+c.explanation:'Try again. '+c.hint}</p>
      ${correct?`<div class="bar follow">${tag('One more check')}<h3>${c.follow}</h3><div class="row switches">${segments(['Yes','No'],'follow',follow)}</div></div>
        <p role="status">${follow===null?'':follow===1?'Correct. '+c.reason:'Try again. '+(five?'Revisit the new order.':'Check the required representation.')}</p>`:''}
      ${choice!==null||hint?`<div class="bar retry"><div class="row">${correct?btn('Check this output ↓','check-choice')+spec+core+btn('Investigate with AI ↗','prompt','boundary'):''}</div>${btn('Restart ↺','restart')}</div>`:''}`
  }

  const totals=(c,deltas)=>`<div class="totals">${[...c.people,'Total'].map((name,i)=>`<div>${name}<strong title="${e(deltas[i])}" aria-label="${e(deltas[i])}">${deltas[i]==='0¢'?'Match · 0¢':e(deltas[i])}</strong></div>`).join('')}</div>`
  const output=(label,text)=>`<div>${tag(label+' · USD')}<div class="amount">${text}</div></div>`
  const values=(list,c)=>list.map((v,i)=>c&&v===c.expected[i]?'<span>'+e(v)+'</span>':e(v)).join(' <i>/</i> ')
  function changes(c,result) {
    return result.deltas && (!result.checks || !result.checks[3].match)?totals(c,result.deltas):''
  }
  function diagnostic(c,result) {
    if(result.error) return `<p class="warning">${e(result.error)} No comparison yet.</p>`
    const checks=result.checks?.map(({name,want,got,reason,match})=>`<details>
      <summary>${name}<strong>${match?'Match':'Check'}</strong></summary>
      <p>Expected · ${e(want)}<br>Observed · ${e(got)}</p><small>${reason}</small></details>`).join('')
    return `<div class="bar result"><div><h3>${e(result.title)}</h3><p>${e(result.detail)}${checks?'':c.explanation}</p></div>
      ${checks?`<div class="checks">${checks}</div>`:picture(c.key==='five'?'about/balance':'coredoc/precision','','180px')}</div>`
  }
  function check(list,c,{lab}) {
    const result=displayed(c,lab)
    const isJSON=lab.mode==='json'
    const editor=isJSON?`<div class="observations json">
      <div>${tag('Fixture · Expected')}${json(c.record.expected)}</div>
      <label><span class="rubric">${e(result.source)} · Synthetic data only</span><textarea id="observed" spellcheck="false" autocomplete="off">${e(result.text)}</textarea></label>
      </div>`:`<div class="observations">
        ${output('Expected',values(c.expected))}
        ${output(lab.origin==='Sample'?'Selected output':lab.origin,lab.origin==='My result'?
          `<div class="manual">${c.people.map((name,i)=>`<label>${name}<input autocomplete="off" inputmode="decimal" maxlength="128" data-position="${i}" value="${e(lab.manual[i])}"></label>`).join('')}</div>`:values(result.values,c))}
      </div>`
    const actions=isJSON?`${btn('← Compare amounts','mode','amounts')}${btn('Load expected JSON','origin',1)}
      ${btn('Open .json file','file')}<input hidden id="import-result" type="file" accept=".json,application/json" aria-label="Import a result up to 16 KiB">
      ${btn('Restore my JSON','origin',2)}`:btn('Inspect a JSON result →','mode','json')
    return bar('Check a <span>result</span>',cases(list,c))+`
      <div class="bar experiment"><div>${tag('Pilot vector　 /　 Ratio allocation')}<h3>${c.title}</h3><p>${e(describe(c.record))}</p></div>
        <div class="row switches">${segments(['Sample','Expected','My result'],'origin',['Sample','Expected','My result'].indexOf(lab.origin))}</div></div>
      ${editor}
      <div id="deltas">${changes(c,result)}</div>
      <div class="bar inspect"><div class="row">${actions}</div>${download}</div>
      ${isJSON?`<div class="row controls">${tag('Try a control')}${segments(controls,'control',lab.origin==='Sample'?lab.control:-1,'')}</div>`:''}
      <div id="diagnostic" aria-live="polite">${diagnostic(c,result)}</div>
      <small>${isJSON?'Result object only, up to 16 KiB. Only the five listed criteria are checked.':'Amounts only, compared in USD, in order, at two decimal places.'} Local comparison only. Your application runs in your environment.</small>
      <div class="bar under"><div class="row">${btn('Save attempt +','save')}${btn('Compare A / B ↗','compare')}${btn('Ask about this result ↗','prompt','explain')}${btn('Design a test ↗','prompt','negative')}</div>
      ${btn('Reset ↻','reset')}</div>
      <details><summary>Inspect the portable case &amp; requirements</summary>
        <div class="row">${btn('Copy case','case-copy')}${link(source,'Source vector')}${core}</div>
        ${requirements(c)}${json(c.record)}</details>`
  }

  function trace(list,c,selected) {
    const [name,,title,text,clause]=matrix[selected]
    const row=(v,i)=>`<button type="button" class="coverage" aria-pressed="${i===selected}" data-action="criterion" data-value="${i}" aria-label="${v[0]} · Five cents ${v[1][0]?'in case':'outside case'} · One recipient ${v[1][1]?'in case':'outside case'}">
      <b>${v[0]}</b>${list.map(k=>`<span>${v[1][k.key==='five'?0:1]?'In case':'Outside case'}</span>`).join('')}</button>`
    return bar('Specification <span>×</span> cases',btn('Find coverage gaps ↗','prompt','gaps'))+`
      <div class="spread">${picture('coredoc/book')}<div>${tag('Specification explorer　 /　 Money')}
        <h2>What does a<br>case <span>prove?</span></h2>
        <p>Both cases check the total. Only one leaves cents to distribute. Select a check below to see where the two cases differ.</p>
        <div class="row">${spec}${core}</div></div></div>
      <div class="coverage"><b>Allocation · check</b>${list.map(k=>btn(k.label+' ↓','column',k.key,'',c===k)).join('')}</div>
      ${matrix.map(row).join('')}
      <div class="bar reading" aria-live="polite"><div>${tag('Editorial reading　 /　 '+name)}<h3>${title}</h3><p>${text}</p></div>
        <div>${btn('Open relevant case →','relevant',matrix[selected][1][list.indexOf(c)]?c.key:list[1-list.indexOf(c)].key)}${btn('Trace to the spec ↗','prompt','trace','dark')}</div></div>
      <div class="grid binding"><div>${tag('CoreDoc　 /　 CORE-001.4')}<h3>Allocation conserves the source value.</h3>
        <div class="row">${core}${link(rule+'#money-allocation-'+clause,'Read specification')}</div></div>
        <div>${tag('Selected pilot case　 /　 '+c.label)}<code>${e(c.id)}</code>${requirements(c)}</div></div>`
  }
  const investigations={
    one:{
      title:'Where did the <span>extra cent</span> come from?',
      lead:'A single recipient should get the entire amount. This sample output is off by a cent.',
      answers:['The observed payout ends in .05. The original amount ends in .04. That is one cent too much.',
        'The total changed. Intermediate precision is one hypothesis. The final digit alone cannot establish where the difference arose.',
        'Observe the product before division and compare a weight of 1. Check whether both runs preserve the exact input.'],
      steps:[['Input in cents','4611686018427387904'],['Multiply by 2','9223372036854775808'],['Divide by 2','4611686018427387904']]
    },
    five:{
      title:'Who got the <span>extra cent?</span>',
      lead:'Both totals are five cents. The difference is in the first and last payouts.',
      answers:['Ana receives one cent less and Cam one cent more. Ben’s two cents and the total stay the same.',
        'The payouts suggest a change in residual order. The observation cannot distinguish that from a later change in recipient mapping.',
        'Keep the weights equal. Record the three recipient identities and positions before and after the call, then repeat with Cam first.'],
      steps:[['Ana','−1¢'],['Ben','0¢'],['Cam','+1¢']]
    }
  }
  function investigation(list,c,index) {
    const note=investigations[c.key]
    const highlight=(v,i)=>c.expected[i]===c.sample[i]?e(v):e(v.slice(0,-3))+'<u>'+e(v.slice(-3))+'</u>'
    return bar('Investigate a <span>difference</span>',cases(list,c,'sample-case'))+`
      <div class="cf-intro">${tag('Case notes　 /　 Sample discrepancy')}<h2>${note.title}</h2><p>${note.lead}</p></div>
      <div class="spread">${illustration(c)}<div>
        ${output('Expected',values(c.expected))}
        ${output('Illustrative output',c.sample.map(highlight).join(' / '))}
        <div class="row">${btn('Inspect this sample ↑','inspect',c.key)}${list.length===2?btn('Compare both cases ↗','both','','dark'):''}</div></div>
      </div>
      ${tabs(['What changed?','What can we infer?','What should we test?'],'note',index)}
      <div class="bar observation"><p aria-live="polite">${note.answers[index]}</p>${btn('Challenge this finding ↗','prompt','challenge')}</div>
      <div class="totals">${note.steps.map(([title,value])=>`<div>${title}<strong>${value}</strong></div>`).join('')}</div>
      <div class="row note-links">${spec}${btn('Back to my comparison ↑','go','check')}</div>`
  }
  function ask(d,complete=true) {
    return bar('Ask <span>your AI</span>',btn('Choose context ↗','editor'))+`
      <div class="spread"><div>${tag((d.pair?'Observations':d.items.length===2?'Across cases':'Case notes')+'　 /　 Your investigation')}
        <h3>${e(d.question)}</h3><p>${e(goals[d.goal][2])}</p>
        <div class="row">${btn('⧉　Copy prompt','copy','','pill primary')}${btn('Review & edit →','editor','','dark')}</div>
        <small>${e(summary(d))}</small></div>
        ${picture('conformance/investigation','Two colleagues compare receipts side by side.')}</div>
      <div class="row context">${tag('Context')}${d.items.map(c=>btn(c.label+' ↑','relevant',c.key)).join('')}
        ${btn('Choose cases +','editor')}${btn('Compare A / B ↗','compare')}</div>
      <div class="row chips">${Object.entries(goals).filter(([id])=>complete||id!=='cases').map(([key,[label]])=>btn(label,'goal',key,'pill',d.goal===key)).join('')}</div>`
  }
  function select(id,label,entries,selected) {
    return `<label>${label}<select id="${id}">${entries.map(([value,name])=>`<option value="${e(value)}"${String(value)===String(selected)?' selected':''}>${e(name)}</option>`).join('')}</select></label>`
  }
  function comparison(entries,picks,pair) {
    const [a,b]=pair.map(entry=>{
      const story=stories.find(item=>item.id===entry.id)
      const row=fields(entry)
      const operand=row.Operand && JSON.parse(row.Operand)
      return {Case:story.label,Input:describe({input:JSON.parse(entry.input)}),
        'Expected USD':row['Expected USD'],Observed:row.Observed,
        ...(operand?{Status:row.Status,Currencies:row.Currencies,Operand:operand.currency+' '+operand.amount}:{}),
        'Local check':row['Local check']}
    })
    const rows=[...new Set([...Object.keys(a),...Object.keys(b)])]
    return `<div class="grid">${picks.map((id,i)=>select('pick-'+i,'Observation '+'AB'[i],entries.map(({name},j)=>[j,name]),id)).join('')}</div>
      <table><thead><tr><th scope="col">Field</th><th scope="col">A</th><th scope="col">B</th></tr></thead><tbody>
      ${rows.map(k=>`<tr><th scope="row">${e(k)}${a[k]!==b[k]?'<small>Different</small>':''}</th><td data-side="A">${e(a[k]??'Not observed')}</td><td data-side="B">${e(b[k]??'Not observed')}</td></tr>`).join('')}</tbody></table>
      <details><summary>Inspect both records · JSON</summary>${pair.map((v,i)=>`<h3>${'AB'[i]}</h3>${json({...v,input:JSON.parse(v.input),expected:JSON.parse(v.expected),observed:JSON.parse(v.observed)})}`).join('')}</details>
      <p>${limits(pair)} Saved attempts and drafts disappear on reload.</p>
      <div class="row">${btn('Ask about A and B ↗','ask-pair','','pill primary')}${btn('Swap A / B','swap')}${btn('Download .txt ↓','report')}${btn('Clear session','clear')}</div>`
  }
  const draftText=d=>d.edited??compose(d)
  const wordCount=str=>(str.trim().match(/\S+/g)??[]).length+' words'
  function editor(d,scopes,scope,expanded) {
    const choose=(key,label,list)=>select(key,label,list.map((v,i)=>[i,v]),d[key])
    const text=draftText(d)
    const hint=d.goal==='hint'
    return `<div class="composer"><div>
      <div class="grid">${select('goal','Goal',Object.entries(goals).filter(([id])=>id!=='cases'||scopes.some(([k])=>k==='both')).map(([k,[name]])=>[k,name]),d.goal)}
        ${choose('language','Response language',languages)}</div>
      ${select('scope','Cases',scopes,scope)}
      <div class="row">${d.items.length===2?btn('Reverse order','reverse'):''}${btn('Select A / B ↗','compare')}</div>
      ${d.goal==='challenge'?choose('angle','Challenge angle',angles.map(a=>a[0])):''}
      <label>Your question<textarea id="question" rows="2" autocomplete="off">${e(d.question)}</textarea></label>
      ${choose('format','Output',formats)}
      ${hint?'<small>Hint mode shares only the premise and your question. Review your edits for spoilers.</small>':
        `<details ${expanded?'open':''}><summary>Sources, results &amp; notes</summary>
        ${Object.entries(options).map(([key,name])=>`<label class="tick"><input type="checkbox" data-include="${key}" ${d[key]?'checked':''}> ${name}</label>`).join('')}
        <label>Notes (data only)<textarea id="notes" rows="3" autocomplete="off">${e(d.notes)}</textarea></label></details>`}
      </div><div>
        <div class="bar"><label for="draft">Editable prompt</label><small id="words">${wordCount(text)}</small></div>
        <textarea id="draft" autocomplete="off">${e(text)}</textarea>
        <small id="summary">${e(summary(d))}</small>
        <div class="row">${btn('⧉　Copy prompt','copy','','pill primary')}${btn('Download .txt ↓','export')}${btn('Restore draft','restore')}</div>
        <small>Changes stay in this tab until reload. Nothing is sent automatically. Review the text before pasting it into another tool.</small>
      </div></div>`
  }

  return {picture,scenes,btn,findCases,walkthrough,kit,history,challenge,changes,diagnostic,check,trace,investigation,ask,select,comparison,draftText,wordCount,editor}
}

// SPDX-License-Identifier: MPL-2.0
// Render registered sources and local exercises. Escape all reader-supplied strings.
import {action,escape as e,tag} from './article-collection.js'
import {allocation,coreHref,domains,pairs,paths,starts,github} from './spec-guide.js'
import {examples} from './doc-lab.js'
import {assess,cents,pretty,single} from './spec-lab.js'

export const button=(text,key,value='',cls='',pressed)=>action(text,`data-action="${key}" data-value="${e(value)}" class="${cls}"${pressed===undefined?'':' aria-pressed="'+pressed+'"'}`)
export const link=(href,text)=>`<a href="${e(href)}">${e(text)} ↗</a>`
export const bar=(title,controls)=>`<div class="bar rule"><h2>${title}</h2><div class="row">${controls}</div></div>`
export const select=(name,label,options,value)=>`<label>${label}<select id="${name}">${options.map((x,i)=>`<option value="${i}"${i===value?' selected':''}>${e(x)}</option>`).join('')}</select></label>`
export const picture=path=>{
  const h=({'specifications/manuals':472,'specifications/coin':474,'specifications/reviewer':551,'specifications/auditor':549})[path]??512
  return `<img src="img/${path}.webp" srcset="img/${path}-384.webp 384w, img/${path}.webp 768w" sizes="(max-width:700px) 65vw, 29vw" width="768" height="${h}" alt="" loading="lazy" decoding="async">`
}
const headline=(label,title,lead)=>`<div class="headline">${tag(label)}<h3>${e(title[0])} <span>${e(title[1]??'')}</span></h3><p>${e(lead)}</p></div>`
const pathName=s=>s.domain+'　 /　 '+(s.focus??s.name)
const choose=button('Choose specifications +','group')
export const exercises=(labs,lab)=>labs.slice(0,2).map(x=>button(x.label,'case',x.id,'pill',lab.id===x.id)).join('')
const segments=(options,key,active)=>options.map(x=>button(x,key,x,'pill',x===active)).join('')
export function navigation(s) {
  return tag('CoreDoc domains')+`<div class="row">${Object.entries(starts).map(([id,rule])=>button(domains[id],'domain',rule,'pill',s.group===id)).join('')}</div>`+
    button('All '+Object.keys(paths).length+' connections ↗','find','paths')
}
export const reqLink=(m,id)=>link(m.specs[m.requirements[id].spec].href+'#'+id.toLowerCase(),id)
export function requirement(m,id) {
  return `<p>${reqLink(m,id)}<br>${plain(m.requirements[id].statement)}</p>`
}
// Excerpts use the source's own wording. Keep the actual reader one click away.
const plain=text=>e(text.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replaceAll('**','').replaceAll('`',''))
const chapters=s=>`<div class="row chapter-links">${s.chapters.map(c=>link(s.href+'#'+c.id,c.title)).join('')}</div>`
const terms=s=>`<details><summary>Glossary · ${s.terms.length} terms</summary>${s.terms.map(term=>`<p>${plain(term)}</p>`).join('')}</details>`
function sampleDetail(m,s) {
  const x=s.sample
  const v=m.vectors[x.id]
  return `<article class="sample"><div class="bar">${tag('Published case　 /　 '+v.operation)}${button('Inspect full case ↗','case',x.id)}</div>
    <h3>${e(x.description)}</h3><small>${e(x.id)}</small>
    <div class="outputs"><div>${tag('Input')}<pre>${e(x.input)}</pre></div>
      <div>${tag('Expected observation')}<pre>${e(x.expected)}</pre></div></div>
    <div class="row">${v.requirements.map(id=>reqLink(m,id)).join('')}</div></article>`
}
function caseLinks(m,s) {
  if(!s.cases.length) return ''
  return `<details><summary>Linked published cases (${s.cases.length})</summary>
    ${s.cases.map(id=>`<div>${button(id,'case',id)}<small>${e(m.vectors[id].operation)}</small></div>`).join('')}</details>`
}
function siblingLinks(m,s) {
  return Object.values(m.specs).filter(other=>other.group===s.group).map(other=>
    button(other.id.endsWith('/README')?'Overview':other.name,'reader',other.id,'',s.id===other.id)).join('')
}
export function reading(m,s,lab,tab,selected) {
  const g=s.guide
  const example=lab?'USD '+lab.amount+' · weights ['+lab.weights.join(', ')+'] · scale 2':g?.situation
  const behavior=lab&&lab.weights.length===1?'Keep the full source amount. One weight leaves no remainder to distribute.':lab?.path?lab.story:s.why
  const text={
    Behavior:`<p>${plain(behavior)}</p>`,
    Input:example?`<p>${e(example)}</p>`:s.sample?`<p>${e(s.sample.description)}</p><pre>${e(s.sample.input)}</pre>${button('Inspect '+s.sample.id+' ↗','case',s.sample.id)}`:
      `<p>${plain(s.terminology??s.purpose??s.conventions??s.description)}</p>${s.terms?terms(s):chapters(s)}`,
    CoreDoc:s.principle?`<p>${e(s.principle.statement)}</p><div class="row">${s.rules.map(id=>link(coreHref(id),id+' · '+m.rules[id].title)).join('')}</div>`:
      `<p>No direct CoreDoc reference is listed for this document.</p>${link(s.href,s.label)}`,
    Scope:`<p>${plain(s.purpose??s.conventions??s.description)}</p>${s.limits?`<p>${plain(s.limits)}</p>`:''}${chapters(s)}`
  }
  const peers=Object.entries(paths).filter(([id])=>id.split('.')[0]===s.focus?.split('.')[0])
  const related=g?peers.map(([id,p])=>button(m.specs[p.spec].name,'path',id,'',s.focus===id&&s.id===p.spec)).join(''):siblingLinks(m,s)
  const refs=s.requirements.length?`<details class="clauses"><summary>Read all ${s.requirements.length} requirements</summary>
    ${s.requirements.map(id=>requirement(m,id)).join('')}</details>`:''
  return `<div class="bar">${tag(pathName(s))}${link(s.href,'Read specification')}</div>
    <h2>${e(lab?'Money allocation':s.label)}</h2>
    <div class="row tabs" role="group" aria-label="Reading view">${Object.keys(text).map(k=>button(k,'tab',k,'',tab===k)).join('')}</div>
    <div aria-live="polite" class="reading-text">${text[tab]}${selected?requirement(m,selected):''}</div>
    <div class="row">${button('CoreDoc & sources ↗','sources',s.id)}<a class="dark" href="#practice">${g?'Follow the example':'Explore the document'} ↓</a>
      ${button('Ask your AI ↗','ask','spec','dark')}${button('Compare +','compare','','dark')}</div>
    ${refs}<div class="row nearby">${related}${g?button('All in '+s.domain+' ↗','find',s.group):''}</div>`
}
export function story(m,s,lab,labs,step,interactive=true) {
  const g=s.guide
  if(!g&&!lab) {
    const focus=s.principle
    const excerpt=s.terms?s.terms.find(t=>t.startsWith('**Allocation**')):s.terminology??s.limits
    const anchor=focus?link(coreHref(s.focus),s.focus):link(s.href,s.label)
    return {question:s.question,html:bar('From principle <span>to practice</span>',anchor)+
      `<div class="spread context"><div>${tag(s.domain+' / '+s.name)}<h3>${e(s.question)}</h3>
        <p>${plain(s.purpose??s.conventions??s.description)}</p>
        ${focus?`<p>${e(focus.statement)}</p>`:''}
        ${excerpt?`<p>${plain(excerpt)}</p>`:''}
        <div class="row">${button('Ask your AI ↗','ask','step')}${link(s.href,'Read specification')}</div></div>
        ${picture('specifications/manuals')}</div>`}
  }
  const control=!interactive?link(s.href,'Read specification'):lab?exercises(labs,lab):button('Explore Money →','start')
  const singleCase=lab?.weights.length===1
  const title=!lab?[s.question]:singleCase?['Can one cent','appear?']:['Who gets the','last cent?']
  const intro=lab?.id===cents?'Ana, Ben and Cam share two cents in a 2 : 1 : 2 ratio. Why does Ben receive a cent when Cam has twice his weight?':
    lab?.id===single?'One recipient has the entire weight. Multiplication and division should bring us back to the same amount.':
    lab?.story??g?.situation??s.description
  const base=s.principle?.statement??'No direct CoreDoc link was found. Start with the document scope.'
  const precise=lab?.id===cents?'The exact shares are 0.8¢, 0.4¢ and 0.8¢. All three round down to zero. The first two positions get one cent each. The third stays in the output. A general rounding mode cannot pick the recipients.':
    lab?.id===single?'9007199254740990 × 11 = 99079191802150890. Dividing by 11 returns the original cents. No remainder changes hands.':lab?.story
  const rows=lab?[
    ['Keep the total.','Allocation conserves the source value. The split must still add up.','coredoc/book',base+' Conservation alone cannot choose the recipients.'],
    singleCase?['Keep full precision.','Use the exact integer product before dividing.','specifications/coin',precise]:
      ['Follow the order.','Assign the leftover cents in the declared order.','article-index/envelopes',precise],
    singleCase?['Check the last digit.','The answer must remain USD '+lab.amount+'.','article-index/register','Check the amount, currency and original operand.']:
      ['Check each share.',lab.id===cents?'Expect 1¢, 1¢ and 0¢ in that order. Keep the final zero.':lab.expected.join(' / ')+' USD','coredoc/precision','Check all three positions. A matching sum cannot detect a change of order.']
  ]:[
    [s.principle?.title??'Check the scope.',s.label,'coredoc/book',base],
    [g?.title??'Read the document.',g?.situation??s.description,g?.art[0]??'specifications/manuals',s.why],
    [g?'Test the choice.':'Inspect the evidence.',g?.next??'Which observation would distinguish two outcomes?',g?.art[1]??'coredoc/documents',
      g?.why??(s.cases.length?'Inspect a published input and compare its declared observations independently.':'To add a case, identify a requirement, reproducible input and observable result.')]
  ]
  const labels=['CoreDoc','Specification',lab?'Conformance':'Illustrative check']
  const element=interactive?'button':'div'
  const reference=!interactive?link(s.href+'#'+s.req.toLowerCase(),s.req):step===0&&s.focus?link(coreHref(s.focus),s.focus):step===2?'<a href="#cases">Review the case ↓</a>':s.req?reqLink(m,s.req):link(s.href,'Read specification')
  const strip=lab?.id===cents?[['Ana · weight 2','0.8¢ → 1¢'],['Ben · weight 1','0.4¢ → 1¢'],['Cam · weight 2','0.8¢ → 0¢']]:
    lab?.id===single?[['Cents','9007199254740990'],['Multiply by 11','99079191802150890'],['Divide by 11','9007199254740990']]:
    lab?.people.map((p,i)=>[p+' · weight '+lab.weights[i],'USD '+lab.expected[i]])
  return {question:rows[step][0]+' '+rows[step][3]+' What would verify this step?',
    html:bar('From principle <span>to practice</span>',control)+headline(s.domain+'　 /　 '+s.name,title,intro)+
    `<div class="triptych">${rows.map(([t,lead,art],i)=>`<${element} class="scene"${interactive?` type="button" data-action="step" data-value="${i}" aria-pressed="${step===i}"`:''}>
      <span class="rubric">0${i+1}　 /　 ${labels[i]}</span>${picture(art)}<span><strong>${e(t)}</strong>${e(lead)}</span></${element}>`).join('')}</div>
    <div class="interpret" aria-live="polite">${reference}<p>${e(rows[step][3])}</p>${interactive?button('Ask your AI ↗','ask','step'):'<a href="#ask">Ask your AI ↓</a>'}</div>
    ${strip?`<div class="shares">${strip.map(([k,v])=>`<div>${k}<strong>${v}</strong></div>`).join('')}</div>`:''}`}
}

const tools=`<div class="bar under"><div class="row">${button('Save attempt +','save') + button('Compare attempts ↗','history')+button('Reset ↻','reset')}</div>
  <div class="row">${button('Design tests ↗','ask','tests')+button('Ask about this result ↗','ask','result')}</div></div>`
export function verdict(s,lab,state) {
  const result=assess(s,lab,state)
  return `<div><h3>${e(result.title)}</h3><p>${e(result.detail)}</p></div>`+
    (result.checks?`<div class="checks">${result.checks.map(([k,v])=>`<div class="bar">${k}<b>${v?'Match':'Differs'}</b></div>`).join('')}</div>`:
      picture(lab?'article-index/scales':s.guide.art[1]))
}
export function laboratory(m,s,lab,labs,state) {
  const g=s.guide
  const alternate=['CORE-004.3','CORE-001.2','CORE-002.4','CORE-003.2','CORE-005.1'].includes(s.focus)
  if(!lab&&!g) {
    const section=s.sample?'Conformance <span>cases</span>':s.terms?'Shared <span>terms</span>':'Inside the <span>specification</span>'
    const content=s.sample?sampleDetail(m,s):s.terms?terms(s):`<div class="row nearby">${siblingLinks(m,s)}</div>`
    return bar(section,link(s.href,'Read specification'))+content+(s.cases.length?caseLinks(m,s):'<small>No linked vector is listed for this reference.</small>')+chapters(s)+
      `<div class="row under">${button('Inspect sources','sources',s.id)}${button('Design tests','ask','tests')}</div>`
  }
  if(!lab) return bar('Try the <span>decision</span>',button('Pilot cases →','start'))+
    `<div class="columns decision"><div>${tag('Illustrative scenario / '+s.domain)}<h3>${e(g.situation)}</h3><p>${e(s.question)}</p></div>
      <div>${tag('Which outcome fits this example?')}${(alternate?[g.other,g.answer]:[g.answer,g.other]).map((v,i)=>button(String.fromCharCode(65+i)+'　'+v,'answer',v,'pill',state.answer===v)).join('')}</div></div>
      <div class="bar result" id="review" aria-live="polite">${verdict(s,null,state)}</div>
      <small>Illustrative choice only. ${reqLink(m,s.req)} · ${button('Inspect sources','sources',s.id)}</small>${tools}`+caseLinks(m,s)
  const {mode,jsonMode}=state
  const output=mode==='Expected'?lab.expected:lab.alternative
  return bar('Conformance <span>cases</span>',exercises(labs,lab))+
    `<div class="bar experiment"><div>${tag((lab.path?'Published vector':'Editorial pilot')+'　 /　 Ratio allocation')}
      <h3>${e(lab.title)}</h3><p>USD ${lab.amount} · weights [${lab.weights.join(', ')}] · scale 2</p></div>
      <div class="row">${segments(['Alternative','Expected','My result'],'mode',jsonMode?'':mode)}</div></div>
    <div class="outputs"><div>${tag(jsonMode?'Expected JSON':'Expected · USD')}
      ${jsonMode?`<pre>${e(pretty(lab.record.expected))}</pre>`:`<div class="amount">${lab.expected.join(' / ')}</div>`}</div>
    <div>${tag(jsonMode?'Selected JSON · '+state.origin:mode==='My result'?'My result · USD':'Selected output · USD')}
      ${jsonMode?`<label>Paste synthetic JSON · match the expected structure<textarea id="observation" rows="13" spellcheck="false">${e(state.json)}</textarea></label>`:
        mode==='My result'?`<div class="row manual">${lab.people.map((p,i)=>`<label>${e(p)} · USD<input inputmode="decimal" autocomplete="off" data-slot="${i}" value="${e(state.values[i])}" aria-describedby="unit"></label>`).join('')}</div><small id="unit">Use synthetic, unsigned values with two decimal places, e.g. 0.00.</small>`:
        `<div class="amount">${output.join(' / ')}</div>`}</div></div>
    <div class="bar">${button(jsonMode?'← Compare amounts':'Inspect a JSON result →','json')}
      ${jsonMode?button('Load expected JSON','sample','expected')+button('Try alternative JSON','sample','alt'):''}
      ${button('Download case .json ↓','download')}</div>
    <div class="bar result" id="review" aria-live="polite">${verdict(s,lab,state)}</div>
    <small class="scope">${jsonMode?'Only status, recipients, currency, ordered amounts and the unchanged operand are checked.':'Amounts only, in order, at the displayed USD scale.'} This local check does not run or certify your implementation.</small>
    ${tools}<details id="portable"><summary>Inspect the portable case &amp; requirements</summary>
      ${tag(lab.path?'Published vector':'Editorial illustration · ID absent from the manifest')}<p>${lab.id}</p>
      <div class="row">${link(lab.path?github+lab.path:s.href,'Source')}${button('Copy case','copy-case')}${button('Download case .json','download')}</div>
      <p>${lab.path?'Traced requirements':'Requirements used for this illustration'}</p><div class="row">${lab.refs.map(id=>reqLink(m,id)).join('')}</div>
      <pre>${e(pretty(lab.record))}</pre>${button('All requirements & cases ↗','sources',s.id)}</details>
      <details><summary>Try published vectors</summary><div class="row">${labs.filter(x=>x.path).map(x=>button(x.label,'case',x.id,'pill',lab.id===x.id)).join('')}</div></details>`+caseLinks(m,s)
}

export function across(a,b,interactive=true) {
  const pair=pairs.find(p=>p.ids.includes(a.id)&&p.ids.includes(b.id))
  const preset=pair?.ids[0]===a.id
  const intro=pair?.story??'This pairing is an investigation. Selecting two sources establishes no formal dependency.'
  return bar('Across <span>specifications</span>',interactive?choose+button('Swap sides ⇄','swap'):'')+
    headline('Side by side　 /　 Editorial examples',pair?.title??['Where do these','specs meet?'],intro)+
    `<div class="columns">${[a,b].map((s,i)=>{
      const g=s.guide
      const title=pair?.questions[pair.ids.indexOf(s.id)]??s.question
      const image=s.id===allocation?'coredoc/sellers':s.id==='money/rounding'?'article-index/ledger':
        s.id==='audit/append-only'?'specifications/auditor':g?.art[0]??'specifications/manuals'
      const reading=s.id===allocation?'Two cents go to the first two positions in declared order. Choosing a scale is a separate decision.':
        s.id==='money/rounding'?'USD 1.005 becomes 1.00 under half-even or 1.01 under half-up at scale 2. Choosing a mode is a separate policy decision.':
        pair===pairs[2]&&s.id==='audit/events'?'An operational log may describe the rejection. A committed audit event has its own required evidence. Its presence alone cannot prove a fee was posted.':
        g?.why??s.description
      return `<div><div class="bar">${tag((i?'B':'A')+' / '+s.domain+' / '+s.name)}${interactive?button('Change ↗','change',i):''}</div>
        ${picture(image)}<h3>${e(title)}</h3><p>${e((!pair&&g?.situation?g.situation+' ':'')+reading)}</p>
        <div class="row">${interactive?button('Inspect sources ↗','sources',s.id)+button('Explore '+s.name+' →','explore',s.id,'dark'):link(s.href,'Read '+s.name)}</div></div>`
    }).join('')}</div>
    <div class="bar under"><strong>${e(pair?.ask??'What must each source establish independently?')}</strong>${interactive?button('Compare with your AI ↗','ask','pair'):''}</div>`+
    (interactive?`<div class="bar under presets">${tag('Try another pairing')+pairs.map(p=>button(p.name,'preset',p.name,'',preset&&pair===p)).join('')}</div>`:'')
}

// Pre-render the same opening, including the illustrated argument, before module or data loading.
export function specificationOpening(pages) {
  const readers=pages.filter(p=>p.source!=='spec/README.md').map(p=>({
    id:p.source.slice(5,-3),href:p.output.slice(6),label:p.label,
    group:p.source.split('/').length===3?p.source.split('/')[1]:'shared'
  }))
  const byId=Object.fromEntries(readers.map(s=>[s.id,s]))
  const exercise=examples.find(x=>x.id==='cents')
  const guide=paths['CORE-001.4']
  const a={...byId[guide.spec],domain:domains.money,name:'Allocation',guide,req:guide.req}
  const b={...byId['money/rounding'],domain:domains.money,name:'Rounding'}
  const navigation=Object.keys(starts).map(group=>`<a class="pill" href="${byId[group+'/README'].href}">${domains[group]}</a>`).join('')
  const directory=Object.entries(domains).map(([group,title])=>{
    const docs=readers.filter(s=>s.group===group)
    return `<div class="reader-domain"><h3>${e(title)}</h3><div>${docs.map(s=>
      `<a href="${s.href}">${e(s.id.endsWith('/README')?'Overview':s.label)}</a>`).join('')}</div></div>`
  }).join('\n')
  const route=story(null,a,{...exercise,id:cents},[],1,false)
  const amounts=(label,values)=>`<div>${tag(label+' · USD')}<div class="amount">${values.join(' / ')}</div></div>`
  return {
    directory,
    content:`<div id="catalog" class="guide"><aside id="domains">${tag('CoreDoc domains')}<div class="row">${navigation}</div>
        <a href="#original">All specifications ↓</a></aside>
      <section id="reading"><div class="bar">${tag('Money　 /　 CORE-001.4')}${link(a.href,'Read specification')}</div>
        <h2>Money allocation</h2><p>${e(guide.why)}</p>
        <div class="row">${link(coreHref('CORE-001.4'),'CoreDoc')}<a href="#practice">Follow the example ↓</a><a href="#across">Compare ↓</a></div>
        <div class="row nearby">${readers.filter(s=>s.group==='money').map(s=>link(s.href,s.label)).join('')}</div>
      </section></div>
      <section id="practice">${route.html}</section>
      <section id="cases">${bar('Conformance <span>cases</span>',link('conformance.html','Conformance guide'))}
        <div class="experiment">${tag('Editorial pilot　 /　 Ratio allocation')}<h3>${e(exercise.title)}</h3>
          <p>USD ${exercise.amount} · weights [${exercise.weights.join(', ')}] · scale 2</p></div>
        <div class="outputs">${amounts('Expected',exercise.expected)}${amounts('Alternative',exercise.alternative)}</div>
        <div class="bar result"><div><h3>Right total. Wrong positions.</h3>
          <p>Both outputs add up to USD 0.02. The alternative gives Ana one cent too much and Ben one cent too little. Cam’s zero still occupies the third position.</p></div>
          ${picture('article-index/scales')}</div>
        <div class="row under">${link(a.href+'#money-allocation-009','Calculate the base shares')}${link(a.href+'#money-allocation-010','Assign the remainder')}</div>
        <details><summary>One recipient</summary><p>${e(examples.find(x=>x.id==='single').story)}</p>
          <p>USD 90071992547409.90 is 9007199254740990 cents. Multiplying by the weight 11 gives 99079191802150890. Dividing by 11 restores the original amount. Even a one-cent increase breaks conservation.</p></details>
      </section>
      <section id="across">${across(a,b,false)}</section>
      <section id="ask">${bar('Ask <span>your AI</span>','')}
        <div class="spread"><div>${tag('Investigate across specifications')}<h3>Does rounding decide who gets the last cent?</h3>
          <p>Compare the responsibilities of Money Allocation and Money Rounding. Why can a split of USD 0.02 in the ratio 2 : 1 : 2 have the right total but the wrong recipients? Cite the requirements and propose a test.</p>
          <div class="row">${link(a.href,'Allocation')}${link(b.href,'Rounding')}</div></div>${picture('article-index/approval')}</div>
      </section>`
  }
}

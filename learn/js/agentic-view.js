// SPDX-License-Identifier: MPL-2.0
// Static editorial reader and shared, progressively enhanced sections.
import {action,escape as e,tag} from './article-collection.js'
import {operations,conversations,objectives,proposals,sources} from './agentic-guide.js'
import {initial,labels,filters,record,spec,registry,orderText,rows,difference,flow,stages,disclosed,branches,
  cases,coreLink,vectorLink,phases,checks,expected,cents,inspect,limits} from './agentic-model.js'

const images={
  index:'A hand pulls a coin record from a filing cabinet.',
  market:'A market seller and a customer discuss the bill.',
  books:'Two reference books linked at the entries for a transaction.',
  calculator:'A blue adding machine prints an itemized receipt.',
  pair:'Two index cards show a single stack of coins and a split into three.',
  scale:'A scale balances coins above a reference book.',
  exchange:'A buyer asks about a quote at an exchange counter.',
  checkout:'The market seller and the customer check a receipt together.',
  receipt:'A reader checks a receipt against a coin.',
  sellers:'Three sellers compare their shares.',book:'Coins linked to a reference book.',
  machine:'A machine checks a paper record.',rule:'A ruler beside a technical manual.',train:'A train carries coins to a junction.'
}
function picture(name){
  const folder=['sellers','book','machine','rule','train'].includes(name)?'architecture':'agentic'
  const path='img/'+folder+'/'+name
  return `<img src="${path}.webp" srcset="${path}-384.webp 384w, ${path}.webp 768w" sizes="(max-width:700px) 95vw, 46vw" width="768" height="512" alt="${images[name]}" ${name==='index'?'fetchpriority="high"':'loading="lazy"'} />`
}
export const button=(text,key,value='',cls='',pressed)=>action(text,`data-action="${key}" data-value="${value}" class="${cls}"${pressed===undefined?'':' aria-pressed="'+pressed+'"'}`)
export const pick=(key,items,index)=>items.map((text,i)=>button(text,key,i,'pill',i===index)).join('')
export const select=(id,label,items,value,disabled=false)=>`<label>${label}<select id="${id}"${disabled?' disabled':''}>${items.map((x,i)=>`<option value="${i}"${value===i?' selected':''}>${e(x)}</option>`).join('')}</select></label>`
const row=body=>'<div class="row">'+body+'</div>'
const bar=(title,actions)=>`<div class="bar rule"><h2>${title}</h2>${row(actions)}</div>`
const link=(href,label)=>`<a href="${href}"${href.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':''}>${e(label)} ↗</a>`
const specLink=i=>link(spec(i),operations[i].specLabel+' specification')
const references=i=>link(record(i),'Operation record')+specLink(i)
const code=i=>'<code>'+operations[i].id+'</code>'
const ask=(text,goal,source,cls='')=>button(text+' ↗','ask',goal+'-'+source,cls)
const node=(key,i,current,content)=>`<button type="button" class="node" data-action="${key}" data-value="${i}" aria-pressed="${i===current}">${content}</button>`
const jump=(id,text)=>`<a class="pill primary" href="#${id}">${text} ↓</a>`
const arrow='<span aria-hidden="true">↓</span>'
const explanation=(title,text,actions,label='')=>`<div class="explain"><div>${label}<h3>${title}</h3></div><div><p>${e(text)}</p>${row(actions)}</div></div>`
const heading=(label,title,lead,actions='')=>`<div>${tag(label)}<h2>${title}</h2><p>${e(lead)}</p>${actions?row(actions):''}</div>`

export function indexView({op,filter}){
  const x=operations[op]
  return bar('The operation <span>index</span>',pick('filter',['All nine','Calculate','Distribute','Inspect'],filter))+
    `<div class="index-list"><div class="verbs">${filters[filter].map(i=>node('op',i,op,`<b>${labels[i]}</b><span>${operations[i].intent}</span><strong aria-hidden="true">→</strong>`)).join('')}</div>
    <div id="definition" tabindex="-1">${tag('Canonical operation　 /　 Money')+code(op)}
    <h3>${e(x.question)}</h3><p class="sample">${e(x.example)}</p><p>${e(x.explanation)}</p>
    ${row(references(op))}${row(button('Compare with '+labels[x.suggestedComparison]+' →','suggest')+button('Read the brief ↗','brief')+button('Copy name','name')+ask('Ask about '+x.label,0,0))}</div></div>`
}
export function briefView(i){
  const op=operations[i]
  return `<div class="brief"><div>${tag('Money / '+labels[i])+code(i)}<h3>${op.question}</h3><p>${op.explanation}</p></div>
    ${picture(['sellers','pair','scale','book','machine','receipt','rule','train','exchange'][i])}</div>
    <table aria-label="Operation brief"><tbody>${rows.map(([label,key])=>`<tr><th scope="row">${label}</th><td>${e(op[key])}</td></tr>`).join('')}</tbody></table>
    ${row(references(i))+row(ask('Design a test',7,0)+button('Download .txt ↓','download-brief'))}
    <small>Editorial reading guide · Check ${op.requirement} in the published contract.</small>`
}
export function flowView({op,stage,reverse}){
  const x=operations[op]
  const [title,text]=flow(op,reverse)[stage]
  const links=[link('#operations','Review intent'),link(record(op),'Operation record'),specLink(op),link('implementation-guide.html','Implementation guide')]
  return bar('From verb <span>to verification</span>',pick('direction',['Forward','Trace back'],+reverse))+
    `<div class="track">${(reverse?[3,2,1,0]:[0,1,2,3]).map((i,n)=>node('stage',i,stage,
      `<small>0${n+1} / ${stages[i]}</small><b>${[x.intent,x.label,x.specLabel,'Verify'][i]}</b>`)).join('<span aria-hidden="true">→</span>')}</div>`+
    explanation(title,text,links[stage]+button('Next step →','next')+ask('Map this flow',4,6))
}
export function compareView({pair}){
  const [a,b]=pair
  return bar('Compare <span>two operations</span>',button('Swap A / B ⇄','swap'))+
    `<div class="selectors" data-js>${select('first','A · First operation',labels,a)+select('second','B · Second operation',labels,b)+ask('Ask about A and B',1,1,'pill primary')}</div>
    <div class="spread contrast"><div>${tag('The difference')}<h3>${labels[a]} or <span>${labels[b].toLowerCase()}?</span></h3>
    <p>${difference(a,b)}</p>${row(ask('Compare the order',12,1)+button('Download notes ↓','download-pair'))}</div>${picture('pair')}</div>
    <table class="comparison"><caption>Independent examples · Check compatibility before combining operations.</caption>
    <thead><tr><th scope="col">Reading guide</th>${pair.map((i,n)=>`<th scope="col">${'AB'[n]} · ${code(i)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([label,key])=>`<tr><th scope="row">${label}</th>${pair.map(i=>'<td>'+e(operations[i][key])+'</td>').join('')}</tr>`).join('')}
    <tr><th scope="row">Source</th>${pair.map(i=>'<td>'+specLink(i)+'</td>').join('')}</tr></tbody></table>`
}

function fork(root,items,key,active,sub){
  return `<div class="decision"><b>${root}</b><div class="fork">${items.map((x,i)=>node(key,i,active,`<strong>${x}</strong><span>${sub[i]}</span>`)).join('')}</div></div>`
}
export function storyView({scenario}){
  const x=conversations[scenario]
  const title=['“Split it <span>fairly.”</span>','“Round it <span>for me.”</span>','“Convert <span>this price.”</span>'][scenario]
  return picture(['market','scale','exchange'][scenario])+heading('Try a request　 /　 The missing detail',title,x.intro,jump('conversation','Try the request')+ask('What should I ask?',2,2))
}
export function dialogueView({scenario,dialogs}){
  const x=conversations[scenario],{progress,retry}=dialogs[scenario],step=x.steps[progress]
  const turns=disclosed(scenario,progress)
  return bar('Before the <span>next step</span>',pick('scenario',conversations.map(r=>r.scenario),scenario))+
    `<div class="columns"><div>${tag('Customer　 /　 Illustrative request')}<h3>“${x.request}”</h3>
${turns.slice(1).map(reply=>'<p>“'+reply+'”</p>').join('')}
    <div class="candidate"><small>${scenario===2?'Candidate to check for compatibility':'Candidate operation'}</small>${code(x.candidate)}</div></div>
    <div id="turn" tabindex="-1">${tag(step?'Your turn　 /　 '+(progress+1)+' of 2':'Request clarified　 /　 2 of 2')}
    ${step?`<h3>${step.question}</h3><div class="row choices">${button(step.assumption,'answer',0,'pill')+button(step.clarification,'answer',1,'pill')}</div>
    <p class="feedback" role="status">${retry?step.hint+' Try again.':'Choose the next response.'}</p>`:
    `<h3>${x.summary}</h3><p>${x.nextCheck}</p>${row(specLink(x.candidate)+ask('Review this request',3,2))}`}
    ${button('Start again ↻','restart')}</div></div>`
}
export function branchView({scenario,dialogs}){
  const {branch,progress}=dialogs[scenario],x=conversations[scenario]
  const texts=[x.steps[progress]?.question??'Review both answers with the customer before choosing an operation.',
    progress<2?'The request is still incomplete. Inspect the rule without supplying the missing information.':x.nextCheck,
    'The application checks permission and runs its own implementation. Clarifying the request does not authorize an action.']
  return bar('Can we <span>proceed?</span>',ask('Draw the decision',4,2))+
    fork('Do we have the details we need?',branches,'branch',branch,['↓　Ask the customer','↓　Check the rule','↓　Review locally'])+
    explanation(['Keep uncertainty visible.','Match the operation.','Keep execution local.'][branch],texts[branch],references(x.candidate))
}

export function caseView({fixture,phase}){
  const x=cases[fixture]
  const steps=[
    ['What does the name tell us?',fixture?'Allocate returns a list even for a single recipient. Check the original amount before inspecting the result.':'Allocate returns one amount for each recipient in the order supplied. Confirm the weights before checking the result.',link(record(0),'Read the operation')],
    [x.question,x.explanation,link('spec-money-allocation.html#money-allocation-'+(fixture?'009':'010'),'Allocation requirements')],
    ['Keep the expected output separate.','Pass only the input to the operation. Capture status, ordered amounts, currencies and the original operand. The published case below uses a different input.',link(vectorLink(fixture),'Open the published case')]
  ]
  const [title,text,href]=steps[phase]
  return bar('Trace <span>the rule</span>',pick('fixture',cases.map(v=>v.label),fixture))+
    `<div class="facts">${[['Source · Scale '+x.scale,x.currency+' '+x.amount],['Weights','['+x.weights.join(', ')+']'],['Expected · USD',x.expected.join(' / ')]].map(([label,value])=>'<div>'+tag(label)+'<code>'+value+'</code></div>').join('')}</div>
    <div class="trace"><div>${phases.map((name,i)=>node('phase',i,phase,`<small>0${i+1} · ${name}</small><b>${['Allocate','Allocation','Portable case'][i]}</b>`)).join(arrow)}</div>
    <div class="detail">${tag(phases[phase])}<h3>${title}</h3><p>${text}</p>${row(href+ask('Trace this requirement',3,3))}</div></div>
    <details><summary>Editorial exercise · requirements and related published case</summary>
    <p>${x.refs.map(id=>link('spec-money-allocation.html#'+id.toLowerCase(),id)).join(' · ')}</p>
    <p>The inputs above are editorial. For the published example with different values, see ${link(vectorLink(fixture),x.vector)}.</p></details>`
}
export function matrixView({fixture}){
  const records=[['Total conserved','In scope','In scope'],['Residual positions','In scope','No remainder'],['Large intermediate product','Outside this case','In scope'],['Original operand','In scope','In scope']]
  return bar('Where the cases <span>differ</span>',ask('Find coverage gaps',9,4))+
    `<table aria-label="Scope of the two editorial examples" class="matrix-table selected-${fixture}"><thead><tr><th scope="col">Observation</th>${cases.map((x,i)=>`<th scope="col">${i===fixture?'✓ ':''}${x.label}</th>`).join('')}</tr></thead>
    <tbody>${records.map(([label,a,b])=>`<tr><th scope="row">${label}</th><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>
    <div class="bar"><p>Both examples point to the same principle. Only the two-cent case exercises the order of the leftover cents.</p>
    ${row(link(coreLink,'CoreDoc · CORE-001.4')+specLink(0))}</div>`
}
export function receiptView({proposal}){
  const x=proposals[proposal],{values,total}=inspect(proposal)
  const line=(name,value,result)=>`<tr><th scope="row">${name}</th><td>${cents(value)}</td><td${value!==result?' class="changed"':''}>${cents(result)}</td></tr>`
  return bar('A second <span>look</span>',pick('proposal',proposals.map(v=>v.name),proposal))+
    `<div class="bar receipt-title">${code(0)}<small>USD 0.02　 ·　 Weights [2, 1, 2]　 ·　 Scale 2</small></div>
    <div class="receipt"><table aria-label="Simulated allocation in USD cents"><thead><tr><th scope="col">Seller</th><th scope="col">Expected</th><th scope="col">Proposed</th></tr></thead>
    <tbody>${cases[0].people.map((p,i)=>line(p,expected[i],values[i])).join('')}</tbody><tfoot>${line('Total',2n,total)}</tfoot></table>
    <div>${tag('Simulated result')}<h3>${x.summary}</h3><p>${x.reading}</p>${row(ask('Investigate this result',6,5))}</div></div>`
}
export function checksView({proposal,check}){
  const {match,values,total,receipt}=inspect(proposal)
  const texts=[`The source holds 2¢. The proposal totals ${total}¢. A sum cannot tell us who got each cent.`,
    `The proposal has ${values.length} of 3 positions. A zero is still a position. A count alone cannot show whether amounts are in order.`,
    `${receipt}. Expect 1¢ / 1¢ / 0¢ in that order. Compare each position, including Cam’s explicit zero.`]
  return bar('Which check <span>catches it?</span>',ask('Design a test',7,5))+
    fork('Check the proposed allocation',checks,'check',check,match.map(v=>v?'✓ Match':'! Difference'))+
    explanation(['Add the amounts.','Count the recipients.','Check each position.'][check],
      texts[check],specLink(0)+button('Inspect the case ↑','inspect'),tag('Money / Allocation'))+`<small>${limits}</small>`
}
export function askView(ctx,question,empty=false){
  return bar('Ask <span>your AI</span>',button('Choose operations ↗','edit','choose'))+
    `<div class="spread"><div>${tag('Ask across operations　 /　 '+sources[ctx.source])}<h3>${e(question||objectives[ctx.goal].label)}</h3>
    <p>${e(objectives[ctx.goal].instruction)}</p><small class="order">${e(orderText(ctx.ids))}</small>
    ${row(action('Copy prompt','data-action="quick" class="pill primary"'+(empty?' disabled':''))+button('Review & edit →','edit'))}
    <small>Edit or copy a prompt for your preferred AI assistant.</small></div>${picture('checkout')}</div>
    <div class="row chips">${pick('goal',objectives.map(x=>x.label),ctx.goal)}</div>`
}

export function opening(){
  const s=initial()
  const section=(id,render,cls='')=>`<section id="${id}" class="${cls}">${render(s)}</section>`
  const markup=`<div class="doc-page" id="agentic">
  <div class="bar mast"><h1>Agentic<span>.</span></h1>
    <nav class="row" aria-label="Reader shortcuts"><a href="#operations">Operations ↓</a><a href="#compare">Compare ↓</a><a href="#specifications">Specifications ↓</a><a href="#ask">Ask your AI ↗</a></nav></div>
  <div class="spread opening">${heading('Field guide　 /　 Money operations','Every operation <span>has a name.</span>','An agent hears “split the bill.” Should it divide an amount or allocate it among people? Start with the difference between those two verbs.',
    jump('operations','Find an operation')+'<a href="#compare">Compare two operations ↓</a>')}${picture('index')}</div>
  ${section('operations',indexView)+section('verification',flowView)+section('compare',compareView)}
  ${section('request',storyView,'spread feature')+section('conversation',dialogueView)+section('decision',branchView)}
  <section id="specifications" class="feature">${heading('Anatomy of an operation　 /　 Money','One name. <span>Two tests.</span>','An agent can identify an allocation by name. Which part of the specification does each example put to the test?')}
    <div class="spread">${picture('books')}<div>${tag('Canonical operation')+code(0)}<h3>One amount, several shares.</h3>
    <p>With three recipients, a cent can go to the wrong person. With just one, even a small change in the total matters.</p>
    ${row(link(record(0),'Read the operation')+ask('Compare the cases',5,4))}</div></div></section>
  ${section('trace',caseView)+section('matrix',matrixView)}
  <div class="spread feature">${heading('Review an agent’s proposal　 /　 Money','It adds up. <span>Is it right?</span>',
    'Suppose an agent gives both cents to Ana. The receipt balances, but Ben was expecting a cent too. Which check could catch the mistake?',
    jump('proposal','Inspect the proposal')+ask('Challenge the answer',6,5))}${picture('calculator')}</div>
  ${section('proposal',receiptView)+section('checks',checksView)}
  <section id="ask">${askView({ids:s.pair,goal:1,source:1},'Should the agent allocate or divide?')}</section>
  <div class="bar under"><b>Money · Editorial selection</b>${row(link('coredoc.html','CoreDoc')+link('specification.html','Specifications')+link('conformance.html','Conformance')+link(registry,'Operation catalog'))}</div>
  <p id="doc-feedback" role="status"></p><dialog aria-labelledby="modal-heading"></dialog></div>`
  return markup.replaceAll('class="node"','class="node" disabled')
}

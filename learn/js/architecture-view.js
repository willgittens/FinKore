// SPDX-License-Identifier: MPL-2.0
// Shared markup for the generated reader and its local controls.
import {action, escape as e, tag} from './article-collection.js'
import {layers, handoffs, objectives} from './architecture-guide.js'
import {names, sample, sequence, pathLabel, relationship, amount, presets, payout, same, inspect, limits, initialState} from './architecture-model.js'

const art={
  opening:'Two engineers compare a blueprint with the work on their laptop.',
  market:'Coins change hands at a market stall.',
  book:'Two coins linked to the pages of a book.',
  rule:'A ruler, pencil and coin beside a blueprint.',
  machine:'A checking machine marks a paper receipt.',
  sellers:'Three sellers compare their shares after closing time.',
  train:'A train carrying coins approaches a junction.',
  research:'A researcher compares two records from an archive.',
  review:'The engineers return to the laptop to review a receipt.'
}
const picture=id=>`<img src="img/architecture/${id}.webp" srcset="img/architecture/${id}-384.webp 384w, img/architecture/${id}.webp 768w" sizes="(max-width:700px) 95vw, 46vw" width="768" height="512" alt="${art[id]}" ${id==='opening'?'fetchpriority="high"':'loading="lazy"'} />`
export const button=(label,key,value='',cls='',pressed)=>action(label,`data-action="${key}" data-value="${value}" class="${cls}"${pressed===undefined?'':' aria-pressed="'+pressed+'"'}`)
export const pick=(key,labels,index)=>labels.map((x,i)=>button(x,key,i,'pill',i===index)).join('')
export const select=(id,label,options,value,omit)=>`<label>${label}<select id="${id}">${options.map((x,i)=>`<option value="${i}"${i===value?' selected':''}${i===omit?' disabled':''}>${e(x)}</option>`).join('')}</select></label>`
const row=html=>'<div class="row">'+html+'</div>'
const bar=(title,actions)=>`<div class="bar rule"><h2>${title}</h2>${row(actions)}</div>`
const link=(href,label)=>`<a href="${href}"${href.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':''}>${e(label)} ↗</a>`
const source=i=>link(layers[i].href,layers[i].linkLabel)
const title=i=>tag(names[i]+' / '+layers[i].role)

export function handoffView({back,handoff},staticView=false) {
  const x=handoffs[handoff]
  const side=(label,heading,detail)=>`<div>${tag(label)}<h3>${heading}</h3><p>${detail}</p></div>`
  return bar('Two sides of <span>one contract</span>',pick('back',['Read forward','Trace back'],+back))+
    `<div class="lanes${back?' reverse':''}">
    <div class="lane labels"><b>FinKore publishes</b><small>${back?'Trace back':'Handoff'}</small><b>Your team owns</b></div>
    ${sequence(back,3).map(i=>{
      const h=handoffs[i]
      const publish=side(h.layer,h.publishedTitle,h.publishedNote)
      const team=side(h.team,h.teamTitle,h.teamNote)
      const arrow=`<button type="button"${staticView?' disabled':''} data-action="handoff" data-value="${i}" aria-label="Explore ${back?h.team+' to '+h.layer:h.layer+' to '+h.team}" aria-pressed="${i===handoff}"><span aria-hidden="true">${back?'←':'→'}</span></button>`
      return '<div class="lane">'+(back?team+arrow+publish:publish+arrow+team)+'</div>'
    }).join('')}</div>
    <div class="summary" id="handoff"><div>${tag(back?x.team+' → '+x.layer:x.layer+' → '+x.team)}
    <h3>${back?x.reverseQuestion:x.forwardQuestion}</h3></div><div><p>${back?x.reverseExplanation:x.forwardExplanation}</p>
    ${row(source(handoff)+button('Ask about this handoff ↗','ask','handoff')+button('Next step →','next'))}</div></div>`
}

export function sellerView({current}) {
  const x=inspect(current)
  return `<div class="row presets">${pick('preset',presets.map(p=>p[0]),presets.findIndex(p=>same(p[1],current)))}</div>
    <div class="sellers">${sample.people.map((name,i)=>{
      const v=current[i]
      const adjust=(label,step,disabled)=>action(step===1?'+':'−',`class="pill" data-action="adjust" data-value="${i}" data-step="${step}" aria-label="${label} ${name}" aria-disabled="${disabled}"`)
      const buttons=v===undefined?button('Restore Cam','restore'):adjust('Remove one cent from',-1,v===0)+adjust('Add one cent to',1,v===9)
      return `<div><small>${name} · ${sample.weights[i]} share${i===1?'':'s'}</small><b>${amount(v)}</b>${row(buttons)}</div>`
    }).join('')}</div>
    <h3>${x.title}</h3><p>${x.note}</p><small>${x.reading}</small>`
}

export function flowView({current,step,reverse},staticView=false) {
  const x=inspect(current),order=sequence(reverse)
  const flags=[x.sum?'✓ Total preserved':'! Total changed',x.ordered?'✓ Amounts match':'! Check positions',x.count?'✓ Count matches':'! Missing entry','Illustration only']
  const headings=['Preserve the total.','Assign residual cents.','Count every position.','Capture the raw result.']
  const detail=[
    `The source holds 2¢. The selected payments add up to ${amount(x.total)}. ${x.sum?'The sum agrees. Now check who received the money.':'Check the difference before investigating its cause.'}`,
    'The exact shares are 0.8¢, 0.4¢ and 0.8¢. All three whole shares are zero. The two residual cents go to Ana and Ben in order. '+(x.differences.join(', ')||'All three amounts match')+'.',
    `The selection has ${current.length} of 3 positions. Cam’s zero must appear explicitly. Compare each position after the call. Status, currency and the source operand need separate observations.`,
    `Compare the raw return with the receipt showing ${payout(current)}. Capture status, amounts, currencies and the original operand. A display can hide a zero. Keep expected values out of the operation input.`
  ]
  return bar('Follow <span>the money</span>',pick('reverse',['Rule to result','Result to rule'],+reverse))+
   `<div class="bar under"><div>Selected payout　<b>${payout(current)}</b></div>${button('Investigate this split ↗','ask','split')}</div>
   <div class="track">${order.map((i,n)=>`<button type="button"${staticView?' disabled':''} data-action="step" data-value="${i}" aria-pressed="${i===step}">
   <small>0${n+1}　 /　 ${layers[i].role}</small><strong>${names[i]}</strong><span>${flags[i]}</span></button>`).join('<span aria-hidden="true">→</span>')}</div>
   <div class="trace">${picture(['book','rule','machine','sellers'][step])}<div>
   ${tag(names[step]+' / '+(order.indexOf(step)+1)+' out of 4')}<h3>${headings[step]}</h3><p><strong>${layers[step].question}</strong> ${detail[step]}</p>
   ${row(source(step)+button('Next layer →','advance')+button('Map this flow ↗','ask','flow'))}</div></div>`
}

export function mapView({map:[a,b]}) {
  return bar('What connects <span>two layers?</span>',button('Swap direction ⇄','swap'))+
    `<div class="map-controls" data-js>${select('from','From',names,a,b)}<b aria-hidden="true">→</b>${select('to','To',names,b,a)}${button('Compare with AI ↗','ask','compare','pill primary')}</div>
    <div class="columns">${[a,b].map(i=>`<div>${title(i)}<h3>${layers[i].question}</h3><p>${layers[i].reading}</p>${row(source(i))}</div>`).join('')}</div>
    <div class="summary"><strong>${e(pathLabel([a,b]))}</strong><p>${relationship(a,b)}</p></div>`
}
export function sideView({side}) {
  const agent=side===4,x=layers[side]
  return bar('Beside <span>the contract</span>',pick('side',['Agentic','Evidence'],side-4))+
    `<div class="trace beside">${picture(agent?'train':'research')}<div>${title(side)}<h3>${x.question}</h3><p>${x.reading}</p>
    ${row(source(side)+button((agent?'Explore Agentic':'Check the evidence')+' ↗','ask','side'))}</div>
    <div class="route"><b>${e(x.layer)}</b><small>${agent?'describes':'raises'} ↓</small>${agent?'Operation':'A question'}<small>${agent?'governed by':'check against'} ↓</small>
    ${link('spec-money-allocation.html','Specifications')}${button('Compare layers ↑','connect')}</div></div>`
}
export function askView(ctx,question,disabled=false) {
  return bar('Ask <span>your AI</span>',button('Choose layers ↗','edit','layers'))+
    `<div class="spread"><div>${tag(pathLabel(ctx.path)||'Choose layers')}<h3>${e(question||objectives[ctx.goal].label)}</h3>
    <p>${objectives[ctx.goal].instruction}</p>
    ${row(action('Copy prompt','class="pill primary" data-action="quick"'+(disabled?' disabled':''))+button('Review & edit →','edit'))}
    <small>Prepared locally. Copy a prompt into your preferred AI assistant.</small></div>${picture('review')}</div>
    <div class="row chips">${pick('goal',objectives.slice(0,8).map(x=>x.label),ctx.goal)}</div>
    ${row(button('All 16 investigations ↗','edit','goal')+button('Compare payouts ↗','pair'))}`
}
export function opening() {
  const s=initialState()
  return `<div class="doc-page" id="architecture">
    <div class="bar mast"><h1 itemprop="name">Architecture<span>.</span></h1>
    <nav class="row" aria-label="Reader shortcuts"><a href="#handoffs">Handoffs ↓</a><a href="#case">Try the case ↓</a><a href="#layers">Layer map ↓</a><a href="#ask">Ask your AI ↗</a></nav></div>
    <div class="spread opening"><div>${tag('Inside the contract　 /　 Field notes')}
    <h2>Who builds <span>what?</span></h2>
    <p>FinKore defines how a financial operation should behave. Your team writes the code and runs the tests. Follow two cents across that boundary.</p>
    ${row('<a class="pill primary" href="#handoffs">See the handoff ↓</a>'+button('Plan a review ↗','review'))}</div>${picture('opening')}</div>
    <section id="handoffs">${handoffView(s,true)}</section>
    <section id="case"><div class="case-title">${tag('Try the contract　 /　 Money allocation')}
    <h2>Two cents. <span>Three sellers.</span></h2><p>Ana, Ben and Cam share USD 0.02 in a 2 : 1 : 2 ratio. Try a different payout and follow what changes.</p></div>
    <div class="spread">${picture('market')}<div><div id="payout">${sellerView(s)}</div>
    ${row(button('Save payout +','save')+button('Compare A / B ↗','pair')+button('Reset','reset'))}
    <small id="history">Local simulation · 0 saved in this tab until reload.</small></div></div>
    <details><summary>Example, limits &amp; published case</summary>
    <p>At scale 2, the expected USD amounts are 0.01, 0.01 and 0.00. The 0–9¢ controls are illustrative. ${limits}</p>
    <p>The two-cent exercise is editorial. The ${link('https://github.com/willgittens/FinKore/blob/main/conformance/money/allocation.json','published allocation cases')} include a separate example of declared order using USD 10.00 and weights [3, 2, 1].</p></details></section>
    <section id="flow">${flowView(s,true)}</section>
    <section id="layers">${mapView(s)}</section>
    <section id="beside">${sideView(s)}</section>
    <section id="ask">${askView({goal:4,path:[0,3]},objectives[4].exampleQuestion)}</section>
    <div class="bar under"><b>Read the sources</b>${row(['coredoc','specification','conformance','agentic'].map((x,i)=>link(x+'.html',names[[0,1,2,4][i]])).join(''))}</div>
    <p id="doc-feedback" role="status"></p><dialog aria-labelledby="modal-heading"></dialog>
  </div>`
}

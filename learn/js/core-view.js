// SPDX-License-Identifier: MPL-2.0
// Shared static and interactive markup for the Core reader.
import {action,escape,tag} from './article-collection.js'
import {chapters,domains,references} from './core-guide.js'

const pictures={
  invoice:['core','Two stamps beside an invoice with two check marks'],
  workflow:['core','A coin moving between entries in a ledger'],
  coins:['core','A hand adding one coin to a stack'],
  ledger:['article-index','A reviewer checking entries against a ledger'],
  envelopes:['article-index','One last coin above three envelopes'],
  approval:['article-index','Two colleagues reviewing the same document'],
  inspection:['article-index','A magnifying glass in front of a laptop and coins'],
  postings:['evidence','A calculating machine and a financial record'],
  journal:['evidence','An open book with a red bookmark and blue pen'],
  transfer:['home','Two phones and a seven euro transfer'],
  error:['evidence','An error on a phone beside a receipt']
}
export function image(name,size=420,hero=false) {
  const [folder,alt]=pictures[name],base='img/'+folder+'/'+(name==='error'?'transfer':name)
  return `<img src="${base}.webp" srcset="${base}-384.webp 384w, ${base}.webp 768w" sizes="(max-width: 700px) 85vw, ${size}px" width="768" height="512" alt="${alt}" ${hero?'fetchpriority="high"':'loading="lazy" decoding="async"'} />`
}
export const button=(label,cmd,css='',attrs='')=>action(label,`data-do="${cmd}" class="${css}" ${attrs}`)
export function pills(labels,cmd,selected) {
  return labels.map((label,i)=>button(label,cmd,'pill',`data-choice="${i}" aria-pressed="${[selected].flat().includes(i)}"`)).join('')
}
export function diagram([start,question,yes,no,pass]) {
  const box=(label,text,cls,active=false)=>`<div class="node ${cls}${active?' active':''}"><small>${label}${active?' · Current path':''}</small>${escape(text)}</div>`
  const path=(positive)=>`<g class="${pass===positive?'active':''}" transform="${positive?'':'translate(0 200) scale(1 -1)'}"><path d="M0 100 H28 Q40 100 40 88 V62 Q40 50 52 50 H91 M83 43 L91 50 83 57"/></g>`
  return `<div class="decision">
    ${box('Start',start,'start')}<span aria-hidden="true">→</span>${box('Check',question,'check')}
    <svg viewBox="0 0 94 200" preserveAspectRatio="none" aria-hidden="true">${path(!pass)}${path(pass)}</svg>
    ${box('Yes',yes,'yes',pass)}${box('No',no,'no',!pass)}</div>`
}
export function logRows(visible) {
  return visible.map(([who,what])=>`<li><span>${escape(who)}</span><span>${escape(what)}</span></li>`).join('')
}
export function shareButtons(labels,first,down) {
  return labels.map(([name,amount],i)=>`<button type="button" class="share" data-do="first" data-choice="${i}" aria-pressed="${!down&&first===i}" ${down?'disabled':''}>${name}<span>${amount}</span></button>`).join('')
}
export function reading(index,tab,reading) {
  const {name,art,question,copy}=domains[index]
  return `<div class="domain-intro"><div>${tag(name+'　 /　 Invoice 42')}<h3>${question}</h3></div>${image(art,220)}</div>
  <div class="chapters row" data-js>${pills(chapters,'chapter',tab)}</div>
  <p>${escape(copy[tab]??reading)}</p>
  <div class="row">${button('Ask about '+name+' ↗','guide-ask')}${button('Next domain →','next','dark')}</div>`
}
export function live(index,enabled,reading,flow) {
  const {name,actions,title}=domains[index]
  return `<div class="bar"><div>${tag('Live example　 /　 '+name)}<h3>${title}</h3><p>${escape(reading)}</p></div>
    <div class="row">${button(actions[Number(enabled)],'try','pill')}<a href="#invoice">View invoice ↑</a></div></div>${diagram(flow)}`
}
export function sources(index) {
  const [core,spec,cases]=references(index)
  return `<a href="${core}">Read CoreDoc ↗</a><a href="${spec}">Explore specifications ↗</a><a href="${cases}" target="_blank" rel="noopener noreferrer">Browse acceptance cases ↗</a>`
}

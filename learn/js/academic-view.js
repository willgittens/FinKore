// SPDX-License-Identifier: MPL-2.0
import {art, papers, path, claims, answers, bridges} from './academic-edition.js'

// Only fixed editorial data goes through these templates. The question and
// editable text use form values in the reader, never HTML interpolation.
export const ids = Object.keys(papers)
export const gallery = Object.keys(art).filter(key=>key!=='receipt')
export const lenses = {what:'Finding', how:'Method', limit:'Limit', test:'Test idea'}
export const columns = ['Findings','Methods','Limits','Test ideas']
export const keyFor = pair=>[...pair].sort().join('-')
export const question = pair=>bridges[keyFor(pair)]
export const overlap = list=>list.includes('higham') && list.includes('croci')
  ? 'Nicholas J. Higham contributed to both papers. Check for reused results before treating them as independent evidence.' : ''
export const byline = id=>papers[id].by+' · '+papers[id].year
export const original = (id,label='Original')=>`<a href="${papers[id].src}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
export const action = (name,label,value='',style='')=>`<button type="button" data-do="${name}" data-value="${value}" class="${style}">${label}</button>`
export const choices = (name,labels,values=labels,selected=values[0])=>labels.map((label,i)=>
  `<button type="button" data-do="${name}" data-value="${values[i]}" aria-pressed="${values[i]===selected}">${label}</button>`).join('')
export const field = (id,label,options,selected=options[0],values=options)=>`<label>${label}<select id="${id}">${options.map((v,i)=>
  `<option value="${values[i]}"${values[i]===selected?' selected':''}>${v}</option>`).join('')}</select></label>`

export function sketch(key,large=false) {
  const {src,small,alt}=art[key]
  const [w,h]=key==='read'?[1402,1122]:['pair','archive'].includes(key)?[660,440]:[768,key==='coin'?474:512]
  const variants=small?`srcset="${src.replace('.webp','-384.webp')} 384w, ${src} ${w}w" sizes="${large?'90vw':'(max-width:780px) 90vw, 46vw'}"`:''
  return `<img src="${src}" ${variants} width="${w}" height="${h}" alt="${alt}" ${key==='sellersscene'?'fetchpriority="high"':'loading="lazy"'}>`
}
export const plate = key=>`<button type="button" class="plate" data-do="gallery" data-value="${key}" aria-label="Illustrated note · ${art[key].title}">${sketch(key)}</button>`
export const noteLink = id=>action('note','Read source note →',id)
export function paperColumn(id,side,lens) {
  const p=papers[id]
  const heading={what:p.head,how:'How they studied it',limit:'What remains open',test:'A FinKore test idea'}
  return `<article data-paper="${id}"><div class="row"><small>Paper ${side}</small>
    ${field('paper-'+side,'Choose paper '+side,ids.map(byline),id,ids)}</div>
    ${plate(p.icon)}<span class="kind">${p.kind}</span>
    ${action('note',p.title,id,'paper-title')}<h3>${heading[lens]}</h3><p>${p[lens]}</p>
    <div class="links">${noteLink(id)}${original(id)}</div></article>`
}
export function paperRow(id) {
  const p=papers[id]
  return `<article class="entry" data-id="${id}"><div><small>${p.topic}　/　${p.kind}</small><h3>${p.title}</h3></div>
    <div><b>${byline(id)}</b><p>${p.q}</p></div><div class="links">${action('note','Read note →',id)}
    <label><input type="checkbox" value="${id}" aria-label="Select ${p.by}"> Select</label></div></article>`
}
export function claimView(id) {
  const p=papers[id]
  return `<div><small>${byline(id)}</small><h3>${p.title}</h3>
    <div class="links">${noteLink(id)}${original(id,'Open paper')}</div></div>
    <div><small>Claim to check · FinKore exercise</small><h3>${p.claim}</h3>
    <div class="tabs">${choices('answer',answers,answers,null)}</div>
    <div role="status" id="feedback"></div><div class="links">${action('challenge','Challenge this claim ↗')}
    ${action('next',id===path.at(-1)?'Start again ↺':'Next paper →')}
    ${id!==path[0]&&id!==path.at(-1)?action('restart','Start again ↺'):''}</div></div>`
}
export const trailSteps = ()=>choices('step',claims,path)

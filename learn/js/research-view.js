// SPDX-License-Identifier: MPL-2.0
import {art, notes, works, questions, presets, noteHeadings, verdicts} from './research-edition.js'

// Template inputs are local editorial constants. Reader-entered text stays
// in form values and text nodes in the controller.
export const ids=Object.keys(notes)
export const gallery=Object.keys(art)
export const lenses={source:'Source',reading:'Our reading',limit:'Limit',test:'Test'}
export const work=id=>works[notes[id].work]
export const pairKey=list=>[...list].sort().join('-')
export const bridge=list=>questions[pairKey(list)]
export const route=list=>presets.find(p=>pairKey(p.pair)===pairKey(list))
export const number=n=>String(n).padStart(2,'0')
export const groupByWork=list=>Map.groupBy(list,id=>notes[id].work)
export function provenance(list) {
  const groups=groupByWork(list)
  const shared=[...groups.values()].filter(g=>g.length>1).map(group=>
    group.map(id=>'['+(list.indexOf(id)+1)+']').join(', ')+' rely on a single paper.')
  const count=`${list.length} note${list.length===1?'':'s'} / ${groups.size} publication${groups.size===1?'':'s'}`
  const warning=shared.length?'Shared publication — '+shared.join(' ')+' Do not count these readings as independent corroboration.':''
  return {count,warning}
}
export const action=(key,label,value='',style='')=>`<button type="button" class="${style}" data-do="${key}" data-value="${value}">${label}</button>`
export const choices=(key,values,selected=values[0],labels=values)=>values.map((v,i)=>
  `<button type="button" data-do="${key}" data-value="${v}" aria-pressed="${v===selected}">${labels[i]}</button>`).join('')
export const field=(id,label,values,selected=values[0],labels=values)=>`<label>${label}<select id="${id}">${values.map((v,i)=>
  `<option value="${v}"${v===selected?' selected':''}>${labels[i]}</option>`).join('')}</select></label>`
export const sourceLink=(id,label='Original source')=>`<a href="${notes[id].url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
export const credit=id=>`<p class="credit">${work(id).by} · ${notes[id].loc}</p>`
export const readNote=(id,label='Read the note →')=>action('note',label,id)
export function picture(key,large=false) {
  const {src,small,alt}=art[key]
  const [width,height]=key==='cafe'?[1536,1024]:key==='archive'?[660,440]:[768,512]
  const variants=key==='cafe'?[384,768,1536].map(w=>src.replace('1536',w)+' '+w+'w').join(', '):
    small?src.replace('.webp','-384.webp')+' 384w, '+src+' 768w':''
  const sizes=large?'92vw':'(max-width:780px) 90vw, '+(key==='investigationscene'?'58vw':'46vw')
  return `<img src="${src}" width="${width}" height="${height}" alt="${alt}" ${variants?`srcset="${variants}" sizes="${sizes}"`:''} ${key==='investigationscene'?'fetchpriority="high"':'loading="lazy"'}>`
}
export const drawing=key=>`<button type="button" class="drawing" data-do="gallery" data-value="${key}" aria-label="Illustrated note · ${art[key].title}">${picture(key)}</button>`
export const perspectives=id=>Object.keys(lenses).map((field,i)=>`<p><b>${noteHeadings[i]}</b><br>${notes[id][field]}</p>`).join('')
export function side(id,lens) {
  const n=notes[id]
  return `${drawing(n.art)}<h3>${n.q}</h3>${credit(id)}<p>${n[lens]}</p>
    <div class="links">${readNote(id)}${sourceLink(id)}</div>`
}
export function exercise(id) {
  return `${credit(id)}<h3>${notes[id].claim}</h3>
    <div class="tabs">${choices('answer',verdicts,null)}</div>
    <div id="rn-feedback" role="status"></div><div class="links">${readNote(id,'Check the note →')}
    ${action('challenge','Challenge this claim ↗') }${action('next',id===ids.at(-1)?'Start again ↺':'Next →')}
    ${id!==ids[0]&&id!==ids.at(-1)?action('restart','Start again ↺'):''}</div>`
}
export function entry(id) {
  const n=notes[id]
  return `<article class="entry" data-id="${id}"><span>${n.topic}</span>
    <h3>${readNote(id,n.q)}</h3><span>${work(id).by}</span>
    <label><input type="checkbox" value="${id}" aria-label="Select ${n.label}" ${presets[0].pair.includes(id)?'checked':''}> Select</label></article>`
}

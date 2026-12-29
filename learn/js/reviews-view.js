// SPDX-License-Identifier: MPL-2.0
import {points,art,questions,presets,lenses} from './reviews-edition.js'

export const report='review-001-vandeir-silva.html'
export const original='er-0001-f06', approval='er-0001-f09'
export const realPair=[original,approval]
export const keys=Object.keys
export const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const btn=(action,text,value='',style='')=>`<button type="button" class="${style}" data-do="${action}" data-value="${esc(value)}">${esc(text)}</button>`
export const choices=(action,values,selected,labels=values)=>values.map((v,i)=>
  `<button type="button" data-do="${action}" data-value="${esc(v)}" aria-pressed="${v===selected}">${esc(labels[i])}</button>`).join('')
export const options=(values,current,labels=values)=>values.map((v,i)=>
  `<option value="${esc(v)}"${v===current?' selected':''}>${esc(labels[i])}</option>`).join('')
export const field=(id,label,values,current,labels)=>`<label>${label}<select id="${id}">${options(values,current,labels)}</select></label>`
export const labels=id=>{
  const x=points[id]
  return x.kind==='Local'?'Local · '+x.title:(x.kind==='Featured'?'Silva':x.credit.replace('Fictional review','Demo'))+' · '+x.code
}
export const source=id=>points[id].source?`<a href="${points[id].source}">Source passage ↗</a>`:''
export const read=(id,label='Read finding →')=>btn('finding',label,id)
export const lensTabs=(action,lens)=>choices(action,keys(lenses),lens,Object.values(lenses))
export const caption=id=>esc(points[id].credit)
export const pairKey=list=>[...list].sort().join('|')
export const route=list=>keys(presets).find(k=>pairKey(presets[k])===pairKey(list))
export const question=list=>questions[pairKey(list)]||'What would each passage let you verify, and which records would you still need?'

const descriptions={
  correction:'An open ledger, calculator and correction slip linked by an arrow.',
  handoff:'A bank clerk hands a stamped receipt to a customer.',
  clock:'A clock beside a signed authorization and an ID badge.',
  investigate:'A magnifier over a ledger entry.',compare:'Two hands comparing the entries in an open book.',
  postings:'A calculator and a printed adjustment slip.',receipt:'A hand holding a paper receipt.',
  journal:'A blue line across a journal spread.',transfer:'A magnifier and a warning on a payment slip.',
  balances:'A coin moving between stacks.',desk:'A desk lamp, notes and files.',
  archive:'A magnifier beside a file drawer.',scales:'A balance with two stacks of coins.',
  ledger:'A hand checking a register.',register:'A cash register printing a slip.',
  type:'A typewriter holding a page.',interview:'Two people gesturing over coffee and a recorder.'
}
export function image(key,large=false) {
  const {src,width}=art[key]
  const set=width===1536?`srcset="${[384,768,1536].map(w=>src.replace('1536',w)+' '+w+'w').join(', ')}" sizes="${large?'90vw':'(max-width:780px) 90vw, '+(key==='correction'?'58vw':'45vw')}"`:''
  return `<img src="${src}" ${set} width="${width}" height="${width*2/3}" alt="${descriptions[key]}" ${key==='correction'?'fetchpriority="high"':'loading="lazy"'}>`
}
export const drawing=key=>`<button type="button" class="drawing" data-do="gallery" data-value="${key}" aria-label="Enlarge · ${esc(art[key].title)}">${image(key)}</button>`

// A local passage has no verified origin. Group only documents the reader identifies.
export function provenance(list) {
  const groups=new Map()
  for(const [i,id] of list.entries()) {
    const key=points[id].doc
    if(!key) continue
    if(!groups.has(key)) groups.set(key,[])
    groups.get(key).push('['+(i+1)+']')
  }
  const local=list.some(id=>points[id].kind==='Local')
  const fictional=list.some(id=>points[id].kind==='Fictional')
  const warnings=[...groups.values()].filter(g=>g.length>1).map(g=>g.join(', ')+' share one document. Count it once.')
  if(fictional) warnings.push('Fictional examples cannot corroborate a review.')
  if(local) warnings.push('Local excerpts are unverified. Copying or exporting may include your text.')
  if(groups.size>1) warnings.push('Distinct documents do not establish independence.')
  const count=groups.size
  return {count,warning:warnings.join(' '),label:`${list.length} selected / ${count} identified document${count===1?'':'s'}`}
}

export function column(id,lens) {
  const p=points[id]
  return `${drawing(p.art)}<small>${caption(id)}</small><h3>${esc(p.title)}</h3>
    <p class="excerpt">${esc(p[lens])}</p><div class="links">${read(id)}${source(id)||btn('solo','Use in prompt ↗',id)}</div>`
}
export function checkboxes(list) {
  return keys(points).map(id=>`<label><input type="checkbox" data-point="${id}" ${list.includes(id)?'checked':''}>${esc(labels(id))}</label>`).join('')
}

export function directory(list,selected) {
  const groups=new Map()
  for(const id of list) {
    const key=points[id].doc||id
    if(!groups.has(key)) groups.set(key,[])
    groups.get(key).push(id)
  }
  return [...groups.values()].map(ids=>{
    const p=points[ids[0]],real=p.kind==='Featured',local=p.kind==='Local'
    const links=real?btn('overview','Review overview →')+`<a href="${report}">Full report ↗</a>`:
      local?'':btn('preset','Compare findings →',p.doc==='example-a'?'Policy':'Payment trail')
    return `<article class="entryrow"${real?' id="report-er-0001"':''}>
      ${drawing(real?'archive':local?'type':p.doc==='example-a'?'ledger':'register')}
      <div><small>${caption(ids[0])}</small><h3>${esc(p.name)}</h3><div class="links">${links}</div></div>
      <div>${ids.map(id=>`<div><input type="checkbox" data-point="${id}" aria-label="Select ${esc(labels(id))}" ${selected.includes(id)?'checked':''}>
      ${read(id,points[id].title+' →')}${local?btn('remove','Remove',id):''}</div>`).join('')}</div></article>`
  }).join('')||'<p class="empty">No matching findings. Try a different filter or clear the search.</p>'
}

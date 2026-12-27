// SPDX-License-Identifier: MPL-2.0
// Header view of Search. Only public IDs and explicit recent queries are stored
// locally. Neither this view nor its local notebook executes financial behavior.
import {sourceIds, saveSources, syncCount, canCarrySources, list} from './search-sources.js'
export {syncCount}
const recentKey='finkore.search.recent.v1'
let historyFallback,loading
const escape=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')

function recent(){
  if(historyFallback)return historyFallback
  try{return list(localStorage.getItem(recentKey)).slice(0,5)}
  catch{return []}
}
function setRecent(rows){
  try{
    if(rows.length)localStorage.setItem(recentKey,JSON.stringify(rows))
    else localStorage.removeItem(recentKey)
    historyFallback=undefined
  }catch{historyFallback=rows}
}
function remember(text){
  const q=text.trim()
  if(q&&q.length<=160)setRecent([q,...recent().filter(r=>r.toLowerCase()!==q.toLowerCase())].slice(0,5))
}

// Search.html already has the versioned classic client. Other readers request
// its stable counterpart only when a panel actually needs the public catalog.
export async function getArchive(){
  if(!window.FinKoreSearch){
    loading??=new Promise((resolve,reject)=>{
      const script=document.createElement('script')
      script.src='js/search.js'
      script.referrerPolicy='no-referrer'
      script.onload=()=>window.FinKoreSearch?resolve():reject(Error('Search client not available'))
      script.onerror=()=>reject(Error('Search client not loaded'))
      document.head.append(script)
    }).finally(()=>{loading=null})
    await loading
  }
  return window.FinKoreSearch.getArchive()
}

function searchURL(query,type,panel){
  const params=new URLSearchParams()
  if(query)params.set('q',query)
  if(type)params.set('type',type)
  if(panel)params.set('panel',panel)
  return 'search.html'+(params.size?'?'+params:'')+(panel?'':'#matches')
}

const suggestions=['KofBank','COBOL','Allocation','CORE-003.1']
function suggested(){
  const terms=recent()
  const reuse=q=>`<button type="button" data-query="${escape(q)}">${escape(q)}</button>`
  return `<div class="instant-suggestions">Try ${suggestions.map(reuse).join('')}</div>
    ${terms.length?`<div class="instant-suggestions">Recent ${terms.map((q,i)=>`<span>${reuse(q)}<button type="button" data-forget="${i}" aria-label="Remove search for ${escape(q)}">×</button></span>`).join('')}
    <button type="button" data-forget="all">Clear history</button></div>`:''}`
}

// Prefer one public record from each editorial family in the empty state.
function featured(archive){
  const ids=['PUB-0023','PUB-0005','CORE-003.1','money.allocate.ratio.declared-order-001','source-PUB-0023']
  const choices=ids.map(id=>archive.library.find(row=>row.uid===id)).filter(Boolean)
  const selected=new Set(choices.map(row=>row.href))
  for(const row of archive.library){
    if(choices.length===5)break
    if(!selected.has(row.href)){choices.push(row);selected.add(row.href)}
  }
  return choices
}
const labels={Articles:'Article',Interviews:'Interview',Cases:'Case',Discussions:'Discussion',Specifications:'Specification'}
function result(r,i,initial){
  const kept=sourceIds().includes(r.uid)
  const kind=labels[r.kind]||r.kind
  const art=r.uid==='PUB-0023'?'header/transfer':r.uid==='PUB-0024'?'header/requests':r.kind==='Evidence'?'header/paper':r.art
  return `<div class="${i?'instant-row':'instant-top'}">
    ${i?'':`<img src="img/${escape(art)}.webp" width="480" height="320" alt="">`}
    <div><small class="hn-tag">${i?'':initial?'Editor’s pick / ':'Top match / '}${escape(kind)}</small>
    <a href="${escape(r.href)}" data-hit="${i}" rel="noopener noreferrer" ${r.href.startsWith('https:')?'target="_blank"':''}>${escape(r.title)}<span aria-hidden="true">→</span></a></div>
    <button type="button" data-save="${i}" title="Add to your sources" aria-label="Select ${escape(r.title)}" aria-pressed="${kept}">
      <svg aria-hidden="true" width="17" height="19" viewBox="0 0 20 24"><path d="M4 3h12v18l-6-4-6 4Z"/></svg>
    </button>
  </div>`
}

export function mountSearch(panel,close){
  const root=document.createElement('div')
  root.className='hn-search'
  root.innerHTML=`<h2>Find the <span>detail.</span></h2>
    <form role="search" aria-label="Instant search" action="search.html">
      <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"><path d="M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5"/></svg>
      <input type="search" aria-label="Search the archive" name="q" autocomplete="off" spellcheck="false" aria-controls="hn-hits"/>
      <button type="button" data-clear aria-label="Clear search" hidden>×</button>
      <kbd>/</kbd><button type="submit" aria-label="View all results">→</button>
    </form>
    <div class="instant-prompts"></div>
    <div class="instant-types" role="group" aria-label="Filter results by type"></div>
    <div role="status" aria-live="polite"></div>
    <div id="hn-hits"></div>
    <div class="instant-links">
      <a href="search.html" data-full="">View all results →</a>
      <a href="search.html?panel=sources" data-full="sources">Your sources (<span data-hn-count></span>)</a>
      <a href="search.html?panel=ask" data-full="ask">Ask your AI ↗</a>
      <a href="search.html?panel=filters" data-full="filters">Advanced filters</a>
    </div>`
  panel.replaceChildren(root)
  const one=selector=>root.querySelector(selector)
  const field=one('input'),hits=one('#hn-hits'),filters=one('.instant-types'),status=one('[role=status]')
  field.placeholder=matchMedia('(max-width:899px)').matches?'Search FinKore':'Search stories, rules and evidence'
  let type='',catalog,rows=[],waiting
  const query=()=>field.value.trim()
  function updateLinks(){
    for(const a of root.querySelectorAll('[data-full]'))a.href=searchURL(query(),type,a.dataset.full)
    for(const a of root.querySelectorAll('[data-full=ask],[data-full=sources]'))a.hidden=!sourceIds().length
    syncCount()
  }
  function show(){
    const q=query()
    const matches=catalog.matches(q)
    const filtered=type?matches.filter(r=>r.kind===type):matches
    const initial=!q&&!type
    rows=initial?featured(catalog):filtered.slice(0,5)
    filters.hidden=!matches.length
    filters.innerHTML=['All',...catalog.types].map(kind=>{
      const n=kind==='All'?matches.length:matches.filter(r=>r.kind===kind).length
      return `<button type="button" data-kind="${kind}" aria-pressed="${kind===(type||'All')}" ${n||type===kind||kind==='All'?'':'disabled'}>${kind} ${n}</button>`
    }).join('')
    status.textContent=filtered.length?`${filtered.length} result${filtered.length===1?'':'s'} · Showing ${rows.length}`:'No matching results. Try fewer words or another filter.'
    status.className='instant-live'
    one('.instant-prompts').innerHTML=!q||!rows.length?suggested():''
    one('[data-full=""]').textContent=filtered.length?`View all ${filtered.length} result${filtered.length===1?'':'s'} →`:'Open full search →'
    const count=filtered.length===1?'1 match':filtered.length+' matches'
    hits.innerHTML=rows.length?`<div class="instant-results">${result(rows[0],0,initial)}<div class="instant-list">
      <small class="hn-tag">${initial?'Suggested reading':count}</small>${rows.slice(1).map((r,i)=>result(r,i+1,false)).join('')}</div></div>`:
      `<div class="instant-empty"><img src="img/header/archive.webp" width="480" height="320" alt=""><div><h3>No results found.</h3>
      <p>Try a shorter phrase, a person’s name or a rule ID.</p><button type="button" data-clear>Clear search →</button></div></div>`
    updateLinks()
  }
  function refresh(){
    one('[data-clear]').hidden=!field.value
    if(catalog)return show()
    if(!waiting){
      status.className=''
      status.textContent='Loading the public index…'
      hits.replaceChildren()
      waiting=getArchive().then(data=>{
        catalog=data
        if(root.isConnected)show()
      }).catch(()=>{
        if(!root.isConnected)return
        status.textContent='The archive could not be loaded.'
        hits.innerHTML='<button data-retry type="button">Retry search</button>'
      }).finally(()=>{waiting=null})
    }
    updateLinks()
  }
  field.addEventListener('input',event=>{if(!event.isComposing){if(!query())type='';refresh()}})
  field.addEventListener('compositionend',refresh)
  one('form').addEventListener('submit',event=>{
    event.preventDefault()
    one('[data-full=""]').click()
  })
  // Keep the result links native. The arrow keys move real focus, so Enter,
  // context menus, new tabs and screen reader link announcements work normally.
  root.addEventListener('keydown',event=>{
    if(event.isComposing||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return
    if(!['ArrowDown','ArrowUp'].includes(event.key))return
    const links=[field,...hits.querySelectorAll('a[data-hit]')]
    const i=links.indexOf(event.target)
    if(i===-1||links.length===1)return
    event.preventDefault()
    const next=links[(i+(event.key==='ArrowDown'?1:-1)+links.length)%links.length]
    next.focus({preventScroll:true})
    next.scrollIntoView({block:'nearest'})
  })
  root.addEventListener('click',event=>{
    const target=event.target.closest('button,a')
    if(!target)return
    const d=target.dataset
    if('query' in d||'clear' in d){
      type=''
      field.value=d.query??''
      refresh()
      field.focus()
    }else if('forget' in d){
      setRecent(d.forget==='all'?[]:recent().filter((_,i)=>i!==Number(d.forget)))
      refresh()
      field.focus()
    }else if('retry' in d){
      refresh()
      field.focus()
    }else if('kind' in d){
      type=d.kind==='All'?'':d.kind
      show()
      one(`[data-kind="${d.kind}"]`).focus({preventScroll:true})
    }else if('save' in d){
      const id=rows[Number(d.save)].uid
      const old=sourceIds(),keep=!old.includes(id)
      saveSources(keep?[...old,id]:old.filter(x=>x!==id))
      window.FinKoreSearch.restoreSources?.()
      target.setAttribute('aria-pressed',String(keep))
      target.title=keep?'Remove from your sources':'Add to your sources'
      status.className=canCarrySources()?'instant-live':''
      status.textContent=canCarrySources()?`Your sources · ${sourceIds().length} selected.`:'Storage unavailable. Selection lasts on this page only.'
      updateLinks()
    }else if(target.matches('a')){
      if('hit' in d||'full' in d)remember(query())
      if(!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){
        if('hit' in d)close()
      }
    }
  })
  refresh()
  field.focus({preventScroll:true})
}

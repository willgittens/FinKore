// SPDX-License-Identifier: MPL-2.0
// Share public record IDs within this tab. The editor keeps its draft in memory.
const sourceKey='finkore.search.sources.v1'
let selection,carry=true
export const list=text=>{
  try{
    const rows=JSON.parse(text)
    if(Array.isArray(rows))return [...new Set(rows.filter(x=>typeof x==='string'&&x.trim()))]
  }catch{ /* Ignore an unreadable local preference. */ }
  return []
}

export function sourceIds(){
  if(selection===undefined){
    selection=[]
    try{
      // The Search reader's explicit reload still starts a fresh notebook.
      if(document.getElementById('search-form')&&performance.getEntriesByType('navigation')[0]?.type==='reload'){
        sessionStorage.removeItem(sourceKey)
      }else selection=list(sessionStorage.getItem(sourceKey))
      // Returning from another reader can restore a frozen page with stale IDs.
      window.addEventListener('pageshow',event=>{
        if(!event.persisted||!carry)return
        try{selection=list(sessionStorage.getItem(sourceKey))}catch{carry=false}
        syncCount()
        window.FinKoreSearch?.restoreSources?.()
      })
    }catch{carry=false}
  }
  return [...selection]
}

export function canCarrySources(){return carry}

export function syncCount(){
  const n=sourceIds().length
  for(const node of document.querySelectorAll('[data-hn-count]'))node.textContent=n
}

export function saveSources(ids){
  if(selection?.length===ids.length&&selection.every((id,i)=>id===ids[i]))return
  selection=[...ids]
  if(carry)try{
    if(ids.length)sessionStorage.setItem(sourceKey,JSON.stringify(ids))
    else sessionStorage.removeItem(sourceKey)
  }catch{carry=false}
  syncCount()
}

// SPDX-License-Identifier: MPL-2.0
// Shared navigation. Reader-specific tools and the public index stay on demand.
'use strict'

// The static popover stays usable on file URLs, where module imports are blocked.
if (location.protocol !== 'file:') {
const root=document.getElementById('hn')
const dialog=root.querySelector('#hn-dialog')
const panel=dialog.querySelector('[data-hn-panel]')
const heading=dialog.querySelector('#hn-heading')
const dismiss=dialog.querySelector('[data-hn-close]')
const directory=panel.querySelector('.hn-menu')
const sectionTabs=dialog.querySelector('.hn-modes')
const compact=root.querySelector('[data-hn-compact]')
const titles={sections:'Explore FinKore',topics:'Explore FinKore',paths:'Explore FinKore',research:'Research & Evidence',core:'FinKore Core',about:'About FinKore',search:'Search the archive',context:'On this page'}
const styles=new Map()
let opener,sourceTools,revision=0

function stylesheet(name){
  if(!styles.has(name)){
    const sheet=document.createElement('link')
    const base=document.querySelector('link[href^="css/header.css"]')
    sheet.rel='stylesheet'
    sheet.href=base.href.replace('header.css',name+'.css')
    const ready=new Promise((resolve,reject)=>{
      sheet.onload=resolve
      sheet.onerror=()=>{styles.delete(name);sheet.remove();reject(Error('Missing panel stylesheet'))}
    })
    styles.set(name,ready)
    document.head.append(sheet)
  }
  return styles.get(name)
}

// Opening Search from its own header must not discard in-memory drafts.
function navigateSearch(href){
  if(!window.FinKoreSearch?.navigate)return false
  const url=new URL(href,location.href)
  if(url.origin!==location.origin||url.pathname!==location.pathname)return false
  close()
  window.FinKoreSearch.navigate(url)
  return true
}

function updateSourceCount(){
  import('./search-sources.js').then(tools=>{
    sourceTools=tools
    tools.syncCount()
  }).catch(()=>{}) // A missing notebook must leave navigation available.
}

function close(){
  if(!dialog.open)return
  revision++
  dialog.close()
  dialog.querySelector('.hn-modes')?.remove()
  panel.replaceChildren()
  opener?.setAttribute('aria-expanded','false')
  // An orientation change can hide the mobile opener while a panel is open.
  const fallback=compact.hidden?'[data-hn-expanded]':'[data-hn-compact]'
  const target=opener?.getClientRects().length?opener:root.querySelector(fallback+' .hn-logo')
  target.focus({preventScroll:true})
  opener=null
}
function fit(){
  if(!dialog.open)return
  const screen=window.visualViewport
  dialog.style.setProperty('--hn-height',(screen?.height??innerHeight)+'px')
  dialog.style.setProperty('--hn-offset',(screen?.offsetTop??0)+'px')
  const anchor=(compact.hidden?root.querySelector('[data-hn-expanded]'):compact).getBoundingClientRect()
  dialog.style.setProperty('--hn-start',Math.max(0,anchor.bottom)+'px')
}
async function openPanel(mode,trigger){
  if(!Object.hasOwn(titles,mode))return
  const token=++revision
  if(!dialog.open){
    opener=trigger??document.activeElement
    if(opener?.matches('[data-hn-open]'))opener.setAttribute('aria-expanded','true')
  }
  dialog.dataset.mode=mode
  heading.textContent=titles[mode]
  dialog.querySelector('.hn-modes')?.remove()
  panel.replaceChildren()
  if(!dialog.open)dialog.showModal()
  fit()
  dialog.scrollTop=0
  dismiss.focus({preventScroll:true})
  if(mode==='sections'){
    dismiss.before(sectionTabs)
    panel.append(directory)
    // Opening the directory must never wait for the Search client or its index.
    updateSourceCount()
    return
  }
  const status=document.createElement('p')
  status.setAttribute('role','status')
  status.textContent='Loading…'
  panel.append(status)
  const search=mode==='search'
  try{
    if(mode==='context'){
      const [render,tools]=await Promise.all([context(),import('./search-sources.js')])
      if(token===revision){render(panel);tools.syncCount()}
      return
    }
    if(search){
      const [tools]=await Promise.all([import('./instant-search.js'),stylesheet('instant-search')])
      if(token!==revision)return
      sourceTools=tools
      tools.mountSearch(panel,close)
      tools.syncCount()
    }else{
      const menu=await import('./header-menus.js')
      if(token!==revision)return
      menu.renderMenu(panel,mode)
      dialog.querySelector('.hn-modes [aria-pressed=true]')?.focus({preventScroll:true})
      updateSourceCount()
    }
  }catch{
    if(token!==revision)return
    panel.innerHTML='<p role="status">This panel could not load. <a href="search.html">Open Search</a> or use the section links.</p>'
  }
}

// Reading shortcuts are needed on a deep link or as reading starts. Start
// fetching on intent, before a touch or wheel crosses the full masthead.
let contextual
function context(){
  contextual??=import('./header-context.js')
    .then(({initContext})=>initContext(root,openPanel,close))
    .catch(error=>{contextual=null;throw error})
  return contextual
}
function prepare(){context().catch(()=>{})}
if(location.hash||scrollY)prepare()
else for(const type of ['touchstart','wheel','scroll','keydown']){
  window.addEventListener(type,prepare,{once:true,passive:true})
}
// If a reader already opened the native menu, let that interaction finish.
function enhance(){
  dialog.removeAttribute('popover')
  for(const control of root.querySelectorAll('[popovertarget]'))control.removeAttribute('popovertarget')
  sectionTabs.remove()
  directory.remove()
  root.dataset.ready=''
}
if('popover' in dialog && dialog.matches(':popover-open')){
  dialog.addEventListener('toggle',function finish(){
    if(dialog.matches(':popover-open'))return
    dialog.removeEventListener('toggle',finish)
    enhance()
  })
}else enhance()
root.addEventListener('click',event=>{
  if(!root.hasAttribute('data-ready')||event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return
  const tab=event.target.closest('[data-hn-mode]')
  if(tab){
    event.preventDefault()
    openPanel(tab.dataset.hnMode)
    return
  }
  const trigger=event.target.closest('[data-hn-open]')
  if(trigger){
    event.preventDefault()
    openPanel(trigger.dataset.hnOpen,trigger)
    return
  }
  const link=event.target.closest('#hn-dialog a')
  if(!link||!dialog.open)return
  if((link.hasAttribute('data-full')||link.getAttribute('href').startsWith('search.html'))&&navigateSearch(link.href))event.preventDefault()
  else if(link.target!=='_blank')close()
})
dismiss.addEventListener('click',close)
// Native search fields consume the first Escape when they contain text.
dialog.addEventListener('keydown',event=>{
  if(dialog.open&&event.key==='Escape'&&!event.isComposing){
    event.preventDefault()
    close()
  }
})
dialog.addEventListener('cancel',event=>{event.preventDefault();close()})
dialog.addEventListener('click',event=>{
  if(event.target!==dialog)return
  const rect=dialog.getBoundingClientRect()
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)close()
})
document.addEventListener('keydown',event=>{
  if(!root.hasAttribute('data-ready')||event.defaultPrevented||event.isComposing||event.repeat||event.altKey||event.shiftKey||event.target.isContentEditable||
     event.target.closest('input,textarea,select,[role=textbox]')||document.querySelector('dialog[open]'))return
  const open=event.metaKey||event.ctrlKey?event.key.toLowerCase()==='k':event.key==='/'
  if(!open)return
  event.preventDefault()
  const bar=compact.hidden?'[data-hn-expanded]':'[data-hn-compact]'
  openPanel('search',root.querySelector(bar+' [data-hn-open=search]'))
})
window.addEventListener('resize',fit)
window.visualViewport?.addEventListener('resize',fit)
window.visualViewport?.addEventListener('scroll',fit)
window.addEventListener('pageshow',()=>sourceTools?.syncCount())
window.addEventListener('pagehide',close)
}

// SPDX-License-Identifier: MPL-2.0
// Searches an explicitly public same-site index in the visitor's browser.
// It collects no visitor data and defines or executes no financial behavior.
(() => {
  const form=document.getElementById('search-form'),input=document.getElementById('search-query'),collection=document.getElementById('search-collection'),results=document.getElementById('search-results'),status=document.getElementById('search-status')
  if(!form||!input||!collection||!results||!status)return
  let entries=[],state='loading',requested=false
  const normalize=text=>String(text).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  const validHref=value=>typeof value==='string'&&/^[a-z0-9][a-z0-9-]*\.html(?:#[a-zA-Z0-9_.-]+)?$/.test(value)
  function render(){
    requested=true
    if(state!=='ready'){status.textContent=state==='failed'?'Search is unavailable. Browse the public collections below; missing data is not a zero-result search.':'Search is loading the public index. Browse the collections below while it loads.';return}
    const terms=normalize(input.value).trim().split(/\s+/).filter(Boolean),chosen=collection.value
    const matches=entries.filter(e=>(!chosen||e.collection===chosen)&&terms.every(term=>normalize([e.title,e.excerpt,e.keywords].join(' ')).includes(term)))
    results.replaceChildren();status.textContent=`${matches.length} matching ${matches.length===1?'result':'results'}${matches.length>40?'; showing the first 40. Refine your query.':'.'}`
    if(!matches.length){const p=document.createElement('p');p.textContent='No matching results. Try a broader subject or another collection.';results.append(p);return}
    for(const e of matches.slice(0,40)){
      const article=document.createElement('article'),meta=document.createElement('p'),title=document.createElement('h2'),anchor=document.createElement('a'),excerpt=document.createElement('p')
      meta.className='meta';meta.textContent=e.collection;anchor.href=e.href;anchor.textContent=e.title;title.append(anchor);excerpt.textContent=e.excerpt;article.append(meta,title,excerpt);results.append(article)
    }
  }
  form.addEventListener('submit',event=>{event.preventDefault();render()});input.addEventListener('input',render);collection.addEventListener('change',render)
  const params=new URLSearchParams(location.search);input.value=params.get('q')??'';if([...collection.options].some(o=>o.value===params.get('collection')))collection.value=params.get('collection')
  fetch('data/search-index.json',{credentials:'omit'}).then(response=>{if(!response.ok)throw new Error('Unavailable');return response.json()}).then(data=>{
    if(data.schema_version!=='1.0.0'||!Array.isArray(data.entries)||data.entries.some(e=>!validHref(e.href)||!['title','excerpt','collection','keywords'].every(k=>typeof e[k]==='string')))throw new Error('Unsupported public index')
    entries=data.entries;state='ready';if(requested||input.value.trim()||collection.value)render()
  }).catch(()=>{state='failed';status.textContent='Search is unavailable. Browse the public collections below; missing data is not a zero-result search.';results.replaceChildren()})
})()

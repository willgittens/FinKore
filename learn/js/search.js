// SPDX-License-Identifier: MPL-2.0
// Searches and ranks an explicitly public same-site index in the visitor's browser.
// It collects no visitor data and defines or executes no financial behavior.
(() => {
  const form=document.getElementById('search-form'),input=document.getElementById('search-query'),collection=document.getElementById('search-collection'),results=document.getElementById('search-results'),status=document.getElementById('search-status')
  if(!form||!input||!collection||!results||!status)return
  let entries=[],state='loading',requested=false
  const normalize=text=>String(text).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim()
  const validHref=value=>typeof value==='string'&&/^[a-z0-9][a-z0-9-]*\.html(?:#[a-zA-Z0-9_.-]+)?$/.test(value)
  const words=text=>text.split(/[^\p{L}\p{N}]+/u).filter(Boolean)
  const compareText=(a,b)=>a<b?-1:a>b?1:0
  // Boundaries distinguish a complete phrase from a partial-token search. Partial
  // queries still match through AND substring matching across all indexed fields.
  function phrase(text,query){
    let at=text.indexOf(query)
    while(at!==-1){
      if((!at||!/[\p{L}\p{N}_]/u.test(text[at-1]))&&(at+query.length===text.length||!/[\p{L}\p{N}_]/u.test(text[at+query.length])))return true
      at=text.indexOf(query,at+1)
    }
    return false
  }
  function prepare(entry){
    const title=normalize(entry.title),excerpt=normalize(entry.excerpt),keywords=normalize(entry.keywords),content=normalize(entry.content??''),headings=(entry.headings??[]).map(normalize),identifiers=(entry.identifiers??[]).map(normalize)
    return {entry,title,excerpt,keywords,content,headings,identifiers,titleWords:Math.max(1,words(title).length),all:[title,excerpt,keywords,content,...headings,...identifiers].join(' ')}
  }
  function rank(record,query,terms){
    if(!query)return []
    const titleHits=terms.filter(term=>record.title.includes(term)).length
    // Lexicographic priorities avoid a long body or repeated keywords defeating
    // an exact title/identifier. URLs are used only to break otherwise equal ties.
    return [Number(record.identifiers.includes(query)),Number(record.title===query),Number(phrase(record.title,query)),Number(record.headings.includes(query)),Number(record.headings.some(h=>phrase(h,query))),titleHits/terms.length,titleHits/record.titleWords,Number(phrase(record.excerpt,query)||phrase(record.keywords,query)),terms.filter(term=>record.excerpt.includes(term)||record.keywords.includes(term)).length,Number(phrase(record.content,query)),terms.filter(term=>record.content.includes(term)).length]
  }
  function render(){
    requested=true
    if(state!=='ready'){status.textContent=state==='failed'?'Search is unavailable. Browse the public collections below; missing data is not a zero-result search.':'Search is loading the public index. Browse the collections below while it loads.';return}
    const query=normalize(input.value),terms=[...new Set(query.split(' ').filter(Boolean))],chosen=collection.value
    const matches=entries.filter(record=>(!chosen||record.entry.collection===chosen)&&terms.every(term=>record.all.includes(term))).map(record=>({record,score:rank(record,query,terms)})).sort((a,b)=>{
      for(let i=0;i<a.score.length;i++)if(a.score[i]!==b.score[i])return b.score[i]-a.score[i]
      return compareText(a.record.title,b.record.title)||compareText(a.record.entry.href,b.record.entry.href)
    }).map(match=>match.record.entry)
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
    const stringList=value=>Array.isArray(value)&&value.every(item=>typeof item==='string')
    if(!['1.0.0','1.1.0'].includes(data.schema_version)||!Array.isArray(data.entries)||data.entries.some(e=>!validHref(e.href)||!['title','excerpt','collection','keywords'].every(k=>typeof e[k]==='string')||['headings','identifiers'].some(k=>data.schema_version==='1.1.0'?!stringList(e[k]):e[k]!==undefined&&!stringList(e[k]))||(data.schema_version==='1.1.0'?typeof e.content!=='string':e.content!==undefined&&typeof e.content!=='string')))throw new Error('Unsupported public index')
    entries=data.entries.map(prepare);state='ready';if(requested||input.value.trim()||collection.value)render()
  }).catch(()=>{state='failed';status.textContent='Search is unavailable. Browse the public collections below; missing data is not a zero-result search.';results.replaceChildren()})
})()

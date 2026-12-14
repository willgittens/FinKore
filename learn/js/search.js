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
  const questionWords=new Set('a an are as can da das de do dos does e em how i is o os para por que should the to um uma what when where which who why'.split(' '))
  const commonWords=new Set([
    'about after again all also am any at before being but by could did even for from get got had has have if into it its just may me more my no of off on one only or other our out over same so some still than that their them then there these they this those through too up us was we were will with would you your',
    'ao aos apos antes ate com como depois essa esse esta este foi ja mais mas meu minha nao nos onde ou pela pelo qual quais quando sem seu sua tem ter tudo voce',
  ].join(' ').split(' '))
  // Match simple inflections on the fallback path while keeping strict matching as entered.
  function termKey(word){
    const singular=word.length>4?word.replace(/ies$/,'y').replace(/(ss|ch|sh|x|z)es$/,'$1').replace(/([^siu])s$/,'$1'):word
    return singular.length>3?singular.replace(/(.{3})(ing|ed)$/,'$1').replace(/([bdfgmnprt])\1$/,'$1').replace(/e$/,''):singular
  }
  const trimPunctuation=text=>text.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,'')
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
    const topicWords=new Set(words(title+' '+keywords).map(termKey))
    const summaryWords=new Set(words(excerpt).map(termKey))
    const bodyWords=new Set(words([content,...headings].join(' ')).map(termKey))
    return {topicWords,summaryWords,bodyWords,entry,title,excerpt,keywords,content,headings,identifiers,titleWords:Math.max(1,words(title).length),all:[title,excerpt,keywords,content,...headings,...identifiers].join(' ')}
  }
  function rank(record,query,terms){
    if(!query)return []
    const titleHits=terms.filter(term=>record.title.includes(term)).length
    // Lexicographic priorities avoid a long body or repeated keywords defeating
    // an exact title/identifier. URLs are used only to break otherwise equal ties.
    return [Number(record.identifiers.includes(query)),Number(trimPunctuation(record.title)===query),Number(phrase(record.title,query)),Number(record.headings.includes(query)),Number(record.headings.some(h=>phrase(h,query))),Number(phrase(record.keywords,query)),titleHits/terms.length,titleHits/record.titleWords,Number(phrase(record.excerpt,query)),terms.filter(term=>record.excerpt.includes(term)||record.keywords.includes(term)).length,Number(phrase(record.content,query)),terms.filter(term=>record.content.includes(term)).length]
  }
  function compareMatches(a,b){
    for(let i=0;i<a.score.length;i++)if(a.score[i]!==b.score[i])return b.score[i]-a.score[i]
    return compareText(a.record.title,b.record.title)||compareText(a.record.entry.href,b.record.entry.href)
  }
  function partialMatches(records,query){
    // Short topic searches and identifier-like inputs retain their original semantics.
    if(query.split(' ').length<4||/\b(?:[a-z][a-z\d.-]*-\d{3,}|finkore[._][\w.]+)\b/u.test(query))return []
    const terms=[...new Set(words(query).filter(word=>
      word.length>=3&&/\p{L}/u.test(word)&&!questionWords.has(word)&&!commonWords.has(word)
    ).map(termKey))]
    const minimumHits=Math.max(2,Math.floor(terms.length/4))
    if(terms.length<minimumHits)return []
    const weighted=terms.map(term=>{
      const frequency=records.filter(record=>record.topicWords.has(term)||record.summaryWords.has(term)||record.bodyWords.has(term)).length
      // Repeated corpus terms carry less weight. A rare word cannot dominate the whole query.
      return {term,weight:1+Math.min(2,Math.log1p(records.length/(1+frequency)))}
    })
    const matches=[]
    for(const record of records){
      const hits=weighted.map(({term,weight})=>({
        weight,
        field:record.topicWords.has(term)?3:record.summaryWords.has(term)?2:record.bodyWords.has(term)?1:0,
      })).filter(hit=>hit.field)
      if(hits.length<minimumHits||!hits.some(hit=>hit.field>=2))continue
      const score=hits.reduce((total,{weight,field})=>total+weight*field,0)
      matches.push({record,score:[score]})
    }
    matches.sort(compareMatches)
    // Drop weak matches when another record has substantially better query coverage.
    return matches.filter(match=>match.score[0]>=matches[0].score[0]*0.55)
  }
  function render(){
    requested=true
    if(state!=='ready'){status.textContent=state==='failed'?'Search is unavailable. Browse the public collections below; missing data is not a zero-result search.':'Search is loading the public index. Browse the collections below while it loads.';return}
    const query=trimPunctuation(normalize(input.value)),chosen=collection.value
    const tokens=[...new Set(query.split(' ').map(trimPunctuation).filter(Boolean))]
    const topicTerms=tokens.filter(term=>!questionWords.has(term))
    const terms=topicTerms.length?topicTerms:tokens
    const inCollection=entries.filter(record=>!chosen||record.entry.collection===chosen)
    const strict=inCollection.filter(record=>terms.every(term=>record.all.includes(term))).map(record=>({record,score:rank(record,query,terms)})).sort(compareMatches)
    const matches=(strict.length?strict:partialMatches(inCollection,query)).map(match=>match.record.entry)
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

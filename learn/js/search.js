// SPDX-License-Identifier: MPL-2.0
// Searches and ranks an explicitly public same-site index in the visitor's browser.
// It collects no visitor data and defines or executes no financial behavior.
(() => {
  const form=document.getElementById('search-form')
  const input=document.getElementById('search-query')
  const collection=document.getElementById('search-collection')
  const results=document.getElementById('search-results')
  const status=document.getElementById('search-status')
  if(!form||!input||!collection||!results||!status)return

  const declaredIndex=document.currentScript?.getAttribute('data-index')??null

  const resultLimit=40
  const compareText=(a,b)=>a<b?-1:a>b?1:0
  const normalize=text=>String(text).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase()
    .replace(/[\u2010-\u2015\u2212]/g,'-').replace(/\s+/g,' ').trim()
  const trimPunctuation=text=>text.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,'')
  const words=text=>text.match(/(?<![\p{L}\p{N}])[-+]?\d+(?:\.\d+)?|[\p{L}\d]+/gu)??[]
  const phraseText=tokens=>' '+tokens.join(' ')+' '
  const identifierPattern=/\b[a-z][a-z0-9]*(?:-[a-z0-9]+)*-\d{3,}(?:\.\d+)?\b/gu
  const operationPattern=/\bfinkore(?:[._][a-z][a-z0-9_]*){2,}\b/gu
  const casePattern=/\b[a-z][a-z0-9]*(?:\.[a-z][a-z0-9-]*)+-\d{3,}(?![\w-]|\.[\w-])/gu
  const recordOrder=(a,b)=>compareText(a.title,b.title)||compareText(a.entry.href,b.entry.href)
  const validHref=value=>typeof value==='string'&&/^[a-z0-9][a-z0-9-]*\.html(?:#[a-zA-Z0-9_.-]+)?$/.test(value)
  const commonWords=new Set([
    'a about after again all also am an any are as at before be being but by can could did do does even find for from get got had happen happens has have how i if in inspected into is it its just know may me more my no of off on one only or other our out over same should so some still supposed than that the their them then there these they this those through to too up us use was we were what when where whether which who why will with would you your',
    'aos ao apos ate antes com como da das de depois do dos e em essa esse esta este foi ja mais mas meu minha nao nos o os onde ou para pela pelo por qual quais quando que sem seu sua tem ter tudo um uma voce',
  ].join(' ').split(' '))

  function termKey(word){
    if(!/^\p{L}+$/u.test(word))return word
    const singular=word.length>4?word.replace(/ies$/,'y').replace(/(ss|ch|sh|x|z)es$/,'$1').replace(/([^siu])s$/,'$1'):word
    const root=singular.length>3?singular.replace(/(.{3})(ing|ed)$/,'$1').replace(/([bdfgmnprt])\1$/,'$1').replace(/e$/,''):singular
    if(['approv','approval'].includes(root))return 'approv'
    if(['negat','negation'].includes(root))return 'negat'
    if(['money','monetary'].includes(root))return 'money'
    if(['valid','validity'].includes(root))return 'valid'
    if(['concurrency','concurrent'].includes(root))return 'concurrent'
    if(['recover','recovery'].includes(root))return 'recover'
    if(['complet','completion'].includes(root))return 'complet'
    if(['authoriz','authorization'].includes(root))return 'authoriz'
    return root
  }

  // Related words supply weaker discovery signals. They do not imply that
  // a retry is a replay, a response is settlement, or a failure is a rejection.
  // The cases and evidence questions describe the relationships in context.
  const related=new Map(Object.entries({
    payment:['transfer','charge','invoice'],
    double:['twice','duplicate'],
    approver:['approval','voter'],
    vote:['voter','voting'],
    retain:['preserve'],
    concurrency:['concurrent','competing'],
    transfer:['payment'],
    retry:['replay','repeat'],
    duplicate:['replay','repeat','idempotency'],
    timeout:['interruption','interrupted'],
    confirmation:['response'],
    lost:['missing','interrupted'],
    invoice:['subject'],
    valid:['effective','effectiveness'],
    supplier:['facts','subject'],
    twice:['duplicate','repeat'],
    prove:['evidence','verify'],
    difference:['discrepancy'],
    percent:['percentage'],
    folder:['filesystem'],
    walk:['traverse','traversal'],
    together:['both','combined'],
    supplied:['provided','proposed'],
    new:['proposed'],
    auditor:['audit'],
    hidden:['redacted','redaction'],
    never:['absence','absent'],
    expire:['expiration'],
    moment:['instant'],
    failure:['fail','error'],
    fail:['failure','error','interrupted'],
  }).map(([term,alternatives])=>[termKey(term),alternatives.map(termKey)]))
  // Translate query vocabulary without strengthening unrelated index records.
  // These are search terms, not definitions of financial operations.
  const queryTranslations=new Map(Object.entries({
    aprovacao:'approval', cobranca:'charge', cobrado:'charged', cobrar:'charge',
    duplicidad:'duplicate', duplicad:'duplicate', importar:'import', importacao:'import',
    negacao:'negation', negar:'negate', monetario:'monetary', monetaria:'monetary',
    dinheiro:'money', reconciliacao:'reconciliation',
  }).map(([term,translation])=>[termKey(term),termKey(translation)]))
  const termFrequencies=new Map()
  let entries=[],state='loading',requested=false

  function prepare(entry,termCache){
    const title=normalize(entry.title)
    const keywords=normalize(entry.keywords)
    const excerpt=normalize(entry.excerpt)
    const headings=(entry.headings??[]).map(normalize)
    const identifiers=(entry.identifiers??[]).map(normalize)
    const content=normalize(entry.content??'')
    const terms=new Map()
    const titleTokens=words(title.replace(identifierPattern,''))
    const titleLabel=words(title.split(/[:—]/u,1)[0].replace(identifierPattern,'')).map(termKey)
    const contentTokens=words(content)
    const headingTokens=headings.map(words)
    const keywordTokens=words(keywords.replace(identifierPattern,''))
    const summaryTokens=words(excerpt)
    const technicalText=[title,keywords,excerpt,content,...headings].join(' ')
    const technical=new Set([...(technicalText.match(identifierPattern)??[]),...(technicalText.match(operationPattern)??[]),...(technicalText.match(casePattern)??[])])
    // Requirement headings are inherited section labels. Their prose is useful,
    // but repeated labels should not crowd out the domain reader for broad topics.
    const add=(tokens,weight)=>{
      for(const token of tokens){
        if(!commonWords.has(token)){
          let key=termCache.get(token)
          if(key===undefined){key=termKey(token);termCache.set(token,key)}
          if((terms.get(key)??0)<weight)terms.set(key,weight)
        }
      }
    }
    add(contentTokens,1)
    add(contentTokens.slice(0,95),2)
    add(summaryTokens,3)
    add(keywordTokens,4)
    for(const tokens of headingTokens)add(tokens,identifiers.length||headingTokens.length>12?2:4)
    add(titleTokens,identifiers.length?2:5)
    for(const key of terms.keys())termFrequencies.set(key,(termFrequencies.get(key)??0)+1)
    return {
      entry,title,terms,identifiers,titleLabel,technical,
      subjectPhrase:!identifiers.length&&titleLabel.length>1?phraseText(titleLabel):null,
      titlePhrase:phraseText(titleTokens),headingPhrases:headingTokens.map(phraseText),keywordPhrase:phraseText(keywordTokens),
      summaryPhrase:phraseText(summaryTokens),bodyPhrase:phraseText(contentTokens),
    }
  }

  function identify(records,query){
    const input=trimPunctuation(query)
    // A dotted vector identifier owns its full token. A hyphenated suffix
    // inside it is never a separate specification identifier.
    const caseId=input.match(casePattern)?.[0]
    if(caseId)return records.filter(record=>record.technical.has(caseId)).sort((a,b)=>
      Number(b.title.startsWith(caseId))-Number(a.title.startsWith(caseId))||recordOrder(a,b)).map(record=>record.entry)
    const embedded=input.match(identifierPattern)?.[0]
    const id=input.includes(' ')&&embedded?embedded:input
    const owners=records.filter(record=>record.identifiers.includes(id))
    const complete=id.startsWith('core-')?/^core-\d{3}\.\d+$/u.test(id):
      /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*-\d{3,}$/u.test(id)
    const operation=/^finkore[._][\w.]+$/u.test(id)
    const operationNamespace=/^finkore\.[a-z][a-z0-9_]*$/u.test(id)
    const prefix=/^[a-z][a-z0-9]*(?:-[a-z0-9.]+)+$/u.test(id)&&!complete
      ?records.filter(record=>record.identifiers.some(identifier=>identifier.startsWith(id))):[]
    if(owners.length||complete||operation||prefix.length){
      const preferred=new Set([...owners,...prefix])
      const partial=operationNamespace?id+'.':prefix.length?id:''
      const mentions=records.filter(record=>!preferred.has(record)&&(record.technical.has(id)||
        (partial&&[...record.technical].some(mention=>mention.startsWith(partial)))))
      return [...[...preferred].sort(recordOrder),...mentions.sort(recordOrder)].map(record=>record.entry)
    }
    // An unrecognized technical reference has no defining result. Do not rank
    // other words from the query as if they were a substitute for that reference.
    return embedded?[]:null
  }

  function ranked(records,query){
    if(!query)return records.map(record=>record.entry)
    const technical=identify(records,query)
    if(technical)return technical
    const tokens=words(query.replace(/\bduas vezes\b/gu,'twice'))
    if(!tokens.length)return []
    const topical=tokens.filter(token=>!commonWords.has(token))
    const meaningful=topical.length>1?topical.filter(token=>token!=='finkore'):topical
    const normalizedTerms=(meaningful.length?meaningful:tokens).map(termKey)
    const keys=[...new Set(normalizedTerms.map(key=>queryTranslations.get(key)??key))]
    const full=phraseText(tokens)
    const focus=phraseText(meaningful)
    const normalizedFocus=meaningful.length>1?phraseText(normalizedTerms):''
    const minHits=keys.length<=3?keys.length:Math.ceil(keys.length/2)
    const last=meaningful.at(-1)
    const queryTerms=keys.map(key=>({
      key,
      alternatives:related.get(key)??[],
      weight:1+Math.min(1.5,Math.log1p(entries.length/(1+(termFrequencies.get(key)??0)))/3),
    }))
    const coveredVocabulary=queryTerms.filter(({key,alternatives})=>
      termFrequencies.has(key)||alternatives.some(alternate=>termFrequencies.has(alternate))).length
    // An unrecognized term can mark a different financial subject. Keep a
    // partial question only when the rest of its vocabulary fits the record.
    const minimum=coveredVocabulary<keys.length?Math.max(minHits,coveredVocabulary):minHits
    const matches=[]
    for(const record of records){
      let hits=0,strongest=0,score=0,exactHits=0
      for(const {key,alternatives,weight} of queryTerms){
        let field=record.terms.get(key)??0
        if(field)exactHits++
        else for(const alternate of alternatives)field=Math.max(field,(record.terms.get(alternate)??0)*0.45)
        if(field){hits++;strongest=Math.max(strongest,field);score+=weight*field}
      }
      // Only a final partially typed word can extend an otherwise exact match.
      // Keep it weaker than a complete word and outside fuzzy question matching.
      if(exactHits===keys.length-1&&last?.length>=3&&last===tokens.at(-1)&&!record.terms.has(keys.at(-1))){
        const start=' '+last
        const titlePrefix=record.titlePhrase.includes(start)
        if(titlePrefix||record.keywordPhrase.includes(start)||record.summaryPhrase.includes(start)||
          record.headingPhrases.some(value=>value.includes(start))||record.bodyPhrase.includes(start)){
          hits++
          exactHits++
          score+=Number(titlePrefix)*0.5+Number(!record.entry.href.includes('#'))
        }
      }
      if(hits<minimum||(!exactHits&&(hits<2||strongest<2))||(hits<keys.length&&strongest<3))continue
      const cited=record.identifiers.length>0
      // Score a phrase once at its strongest location. Copies of headings and
      // excerpts in the reader body must not add another preference.
      const phraseBonus=!cited&&record.titlePhrase===full?65:
        !cited&&keys.length===record.titleLabel.length&&keys.every((key,index)=>key===record.titleLabel[index])?45:
        !cited&&record.titlePhrase.includes(full)?38:
        !cited&&record.headingPhrases.includes(full)?21:
        !cited&&record.headingPhrases.some(value=>value.includes(full))?13:
        record.keywordPhrase.includes(full)?13:
        record.summaryPhrase.includes(full)?9:
        record.bodyPhrase.includes(full)?1.5:0
      if(!phraseBonus&&((keys.length>=3&&strongest<2)||(keys.length<3&&tokens.length>=4&&strongest<3)))continue
      const focused=meaningful.length>1&&focus!==full&&
        (record.titlePhrase.includes(focus)||record.summaryPhrase.includes(focus)||record.keywordPhrase.includes(focus))
      // A question can name a document's subject among its other terms.
      const namedSubject=record.subjectPhrase&&normalizedFocus.includes(record.subjectPhrase)
      matches.push({record,score:score/keys.length+hits/keys.length*4+phraseBonus+Number(focused)*3+Number(Boolean(namedSubject))*4})
    }
    matches.sort((a,b)=>b.score-a.score||recordOrder(a.record,b.record))
    return matches.map(match=>match.record.entry)
  }

  function showSuggestions(){
    const message=document.createElement('p')
    message.textContent='No matching results. Try a shorter financial question, an exact requirement identifier, or a different collection.'
    const browse=document.createElement('p')
    const topics=document.createElement('a'),requirements=document.createElement('a')
    topics.href='evidence.html#engineering-questions';topics.textContent='Browse financial engineering questions'
    requirements.href='specification.html';requirements.textContent='Browse requirements'
    browse.append(topics,' · ',requirements)
    results.append(message,browse)
  }

  function render(){
    requested=true
    if(state!=='ready'){
      status.textContent=state==='failed'?'Search is unavailable. Browse the public collections below; missing data is not a zero-result search.':'Search is loading the public index. Browse the collections below while it loads.'
      return
    }
    const records=collection.value?entries.filter(record=>record.entry.collection===collection.value):entries
    const matches=ranked(records,normalize(input.value))
    results.replaceChildren()
    status.textContent=`${matches.length} matching ${matches.length===1?'result':'results'}${matches.length>resultLimit?`; showing the first ${resultLimit}. Refine your query.`:'.'}`
    if(!matches.length){showSuggestions();return}
    for(const e of matches.slice(0,resultLimit)){
      const article=document.createElement('article'),meta=document.createElement('p'),title=document.createElement('h2'),anchor=document.createElement('a'),excerpt=document.createElement('p')
      meta.className='meta';meta.textContent=e.collection;anchor.href=e.href;anchor.textContent=e.title;title.append(anchor);excerpt.textContent=e.excerpt;article.append(meta,title,excerpt);results.append(article)
    }
  }

  function readLocation(){
    const params=new URLSearchParams(location.search)
    input.value=params.get('q')??''
    const selected=params.get('collection')??''
    collection.value=[...collection.options].some(option=>option.value===selected)?selected:''
  }
  function rememberSearch(){
    if(typeof history==='undefined')return
    const params=new URLSearchParams()
    if(input.value.trim())params.set('q',input.value.trim())
    if(collection.value)params.set('collection',collection.value)
    const query=params.size?'?'+params:''
    if(query!==location.search)history.pushState(null,'','search.html'+query)
  }
  form.addEventListener('submit',event=>{event.preventDefault();rememberSearch();render()})
  input.addEventListener('input',render)
  collection.addEventListener('change',()=>{rememberSearch();render()})
  if(typeof addEventListener==='function')addEventListener('popstate',()=>{readLocation();render()})
  readLocation()
  if(declaredIndex!==null&&!/^data\/search-index\.[a-f0-9]{64}\.json$/u.test(declaredIndex)){
    state='failed'
    render()
    return
  }
  fetch(declaredIndex??'data/search-index.json',{credentials:'omit'}).then(response=>{
    if(!response.ok)throw new Error('Unavailable')
    return response.json()
  }).then(data=>{
    const stringList=value=>Array.isArray(value)&&value.every(item=>typeof item==='string')
    if(!['1.0.0','1.1.0'].includes(data.schema_version)||!Array.isArray(data.entries)||data.entries.some(e=>!validHref(e.href)||!['title','excerpt','collection','keywords'].every(k=>typeof e[k]==='string')||['headings','identifiers'].some(k=>data.schema_version==='1.1.0'?!stringList(e[k]):e[k]!==undefined&&!stringList(e[k]))||(data.schema_version==='1.1.0'?typeof e.content!=='string':e.content!==undefined&&typeof e.content!=='string')))throw new Error('Unsupported public index')
    const termCache=new Map()
    entries=data.entries.map(entry=>prepare(entry,termCache));state='ready';if(requested||input.value.trim()||collection.value)render()
  }).catch(()=>{state='failed';status.textContent='Search is unavailable. Browse the public collections below; missing data is not a zero-result search.';results.replaceChildren()})
})()

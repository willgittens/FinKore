// SPDX-License-Identifier: MPL-2.0
/**
 * This developer tool reads public reader metadata and local artwork and renders
 * the article listing without changing them. It does not define financial behavior.
 */
import {existsSync,readFileSync} from 'node:fs'
import {join} from 'node:path'
import {GUIDES} from './article-reader.js'
import {editorialPath} from './editorial-publications.js'
import {isActivePublicArticle} from './learn-portal-pages.js'
import {renderArticle} from './render-editorial.js'
import {action,edition,escape as esc,extras,highlights,indexRow,modes,picture,settings,tag} from '../../learn/js/article-collection.js'

const labels={technical_case_study:'Case study',engineering_deep_dive:'Engineering deep dive',
  code_comparison:'Code comparison',academic_insight:'Academic insight',methodology:'Methodology',open_question:'Open question'}
const read=(root,path)=>JSON.parse(readFileSync(editorialPath(root,path),'utf8'))
const unique=values=>new Set(values).size===values.length

// Only an opening paragraph from the rendered manuscript. Exclude block quotes,
// participant speech, captions and the surrounding reader's editorial controls.
function excerpt(content,participant){
  const first=content.replace(/<blockquote\b[^>]*>[\s\S]*?<\/blockquote>/g,'').match(/<p>(.*?)<\/p>/)?.[1]
  if(!first || (participant && /[“”]/u.test(first)))return ''
  const plain=first.replace(/<[^>]+>/g,'').replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"')
    .replaceAll('&lt;','<').replaceAll('&gt;','>')
  return plain.slice(0,320).match(/^.*[.!?](?=\s|$)/)?.[0]??''
}

export function articleModel(root,{publications,topics},rendered=new Map(),guide=read(root,'docs/institutional/website/article-index.json')){
  const guides=read(root,GUIDES)
  for(const id of Object.keys(guide.notes)){
    if(!Object.hasOwn(guides,id))throw new Error('Missing registered article guide: '+id)
  }
  const active=publications.filter(isActivePublicArticle).sort((a,b)=>a.id.localeCompare(b.id,'en'))
  if(!unique(active.map(a=>a.id))||!unique(active.map(a=>a.href)))throw new Error('Duplicate article in listing')
  const editions={}
  for(const [name,ids] of Object.entries(guide.editions)){
    if(!unique(ids)||ids.some(id=>!guide.notes[id])||name!=='All'&&!Object.hasOwn(guide.topics,name))throw new Error('Invalid article edition: '+name)
    // An edition preference cannot resurrect a held, withdrawn or missing reader.
    editions[name]=ids.filter(id=>active.some(a=>a.id===id))
  }
  const exists=name=>existsSync(join(root,'learn/img',name+'.webp'))
  const articles=active.map(p=>{
    const {id,title,href,summary}=p
    const note=guide.notes[id]??{}
    const reader=guides[id]
    if(!/^PUB-\d{4}$/.test(id)||!reader||!/^[a-z0-9-]+\.html$/.test(href)||
       note.topics?.some(t=>!Object.hasOwn(guide.topics,t)))throw new Error('Invalid listed article: '+id)
    const keys=Object.keys(guide.topics).filter(t=>guide.topics[t].some(k=>p.topics.includes(k)))
    const subjects=[...new Set([...(note.topics??[]),...keys])]
    if(!subjects.length)subjects.push(topics.find(t=>p.topics.includes(t.id))?.label??reader.name)
    const content=(rendered.get(id)??renderArticle(root,p,publications)).content
    const art=note.art?.includes('/')?note.art:note.art?'article-index/'+note.art:''
    if(art && (!/^(?:articles|article-index|home)\/[a-z-]+$/.test(art)||!note.alt))throw new Error('Invalid article art: '+id)
    const small=art.startsWith('articles/')?'home/'+art.split('/')[1]:art+'-384'
    return {id,title,href,summary,url:new URL(href,'https://finkore.dev/').href,
      format:labels[p.type]??p.type.replaceAll('_',' '),topics:subjects,accent:reader.accent,
      keywords:[reader.name,note.project,...p.topics].join(' '),related:p.related.map(r=>r.id).filter(k=>active.some(a=>a.id===k)),
      author:p.authors.map(a=>a.name).join(', '),participant:reader.person,credits:p.credits.join(' · '),
      extract:excerpt(content,reader.person),bridge:note.bridge??summary,project:note.project,example:note.example,
      art:art&&exists(art)?art:'',small:art&&exists(small)?small:'',alt:note.alt}
  })
  const names=[...new Set([...Object.keys(guide.topics),...articles.flatMap(a=>a.topics)])]
  return {articles,editions,topics:names.filter(t=>articles.some(a=>a.topics.includes(t)))}
}

const options=(list,numeric=true)=>list.map((name,i)=>`<option value="${numeric?i:esc(name)}">${esc(name)}</option>`).join('')
const select=(label,id,list)=>`<label>${label}<select id="${id}">${options(list)}</select></label>`
const dialog=(id,title,body)=>`<dialog id="${id}" aria-labelledby="${id}-title"><div class="inside">
  ${action('×','class="close" aria-label="Close"')}${tag('FinKore  /  Articles')}
  <h2 id="${id}-title">${title}</h2>${body}</div></dialog>`
const promptControls=()=>dialog('builder','Build your <em>prompt.</em>',`
  <div class="editor-grid"><div>
    <div class="apart"><strong id="source-count"></strong>${action('Change +','data-choose')}</div>
    <div id="active"></div>
    ${select('Investigation','goal',modes.map(m=>m[0]))}
    <label>Your question<textarea id="custom" rows="3" autocomplete="off"></textarea></label>
    ${action('Use suggested question','id="original"')}
    <div class="settings">${select('Answer language','language',settings.language)}${select('Audience','audience',settings.audience)}
    ${select('Output','output',settings.output)}${select('Depth','depth',settings.depth)}</div>
    <details><summary>Sources and extra instructions</summary>
      ${select('Source material','material',settings.material)}
      <fieldset><legend>Also include</legend>${extras.map(([name],i)=>`<label><input type="checkbox" value="${i}" ${i?'':'checked'}> ${name}</label>`).join('')}</fieldset>
    </details>
  </div><div>
    <div class="apart"><label for="draft">Editable prompt</label><small id="words" role="status"></small></div>
    <textarea id="draft" autocomplete="off" rows="20" spellcheck="false"></textarea>
    <div class="actions">${action('Copy prompt','id="copyfull" class="primary"')}${action('Download .txt ↓','id="download"')}${action('Reset','id="restore"')}</div>
    <p id="status" role="status"></p><small>Drafts stay in this tab until reload. Nothing is sent automatically.</small>
  </div></div>`)+dialog('sources','Choose your <em>sources.</em>',`
  <p>Choose up to four articles. Move a selection up or down to change its letter.</p>
  <div id="chosen"></div><div id="available"></div>
  <div class="chooser-actions"><p role="status" id="choice-status"></p><div class="actions">
    ${action('Apply','id="apply" class="primary"')}${action('Use editor’s picks','id="suggested"')}
    ${action('Clear','id="wipe"')}${action('Cancel','id="cancel"')}</div></div>`)

export function articleIndex(model,directory){
  const current=edition(model)
  const {cover,trail,features}=highlights(current,'All')
  const formats=[...new Set(model.articles.map(a=>a.format))].sort()
  return `<div class="article-index" data-model="${esc(JSON.stringify(model))}">
    <div id="mast"><h1>Articles<em>.</em></h1><p>Follow a question from the first cent to the final entry.</p></div>
    <div id="topics"><div role="group" aria-label="Editorial topic" data-js>
      ${['All',...model.topics].map(t=>action(t,`data-topic="${esc(t)}" aria-pressed="${t==='All'}"`)).join('')}
    </div><a href="#collection">Article index ↓</a></div>
    <section id="cover" aria-label="In focus">${cover}</section>
    <section id="reading">${trail}</section>
    <section id="ask" data-js aria-labelledby="ask-title">
      <div class="rule"><h2 id="ask-title">Ask <em>your AI</em></h2>${action('Choose articles ＋','data-choose id="manage"')}</div>
      <div class="investigation"><div>
        <div class="actions">${tag('Across articles')}${action('Use suggested sources','id="automatic" hidden')}</div>
        <h3 id="question"></h3><p id="premise"></p>
        <div class="actions">${action('Copy prompt','id="quick" class="primary"')}${action('Review & edit →','id="edit"')}</div>
        <small id="feedback"></small><small id="notice" role="status"></small>
      </div>${picture({art:'article-index/investigate',small:'article-index/investigate-384',alt:'A magnifier links passages in two articles'},'large')}</div>
      <div id="sourcebar"></div><div id="modes" role="group" aria-label="Investigation">
        ${modes.map(([name],i)=>action(name,`data-mode="${i}"`)).join('')}</div>
    </section>
    <section id="featured-investigations"><div id="featured-investigations-title">${features}</div></section>
    <section id="collection" aria-labelledby="index-title">
      <div class="rule"><h2 id="index-title">Article index</h2>${action('Clear filters ×','id="clear"')}</div>
      <div class="filters" data-js>
        <label>Search articles<input type="search" id="term" placeholder="Title, name or keyword" autocomplete="off"></label>
        <label>Topic<select id="topicfilter"><option value="">All topics</option>${options(model.topics,false)}</select></label>
        <label>Format<select id="kindfilter"><option value="">All formats</option>${options(formats,false)}</select></label>
        ${select('Order','sort',['Editor’s order','Title A–Z'])}
      </div>
      <div class="apart"><small id="total" role="status">${current.index.length} articles</small><a href="#ask" data-js id="jump">Ask your AI ↑</a></div>
      <div id="results">${current.index.map(indexRow).join('')}</div>
      <p id="empty" ${current.index.length?'hidden':''}>No articles found. ${action('Clear filters','data-clear')} <a href="#directory">Explore other publications ↓</a></p>
    </section>
    <details id="directory"><summary>Other publications, reading paths &amp; RSS</summary>${directory}</details>
    ${promptControls()}
    ${dialog('gallery','',`<div class="apart">${action('←','id="prev" aria-label="Previous illustration"')}<small id="position" role="status"></small>${action('→','id="next" aria-label="Next illustration"')}</div><div id="scene"></div>`)}
    ${dialog('preview','',`<div id="peek"></div>`)}
  </div>`
}

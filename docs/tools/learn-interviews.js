// SPDX-License-Identifier: MPL-2.0
/**
 * This developer tool reads approved interview text and editorial selections
 * without changing them. It renders a reader and does not define financial behavior.
 */
import guides from '../institutional/website/interviews.json' with {type:'json'}
import {escapeHtml as esc, GITHUB_FILE_BASE_URL} from './build-learn-pages.js'
import {audiences, languages} from '../../learn/js/article.js'

const goals = ['Explain this passage','Compare then and now','Design a test pack','Plan a rollback exercise','Compare two passages','Discuss with my team']
const contexts = ['Interview + link','Interview only','No background']
const slug = /^[a-z][a-z0-9-]*$/
const tag = text => `<p class="rubric">${esc(text)}</p>`
const pad = n => String(n).padStart(2,'0')
const button = (label,attrs) => `<button type="button" data-js ${attrs}>${esc(label)}</button>`
const select = (title,attrs,items) => `<label>${title}<select ${attrs}>${items.map(([value,label]) =>
  `<option value="${esc(String(value))}">${esc(label)}</option>`).join('')}</select></label>`
const settings = (title,id,items) => select(title,`id="${id}"`,[...items.entries()])

// The only source for highlighted speech is a public answer. Exclude headings,
// preambles, editorial notes and italic omission notices from the candidates.
export function validateInterview(markdown, guide) {
  const {chapters, scenes, passages, pair, goals: tasks} = guide
  const answers = markdown.split(/^### .+$/m).slice(1).map(answer => answer.split(/^## |^---$/m)[0]
    .trim().split(/\n\n+/).filter(p => !p.startsWith('*') || p.startsWith('**')))
  const keys = Object.keys(passages)
  const known = id => keys.includes(id)
  const unique = ids => ids.every(id=>slug.test(id)) && new Set(ids).size === ids.length
  const displayed = [...chapters.flatMap(c=>c.passages),guide.extra].filter(Boolean)
  const art = scenes.map(s=>s.art)
  const used = [...art.slice(0,4),...chapters.map(c=>c.scene).filter(Boolean)]
  if (!unique(keys) || !unique(chapters.map(c=>c.id)) || !unique(displayed) ||
      displayed.length !== keys.length || !displayed.every(known) || !unique(art) ||
      !unique(used) || used.length !== art.length || used.some(id=>!art.includes(id)) ||
      scenes.length < 4 || guide.sequence.length !== 3 ||
      scenes.some(s=>!known(s.passage)|| !s.alt || !s.caption || !s.title) ||
      tasks.length !== goals.length || tasks.some(t=>!known(t.passage)||!t.question) ||
      !chapters.length || chapters[0].passages.length!==1 || chapters[0].scene || chapters[0].note ||
      chapters.some(c=>!c.title || !c.passages.length || c.note && (!c.passages.includes(c.note.passage)||!goals[c.note.goal])) ||
      keys.length >= 2 && (pair.length !== 2 || !unique(pair) || !pair.every(known))) {
    throw new Error('Invalid interview chapter, passage, pair or scene reference')
  }
  for (const [id,p] of Object.entries(passages)) {
    if (!p.quote || !p.accent || !p.quote.includes(p.accent) || !p.label || !goals[p.goal] ||
        !answers[p.answer-1]?.some(line=>line.includes(p.quote))) {
      throw new Error('Interview quotation differs from the public answer: '+id)
    }
  }
  if (new Set(Object.values(passages).map(p=>p.quote)).size !== keys.length) throw new Error('Duplicate interview quotation')
}

// Index only the canonical blocks that are displayed in the reading column.
// Keep inline emphasis and links while removing the local prompt controls.
export function interviewTranscript(html) {
  const article = html.match(/<article class="legacy-story" id="transcript"[^>]*>([\s\S]*?)<\/article>/)?.[1] ?? ''
  return [...article.matchAll(/<div class="answer">([\s\S]*?)<\/div>/g)].map(m=>m[1]).join('\n')
    .replace(/<span class="tools" data-js>[\s\S]*?<\/span>/g,'')
    .replace(/<span id="passage-[^>]+>([^<]+)<\/span>/g,'$1')
}

// Maintain the original question order, paragraph boundaries and fragment IDs.
// A chapter can also begin within a response (for example Elaine's test pack).
function interviewBlocks(body, guide) {
  const source = body.replace(/<section class="legacy-(?:conversation|question)">|<\/section>/g,'')
  const blocks = source.match(/<h2\b[^>]*>[\s\S]*?<\/h2>|<h3\b[^>]*>[\s\S]*?<\/h3>|<p>[\s\S]*?<\/p>|<hr \/>/g) ?? []
  if (blocks.join('') !== source.replace(/>\s+</g,'><')) throw new Error('Unsupported interview content')
  const positions = new Map()
  let answer = 0, paragraph = 0
  for (const [index,block] of blocks.entries()) {
    if (block.startsWith('<h3')) { answer++; paragraph=0 }
    else if (block.startsWith('<p>')) paragraph++
    else continue
    positions.set(answer+':'+paragraph,index)
  }
  const starts = guide.chapters.map(c=>{
    const question = guide.passages[c.passages[0]].answer
    return positions.get(question+':'+(c.startParagraph ?? 0))
  })
  const end = blocks.findIndex((b,i)=>i>0 && (b.startsWith('<h2') || b.startsWith('<hr')))
  const split = positions.get('1:'+guide.leadParagraphs)
  if (starts[0]!==1 || split===undefined || split>=(starts[1] ?? end)-1 ||
      starts.some((n,i)=>n===undefined || n>=(starts[i+1] ?? end))) {
    throw new Error('Invalid interview chapter boundaries')
  }
  return {
    title:blocks[0], lead:blocks.slice(1,split+1),
    chapters:starts.map((start,i)=>blocks.slice(i?start:split+1,starts[i+1] ?? end)),
    closing:blocks.slice(end)
  }
}


function dialogs(options, pairSelects) {
  const close = button('×','class="close" aria-label="Close"')
  return `<dialog id="gallery" aria-labelledby="gallery-title"><div class="inside">
    ${close}<p id="counter" class="rubric" role="status"></p>
    <div id="drawing"></div><h2 id="gallery-title"></h2><p id="caption"></p><blockquote id="related"></blockquote>
    <div class="actions">${button('←','id="prev" aria-label="Previous illustration"')}${button('Ask about this passage ↗','id="ask-scene"')}${button('→','id="next" aria-label="Next illustration"')}</div>
  </div></dialog>
  <dialog id="builder" aria-labelledby="editor-title"><div class="inside">
    ${close}${tag('Ask your AI')}<h2 id="editor-title">Explore the interview.</h2>
    <p>Prepare a prompt for your own AI assistant. Nothing is sent from this page. Use synthetic data only.</p>
    <div class="settings">${select('Goal','id="goal" autofocus',options)}${settings('Reply in','language',languages)}
    ${settings('Audience','audience',audiences)}${settings('Context','context',contexts)}</div>
    <div id="excerpt" hidden>${button('Remove','id="remove"')}<strong></strong><p></p></div>
    ${pairSelects ? `<div id="editor-pair" hidden>${pairSelects}</div>` : ''}
    <label>Your question (optional)<textarea id="custom" autocomplete="off" rows="2"></textarea></label>
    <div class="actions"><label for="draft">Your prompt</label>${button('Reset to original','id="reset"')}</div>
    <textarea id="draft" autocomplete="off" spellcheck="false" rows="8"></textarea>
    <div class="actions">${button('Copy prompt','id="copyfull" class="primary"')}${button('Save .txt ↓','id="download"')}<small id="words"></small></div>
    <small role="status" id="status"></small><small>Drafts stay in this tab until you reload.</small>
  </div></dialog>`
}

export function interviewReader(page, markdown, pages, {introduction,portrait,body,chapterLinks,readingMinutes,titleId}) {
  const {name,number} = page.interview
  const guide = guides[number]
  if (!guide) throw new Error('Missing interview selection: '+number)
  validateInterview(markdown,guide)
  const {chapters,passages,scenes} = guide
  const compare = Object.keys(passages).length > 1
  const options = [...goals.entries()].filter(([i])=>compare || i !== 4)
  const interviews = pages.filter(p=>p.presentation==='legacy-interview')
  const next = interviews[(interviews.indexOf(page)+1)%interviews.length]
  const scene = (s,lead=false) => {
    const path = 'img/interviews/'+s.art
    return `<a class="art" href="${path}.webp" data-art="${s.art}" data-passage="${s.passage}" data-title="${esc(s.title)}" data-caption="${esc(s.caption)}" aria-label="Enlarge illustration. ${esc(s.alt)}">
      <img src="${path}.webp" srcset="${path}-384.webp 384w, ${path}.webp 768w" sizes="${lead?'(max-width: 720px) 90vw, 540px':'(max-width: 720px) 44vw, 380px'}" width="768" height="512" alt="${esc(s.alt)}" ${lead?'fetchpriority="high"':'loading="lazy"'} /></a>`
  }
  function quote(id){
    const p = passages[id]
    const context = chapters.find(c=>c.passages.includes(id))?.copy || guide.intro
    return `<span id="passage-${id}" data-quote="${id}" data-label="${esc(p.label)}" data-goal="${p.goal}" data-accent="${esc(p.accent)}" data-context="${esc(context)}">${esc(p.quote)}</span><span class="tools" data-js>${button('Ask about this passage ↗',`data-ask="${id}"`)}${compare?button('＋ Compare',`data-pair="${id}" aria-pressed="false"`):''}</span>`
  }
  const index = `<nav class="contents" aria-label="Interview chapters">${tag('In this interview')}
    ${chapters.map((c,i)=>`<a href="#chapter-${c.id}"><span>${pad(i+1)}</span>${esc(c.title)}</a>`).join('')}
    <a href="#editorial-note-privacy-and-confidentiality">Editorial note ↓</a><a href="#prompt">Ask your AI ↗</a></nav>`
  const film = `<div class="film">${scenes.slice(1,4).map((s,i)=>`<figure>${scene(s)}
    <figcaption><span>${pad(i+1)}</span><div><b>${esc(guide.sequence[i])}</b>${esc(s.caption)}</div></figcaption></figure>`).join('')}</div>`
  const panel = `<section id="prompt" tabindex="-1">${tag('Ask your AI')}<h2>Explore the interview.</h2>
    <div data-js>${select('What would you like to do?','id="intent"',options)}
      <p id="question"></p><div class="tools">${button('Copy prompt','class="primary" id="quick"')}${button('Review & edit','id="edit"')}</div>
      <small id="configuration"></small><small role="status" id="feedback"></small>
    </div><p class="fallback">${esc(guide.goals[0].question)} Explain in plain language. Distinguish the speaker’s words from interpretation.</p></section>`
  const notes = n => n ? `<aside class="note" aria-labelledby="note-${n.passage}">${tag('FinKore reading note')}
    <h3 id="note-${n.passage}"><a href="#passage-${n.passage}">${esc(n.title)}</a></h3><p>${esc(n.body)}</p>
    ${button(goals[n.goal]+' ↗',`data-ask="${n.passage}" data-mode="${n.goal}"`)}</aside>` : ''
  const source = interviewBlocks(body,guide)
  const prose = blocks => `<div class="answer">${blocks.join('\n')}</div>`
  function illustrate(blocks,ids) {
    let html = blocks.join('\n')
    for (const id of ids) {
      const excerpt = esc(passages[id].quote)
      if (html.split(excerpt).length!==2) throw new Error('Missing or ambiguous quotation in interview chapter: '+id)
      html = html.replace(excerpt,()=>quote(id))
    }
    return prose([html])
  }
  const text = chapters.map((c,i)=>{
    const art = c.scene ? scene(scenes.find(s=>s.art===c.scene)) : ''
    const last = i===chapters.length-1
    const heading = tag(pad(i+1)+'  /  '+c.title)
    const voice = last ? `<p class="signature">${esc(name)}</p>` : ''
    const blocks = source.chapters[i]
    if (!i) return `<section id="chapter-${c.id}" class="row lead"><div>${heading}${illustrate(source.lead,c.passages)}</div>${index}</section>
      ${film}<div class="row bridge"><div>${illustrate(blocks,guide.extra?[guide.extra]:[])}
      ${guide.riddle?`<details><summary>Read the question again</summary><p>${esc(guide.riddle)}</p></details>`:''}</div>${panel}</div>`
    const rail = art + notes(c.note)
    return `<section class="row${last?' last':''}" id="chapter-${c.id}"><div>${heading}
      ${illustrate(blocks,c.passages)}${voice}</div>${rail?`<div class="rail">${rail}</div>`:''}</section>`
  }).join('\n')

  const pairSelects = compare ? `<div class="pair">${[0,1].map(i=>`<div>${select('Passage '+(i+1),`data-pos="${i}"`,Object.entries(passages).map(([id,p])=>[id,p.label]))}<p></p></div>`).join('')}</div>` : ''
  const data = {number,name,goals:guide.goals,pair:compare?guide.pair:[],intro:guide.intro}
  const split = name.lastIndexOf(' ')
  return `<div class="interview" data-guide="${esc(JSON.stringify(data))}">
    <div class="trail"><nav aria-label="Publication path"><a href="publications.html">Publications</a> / <a href="legacy.html">Legacy Archive</a> / ${number}</nav>
      <div class="tools">${button('Copy interview link','id="share"')}<a href="#prompt">Ask your AI ↓</a></div></div>
    <small role="status" id="link-status"></small><input type="text" aria-label="Interview link" id="manual-link" readonly hidden />
    <div id="story" tabindex="-1">
      <header class="profile">${scene(scenes[0],true)}<div>${tag('Legacy Archive  /  Interview '+number)}
        <h1 id="${esc(titleId)}">${split<0?'':esc(name.slice(0,split))+' '}<em>${esc(name.slice(split+1))}</em></h1>
        <p>${esc(guide.intro)}</p><div class="byline">In conversation with <b>${esc(name)}</b> · ${readingMinutes} min read</div></div>
      </header>
      <article class="legacy-story" id="transcript" aria-label="FinKore Legacy Archive — Interview #${number}">
        ${prose([source.title])}
        ${text}
        <div class="row closing">${prose(source.closing)}
          <div class="rail"><div class="legacy-record">${portrait}${introduction}</div>
            <details><summary>Question index</summary><nav class="legacy-mobile-index" aria-label="Interview navigation">${chapterLinks}</nav></details>
          </div>
        </div>
      </article>
    </div>
    <div class="row workshop" data-js>
      ${compare?`<section id="compare">${tag('Ask your AI  /  Compare')}<h2>Put two passages side by side.</h2>
        <p>How do these observations connect? What would the comparison change about what you review first?</p>
        ${pairSelects}${button('Compare passages →','class="primary" id="both"')}</section>`:''}
      <section>${tag('Ask your AI  /  More questions')}<h2>Take it back to your team.</h2>
        ${options.map(([i,title])=>button(title+' ↗',`data-task="${i}"`)).join('')}
        <small>Prepare a prompt for your own AI assistant. Nothing is sent automatically.</small></section>
    </div>
    <div class="credits">The interview is reproduced in the original wording. Reading notes and illustrations are editorial interpretations.
      <a href="#editorial-note-privacy-and-confidentiality">Editorial note ↑</a> <a href="#the-interview">Back to the interview ↑</a></div>
    <div class="next">
      ${next.output!==page.output?`<a href="${next.output.slice(6)}"><div>${tag('Next interview  /  '+next.interview.number)}<h2>${esc(guides[next.interview.number].teaser)}</h2>Read the interview →</div>
      <img src="img/interviews/${guides[next.interview.number].scenes[0].art}-384.webp" width="384" height="256" alt="" loading="lazy" /></a>`:''}
      <a href="legacy.html#share-your-story"><div>${tag('Legacy Archive')}<h2>What do you remember about the systems you helped build?</h2>Share your story →</div><img src="img/home/research.webp" width="768" height="512" loading="lazy" alt="" /></a>
    </div>
    <details class="resources"><summary id="legacy-welcome-title">New to FinKore?</summary>
      <a href="evidence.html#engineering-questions">Related evidence</a> <a href="legacy.html#interviews">All interviews</a> <a href="where-to-start.html">Where to start</a>
      <a href="${GITHUB_FILE_BASE_URL}${page.source}" target="_blank" rel="noopener noreferrer">View Markdown source ↗</a>
      <a href="methodology.html">Methodology</a> <a href="about.html#how">Review process</a>
      <a href="transparency.html">Transparency</a> <a href="contributing.html">Contributing</a>
      <a href="licensing.html">Licensing</a> <a href="privacy.html">Privacy</a>
    </details>
    ${compare?`<div id="tray" hidden><span role="status"></span>${button('Choose second →','id="tray-open"')}${button('Clear','id="clear"')}</div>`:''}
    <button id="selection" type="button" aria-keyshortcuts="Alt+a" hidden>Ask about this selection ↗</button>
    ${dialogs(options,pairSelects)}
  </div>`
}

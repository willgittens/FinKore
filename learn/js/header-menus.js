// SPDX-License-Identifier: MPL-2.0
// Shared editorial destinations for the static masthead and its on-demand panels.
export const primary = [
  ['Articles', 'publications.html', ''],
  ['Legacy Archive', 'legacy.html', ''],
  ['Research & Evidence', 'evidence.html', 'research'],
  ['FinKore Core', 'core.html', 'core'],
  ['About', 'about.html', 'about'],
  ['Network', 'network.html', '']
]

const [articles, legacy, research, core, about, network] = primary
const project = 'https://github.com/willgittens/FinKore'
const collections = [
  research, ['Code Evidence', 'code-evidence.html'], ['Academic Evidence', 'academic.html'],
  ['Research Notes', 'research.html'], ['Expert Reviews', 'reviews.html'],
  ['Expert Reviewer Program', 'expert-reviewer-program.html']
]
const foundation = [
  core, ['CoreDoc', 'coredoc.html'], ['Specifications', 'specification.html'],
  ['Conformance', 'conformance.html'], ['Architecture', 'architecture.html'], ['Agentic', 'agentic.html'],
  ['Implementation Guide', 'implementation-guide.html'], ['Release Notes', 'releases.html']
]
const community = [
  ['About FinKore', about[1]], ['Governance', 'governance.html'], ['Roadmap', 'roadmap.html'],
  network, ['Contributing', 'contributing.html'], ['Discussions', project + '/discussions']
]
const groups = [
  ['Publications', 'publications', [articles, legacy]],
  ['Research', 'research', collections, 'research'],
  ['Core', 'core', foundation, 'core'],
  ['Community', 'community', community, 'about']
]
const domains = ['Money','Audit','Workflow','Approvals','Entities']
const topicArt = {
  Money:'money', Workflow:'workflow', Approvals:'approvals',
  Audit:'research', Entities:'entities', Legacy:'legacy'
}
const pathArt = {'failed-transfers':'transfer','repeated-requests':'requests',allocation:'money'}

const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const image = art => `<img alt="" width="480" height="320" src="img/header/${escape(art)}.webp" loading="lazy" decoding="async">`
const tag = text => `<small class="hn-tag">${escape(text)}</small>`
const arrow = `<span aria-hidden="true">→</span>`
function link([name, href], kind, file = globalThis.location?.pathname.split('/').pop()) {
  const external = href.startsWith('https://')
  const current = href === file
  return `<a href="${escape(href)}"${external?' target="_blank" rel="noopener noreferrer"':''}${current?' aria-current="page"':''}>${kind?tag(kind):''}${escape(name)}${external?' ↗':''}</a>`
}
const list = links => `<ul>${links.map(item=>`<li>${link(item)}</li>`).join('')}</ul>`

// The illustrated directory is part of every reader, even without module loading.
// Links work natively and are enhanced in place when the archive is available.
export function sectionDirectory(file) {
  const columns = groups.map(([name, art, links, mode])=>{
    const lead = image(art) + `<strong>${name}<span aria-hidden="true"> ↗</span></strong>`
    const action = `<a href="${links[0][1]}"${mode?` data-hn-mode="${mode}"`:''}>${lead}</a>`
    return `<div class="hn-group">${action}<ul>${links.map(item=>`<li>${link(item,null,file)}</li>`).join('')}</ul></div>`
  }).join('')
  return `<nav class="hn-menu" aria-label="Browse FinKore"><div class="hn-content"><div class="hn-groups">${columns}</div></div>${menuTools()}</nav>`
}

function menuTools() {
  return `<div class="hn-tools">
      <a href="search.html" data-hn-mode="search">Search the archive</a>
      <a href="search.html?panel=sources">Your sources (<span data-hn-count>0</span>)</a>
      <a href="search.html?panel=filters">Advanced filters →</a>
      ${link(['GitHub',project])}
    </div>`
}

function feature(label, art, title, href) {
  return `<a class="hn-feature" href="${escape(href)}">${image(art)}${tag(label)}
    <strong>${escape(title)}${arrow}</strong></a>`
}

function editorial(mode) {
  // A different Core example can hide the split. Keep that exercise intact.
  const split = document.getElementById('split')?.hidden ? 'article-last-cent-policy.html' : 'core.html#split'
  const [strap,title,links,category,related,pick] = {
    core:['Follow the rules','FinKore Core',foundation,'By domain',
      domains.map(name=>[name,`spec-${name.toLowerCase()}.html`]),
      ['money','Who gets the last cent?',split]],
    research:['Inspect the evidence','Research & Evidence',collections,'Reading paths',[],
      ['paper','Inspect the evidence','evidence.html#test']],
    about:['Meet the people','About & Network',community,'Get involved',
      [['Share your experience','network.html#story'],['Read a discussion',project+'/discussions'],['Meet the project','about.html#story']],
      ['community','What counts as the same instruction?',project+'/discussions/29']]
  }[mode]
  return `<div class="hn-editorial"><div>${tag(strap)}<h2>${escape(title)}<span>.</span></h2>${list(links)}</div>
    <div>${tag(category)}${list(related)}</div>
    <div data-hn-pick>${feature('Editor’s pick', ...pick)}</div></div>`
}

const pathLink = slug => 'search.html?path='+encodeURIComponent(slug)+'#paths'
function readingPaths({paths, library}) {
  const available = new Set(library.map(row=>row.uid))
  const guides = paths.filter(path=>path.steps.some(step=>step[2].some(id=>available.has(id))))
  if (!guides.length) return link(['Build a path from your results', 'search.html'])
  return `<div class="hn-guides">${guides.map(({slug,name,question},i)=>`
    <a class="hn-path" href="${pathLink(slug)}">
      ${image(pathArt[slug] || 'archive')}<div>${tag(String(i+1).padStart(2,'0')+' / '+name)}
      <strong>${escape(question)}${arrow}</strong></div>
    </a>`).join('')}</div>`
}

// Select at most one result per type from the real Search facet. A common
// topic is a reading suggestion, never a new evidence or requirement link.
function topicReading(topic, {library, types}) {
  const matches = library.filter(r=>r.topics.includes(topic))
  const rows = matches.filter(r=>!(r.kind==='Articles' && r.href.includes('#')))
  const slug = topic.toLowerCase()
  const candidates = types.map(kind=>{
    const items = rows.filter(r=>r.kind===kind)
    // The title of a case often omits its domain. Prefer an actual case from
    // that domain over a different domain's incidental mention in an excerpt.
    return items.find(r=>r.href===`spec-${slug}.html` || r.path?.startsWith(`conformance/${slug}/`)) ||
      items.find(r=>r.uid.startsWith('source-PUB-')) ||
      items.find(r=>r.title.toLowerCase().includes(slug)) ||
      items.find(r=>r.tags?.includes(slug)) || items[0]
  }).filter(Boolean)
  const [lead, ...others] = candidates.length ? candidates : matches.slice(0, 5)
  const related = others.slice(0, 4).map(r=>link([r.title, r.href], r.kind))
  return `<div>${feature(topic, topicArt[topic], lead.title, lead.href)}
      <a class="hn-explore" href="search.html?topic=${encodeURIComponent(topic)}">Browse ${escape(topic)} ${arrow}</a></div>
    ${related.length?`<div class="hn-related">${tag('Related reading')}${related.join('')}</div>`:''}`
}

function topics(content, archive) {
  const names = Object.keys(topicArt).filter(name=>archive.library.some(row=>row.topics.includes(name)))
  if (!names.length) {
    content.innerHTML = link(['Browse the archive', 'search.html'])
    return
  }
  content.innerHTML = `<div class="hn-topics"><div class="hn-subjects">${tag('Choose a topic')}
      ${names.map(name=>`<button type="button" data-hn-topic="${escape(name)}">${escape(name)}</button>`).join('')}
    </div><div class="hn-reading" aria-live="polite"></div></div>`
  const controls = content.querySelectorAll('[data-hn-topic]')
  function select(name) {
    for (const control of controls) control.setAttribute('aria-pressed',String(control.dataset.hnTopic===name))
    content.querySelector('.hn-reading').innerHTML = topicReading(name,archive)
  }
  for (const control of controls) control.addEventListener('click',()=>select(control.dataset.hnTopic))
  select(names[0])
}

async function archivePanel(content, mode) {
  try {
    const {getArchive} = await import('./instant-search.js')
    const archive = await getArchive()
    if (!content.isConnected) return
    if (mode === 'topics') topics(content, archive)
    if (mode === 'paths') content.innerHTML = readingPaths(archive)
    if (mode === 'research') {
      content.querySelector('.hn-editorial > div:nth-child(2) ul').outerHTML =
        list(archive.paths.map(path=>[path.name,pathLink(path.slug)]))
      const studies = archive.library.filter(r=>r.kind==='Evidence' && r.uid.startsWith('source-PUB-'))
      const file = location.pathname.split('/').pop()
      const current = archive.library.find(row=>row.href===file)
      const pick = studies.find(r=>!r.origins.includes(current?.uid)) || studies[0]
      const card = content.querySelector('[data-hn-pick]')
      if (pick && !card.contains(document.activeElement)) {
        card.innerHTML = feature('Editor’s pick','paper',pick.title,pick.href)
      }
    }
  } catch {
    // The static collection links still work when the index is unavailable.
    if (mode !== 'research') content.innerHTML = `<p role="status">The archive could not load. <button type="button" data-hn-mode="${mode}">Try again</button></p>`
  }
}

export function renderMenu(panel, mode) {
  const menu = document.createElement('nav')
  menu.className = 'hn-menu'
  menu.setAttribute('aria-label','Browse FinKore')
  const secondary = primary.some(item=>item[2]===mode)
  const modes = secondary ? [['sections','← All sections']] :
    [['sections','All sections'],['topics','Topics'],['paths','Reading paths']]
  const tabs=document.createElement('div')
  tabs.className='hn-modes'
  tabs.innerHTML=modes.map(([key,label])=>`<button type="button" data-hn-mode="${key}"${secondary?'':' aria-pressed="'+(mode===key)+'"'}>${label}</button>`).join('')
  panel.closest('dialog').querySelector('[data-hn-close]').before(tabs)
  menu.innerHTML = `<div class="hn-content">${secondary?editorial(mode):'<p role="status">Loading the archive…</p>'}</div>${menuTools()}`
  panel.replaceChildren(menu)
  if (['research','paths','topics'].includes(mode)) archivePanel(menu.querySelector('.hn-content'),mode)
}

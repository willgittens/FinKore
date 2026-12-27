// SPDX-License-Identifier: MPL-2.0
// The compact index follows published sections in the current document.
// Reader controls and the URL parameters identifying their choices stay local.

const ask = ['#ask', 'Ask your AI']
const original = ['#original', 'Full text']
const storyLabels = {
  'who-decides-when-money-has-moved': 'The transfer',
  'why-the-journal-comes-first': 'The journal',
  'what-recovery-showed': 'Evidence',
  'two-errors-two-different-outcomes': 'The rule',
  'what-to-verify-in-a-transfer-test': 'Transfer tests',
  'what-should-the-second-caller-hear': 'The requests',
  'what-stayed-in-the-database': 'Evidence',
  'what-was-the-counter-counting': 'The counter',
  'does-a-trailing-zero-change-the-instruction': 'The amount',
  'what-would-i-check-next-time': 'Next checks'
}

// Each family declares targets in reading order. An omitted label comes
// from a heading or chapter link. Only unanchored sections need a new ID.
const sections = [
  ['.portal-home', [
    ['#featured-investigations', 'Top stories'], ['#financial-questions', 'Research & Evidence'],
    ['#home-legacy', 'Legacy Archive'], ['#architecture-entry', 'FinKore Core']
  ]],
  ['.article-index', [
    ['#topics', 'Topics'], ['#cover', 'Featured'], ['#reading', 'Keep reading'], ask,
    ['#featured-investigations', 'Editor’s picks'], ['#collection', 'Article index'], ['#directory', 'Other publications']
  ]],
  ['.article-reader #who-decides-when-money-has-moved', [
    ['#story', 'The story'], ['#who-decides-when-money-has-moved'], ['#what-recovery-showed'],
    ['#two-errors-two-different-outcomes'], ['#prompt','Ask your AI']
  ]],
  ['.article-reader', [
    ['#story', 'The story'], ['#story > h2[id]'], ['#prompt', 'Ask your AI'],
    ['#team', 'Team review'], ['#recommended-reading', 'Related reading']
  ]],
  ['.legacy-index', [
    ['#hero', 'Featured interview'], ['#interviews', 'Interviews'],
    ['#interviews .filters', 'Topics', 'hn-topics'], ['#share-your-story', 'Share a story'], ['#edit', 'Ask your AI']
  ]],
  ['.interview', [
    ['#story', 'Introduction'], ['#the-interview', 'The interview'], ['#transcript [id^="chapter-"]'],
    ['#follow-up-questions', 'Follow-up'], ['#prompt', 'Ask your AI'], ['#compare', 'Compare passages']
  ]],
  ['.portal-evidence', [
    ['.research > .story', 'Investigation', 'hn-investigation'], ['#test', 'Evidence'], ask,
    ['#challenge', 'Challenge our findings'], ['#library', 'Sources']
  ]],
  ['.core-page', [
    ['#invoice', 'The decision'], ['#cases', 'Cases'], ['#guide', 'CoreDoc'], ask,
    ['.core-page > .directory', 'References', 'hn-references']
  ]],
  ['.doc-page#agentic', [
    ['#operations', 'Operations'], ['#verification', 'Verification'], ['#compare', 'Compare'],
    ['#request', 'The request'], ['#conversation', 'Conversation'], ['#decision', 'Decision'],
    ['#specifications', 'Specifications'], ['#trace', 'Trace the rule'], ['#matrix', 'Cases'],
    ['#proposal', 'Proposal'], ['#checks', 'Checks'], ask, original
  ]],
  ['.doc-page#architecture', [
    ['#handoffs', 'Handoffs'], ['#case', 'Example'], ['#flow', 'Flow'], ['#layers', 'Layers'],
    ['#beside', 'Beside the contract'], ask, original
  ]],
  ['.doc-page#conformance', [
    ['#walkthrough', 'Runner kit'], ['#challenge', 'Challenge'], ['#check', 'Check a result'],
    ['#trace', 'Specification × cases'], ['#investigate', 'Investigate'], ask, original
  ]],
  ['.doc-page#specifications', [
    ['#catalog', 'Specifications'], ['#practice', 'Practice'], ['#cases', 'Conformance'],
    ['#across', 'Compare'], ask, ['#original', 'All domains']
  ]],
  ['.doc-page', [
    ['.doc-page > .mast', 'CoreDoc', 'hn-coredoc'], ['#find', 'Domains'],
    ['#story:not(:has(.unlinked))', 'Principle'], ['#lab', 'Acceptance'], ask
  ]],
  ['.portal-about', [
    ['#what', 'Project'], ['#flow', 'Find your role'], ['#story', 'Our story'], ['#mission', 'Mission'],
    ['#people', 'People'], ['#how', 'How we work'], ['#who', 'Maintainer'], ask, ['#connect', 'Connect']
  ]],
  ['.portal-network', [
    ['#flow', 'Participate'], ['#featured', 'Featured question'], ['#roles', 'Perspectives'],
    ['#story', 'Share a story'], ['#interviews', 'Interviews'], ['#write', 'Contribute'],
    ['#review', 'Review'], ask, ['#join', 'Join']
  ]],
  ['.portal-search', [
    ['#search-form', 'Search'], ['#matches', 'Results'], ['#paths', 'Reading paths'], ask
  ]]
]

function titleFor(node) {
  if (node.id.startsWith('chapter-')) {
    const link = document.querySelector(`.interview .contents a[href="#${CSS.escape(node.id)}"]`)
    return link?.textContent.replace(/^\s*\d+\s*/, '') || node.querySelector('h3')?.textContent
  }
  return storyLabels[node.id] || node.textContent.trim().replace(/\s+/g, ' ')
}

function itemsFor(main, targets) {
  const items = []
  for (const [selector, label, anchor] of targets) {
    for (const [index, node] of main.querySelectorAll(selector).entries()) {
      if (node.closest('dialog') || node.hidden) continue
      if (!node.id) node.id = anchor || 'hn-section-' + (index + 1)
      const box = node.getBoundingClientRect()
      if (!box.height || !box.width) continue
      const title = label || titleFor(node)
      if (title) items.push({node, title, action: node.matches('button'), top: box.top + scrollY})
    }
  }
  return items
}

function element(tag, text = '') {
  const node = document.createElement(tag)
  node.textContent = text
  return node
}

function itemLink(item, index) {
  const link = element(item.action ? 'button' : 'a')
  link.dataset.hnContext = item.node.id
  if (item.action) {
    link.type = 'button'
    link.setAttribute('aria-haspopup', 'dialog')
  } else link.href = '#' + item.node.id
  if (index === undefined) link.append(element('span', item.title))
  else link.append(element('span', String(index + 1).padStart(2, '0')), item.title)
  return link
}

export function initContext(root, openPanel, close) {
  const main = document.querySelector('main')
  const expanded = root.querySelector('[data-hn-expanded]')
  const compact = root.querySelector('[data-hn-compact]')
  const bottom = root.querySelector('[data-hn-bottom]')
  const progress = compact.querySelector('[data-hn-progress]')
  const links = compact.querySelector('[data-hn-links]')
  const current = compact.querySelector('[data-hn-section]')
  const targets = sections.find(([selector]) => document.querySelector(selector))?.[1] ?? [['h2']]
  let items = [], ordered = [], active, start, end, frame, layout = true
  let widths = [], space, gap

  // Measure only when layout changes. The compact strip shows as many
  // adjacent links as fit. The full index remains in the On page panel.
  function measureLinks() {
    compact.removeAttribute('data-overflow')
    for (const link of links.children) link.hidden = false
    space = links.getBoundingClientRect().width
    gap = parseFloat(getComputedStyle(links).columnGap) || 0
    widths = [...links.children].map(link => link.getBoundingClientRect().width)
  }
  function fit() {
    if (!space || !items.length) return
    const overflow = widths.reduce((a,b)=>a+b,0) + gap * (items.length-1) > space
    compact.toggleAttribute('data-overflow',overflow)
    if (overflow) space = links.getBoundingClientRect().width
    const focused = document.activeElement?.dataset.hnContext
    let first = Math.max(0, items.findIndex(item => item.node.id === (focused || active)))
    let remaining = space - widths[first]
    while (first && remaining >= widths[first - 1] + gap) remaining -= widths[--first] + gap
    remaining = space
    for (const [i, link] of [...links.children].entries()) {
      if (i >= first) remaining -= widths[i]
      link.hidden = i < first || remaining < 0
      if (!link.hidden) remaining -= gap
    }
  }
  function highlight() {
    for (const link of root.querySelectorAll('[data-hn-context]')) {
      if (link.dataset.hnContext === active) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    }
    current.textContent = items.find(item => item.node.id === active)?.title || 'On page'
    current.parentElement.setAttribute('aria-label',active ? 'On page · '+current.textContent : 'On page')
    fit()
  }
  function measure() {
    const next = itemsFor(main, targets)
    if (next.length !== items.length || next.some((item, i) => item.title !== items[i].title || item.node !== items[i].node)) {
      links.replaceChildren(...next.map(item => itemLink(item)))
    }
    items = next
    // At large widths an article's reader tools sit beside its prose.
    // Track physical positions separately from the editorial menu order.
    ordered = items.filter(item => !item.action).sort((a,b) => a.top - b.top)
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
    const limit = document.documentElement.scrollHeight - innerHeight
    for (const item of ordered) {
      const margin = parseFloat(getComputedStyle(item.node).scrollMarginTop) || 0
      item.destination = Math.min(limit, item.top - padding - margin)
    }
    start = window.matchMedia('(max-width:899px)').matches ? 70 : 92
    end = main.getBoundingClientRect().bottom + scrollY - innerHeight + bottom.offsetHeight
  }
  function update() {
    frame = null
    if (layout) measure()
    const show = scrollY > start
    const entering = compact.hidden && show
    if (compact.hidden === show) {
      const leaving = show ? expanded : compact
      const focus = leaving.contains(document.activeElement)
      compact.hidden = !show
      expanded.inert = show
      if (focus) (show ? compact : expanded).querySelector('.hn-logo').focus({preventScroll:true})
    }
    if (entering || layout && show) measureLinks()
    const range = end - start
    progress.hidden = range <= 1
    if (show && range > 1) progress.style.transform = 'scaleX(' + Math.max(0, Math.min(1, (scrollY - start) / range)) + ')'
    const threshold = scrollY + compact.offsetHeight + Math.min(75, innerHeight * .12)
    const last = range > 1 && scrollY >= end - 1
    // Technical readers add scroll margins. Two targets may also share a
    // starting position (e.g. the conversation and its first chapter).
    const exact = ordered.find(item => '#' + item.node.id === location.hash && Math.abs(item.destination - scrollY) <= 1)
    const item = exact || (last ? ordered.at(-1) : ordered.findLast(item => item.top <= threshold) || ordered[0])
    if (layout || entering || active !== item?.node.id) {
      active = item?.node.id
      highlight()
    }
    layout = false
  }
  function schedule() {
    if (frame == null) frame = requestAnimationFrame(update)
  }
  function resize() {
    layout = true
    schedule()
  }
  root.addEventListener('click', event => {
    const link = event.target.closest('[data-hn-context]')
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return
    const target = document.getElementById(link.dataset.hnContext)
    if (!target) return
    if (link.closest('dialog')) close()
    if (target.matches('button')) {
      target.click()
      return
    }
    if (target.matches('details')) target.open = true
    // Keep reader query parameters and state when navigating within Search.
    // Other readers retain native fragment handling, including hashchange.
    if (history.state && document.body.classList.contains('portal-search')) {
      event.preventDefault()
      if (location.hash !== link.hash) history.pushState(history.state, '', link.hash)
      target.scrollIntoView()
    }
    if (!target.hasAttribute('tabindex')) {
      target.tabIndex = -1
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), {once:true})
    }
    target.focus({preventScroll:true})
  })
  const observer = new ResizeObserver(resize)
  for (const node of [main, expanded, bottom, links]) observer.observe(node)
  new MutationObserver(resize).observe(main, {subtree:true, childList:true, attributes:true, attributeFilter:['hidden','open']})
  window.addEventListener('resize', resize)
  window.addEventListener('scroll', schedule, {passive:true})
  window.addEventListener('hashchange', schedule)
  window.addEventListener('pageshow', resize)
  document.fonts.ready.then(resize)
  update()

  return function renderContext(panel) {
    const box = element('div')
    box.className = 'hn-context'
    const title = main.querySelector('#who-decides-when-money-has-moved') ? 'The €7 transfer' :
      main.querySelector('h1')?.textContent.trim().replace(/\.$/,'') || document.title
    box.append(element('h3',title))
    if (items.length) {
      const nav = element('nav')
      nav.setAttribute('aria-label', 'Page sections')
      nav.append(...items.map(itemLink))
      box.append(nav)
    }
    const actions = element('div')
    actions.className = 'hn-context-actions'
    const sources = element('a', 'Your sources')
    sources.href = 'search.html?panel=sources'
    const count = element('span','0')
    count.dataset.hnCount = ''
    sources.append(' (',count,')')
    const top = element('a', 'Back to top ↑')
    top.href = '#top'
    top.dataset.hnContext = 'top'
    actions.append(sources, top)
    box.append(actions)
    panel.replaceChildren(box)
    highlight()
  }
}

// SPDX-License-Identifier: MPL-2.0
/**
 * This developer tool renders shared public navigation from the route registry.
 * It reads public routes, writes nothing and does not define financial behavior.
 */
import {primary,sectionDirectory} from '../../learn/js/header-menus.js'
import {ABOUT_ALIASES} from './learn-portal-pages.js'
import {homeLogo} from './learn-presentation.js'
import {GITHUB_PROJECT_URL,escapeHtml} from './build-learn-pages.js'

export const headerStyle = '<link rel="stylesheet" href="css/header.css" /><link rel="stylesheet" href="css/header-menus.css" />'
const shapes = {
  menu:'M3 5h18M3 12h18M3 19h18',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  down:'M6 9l6 6 6-6',
  home:'M3 10l9-7 9 7v11h-7v-7h-4v7H3Z',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  page:'M4 5h1m4 0h11M4 12h1m4 0h11M4 19h1m4 0h11',
}
const icon = name => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><path d="${shapes[name]}"/></svg>`
const control = mode => `data-hn-open="${mode}"${mode==='sections'?' popovertarget="hn-dialog"':''} aria-controls="hn-dialog" aria-expanded="false" aria-haspopup="dialog"`
const trigger = (mode,label,body) => `<button type="button" ${control(mode)} aria-label="${escapeHtml(label)}">${body}</button>`

function section(file) {
  if (/^(article-|topic-|applied-)/.test(file)) return 'publications.html'
  if (file.startsWith('legacy-')) return 'legacy.html'
  if (/^(research|academic|code-evidence|finding-|knowledge|methodology|review|expert-reviewer-program)/.test(file)) return 'evidence.html'
  if (/^(core|spec|architecture|agentic|conformance|implementation|where-to-start|engineering-prompts|releases|responsibilities)/.test(file)) return 'core.html'
  if (/^(founder|governance|roadmap|initiative|transparency|licensing|privacy)/.test(file)) return 'about.html'
  if (file==='contributing.html') return 'network.html'
  return file
}

export function primaryNavigation(path) {
  const file=path.slice(6)
  return `<nav aria-label="Primary navigation">${primary.map(([name,href,mode])=>{
    const active=href===file?' aria-current="page"':href===section(file)?' aria-current="true"':''
    const label=name.replace('Research & Evidence','Research<span> &amp; Evidence</span>').replace('FinKore Core','<span>FinKore </span>Core')
    return `<div data-section="${href.split('.')[0]}"><a href="${href}"${active}>${label}</a>${mode?trigger(mode,'Explore '+name,icon('down')):''}</div>`
  }).join('')}</nav>`
}

export function globalHeader(path) {
  const home=path==='learn/index.html', search=path==='learn/search.html'
  const logo=`<a href="index.html" class="hn-logo" aria-label="FinKore home">${homeLogo()}</a>`
  const github=`<a class="hn-github" href="${GITHUB_PROJECT_URL}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>`
  const find=`<a href="search.html" aria-label="Search" ${control('search')}${search?' aria-current="page"':''}>${icon('search')}<span>Search</span></a>`
  const sections=trigger('sections','All sections',icon('menu')+'<span>All sections</span>')
  return `<header id="top" tabindex="-1"><div id="hn">
    <div data-hn-expanded>
      <div class="hn-mast"><div>${sections}</div>
        ${logo}<div>${find}${github}</div>
      </div>
      ${primaryNavigation(path)}
    </div>
    <div data-hn-compact hidden><div class="hn-strip">
      ${sections}${logo}<nav aria-label="Reading shortcuts" data-hn-links></nav>
      ${trigger('context','On this page','<span data-hn-section>On page</span>'+icon('down'))}
      ${find}${github}
    </div><div data-hn-progress hidden></div></div>
    <nav data-hn-bottom aria-label="Mobile shortcuts">
      <a href="${home?'#top':'index.html'}"${home?' aria-current="page"':''}>${icon('home')}Home</a>
      ${trigger('sections','Sections',icon('grid')+'Sections')}
      ${trigger('search','Search',icon('search')+'Search')}
      ${trigger('context','On page',icon('page')+'On page')}
    </nav>
    <dialog id="hn-dialog" popover aria-labelledby="hn-heading"><div class="hn-dialog-bar"><h2 id="hn-heading">Explore FinKore</h2>
      <div class="hn-modes"><span aria-current="true">All sections</span><a href="publications.html#topics" data-hn-mode="topics">Topics</a><a href="search.html#paths" data-hn-mode="paths">Reading paths</a></div>
      <button type="button" data-hn-close popovertarget="hn-dialog" popovertargetaction="hide" aria-label="Close"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20"/></svg></button></div><div data-hn-panel>${sectionDirectory(path.slice(6))}</div></dialog>
${ABOUT_ALIASES[path]?'':'    <script src="js/header.js" defer></script>'}
  </div></header>`
}

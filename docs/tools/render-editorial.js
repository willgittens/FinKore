// SPDX-License-Identifier: MPL-2.0
/**
 * Renders approved editorial content or explicit local-review views. This developer tool
 * reads sources without changing them and writes nothing. It does not define
 * or execute financial behavior, grant approval, deploy or distribute publications.
 */
import {readFileSync} from 'node:fs'
import {renderLearnMarkdown,GITHUB_FILE_BASE_URL,LEARN_PAGES} from './build-learn-pages.js'
import {editorialPath,publicPublication} from './editorial-publications.js'
import {renderLearnCollectionImage,renderRecommendedReading} from './learn-presentation.js'
import {PORTAL_DOCUMENTS} from './learn-portal-pages.js'
export const htmlEscape=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const a=(href,label)=>`<a href="${htmlEscape(href)}">${htmlEscape(label)}</a>`
// Explicit checklist placement: reverse discovery of the checklist's own
// editorial relation. The guide's accepted body/metadata remain canonical.
export function companionChecklist(p,publications,{review=false}={}){
 if(p.id!=='PUB-0017')return ''
 const checklist=publications.find(c=>c.id==='PUB-0022'&&c.format==='article'&&c.permission==='cleared'&&c.related.some(r=>r.id===p.id&&r.type==='explains'&&r.basis==='editorial')&&((c.visibility==='public'&&['approved','published','corrected'].includes(c.status))||(review&&c.visibility==='review'&&c.status==='awaiting_founder_approval')))
 return checklist?`<section class="article-checklist-resource"><h2>Review checklist</h2><p>${a(checklist.href,checklist.title)} — ${htmlEscape(checklist.summary)}</p></section>`:''
}
export function engineeringPromptLink(p){
 if(!PORTAL_DOCUMENTS.some(d=>d.output==='learn/engineering-prompts.html'))return ''
 const prompt={'PUB-0017':['prompt-auditability','Applied auditability review'],'PUB-0020':['prompt-approval-changes','Changed approval facts'],'PUB-0018':['prompt-ai-boundaries','Financial AI operation boundaries']}[p.id]
 return prompt?`<section class="article-engineering-prompt"><h2>Source-checking prompt</h2><p>${a('engineering-prompts.html#'+prompt[0],prompt[1])}</p></section>`:''
}
export function readingMinutes(body){return Math.max(1,Math.ceil(body.replace(/\[[^\]]+\]\([^)]+\)/g,m=>m.slice(1,m.indexOf(']'))).split(/\s+/).filter(Boolean).length/200))}
const publicationCategories = {
  academic_insight: { label: 'Academic insights', image: 'academic' },
  code_comparison: { label: 'Code comparisons', image: 'code' },
  cross_disciplinary: { label: 'Cross-disciplinary work', image: 'evidence' },
  engineering_deep_dive: { label: 'Engineering deep dives', image: 'implementation-guide' },
  expert_perspective: { label: 'Expert perspectives', image: 'reviews' },
  founder_essay: { label: 'Founder essays', image: 'founder-cases' },
  legacy_insight: { label: 'Legacy insights', image: 'legacy' },
  legacy_interview: { label: 'Legacy interviews', image: 'legacy' },
  methodology: { label: 'Methodology', image: 'methodology' },
  open_question: { label: 'Open questions', image: 'conformance' },
  research_finding: { label: 'Research findings', image: 'evidence' },
  technical_case_study: { label: 'Technical case studies', image: 'founder-cases' }
}

function publicationArtwork(publication) {
  if (publication.status !== 'withdrawn') {
    const interview = LEARN_PAGES.find(page => page.output === 'learn/' + publication.href && page.presentation === 'legacy-interview')
    if (interview?.interview.portrait) {
      return `<img class="publication-portrait" src="${htmlEscape(interview.interview.portrait)}" width="600" height="600" alt="" loading="lazy" decoding="async" />`
    }
    if (publication.id === 'PUB-0023') {
      return '<img src="img/kofbank-case-study.jpg" width="1200" height="630" alt="" loading="lazy" decoding="async" />'
    }
  }
  const image = publication.id === 'PUB-0015' ? 'conformance' : publicationCategories[publication.type]?.image ?? 'publications'
  return renderLearnCollectionImage(image, { thumbnail: true })
}

export function publicationRows(publications, { catalogue = false } = {}) {
  const rows = publications.map(p => {
    const authorNames = p.authors.map(author => author.name)
    const additionalCredits = p.credits.filter(credit => !authorNames.includes(credit))
    const date = p.publication_date ? htmlEscape(p.publication_date) : 'Publication date not recorded'
    const metadata = `<p class="eyebrow">${htmlEscape(p.type.replaceAll('_', ' '))}</p><p class="meta">${htmlEscape(p.id)} · ${date}</p>`
    const topics = p.topics.map(topic => a('topic-' + topic + '.html', topic.replaceAll('-', ' '))).join(' · ')
    const row = catalogue
      ? `<article class="editorial-row publication-row" data-publication-category="${htmlEscape(p.type)}"><div class="publication-row-context"><div class="publication-row-visual">${publicationArtwork(p)}</div><div>${metadata}</div></div>`
      : `<article class="editorial-row"><div>${metadata}</div>`
    const credits = additionalCredits.length ? `<p class="meta">Source credit: ${htmlEscape(additionalCredits.join('; '))}</p>` : ''
    return `${row}<div><h3>${a(p.href, p.title)}</h3><p>${htmlEscape(p.summary)}</p><p class="meta">${htmlEscape(authorNames.join('; '))}</p>${credits}<p>${topics}</p></div></article>`
  })
  return `<div class="editorial-list"${catalogue ? ' id="publication-results"' : ''}>${rows.join('')}</div>`
}

export function renderPublicationCatalogue(publications) {
  const entries = publications.filter(publication => publication.type !== 'project_update')
  const labels = new Map(entries.map(({type}) => [type, publicationCategories[type]?.label ?? type.replaceAll('_', ' ')]))
  const options = [...labels].sort((a,b) => a[1].localeCompare(b[1], 'en'))
    .map(([type, label]) => `<option value="${htmlEscape(type)}">${htmlEscape(label)}</option>`).join('')
  return `<div id="publication-filter" class="publication-filter" hidden>
  <div><label for="publication-category">Filter by category</label>
  <select id="publication-category" aria-controls="publication-results"><option value="all">All categories</option>${options}</select></div>
  <p id="publication-filter-status" class="meta" role="status"></p>
</div>${publicationRows(entries, { catalogue: true })}`
}

function kofbankReadingSections(markdown) {
  // Keep the approved manuscript as the source for receipts and word counts.
  if (/^## /m.test(markdown)) return markdown
  const sections = [
    ['I started my career working with COBOL', 'Who decides when money has moved?'],
    ['KofBank keeps its journal and account balances', 'Why the journal comes first'],
    ['We tried stopping it at several points.', 'What recovery showed'],
    ['There was another test that looked similar', 'Two errors, two different outcomes'],
    ['Melissa put it well in our interview', 'What to verify in a transfer test']
  ]
  for (const [opening, heading] of sections) {
    markdown = markdown.replace(`\n\n${opening}`, `\n\n## ${heading}\n\n${opening}`)
  }
  return markdown
}

export function renderArticle(root,p,publications,{review=false}={}){
 const kofbank = p.id === 'PUB-0023'
 const narrative = kofbank || p.id === 'PUB-0024'
 const body=p.status==='withdrawn'?'':readFileSync(editorialPath(root,p.body),'utf8')
 const doc=p.status==='withdrawn'?{html:'',title:p.title}:renderLearnMarkdown(kofbank ? kofbankReadingSections(body) : body,p.body)
 if(doc.title!==p.title)throw new Error(`Article title differs from metadata: ${p.id}`)
 const articleBody=doc.html.replace(/^<h1\b[^>]*>[\s\S]*?<\/h1>\n?/,'').replaceAll('<div class="core-table">','<div class="core-table" tabindex="0" role="region" aria-label="Scrollable article table">')
 const content = kofbank
   ? articleBody.replace(/<p>(?=The €7 is an editorial illustration\.)/, '<p class="meta article-editorial-credit">')
   : articleBody
 const related=p.related.map(r=>({r,p:publications.find(x=>x.id===r.id)})).filter(x=>x.p)
 const successor=p.superseded_by?publications.find(other=>other.id===p.superseded_by):null
 const supersession=successor?`<aside class="publication-notice"><h2>Superseded interpretation</h2><p>For the current publication, read ${a(successor.href,successor.title)}. This page remains as historical context.</p></aside>`:''
 const notices=p.corrections.map(c=>`<aside class="publication-notice"><h2>${htmlEscape(c.kind.replaceAll('_',' '))}</h2><p><time datetime="${htmlEscape(c.date)}">${htmlEscape(c.date)}</time> · ${htmlEscape(c.summary)}</p></aside>`).join('')
 const draft=review?`<aside class="editorial-review-banner"><strong>Draft for founder review — not public</strong><p>${htmlEscape(p.status.replaceAll('_',' '))} · Permission: ${htmlEscape(p.permission.replaceAll('_',' '))}. Proposed destination: ${htmlEscape(p.href)}. This preview is outside the deployable site.</p></aside>`:''
 const meta=publicPublication(p,{readingMinutes:body?readingMinutes(body):null})
 const summary = htmlEscape(p.summary)
 const description = narrative ? `<meta itemprop="description" content="${summary}" />`
   : `<p class="portal-lead" itemprop="description">${summary}</p>`
 const evidenceNote = narrative ? '' : `<p class="publication-evidence-note">${htmlEscape(p.evidence_status)}</p>`
 const layout = narrative ? 'article-layout article-layout--narrative' : 'article-layout'
 const profile = narrative ? '' : `<aside><h2 class="article-profile-heading">Evidence & attribution</h2><dl class="evidence-profile"><div><dt>Evidence scope</dt><dd>${htmlEscape(p.evidence_status)}</dd></div><div><dt>Source credit</dt><dd>${htmlEscape(p.credits.join('; '))}</dd></div><div><dt>Editorial assistance</dt><dd>${htmlEscape(p.ai_assistance)}</dd></div></dl><nav aria-label="Article topics">${p.topics.map(t=>a('topic-'+t+'.html',t.replaceAll('-',' '))).join('<br />')}</nav></aside>`
 const closingNote = narrative
   ? ''
   : `<section class="article-citation"><h2>Citing this publication</h2><p>${htmlEscape(p.authors.map(a=>a.name).join('; '))}. ${htmlEscape(p.title)}. ${htmlEscape(p.id)}. ${p.publication_date?htmlEscape(p.publication_date):'Publication date not recorded'}. ${review?'Proposed canonical URL':'Canonical URL'}: <code>https://finkore.dev/${htmlEscape(p.href)}</code>.</p><p>Cite original studies for their findings; cite this publication for its own interpretation. Existing licensing and third-party rights remain in force.</p></section>`
 return {metadata:meta,body:`${draft}<header class="container portal-opening${narrative?' article-opening--narrative':''}" itemscope itemtype="https://schema.org/Article" itemid="https://finkore.dev/${htmlEscape(p.href)}#article"><p class="eyebrow">${htmlEscape(p.type.replaceAll('_',' '))}</p><h1 itemprop="headline">${htmlEscape(p.title)}</h1>${description}<p class="meta">${htmlEscape(p.id)} · ${p.authors.map(a=>a.name==='FinKore'?'<span itemprop="author" itemscope itemtype="https://schema.org/Organization" itemid="https://finkore.dev/#initiative"><span itemprop="name">FinKore</span></span>':`<span itemprop="author" itemscope itemtype="https://schema.org/Person"><span itemprop="name">${htmlEscape(a.name)}</span></span>`).join('; ')}${body?' · '+readingMinutes(body)+' min read':''}${p.publication_date?' · <time itemprop="datePublished" datetime="'+htmlEscape(p.publication_date)+'">'+htmlEscape(p.publication_date)+'</time>':' · No publication date asserted'}${p.revision_date?' · Revised <time itemprop="dateModified" datetime="'+htmlEscape(p.revision_date)+'">'+htmlEscape(p.revision_date)+'</time>':''}</p>${evidenceNote}</header><div class="container ${layout}">${profile}<article class="prose">${supersession}${notices}${p.status==='withdrawn'?'<p>This publication was withdrawn. Its stable URL and notice remain; the previous article body is not displayed.</p>':content}${companionChecklist(p,publications,{review})}${engineeringPromptLink(p)}${closingNote}${renderRecommendedReading([{id:'reading-related-publications',layout:'related',label:'Related publications',items:related.map(({p,r})=>({href:p.href,title:p.title,description:r.reason,meta:r.basis+' relationship'}))}])}<p>${a('publications.html','All public publications')} · <a href="${GITHUB_FILE_BASE_URL}CONTRIBUTING.md#contribute-knowledge" target="_blank" rel="noopener noreferrer">Challenge a claim or suggest a correction</a></p></article></div>`}
}
export function renderTopic(topic,publications){return `<header class="container portal-opening"><p class="eyebrow">Reading by subject</p><h1>${htmlEscape(topic.label)}</h1><p class="portal-lead">Available publications connected to this subject. Sharing a topic does not establish an evidentiary relationship.</p></header><section class="container section">${publicationRows(publications)}<p>${a('publications.html','All publications')} · ${a('search.html','Search public knowledge')}</p></section>`}

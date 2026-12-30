// SPDX-License-Identifier: MPL-2.0
/**
 * Builds explicitly selected static public pages and metadata. This developer tool
 * reads canonical sources without changing them. Write mode changes derived Learn
 * outputs, refresh mode writes a narrow public projection, and check mode writes
 * nothing. It does not define or execute financial behavior and cannot grant
 * participant consent, publication permission or independent validation.
 */
import { governanceBody } from '../../learn/js/governance-view.js'
import { roadmapBody } from '../../learn/js/roadmap-view.js'
import { programBody } from '../../learn/js/reviewer-view.js'
import {reviewsReaderScript} from './learn-expert-reviews.js'
import {researchReaderScript} from './learn-research-notes.js'
import {academicFeature,academicReaderScript} from './learn-academic.js'
import {allocationFeature,codeReaderScript} from './learn-code-evidence.js'
import {globalHeader,headerStyle} from './learn-header.js'
import {searchPage,searchArchive} from './learn-search.js'
import {specificationData} from './learn-spec-index.js'
import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync,existsSync,mkdirSync,realpathSync,lstatSync,readdirSync,unlinkSync} from 'node:fs'
import {resolve,relative,dirname,isAbsolute,basename} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {projectResources,renderLearnPlaceholder,renderLearnCollectionImage,renderLearnHeading,renderLearnFooter,renderRecommendedReading} from './learn-presentation.js'
import {PORTAL_PAGES,PORTAL_PATHS,PORTAL_DOCUMENTS,ABOUT_ALIASES,aboutHref,eligibleReadings,isActivePublicArticle} from './learn-portal-pages.js'
import {renderReviewArchive,renderLearnMarkdown,renderLearnOpenGraph,assertArchitectureAcceptance,LEARN_PAGES,GITHUB_FILE_BASE_URL} from './build-learn-pages.js'
import {parseCoreDoc,renderHomeIndex} from './build-learn-coredoc.js'
import {readLearnAssetVersion,versionLearnStylesheets,interactionAssetPath,INTERACTION_ASSETS} from './build-learn-assets.js'
import {compactCodePublication,recordHash} from './code-evidence-publication.js'
import {loadLearnEvidence,requirementClauses} from './learn-evidence.js'
import {publicEditorial,publicPublication,publicationFeed,rejectStaleEditorialOutputs,canonicalRelease} from './editorial-publications.js'
import {study} from '../../learn/js/about-guide.js'
import {networkPage,networkModel} from './learn-network.js'
import {aboutPage} from '../../learn/js/about-view.js'
import {corePage} from './learn-core.js'
import {researchPage} from './learn-research.js'
import {articleIndex,articleModel} from './learn-article-index.js'
import {renderArticle,renderTopic,renderPublicationCatalogue} from './render-editorial.js'
import {validateLearnDiscovery} from './learn-discovery.js'
import {readKnowledge} from './learn-knowledge.js'
import {interviewTranscript} from './learn-interviews.js'
import {renderHome,homeFooter} from './learn-home.js'
import {readPromptLibrary} from './learn-prompts.js'
const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'../..')
export const SELECTION='docs/institutional/website/selection.json'
export const PROJECTION='learn/data/portal-content.json'
const assert=(ok,message)=>{if(!ok)throw new Error(message)}
export const escape=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x
const serialize=x=>JSON.stringify(canonical(x),null,2)+'\n'
const hash=x=>createHash('sha256').update(x).digest('hex')
export function contained(root,path,{missing=false}={}){
 assert(typeof path==='string'&&path&&!isAbsolute(path)&&!path.includes('\\')&&!path.split('/').some(s=>['','.','..'].includes(s)),`Invalid portal path: ${path}`)
 const base=realpathSync(root),target=resolve(base,path);let component=base
 for(const part of path.split('/')){component=resolve(component,part);try{assert(!lstatSync(component).isSymbolicLink(),'Portal symlink components are not supported')}catch(error){if(error.code==='ENOENT')break;throw error}}
 let parent=target
 while(missing&&!existsSync(parent))parent=dirname(parent)
 const rel=relative(base,realpathSync(parent));assert(rel!=='..'&&!rel.startsWith('../')&&!isAbsolute(rel),'Portal path escapes repository');return target
}
const text=(root,path)=>readFileSync(contained(root,path),'utf8')
const json=(root,path)=>JSON.parse(text(root,path))
const localHref=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9-]*\.html(?:#[a-zA-Z0-9_.-]+)?$/.test(x)
const external=(href,label)=>{assert(/^https:\/\/[^\s<>"']+$/.test(href),'Unsafe external portal link');return `<a href="${escape(href)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`}
const link=(href,label,{heading=false}={})=>{href=aboutHref(href);assert(localHref(href),'Invalid local portal destination');return `<a href="${escape(href)}">${heading?renderLearnHeading(label):escape(label)}</a>`}
const repoLink=(path,label)=>external(GITHUB_FILE_BASE_URL+path,label)
const unique=(rows,key,label)=>{const ids=rows.map(x=>x[key]);assert(ids.every(x=>typeof x==='string'&&x)&&new Set(ids).size===ids.length,`Duplicate or missing ${label}`)}
export function section(markdown,heading){
 const lines=markdown.split('\n'),start=lines.findIndex(l=>l===heading);assert(start>=0,`Missing selected section: ${heading}`)
 const level=heading.match(/^#+/)[0].length;let end=start+1
 while(end<lines.length&&!new RegExp(`^#{1,${level}} `).test(lines[end]))end++
 return lines.slice(start+1,end).join('\n').trim()
}
function researchSections(markdown){
 const result=[];let topic='Research'
 for(const line of markdown.split('\n')){
  if(/^## /.test(line))topic=line.slice(3)
  const m=line.match(/^### (REV-\d{4}) — (.+)$/);if(!m)continue
  const body=section(markdown,line),field=name=>body.match(new RegExp(`^- \\*\\*${name}:\\*\\* (.+)$`,'m'))?.[1]??null
  result.push({id:m[1],title:m[2],topic,study:field('Study')?.replaceAll('*',''),version:field('Version'),reading_extent:field('Reading extent'),body})
 }
 return result
}
function selection(root){
 const s=json(root,SELECTION);assert(s.schema_version==='1.0.0'&&Object.keys(s).sort().join(',')==='findings,founder_contributions,headline_metrics,schema_version','Unexpected website selection metadata')
 unique(s.findings,'id','finding identities');unique(s.findings,'path','finding routes')
 for(const f of s.findings){assert(Object.keys(f).sort().join(',')==='id,path,question,title,topic'&&localHref(f.path)&&PORTAL_PAGES.some(p=>p.path===`learn/${f.path}`&&p.kind==='finding'),'Invalid selected finding route/fields');assert([f.title,f.topic,f.question].every(x=>typeof x==='string'&&x.trim()),'Empty selected presentation metadata')}
 assert(new Set(s.headline_metrics).size===s.headline_metrics.length&&new Set(s.founder_contributions).size===s.founder_contributions.length,'Duplicate portal selections');return s
}
export function createPublicProjection(root=ROOT){
 const selected=selection(root),published=json(root,'learn/related-evidence.json'),research=researchSections(text(root,'learn/research.md'))
 loadLearnEvidence(root) // Existing source/fingerprint/safety checks; this is not financial execution.
 const inputs=new Map(),read=path=>{const bytes=readFileSync(contained(root,path));inputs.set(path,hash(bytes));return bytes}
 read(SELECTION);read('learn/related-evidence.json');read('learn/research.md');read('experts/code-evidence/repositories.json')
 unique(published.sources,'id','published source IDs')
 const sources=published.sources.filter(s=>['code','research','legacy'].includes(s.kind)).map(s=>{
  const base={id:s.id,kind:s.kind,title:s.title,authors:s.authors??[],href:s.href,source_path:s.publication_path,limits:s.limits,status:s.status}
  if(s.kind==='code'){
   const bytes=read(s.publication_path),compact=compactCodePublication(bytes,s)
   assert(compact.fingerprint===s.publication_sha256,'Selected code publication changed; review through the existing publication workflow')
   return {...base,paragraphs:compact.publication.explanation,publication:compact.publication,project:s.project,version:s.version,repository:s.repository,commit_sha:s.commit_sha,functions:s.functions,execution_status:s.execution_status}
  }
  if(s.kind==='research'){
   const record=research.find(r=>s.href===`research.html#${r.id.toLowerCase()}`);assert(record,'Selected academic record is missing')
   return {...base,record_id:record.id,topic:record.topic,study:record.study,version:record.version,reading_extent:record.reading_extent,body:record.body}
  }
  assert(localHref(s.href),'Invalid registered interview destination');return base
 })
 const catalog=JSON.parse(read('experts/code-evidence/repositories.json')).libraries
 const projects=catalog.map(p=>({id:p.id,name:p.name,repository:p.repository,editions:p.editions.map(e=>({id:e.id,version:e.version,commit_sha:e.commit_sha,observed_on:e.observed_on,reading_status:e.reading_status}))}))
 const projection={schema_version:'1.0.0',description:'Explicit public projection; original sources, current curation, historical publications and execution evidence retain separate meanings.',source_inputs:[...inputs].sort(([a],[b])=>a.localeCompare(b,'en')).map(([path,sha256])=>({path,sha256})),sources,projects}
 validateProjection(projection);for(const f of selected.findings)assert(sources.some(s=>s.id===f.id&&['code','research'].includes(s.kind)),'Finding is not an eligible published source')
 return projection
}
export function validateProjection(p){
 assert(p.schema_version==='1.0.0'&&Object.keys(p).sort().join(',')==='description,projects,schema_version,source_inputs,sources','Unsupported public projection metadata')
 unique(p.sources,'id','public source IDs');unique(p.projects,'id','project IDs');unique(p.source_inputs,'path','source input paths')
 for(const input of p.source_inputs)assert(Object.keys(input).sort().join(',')==='path,sha256'&&[SELECTION,'learn/related-evidence.json','learn/research.md','experts/code-evidence/repositories.json'].includes(input.path)||Object.keys(input).sort().join(',')==='path,sha256'&&/^experts\/code-evidence\/rules\/CE-RULE-\d{4}\.json$/.test(input.path),'Unexpected public input metadata')
 for(const input of p.source_inputs)assert(/^[0-9a-f]{64}$/.test(input.sha256),'Invalid public input fingerprint')
 const base=['id','kind','title','authors','href','source_path','limits','status']
 for(const s of p.sources){
  const extra=s.kind==='code'?['paragraphs','publication','project','version','repository','commit_sha','functions','execution_status']:s.kind==='research'?['record_id','topic','study','version','reading_extent','body']:[]
  assert(['code','research','legacy'].includes(s.kind)&&Object.keys(s).sort().join(',')===[...base,...extra].sort().join(','),'Restricted or unexpected public source field/kind')
  assert(typeof s.title==='string'&&typeof s.limits==='string'&&Array.isArray(s.authors)&&s.authors.every(a=>typeof a==='string'),'Invalid public source metadata')
  if(s.kind!=='code')assert(localHref(s.href),'Invalid published reader URL')
  assert(s.status==='pending_validation','Unreviewed public assessment status change')
  assert(s.kind==='code'?/^experts\/code-evidence\/rules\/CE-RULE-\d{4}\.json$/.test(s.source_path):s.kind==='research'?s.source_path==='learn/research.md':LEARN_PAGES.some(p=>p.presentation==='legacy-interview'&&p.source===s.source_path),'Unregistered public source path')
  if(s.kind==='code'){assert(/^CE-FINDING-\d{4}$/.test(s.id)&&/^[0-9a-f]{40}$/.test(s.commit_sha)&&/^[\w.-]+\/[\w.-]+$/.test(s.repository)&&!s.repository.includes('..'),'Unpinned public code source');assert(Array.isArray(s.paragraphs)&&s.paragraphs.length>=1&&s.paragraphs.length<=3&&s.paragraphs.every(x=>typeof x==='string'),'Invalid selected explanation')}
 }
 for(const project of p.projects){const p=project;assert(Object.keys(p).sort().join(',')==='editions,id,name,repository'&&/^CE-REPO-\d{4}$/.test(p.id)&&/^[\w.-]+\/[\w.-]+$/.test(p.repository),'Invalid project projection');unique(p.editions,'id','edition IDs');for(const e of p.editions)assert(Object.keys(e).sort().join(',')==='commit_sha,id,observed_on,reading_status,version'&&['complete','partial','not_started'].includes(e.reading_status)&&/^[a-f0-9]{40}$/.test(e.commit_sha),'Invalid edition projection')}
}
const md=(body,path)=>renderLearnMarkdown(`# Selected content\n\n${body}`,path).html.replace(/^<h1\b[^>]*>[\s\S]*?<\/h1>\n?/, '')
const paragraphs=items=>items.map(p=>`<p>${escape(p)}</p>`).join('')
const prose=(body,path)=>`<div class="prose">${md(body,path)}</div>`
const eyebrow=x=>`<p class="eyebrow">${escape(x)}</p>`
const readingContext=(title,body,{id,plain=false}={})=>`<div class="reading-context${plain?' reading-context--text':' split-panel'}"${id?` id="${escape(id)}"`:''}><div class="${plain?'context-heading':'feature-heading'}"><h2>${renderLearnHeading(title)}</h2></div><div class="${plain?'context-copy':'feature-summary'}">${body}</div></div>`
function metricValue(m){
 if(m.value===null)return `Unavailable · ${escape(m.availability.replaceAll('_',' '))}`
 if(m.kind==='ratio')return m.value.percent===null?'Not applicable':`${m.value.numerator} / ${m.value.denominator} <span>(${m.value.percent.toFixed(2)}%)</span>`
 if(typeof m.value==='number')return m.value.toLocaleString('en-US')
 return Object.entries(m.value).map(([k,v])=>`${escape(k)}: ${v}`).join(' · ')
}
function metric(root,id,{detail=false}={}){
 const doc=json(root,'learn/data/metrics.json');assert(doc.schema_version==='0.1.0'&&doc.generation_status==='complete','Metrics are unavailable or unsupported')
 const m=doc.metrics.find(m=>m.id===id);assert(m,'Unknown selected public metric')
 const href=GITHUB_FILE_BASE_URL+'docs/institutional/metrics/metric-definitions.md#'+id.replaceAll('.','-').replaceAll('_','-')
 return `<div class="metric" id="metric-${escape(id.replaceAll('.','-'))}"><strong>${metricValue(m)}</strong><p>${external(href,m.label)}</p>${detail?`<p class="meta">${escape(m.unit)} · ${escape(m.availability)}</p><details><summary>Definition, scope and limits</summary><p>${escape(m.definition)}</p><p>${escape(m.scope)}</p>${paragraphs(m.limitations)}<p>Counting identity: ${escape(m.deduplication)}</p></details>`:''}</div>`
}
function metricStrip(root,ids){return `<div class="metrics-strip">${ids.map(id=>metric(root,id)).join('')}</div><p class="meta">Registered scope; separate counting units. ${link('transparency.html','How these numbers are measured')}</p>`}
function distribution(root,id){
 const m=json(root,'learn/data/metrics.json').metrics.find(m=>m.id===id);assert(m&&m.kind==='distribution'&&m.value,'Missing distribution')
 // Layout widths describe recorded categories only; values come from M05, never raw catalogs.
 const total=Object.values(m.value).reduce((a,b)=>a+b,0)
 return `<div class="distribution" aria-hidden="true">${Object.entries(m.value).filter(([,v])=>v).map(([label,v],i)=>`<span class="segment segment-${i}" style="width:${total?v/total*100:0}%"></span>`).join('')}</div><ul class="distribution-key">${Object.entries(m.value).map(([label,v])=>`<li><span>${escape(label.replaceAll('_',' '))}</span> <strong>${v}</strong></li>`).join('')}</ul>`
}
export function shell(page,body,version){
 const alias=ABOUT_ALIASES[page.path],canonicalPath=alias?'about.html':basename(page.path)
 const scripts={governance:['governance-reader','header'],roadmap:['roadmap-reader'],'reviewer-program':['reviewer-reader'],search:['search'],home:['prompts','transfer']}[page.kind]??[]
 const listing=page.kind==='publications'
 const reader=page.kind==='article' && body.startsWith('<div class="article-reader">')
 const evidence=page.kind==='evidence'
 const core=page.kind==='core'
 const about=page.path==='learn/about.html'
 const network=page.kind==='network'
 const script=page.kind==='academic'?'<script src="js/academic-reader.js" defer></script>':page.kind==='code'?'<script src="js/code-reader.js" defer></script>':network?'<script src="js/network-prompts.js" defer></script><script src="js/network.js" defer></script>':about?'<script src="js/about-prompts.js" defer></script><script src="js/about.js" defer></script>':core?'<script type="module" src="js/core.js"></script>':evidence?'<script type="module" src="js/evidence.js"></script>':listing?'<script src="js/publications.js" defer></script><script type="module" src="js/article-index.js"></script>':reader?'<script type="module" src="js/article.js"></script>':scripts.map(name=>'<script src="js/'+name+'.js" defer></script>').join('')
 const home=page.kind==='roadmap'||page.kind==='reviewer-program'||page.kind==='home'||reader||listing||evidence||core||about||network||page.kind==='search'
 const layout=page.kind==='roadmap' ? ['home','roadmap'] : page.kind==='reviewer-program' ? ['home','reviewer-program'] : page.kind==='search' ? ['home','search-edition'] : network ? ['home','network-edition'] : about ? ['home','about'] : core ? ['home','core'] : evidence ? ['home','evidence'] : listing ? ['home','article-index'] : reader ? ['home','article'] : home ? ['design','home'] : ['portal','design']
 if(page.kind==='governance')layout.push('governance')
 if(page.kind==='academic')layout.push('academic')
 if(page.kind==='code')layout.push('code-evidence')
 const styles=layout.map(name=>`<link rel="stylesheet" href="css/${name}.css" />`).join('')
 return versionLearnStylesheets(`<!doctype html>\n<!-- SPDX-License-Identifier: MPL-2.0 -->\n<!-- Generated by docs/tools/build-learn-portal.js; edit selected canonical sources. -->\n<html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><meta name="theme-color" content="#ffffff" /><title>${escape(page.title)} — FinKore</title><meta name="description" content="${escape(page.description)}" />${renderLearnOpenGraph({title:page.title+' — FinKore',description:page.description,path:page.kind==='home'?'':canonicalPath,type:page.kind==='article'?'article':'website'})}${alias?`<meta name="robots" content="noindex, follow" />${page.kind==='governance'?'':`<meta http-equiv="refresh" content="0; url=${alias}" />`}`:""}<link rel="icon" type="image/png" href="img/Finkore_Favicon.png" /><link rel="stylesheet" href="css/styles.css" />${styles}<link rel="alternate" type="application/rss+xml" title="FinKore publications" href="feed.xml" />${script}${headerStyle}</head><body class="portal-page portal-${page.kind}" itemscope itemtype="https://schema.org/WebSite" itemid="https://finkore.dev/#website"><meta itemprop="name" content="FinKore" /><meta itemprop="url" content="https://finkore.dev/" /><a class="skip-link" href="#main">Skip to content</a>${globalHeader(page.path)}<main id="main">${body}</main>${home?homeFooter():renderLearnFooter()}</body></html>\n`,version)
}

function directory(editorial,entries){
 return `<section class="container section"><h2>${renderLearnHeading('Read the work, with its context.')}</h2><p>Explore investigations, professional accounts and engineering cases. Read the source context and publication history alongside the interpretation.</p>${renderPublicationCatalogue(entries)}<h2 class="section-spacer">${renderLearnHeading('Follow a reading path.')}</h2><ul class="link-directory"><li>${link('topic-money.html','Amounts and the policies behind them')}<span>Allocation, precision and explicit rounding are distinct questions.</span></li><li>${link('topic-financial-history.html','Knowledge across generations')}<span>Read each original professional account with its speaker and scope.</span></li><li>${link('topic-architecture.html','The boundary between a contract and its execution')}<span>Engineering cases and recorded release context.</span></li></ul><h2 class="section-spacer">Browse a subject.</h2><p>${editorial.topics.filter(t=>editorial.publications.some(p=>p.topics.includes(t.id))).map(t=>link('topic-'+t.id+'.html',t.label)).join(' · ')}</p><p><a href="feed.xml">Subscribe through RSS</a>. The feed includes only public records with actual publication dates; undated existing pages remain discoverable here.</p></section>`
}

export function publicationBody(root,editorial,articles){
 const other=editorial.publications.filter(p=>!isActivePublicArticle(p))
 return articleIndex(articleModel(root,editorial,articles),directory(editorial,other)+projectResources())
}

// Index the same complete registry directory regardless of the visible edition.
// This keeps previews, repeated headlines and prompt controls out of global search.
function publicationSearchText(page,editorial){
 return opening('publications',page.title,page.description,{visual:false})+directory(editorial,editorial.publications)
}

// These are existing approved readings, not unpublished application/explorer routes.
export function appliedReading(publications,contextualReadings=[]){
 const ids=['PUB-0012','PUB-0015','PUB-0016']
 const eligible=eligibleReadings(publications)
 const applications=eligible.filter(p=>p.format==='article'&&['applied-auditability.html','applied-monetary-integrity.html'].includes(p.href))
 const rows=[...applications,...ids.map(id=>eligible.find(p=>p.id===id)).filter(Boolean)]
 const explorer=PORTAL_PAGES.find(p=>p.path==='learn/knowledge.html')
 const responsibilities=PORTAL_DOCUMENTS.find(p=>p.output==='learn/responsibilities.html')
 const architecture=PORTAL_DOCUMENTS.find(p=>p.output==='learn/architecture.html')
 // Link the complete, already approved accounts; no quotation or new evidence binding.
 const humanRoutes=new Map([
  ['PUB-0005','legacy-001-elaine-richardson.html'],
  ['PUB-0006','legacy-002-otilia-borges.html'],
  ['PUB-0007','review-001-vandeir-silva.html'],
  ['PUB-0008','founder-cases.html']
 ])
 const humanReadings=[...humanRoutes].map(([id,href])=>eligible.find(p=>p.id===id&&p.href===href&&p.format==='existing_reader')).filter(Boolean)
 const groups=[{id:'applied-knowledge',layout:'applied',label:'Applied knowledge',items:rows.map(p=>({href:p.href,title:p.title,description:p.summary,featured:applications.includes(p),illustration:applications.includes(p)?({'applied-auditability.html':'transparency','applied-monetary-integrity.html':'specification'}[p.href]):undefined}))}]
 if(responsibilities)groups[0].items.push({href:'responsibilities.html',title:responsibilities.title,description:responsibilities.description})
 if(explorer)groups[0].items.push({href:'knowledge.html',title:explorer.title,description:explorer.description})
 if(architecture)groups[0].items.push({href:'architecture.html',title:architecture.title,description:architecture.description})
 if(humanReadings.length)groups.push({id:'professional-accounts',layout:'accounts',label:'Professional accounts and inspectable work',items:humanReadings.map(p=>({href:aboutHref(p.href),title:p.title,description:p.authors.map(a=>a.name+' — '+a.role).join('; ')}))})
 return renderRecommendedReading([...groups,...contextualReadings])
}

function recommendedReading(kind,publications){
 const selections={
  evidence:[['methodology.html','Research method'],['transparency.html','Investigation scope'],['search.html','Search public knowledge']],
  core:[['where-to-start.html','Follow a rounding example'],['implementation-guide.html','Implementation guidance'],['releases.html','Versions and migration']],
  academic:[['research.html','Read all selected considerations'],['finding-precision.html','Explore one evidence profile']],
  network:[['about.html#how','How criticism and corrections are handled'],[GITHUB_FILE_BASE_URL+'SECURITY.md','Security reporting policy']],
  transparency:[['data/metrics.json','Public metrics manifest'],[GITHUB_FILE_BASE_URL+'docs/institutional/metrics/maintenance.md','Generation and non-writing checks'],[GITHUB_FILE_BASE_URL+'docs/institutional/metrics/metric-definitions.md','All definitions and audit']]
 }
 const groups=selections[kind]?[{id:'reading-sources-context',layout:'context',label:'Sources and context',items:selections[kind].map(([href,title])=>({href,title}))}]:[]
 const body=['core','evidence'].includes(kind)?appliedReading(publications,groups):renderRecommendedReading(groups)
 return body?`<div class="container recommended-reading-wrap">${body}</div>`:''
}

function opening(kicker,title,description,{visual=true,image}={}){return `<header class="container portal-opening${visual?' design-hero':''}"><div>${eyebrow(kicker)}<h1>${renderLearnHeading(title)}</h1><p class="portal-lead">${escape(description)}</p></div>${visual?(image??renderLearnPlaceholder()):''}</header>`}
const evidenceCollections=[
 ['code','code-evidence.html','Code Evidence','Implementation choices','Trace the choices real software makes about amounts, rounding, state and failure.'],
 ['academic','academic.html','Academic Research','Arguments and counterpoints','Read attributed considerations, keeping discovery, source access and interpretation separate.'],
 ['legacy','legacy.html','Legacy Archive','Experience across generations','Hear from people who built and maintained financial systems, in their own words.'],
 ['reviews','reviews.html','Expert Reviews','Financial context','Explore existing scoped professional accounts. Consultation is distinct from independent assurance.'],
]

const collections=()=>`<div class="collection-directory">${evidenceCollections.map(([image,href,title,kicker,description])=>`<article>${renderLearnCollectionImage(image,{thumbnail:true})}${eyebrow(kicker)}<h3>${link(href,title)}</h3><p>${escape(description)}</p></article>`).join('')}</div>`

const evidenceQuestions = [
 {
  id:'rounding', title:'How should amounts be rounded?',
  summary:'Preserve exactly representable results. Declare the scale and mode when precision needs to change, and test the rounding boundary.',
  links:[['spec-money-rounding.html#money-rounding-001','Rounding requirement'],['finding-precision.html','Research on calculation scale']],
  keywords:'arredondamento; arredondar valores; escala e modo; arredondamento monetário; how to round money; calculator inputs; construction precision; rounding discrepancy',
 },
 {
  id:'residual-allocation', title:'Who receives the remaining cent?',
  summary:'Check both the total and the ordered shares. Core assigns the remainder in declared order. MoneyPHP’s selected comparison uses largest fractional losses.',
  links:[['spec-money-allocation.html#money-allocation-010','Remainder requirement'],['finding-allocation.html','MoneyPHP comparison']],
  keywords:'residual allocation; remainder distribution; how can residual cents be allocated; centavos residuais; alocação de centavos; rateio de centavos; quem recebe o centavo restante; equal split; divisão em partes iguais; cêntimos',
 },
 {
  id:'rejected-transition', title:'What changes after a rejected transition?',
  summary:'A rejected Core transition preserves its current State. Check the state at rejection so a later repair cannot hide a partial effect.',
  links:[['spec-workflow-transitions.html#workflow-transition-006','State preservation requirement'],['review-001-vandeir-silva.html#er-0001-f03','Scoped review of later recovery'],['article-kofbank-case-study.html#two-errors-two-different-outcomes','Two errors with different financial outcomes in KofBank','PUB-0023']],
  keywords:'failure atomicity; failed operation; what happens when a financial operation fails; what happens after a rejected financial transition; transição rejeitada; falha atômica; atomicidade; operação rejeitada; partial update; committed records',
 },
 {
  id:'non-mutating-validation', title:'How can validation preserve the recorded balance?',
  summary:'A transaction preview may show a proposed balance. Check that committed data stays unchanged and investigate possible external effects separately.',
  links:[['coredoc.html#core-002-2','Non-mutating validation rule'],['spec-entities-validation.html#entity-validation-003','Validation against the complete proposed result']],
  keywords:'transaction preview; dry run; non-mutating validation; prévia de saldo; simulação sem gravação',
 },
 {
  id:'retry-effects', title:'Can I retry without duplicating an effect?',
  summary:'Define which request facts identify a retry and measure the effect at the boundary that matters. A stable response leaves delivery and downstream effects to be checked.',
  links:[['research.html#rev-0002','Bounded request identity'],['research.html#rev-0031','Effect beyond the producer'],['coredoc.html#core-002-3','Core scope for rejected actions'],['review-001-vandeir-silva.html#er-0001-f01','Scoped account of payment completion'],['article-kofbank-case-study.html#what-recovery-showed','What the KofBank recovery showed','PUB-0023'],['article-java-payment-core-case-study.html#what-stayed-in-the-database','What stayed in the Java Payment Core database','PUB-0024']],
  keywords:'retry duplicate; retried request; does retrying repeat the financial effect; retries avoid duplicate financial effects; reprocessar sem duplicar; retentativa; idempotência; efeito duplicado; payment request; missing response; outbox delivery; payment transfer completion; pagamento sem resposta; entrega repetida; cobrança duplicada',
 },
 {
  id:'approval-facts-change', title:'Does an approval still apply after facts change?',
  summary:'If relevant facts or subject revision no longer match, the prior decision cannot satisfy or reject the current requirement. Keep the historical decision available.',
  links:[
   ['article-approval-current-effectiveness.html','Read the invoice example and acceptance cases','PUB-0020'],
   ['coredoc.html#core-004-3','CoreDoc rule on facts and history'],
   ['spec-approvals-validity.html#approval-validity-003','Current-effectiveness requirement'],
   ['spec-approvals-decisions.html#approval-decision-003','Relevant facts in Approval Decisions'],
   ['implementation-guide.html#approval-effectiveness-after-a-fact-change','Implementation examples'],
  ],
  context:[
   ['review-001-vandeir-silva.html#er-0001-f07','Vandeir Silva on the scope of an approval'],
   ['engineering-prompts.html#prompt-approval-changes','Engineering prompt on changed facts'],
   ['https://github.com/willgittens/FinKore/discussions/34','Discuss approval scenarios on GitHub'],
   ['https://github.com/willgittens/FinKore/issues/12','Follow the open guidance issue'],
  ],
  keywords:'approval relevant facts; approval validity; when does an approval remain valid; approval after material facts change; aprovação fatos alterados; validade da aprovação; fatos relevantes mudaram; effective reimbursement approval; reembolso; alteração de valor',
 },
 {
  id:'sequential-approval', title:'Which step is active in a sequential approval?',
  summary:'In a sequential chain, the first applicable requirement without approval governs the current outcome. When that requirement is pending, the chain stays pending and later steps are inactive. Direct external evidence for this case remains open.',
  links:[['spec-approvals-chains.html#approval-chain-010','Sequential chain requirement']],
  keywords:'approval stages; earlier pending step; cadeia de aprovação; ordem das aprovações; etapa pendente',
 },
 {
  id:'approval-fact-missing', title:'What if a required approval fact is missing?',
  summary:'An unavailable required fact causes evaluation to fail or remain unresolved. Test absence separately from a present false or null value.',
  links:[['spec-approvals-conditions.html#approval-condition-006','Unresolved condition requirement'],['article-approval-current-effectiveness.html','Approval evaluation guide','PUB-0020']],
  keywords:'missing approval fact; what happens when approval information is missing; aprovação fato ausente; fatos ausentes; falta informação na aprovação; expense sign-off',
 },
 {
  id:'historical-correction', title:'How can we reconstruct history after a correction?',
  summary:'Preserve the committed original and the relationship to the correcting fact so a reviewer can trace what happened and why.',
  links:[['coredoc.html#core-003-3','Preservation rule'],['review-001-vandeir-silva.html#er-0001-f06','Scoped review of a linked adjustment'],['review-001-vandeir-silva.html#er-0001-f09','Attribution of requests and authorizations'],['article-audit-logs-financial-history.html','Audit history guide','PUB-0019']],
  keywords:'history correction; audit trail; how can historical facts remain reconstructable; what changes can occur after financial commitment; histórico após correção; reconstruir histórico; correção do histórico; edit a committed record; overwrite history; posted entry',
 },
 {
  id:'entity-identity', title:'Which identity survives a financial change?',
  summary:'Preserve stable identity or an explicit identity mapping during migration. Trace committed history to the continuing entity. Compare payment instructions and economic effects separately for duplicates.',
  links:[['spec-entities-identity.html#entity-identity-001','Entity identity requirement'],['coredoc.html#core-005-1','Continuing identity rule'],['review-001-vandeir-silva.html#er-0001-f04','Identity during migration']],
  keywords:'entity identity; stable financial identity; how can financial identity survive migration; identidade da entidade; identidade financeira; identidade estável; duplicação econômica; database migration',
 },
 {
  id:'modernization', title:'What should survive financial modernization?',
  summary:'Recover the original facts, rules, exceptions and expected outcomes before changing representation. The archive offers a practitioner’s account of that work.',
  links:[['legacy-002-otilia-borges.html#4-have-you-ever-been-involved-in-replacing-or-modernizing-an-old-financial-system-what-were-the-biggest-challenges-and-what-lessons-did-you-take-away','Otilia Borges on modernization'],['coredoc.html#core-005-3','Declared facts and context']],
  keywords:'preserving business knowledge; modernization preserving business rules; modernização regras de negócio; preservar conhecimento financeiro; migração',
 },
 {
  id:'consumer-policy', title:'Which financial policies belong to the consumer?',
  summary:'The applicable rules govern observable behavior. The product supplies declared facts, business choices and policies within that contract.',
  links:[['responsibilities.html#boundary-matrix','Responsibility matrix'],['finding-allocation.html','Allocation policy comparison']],
  keywords:'business policy; consumer policy; which financial decisions are consumer policies; política de negócio; política do consumidor; política financeira',
 },
]

export function eligibleQuestionReading(href,id,articles){
 if(!id)return true
 const [path,fragment]=href.split('#')
 const article=articles.get(id)
 if(!article||article.href!==path)return false
 if(fragment){
  const anchors=[...article.content.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1])
  assert(anchors.includes(fragment),`Missing public article question fragment: ${href}`)
 }
 return true
}

function evidenceQuestionDirectory(articles){
 const midpoint=Math.ceil(evidenceQuestions.length/2)
 const readingLinks=links=>links.filter(([href,,id])=>eligibleQuestionReading(href,id,articles))
  .map(([href,label])=>localHref(href)?link(href,label):external(href,label)).join('')
 const items=questions=>`<ul class="link-directory">${questions.map(({id,title,summary,links,context})=>`<li id="${id}"><h3>${escape(title)}</h3><p>${escape(summary)}</p><p>${context?'<strong>Rules and examples</strong><br />':''}${readingLinks(links)}</p>${context?`<p><strong>Professional context and discussion</strong><br />${readingLinks(context)}</p>`:''}</li>`).join('')}</ul>`
 return `<section class="container section" id="engineering-questions"><h2>${renderLearnHeading('Start with an engineering question')}</h2><div class="two-column">${items(evidenceQuestions.slice(0,midpoint))}${items(evidenceQuestions.slice(midpoint))}</div><p>${link('knowledge.html','Follow selected evidence relationships in Knowledge Explorer')}</p></section>`
}

function findingRows(selected,content){return `<div class="editorial-list">${selected.findings.map(f=>{const s=content.sources.find(s=>s.id===f.id);return `<article class="editorial-row"><div>${eyebrow(s.kind==='code'?'Implementation comparison':'Research consideration')}<span class="meta">${escape(f.topic)}</span></div><div><h3>${link(f.path,f.title)}</h3><p>${escape(f.question)}</p><p class="meta">${escape(s.id)} · ${escape(s.status.replaceAll('_',' '))}</p></div></article>`}).join('')}</div>`}
function biography(root,id){
 const path='docs/institutional/founder/communication-assets.md',source=text(root,path);assert(source.includes('**Status: Accepted')&&text(root,'docs/institutional/decision-log.md').includes('> Aceito M06'),'Founder content lacks accepted approval')
 const heading=source.split('\n').find(l=>l.startsWith(`## ${id} — `));assert(heading,'Unknown founder asset');const body=section(source,heading)
 assert(body.startsWith('**Approval:** Accepted'),'Founder asset approval is unavailable')
 return body.split(/\n\n/).slice(1).join('\n\n')
}
function professionalProfile(root,heading){
 const authorization=section(text(root,'docs/institutional/decision-log.md'),'## Founder professional-profile integration')
 assert(authorization.includes('> Quero algo como se fosse um perfil profissional tbm.'),'Founder professional profile lacks its own authorization')
 return section(biography(root,'BIO-PROFILE'),'### '+heading)
}
function lifecycle(){return `<div class="method-cycle"><ol><li><strong>Ask a question</strong><span>State the context, assumptions and what could challenge them.</span></li><li><strong>Investigate sources</strong><span>Code, publications and professional accounts have different scopes.</span></li><li><strong>Separate observation and interpretation</strong><span>Keep source identity, actual access, counterevidence and uncertainty.</span></li><li><strong>Review the intended claim</strong><span>Match expertise and review to consequence. AI assistance is disclosed.</span></li></ol><div class="method-outcomes"><p><strong>Preserve useful knowledge</strong><br />A finding, limitation, rejected hypothesis or open question can stand on its own.</p><p><strong>Evaluate a normative proposal separately</strong><br />CoreDoc alignment, precise specification, cases and maintainer acceptance remain required.</p></div><p class="cycle-return">Feedback and corrections can reopen the question at any stage.</p></div>`}
function researchBody(source){return source.body.replace(/^\*\*Current contract connections:\*\*[\s\S]*$/m,'').trim()}
function promptLibrary(root){
 const source=text(root,'docs/institutional/website/prompt-library.md')
 const icon=paths=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`
 const topics=[
  {id:'core',label:'FinKore core',icon:icon('<path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15"/>')},
  {id:'rules',label:'Financial rules',icon:icon('<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>')},
  {id:'investigations',label:'Investigations',icon:icon('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>')},
  {id:'contribute',label:'Contribute',icon:icon('<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>')}
 ]
 const copyIcon=icon('<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3"/>')
 const sparkle=icon('<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z"/>')
 return `<section class="container prompt-library" id="prompt-library" aria-labelledby="prompt-library-title"><div class="prompt-intro">${eyebrow('Exploration prompts')}<h2 id="prompt-library-title">Start with a<br /><span class="heading-accent">standard prompt.</span></h2><p>Copy a prompt to explore FinKore, its financial rules, investigations or ways to contribute.</p><p>${link('engineering-prompts.html','Open the engineering prompts')} for audit history, changed approvals, AI operation boundaries or the local rounding pilot.</p><div class="prompt-categories" role="group" aria-label="Prompt topics" hidden>${topics.map((t,i)=>`<button type="button" class="prompt-category" aria-pressed="${i===0}" aria-controls="prompt-${t.id}">${t.icon}${t.label}</button>`).join('')}</div></div><div class="prompt-examples">${topics.map(t=>`<article class="prompt-card" id="prompt-${t.id}" aria-label="${t.label} prompt"><p class="prompt-label">${sparkle}<span>${escape(t.label)} / Example prompt</span></p><div class="prompt-content"><blockquote><p>${escape(section(source,'## '+t.label))}</p></blockquote><button type="button" class="prompt-copy" aria-label="Copy ${t.label} prompt" hidden>${copyIcon}<span>Copy prompt</span></button></div><svg class="prompt-tail" viewBox="0 0 36 28" width="36" height="28" aria-hidden="true"><path d="M1 1v24L34 1" fill="#fff" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" /></svg></article>`).join('')}<p class="prompt-status" role="status" aria-live="polite"></p></div></section>`
}
function findingPage(root,page,selected,content){
 const f=selected.findings.find(f=>f.path===basename(page.path)),s=content.sources.find(s=>s.id===f.id);assert(s,'Selected finding is unavailable')
 let body=s.kind==='code'?paragraphs(s.paragraphs):md(researchBody(s),'learn/research.md')
 const profile=`<dl class="evidence-profile"><div><dt>Canonical identity</dt><dd>${escape(s.id)}</dd></div><div><dt>Review status</dt><dd>${escape(s.status.replaceAll('_',' '))}</dd></div><div><dt>Source scope</dt><dd>${escape(s.kind==='code'?`${s.project} ${s.version}, pinned edition`:s.reading_extent)}</dd></div><div><dt>Independent validation</dt><dd>Not established by this publication</dd></div></dl>`
 return opening('Finding / '+f.topic,f.title,f.question,{visual:false})+`<div class="container article-layout"><aside>${profile}<p>${link('methodology.html','How to read this evidence')}</p></aside><article class="prose">${eyebrow(s.kind==='code'?'Selected historical publication':'Attributed source and editorial consideration')}<h2>${escape(s.title)}</h2><p class="meta">${escape(s.status.replaceAll('_',' '))} · ${escape(s.kind==='research'?s.reading_extent:'Pinned, scoped implementation comparison')}</p>${body}<section class="evidence-limit"><h2>Keep the boundary in view</h2><p>${escape(s.limits)}</p>${s.kind==='code'?`<p>This selected interpretation records ${escape(s.execution_status.replaceAll('_',' '))}. Later execution summaries are separate historical observations; this page does not refresh or merge them.</p>`:''}</section><h2>Inspect the source</h2><p>${repoLink(s.source_path,'Canonical evidence record')}${s.kind==='research'?` · ${link(s.href,'Complete published consideration')}`:''}</p>${s.kind==='code'?`<p>Commit <code>${escape(s.commit_sha)}</code>; source investigation and publication are distinct from financial acceptance.</p><ul>${s.functions.map(f=>`<li>${external(f.href,f.name)}</li>`).join('')}</ul>`:''}<h2>Related questions</h2><p>${link(s.kind==='code'?'finding-precision.html':'finding-allocation.html',s.kind==='code'?'How does calculation scale affect monetary meaning?':'Which policy chooses a residual recipient?')}</p><p class="meta">Editorial relationship: a shared question about explicit policy, not an additional accepted normative binding.</p><p>${link('evidence.html','Return to Research & Evidence')}</p></article></div>`
}
function aboutSources(root,selected){
 const assetPath='docs/institutional/founder/communication-assets.md',missionPath='docs/institutional/mission-vision-values.md',mission=text(root,missionPath),portfolioPath='docs/institutional/knowledge-inventory/founder-contributions.md',portfolio=text(root,portfolioPath)
 const introduction=biography(root,'BIO-ABOUT')
 const introductionReceipt=section(text(root,'docs/institutional/decision-log.md'),'## Round 4 founder introduction')
 assert(introductionReceipt.includes('> Aprovo o texto exato para geração local no Learn')&&introductionReceipt.includes(`**Approved text SHA-256:** \`${hash(introduction)}\``),'About introduction lacks exact local approval')
 const profile=heading=>prose(professionalProfile(root,heading),assetPath)
 const focus=['Front-end architecture','Financial workflows','Legacy modernization','AI-assisted engineering','Technical leadership','Product environments']
 const cases={'KI-FOUNDER-0003':'case-a-financial-domain-complexity','KI-FOUNDER-0002':'case-b-engineering-architecture','KI-FOUNDER-0005':'case-c-research-methodology','KI-FOUNDER-0007':'case-d-multidisciplinary-collaboration','KI-FOUNDER-0006':'case-e-legacy-preservation','KI-FOUNDER-0012':'case-f-ai-assisted-engineering'}
 const portfolioPage=PORTAL_DOCUMENTS.find(page=>page.output==='learn/founder-cases.html')
 const caseTitles=new Map([...text(root,portfolioPage.source).matchAll(/^<a id="(case-[^"]+)"><\/a>\n\n### (.+)$/gm)].map(([,id,title])=>[id,title]))
 const entries=selected.founder_contributions.map(id=>{
  const fragment=cases[id],title=caseTitles.get(fragment)
  assert(title&&portfolio.split('\n').some(line=>line.startsWith(`### ${id} — `)),'Unknown selected founder contribution')
  return {id,title,href:'founder-cases.html#'+fragment}
 })
 const repository=renderLearnMarkdown(text(root,'README.md'),'README.md').html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>\n?/,'<span id="finkore" aria-hidden="true"></span>')
 const steps=['Gather evidence','Review the claim','Record the decision','Verify and publish with permission','Reopen when evidence changes']
 const identity=`<h3>What FinKore does</h3>
   ${prose(section(text(root,'docs/institutional/positioning.md'),'## Identity').split('\n\n')[0],'docs/institutional/positioning.md')}
   <div class="responsibility"><span>01</span><h4>Experts</h4>Study software implementations, read research and preserve professional experience. ${link('evidence.html','Explore evidence')}</div>
   <div class="responsibility"><span>02</span><h4>Core</h4>Define financial rules and publish cases engineers can run in their own systems. ${link('core.html','Explore the contract')}</div>
   <div class="responsibility"><span>03</span><h4>Network</h4>Share a source, suggest a correction or join a discussion. ${link('network.html','Contribute a perspective')}</div>
   <h3>Our mission</h3>${prose(section(mission,'## Mission').split('\n\n')[0],missionPath)}
   <h3>Our vision</h3>${prose(section(mission,'## Vision').split('\n\n')[0],missionPath)}`
 const governance=`<h3>How FinKore reviews changes</h3>
   <p>Will Gittens makes final decisions on changes under the contributor policy. The review depends on what the change affects.</p>
   <p>${link('methodology.html','Follow the research method')} ${link('contributing.html','Read the contributor policy')}</p>
   <ol class="review-steps">${steps.map((step,i)=>`<li>0${i+1} ${escape(step)}</li>`).join('')}</ol>
   <p>The maintainer sets the research agenda. Source authors and specialist contributors retain credit for their work.</p>
   <p>${repoLink('docs/governance/README.md','Full governance guide')} ${repoLink('docs/governance/independence-and-continuity.md','Independence and continuity')} ${link('transparency.html','Metrics and their limits')}</p>`
 const bio=`
   <img class="portrait" src="img/bio-will-gittens.jpg" alt="Will Gittens, Founder and Lead Maintainer of FinKore" width="600" height="750" loading="lazy" decoding="async" />
   ${prose(introduction,assetPath)}`
 const career=`<details id="professional-journey"><summary id="career-title">Professional background</summary>
   ${prose(biography(root,'BIO-FINANCE-FIRST'),assetPath)}
   <div id="expertise"><h3 id="expertise-title">Current focus</h3>${profile('Introduction')}
   ${focus.map(heading=>`<h4>${escape(heading)}</h4>${profile(heading)}`).join('')}${profile('FinKore connection')}</div>
 </details>`
 const credits=`<h3>Contributors and sources</h3>
   <p>Software authors, researchers, experienced engineers and financial specialists retain credit for their contributions. Professional accounts and scoped consultation do not establish whole-Core validation.</p>
   <p>${link('legacy.html','Preserved professional experience')} ${link('reviews.html','Scoped specialist perspectives')}</p>`
 const work=`<details id="work"><summary id="work-title">Engineering cases</summary>
   <ul>${entries.map(e=>`<li id="${e.id.toLowerCase()}">${link(e.href,e.title)}</li>`).join('')}</ul>
   <p>${repoLink(portfolioPath,'Complete contribution portfolio')}</p></details>`
 return {identity,governance,bio,career,work,credits,repository}
}

export function aboutContent(root,selected=selection(root),editorial=publicEditorial(root)){
 const includeStudy=editorial.publications.some(p=>p.id===study.id&&p.href===study.href&&isActivePublicArticle(p))
 const {bio,career,work,credits,...sources}=aboutSources(root,selected)
 const profile=`<details><summary>In Will’s words</summary>${bio}${credits}</details>${career}${work}`
 return aboutPage({...sources,profile,includeStudy})
}

// Index the same institutional sources independently of the rotating stories,
// interview prompts and case-study summaries. Those have their own search records.
function aboutSearchText(root,selected){
 const {identity,governance,bio,career,work,credits,repository}=aboutSources(root,selected)
 return `About FinKore <h1>Financial software. Open to investigation.</h1>
   Who maintains FinKore, how we investigate financial software, and how to contribute.
   What we do Who is involved How we work
   <section id="what">${identity}</section>
   <section id="who"><h2>FinKore’s founder</h2><h3>Will Gittens</h3>Founder and Lead Maintainer
   Read the engineering portfolio Connect on LinkedIn ${bio}${career}${work}${credits}</section>
   <section id="how">${governance}</section>
   <h2>Bring a perspective. Challenge an assumption<span>.</span></h2>
   Share a source, point out a gap or describe an engineering decision from your own experience.
   Find a way to contribute Repository introduction and technical scope ${repository}`
}
export function evidenceBody(root,editorial,questionArticles,selected=selection(root),content=json(root,PROJECTION)){
 const publications=editorial.publications
 questionArticles??=new Map(eligibleReadings(publications).filter(p=>p.format==='article')
  .map(p=>[p.id,{href:p.href,content:renderArticle(root,p,publications).content}]))
 const directory=evidenceQuestionDirectory(questionArticles)+`<section class="container section"><h2>${renderLearnHeading('Browse the collections')}</h2>${collections()}<h2 class="section-spacer">${renderLearnHeading('Selected findings')}</h2>${findingRows(selected,content)}${readingContext('How to read a finding',`<p>Each finding links to its source and describes what was examined, how FinKore interpreted it and what limits apply.</p>`)}</section>`+recommendedReading('evidence',publications)
 return researchPage(root,content,json(root,'learn/related-evidence.json'),publications,
  '<!-- reading paths -->'+directory+'<!-- end reading paths -->'+projectResources())
}

// Keep global discovery on the established questions and reading paths. The
// record index and the controls have their own page-local search.
function evidenceSearchText(page,main){
 const directory=main.split('<!-- reading paths -->')[1].split('<!-- end reading paths -->')[0]
 return opening('evidence',page.title,page.description,{image:renderLearnCollectionImage('evidence')})+directory
}
function coreDirectory(publications){
 return `<section class="container section"><div class="core-introduction"><h2>From financial rules to working software</h2><p>The Core describes what your application should do when it handles money, changes financial state, evaluates approvals or preserves audit history. Your team implements and verifies the rules in its chosen technology.</p></div><div class="contract-layers"><article><h3>${link('coredoc.html','CoreDoc')}</h3><p>Foundation-level financial obligations and their rationale.</p></article><article><h3>${link('specification.html','Specifications')}</h3><p>Precise requirements, invariants and portable errors.</p></article><article><h3>${link('conformance.html','Conformance')}</h3><p>Portable inputs and expected observations derived from the specification.</p></article><article><h3>${link('agentic.html','Agentic Contract')}</h3><p>Canonical operation semantics, effects and safety boundaries for machine clients.</p></article></div><h2 class="section-spacer">${renderLearnHeading('Start with a financial problem')}</h2><div class="domain-directory">${[['Money','spec-money.html','Exact amounts, currency, rounding, rates and allocation.'],['Workflow','spec-workflow.html','Permitted changes to financial state and what must stay intact if a change is rejected.'],['Audit','spec-audit.html','Financial audit history, attribution and redaction.'],['Approvals','spec-approvals.html','What a financial approval covers, whether it still applies and how decisions can be combined.'],['Financial Entities','spec-entities.html','Identity, lifecycle, revision and financial evolution.']].map(([name,href,summary])=>`<article><h3>${link(href,name)}</h3><p>${summary}</p></article>`).join('')}</div>${readingContext('Compare expected and observed behavior.',`<p>The published cases describe expected results. Run them in your environment to gather evidence for your implementation.</p><p>${link('where-to-start.html#walk-through-one-rounding-case','Walk through a rounding case')}</p>`)}<p>${repoLink('spec/README.md#scope-discipline-non-normative','Scope and deferred subjects')}</p></section>`+recommendedReading('core',publications)
}
export function coreBody(editorial){
 return corePage(editorial.publications,coreDirectory(editorial.publications)+projectResources())
}

// Keep established public channels searchable independently of the changing feature.
function networkChannels(root){
 return `<section class="container section"><div class="section-intro"><h2>${renderLearnHeading('Ways to contribute')}</h2><p>Bring a financial software question, a useful source or an account of a decision you helped make. Include context and share only material you have permission to publish.</p></div><div class="participation-routes">${[['evidence.html','Implementation or academic evidence','Link the source and explain what you examined and observed.'],['legacy-001-elaine-richardson.html','Read Elaine Richardson’s interview','A first-hand account of mainframes, business rules and migration.'],['reviews.html','A specialist perspective','Identify the question you can address and the limits of your review.'],['contributing.html','Technical work or criticism','Clarify a rule, propose a case, improve documentation or challenge an interpretation.']].map(([href,title,description])=>`<article><h3>${link(href,title)}</h3><p>${description}</p></article>`).join('')}</div><p>${external('https://github.com/willgittens/FinKore/discussions','Join a discussion')}${external('https://github.com/willgittens/FinKore/issues','Report a correction or propose a change')}${link('contributing.html','Read the contribution guide')}</p><p>${external('https://github.com/willgittens/FinKore/discussions/42','Share your experience on GitHub (public)')} Share only context you have permission to make public. You can arrange an interview privately and review the account before deciding whether to approve publication.</p>${readingContext('Review one thing.',prose(section(text(root,'docs/institutional/relaunch/participation.md'),'## Review one thing'),'docs/institutional/relaunch/participation.md'),{id:'scoped-review',plain:true})}${readingContext('Suggest a correction',`<p>Link the claim, explain what is missing and share evidence you can make public. Use the ${repoLink('SECURITY.md','Security Policy')} to report exploitable defects privately.</p>`,{plain:true})}<section class="program-status"><h2>Programs in development.</h2><details id="club"><summary>FinKore Club</summary><p>Discussions are available. Regular events and formal membership are not established offerings.</p></details><details id="contests"><summary>FinKore Contests</summary><p>Planned. No open contest, published challenge rules or available prize is announced here.</p></details><details id="angel"><summary>FinKore Angel</summary><p>Under development. No grants, applications, funding commitment or investment service is available.</p></details></section></section>`+recommendedReading('network',[])
}

export function networkContent(root){
 const questions=json(root,'docs/institutional/website/network-questions.json')
 return networkPage(networkModel(questions),networkChannels(root))
}

export function renderNetwork(root){
 const page=PORTAL_PAGES.find(x=>x.kind==='network')
 return preserveAnchors(root,page.path,shell(page,networkContent(root),readLearnAssetVersion(root)))
}

function codeDirectory(root,content,{search=false}={}){
 const table=`<div class="table-scroll" tabindex="0" role="region" aria-label="Registered software editions"><table><thead><tr><th scope="col">Project / source</th><th scope="col">Pinned edition</th><th scope="col">Reading scope status</th></tr></thead><tbody>${content.projects.flatMap(p=>p.editions.map(e=>`<tr id="${escape(e.id.toLowerCase())}"><th scope="row">${escape(p.name)}<br /><small>${escape(p.id)}</small></th><td>${escape(e.version)}<br />${repoLink('experts/code-evidence/repositories.json',e.commit_sha.slice(0,12))}</td><td>${escape(e.reading_status.replaceAll('_',' '))}<br /><small>Observed ${escape(e.observed_on)}</small></td></tr>`)).join('')}</tbody></table></div>`
 // The global search index contains the catalog text without the local controls.
 const editions=search?table:`<details id="software-editions">
   <summary><span class="expand-list">Expand software list</span><span class="collapse-list">Collapse software list</span></summary>
   ${table}
 </details>`
 return `<section class="container section">${metricStrip(root,['code.projects','code.editions','code.observations','code.rule_families'])}<div class="two-column"><div><h2>Reading progress by software edition</h2><p>Complete, partial and pending describe how much of each edition we examined for the recorded investigation.</p>${distribution(root,'code.reading_status')}</div><div><h2>Who gets the remaining cent?</h2><p>The selected MoneyPHP comparison keeps largest-fractional-loss allocation distinct from Core declared-order allocation.</p><p>${link('finding-allocation.html','Read the selected comparison')}</p></div></div><h2 class="section-spacer">${renderLearnHeading('Find a software edition')}</h2><p>Use the version and commit to identify the source examined. The reading status tells you the extent of the investigation.</p><p>${link('search.html#search-form','Search the public site by project or question')}</p>${editions}<p>${repoLink('experts/code-evidence/README.md','Collection conventions and source navigation')}</p></section>`
}

function academicDirectory(root,content){
  const rows=content.sources.filter(s=>s.kind==='research')
  return `<section class="container section">${metricStrip(root,['research.publications','research.current_considerations','research.full_text'])}<div class="two-column"><div><h2>Reading scope of retained sources</h2><p>The catalog counts sources retained for current considerations and specific open questions. Each source carries its reported reading extent.</p></div><div>${distribution(root,'research.reading_extent')}</div></div>${readingContext('Read the source alongside the finding',`<p>Each note gives the citation, how much of the source we read and any limits on the interpretation. The specification governs financial requirements.</p>`)}<h2 class="section-spacer">Selected studies and findings</h2><div class="editorial-list">${rows.map(s=>`<article class="editorial-row" id="${escape(s.record_id.toLowerCase())}"><div>${eyebrow(s.topic)}<p class="meta">${escape(s.record_id)} · ${escape(s.reading_extent)}</p></div><div><h3>${link(s.href,s.title)}</h3><p class="study-title">${escape(s.study)}</p><p>${escape(s.authors.join('; '))}</p><p class="meta">${link(s.href,'Source edition and complete citation')}</p><p class="meta">${escape(s.status.replaceAll('_',' '))}</p></div></article>`).join('')}</div></section>`
}

export function academicBody(root,page,content=json(root,PROJECTION),editorial=publicEditorial(root)){
 return academicFeature()+`<section class="container section" id="academic-catalog"><h2>${renderLearnHeading(page.title)}</h2><p>${escape(page.description)}</p></section>`+academicDirectory(root,content)+recommendedReading('academic',editorial.publications)
}

export function codeBody(root,page,content=json(root,PROJECTION)){
 return allocationFeature()+`<section class="container section" id="code-archive"><h2>${renderLearnHeading(page.title)}</h2><p>${escape(page.description)}</p></section>`+codeDirectory(root,content)
}

export function governanceContent(root){
 const source='docs/governance/README.md'
 const policy=renderLearnMarkdown(text(root,source),source).html.replace(/^<h1(.*?)<\/h1>/,'<h2$1</h2>')
 return governanceBody(policy,text(root,'docs/institutional/decision-log.md'))
}
function pageContent(root,page,selected,content,editorial,questionArticles,articles){
 if(page.kind==='governance')return governanceContent(root)
 if(page.kind==='reviewer-program')return programBody()
 if(ABOUT_ALIASES[page.path]){
  const target=ABOUT_ALIASES[page.path],oldIds=page.path==='learn/founder.html'?['professional-journey','career-title','expertise','expertise-title','work','work-title',...selected.founder_contributions.map(x=>x.toLowerCase()),'connect','connect-title']:[]
  return opening('About FinKore',page.title,'This information is now part of About FinKore.',{visual:false})+`<section class="container section"><p>${link(target,'Continue to About FinKore')}</p>${oldIds.map(id=>`<span id="${id}" aria-hidden="true"></span>`).join('')}</section>`
 }

 if(page.kind==='finding')return findingPage(root,page,selected,content)
 if(page.kind==='knowledge')return `<nav class="container" aria-label="Related reading">${link('evidence.html#engineering-questions','Browse engineering questions')}</nav>`+readKnowledge(root).body
 const open=opening(page.kind==='about'?'About FinKore':page.kind==='academic'?'Academic Research':page.kind==='code'?'Code Evidence':page.kind==='founder'?'Founder & Lead Maintainer':page.kind, page.title,page.description,{visual:page.kind!=='search',image:['core','code','academic','evidence','publications','about','network','governance','methodology','transparency'].includes(page.kind)?renderLearnCollectionImage(page.kind):undefined})
 if(page.kind==='home'){
  const coreDoc=parseCoreDoc(text(root,'docs/coreDoc/core-doc.md'))
  const compatibility=renderHomeIndex(coreDoc)+promptLibrary(root)
  return renderHome(editorial.publications,href=>text(root,'learn/'+href),compatibility)
 }
 if(page.kind==='evidence')return evidenceBody(root,editorial,questionArticles,selected,content)
 if(page.kind==='code')return codeBody(root,page,content)
 if(page.kind==='academic')return academicBody(root,page,content,editorial)
 if(page.kind==='core')return coreBody(editorial)
 if(page.kind==='methodology'){
  const path='docs/institutional/research-methodology/public-methodology.md',source=text(root,path)
  return open+`<section class="container section">${prose(section(source,'## Institutional overview'),path)}${lifecycle()}<h2 class="section-spacer">${renderLearnHeading('The method is visible in the work.')}</h2><div class="editorial-list"><article class="editorial-row"><h3>${link('finding-allocation.html','A different allocation policy')}</h3><p>Keep a counterpoint without confusing it with a generic defect.</p></article><article class="editorial-row"><h3>${repoLink('experts/research/allFindings.md#rev-0011','A proposed conflict that was not supported')}</h3><p>A rejected interpretation remains useful knowledge, with its source limits.</p></article><article class="editorial-row"><h3>${link('legacy-002-otilia-borges.html','Knowledge beyond the specification')}</h3><p>Professional experience retains historical value without creating a new Core rule.</p></article></div><h2 class="section-spacer">Questions about the method.</h2><div class="prose">${md(section(source,'## Frequently asked questions'),path)}</div><p>${repoLink('docs/institutional/research-methodology/framework.md','Complete accepted lifecycle and review scope')}</p></section>`
 }
 if(page.kind==='transparency'){
  const metrics=json(root,'learn/data/metrics.json'),history=json(root,'learn/data/metrics-history/index.json')
  return open+`<section class="container section">${readingContext('Counts describe a bounded corpus.',`<p>These values are generated from canonical records. Units, unavailable values, historical execution and independent validation remain separate. There is no combined quality score.</p><p class="meta">Source content fingerprint <code>${escape(metrics.source_baseline.digest.slice(0,12))}</code>. Build completion describes metadata generation, not perpetual freshness or financial execution.</p>`)}<h2>Investigation progress.</h2><div class="two-column"><div><h3>Registered code readings</h3>${distribution(root,'code.reading_status')}</div><div><h3>Reading extent for retained research sources</h3>${distribution(root,'research.reading_extent')}</div></div><h2 class="section-spacer">${renderLearnHeading('Inspect each definition.')}</h2>${[...new Set(metrics.metrics.map(m=>m.category))].map(category=>`<section class="metric-group"><h3>${escape(category.replaceAll('_',' '))}</h3><div class="metric-details">${metrics.metrics.filter(m=>m.category===category).map(m=>metric(root,m.id,{detail:true})).join('')}</div></section>`).join('')}<h2 class="section-spacer">History begins with an observation.</h2><p>There is one recorded baseline. A growth chart would imply measurements that do not exist, so none is shown. Changed denominators, corrections and definitions must be explained before interpreting future differences.</p><ul>${history.snapshots.map(s=>`<li>${escape(s.date)} · ${escape(s.kind)} · <a href="data/metrics-history/${escape(s.path)}">${escape(s.id)}</a></li>`).join('')}</ul><h2>Reproduce and question the numbers.</h2><p><a href="data/metrics.json">Public metrics manifest</a> · ${repoLink('docs/institutional/metrics/maintenance.md','Generation and non-writing checks')} · ${repoLink('docs/institutional/metrics/metric-definitions.md','All definitions and audit')}</p></section>`
 }
 if(page.kind==='about')return aboutContent(root,selected,editorial)
 if(page.kind==='publications')return publicationBody(root,editorial,articles)
 if(page.kind==='network')return networkContent(root)
 if(page.kind==='search')return searchPage()
 throw new Error('Unknown portal page type')
}
function validateMetrics(doc){
 assert(doc.schema_version==='0.1.0'&&doc.generation_status==='complete'&&Array.isArray(doc.metrics),'Invalid public metrics manifest')
 unique(doc.metrics,'id','metric IDs')
 for(const m of doc.metrics){assert(typeof m.label==='string'&&typeof m.scope==='string'&&Array.isArray(m.limitations),'Invalid metric presentation metadata');if(m.value===null){assert(!['available','historical'].includes(m.availability),'Available metric has null value');continue}if(typeof m.value==='number')assert(Number.isSafeInteger(m.value)&&m.value>=0,'Invalid metric scalar');else if(m.kind==='ratio')assert(Number.isSafeInteger(m.value.numerator)&&Number.isSafeInteger(m.value.denominator)&&m.value.numerator>=0&&m.value.denominator>=m.value.numerator&&(m.value.percent===null||Number.isFinite(m.value.percent)),'Invalid metric ratio');else assert(m.kind==='distribution'&&Object.values(m.value).every(v=>Number.isSafeInteger(v)&&v>=0),'Invalid metric distribution')}
}
// Only selected section destinations become separate results. The full article
// record also exposes headings without creating more hits for the same reader.
const articleSearchSections = {
 'PUB-0023': {project:'KofBank',fragments:['what-recovery-showed','two-errors-two-different-outcomes']},
 'PUB-0024': {project:'Java Payment Core',fragments:['what-stayed-in-the-database','what-was-the-counter-counting','does-a-trailing-zero-change-the-instruction']},
}

function articleSearchRecords(publication, rendered, record, plain) {
 const {id,status}=publication
 if(status==='withdrawn')return [{...record,excerpt:'Withdrawn publication. The stable route contains its withdrawal notice.',keywords:id}]
 if(status==='superseded')return [{...record,excerpt:'Superseded publication. The reader links to the current publication.',keywords:id}]
 // Participant quotations in PUB-0023 were approved within the article. Keep
 // verbatim quotes and display-only credit out of the separately fetched index.
 const searchable = rendered.content.replace(/<blockquote\b[^>]*>[\s\S]*?<\/blockquote>/g,'')
 const content = id==='PUB-0023'?searchable.replace(/“[^”]*”/g,' ').replace(/<p class="meta article-editorial-credit">[\s\S]*?<\/p>/g,''):searchable
 const headings = [...content.matchAll(/<h[2-6] id="([^"]+)">([\s\S]*?)<\/h[2-6]>/g)]
 const selection=articleSearchSections[id]
 const sections=(selection?.fragments??[]).map(fragment=>{
  const index=headings.findIndex(heading=>heading[1]===fragment)
  assert(index!==-1,`Missing public article search fragment: ${record.href}#${fragment}`)
  const heading=headings[index], section=plain(content.slice(heading.index+heading[0].length,headings[index+1]?.index??content.length))
  const preview=section.slice(0,250).match(/^.*[.!?](?= |$)/)?.[0]
  return {title:plain(heading[2]),excerpt:selection.project+'. '+(preview??record.excerpt),collection:record.collection,href:record.href+'#'+fragment,keywords:'',content:section.slice(0,1200)}
 })
 return [{...record,keywords:selection?record.keywords+' '+selection.project:record.keywords,headings:headings.map(heading=>plain(heading[2])),content:plain(content).slice(0,sections.length?4400:2800)},...sections]
}

// Registered technical readers often illustrate the useful distinction after
// their requirements. Sample a few existing explanatory sections within the
// reader budget so discovery is not determined solely by opening-page order.
function technicalSearchText(main, opening, plain) {
 const sections=[...main.matchAll(/<h2 id="([^"]+)">[\s\S]*?<\/h2>([\s\S]*?)(?=<h2\b|$)/g)]
 const samples=sections.filter(([,id])=>/example|external-dependency-declarations|scope-and-discovery|consumer-owned-evaluation/.test(id))
 if(!samples.length)return opening.slice(0,2200)
 const passages=samples.map(([,id,body])=>{
  const example=id.startsWith('external-dependency-')?body.match(/<p>For example,([\s\S]*?)<\/p>/)?.[0]:null
  return plain(example??body).slice(0,420)
 })
 return opening.slice(0,1450)+' '+passages.join(' ').slice(0,1100)
}

// Keep the published search vocabulary and term weighting independent of
// the illustrated reader. Index the source transcript, never dialog controls,
// comparison text or multiple copies of a selected quotation.
function interviewSearchText(path, main) {
  const page = LEARN_PAGES.find(page=>page.output===path)
  const {name,number,introduction,topics,quote} = page.interview
  const story = interviewTranscript(main)
  const metadata = main.match(/<div class="legacy-record">([\s\S]*?)<\/div>/)?.[1]
  const chapters = main.match(/<nav class="legacy-mobile-index"[^>]*>([\s\S]*?)<\/nav>/)?.[1]
  const minutes = main.match(/(\d+) min read/)?.[1]
  if (!story || !metadata || !chapters || !minutes) return main
  const contents = `In this conversation ${chapters}`
  return `FinKore Legacy Archive / No. ${number} <h1>${escape(name)}</h1> ${escape(introduction)} ${topics.map(escape).join(' ')}
    A conversation from the FinKore Legacy Archive · About ${minutes} min read · LinkedIn profile ↗ Start reading ↓
    “ ${escape(quote)} ${escape(name)} From the interview ${contents} ← All interviews ${contents}
    About this interview &amp; its publication ${metadata} ${story}
    <h2>Every career holds a story worth sharing.</h2><h2>Experience starts the conversation.</h2>`
}


// Keep the published archive search terms independent of rotating quotes,
// duplicate controls and reader filters. Search fixtures contain only public HTML.
function archiveSearchText(main) {
  const notes = main.match(/<div class="archive-notes">([\s\S]*?)<\/div>/)?.[1] ?? ''
  const entries = LEARN_PAGES.filter(p=>p.presentation==='legacy-interview').map(({interview:i})=>
    `FinKore Legacy Archive ${i.number} Stories worth keeping. The conversation / No. ${i.number}
    <h3>${escape(i.name)}</h3> ${escape(i.introduction)} ${i.topics.map(escape).join(' ')}
    “${escape(i.featureQuote)}” ${escape(i.name)} Read the interview →`)
  return `Research & Evidence Code Evidence Academic catalog Research Legacy Reviews An oral history of financial software
    <h1>The people behind financial software.</h1> Real stories from the people who built and maintained financial software.
    Careers, unexpected incidents, difficult decisions, and lessons that deserve to outlive the systems themselves.
    Meet the people ↓ Share your story ↗ The collection <h2>Conversations worth keeping.</h2> In their own words. For the next generation.
    ${entries.join(' ')} ${notes.replace(/^<p>Interviews are kept as individual Markdown files in [\s\S]*?<\/p>/,'')}
    <h2>Why this archive exists</h2><h2>The five questions</h2><h2>Editorial principles</h2>
    <h2>Share your story</h2><h2>Reading and sharing</h2><h2>Experience starts the conversation.</h2>`
}

export // Only the registered report and its existing discovery terms belong in search.
function reportSearchText(path,main) {
 const {review}=LEARN_PAGES.find(page=>page.output===path)
 const navigation=main.match(/<nav class="experts-navigation"[^>]*>.*?<\/nav>/)?.[0]??''
 const title=main.match(/<div class="container" id="original-report"><h2>(.*?)<\/h2>/)?.[1]?.replace(review.id+' — ','')??''
 const reading=main.slice(main.indexOf('<div class="container legacy-reading-layout">'))
 const byline=[review.name,review.role,review.introduction,...(review.topics??[])].filter(Boolean).map(escape).join(' ')
 return `${navigation} FinKore Expert Reviews / ${review.id} <h1>${title}</h1> ${byline} Read the report ${review.questions?'Read the complete interview':''} ${reading}`
}
function searchEntries(outputs,root,editorial={publications:[],topics:[]},articles=new Map()){
 const selected=selection(root),content=json(root,PROJECTION)
 const about=aboutSearchText(root,selected)
 const entries=[];const all=new Map(LEARN_PAGES.map(p=>[p.output,{source:p.source,label:p.label,presentation:p.presentation,title:p.readerTitle??p.title??p.label,description:p.description,searchKeywords:p.searchKeywords,kind:p.presentation==='specification'||['learn/conformance.html','learn/agentic.html'].includes(p.output)?'Core':p.presentation?.startsWith('legacy')?'Legacy Archive':p.presentation==='research-archive'?'Academic Research':p.output.includes('founder')?'Founder':'Institutional'}]))
 // The participation desk is reached from Expert Reviews, outside the global search collection.
 for(const p of PORTAL_PAGES)if(p.kind!=='reviewer-program')all.set(p.path,{...p,kind:p.kind==='code'?'Code Evidence':p.kind==='finding'?(content.sources.find(s=>s.id===selected.findings.find(f=>'learn/'+f.path===p.path)?.id)?.kind==='research'?'Academic Research':'Code Evidence'):p.kind==='academic'?'Academic Research':p.kind==='core'?'Core':p.kind==='founder'?'Founder':'Institutional'})
 all.set('learn/coredoc.html',{title:'FinKore CoreDoc',description:'Financial principles, rules, rationale and evidence context.',kind:'Core'})
 const plain=value=>value.replace(/<[^>]*>/g,' ').replace(/&#(x[0-9a-f]+|[0-9]+);|&(amp|quot|apos|lt|gt);/gi,(_,number,named)=>number?String.fromCodePoint(Number.parseInt(number.replace(/^x/i,''),/^x/i.test(number)?16:10)):({amp:'&',quot:'"',apos:"'",lt:'<',gt:'>'}[named.toLowerCase()])).replace(/\s+/g,' ').trim()
 const excerpt=(markdown,source)=>plain(renderLearnMarkdown('# Search excerpt\n\n'+markdown,source).html.replace(/^<h1\b[^>]*>[\s\S]*?<\/h1>/,''))
 for(const [path,p] of all){
  if(path==='learn/search.html'||ABOUT_ALIASES[path])continue
  const html=outputs.get(path)??text(root,path),main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]??''
  // Keep repeated summaries and article-section link labels out of the landing
  // page's search text. The investigation and question each have their own record.
  const withoutFeature=main.replace(/<section\b[^>]*id="(?:featured-investigations|financial-questions|portfolio-investigations)"[^>]*>[\s\S]*?<\/section>/g,'')
   .replace(/<a class="core-nav-intro(?: learn-nav-question)?" href="#(?:featured-engineering-investigations|kofbank|java-payment-core)">[^<]*<\/a>/g,'')
  const searchable=path==='learn/index.html'?p.description
   :path==='learn/network.html'?opening('network',p.title,p.description,{visual:false})+networkChannels(root)
   :path==='learn/about.html'?about
   :path==='learn/agentic.html'?main.match(/<!-- Agentic source -->([\s\S]*?)<!-- End agentic source -->/)?.[1]??main
   :path==='learn/architecture.html'?main.match(/<!-- Architecture source -->([\s\S]*?)<!-- End architecture source -->/)?.[1]??main
   :path==='learn/releases.html'?main.match(/<!-- Release source -->([\s\S]*?)<!-- End release source -->/)?.[1]??main
   :path==='learn/implementation-guide.html'?main.match(/<!-- Implementation source -->([\s\S]*?)<!-- End implementation source -->/)?.[1]?.replace(/<caption class="implementation-caption">.*?<\/caption>/g,'')??main
   :path==='learn/contributing.html'?main.match(/<!-- Contributing source -->([\s\S]*?)<!-- End contributing source -->/)?.[1]??main
   :path==='learn/conformance.html'?main.match(/<!-- Conformance source -->([\s\S]*?)<!-- End conformance source -->/)?.[1]??main
   :path==='learn/specification.html'?main.match(/<!-- Specification source -->([\s\S]*?)<!-- End specification source -->/)?.[1]??main
   :path==='learn/coredoc.html'?main.match(/<!-- CoreDoc source -->([\s\S]*?)<!-- End CoreDoc source -->/)?.[1]??main
   :path==='learn/core.html'?opening('core',p.title,p.description,{image:renderLearnCollectionImage('core')})+coreDirectory(editorial.publications)
   :path==='learn/publications.html'?publicationSearchText(p,editorial)
   :p.presentation==='legacy-interview'?interviewSearchText(path,main)
   :p.presentation==='review-report'?reportSearchText(path,main)
   :p.presentation==='review-archive'?renderReviewArchive(renderLearnMarkdown(text(root,p.source),p.source),true)
   :p.presentation==='research-archive'?main.split('<!-- Research archive -->').at(-1)
   :p.presentation==='legacy-archive'?archiveSearchText(main)
   :path==='learn/academic.html'?opening('Academic Research',p.title,p.description,{image:renderLearnCollectionImage('academic')})+academicDirectory(root,content)+recommendedReading('academic',editorial.publications)
   :path==='learn/code-evidence.html'?opening('Code Evidence',p.title,p.description,{image:renderLearnCollectionImage('code')})+codeDirectory(root,content,{search:true})
   :path==='learn/evidence.html'
   ?evidenceSearchText(p,withoutFeature).replace(/<a href="article-[a-z0-9-]+\.html#[^"]+">[\s\S]*?<\/a>/g,'')
   :withoutFeature
  const clean=plain(searchable),ids=[...new Set(searchable.match(/\b(?:CORE-\d{3}(?:\.\d+)?|[A-Z]+-[A-Z-]+-\d{3})\b/g)??[])]
  const source=p.presentation==='specification'?text(root,p.source):null
  const headings=[...new Set([...(p.label?[p.label]:[]),...[...searchable.matchAll(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/g)].map(m=>plain(m[1]))])]
  const auditTerms=path==='learn/spec-audit-changes.html'?'evidence of changed fields in financial records':null
  const keywords=[...ids,p.searchKeywords,auditTerms,p.presentation==='founder-portfolio'?'founder engineering portfolio':null].filter(Boolean).join(' ')
  // Historical release bodies retain retired IDs; current discovery exposes bounded history metadata.
  entries.push({title:p.title,excerpt:p.description,collection:p.kind,href:basename(path),keywords:path==='learn/releases.html'?'Core release history and migration':keywords,headings,identifiers:[],content:path==='learn/releases.html'?'Core release history and migration':path==='learn/about.html'?clean:source!==null||path==='learn/conformance.html'?technicalSearchText(main,clean,plain):clean.slice(0,2200)})
  // Only an owning canonical clause can define an identifier. Incidental source
  // mentions remain ordinary keywords on the page record, never identifier hits.
  if(p.presentation==='specification')for(const [id,clause] of requirementClauses(source,p.source)){
   const fragment=id.toLowerCase()
   assert(main.includes(`class="spec-requirement" id="${fragment}"`),`Missing defining search fragment: ${path}#${fragment}`)
   const statement=excerpt(clause.statement,p.source)
   entries.push({title:id+' — '+p.label,excerpt:statement,collection:'Core',href:basename(path)+'#'+fragment,keywords:'',headings:[p.label],identifiers:[id],content:statement})
  }
  if(path==='learn/coredoc.html'){
   const doc=parseCoreDoc(text(root,'docs/coreDoc/core-doc.md'))
   for(const rule of doc.rules){
    const fragment=rule.id.toLowerCase().replaceAll('.','-')
    assert(main.includes(`id="${fragment}"`),`Missing defining search fragment: ${path}#${fragment}`)
    entries.push({title:rule.id+' — '+rule.title,excerpt:excerpt(rule.sections[0].body,'docs/coreDoc/core-doc.md'),collection:'Core',href:basename(path)+'#'+fragment,keywords:'',headings:[rule.title],identifiers:[rule.id],content:excerpt(rule.content,'docs/coreDoc/core-doc.md')})
   }
  }
 }
 const architecture=LEARN_PAGES.find(p=>p.presentation==='architecture')
 if(architecture){
  const source=text(root,architecture.source)
  assertArchitectureAcceptance(root,source)
  const glossary=source.split(/^## Architectural glossary$/m)[1]?.split(/^## /m)[0]
  assert(glossary,'Architecture glossary is missing')
  const rendered=renderLearnMarkdown('# Architectural glossary\n\n'+glossary,architecture.source).html
  const clean=value=>value.replace(/<[^>]*>/g,' ').replace(/&[a-z0-9#]+;/gi,' ').replace(/\s+/g,' ').trim()
  for(const match of rendered.matchAll(/<h3 id="([^"]+)">([\s\S]*?)<\/h3>\s*([\s\S]*?)(?=<h[23]\b|$)/g)){
   const definition=match[3].match(/<p>([\s\S]*?)<\/p>/)?.[1]??''
   entries.push({title:clean(match[2]),excerpt:clean(definition),collection:'Institutional',href:basename(architecture.output)+'#'+match[1],keywords:'',content:clean(match[3])})
  }
 }
 if(about)for(const [id,title,collection]of [['what','What FinKore does','Institutional'],['who','Will Gittens and the people behind FinKore','Founder'],['how','How FinKore makes and reviews decisions','Institutional']]){
  const body=about.match(new RegExp('<section[^>]*id="'+id+'"[^>]*>([\\s\\S]*?)<\\/section>'))?.[1]??''
  entries.push({title,excerpt:'About FinKore: the initiative, its people and how the work is conducted.',collection,href:'about.html#'+id,keywords:'',content:plain(body)})
 }
 for(const p of content.projects)for(const e of p.editions)entries.push({title:p.name+' '+e.version,excerpt:'Registered pinned edition; reading status: '+e.reading_status.replaceAll('_',' '),collection:'Code Evidence',href:'code-evidence.html#'+e.id.toLowerCase(),keywords:[p.id,e.id,p.repository,e.commit_sha].join(' ')})
 for(const s of content.sources.filter(s=>s.kind==='research'))entries.push({title:s.title,excerpt:s.study+' — '+s.reading_extent,collection:'Academic Research',href:s.href,keywords:[s.record_id,s.topic,s.version,...s.authors,s.limits].join(' ')})
 for(const {id,title,summary,keywords} of evidenceQuestions)entries.push({title,excerpt:summary,collection:'Institutional',href:'evidence.html#'+id,keywords})
 for(const p of editorial.publications){
  const existing=entries.find(e=>e.href===p.href)
  const keywords=[p.id,p.type,...p.topics,...p.authors.map(author=>author.name),...p.credits].join(' ')
  if(existing){existing.keywords+=' '+keywords;continue}
  const record={title:p.title,excerpt:p.summary,collection:p.type==='code_comparison'?'Code Evidence':p.type==='academic_insight'?'Academic Research':p.type.startsWith('legacy')?'Legacy Archive':'Institutional',href:p.href,keywords}
  if(p.format==='article')entries.push(...articleSearchRecords(p,articles.get(p.id),record,plain))
  else entries.push(record)
 }
 for(const topic of editorial.topics.filter(t=>editorial.publications.some(p=>p.topics.includes(t.id))))entries.push({title:topic.label,excerpt:'Public reading by subject, with source and review boundaries.',collection:'Institutional',href:'topic-'+topic.id+'.html',keywords:topic.id+' '+topic.label})
 if(PORTAL_PAGES.some(p=>p.kind==='knowledge'))for(const e of readKnowledge(root).edges)entries.push({title:e.source.id+' → '+e.target.id,excerpt:e.reason,collection:'Institutional',href:'knowledge.html#'+e.id,keywords:[e.source.title,e.target.title,e.type,e.basis,e.limits].join(' ')})
 if(LEARN_PAGES.some(p=>p.output==='learn/engineering-prompts.html'))for(const p of readPromptLibrary(root).applied)entries.push({title:p.heading,excerpt:p.metadata.Objective,collection:'Core',href:'engineering-prompts.html#'+({'PROMPT-AUDITABILITY':'prompt-auditability','PROMPT-APPROVAL-CHANGES':'prompt-approval-changes','PROMPT-AI-BOUNDARIES':'prompt-ai-boundaries'}[p.id]),keywords:[p.id,p.version,'revision '+p.revision,p.metadata['Audience/context'],p.metadata['Limits/privacy']].join(' ')})
 return entries.map(entry=>({headings:[],identifiers:[],content:'',...entry})).sort((a,b)=>a.href.localeCompare(b.href,'en'))
}
function writeOutputs(root,outputs,{check=false}={}){const stale=[];for(const [path,value] of outputs){const dest=contained(root,path,{missing:true});if(!existsSync(dest)||readFileSync(dest,'utf8')!==value)stale.push(path)}if(check){assert(!stale.length,`Portal outputs are stale: ${stale.join(', ')}. Run npm run website:build and review the diff.`);return []}for(const path of stale){const dest=contained(root,path,{missing:true});mkdirSync(dirname(dest),{recursive:true});writeFileSync(dest,outputs.get(path))}return stale}
function bindInteractionAssets(root, outputs, index, {check}) {
 const assets=new Map()
 const unused=[]
 for(const path of INTERACTION_ASSETS){
  const body=path==='data/search-index.json'?index:text(root,'learn/'+path)
  const versioned=interactionAssetPath(path,body)
  assets.set(path,versioned)
  const directory=dirname(path),name=basename(path),extension=name.lastIndexOf('.')
  const [stem,suffix]=[name.slice(0,extension),name.slice(extension)]
  for(const entry of readdirSync(contained(root,'learn/'+directory),{withFileTypes:true})){
   if(entry.name===basename(versioned)||!entry.name.startsWith(stem+'.')||!entry.name.endsWith(suffix))continue
   const digest=entry.name.slice(stem.length+1,-suffix.length)
   if(!/^[a-f0-9]{64}$/.test(digest))continue
   const candidate='learn/'+directory+'/'+entry.name
   assert(entry.isFile()&&directory+'/'+entry.name===interactionAssetPath(path,text(root,candidate)),`Invalid versioned Learn asset: ${candidate}`)
   unused.push(candidate)
  }
  outputs.set('learn/'+versioned,body)
 }
 if(check)assert(unused.length===0,`Stale versioned Learn assets: ${unused.join(', ')}. Run npm run website:build.`)
 for(const [page,source] of [['learn/index.html','js/prompts.js'],['learn/index.html','js/transfer.js'],['learn/search.html','js/search.js']]){
  const html=outputs.get(page),marker=`<script src="${source}" defer></script>`
  assert(html.includes(marker),`Missing Learn interaction binding: ${page}`)
  const binding=source==='js/search.js'?` data-index="${assets.get('data/search-index.json')}"`:''
  outputs.set(page,html.replace(marker,`<script src="${assets.get(source)}"${binding} defer></script>`))
 }
 return unused
}
export function renderRoadmap(root){
 const source='docs/institutional/relaunch/operating-model.md'
 const markdown=text(root,source)
 // Publish only the selected evaluation, backlog and review sections.
 const excerpt=markdown.split(/(?=^## )/m).filter(part=>
   /^## (Evaluation anchored to the actual launch event|Consolidated improvement backlog|Recognition roadmap and review rhythm)\s*$/m.test(part)).join('')
 const original=excerpt?renderLearnMarkdown('# Project planning\n\n'+excerpt,source).html.replace(/<h1\b.*?<\/h1>/,''):''
 const page={path:'learn/roadmap.html',title:'Roadmap',kind:'roadmap',
   description:'Read FinKore’s project priorities, compare milestones and explore fictional financial cases to prepare a review.'}
 return shell(page,roadmapBody(excerpt,original),readLearnAssetVersion(root))
}

export function buildPortal(root=ROOT,{check=false,refresh=false}={}){
 if(LEARN_PAGES.some(p=>p.output==='learn/engineering-prompts.html'))readPromptLibrary(root)
 if(refresh){const value=serialize(createPublicProjection(root));return {changed:writeOutputs(root,new Map([[PROJECTION,value]]),{check}),pages:0}}
 const selected=selection(root),content=json(root,PROJECTION);validateProjection(content);validateMetrics(json(root,'learn/data/metrics.json'))
 validatePublishedProjection(root,content)
 const editorial=publicEditorial(root),version=readLearnAssetVersion(root),outputs=new Map()
 const articles=new Map(editorial.publications.filter(p=>p.format==='article')
  .map(p=>[p.id,renderArticle(root,p,editorial.publications)]))
 const questionArticles=new Map(eligibleReadings(editorial.publications).filter(p=>p.format==='article')
  .map(p=>[p.id,{href:p.href,content:articles.get(p.id).content}]))
 for(const p of PORTAL_PAGES)outputs.set(p.path,preserveAnchors(root,p.path,shell(p,pageContent(root,p,selected,content,editorial,questionArticles,articles)+(['academic','evidence','core','network','search','reviewer-program','governance'].includes(p.kind)?'':recommendedReading(p.kind,editorial.publications)),version)))
 const privacy={path:'learn/privacy.html',title:'Privacy and site boundaries',description:'Understand local search, static assets, external links and the limits of this source-code privacy assessment.',kind:'privacy'}
 outputs.set(privacy.path,shell(privacy,opening('Site information',privacy.title,privacy.description,{visual:false})+`<section class="container section prose"><h2>Local search and local assets.</h2><p>The site code uses no analytics, tracking pixels, advertising, visitor accounts, contact forms or cookies. Header search keeps up to five recent searches on this device. Remove individual searches or clear the list in the search panel. Selected public source IDs travel between pages in the same tab using session storage. If storage is blocked, these features work in memory on the current page. Search fetches a public same-site index and runs in your browser. Fonts, scripts, styles and images are served locally.</p><p>Prompt tools write to your clipboard only when you choose to copy. The site does not read the clipboard or send prompts to an AI provider. You choose where to paste the text.</p><h2>Links and hosting.</h2><p>Following an external link takes you to another service with its own policies. External links use noreferrer and noopener. Hosting may keep operational logs; no hosting-side log or legal compliance audit is claimed here.</p><h2>Contribute safely.</h2><p>Use existing authorized contribution routes. Do not post private employment, participant, account or security-sensitive information publicly. ${repoLink('SECURITY.md','Security reporting')} and ${link('governance.html','governance guidance')} describe the relevant boundaries.</p></section>`,version))
 const extraRoutes=[]
 for(const p of editorial.publications.filter(p=>p.format==='article')){const article=articles.get(p.id);const path='learn/'+p.href;outputs.set(path,shell({path,title:p.title,description:p.summary,kind:'article'},article.body,version));extraRoutes.push(path)}
 for(const topic of editorial.topics.filter(t=>editorial.publications.some(p=>p.topics.includes(t.id)))){const path='learn/topic-'+topic.id+'.html';outputs.set(path,shell({path,title:topic.label+' — publications',description:'Public reading paths for '+topic.label+', with sources and limitations.',kind:'topic'},renderTopic(topic,editorial.publications.filter(p=>p.topics.includes(topic.id))),version));extraRoutes.push(path)}
 rejectStaleEditorialOutputs(root,extraRoutes)
 const entries=searchEntries(outputs,root,editorial,articles)
 const {catalog,cases}=specificationData(root)
 const archive=searchArchive(root,content,editorial.publications,catalog,cases,outputs.get('learn/network.html'))
 const index=serialize({schema_version:'1.1.0',entries}).replace(/\n}\n$/,()=>',\n  "archive": '+JSON.stringify(archive)+'\n}\n')
 // This direct reader leaves shared navigation, search and existing route lists untouched.
 outputs.set('learn/roadmap.html',renderRoadmap(root))
 for(const [prefix,description,modules] of [
   ['governance','governance',['edition','model','prompts','view','controller']],
   ['roadmap','roadmap',['edition','model','prompts','view','controller']],
   ['report','individual review',['edition','experiment','prompts','view','controller']],
   ['release','release notes',['edition','model','prompts','view','controller']],
   ['implementation','implementation guide',['edition','model','prompts','view','controller']],
   ['contributing','contribution',['edition','model','prompts','view','controller']],
   ['reviewer','reviewer program',['edition','model','prompts','view','controller']]
 ]){
 const sources=modules.map(name=>text(root,'learn/js/'+prefix+'-'+name+'.js')
   .replace(/^\/\/ SPDX-License-Identifier: MPL-2\.0\n/,'')
   .replace(/^import \{[\w,\s]+\} from '\.\/(?:report|reviewer|contributing|implementation|release|roadmap|governance)-[a-z]+\.js'\n/gm,'')
   .replace(/^export (?=const |function )/gm,'').trimEnd())
 outputs.set('learn/js/'+prefix+'-reader.js',`// SPDX-License-Identifier: MPL-2.0
// Generated by npm run website:build from the ${description} modules.
(() => {
'use strict'
${sources.join('\n\n')}
})()
`)
 }
 outputs.set('learn/js/reviews-reader.js',reviewsReaderScript(file=>text(root,'learn/js/'+file)))
 outputs.set('learn/js/research-reader.js',researchReaderScript(file=>text(root,'learn/js/'+file)))
 outputs.set('learn/js/academic-reader.js',academicReaderScript(file=>text(root,'learn/js/'+file)))
 outputs.set('learn/js/code-reader.js',codeReaderScript(file=>text(root,'learn/js/'+file)))
 outputs.set('learn/data/search-index.json',index)
 outputs.set('learn/data/specifications.json',JSON.stringify(catalog)+'\n')
 outputs.set('learn/data/specification-cases.json',JSON.stringify(cases)+'\n')
 const unused=bindInteractionAssets(root,outputs,index,{check})
 const routes=[...new Set([...PORTAL_PATHS,...LEARN_PAGES.map(p=>p.output),'learn/coredoc.html',privacy.path,...extraRoutes])].sort()
 outputs.set('learn/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.filter(p=>!ABOUT_ALIASES[p]).map(p=>`<url><loc>https://finkore.dev/${p==='learn/index.html'?'':basename(p)}</loc></url>`).join('')}</urlset>\n`)
 outputs.set('learn/robots.txt','User-agent: *\nAllow: /\nSitemap: https://finkore.dev/sitemap.xml\n')
 const legacy=selected.findings.map(f=>{const source=content.sources.find(s=>s.id===f.id);return {id:source.id,title:f.title,href:f.path,category:source.kind==='code'?'implementation_comparison':'research_finding',source_authors:source.authors,editorial_attribution:'FinKore publication; source authorship and analyst interpretation remain distinct',publication_date:null,source_path:source.source_path,review_status:source.status,topic:f.topic}})
 const publications=editorial.publications.map(p=>{const old=legacy.find(e=>e.id===p.legacy_id);const article=p.format==='article'?articles.get(p.id).metadata:publicPublication(p,{sourceAuthors:p.credits});return {...article,...old,publication_id:p.id}})
 outputs.set('learn/data/publications.json',serialize({schema_version:'1.1.0',entries:publications}))
 outputs.set('learn/feed.xml',publicationFeed(publications))

 // Validate the complete candidate tree before any public writes; registries own eligibility.
 const htmlPaths = directory => readdirSync(contained(root,directory),{withFileTypes:true}).flatMap(entry=>{
  const path=directory+'/'+entry.name
  if(entry.isSymbolicLink()){if(/\.html$/i.test(entry.name))throw new Error('Public HTML symlink is forbidden');return []}
  return entry.isDirectory()?htmlPaths(path):entry.isFile()&&/\.html$/i.test(entry.name)?[path]:[]
 })
 const pages=new Map([...new Set([...htmlPaths('learn'),...routes,'learn/roadmap.html'])].map(path=>[path,outputs.get(path)??text(root,path)]))
 validateLearnDiscovery(pages,{routes,directRoadmap:true,sitemap:outputs.get('learn/sitemap.xml'),robots:outputs.get('learn/robots.txt')})
 const changed=writeOutputs(root,outputs,{check})
 // Only recognized byte-matching generated copies are removed here. Deploy
 // retains all previously served versions so existing pages can keep using them.
 for(const path of unused)unlinkSync(contained(root,path))
 return {changed:[...changed,...unused],pages:PORTAL_PAGES.length+2+extraRoutes.length,outputs}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){try{const args=process.argv.slice(2);assert(args.every(a=>['--write','--check','--refresh-content'].includes(a))&&args.includes('--write')!==args.includes('--check'),'Choose exactly --write or --check, with optional --refresh-content');const r=buildPortal(ROOT,{check:args.includes('--check'),refresh:args.includes('--refresh-content')});console.log(`Portal ${args.includes('--check')?'checked':'generated'}: ${r.pages} pages; ${r.changed.length} changed outputs. No financial behavior or deployment executed.`)}catch(e){console.error(`Portal failed: ${e.message}`);process.exitCode=1}}

export function validatePublishedProjection(root,projection){
 const published=json(root,'learn/related-evidence.json'),research=researchSections(text(root,'learn/research.md'))
 const eligible=published.sources.filter(s=>['code','research','legacy'].includes(s.kind))
 assert(serialize(projection.sources.map(s=>s.id).sort())===serialize(eligible.map(s=>s.id).sort()),'Public source membership differs from the selected publication')
 for(const path of [SELECTION,'learn/related-evidence.json','learn/research.md']){
  const recorded=projection.source_inputs.find(i=>i.path===path)
  assert(recorded&&recorded.sha256===hash(text(root,path)),`Public portal input changed: ${path}; refresh the publication projection through website:content:build`)
 }
 for(const s of projection.sources){
  const original=published.sources.find(p=>p.id===s.id&&p.kind===s.kind)
  assert(original&&s.source_path===original.publication_path&&['id','kind','title','href','limits','status'].every(k=>s[k]===original[k])&&serialize(s.authors)===serialize(original.authors??[]),'Portal source differs from its selected public record')
  if(s.kind==='code')assert(['project','version','repository','commit_sha','execution_status'].every(k=>s[k]===original[k])&&recordHash(s.publication)===original.publication_sha256&&serialize(s.paragraphs)===serialize(s.publication.explanation)&&serialize(s.functions)===serialize(original.functions),'Portal code text differs from selected historical publication')
  if(s.kind==='research'){const record=research.find(r=>s.href===`research.html#${r.id.toLowerCase()}`);assert(record&&s.record_id===record.id&&['topic','study','version','reading_extent','body'].every(k=>s[k]===record[k]),'Portal research text or profile differs from the published consideration')}
 }
}
function preserveAnchors(root,path,html){
 if(!['learn/index.html','learn/network.html'].includes(path))return html
 const record=json(root,'docs/institutional/website/url-migration.json').routes.find(r=>r.path===path)
 const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]))
 const missing=record.anchors.filter(id=>!ids.has(id))
 if(path==='learn/index.html'){
  const targets=[
   ['<section class="policy"',['rounding-example','rounding-title','how-it-works','how-title','flow-wide-title','flow-wide-description','flow-narrow-title','flow-narrow-description','start','start-title']],
   ['<footer class="edition-footer">',['founder-title','licensing','licensing-title','partners','partners-title']]
  ]
  const placed=new Set()
  for(const [marker,anchors] of targets){
   const selected=anchors.filter(id=>missing.includes(id))
   if(!selected.length)continue
   assert(html.includes(marker),'Home compatibility anchor target is unavailable')
   html=html.replace(marker,selected.map(id=>`<span id="${escape(id)}" aria-hidden="true"></span>`).join('')+marker)
   for(const id of selected)placed.add(id)
  }
  assert(missing.every(id=>placed.has(id)),'Home compatibility anchor lacks a current section')
  return html
 }
 const labels={legacy:['legacy.html','Legacy Archive'],research:['academic.html','Academic Research'],'expert-review':['reviews.html','Expert Reviews'],contributors:['contributing.html','Contribute knowledge'],initiatives:['network.html','Participation and initiatives'],'angel-funding':['network.html#angel','Angel program status']}
 const aliases=missing.map(id=>{const [href,label]=labels[id]??['network.html',id.replaceAll('-',' ')];return `<a id="${escape(id)}" href="${href}">${escape(label)}</a>`}).join('')
 return html.replace('<!-- Network aliases -->',`<details><summary>Previously shared reading paths</summary><nav class="compatibility-links" aria-label="Previously shared reading paths">${aliases}</nav></details>`)
}

export function latestRelease(root){
 const {title,version,date,href}=canonicalRelease(root);return {title,version,date,href}
}

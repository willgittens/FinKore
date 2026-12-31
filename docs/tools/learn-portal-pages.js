// SPDX-License-Identifier: MPL-2.0
/**
 * Registers static public routes and presentation metadata. This developer tool
 * reads explicit publication declarations without changing repository sources.
 * It writes nothing and does not define or execute financial behavior.
 */
// Finite static compatibility routes; never a general redirect configuration.
export const ABOUT_ALIASES=Object.freeze({
  'learn/founder.html':'about.html#who',
  'learn/initiative.html':'about.html#what'
})
export const aboutHref=href=>{const [path,fragment]=href.split('#');const target=ABOUT_ALIASES['learn/'+path];return target?(fragment&&path==='founder.html'?'about.html#'+fragment:target):href}
export const KNOWLEDGE_PAGE=Object.freeze({path:'learn/knowledge.html',title:'Knowledge Explorer',description:'Trace links from public evidence to financial obligations, acceptance cases and related reading.',kind:'knowledge'})
export const PORTAL_PAGES = [
  ['index.html','Financial software, open to investigation','Independent research, interviews and verifiable rules for financial software.','home'],
  ['expert-reviewer-program.html','Expert Reviewer Program','Explore fictional cases, read a reviewer’s observations and prepare a question, review or test for FinKore.','reviewer-program','Become a reviewer. Participate in FinKore as a financial expert and review financial software.'],
  ['evidence.html','Research & Evidence','Explore financial engineering choices through code observations, academic readings and professional accounts.','evidence'],
  ['code-evidence.html','What real implementations choose','Explore pinned software editions, scoped readings and selected comparisons of financial behavior.','code'],
  ['academic.html','Read the argument. Keep the context.','Find selected studies on financial software, read the authors’ arguments and see what FinKore examined.','academic'],
  ['finding-allocation.html','Who receives the remaining cent?','A pinned implementation comparison separates conserving an amount from choosing the recipient of its remainder.','finding'],
  ['finding-precision.html','Calculation scale is a policy, not a display setting','An attributed research consideration distinguishes exact monetary meaning from a universal currency-wide calculation scale.','finding'],
  ['finding-freshness.html','A coherent snapshot can still be old','An attributed research consideration separates a consistent view of facts from their freshness.','finding'],
  ['core.html','The financial contract','Find the financial rules, acceptance cases and operation semantics that guide your implementation.','core'],
  ['methodology.html','How a question becomes inspectable work','See how FinKore reads evidence, records uncertainty and corrects findings.','methodology'],
  ['transparency.html','What the numbers can tell you','Inspect canonical project metrics, counting units, availability, source baselines and historical measurement limits.','transparency'],
  ['founder.html','Will Gittens — professional profile','Explore front-end engineering, financial workflows, career progression and technical leadership alongside FinKore’s founder contributions.','founder'],
  ['governance.html','Governance: decisions open to challenge','Understand current project authority, proportional review, attribution, corrections and founder-led governance.','governance'],
  ['roadmap.html','Roadmap','Read FinKore’s project priorities, compare milestones and explore fictional financial cases to prepare a review.','roadmap'],
  ['about.html','About FinKore: financial software, open to investigation','Meet the people behind FinKore and see how research, software evidence and professional experience inform its financial software work.','about'],
  ['initiative.html','An open inquiry into financial software','FinKore’s accepted purpose, mission, values, institutional responsibilities and independence boundaries.','about'],
  ['publications.html','Published work & reading paths','Find existing investigations, approved interviews, technical cases and project releases with accurate attribution.','publications'],
  ['search.html','Find a question, source or rule','Search the public site locally by subject, collection, title or technical identifier.','search'],
  ['network.html','Contribute a perspective','Learn how to share a source, contribute professional experience or suggest a correction.','network'],
].map(([path,title,description,kind,searchKeywords])=>({path:`learn/${path}`,title,description,kind,searchKeywords,...(path==='about.html'?{label:'About'}:{})})).concat(KNOWLEDGE_PAGE)
export const PORTAL_PATHS = PORTAL_PAGES.map(p=>p.path)
// Exact approved-model source/route pairs. Registration alone grants no public eligibility.
export const APPLIED_PUBLICATIONS = Object.freeze({
  'PUB-0017': Object.freeze({body:'docs/institutional/website/applied/auditability.md',href:'applied-auditability.html'}),
  'PUB-0018': Object.freeze({body:'docs/institutional/website/applied/monetary-integrity.md',href:'applied-monetary-integrity.html'}),
})
export const PORTAL_DOCUMENTS = [
  {source:'docs/institutional/architectural-positioning.md',output:'learn/architecture.html',label:'Architecture',title:'Building financial software with FinKore',description:'Use financial rules, research and acceptance cases to guide design, implementation and verification in your own stack.',presentation:'architecture',documentNavigation:false},
  {source:'docs/institutional/website/prompt-library.md',output:'learn/engineering-prompts.html',label:'Engineering prompts',title:'Source-checking engineering prompts',description:'Three versioned engineering prompts alongside four retained exploration prompts; source checks, privacy and consumer boundaries.',presentation:'engineering-prompts',documentNavigation:false},
  {source:'docs/institutional/website/responsibilities.md',output:'learn/responsibilities.html',label:'Responsibility view',title:'Financial software responsibilities',description:'Separate current financial obligations from consumer-owned design, persistence, authorization, integrations and execution.',presentation:'responsibility-view',documentNavigation:false},
  {source:'conformance/README.md',output:'learn/conformance.html',label:'Conformance',title:'Portable acceptance cases',description:'Understand manifest discovery, published cases, traceability and consumer-owned financial execution.',documentNavigation:false},
  {source:'agentic/README.md',output:'learn/agentic.html',label:'Agentic Contract',title:'Operation semantics for machine clients',description:'Explore discoverable operation contracts, effects and safety boundaries without implying an executable agent service.',documentNavigation:false},
  // Keep the registered PUB-0008 title while giving its reader a plain display title.
  {source:'docs/institutional/founder/engineering-portfolio.md',output:'learn/founder-cases.html',label:'Engineering portfolio',title:'Six demonstrations through inspectable work',readerTitle:'Engineering portfolio',description:'Explore six FinKore engineering cases, from making rounding predictable to reviewing AI-assisted work, with links to the artifacts behind each decision.',presentation:'founder-portfolio',tocDepth:3,documentNavigation:false},
]

export const eligibleReadings=publications=>publications.filter(p=>p.visibility==='public'&&['approved','published','corrected'].includes(p.status)&&['cleared','existing_public_scope'].includes(p.permission))

export function isActivePublicArticle(publication) {
  return publication.format === 'article' && publication.visibility === 'public' &&
    ['approved', 'published', 'corrected'].includes(publication.status) &&
    ['cleared', 'existing_public_scope'].includes(publication.permission) && publication.approval?.state === 'recorded'
}

export function eligibleInvestigations(publications) {
  return publications.filter(publication => publication.type === 'technical_case_study' && isActivePublicArticle(publication))
}

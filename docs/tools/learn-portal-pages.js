// SPDX-License-Identifier: MPL-2.0
/**
 * Registers static public routes and presentation metadata. This developer tool
 * reads explicit publication declarations without changing repository sources.
 * It writes nothing and does not define or execute financial behavior.
 */
// Finite static compatibility routes; never a general redirect configuration.
export const ABOUT_ALIASES=Object.freeze({
  'learn/founder.html':'about.html#who',
  'learn/governance.html':'about.html#how',
  'learn/initiative.html':'about.html#what'
})
export const aboutHref=href=>{const [path,fragment]=href.split('#');const target=ABOUT_ALIASES['learn/'+path];return target?(fragment&&path==='founder.html'?'about.html#'+fragment:target):href}
export const KNOWLEDGE_PAGE=Object.freeze({path:'learn/knowledge.html',title:'Knowledge Explorer',description:'Follow selected relationships between public evidence, financial obligations, acceptance cases and related reading.',kind:'knowledge'})
export const PORTAL_PAGES = [
  ['index.html','Financial software, open to investigation','An independent research and engineering initiative investigating financial software knowledge and developing explicit, verifiable foundations.','home'],
  ['evidence.html','Research & Evidence','Explore implementation observations, academic findings and professional accounts, with their context and limitations.','evidence'],
  ['code-evidence.html','What real implementations choose','Explore pinned software editions, scoped readings and selected comparisons of financial behavior.','code'],
  ['academic.html','Read the argument. Keep the context.','Explore selected academic considerations, source authors and actual reading extent without confusing discovery with validation.','academic'],
  ['finding-allocation.html','Who receives the remaining cent?','A pinned implementation comparison separates conserving an amount from choosing the recipient of its remainder.','finding'],
  ['finding-precision.html','Calculation scale is a policy, not a display setting','An attributed research consideration distinguishes exact monetary meaning from a universal currency-wide calculation scale.','finding'],
  ['finding-freshness.html','A coherent snapshot can still be old','An attributed research consideration separates a consistent view of facts from their freshness.','finding'],
  ['core.html','The financial contract','Explore financial principles, precise specifications, portable acceptance cases and machine-client operation semantics.','core'],
  ['methodology.html','How a question becomes inspectable work','Follow FinKore’s accepted research method, including contrary evidence, non-normative outcomes and correction.','methodology'],
  ['transparency.html','What the numbers can tell you','Inspect canonical project metrics, counting units, availability, source baselines and historical measurement limits.','transparency'],
  ['founder.html','Will Gittens — professional profile','Explore front-end engineering, financial workflows, career progression and technical leadership alongside FinKore’s founder contributions.','founder'],
  ['governance.html','Decisions, open to challenge','Understand current project authority, proportional review, attribution, corrections and founder-led governance.','governance'],
  ['about.html','About FinKore: financial software, open to investigation','The initiative, the people and how FinKore investigates, preserves and develops financial software foundations.','about'],
  ['initiative.html','An open inquiry into financial software','FinKore’s accepted purpose, mission, values, institutional responsibilities and independence boundaries.','about'],
  ['publications.html','Published work & reading paths','Find existing investigations, approved interviews, technical cases and project releases with accurate attribution.','publications'],
  ['search.html','Find a question, source or rule','Search the public site locally by subject, collection, title or technical identifier.','search'],
  ['network.html','Contribute a perspective','Share engineering knowledge, a source, professional experience or a correction through existing participation routes.','network'],
].map(([path,title,description,kind])=>({path:`learn/${path}`,title,description,kind,...(path==='about.html'?{label:'About'}:{})})).concat(KNOWLEDGE_PAGE)
export const PORTAL_PATHS = PORTAL_PAGES.map(p=>p.path)
// Exact approved-model source/route pairs. Registration alone grants no public eligibility.
export const APPLIED_PUBLICATIONS = Object.freeze({
  'PUB-0017': Object.freeze({body:'docs/institutional/website/applied/auditability.md',href:'applied-auditability.html'}),
  'PUB-0018': Object.freeze({body:'docs/institutional/website/applied/monetary-integrity.md',href:'applied-monetary-integrity.html'}),
})
export const PORTAL_DOCUMENTS = [
  {source:'docs/institutional/architectural-positioning.md',output:'learn/architecture.html',label:'Architecture',title:'Building financial software with FinKore',description:'A language-independent financial domain contract and structured knowledge for engineers and AI agents, guiding design, implementation and consumer-owned verification.',presentation:'architecture',documentNavigation:false},
  {source:'docs/institutional/website/prompt-library.md',output:'learn/engineering-prompts.html',label:'Engineering prompts',title:'Source-checking engineering prompts',description:'Three versioned engineering prompts alongside four retained exploration prompts; source checks, privacy and consumer boundaries.',documentNavigation:false},
  {source:'docs/institutional/website/responsibilities.md',output:'learn/responsibilities.html',label:'Responsibility view',title:'Financial software responsibilities',description:'Separate current financial obligations from consumer-owned design, persistence, authorization, integrations and execution.',presentation:'responsibility-view',documentNavigation:false},
  {source:'conformance/README.md',output:'learn/conformance.html',label:'Conformance',title:'Portable acceptance cases',description:'Understand manifest discovery, published cases, traceability and consumer-owned financial execution.',documentNavigation:false},
  {source:'agentic/README.md',output:'learn/agentic.html',label:'Agentic Contract',title:'Operation semantics for machine clients',description:'Explore discoverable operation contracts, effects and safety boundaries without implying an executable agent service.',documentNavigation:false},
  {source:'docs/institutional/founder/case-studies.md',output:'learn/founder-cases.html',label:'Founder cases',title:'Six demonstrations through inspectable work',description:'Read six accepted cases connecting maintainer responsibility to financial modeling, architecture, investigation, preservation and AI assistance.',documentNavigation:false},
]

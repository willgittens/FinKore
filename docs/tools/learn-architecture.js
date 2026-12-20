// SPDX-License-Identifier: MPL-2.0
/**
 * Renders architectural reading aids from the accepted chapter.
 * This developer tool reads in-memory presentation data without changing files,
 * returns static HTML and does not define financial behavior.
 */

// Reader introduction based on the chapter's source map, responsibility model
// and adoption guidance. The example links to the existing Money rounding cases.
export function renderArchitectureIllustration() {
  return `<figure class="architecture-illustration">
    <img src="img/architecture-reference.jpg" width="1536" height="1024" alt="An engineer consults an open specification beside research papers, books and a magnifying glass." decoding="async" />
    <figcaption id="architecture-fit-caption">Research, software evidence, professional experience and specialist perspectives inform FinKore. Engineers and AI agents consult its financial principles, specifications, acceptance cases and operation semantics as they design and verify software in their own stack.</figcaption>
  </figure>`
}

export function renderArchitectureOverview(githubFileBaseUrl) {
  return `<div class="container architecture-overview">
  <section class="architecture-overview-prose" aria-labelledby="where-finkore-fits">
    <h2 id="where-finkore-fits">Where FinKore <span class="heading-accent">fits</span></h2>
    <p>Financial software has to preserve meaning across application layers and changes in technology. A team needs to decide how monetary amounts retain precision, when a workflow can change state, what makes an approval effective and which events belong in the audit history. FinKore gives teams shared language for these decisions and artifacts they can use to check the consequences.</p>
    <p>The <a href="#financial-domain-contract-layer">Financial Domain Contract Layer</a> is the formal part of that knowledge. <a href="coredoc.html">CoreDoc</a> states the financial obligations. <a href="specification.html">Specifications</a> define observable behavior and errors. <a href="conformance.html">Portable acceptance cases</a> pair inputs with expected observations, and the <a href="agentic.html">Agentic Contract</a> describes operation semantics for machine clients.</p>
    <p>The <a href="#financial-domain-knowledge-layer">Financial Domain Knowledge Layer</a> includes that contract and the <a href="evidence.html">research and evidence</a> that help explain the problem and compare alternatives. A recorded software choice or specialist perspective can inform a design or a proposal. Use the owning specification when you need the exact financial rule.</p>
    <p>Use these sources during requirements, design, implementation and review. Your team chooses the language, libraries, application boundaries and storage. It owns the product's code, integrations, authorization and operation. Transactions run in that consumer-owned software.</p>
  </section>
  <section class="architecture-example" aria-labelledby="rounding-example">
    <div>
      <h2 id="rounding-example">One amount, <span class="heading-accent">two rounding modes</span></h2>
      <p>At scale 2, <strong>10.005 EUR</strong> is a tie between 10.00 EUR and 10.01 EUR. The mode determines which value to return. Your team chooses the applicable business policy and implementation technology. The specification defines what each selected mode means, so the expected result stays the same across implementations.</p>
      <p class="architecture-source-links"><a href="where-to-start.html#walk-through-one-rounding-case">Try this rounding case in your own stack</a><a href="spec-money-rounding.html#money-rounding-003">Read the rounding requirement</a><a href="${githubFileBaseUrl}conformance/money/rounding.json" target="_blank" rel="noopener noreferrer">Inspect the rounding acceptance cases <span aria-hidden="true">↗</span></a></p>
    </div>
    <dl aria-label="Expected results at scale 2">
      <dt><code>HALF_UP</code></dt><dd>10.01 EUR</dd>
      <dt><code>HALF_EVEN</code></dt><dd>10.00 EUR</dd>
    </dl>
  </section>
  <section class="architecture-overview-prose" aria-labelledby="start-with-one-rule">
    <h2 id="start-with-one-rule">Start with <span class="heading-accent">one rule</span></h2>
    <p>Start where the financial risk already appears in your product. If an approval can become invalid after a change, examine the facts your application evaluates and the evidence it keeps. If amounts diverge across services, trace where each calculation selects its scale and mode. Either investigation can start with a single requirement.</p>
    <ol>
      <li><strong>Choose a decision.</strong> Identify one financial behavior your product needs to preserve, and follow the <a href="where-to-start.html">technical starting guide</a> to its obligation and requirement.</li>
      <li><strong>Compare evidence.</strong> Read the applicable acceptance cases and any related research or implementation observations. Note where the policy belongs to your product and where the contract fixes the expected result.</li>
      <li><strong>Verify in your stack.</strong> Use the <a href="implementation-guide.html">implementation guide</a> to connect the requirement and cases to your tests. Keep track of which cases you ran and what your application actually produced.</li>
    </ol>
    <p>AI agents can inspect the same sources and cite the relevant requirements and cases when proposing changes. Engineers review those proposals and verify expected outcomes against their own implementation.</p>
    <p>Go deeper in the <a href="#responsibility-diagrams">responsibility diagrams</a>, <a href="#adoption-modes">adoption modes</a> or <a href="#illustrative-stack-examples">illustrative stack examples</a>.</p>
  </section>
</div>`
}

// Node labels and edges transcribe the four accepted text diagrams. Coordinates
// control presentation only; solid and dotted relationships remain distinct.
const diagrams = [
  {
    id: 'traditional', title: 'Traditional financial software architecture', width: 840, height: 525,
    description: 'Consumer interactions run from presentation through application orchestration, domain implementation and infrastructure to persistence and external integrations. The separate FinKore reference guides application and domain design and review.',
    caption: 'Solid arrows show illustrative consumer interactions. Dotted arrows show design and review guidance. Consumers choose their application layout; requests do not pass through FinKore.',
    nodes: [
      ['reference', 20, 170, 265, 145, ['FinKore contract', 'CoreDoc / Specifications', 'Conformance / Agentic semantics']],
      ['presentation', 390, 25, 420, 50, ['Presentation']],
      ['application', 390, 115, 420, 50, ['Application orchestration']],
      ['domain', 390, 215, 420, 50, ['Domain implementation']],
      ['infrastructure', 390, 315, 420, 50, ['Infrastructure']],
      ['persistence', 355, 435, 205, 55, ['Persistence']],
      ['integrations', 595, 435, 230, 55, ['External integrations']],
    ],
    edges: [
      ['presentation', 'application', 'solid', '600,75 600,115'],
      ['application', 'domain', 'solid', '600,165 600,215'],
      ['domain', 'infrastructure', 'solid', '600,265 600,315'],
      ['infrastructure', 'persistence', 'solid', '600,365 600,400 458,400 458,435'],
      ['infrastructure', 'integrations', 'solid', '600,365 600,400 710,400 710,435'],
      ['reference', 'application', 'dotted', '285,200 330,200 330,140 390,140', ['design/review', 322,96]],
      ['reference', 'domain', 'dotted', '285,260 335,260 335,240 390,240', ['design/review', 340,298]],
    ],
  },
  {
    id: 'engineering', title: 'Financial engineering with FinKore', width: 850, height: 820,
    description: 'Investigated knowledge is context for a proposal, which requires governance review and acceptance. CoreDoc refines into specifications. Specifications branch to Conformance expectations, consumer implementation and Agentic semantics. Only consumer implementation supplies execution; expectations and semantics guide consumer verification.',
    caption: 'Solid arrows show proposal, refinement and consumer engineering steps. Dotted arrows show context or guidance. Evidence is not automatic normative acceptance; Conformance and Agentic do not execute consumer code. The diagram does not assert a research origin for every obligation.',
    nodes: [
      ['sources', 220, 20, 410, 55, ['Sources and investigated knowledge']],
      ['proposal', 220, 135, 410, 50, ['Financial proposal']],
      ['governance', 220, 235, 410, 50, ['Governance review and acceptance']],
      ['coredoc', 220, 335, 410, 50, ['CoreDoc foundation obligations']],
      ['specifications', 220, 435, 410, 50, ['Specification requirements']],
      ['conformance', 15, 565, 235, 70, ['Conformance', 'expectations']],
      ['implementation', 300, 565, 250, 70, ['Consumer-owned', 'implementation']],
      ['agentic', 600, 565, 235, 70, ['Agentic Contract', 'operation semantics']],
      ['verification', 280, 725, 290, 75, ['Consumer verification', 'observations and comparison']],
    ],
    edges: [
      ['sources', 'proposal', 'dotted', '425,75 425,135', ['Context, not automatic acceptance', 425,112]],
      ['proposal', 'governance', 'solid', '425,185 425,235'],
      ['governance', 'coredoc', 'solid', '425,285 425,335'],
      ['coredoc', 'specifications', 'solid', '425,385 425,435'],
      ['specifications', 'conformance', 'solid', '425,485 425,525 132,525 132,565'],
      ['specifications', 'implementation', 'solid', '425,485 425,565'],
      ['specifications', 'agentic', 'solid', '425,485 425,525 717,525 717,565'],
      ['implementation', 'verification', 'solid', '425,635 425,725'],
      ['conformance', 'verification', 'dotted', '132,635 132,762 280,762', ['Expectations', 132,694]],
      ['agentic', 'verification', 'dotted', '717,635 717,762 570,762', ['Semantics', 717,694]],
    ],
  },
  {
    id: 'ai-engineering', title: 'AI-assisted financial engineering', width: 790, height: 700,
    description: 'Business requirements and declared scope lead to an AI engineering task, selected knowledge, canonical specifications and derived semantics, then a proposed implementation. Consumer review and native verification produce actual observations for bounded comparison and reporting.',
    caption: 'Arrows show illustrative task progression and source consultation. This is not a FinKore-provided executable agent system. The consumer reviews the proposal, supplies execution and collects verification evidence; the diagram grants no execution authority.',
    nodes: [
      ['requirements', 100, 15, 590, 50, ['Business requirements and declared scope']],
      ['task', 100, 100, 590, 50, ["AI agent’s engineering task"]],
      ['knowledge', 100, 185, 590, 50, ['Locate selected financial knowledge']],
      ['canonical', 100, 270, 590, 70, ['Read relevant canonical specifications', 'and derived acceptance / operation semantics']],
      ['proposal', 100, 375, 590, 50, ['Proposed implementation']],
      ['review', 100, 460, 590, 50, ['Consumer review and native verification']],
      ['observations', 100, 545, 590, 50, ['Actual observations']],
      ['report', 100, 630, 590, 50, ['Bounded comparison and report']],
    ],
    edges: [
      ['requirements', 'task', 'solid', '395,65 395,100'],
      ['task', 'knowledge', 'solid', '395,150 395,185'],
      ['knowledge', 'canonical', 'solid', '395,235 395,270'],
      ['canonical', 'proposal', 'solid', '395,340 395,375'],
      ['proposal', 'review', 'solid', '395,425 395,460'],
      ['review', 'observations', 'solid', '395,510 395,545'],
      ['observations', 'report', 'solid', '395,595 395,630'],
    ],
  },
  {
    id: 'dependencies', title: 'Knowledge dependency versus runtime dependency', width: 850, height: 660,
    description: 'Applications A and B each depend operationally on their own chosen libraries and services. Application B additionally uses a FinKore reference to inform consumer decisions during design and review; no FinKore component is required in either runtime.',
    caption: 'Solid arrows show operational dependencies. The dotted relationship shows Application B’s knowledge dependency on FinKore. These responsibilities can coexist; the illustration makes no deployment, reliability or quality comparison.',
    nodes: [
      ['a-implementation', 20, 45, 370, 75, ['Application A', 'Consumer implementation']],
      ['a-libraries', 20, 180, 370, 60, ['Executable libraries / services']],
      ['a-behavior', 20, 300, 370, 60, ['Operational behavior']],
      ['b-implementation', 460, 45, 370, 75, ['Application B', 'Consumer implementation']],
      ['b-libraries', 460, 180, 370, 60, ['Its chosen libraries / services']],
      ['b-behavior', 460, 300, 370, 60, ['Operational behavior']],
      ['reference', 460, 435, 370, 55, ['FinKore reference']],
      ['decisions', 460, 585, 370, 55, ['Consumer decisions']],
    ],
    edges: [
      ['a-implementation', 'a-libraries', 'solid', '205,120 205,180'],
      ['a-libraries', 'a-behavior', 'solid', '205,240 205,300'],
      ['b-implementation', 'b-libraries', 'solid', '645,120 645,180'],
      ['b-libraries', 'b-behavior', 'solid', '645,240 645,300'],
      ['reference', 'decisions', 'dotted', '645,490 645,585', ['Informs design and review', 645,540]],
    ],
  },
]

const escapeMarkup = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]))

function renderDiagram(diagram) {
  const prefix = 'architecture-' + diagram.id
  const nodes = diagram.nodes.map(([id,x,y,width,height,lines]) => `<g class="architecture-diagram-node" data-node="${id}"><rect x="${x}" y="${y}" width="${width}" height="${height}" rx="7" />${lines.map((text,index) => `<text x="${x+width/2}" y="${y+height/2+(index-(lines.length-1)/2)*25}" dominant-baseline="middle">${escapeMarkup(text)}</text>`).join('')}</g>`).join('')
  const edges = diagram.edges.map(([from,to,type,points,label]) => `<g class="architecture-diagram-edge ${type}" data-from="${from}" data-to="${to}"><polyline points="${points}" marker-end="url(#${prefix}-arrow)" />${label ? `<text x="${label[1]}" y="${label[2]}">${escapeMarkup(label[0])}</text>` : ''}</g>`).join('')
  return `<figure class="architecture-diagram" data-diagram="${diagram.id}"><p class="architecture-diagram-help">Scroll horizontally if needed, or open the original text diagram below.</p><div class="architecture-diagram-scroll" tabindex="0" role="region" aria-label="${escapeMarkup(diagram.title)}; scroll to inspect the diagram"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${prefix}-title ${prefix}-description" viewBox="0 0 ${diagram.width} ${diagram.height}" width="${diagram.width}" height="${diagram.height}"><title id="${prefix}-title">${escapeMarkup(diagram.title)}</title><desc id="${prefix}-description">${escapeMarkup(diagram.description)}</desc><defs><marker id="${prefix}-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9" fill="none" /></marker></defs>${edges}${nodes}</svg></div><figcaption>${escapeMarkup(diagram.caption)}</figcaption></figure>`
}

export function decorateArchitectureDiagrams(html) {
  let index = 0
  const decorated = html.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/g, original => {
    const diagram = diagrams[index++]
    if (!diagram) throw new Error('Unexpected additional architectural text diagram')
    return renderDiagram(diagram) + '<details class="architecture-diagram-original"><summary>Original text diagram</summary>' + original + '</details>'
  })
  if (index !== diagrams.length) throw new Error('Expected four accepted architectural text diagrams')
  return decorated
}

// Contextual navigation is separate from the fingerprint-bound chapter body.
// It exposes existing repository documentation, not a new product or rule.
export function decorateArchitecturePilotNavigation(html, githubFileBase) {
  const followingSection = '<h3 id="knowledge-dependency-versus-runtime-dependency">'
  if (html.split(followingSection).length !== 2) throw new Error('Expected the accepted AI-assisted engineering section boundary')
  const pilot = escapeMarkup(githubFileBase + 'docs/institutional/knowledge-interface-pilot.md#use-the-local-pilot')
  const corpus = escapeMarkup(githubFileBase + 'docs/institutional/knowledge-interface-pilot-cases.json')
  const navigation = `<nav class="architecture-pilot-navigation" aria-label="Local Money rounding review prototype"><p><strong>Try the bounded local review.</strong> The repository-local, read-only prototype covers Money rounding. Its eighteen-case evaluation concerns internal instruction-set handling; human outcome review remains pending.</p><p><a href="${pilot}" target="_blank" rel="noopener noreferrer">Local-use instructions ↗</a> · <a href="${corpus}" target="_blank" rel="noopener noreferrer">Internal evaluation corpus ↗</a></p></nav>`
  return html.replace(followingSection, navigation + followingSection)
}

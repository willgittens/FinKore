// SPDX-License-Identifier: MPL-2.0
/**
 * This developer tool reads selected public records and returns Search markup
 * and metadata without changing files. It does not define financial behavior.
 */
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {eligibleReadings} from './learn-portal-pages.js'
import {records} from './learn-research.js'

export const searchPage=()=>`<div id="archive">
  <div class="mast"><h1>Search<span>.</span></h1>
    <div class="links" data-ready><a href="#paths">Reading paths ↓</a><button data-do="tray">Your sources (<span data-count>0</span>)</button><button data-do="edit">Ask your AI ↗</button></div>
  </div>
  <div class="archive-opening">
    <div><p class="rubric">Search the archive</p><h2>Find the <span>detail.</span></h2></div>
    <img src="img/search/archive.webp" width="660" height="440" alt="" fetchpriority="high" />
    <form id="search-form" role="search" action="search.html" method="get">
      <label class="sr" for="search-query">Question, title or identifier</label>
      <div class="field"><input id="search-query" name="q" type="search" autocomplete="off" placeholder="Try rounding" />
        <button type="submit" class="solid">Search</button><button type="button" aria-label="Clear search" data-do="clear" hidden>×</button></div>
      <label hidden>Collection or area<select id="search-collection" name="collection"><option value="">All public content</option>${['Code Evidence','Academic Research','Legacy Archive','Core','Founder','Institutional'].map(x=>`<option>${x}</option>`).join('')}</select></label>
      <div class="links tips">Try ${['KofBank','COBOL','Allocation','CORE-003.1'].map(x=>`<button type="button" data-do="suggest" data-key="${x}">${x}</button>`).join('')}</div>
    </form>
  </div>
  <p id="search-status" role="status" aria-live="polite">Loading the public index. Search runs in your browser.</p>
  <button data-do="retry" hidden>Retry loading the index</button>
  <noscript><p>Interactive search needs JavaScript. Browse the collections below.</p></noscript>
  <div data-ready>
    <div class="bar" id="matches"><h2 id="total" tabindex="-1"></h2><div class="links">
      <button class="pill" data-do="filters" aria-haspopup="dialog">Filters ☰</button>
      <label><span class="sr">Sort</span><select id="sort"><option>Relevance</option><option>Title A–Z</option><option>Content type</option></select></label>
    </div></div>
    <div id="chips" class="links"></div>
    <div class="listing"><aside><div id="sidebar"></div><div id="kept"></div></aside>
      <div><div id="search-results"></div><div class="actions" id="paging"></div></div>
    </div>
    <section id="paths" aria-label="Reading paths"></section>
    <section id="ask" aria-label="Ask your AI"></section>
    <section id="pairs" aria-label="Try a different pairing"></section>
  </div>
  <div class="bar explore"><strong>Keep exploring</strong><div class="links"><a href="coredoc.html">CoreDoc ↗</a><a href="evidence.html">Research &amp; Evidence ↗</a><a href="legacy.html">Legacy Archive ↗</a><a href="network.html">Network ↗</a></div></div>
  <div id="browse"><a href="specification.html">Browse requirements</a> · <a href="publications.html">Publications</a> · <a href="core.html">Technical reference</a> · <a href="about.html#who">Founder portfolio</a></div>
  <dialog aria-labelledby="modal-heading"><div class="bar"><h2 id="modal-heading"></h2><button data-do="close" aria-label="Close">Close ×</button></div><div id="panel"></div><div id="message" role="status"></div></dialog>
  <div id="notice" role="status"></div>
</div>`

// Each step cites a public identity. Proximity in a guide never creates a
// normative mapping. Missing publications are filtered again in the browser.
export const paths=[
  {name:'Failed transfers',question:'A transfer failed. Did the money move?',steps:[
    ['Who can change the balance?', 'Follow a request from the integration layer to the COBOL core. Read Elaine Richardson on diagnosing failures in a different system. She did not review KofBank.', ['PUB-0023','PUB-0005']],
    ['What persisted before the error?', 'In the controlled stops, the same response appeared both before and after the balances changed. Until you check the records, the outcome is uncertain.', ['source-PUB-0023','source-PUB-0023:recovery']],
    ['Was the action rejected?', 'A confirmed rejection has a no-partial-effect obligation. An error reply alone cannot establish rejection. The guard rule applies to Workflow transitions.', ['CORE-002.3','WORKFLOW-GUARD-003']],
    ['What would reveal a partial change?', 'The vector supplies a failing guard and expects unchanged state and facts. For a transfer, separately propose checking both balances and posting rows before and after recovery. The vector does not test KofBank.', ['workflow.guard.reject-001','PUB-0023']]
  ]},
  {name:'Repeated requests',question:'Two requests. How many payments?',steps:[
    ['What did the counter count?', 'Compare the two attempts with the stored charge. Read the open discussion about repeated requests and idempotency.', ['PUB-0024','discussion-29']],
    ['What identifies one instruction?', 'Compare the stored payment with the paper’s proposed conflict for different normalized content under one key. The paper did not test this project.', ['source-PUB-0024','MAP-0002']],
    ['When is an identity already in use?', 'A useful parallel is the identity of a committed audit event. The Audit requirement governs append operations. It does not settle payment retry policy.', ['CORE-003.1','AUDIT-APPEND-003']],
    ['What if the amount changes?', 'The case expects rejection of a repeated event identity without duplication. For a payment, propose reusing the key with a different amount. Specify the policy first and inspect stored charges separately from attempts.', ['audit.event.duplicate-identity-001','discussion-29']]
  ]},
  {name:'Allocation',question:'Who gets the last cent?',steps:[
    ['Can two correct totals hide different shares?', 'In the CoreDoc illustration, USD 0.02 and weights 2, 1, 2 give [1, 1, 0] cents in declared order. The illustrative alternative [1, 0, 1] preserves the same total.', ['PUB-0009','CORE-001.4']],
    ['How is the remainder assigned?', 'The MoneyPHP comparison describes a different policy based on fractional loss. Read the pinned edition and scope before drawing a conclusion.', ['CE-FINDING-0001']],
    ['What must each recipient receive?', 'Read the conservation principle alongside the ratio requirements. Check the scale and the order in which the remaining units are assigned.', ['CORE-001.4','MONEY-ALLOCATION-009','MONEY-ALLOCATION-010']],
    ['Which result does the published vector expect?', 'For USD 10.00 at scale 2 and ratios 3, 2, 1 the declared-order vector expects [5.01, 3.33, 1.66]. Check each position. The two-cent example is a separate illustration. No case runs here.', ['money.allocate.ratio.declared-order-001','CORE-001.4']]
  ]}
]
export const pairings=[
  ['Article + Evidence','What does the test actually establish?',7,['PUB-0023','source-PUB-0023']],
  ['Interview + Article','How would you investigate an ambiguous reply?',6,['PUB-0005','PUB-0023']],
  ['CoreDoc + Specification + Case','What does the total alone fail to tell us?',2,['CORE-001.4','MONEY-ALLOCATION-010','money.allocate.ratio.declared-order-001']],
  ['Discussion + Article + Research','When does a retry become a new instruction?',3,['discussion-29','PUB-0024','MAP-0002']]
]

const discussion='https://github.com/willgittens/FinKore/discussions/'
function discussions(root,network){
  const review=readFileSync(join(root,'learn/reviews.md'),'utf8')
  const rows=[...review.matchAll(/^### (.+)\n\n(.+)\n\n\*\*For:\*\* .+\n\n\[Join the discussion\]\(https:\/\/github.com\/willgittens\/FinKore\/discussions\/(\d+)\)/gm)]
    .map(([,title,excerpt,id])=>[id,title,excerpt])
  if(network.includes(discussion+'29"'))rows.unshift(['29','What counts as the same instruction?','Discuss idempotency in java-payment-core. If the amount changes on a retry, is this still the same payment?'])
  if(network.includes(discussion+'42"'))rows.push(['42','Share your experience','Bring a story from financial software, including lessons from legacy systems.'])
  return rows.map(([n,title,excerpt])=>({uid:'discussion-'+n,kind:'Discussions',title,excerpt,href:discussion+n,by:'Network · Discussion #'+n,collection:'Institutional'}))
}

export function searchArchive(root,content,publications,catalog,cases,network){
  const metadata={},extra=discussions(root,network)
  const published=JSON.parse(readFileSync(join(root,'learn/related-evidence.json'),'utf8'))
  const evidence=records(root,content,published,publications)
  const specs=Object.values(catalog.specs)
  for(const s of specs)metadata[s.href]={uid:s.source,path:s.source,kind:'Specifications',refs:s.rules}
  for(const p of eligibleReadings(publications)){
    if(p.format!=='article'&&p.type!=='legacy_interview')continue
    const interview=p.type==='legacy_interview'
    metadata[p.href]={uid:p.id,kind:interview?'Interviews':'Articles',by:p.authors.map(a=>a.name).join(', '),
      names:p.credits.join(' · '),tags:p.topics,origins:[p.id]}
  }
  for(const p of content.projects)for(const e of p.editions){
    metadata['code-evidence.html#'+e.id.toLowerCase()]={uid:e.id,kind:'Evidence',external:true,by:p.repository,
      origins:[p.repository+' @ '+e.commit_sha.slice(0,12)],limit:'Pinned edition and reading status only. Registration establishes no finding.'}
  }
  const sources=new Map(content.sources.map(s=>[s.id,s]))
  for(const r of evidence){
    if(r.kind==='Experience')continue // Interview excerpts stay in the authorized reader.
    const s=sources.get(r.id)
    const uid=r.id.startsWith('PUB-')?'source-'+r.id:r.id
    const origins=r.id.startsWith('PUB-')?[r.id.split(':')[0]]:r.origins
    const refs=(r.relations??[]).map(x=>x.split(' · ')[0]).filter(id=>catalog.requirements[id]||catalog.rules[id]||catalog.vectors[id])
    const data={uid,kind:'Evidence',by:r.by,origins,refs,limit:r.limit,reading:r.reading}
    if(r.kind==='Research'){
      metadata[r.href]={...data,external:true,path:s.record_id,names:s.study,summary:r.fact}
    }else{
      extra.push({...data,title:r.title,excerpt:r.fact,collection:'Code Evidence',href:'evidence.html#source-'+r.id,path:s?.source_path})
    }
  }
  // Ship just the searchable vector fields. Full inputs and observations stay
  // in the existing case reader. Keep related requirements distinct from owners.
  const checks=Object.entries(catalog.vectors).map(([id,v])=>[id,v.operation,v.path,v.requirements,JSON.parse(cases[id]).description])
  return {metadata,extra,checks,paths,pairings}
}

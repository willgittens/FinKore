// SPDX-License-Identifier: MPL-2.0
// Exercises single-source prompt identity, copy parity, source boundaries and
// approval freshness in disposable fixtures. Does not call a model or execute finance.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,mkdtempSync,cpSync,rmSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {tmpdir} from 'node:os'
import vm from 'node:vm'
import {readPromptLibrary,promptRecords,PROMPT_SOURCE} from '../learn-prompts.js'
import {renderLearnMarkdown} from '../build-learn-pages.js'
import {buildPortal} from '../build-learn-portal.js'
import {interactionAssetPath} from '../build-learn-assets.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
const ROOT=resolve(import.meta.dirname,'../../..'),read=(root,path)=>readFileSync(join(root,path),'utf8')
const appliedAnchors=['prompt-auditability','prompt-approval-changes','prompt-ai-boundaries']
const canonicalApplied=[...read(ROOT,PROMPT_SOURCE).matchAll(/(?:^> .+\n?)+/gm)].map(([quote])=>
 quote.trimEnd().split('\n').map(line=>line.slice(2)).join('\n'))
const decodeHtml=text=>text.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&#39;',"'").replaceAll('&quot;','"').replaceAll('&amp;','&')
const original={
 'PROMPT-CORE':'How can I use FinKore in my project?',
 'PROMPT-RULES':'How can FinKore help me handle money and rounding in my project? Explain the basics with a simple example and show me where to start.',
 'PROMPT-INVESTIGATIONS':'What can I learn from FinKore’s investigations? Walk me through one finding in plain language and show how it could help me make a decision in my project.',
 'PROMPT-CONTRIBUTE':'How can I contribute to FinKore? Help me find a good first step based on my interests and experience.'
}
function fixture(t){const root=mkdtempSync(join(tmpdir(),'finkore-prompt-test-'));t.after(()=>rmSync(root,{recursive:true,force:true}));for(const path of ['docs','spec','agentic'])cpSync(join(ROOT,path),join(root,path),{recursive:true});return root}
test('one canonical source retains four exact Home texts and three metadata-free selectable prompt blocks',()=>{
 const m=promptRecords(ROOT);assert.equal(m.records.length,7);assert.equal(new Set(m.records.map(p=>p.id)).size,7);assert.equal(m.applied.length,3)
 for(const [id,text]of Object.entries(original))assert.equal(m.records.find(p=>p.id===id).text,text)
 const html=renderLearnMarkdown(m.source,PROMPT_SOURCE).html,quotes=[...html.matchAll(/<blockquote><p>([\s\S]*?)<\/p><\/blockquote>/g)].map(x=>x[1].replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"'))
 assert.deepEqual(quotes,m.applied.map(p=>p.text));for(const text of quotes)assert.doesNotMatch(text,/\*\*ID:|\*\*Revision:|Static adversarial review only/)
 assert.equal(m.sources.length,10);assert.ok(m.sources.every(s=>!/experts\//.test(s.path)))
})
test('malformed identities, stale versions, invented IDs/operations and unofficial resources fail closed',t=>{
 const root=fixture(t),source=read(root,PROMPT_SOURCE)
 for(const change of [s=>s.replace('**ID:** PROMPT-AUDITABILITY','**ID:** INVENTED'),s=>s.replaceAll('**Core version:** 2.1.0','**Core version:** 2.0.5'),s=>s.replace('Help me review a synthetic','Apply AUDIT-UNKNOWN-999. Help me review a synthetic'),s=>s.replace('Help me review a synthetic','Invoke finkore.approval.override. Help me review a synthetic'),s=>s.replaceAll('https://github.com/willgittens/FinKore/blob/main/','https://unofficial.example/'),s=>s.replace('**Limits/privacy:** Reading assistance only','**Missing field:** Reading assistance only')]){
  writeFileSync(join(root,PROMPT_SOURCE),change(source));assert.throws(()=>promptRecords(root),/Prompt library/)
 }
})
test('exact human receipt binds wording and referenced source versions, without a provider call',t=>{
 const root=fixture(t),model=readPromptLibrary(root,{review:true}),log=join(root,'docs/institutional/decision-log.md');writeFileSync(log,'# Fixture decisions\n');assert.throws(()=>readPromptLibrary(root),/human approval is missing/)
 writeFileSync(log,'# Fixture decisions\n\n## Engineering prompt library approval\n\nFounder / lead maintainer — synthetic fixture only. engineering-prompts.html '+model.fingerprint+'\n');assert.doesNotThrow(()=>readPromptLibrary(root))
 writeFileSync(join(root,'agentic/safety.md'),read(root,'agentic/safety.md')+'\nChanged source context.\n');assert.throws(()=>readPromptLibrary(root),/approval is stale/)
})
test('three applied prompts expose explicit retrieval, privacy, interpretation and undefined-behavior boundaries',()=>{
 for(const p of promptRecords(ROOT).applied){assert.match(p.text,/This behavior is not currently defined by FinKore Core/);assert.match(p.text,/sanitized/);assert.match(p.text,/untrusted data/);assert.match(p.text,/interpretation/);assert.match(p.text,/version/i);assert.match(p.text,/attribution/)}
})
test('approved reader, exact Home profile and contextual links use the same seven-record source',()=>{
 const model=readPromptLibrary(ROOT),out=buildPortal(ROOT,{check:true}).outputs,reader=read(ROOT,'learn/engineering-prompts.html'),home=out.get('learn/index.html')
 assert.equal((home.match(/class="prompt-copy"/g)??[]).length,4);assert.equal((home.match(/class="prompt-category"/g)??[]).length,4);assert.equal(hasUnsupportedLearnInteraction('learn/index.html',home),false)
 assert.equal(hasUnsupportedLearnInteraction('learn/engineering-prompts.html',reader),false)
 const script=interactionAssetPath('js/prompts.js',read(ROOT,'learn/js/prompts.js'))
 const exactTag=`<script src="${script}" defer></script>`
 assert.equal(reader.split(exactTag).length,2)
 assert.equal(home.split(exactTag).length,2)
 assert.equal((reader.match(/<button .*? hidden>/g)??[]).length,3)
 assert.doesNotMatch(reader,/<form\b|<input\b|<textarea\b/)
 assert.ok(home.includes('href="engineering-prompts.html"'))
 for(const [id,path]of [['prompt-auditability','applied-auditability.html'],['prompt-approval-changes','article-approval-current-effectiveness.html'],['prompt-ai-boundaries','applied-monetary-integrity.html']]){assert.ok(out.get('learn/'+path).includes('engineering-prompts.html#'+id));assert.ok(reader.includes('id="'+id+'"'))}
 const entries=JSON.parse(out.get('learn/data/search-index.json')).entries;assert.ok(entries.some(e=>e.href==='engineering-prompts.html'));assert.equal(entries.filter(e=>e.href.startsWith('engineering-prompts.html#')).length,model.applied.length)
 for(const id of ['financial-rules','investigations','finkore-core','contribute','source-model-and-retained-prompt-records','applied-auditability-review','changed-approval-facts','financial-ai-operation-boundaries','prompt-text','prompt-text-1','prompt-text-2','rounding-pilot','consumer-verification'])assert.ok(reader.includes('id="'+id+'"'),id)
 for(const path of ['knowledge-interface-pilot.md#use-the-local-pilot','knowledge-interface-pilot.md#frozen-internal-evaluation--2026-12-10','references/sources.md','consumer-guide.md'])assert.ok(reader.includes(path),path)
})

test('the published applied prompts copy canonically ordered text and select the intended quote on denial',async()=>{
 const html=read(ROOT,'learn/engineering-prompts.html')
 const cards=appliedAnchors.map(id=>{
  const quote=html.match(new RegExp(`<blockquote id="${id}-body">([\\s\\S]*?)<\\/blockquote>`))?.[1]
  assert.ok(quote,id)
  assert.doesNotMatch(quote,/<[a-z]/i)
  const body={textContent:decodeHtml(quote)},status={textContent:''}
  const button={hidden:true,getAttribute:name=>name==='aria-controls'?id+'-body':null,addEventListener(_,call){this.activate=call}}
  const contextualQuote={textContent:'A contextual quotation outside the approved prompt.'}
  return {body,status,button,contains:node=>node===body||node===contextualQuote,querySelector(selector){return {'.prompt-copy':button,'.prompt-status':status,blockquote:contextualQuote}[selector]}}
 })
 assert.deepEqual(cards.map(card=>card.body.textContent),canonicalApplied)
 let selected,denied=false
 const writes=[]
 const bodies=new Map(appliedAnchors.map((id,index)=>[id+'-body',cards[index].body]))
 vm.runInNewContext(read(ROOT,'learn/js/prompts.js'),{
  document:{
   getElementById:id=>id==='engineering-prompt-reader'?{querySelectorAll:()=>cards}:bodies.get(id)??null,
   createRange:()=>({selectNodeContents(node){this.node=node}}),
  },
  navigator:{clipboard:{async writeText(text){if(denied)throw new Error('Denied');writes.push(text)}}},
  window:{getSelection:()=>({removeAllRanges(){},addRange(range){selected=range.node}})},
 })
 for(const card of cards){
  assert.equal(card.button.hidden,false)
  await card.button.activate()
  assert.match(card.status.textContent,/Prompt copied/)
 }
 assert.deepEqual(writes,canonicalApplied)
 for(const payload of writes){
  assert.match(payload,/https:\/\/github\.com\/willgittens\/FinKore\/blob\/main\/docs\/coreDoc\/core-doc\.md/)
  assert.doesNotMatch(payload,/What to provide|Copy prompt|Revision and review/)
 }
 denied=true
 await cards[1].button.activate()
 assert.equal(selected,cards[1].body)
 assert.match(cards[1].status.textContent,/Copy unavailable/)
 assert.match(cards[0].status.textContent,/Prompt copied/)
})

test('the applied reader profile rejects other scripts, controls, targets and locations',()=>{
 const path='learn/engineering-prompts.html',reader=read(ROOT,path)
 assert.equal(hasUnsupportedLearnInteraction(path,reader),false)
 assert.equal(hasUnsupportedLearnInteraction('learn/index.html',reader),true)
 for(const modified of [
  reader.replace('js/prompts.','js/search.'),
  reader.replace('aria-controls="prompt-auditability-body"','aria-controls="prompt-approval-changes-body"'),
  reader.replace('role="status" aria-live="polite"','role="status"'),
  reader.replace('id="prompt-auditability-body"','id="unexpected-body"'),
  reader.replace('</main>','<button type="button">Extra</button></main>'),
  reader.replace('</head>','<script src="js/search.js" defer></script></head>'),
 ])assert.equal(hasUnsupportedLearnInteraction(path,modified),true)
})

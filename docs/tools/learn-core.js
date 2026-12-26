// SPDX-License-Identifier: MPL-2.0
/**
 * This developer tool reads public presentation data without changing it and returns
 * the static Core reader. It writes nothing and does not define financial behavior.
 */
import {escape,tag} from '../../learn/js/article-collection.js'
import {languages} from '../../learn/js/article.js'
import {domains,angles,goals,formats,scenes} from '../../learn/js/core-guide.js'
import {button,image,diagram,live,logRows,pills,reading,shareButtons,sources} from '../../learn/js/core-view.js'
import {eligibleInvestigations} from './learn-portal-pages.js'

const flowButtons=type=>`<div class="row" data-js>
  ${button('Save this run +','save','','data-type="'+type+'"')}
  ${button('Compare runs ↗','compare','dark')}
  ${button('View flow ↗','flow','dark','data-type="'+type+'"')}</div>`

function opening() {
  const first=['Ana approves','v1 · €1,200']
  return `<div class="bar mast"><h1>FinKore <span>Core</span></h1>
    <nav class="row" aria-label="On this page"><a href="#cases">Try a case ↓</a><a href="#guide">CoreDoc ↓</a><a href="#ask">Ask your AI ↓</a></nav></div>
  <section id="invoice">
    <div class="spread opening">
      <div>${tag('01　 /　 Approvals　 +　 Workflow')}<h2>Two approvals.<br><span>Two people?</span></h2>
      <p>A €1,200 invoice needs two different reviewers. Ana has approved it once. Who signs next?</p>
      <div class="row" role="group" aria-label="Second reviewer" data-js>${pills(['Ana again','Ben'],'actor',0)}</div></div>
      ${image('invoice',500,true)}
    </div>
    <div class="bar rule"><h3>Follow the <span>decision</span></h3>${button('Reset case ↺','reset','','data-type="invoice"')}</div>
    <div id="decision">${diagram(['Ana · v1 → Ana · v1','Two distinct reviewers on v1?','Approved','Pending',false])}</div>
    <div class="pair border">
      <div aria-live="polite">${tag('Current outcome')}<h3 id="outcome">Two clicks. <span>One person.</span></h3>
      <p id="reason">Ana’s second click still leaves this invoice one reviewer short. Try Ben instead.</p></div>
      <div data-js>${tag('Try an exception')}
      <label class="tick"><input id="revision" type="checkbox"> Change €1,200 to €1,250 between approvals</label>
      <div class="row">${button('Try to queue payment →','queue','pill primary')}${button('Ask about this ↗','ask','dark','data-type="invoice"')}</div></div>
    </div>
    <div class="pair audit border">
      <div>${image('ledger',210)}<div>${tag('Inside the audit trail')}<h3>What would a reviewer <span>see?</span></h3>
      <p>Each decision records the reviewer, amount and version. Switch to a partial log to see what gets lost.</p></div></div>
      <div><div class="bar"><h4>Invoice 42</h4><div class="row mini" data-js>${pills(['Full log','Partial log'],'log',0)}</div></div>
      <ol id="events">${logRows([first,first])}</ol><p id="gap" role="status"></p>${flowButtons('invoice')}</div>
    </div>
  </section>`
}

function cases(kofbank) {
  return `<section id="cases"><div class="bar rule"><h2>Try another <span>case</span></h2>
    <div class="row mini" data-js>${pills(['Split a bill','Trace €7'],'case',0)}</div></div>
    <div id="split">
      <div class="case-intro">${tag('02　 /　 Money　 /　 An experiment in cents')}
        <h3>Who gets the <span>extra cent?</span></h3><p>Split a bill. Change the order. Can every cent still be accounted for?</p></div>
      <div class="lab">
        <div><div id="coin-art">${image('envelopes')}</div>
          <div class="row" id="shares" role="group" aria-label="First recipient">${shareButtons([['Ana','€3.34'],['Ben','€3.33'],['Cam','€3.33']],0,false)}</div>
          <small id="order" data-js>Choose who comes first in the distribution order.</small></div>
        <div>${tag('Try a different split')}
          <div class="row amounts" data-js>
            <div><label for="amount">Bill amount</label><div class="stepper">
              ${button('−','minus','','aria-label="Subtract one cent"')}<input id="amount" type="text" inputmode="decimal" aria-describedby="invalid" value="10.00">
              ${button('+','plus','','aria-label="Add one cent"')}</div></div>
            <div role="group" aria-label="Recipients"><small>Recipients</small><div class="row mini">${pills(['2','3','4'],'count',1)}</div></div></div>
          <p role="alert" id="invalid"></p>
          <div class="row mini" data-js>${pills(['Distribute remainder','Round down'],'method',0)}</div>
          <div aria-live="polite" aria-atomic="true">
            <div class="totals"><div class="bar">Distributed <span id="distributed">€10.00</span></div>
              <div class="bar">Unallocated <span id="left">€0.00</span></div></div>
            <p id="explain">The total matches. The extra cent goes to Ana.</p></div>
          <div class="row">${button('Ask about this split →','ask','','data-type="split"')}${button('Reset ↺','reset','dark','data-type="split"')}</div>
        </div>
      </div>
      <div class="bar border"><h4>Where does the <span>remainder go?</span></h4><a href="#guide" data-money>Explore Money →</a></div>
      <div id="split-flow">${diagram(['1000 cents ÷ 3','Do the shares add up?','€10.00 allocated','Review the split',true])}</div>
      <div class="bar border compact" data-js>${flowButtons('split')}${button('Try the €7 transfer →','case','','data-choice="1"')}</div>
    </div>
    <div id="trace" hidden>
      <div class="spread"><div>${tag('02　 /　 Money　 +　 Workflow')}
        <h3>Did the €7 go the <span>right way?</span></h3><p id="story"></p></div><div id="phones"></div></div>
      <div class="lab border">
        <div>${tag('Account statement')}<table aria-label="Transfer balances"><thead><tr><th>Account</th><th>Before</th><th>Change</th><th>After</th></tr></thead>
          <tbody id="statement"></tbody><tfoot><tr><th colspan="3">Combined balance</th><td>€50</td></tr></tfoot></table></div>
        <div><div id="quiz"></div><p id="hint" role="status"></p>
          <div id="complete" hidden>${kofbank?'<p>This euro example is fictional. The KofBank study reports separate local tests in Brazilian reais (R$7).</p><a href="article-kofbank-case-study.html">Read the KofBank study ↗</a>':''}</div>
          <div class="row">${button('Ask about this transfer ↗','ask','','data-type="trace"')}${button('Start over ↺','reset','dark','data-type="trace"')}</div></div>
      </div>
      <div class="bar border"><h4>Follow the <span>money</span></h4></div><div id="trace-flow"></div>
      <div class="bar border compact">${flowButtons('trace')}${button('Split a bill →','case','','data-choice="0"')}</div>
    </div>
  </section>`
}

function guide() {
  return `<section id="guide">
    <div class="spread"><div>${tag('03　 /　 CoreDoc　 /　 Reader’s guide')}
    <h2>One decision.<br><span>Five questions.</span></h2>
    <p>Follow invoice 42 from the amount on the page to the record a reviewer can check. Try a different domain to see what changes.</p></div>${image('journal',375)}</div>
    <div class="guide border"><div data-js>${tag('Explore a domain')}<div class="row">${pills(domains.map(d=>d.name),'domain',3)}</div></div>
      <div id="reading">${reading(3,0)}</div></div>
    <div id="live" class="border" aria-live="polite">${live(3,false,'Ana acted twice on v1. There is only one distinct reviewer.',['Invoice 42 · v1','Two distinct reviewers on v1?','Approved','Pending',false])}</div>
    <div class="border refs"><small>These examples use a sample policy. Check the published documents for formal requirements.</small>
      <div class="row" id="sources">${sources(3)}</div></div>
  </section>`
}

const select=(key,label,values)=>`<label>${label}<select name="${key}">${values.map((v,i)=>`<option value="${i}">${escape(v)}</option>`).join('')}</select></label>`
const dialog=(id,title,body)=>`<dialog id="${id}" aria-labelledby="${id}-title"><div class="bar">
  <div>${tag('FinKore Core　 /　 '+({flow:'Decision map',compare:'Compare runs',editor:'Ask your AI'})[id])}<h2 id="${id}-title">${title}</h2></div>${button('×','close','pill','autofocus aria-label="Close"')}</div>${body}<p class="feedback" role="status"></p></dialog>`
function tools() {
  const names=domains.map(d=>d.name),objectives=goals.map(g=>g[0])
  return `<section id="ask">
    <div class="bar rule"><h2>Ask <span>your AI</span></h2>${button('Compare two runs ↗','compare')}</div>
    <div class="spread"><div>${tag('04　 /　 Across domains')}
    <h3 id="suggestion">Can two clicks count as two approvals? How do the domains interact?</h3>
    <p id="objective">${goals[5][1]}</p>
    <div class="row">${button('Copy prompt','quick','pill primary')}${button('Review & edit →','edit','dark')}</div>
    <small id="context" role="status"></small></div>${image('inspection',310)}</div>
    <div class="row mini border" data-js>Include in the prompt ${pills(names,'select-domain',[3,1,2])}</div>
    <div class="row mini border" data-js>${pills(objectives,'goal',5)}</div>
  </section>
  <p role="status" id="message"></p>
  ${dialog('flow','View <span>flow</span>',`<div id="flow-body"></div><div class="row">${button('Ask about this flow','ask-flow','pill primary')}${button('Download Mermaid','mermaid','pill')}${button('Copy as text','copy-flow','pill')}</div><textarea hidden readonly aria-label="Flow text"></textarea>`)}
  ${dialog('compare','What <span>changed?</span>',`<p>Saved runs stay in this tab until you reload.</p>
    <div class="form-grid">${select('a','Run A',[])}${select('b','Run B',[])}</div>
    <div id="differences" aria-live="polite"></div><div class="row">${button('Ask across domains','ask-pair','pill primary')}${button('Download comparison','download-pair','pill')}</div>`)}
  ${dialog('editor','Ask <span>across domains</span>',`<div class="composer"><div>
    <div class="form-grid">
      ${select('scene','Scenario',Object.values(scenes))}${select('goal','Goal',objectives)}
    </div>
    <div class="row mini" role="group" aria-label="Domains">${pills(names,'select-domain',[3,1,2])}</div>
    <small id="domain-note"></small>
    <label>Your question<textarea rows="2" name="question"></textarea></label>
    ${select('angle','Challenge from',angles.map(a=>a[0]))}
    <div class="form-grid">${select('language','Response language',languages)}${select('format','Format',formats)}</div>
    <details><summary>Scenario, references &amp; notes</summary>
    <div class="form-grid">${[['example','Simulated results'],['verify','Verify against CoreDoc'],['links','Reference links'],['diagram','Mermaid diagram']].map(([key,title])=>`<label class="tick"><input type="checkbox" name="${key}">${title}</label>`).join('')}</div>
    <label>Additional notes · use synthetic data only<textarea rows="2" name="notes"></textarea></label></details></div><div>
    <div class="bar"><label for="draft">Editable prompt</label><small id="count"></small></div>
    <textarea id="draft" rows="10"></textarea>
    <div class="row">${button('Copy prompt','copy','pill primary')}${button('Download TXT','download','pill')}${button('Reset draft','reset-draft')}</div><small>Compose locally. Use synthetic data only. You choose where to paste the text.</small></div></div>`)}`
}

export function corePage(publications,directory) {
  const study=eligibleInvestigations(publications).some(p=>p.id==='PUB-0023' && p.href==='article-kofbank-case-study.html')
  return `<div class="core-page">${opening()}${cases(study)}${guide()}${tools()}
    <details class="directory"><summary>Financial contract, specifications &amp; reading paths</summary>${directory}</details></div>`
}

// SPDX-License-Identifier: MPL-2.0
// Render the full article at build time. The browser only switches active readings.
import {action,escape as e,tag} from './article-collection.js'
import {guide,github,discussion,art,topics,objectives,readings,maintainer,sample,relatedCase,sections,passages,angles,languages,formats,flags,vector,study} from './about-guide.js'

function picture(key){
  const [file,alt]=art[key],path='img/'+file
  return `<img src="${path}.webp" srcset="${path}-384.webp 384w, ${path}.webp 768w" sizes="(max-width:740px) 90vw, (max-width:1280px) 45vw, 590px" width="768" height="512" alt="${e(alt)}" ${key==='ledger'?'fetchpriority="high"':'loading="lazy" decoding="async"'} />`
}
const link=(href,label)=>`<a href="${e(href)}"${href.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':''}>${e(label)} ${href.startsWith('#')?'↓':'↗'}</a>`
const ask=(label,section='',goal='')=>action(label+' ↗',`data-ask="${section}" data-goal="${goal}" aria-haspopup="dialog"`)
const bar=(title,actions)=>`<div class="bar"><h2>${title}</h2>${actions}</div>`
const paragraphs=x=>x.paragraphs.map(p=>'<p>'+e(p)+'</p>').join('')
function picker(key,items=key==='goal'?objectives:readings[key]){
  const current=key==='goal'?7:0
  return `<div data-js class="choices ${key}">${items.map(({name,label},i)=>{
    const number='0'+(i+1)
    let prefix=''
    if(key==='role'||key==='chapter')prefix='<span>'+number+'</span>'
    if(key==='work')prefix='<span>'+number+' &nbsp; / &nbsp; '+['Investigate','Specify','Participate'][i]+'</span>'
    if(key==='voice')prefix='<small>'+['Legacy Archive 001','Legacy Archive 002','Case study / KofBank'][i]+'</small>'
    return `<button type="button" data-select="${key}" data-choice="${i}" aria-pressed="${i===current}">${prefix}${e(name??label)}</button>`
  }).join('')}</div>`
}

function payouts(amounts){
  return `<dl class="payouts">${sample.people.map((person,i)=>{
    const cents=amounts[i]
    const value=cents===undefined?'<span aria-hidden="true">—</span><span class="sr">Missing entry</span>':cents+'¢'
    return `<div><dt>${person}</dt><dd><b class="${cents!==readings.split[0].amounts[i]?'changed':''}">${value}</b>Weight ${sample.weights[i]}</dd></div>`
  }).join('')}</dl>`
}

function links(key,x,i){
  const source=n=>topics[n].href
  switch(key){
    case 'role':return link(i===3?'#workings':'#mission',x.links[0])+link(source(x.sources[0]),x.links[1])+ask('Ask your AI',key)
    case 'chapter':return [
      link(source(1),'See the project history')+link(source(0),x.links[0]),
      link(source(2),x.links[0])+link('specification.html','Specifications')+link('conformance.html','Conformance'),
      link(source(4),'Read Elaine’s account')+link(source(5),x.links[0]),
      link(source(7),x.links[0])+link(source(9),'Allocation cases')
    ][i]+ask('Ask about this chapter',key)
    case 'split':return link(sample.spec,x.links[0])+link(relatedCase,x.links[1])+ask('Test this result',key)
    case 'voice':return link(source(x.sources[0]),x.links[0])+ask('Ask a follow-up',key)
    case 'work':return link(source(x.sources[0]),x.links[0])+ask('Ask about '+x.name,key)
    case 'join':return link(discussion,x.links[0])+ask('Draft with your AI',key)
  }
}

function readingsView(key,items=readings[key]){
  return `<div class="readings" data-readings="${key}">${items.map((x,i)=>{
    const level=key==='split'?'h4':'h3'
    return `<div class="reading${i===0?' current':''}">
      <div class="piece">${tag(x.tag)}${key==='split'?payouts(x.amounts):''}
        <${level}>${e(x.title)}</${level}>${paragraphs(x)}
        <div class="links">${links(key,x,i)}</div>
      </div>${picture(x.art)}
    </div>`
  }).join('')}</div>`
}

function askSection(accounts){
  const initial=readings.role[0],goal=objectives[initial.goal]
  return `<section id="ask" data-js>
    ${bar('Ask <span>your AI</span>',ask('Build a prompt'))}
    <div class="spread">
      <div><p class="rubric" id="objective">Ask across topics / ${e(goal.label)}</p><h3 id="suggestion">${e(goal.question)}</h3>
        <p id="instruction">${e(goal.instruction)}</p><p class="order">${e(initial.topics.map(i=>topics[i].label).join(' → '))}</p>
        <div class="links">${action('Copy prompt','class="primary" data-copy')}${ask('Review & edit')}</div>
        <p class="notice" role="status">Copy this prompt into your preferred AI assistant.</p>
      </div>${picture('typewriter')}
    </div>${picker('goal')}
    <dialog aria-labelledby="editor-heading" data-settings="${editorSettings(accounts)}"></dialog>
  </section>`
}

// Only serialize the editor settings. The browser reads passage text from
// the article itself so it cannot drift from the selected public reading.
function editorSettings(accounts){
  const settings=({name,goal,topics,sources,amounts})=>({name,goal,topics,sources,amounts})
  const choices=Object.entries({...readings,voice:accounts}).map(([key,rows])=>[key,rows.map(settings)])
  const {currency,amount,scale,weights,people}=sample
  return e(JSON.stringify({
    objectives,sections,passages,angles,languages,formats,flags,vector,
    sample:{currency,amount,scale,weights,people},maintainer:settings(maintainer),
    topics:topics.map((topic,i)=>i===study.topic&&accounts.length<3?null:topic),
    studyTopic:study.topic,readings:Object.fromEntries(choices)
  }))
}

export function aboutPage({identity,profile,governance,repository,includeStudy}){
  const accounts=includeStudy?readings.voice:readings.voice.slice(0,2)
  return `<div id="about" data-study="${includeStudy}">
  <div class="mast" id="archive"><h1>About FinKore<span>.</span></h1>
    <nav class="links" aria-label="About sections">${link('#flow','Find your role')}${link('#story','Our story')}${ask('Ask your AI')}</nav>
  </div>
  <section id="what" itemscope itemtype="https://schema.org/Organization" itemid="https://finkore.dev/#initiative">
    <meta itemprop="name" content="FinKore" /><meta itemprop="url" content="https://finkore.dev/" /><meta itemprop="sameAs" content="${github}/FinKore" />
    <div class="spread" id="lead">
      <div>${tag('An open invitation')}<h2>What can <span>you verify?</span></h2>
      <p>FinKore is an independent research and engineering project. We publish financial rules, the evidence behind them and cases you can try in your own system.</p></div>
      ${picture('ledger')}
      <nav aria-label="Reading guide">${tag('Reading guide')}${guide.map(([t,id],i)=>`<a href="#${id}"${id==='ask'?' data-js':''}><span>0${i+1}</span>${e(t)} ↓</a>`).join('')}</nav>
    </div>
  </section>
  <section id="flow">
    ${bar('Where would you start?',ask('Challenge a claim','role',5))}
    <div class="side">${picker('role')}${readingsView('role')}</div>
  </section>
  <section id="story">
    ${bar('Our story',action('Next chapter →','data-next'))}
    <div class="center">${tag('Four chapters')}<h3>Why was this <span>test written?</span></h3>
      <p>A test can survive a rewrite while the reason for it disappears.</p></div>
    ${picker('chapter')}${readingsView('chapter')}
  </section>
  <section id="mission">
    ${bar('Our mission',ask('Explain FinKore','split',0))}
    <div class="spread"><div>${tag('A financial rule in everyday language')}
      <h3>Who got the <span>last cent?</span></h3>
      <p>We want the people who design, build and review financial software to agree on what should happen and have a way to check it across programming languages.</p>
    </div>${picture('balance')}</div>
    <div class="bar light"><h3>Two cents. Three sellers.</h3>${picker('split')}</div>
    ${readingsView('split')}
  </section>
  <section id="people">
    ${bar('People behind the project',link('legacy.html','Visit the Legacy Archive'))}
    <div class="spread">${picture('interview')}<div>${tag('Interviews & field notes')}
      <h3>Who remembers <span>why?</span></h3>
      <p>A batch job waits. A banking rule changes overnight. Engineers who lived through those decisions can tell us what the code alone leaves out. The questions below are editorial.</p>
      <div class="links">${ask(includeStudy?'Compare three accounts':'Compare both accounts','voice',2)}</div>
    </div></div>
    <div class="side">${picker('voice',accounts)}${readingsView('voice',accounts)}</div>
  </section>
  <section id="how">
    <div id="workings">${bar('How we work',ask('Map the project','work',12))}
      ${picker('work')}${readingsView('work')}
    </div>
    <div class="links">${link('governance.html','Governance')}${link('roadmap.html','Roadmap')}</div>
    <details><summary>Mission, governance &amp; review</summary>${identity}${governance}</details>
  </section>
  <section id="who">
    <div id="maintainer">${bar('Meet the maintainer',link(github,'GitHub profile'))}
      <div class="spread">${picture('desk')}
        <div class="piece" itemscope itemtype="https://schema.org/Person" itemid="https://finkore.dev/founder.html#person">
          <meta itemprop="url" content="https://finkore.dev/about.html#who" />
          ${tag(maintainer.tag)}<h3 itemprop="name">${maintainer.title}</h3>
          ${paragraphs(maintainer)}
          <div class="links">${link('https://www.linkedin.com/in/will-gittens/','Connect on LinkedIn').replace('<a ', '<a itemprop="sameAs" ')}
            ${ask('Prepare a question','maintainer')}${link('founder-cases.html','Engineering portfolio')}</div>
        </div>
      </div>
      ${profile}
    </div>
  </section>
  ${askSection(accounts)}
  <section id="connect"><div id="join">
    <div class="bar"><h2 id="connect-title">Take part</h2>${picker('join')}</div>
    ${readingsView('join')}
  </div></section>
  <details class="technical"><summary>Repository introduction and technical scope</summary><div class="prose">${repository}<p>${link('privacy.html','Privacy and site boundaries')}</p></div></details>
  <nav id="sources" aria-label="Explore FinKore"><strong>Explore FinKore</strong><div class="links">
    ${link('coredoc.html','CoreDoc')}${link('evidence.html','Research & Evidence')}${link('legacy.html','Legacy Archive')}${link(discussion,'Join the discussion')}
  </div></nav>
  <p role="status" class="sr" id="reading-status"></p>
</div>`
}

// SPDX-License-Identifier: MPL-2.0
/**
 * This developer tool reads editorial selections and renders the Network reader.
 * It returns static HTML without changing files and does not define financial behavior.
 */
import assert from 'node:assert/strict'
import {action,escape as e,tag} from '../../learn/js/article-collection.js'
import {guide} from '../../learn/js/network-guide.js'

const discuss='https://github.com/willgittens/FinKore/discussions'
const roles=guide.topics.filter(t=>t.art)
const source=/^(?:[a-z0-9-]+\.html(?:#[a-z0-9-]+)?|https:\/\/github\.com\/willgittens\/FinKore\/(?:discussions(?:\/[1-9]\d*)?|blob\/main\/[\w./-]+(?:#[\w-]+)?))$/
const text=s=>typeof s==='string'&&s.trim().length>0
const fields=(obj,keys,id)=>keys.split(' ').forEach(key=>assert(text(obj?.[key]),`Network: invalid ${key} for ${id}`))

export function networkModel(collection){
  assert(collection?.schemaVersion===1&&Array.isArray(collection.items),'Network: invalid question collection')
  const ids=new Set(guide.topics.map(t=>t.key))
  const items=[]
  for(const item of collection.items){
    const id=item?.id
    assert(typeof id==='string'&&/^[a-z][a-z0-9-]*$/.test(id)&&!ids.has(id),'Network: invalid or duplicate question ID '+id)
    ids.add(id)
    assert(typeof item.published==='boolean','Network: missing publication status for '+id)
    if(!item.published)continue
    fields(item,'name headline headlineAccent preview body title detail source ref claim test research',id)
    fields(item.art,'file alt',id)
    fields(item.topic,'label notes',id)
    assert(/^[a-z0-9-]+\/[a-z0-9-]+$/.test(item.art.file),'Network: invalid art path for '+id)
    assert(item.headline.endsWith(item.headlineAccent),'Network: accent must end headline for '+id)
    assert(source.test(item.source)&&!item.source.includes('..'),'Network: invalid question source for '+id)
    if(item.related){
      fields(item.related,'href label',id)
      assert(source.test(item.related.href)&&!item.related.href.includes('..'),'Network: invalid related source')
    }
    if(item.topic.order!==undefined)assert(Number.isFinite(item.topic.order),'Network: invalid topic order')
    if(item.discussion)assert(item.discussion.startsWith(discuss+'/')&&source.test(item.discussion),'Network: invalid discussion')
    if(item.testQuestion!==undefined)fields(item,'testQuestion',id)
    for(const role of roles)fields(item.perspectives?.[role.key],'question body',id+' / '+role.label)
    assert([item.test,item.research,item.body+' '+Object.values(item.perspectives).map(p=>p.question).sort((a,b)=>b.length-a.length)[0],
      'Consider the claim “'+item.claim+'” What evidence would support or weaken it?'].every(x=>x.length<=2200),'Network: example exceeds 2200 characters for '+id)
    items.push(item)
  }
  const topics=[...guide.topics,...items.map(x=>({...x.topic,key:x.id,href:x.source}))]
    .sort((a,b)=>(a.order??Infinity)-(b.order??Infinity))
  const featuredId=items.find(x=>x.id===collection.featuredId)?.id??items[0]?.id
  return {...guide,topics,items,featuredId,discuss}
}

const link=(href,label)=>`<a href="${e(href)}"${href.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':''}>${e(label)} ${href.startsWith('#')?'↓':'↗'}</a>`
const ask=(label,goal='',passage='')=>action(label+' ↗',`data-ask="${goal}" data-passage="${passage}" aria-haspopup="dialog"`)
const bar=(title,right)=>`<div class="bar"><h2>${title}</h2>${right}</div>`
const image=({file,alt},size=45)=>`<img src="img/${file}.webp" srcset="img/${file}-384.webp 384w, img/${file}.webp 768w" sizes="(max-width:740px) 90vw, (max-width:1280px) ${size}vw, ${Math.round(size*12.8)}px" width="768" height="512" alt="${e(alt)}" ${size===50?'fetchpriority="high"':'loading="lazy" decoding="async"'} />`
const piece=(label,title,body,actions)=>`<div class="piece">${tag(label)}<h3>${e(title)}</h3><p>${e(body)}</p><div class="links">${actions}</div></div>`
const jump=(dest,action)=>dest==='write'?`<a data-js href="#write">${e(action)} ↓</a>`:link('#'+dest,action)
const num=n=>String(n).padStart(2,'0')
function picker(key,values,active=0,pills=false){
  return `<div data-js class="choices ${pills?'pills':'lanes'}">${values.map((label,i)=>`<button type="button" data-pick="${key}" data-choice="${i}" aria-pressed="${i===active}">${pills?'':'<span>'+num(i+1)+'</span>'}${e(label)}</button>`).join('')}</div>`
}
const group=(key,i,extra='')=>`class="reading ${extra}" data-panel="${key}" data-choice="${i}"`
function writing(id,label,placeholder,copy){
  return `<div class="editor" data-js>
    <label>${label}<textarea id="${id}" rows="4" maxlength="2200" autocomplete="off" placeholder="${e(placeholder)}"></textarea></label>
    <p class="hint">Kept in this tab until reload or close. Omit private details.</p>
    <div class="links">${action(copy,`class="primary" data-copy="${id}" disabled`)}${action('Use example',`data-fill="${id}"`)}${action('Clear',`data-clear="${id}" disabled`)}</div>
    <div class="hint" role="status" id="${id}-status"></div>
  </div>`
}
function ways({paths,items}){
  return `<section id="flow">${bar('Four ways to take part',ask('Help me choose',0,1))}
    <div class="side">${picker('path',paths.map(x=>x.name))}
    <div>${paths.map((x,i)=>`<div ${group('path',i,'way')}>
      <div class="piece">${tag(x.name)}<h3>${e(x.title)}</h3>
      ${i?`<p>${e(x.text)}</p><div class="links">${jump(items.length||x.dest!=='write'?x.dest:'join',x.action)}${link(x.href,x.link)}${ask('Prepare with AI',x.goal,1)}</div>`:
        items.length?items.map((q,j)=>`<div ${group('issue',j)}><p>${e(q.preview)}</p><div class="links">${link('#featured',x.action)}${link(q.source,q.ref)}${ask('Prepare with AI',x.goal,1)}</div></div>`).join(''):
        `<p>Bring a question from your day at work and explain what would help you answer it.</p><div class="links">${link(discuss,'Open discussions')}${ask('Prepare with AI',1,1)}</div>`}
      </div>${image(x.art,23)}</div>`).join('')}</div>
    </div></section>`
}
function feature({items,featuredId}){
  if(!items.length)return ''
  const many=items.length>1
  return `<section id="featured">${bar('The featured question',many?action('Next question →','data-next="issue"'):'')}
    ${many?picker('issue',items.map(q=>q.name),items.findIndex(q=>q.id===featuredId),true):''}
    ${items.map((q,i)=>`<div ${group('issue',i)}>
      <div class="center">${tag('Illustrative case'+(many?' / '+num(i+1)+' of '+num(items.length):''))}
        <h3>${e(q.headline.slice(0,-q.headlineAccent.length))}<span>${e(q.headlineAccent)}</span></h3><p>${e(q.body)}</p>
      </div>
      <div class="panorama">${image(q.art,42)}
        ${piece('The question behind the case',q.title,q.detail,link(q.source,q.ref)+(q.related?link(q.related.href,q.related.label):'')+ask('Challenge the claim',5,2)+`<a target="_blank" rel="noopener noreferrer" href="network.html?question=${q.id}#featured">Permalink</a>`)}
      </div></div>`).join('')}
  </section>
  <section id="roles">${bar('Choose a perspective',ask('Compare perspectives',2,3))}
    ${picker('role',roles.map(r=>r.label))}
    ${items.map((q,i)=>`<div ${group('issue',i)}>${roles.map(({label,key,art},j)=>{
      const view=q.perspectives[key]
      return `<div ${group('role',j,'lens')}>${image(art,26)}
        ${piece(label+' / '+q.name,view.question,view.body,jump('write','Write a reply')+ask('Draft with your AI',1,3)+link(q.discussion||discuss,q.discussion?q.ref:'Discuss this case'))}
      </div>`
    }).join('')}</div>`).join('')}
  </section>`
}

function story({stories,interviews,topics}){
  return `<section id="story">${bar('Share a story',link('legacy.html','Legacy Archive'))}
    <div class="spread">${image({file:'network/history',alt:'A woman recording an oral history'})}
      <div>${tag('A note to the next maintainer')}<h3>What would you <span>pass on?</span></h3>
        <p>You remember why the overnight job had to wait. The person rewriting it may never get to ask. Tell them the part the code leaves out.</p>
        <div class="links">${ask('Prepare an interview',6,4)}</div></div>
    </div>
    ${bar('A story in three parts',action('Next part →','data-next="memory"'))}
    ${picker('memory',stories.map(s=>s.name))}
    <div class="writing"><div>
      ${stories.map((s,i)=>`<div ${group('memory',i)}>${piece(s.name,s.title,s.help,ask('Help with this part',s.goal,4)+link(discuss,'Discuss a story idea'))}</div>`).join('')}
      <p data-js id="progress" class="hint" role="status"></p></div>
      ${writing('memo','Your working draft',stories[0].sample,'Copy story')}
    </div>
  </section>
  <section id="interviews">${bar('From the Legacy Archive',ask('Compare both interviews',10,5))}
    <div class="accounts">${image({file:'about/interview',alt:'A conversation over coffee'},25)}
      ${interviews.map(({key,text},i)=>{
        const t=topics.find(x=>x.key===key)
        return piece('Legacy 00'+(i+1),t.label,text,link(t.href,'Read the interview'))
      }).join('')}
    </div>
  </section>`
}

function contributions({items,contributions,checklist}){
  if(!items.length)return ''
  return `<section id="write" data-js>${bar('Write a contribution',ask('Review my note',7,6))}
    <div class="compose">${picker('format',contributions.map(c=>c.name))}
      <div class="piece"><p class="rubric context"></p><h3 id="note-title"></h3><p id="example"></p>
        <div class="links">${items.map((q,i)=>`<span ${group('issue',i)}>${link(q.source,q.ref)}</span>`).join('')}${ask('Build a prompt','format',6)}</div>
      </div>
      ${writing('note','Your note','Describe what happened and what you would like someone to check.','Copy note')}
    </div>
  </section>
  <section id="review">${bar('Before you share',ask('Check for sensitive details',14,7))}
    <div class="review">${image({file:'network/review',alt:'Two colleagues checking a note'},38)}
      <div class="piece"><p data-js class="rubric context"></p><h3>Could someone check your note?</h3>
      ${checklist.map((text,i)=>`<label class="tick"><input type="checkbox" data-js data-check="${i}" />${e(text)}</label>`).join('')}
      <p class="hint" data-js id="checks" role="status"></p>
      <div class="links">${ask('Look for gaps',7,7)}<a id="discussion" href="${discuss}" target="_blank" rel="noopener noreferrer">Open discussions ↗</a></div>
    </div></div>
  </section>`
}

export function networkPage(model,channels){
  const ai=ask('Ask your AI')
  return `<div id="network">
  <div class="mast"><h1>Network<span>.</span></h1>
    <nav class="links" aria-label="Network sections">${link('#flow','Ways to join')}${model.items.length?link('#featured','Featured question'):''}${ai}</nav></div>
  <section class="spread" id="lead"><div>${tag('An invitation to participate')}<h2>What have <span>you seen?</span></h2>
    <p>FinKore brings together people who build, use and review financial software. A question from your day at work could change what someone tests tomorrow.</p>
    <div class="links">${link('#flow','Find a way in')}${ask('Ask your AI',0,1)}</div></div>
    ${image({file:'network/table',alt:'Four practitioners around a table'},50)}
  </section>
  ${ways(model)}${feature(model)}${story(model)}${contributions(model)}
  <section id="ask" data-js>${bar('Ask <span>your AI</span>',ask('Build a prompt'))}
    <div class="spread"><div><p class="rubric" id="objective"></p><h3 id="suggestion"></h3>
      <p id="instruction"></p><p class="order"></p>
      <div class="links">${action('Copy prompt','class="primary" data-copy="prompt"')}${ask('Review & edit')}</div>
      <p class="notice" role="status"></p>
    </div>${image({file:'about/typewriter',alt:'A typewriter and a globe'},36)}</div>
    ${picker('goal',model.objectives.map(o=>o.label),1,true)}
    <dialog aria-labelledby="editor-heading" data-settings="${e(JSON.stringify(model))}"></dialog>
  </section>
  <section id="join">${bar('Ready to take part?',link('contributing.html','Contribution guide'))}
    <div class="endnote">${image({file:'network/envelope',alt:'A blue envelope, pen and papers'},33)}
      ${piece('Your next step','Bring one question to the table.','GitHub Discussions are public. Copy only what you want others to see. Review your draft before posting. For an interview, begin with a brief introduction and leave out identifying details.',link(discuss,'Open GitHub Discussions')+ask('Prepare an introduction',15,1))}
    </div>
    <details class="channels"><summary>Review programs, corrections and participation channels</summary>${channels}<!-- Network aliases --></details>
  </section>
  <nav id="sources" aria-label="Explore FinKore"><strong>Explore FinKore</strong><div class="links">
    ${link('coredoc.html','CoreDoc')}${link('evidence.html','Research & Evidence')}${link('legacy.html','Legacy Archive')}${link(discuss,'Join the discussion')}
  </div></nav>
  <p class="sr" role="status" id="network-status"></p>
</div>`
}

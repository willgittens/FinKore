// SPDX-License-Identifier: MPL-2.0
// Tests public article discovery and local prompts without financial execution.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import test from 'node:test'
import {publicEditorial} from '../editorial-publications.js'
import {articleIndex,articleModel} from '../learn-article-index.js'
import {isActivePublicArticle} from '../learn-portal-pages.js'
import guide from '../../institutional/website/article-index.json' with {type:'json'}
import {compose,edition,examples,highlights,matches,modes,settings,sources} from '../../../learn/js/article-collection.js'

const root=process.cwd()
const editorial=publicEditorial(root)
const model=articleModel(root,editorial)
const {articles}=model
const byId=id=>articles.find(a=>a.id===id)
const pick=rows=>rows.map(({id})=>({id}))
const pair=pick([byId('PUB-0023'),byId('PUB-0024')])
const read=path=>readFileSync('learn/'+path,'utf8')
const html=read('publications.html')

test('each eligible article has exactly one static index row with public title, extract and canonical URL',()=>{
  const eligible=editorial.publications.filter(isActivePublicArticle)
  const ids=[...html.matchAll(/<article class="result" data-id="(PUB-\d+)">/g)].map(m=>m[1])
  assert.deepEqual(ids.sort(),eligible.map(a=>a.id).sort())
  for(const a of articles){
    const reader=read(a.href)
    assert.ok(reader.includes('rel="canonical" href="'+a.url+'"'))
    assert.ok(eligible.some(p=>p.id===a.id&&p.title===a.title&&p.summary===a.summary))
    if(a.extract)assert.ok(reader.replace(/<[^>]+>/g,'').replaceAll('&#39;',"'").replaceAll('&amp;','&').includes(a.extract))
    if(a.art)assert.ok(read('img/'+a.art+'.webp').startsWith('RIFF'))
  }
  for(const file of readdirSync('learn').filter(file=>file.endsWith('.html'))){
    const body=read(file)
    for(const asset of ['js/article-index.js','css/article-index.css'])assert.equal(body.includes(asset),file==='publications.html')
  }
  assert.doesNotMatch(html,/data:image|What if the nightly batch runs twice|Two approvals\. Two people|Illustrative pitch/i)
})

test('selection cannot add drafts, withdrawn content, duplicate records or broken editorial preferences',()=>{
  for(const change of [{visibility:'review'},{status:'withdrawn'},{permission:'pending'},{approval:{state:'pending'}}]){
    const publications=editorial.publications.map(p=>p.id==='PUB-0009'?{...p,...change}:p)
    const result=articleIndex(articleModel(root,{...editorial,publications}),'')
    assert.ok(!result.includes('article-last-cent-policy.html'))
  }
  const a=editorial.publications.find(isActivePublicArticle)
  assert.throws(()=>articleModel(root,{...editorial,publications:[a,a]}),/Duplicate/)
  for(const id of ['PUB-0009','PUB-9999']){
    const bad=structuredClone(guide)
    bad.editions.All.push(id)
    assert.throws(()=>articleModel(root,editorial,new Map(),bad),/Invalid article edition/)
  }
})

test('editions are deterministic, with an eligible lead, disjoint paths and complete ordering',()=>{
  const reverse=articleModel(root,{...editorial,publications:[...editorial.publications].reverse()})
  for(const topic of ['All',...model.topics]){
    const current=edition(model,topic)
    assert.deepEqual(current,edition(reverse,topic))
    const {lead,path,picks,index}=current
    assert.ok(topic==='All'||lead.topics.includes(topic))
    assert.ok(path.length<=3&&picks.length<=2)
    assert.equal(new Set([...path,...picks]).size,path.length+picks.length)
    assert.equal(new Set(index).size,articles.length)
    assert.equal(index.length,articles.length)
    assert.equal(index[0],lead)
  }
  assert.deepEqual(pick(edition(model).picks),pair)
  assert.deepEqual(pick(edition(model,'Payments').path.slice(0,2)),pair)
  for(const count of [0,1,2,3,4]){
    const sample={...model,articles:articles.slice(0,count).map(a=>({...a,art:''}))}
    const current=edition(sample)
    const {cover,features,trail}=highlights(current,'All')
    assert.equal(current.index.length,count)
    assert.equal(!!cover,count>0)
    assert.equal(!!trail,count>1)
    assert.equal(!!features,count>3)
    assert.ok(!(cover+features+trail).includes('<img'))
  }
  const extra={...articles[0],id:'PUB-9999',href:'new-reader.html'}
  assert.ok(edition({...model,articles:[...articles,extra]}).index.includes(extra))
})

test('filtering by author, participant, subject, summary and format preserves spelling',()=>{
  for(const term of ['MéLissa','KofBank','COBOL','controlled interruption','Will Gittens']){
    assert.ok(matches(byId('PUB-0023'),term,'Payments','Case study'))
  }
  assert.ok(matches(byId('PUB-0024'),'java payment core','',''))
  assert.ok(!matches(byId('PUB-0024'),'Leandro','COBOL','Case study'))
  assert.ok(!matches(byId('PUB-0023'),'','Payments','Methodology'))
  assert.ok(!articles.some(a=>matches(a,'nothing-here-xyz','','')))
})

test('every real pair and mode has a distinct prompt with all ordered sources',()=>{
  const prompts=new Set()
  assert.equal(modes.length,8)
  for(const [i,a] of articles.entries())for(const b of articles.slice(i+1)){
    for(const [goal,[,task]] of modes.entries()){
      const prompt=compose(model,{picks:pick([a,b]),goal})
      for(const token of [a.title,b.title,a.summary,b.summary,a.author,b.author,a.url,b.url,task])assert.ok(prompt.includes(token))
      assert.ok(prompt.indexOf(a.url)<prompt.indexOf(b.url))
      prompts.add(prompt)
    }
  }
  assert.equal(prompts.size,articles.length*(articles.length-1)/2*modes.length)
})

test('the three fixed examples preserve 1,000 cents and stay with the allocation source',()=>{
  const picks=[{id:'PUB-0009'}]
  for(const [i,row] of examples.entries()){
    assert.equal(row.reduce((n,value)=>n+value,0),1000)
    assert.deepEqual(row.map((n,j)=>n===(i===j?334:333)),[true,true,true])
    assert.match(compose(model,{picks,recipient:i}),/hypothetical example/)
    assert.doesNotMatch(compose(model,{picks:pair,recipient:i}),/€10\.00|extra cent/)
  }
  assert.equal(new Set(examples.map((_,recipient)=>compose(model,{picks,recipient}))).size,3)
})

test('one to four distinct sources preserve manual fragments, material, order and attribution',()=>{
  for(const count of [1,2,3,4]){
    const rows=articles.slice(0,count),picks=pick(rows)
    const prompt=compose(model,{picks})
    assert.equal(sources(model,picks).length,count)
    for(const row of rows)assert.ok(prompt.includes(row.url))
  }
  for(const picks of [[],pick(articles.slice(0,5)),[pair[0],pair[0]],[{id:'PUB-9999'}],
    [{...pair[0],clip:{from:'extract',text:'not in the source'}}]])assert.equal(compose(model,{picks}),'')
  const a=byId(pair[0].id),b=byId(pair[1].id)
  const picks=[pair[1],{id:a.id,clip:{from:'summary',text:'controlled interruption'}}]
  for(const material of [0,1,2]){
    const text=compose(model,{picks,material})
    assert.ok(text.includes('B / '+a.title)&&text.includes('controlled interruption'))
    assert.ok(!text.includes(a.summary)&&!text.includes(a.extract))
    assert.equal(text.includes(a.url),material!==1)
    assert.equal(text.includes(b.extract),material===2)
  }
  const missing={articles:[{...a,extract:''},b]}
  assert.match(compose(missing,{picks:pair,material:2}),/no short extract available/)
})

test('the two payment studies separate requests, recorded payments and unsupported claims',()=>{
  const question='How can two requests leave just one payment on the books?'
  const prompt=compose(model,{question,picks:pair,goal:3,audience:1,language:1,output:3})
  for(const token of [question,'Brazilian Portuguese','engineers','Given / When / Then','three language-independent tests',
    'synthetic','retry','Do not infer a duplicate charge','Melissa Monfre dos Santos','Leandro Moraes','Author — Will Gittens'])assert.ok(prompt.includes(token))
  const base=compose(model,{picks:pair})
  for(const [key,items] of Object.entries(settings)){
    const variants=items.map((_,i)=>compose(model,{picks:pair,[key]:i}))
    assert.equal(new Set(variants).size,items.length)
  }
  const additions=new Set()
  for(let mask=0;mask<16;mask++){
    const addons=[0,1,2,3].filter(i=>mask&(1<<i))
    const prompt=compose(model,{picks:pair,addons})
    assert.equal(prompt.includes('https://finkore.dev/coredoc.html'),addons.includes(3))
    assert.equal(prompt===base,!mask)
    additions.add(prompt)
  }
  assert.equal(additions.size,16)
})

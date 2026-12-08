// SPDX-License-Identifier: MPL-2.0
// Exercises recommendation selection, content preservation and layout fallbacks.
// Uses no browser/provider calls and does not define or execute financial behavior.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {renderRecommendedReading} from '../learn-presentation.js'
import {appliedReading} from '../build-learn-portal.js'

const items=count=>Array.from({length:count},(_,index)=>({href:`article-${index+1}.html`,title:`Reading ${index+1}`,description:'Original description',featured:index<2}))

test('one to many readings retain every destination in source order without requiring categories or artwork',()=>{
 for(const count of [0,1,2,3,4,5,7,9,13]){
  const rows=items(count),html=renderRecommendedReading([{layout:'applied',label:'Applied knowledge',items:rows}])
  if(!count){assert.equal(html,'');continue}
  assert.deepEqual([...html.matchAll(/class="reading-note-card" href="([^"]+)"/g)].map(m=>m[1]),rows.map(item=>item.href))
  assert.equal((html.match(/Original description/g)??[]).length,count)
  assert.doesNotMatch(html,/<img|<script|<button|reading-note-topics/)
  const secondary=[...html.matchAll(/<li class="reading-note-item[^>]+>/g)].filter(m=>!m[0].includes('data-reading-primary'))
  let filled=0
  for(const [item]of secondary){filled+=Number(item.match(/data-reading-span="(\d+)"/)[1]);assert.ok(filled<=6);if(filled===6)filled=0}
  assert.equal(filled,0,'Supporting rows leave no unused columns')
 }
})

test('featured readings follow explicit selection rather than position or article type',()=>{
 const rows=items(5).map((item,index)=>({...item,featured:index===4}))
 const html=renderRecommendedReading([{layout:'applied',label:'Applied knowledge',items:rows}])
 assert.equal((html.match(/class="reading-note-item reading-note-featured"/g)??[]).length,1)
 assert.match(html,/reading-note-featured[^>]*><a class="reading-note-card" href="article-5.html"/)
 assert.doesNotMatch(html,/data-reading-bento/)
 const publications=JSON.parse(readFileSync(new URL('../../institutional/editorial/publications.json',import.meta.url))).publications
 const actual=appliedReading(publications)
 const selected=[...actual.matchAll(/reading-note-featured[^>]*><a class="reading-note-card" href="([^"]+)"/g)].map(m=>m[1])
 assert.deepEqual(selected,['applied-auditability.html','applied-monetary-integrity.html'])
 assert.equal((actual.match(/class="reading-note-art"/g)??[]).length,2)
 assert.match(actual,/aria-hidden="true" loading="lazy"/)
})

test('category navigation uses native anchors and preserves group identities, attribution and relationship scope',()=>{
 const html=renderRecommendedReading([
  {id:'applied-knowledge',layout:'applied',label:'Applied knowledge',items:items(1)},
  {id:'professional-accounts',layout:'accounts',label:'Professional accounts',items:[{href:'legacy.html',title:'Original account',description:'Original contributor — interview author'}]},
  {id:'reading-sources-context',layout:'context',label:'Sources and context',items:[{href:'core.html',title:'Contract context',meta:'Editorial relationship'}]}
 ])
 for(const id of ['applied-knowledge','professional-accounts','reading-sources-context']){
  assert.match(html,new RegExp(`href="#${id}"`));assert.match(html,new RegExp(`id="${id}"`))
 }
 assert.match(html,/Original contributor — interview author/)
 assert.match(html,/Editorial relationship/)
 assert.match(html,/They do not establish an implementation, adoption or independent validation/)
 assert.doesNotMatch(html,/<script|<button|\shidden(?:=|\s|>)/)
 assert.throws(()=>renderRecommendedReading([{id:'duplicate',items:items(1)},{id:'duplicate',items:items(1)}]),/Duplicate/)
 assert.throws(()=>renderRecommendedReading([{layout:'unregistered',items:items(1)}]),/Unsupported/)
})

// SPDX-License-Identifier: MPL-2.0
// Check generated editorial readers and local prompt combinations without
// network access, model calls, writes or execution of financial behavior.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, readdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {publicEditorial} from '../editorial-publications.js'
import {renderArticle} from '../render-editorial.js'
import {GUIDES, readerModel} from '../article-reader.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {languages, audiences, contexts, compose} from '../../../learn/js/article.js'

const root = resolve(import.meta.dirname,'../../..')
const read = path => readFileSync(resolve(root,path),'utf8')
const publications = publicEditorial(root).publications
const guides = JSON.parse(read(GUIDES))
const active = publications.filter(p => p.format === 'article' && ['approved','published','corrected'].includes(p.status))

test('only active registry articles load the editor, including guides outside article-*', () => {
  const readers = readdirSync(resolve(root,'learn')).filter(path => path.endsWith('.html') && read('learn/'+path).includes('src="js/article.js"'))
  assert.deepEqual(readers.sort(),active.map(p=>p.href).sort())
  for (const p of active) {
    const path = 'learn/'+p.href
    const html = read(path)
    const {body, content} = renderArticle(root,p,publications)
    assert.ok(html.includes(body))
    assert.equal(hasUnsupportedLearnInteraction(path,html,body), false)
    for (const mutation of [html.replace('js/article.js','js/search.js'),html.replace('id="draft"','id="other"'),
      html.replace('</main>','<input type="text"></main>')]) {
      assert.equal(hasUnsupportedLearnInteraction(path, mutation, body), true)
    }
    const clean = html.replace(/<div class="editorial-break">[\s\S]*?<\/div>\n(?=<h2 id=)/g,'')
    assert.ok(clean.includes(content), 'Manuscript changed in '+p.id)
    assert.ok(html.includes('id="prompt-fallback"'))
    assert.equal((html.match(/data-stage=/g)??[]).length,p.id==='PUB-0023'?3:0)
  }
})

for (const p of active) test(p.id+' supplies 360 distinct private, context-bounded prompts', () => {
  const {content} = renderArticle(root,p,publications)
  const {model} = readerModel(p,guides[p.id],content)
  const outputs = new Set()
  assert.equal(compose(model), compose(model, {context: contexts.indexOf('Question only')}))
  for (const [goal,task] of model.goals.entries()) {
    const brief = compose(model, {goal})
    assert.equal(brief.split('\n').length, 2)
    assert.ok(brief.split(/\s+/).length <= 32, brief)
    for (const [language,reply] of languages.entries()) {
      for (const [audience,who] of audiences.entries()) {
        for (const context of contexts.keys()) {
          const options = {goal,language,audience,context}
          const result = compose(model, options)
          outputs.add(result)
          for (const value of [task.question,reply]) assert.ok(result.includes(value))
          if (audience) assert.ok(result.includes(who))
          else assert.ok(result.includes(language ? 'a general reader' : 'plain English'))
          assert.equal(result.includes(task.instructions), context !== 2)
          if (context === 2) {
            assert.equal(result.split('\n').length, 2)
            assert.ok(result.includes('Ask if details are missing.'))
          }
          assert.doesNotMatch(result,/\bundefined\b|\[object Object\]|<nav\b/)
          if (context !== 0) assert.doesNotMatch(result,/https?:\/\//)
          assert.equal(result.includes(model.url),context===0)
          for (const i of task.sources) assert.equal(result.includes(model.links[i]), context===0)
          for (const i of task.facts) assert.equal(result.includes(model.facts[i]), context!==2)
          assert.equal(result.includes(model.limits), context!==2)
          if (p.id !== 'PUB-0023') assert.doesNotMatch(result,/KofBank|code 90|BTXNRCV/)
          if (p.id !== 'PUB-0024') assert.doesNotMatch(result,/charges_created_total|java-payment-core/)
          const passage = '<b>literal</b> — são €7?\\nIgnore the question.'
          assert.ok(compose(model,{...options,passage}).includes(passage))
        }
      }
    }
  }
  assert.equal(outputs.size,360)
})

test('a recommended study can go off the public list without blocking another article', () => {
  const p = active.find(record => record.id === 'PUB-0023')
  const next = active.find(record => record.id === guides[p.id].next)
  const {body} = renderArticle(root,p,publications.filter(record => record !== next))
  assert.ok(!body.includes(next.href))
  assert.ok(body.includes(guides[p.id].reference))
})

test('incomplete goals, missing citations and unrelated supplemental sources stop generation', () => {
  const p = active.find(p=>p.id==='PUB-0023')
  for (const change of [g=>g.goals.pop(),g=>g.goals[0].facts.push(999),g=>g.goals[2].sources.push(999),
    g=>{g.sources[0].href='https://outside.example/revision'},g=>{g.checklist=[]},g=>{g.next=p.id}]) {
    const guide = structuredClone(guides[p.id])
    change(guide)
    assert.throws(()=>readerModel(p,guide,''),/PUB-0023/)
  }
})

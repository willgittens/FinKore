// SPDX-License-Identifier: MPL-2.0
/** Checks public interview rendering and local prompt preparation without financial execution. */
import assert from 'node:assert/strict'
import {readFileSync, readdirSync} from 'node:fs'
import test from 'node:test'
import {LEARN_PAGES, renderLearnMarkdown} from '../build-learn-pages.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {validateInterview} from '../learn-interviews.js'
import guides from '../../institutional/website/interviews.json' with {type:'json'}
import {composeInterview} from '../../../learn/js/interview.js'

const pages = LEARN_PAGES.filter(p=>p.presentation==='legacy-interview')
const read = path=>readFileSync(path,'utf8')
test('Only registered Legacy interviews carry the interview module and stylesheet',()=>{
  assert.deepEqual(Object.keys(guides).sort(),pages.map(p=>p.interview.number).sort())
  for (const file of readdirSync('learn').filter(f=>f.endsWith('.html'))) {
    const path = 'learn/'+file
    const html = read(path)
    for (const asset of ['js/interview.js','css/interview.css']) {
      assert.equal(html.includes(asset),pages.some(p=>p.output===path),path)
    }
  }
})

for (const page of pages) {
  const {name,number} = page.interview
  const guide = guides[number]
  const model = {...guide,name,url:'https://example.org/'+page.output}
  const source = read(page.source)
  test(name+' retains the complete canonical transcript and linked artwork',()=>{
    const html = read(page.output)
    assert.equal(hasUnsupportedLearnInteraction(page.output,html),false)
    assert.equal(hasUnsupportedLearnInteraction(page.output,html.replace('id="draft"','id="unexpected"')),true)
    const canonical = renderLearnMarkdown(source,page.source).html
    assert.doesNotMatch(html,/<details[^>]*id="transcript"/)
    const transcript = html.match(/<article class="legacy-story" id="transcript"[^>]*>([\s\S]*?)<\/article>/)[1]
    // Preserve the exact source HTML in order, discounting only interactive
    // controls and the inline accent wrappers added to the original speech.
    const prose = [...transcript.matchAll(/<div class="answer">([\s\S]*?)<\/div>/g)].map(m=>m[1]).join('')
      .replace(/<span class="tools" data-js>[\s\S]*?<\/span>/g,'')
      .replace(/<span id="passage-[^>]+>([^<]+)<\/span>/g,'$1')
    const normalize = s=>s.replace(/>\s+</g,'><').trim()
    assert.equal(normalize(prose),normalize(canonical.slice(canonical.indexOf('<h2'))))
    assert.equal((prose.match(/<\/h3>\s*<p>/g) ?? []).length,page.interview.chapters.length)
    for (const chapter of guide.chapters) {
      const row = transcript.split('id="chapter-'+chapter.id+'"')[1].split('</section>')[0]
      assert.match(row,/<div class="answer">(?:<h3 [^>]+>.+?<\/h3>\s*)?<p>.+?<\/p>/)
    }
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1])
    assert.equal(new Set(ids).size,ids.length)
    for (const [,id] of html.matchAll(/ href="#([^"]+)"/g)) assert.ok(ids.includes(id),id)
    assert.equal(html.match(/ data-art=/g).length,guide.scenes.length)
    for (const {art,passage} of guide.scenes) {
      assert.ok(html.includes(`data-art="${art}" data-passage="${passage}"`))
      assert.ok(ids.includes('passage-'+passage))
      for (const suffix of ['','-384']) {
        const image = readFileSync(`learn/img/interviews/${art}${suffix}.webp`)
        assert.equal(image.toString('ascii',8,12),'WEBP')
      }
    }
  })
  test(name+' rejects altered quotations, missing links and duplicate assignments',()=>{
    for (const mutate of [
      g=>{g.passages[g.pair[0]].quote+=' invented'},
      g=>{g.passages[g.pair[0]].answer=0},
      g=>{g.pair[1]=g.pair[0]},
      g=>{g.scenes[0].passage='missing'},
      g=>{g.scenes[1].art=g.scenes[0].art},
      g=>{g.chapters[1].passages.push(g.chapters[0].passages[0])}
    ]) {
      const bad = structuredClone(guide)
      mutate(bad)
      assert.throws(()=>validateInterview(source,bad),/Invalid interview|quotation differs/)
    }
  })
  test(name+' generates distinct tasks, languages, audiences and contexts locally',()=>{
    const prompts = new Set()
    const custom = 'How would we verify a payment after a rollback?'
    const languages = ['English','Brazilian Portuguese','German','Spanish','French']
    for (let goal=0; goal<6; goal++) for (let language=0; language<5; language++)
      for (let audience=0; audience<4; audience++) for (let context=0; context<3; context++) {
        const ids = goal===4 ? model.pair : []
        const prompt = composeInterview(model,{goal,language,audience,context,ids,custom})
        prompts.add(prompt)
        assert.ok(prompt.includes(custom))
        assert.ok(prompt.endsWith('Reply in '+languages[language]+'.'))
        assert.equal(prompt.includes(model.url),context===0)
        assert.equal(prompt.includes(model.intro),context!==2)
        for (const [id,p] of Object.entries(model.passages)) {
          assert.equal(prompt.includes(p.quote),goal===4 ? ids.includes(id) : context!==2 && id===model.goals[goal].passage)
        }
      }
    assert.equal(prompts.size,360)
    const selection = 'Review <this> “passage”\nwith care.'
    const prompt = composeInterview(model,{goal:0,language:0,audience:0,context:2,ids:[],selection,custom:''})
    assert.ok(prompt.includes(selection) && prompt.includes('Reader selection'))
    assert.ok(!prompt.includes(model.intro) && !prompt.includes(model.url))
  })
}

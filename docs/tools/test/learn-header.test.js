// SPDX-License-Identifier: MPL-2.0
// Checks public navigation in generated readers and a disposable Chrome profile.
// Reads only local pages and does not define or execute financial behavior.
import assert from 'node:assert/strict'
import {readFileSync, readdirSync} from 'node:fs'
import {resolve} from 'node:path'
import test from 'node:test'
import {globalHeader} from '../learn-header.js'
import {hasUnsupportedLearnInteraction} from '../check-release-content.js'
import {previewServer} from '../preview-learn.js'
import {withLiveLearnBrowser} from '../live-learn-browser.js'

const site = resolve(import.meta.dirname, '../../../learn')
const destinations = [
  ['Governance', 'governance', 'about'],
  ['Roadmap', 'roadmap', 'about'],
  ['Expert Reviewer Program', 'expert-reviewer-program', 'evidence'],
  ['Academic Evidence', 'academic', 'evidence'],
  ['Code Evidence', 'code-evidence', 'evidence'],
  ['Expert Reviews', 'reviews', 'evidence'],
  ['Research Notes', 'research', 'evidence'],
  ['Implementation Guide', 'implementation-guide', 'core'],
  ['Release Notes', 'releases', 'core']
]

test('the directory marks the current reader and its parent without expanding the primary menu', () => {
  for (const [label,slug,parent] of destinations) {
    const header = globalHeader('learn/'+slug+'.html')
    assert.equal(header.match(/data-section="/g)?.length,6)
    assert.ok(header.includes('href="'+parent+'.html" aria-current="true"'),slug)
    assert.ok(header.includes('href="'+slug+'.html" aria-current="page">'+label+'</a>'),slug)
  }
})

test('every public reader has exactly its own header, skip link and primary navigation', () => {
  for (const file of readdirSync(site).filter(name => name.endsWith('.html'))) {
    const html = readFileSync(resolve(site,file),'utf8')
    if (html.includes('http-equiv="refresh"')) {
      assert.ok(!html.includes('js/header.js'),file)
      continue
    }
    const header = globalHeader('learn/'+file)
    assert.equal(html.split(header).length,2,file)
    assert.equal(html.match(/aria-label="Primary navigation"/g)?.length,1,file)
    assert.match(html,/href="#main"/,file)
    assert.match(html,/<main\b[^>]*id="main"/,file)
    assert.ok(header.includes('popovertarget="hn-dialog"'),file)
    assert.equal(header.match(/class="hn-group"/g)?.length,4,file)
    for (const [,src] of header.matchAll(/src="(img\/header\/[^"]+)"/g)) {
      assert.ok(readFileSync(resolve(site,src)).length,src)
    }
    for (const [,href] of header.matchAll(/href="([^"#]+\.html)"/g)) {
      assert.ok(readFileSync(resolve(site,href)).length,href)
    }
  }
})

test('All sections opens with its illustrations and direct links when scripts are unavailable',
  {skip:!process.env.FINKORE_TEST_CHROME}, async t => {
  const server = previewServer(site)
  server.prependListener('request', (req,res) => res.setHeader('Content-Security-Policy',"script-src 'none'"))
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve))
  t.after(() => server.close())
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate('/index.html'))
    assert.ok(await browser.evaluate(()=>{
      const opener=document.querySelector('.hn-mast [data-hn-open=sections]')
      if (!opener.offsetWidth || document.querySelector('#hn[data-ready]')) return false
      opener.click()
      return document.querySelector('#hn-dialog').matches(':popover-open')
    }))
    assert.ok(await browser.waitFor(()=>{
      const groups=[...document.querySelectorAll('.hn-group')]
      return groups.length===4 && groups.every(group=>
        group.querySelector('img').naturalWidth && group.querySelector('li a[href]').offsetWidth)
    }))
    assert.ok(await browser.evaluate(rows=>rows.every(([label,slug])=>{
      const link=document.querySelector('.hn-group li a[href="'+slug+'.html"]')
      return link?.offsetWidth && link.textContent===label
    }),destinations))
    assert.ok(await browser.evaluate(()=>{
      document.querySelector('[data-hn-close]').click()
      return !document.querySelector('#hn-dialog').matches(':popover-open')
    }))
  },['/index.html'])
})

test('the header profile does not authorize extra controls or scripts in a static reader', () => {
  const path = 'learn/spec-money.html'
  const html = readFileSync(resolve(site,'spec-money.html'),'utf8')
  assert.equal(hasUnsupportedLearnInteraction(path,html),false)
  for (const change of [
    html.replace('js/header.js','js/search.js'),
    html.replace('id="hn"','id="hn" onclick="unexpected()"'),
    html.replace('</main>','<button>Unexpected</button></main>'),
    html.replace('</main>',globalHeader(path)+'</main>')
  ]) assert.equal(hasUnsupportedLearnInteraction(path,change),true)
})

test('editorial panels, search facets, sources and compact navigation in Chrome',
  {skip:!process.env.FINKORE_TEST_CHROME}, async t => {
  const server = previewServer(site)
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve))
  t.after(() => server.close())
  await withLiveLearnBrowser('http://127.0.0.1:'+server.address().port,process.env.FINKORE_TEST_CHROME,async browser=>{
    assert.ok(await browser.navigate('/index.html'))
    const wait = async selector => assert.ok(await browser.waitFor(s=>!!document.querySelector(s),selector),selector)
    const click = async selector => {
      await wait(selector)
      await browser.evaluate(s=>document.querySelector(s).click(),selector)
    }
    await wait('#hn[data-ready]')
    assert.ok(await browser.evaluate(()=>{
      const logo=document.querySelector('.hn-mast img').getBoundingClientRect()
      const mobile=innerWidth<900
      return Math.abs(logo.x+logo.width/2-document.documentElement.clientWidth/2)<1 &&
        document.querySelector('[data-hn-expanded]').offsetHeight===(mobile?115:151) &&
        document.querySelector('[data-hn-bottom]').offsetHeight===(mobile?60:0)
    }))
    for (const [mode,slug] of [['research','expert-reviewer-program'],['about','governance'],['about','roadmap'],['core','releases']]) {
      const trigger='.hn-mast [data-hn-open=sections]'
      await click(trigger)
      await click('.hn-group [data-hn-mode='+mode+']')
      await wait('.hn-editorial a[href="'+slug+'.html"]')
      assert.ok(await browser.evaluate(selector=>{
        const dialog=document.querySelector('#hn-dialog')
        dialog.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}))
        return !dialog.open && document.activeElement===document.querySelector(selector) &&
          document.activeElement.getAttribute('aria-expanded')==='false'
      },trigger),slug)
    }
    await click('.hn-mast [data-hn-open=sections]')
    await wait('.hn-group a[href="publications.html"]')
    assert.equal(await browser.evaluate(()=>document.querySelectorAll('.hn-group img').length),4)
    await click('[data-hn-mode=topics]')
    await click('[data-hn-topic="Money"]')
    await wait('.hn-reading a[href="search.html?topic=Money"]')
    await click('[data-hn-mode=paths]')
    await wait('.hn-path[href*="path=allocation"]')
    await click('[data-hn-close]')
    await click('.hn-mast [data-hn-open=search]')
    await wait('#hn input[name=q]')
    const query = value=>browser.evaluate(text=>{
      const field=document.querySelector('#hn input[name=q]')
      field.value=text
      field.dispatchEvent(new Event('input',{bubbles:true}))
    },value)
    await query('zzzxxyy-no-such-entry')
    assert.ok(await browser.waitFor(()=>document.querySelector('#hn-dialog').innerText.includes('No matching results')))
    await query('payments')
    await wait('#hn [data-kind=Evidence]:not(:disabled)')
    await click('#hn [data-kind=Evidence]')
    const count=await browser.evaluate(()=>document.querySelector('#hn [data-kind=Evidence]').textContent.match(/\d+/)[0])
    assert.ok(await browser.evaluate(n=>document.querySelector('#hn [role=status]').textContent.startsWith(n+' result'),count))
    await click('#hn [data-save="0"]')
    await wait('#hn [data-full=ask]:not([hidden])')
    await click('[data-hn-close]')
    await browser.evaluate(()=>window.scrollTo(0,800))
    await wait('[data-hn-compact]:not([hidden]) [aria-current=location]')
    assert.ok(await browser.evaluate(()=>document.querySelector('[data-hn-expanded]').inert &&
      document.querySelector('[data-hn-compact]').offsetHeight===(innerWidth<900?56:70)))
    await click('.hn-strip [data-hn-open=context]')
    await click('.hn-context [href="#financial-questions"]')
    assert.ok(await browser.waitFor(()=>location.hash==='#financial-questions'&&!document.querySelector('#hn-dialog').open))
    await click('footer a[href="#top"]')
    await wait('[data-hn-compact][hidden]')
    assert.equal(await browser.evaluate(()=>window.scrollY),0)
    await click('.hn-mast [data-hn-open=search]')
    await wait('#hn input[name=q]')
    await query('payments')
    await wait('#hn [data-hit="0"]')
    await click('#hn [data-full=ask]')
    assert.ok(await browser.waitFor(()=>location.pathname==='/search.html'&&document.querySelector('#draft')?.value.length>0))
    assert.equal(await browser.evaluate(()=>document.querySelector('#archive [data-count]').textContent),'1')
    await browser.evaluate(()=>document.querySelector('#archive dialog[open]')?.close())
    await click('.hn-mast [data-hn-open=search]')
    await click('[data-forget=all]')
    assert.ok(await browser.evaluate(()=>!document.querySelector('[data-forget=all]')))
  },['/index.html','/search.html'])
})

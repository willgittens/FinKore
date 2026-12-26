// SPDX-License-Identifier: MPL-2.0
/**
 * This developer tool reads the published allocation examples named by the discovery manifest and
 * renders editorial navigation. Writes nothing and does not define financial behavior.
 */
import {existsSync,readFileSync} from 'node:fs'
import {join} from 'node:path'
import {escape,tag} from '../../learn/js/article-collection.js'
import {projectResources} from './learn-presentation.js'

export function allocationSources(root) {
  const file='money/allocation.json'
  const read=name=>JSON.parse(readFileSync(join(root,'conformance',name),'utf8'))
  if (!existsSync(join(root,'conformance/manifest.json')) ||
      !read('manifest.json').suites.some(s=>s.id==='money'&&s.vectorFiles.includes('./'+file))) return []
  const {vectors}=read(file)
  return ['declared-order','intermediate-product-growth'].map(label=>{
    const v=vectors.find(v=>v.id==='money.allocate.ratio.'+label+'-001')
    if (v?.spec!=='money/allocation'||v.expected.status!=='success'||v.input.allocation.method!=='RATIO') return null
    return {id:v.id,requirements:v.requirements,amount:v.input.value.amount,currency:v.input.value.currency,
      scale:v.input.scale,weights:v.input.allocation.ratios,expected:v.expected.value.map(x=>x.amount),
      url:'https://github.com/willgittens/FinKore/blob/main/conformance/'+file}
  })
}

export function edition(doc,vectors,markdown) {
  const first=doc.principles.find(p=>p.id==='CORE-001')??doc.principles[0]
  return `<div class="doc-page" data-version="${escape(doc.version)}" data-date="${escape(doc.date)}" data-status="${escape(doc.status)}" data-vectors="${escape(JSON.stringify(vectors))}">
    <div class="bar mast"><h1>Core<span>Doc</span></h1>
      <nav class="row" aria-label="Reader shortcuts"><a href="#find">Find a rule</a><a href="#original">${escape(doc.version)} ↗</a><a href="#ask" data-js>Ask your AI ↓</a></nav></div>
    <div class="spread opening"><div>${tag('Reader’s edition　 /　 '+doc.principles.length+' principles')}
      <h2>Find the rule <span>behind the decision.</span></h2>
      <p>Choose a domain. Follow a financial decision from the original principle to a test you can try.</p></div>
      <img src="img/coredoc/book.webp" srcset="img/coredoc/book-384.webp 384w, img/coredoc/book.webp 768w" sizes="(max-width:700px) 65vw, 405px" width="768" height="512" fetchpriority="high" alt="A magnifying glass over an open book with marked pages"></div>
    <section id="find" class="guide" tabindex="-1">
      <div id="domains">${tag('Explore by domain')}<nav aria-label="Principles">${doc.principles.map(p=>`<a href="#${p.anchor}">${escape(p.title)}</a>`).join('')}</nav></div>
      <div id="reading">${tag(first.id)}<h2>${escape(first.title)}</h2>${markdown(first.content)}
        <a href="#${first.anchor}">Original text ↗</a></div>
    </section>
    <section id="story" tabindex="-1"></section>
    <section id="lab" tabindex="-1"></section>
    <section id="connected" tabindex="-1"></section>
    <section id="ask" tabindex="-1"></section>
    <div class="bar sources"><small>${escape(doc.status)} · ${escape(doc.date)} · ${doc.rules.length} rules</small>
      <div class="row"><a href="#original">Full CoreDoc ↓</a><a href="specification.html">Specifications ↗</a><a href="conformance.html">Conformance ↗</a></div></div>
    <dialog id="reader-dialog" aria-labelledby="modal-heading"></dialog>
    <p id="doc-feedback" role="status"></p>
  </div>`
}
export const resources=()=>`<div class="doc-resources">${projectResources()}</div>`

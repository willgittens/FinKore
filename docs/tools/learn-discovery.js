// SPDX-License-Identifier: MPL-2.0
/**
 * Validates generated Learn discovery metadata, links and the supported microdata subset.
 * This developer tool reads supplied public HTML/XML/text without changing them,
 * writes nothing and contacts no service. It does not define or execute financial behavior.
 */
import {ABOUT_ALIASES} from './learn-portal-pages.js'
const fail = message => { throw new Error(`Learn discovery: ${message}`) }
const requireValue = (ok, message) => { if (!ok) fail(message) }
const decode = value => String(value).replace(/&#(x[0-9a-f]+|[0-9]+);|&(amp|quot|apos|lt|gt);/gi, (_, number, named) => number ? String.fromCodePoint(Number.parseInt(number.replace(/^x/i, ''), /^x/i.test(number) ? 16 : 10)) : ({amp:'&',quot:'"',apos:"'",lt:'<',gt:'>'}[named.toLowerCase()]))
const VOID = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'])
const TYPES = new Set(['WebPage','WebSite','Organization','Person','Article','TechArticle'])
function attributes(source) {
  const result = {}, pattern = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g
  let match
  while ((match = pattern.exec(source))) {
    const key = match[1].toLowerCase()
    requireValue(!Object.hasOwn(result,key), `duplicate HTML attribute ${key}`)
    result[key] = decode(match[2] ?? match[3] ?? match[4] ?? '')
  }
  return result
}
function document(html) {
  const root={tag:'#document',attrs:{},children:[],text:''}, stack=[root], nodes=[]
  // Inline scripts are handled by the existing exact interaction validator, never enabled here.
  const input=html.replace(/<!--[\s\S]*?-->/g,'')
  for(const token of input.matchAll(/<![^>]*>|<\/?[a-z][^>]*>|[^<]+/gi)) {
    const raw=token[0]
    if(raw.startsWith('<!'))continue
    if(raw.startsWith('</')) {
      const tag=raw.slice(2,-1).trim().toLowerCase(),index=stack.findLastIndex(n=>n.tag===tag)
      if(index>0)stack.length=index
    } else if(raw.startsWith('<')) {
      const match=/^<([a-z][\w-]*)([\s\S]*?)\/?\s*>$/i.exec(raw)
      requireValue(match, 'invalid generated tag')
      const node={tag:match[1].toLowerCase(),attrs:attributes(match[2]),children:[],text:''}
      stack.at(-1).children.push(node);nodes.push(node)
      if(!VOID.has(node.tag)&&!raw.endsWith('/>'))stack.push(node)
    } else stack.at(-1).text+=decode(raw)
  }
  const text=node=>node.text+node.children.map(text).join(' ')
  return {nodes,text}
}
function properties(scope) {
  const values=new Map()
  function walk(node) {
    if(node!==scope && node.attrs.itemprop)for(const property of node.attrs.itemprop.split(/\s+/)) {
      const current=values.get(property)??[];current.push(node);values.set(property,current)
    }
    if(node!==scope && Object.hasOwn(node.attrs,'itemscope'))return
    node.children.forEach(walk)
  }
  walk(scope);return values
}
function validateMicrodata(doc,path) {
  for(const scope of doc.nodes.filter(n=>Object.hasOwn(n.attrs,'itemscope'))) {
    const type=scope.attrs.itemtype?.replace('https://schema.org/','')
    requireValue(scope.attrs.itemtype===`https://schema.org/${type}`&&TYPES.has(type),`${path}: unsupported or invalid microdata type`)
    const props=properties(scope),value=n=>n.attrs.content??n.attrs.datetime??n.attrs.href??doc.text(n).trim()
    const present=name=>props.has(name)&&props.get(name).some(n=>value(n).trim())
    if(['WebPage','WebSite','Organization','Person'].includes(type))requireValue(present('name'),`${path}: ${type} lacks name`)
    if(['WebPage','WebSite'].includes(type))requireValue(present('url'),`${path}: ${type} lacks URL`)
    if(scope.attrs.itemid)requireValue(/^https:\/\/finkore\.dev\/(?:[a-z0-9-]+\.html)?(?:#[a-z0-9-]+)?$/.test(scope.attrs.itemid),`${path}: invalid entity identity`)
    if(['Article','TechArticle'].includes(type))requireValue(present('headline')&&present('description')&&present('author'),`${path}: article lacks headline, description or author`)
    for(const name of ['datePublished','dateModified'])for(const n of props.get(name)??[]) {
      const date=value(n)
      requireValue(/^\d{4}-\d{2}-\d{2}$/.test(date)&&!Number.isNaN(Date.parse(date))&&new Date(date).toISOString().slice(0,10)===date,`${path}: invalid ${name}`)
      requireValue(n.tag==='time' && doc.text(n).includes(date),`${path}: ${name} is not visible source-backed time markup`)
    }

  }
}
export function validateLearnDiscovery(pages,{routes,sitemap,robots,directRoadmap=false}) {
  const expected=new Set(routes),titles=new Set(),descriptions=new Set(),docs=new Map(),edges=new Map()
  requireValue(expected.size===routes.length, 'duplicate registered route')
  // Roadmap is a direct reader until its placement in global navigation is approved.
  // Validate it like any other document, without using it to reach listed routes.
  const roadmap='learn/roadmap.html'
  if(directRoadmap){
    requireValue(!expected.has(roadmap),'Roadmap registered twice')
    expected.add(roadmap)
  }
  requireValue(pages.size===expected.size&&[...pages.keys()].every(p=>expected.has(p)), 'unregistered or missing HTML output')
  for(const [path,html] of pages) {
    const doc=document(html),{nodes,text}=doc;docs.set(path,doc)
    const once=(list,label)=>{requireValue(list.length===1,`${path}: expected one ${label}`);return list[0]}
    const htmlRoot=once(nodes.filter(n=>n.tag==='html'),'HTML root')
    const head=once(nodes.filter(n=>n.tag==='head'),'document head')
    requireValue(htmlRoot.children.includes(head),`${path}: document head must belong to the HTML root`)
    // Document discovery metadata belongs to the head. SVG titles in the body
    // name accessible diagrams and must not count as extra document titles.
    const headNodes=[]
    const collect=node=>{headNodes.push(node);node.children.forEach(collect)}
    head.children.forEach(collect)
    const title=text(once(headNodes.filter(n=>n.tag==='title'),'title')).trim()
    const meta=name=>headNodes.filter(n=>n.tag==='meta'&&(n.attrs.name??n.attrs.property)===name)
    const description=once(meta('description'),'description').attrs.content?.trim()
    requireValue(title&&!titles.has(title),`${path}: missing or duplicate title`);titles.add(title)
    requireValue(description&&!descriptions.has(description),`${path}: missing or duplicate description`);descriptions.add(description)
    requireValue(htmlRoot.attrs.lang==='en',`${path}: missing or incorrect language`)
    const alias=ABOUT_ALIASES[path]
    const canonical='https://finkore.dev/'+(alias?'about.html':path==='learn/index.html'?'':path.slice('learn/'.length))
    requireValue(once(headNodes.filter(n=>n.tag==='link'&&n.attrs.rel==='canonical'),'canonical').attrs.href===canonical,`${path}: incorrect canonical`)
    for(const name of ['og:title','og:description','og:image','og:image:alt','og:url','twitter:card','twitter:title','twitter:description'])requireValue(once(meta(name),name).attrs.content?.trim(),`${path}: empty ${name}`)
    requireValue(meta('og:url')[0].attrs.content===canonical,`${path}: Open Graph URL differs from canonical`)
    requireValue(meta('og:title')[0].attrs.content===title&&meta('og:description')[0].attrs.content===description,`${path}: inconsistent social metadata`)
    const refresh=nodes.filter(n=>n.tag==='meta'&&n.attrs['http-equiv']?.toLowerCase()==='refresh')
    if(alias){
      // Governance retains About's canonical metadata and navigation, with a direct reader.
      if(path==='learn/governance.html')requireValue(refresh.length===0,`${path}: unapproved redirect`)
      else requireValue(refresh.length===1&&refresh[0].attrs.content==='0; url='+alias,`${path}: invalid About compatibility redirect`)
      requireValue(meta('robots').length===1&&meta('robots')[0].attrs.content==='noindex, follow',`${path}: invalid compatibility indexing directive`)
    }else requireValue(refresh.length===0,`${path}: unapproved redirect`)
    requireValue(nodes.every(n=>n.tag!=='meta'||!['robots','googlebot','bingbot'].includes(n.attrs.name?.toLowerCase())||(alias&&n.attrs.name==='robots'&&n.attrs.content==='noindex, follow')||!/(?:noindex|none|nosnippet)/i.test(n.attrs.content??'')),`${path}: unexpected indexing directive`)
    const ids=nodes.filter(n=>n.attrs.id).map(n=>n.attrs.id);requireValue(new Set(ids).size===ids.length,`${path}: duplicate fragment ID`)
    requireValue(!nodes.some(n=>n.attrs['aria-label']==='Breadcrumb'),`${path}: removed breadcrumb navigation`)
    const readings=nodes.filter(n=>(n.attrs.class??'').split(/\s+/).includes('reading-note'))
    requireValue(readings.length<=1,`${path}: multiple recommended reading blocks`)
    if(readings.length)requireValue(readings[0].tag==='section'&&readings[0].attrs.id==='recommended-reading'&&readings[0].attrs['aria-labelledby']==='recommended-reading-title'&&nodes.some(n=>n.tag==='h2'&&n.attrs.id==='recommended-reading-title'&&text(n)==='Recommended reading'),`${path}: inconsistent recommended reading block`)
    validateMicrodata(doc,path);edges.set(path,new Set())
  }
  for(const [path,doc] of docs)for(const node of doc.nodes.filter(n=>n.tag==='a'&&n.attrs.href)) {
    const href=node.attrs.href
    if(/^[a-z][a-z0-9+.-]*:|^\/\//i.test(href))continue
    const url=new URL(href,'https://finkore.dev/'+path.slice(6)),target='learn/'+(url.pathname==='/'?'index.html':decodeURIComponent(url.pathname.slice(1)))
    if(target.endsWith('.html')) {
      requireValue(docs.has(target),`${path}: missing internal HTML destination ${href}`)
      if(url.hash)requireValue(docs.get(target).nodes.some(n=>n.attrs.id===decodeURIComponent(url.hash.slice(1))),`${path}: missing fragment ${href}`)
      edges.get(path).add(target)
    }
  }
  const reached=new Set(),queue=['learn/index.html']
  while(queue.length){const path=queue.pop();if(reached.has(path))continue;reached.add(path);queue.push(...(edges.get(path)??[]))}
  if(directRoadmap){
    requireValue(!reached.has(roadmap)&&edges.get(roadmap).has('learn/index.html')&&edges.get(roadmap).has('learn/releases.html'),'invalid direct Roadmap navigation')
  }
  requireValue(routes.every(p=>reached.has(p)||ABOUT_ALIASES[p]),'orphan public HTML route')
  const locations=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>decode(m[1]))
  requireValue(/^<\?xml[^>]+>\s*<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">[\s\S]*<\/urlset>\s*$/.test(sitemap), 'invalid sitemap structure')
  const expectedURLs=routes.filter(p=>!ABOUT_ALIASES[p]).map(p=>'https://finkore.dev/'+(p==='learn/index.html'?'':p.slice(6)))
  requireValue(locations.length===expectedURLs.length&&new Set(locations).size===locations.length&&expectedURLs.every(u=>locations.includes(u)), 'sitemap differs from registered public routes')
  // Exact current policy: changing training-related permissions needs a separate maintainer decision.
  requireValue(robots==='User-agent: *\nAllow: /\nSitemap: https://finkore.dev/sitemap.xml\n','robots differs from reviewed wildcard policy')
  return {pages:pages.size,reachable:reached.size}
}

// SPDX-License-Identifier: MPL-2.0
/**
 * This developer tool reads one canonical prompt source and versioned source
 * receipts without changing them, writes nothing, and does not define or execute
 * financial behavior, contact a model, or grant human publication approval.
 */
import {readFileSync} from 'node:fs'
import {editorialPath,serialize,sha256} from './editorial-publications.js'
import {requirementClauses} from './learn-evidence.js'
export const PROMPT_SOURCE='docs/institutional/website/prompt-library.md'
export const HOME_PROMPTS=[['PROMPT-CORE','FinKore core'],['PROMPT-RULES','Financial rules'],['PROMPT-INVESTIGATIONS','Investigations'],['PROMPT-CONTRIBUTE','Contribute']]
export const APPLIED_PROMPTS=[
 ['PROMPT-AUDITABILITY','Applied auditability review','prompt-auditability'],
 ['PROMPT-APPROVAL-CHANGES','Changed approval facts','prompt-approval-changes'],
 ['PROMPT-AI-BOUNDARIES','Financial AI operation boundaries','prompt-ai-boundaries'],
]
const read=(root,path)=>readFileSync(editorialPath(root,path),'utf8')
const assert=(ok,message)=>{if(!ok)throw new Error('Prompt library: '+message)}
function section(source,heading){const marker='## '+heading+'\n',parts=source.split(marker);assert(parts.length===2,'missing or duplicate heading '+heading);return parts[1].split(/^## /m)[0].trim()}
export function promptRecords(root){
 const source=read(root,PROMPT_SOURCE),version=source.match(/^\*\*Core version:\*\* (\d+\.\d+\.\d+)$/m)?.[1]
 assert(source.includes('**Library schema:** 1.0.0'),'unsupported source model')
 assert(version===read(root,'spec/README.md').match(/FinKore Core (\d+\.\d+\.\d+) stable/)?.[1],'stale Core version')
 const originals=HOME_PROMPTS.map(([id,heading])=>{const text=section(source,heading);assert(!text.includes('**')&&!text.includes('>'),'Home text contains metadata or hidden instructions');assert(source.includes('**'+id+'**, revision 1:'),'missing retained identity');return {id,heading,revision:1,version,text}})
 const applied=APPLIED_PROMPTS.map(([id,heading,anchor])=>{
  const body=section(source,heading),field=name=>body.match(new RegExp('^(?:- )?\\*\\*'+name+':\\*\\* (.+)$','m'))?.[1]?.trim()
  assert(source.includes(`<a id="${anchor}"></a>\n\n## ${heading}\n`),'missing prompt anchor '+anchor)
  assert(field('ID')===id&&/^[1-9]\d*$/.test(field('Revision'))&&field('Core version')===version,'invalid identity/revision/version '+id)
  for(const name of ['Objective','Audience/context','Limits/privacy','History','Evaluation'])assert(field(name),'missing '+name+' for '+id)
  const lines=body.split('\n').filter(line=>line.startsWith('> '));assert(lines.length&&body.match(/^### Prompt text$/m),'missing visible prompt block '+id)
  const quoteLines=lines.map(line=>line.slice(2)),text=quoteLines.join(' '),copyText=quoteLines.join('\n')
  const urls=[...new Set(text.match(/https:\/\/[^\s]+/g)??[])].map(u=>u.replace(/[.,;:!?]+$/,''))
  assert(urls.length>=3,'missing official resources '+id)
  const paths=urls.map(url=>{const prefix='https://github.com/willgittens/FinKore/blob/main/';assert(url.startsWith(prefix),'unofficial source URL');const path=url.slice(prefix.length);assert(/^(?:docs\/coreDoc\/core-doc|spec\/[a-z0-9/-]+|agentic\/[a-z0-9-]+)\.md$/.test(path),'unsupported source path');read(root,path);return path})
  const clauses=new Set(paths.flatMap(path=>[...requirementClauses(read(root,path),path).keys()]))
  for(const [requirement] of text.matchAll(/\b[A-Z]+(?:-[A-Z]+)+-\d{3}\b/g))assert(clauses.has(requirement),'unverified requirement ID '+requirement)
  const operations=new Set(read(root,'agentic/operations.md').match(/\bfinkore\.[a-z]+\.[a-z_]+/g)??[])
  for(const [operation] of text.matchAll(/\bfinkore\.[a-z]+\.[a-z_]+/g))assert(operations.has(operation),'unverified operation '+operation)
  return {id,heading,anchor,revision:Number(field('Revision')),version,text,copyText,paths,metadata:Object.fromEntries(['Objective','Audience/context','Limits/privacy','History','Evaluation'].map(name=>[name,field(name)]))}
 })
 const paths=[...new Set(applied.flatMap(p=>p.paths))].sort(),sources=paths.map(path=>({path,sha256:sha256(read(root,path))}))
 return {source,records:[...originals,...applied],applied,sources,fingerprint:sha256(serialize({source_sha256:sha256(source),sources,version}))}
}
export function readPromptLibrary(root,{review=false}={}){
 const model=promptRecords(root)
 if(!review){const log=read(root,'docs/institutional/decision-log.md'),parts=log.split(/^## Engineering prompt library approval$/m);assert(parts.length===2,'exact human approval is missing');const receipt=parts[1].split(/^## /m)[0];assert(receipt.includes(model.fingerprint)&&receipt.includes('engineering-prompts.html')&&receipt.includes('Founder / lead maintainer'),'exact source/version approval is stale or incomplete')}
 return model
}

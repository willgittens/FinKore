// SPDX-License-Identifier: MPL-2.0
import { studies, roleChecks } from './roadmap-edition.js'

export const planUrl='https://github.com/willgittens/FinKore/blob/main/docs/institutional/relaunch/operating-model.md'
export const route='https://finkore.dev/roadmap.html'
export const roles=['Developer','Auditor','Product owner']
export const boundary='Source order does not establish a dependency or shared chronology. No delivery dates or completed checks are inferred.'
export const fictional='Fictional editorial study. No project commitment, transaction or conformance result.'
const slug=text=>text.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu,'').trim().replace(/\s+/g,'-')

// The source has no row numbers. Identify rows by area or hypothesis, independently
// of their priority and position. Only the questions and reading aids are editorial.
const prompts={
  deployment:['Is publication ready?','The exact build, delivery settings, diagnostic result and recovery source.','Can the maintainers recover this exact build?','investigate'],
  'community-communication':['What did the reader understand?','An unprompted account from a willing reader.','Which claim did the reader find misleading?','interview'],
  'technical-adoption':['Can a consumer use the artifacts?','A voluntary attempt recording effort, results and omissions.','Which step first prevented an independent check?','postings'],
  'methodology-research':['Does the source support the inference?','The original source and a scoped review of its context.','Which lifecycle claim still lacks support?','research'],
  'financial-core':['What would make a defect blocking?','A reproducible boundary case linked to the owning specification.','What does the compatibility policy require here?','scales'],
  publications:['Who can approve reuse?','Participant permission for the specific derivative and article approval.','Which permission remains open?','press'],
  'specialist-collaboration':['What would change the conclusion?','A specialist’s scoped reading of the rounding context.','Where might another policy give a different result?','edit'],
  website:['Can visitors use the site?','A field observation from a real mobile or keyboard journey.','Where did a visitor lose their place?','lens'],
  governance:['What does the remote allow?','An authorized inspection of the actual remote controls.','Which access decision still needs confirmation?','journal'],
  'institutional-recognition':['What can be attributed?','A permitted citation or invitation tied to a specific contribution.','Which contribution does the citation identify?','books']
}
// Short labels keep the source hypotheses readable in the mobile selectors.
const hypotheses=[
  ['routes-', 'Public access', 'Can readers still reach the material?', 'lens'],
  ['first-visitors-', 'First visit', 'What did a new visitor understand?', 'interview'],
  ['financiallegacy-', 'Financial readers', 'Which example made the work relevant?', 'journal'],
  ['technical-consumers-', 'Artifact discovery', 'Could a consumer inspect the artifacts?', 'postings'],
  ['methodologypublications-', 'Research feedback', 'What challenged the research?', 'research'],
  ['founder-contributions-', 'Maintenance', 'What can be sustained?', 'edit']
]
export function planTopics(markdown){
  const topics=[]
  const sections=markdown.split(/^## /m)
  for(const [heading,id,title,lead] of [
    ['Consolidated improvement backlog','priorities','Project priorities','Read the opportunities in source order. Priorities are conditional. No work is scheduled here.'],
    ['Evaluation anchored to the actual launch event','evaluation','Evaluation','These windows depend on a verified, authorized launch. They are hypotheses for review.']
  ]){
    const section=sections.find(part=>part.startsWith(heading+'\n'))
    if(!section)continue
    const lines=section.split('\n').filter(line=>line.startsWith('|')).slice(2)
    const notes=lines.map(line=>{
      const [name,body,decision]=line.slice(1,-1).split('|').map(x=>x.trim())
      const evaluation=id==='evaluation'
      const [first,rest]=name.split(evaluation?': ':' — ')
      const area=evaluation?rest||name:first,phase=evaluation?first:rest||'Unclassified'
      const key=slug(area)
      const [,short,title,image]=evaluation&&hypotheses.find(([prefix])=>key.startsWith(prefix))||[]
      const [question,need,gap,art]=prompts[key]??['How could we check this?',evaluation?body:'Evidence needed is not specified.','What observation would justify a decision?','research']
      return {id:id+'-'+key,phase,area,short:short||area,title:title||question,art:image||art,
        body:evaluation?'Hypothesis after a verified launch — '+area+'.':body,need,check:evaluation?decision:'Review question · '+gap,
        gap:evaluation?'What evidence could challenge this hypothesis?':'Which conditions still require independent confirmation?',
        contribute:evaluation?'Document the observation and the limits of the method.':'Bring a concrete example for review. '+need,
        source:planUrl+'#'+slug(heading)}
    })
    if(notes.length)topics.push({id,title,lead,notes})
  }
  return topics
}

export function newReader(plan,examples=studies){
  const topics=[...plan,...examples].filter(t=>t.notes.length)
  const records=topics.flatMap(t=>t.notes.map(n=>({...n,topic:t.title,track:t.id,example:!!t.example,source:n.source||route+'#'+n.id})))
  if(new Set(records.map(n=>n.id)).size!==records.length)throw Error('Duplicate roadmap milestone')
  const s={topics,records,track:-1,stage:0,mode:1,view:0,role:0,scenario:0,answer:null,saved:new Set(),marked:new Set(),
    query:'',filter:'',phase:'',language:0,audience:1,depth:1,question:'',edits:new Map()}
  choose(s,0)
  return s
}
export const topic=s=>s.topics[s.track]
export const chapters=s=>s.records.filter(n=>n.track===topic(s)?.id)
export const current=s=>chapters(s)[s.stage]
export const study=s=>topic(s)?.example?topic(s):s.topics.find(t=>t.example)
export const proposed=s=>s.records.filter(n=>s.topics.some(t=>t.example&&t.test===n.id))
export const saved=s=>s.records.filter(n=>s.saved.has(n.id))
export const nameOf=n=>n.topic+' / '+n.short
export function choose(s,index,stage){
  const t=s.topics[index]
  if(!t)return false
  const old=current(s),equivalent=old&&t.notes.findIndex(n=>n.phase===old.phase)
  const test=t.notes.findIndex(n=>n.id===t.test)
  const next=stage??(old&&equivalent>=0?equivalent:Math.max(0,test))
  if(!t.notes[next])return false
  if(!old||index!==s.track){
    const from=test>0?test-1:0
    Object.assign(s,{track:index,from,to:Math.min(from+1,t.notes.length-1),scenario:0,answer:null,filter:t.id,phase:'',query:''})
  }
  s.stage=next
  return true
}
export function focusNote(s,id){
  const n=s.records.find(item=>item.id===id)
  if(!n)return false
  const i=s.topics.findIndex(t=>t.id===n.track)
  return choose(s,i,s.topics[i].notes.findIndex(item=>item.id===id))
}
export function rangeChange(s,field,value){
  const count=chapters(s).length
  if(!Number.isInteger(value)||value<0||value>=count)return false
  if(field==='from'&&value<count-1){
    s.from=value
    s.to=Math.max(s.to,value+1)
  }else if(field==='to'&&value>s.from)s.to=value
  else return false
  return true
}
export const experimentTask=id=>[9,16,17].includes(id)
export function selection(s,scope){
  const group=chapters(s)
  switch(scope){
    case 0:return [experimentTask(s.task)?group.find(n=>n.id===topic(s).test):current(s)].filter(Boolean)
    case 1:case 2:
      if(!group[s.from]||!group[s.to]||s.from>=s.to)return []
      return scope===1?[group[s.from],group[s.to]]:group.slice(s.from,s.to+1)
    case 3:return group
    case 4:return proposed(s)
    case 5:return saved(s)
    default:return []
  }
}
export const matrixScope=s=>[1,2,5][s.mode]
export function matrixRows(s){
  return selection(s,matrixScope(s)).map(n=>({id:n.id,topic:n.topic,phase:n.phase,milestone:n.short,
    purpose:n.body,evidence:n.need,readyWhen:n.check,question:n.gap,source:n.source,
    notice:(n.example?fictional:'Planning record. Review prompts are editorial.')+' '+boundary}))
}
export function csv(rows){
  if(!rows.length)return ''
  const cell=value=>'"'+String(value).replace(/^(?=\s*[=+@-]|[\t\r\n])/,"'").replaceAll('"','""')+'"'
  return [Object.keys(rows[0]),...rows.map(row=>Object.values(row))].map(row=>row.map(cell).join(',')).join('\r\n')
}
export function filtered(s){
  const query=s.query.trim().toLowerCase()
  return s.records.filter(n=>(!s.filter||s.filter===n.track)&&(!s.phase||n.phase===s.phase)&&
    Object.values(n).join(' ').toLowerCase().includes(query))
}
const planningChecks=[
  ['Identify the exact input or artifact to inspect.','Describe a reproducible check and its observable result.','List one limitation of that check.'],
  ['Record the scope and authorization required.','Trace the claim to its supporting record.','State what the evidence cannot establish.'],
  ['Name the audience affected by the decision.','Describe one outcome a reader could observe.','Identify the decision still needed before proceeding.']
]
export function checks(s){
  const n=current(s)
  if(!n)return []
  return (n.example?roleChecks:planningChecks)[s.role].map((text,i)=>{
    const key=[n.track,n.id,roles[s.role],i].join('/')
    return {text,key,checked:s.marked.has(key)}
  })
}
export function checkText(s){
  return [nameOf(current(s))+' · '+roles[s.role],'Reader checklist, self-reported and unverified.',
    ...checks(s).map(c=>(c.checked?'[x] ':'[ ] ')+c.text)].join('\n')
}
export function reviewText(s){
  const n=current(s)
  return [n.example?fictional:boundary,n.phase,n.title,n.body,n.need,n.check,n.gap,checkText(s),n.source].join('\n\n')
}
export function scenario(s,index){
  if(!study(s)?.cases[index])return
  s.scenario=index
  s.answer=null
}
// Fictional A, B, C priority exercise. All monetary values are integer cents.
export function outcome(s){
  const t=study(s),c=t?.cases[s.scenario]
  if(!c)return null
  const shares=c.cents===undefined?null:[0,1,2].map(i=>Math.floor(c.cents/3)+Number(i<c.cents%3))
  const expected=shares?(shares[1]===334?'both':shares[0]===334?'first':'none'):c.expected
  const distribution=shares?.map((n,i)=>'ABC'[i]+' €'+Math.floor(n/100)+'.'+String(n%100).padStart(2,'0')).join(' · ')
  return {...c,expected,shares,distribution,prediction:t.choices[s.answer],reference:t.choices[expected],matches:s.answer===expected}
}

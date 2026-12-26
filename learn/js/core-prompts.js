// SPDX-License-Identifier: MPL-2.0
// Local text composition only. No requests, persistence or provider integration.
import {angles,chapters,domains,formats,goals,references,scenes} from './core-guide.js'
import {describe,mermaid} from './core-cases.js'

export const initialOptions={goal:5,angle:0,language:0,format:1,question:'',notes:'',example:true,verify:true,links:true,diagram:false}
export function suggestion({scene,goal,example,guide},runs) {
  const run=runs[0]
  let lead='What should we check in '+scenes[scene]+'?'
  if (example) {
    if (scene==='pair') lead='What changed between runs A and B?'
    if (scene==='invoice') lead=guide?domains[guide.index].question:run.input.revised?'Do decisions on different versions count together?':run.input.ben?'Can Ana and Ben queue the invoice?':'Can two clicks count as two approvals?'
    if (scene==='split') lead=run.input.down?'Where does the remainder go?':'Who gets the extra cent?'
    if (scene==='trace') lead=run.input.step?'Is it safe to send another €7?':'Did the €7 go the right way?'
  }
  return lead+' '+goals[goal][2]
}
export function compose(options,runs) {
  const {scene,goal,angle,selected,language,format,question,notes,guide,example,diagram,verify,links}=options
  const lines=[question.trim()||suggestion(options,runs),goals[goal][1]]
  if (goal===6) lines.push('Challenge from — '+angles[angle].join('. '))
  if (guide && scene==='invoice') {
    const {index,tab}=guide
    lines.push('CoreDoc guide · '+domains[index].name+' / '+chapters[tab]+(tab<3?'\n'+domains[index].copy[tab]:''))
  }
  if (example) runs.forEach((run,i)=>{
    const prefix=scene==='pair'?(i?'B / ':'A / '):''
    lines.push(prefix+describe(run))
    if (diagram) lines.push('Mermaid\n'+mermaid(run.diagrams))
  })
  else lines.push('No run data supplied. Ask for any missing inputs before inferring an outcome.')
  lines.push('Domains to investigate\n'+selected.map(i=>domains[i].name+' — '+domains[i].prompt).join('\n'))
  if (notes.trim()) lines.push('Reader notes (unverified)\n'+notes.trim())
  lines.push('Teaching simulation only. Distinguish sample policy, simulated facts, visible evidence, assumptions and proposed tests. Leave unspecified policy choices open. Never claim tests were executed or compliance was demonstrated. Use synthetic data only.')
  if (verify) lines.push('Check CoreDoc and the relevant specification if accessible. Cite a clause and version only after verifying the source. State what you could not verify and request the missing passage. Never invent identifiers.')
  if (links) lines.push('Reference starting points\n'+selected.map(i=>domains[i].name+'\n'+references(i).map(path=>new URL(path,'https://finkore.dev/').href).join('\n')).join('\n'))
  lines.push('Respond in '+['English','Brazilian Portuguese','German','Spanish','French'][language]+'. Format: '+formats[format]+'.')
  return lines.join('\n\n')
}

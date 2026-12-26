// SPDX-License-Identifier: MPL-2.0
// Local prompt composition. No execution, storage, network access or model calls.
'use strict'

// Classic scripts also work in a locally opened copy of about.html.
function aboutPrompts({objectives,readings,sections,maintainer,topics,passages,angles,languages,formats,sample,vector,studyTopic}){

  const order=ids=>ids.map(id=>topics[id].label).join(' → ')
  const minimum=goal=>goal===2?2:1

  function suggested(goal,section,item){
    if(item?.goal===goal)return item.topics
    if(goal===2||goal===12||goal===15)return objectives[goal].topics
    if(goal===5&&section==='role')return [3,9,11]
    if(goal===6&&section==='voice')return item.sources
    return [...new Set([...objectives[goal].topics,...(item?.sources??[])])]
  }

  function suggestion({goal,item,section,split},ids){
    if(goal===7&&section==='split'&&split===2)return 'How would a test catch Cam’s missing zero?'
    if(goal===5&&section==='role'||section==='join'&&(goal===5||goal===9))return item.title
    if(goal===6&&section==='voice')return 'What follow-up would you ask '+item.name+'?'
    if(goal===6&&section==='join')return 'How could I tell my story without sharing confidential details?'
    if(goal===2&&ids.length===3&&[4,5,6].every(i=>ids.includes(i)))return 'What would you ask before replacing an old banking system?'
    return objectives[goal].question
  }

  function applicable(ctx,ids,i){
    if(i===1)return !!ctx.item
    if(i===2)return ctx.section==='split'||ids.includes(3)||ids.includes(11)||ids.includes(9)
    if(i===4)return ids.length>1
    return true
  }

  function compose(ctx,config,question,notes){
    const {item,goal,section,split}=ctx
    const {ids,flags,angle,language,format}=config
    const enabled=i=>flags[i]&&applicable(ctx,ids,i)
    const lines=['I am reading About FinKore. '+(question.trim()||suggestion(ctx,ids)),objectives[goal].instruction]
    if(goal===5)lines.push(angles[angle].label+' · '+angles[angle].instruction)
    const refs=new Set()
    const cite=i=>refs.add(new URL(topics[i].href,'https://finkore.dev/').href)
    ids.forEach((id,i)=>{
      const topic=topics[id]
      lines.push((i+1)+'. '+topic.label+(enabled(0)?'\n'+topic.notes:''))
      cite(id)
    })
    if(enabled(1)){
      lines.push(['Editorial passage · '+passages[sections.indexOf(section)],item.tag,item.title,...item.paragraphs].join('\n'))
      item.sources.forEach(cite)
    }
    if(enabled(2)){
      const state=readings.split[split]
      lines.push(`Editorial example · ${sample.currency} ${sample.amount} at scale ${sample.scale}
Weights [${sample.weights}] in the order ${sample.people.join(', ')}. Expected [${readings.split[0].amounts}] cents.
Current example · ${state.name} · [${state.amounts}] cents.${split===2?' Cam is absent. An explicit 0 would still be a third entry.':''}
Check the total, number of entries and ordered amounts. The related published case ${vector} uses different inputs.`)
      cite(3)
      cite(11)
      cite(9)
    }
    if(enabled(4))lines.push('Connect each topic to the next in the order above. Mark any speculative links. Do not treat testimony as a requirement.')
    if(enabled(3))lines.push('Sources to inspect\n'+[...refs].join('\n'))
    if(notes.trim())lines.push('Reader notes (context only)\n'+notes.trim())
    if(enabled(5))lines.push('End with one useful follow-up question.')
    lines.push(`Separate documented facts from editorial examples and inferences. Cite only what you can inspect. If access is missing, ask for the relevant text. Do not invent dates, quotes or executions.
Reply in ${languages[language]}. Requested format: ${formats[format]}.`)
    return lines.join('\n\n')
  }

  // Each reading has its own settings and notes. Manual versions belong to the
  // exact combination of options, question, notes and visible example.
  function notebook(includeStudy=true){
    const available=topics.map((_,i)=>i).filter(i=>includeStudy||i!==studyTopic)
    const state=Object.fromEntries(Object.keys(readings).map(k=>[k,0]))
    const drafts=new Map()
    function open(section,goal,previous){
      const item=section==='maintainer'?maintainer:readings[section]?.[state[section]]
      goal??=item.goal
      const ctx={section,item,goal,split:state.split}
      const defaults=suggested(goal,section,item).filter(i=>available.includes(i))
      const key=JSON.stringify([section,state[section],goal,section==='role'&&state.role!==3?state.split:null])
      if(!drafts.has(key)){
        const prior=previous?.config
        const config={
          ids:prior&&prior.ids.length>=minimum(goal)?prior.ids.slice():defaults.slice(),
          language:prior?.language??0,format:objectives[goal].format,angle:0,
          flags:[true,true,section==='split'||[4,7,8].includes(goal),true,true,false]
        }
        if(previous?.ctx.goal===goal)config.format=prior.format
        drafts.set(key,{config,notes:'',edits:new Map()})
      }
      const draft=drafts.get(key),{config}=draft
      const question=()=>draft.question??suggestion(ctx,config.ids)
      const signature=()=>JSON.stringify([config,question(),draft.notes,config.flags[2]&&applicable(ctx,config.ids,2)?ctx.split:null])
      const text=()=>draft.edits.get(signature())??compose(ctx,config,question(),draft.notes)
      function reset(){
        draft.edits.delete(signature())
        delete draft.question
        draft.notes=''
        draft.edits.delete(signature())
      }
      function toggle(i){
        if(!available.includes(i))return false
        if(config.ids.includes(i)){
          if(config.ids.length<=minimum(goal))return false
          config.ids=config.ids.filter(id=>id!==i)
        }else config.ids.push(i)
        return true
      }
      return {ctx,draft,config,defaults,question,text,reset,toggle,edit:value=>draft.edits.set(signature(),value)}
    }
    // Local CTAs start with the actual reading, even after a custom comparison.
    // Keep the manual text under its previous signature for later recovery.
    function launch(section,goal){
      const d=open(section,goal)
      if((goal===2||goal===12)&&(d.config.ids.length!==d.defaults.length||
        d.defaults.some(id=>!d.config.ids.includes(id))))d.config.ids=d.defaults.slice()
      return d
    }
    function select(key,i){
      state[key]=i
      return open(key)
    }
    return {state,select,open,launch,available}
  }
  return {order,minimum,applicable,notebook}
}

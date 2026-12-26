// SPDX-License-Identifier: MPL-2.0
// Local editorial state only. No storage, submission, or financial execution.
'use strict'

function networkNotebook(model,requestedId){
  const {items,paths,stories,interviews,contributions,objectives,topics,checklist,passages,angles,languages,formats}=model
  const roles=topics.filter(t=>t.art)
  const state={path:0,issue:items.findIndex(x=>x.id===model.featuredId),role:0,memory:0,format:0}
  const index=items.findIndex(x=>x.id===requestedId)
  if(index>=0)state.issue=index

  const story=stories.map(()=>''),notes=new Map(),drafts=new Map()
  const item=()=>items[state.issue]
  const role=()=>roles[state.role].key
  const perspective=()=>item()?.perspectives[role()]
  const topic=key=>topics.find(t=>t.key===key)
  const contribution=()=>contributions[state.format]
  function note(){
    const key=JSON.stringify([item()?.id,state.format])
    if(!notes.has(key))notes.set(key,{text:'',checks:checklist.map(()=>false)})
    return notes.get(key)
  }
  function storyText(){
    return story.flatMap((s,i)=>s.trim()?[stories[i].name+' — '+s.trim()]:[]).join('\n')
  }
  function example(){
    const q=item()
    if(!q)return ''
    return ['Consider the claim “'+q.claim+'” What evidence would support or weaken it?',
      q.test,q.research,q.body+' '+perspective().question][state.format]
  }
  function write(field,text){
    if(field==='memo')story[state.memory]=text
    else if(note().text!==text){
      note().text=text
      note().checks.fill(false)
    }
    // Editing a source revokes any previous permission to include that source.
    current.config.flags[field==='memo'?6:7]=false
  }
  const minimum=goal=>[2,10,12].includes(goal)?2:1
  const distinct=ids=>[...new Set(ids.filter(topic))]
  function recommended(goal,passage){
    const who=role(),other=who==='audit'?'accounting':'audit',subject=item()?.id
    const pathTopic=[subject,'approvals','elaine','research'][state.path]
    const related=[null,pathTopic,subject,who,'elaine','elaine',subject,subject][passage]
    const ids=[
      ['participation',related],[who,who==='engineering'?'audit':'engineering'],[who,other],
      ['audit','accounting'],[passage===1?pathTopic:subject,'research'],[subject,who],
      ['elaine','otilia'],['participation',subject],['research',subject],['elaine'],
      ['elaine','otilia'],[subject,'engineering'],[who,other],['elaine','migration'],
      ['participation'],['participation',related]
    ][goal]
    const choices=distinct(ids)
    if(choices.length<minimum(goal))return distinct([...choices,'participation','research']).slice(0,minimum(goal))
    return choices
  }
  function question(goal,passage,ids){
    if(goal===1&&passage===3&&item())return perspective().question
    if(goal===2)return ids.length>2?'What records would connect these perspectives?':
      'What would '+ids.map(id=>topic(id).label).join(' and ')+' each need to see?'
    if(goal===6&&passage===4)return stories[state.memory].title
    if(goal===11)return item()?.testQuestion||'What small test would expose the difference?'
    return objectives[goal].question
  }
  function applicable(d,i){
    if(i===1)return d.passage!==0
    if(i===2)return !!item()
    if(i===4)return d.config.ids.length>1
    if(i===6)return !!storyText()
    if(i===7)return !!note().text.trim()
    return true
  }
  function passageText(kind,add){
    const q=item(),path=paths[state.path],part=stories[state.memory]
    switch(kind){
      case 1:
        add(path.href||q?.source||model.discuss)
        return path.name+'. '+(path.text||q?.preview||'Bring one question from your work.')
      case 2:
        add(q.source)
        return q.title+' '+q.detail+' Claim to examine: '+q.claim
      case 3:
        add(q.source)
        return topic(role()).label+' — '+perspective().question+' '+perspective().body
      case 4:return [part.name,part.title,part.help].join(' ')
      case 5:return interviews.map(({key,text})=>{
        add(topic(key).href)
        return topic(key).label+' — '+text
      }).join('\n')
      case 6:
        add(q.source)
        return contribution().name+' — '+example()
      case 7:return checklist.join(' ')
    }
  }
  function compose(d){
    const {goal,passage,config:c}=d,q=item()
    const enabled=i=>c.flags[i]&&applicable(d,i)
    const out=['I am preparing a contribution to FinKore. '+(d.question().trim()||question(goal,passage,c.ids)),objectives[goal].instruction]
    const refs=new Set()
    const add=href=>refs.add(new URL(href,'https://finkore.dev/').href)
    if(goal===5)out.push(angles[c.angle].label+' · '+angles[c.angle].instruction)
    c.ids.forEach((key,i)=>{
      const t=topic(key),v=q?.perspectives[key]
      const notes=v?v.question+' '+v.body:t.notes||'Which record would help someone in '+t.label+' check a claim?'
      out.push((i+1)+'. '+t.label+(enabled(0)?'\n'+notes:''))
      add(v?q.source:t.href||model.discuss)
    })
    if(enabled(1)&&!(passage===3&&enabled(0)&&c.ids.includes(role()))){
      out.push(passages[passage]+' (editorial)\n'+passageText(passage,add))
    }
    if(goal===5&&q&&!(enabled(1)&&passage===2)){
      out.push('Claim to question: '+q.claim)
      add(q.source)
    }
    if(enabled(2)){
      out.push('Illustrative situation: '+q.body+' '+q.detail)
      add(q.source)
    }
    if(enabled(6))out.push('Story draft to review (reader text only)\n'+storyText())
    if(enabled(7))out.push('Contribution draft to review (reader text only)\n'+note().text)
    if(enabled(4))out.push('Connect the topics in the order listed. Identify overlap and differences. Do not turn professional experience into a formal requirement.')
    if(enabled(3))out.push('References to inspect:\n'+[...refs].join('\n'))
    if(d.notes.trim())out.push('Reader notes (context only)\n'+d.notes.trim())
    if(enabled(5))out.push('End with one useful follow-up question.')
    out.push('Separate observations from assumptions and formal requirements. Cite only what you can inspect. Do not invent personal experience, quotations, source details or test runs. Remove identifying details. Leave publication to me.\nReply in '+languages[c.language]+'. Requested format: '+formats[c.format]+'.')
    return out.join('\n\n')
  }

  let current
  function open(goal,passage=objectives[goal].passage){
    if(!item()&&[2,3,6,7].includes(passage))passage=1
    const key=JSON.stringify([item()?.id,goal,passage,state.path,state.role,state.format,state.memory])
    const defaults=recommended(goal,passage)
    if(!drafts.has(key)){
      const scenario=!!item()&&![0,4,5].includes(passage)&&(passage!==1||state.path===0)
      const config={ids:defaults.slice(),language:0,format:objectives[goal].format,angle:0,
        flags:[true,!!passage,scenario,true,true,false,false,false]}
      const d={goal,passage,config,defaults,notes:'',edits:new Map()}
      d.question=()=>d.custom??question(goal,passage,config.ids)
      // Manual versions are scoped to the exact visible inputs, including
      // both independent permissions and the text the reader chose to include.
      const signature=()=>JSON.stringify([config,d.question(),d.notes,
        config.flags[6]?storyText():null,config.flags[7]?note().text:null])
      d.text=()=>d.edits.get(signature())??compose(d)
      d.edit=text=>d.edits.set(signature(),text)
      d.toggle=id=>{
        if(!topic(id))return false
        if(config.ids.includes(id)){
          if(config.ids.length<=minimum(goal))return false
          config.ids=config.ids.filter(key=>key!==id)
        }else config.ids.push(id)
        return true
      }
      d.reset=()=>{
        d.edits.clear()
        delete d.custom
        d.notes=''
        config.flags[6]=config.flags[7]=false
      }
      drafts.set(key,d)
    }
    current=drafts.get(key)
    current.config.flags[6]=current.config.flags[7]=false
    return current
  }
  function select(key,i){
    state[key]=i
    switch(key){
      case 'path':return open(paths[i].goal,1)
      case 'memory':return open(stories[i].goal,4)
      case 'format':return open(contribution().goal,6)
      default:return open(2,3)
    }
  }
  open(1,1)
  return {state,story,note,write,storyText,example,item,contribution,open,select,applicable,minimum,topic,get current(){return current}}
}

// P4.5 simulator only. The fixture provides target-bound reads, writes and a
// private, inspectable prompt slot. Neither guarantee is assumed in Tavern.
import {isDeepStrictEqual as same} from 'node:util'
const copy = value => JSON.parse(JSON.stringify(value))
const requireState = (ok,msg) => { if(!ok) throw Error(msg) }

export function startCore(engine,host){
  const binding=copy(host.binding())
  const valid=()=>same(binding,host.binding())
  const check=()=>requireState(valid(),'stale binding')
  const message={type:'message',message_id:binding.message}
  const read=()=>{check();return host.Mvu.getMvuData(message)}
  const initial=read()
  const writable=!!(initial?.stat_data?.训练家 && initial.stat_data.队伍 && host.fixed)
  const source=initial?.stat_data?.训练家?'mvu':host.text?'text':'empty'
  const view=raw=>copy(engine.mergeStat(copy(raw)))
  let saved=copy(initial??{})
  let state=source==='mvu'?view(saved.stat_data):copy(engine.loadFromText(host.text||'')||engine.mergeStat({}))
  let pending=[],revision=1,busy=false,frozen=false
  const completed=new Map()
  const prompt=entries=>engine.format(entries.map(x=>x.command))
  const snapshot=()=>{
    check()
    return copy({state,source,revision,writable:writable&&!frozen,
      pending:pending.map(x=>({id:x.id,text:x.command.text,display:x.command.display}))})
  }

  // Patch only this experiment's allowed keys. Never write default-filled projections.
  function patch(kind,args,work){
    const raw=copy(saved.stat_data)
    if(kind==='W05'){
      raw.环境??={}
      raw.环境.战斗推进=work.环境.战斗推进
    }else if(kind==='W06'){
      const slot=args[0].slot
      raw.队伍[slot].进化=work.队伍[slot].进化
    }else if(kind==='C01'){
      raw.队伍[args[0].slot]=work.队伍[args[0].slot]
      raw.盒子[args[1]]=work.盒子[args[1]]
    }else if(work.背包[args[0]]){
      raw.背包[args[0]]=work.背包[args[0]]
    }else delete raw.背包[args[0]]
    return raw
  }
  function validate(kind,args,expectedId){
    const [key,value]=args
    if(kind==='C05'||kind==='W02'){
      requireState(Object.hasOwn(state.背包,key)&&state.背包[key].数量>0,'missing item')
      if(kind==='C05')requireState(value===1,'single discard')
      else requireState(host.categories.includes(value),'invalid category')
    }else if(kind==='C01'||kind==='W06'){
      requireState(key.where==='team'&&/^[1-6]$/.test(key.slot),'team only')
      const p=state.队伍[key.slot]
      const all=[...Object.values(state.队伍),...Object.values(state.盒子).flatMap(Object.values)]
      requireState(expectedId&&p.精灵ID===expectedId&&all.filter(x=>x?.精灵ID===expectedId).length===1,'identity')
      requireState(!engine.locked(p)&&!engine.cloud(p),'locked or cloud')
      if(kind==='C01')requireState(Object.hasOwn(state.盒子,value),'missing box')
      else requireState(['拒绝','询问'].includes(value),'invalid evolution')
    }else requireState(kind==='W05','unsupported')
  }
  async function execute({id,kind,args,version,expectedId}){
    check()
    requireState(writable&&!frozen,'read only')
    requireState(revision===version&&same(read(),saved),'stale snapshot')
    if(kind==='undo'||kind==='C05'||kind==='C01')
      requireState(host.prompt()===prompt(pending)&&host.canEdit(),'prompt conflict')
    const before=copy(saved.stat_data)
    const work=copy(state)
    const next=pending.slice()
    let target,asset,entry
    const undo=kind==='undo'
    if(undo){
      entry=next.pop()
      requireState(entry&&entry.id===args[0]&&same(entry.after,before),'undo conflict')
      requireState(!entry.asset,'reverse asset notification unverified')
      // Run the original inverse against its private working copy. Verify it
      // and use the recorded preimage to preserve unknown fields.
      entry.command.undo()
      const restored=copy(entry.work)
      const expected=view(entry.before)
      // addBagItem recreates only known fields after the last item was deleted.
      // Restore extra metadata from the verified preimage, never from user input.
      const key=entry.item
      if(key&&!Object.hasOwn(entry.after.背包,key)){
        const item=restored.背包[key]
        requireState(item?.数量===expected.背包[key].数量,'quantity mismatch')
        restored.背包[key]=expected.背包[key]
      }
      requireState(same(expected,restored),'inverse mismatch')
      target=entry.before
      if(!host.publish(prompt(next))) { frozen=true; return {save:'none',prompt:'unknown'} }
    }else{
      validate(kind,args,expectedId)
      if(kind==='W06'&&work.队伍[args[0].slot].进化===args[1])return {save:'unchanged'}
      const plan=engine.plan(work,kind,args)
      asset=plan.asset
      target=patch(kind,args,work)
      if(same(target,before))return {save:'unchanged'}
      if(plan.command)next.push({id,before,after:copy(target),command:plan.command,work,asset,item:kind==='C05'?args[0]:null})
    }
    check()
    const desired=copy({...saved,stat_data:target})
    let ack
    try{ack=await host.Mvu.replaceMvuData(copy(desired),message)}catch(error){
      if(!host.confirmRejected?.(error)) { frozen=true;return {save:'unknown'} }
      ack=false
    }
    if(!valid()){frozen=true;return {save:'detached'}}
    let readback
    try{readback=read()}catch{frozen=true;return {save:'unknown'}}
    check()
    if(!same(readback,desired)||ack!==true){
      const unchanged=same(readback,saved)
      frozen=undo||!unchanged||ack!==false
      return {save:frozen?'unknown':'failed',prompt:undo?'removed':'none'}
    }
    saved=copy(readback)
    state=view(saved.stat_data)
    revision++
    const result={save:'verified',prompt:undo?'removed':'none'}
    if(next.length>pending.length){
      let ok
      try{
        if(host.canEdit()&&host.prompt()===prompt(pending))ok=host.publish(prompt(next))
      }catch{ok=undefined}
      result.prompt=ok===true?'published':ok===false?'failed':'unknown'
      if(ok!==true)frozen=true
    }
    pending=next
    if(asset){
      check()
      try{
        const receipt=host.notify(copy(asset))
        result.asset=receipt===true?'notified':receipt===false?'failed':'unknown'
      }catch{result.asset='unknown'}
      if(result.asset!=='notified')frozen=true
    }
    return result
  }
  function submit(request){
    check()
    const input=copy(request)
    requireState(typeof input.id==='string'&&input.id,'operation id')
    const old=completed.get(input.id)
    if(old){
      requireState(same(old.input,input),'id conflict')
      return old.promise
    }
    requireState(!busy,'busy')
    busy=true
    const promise=Promise.resolve().then(()=>execute(input)).catch(error=>{
      if(input.kind==='undo')frozen=true
      throw error
    }).finally(()=>{busy=false})
    completed.set(input.id,{input,promise})
    return promise
  }
  return {snapshot,submit,resources:engine.resources}
}

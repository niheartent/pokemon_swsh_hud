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
  let barrier=Promise.resolve(undefined)
  const prompt=entries=>engine.format(entries.map(x=>x.command))
  const snapshot=()=>{
    check()
    return copy({state,source,revision,writable:writable&&!frozen,
      pending:pending.map(x=>({id:x.id,text:x.command.text,display:x.command.display}))})
  }

  // Persist changed keys only, never write the merged display defaults.
  function patch(kind,args,work){
    const raw=copy(saved.stat_data)
    const domains={
      W01:['训练家'],W02:['背包'],W03:['背包'],W04:['队伍','盒子'],W05:['环境'],W06:['队伍','盒子'],
      C01:['队伍','盒子'],C02:['队伍','盒子'],C03:['队伍','盒子','背包'],C04:['队伍','盒子','背包'],
      C05:['背包'],C06:['盒子'],C07:['盒子'],C08:['盒子'],C09:['人际关系']
    }
    for(const domain of domains[kind]){
      const old=state[domain],next=work[domain]
      for(const key of new Set([...Object.keys(old),...Object.keys(next)])){
        if(same(old[key],next[key]))continue
        raw[domain]??={}
        if(Object.hasOwn(next,key))raw[domain][key]=copy(next[key])
        else delete raw[domain][key]
      }
    }
    return raw
  }
  function validate(kind,args,expectedId){
    const [key,value]=args
    const hasBox=name=>typeof name==='string'&&Object.hasOwn(state.盒子,name)
    if(kind==='C05'||kind==='W02'){
      requireState(Object.hasOwn(state.背包,key)&&state.背包[key].数量>0,'missing item')
      if(kind==='C05')requireState(value===1,'single discard')
      else requireState(host.categories.includes(value),'invalid category')
    }else if(['W04','W06','C01','C02','C03','C04','C08'].includes(kind)){
      const team=key.where==='team'
      requireState(team?/^[1-6]$/.test(key.slot):
        key.where==='box'&&hasBox(key.boxName)&&/^[1-9]\d*$/.test(key.slot),'invalid source')
      const p=(team?state.队伍:state.盒子[key.boxName])[key.slot]
      const all=[...Object.values(state.队伍),...Object.values(state.盒子).flatMap(Object.values)]
      requireState(expectedId&&engine.identity(p)===expectedId&&
        all.filter(x=>engine.identity(x)===expectedId).length===1,'identity')
      requireState(!engine.locked(p)&&!engine.cloud(p),'locked or cloud')
      if(kind==='C01'||kind==='C08')requireState(hasBox(value),'missing box')
      if(kind==='C02')requireState(/^[1-6]$/.test(value)&&!engine.cloud(state.队伍[value]),'invalid destination')
      if(kind==='C03')requireState(Object.hasOwn(state.背包,value)&&state.背包[value].类型!=='重要物品','not selectable')
      if(kind==='W06')requireState(['拒绝','询问'].includes(value),'invalid evolution')
      if(kind==='W04')requireState(engine.eligible(p)&&Array.isArray(value)&&value.length<=2&&
        new Set(value).size===value.length&&value.every(d=>['HP','物攻','物防','特攻','特防','速度'].includes(d)),'partner')
      return p
    }else if(kind==='C07'){
      requireState(hasBox(key)&&Object.values(state.盒子[key]).every(p=>
        !p||(p.名字==='空'&&!engine.cloud(p)&&!engine.identity(p))),'not empty')
    }else if(kind==='C06')requireState(typeof key==='string'&&key.trim()&&!(key.trim() in state.盒子),'box name')
    else if(kind==='C09')requireState(typeof key==='string'&&Object.hasOwn(state.人际关系,key.trim()),'relation')
    else if(kind==='W01')requireState(Number.isInteger(key)&&key>=1&&key<=5,'aura')
    else if(kind==='W03')requireState(typeof key==='string','phone')
    else requireState(kind==='W05','unsupported')
  }
  async function execute({id,kind,args,version,expectedId}){
    check()
    requireState(writable&&!frozen,'read only')
    requireState(revision===version&&same(read(),saved),'stale snapshot')
    if(kind==='undo'||kind.startsWith('C'))
      requireState(host.prompt()===prompt(pending)&&host.canEdit(),'prompt conflict')
    const before=copy(saved.stat_data)
    const work=copy(state)
    const next=pending.slice()
    let target,asset,entry
    const undo=kind==='undo'
    if(undo){
      entry=next.pop()
      requireState(entry&&entry.id===args[0]&&same(entry.after,before),'undo conflict')
      if(entry.asset){
        requireState(typeof host.reverseAsset==='function','reverse asset notification unverified')
        requireState(!engine.locked(entry.asset.p)&&!engine.cloud(entry.asset.p),'locked or cloud')
        asset=copy(entry.asset)
        const opt=asset.opt
        Object.assign(opt,{fromLocation:opt.toLocation,toLocation:opt.fromLocation,location:opt.fromLocation})
      }
      // Run the original inverse against its private working copy. Verify it
      // and use the recorded preimage to preserve unknown fields.
      if(['C03','C04'].includes(entry.kind)){
        const card=entry.args[0]
        const p=(card.where==='team'?state.队伍:state.盒子[card.boxName])[card.slot]
        requireState(!engine.locked(p)&&!engine.cloud(p),'locked or cloud')
      }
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
      if(entry.kind==='C07')restored.盒子[entry.args[0]]=expected.盒子[entry.args[0]]
      if(entry.kind==='C03'){
        const card=entry.args[0]
        const pokemon=s=>(card.where==='team'?s.队伍:s.盒子[card.boxName])[card.slot]
        for(const k of ['携带道具','携带道具英文']){
          if(!Object.hasOwn(pokemon(expected),k))delete pokemon(restored)[k]
        }
      }
      requireState(same(expected,restored),'inverse mismatch')
      target=entry.before
      if(!host.publish(prompt(next))) { frozen=true; return {save:'none',prompt:'unknown'} }
    }else{
      const subject=validate(kind,args,expectedId)
      if(kind==='W06'&&subject.进化===args[1])return {save:'unchanged'}
      const plan=engine.plan(work,kind,args)
      asset=plan.asset
      target=patch(kind,args,work)
      if(same(target,before))return {save:'unchanged'}
      if(plan.command)next.push({id,before,after:copy(target),command:plan.command,work,asset,
        kind,args,expectedId,item:kind==='C05'?args[0]:kind==='C03'?args[1]:null})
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
        const receipt=undo?host.reverseAsset(copy(asset)):host.notify(copy(asset))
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
    barrier=promise.then(result=>result.save==='verified'||result.save==='unchanged',()=>false)
    completed.set(input.id,{input,promise})
    return promise
  }
  // A15 and A34 write only team/box differences. A29 still executes the
  // upstream save contract even when the snapshot was not edited.
  function publicPorts(){
    const signal=type=>{check();host.events.push(type);return true}
    function refresh(silent){
      check()
      if(busy||pending.length||frozen)return false
      const fresh=read()
      if(!fresh?.stat_data?.训练家||!fresh.stat_data.队伍)return false
      const changed=!same(fresh,saved)
      if(changed){saved=copy(fresh);state=view(saved.stat_data);revision++}
      return signal(silent&&!changed?'hydrate':'refresh')
    }
    async function persist(projected){
      check()
      if(!writable||busy||pending.length||frozen||!same(saved,read()))return false
      const raw=copy(saved)
      for(const domain of ['队伍','盒子']){
        for(const key of Object.keys(projected[domain])){
          if(!same(projected[domain][key],state[domain][key])){
            raw.stat_data[domain]??={}
            raw.stat_data[domain][key]=copy(projected[domain][key])
          }
        }
      }
      busy=true
      try{
        const ack=await host.Mvu.replaceMvuData(copy(raw),message)
        if(!valid()){frozen=true;return false}
        const result=read()
        if(ack!==true||!same(result,raw)){
          frozen=!same(result,saved)
          return false
        }
        saved=copy(result)
        state=view(saved.stat_data)
        revision++
        return true
      }catch(error){
        frozen=!host.confirmRejected?.(error)
        return false
      }finally{busy=false}
    }
    return {read:()=>snapshot().state,signal,refresh,
      flush:()=>barrier,
      persist(projected){
        if(busy)return Promise.resolve(false)
        barrier=persist(projected).catch(()=>false)
        return barrier
      }
    }
  }
  return {snapshot,submit,resources:engine.resources,api:engine.getPublic(publicPorts())}
}

import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {build,checkAnchors} from '../tools/core-extract.mjs'
import {startCore} from '../src/core-experiment.mjs'

const clone=x=>JSON.parse(JSON.stringify(x))
checkAnchors()
console.log('PASS AST formatting, scoped shadow, duplicate target, extra save and duplicate command')
const compiled=build(),reference=build(true)
assert.equal(build(),compiled)
console.log('deterministic core',Buffer.byteLength(compiled),createHash('sha256').update(compiled).digest('hex'))
export const files={}
for(const [name,hash] of Object.entries({
  types:'1b88188e7bcf2da2aaef75c1ebc8f9b203a4420e292eab15a8afddd003537213',
  moves:'eaafddbd04f88b17429e0b9d71e165835b6e0406d5e6ecd3d5d19ca11f282697',
  items:'5d22b2498924f019545b165344bda7bf0dea357400707e41376e763f275dd924'
})){
  const raw=readFileSync(new URL('../upstream/'+name+'.json',import.meta.url))
  assert.equal(createHash('sha256').update(raw).digest('hex'),hash,name)
  files[name+'.json']=JSON.parse(raw)
}
const fixture={external:{untouched:42},stat_data:{
  训练家:{名字:'测试甲',金钱:111},队伍:{1:{精灵ID:'P1',名字:'甲',进化:'询问'}},
  盒子:{A:{1:{名字:'乙',精灵ID:'P2'}}},背包:{伤药:{类型:'回复',数量:2,图标:'potion'}},
  未知字段:{保留:true}
}}
const card={where:'team',slot:'1'}
const noop=()=>{}
export const contexts=[]
export function lab(original=false,db=clone(fixture)){
  const binding={chatId:'实验_A',message:7,swipe:0,epoch:1}
  const log=[],cache=new Map(),assets=[],requests=[]
  let slot=''
  const host={
    db,confirmRejected:error=>error?.message==='rejected',binding:()=>binding,fixed:true,categories:['道具','回复'],mode:'ok',
    read(target){assert.deepEqual(target,binding);log.push('read');if(host.unreadable)throw Error('offline');return clone(host.db)},
    async write(target,next){
      assert.deepEqual(target,binding)
      log.push('write')
      if(host.mode==='false')return false
      if(host.mode==='reject')throw Error('rejected')
      host.db=clone(next)
      if(host.mode==='read-error')host.unreadable=true
      if(host.mode==='sent')host.sent=true
      if(host.mode==='switch')binding.epoch++
      if(host.mode==='mixed')host.db.stat_data.训练家.金钱++
      return true
    },
    prompt:()=>slot,canEdit:()=>!host.sent,
    publish(text){
      log.push(text?'publish':'clear')
      if(host.mode==='prompt')return false
      if(host.mode==='prompt-throw')throw Error('slot')
      slot=text
      return true
    },
    notify(record){log.push('notify');assets.push(clone(record));return true},
    text:'[训练家信息]名字:文本[/训练家信息]'
  }
  host.Mvu={
    getMvuData(opt){
      assert.deepEqual(opt,{type:'message',message_id:7})
      return host.read(binding)
    },
    replaceMvuData(n,opt){
      assert.deepEqual(opt,{type:'message',message_id:7})
      return host.write(binding,n)
    }
  }
  const st={chatId:binding.chatId,setExtensionPrompt(key,text){
    assert.equal(key,'pkmn_hud_action')
    host.publish(text)
  }}
  const localStorage={getItem:k=>cache.get(k)??null,setItem:(k,v)=>cache.set(k,v)}
  const WIN={localStorage,SillyTavern:{getContext:()=>st},images:new Map(),errors:[]}
  host.events=[]
  // Minimal asynchronous IDB transaction double. No browser storage or DOM.
  WIN.crypto=globalThis.crypto
  WIN.setTimeout=()=>0
  WIN.clearTimeout=noop
  WIN.imageStore={transaction(){
    return {objectStore(){
      return {
        put:record=>{WIN.images.set('pkidb://'+record.id,record);queueMicrotask(()=>this.oncomplete())},
        get:id=>{
          const req={result:WIN.images.get('pkidb://'+id)}
          queueMicrotask(()=>req.onsuccess())
          return req
        }
      }
    }}
  }}
  WIN.__PokemonPhoneSuite={pokemonAssets:{recordMutation:(p,opt)=>host.notify({p,opt})}}
  const globals={WIN,window:WIN,Blob,atob,URL:{createObjectURL:blob=>'blob:test-'+blob.size},localStorage,lsGet:(k,d)=>cache.get(k)??d,lsSet:(k,v)=>cache.set(k,v),
    hudFetch:async url=>{
      const name=url.slice('https://raw.githubusercontent.com/xianjiu0926/Pokemon/main/'.length)
      assert.equal(url,'https://raw.githubusercontent.com/xianjiu0926/Pokemon/main/'+name)
      requests.push(name)
      return {ok:!!files[name]&&!host.offline,json:async()=>clone(files[name])}
    }}
  let dom=0
  const forbid=()=>{dom++;throw Error('unexpected DOM')}
  if(original){
    WIN.Mvu={getMvuData:opt=>{
      assert.ok([7,'latest'].includes(opt.message_id))
      return host.read(binding)
    },replaceMvuData:(n,opt)=>{
      assert.equal(opt.message_id,'latest')
      return host.write(binding,n)
    }}
    WIN.__PokemonPhoneSuite={pokemonAssets:{recordMutation:(p,opt)=>host.notify({p,opt})}}
    WIN.document={querySelectorAll:k=>k==='.mes'?[{getAttribute:()=>7}]:[],querySelector:k=>k==='.statusbar-data-source'?{value:host.text}:null,createElement:forbid}
    Object.assign(globals,{document:WIN.document,overlay:{classList:{remove:noop}},pageOverlay:null,
      curPkm:null,refreshOpenMapPageIfNeeded:noop,refreshBagLists:noop,refreshRelViews:noop,clearBack:noop,openPage:noop,currentPageKey:null,pkmPartnerBackDetail:noop,render:noop,resizeFrame:noop,pkmPartnerDotsRefresh:noop,hudMsg:noop,
      hudDiagInc:noop,hudDiagError:noop,hudDiagEvent:noop,hudScope:{setTimeout:noop,clearTimeout:noop}})
  }else{
    for(const obj of [WIN,globals])Object.defineProperty(obj,'document',{get:forbid})
  }
  const engine=runInNewContext(original?reference:compiled,globals,{timeout:2000,codeGeneration:{strings:false,wasm:false}})
  const core=original?engine:startCore(engine,host)
  contexts.push(()=>assert.equal(dom,0))
  return {host,core,log,cache,assets,requests,binding,WIN}
}
const ref=lab(true),test=lab()
const snap=()=>test.core.snapshot()
const compare=()=>{
  assert.deepEqual(clone(ref.core.read()),snap().state)
  assert.deepEqual(ref.host.db.external,test.host.db.external)
  assert.deepEqual(ref.assets,test.assets)
  assert.equal(ref.host.prompt(),test.host.prompt())
  assert.deepEqual(clone(ref.core.pending().map(({text,display})=>({text,display}))),
    snap().pending.map(({text,display})=>({text,display})))
}
compare()
assert.deepEqual(test.log,['read'])
assert.equal(test.cache.size,0)
snap().state.训练家.名字='误改'
assert.equal(snap().state.训练家.名字,'测试甲')
const fallback=lab(false,null)
assert.deepEqual(fallback.core.snapshot().state,clone(lab(true,null).core.read()))
assert.equal(fallback.core.snapshot().source,'text')
await assert.rejects(fallback.core.submit({id:'r',kind:'W05',args:['快速'],version:1}),/read only/)
console.log('PASS independent startup, MVU snapshot, copy isolation, read-only text fallback')

async function load(l){
  const r=l.core.resources
  const [types,moves,items,again]=await Promise.all([r.types(),r.load('move'),r.load('item'),r.load('move')])
  assert.equal(again,moves)
  assert.deepEqual(l.requests.sort(),['items.json','moves.json','types.json'])
  assert.deepEqual([types.types.length,moves.data.length,items.data.length],[18,953,2384])
  assert.equal(r.lookup('move','Thunderbolt').name,'十万伏特')
  assert.equal(r.lookup('item','伤药').en,'potion')
  assert.equal(r.lookup('item','missing'),null)
  const chart=types.types.flatMap(a=>types.types.map(b=>r.multiplier(a,b)))
  assert.equal(r.multiplier('一般','幽灵'),0)
  assert.equal(r.multiplier('火','草'),2)
  assert.equal(r.multiplier('火','水'),0.5)
  return clone({chart,moves:moves.data.map(m=>r.lookup('move',m.name)),
    items:items.data.map(i=>r.lookup('item',i.name))})
}
assert.deepEqual(await load(test),await load(ref))
const offline=lab()
offline.host.offline=true
assert.equal(await offline.core.resources.types(),null)
assert.equal(await offline.core.resources.load('item'),null)
offline.host.offline=false
assert.ok(await offline.core.resources.types())
assert.equal((await offline.core.resources.load('item')).data.length,2384)
assert.deepEqual(test.log,['read'])
console.log('PASS 324 type pairs, 953 move and 2384 item lookups, deduplication and offline recovery')

let seq=0
async function paired(kind,...args){
  const req={id:String(++seq),kind,args,version:snap().revision,expectedId:'P1'}
  if(kind==='undo')await ref.core.run(kind,[ref.core.pending().at(-1).id])
  else await ref.core.run(kind,clone(args))
  const promise=test.core.submit(req)
  assert.equal(test.core.submit(req),promise)
  const result=await promise
  assert.equal(result.save,'verified')
  compare()
  assert.equal(test.log.filter(x=>x==='write').length,seq)
  assert.equal(ref.log.filter(x=>x==='write').length,seq)
  return req.id
}
await paired('W02','伤药','道具')
await paired('W05','快速')
await paired('W06',card,'拒绝')
assert.equal(test.host.db.stat_data.队伍[1].进化,'拒绝')
assert.equal(test.host.db.stat_data.环境.战斗推进,'快速')
assert.equal(test.host.db.stat_data.背包.伤药.类型,'道具')
assert.equal(test.host.prompt(),'')
assert.equal(test.host.db.stat_data.训练家.活力,undefined)
assert.equal(ref.host.db.stat_data.训练家.活力,3)
console.log('PASS W02 W05 W06; intentional delta: do not persist display defaults')
const before=clone(test.host.db)
const first=await paired('C05','伤药',1)
assert.equal(test.host.db.stat_data.背包.伤药.数量,1)
const second=await paired('C05','伤药',1)
assert.equal(test.host.db.stat_data.背包.伤药,undefined)
assert.match(test.host.prompt(),/2\. /)
await paired('undo',second)
await paired('undo',first)
assert.deepEqual(test.host.db,before)
assert.equal(test.host.prompt(),'')
console.log('PASS C05 x2, full prompt parity and reverse undo x2, exact raw restoration')
await paired('C01',card,'A')
assert.equal(test.host.db.stat_data.盒子.A[2].精灵ID,'P1')
assert.equal(test.assets.length,1)
assert.deepEqual(test.log.slice(-4),['write','read','publish','notify'])
console.log('PASS C01 destination, command and asset notification; verified before publish')

const discard={id:'drop',kind:'C05',args:['伤药',1],version:1}
const move={id:'move',kind:'C01',args:[card,'A'],version:1,expectedId:'P1'}
const undo={id:'undo',kind:'undo',args:['drop'],version:2}
for(const mode of ['false','reject']){
  const a=lab(true),b=lab()
  a.host.mode=b.host.mode=mode
  const legacy=await a.core.run('C05',discard.args)
  const result=await b.core.submit(discard)
  assert.equal(legacy,mode==='false')
  assert.equal(result.save,'failed')
  assert.equal(a.core.read().背包.伤药.数量,1)
  assert.match(a.host.prompt(),/伤药/)
  assert.equal(b.core.snapshot().state.背包.伤药.数量,2)
  assert.equal(b.host.prompt(),'')
  assert.deepEqual(a.host.db,b.host.db)
}
console.log('DELTA false/reject: upstream injects on failed storage; candidate leaves inventory and prompt intact')
for(const mode of ['switch','mixed','prompt','sent','read-error','prompt-throw']){
  const b=lab()
  b.host.mode=mode
  const outcome=await b.core.submit(discard)
  assert.equal(b.log.filter(x=>x==='write').length,1)
  assert.equal(b.host.prompt(),'')
  if(mode==='switch'){
    assert.equal(outcome.save,'detached')
    assert.throws(()=>b.core.snapshot(),/stale/)
    assert.equal(b.log.at(-1),'write')
  }else{
    assert.equal(b.core.snapshot().writable,false)
    if(['mixed','read-error'].includes(mode))assert.equal(outcome.save,'unknown')
    else {
      assert.equal(outcome.save,'verified')
      assert.equal(b.core.snapshot().pending.length,1)
      assert.equal(b.core.snapshot().state.背包.伤药.数量,1)
      assert.equal(outcome.prompt,mode==='prompt'?'failed':'unknown')
    }
  }
}
for(const key of ['chatId','swipe','epoch','message']){
  const b=lab()
  const p=b.core.submit(discard)
  b.binding[key]+='changed'
  await assert.rejects(p,/stale/)
  assert.deepEqual(b.log,['read'])
}
for(const mode of ['lock','cloud','duplicate','drift','missing']){
  const db=clone(fixture)
  if(mode==='cloud')db.stat_data.队伍[1].云端状态='cold'
  if(mode==='duplicate')db.stat_data.盒子.A[1].精灵ID='P1'
  if(mode==='missing')delete db.stat_data.盒子.A
  const b=lab(false,db)
  if(mode==='lock')b.cache.set('pk_pokemon_asset_locks_v1',JSON.stringify({chatKey:'chat:实验_A',locks:[{pokemonId:'P1'}]}))
  if(mode==='drift')db.stat_data.背包.伤药.数量=1
  await assert.rejects(b.core.submit(move),/locked|identity|stale|missing/)
  assert.equal(b.log.includes('write'),false)
  assert.equal(b.assets.length,0)
}
console.log('PASS stale binding, post-write switch, ambiguous readback, prompt failure, locks, cold, duplicate ID, missing box')
for(const mode of ['sent','foreign','failed','order']){
  const b=lab()
  await b.core.submit(discard)
  if(mode==='failed'){
    b.host.mode='reject'
    assert.equal((await b.core.submit(undo)).save,'unknown')
    assert.equal(b.core.snapshot().writable,false)
    assert.equal(b.host.prompt(),'')
  }else{
    if(mode==='sent')b.host.sent=true
    if(mode==='foreign')b.host.publish('external')
    if(mode==='order')await b.core.submit({...discard,id:'second',version:2})
    const snapshot=clone(b.host.db),slot=b.host.prompt()
    await assert.rejects(b.core.submit({...undo,version:b.core.snapshot().revision}),/conflict/)
    assert.deepEqual(b.host.db,snapshot)
    assert.equal(b.host.prompt(),slot)
  }
}
const rich=clone(fixture)
rich.stat_data.背包.伤药={...rich.stat_data.背包.伤药,数量:1,来源:'活动'}
const legacyRich=lab(true,clone(rich)),newRich=lab(false,clone(rich))
await legacyRich.core.run('C05',discard.args)
await legacyRich.core.run('undo',[legacyRich.core.pending()[0].id])
await newRich.core.submit(discard)
await newRich.core.submit(undo)
assert.equal(legacyRich.host.db.stat_data.背包.伤药.来源,undefined)
assert.deepEqual(newRich.host.db,rich)
console.log('DELTA last item undo: original loses custom field; candidate restores exact preimage')
const locked=lab()
await locked.core.submit(move)
await assert.rejects(locked.core.submit({...undo,args:['move']}),/reverse asset/)
const guard=lab()
await guard.core.submit(discard)
assert.throws(()=>guard.core.submit({...discard,args:['伤药',2]}),/id conflict/)
assert.equal(guard.log.filter(x=>x==='write').length,1)
console.log('PASS unsafe undo blocked, failed inverse frozen, operation ID conflict')
for(const check of contexts)check()
console.log('PASS no original UI or candidate DOM access')

// Import runs the first-round assertions too, with fresh VM instances per scenario.
import {lab,contexts,files} from './core-experiment.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const clone=x=>JSON.parse(JSON.stringify(x))
const baseline=JSON.parse(readFileSync(new URL('catalog-baseline.json',import.meta.url)))
for(const [name,hash] of Object.entries(baseline.files)){
  const data=readFileSync(new URL('../upstream/'+name,import.meta.url))
  assert.equal(createHash('sha256').update(data).digest('hex'),hash,name)
  files[name]=JSON.parse(data)
}

const team={where:'team',slot:'1'},box={where:'box',boxName:'A',slot:'1'}
function sample(){
  return {external:{unknown:true},stat_data:{
    训练家:{名字:'甲',徽章:'关都:3｜城都：飞翼、昆虫',气场:'1.冷静‖2.勇气‖3.空‖4.空‖5.空‖启用1',可命令等级:55},
    队伍:{1:{名字:'搭档甲',精灵ID:'P1',进化:'询问',搭档倾向:'HP+5 速度+3|方向:物攻',携带道具:'无',携带道具英文:''}},
    盒子:{A:{1:{名字:'乙',精灵ID:'P2',携带道具:'无',携带道具英文:''}},B:{}},
    背包:{伤药:{数量:2,类型:'回复',图标:'potion'},树果:{数量:1,类型:'树果',图标:'oran-berry'}},
    人际关系:{友人:{好感度:12,备注:'保留'}},附近宝可梦:{1:{名字:'皮卡丘',是否闪光:'是',属性1:'电'}},
    环境:{战斗推进:'1回合'},额外数据:42
  }}
}
const pair=(db=sample())=>[lab(true,clone(db)),lab(false,clone(db))]
const effects=new Set()
async function step([a,b],kind,args,id){
  const before=b.core.snapshot(),seq=b.log.filter(e=>e==='write').length
  const target=id??(args[0]?.where==='box'?'P2':'P1')
  await a.core.run(kind,kind==='undo'?[a.core.pending().at(-1).id]:clone(args))
  const result=await b.core.submit({id:'op'+before.revision,kind,args,version:before.revision,expectedId:target})
  assert.equal(result.save,'verified',kind)
  const after=b.core.snapshot()
  assert.deepEqual(after.state,clone(a.core.read()),kind)
  assert.equal(a.host.prompt(),b.host.prompt(),kind)
  assert.deepEqual(a.assets,b.assets,kind)
  assert.deepEqual(after.pending.map(({text,display})=>({text,display})),
    clone(a.core.pending().map(({text,display})=>({text,display}))),kind)
  for(const side of [a,b]){
    assert.equal(side.log.filter(e=>e==='write').length,seq+1,kind)
    assert.deepEqual(side.host.db.external,{unknown:true})
    assert.equal(side.host.db.stat_data.额外数据,42)
  }
  effects.add(kind)
  return after.state
}
const w=pair()
assert.match((await step(w,'W01',[2])).训练家.气场,/启用2$/)
await step(w,'W02',['伤药','道具'])
assert.equal((await step(w,'W03',['伊布手机壳'])).背包.手机.数量,1)
assert.equal((await step(w,'W03',[''])).背包.手机.图标,'默认手机壳')
assert.equal((await step(w,'W04',[team,['速度','特攻']])).队伍[1].搭档倾向,'HP+5 速度+3|方向:速度,特攻')
await step(w,'W05',['3回合'])
await step(w,'W06',[team,'拒绝'])
assert.equal(w[1].log.includes('publish'),false)
const equipment=pair()
function total(state,name){
  const members=[...Object.values(state.队伍),...Object.values(state.盒子).flatMap(Object.values)]
  return (state.背包[name]?.数量??0)+members.filter(p=>p.携带道具===name).length
}
for(const [kind,args] of [['C03',[team,'伤药']],['C03',[team,'树果']],['C04',[team]],
  ['C03',[box,'伤药']],['C04',[box]]]){
  const state=await step(equipment,kind,args)
  assert.equal(total(state,'伤药'),2)
  assert.equal(total(state,'树果'),1)
}
for(let i=5;i>0;i--)await step(equipment,'undo',['op'+i])
assert.deepEqual(equipment[1].host.db,sample())
const boxes=pair()
await step(boxes,'C06',['新箱'])
await step(boxes,'C01',[team,'A'])
await step(boxes,'C08',[box,'新箱'])
const returned=await step(boxes,'C02',[{...box,boxName:'新箱'},'2'])
assert.equal(returned.队伍[2].精灵ID,'P2')
assert.equal(returned.盒子.A[2].精灵ID,'P1')
assert.equal(boxes[1].assets.length,3)
await step(boxes,'C07',['新箱'])
for(const [kind,args] of [['C05',['伤药',1]],['C06',['新箱']],['C07',['B']],['C09',['友人']]]){
  const p=pair()
  await step(p,kind,args)
  await step(p,'undo',['op1'])
  assert.deepEqual(p[1].host.db,sample())
}
assert.equal(effects.size,16)
console.log('PASS W01–06 + C01–09, command text and assets, equipment conservation and undo')

async function reject(kind,args,setup=()=>{}){
  const db=sample()
  setup(db.stat_data)
  const b=lab(false,clone(db))
  await assert.rejects(b.core.submit({id:'bad',version:1,kind,args,expectedId:args[0]?.where==='box'?'P2':'P1'}))
  assert.deepEqual(b.host.db,db)
  assert.equal(b.log.includes('write'),false)
  assert.equal(b.host.prompt(),'')
}
await reject('W01',[2],s=>s.战场={场景:'正在战斗'})
await reject('W01',[3])
await reject('W04',[team,['物攻','物攻']])
await reject('W04',[team,['HP','速度','特攻']])
await reject('W04',[box,['特防']])
await reject('C02',[box,1])
await reject('C03',[team,'不存在'])
await reject('C03',[team,'伤药'],s=>s.队伍[1].携带道具='伤药')
await reject('C03',[team,'手机'],s=>s.背包.手机={类型:'重要物品',数量:1})
await reject('C04',[team])
await reject('C06',['A'])
await reject('C07',['A'])
await reject('C07',['B'],s=>s.盒子.B[1]={名字:'空',云端引用:true})
await reject('C08',[box,'A'])
await reject('C09',['不存在'])
console.log('PASS invalid actions: zero writes and zero prompts')

async function catalog(side){
  const r=side.core.resources
  const c=await r.catalog()
  for(const [key,value] of Object.entries(c))assert.ok(value&&Object.keys(value).length,key)
  const game=side.core.api.getStatData()
  const seen=r.profile(game,'seen')
  assert.equal(seen.training.tier,540)
  assert.equal(seen.training.used,8)
  assert.equal(seen.training.cap,60)
  assert.equal(seen.total,5)
  assert.ok(seen.seen.皮卡丘)
  const reset=r.profile(game,'reset')
  assert.equal(reset.seen.皮卡丘,undefined)
  assert.deepEqual(clone(reset.owned),clone(reset.seen))
  const forms=[]
  for(const no of [1,152,252,387,494,650,722,810,906,1026]){
    forms.push(...await r.generation(no))
  }
  const abilities=c.abil.data.map(x=>r.lookup('abil',x.name))
  const dex=c.dex.data.map(x=>r.lookup('dex',x.name))
  assert.equal(abilities.length,318)
  assert.equal(files['dex-list.json'].count,1305)
  assert.equal(dex.length,1315)
  assert.equal(new Set(c.dex.data.map(x=>x.no)).size,1028)
  assert.ok(abilities.every(Boolean)&&dex.every(Boolean))
  assert.equal(r.lookup('abil','stench').name,'恶臭')
  assert.equal(r.lookup('dex','皮卡丘').no,25)
  assert.equal(c.evolution.length,534)
  assert.equal(c.evolution[0].chain[0].to,2)
  assert.ok(c.cases.includes('伊布手机壳'))
  const parsed=['超级喷火龙X','阿罗拉六尾','伽勒尔小火马','洗翠索罗亚','超极巨化皮卡丘'].map(r.parse)
  assert.equal(parsed[0].form,'-mega-x')
  const details=await r.pokemon('洛托姆',479)
  assert.ok(details.forms.length>=6)
  const moves=await r.moveset(479,'-heat')
  assert.equal(moves.id,479)
  assert.deepEqual(clone(moves),files['movesets/pokemon-0479-heat.json'])
  assert.deepEqual(clone(await r.moveset(479,'')),files['movesets/pokemon-0479.json'])
  assert.deepEqual(clone(await r.moveset(25,'-missing')),files['movesets/pokemon-0025.json'])
  assert.equal(c.maps.length,9)
  const hits=[]
  for(const map of c.maps){
    for(const segment of [map,...(map.islands??[])]){
      for(const point of [...(segment.towns??[]),...(segment.roads??[]),...(segment.specials??[])]){
        const hit=r.spot(segment,point.name)
        hits.push([point.name,hit?.name,hit?.x,hit?.y,r.region(point.name)])
      }
    }
  }
  assert.equal(r.spot(c.maps[1],'若叶村').name,'若叶镇')
  assert.equal(r.region('真新镇'),'关都')
  assert.equal(r.spot(c.maps[0],'真新镇').name,'真新镇')
  assert.equal(r.nature('勤奋').en,'Hardy')
  assert.equal(side.log.includes('write'),false)
  console.log('catalog',forms.length,forms.flatMap(x=>x.forms).length,'forms, map hits',hits.filter(x=>x[1]).length,hits.length)
  assert.equal(hits.length,978)
  assert.ok(hits.every(row=>row[1]))
  assert.equal(forms.length,1028)
  assert.equal(forms.flatMap(x=>x.forms).length,1387)
  return clone({c,seen,reset,forms,abilities,dex,parsed,details,moves,hits})
}
const catalogs=pair()
assert.deepEqual(await catalog(catalogs[0]),await catalog(catalogs[1]))
console.log('PASS catalog parity')
const expected=[...readFileSync(new URL('../docs/p4-api.md',import.meta.url),'utf8')
  .matchAll(/^\|(A\d+) (\w+)\(/gm)].map(m=>m.slice(1))
const seen=new Set()
const signatures={}
async function probe(side){
  const {core:{api},host,WIN,cache,assets}=side
  assert.equal(api.version,'2.12.0')
  assert.equal(Object.keys(api.capabilities).length,32)
  assert.deepEqual(Object.keys(api).filter(k=>typeof api[k]==='function').sort(),expected.map(x=>x[1]).sort())
  const responses=[]
  async function call(code,...args){
    const name=expected.find(([id])=>id===code)[1]
    const raw=api[name](...args)
    const async=typeof raw?.then==='function'
    const key=code+' '+name
    signatures[key]??=new Set()
    signatures[key].add(async?'Promise':typeof raw)
    const result=await raw
    seen.add(code)
    responses.push([code,async,clone(result)])
    return result
  }
  const data=await call('A01')
  data.训练家.名字='改'
  assert.equal(api.getStatData().训练家.名字,'甲')
  const nearby=await call('A02')
  assert.equal(nearby[0].normalized.名字,'皮卡丘')
  assert.equal((await call('A03'))[1].精灵ID,'P1')
  assert.equal((await call('A04')).A[1].精灵ID,'P2')
  assert.equal((await call('A05','P1')).type,'team')
  assert.equal(await call('A05','missing'),null)
  assert.equal((await call('A06','P2'))[0].box,'A')
  cache.set('pk_pokemon_asset_locks_v1',JSON.stringify({chatKey:'chat:实验_A',locks:[{pokemonId:'P1',type:'交易'}]}))
  assert.equal((await call('A07','P1')).type,'交易')
  assert.equal(await call('A08',{云端状态:'cold'}),true)
  assert.equal(await call('A09',{名字:'甲',精灵ID:'P1'}),'P1')
  assert.equal((await call('A10',{pokemon_id:'P1'})).id,'P1')
  assert.equal(await call('A11',{pokemon:{精灵ID:'P1'}}),'P1')
  assert.equal(await call('A12'),null)
  assert.equal(await call('A13'),null)
  const suite=WIN.__PokemonPhoneSuite
  suite.pokemonIdentity={
    schema:3,inspect:p=>({id:p.精灵ID,valid:true}),readId:p=>p?.精灵ID,
    ensureRuntime:p=>(p.精灵ID='mock-id'),referenceId:r=>r.ref,
    diagnose:async()=>({count:2}),scanLegacy:async()=>({legacy:0})
  }
  assert.equal(await call('A09',{名字:'新'}),'mock-id')
  assert.equal((await call('A10',{精灵ID:'P1'})).valid,true)
  assert.equal(await call('A11',{ref:'test'}),'test')
  assert.equal((await call('A12')).count,2)
  assert.equal((await call('A13')).legacy,0)
  assert.equal(await call('A14',{名字:'乙',精灵ID:'P2'},{action:'move'}),true)
  assert.equal(assets.length,1)
  const rev=await call('A16')
  const replace={action:'replace-box-by-id',pokemonId:'P2',replacement:{名字:'乙改',精灵ID:'P2'}}
  assert.equal((await call('A15',replace)).ok,true)
  assert.equal(host.db.stat_data.盒子.A[1].名字,'乙改')
  assert.notEqual(await call('A16'),rev)
  const remove={action:'remove-box-by-id',pokemonId:'P2'}
  await assert.rejects(api.applyAssetMutation({...remove,pokemonId:'P1'}),/队伍/)
  assert.equal((await call('A15',remove)).replacement.名字,'空')
  assert.equal((await call('A15',remove)).notFound,true)

  cache.set('pk_diy',JSON.stringify({pokemon:{种子:{name:'种子',img:'seed.png',chain:[{name:'芽'}]}}}))
  assert.ok((await call('A17')).pokemon.种子)
  assert.ok((await call('A18')).pokemon.种子)
  assert.equal((await call('A19','芽')).image,'seed.png')
  assert.equal((await call('A19','普通')).isDiy,false)
  assert.equal(await call('A20','  pkidb://id  '),'pkidb://id')
  assert.equal(await call('A21','https://example.invalid/a'),'https://example.invalid/a')
  const local=await call('A21','data:image/png;base64,AQID')
  assert.match(local,/^pkidb:\/\/sha256_/)
  assert.equal(WIN.images.get(local).blob.size,3)
  const display=await call('A22',local)
  assert.equal(await call('A20',display),local)
  WIN.images.set('pkidb://id',{blob:{}})
  assert.equal(await call('A21','pkidb://id'),'pkidb://id')
  await assert.rejects(api.persistImageValue('pkidb://lost'),/丢失/)
  assert.equal(await call('A22','pkidb://lost'),'')
  assert.equal(await call('A22','seed.png'),'seed.png')
  cache.set('pk_diy',JSON.stringify({pokemon:{种子:{name:'种子',img:'data:image/png;base64,AQID'}}}))
  await call('A17')
  assert.equal(await call('A23'),true)
  assert.equal(JSON.parse(cache.get('pk_diy')).pokemon.种子.img,local)
  assert.equal(await call('A24'),true)
  const sources=await call('A25')
  assert.ok(sources.length>=3)
  for(const provider of sources){
    const sprites=await call('A26',{providerId:provider.id,slug:'pikachu',id:25})
    assert.equal(sprites.providerId,provider.id)
    assert.ok(sprites.normal&&sprites.shiny&&sprites.normalCandidates.length)
  }
  assert.equal((await call('A26',{providerId:'unknown',id:25})).providerId,sources[0].id)
  assert.equal(await call('A27'),true)
  assert.equal((await call('A28',{}, {skipLocalInstall:true})).localInstallSkipped,true)
  await assert.rejects(api.installDiyBundle({}),/Phone Suite/)
  const installs=[]
  suite.diyLibrary={schema:2,ready:()=>true,getCanonicalDataSync:()=>({version:77}),
    ensure:async()=>true,installBundle:async(bundle,opt)=>{
      installs.push(clone({bundle,opt}));return {count:1,pokemon:1,changed:1,installed:['芽']}
    }}
  assert.equal((await call('A17')).version,77)
  assert.equal((await call('A18')).version,77)
  assert.equal((await call('A28',{bundle:{key:'a'}},{source:'experiment'})).count,1)
  assert.equal(installs[0].opt.overwrite,true)
  assert.equal(installs[0].bundle.key,'a')
  assert.equal(await call('A29'),true)
  assert.equal(await call('A30'),true)
  assert.equal(await call('A31'),true)
  host.db.stat_data.训练家.金钱=123
  assert.equal(await call('A32'),true)
  assert.equal(api.getStatData().训练家.金钱,123)
  host.db.stat_data.训练家.金钱=321
  assert.equal(await call('A33'),true)
  assert.equal(api.getStatData().训练家.金钱,321)
  assert.equal(await call('A34',2,{名字:'丙',精灵ID:'P3'}),true)
  assert.equal(host.db.stat_data.队伍[2].名字,'丙')
  await assert.rejects(api.setTeamSlot(0,null),/无效/)
  await assert.rejects(api.setTeamSlot(1,null),/资产/)
  await assert.rejects(api.setTeamSlot(3,{名字:'云',云端引用:true,精灵ID:'P4'}))
  host.mode='reject'
  assert.equal(await call('A34',2,null),false)
  assert.equal(api.getTeam()[2].名字,'丙')
  assert.equal(host.prompt(),'')
  assert.deepEqual(WIN.errors,[])
  return {responses,installs,assets,flags:clone(api.capabilities),state:clone(api.getStatData())}
}
const [oldApi,newApi]=pair()
const oldResult=await probe(oldApi)
const newResult=await probe(newApi)
assert.deepEqual(newResult,oldResult)
assert.equal(seen.size,34)
assert.equal(signatures['A28 installDiyBundle'].size,2)
assert.ok(newApi.host.events.includes('hydrate')&&newApi.host.events.includes('refresh'))
console.log('PASS public API',seen.size,'methods,',oldResult.responses.length,'paired results')
// Explicit fake inverse receipt. In its absence the original safety block must hold.
for(const [kind,args,id] of [['C01',[team,'A'],'P1'],['C02',[box,'2'],'P2'],['C08',[box,'B'],'P2']]){
  const sides=pair(),b=sides[1],receipts=[]
  b.host.reverseAsset=move=>{receipts.push(move);return true}
  await step(sides,kind,args,id)
  await step(sides,'undo',['op1'])
  assert.deepEqual(b.host.db,sample())
  assert.equal(receipts.length,1)
  assert.equal(receipts[0].p.精灵ID,id)
  assert.equal(receipts[0].opt.fromLocation,b.assets[0].opt.toLocation)
}
console.log('PASS C01/C02/C08 inverse with explicit simulated reverse capability')

const all={
  W01:[2],W02:['伤药','道具'],W03:['伊布手机壳'],W04:[team,['速度']],W05:['快速'],W06:[team,'拒绝'],
  C01:[team,'A'],C02:[box,'2'],C03:[team,'伤药'],C04:[team],C05:['伤药',1],C06:['新箱'],C07:['B'],C08:[box,'B'],C09:['友人']
}
for(const [kind,args] of Object.entries(all)){
  const db=sample()
  if(kind==='C04')Object.assign(db.stat_data.队伍[1],{携带道具:'伤药',携带道具英文:'potion'})
  const b=lab(false,clone(db))
  b.host.mode='reject'
  const result=await b.core.submit({id:kind,kind,args,version:1,expectedId:args[0]===box?'P2':'P1'})
  assert.equal(result.save,'failed',kind)
  assert.deepEqual(b.host.db,db)
  assert.equal(b.core.snapshot().pending.length,0)
  assert.equal(b.assets.length,0)
  assert.equal(b.host.prompt(),'')
  assert.equal(b.log.filter(x=>x==='write').length,1)
}
console.log('PASS rejected writes for all 15 W/C actions')
for(const fromApi of [true,false]){
  const b=lab(false,sample())
  const {api}=b.core
  const write=b.host.Mvu.replaceMvuData
  let release
  const gate=new Promise(resolve=>{release=resolve})
  b.host.Mvu.replaceMvuData=async (...args)=>{await gate;return write(...args)}
  const operation=fromApi?api.setTeamSlot(2,{名字:'丙',精灵ID:'P3'}):
    b.core.submit({id:'write',kind:'W01',args:[2],version:1})
  let ready=false
  const barrier=api.flushPendingWrites().then(ok=>{ready=true;return ok})
  await new Promise(resolve=>setImmediate(resolve))
  assert.equal(ready,false)
  assert.equal(await api.persist(),false)
  release()
  await operation
  assert.equal(await barrier,true)
  if(fromApi)assert.equal(api.getPokemon('P3').slot,'2')
  else assert.match(api.getStatData().训练家.气场,/启用2$/)
}
const duplicated=sample()
duplicated.stat_data.盒子.B[1]={名字:'重复',精灵ID:'P2'}
for(const s of pair(duplicated)){
  await assert.rejects(s.core.api.applyAssetMutation({action:'remove-box-by-id',pokemonId:'P2'}),/同一精灵/)
  assert.equal(s.log.includes('write'),false)
}
console.log('PASS A15 duplicate guard and A30 in-flight API and business write barrier')
for(const check of contexts)check()
console.log('PASS no DOM in round two')

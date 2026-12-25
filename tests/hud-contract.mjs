// Run only audited functions from this exact local revision. No UI bootstrap or updater.
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const raw = readFileSync(new URL('../upstream/pkm-hud.js', import.meta.url))
assert.equal(createHash('sha256').update(raw).digest('hex'),
  '77f31f24a612c7e3c66eea5ac392e194ee150f4cf175fef9c1d70b3c0c1d5fa4')
const lines = ['', ...raw.toString().split(/\r?\n/)]
const part = (a,b=a) => lines.slice(a,b+1).join('\n')
const cache = new Map()
const localStorage = {getItem:k=>cache.get(k)??null,setItem:(k,v)=>cache.set(k,v)}
const ta = {value:'原草稿 ',dispatchEvent(){},focus(){},setSelectionRange(a,b){this.range=[a,b]}}
let input = ta, prompt = '', mode = 'ok', sent = []
const document = {querySelectorAll:()=>[{getAttribute:()=> '1'}],querySelector:k=>k==='#send_textarea'?input:null}
const host = {chatId:'test',setExtensionPrompt(id,text){prompt=text}}
let db = {other:42,stat_data:{训练家:{名字:'测试'},队伍:{},盒子:{A:{1:{名字:"箱",精灵ID:"b"}}},背包:{伤药:{类型:'回复',数量:2,图标:'potion'}}}}
const Mvu = {
  getMvuData:()=>JSON.parse(JSON.stringify(db)),
  replaceMvuData(n,opt){
    if(mode==='reject') return Promise.reject(Error('fixture'))
    if(mode==='false') return false
    db=n
    return true
  }
}
const WIN = {document,localStorage,Mvu,SillyTavern:{getContext:()=>host},postMessage:m=>sent.push(m)}
const noop=()=>{}
const ctx=vm.createContext({WIN,window:WIN,Mvu,document,localStorage,Event,
  hudScope:{setTimeout:noop,clearTimeout:noop},hudCmdSeq:0,hudActionInjected:null,
  hudCleanupBound:false,hudCmdOpen:false,pkmLastLocalWrite:0,pkmAutoSnap:'',pageOverlay:null,
  PKM_ASSET_LOCKS_KEY:'pk_pokemon_asset_locks_v1',render:noop,resizeFrame:noop,
  hudDiagEvent:noop,hudDiagInc:noop,hudDiagError:noop,hudMsg:noop,pkmHudRenderCurrent:noop})
vm.runInContext([part(1046,1239),part(1435,1462),part(1484,1546),part(3580),
  part(7614,7633),lines[8718].slice(lines[8718].indexOf('var pkHudIntentFocus')),
  part(8746,8850),part(9125,9152),part(9250,9268)].join('\n'),ctx,{timeout:1500})
const api=WIN.__pkmHudApi
const methods=Object.keys(api).filter(k=>typeof api[k]==='function')
assert.equal(methods.length,34)
const doc=readFileSync(new URL('../docs/p4-api.md',import.meta.url),'utf8')
const documented=[...doc.matchAll(/^\|A\d+ (\w+)\(/gm)].map(m=>m[1])
assert.deepEqual(documented.sort(),methods.sort())
const baseline=JSON.parse(readFileSync(new URL('../upstream/source.json',import.meta.url)))
assert.equal(api.version,baseline.apiVersion)
assert.equal(createHash('sha256').update(raw).digest('hex'),baseline.sha256)
assert.equal(Object.keys(api.capabilities).length,32)
const state=api.getStatData()
assert.equal(state.训练家.名字,'测试')
delete WIN.Mvu
assert.equal(ctx.loadStatData().训练家.名字,'测试')
host.chatId='other'
assert.equal(ctx.loadStatData().训练家.名字,'')
const query=document.querySelector
document.querySelector=k=>k==='.statusbar-data-source'?{value:'[训练家信息]名字:文本[/训练家信息]'}:null
assert.equal(ctx.loadStatData().训练家.名字,'文本')
document.querySelector=query
host.chatId='test'
WIN.Mvu=Mvu
state.训练家.名字='改'
assert.equal(api.getStatData().训练家.名字,'测试')
assert.equal(await api.setTeamSlot(1,{名字:'甲'}),true)
assert.equal(db.stat_data.队伍[1].名字,'甲')
assert.equal(db.other,42)
await assert.rejects(api.setTeamSlot(7,null))
await assert.rejects(api.setTeamSlot(2,{名字:'云',云端引用:true}))
cache.set(ctx.PKM_ASSET_LOCKS_KEY,JSON.stringify({chatKey:'chat:test',locks:[{pokemonId:'p'}]}))
await assert.rejects(api.setTeamSlot(2,{名字:'锁',精灵ID:'p'}))
mode='reject'
assert.equal(await api.setTeamSlot(1,null),false)
assert.equal(api.getTeam()[1].名字,'甲')
mode='false'
assert.equal(await api.setTeamSlot(2,{名字:'乙'}),true)
assert.equal(db.stat_data.队伍[2].名字,'空')
mode='ok'
await api.setTeamSlot(2,null)
const mutation={action:'remove-box-by-id',pokemonId:'b'}
assert.equal(api.getPokemon('b').box,'A')
mode='reject'
await assert.rejects(api.applyAssetMutation(mutation))
assert.equal(api.getPokemon('b').slot,'1')
mode='ok'
await api.applyAssetMutation(mutation)
assert.equal(db.stat_data.盒子.A[1].名字,'空')
assert.equal((await api.applyAssetMutation(mutation)).notFound,true)
ctx.discardBagItem('伤药',1)
assert.equal(await api.flushPendingWrites(),true)
assert.equal(db.stat_data.背包.伤药.数量,1)
assert.match(prompt,/伤药/)
ctx.hudRemoveAction(ctx.hudPendingActions[0].id)
assert.equal(await api.flushPendingWrites(),true)
assert.equal(db.stat_data.背包.伤药.数量,2)
assert.equal(prompt,'')
delete host.setExtensionPrompt
ctx.discardBagItem('伤药',1)
assert.equal(await api.flushPendingWrites(),true)
assert.equal(db.stat_data.背包.伤药.数量,1)
assert.equal(ctx.hudPendingActions.length,1)
ctx.hudClearAll()
assert.equal(ctx.hudPendingActions.length,0)
assert.equal(api.getStatData().背包.伤药.数量,1)
assert.equal(ctx.fillInput('使用XX'),true)
assert.equal(ta.value,'原草稿\n使用XX')
assert.equal(ta.value.slice(...ta.range),'XX')
assert.equal(sent.length,0)
input=null
ctx.sendAction({名字:'甲'},'观察')
assert.equal(sent[0].type,'send_message')
console.log('PASS read, save, rollback, false acknowledgement, undo, draft, fallback')

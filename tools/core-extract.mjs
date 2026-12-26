// P4.5 laboratory only. Never evaluate an unreviewed upstream file.
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'

const {parse} = createRequire(import.meta.url)('internal/deps/acorn/acorn/dist/acorn')
const digest = '77f31f24a612c7e3c66eea5ac392e194ee150f4cf175fef9c1d70b3c0c1d5fa4'
const raw = readFileSync(new URL('../upstream/pkm-hud.js',import.meta.url))
assert.equal(createHash('sha256').update(raw).digest('hex'),digest,'Review the upstream baseline before building')
const source = raw.toString()
const tree = text => parse(text,{ecmaVersion:2024})
function nodes(root) {
  const out=[]
  function visit(n) {
    if(!n?.type) return
    out.push(n)
    for(const child of Object.values(n)) Array.isArray(child) ? child.forEach(visit) : visit(child)
  }
  visit(root)
  return out
}
function one(matches,label) {
  assert.equal(matches.length,1,'ambiguous or absent: '+label)
  return matches[0]
}
const nameIs = name => n => n.id?.name===name
const declaration = name => n => n.type==='FunctionDeclaration' && nameIs(name)(n)
const outer = tree(source).body[0].expression.callee.body.body
const body = one(outer.filter(declaration('runPkmHud')),'core').body.body
const fn = name => one(body.filter(declaration(name)),name)
const variables = body.filter(n=>n.type==='VariableDeclaration').flatMap(n=>n.declarations)
const text = n => source.slice(n.start,n.end)
const names = s => s.trim().split(/\s+/)
const defs = s => names(s).map(name=>'var '+text(one(variables.filter(nameIs(name)),name))+';')
const methods = s => names(s).map(k=>text(fn(k)))
const inside = (root,type) => nodes(root).filter(n=>n.type===type)
const block = name => fn(name).body.body
const call = (n,name) => n.expression?.callee?.name===name
// Only inspect the selected declaration's own statement list. A helper in a
// nested scope must never replace the closure-level business operation.
function selectAction(scope,name){
  const action=one(scope.filter(declaration(name)),name)
  const statements=action.body.body
  const send=one(statements.filter(n=>call(n,'hudSend')),name+' command')
  assert.equal(inside(action,'CallExpression').filter(n=>n.callee.name==='hudSend').length,1)
  assert.equal(inside(action,'CallExpression').filter(n=>n.callee.name==='pkmHudPersistStatData').length,0)
  return {action,send}
}

// Mutation probes are parsed only, never run. They do not relax the file pin.
export function checkAnchors(){
  const name='discardBagItem'
  const src=text(fn(name))
  const pick=s=>selectAction(tree(s).body,name)
  const canonical=s=>JSON.stringify(pick(s).action,(k,v)=>['start','end'].includes(k)?undefined:v)
  assert.equal(canonical(src),canonical('\n /* layout */ '+src.replaceAll('\n','\n  ')))
  assert.equal(pick('function outer(){function discardBagItem(){}}'+src).action.id.name,name)
  assert.throws(()=>pick(src+'\n'+src),/ambiguous/)
  assert.throws(()=>pick(src.replace('hudSend(', 'pkmHudPersistStatData();hudSend(')))
  assert.throws(()=>pick(src.replace('hudSend(', 'hudSend();hudSend(')),/ambiguous/)
}

// Retrieve the original event branches rather than maintaining a second literal copy.
function event(owner,key,variable) {
  const statements = inside(fn(owner),'BlockStatement').filter(b=>b.body.some(s=>
    s.declarations?.some(d=>d.id.name===variable && d.init?.arguments?.[0]?.value==='['+key+']')))
  const b=one(statements,key).body
  const i=b.findIndex(s=>s.declarations?.some(nameIs(variable)))
  assert.equal(b[i+1].test.name,variable)
  return b.slice(i,i+2)
}
const speed=event('hudBindRootDelegation','data-bt-speed','bsp')
const evo=event('render','data-evo-toggle','evt')
const assign=(root,lhs)=>text(one(inside(root,'AssignmentExpression').filter(n=>text(n.left)===lhs),lhs))
const common = () => [
  ...defs('DEFAULT_STAT PKM_REPO_RAW PKM_DATA_BASE PKM_DATA_REV PKM_DB PKM_DB_LOADING PKM_DB_CBS TYPE_LIST TYPE_COLORS TYPE_CN TYPE_CHART TYPE_ALIAS typeDataPromise PKM_ASSET_LOCKS_KEY PKM_BT_SPEEDS BAG_CATS BAG_CAT_KEYS ITEM_CAT_MAP'),
  ...methods(`cloneStat mergeStat loadFromText pkmHudClone chatKey
    hudPhoneIdentityCore hudPhoneAssetBridge hudPokemonId hudIsCloudStub hudAssetChatKey hudAssetLocks
    hudPokemonLockById hudPokemonLock hudAssertPokemonMutable hudEnsurePokemonIdentity
    getCardPkm pkmObjOfCard boxDisp findBoxSlot getBagCount bagItemIconOf addBagItem removeBagItem
    itemCategoryOf itemIconName normSlug toHalfWidth normItemName normNameKey
    pkmDbBuildIndex pkmDbEnsureFields pkmDbLoad pkmDbLookup typeMul`),
  `const load=(kind)=>new Promise(resolve=>pkmDbLoad(kind,
    kind==='item'?'items.json':'moves.json',['name','en','jp'],resolve))
  const resources={types:ensureTypeData,load,lookup:pkmDbLookup,multiplier:typeMul}`
]
function adaptAction(name) {
  const {send}=selectAction(body,name)
  const before=block(name).slice(0,block(name).indexOf(send))
  const asset=block(name).filter(n=>call(n,'hudRecordAssetMutation'))
  assert.equal(asset.length,name==='storePkm'?1:0)
  // Preserve validations, original mutation, prompt and inverse closure.
  return source.slice(fn(name).start,fn(name).body.start+1)+before.map(text).join('\n')+
    text(send)+asset.map(text).join('\n')+'}'
}
function candidate() {
  const cat=fn('pickBagCat')
  const end=one(block('pickBagCat').filter(n=>n.declarations?.some(nameIs('done'))),'category done')
  const chart=fn('ensureTypeData')
  const paint=one(inside(chart,'TryStatement').filter(n=>call(n.block.body[0],'pkmHudRenderCurrent')),'type repaint')
  const fmt=block('hudRefreshInjection')
  const format=fmt.slice(fmt.findIndex(n=>n.declarations?.some(nameIs('parts'))),
    fmt.indexOf(one(fmt.filter(n=>n.declarations?.some(nameIs('text'))),'prompt text'))+1)
  assert.equal(format[0].declarations[0].id.name,'parts')
  assert.equal(format.at(-1).declarations[0].id.name,'text')
  const guard=one(inside(evo[1],'IfStatement').filter(n=>n.test.argument?.callee?.name==='hudAssertPokemonMutable'),'evolution guard')
  return [
    source.slice(chart.start,paint.start)+source.slice(paint.end,chart.end),
    source.slice(cat.start,end.start)+'}',
    adaptAction('discardBagItem'),adaptAction('storePkm'),
    `function speed(_bsv){
      if(!PKM_BT_SPEEDS.includes(_bsv))throw Error('speed')
      ${assign(speed[1],'stat_data.环境')};
      ${assign(speed[1],'stat_data.环境.战斗推进')};
    }
    function evolution(card){
      const _eo=pkmObjOfCard(card)
      ${text(guard)}
      ${assign(evo[1],'_eo.进化')};
    }
    function format(hudPendingActions){
      if(!hudPendingActions.length)return ''
      ${format.map(text).join('\n')}
      return text
    }
    let stat_data, command, asset
    function hudSend(text,inverse,display){
      const originalWork=stat_data
      command={text,display,undo(){stat_data=originalWork;inverse()}}
    }
    function hudRecordAssetMutation(p,opt){asset={p,opt}}
    function hudMsg(message){throw Error(message)}
    return {resources,mergeStat,loadFromText,format,locked:hudPokemonLock,cloud:hudIsCloudStub,
      plan(state,kind,args){
        stat_data=state
        command=asset=null
        const actions={W02:pickBagCat,W05:speed,W06:evolution,C05:discardBagItem,C01:storePkm}
        actions[kind](...args)
        return {command,asset}
      }
    }`
  ]
}

// Independent control: unmodified original bodies, including queue, prompt and undo.
// The test harness provides inert UI endpoints for this control only.
function control(){
  return [
    ...methods(`ensureTypeData loadFromMvu loadStatDataLight loadStatData hudComputeStateFingerprint
      hudRebuildLocationIndex hudMarkStateDirty pkmHudMvuTarget pkmHudPersistStatData
      hudRecordAssetMutation pickBagCat discardBagItem storePkm hudSend hudRefreshInjection
      hudClearInjected hudCancelCleanup hudClearAll hudBindCleanup hudRemoveAction`),
    ...defs(`hudLocationIndex hudLocationIndexDirty hudStateRevCounter hudStateFingerprint
      __pkmHudPersistQueue __pkmHudPersistEpoch pkmLastLocalWrite hudPendingActions hudCmdSeq
      hudActionInjected hudCleanupUnsub hudCleanupTimer hudCleanupBound hudCmdOpen stat_data`),
    `function speed(value){
      const e={stopPropagation(){},preventDefault(){}},x=()=>({getAttribute:()=>value})
      ${speed.map(text).join('\n')}
    }
    function evolution(currentDetailCard){
      const e={target:{closest:()=>true},stopPropagation(){},preventDefault(){}},overlay=null
      ${evo.map(text).join('\n')}
    }
    return {resources,read:()=>pkmHudClone(stat_data),pending:()=>hudPendingActions,
      async run(kind,args){
        const actions={W02:pickBagCat,W05:speed,W06:evolution,C05:discardBagItem,C01:storePkm,undo:hudRemoveAction}
        actions[kind](...args)
        return __pkmHudPersistQueue
      }}`
  ]
}
export function build(controlOnly=false) {
  const code='(function(){\n'+[...common(),...(controlOnly?control():candidate())].join('\n')+'\n})()'
  const parsed=tree(code)
  if(!controlOnly) {
    const banned=names('document overlay pageOverlay render resizeFrame pkmHudRenderCurrent createElement innerHTML querySelector querySelectorAll setExtensionPrompt replaceMvuData postMessage eval Function')
    for(const n of inside(parsed,'Identifier'))assert.ok(!banned.includes(n.name),'unexpected endpoint '+n.name)
  }
  return code
}

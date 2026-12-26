// Extract the real API object rather than a handwritten substitute for its 34 methods.
// Its UI and storage dependencies are explicit laboratory ports.
export function apiSource({body,inside,defs,methods,text},original){
  const registrations=body.filter(n=>n.expression?.callee?.type==='FunctionExpression'&&
    inside(n,'AssignmentExpression').some(x=>x.left.property?.name==='__pkmHudApi'))
  if(registrations.length!==1)throw Error('API registration changed')
  const objects=inside(registrations[0],'VariableDeclarator').filter(x=>x.id.name==='api')
  if(objects.length!==1)throw Error('API object changed')
  const literal=text(objects[0].init)
  const shared=[
    ...defs(`HUD_DIY_ASSET_STORE hudDiyNameIndex hudDiyMigrationPromise HUD_DIY_SCHEME hudDiyRefByBlob
      hudDiyBlobByRef hudDiyResolvePending`),
    ...methods(`hudDataUrlBlob hudBlobHash hudDiyAssetStoreBlob hudDiyAssetGet hudPokemonReferenceId hudEnsureLocationIndex hudFindPokemonLocations hudStateRevision
      hudExternalStateChanged pkmHudAuthoritativeAssetMutation pkmStateSnapshot hudDiyCanonicalData
      diySave diyCanonicalizeRuntimeUrls diyNormalizeData diySyncFromStorage hudBuildDiyIndex hudDiyLookup hudDiyAssetCanonicalRef
      hudResolveDiyPokemonInfo hudDiyAssetPersistValue hudDiyAssetResolve hudDiyVisualFingerprint
      hudRefreshDiyVisuals hudMigrateInlineDiyAssets`),
    `let diyStorageRawSeen=null,diyData=diyNormalizeData({}),hudDiyLastVisualFingerprint=''
    const hudDiyAssetDb=()=>Promise.resolve(WIN.imageStore)
    const diyPreloadImages=()=>{},hudScheduleVisualRefresh=()=>{}
    const hudDiagInc=()=>{},hudDiagEvent=()=>{},hudDiagError=(tag,e)=>WIN.errors.push([tag,String(e)])
    diySyncFromStorage(true)`
  ]
  if(original)return [
    ...shared,...methods('hudRefresh hudRefreshFromMvuSilent hudHydrateDiyDomOnly pkmHudRenderCurrent'),
    'var hudManualRefreshBusy=false;const hudResolvePkidbImages=()=>{};',
    'const getPublic=()=>{hudExternalStateChanged();return '+literal+'}'
  ]
  // API-specific state is refreshed from the bound snapshot at the beginning
  // of a call. A15/A34 mutate only that staging copy, not the UI snapshot.
  return [...shared,
    ...defs(`hudLocationIndex hudLocationIndexDirty hudStateRevCounter hudStateFingerprint
      __pkmHudPersistQueue __pkmHudPersistEpoch`),
    ...methods('hudComputeStateFingerprint hudRebuildLocationIndex hudMarkStateDirty'),
    `let ports
    function pkmHudRenderCurrent(){return ports.signal('refresh')}
    function hudHydrateDiyDomOnly(){return ports.signal('hydrate')}
    function hudRefreshFromMvuSilent(){return ports.refresh(true)}
    function hudRefresh(){return ports.refresh(false)}
    function pkmHudPersistStatData(){
      hudMarkStateDirty('public')
      __pkmHudPersistQueue=ports.persist(pkmHudClone(stat_data)).then(ok=>{
        if(ok)hudRebuildLocationIndex()
        return ok
      })
      return __pkmHudPersistQueue
    }
    function getPublic(adapter){
      ports=adapter
      ${methods('hudRecordAssetMutation').join('')}
      const api=${literal}
      api.flushPendingWrites=()=>ports.flush()
      function sync(){
        stat_data=ports.read()
        hudExternalStateChanged()
      }
      sync()
      for(const [key,method] of Object.entries(api)){
        if(typeof method!=='function'||key==='flushPendingWrites')continue
        api[key]=function(...args){
          sync()
          return method(...args)
        }
      }
      return api
    }`
  ]
}

// Pinned v6.1.25. Keep native loaders, removing their legacy view callbacks only.
export function extensions({fn,defs,methods,inside,text,source,body},original){
  function loader(name){
    const root=fn(name)
    if(original)return text(root)
    const remove=[
      ...inside(root,'TryStatement').filter(n=>inside(n.block,'Identifier').some(x=>x.name==='pageOverlay')),
      ...inside(root,'IfStatement').filter(n=>inside(n.test,'Identifier').some(x=>x.name==='curPkm')),
      ...inside(root,'ExpressionStatement').filter(n=>['pkmHudRenderCurrent','refreshRelViews',
        'refreshBagLists','refreshOpenMapPageIfNeeded'].includes(n.expression.callee?.name))
    ].sort((a,b)=>b.start-a.start)
    let result=text(root)
    for(const node of remove)result=result.slice(0,node.start-root.start)+';'+result.slice(node.end-root.start)
    return result
  }
  return [
    ...defs(`PKM_ICON_FORM_MAP pkmCache pkmLoading PKM_PM_VER naturesPromise NATURES_DB evolutionCache evolutionLoading evolutionCbs movesetCache movesetLoading movesetCbs
      PKM_EN_DEX PKM_DEX_EN regionalDexPromise regionalDexCache REGIONAL_DEX spriteMapPromise SPRITE_MAP
      formCryPromise FORM_CRY_MAP t2sPromise T2S_MAP t2sReady MAPS alolaIsland activeMap mapLocationsPromise MAPS_DATA LOC_REGION
      PKM_PORTRAITS PKM_PORTRAITS_LOADING PKM_PORTRAITS_CBS itemAliasPromise ITEM_ALIAS abilityAliasPromise ABI_ALIAS
      moveAliasPromise MOVE_ALIAS itemCatPromise nearbySpecialPromise NEARBY_SPECIAL NEARBY_SPECIAL_NORM badgeRulesPromise
      BADGE_MAP BADGE_DIR phoneCasesPromise PKM_SPRITE_BASE PA_POKE_MIRRORS PKM_POKEOS_S3 PKM_POKEOS_PROXY PKM_POKEOS_W
      slugFixPromise SLUG_FIX_MAP nearbyTypeCache`),
    ...methods(`fetchPokemon pkmDbLookupPrefix pkmRepoFirst nearbyEnSlug normGenderSlug typeTableReady
      formRegionOf regionFromLocation resolveParentMapName normLoc locSegments mapOwnsRegion mapAllSpots spotMatchMeta locNameHit makeIslandHubSpot segMatchesMeta normMegaLetter nearbyNormalizeEntry nearbyNormName nearbyAllText nearbySpecialClass nearbyTypeCacheKeyOf nearbyTypeColor nearbyHexToRgba hudDiyIndexKey normLocParts mapOwnSpots mapHasOwnSpots cnNumNormalize cnNumToInt nearbySpecialIndex nearbySpecialRawGet nearbySlugSpecialClass nearbySpecialNormKey nearbyTruthy nearbyList nearbyCleanType pkmHideNamePrefix
      ensureNatures natureLookup natureEffectText loadEvolution loadMoveset genFileOf genToPkmAll pkmDbLookupAll pkmDexEnFill ensureSpriteMap t2s ensureItemAlias ensureAbilityAlias ensureMoveAlias loadPhoneCases resolveMapImgUrl regionOfLocation findSpot pkmFormParse hudSpriteProviders hudBuildPokemonSpriteUrls ensureSlugFix fixSlug slugCandidates nearbyDiagnostics nearbyCategoryMeta baseName`),
    ...['ensureT2S','ensureBadgeRules','ensureMapLocations','ensureNearbySpecial','ensurePortraits',
      'ensureItemCategories','ensureFormCryMap','ensureRegionalDex'].map(loader),
    `const table=(kind,path,fields)=>new Promise(resolve=>pkmDbLoad(kind,path,fields,resolve))
    const callback=(fn,...args)=>new Promise(resolve=>fn(...args,resolve))
    Object.assign(resources,{
      async catalog(){
        await ensureT2S()
        const tasks={types:ensureTypeData(),items:ensureItemAlias(),abilities:ensureAbilityAlias(),
          moves:ensureMoveAlias(),regional:ensureRegionalDex(),portraits:callback(ensurePortraits),
          categories:ensureItemCategories(),special:ensureNearbySpecial(),badges:ensureBadgeRules(),
          maps:ensureMapLocations(),cries:ensureFormCryMap(),nature:ensureNatures(),sprites:ensureSpriteMap(),
          slugs:ensureSlugFix(),cases:loadPhoneCases(),evolution:callback(loadEvolution),
          dex:table('dex','dex-list.json',['name','en','no']),abil:table('abil','abilities.json',['name','en','id'])}
        const results={}
        for(const name in tasks)results[name]=await tasks[name]
        return results
      },
      generation:async no=>{
        const file=genFileOf(no),key='pkm_'+file
        const store=await table(key,'pokemon/'+file,['en','name','no'])
        if(!store)return null
        return [...new Set(store.data.map(p=>p.no))].map(id=>genToPkmAll(pkmDbLookupAll(key,id),PKM_DEX_EN[id],id))
      },
      profile(stat_data,progress){
        ${methods(`num pkmPartnerTier pkmPartnerBonus pkmStatSum pkmPartnerParse pkmPartnerInfo
          parseBadges badgeCount badgeTotal bagCategories ownedSpecies addSpecies ownedFull addFull seenFormKey
          pkmIconFormKey loadSeen seenKey loadSeenFull seenFullKey recordSeen recordOwnedOnly`).join('\n')}
        if(progress==='seen')recordSeen()
        if(progress==='reset')recordOwnedOnly()
        const badges=parseBadges()
        return {badges,total:badgeTotal(badges),bag:bagCategories(),owned:ownedSpecies(),seen:loadSeen(),
          forms:loadSeenFull(),training:pkmPartnerInfo(stat_data.队伍[1].搭档倾向,{hp:80,atk:80,def:80,spa:80,spd:80,spe:80})}
      },
      pokemon:(name,id)=>callback(fetchPokemon,name,id),
      moveset:(no,form)=>callback(loadMoveset,no,form),
      parse:pkmFormParse,nature:natureLookup,region:regionOfLocation,spot:findSpot,
      category:itemCategoryOf, aura:parseAura
    })`,
  ]
}

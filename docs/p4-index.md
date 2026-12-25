# P4.2 · 函数组索引

按 [分析口径](p4-internals.md) 归并为 874 组。先搜索函数名，再用 F 编号到[逐函数调用表](p4-calls.md)查回调、行列和直接依赖。位置为起始行.列–末行，列从 1 起。分段仅用于阅读。

留＝原体复用候选，接＝适配，拆＝拆分，界＝替换界面，旧＝隔离旧路径。DOM 栏的 本 表示组内命中信号，间 表示只能沿组间调用到达信号，— 表示未检出。每组包括自身及归入的子函数。出边与入边均按不同组计，省略组内自环。

## 启动与宿主

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F0001|立即执行|1.2–10340|接|本|1|F0002 F0060 F1828|0|
|F0002|立即执行|3.10|接|本|1|—|1|
|F0003|pkVerCompare|12.1–29|接|—|2|—|5|
|F0005|pkSha256Text|35.1–40|接|—|4|—|2|
|F0009|pkWithTimeout|41.1–46|接|—|5|—|0|
|F0014|pkDbOpen|47.1–64|接|—|9|—|3|
|F0023|pkSlotRead|65.1–80|接|—|8|F0014|4|
|F0031|pkSlotWrite|81.1–97|接|—|8|F0014|2|
|F0039|pkInstallRecord|98.1–118|接|—|11|F0005 F0014|2|
|F0050|pkRollbackRecord|119.1–121|接|—|3|F0023 F0031|2|
|F0053|pkMarkHealthy|122.1–124|接|—|3|F0023 F0031|1|
|F0056|pkRollbackPending|125.1–127|接|—|3|F0023 F0050|0|
|F0059|pkValidRecord|128.1–133|接|—|1|F0005|1|
|F0060|runPkmHud|134.1–10296|拆|本|1|F0061 F0162 F0088 F0094 F0240 F0247 F0241 F0269 F0264 F0300 F0281 F0321 F0857 F1340 F1460 F1767 F1825|2|
|F0061|createHudScope|138.1–154|接|本|25|F0088|2|
|F0086|hudDiagInc|156.1|接|—|1|—|17|
|F0087|hudDiagEvent|157.1|接|—|1|—|5|
|F0088|hudDiagError|158.1|接|—|1|F0086|42|
|F0089|hudDiagExternal|159.1|接|—|1|F0086|2|
|F0090|hudIsOpaqueError|160.1|接|—|1|—|2|
|F0091|匿名|163.18|接|—|1|—|0|
|F0092|hudNewAbortController|164.1–167|接|—|2|—|2|
|F0094|pkmRepoFirst|171.1|留|—|1|—|29|
|F0095|pkmRepoMirror|172.1|留|—|1|—|10|
|F0096|hudFetch|173.1–193|接|—|10|F0094 F0095 F0092 F0086 F0088|26|

## 缓存及图片

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F0106|hudIsCacheKey|197.1|接|—|1|—|4|
|F0107|hudCacheDb|198.1|接|—|8|—|5|
|F0115|hudCacheEvictIfNeeded|199.1|接|—|2|F0137|1|
|F0117|hudCachePut|200.1|接|—|7|F0115 F0107 F0088|3|
|F0124|hudCacheTouch|201.1|接|—|1|F0117|1|
|F0125|hudCachePutMany|202.1|接|—|12|F0107 F0088|1|
|F0137|hudCacheDeleteKeys|203.1|接|—|11|F0107 F0088|2|
|F0148|hudCacheDeletePrefixes|204.1–207|接|—|14|F0107 F0088|1|
|F0162|hudCacheInit|210.1–236|接|—|15|F0106 F0125 F0088 F0107 F0086 F0137|1|
|F0177|匿名|238.18|接|—|3|—|0|
|F0180|hudDiyAssetDb|242.1|接|—|8|—|2|
|F0188|hudBlobHash|243.1|接|—|4|—|1|
|F0192|hudDataUrlBlob|244.1|接|—|1|—|2|
|F0193|hudDiyAssetStoreBlob|245.1|接|—|7|F0188 F0180|5|
|F0200|hudDiyAssetGet|246.1|接|—|6|F0180|3|
|F0206|hudHydrateDiyDomOnly|247.1–253|接|本|1|F0223 F0088 F0086|9|
|F0207|hudScheduleVisualRefresh|254.1–262|接|间|2|F0206|1|
|F0209|hudDiyAssetResolve|263.1|拆|间|4|F0200 F0207 F0088|6|
|F0213|hudDiyAssetResolveSync|264.1|拆|间|1|F0209|4|
|F0214|hudDiyAssetCanonicalRef|266.1–272|接|—|1|—|2|
|F0215|hudDiyAssetPersistValue|273.1–307|接|—|1|F0214 F0200 F0193 F0192|2|
|F0216|hudDiyAssetToDataUrl|308.1|接|—|5|F0200|1|
|F0221|hudDiyImgAttrs|309.1|界|间|1|F0213 F0736|2|
|F0222|hudDiyImgTag|310.1|界|本|1|F0213 F0736|2|
|F0223|hudResolvePkidbImages|311.1|接|本|3|F0088 F0209|15|
|F0226|匿名|312.18|接|—|4|—|0|

## 状态与身份

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F0230|__pkmHudAssetLocksHandler|1004.33|接|间|1|F0258 F0088|0|
|F0231|__pkmHudAssetStorageHandler|1005.35|接|间|1|F0258 F0088|0|
|F0232|cloneStat|1048.1|接|—|1|—|3|
|F0233|mergeStat|1049.1–1054|接|—|2|F0232|1|
|F0235|loadFromMvu|1055.1–1081|接|本|1|F0233|2|
|F0236|loadFromText|1082.1–1122|接|—|3|F0232|1|
|F0239|loadStatDataLight|1123.1–1135|接|本|1|F0235 F0723 F0236 F0232|2|
|F0240|loadStatData|1136.1–1140|接|间|1|F0235 F0723 F0239|5|
|F0241|hudRebuildLocationIndex|1145.1–1150|接|—|4|F0305 F0249 F0088 F0086|10|
|F0245|hudComputeStateFingerprint|1151.1|接|—|1|—|3|
|F0246|hudMarkStateDirty|1152.1|接|—|1|F0245 F0087|3|
|F0247|hudExternalStateChanged|1153.1–1155|接|—|1|F0245|6|
|F0248|hudEnsureLocationIndex|1156.1|接|—|1|F0241|1|
|F0249|pkmHudClone|1163.1|接|—|1|—|25|
|F0250|pkmHudMvuTarget|1164.1–1188|接|本|1|—|1|
|F0251|pkmHudPersistStatData|1189.1–1213|拆|间|5|F0304 F0087 F0088 F0246 F0249 F0250 F0723 F0241 F1810|11|
|F0256|pkmHudAuthoritativeAssetMutation|1214.1–1239|拆|间|2|F0316 F0305 F0249 F0251 F0246 F0241 F0258 F0318|1|
|F0258|pkmHudRenderCurrent|1240.1–1242|拆|间|1|F1743 F1764 F1369|19|
|F0259|lsGet|1246.1–1253|接|—|2|F0106 F0124 F0249 F0117 F0088|11|
|F0261|lsSet|1254.1–1257|接|—|1|F0106 F0117 F0249 F0088|12|
|F0262|diyNormalizeData|1264.1–1271|留|—|1|—|4|
|F0263|hudDiyIndexKey|1272.1|接|—|1|—|2|
|F0264|hudBuildDiyIndex|1273.1–1278|接|—|4|F0086 F0719 F0263|6|
|F0268|hudDiyLookup|1279.1|接|—|1|F0263 F0719|4|
|F0269|diyLoad|1280.1–1283|接|—|1|F0262 F0088|1|
|F0270|匿名|1287.21|接|间|1|F0290|0|
|F0271|hudLegacyDiySnapshot|1289.1–1295|接|—|1|—|2|
|F0272|__pkmDiyData|1296.22|接|—|1|F0271|0|
|F0273|__pkmDiyData|1297.41|接|—|1|F0271|0|
|F0274|diySyncFromStorage|1301.1–1310|接|间|1|F0262 F0264 F0300 F0088|12|
|F0275|diyCanonicalizeRuntimeUrls|1311.1–1316|接|—|2|—|1|
|F0277|diySave|1317.1–1326|拆|间|1|F0262 F0275 F0264 F0088 F0300 F0278|4|
|F0278|hudScheduleDiyMigration|1327.1–1333|接|间|3|F0290 F0088|1|
|F0281|hudDiyVisualFingerprint|1334.1–1341|接|—|1|—|2|
|F0282|hudRefreshDiyVisuals|1342.1–1355|拆|间|1|F0274 F0281 F0206 F0086 F0264 F0300 F0258 F0088|4|
|F0283|hudScheduleDiyVisualRefresh|1356.1–1363|接|间|2|F0282|2|
|F0285|匿名|1365.51–1370|接|间|3|F0274 F0264 F0300 F0290 F0088 F0283|0|
|F0288|匿名|1371.59–1375|接|间|1|F0206 F0086|0|
|F0289|匿名|1376.35|接|间|1|F0274 F0283|0|
|F0290|hudMigrateInlineDiyAssets|1377.1–1401|拆|间|10|F0300 F0206 F0086 F0088 F0277 F0087 F0193 F0192 F0209 F0215|4|
|F0300|diyPreloadImages|1403.1–1423|接|本|3|F0209|7|
|F0303|diyRefreshTeam|1424.1–1431|界|本|1|F0752 F0757 F0619 F1268 F0223 F1764 F0088|3|
|F0304|hudPhoneIdentityCore|1435.1|接|—|1|—|8|
|F0305|hudPokemonId|1436.1|接|—|1|F0304|6|
|F0306|hudPokemonReferenceId|1437.1|接|—|1|F0304 F0305|1|
|F0307|hudIsCloudStub|1438.1|接|—|1|—|3|
|F0308|hudAssetChatKey|1439.1|接|—|1|—|1|
|F0309|hudAssetLocks|1440.1|接|—|1|F0308|1|
|F0310|hudPokemonLockById|1441.1|接|—|1|F0309|2|
|F0311|hudPokemonLock|1442.1|接|—|1|F0310 F0305|2|
|F0312|hudAssertPokemonMutable|1443.1|拆|间|1|F0304 F1676 F0088 F0307 F0311|8|
|F0313|hudPhoneAssetBridge|1444.1|接|—|1|—|2|
|F0314|hudEnsurePokemonIdentity|1445.1–1451|接|—|1|F0304 F0088 F0305 F0313|6|
|F0315|hudRecordAssetMutation|1452.1–1460|接|—|1|F0314 F0313|4|
|F0316|hudFindPokemonLocations|1461.1|接|—|2|F0248 F0249|3|
|F0318|hudStateRevision|1462.1|接|—|1|F0245|3|
|F0319|hudDiyCanonicalData|1465.1–1472|接|间|1|F0262 F0274 F0249|1|
|F0320|hudResolveDiyPokemonInfo|1473.1–1481|接|间|1|F0274 F0268 F0249|1|

## 公开接口

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F0321|立即执行|1484.2–1546|接|—|1|—|1|
|F0322|getStatData|1488.17|接|—|1|F0249|0|
|F0323|getNearbyDiagnostics|1489.26|接|—|1|F0249 F0820|0|
|F0324|getTeam|1490.13|接|—|1|F0249|0|
|F0325|getBoxes|1491.14|接|—|1|F0249|0|
|F0326|getPokemon|1492.16|接|—|1|F0316 F0249|0|
|F0327|findPokemonLocations|1493.26|接|—|1|F0316|0|
|F0328|getPokemonLock|1494.20|接|—|1|F0310 F0249|0|
|F0329|isCloudStub|1495.17|接|—|1|F0307|0|
|F0330|ensurePokemonIdentity|1496.27|接|—|1|F0314|0|
|F0331|getPokemonIdentity|1497.24|接|—|1|F0304 F0249 F0305|0|
|F0332|getPokemonReferenceId|1498.27|接|—|1|F0306|0|
|F0333|getPokemonIdentityDiagnostics|1499.35|接|—|1|F0304|0|
|F0334|scanLegacyPokemonIdentity|1500.31|接|—|1|F0304|0|
|F0335|recordAssetMutation|1501.25|接|—|1|F0315|0|
|F0336|applyAssetMutation|1502.24|接|间|1|F0256|0|
|F0337|getStateRevision|1503.22|接|—|1|F0318|0|
|F0338|getDiyData|1504.16|接|间|1|F0249 F0274|0|
|F0339|getDiyDataCanonical|1505.25|接|间|1|F0249 F0319|0|
|F0340|getDiyPokemonInfo|1506.23|接|间|1|F0249 F0320|0|
|F0341|canonicalizeImageRef|1507.26|接|—|1|F0214|0|
|F0342|persistImageValue|1508.23|接|—|1|F0215|0|
|F0343|resolveImageRef|1509.21|接|间|1|F0209|0|
|F0344|refreshDiyAssets|1510.22|接|间|3|F0290 F0282|0|
|F0347|hydrateDiyDomOnly|1511.23|接|间|1|F0206|0|
|F0348|getSpriteProviders|1512.24|接|—|1|F0249 F0652|0|
|F0349|buildPokemonSpriteUrls|1513.28|接|—|2|F0653 F0249|0|
|F0351|reloadDiy|1514.15|接|间|1|F0274 F0282|0|
|F0352|installDiyBundle|1515.22–1524|接|间|3|F0274 F0264 F0300 F0282 F0249|0|
|F0355|persist|1525.13|接|间|1|F0251|0|
|F0356|flushPendingWrites|1526.24|接|—|2|—|0|
|F0358|refreshView|1527.17|接|间|1|F0258|0|
|F0359|refreshFromMvuSilent|1528.26|接|间|1|F1722|0|
|F0360|refreshFromMvu|1529.20|接|间|1|F1723|0|
|F0361|setTeamSlot|1530.17–1542|接|间|2|F0312 F0314 F0311 F0307 F0249 F0251 F0246 F0241 F0258|0|

## DIY 与世界书

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F0363|diyGet|1548.1|接|—|1|—|11|
|F0364|diyHas|1549.1–1553|接|—|1|F0268 F0719|3|
|F0365|diyLabel|1554.1|旧|—|1|—|8|
|F0366|diyVal|1555.1|旧|本|1|—|9|
|F0367|diyInput|1556.1|旧|本|1|F0736|2|
|F0368|diyArea|1557.1|旧|本|1|F0736|1|
|F0369|diyStatInput|1558.1|旧|本|1|F0736|1|
|F0370|diyStatsText|1559.1–1563|旧|—|1|—|4|
|F0371|diyVisionDefaults|1565.1|旧|—|1|—|2|
|F0372|diyVisionDefaultBase|1567.1–1571|旧|—|1|—|3|
|F0373|diyVisionDefaultPrompt|1572.1–1574|旧|—|1|—|2|
|F0374|diyVisionCfg|1575.1–1586|旧|—|2|F0371 F0372|6|
|F0376|diyVisionSave|1587.1–1592|旧|—|1|F0371 F0088|3|
|F0377|diyVisionSet|1593.1|旧|—|1|F0374 F0376|2|
|F0378|diyVisionProviderChange|1595.1–1607|旧|本|1|F0374 F0376 F0372 F0397|1|
|F0379|diyVisionBtnHTML|1608.1–1610|旧|本|1|—|1|
|F0380|openVisionSettings|1611.1–1658|旧|本|10|F1018 F0374 F0736 F0372 F0378 F0377 F0391 F0396|1|
|F0390|diyVisionSaveFromModal|1659.1–1680|旧|本|1|F0374 F0376 F1018|1|
|F0391|diyVisionPickModels|1681.1–1709|旧|本|3|F0374 F0397 F0394 F0399 F0398|1|
|F0394|diyVisionRenderModelsPanel|1710.1–1718|旧|本|2|F0736|1|
|F0396|diyVisionPickSelect|1719.1–1725|旧|本|1|F0377 F0397|1|
|F0397|diyVisionModelsMsg|1726.1–1729|旧|本|1|—|3|
|F0398|diyVisionModelsURL|1730.1–1734|旧|—|1|—|1|
|F0399|diyVisionFetchModels|1735.1–1737|旧|—|2|F0432 F0401|1|
|F0401|diyVisionParseModels|1738.1–1747|旧|—|1|—|1|
|F0402|diyEvoEnsureDescShown|1748.1–1756|旧|本|1|F0550 F0551|1|
|F0403|diyEvoUpload|1757.1–1761|旧|本|1|—|1|
|F0404|diyEvoFileChange|1762.1–1769|旧|本|3|F0563 F0193 F1676 F0088|1|
|F0407|diyItemUpload|1770.1|旧|本|1|—|1|
|F0408|diyItemFileChange|1771.1–1777|旧|本|3|F0563 F0193 F1676 F0088|1|
|F0411|diyEvoVision|1778.1–1783|旧|间|1|F0366 F0563 F0412|1|
|F0412|openVisionPrompt|1784.1–1799|旧|本|2|F1018 F0221 F0736 F0373 F0223 F0414|1|
|F0414|diyVisionRunFromPrompt|1800.1–1818|旧|本|3|F0366 F0417 F0402|1|
|F0417|diyVisionRecognize|1819.1–1826|旧|—|3|F0374 F0373 F0216 F0420|1|
|F0420|diyVisionRecognizeResolved|1827.1–1830|旧|—|1|F0422 F0429 F0421|1|
|F0421|diyVisionOpenAI|1831.1–1835|旧|—|1|F0438|1|
|F0422|diyVisionGemini|1836.1–1854|旧|—|7|F0096 F0438|1|
|F0429|diyVisionClaude|1855.1–1866|旧|—|1|F0438|1|
|F0430|diyVisionProxyBase|1867.1–1871|旧|—|1|—|1|
|F0431|diyVisionCancel|1873.1|旧|—|1|—|2|
|F0432|diyVisionDoFetch|1874.1–1880|旧|—|6|F0431 F0430 F0092 F0096|2|
|F0438|diyVisionFetch|1881.1–1887|旧|—|2|F0432 F0440|3|
|F0440|diyVisionExtract|1888.1–1898|旧|—|1|—|1|
|F0441|diyTypeSelectHTML|1902.1–1905|旧|本|2|—|1|
|F0443|diyTypesHTML|1906.1–1910|旧|间|1|F0441|1|
|F0444|diyAddType|1911.1–1918|旧|本|1|F0443|1|
|F0445|fetchAbiList|1920.1–1939|旧|—|2|F0259 F1034 F0261|4|
|F0447|diyAbilityWrapHTML|1941.1–1953|旧|本|3|F0736|2|
|F0450|diyAbilityHTML|1954.1–1956|旧|本|1|F0447|0|
|F0451|diyFilterAbility|1957.1–1968|旧|本|1|—|1|
|F0452|diyLoadAbiOptions|1969.1–1978|旧|本|3|F0445 F0736|1|
|F0455|tryParentLorebooks|1985.1–1997|旧|—|3|—|1|
|F0458|fetchLorebookList|1998.1–2028|旧|本|6|F0455|1|
|F0464|getCsrfToken|2029.1–2034|接|—|4|F0096|1|
|F0468|getLorebookData|2035.1–2062|旧|间|2|F0563|0|
|F0470|saveLorebookData|2063.1–2069|旧|—|1|—|0|
|F0471|diyLoreText|2070.1–2093|旧|—|1|F0538 F0370 F0515|2|
|F0472|diyLorebookValue|2094.1–2102|拆|本|1|—|7|
|F0473|diySetLoreMode|2103.1–2115|旧|本|1|—|1|
|F0474|diyFillLorebookOptions|2116.1–2130|旧|本|3|F0458 F0736|1|
|F0477|diyLorebookHTML|2131.1–2140|旧|本|1|F0736|1|
|F0478|diyLoreCreateCmd|2141.1–2147|旧|—|1|F0471 F0365|1|
|F0479|diyWriteLorebook|2148.1–2170|旧|间|1|F0363 F0564 F0472 F0563 F0471 F0365 F1372 F0478|2|
|F0480|diyDisableLorebook|2171.1–2180|旧|间|1|F0472 F0365 F1372|1|

## 随机模式

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F0481|randomModeContent|2188.1–2191|接|—|1|—|3|
|F0482|randomModeSaveContent|2192.1|接|—|1|—|3|
|F0483|randomModeSetOn|2193.1–2196|接|—|1|—|2|
|F0484|randomModeSyncUI|2197.1–2204|界|本|1|—|3|
|F0485|randomModeBook|2205.1–2208|拆|间|1|F0472|3|
|F0486|randomModeTitleEsc|2209.1–2211|接|—|1|—|3|
|F0487|randomModeMatchingUids|2212.1–2240|接|—|3|—|2|
|F0490|randomModeDisableCmd|2241.1–2243|接|—|2|—|2|
|F0492|randomModeMsg|2244.1–2248|界|本|1|F1676|3|
|F0493|randomModeOn|2249.1–2262|拆|间|1|F0485 F0484 F0492 F0481 F0486 F0487 F0490 F1372 F0483 F0472|1|
|F0494|randomModeOff|2263.1–2273|拆|间|1|F0485 F0484 F0492 F0486 F0487 F0490 F1372 F0483 F0472|1|
|F0495|randomModePushContent|2274.1–2282|拆|间|1|F0485 F0492 F0486 F1372|2|
|F0496|randomModeApply|2283.1–2288|拆|本|1|F0481 F0482 F0495 F0472|1|
|F0497|randomModeRestore|2289.1–2294|拆|本|1|F0482 F0495 F0472|1|
|F0498|randomModeHTML|2295.1–2306|界|本|1|F0736 F0481|1|
|F0499|entertainmentModeHTML|2307.1–2311|界|本|1|—|1|
|F0500|openEntertainmentMode|2312.1–2317|界|本|1|F1018 F0498 F1383|1|

## 旧编辑器与分享

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F0501|diyFormHTML|2318.1–2333|旧|本|1|F0555 F0367 F0368 F0556|6|
|F0502|diyEncode|2334.1–2336|旧|—|1|—|1|
|F0503|diyDecode|2337.1–2339|旧|—|1|—|1|
|F0504|diyCopyText|2340.1–2346|接|间|3|F0580|2|
|F0507|diyShare|2347.1–2371|旧|本|3|F0363 F0563 F0502 F0365 F1018 F0736|1|
|F0510|diyImportHTML|2372.1–2374|旧|本|1|—|1|
|F0511|diyImport|2375.1–2415|旧|本|4|F0366 F0563 F0503 F0277 F0501 F0557 F0479 F0303|1|
|F0515|diyChainText|2416.1–2427|旧|—|2|F0370|2|
|F0517|diyEvoTypesHTML|2428.1–2436|旧|本|2|—|2|
|F0519|diyEvoAddType|2437.1–2446|旧|本|1|F0517|1|
|F0520|diyEvoAbiWrapHTML|2447.1–2460|旧|本|3|F0736|2|
|F0523|diyEvoAbiHTML|2461.1–2465|旧|本|1|F0520|1|
|F0524|diyStageFallbackLabel|2466.1|旧|—|1|—|4|
|F0525|diyMoveSelOpts|2467.1–2472|旧|本|1|F0736|1|
|F0526|diyMoveFormOptions|2473.1–2479|旧|本|1|F0736 F0524|1|
|F0527|diyMoveFormLabelOptions|2480.1–2488|旧|本|1|F0366 F0524 F0736|1|
|F0528|diyMoveRowHTML|2489.1–2496|旧|本|1|F0526 F0736 F0525|1|
|F0529|diyMovesHTML|2497.1–2502|旧|本|1|F0528|3|
|F0530|diyMoveCapture|2503.1–2508|旧|间|1|F0366|3|
|F0531|diyMoveAdd|2509.1–2515|旧|本|1|F0530 F0529 F0533|1|
|F0532|diyMoveDel|2516.1–2523|旧|本|1|F0530 F0529 F0533|1|
|F0533|diyMoveFormRefresh|2524.1–2531|旧|本|1|F0527|5|
|F0534|diyMoveFormLabel|2532.1–2535|旧|—|1|F0524|1|
|F0535|diyMoveText|2536.1–2541|旧|—|1|—|0|
|F0536|diyMovesText|2542.1–2545|旧|—|1|—|1|
|F0537|diyMoveTextLore|2546.1–2551|旧|—|1|—|0|
|F0538|diyMovesTextLore|2552.1–2555|旧|—|1|—|2|
|F0539|diyPkmItemHTML|2556.1–2561|旧|本|1|F0736|1|
|F0540|diyEvoFilterAbility|2562.1–2573|旧|本|1|—|1|
|F0541|diyEvoLoadAbiOptions|2574.1–2583|旧|本|3|F0445 F0736|1|
|F0544|diyEvoLoadAbi|2584.1–2594|旧|本|3|F0445 F0736|2|
|F0547|diyEvoBranchesHTML|2595.1–2604|旧|本|1|—|3|
|F0548|diyEvoAddBranch|2605.1–2611|旧|本|1|F0547|1|
|F0549|diyEvoDelBranch|2612.1–2624|旧|本|1|F0366 F0547|1|
|F0550|diyEvoDescHTML|2625.1–2630|旧|本|1|F0736|3|
|F0551|diyEvoDescAutosize|2631.1–2637|旧|本|1|—|4|
|F0552|diyEvoToggleDesc|2638.1–2649|旧|本|1|F0550 F0551|1|
|F0553|diyEvoSyncNext|2650.1–2656|旧|本|1|—|3|
|F0554|diyEvoAddPage|2657.1–2684|旧|本|1|F0366 F0530 F0556 F0555 F0551 F0553 F0533 F0544|1|
|F0555|diyBtnsHTML|2685.1–2687|旧|本|1|—|3|
|F0556|diyPkmFormHTML|2688.1–2713|旧|本|1|F0367 F0517 F0523 F0369 F0550 F0547 F0529 F0539|3|
|F0557|diyListHTML|2714.1–2721|旧|本|2|F0365 F0736|5|
|F0559|diyHTML|2722.1–2727|旧|本|2|F0477 F0379 F0755 F0501 F0557 F0510 F0365|1|
|F0561|diyBuildObj|2728.1–2770|旧|间|1|F0366 F0534|1|
|F0562|diyAdd|2771.1–2794|旧|本|1|F0366 F0563 F0561 F0277 F0501 F0557 F0479 F0303|1|
|F0563|diyMsg|2795.1–2798|旧|本|1|F0736|9|
|F0564|diyDoneMsg|2799.1–2802|旧|本|1|—|1|
|F0565|diyView|2803.1–2832|旧|本|4|F0363 F0756 F0736 F0221 F0536 F0370 F0223 F1293|1|
|F0569|diyEvoSetAbiAfterLoad|2833.1–2841|旧|本|3|F0445 F0736|1|
|F0572|diyEdit|2842.1–2907|旧|本|4|F0363 F0563 F0556 F0555 F0569 F0553 F0533 F0501 F1764 F0524|1|
|F0576|diyCopy|2908.1–2936|旧|本|4|F0363 F0538 F0370 F0515 F0580|1|
|F0580|diyCopyFallback|2937.1–2941|拆|本|1|—|2|
|F0581|diyDelStart|2942.1–2945|旧|间|1|F0582|1|
|F0582|diyConfirmModal|2946.1–2949|旧|本|1|F0365 F0736|2|
|F0583|diyDelConfirm|2950.1–2964|旧|本|1|F0277 F0480 F0557 F0303 F0582|1|
|F0584|diyClearStart|2965.1–2968|旧|间|1|F0585|1|
|F0585|diyClearConfirmModal|2969.1–2972|旧|本|1|F0365|2|
|F0586|diyClearConfirm|2973.1–2983|旧|本|1|F0501 F0585|1|

## 道具图和精灵图

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F0587|toHalfWidth|2990.1|留|—|2|—|1|
|F0589|normItemName|2991.1|留|—|1|F0587|4|
|F0590|normNameKey|2994.1|留|—|1|—|3|
|F0591|serebiiItemSlug|2995.1|留|—|1|—|5|
|F0592|serebiiItemSlugAlt|2996.1|留|—|1|—|2|
|F0593|serebiiItemUrl|2997.1|留|—|1|F0591 F0094|2|
|F0594|itemSlugOf|2998.1–3003|留|—|1|F0595 F0591|1|
|F0595|itemIconName|3004.1–3007|留|—|1|F0598|4|
|F0596|itemImgOf|3020.1–3034|留|—|2|F0589|5|
|F0598|normSlug|3035.1|留|—|1|—|6|
|F0599|psItemUrl|3036.1–3041|留|—|1|F0094 F0591|2|
|F0600|itemImgErr|3042.1–3048|界|本|1|F0095|0|
|F0601|pkmEnName|3052.1|留|—|1|F0719|0|
|F0602|spriteCacheKey|3056.1|留|—|1|F0637|2|
|F0603|cachedSpriteCss|3057.1–3066|接|—|1|F0602 F0259|2|
|F0604|setCachedSprite|3067.1–3073|接|—|1|F0602 F0261|1|
|F0605|cachedIconCss|3076.1–3082|接|—|1|F0259|1|
|F0606|setCachedIcon|3083.1–3089|接|—|1|F0261|1|
|F0607|pkImgSmart|3090.1–3108|界|间|1|F0609 F0213 F0364 F0605 F0603|1|
|F0608|pkImgHTML|3110.1–3126|界|本|1|F0607 F0736|5|
|F0609|diyPokemonImageRef|3127.1–3133|接|间|1|F0274 F0268|2|
|F0610|diyPokemonSprite|3134.1–3138|接|间|1|F0609 F0213|0|
|F0611|pkmDexAvailable|3139.1–3153|接|间|2|F0716 F0274 F0364 F1034 F0637 F1039 F1040|1|
|F0613|pkmDexBtnResolve|3154.1–3167|界|本|3|F0611|1|
|F0616|fetchPkmSlug|3168.1–3191|接|—|3|F0637 F0261 F0259 F1034 F1039 F1040|1|
|F0619|resolvePkmImgs|3192.1–3208|拆|本|3|F0613 F0651 F0364 F0603 F0616 F0669|8|
|F0622|ensureSlugFix|3211.1–3223|接|—|4|F0096|3|
|F0626|fixSlug|3224.1|留|—|1|—|6|
|F0627|normMegaLetter|3225.1|留|—|2|—|7|
|F0629|normGenderSlug|3227.1–3232|留|—|1|—|6|
|F0630|slugCandidates|3233.1–3250|留|—|1|F0627|3|
|F0631|pkmDefaultFormBase|3251.1–3256|留|—|1|—|3|
|F0632|ensureSpriteMap|3259.1–3271|接|—|4|F0096|2|
|F0636|spriteMapBase|3272.1–3277|留|—|1|F0631|4|
|F0637|pkmFormParse|3290.111–3333|留|—|2|F0719|11|
|F0639|pkmFormHintIdx|3336.1–3369|留|—|2|F0637 F0598|4|
|F0641|resolvePkmIconRepo|3371.19–3409|接|本|10|F0632 F0622 F0629 F0627 F0626 F0636 F0630 F0606 F0094 F0659 F0095 F0656|1|
|F0651|resolvePkmIcon|3410.1–3412|接|间|1|F0641|1|
|F0652|hudSpriteProviders|3412.2–3431|接|—|1|—|2|
|F0653|hudBuildPokemonSpriteUrls|3432.1–3452|接|—|3|F0622 F0626 F0598 F0630 F0652|1|
|F0656|noRefImg|3453.1|接|本|1|—|2|
|F0657|pkmRepoFormSuf|3455.1–3459|留|—|2|—|2|
|F0659|pkmRepoUrl|3460.1–3462|留|—|1|—|6|
|F0660|pkmSrcSlugs|3463.1–3466|留|—|1|F0630|1|
|F0661|resolvePkmBgRepo|3467.1–3508|接|本|8|F0632 F0622 F0637 F0657 F0629 F0627 F0626 F0631 F0636 F0660 F0604 F0094 F0659 F0095 F0656|1|
|F0669|resolvePkmBg|3508.2–3510|接|间|1|F0661|1|

## 徽章、队伍与训练家

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F0670|ensureBadgeRules|3515.1|接|间|4|F0096 F0258|1|
|F0674|badgeMinH|3518.1|界|本|2|F0689 F0684|1|
|F0676|cityKey|3519.1|留|—|1|—|2|
|F0677|badgeCands|3520.1|留|—|2|F0676|1|
|F0679|badgeUrl|3521.1|留|—|1|F0094|2|
|F0680|badgeImgErr|3522.1–3528|界|本|1|F0095|0|
|F0681|parseBadges|3531.1|接|—|3|—|3|
|F0684|badgeGot|3532.1|留|—|1|F0677 F0676|3|
|F0685|badgeCount|3533.1|留|—|1|—|3|
|F0686|badgeTotal|3534.1|留|—|2|F0685|0|
|F0688|pickRegion|3535.1|接|—|1|—|3|
|F0689|badgeImg|3536.1|界|本|1|F0679 F0736|3|
|F0690|badgeRowHTML|3537.1|界|本|1|F0681 F0688 F0689 F0684 F0736 F0685|1|
|F0691|parseAura|3538.1|留|—|2|—|3|
|F0693|auraActiveSlot|3539.1|留|—|1|—|1|
|F0694|auraNonEmptyCount|3540.1|留|—|2|—|1|
|F0696|auraRebuild|3541.1|留|—|1|—|1|
|F0697|btHasText|3542.1|留|—|1|—|4|
|F0698|btSideHasContent|3543.1–3554|留|—|2|—|1|
|F0700|inBattle|3555.1|接|—|1|F0697 F0698|3|
|F0701|auraRowHTML|3556.1|界|本|1|F0691 F0694 F0693 F0700 F0736|1|
|F0702|auraPickerHTML|3557.1|界|本|2|F0691 F0736|1|
|F0704|openAuraPicker|3558.1|界|本|1|F0700 F1676 F1018 F0702|1|
|F0705|setActiveAura|3559.1|拆|本|3|F0700 F1676 F0691 F1018 F0696 F0251 F0258|1|
|F0708|milestoneHTML|3560.1–3571|界|本|4|F0755 F0736|1|
|F0712|badgePageHTML|3572.1|界|本|4|F0681 F0688 F0674 F0754 F0736 F0685 F0689 F0684|2|
|F0716|pkmHideNamePrefix|3573.1|留|—|1|—|10|
|F0717|partnerTrendIcon|3575.1|界|本|1|F0094 F0736|0|
|F0718|partnerIcon|3576.1|界|本|1|F0094|2|
|F0719|baseName|3577.1|留|—|2|—|8|
|F0721|addSpecies|3578.1|留|—|1|F0719|2|
|F0722|ownedSpecies|3579.1|接|—|1|F0721|3|
|F0723|chatKey|3580.1|接|—|1|—|5|
|F0724|seenKey|3581.1|接|—|1|F0723|3|
|F0725|loadSeen|3582.1|接|—|1|F0724|2|
|F0726|seenFullKey|3583.1|接|—|1|F0723|3|
|F0727|loadSeenFull|3584.1|接|—|1|F0726|2|
|F0728|addFull|3585.1–3597|留|—|1|F1183 F0732 F0733 F0719|2|
|F0729|ownedFull|3598.1–3604|接|—|1|F0728|2|
|F0730|recordSeen|3605.1–3615|接|—|1|F0725 F0727 F0722 F0729 F0721 F0728 F0724 F0726|5|
|F0731|hitSpecies|3616.1|留|—|1|—|2|
|F0732|seenFormKey|3617.1|留|—|1|F0637|2|
|F0733|pkmIconFormKey|3620.1–3635|留|—|1|—|1|
|F0734|formSeen|3636.1–3654|留|—|1|F0732|1|
|F0735|num|3655.1|留|—|1|—|19|
|F0736|esc|3656.1|留|—|1|—|129|
|F0737|parseHP|3657.1|留|—|1|F0735|2|
|F0738|genderOf|3658.1|留|—|1|—|2|
|F0739|btNameHTML|3659.1|界|间|1|F0740 F0736 F0716 F0741|1|
|F0740|btTeraParse|3659.247|留|—|1|F0988 F1291|4|
|F0741|teraTagHTML|3659.632|界|本|1|F1291 F0736 F0094 F1289|4|
|F0742|statusTag|3659.951|界|本|1|F0740 F0741 F0736|3|
|F0743|battleStatusFor|3660.1–3688|接|—|1|F0716|1|
|F0744|relFavOf|3689.1–3710|接|—|1|F1183 F0735|1|
|F0745|companionRowsHTML|3711.1–3727|界|本|6|F0744 F0736|1|
|F0751|cardFromPkm|3728.1|接|—|1|F0737 F0735 F0793 F0743|2|
|F0752|buildCards|3729.1|接|—|1|F0751|4|
|F0753|cardHTML|3733.1–3755|界|本|1|F0738 F0742 F0737 F0608 F0363 F0596 F0222 F0736 F0716 F0094 F1335 F0718|0|
|F0754|frame|3756.1|界|本|1|—|8|
|F0755|frameP|3756.164|界|本|1|—|5|
|F0756|infoRow|3757.1|界|本|1|—|3|
|F0757|teamHTML|3759.1|界|本|1|F0752|3|
|F0758|trainerHTML|3760.1|界|本|1|F0735 F0756 F0736 F0690 F0701 F1718|3|
|F0759|tripStripHTML|3761.1–3769|界|本|1|F0736|1|
|F0760|unitStripHTML|3770.1–3781|界|本|1|F0736|2|
|F0761|envStripHTML|3782.1|界|本|1|F0736 F0759|2|
|F0762|nearbyLookup|3784.1|留|—|2|—|0|
|F0764|typeTableReady|3788.1|留|—|1|—|2|
|F0765|nearbyCleanType|3789.1–3800|留|—|2|F1183 F0764|1|

## 附近和背包

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F0767|nearbyTypeChipsHTML|3801.1–3803|界|间|1|F1293|1|
|F0768|nearbyTypeBarHTML|3804.1–3808|界|本|1|F1293 F0736|2|
|F0769|nearbyTypeCacheKeyOf|3809.1–3815|留|—|1|F0770|2|
|F0770|nearbyEnSlug|3816.1–3822|留|—|1|—|3|
|F0771|nearbyPickForm|3823.1–3864|留|—|1|F1183|1|
|F0772|nearbyFetchTypes|3865.1–3912|接|—|7|F0769 F0259 F0764 F0261 F1100 F0771 F0765 F1034 F0770 F1039|1|
|F0779|resolveNearbyTypes|3913.1–3935|拆|本|3|F0772 F0767 F0804 F0805|5|
|F0782|nearbySpecialNormKey|3939.1|留|—|1|—|3|
|F0783|nearbySpecialRawGet|3940.1|留|—|1|—|2|
|F0784|nearbySpecialIndex|3941.1|接|—|1|F0782|2|
|F0785|nearbySlugSpecialClass|3943.1–3955|接|—|1|F0784 F0783 F0782|1|
|F0786|nearbySpecialClass|3956.1–3974|接|—|3|F1183 F0770 F0629 F0627 F0784 F0783 F0782 F0785 F0803|1|
|F0789|ensureNearbySpecial|3975.1|拆|本|4|F0096 F0258 F0827 F0847|1|
|F0793|nearbyTruthy|3976.1|留|—|1|—|2|
|F0794|nearbyList|3977.1|留|—|4|—|1|
|F0798|nearbyNormalizeEntry|3978.1|留|—|5|F0794 F0793|2|
|F0803|nearbyNormName|3979.1|留|—|1|F0719|2|
|F0804|nearbyTypeColor|3980.1|留|—|1|—|2|
|F0805|nearbyHexToRgba|3981.1|留|—|1|—|2|
|F0806|nearbyAllText|3982.1|留|—|1|F0798|1|
|F0807|nearbyCategoryMeta|3983.1|接|—|1|F0798 F0803 F0806 F0786 F0769 F0804 F0805|5|
|F0808|nearbyCardPriority|3984.1|接|—|1|F0807|1|
|F0809|nearbySortedKeys|3985.1|接|—|4|F0808|2|
|F0813|nearbyMarkHTML|3986.1|界|本|1|F0736|0|
|F0814|nearbyPillHTML|3987.1|界|本|1|F0736|1|
|F0815|nearbyNameIconsHTML|3988.1|界|本|1|F0094|2|
|F0816|nearbyPillsHTML|3989.1|界|间|1|F0814|2|
|F0817|nearbyCellClasses|3990.1|界|—|1|—|2|
|F0818|nearbyCellStyle|3991.1|界|—|1|—|2|
|F0819|nearbyCardHTML|3992.1|界|本|1|F0807 F0608 F0736 F0817 F0735 F0716 F0818 F0815 F0816 F0768|2|
|F0820|nearbyDiagnostics|3993.1|接|—|2|F0807|1|
|F0822|nearbyHTML|3994.1|界|本|3|F0809 F0754 F0819 F0807|3|
|F0825|nearbyPageHTML|3995.1|界|本|2|F0809 F0819|1|
|F0827|openNearbyPage|3996.1|界|本|1|F1672 F0825 F1575 F0619 F0779 F0223|2|
|F0828|匿名|4008.31|留|—|1|—|0|
|F0829|ensureItemCategories|4011.1|拆|间|4|F0096 F0836|1|
|F0833|bagCatIconURL|4012.1|留|—|1|F0094|2|
|F0834|bagCatIcon|4013.1|界|本|1|F0736 F0833|2|
|F0835|itemCategoryOf|4014.1|留|—|1|F0589|5|
|F0836|refreshBagLists|4015.1|界|本|1|F0841 F1268|1|
|F0837|bagCategories|4016.1|接|—|4|F0835|3|
|F0841|bagItemsHTML|4020.1–4021|界|本|3|F0837 F1214 F0736 F0599 F0595 F1245 F0596|9|
|F0844|bagHTML|4022.1|界|本|2|F0837 F0754 F0841 F0736 F0834|2|

## 地图

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F0846|resolveMapImgUrl|4027.1|接|—|1|F0094|1|
|F0847|refreshOpenMapPageIfNeeded|4028.1|界|本|2|F0882 F0892 F1575 F1762|3|
|F0849|ensureMapLocations|4029.1|拆|间|6|F0096 F0249 F0258 F0847 F0846|1|
|F0855|mapImgSrc|4032.1|接|—|1|—|2|
|F0856|mapImgErr|4033.1|界|本|1|F0095|0|
|F0857|立即执行|4035.2–4043|旧|—|3|F0086|1|
|F0860|saveMapFilter|4049.1|接|—|1|—|1|
|F0861|updateMapLabels|4054.1–4074|界|本|1|—|2|
|F0862|mapHasOwnSpots|4075.1–4078|留|—|1|—|1|
|F0863|mapOwnSpots|4079.1–4095|留|—|1|—|2|
|F0864|mapAllSpots|4096.1–4116|留|—|1|F0863|2|
|F0865|cnNumToInt|4118.1–4135|留|—|1|—|1|
|F0866|cnNumNormalize|4136.1–4139|留|—|2|F0865|1|
|F0868|normLoc|4140.1|留|—|1|F0866 F1183|8|
|F0869|normLocParts|4141.1–4149|留|—|1|F0868|1|
|F0870|spotMatchMeta|4150.1–4175|留|—|1|F0869|3|
|F0871|locSegments|4176.1–4187|留|—|1|F0868|2|
|F0872|segMatchesMeta|4188.1–4202|留|—|1|—|1|
|F0873|mapOwnsRegion|4203.1–4217|留|—|1|F0868 F0870|3|
|F0874|locNameHit|4219.1–4231|留|—|1|—|2|
|F0875|makeIslandHubSpot|4232.1–4234|留|—|1|—|1|
|F0876|findSpot|4235.1–4351|留|—|4|F0868 F0864 F0875 F0874 F0871 F0872 F0870|1|
|F0880|resolveParentMapName|4352.1–4359|留|—|2|F0873|1|
|F0882|regionOfLocation|4360.1–4446|留|—|1|F1076 F0880 F0868 F0871 F0873 F0864 F0870 F0874|3|
|F0883|mapSpotLabelsHTML|4447.1–4452|界|本|2|F0868 F0736|1|
|F0885|mapControlsHTML|4453.1–4462|界|本|1|—|1|
|F0886|mapToolbarHTML|4463.1–4465|界|本|1|—|1|
|F0887|mapManualControlsHTML|4466.1–4480|界|本|1|—|1|
|F0888|mapViewerFrameHTML|4481.1–4483|界|本|1|F0887|2|
|F0889|mapIslandLabelsHTML|4484.1–4495|界|本|2|F0736|1|
|F0891|mapWrapHTML|4496.1–4516|界|本|1|F0863 F0868 F0883 F0736 F0855 F0888|1|
|F0892|mapHTML|4517.1–4587|界|本|4|F0882 F0873 F0876 F0736 F0886 F0885 F0891 F0862 F0889 F0888 F0855 F0868|3|
|F0896|bindMapViewer|4588.1–4734|拆|本|26|F0861 F1760 F1762|1|

## 关系、世界与战场

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F0922|foldHTML|4737.57|界|本|1|—|1|
|F0923|bagPlainHTML|4737.328|界|本|2|F0837 F0841 F0736 F0834|0|
|F0925|relPlainHTML|4737.682|界|本|2|F0735 F0951 F0736|0|
|F0927|quickHTML|4738.1|界|本|2|F0094 F1388 F0736|2|
|F0929|homeFoldHTML|4738.763|界|本|1|F0922 F0094|4|
|F0930|boxHTML|4738.1147|界|本|5|F0754 F0736 F0608 F0716|2|
|F0935|tasksHTML|4740.1|界|本|1|F0697 F0736 F0755|2|
|F0936|worldHTML|4741.1|界|本|2|F0697 F0736|2|
|F0938|relHTML|4742.1|界|本|2|F0754 F0735 F0951 F0736|2|
|F0940|relPortraitUrl|4743.1|留|—|1|F0947 F0094|1|
|F0941|showRelPortrait|4744.1|界|本|1|F0947 F1018 F0949 F0222 F0736 F0940 F0095 F0223|2|
|F0942|ensurePortraits|4746.1–4766|拆|间|5|F0096 F0952 F1183|1|
|F0947|relNormName|4767.1–4771|留|—|1|F1183|7|
|F0948|relUserMap|4772.1–4774|接|—|1|—|2|
|F0949|relUserPortrait|4775.1–4779|接|—|1|F0947 F0948|4|
|F0950|relSetUserPortrait|4780.1–4786|接|—|1|F0947 F0948|3|
|F0951|relHasPortrait|4787.1–4791|接|—|1|F0949 F0947|3|
|F0952|refreshRelViews|4792.1–4795|界|本|1|F0929 F1268 F0223 F0938|4|
|F0953|relSettingsUpload|4796.1–4807|界|本|2|F0955|1|
|F0955|relSettingsFileChange|4808.1–4820|拆|本|3|F1676 F0193 F0950 F0960 F0952 F0088|1|
|F0958|relSettingsUrl|4821.1–4830|拆|间|1|F0949 F0950 F0960 F0952|1|
|F0959|relSettingsClear|4831.1–4836|拆|间|1|F0950 F1676 F0960 F0952|1|
|F0960|openRelSettings|4837.1–4850|界|本|2|F1676 F1018 F0949 F0947 F0736|4|
|F0962|deleteRel|4851.1–4861|拆|本|2|F1676 F1571 F1743 F1764 F1673|1|
|F0964|deleteRelAsk|4862.1–4864|拆|间|2|F1677 F0962|1|
|F0966|openRelDelete|4865.1–4875|界|本|2|F1676 F1018 F0736|1|
|F0968|rivalsHTML|4876.1|界|本|2|F0745 F0755 F0736|3|
|F0970|breedingHTML|4877.1|界|间|1|F0754 F0756 F0736 F0735|1|
|F0971|abiLinksHTML|4878.1|界|本|2|F0736|2|
|F0973|btAbiLink|4878.484|界|间|1|F0971|2|
|F0974|btItemLink|4878.530|界|本|1|F0736|2|
|F0975|btNatureLink|4878.679|界|本|1|F0736|2|
|F0976|btMoveLinks|4878.832|界|本|2|F0736|2|
|F0978|btCardLine|4878.1051|界|本|2|F0976 F0974 F0973 F0989 F0975 F0736|1|
|F0980|sideOf|4878.2287|留|—|1|—|1|
|F0981|btCard|4878.2427|界|本|7|F0980 F0740 F0992 F0736 F0978 F0741 F0739 F0988 F0742 F1290 F1295|1|
|F0988|btNormType|4878.5370|留|—|1|—|6|
|F0989|btTypeLine|4878.5524|界|本|3|F1290 F0988 F0736 F1295|2|
|F0992|btKnownTypes|4878.6258|留|—|2|F1290 F0988|2|
|F0994|btQueueName|4878.6513|留|—|2|F0992 F0740 F0988|1|
|F0996|btQueueLine|4878.7216|界|本|2|F0976 F0989 F0973 F0975 F0974 F0736|0|
|F0998|btQueueCard|4878.8160|界|本|3|F1289 F0736 F0716 F0741 F1290 F0988 F1295|0|
|F1001|btSideHTML|4878.8992–4907|界|本|3|F0994 F0736 F0947 F0951|1|
|F1004|btSpeedHTML|4909.1–4917|拆|本|2|F0736|1|
|F1006|battleHTML|4918.1–4928|拆|本|5|F0697 F1004 F0736 F0981 F1001|2|

## 招式和资料库

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F1011|ivsHTML|4930.1|界|本|2|F0736|1|
|F1013|movesHTML|4931.1|界|本|2|F0736 F1292 F1306|0|
|F1015|pushBack|4933.1|界|本|1|—|2|
|F1016|popBack|4934.1|界|—|1|—|1|
|F1017|restoreBack|4935.1–4943|界|本|1|F1112 F1121 F0223|1|
|F1018|clearBack|4944.1|界|—|1|—|27|
|F1019|cleanText|4945.1–4954|留|—|1|—|3|
|F1020|effectText|4955.1–4973|留|—|1|—|1|
|F1021|renderEffect|4974.1–4995|拆|—|2|F1020|1|
|F1023|descFromWiki|4996.1–5007|留|—|1|—|1|
|F1024|descFromHtml|5008.1–5050|接|本|1|—|1|
|F1025|effFromHtml|5051.1–5086|接|本|4|—|1|
|F1029|parseMove|5087.1–5107|拆|本|2|F1019 F1183 F1024 F1025 F1021 F1023|0|
|F1031|pkmDbBuildIndex|5111.1–5124|留|—|1|F0589 F0590|2|
|F1032|pkmDexEnFill|5125.1–5146|留|—|1|—|1|
|F1033|pkmDbEnsureFields|5147.1–5157|留|—|1|F1031|1|
|F1034|pkmDbLoad|5158.1–5182|接|—|5|F1033 F1032 F0259 F1031 F0096 F0261|15|
|F1039|pkmDbLookup|5183.1–5191|留|—|1|F0589 F0590|12|
|F1040|pkmDbLookupPrefix|5192.1–5203|留|—|1|F0590|4|
|F1041|pkmDbLookupAll|5204.1–5210|留|—|1|—|2|
|F1042|pkmNoName|5211.1–5219|留|—|1|—|2|
|F1043|moveById|5220.1–5224|留|—|1|—|2|
|F1044|moveNameById|5225.1|留|—|1|F1043|0|
|F1045|formRegionOf|5226.1–5233|留|—|1|—|1|
|F1046|fetchMove|5234.1–5250|接|—|2|F0363 F1213 F0259 F1034 F1039 F0261|4|
|F1048|preloadMoves|5251.1–5265|接|—|3|F1046|3|
|F1051|showMoveInfo|5266.1–5287|拆|本|3|F0736 F1046 F1292|2|
|F1054|fetchDex|5289.1–5312|接|—|2|F0259 F1034 F0261|1|
|F1056|dexCellSlug|5314.1–5340|留|—|1|F1039 F1041 F0639 F0637 F0657 F0631 F0629 F0627 F0626 F0598|1|
|F1057|dexCellImgUrl|5341.1–5346|接|—|1|F1056 F0659|1|
|F1058|dexThumbGet|5349.1–5352|接|—|1|—|0|
|F1059|dexThumbSet|5353.1–5355|接|—|1|—|0|
|F1060|dexThumbFetch|5356.1–5358|接|—|1|—|0|
|F1061|dexLoadImg|5359.1–5391|拆|本|2|F0636 F0659 F0095|1|

## 图鉴、形态与进化

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F1063|setupDexLazy|5392.1–5412|拆|本|2|F1061|1|
|F1065|clearDexGrid|5413.1–5423|界|本|1|—|1|
|F1066|dexThumbsEnabled|5424.1|接|—|1|—|3|
|F1067|dexThumbsToggle|5425.1–5432|拆|本|1|F1066 F1085 F1071|1|
|F1068|renderDexGrid|5433.1–5457|拆|本|2|F1066 F1063 F1376 F0731 F0736 F1057|1|
|F1070|dexApplyFilter|5459.1–5475|拆|本|1|—|2|
|F1071|dexSearch|5476.1–5479|拆|—|1|—|1|
|F1072|ensureRegionalDex|5482.1–5491|接|间|4|F0096 F0258|2|
|F1076|regionFromLocation|5493.1–5514|留|—|1|F1183|1|
|F1077|fetchRegionalDex|5519.1–5523|接|间|2|F1072|1|
|F1079|loadDexList|5524.1–5535|拆|间|2|F1054 F0259 F1077 F0261|1|
|F1081|dexRegionTabsHTML|5536.1–5539|界|本|2|F0736|1|
|F1083|dexCountHTML|5540.1–5550|界|本|2|F1376 F0731|1|
|F1085|renderDexRegion|5551.1–5568|拆|本|4|F0722 F0725 F1079 F1068 F1083 F1070 F1034|3|
|F1089|dexFilterHTML|5569.1–5572|界|本|2|—|1|
|F1091|pokedexHTML|5573.1–5580|界|本|2|F1066 F0754 F1081 F1089 F1085|1|
|F1093|parsePkmn|5582.1–5619|留|—|5|F1183|0|
|F1098|genFileOf|5620.1–5632|留|—|1|—|1|
|F1099|genToPkmAll|5633.1–5665|留|—|1|F1045|1|
|F1100|fetchPokemon|5667.1–5704|接|—|5|F0259 F0261 F0637 F1034 F1039 F1040 F1098 F1041 F1099|3|
|F1105|ensureFormCryMap|5707.1–5719|拆|间|4|F0096 F1124|1|
|F1109|pkmCryId|5720.1–5724|留|—|1|—|1|
|F1110|pkmPreviewFallback|5725.1–5757|拆|本|2|F0095 F0636 F0094 F0659 F0629 F0627 F0626 F0598|1|
|F1112|bindPkmSlider|5759.1–5783|界|本|7|F1119|2|
|F1119|pkmScheduleRender|5785.1–5793|拆|本|2|F1122|2|
|F1121|updatePkmStats|5794.1–5796|界|间|1|F1119|2|
|F1122|updatePkmStatsNow|5797.1–5837|拆|本|2|—|1|
|F1124|renderPkmForm|5838.1–5895|拆|本|2|F1138 F0736 F1293 F1109 F1112 F1121 F1162 F1169 F1110|3|
|F1126|dexStr|5895.2|留|—|1|—|0|
|F1127|md5|5896.1–5933|留|—|11|—|0|
|F1138|pickHomeImg|5933.2–5945|留|—|1|F0629 F0627 F0626 F0598 F0094 F0659|1|
|F1139|loadEvolution|5947.1–5955|接|—|4|F0096|1|
|F1143|loadMoveset|5958.1–5981|接|—|6|F0096|1|
|F1149|evoName|5982.1|留|—|1|F1042|2|
|F1150|evoNoMeta|5985.1–6016|留|—|1|F0639|1|
|F1151|evoNameHTML|6017.1–6032|界|本|1|F0736 F1149 F1150 F1042 F1152|1|
|F1152|evoFormMeta|6037.1–6131|留|—|7|F0637|2|
|F1159|evoFormHTML|6132.1–6136|界|本|1|F1152 F0736|1|
|F1160|evoFormName|6137.1–6153|留|—|1|—|1|
|F1161|evoChainRender|6154.1–6175|界|本|1|F1159 F1160 F1149 F1151 F0736|1|
|F1162|renderEvoInto|6176.1–6193|拆|本|3|F1034 F1139 F1161|1|
|F1165|mvRowHead|6194.1–6196|界|本|1|—|1|
|F1166|mvRows|6197.1–6215|界|本|1|F1165 F1043 F0736 F1293 F1306|1|
|F1167|movesetRender|6216.1–6231|界|本|2|F1166|1|
|F1169|renderMovesInto|6232.1–6249|拆|本|3|F1143 F1034 F1167|1|
|F1172|mvTabSwitch|6250.1–6256|界|本|1|—|1|
|F1173|showPokemonInfo|6257.1–6304|拆|本|6|F1105 F1015 F1018 F0736 F1100 F1376 F0727 F0639 F1124 F0734|1|

## 特性与道具

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F1179|ensureT2S|6308.1|拆|本|4|F0096 F0258 F0827 F0847|1|
|F1183|t2s|6309.1|留|—|2|—|18|
|F1185|parseAbi|6312.1–6327|接|本|2|F1019 F1190|0|
|F1187|cleanAbiText|6328.1–6344|留|—|3|—|0|
|F1190|abiDetailFromHtml|6345.1–6405|接|本|3|—|1|
|F1193|ensureAbilityAlias|6407.30|接|—|4|F0096|2|
|F1197|abiCleanName|6408.1|留|—|1|—|1|
|F1198|abiKey|6408.103|接|—|1|F1193 F1183 F1197|1|
|F1199|fetchAbility|6409.1–6424|接|—|2|F0363 F1034 F1039 F1198 F0261|1|
|F1201|showAbilityInfo|6425.1–6434|拆|本|2|F0736 F1199|2|
|F1203|ensureItemAlias|6437.27|接|—|4|F0096|2|
|F1207|itemKey|6437.544|接|—|1|F1203|4|
|F1208|ensureMoveAlias|6439.27|接|—|4|F0096|2|
|F1212|normMidDot|6439.544|留|—|1|—|1|
|F1213|moveKey|6439.650|接|—|1|F1208 F1183 F1212|1|
|F1214|tmMoveName|6440.1–6448|留|—|1|—|1|
|F1215|itemCands|6449.1–6464|接|—|3|F1207|0|
|F1218|parseItemList|6466.1–6516|留|—|1|F1219|0|
|F1219|enNorm|6517.1–6529|留|—|1|—|1|
|F1220|itemListMaps|6530.1–6534|留|—|1|—|0|
|F1221|itemPageTitles|6535.1–6543|留|—|1|F1183|0|
|F1222|itemBagIconEn|6544.1–6553|接|—|2|—|0|
|F1224|itemEnCands|6554.1–6564|留|—|2|—|0|
|F1226|itemDetailFromHtml|6565.1–6674|接|本|4|—|1|
|F1230|itemWikiLineClean|6675.1–6687|留|—|1|—|1|
|F1231|itemDetailFromWiki|6688.1–6772|留|—|3|F1230|1|
|F1234|parseItemDetail|6773.1–6780|接|本|1|F1226 F1231|0|
|F1235|itemIntroFromHtml|6781.1–6790|接|本|1|—|1|
|F1236|parseItemPage|6791.1–6817|接|本|1|F1235 F1019|0|
|F1237|fetchItem|6818.1–6837|接|—|2|F0363 F1034 F1039 F1207 F0593 F0261|1|
|F1239|loadPhoneCases|6839.1–6847|接|—|4|F0096|1|
|F1243|phoneCaseIconURL|6848.1–6854|留|—|1|F0094|3|
|F1244|phoneCurrentIconURL|6855.1–6860|接|—|1|F1243 F0596 F0094|1|
|F1245|bagPhoneIcon|6861.1–6867|界|—|1|F1243|1|
|F1246|openPhoneCasePicker|6868.1–6882|界|本|3|F1239 F1676 F0736 F0596 F0094 F1018 F1243|1|
|F1249|openBagRecatPicker|6883.1–6894|界|本|2|F0835 F1018 F0736 F0833|3|
|F1251|pickBagCat|6895.1–6911|拆|本|2|F1676 F0251 F1018 F0841 F1268 F0258|1|
|F1253|pickPhoneCase|6912.1–6928|拆|本|2|F0251 F1018 F0841 F1268 F0258|1|
|F1255|showItemInfo|6929.1–6945|拆|本|2|F1015 F1018 F0736 F1237 F1244|2|
|F1257|itemCleanTarget|6946.1–6955|留|—|1|—|0|
|F1258|itemEnOf|6957.1–6967|接|—|2|F1034 F1039 F1207|1|
|F1260|fetchItemSprite|6968.1–6972|接|间|2|F1258 F1262|1|
|F1262|_fetchItemSprite|6973.1–6985|接|间|2|F0259 F0363 F0209 F0596 F0594 F0593|1|
|F1264|itemEnSlugIndex|6987.1–7004|留|—|1|F0591 F0592|1|
|F1265|itemLookupByIcon|7005.1–7019|留|—|1|F1264 F0591 F0592 F1039 F0595|1|
|F1266|resolveBagItemClick|7020.1–7068|拆|本|2|F0363 F1034 F1039 F1207 F1265|1|
|F1268|resolveItemImgs|7069.1–7104|拆|本|7|F1266 F1260 F1046 F1291 F0599|13|
|F1275|ensureTypeData|7108.1–7132|接|间|4|F0096 F0258|1|
|F1279|typeMul|7133.1–7143|留|—|1|—|3|

## 属性、搭档与详情

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F1280|typeChartCalc|7144.1–7181|拆|本|3|F1279 F1293|1|
|F1283|typeChartCalcAtk|7182.1–7206|拆|本|3|F1279 F1293|1|
|F1286|typeChartSwitchMode|7207.1–7215|界|本|1|F1283 F1280|1|
|F1287|typeChartHTML|7216.1–7230|界|本|2|F0094 F0755|1|
|F1289|typeColor|7231.1|留|—|1|F1183|7|
|F1290|typeLabel|7232.1|留|—|1|F1183|11|
|F1291|typeSlug|7233.1–7240|留|—|1|F1183|4|
|F1292|typeIconImg|7241.1–7245|界|本|1|F1291 F0736 F0094|7|
|F1293|typeChipHTML|7246.1|界|本|1|F1289 F1292 F0736 F1290|9|
|F1294|typesHTML|7247.1|界|本|1|F1293|0|
|F1295|typeWeakChipHTML|7248.1|界|本|1|F1289 F0736 F1292 F1290|4|
|F1296|detailTypesHTML|7249.1|界|本|1|F1290 F1295|1|
|F1297|showTypeWeakness|7250.1–7283|界|本|5|F1279 F0736 F1290 F1293|2|
|F1302|genderText|7284.1|留|—|1|—|0|
|F1303|movesArr|7285.1–7291|留|—|3|—|2|
|F1306|moveCatIcon|7292.1|界|本|1|F0094 F0736|3|
|F1307|moveGridItemHTML|7293.1–7299|界|本|1|F1290 F1289 F1292 F0736|0|
|F1308|moveCellHTML|7300.1–7305|界|本|1|F1289 F0736 F1292 F1290 F1306|0|
|F1309|moveGridHTML|7306.1–7315|界|本|1|F1303 F0736|1|
|F1310|showAllMoves|7316.1–7320|界|本|1|F1303|1|
|F1311|resolveMoveTypes|7321.1|拆|本|3|F1046 F1290 F1289 F1292 F0736|4|
|F1314|toggleDtPage|7322.1|界|本|1|—|0|
|F1315|ensureNatures|7325.1|接|—|4|F0096|1|
|F1319|natureLookup|7326.1|留|—|1|F1183|2|
|F1320|natureEffectText|7327.1–7332|留|—|1|F1319|1|
|F1321|showNatureInfo|7333.1–7344|界|本|2|F0736 F1315 F1319 F1320|2|
|F1323|ptLabelOf|7347.1|留|—|1|—|2|
|F1324|pkmPartnerTier|7348.1|留|—|1|F0735|1|
|F1325|pkmPartnerBonus|7349.1|留|—|1|F0735|1|
|F1326|ptSplitRaw|7350.1|留|—|1|—|2|
|F1327|ptDirOf|7351.1|留|—|1|F1326|1|
|F1328|ptStatsOf|7352.1|留|—|1|F1326|3|
|F1329|ptHasStats|7353.1|留|—|1|F1328|3|
|F1330|ptJoin|7354.1|留|—|1|—|1|
|F1331|ptNormDirKey|7355.1–7365|留|—|1|—|1|
|F1332|ptDirNames|7366.1–7374|留|—|2|F1327 F1331|2|
|F1334|pkmIsPartnerName|7375.1|留|—|1|—|3|
|F1335|pkmPartnerEligible|7376.1|留|—|1|F1334 F1329|2|
|F1336|pkmStatSum|7377.1|留|—|1|F0735|3|
|F1337|pkmPartnerParse|7378.1–7386|留|—|1|F1328 F0735|3|
|F1338|pkmPartnerObjOf|7387.1–7392|拆|本|1|—|2|
|F1339|pkmPartnerAutoZero|7395.1–7398|接|—|1|—|1|
|F1340|pkmPartnerFitStr|7399.1|留|—|1|F0735|1|
|F1341|pkmPartnerFit|7400.1–7407|留|—|1|F1336|0|
|F1342|pkmPartnerInputClamp|7408.1–7420|界|本|1|F1365 F0735|0|
|F1343|pkmPartnerInfo|7421.1–7430|拆|—|1|F0735 F1324 F1325 F1336 F1337|2|
|F1344|pkmPartnerStats|7431.1–7480|拆|间|9|F0274 F0268 F1336 F0637 F0639 F1034 F1039 F1040 F1100|1|
|F1353|partnerRowHTML|7481.1–7488|界|本|2|F1332 F1329 F1337 F0735 F1323 F1334 F0736|1|
|F1355|evoRowHTML|7489.1–7493|界|本|1|—|1|
|F1356|pkmObjOfCard|7494.1–7498|接|—|1|—|1|
|F1357|pkmPartnerBlockHTML|7499.1–7501|拆|本|1|—|1|
|F1358|pkmPartnerOpen|7503.1–7519|拆|本|2|F1018 F0736 F0716 F1344 F1338 F1339 F1343 F1360|1|
|F1360|pkmPartnerDraw|7520.1–7562|拆|本|5|F1343 F1332 F1329 F1323 F1337 F0735 F1334 F1366|1|
|F1365|pkmPartnerRecalc|7563.1–7571|拆|本|1|F0735|1|
|F1366|pkmPartnerSave|7572.1–7582|拆|本|2|F1338 F0312 F1330 F1328 F0251 F1368|1|
|F1368|pkmPartnerBackDetail|7583.1–7592|界|本|1|F1370 F0619 F1311 F1268 F0223 F1369 F1018 F0258|1|
|F1369|pkmPartnerDotsRefresh|7593.1–7599|界|本|1|—|5|
|F1370|detailHTML|7600.1–7610|拆|本|1|F0738 F0608 F0736 F0716 F0094 F1335 F0718 F1309 F1296 F1355 F0971 F0742 F1353 F1011 F1357|4|
|F1371|actionHTML|7612.1|界|本|1|F0807 F0608 F0816 F0768 F0815 F0817 F0818 F0736 F0716 F0735|2|

## 宿主发送与设置

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F1372|sendMessage|7614.1–7632|拆|本|1|—|6|
|F1373|sendAction|7633.1|拆|本|1|F1559 F1372|1|
|F1374|menuHTML|7635.1|界|本|2|F1388 F0736|2|
|F1376|devUnlocked|7640.1|接|—|1|—|4|
|F1377|setDevUnlock|7641.1|接|—|1|—|2|
|F1378|devPanelOn|7642.1|接|—|1|—|1|
|F1379|setDevPanelOn|7643.1|接|—|1|—|1|
|F1380|devPanelHTML|7644.1–7652|界|本|1|F1378 F0736 F1376|3|
|F1381|bindDevPanel|7653.1–7656|拆|本|2|F1377|2|
|F1383|bindRandomMode|7657.1–7668|拆|本|5|F0484 F0493 F0494 F0482 F0496 F0497|1|
|F1388|getIconSize|7687.1–7691|接|—|2|—|3|
|F1390|iszIconHTML|7692.1|界|本|1|F0736|2|
|F1391|iconSizeListHTML|7693.1–7700|界|本|1|F1388 F0736 F1390|1|
|F1392|applyInlineH|7705.1–7708|界|本|1|—|3|
|F1393|applyFabSize|7712.1–7734|拆|本|1|—|2|
|F1394|openFabSize|7735.1–7744|界|本|1|F1018 F0094|1|
|F1395|fabStep|7745.1–7752|界|本|1|—|1|
|F1396|fabApply|7753.1–7760|拆|本|1|F1393 F1676|1|
|F1397|fabReset|7761.1–7766|拆|本|1|F1393 F1676|1|
|F1398|openInlineH|7767.1–7776|界|本|1|F1018|1|
|F1399|inlineHStep|7777.1–7783|界|本|1|—|1|
|F1400|inlineHApply|7784.1–7792|拆|本|1|F1392 F1676|1|
|F1401|inlineHReset|7793.1–7799|拆|本|1|F1392 F1676|1|
|F1402|applyFabImg|7800.1–7819|拆|本|2|—|2|
|F1404|fabImgPreview|7820.1–7824|界|本|1|F0736|2|
|F1405|openFabImg|7825.1–7854|界|本|4|F1018 F0736 F1676 F1404|1|
|F1409|fabImgApply|7855.1–7862|拆|本|1|F1402 F1676|1|
|F1410|fabImgReset|7863.1–7869|拆|本|1|F1402 F1676|1|
|F1411|hudReadWidth|7870.1–7872|接|—|1|—|3|
|F1412|applyHudWidth|7873.1–7879|界|本|1|F1411|3|
|F1413|openWidth|7880.1–7887|界|本|3|F1411 F1018|1|
|F1416|widthApply|7888.1–7897|拆|本|1|F1411 F1412 F1764|1|
|F1417|widthReset|7898.1–7903|拆|本|1|F1412 F1764|1|
|F1418|openIconSize|7904.1–7908|界|本|1|F1018 F1391|1|
|F1419|iszStep|7909.1–7918|界|本|2|F1390|1|
|F1421|iszApply|7919.1–7931|拆|本|1|F1743 F1764|1|
|F1422|iszReset|7932.1–7937|拆|本|1|F1743 F1764|1|
|F1423|pokeosPxClearSpriteCache|7938.1–7941|接|—|1|—|1|
|F1424|hudDiagSnapshot|7942.1–7963|接|—|3|F0318 F0249|3|
|F1427|__pkmHudDiagnostics|7964.29|接|—|1|F0249 F1424|0|
|F1428|diagInfo|7965.1–7973|接|—|1|F1424|1|
|F1429|diagHTML|7974.1–7986|界|本|1|F1428 F0736|1|
|F1430|hudFmtBytes|7987.1–7993|接|—|1|—|1|
|F1431|hudUtf8Bytes|7994.1–8001|接|—|1|—|2|
|F1432|hudCacheValBytes|8002.1–8007|接|—|1|F1431|1|
|F1433|hudCacheUsageItems|8010.1–8039|接|—|2|F1432 F1431 F0106|1|
|F1435|hudCacheUsageSnapshot|8040.1–8063|接|—|8|F1433|1|
|F1443|renderCacheUsage|8064.1–8093|界|本|1|F0736 F1430|1|
|F1444|openCacheUsage|8094.1–8105|界|本|3|F1435 F1443|2|
|F1447|pkThemeReadHue|8107.1|界|—|1|—|2|
|F1448|pkThemeReadLight|8108.1|界|—|1|—|2|
|F1449|pkThemeHexToHsl|8109.1|界|—|1|—|1|
|F1450|pkThemeApplyScheme|8110.1|界|本|2|F1447 F1448 F1449|3|
|F1452|pkThemeSetHue|8111.1|拆|间|1|F1450|2|
|F1453|pkThemeSetLight|8112.1|拆|间|1|F1450|1|
|F1454|pkThemeApplyPreset|8114.1|拆|本|1|F1452|1|
|F1455|settingsHTML|8115.1–8125|拆|本|3|F1447 F1448 F0754 F0499 F1429 F0736 F1380|1|

## 更新与缓存清理

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F1458|pkSetUpdateMsg|8129.1|界|本|1|—|3|
|F1459|applyFabUpdateBadge|8130.1–8147|界|本|1|—|3|
|F1460|pkReadUpdateCache|8148.1–8157|接|—|1|F0003|1|
|F1461|pkMarkHasUpdate|8158.1–8168|拆|本|1|F1459|2|
|F1462|pkAutoCheckUpdate|8169.1–8186|拆|间|4|F0096 F0003 F1461|1|
|F1466|showNoticeModal|8187.1–8193|界|本|1|F0736|1|
|F1467|openUpdateContent|8194.1–8204|界|本|1|F1676 F1018 F0736|1|
|F1468|pkCheckUpdate|8205.1–8224|拆|本|4|F1458 F0096 F0003 F1461 F1466|1|
|F1472|pkTauriInvoke|8225.1–8229|接|—|1|—|2|
|F1473|pkTauriDesc|8230.1–8238|接|—|1|—|1|
|F1474|pkTtStemGet|8239.1–8242|接|—|1|—|1|
|F1475|pkTtStemSet|8243.1–8246|接|—|1|—|1|
|F1476|pkTauriSanitize|8247.1–8257|接|—|1|—|1|
|F1477|pkTauriErrText|8258.1–8263|接|—|1|—|1|
|F1478|pkTauriFindHud|8264.1–8277|接|—|2|—|1|
|F1480|pkTauriGetCharacter|8278.1–8291|接|—|4|F1472|1|
|F1484|pkTauriUpdateScript|8292.1–8389|接|—|25|F1472 F1473 F1474 F1476 F1475 F1477 F1478 F1480|1|
|F1509|pkUpdateScript|8390.1–8424|拆|—|4|F1484 F1517|2|
|F1513|pkGetCsrf|8426.1–8433|接|—|4|F0464|1|
|F1517|pkSaveCharacter|8434.1–8481|接|—|6|F1513 F0096|1|
|F1523|pkClearHasUpdate|8482.1–8490|拆|本|1|F1459|2|
|F1524|pkValidateScriptText|8492.1–8495|接|—|1|—|2|
|F1525|pkDoUpdate|8496.1–8536|拆|本|6|F1458 F0003 F1524 F1541 F0039 F1523 F1509|2|
|F1531|pkRepair|8538.1–8591|拆|本|9|F1458 F0096 F1524 F1541 F0039 F1523 F1509|1|
|F1540|recordOwnedOnly|8593.1–8599|接|—|1|F0722 F0729 F0724 F0726|1|
|F1541|doClear|8600.1–8627|拆|本|4|F1540 F1377 F1380 F1381 F0148|3|
|F1545|confirmClearModal|8628.1–8640|界|本|1|F1541|2|

## 页面与指令

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F1546|pageContent|8641.1|拆|本|1|F0844 F0930 F0938 F0968 F0970 F1091 F0712 F0708 F0559 F0892 F1455 F1287|1|
|F1547|pageHTML|8642.1|界|本|1|—|1|
|F1548|hudArmGestureShield|8647.1–8650|界|—|1|—|2|
|F1549|hudDisarmGestureShield|8651.1–8654|界|—|1|—|1|
|F1550|hudGhostClickGuard|8655.1–8667|界|本|1|—|0|
|F1551|hudSetInert|8669.1–8673|界|本|1|—|1|
|F1552|hudSyncModalIsolation|8674.1–8701|界|本|2|F1551|3|
|F1554|hudBindModalIsolation|8702.1–8711|界|本|2|F1552|1|
|F1556|cmdPanelHTML|8718.467|界|本|2|F0736|2|
|F1558|bindCmdPanel|8718.953|界|—|1|—|0|
|F1559|fillInput|8718.1005|拆|本|2|—|2|
|F1561|hudCmdBarHTML|8724.1–8744|界|本|1|F0736|2|
|F1562|hudClearInjected|8746.1–8756|接|—|1|—|2|
|F1563|hudCancelCleanup|8759.1–8763|接|—|1|—|2|
|F1564|hudClearAll|8764.1–8769|拆|—|1|F1563 F1562|1|
|F1565|hudBindCleanup|8771.1–8792|拆|间|5|F0088 F1564 F1743 F1764|1|
|F1570|hudRefreshInjection|8794.1–8824|拆|间|1|F1562 F1563 F1565|2|
|F1571|hudSend|8826.1–8833|拆|间|2|F0251 F1570 F1676|9|
|F1573|hudRemoveAction|8835.1–8850|拆|本|1|F0251 F1570 F1743 F1764 F0841 F1268 F1673|1|
|F1574|bindHudCmdBar|8852.1|界|—|1|—|0|

## 页面事件

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F1575|bindPageInteractions|8854.1–9062|拆|本|95|F0452 F0474 F0553 F0544 F0896 F1381 F0966 F0941 F1048 F0751 F1018 F1370 F0619 F1311 F1268 F0223 F1369 F1371 F0779 F0841 F0712 F1695 F0844 F1249 F1697 F1701 F0930 F1085 F1070 F1067 F0500 F1545 F0501 F0557 F0562 F0584 F0444 F0554 F0519 F0548 F0549 F0552 F0403 F0411 F0531 F0532 F0407 F0451 F0540 F0533 F0551 F0408 F0404 F0447 F0520 F0541 F0581 F0507 F0565 F0511 F0473 F0380 F0892 F1673 F1424 F0504 F1444 F0860 F0861 F1286 F1418 F1413 F1394 F1398 F1423 F1743 F1452 F1453 F1454 F1405 F1468 F1525 F1467 F1531 F1379 F1380|3|
|F1670|bindBadge|9064.1|界|—|1|—|0|
|F1671|badgeClick|9065.1|拆|本|1|F0681 F0688 F0758 F0223 F1673|1|
|F1672|pageOverlayPopout|9067.1–9077|界|本|1|F1552|3|
|F1673|openPage|9078.1–9092|拆|本|3|F0882 F1672 F1547 F1546 F1552 F1575 F0619 F1268 F0223 F1762|11|
|F1676|hudMsg|9094.1–9098|接|本|1|F0736|35|
|F1677|hudConfirm|9099.1–9103|接|本|1|F0736|3|

## 业务操作

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F1678|getCardPkm|9104.1–9114|接|—|1|—|5|
|F1679|boxDisp|9115.1–9118|留|—|1|—|3|
|F1680|findBoxSlot|9119.1–9124|接|—|1|—|2|
|F1681|getBagCount|9125.1–9128|接|—|1|—|3|
|F1682|bagItemIconOf|9129.1–9135|接|—|1|F0595|4|
|F1683|addBagItem|9136.1–9145|接|—|1|F1682|3|
|F1684|removeBagItem|9146.1–9152|接|—|1|—|3|
|F1685|storePkm|9153.1–9170|拆|间|2|F1678 F1676 F0312 F0314 F1680 F1571 F1679 F0315 F1743 F1764|1|
|F1687|withdrawPkm|9171.1–9191|拆|间|2|F1678 F1676 F0312 F0314 F1571 F1679 F0315 F1743 F1764 F1673|1|
|F1689|equipPkm|9192.1–9223|拆|间|2|F1678 F1676 F0312 F1681 F0835 F1682 F1683 F1684 F1571 F1743 F1764|1|
|F1691|unequipPkmByCard|9224.1–9249|拆|间|2|F1678 F1676 F0312 F0835 F1683 F1682 F1571 F1743 F1764 F1684|1|
|F1693|discardBagItem|9250.1–9268|拆|本|2|F1681 F1676 F0835 F1682 F1684 F1571 F1743 F1764 F0841 F1268 F1683|1|
|F1695|discardBagItemAsk|9269.1–9271|拆|间|2|F1677 F1693|3|
|F1697|openNewBoxModal|9272.1–9276|界|本|2|—|1|
|F1699|createBox|9278.1–9292|拆|本|2|F1676 F1571 F1743 F1764 F1673|1|
|F1701|openDeleteBoxConfirm|9294.1–9303|拆|间|3|F1676 F1677 F1704|1|
|F1704|deleteBox|9305.1–9319|拆|本|2|F1676 F1571 F1743 F1764 F1673|1|
|F1706|openMoveBoxPicker|9321.1–9330|拆|本|3|F1676 F0736|1|
|F1709|moveBoxPkm|9332.1–9355|拆|间|2|F1678 F1676 F0312 F0314 F1680 F1571 F1679 F0315 F1743 F1764 F1673|1|
|F1711|openBoxPicker|9357.1–9369|拆|本|2|F0736|1|
|F1713|openSlotPicker|9370.1–9384|拆|本|1|F0736 F1676|1|
|F1714|openItemPicker|9385.1–9397|拆|本|3|F1676 F1681 F0736|1|

## 刷新与根事件

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F1717|refreshIconHTML|9398.1–9400|界|本|1|F0094|2|
|F1718|refreshBtnHTML|9401.1–9403|界|本|1|F1717|1|
|F1719|hudBindRefreshProgrammaticGuard|9404.1–9420|拆|本|3|F0088 F0086 F0206|3|
|F1722|hudRefreshFromMvuSilent|9421.1–9429|拆|间|1|F1810 F0240 F0247 F0241 F0206 F0086 F0088 F0258|1|
|F1723|hudRefresh|9431.1–9461|拆|本|3|F0086 F0240 F0247 F0241 F0088 F0274 F0730 F1743 F0206 F1764 F1759 F1719 F1717|2|
|F1726|bindHudRefresh|9462.1|界|—|1|—|0|
|F1727|hudActiveTab|9463.1|界|本|1|—|1|
|F1728|refreshHudPanels|9464.1–9478|界|本|4|F1727 F0752 F1561 F0758 F0757 F0927 F0822 F0929 F0761 F0760 F0936 F0935 F0968 F1556 F1006 F1374 F1048 F1719 F0619 F1268 F0779 F0223 F0086|2|
|F1732|hudBindRootDelegation|9479.1–9517|拆|本|11|F0086 F0206 F1723 F1728 F1764 F1573 F1676 F1559 F1673 F0960 F0929 F1268 F0223 F0941 F0841 F1695 F1249 F1051 F1255 F1671 F0704 F0251 F0258 F1018 F1370 F0619 F1311 F1369 F1371 F0779 F0822 F1201 F1321 F1297|1|

## 渲染和内嵌事件

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F1743|render|9518.1–9680|拆|本|16|F1767 F1392 F1412 F1728 F1764 F1561 F0758 F0757 F0927 F0822 F0929 F0761 F0760 F0936 F0935 F0968 F1556 F1006 F1374 F1719 F1179 F1203 F1193 F1275 F1072 F1208 F0942 F0829 F0789 F0670 F0849 F0619 F1268 F0779 F1554 F0752 F1048 F1732 F0223 F1450 F1695 F1249 F1173 F1051 F1255 F1548 F1672 F1065 F1016 F1017 F0953 F0958 F0959 F0964 F1246 F1253 F1251 F0431 F1018 F0705 F1699 F1711 F1713 F1706 F1714 F1691 F1685 F1709 F1687 F1689 F0583 F0586 F0576 F0572 F0504 F0390 F1419 F1421 F1422 F1416 F1417 F1395 F1396 F1397 F1399 F1400 F1401 F1409 F1404 F1410 F1356 F0312 F1370 F1311 F1369 F0251 F0258 F1358 F1310 F1172 F0094 F1201 F1321 F1297 F1124 F1545 F1444 F1525 F0637 F1373 F0095|21|

## 窗口与生命周期

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F1759|fail|9682.1|界|本|1|—|3|
|F1760|vpSize|9683.1–9690|界|本|1|—|5|
|F1761|hudClampFab|9692.1–9706|界|本|1|F1760|1|
|F1762|hudSyncMapPopoutHeight|9708.1–9721|界|本|1|F1760|3|
|F1763|hudMeasureNaturalH|9724.1–9734|界|本|1|—|1|
|F1764|resizeFrame|9735.1–9756|界|本|1|F1760 F1763|25|
|F1765|preloadBadges|9757.1|界|本|1|F0679|1|
|F1766|匿名|9759.18|接|—|1|—|0|
|F1767|ensureHud|9760.1–10108|拆|本|35|F1761 F0061 F1760 F0736 F1459 F0240 F0247 F0241 F0730 F1743 F1759 F1764 F1548 F1673 F1549|4|
|F1802|restoreInlineTabs|10111.1–10118|界|本|1|—|1|
|F1803|renderStatusBar|10119.1–10157|拆|本|2|F1810 F1743 F1802 F1673|3|

## 同步和版本启动

|组号|函数|位置|分类|DOM|组内数|调用其他组|被调用组数|
|---|---|---|---|---|---|---|---|
|F1805|pkRefreshData|10160.1–10175|拆|本|1|F0240 F0247 F0241 F0088 F1767 F0730 F1803 F1743 F1764|1|
|F1806|pkBindAutoRefresh|10176.1–10194|接|间|4|F0087 F0088 F1805 F1810|2|
|F1810|pkmStateSnapshot|10200.1–10202|留|—|1|—|6|
|F1811|pkmAutoCheck|10203.1–10217|拆|本|1|F1767 F0239 F1810 F0247 F0241 F0730 F1803 F1743 F1764 F0086 F0088|2|
|F1812|pkmAutoSchedule|10218.1–10222|接|间|2|F1811|1|
|F1814|pkmStartAutoUpdate|10223.1–10253|拆|本|4|F1810 F1806 F0087 F0088 F1812 F1811|1|
|F1818|safeRender|10254.1–10272|拆|本|3|F1462 F1806 F1814 F0730 F1803 F1765 F1743 F1759 F1764 F0088|1|
|F1821|showErr|10274.1–10286|界|本|2|—|2|
|F1823|匿名|10287.29|接|间|1|F0090 F0089 F0088 F1821|0|
|F1824|匿名|10288.42|接|间|1|F0090 F0089 F0088 F1821|0|
|F1825|立即执行|10292.2–10295|拆|间|3|F1818|1|
|F1828|立即执行|10303.4–10338|拆|间|10|F0023 F0003 F0059 F0050 F0060 F0053|1|

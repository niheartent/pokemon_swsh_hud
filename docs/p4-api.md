# P4 · 接口映射、存储和验证记录

2026-12-24 核对[更新源](https://raw.githubusercontent.com/xianjiu0926/pkm-hud/main/pkm-hud.js)与 [main 固定提交](https://github.com/xianjiu0926/pkm-hud/commit/0b524cb7777a6448adcd8ae5d1e37ae882515ab6)。远端 v6.1.25，数据修订 r20261223a（城都地图），公开 API v2.12.0。重新下载的 704736 字节与本地 upstream/pkm-hud.js 的 SHA-256 一致，Git blob 也匹配。见[版本凭据](../upstream/source.json)。没有替换酒馆中的脚本或角色卡。

**适配结论**　读取可从公开快照起步。公开接口仅提供有限的队伍和盒子写入。背包、关系、命令撤销、草稿等还依赖闭包函数。改动 getStatData() 的结果再调 persist() 不会提交这份副本。后续需要让版本适配层在原状态拥有者内部暴露经核验的操作，界面只消费结果。接口缺失时保留阅读，具体写操作显示不可用原因。

## 公开接口逐项映射

[注册位置 L1484–1546](https://github.com/xianjiu0926/pkm-hud/blob/0b524cb7777a6448adcd8ae5d1e37ae882515ab6/pkm-hud.js#L1484-L1546)。检查 WIN（可访问的宿主窗口）及当前 window 的 __pkmHudApi，同一对象去重。先读 version、capabilities 再检查具体函数。32 个标志中 diyWorldbookSync、diyEditorUi、diyWorldbookOnlyCompatV1、diyWorldbookWriter 为 false。其余声明不能代替外部插件就绪检查。

每行 A 编号用于接口回归。P 表示 Promise。功能编号见[清单](p4-features.md)。

|编号 · 方法|输入和返回|对应功能、边界或副作用|
|---|---|---|
|A01 getStatData()|完整 stat_data 副本|F03–17，当前内存，未强制读取 MVU|
|A02 getNearbyDiagnostics()|附近诊断副本，异常 []|F07、F19|
|A03 getTeam()|队伍副本，缺省 {}|F05，字符串槽号|
|A04 getBoxes()|盒子副本，缺省 {}|F11，箱名 → 槽号 → 个体|
|A05 getPokemon(id)|首个位置记录或 null|F06，个体在 .pokemon，重名按 ID 区分|
|A06 findPokemonLocations(id)|位置副本数组，含 type、slot、pokemon，箱位另有 box|C01–02、C08，写前检查重复 ID|
|A07 getPokemonLock(id)|锁副本或 null|F23，读异常也可能是 null|
|A08 isCloudStub(p)|布尔|云端引用 true／1 或云端状态 cold／cloud|
|A09 ensurePokemonIdentity(p)|返回 ID 或空串|可能原地给传入对象补标，不能保证持久化|
|A10 getPokemonIdentity(p)|inspect 结果副本或 {id}|F23，回退缺冲突诊断|
|A11 getPokemonReferenceId(ref)|引用解析成 ID 字符串|委托 referenceId，兼容 pokemonId、pokemon_id、instanceId、嵌套 pokemon|
|A12 getPokemonIdentityDiagnostics()|委托 diagnose，缺失返回 P(null)|维护，检查外部失败|
|A13 scanLegacyPokemonIdentity()|委托 scanLegacy，缺失返回 P(null)|旧身份扫描，不能视作迁移已完成|
|A14 recordAssetMutation(p,opt)|布尔，尝试补 ID 后通知 pokemonAssets.recordMutation|移动通知，不能替代保存|
|A15 applyAssetMutation(opt)|P(位置结果或 notFound)，非法或写失败拒绝|仅外部资产变更，规则见下|
|A16 getStateRevision()|字符串 r计数:指纹|本地失效提示，指纹只算队伍和盒子|
|A17 getDiyData()|已就绪时取规范库副本，否则同步本地 diyData 后复制|F23 资料读取|
|A18 getDiyDataCanonical()|同上，回退 hudDiyCanonicalData() 副本|规范化资料|
|A19 getDiyPokemonInfo(input)|hudResolveDiyPokemonInfo 结果副本|F06、F15，缺数据保留普通资料路径|
|A20 canonicalizeImageRef(value)|规范化引用|F23，引用仍需解析|
|A21 persistImageValue(value)|P(引用)，空值回空串，本地引用丢失可拒绝|data 图片等写入本地资源库，L273 起|
|A22 resolveImageRef(value)|P(显示地址)，普通地址透传|pkidb:// 异步解析，临时 blob 地址仅用于显示|
|A23 refreshDiyAssets()|P(布尔)，迁移内联图后刷新|迁移失败也尝试刷新|
|A24 hydrateDiyDomOnly()|转交 hudHydrateDiyDomOnly|补现有 DOM 图片，勿当作重读 MVU|
|A25 getSpriteProviders()|图源描述副本|F18，按实际列表选择|
|A26 buildPokemonSpriteUrls(opt)|P(普通、闪光 URL 和候选列表等)|L3432，providerId、slug／英文名、id／dex 等，未知源回首项，未保证图片可达|
|A27 reloadDiy()|强制同步后返回刷新结果，异常 false|F23，允许重绘|
|A28 installDiyBundle(bundle,opt)|支持直接包、.diy、.bundle，返回对象或 P|见下，外部库可能覆盖记录|
|A29 persist()|P(布尔)，无数据参数|保存内部当前快照，详见 S02|
|A30 flushPendingWrites()|当前队尾 P，异常转 false|等待调用时已有写入，只反映尾项，未等 AI 执行|
|A31 refreshView()|转交 pkmHudRenderCurrent|当前内存重绘|
|A32 refreshFromMvuSilent()|布尔，相同快照仅补图，有变化重绘|有待处理命令时保留本地|
|A33 refreshFromMvu()|调用 hudRefresh，未抛错即 true|手动刷新可能去重，返回值不能证明重读|
|A34 setTeamSlot(slot,pokemon)|P(布尔)，非法、锁或云引用可拒绝|parseInt 后 1–6，空值清槽，失败恢复原值。只覆盖一个槽，不搬箱、不登记命令|

### 身份与外部所有权

- L1144–1157、1435–1462 按永久 ID 索引六个队伍位和所有箱位。优先 __PokemonPhoneSuite.pokemonIdentity.readId，回退精灵ID、pokemonId、pokemon_id、培育实例ID、nurseryInstanceId、instanceId。inspect 检测冲突和无效身份，guardStatData 参与保护，pokemonAssets.makePokemonId／stampIdentity 可补标。锁读 WIN.localStorage 的 pk_pokemon_asset_locks_v1，按 chat: 加 getCurrentChatId() 或 chatId 比对，再匹配 locks[].pokemonId。缺聊天标识时不能保证隔离。
- A15 L1214–1239 接收 action、pokemonId 或 pokemon_id、replacement。仅 remove-box-by-id 和 replace-box-by-id。缺 ID、重复、队伍中、位置漂移均拒绝，找不到返回 {ok:true,notFound:true}。两种动作都实际写 replacement，缺失时都写空槽。替换必须显式提供目标。递增 epoch 后强制排队，失败恢复原槽并拒绝。该路径没有常规移动的完整可写检查，禁止作为通用换箱接口。
- A28 先解包。skipLocalInstall 为真时只刷新索引和图片并同步返回跳过标志。否则调用 Phone Suite.diyLibrary 的 ensure（如有）和 installBundle，overwrite 为 true，返回统计。缺库拒绝，提示 Phone Suite v1.43+。资料读取优先 ready() 和 getCanonicalDataSync()。L1006、1365–1376 关注 pkworkshop:asset-locks-changed、pkworkshop:diy-imported、pkworkshop:diy-runtime-hydrated 以及锁和 pk_diy 的 storage 事件。

## 宿主读写与内部函数

|路径|输入 → 执行 → 输出|适配检查|
|---|---|---|
|S01 读取 L1046–1142|Mvu.getMvuData({type:'message',message_id}) 优先 iframe 所在 .mes 的 mesid，再从末尾倒查 DOM 消息，要求 stat_data.训练家。递归合并 DEFAULT_STAT，对数组整体替换。loadStatData 成功后备份|loadStatDataLight 依次试 MVU、带训练家的备份、.statusbar-data-source、默认值。文本按成对方括号块和半角冒号解析，需训练家信息，只恢复部分队伍、附近、背包和关系等。记录来源，回退快照避免覆盖完整数据|
|S02 保存 L1160–1213|W、C、A29、A34、A15 → 身份保护、标脏、克隆、串行排队。非强制旧 epoch 跳过。出队优先 latest，再倒查带 stat_data.队伍 的消息，复制外层，整体替换 stat_data，调用 replaceMvuData(n,opt)|读写目标可能不同。缺目标、抛错、拒绝通常返回 false。正常兑现即写备份、更新索引和快照，即使兑现值为 false。写前绑定聊天、回复和目标楼层，写后向同一 MVU 目标回读关键字段，不能只看备份|
|S03 命令 L8746–8852|C01–09 → hudSend 追加 {id,text,display,undo}，不等待保存，先清旧注入，再把所有操作编号拼接，调用 ctx.setExtensionPrompt('pkmn_hud_action',text,1,0,false,1)，异常去末参重试|分别报告写入和注入。缺注入接口时仍可保存，保存失败也可能已注入。hudRemoveAction 移除单项、执行逆操作、再保存和重注入。依赖同一箱或物品的操作需要检查撤销顺序|
|S04 清理 L8764–8792|一次选择 MESSAGE_RECEIVED，缺失才选 MESSAGE_SENT 或后备事件名，另有 120 秒计时。hudClearAll 清订阅、注入和内存列表|不执行 undo。未见 CHAT_CHANGED 直接清理待处理项。切聊天必须隔离队列、回调和提示，不能向新聊天重放|
|S05 草稿与发送 L7614–7633、8718|D01、D02 → fillInput 操作 #send_textarea。D02 失败或 D03 直接走 sendMessage，覆盖输入、派发 input/change、点击 #send_but 等，缺控件则 postMessage({type:'send_message',message:text},'*')，异常 alert|发送尝试没有送达确认。建议分开暴露填入与发送，保护已有草稿。随机模式的 /createentry、/findentry、/setentryfield 要另验目标书与执行结果|
|S06 刷新 L9421–9450、10160–10251|SillyTavern.getContext().eventSource 收到 MESSAGE_RECEIVED、MESSAGE_SENT、CHAT_CHANGED、MESSAGE_SWIPED 后延迟 350 ms。无事件时观察新增 .mes。文本源 input/change 和 DOM 变化合并到 550 ms 检查|有事件时可见轮询 30 秒，否则 8 秒。轮询检查跳过待处理、本地写后 1500 ms、打开的覆盖层，比较全量快照。事件刷新也避开待处理，但遮罩主要阻止重绘。手动、静默、轮询分别测试|
|S07 更新 L30–128、8129–8592|比较 PK_VER、校验文本，普通更新要求更高版本，修复重新下载。清资料缓存，安装运行记录，再尝试改 extensions.tavern_helper.scripts 匹配项 content|浏览器角色卡保存 /api/characters/edit 回退 /editcharacter。Tauri 调用 get_character、update_character_card_data 或 update_character。运行记录安装和角色卡写回可能分别成功。未来上游升级要先比对接口，保留自有 UI|

## 数据归属

|存储|字段和用途|影响范围|
|---|---|---|
|MVU 消息 stat_data|训练家、队伍、附近宝可梦、背包、盒子、人际关系、任务、劲敌、通讯录、繁育、世界事件、战场、环境，另有可选同行等|保留未知键。空槽为 {名字:'空'}。背包按名称索引类型、数量、图标。队伍槽和箱槽均用字符串键|
|localStorage 备份和进度|pk_mvu_backup_ 加 chatKey()，pk_seen_ 和 pk_seenfull2_ 加训练家名或 default、下划线和 chatKey()|L3580–3583 把 chatId 中非 ASCII 字母数字、下划线、连字符替为下划线。空 ID、不同中文同长度名称可能碰撞，不能用作唯一身份|
|显示与偏好|pk_winmode、pk_hud_width、pk_inline_h、pk_fabsize、pk_fabimg、pk_iconsize、pk_theme_hue、pk_theme_light、pk_source、pk_itemclick、pk_badge_sel、pk_mapfilter、pk_maplabelsize、pk_dex_thumbs|本地偏好。pk_rel_portraits 按规范化人物名存，跨聊天同名需测试|
|工具与外部数据|pk_dev_unlock、pk_dev_panel、pk_hasupdate、pk_tt_stem、pk_randommode、pk_randommode_content、pk_diy_lorebook2、pk_diy_loremode、pk_diy|外部库、旧设置、本地开关及世界书实际条目分开核验。诊断不导出密钥或聊天正文|
|IndexedDB|pk_hud_runtime_v1 / slots 运行版本与健康回退，pk_hud_cache_v2 / kv 资料缓存，pk_diy_assets_v1 / assets 本地图|L30、196、241。缓存参数 90 天、2500 项。旧 localStorage 资料前缀也参与清理，见 L8600–8627。清理资料、重建图鉴进度、删除用户图片是独立操作|

### 资料和图鉴进度如何更新

L168、5109–5204 使用独立的 [Pokemon 资料仓库](https://github.com/xianjiu0926/Pokemon)。pkmDbLoad 按 kind 查内存，再检查 pk_gh_ 加 kind 的缓存修订与非空数据，最后请求 JSON 的 data 数组、建索引并通知等待回调。同类并发请求共用加载过程。资料修订、HUD 版本、个体永久 ID 和全国图鉴编号分别处理。图片或资料缺失时仍可显示存档中的名称。

L3579–3618 的 ownedSpecies 和 ownedFull 从队伍与盒子计算持有。recordSeen 在原有记录上并入持有、附近宝可梦和可解析的战场场上名称，分别保存物种与含形态记录。图标可辅助判别形态。L8593 的 recordOwnedOnly 则从空集重建。测试先让仅遇见的个体离场，确认仍为已见，再清进度检查是否只剩持有。

## 证据和验收边界

在项目根目录执行 `node tests/hud-contract.mjs`。需有与[清单](../upstream/source.json)完全一致的本地脚本。测试固定 SHA-256 后只提取选定函数，模拟 MVU、存储、事件目标、输入框和提示接口，不启动原界面、自动更新或真实聊天。升级时重新审查切片与能力变化再更新测试。

|编号|已跑通的模拟场景|仍需隔离酒馆验证|
|---|---|---|
|T01 S01|MVU 读取、副本隔离、断开后命中备份、换聊天默认值、文本回退|当前楼层与 latest 分离、回复左右切换、同名和中文 ID|
|T02 S02|队伍保存、保留外层字段、无效槽、锁和云引用拒绝、拒绝后回滚、返回 false 却报成功|真实锁变动、并发队列、保存中切聊天、重载回读|
|T03 A15|箱位定位、拒绝回滚、移除、重复请求返回 notFound|Phone Suite 身份迁移、重复 ID、云仓同步|
|T04 S03–04|丢弃一件、注入、按 ID 撤销并回读。无注入仍保存，清列表不回滚|真实提示注入位置、事件时序、计时清理和依赖撤销|
|T05 S05|保留旧草稿、选中 XX、无输入框时拦截观察行动的发送请求|真实输入控件、旧 DIY 书名、空设置、世界书副本执行回执|
|T06 S06–07、F01–23|其余为源码追踪，未运行完整宿主|在测试角色卡和两份隔离聊天中验证刷新、重绘、资源加载、缓存清理、更新恢复、浏览器和 Tauri 差异|

模拟通过不能代替酒馆联调。P4 的接口盘点和离线验证可供设计使用，宿主验收仍开放。

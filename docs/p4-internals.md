# P4.2 · 弦九内部函数、调用关系与 DOM 依赖

**建议先拆启动与刷新，再接写操作。** 只替换 render 会漏掉资料初始化和进化写入。只禁用 safeRender 仍会触发旧窗口、全局监听和缓存清理。最小核心必须由明确的启动清单组装，不能运行完整 HUD 再隐藏。

依据 [v6.1.25 固定源码](https://github.com/xianjiu0926/pkm-hud/blob/0b524cb7777a6448adcd8ae5d1e37ae882515ab6/pkm-hud.js)、[版本指纹](../upstream/source.json)、[架构决策](p4-architecture.md)、[功能编号](p4-features.md)和[接口编号](p4-api.md)。下文 L 表示原文件行。F 加四位数字是本次分析编号，区别于功能表的 F01–23。

- **查复用建议**　[874 组分类索引](p4-index.md)按函数名搜索，给出行列、分组、建议、组间出边和入边数。
- **追踪具体调用**　[1837 个逐函数记录](p4-calls.md)列出嵌套父级、匿名回调、直接调用、函数引用和本体 DOM 信号。反查调用者可在调用列搜目标编号。
- **示例**　从 storePkm 查得 F1685。其组内含本体和撤销回调，调用 F1571 hudSend，后者分别走 F0251 保存、F1570 注入。查看具体回调时按父编号查，勿把子函数的代码当成同步执行。

## 1. 统计与分析口径

对校验值一致的本地文件使用 Node 自带 Acorn 8.16.0 作只读 AST 分析，未执行上游脚本。952 个函数声明、885 个函数表达式，共 1837 个函数节点。按位置单列同名函数和同一行多个回调。F0001 外层、外层直接子函数 14 个、runPkmHud 直接子函数 825 个、L1484 注册块中的 34 个 API 方法共 874 组。其余 963 个局部函数和回调归最近的组。分组用于定位改造责任，不能把 874 解释成公开接口数。

|处理建议|组数|组内命中 DOM 或标记|仅沿调用可达|未检出|判定标准|
|---|---:|---:|---:|---:|---|
|留 · 直接复用候选|160|0|0|160|保留原函数体及所需常量和索引，直接调用闭包内也仅落入留组|
|接 · 适配|272|22|43|207|保留契约或主体，明确宿主端口、数据来源、生命周期和下游适配点|
|拆 · 分离职责|136|93|38|5|数据、输入、渲染或多个外部副作用混合，先划分边界|
|界 · 替换旧界面|189|167|8|14|提取展示字段、交互条件和偏好语义，旧节点、样式与事件由剑盾界面接管|
|旧 · 隔离旧路径|117|72|9|36|以旧 DIY 编辑及迁移清理为主，保留证据，先查外部引用再裁剪|
|总计|874|354|98|422|分类属于静态初筛与关键路径复核，尚无整组运行通过结论|

**调用口径**　按函数与块作用域查找标识符直接调用及立即执行函数。函数对去重后得到 2523 条直接边，合并到组并剔除组内边后为 2102 条。调用列不包含普通属性调用、动态分派、变量别名传递、宿主反调、字符串内联事件及运行时加载的脚本。函数值引用与直接调用分列。入边为零可能是外部入口。组内子函数取并集，所以条件分支、异步回调、未触发的旧分支也会计入。不能从边数推断调用次数、时序或死代码。

**DOM 口径**　对 document、遮罩对象、常用选择器、节点属性、观察器、图片与音频、HTML 字面量等做词法筛查。单体 593 个有信号，其中 255 个含识别到的 HTML 字面量。组间通过调用边递推到稳定。普通对象同名属性可能误报，动态键、别名、宿主方法和外部 CSS 可能漏报。宿主与状态列仅标识部分敏感标识符。未检出不证明纯函数、可独立执行或无写入。分类结合模块位置、函数职责、信号、调用及重点路径源码判断，子函数继承组的处置范围。下版应重做语义核对，不能拿 F 号、行号或统计数字作构建匹配规则。

## 2. 启动路径与顶层副作用

|位置|即使不显示旧 HUD 仍需检查的行为|建议|
|---|---|---|
|L1–134、10298–10340|先选宿主 WIN，可能读取 active、执行其他脚本、握手、失败回退 previous|保留宿主可达性判断。独立启动与版本槽，禁止旧缓存接管|
|L136–163|启动会尝试 destroy 旧 __pkmHudScope_v180，统一管理计时、观察器、订阅与中止|复用生命周期思想。先检查已有实例，不能销毁无关实例。卸载时只释放自己注册的项|
|L196–312、1287|数据库初始化、关闭回调、延迟迁移内联图|保留按需读缓存与关闭资源。迁移独立执行，首次只读启动不应批量改数据|
|L987–1031|移除旧 ID 和含特定文本的样式、设置加载标记、重绑锁事件、注入全局样式，部分平台插入 referrer 元素|隔离旧清理与样式，仅迁移锁通知。图片策略优先限于资源请求|
|L1142–1157、1296–1376、1484–1546|首次取数、索引、DIY 同步和通知、全局接口注册|保持先有上下文和状态再开放能力。避免两个窗口重复注册或覆盖已有 API|
|L3529、4035–4043、7964、8668|暴露旧图片错误处理和诊断，地图立即执行块请求删除 pkm_hud_mapcache，文档捕获点击|保留诊断兼容。隔离旧库删除及全局点击拦截，图片失败由新资源层处理|
|L10287–10295|全局异常监听、读取更新缓存、ensureHud、coreReady、等待缓存或 250 ms 后 safeRender|先分离窗口创建与就绪通知。能力就绪、数据就绪、首帧就绪分开验证|
|L10254–10272|safeRender 启动检查更新、事件、轮询、recordSeen、外部 updateDexContext、状态栏、延迟刷新和测量|订阅一次并可销毁。图鉴记录是写入，单独授权其运行阶段。业务初始化不依赖窗口尺寸|

### 不能随渲染一同删除的 11 项加载

F1743 render 的 L9533–9543 连续触发下列加载。第一轮保留原数据来源和失败回退，将加载完成通知改成按资料类型失效。切页后过期结果只更新正确缓存，禁止弹出旧页。

|资料|具体函数|需要处理的下游|
|---|---|---|
|简繁与别名|ensureT2S、ensureItemAlias、ensureAbilityAlias、ensureMoveAlias|三张别名表按需加载，简繁表完成还可能触发附近与地图刷新|
|属性、地区图鉴、徽章|ensureTypeData、ensureRegionalDex、ensureBadgeRules|均可回调 pkmHudRenderCurrent。保留表和完成状态，切断全屏重绘|
|立绘、道具分类|ensurePortraits、ensureItemCategories|分别触发 refreshRelViews、refreshBagLists。局部订阅替代查找旧节点|
|附近特殊标记、地图地点|ensureNearbySpecial、ensureMapLocations|可能重新开附近页、刷新地图或重绘。按地区、资料版本及当前页面核对结果|

L9545–9559 继续处理图片、附近属性和三层遮罩。图片候选和属性结果可复用，扫描旧节点、创建遮罩和绑定指针事件交由新 UI。另查 L5707 ensureFormCryMap，叫声映射完成也会调用 renderPkmForm。

## 3. DOM 依赖的不同性质

下列数字为命中组数，同组可重复出现在不同项。

|信号与代表入口|分析与处置|
|---|---|
|document 134 组，getElementById 92 组，querySelector 65 组|F0235 loadFromMvu 从当前 iframe 和 .mes 取楼层，F0250 写目标也查 .mes。隔离为酒馆宿主读取能力。移除旧 HUD DOM 后仍需这部分宿主信息|
|HTML 标记 192 组，innerHTML 97 组，classList 95 组|字符串生成与实际节点写入分开。前者提取字段、空态、条件，后者改成刷新通知。旧 HTML 不透传给新界面|
|overlay 65 组，pageOverlay 22 组，subOverlay 9 组|三层遮罩还负责返回历史、交互隔离和自动刷新抑制。分别交给导航、焦点和编辑保护，不能用空对象模拟|
|getAttribute 37 组，addEventListener 16 组|data-* 既是交互标识又传槽号、箱名、方向等业务参数。记录字段并重验，禁止把旧控件作为公共操作输入。hudScope.listen 和委托事件另查|
|DOMParser 4 组，Image 3 组|网页资料解析、图片试载也依赖浏览器。保留解析与候选选择，抽离浏览器能力，不能把这些组全部当成旧页面|
|dispatchEvent 2 组|F1559 fillInput 与 sendMessage 面向酒馆输入框。输入、聚焦、选择 XX、发送和跨窗口请求各自验证|

**优先改造的集中点**　hudMsg 有 35 个调用组，clearBack 27 个，resizeFrame 25 个，render 21 个，F0258 pkmHudRenderCurrent 19 个。后者还会调用 render、resizeFrame、pkmPartnerDotsRefresh。优先把消息、导航、测量和刷新分离，再逐一检查直接节点访问。F1575 bindPageInteractions 组内 95 个函数、86 个出边，F1732 hudBindRootDelegation 为 11 个和 34 个，F1743 render 为 16 个和 111 个。三处应按事件行为迁移，不能整块删除。

## 4. 重点业务调用链

### 读、写、刷新

- S01 读取走 loadStatData → loadFromMvu → mergeStat。失败转 loadStatDataLight，再查 MVU、备份、文本和默认值。保留 mergeStat 的字段合并及 loadFromText 的解析规则。显示层必须知道当前来源，缺来源时关闭易覆盖完整状态的写口。
- S02 保存 F0251 有 11 个直接调用组。来源是 A15 的内部资产操作、A29 persist、A34 setTeamSlot、四个具名直接保存函数、F1571 hudSend、F1573 hudRemoveAction 和两处事件组。它先复制状态，出队才用 F0250 找写目标。建议绑定原聊天与回复、核对同一目标、回读关键字段，同时保留 epoch 对旧请求的处理。A30 仅等待已入队写入。
- S06 事件由 pkBindAutoRefresh → pkRefreshData 触发。轮询及观察器经 pkmAutoSchedule 或直接进入 pkmAutoCheck。F1722 静默刷新即使数据相同仍可能补图。保留快照比较、索引同步、等待本地操作的规则。将“有遮罩”替换为编辑和确认状态。切聊天要独立处置旧队列，不能让待处理项永久阻挡新会话读取。

### 六条直接保存路径

|用例|定位与调用|复用边界|
|---|---|---|
|W01 气场|L3559 setActiveAura → inBattle、parseAura、auraRebuild → F0251|复用槽位、战斗和空槽规则。分离同槽关窗、提示与保存回执|
|W02 改类|F1251 pickBagCat → F0251 → done|修改类型后成功失败都可能关窗、clearBack、重建列表。先校验结果再更新分类与焦点|
|W03 手机壳|L6912 pickPhoneCase → F0251|保留缺手机时创建和默认图标语义，移除旧列表及遮罩依赖|
|W04 搭档|F1366 pkmPartnerSave → pkmPartnerObjOf、F0312、ptStatsOf、F1330 ptJoin → F0251|从 data-pt-slot、where、box、dir 解出实体与最多两个方向，改为显式输入。保留统计，不能重新激活 L7395 已停用的自动清零|
|W05 战斗推进|F1732 下的 F1735 回调，L9511 data-bt-speed → F0251|提取四档值与环境字段写入。加载或仅切换焦点不得保存|
|W06 进化意愿|F1743 下的 F1749 回调，L9650 data-evo-toggle → pkmObjOfCard → F0312 → F0251|分离个体定位、拒绝／询问切换、详情更新和图标重载。先核对目标身份|

### 九条同时登记命令的路径

F1571 hudSend 的全部九个直接来源与 C01–09 一致。它同时发起 F0251 和 F1570 hudRefreshInjection。后者通过宿主 setExtensionPrompt 注入并交给 F1565 hudBindCleanup。F1573 按 ID 调用存入数组的 undo 闭包后重新保存和注入。undo 属于动态方法，不能从直接边推断其内容。F1564 超时清理不执行撤销。

|用例|复用的业务步骤|必须隔离的副作用与校验|
|---|---|---|
|C01、02、08|F1685 storePkm、withdrawPkm、moveBoxPkm → getCardPkm → F0312 → 身份和位置处理 → 修改两槽 → F1571 → F0315 hudRecordAssetMutation|F0312 检测冲突、云仓和锁时直接 hudMsg。findBoxSlot 可以创建箱，不能当只读查询。移动通知、保存、注入分别报告。撤销时再检查两槽与资产桥|
|C03、04|equipPkm、unequipPkmByCard → getCardPkm、F0312、库存与携带物变更 → F1571|保留中文名、英文名、类型、图标、数量和旧物回包。addBagItem、removeBagItem 原地写状态，不能在预览调用|
|C05|discardBagItemAsk → discardBagItem → getBagCount、removeBagItem → F1571|确认和数量限制在操作入口重验。撤销通过 addBagItem 恢复。旧页面刷新移除|
|C06、07|createBox、deleteBox → F1571|重名、空名、非空箱校验放在可调用的操作边界。原非空检查位于 openDeleteBoxConfirm，单独引出 deleteBox 会漏检|
|C09|deleteRelAsk → deleteRel → F1571，随后 render、resizeFrame、openPage|保留原记录供撤销，分离立绘偏好与关系数据。返回已选关系附近，避免强制重开页面|

### 草稿、外部插件与版本

- D01、D02 的 F1559 只有两个直接调用组。根委托失败时显示提示，F1373 sendAction 失败却转 sendMessage。提取文本生成与填入，发送单独确认。D03 的世界书命令保留书名、匹配 UID 和内容校验，先解决 diyLorebookValue 对旧控件和历史设置的依赖。
- A15 与 A34 都能到达 F0251，但 A15 是按永久 ID 操作箱位并推进 epoch，A34 只覆盖队伍槽。不能拼成两次写入模拟一次移动。保留外部返回类型，内部业务层补充写后验证和失败原因。
- F0282 hudRefreshDiyVisuals 包含同步、指纹、建索引、预载和重绘。保留前几项，图片就绪与 UI 更新分离。L1317 diySave 仍会写本地 pk_diy，不能因公开编辑标志关闭就假定所有读取链都无副作用。L2340 diyCopyText 还依赖 L2937 diyCopyFallback，不能按 DIY 行号一刀切。
- F21 版本检查、运行槽、角色卡写回与迁移应各自验证。保留版本比较和宿主保存协议作为参考。禁止上游 active 内容接管本项目启动，回退原则见[架构决策](p4-architecture.md)。

## 5. 可复用模块与最小核心

|模块|可保留的规则|接入或拆分要求|
|---|---|---|
|队伍、战场|F0737 parseHP、genderOf、btTeraParse、气场解析|cardFromPkm 还读战斗状态。保留 DTO 的来源位置与空槽语义，分离卡片样式|
|图鉴、资料|pkmFormParse、slugCandidates、pkmDbBuildIndex、pkmDbLookup、parsePkmn、进化元数据|pkmDbLoad 依赖缓存与网络。recordSeen 会更新进度。parseMove 还调用 renderEffect，提取文字与效果规则，避免旧 HTML 进入新组件|
|属性和搭档|F1279 typeMul、ptStatsOf、ptJoin、pkmPartnerFit|typeMul 读 TYPE_CHART，表未就绪可能返回中性 1。F1280 typeChartCalc 从旧表单读写，拆掉表单。pkmPartnerFit 会修改输入，预览用副本|
|地图|normLoc、locSegments、spotMatchMeta、F0876 findSpot、regionOfLocation|需要已初始化的 MAPS 和地点数据。F1673 openPage 中的地区推断要保留。F0896 bindMapViewer 有 26 个函数，提取平移缩放规则，重建手势、标签与弹窗测量|
|图片与邻近|名称规范化、形态候选、附近基础字段解析|F0641 resolvePkmIconRepo 等依赖图片探测。保留候选优先级，失败回退与旧 img 元素解绑。加载回调核对当前实体与视图|
|偏好、诊断|保留设置语义、缓存统计和诊断字段|窗口、主题、图标的旧应用函数可能同时写偏好。只迁移明确需要的键。诊断不输出完整聊天与密钥|

**建议的最小核心验收顺序**

1. 只读启动。模拟宿主提供位置、存储、网络与回收能力，加载默认结构、状态、身份索引和只读查询。检查没有旧浮球、样式、全局点击拦截、缓存删除、角色卡更新或额外实例。
2. 替换刷新出口后验证资料。优先跑属性表、图鉴、地图和图片候选。覆盖网络失败、过期回调、重复加载，验证无旧容器也能取得结果。
3. 分别跑 W02、W05、W06，覆盖具名函数和两类内联事件。测试写入拒绝、兑现 false、目标变化、读回冲突。再跑 C05 与 C01，验证撤销、锁、资产通知、注入失败及跨聊天隔离。
4. 复测 D01–03、外部 34 方法、Phone Suite 和隔离酒馆。原[模拟测试](../tests/hud-contract.mjs)仅覆盖选定源码片段，本次静态盘点没有验证无界面核心可运行。P4.3 先明确操作契约和失效处理，再进入构建规则设计。

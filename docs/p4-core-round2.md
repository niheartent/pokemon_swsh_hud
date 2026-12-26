# P4.5 第二轮 · 弦九业务核心离线对照

**判断**　保留方案 D。固定弦九 v6.1.25 的业务函数后，无原版界面也能完成本轮 6 项直接写入、9 项命令和 34 个公开方法的测试。可以进入宿主联调。发布前仍需解决跨位置撤销、真实存储与公开接口挂载问题。

## 如何理解通过

[首轮](p4-core-experiment.md)从五项操作起步。本轮用[提取器](../tools/core-extract.mjs)和[扩展提取规则](../tools/core-extensions.mjs)分别在两个 VM 中运行上游对照和[候选核心](../src/core-experiment.mjs)。对照保留原处理函数，给页面依赖提供替身。候选跳过渲染，输入由显式参数提供，禁止访问 DOM。双方复用同一上游源码，能发现提取、接线和时序偏差，也可能共同继承上游缺陷。另用固定预期、库存总量和原始存档复原检查约束结果。

[第二轮测试](../tests/core-round2.mjs)每次成功操作都比较可见状态、写入次数、完整提示词、命令正文与显示顺序、资产通知参数，并检查外层和游戏内未知字段。以下为已执行样例，不能推及任意存档或所有选项组合。

## 五个业务域与 15 项操作

|编号|业务|成功路径和补充检查|
|---|---|---|
|W01|训练家气场|激活第 2 槽，战斗中及空槽拦截|
|W02|背包分类|伤药改为道具，保留库存|
|W03|手机壳|无手机时创建一件，换伊布手机壳，再恢复默认|
|W04|搭档培养|保留 HP+5 和速度+3，方向改为速度、特攻。重复方向、超额和不合格个体拦截|
|W05|战斗推进|分别覆盖 3 回合及快速，W 组不发布命令|
|W06|进化意愿|写入拒绝，校验目标身份|
|C01|存入|A 箱第 1 格已有个体，队员进入第 2 格|
|C02|取出|从新箱取回至队伍第 2 格，拒绝已占槽|
|C03|携带、换装|队伍携带伤药换树果，箱内个体携带伤药。拒绝缺货、同物、重要物品|
|C04|卸下|分别从队伍和箱内卸下，空携带拒绝。连同 C03 五次操作逐步核对伤药总数 2、树果总数 1，逆序撤销回到原档|
|C05|丢弃|单次及连续两次，含末件删除与原字段恢复|
|C06|建箱|新箱可参与后续移动，重名拒绝，单独验证撤销|
|C07|删箱|移空后删除和独立撤销。非空箱及名字为“空”的云端引用均拦截|
|C08|跨箱|A 箱第 1 格移入新箱，禁止移到原箱|
|C09|训练家关系|删除友人并完整恢复，缺键拦截|

**训练家和培养**　对照徽章解析与 3+2 合计、背包分类、持有与见过的物种和形态、重置见过记录。使用六项均为 80 的测试种族值，断言 540 档、上限 60、已用 8。此处验证累计值解析与方向编辑，未模拟生成剧情后的长期成长。

**资料**　首轮的 324 个属性组合、953 个招式和 2384 个物品查询继续通过。另固定 31 份文件，覆盖特性、别名、性格、分类、进化、区域图鉴、地图、徽章、手机壳、附近分类、繁简转换、精灵图和叫声映射、立绘索引等。对照加载结果与下列查询，未下载媒体本体。

- 逐名查询 318 条特性和 1315 条图鉴。原文件 dex-list.json 的 count 为 1305，data 实长 1315，去重编号 1028。列表按实际记录遍历，编号数与形态数分开使用，保留原文件。
- 十份世代文件聚合出 1028 个编号、1387 个形态。检查 534 条进化链的加载和首条目标，抽查超级、地区、超极巨化名称解析及洛托姆形态。招式学习表覆盖普通与加热洛托姆、皮卡丘缺失形态回退，共三份，未逐只遍历学习表。
- 九张地图含岛屿共遍历 978 个地点，按名查找全部命中，两侧返回的名称、坐标和地区一致。另验真新镇归关都、若叶村映射若叶镇。未独立校对现实显示位置。

## 公开 API 逐项判断

按[接口表](p4-api.md)读取名称并核对方法集合。两侧均使用上游注册对象的方法体，候选另接快照、持久化与刷新端口。版本 2.12.0，32 项能力标记。61 组成对结果比较直接返回或 Promise、解析后值及最终状态，另测异常分支。未验证全局注册时机、函数形参数量、真实页面事件和其他插件调用链。

|编号|方法|实际检查|
|---|---|---|
|A01|getStatData|改返回副本不污染训练家|
|A02|getNearbyDiagnostics|附近皮卡丘规范化|
|A03|getTeam|队伍槽位和个体 ID|
|A04|getBoxes|箱名、槽位和 ID|
|A05|getPokemon|命中队员及缺失返回 null|
|A06|findPokemonLocations|按 ID 定位到 A 箱|
|A07|getPokemonLock|当前聊天的交易锁|
|A08|isCloudStub|识别 cold 占位|
|A09|ensurePokemonIdentity|保留已有 ID，模拟服务分配新 ID|
|A10|getPokemonIdentity|旧字段与模拟服务检查|
|A11|getPokemonReferenceId|嵌套引用及服务委托|
|A12|getPokemonIdentityDiagnostics|无服务为 null，有服务返回计数|
|A13|scanLegacyPokemonIdentity|无服务为 null，模拟旧档扫描|
|A14|recordAssetMutation|模拟服务收到一次移动记录|
|A15|applyAssetMutation|按 ID 替换、移除、再次移除。保护队伍，重复 ID 零写入|
|A16|getStateRevision|替换前后版本变化|
|A17|getDiyData|本地资料重读和共享库优先级|
|A18|getDiyDataCanonical|本地和模拟规范库读取|
|A19|getDiyPokemonInfo|进化链继承图片、普通物种回退|
|A20|canonicalizeImageRef|去空格、临时地址反查|
|A21|persistImageValue|外链、内联字节、已有及丢失的持久引用|
|A22|resolveImageRef|模拟 Blob 地址、缺失及普通路径|
|A23|refreshDiyAssets|把本地内联图片迁移为同一内容引用，核对 pk_diy 回写|
|A24|hydrateDiyDomOnly|返回值及候选补图信号，未实际补图|
|A25|getSpriteProviders|精灵图来源列表|
|A26|buildPokemonSpriteUrls|各来源普通、闪光和候选地址，未知来源回退|
|A27|reloadDiy|重载调用返回值|
|A28|installDiyBundle|同步跳过、无服务异步拒绝、模拟安装和覆盖参数|
|A29|persist|正常保存，候选忙时拒绝重入|
|A30|flushPendingWrites|正常完成，候选分别等待挂起的 A34 和 W01|
|A31|refreshView|返回值及候选刷新信号，未实际绘制|
|A32|refreshFromMvuSilent|读回外部余额 123|
|A33|refreshFromMvu|再读回外部余额 321|
|A34|setTeamSlot|写入空位，拒绝无效槽、锁和云端引用，失败恢复原队员|

A34 在适配时曾把云端拒绝变成同步异常。已限制业务预检抛错范围，双方都用异步拒绝断言验证。A21–23 使用三字节合成样本、内存事务和模拟临时地址，未验证图片解码、浏览器配额及跨重启持久性。

## 差异和联调门槛

1. 15 项操作分别注入一次写入拒绝，候选均只尝试一次，原档不变，无待执行命令、提示词或资产通知。参数无效的 15 个样例连写入也不发起。首轮 C05 已观察到原版保存失败仍注入提示词，候选坚持写后核验。该原版差异仅在已复现路径成立。
2. 候选不把展示默认值写回原档。末件丢弃撤销保留原自定义字段。重要物品筛选、删箱前验空等原界面限制由业务入口再检。
3. C01、C02、C08 正向移动核对通知，撤销用显式模拟反向登记回执校验身份和反向来源，再检查原始存档。缺少能力时默认拒绝撤销。真实 Phone Suite 的补偿方式与失败恢复仍需确认。
4. 下一轮用隔离测试聊天复核真实 MVU 写后读、切换聊天、提示词登记与清除、跨脚本写入等待、共享库与 IndexedDB 重启恢复。A24、A31 留待视图接入。实验未创建正式 UI，未接触用户聊天。

## 复跑

使用 Node 24.18.0，先按首轮说明备好脚本与三份资料。另按[新增清单](../tests/catalog-baseline.json)的 commit 和相对路径，从 https://raw.githubusercontent.com/xianjiu0926/Pokemon/ 对应提交取得文件，原样存入 upstream 的同名子路径。以下可选 PowerShell 命令只补齐缺失文件，测试会检查每份 SHA-256。

~~~powershell
$manifest = Get-Content tests/catalog-baseline.json -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($name in $manifest.files.PSObject.Properties.Name) {
    $path = Join-Path upstream $name
    if (Test-Path -LiteralPath $path) { continue }
    New-Item -ItemType Directory -Force -Path (Split-Path $path) | Out-Null
    Invoke-WebRequest -UseBasicParsing -Uri "https://raw.githubusercontent.com/xianjiu0926/Pokemon/$($manifest.commit)/$name" -OutFile $path
}
~~~

在仓库根目录离线运行，第二条包含首轮全部断言。

~~~powershell
node tests/hud-contract.mjs
node --expose-internals tests/core-round2.mjs
~~~

本次候选提取片段为 114916 字节，SHA-256 为 e95b2c5a54f234a4db6a2df999d8e7fda2d4963b7c19d6640e82b2ad5f782865。

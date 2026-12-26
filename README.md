# pokemon_swsh_hud

面向 SillyTavern 的宝可梦 HUD 项目，以弦九 HUD 的功能和《宝可梦 剑／盾》的界面与交互为参考。

从 [项目总纲](docs/project-charter.md) 了解设计原则，按 [P0–P8 开发计划](docs/development-plan.md) 查看各阶段目标与验收条件。

设计参考见 [P2 设计语言](docs/p2-design-language.md) 和 [横竖屏、缩放与同行示意](docs/p2-layout.md)。

[P3 独立实验场](lab/index.html) 可在本地浏览器直接打开，运行方法与指标见[实验报告](docs/p3-layout-lab.md)。

P4 参见[弦九功能清单](docs/p4-features.md)和[接口映射、读写与验收](docs/p4-api.md)。

兼容方案见 [P4 架构决策](docs/p4-architecture.md)与 [P4.2 内部依赖分析](docs/p4-internals.md)。查询具体函数可从[分类索引](docs/p4-index.md)进入[逐函数调用表](docs/p4-calls.md)。

P4.3 参见[统一业务接口与操作契约](docs/p4-contracts.md)和[操作明细与验收场景](docs/p4-operations.md)。

P4.4 参见[AST 适配规则与上游差异分析](docs/p4-build.md)和[兼容验证、安装与回滚](docs/p4-upgrade.md)。

P4.5 见[首轮无界面业务核心实验](docs/p4-core-experiment.md)与[第二轮五个业务域、15 项操作和 34 个公开 API 对照](docs/p4-core-round2.md)，含资料来源、复跑方式及真实宿主待验项。

## 项目目录

| 路径 | 用途 |
| --- | --- |
| `src/` | 新项目源码 |
| `docs/` | 讨论确认后的设计和开发文档 |
| `tests/` | 测试 |
| `tools/` | 项目工具 |
| [`upstream/source.json`](upstream/source.json) | 弦九原版脚本的版本、更新地址和 SHA-256 |

## 本地参考资料

以下文件由开发者在本机保存，克隆仓库时不会下载。它们不参与 Git 提交。

| 路径 | 内容 |
| --- | --- |
| `upstream/pkm-hud.js` | 弦九原版脚本 v6.1.25 |
| `upstream/*.json`（除 source.json） | 对应的酒馆助手导入包 |
| `reference/ui_assets/` | 3,066 份 BFLYT 布局、18,597 张 PNG 及 3 份 CSV 索引 |
| `reference/screenshot/` | 17 张原作界面截图 |

查找界面资料时，先从 `layouts_index.csv` 定位布局，再用 `layout_texture_map.csv` 查对应纹理，最后在 `catalog.csv` 查看图片尺寸与格式。三个索引位于 `reference/ui_assets/`。

弦九的更新地址会随上游发布而变化。核对版本时，请将本地脚本的 SHA-256 与版本记录进行比较。

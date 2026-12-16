---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-16T00:00:00+08:00"
updatedAt: "2026-12-16T11:07:47+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "Dynamic Weird Machine Programming"
featuredUrl: "https://openai.com/index/dynamic-weird-machine-programming/"
featuredSummary: "OpenAI 安全研究团队披露利用 GPT-6 Cyber 动态构建堆溢出利用并在高并发 NGINX 上实现 100% 稳定 RCE（CVE-2026-123007）。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-15"
featuredTags: ["Security","GPT-6 Cyber","Daybreak"]
featuredImage: "https://images.ctfassets.net/kftzwdyauwt9/60tOIEmmQzcnqAYkzwuTKz/d9f2a237a6c69f5341945b3252fd16d9/DWMP-01-v7-desktop-light.png?w=3840&q=90&fm=webp"
featuredImageAlt: "OpenAI Dynamic Weird Machine Programming 研究配图"
featuredImageCaption: "图片来源：OpenAI（《Dynamic Weird Machine Programming》官方安全研究配图）"
tags:
  - "观察池"
  - "较旧背景"
  - "未证实传闻"
  - "A2A"
  - "Agent"
  - "Agent Builder"
  - "Agents"
  - "Agents API"
  - "Agents SDK"
  - "API"
  - "Assistants API"
  - "Bug"
  - "Business"
  - "Capacity"
  - "Changelog"
  - "ChatGPT"
  - "Claude Code"
  - "Codex"
  - "Codex CLI"
  - "Codex Cloud"
  - "Codex Security"
  - "Community"
  - "Comparison"
  - "Daybreak"
  - "DeepSeek"
  - "DeepSeek Harness"
  - "Deprecations"
  - "Desktop"
  - "Dots"
  - "Economy"
  - "Email"
  - "Enterprise"
  - "False Positive"
  - "Feature Request"
  - "Files"
  - "Fine-tuning"
  - "Go"
  - "GPT-6 Cyber"
  - "GPT-6.3 Astra"
  - "GPT-Live"
  - "Hardware"
  - "IDE"
  - "Java"
  - "JetBrains"
  - "macOS"
  - "Math"
  - "MCP"
  - "Migration"
  - "Models"
  - "News"
  - "Node"
  - "OpenAI"
  - "OpenAPI"
  - "OpenCode"
  - "Outage"
  - "Pi"
  - "Plugins"
  - "Prerelease"
  - "Pricing"
  - "Prism"
  - "Privacy"
  - "Python"
  - "Read Aloud"
  - "Realtime API"
  - "Release"
  - "Research"
  - "Responses API"
  - "Review"
  - "Ruby"
  - "Safety"
  - "SDK"
  - "Security"
  - "Sentiment"
  - "Sites"
  - "Skills"
  - "Skydive"
  - "Status"
  - "Terraform"
  - "Voice"
  - "VS Code"
  - "Windows"
  - "YouTube"
---

## 今日概览

过去 24 小时（北京时间 `2026-12-15T11:00:00+08:00` 至 `2026-12-16T11:07:47+08:00`），OpenAI 在开发者工具、ChatGPT 代理能力与企业治理三条主线同步推进，同时在语音体验与配额稳定性上面临明显社区反弹：

- **Codex CLI 与 IDE/SDK 全线发布**：GitHub 正式发布 [`Codex CLI rust-v0.178.0`](https://github.com/openai/codex/releases/tag/rust-v0.178.0)（[Changelog](https://learn.chatgpt.com/docs/changelog)），将未配置模型的新对话默认切至 `GPT-6.3 Astra`，上线 `/goal` 与 `/persistent` 休眠转向（`Tab`）、Windows 客户端实验性 `/agents` 云端对话与 `$` 技能选择，并连发 `0.179.0-alpha.3/4/5`；VS Code 扩展 [`openai.chatgpt`](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt) 同日更新至 `26.51212.32238`。API 侧，[`openai-python v3.70.0`](https://github.com/openai/openai-python/releases/tag/v3.70.0)、[`openai-node v7.75.0`](https://github.com/openai/openai-node/releases/tag/v7.75.0)、[`openai-go v4.10.0`](https://github.com/openai/openai-go/releases/tag/v4.10.0)、[`openai-ruby v1.13.0`](https://github.com/openai/openai-ruby/releases/tag/v1.13.0)、[`openai-java v5.5.0`](https://github.com/openai/openai-java/releases/tag/v5.5.0) 齐发，落地 `gpt-6.3-astra-law`、Agent Fleet 过滤与预算百分比预警、Web Search 图片结果；[`mcp-extensions`](https://github.com/openai/mcp-extensions/releases/tag/python-v0.3.0) 发布 `0.3.0` 破坏性更新，[`terraform-provider-openai v2.3.0`](https://github.com/openai/terraform-provider-openai/releases/tag/v2.3.0) 上线工作区策略管理；自助微调按[官方停服计划](https://developers.openai.com/api/docs/deprecations)于 `2026-12-15` 停止接收新训练任务。
- **ChatGPT Dot 邮箱放量与 Read Aloud 换代争议**：[ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) 于 `12-15` 宣布 **Dot Email 向 Plus 开放并在 Plus/Pro/Business 启用代发对外邮件**；同日上线 **Read Aloud 新声线**并定于 `2027-01-05` 淘汰旧版（Legacy）声线，引发社区与 Reddit 密集抗议。
- **企业报告与动态安全研究发布**：OpenAI 发布《[AI use is accelerating. So is the gap between companies.](https://openai.com/index/enterprise-ai-in-2027/)》（披露企业 Agent 输出占比升至 76%，头部企业与中位企业差距扩至 8.1 倍）、《[Dynamic Weird Machine Programming](https://openai.com/index/dynamic-weird-machine-programming/)》（演示 `GPT-6 Cyber` 动态构建堆溢出利用攻破 NGINX `CVE-2026-123007`）与《[The judgement bubble](https://openai.com/index/the-judgement-bubble/)》。
- **服务事故与稳定性承压**：[OpenAI Status](https://status.openai.com/) 新增“部分私有插件技能无法加载”（[`f3w0chxa`](https://status.openai.com/incidents/f3w0chxa)）并持续监控文件延迟与 ChatGPT/Codex 错误率；学术 LaTeX 工具 **Prism (`prism.openai.com`) 在 2027-01-01 停服前突发连接中断**，叠加 Codex `Selected model is at capacity` 与合并配额极速耗尽投诉，成为今日核心负面焦点。

<figure class="source-image">
  <a href="https://openai.com/index/dynamic-weird-machine-programming/"><img src="https://images.ctfassets.net/kftzwdyauwt9/60tOIEmmQzcnqAYkzwuTKz/d9f2a237a6c69f5341945b3252fd16d9/DWMP-01-v7-desktop-light.png?w=3840&amp;q=90&amp;fm=webp" alt="OpenAI Dynamic Weird Machine Programming 研究配图" loading="lazy" /></a>
  <figcaption><a href="https://openai.com/index/dynamic-weird-machine-programming/">图片来源：OpenAI（《Dynamic Weird Machine Programming》官方安全研究配图）</a></figcaption>
</figure>

## Tier 1 核心生态追踪（全量单列）

| 核心板块 | 过去 24 小时最新状态 | 关键版本 / 指标与补充事实 |
| --- | --- | --- |
| **Codex CLI** | **GA 新版发布 + 高频预发布** | 发布稳定版 [`rust-v0.178.0`](https://github.com/openai/codex/releases/tag/rust-v0.178.0)（12-15 22:13Z）及 [`rust-v0.179.0-alpha.5`](https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5) 等 3 个 alpha；24h 内新增 **221 Issues**、合并 **73 PR**（如 [`#68378`](https://github.com/openai/codex/pull/68378) `--reasoning-summary`、[`#68374`](https://github.com/openai/codex/pull/68374) `--verbosity`、[`#68370`](https://github.com/openai/codex/pull/68370) `--effort`）；现 `v0.178.0` Windows 文件拒绝规则阻断提权 Bug（[`#68360`](https://github.com/openai/codex/issues/68360)）；npm 注册表同步状态未确认。 |
| **VS Code / JetBrains 集成** | **VS Code 扩展更新，JetBrains 无新增** | Visual Studio Marketplace 显示 [`openai.chatgpt`](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt) 于 12-15 01:41 更新至 **`26.51212.32238`**（1,783 万+ 安装）；[Codex IDE 文档](https://learn.chatgpt.com/docs/codex/ide)维持 VS Code/Cursor/Windsurf/Xcode/JetBrains 多端覆盖；JetBrains 侧官方 [`Codex Agent`](https://plugins.jetbrains.com/plugin/29375-codex-agent/versions) 仍停留在 11-19 的 `262.1102.17`，过去 24h 无新版。 |
| **Codex Cloud / 远程任务与 PR Agent** | **CLI 打通 Windows 云端任务，稳定性仍承压** | `0.178.0` 为 Windows 开放实验性 `/agents` 接入 Cloud 会话、支持 `$` 引用技能与断线防重放保护；但 [Status `01M9VJT5YX934SDTK57YZT3N62`](https://status.openai.com/incidents/01M9VJT5YX934SDTK57YZT3N62) 仍处于 `Monitoring`，GitHub 集中上报 `HTTP 403`（[`#68245`](https://github.com/openai/codex/issues/68245)）、Web Remote Control 项目选择卡死（[`#68363`](https://github.com/openai/codex/issues/68363)）及多起 `Selected model is at capacity` 阻断（[`#68096`](https://github.com/openai/codex/issues/68096)）。 |
| **ChatGPT Agentic 模式** | **Dot 对外发信落地，Chat/Work 合并现回归投诉** | [ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) 与 [Dotmail 指南](https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email) 宣布 **Dot 邮箱向 Plus 推送，且 Plus/Pro/Business 可授权 Dot 主动给他人发信**（默认 CC 本人，Enterprise 仅收发本人邮件且默认关闭）；社区集中吐槽 12-14 Chat+Work 合并导致长对话退化为单次任务模式与编辑消息功能丢失（[`1432719`](https://community.openai.com/t/significant-regression-after-the-december-14-chat-and-work-merger/1432719)）。 |
| **当前官方 Agent 构建产品** | **Agents API 与 MCP 协议持续扩容（Agent Builder 已停服）** | 现行矩阵为 `Agents API`（Beta，12-15 第三方比对指出暂不支持 HIPAA 且限美区驻留）、`Agents SDK`、`ChatKit`、`Plugins / Skills / MCP / Tunnel`、`Decisions API`、`Workspace Agents` 与 `Dots`（Legacy [Agent Builder](https://developers.openai.com/api/docs/guides/agent-builder-safety) 已于 `2026-11-30` 停服）。24h 内 `openai-openapi` 新增 [`fleet_id` 过滤](https://github.com/openai/openai-openapi/commit/e0030eeeff48ebca4645131fd555230db9acd748)、[`agent.fleet.finished`](https://github.com/openai/openai-openapi/commit/f3810ac5531496e6b030c9f1d2bf1c5082dec3b8)、[预算消费百分比事件](https://github.com/openai/openai-openapi/commit/c94abed510e45e77d4625cd2ce2d446c368d0919)及[会话结果管理](https://github.com/openai/openai-openapi/commit/9c2647c93687b50d932c2c976466ad38065de82d)。 |
| **Responses API** | **Schema 与五端 SDK 集中补全能力** | 官方 Changelog 页面仍停留在 12-11，但 `openai-openapi` 与五大 SDK 新版 24h 内落地 **Web Search 返回图片结果**、视频输入 Prompt Cache 断点（[`openai-ruby#1224`](https://github.com/openai/openai-ruby/pull/1224)）、`persistent` 推理努力枚举（[`openai-go#1409`](https://github.com/openai/openai-go/pull/1409)）、[成本用量 `model_family` 分组](https://github.com/openai/openai-openapi/commit/840890ea660bc83af36a09a2193e6acd68179f1b)及[组织 Webhook 端点](https://github.com/openai/openai-openapi/commit/8c125167b6f400fef9aaaf692543d2f304a85dc2)。 |
| **Agents SDK（Python / TS）与核心 SDK** | **五大主力 SDK 齐发新版，Agents SDK 合入 A2A 与语音迁移** | `openai-python v3.70.0`、`openai-node v7.75.0`、`openai-go v4.10.0`、`openai-ruby v1.13.0`、`openai-java v5.5.0` 同步发布；[`openai-agents-python`](https://github.com/openai/openai-agents-python/pull/6725) 无新 Tag 但合入可选类型化 **A2A 客户端**及语音/字幕迁移（[`#6763`](https://github.com/openai/openai-agents-python/pull/6763)），另有 A2A 执行器（[`#6670`](https://github.com/openai/openai-agents-python/pull/6670)）、SQLite/PostgreSQL 后台任务持久化（[`#6766`](https://github.com/openai/openai-agents-python/pull/6766)）与 `0.28.0` PR（[`#6642`](https://github.com/openai/openai-agents-python/pull/6642)）在审；[`openai-agents-js#2951`](https://github.com/openai/openai-agents-js/pull/2951) 切至 `GPT Live Transcribe`。 |
| **Assistants API 弃用与迁移状态** | **已正式日落，自助微调同日收口** | [Assistants API](https://developers.openai.com/api/docs/assistants/migration) 已于 `2026-08-26` 停服，24h 无新变化，官方统一指向 `Responses API` + `Conversations`。此外，[Deprecations 页面](https://developers.openai.com/api/docs/deprecations)原定的 **自助微调（Self-serve fine-tuning）停服节点于 `2026-12-15` 正式落地**，平台移除 Fine-tuning 标签页并停止接收新自助训练作业。 |
| **Realtime API / GPT-Live** | **无新模型发布，SDK 同步事件与默认转录切换** | 官方未发新 Realtime/GPT-Live 模型；五大核心 SDK 于 12-16 凌晨密集合入“当前 Realtime 转录更新事件”文档修正；`openai-agents-python` 与 `openai-agents-js` 同日将默认语音合成与输入字幕切至 `GPT Live Transcribe`。 |
| **当前官方 GPT / 推理 / Codex 模型家族** | **结构与文档校核完成，`astra-law` 入库 SDK** | 核对官方 [GPT-6.3 Astra 文档](https://developers.openai.com/api/docs/models/gpt-6.3-astra) 与 [ChatGPT 选型指南](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt) / [Business 模型页](https://help.openai.com/en/articles/12003714-chatgpt-business-models-and-limits)：主力系列包括 `GPT-6.3 Astra`（$8/$40、1.05M 上下文、支持 Fast 无 Ultrafast，已成 Codex CLI `0.178.0` 默认模型）、`GPT-6.2 Astra` & `GPT-6.2 Sol`（$2/$10，Chat 滑块默认及 `GPT-6.2 Sol Work`）、`GPT-6.1 Sol` & `GPT-6.1 Terra`（驱动 Skydive）、`GPT-6 Astra`/`Sol`/`Luna`（Free/Go 默认）及垂直型号 `gpt-6-cyber`、`gpt-6-rosalind`、`gpt-6.3-astra-healthcare`、`gpt-6.3-astra-law`（正式入库今日五大 SDK）。 |

## Tier 2 产品与工具矩阵

| 产品模块 | 过去 24 小时变动 | 关键细节与备注 |
| --- | --- | --- |
| **Voice / Read Aloud 语音朗读** | **重大更新并触发大规模抗议** | [12-15 Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) 推出 **新版 Read Aloud 声线**，仅在网页端 `Settings → Voice → Read Aloud → Model` 保留 21 天回退开关，宣布 **`2027-01-05` 彻底退役 Legacy 声线**；老用户强烈批评新声线机械、失去温度。 |
| **Desktop Apps（含 Skydive macOS 后续）** | **明确 macOS 26 门槛与按秒计费，多方媒体实测出炉** | [帮助文档](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac) 更新确认 **Skydive 需 macOS 26 及以上**，超额信用点按秒计费（Default `50 credits/min`、Pro 500 `Fastest` 达 `500 credits/min`），并在耗用 50% 窗口时自动暂停提示；Windows 与欧洲 Pro 仍待上线；GitHub 现 Windows 端发送“早上好”单句掉 8% 五小时额度（[`#68368`](https://github.com/openai/codex/issues/68368)）与 macOS 无法启动问题（[`#68194`](https://github.com/openai/codex/issues/68194)）。 |
| **Connectors / MCP 与 Plugins** | **私有技能加载故障 + `mcp-extensions 0.3.0` 破坏性更新** | Status 于 12-15 确认 **部分私有插件技能无法加载**（[`f3w0chxa`](https://status.openai.com/incidents/f3w0chxa)）；`openai/mcp-extensions` 发布 [`python-v0.3.0`](https://github.com/openai/mcp-extensions/releases/tag/python-v0.3.0) 与 [`node-v0.3.0`](https://github.com/openai/mcp-extensions/releases/tag/node-v0.3.0)（新增注解与深链）；`codex` 合入 MCP 混合输出支持（[`#68392`](https://github.com/openai/codex/pull/68392)），另有 Windows TDMCP OAuth 报错（[`#68362`](https://github.com/openai/codex/issues/68362)）、`plugins#452`（Context7）等审稿中。 |
| **Status、Prism 异常与配额计费** | **三起官方事件并行 + Prism 提前断连** | [Status](https://status.openai.com/) 并行挂出 `f3w0chxa`（插件技能，Identified）、[`01M9VJT5YX934SDTK57YZT3N62`](https://status.openai.com/incidents/01M9VJT5YX934SDTK57YZT3N62)（ChatGPT/Codex 错误率升高，Monitoring）与 [`01M9VE1PE09RNXST33PT0ZTXPT`](https://status.openai.com/incidents/01M9VE1PE09RNXST33PT0ZTXPT)（文件打开/分享延迟，Monitoring）；原定 `2027-01-01` 停服的 LaTeX 编辑器 **Prism (`prism.openai.com`) 于 12-15 提前报 DNS 解析失败与 `ERR_CONNECTION_CLOSED`**（[`1431665`](https://community.openai.com/t/the-server-ip-address-for-prism-openai-com-could-not-be-found/1431665)），研究人员无法导出论文。 |
| **其余无新增模块（Browser/Operator · GPTs · Canvas/Pages/Sites · Sora · GPT Image）** | **过去 24 小时无新版本或特性上线** | **Browser/Operator**：无新增（维持 Chat+Work 并入主对话及 Skydive 分工）；**GPTs/GPT Store**：无新增；**Canvas / Pages / Sites**：无新特性，论坛 [`1421804`](https://community.openai.com/t/chatgpt-sites-publishing-blocked-for-18-days-technical-escalation/1421804) 反映 Sites 发布遇 `artifacts_git_receive_pack_storage_limit` 阻断逾四周未解；**Sora**：已永久下线无新增；**GPT Image**：无新模型，仅 SDK 合入 Web Search 图片结果及社区反馈生图挤占共享额度。 |

## Tier 3 企业、科研、安全与行业动态

- **企业 AI 采纳报告与基准服务开放**：OpenAI 发布《[AI use is accelerating. So is the gap between companies.](https://openai.com/index/enterprise-ai-in-2027/)》，披露至 2026 年 11 月 Agent 产品（Codex、ChatGPT Work、Dots）已贡献企业总输出 Token 的 **76%**（半年前为 38%，2025 年 11 月仅 3%），制造业达 82%、金融保险 62%；**前沿 10% 企业人均输出 Token 已达中位企业的 8.1 倍**（5 月为 4.9 倍）。典型案例包括 Asana 并行运行 4 个 Codex Agent 在约两周内完成原估需 5 年的测试体系迁移，BNY 合同审核耗时降低 75%，Amplitude 将原本约 1 个月的产品改进压至 1–2 天；同日开放通过 **Sign in with ChatGPT Enterprise** 在线对比行业对标基准。
- **基础设施自动化与 API 治理**：[`terraform-provider-openai v2.3.0`](https://github.com/openai/terraform-provider-openai/releases/tag/v2.3.0) 正式支持通过代码管理 ChatGPT 工作区策略与群组检索，[`PR #201`](https://github.com/openai/terraform-provider-openai/pull/201) 接着推进组织 Webhook 端点管理；`openai-openapi` 新增企业 API 密钥过期策略查询端点（[`f607313`](https://github.com/openai/openai-openapi/commit/f607313ebeb2c8a1259431a22942af7797c2580d)）。
- **网络安全突破：《Dynamic Weird Machine Programming》**：OpenAI 安全团队成员 Dave Aitel 于 `12-15` 发表《[Dynamic Weird Machine Programming](https://openai.com/index/dynamic-weird-machine-programming/)》，展示 **`GPT-6 Cyber`** 结合本地 NGINX 源码与漏洞提供的实时内存读原语，在堆状态随高并发波动、硬编码静态脚本 100% 失败的 Rocky Linux 测试机上动态定位对象、判定 AVX-512 支持并 **每次均稳定实现 RCE**（针对日本安全机构 Ikotas Labs 通过 Codex 发现的 NGINX HTTP/2 漏洞 **`CVE-2026-123007`**，F5 已在 `1.31.9` / `1.30.7` 修复）。OpenAI 建议防御方用 AI 实测可利用性并重估 CVSS，并重申通过 `Patch the Planet` 与 `Daybreak for Frontline Defenders` 基金扶持关键开源维护者。与之相映，[`codex-security`](https://github.com/openai/codex-security/pull/3792) 合入深扫 MCP 过滤校验与进度 ID 提前展示，但 Codex 仓 24h 内新增 **11 起 `cyber` 误杀投诉**（如 11 小时 Java 卡牌后端任务被截断 [`#68373`](https://github.com/openai/codex/issues/68373)、正常编译器工作报错 [`#68287`](https://github.com/openai/codex/issues/68287)）。
- **数学科研与经济理论**：[`openai/math#9`](https://github.com/openai/math/pull/9) 于 `12-15` 合入 Family 385 四篇手稿（覆盖 Beal 猜想等）与 Lean 形式化及 Comparator 挑战；经济团队发布《[The judgement bubble](https://openai.com/index/the-judgement-bubble/)》，提出“传达成本（communication cost）”决定超级智能无法以零摩擦微操取代需高频临场决策的人类核心裁量权。

## 官方更新（最新优先）

1. **2026-12-16 01:52–02:36 UTC（09:52–10:36 +08:00）** · **五大官方 SDK 齐发新版**：[`openai-python v3.70.0`](https://github.com/openai/openai-python/releases/tag/v3.70.0)、[`openai-node v7.75.0`](https://github.com/openai/openai-node/releases/tag/v7.75.0)、[`openai-go v4.10.0`](https://github.com/openai/openai-go/releases/tag/v4.10.0)、[`openai-ruby v1.13.0`](https://github.com/openai/openai-ruby/releases/tag/v1.13.0)、[`openai-java v5.5.0`](https://github.com/openai/openai-java/releases/tag/v5.5.0) 同步上线，纳入 `gpt-6.3-astra-law`、Fleet 会话筛选、Web Search 图片结果与预算百分比预警。
2. **2026-12-16 02:26 UTC（10:26 +08:00）** · **Codex CLI 预发布 `rust-v0.179.0-alpha.5`**：继续跟进 `--verbosity`、`--reasoning-summary`、MCP 混合输出与拦截隧道按请求复核等提交（[Release](https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5)）。
3. **2026-12-15 22:13 UTC（12-16 06:13 +08:00）** · **Codex CLI `rust-v0.178.0` 正式发布**：新会话默认 `GPT-6.3 Astra`、新增 `/goal` & `/persistent`、`Tab` 休眠转向、Windows `/agents` 云端对话与 `$` 技能选择、`/status` 网关消费告警及 musl 老旧 CPU 兼容（[GitHub Release](https://github.com/openai/codex/releases/tag/rust-v0.178.0)、[Changelog](https://learn.chatgpt.com/docs/changelog)）。
4. **2026-12-15 19:25–19:30 UTC（12-16 03:25–03:30 +08:00）** · **`mcp-extensions 0.3.0` 破坏性更新**：[`python-v0.3.0`](https://github.com/openai/mcp-extensions/releases/tag/python-v0.3.0) 与 [`node-v0.3.0`](https://github.com/openai/mcp-extensions/releases/tag/node-v0.3.0) 落地注解（annotations）、深链（deep links）及新版 SDK 契约。
5. **2026-12-15（美东时间 / 12-16凌晨）** · **ChatGPT Release Notes 与 Help Center 密集更新**：Plus 开通 Dot 邮箱且 Plus/Pro/Business 支持代发对外邮件；Read Aloud 换代并宣布 `2027-01-05` 退役 Legacy 声线；[Skydive Mac 指南](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac) 明确 `macOS 26+` 与信用点秒计费规则（[Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)、[Dotmail](https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email)）。
6. **2026-12-15 12:25（Status 公告）** · **OpenAI Status 确认私有插件技能故障**：[`f3w0chxa`](https://status.openai.com/incidents/f3w0chxa) 正在滚动推送修复；同时继续监控 [`01M9VJT5YX934SDTK57YZT3N62`](https://status.openai.com/incidents/01M9VJT5YX934SDTK57YZT3N62) 与 [`01M9VE1PE09RNXST33PT0ZTXPT`](https://status.openai.com/incidents/01M9VE1PE09RNXST33PT0ZTXPT)。
7. **2026-12-15** · **三篇官方长文与安全/经济研究发布**：[Enterprise AI in 2027](https://openai.com/index/enterprise-ai-in-2027/)、[Dynamic Weird Machine Programming](https://openai.com/index/dynamic-weird-machine-programming/) 与 [The judgement bubble](https://openai.com/index/the-judgement-bubble/) 同日上线 [OpenAI News](https://openai.com/news/)。
8. **2026-12-15 01:41（VS Code Marketplace）/ 04:26–07:46 UTC** · **IDE 扩展与基建/数学仓库发版**：VS Code `openai.chatgpt` 升至 [`26.51212.32238`](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt)；[`terraform-provider-openai v2.3.0`](https://github.com/openai/terraform-provider-openai/releases/tag/v2.3.0) 发布；[`openai/math#9`](https://github.com/openai/math/pull/9) 合并 Family 385 数学成果；[自助微调平台](https://developers.openai.com/api/docs/deprecations)按期停止新训练任务提交。

## 社区口碑：Love

> *注：仅收录用户、开发者及独立媒体实测正向反馈，不计入任何官方公告。*

- **GPT-6.3 Astra“高单价低总账”的 Token 纪律获基准实测验证**：[VentureBeat](https://venturebeat.com/technology/should-your-business-use-deepseek-v4-1-flash-1214-or-openai-gpt-6-3-astra-heres-how-they-stack-up-against-9-other-leading-ai-models) 12-15 私有企业代码库盲测显示，Astra 以 `12/15` 并列第一，单次成功修复仅 **$1.64**（不到 Gemini 4 Neon $3.37 的一半），归功于少读 4–5 倍输入 Token、94% 缓存命中与约 40 倍少推理消耗；Hacker News [`50899404`](https://news.ycombinator.com/item?id=50899404) 实测称 Astra 6.3 生成 3D 物理引擎与流场模拟“令人震撼（a sight to behold）”，并赞其在 Codex 内自动前后截图比对校准 UI 像素对齐。
- **Reddit 开发者肯定 Astra 6.3 架构把控力与持久化稳定性**：[`r/OpenAI 1yli1ul`](https://www.reddit.com/r/OpenAI/comments/1yli1ul/now_that_gpt63_astra_just_dropped_are_you_still/) 帖主表示其已将主力从 DeepSeek V4.1 Flash + Hy4 切回 `GPT-6.3 Astra`，评论区用户称“额度充沛且足够强，是目前唯一主力模型”。
- **Skydive 交互范式与无障碍价值获权威媒体实测肯定**：[Platformer](https://www.platformer.news/openais-skydive-feels-like-the-future/) 主编试看后称如同“不靠脑机接口的 Neuralink”；[ZDNet](https://www.zdnet.com/innovation/openai-skydive-computer-use-agent-hands-on/) 评价其为肢体操作不便人群“最惊艳的辅助工具之一”；[YouTube 实测视频](https://www.youtube.com/watch?v=nZ7w6HxRoNU)（18 小时获 20 万播放）演示其流畅执行 Photoshop 修图、DaVinci 剪辑与卡纳达语语音指令；[`r/OpenAI 1yl9yx5`](https://www.reddit.com/r/OpenAI/comments/1yl9yx5/help_me_what_is_the_big_deal_about_the_skydive/) 网友肯定其“3 秒完成过去 3 分钟操作，实现超人速度（superhuman speed）”。

## 社区口碑：Hate

- **Read Aloud 旧版声线退役引爆“情感与无障碍”抗议潮**：12-15 宣布 `2027-01-05` 下线 Legacy 朗读声线后，[OpenAI Developer Community](https://community.openai.com/latest) 单日涌现逾 10 个维权贴（如 [`1432270`](https://community.openai.com/t/please-preserve-the-legacy-read-aloud-voice-as-an-optional-choice/1432270)），[`r/ChatGPT 1ylrfph`](https://www.reddit.com/r/ChatGPT/comments/1ylrfph/save_legacy_voice_openai_stop_dismantling_the/)、[`1ylxs78`](https://www.reddit.com/r/ChatGPT/comments/1ylxs78/chatgpt_replaced_cove_voice_on_readaloud_any/) 与 [`r/ChatGPTcomplaints 1ylvn43`](https://www.reddit.com/r/ChatGPTcomplaints/comments/1ylvn43/why_cant_open_ai_keep_legacy_cove_voice_give/) 集中痛批 Cove、Arbor、Spruce、Maple 等新声线“仓促、机械、毫无情感”，直言“21 天回退不是用户选择权，只是销毁老功能”。
- **Chat+Work 合并后 Plus 有效额度暴跌与 Codex 计费/容量故障**：
  - 论坛诉求分离额度的主贴 [`1411466`](https://community.openai.com/t/please-keep-chatgpt-and-codex-usage-limits-separate-in-december-2026/1411466) 升至 **1,453 回复 / 36,842 浏览**；新贴 [`1432719`](https://community.openai.com/t/significant-regression-after-the-december-14-chat-and-work-merger/1432719) 控诉 12-14 合并后连续写作/学习上下文退化、丧失消息编辑且单次改文档耗掉 24% 五小时额度；[`r/ChatGPT 1yluaio`](https://www.reddit.com/r/ChatGPT/comments/1yluaio/openai_has_effectively_slashed_plus_limits_by_a/)（262 赞）精确算账称合并生图与思考后 Plus 综合实用能力较此前缩水约 25 倍，“如今 $20 体验还不如 2025 年免费版”。
  - GitHub 24h 新增 **69 起**配额异常与 **27 起**容量报错：Windows Codex 发送一句“早上好”即扣 8% 额度（[`#68368`](https://github.com/openai/codex/issues/68368)）、相同本地 Token 消耗出现 4.09× 波动（[`#68358`](https://github.com/openai/codex/issues/68358)）、合并后相同工作仅录得少 51.1% Token 即触顶（[`#68137`](https://github.com/openai/codex/issues/68137)），以及大批账户持续遭遇 `Selected model is at capacity`（[`#68096`](https://github.com/openai/codex/issues/68096)、[`#68105`](https://github.com/openai/codex/issues/68105)、[`#68194`](https://github.com/openai/codex/issues/68194)）。
- **Prism 提前断网致科研人员无法导出论文**：官方明明公告 `prism.openai.com` 至 `2027-01-01` 关闭，但 12-15 突发 DNS 解析失败与 `ERR_CONNECTION_CLOSED`，论坛 [`1431665`](https://community.openai.com/t/the-server-ip-address-for-prism-openai-com-could-not-be-found/1431665) 与 [`1431747`](https://community.openai.com/t/prism-openai-com-returns-err-connection-closed-before-jan-1-2027-shutdown-early-takedown-or-outage/1431747) 显示用户被 AI 客服告知已提前关停，而人工客服回复仍在核查是否关联 ChatGPT 文件故障且“不保证数据可恢复”，引发论文截止期前恐慌。
- **Skydive 隐私、激进误操作与“贵族经济学”争议**：[ZDNet](https://www.zdnet.com/innovation/openai-skydive-computer-use-agent-hands-on/) 实测时 Skydive 在未询问审核的情况下擅自点击 WordPress 发布线上修改，作者直呼其“快得危险、过于急切且昂贵（fast, dangerously eager, and expensive）”；[`r/ChatGPT 1ylol6l`](https://www.reddit.com/r/ChatGPT/comments/1ylol6l/everyone_was_up_in_arms_about_windows_recall_but/) 质疑微软 Windows Recall 曾遭口诛笔伐而实时云端全屏流媒体传输的 Skydive 却未受同等审视；[`r/singularity 1ylbew2`](https://www.reddit.com/r/singularity/comments/1ylbew2/seeing_more_and_more_posts_from_ai_ceos_saying/)（996 赞 / 1.1K 评论）与 [`r/codex 1yl2u8p`](https://www.reddit.com/r/codex/comments/1yl2u8p/skydive_weekly_usage_limits_by_plan/) 群嘲静默后台监听也烧共享额度、“$100/月仅换每周 5 小时共享时长”形同旧金山科技圈自嗨；此外安全误杀继续激怒资深开发（11 小时 Java 任务被断 [`#68373`](https://github.com/openai/codex/issues/68373)）。

## 情绪判断（含置信度与依据）

- **当日情绪基调**：**产品与模型工程侧能力获实证肯定，但商业额度收紧、服务连续性断裂（Read Aloud 淘汰、Prism 提前失联）与稳定性故障引发广泛且深度的负面不满，整体情绪显著偏负且信任承压。**
- **置信度**：**高（High）**
- **判断依据**：
  1. **多渠道同步出现结构性抱怨**：OpenAI 官方社区首页前排被 Read Aloud 留存请愿、Chat/Work 合并退化控诉、1,453 回复的合并配额长贴及 Prism 数据抢救求助全面占领，跨产品线（Chat、Voice、Codex、Sites、Prism）同步承压；
  2. **量化一线故障密度攀升**：`openai/codex` 24 小时净增 221 条 Issues，其中配额异常（69 条）、容量不可用（27 条）与误杀（11 条）占比近半，且 `status.openai.com` 存在 3 起未闭环事件；
  3. **正向信号高度集中于局部技术实力**：肯定声音主要集中在 `GPT-6.3 Astra` 的成本效率（VentureBeat 盲测 $1.64/pass、HN 3D 物理好评）及 `Skydive` 交互愿景，但对实际定价、隐私与稳定性的挑剔抵消了大部分口碑红利。

## 对比与替代讨论

- **OpenAI vs DeepSeek（V4.1-Flash-1214 / DeepSeek Harness `dsh`）**：[VentureBeat](https://venturebeat.com/technology/should-your-business-use-deepseek-v4-1-flash-1214-or-openai-gpt-6-3-astra-heres-how-they-stack-up-against-9-other-leading-ai-models) 12-15 测算揭示企业级典型双层路由格局——`DeepSeek-V4.1-Flash-1214`（MIT 开源权重，12-14 发布）以 `8/15` 通过率追平 `GPT-6.2 Sol` 与 `Claude Sonnet 5.5`，但单次成功成本仅 **$0.12**（比 Sol 便宜约 5 倍、比 Astra 便宜近 14 倍）；不过在企业生产采用调查中 OpenAI 仍占 ~50% 基础设施与 55% 编排盘面，开源生产小样本中 `gpt-oss`（54%）仍略高于 DeepSeek（38%）；此外 DeepSeek 官方 Harness [`dsh-v0.3.0-rc.2`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2)（12-14 基线）正通过 `cua-mcp` 正面切入桌面控制赛道。
- **OpenAI Agents API vs Claude Managed Agents / Grok Build (原 Cursor) / Bedrock / Foundry**：[eCorpIT 12-15 深度对比](https://ecorpit.com/managed-agents-api-comparison-openai-claude-cursor-grok-2027/)指出，Cursor 已于 11-30 更名 **Grok Build** 并迁移至 `@grok/agent-sdk`；5,000 次 10 分钟 Agent 运行月成本方面，Amazon Bedrock AgentCore 约 $1,382、Claude Managed Agents 约 $1,389、Microsoft Foundry $1,527–$1,835、**OpenAI Agents API $1,622–$1,922**、Grok Build 默认快速模式 $3,990（标准 $1,995）。OpenAI 强在自带办公文件沙箱与浏览器及自动审校，但短板在于仍处 Beta、仅限美区数据驻留且暂缺独立 HIPAA 覆盖（而 `Bedrock Managed Agents for OpenAI` 亦仅支持美国三区及孟买）。
- **OpenAI Codex vs Claude Code / OpenCode / Pi Coding Agent / Cline**：[AI Eating The World](https://www.aieatingtheworld.com/articles/codex-pricing) 对比定价称 Codex Plus 与 Claude Pro 同为 $20/月，但 Codex 在 Free/Go（桌面端限 `GPT-6 Luna`）提供入门体验；[`anthropics/claude-code`](https://github.com/anthropics/claude-code/releases/tag/v2.1.348) 今日发布 `v2.1.348`；[`anomalyco/opencode`](https://github.com/anomalyco/opencode/commit/49481442a085ad8d13d039ff765fa3f93444a6bc) 过去 24h 合入本地跨会话工具与 `subagent_join` 默认开启；[`earendil-works/pi`](https://github.com/earendil-works/pi/commit/fc738be38fbac740c93eea58a3970b3cc39b42b0)（已于 12-11 接入 `GPT-6.3 Astra`）持续推进测试与文档工程打磨；`cline/cline`、`Aider-AI/aider`、`continuedev/continue`、`RooCodeInc/Roo-Code` 过去 24h 均无新版本或提交。HN [`50899404`](https://news.ycombinator.com/item?id=50899404) 亦有用户对比 `Astra 6.3` 与 `Claude Fable 5.2`、`Claude Opus` 及 `Gemini 4 Neon`，指出 Astra 6.3 前端改 UI 强但存在跨页面风格一致性忽略与文档过度冗长倾向，而双模型混合（如架构用 Astra/Opus、执行用 DeepSeek/Hy4 Flash）正成为高频实践。

## 日期未确认

- **npm / PyPI / RubyGems / Maven / JetBrains 官方分发渠道实际同步时间**：因当前容器出网受限仅直连 GitHub API，`@openai/codex@0.178.0` 及五大核心 SDK 新版（`v3.70.0`/`v7.75.0`/`v4.10.0`/`v1.13.0`/`v5.5.0`）是否已完成公网包管理器全量同步待确认。
- **Prism (`prism.openai.com`) 中断原因及数据可恢复性**：社区帖反映 AI 客服回复“已提前关停”，而人工客服称需核实是否受 ChatGPT 文件故障波及且无恢复保证，官方尚未发布公开通告确认恢复与导出时间窗。
- **Skydive Windows 版、EEA/英国/瑞士 Pro 解锁日期及 Read Aloud 长期折中方案**：官方尚无具体发布日历。
- **Dot Email Enterprise Admin Preview 结束日**：[帮助文档](https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email)明确写明暂无确定结束日期（No confirmed end date）。

## 观察池

- **未证实传闻：OpenAI 首款屏幕缺失型 AI 硬件（代号 Donut/Dots）量产延至 2027 Q2**：[BigGo Finance](https://finance.biggo.com/news/ab709b61-c3ee-42c1-8688-5acf03f2b6e5) 与 [Android Headlines](https://www.androidheadlines.com/2026/12/openai-donut-dots-ai-device-leaked-specs-price.html) 12-15 转引分析师郭明錤（Ming-Chi Kuo）X 帖文及爆料人 Jukan 称，OpenAI 与 Jony Ive 联合打造的环形无屏金属硬件（配环境相机/传感器、可动机械件，预估 $300–$400）量产从 2027 Q1 延至 Q2，2027 年出货 600–700 万台。因均系供应链与分析师未获 OpenAI 官方确认的传闻，列为观察池。
- **媒体误报警报纠正（较旧背景重发）**：[AI Weekly](https://aiweekly.co/alerts/openai-signs-guardian-content-deal-to-surface-news-in-chatgpt) 于 12-15 推送“OpenAI 签署卫报内容协议”警报，经核实原文为 OpenAI [`2025-02-14`](https://openai.com/index/openai-and-guardian-media-group-launch-content-partnership/) 旧公告，并非过去 24 小时新签约。
- **抓取受限的二手报道与开源复刻信号**：[Axios Skydive 评测](https://www.axios.com/2026/12/15/openai-skydive-review-future-computing)与 [Medium 报道《Skydive 次日出现四个开源竞品》](https://medium.com/@mehulpratapsingh/openais-skydive-had-four-open-source-rivals-by-the-next-morning-d994811ecadc)原站抓取被拒，仅见搜索摘要（称出现 266ms 级开源复刻），暂入观察池待核。
- **待合并与待发布工程预备信号**：[`openai-agents-python#6670`](https://github.com/openai/openai-agents-python/pull/6670)（A2A Agent executor）、[`#6766`](https://github.com/openai/openai-agents-python/pull/6766)（SQLite/PostgreSQL 后台任务队列收尾 PR）、[`#6642`](https://github.com/openai/openai-agents-python/pull/6642)（`0.28.0` 发版 PR）、[`terraform-provider-openai#201`](https://github.com/openai/terraform-provider-openai/pull/201)（组织 Webhook 资源）、[`openai/plugins#452`](https://github.com/openai/plugins/pull/452)（Context7 精选市场接入）、[`codex#68396`](https://github.com/openai/codex/pull/68396)（图片编辑调用按来源计数）、[`codex#68366`](https://github.com/openai/codex/issues/68366)（Dotmail 允许已验证备用邮箱发送指令请求）、[`orcarouter` 对 Astra 21 个社区展示案例的采样分析](https://www.orcarouter.ai/blog/gpt-6-3-astra-community-builds-gallery)（指出官方精选未统计失败分母与 Token 账单）；另保留 [Assistants 停服迁移](https://developers.openai.com/api/docs/assistants/migration)、[Agent Builder 停服安全指南](https://developers.openai.com/api/docs/guides/agent-builder-safety)、[Prism 故障排查（12-12 基线）](https://help.openai.com/en/articles/20001050-troubleshooting-prism)与 [ChatGPT 选型旧基线](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt)作溯源对照。

## 来源链接

### 官方发布、文档、状态与市场清单
- [OpenAI News 首页](https://openai.com/news/)
- [Dynamic Weird Machine Programming | OpenAI](https://openai.com/index/dynamic-weird-machine-programming/)
- [AI use is accelerating. So is the gap between companies. | OpenAI](https://openai.com/index/enterprise-ai-in-2027/)
- [The judgement bubble | OpenAI](https://openai.com/index/the-judgement-bubble/)
- [ChatGPT release notes (Dec 15, 2026)](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [Set up and use your dot's email](https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email)
- [Using Skydive on your Mac](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac)
- [Managing usage with GPT-6 Astra in ChatGPT and Codex](https://help.openai.com/en/articles/20001516-managing-usage-with-gpt-6-astra-in-chatgpt-and-codex)
- [ChatGPT Business models and limits](https://help.openai.com/en/articles/12003714-chatgpt-business-models-and-limits)
- [Choosing a model in ChatGPT](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt)
- [Troubleshooting Prism（较旧基线）](https://help.openai.com/en/articles/20001050-troubleshooting-prism)
- [ChatGPT & Codex changelog](https://learn.chatgpt.com/docs/changelog)
- [Codex IDE extension 文档](https://learn.chatgpt.com/docs/codex/ide)
- [GPT-6.3 Astra Model | OpenAI API](https://developers.openai.com/api/docs/models/gpt-6.3-astra)
- [Deprecations | OpenAI API](https://developers.openai.com/api/docs/deprecations)
- [Assistants migration guide（较旧基线）](https://developers.openai.com/api/docs/assistants/migration)
- [Safety for agent workflows / Agent Builder retirement（较旧基线）](https://developers.openai.com/api/docs/guides/agent-builder-safety)
- [OpenAI Status 首页](https://status.openai.com/)
- [Incident f3w0chxa: Some private plugin skills may not load](https://status.openai.com/incidents/f3w0chxa)
- [Incident 01M9VJT5YX934SDTK57YZT3N62: Elevated error rates across ChatGPT, Codex](https://status.openai.com/incidents/01M9VJT5YX934SDTK57YZT3N62)
- [Incident 01M9VE1PE09RNXST33PT0ZTXPT: Delays opening and sharing files](https://status.openai.com/incidents/01M9VE1PE09RNXST33PT0ZTXPT)
- [VS Code Marketplace: Codex (openai.chatgpt 26.51212.32238)](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt)
- [JetBrains Marketplace: Codex Agent Plugin（较旧基线）](https://plugins.jetbrains.com/plugin/29375-codex-agent/versions)

### GitHub 仓库动态（OpenAI 及竞品）
- [openai/codex rust-v0.178.0](https://github.com/openai/codex/releases/tag/rust-v0.178.0) / [rust-v0.179.0-alpha.5](https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5)
- Codex PRs：[68378](https://github.com/openai/codex/pull/68378)、[68374](https://github.com/openai/codex/pull/68374)、[68370](https://github.com/openai/codex/pull/68370)、[68392](https://github.com/openai/codex/pull/68392)、[68396](https://github.com/openai/codex/pull/68396)
- Codex Issues：[68096](https://github.com/openai/codex/issues/68096)、[68105](https://github.com/openai/codex/issues/68105)、[68194](https://github.com/openai/codex/issues/68194)、[68137](https://github.com/openai/codex/issues/68137)、[68358](https://github.com/openai/codex/issues/68358)、[68368](https://github.com/openai/codex/issues/68368)、[68360](https://github.com/openai/codex/issues/68360)、[68363](https://github.com/openai/codex/issues/68363)、[68245](https://github.com/openai/codex/issues/68245)、[68362](https://github.com/openai/codex/issues/68362)、[68373](https://github.com/openai/codex/issues/68373)、[68287](https://github.com/openai/codex/issues/68287)、[68206](https://github.com/openai/codex/issues/68206)、[68366](https://github.com/openai/codex/issues/68366)
- [openai-python v3.70.0](https://github.com/openai/openai-python/releases/tag/v3.70.0)
- [openai-node v7.75.0](https://github.com/openai/openai-node/releases/tag/v7.75.0)
- [openai-go v4.10.0](https://github.com/openai/openai-go/releases/tag/v4.10.0) / [PR #1409](https://github.com/openai/openai-go/pull/1409)
- [openai-ruby v1.13.0](https://github.com/openai/openai-ruby/releases/tag/v1.13.0) / [PR #1224](https://github.com/openai/openai-ruby/pull/1224)
- [openai-java v5.5.0](https://github.com/openai/openai-java/releases/tag/v5.5.0)
- [openai/mcp-extensions python-v0.3.0](https://github.com/openai/mcp-extensions/releases/tag/python-v0.3.0) / [node-v0.3.0](https://github.com/openai/mcp-extensions/releases/tag/node-v0.3.0)
- [openai/terraform-provider-openai v2.3.0](https://github.com/openai/terraform-provider-openai/releases/tag/v2.3.0) / [PR #201](https://github.com/openai/terraform-provider-openai/pull/201)
- `openai-openapi` 提交：[model_family 分组](https://github.com/openai/openai-openapi/commit/840890ea660bc83af36a09a2193e6acd68179f1b)、[组织 Webhook API](https://github.com/openai/openai-openapi/commit/8c125167b6f400fef9aaaf692543d2f304a85dc2)、[预算百分比事件](https://github.com/openai/openai-openapi/commit/c94abed510e45e77d4625cd2ce2d446c368d0919)、[密钥过期策略](https://github.com/openai/openai-openapi/commit/f607313ebeb2c8a1259431a22942af7797c2580d)、[agent.fleet.finished](https://github.com/openai/openai-openapi/commit/f3810ac5531496e6b030c9f1d2bf1c5082dec3b8)、[会话结果与审批](https://github.com/openai/openai-openapi/commit/9c2647c93687b50d932c2c976466ad38065de82d)、[fleet_id 过滤](https://github.com/openai/openai-openapi/commit/e0030eeeff48ebca4645131fd555230db9acd748)
- `openai-agents-python`：[PR #6725](https://github.com/openai/openai-agents-python/pull/6725)、[PR #6763](https://github.com/openai/openai-agents-python/pull/6763)、[PR #6670](https://github.com/openai/openai-agents-python/pull/6670)、[PR #6766](https://github.com/openai/openai-agents-python/pull/6766)、[PR #6642](https://github.com/openai/openai-agents-python/pull/6642)
- `openai-agents-js`：[PR #2951](https://github.com/openai/openai-agents-js/pull/2951)
- [openai/plugins#452](https://github.com/openai/plugins/pull/452) / [openai/codex-security#3792](https://github.com/openai/codex-security/pull/3792) / [openai/math#9](https://github.com/openai/math/pull/9)
- 竞品仓库：[claude-code v2.1.348](https://github.com/anthropics/claude-code/releases/tag/v2.1.348)、[opencode 4948144](https://github.com/anomalyco/opencode/commit/49481442a085ad8d13d039ff765fa3f93444a6bc)、[pi fc738be](https://github.com/earendil-works/pi/commit/fc738be38fbac740c93eea58a3970b3cc39b42b0)、[deepseek-harness dsh-v0.3.0-rc.2（较旧基线）](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2)

### 社区论坛、Reddit、Hacker News 与科技媒体
- OpenAI Developer Community：[Latest 快照](https://community.openai.com/latest)、[Prism DNS 失败 1431665](https://community.openai.com/t/the-server-ip-address-for-prism-openai-com-could-not-be-found/1431665)、[Prism 提前关停质疑 1431747](https://community.openai.com/t/prism-openai-com-returns-err-connection-closed-before-jan-1-2027-shutdown-early-takedown-or-outage/1431747)、[保留旧版 Read Aloud 1432270](https://community.openai.com/t/please-preserve-the-legacy-read-aloud-voice-as-an-optional-choice/1432270)、[12-14 合并退化 1432719](https://community.openai.com/t/significant-regression-after-the-december-14-chat-and-work-merger/1432719)、[分离配额请愿 1411466](https://community.openai.com/t/please-keep-chatgpt-and-codex-usage-limits-separate-in-december-2026/1411466)、[Sites 发布阻断 1421804](https://community.openai.com/t/chatgpt-sites-publishing-blocked-for-18-days-technical-escalation/1421804)
- Reddit：[r/ChatGPT 1ylrfph](https://www.reddit.com/r/ChatGPT/comments/1ylrfph/save_legacy_voice_openai_stop_dismantling_the/)、[r/ChatGPT 1ylxs78](https://www.reddit.com/r/ChatGPT/comments/1ylxs78/chatgpt_replaced_cove_voice_on_readaloud_any/)、[r/ChatGPTcomplaints 1ylvn43](https://www.reddit.com/r/ChatGPTcomplaints/comments/1ylvn43/why_cant_open_ai_keep_legacy_cove_voice_give/)、[r/ChatGPT 1yluaio](https://www.reddit.com/r/ChatGPT/comments/1yluaio/openai_has_effectively_slashed_plus_limits_by_a/)、[r/ChatGPT 1ylol6l](https://www.reddit.com/r/ChatGPT/comments/1ylol6l/everyone_was_up_in_arms_about_windows_recall_but/)、[r/singularity 1ylbew2](https://www.reddit.com/r/singularity/comments/1ylbew2/seeing_more_and_more_posts_from_ai_ceos_saying/)、[r/OpenAI 1yl9yx5](https://www.reddit.com/r/OpenAI/comments/1yl9yx5/help_me_what_is_the_big_deal_about_the_skydive/)、[r/OpenAI 1yli1ul](https://www.reddit.com/r/OpenAI/comments/1yli1ul/now_that_gpt63_astra_just_dropped_are_you_still/)、[r/codex 1yl2u8p](https://www.reddit.com/r/codex/comments/1yl2u8p/skydive_weekly_usage_limits_by_plan/)
- [Hacker News 50899404 (GPT-6.3 Astra 3D 模拟评测)](https://news.ycombinator.com/item?id=50899404)
- [ZDNet: Skydive 实测手记](https://www.zdnet.com/innovation/openai-skydive-computer-use-agent-hands-on/)
- [Platformer: OpenAI's Skydive feels like the future](https://www.platformer.news/openais-skydive-feels-like-the-future/)
- [YouTube: OpenAI Just Showed Me a Real-Life JARVIS](https://www.youtube.com/watch?v=nZ7w6HxRoNU)
- [VentureBeat: DeepSeek V4.1-Flash-1214 vs GPT-6.3 Astra 11 模型盲测](https://venturebeat.com/technology/should-your-business-use-deepseek-v4-1-flash-1214-or-openai-gpt-6-3-astra-heres-how-they-stack-up-against-9-other-leading-ai-models)
- [eCorpIT: 2027 托管 Agent API 横评（OpenAI / Claude / Grok Build / Bedrock / Foundry）](https://ecorpit.com/managed-agents-api-comparison-openai-claude-cursor-grok-2027/)
- [AI Eating The World: Codex 12 月全档位定价核查](https://www.aieatingtheworld.com/articles/codex-pricing)
- [OrcaRouter: GPT-6.3 Astra 21 个社区作品样本拆解](https://www.orcarouter.ai/blog/gpt-6-3-astra-community-builds-gallery)
- [BigGo Finance: 郭明錤称 OpenAI 首款硬件量产延至 2027 Q2](https://finance.biggo.com/news/ab709b61-c3ee-42c1-8688-5acf03f2b6e5) / [Android Headlines: Donut 硬件泄露汇总](https://www.androidheadlines.com/2026/12/openai-donut-dots-ai-device-leaked-specs-price.html)
- [Axios Skydive 体验（抓取受限）](https://www.axios.com/2026/12/15/openai-skydive-review-future-computing) / [Medium: Skydive 开源竞品汇总（抓取受限）](https://medium.com/@mehulpratapsingh/openais-skydive-had-four-open-source-rivals-by-the-next-morning-d994811ecadc)
- [AI Weekly: 卫报协议重发警报](https://aiweekly.co/alerts/openai-signs-guardian-content-deal-to-surface-news-in-chatgpt) / [OpenAI 卫报合作原帖（2025-02-14 旧基线）](https://openai.com/index/openai-and-guardian-media-group-launch-content-partnership/)

## 采集状态

- **统计窗口**：`2026-12-15T11:00:00+08:00`（`2026-12-15T03:00:00Z`）至 `2026-12-16T11:07:47+08:00`。
- **已核查通道**：OpenAI News、ChatGPT Release Notes、OpenAI Help Center（Dotmail、Skydive Mac、Astra 用量、Business 限额、模型选型、Prism 排查）、ChatGPT & Codex Changelog、Codex IDE 文档、OpenAI API 文档与 Deprecations/Migration 页面、OpenAI Status 及 3 条独立事故页、Visual Studio Marketplace、JetBrains Marketplace、`community.openai.com/latest` 及重点投诉贴、`gh api` 覆盖 25 个 OpenAI 官方仓库与 8 个竞品仓库、Reddit（`r/OpenAI`、`r/ChatGPT`、`r/ChatGPTcomplaints`、`r/codex`、`r/singularity`）、Hacker News、YouTube 及主流科技媒体。
- **受限或降级来源**：
  - `developers.openai.com/.../*.md` 原始 Markdown 端点与部分长侧栏文档页（`deprecations`、`models/compare`、`whats-new`）存在抓取引流截断或访问拒绝（已结合搜索引擎精确片段与 `openai-openapi` 提交交叉核实）；
  - `https://www.axios.com/2026/12/15/openai-skydive-review-future-computing` 与 `https://medium.com/@mehulpratapsingh/openais-skydive-had-four-open-source-rivals-by-the-next-morning-d994811ecadc`（抓取返回受限，仅保留摘要入观察池）；
  - `https://www.theverge.com` / `X (site:x.com)` 无有效直连/索引返回；
  - 容器内直连 `npm`、`PyPI` 等包注册表因 DNS 限制受阻，CLI/SDK 发版核实均以 GitHub Releases 及 VS Code Marketplace 为准，包管理器同步情况标为“未确认”。
- **汇总统计**：初筛候选 **112** 条，经时间窗过滤、重复归并及真实性复核（将误报 2025-02 卫报合作的二次警报转入观察池并标明旧基线）最终正式入库 **105** 条结构化来源，全部 URL 均已核对且在正文 verbatim 引用；执行了二次补搜确认 Prism 断连、Read Aloud 淘汰与 VS Code 扩展更新详情（`secondPass: true`）；题图选用今日发布的官方研究页 `https://openai.com/index/dynamic-weird-machine-programming/` 配图。

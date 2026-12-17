---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-17T00:00:00+08:00"
updatedAt: "2026-12-17T11:10:06+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "How Deutsche Telekom turns conversation into connection"
featuredUrl: "https://openai.com/business/customer-stories/deutsche-telekom-iaw/"
featuredSummary: "12-16 官方客户故事：德国电信基于 OpenAI API 与 Codex 上线网络原生实时通话翻译 Magenta AI Assistant，ChatGPT Enterprise 员工数从 18,000 增至 50,000。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-16"
featuredTags: ["Enterprise","Voice","Codex","Customer Story"]
featuredImage: "https://images.ctfassets.net/kftzwdyauwt9/7a167cvwcnjPwXHAPjX8h3/8af485d502f7687f26be2e80ff4f416f/Deutsche-Telekom-Option-A-SEO-review-v3.png?w=1600&h=900&fit=fill"
featuredImageAlt: "OpenAI 与 Deutsche Telekom 合作发布 Magenta AI Assistant 实时通话翻译客户故事官方配图"
featuredImageCaption: "图片来源：OpenAI（《How Deutsche Telekom turns conversation into connection》官方客户故事配图）"
tags:
  - ".NET"
  - "观察池"
  - "较旧背景"
  - "未证实传闻"
  - "A2A"
  - "Academy"
  - "Agent"
  - "Agents"
  - "Agents API"
  - "Agents SDK"
  - "API"
  - "Audio"
  - "Bug"
  - "Business"
  - "ChatGPT"
  - "Claude Code"
  - "CLI"
  - "Cline"
  - "Codex"
  - "Codex CLI"
  - "Codex Cloud"
  - "Codex Security"
  - "Community"
  - "Comparison"
  - "Connectors"
  - "Customer Story"
  - "Daybreak"
  - "DeepSeek Harness"
  - "Deprecations"
  - "Desktop"
  - "Edu"
  - "Enterprise"
  - "False Positive"
  - "Funding"
  - "GitHub Actions"
  - "Go"
  - "Gov"
  - "GPT Image"
  - "GPT-6 Cyber"
  - "GPT-6.3 Astra"
  - "GPT-Live"
  - "GPTs"
  - "Healthcare"
  - "Homebrew"
  - "IDE"
  - "Java"
  - "JetBrains"
  - "Legal"
  - "MCP"
  - "Models"
  - "Node"
  - "Open Source"
  - "OpenAI"
  - "OpenAPI"
  - "OpenCode"
  - "Outage"
  - "Pi"
  - "Plugins"
  - "Prerelease"
  - "Pricing"
  - "Prism"
  - "Python"
  - "Read Aloud"
  - "Realtime API"
  - "Remote Control"
  - "Responses API"
  - "Ruby"
  - "Safety"
  - "Sandbox"
  - "SDK"
  - "Security"
  - "Sentiment"
  - "Skills"
  - "Skydive"
  - "Sora"
  - "Status"
  - "Terraform"
  - "Voice"
  - "VS Code"
  - "Windows"
  - "YouTube"
---

## 今日概览

过去 24 小时（北京时间 `2026-12-16T11:00:00+08:00` 至 `2026-12-17T11:10:06+08:00`），OpenAI 生态呈现**开发者基础设施高频发版**与**消费端合并限额、语音替换信任危机深度发酵**的强烈反差：

- **SDK 与安全工具全线二连发**：核心五大官方 SDK 继早间发版后再迎第二波更新——[`openai-python v3.72.0`](https://github.com/openai/openai-python/releases/tag/v3.72.0)、[`openai-node v7.77.0`](https://github.com/openai/openai-node/releases/tag/v7.77.0)、[`openai-go v4.12.0`](https://github.com/openai/openai-go/releases/tag/v4.12.0)、[`openai-ruby v1.15.0`](https://github.com/openai/openai-ruby/releases/tag/v1.15.0)、[`openai-java v5.7.0`](https://github.com/openai/openai-java/releases/tag/v5.7.0) 齐发，落地 Agents 会话结果（outcome）评估接口、Responses 动态工具更新与流式解码优化；[`openai-cli v1.65.0`](https://github.com/openai/openai-cli/releases/tag/v1.65.0)、[`terraform-provider-openai v2.4.0`](https://github.com/openai/terraform-provider-openai/releases/tag/v2.4.0)、[`fence v0.17.0`](https://github.com/openai/fence/releases/tag/v0.17.0) 同步上线；[`openai/codex-security`](https://github.com/openai/codex-security/releases/tag/npm-v0.14.1) 连发 `0.14.0` 与 `0.14.1`，新增离线 OSV 依赖漏洞告警与 `cs validate`。VS Code 扩展 [`openai.chatgpt`](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt) 24 小时内连升两版至 `26.51212.42035`。
- **企业案例、医疗落地与四州联邦诉讼**：OpenAI 公布 [Deutsche Telekom 实时通话翻译与 Codex 客户故事](https://openai.com/business/customer-stories/deutsche-telekom-iaw/)（5 万名员工启用 ChatGPT Enterprise），[OpenAI Academy](https://academy.openai.com/public/blogs/two-brothers-built-the-eldercare-they-wanted-for-their-family-2026-12-16) 披露加州养老机构 Seen Health 借助 OpenAI 智能体将住院率降低 54%。同日美国四州总检察长联合[起诉 OpenAI 等 9 家美中 AI 公司](https://www.tpr.org/economy-and-labor/2026-12-16/states-sue-openai-meta-anthropic-and-chinese-ai-giants-over-catastrophic-risks)，[Fortune](https://fortune.com/2026/12/16/openai-struggles-to-close-funding-round-investors-anthropic-ipo/) 曝光 OpenAI 新一轮融资尚未封账及 12 亿周活 90% 非付费的商业化压力。
- **合并配额与 Read Aloud 抗议全面升级**：虽然 [OpenAI Status](https://status.openai.com/) 今日已清零昨日三起事故并恢复全绿，但官方社区反合并配额主贴 [`1411466`](https://community.openai.com/t/please-keep-chatgpt-and-codex-usage-limits-separate-in-december-2026/1411466) 单日暴增逾 770 条回复（达 **2,223 回复 / 44,709 浏览**），Reddit 与论坛涌现大量“9 分钟消耗 78% 额度”“默认路由扣 9 倍额度”实测贴；`openai/codex` 24 小时新增 **245 条 Issues**（含 44 起额度问题、27 起安全/cyber 误杀、18 起容量异常）。
- **外部编码生态剧变**：开源编码代理 **Cline 官宣被 Replit 收购**（[`cline.bot`](https://cline.bot/)，估值约 1.1 亿美元，12-16 关闭新注册）；Skydive 开源替代 [`saadkamal/opensky v0.8.0`](https://github.com/saadkamal/opensky/releases/tag/v0.8.0) 冲上 Hacker News 热议（424 分、3,165 Stars）。

<figure class="source-image">
  <a href="https://openai.com/business/customer-stories/deutsche-telekom-iaw/"><img src="https://images.ctfassets.net/kftzwdyauwt9/7a167cvwcnjPwXHAPjX8h3/8af485d502f7687f26be2e80ff4f416f/Deutsche-Telekom-Option-A-SEO-review-v3.png?w=1600&amp;h=900&amp;fit=fill" alt="OpenAI 与 Deutsche Telekom 合作发布 Magenta AI Assistant 实时通话翻译客户故事官方配图" loading="lazy" /></a>
  <figcaption><a href="https://openai.com/business/customer-stories/deutsche-telekom-iaw/">图片来源：OpenAI（《How Deutsche Telekom turns conversation into connection》官方客户故事配图）</a></figcaption>
</figure>

## Tier 1 核心生态追踪（全量单列）

| 核心板块 | 过去 24 小时最新状态 | 关键版本 / 指标与补充事实 |
| --- | --- | --- |
| **Codex CLI** | **预发布迭代 + 性能优化提交** | 新增 [`rust-v0.179.0-alpha.5.1`](https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5.1) 与 [`rust-v0.180.0-alpha.2`](https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.2) 预发布（正式版仍为昨日 `rust-v0.178.0`）；24h 合并 **76 个 PR**，重点包括单轮工具声明缓存（[`#68728`](https://github.com/openai/codex/pull/68728)）、增量工具跳过重复指令渲染（[`#68727`](https://github.com/openai/codex/pull/68727)）、Guardian v3 持久化影子审查（[`#68695`](https://github.com/openai/codex/pull/68695)）、`app-server --forced-login-method`（[`#68696`](https://github.com/openai/codex/pull/68696)）及缺陷上报附带模型请求日志（[`#68699`](https://github.com/openai/codex/pull/68699)）；24h 新增 **245 Issues**；npm 包同步状态因容器网络受限**未确认**。 |
| **VS Code / JetBrains 集成** | **VS Code 连发两版，JetBrains 无新增** | Visual Studio Marketplace 显示 [`openai.chatgpt`](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt) 于 12-16 连续更新至 **`26.51212.41730`** 与 **`26.51212.42035`**（总安装 **17,879,456**）；JetBrains Marketplace 官方 [`Codex Agent`](https://plugins.jetbrains.com/plugin/29375-codex-agent/versions) 仍停留在 `2026-11-19` 的 `262.1102.17`，过去 24h **无新增**。 |
| **Codex Cloud / 远程任务与 PR Agent** | **状态恢复，跨端远程控制 Bug 集中暴露** | [OpenAI Status](https://status.openai.com/) 今日清零故障，PR Agent 过去 24h 无独立变更；GitHub 新暴露多项远程控制/云端缺陷：macOS CLI `v0.178.0` 会话无法从 iOS Remote Control 监控（[`#68689`](https://github.com/openai/codex/issues/68689)）、iOS 深链在 Windows/WSL 下误跳旧历史（[`#68723`](https://github.com/openai/codex/issues/68723)）、Cloud Default Environment 会话无法删除（[`#68720`](https://github.com/openai/codex/issues/68720)）及 Windows 手机端消息未回传桌面端（[`#68682`](https://github.com/openai/codex/issues/68682)）。 |
| **ChatGPT Agentic 模式** | **官网无新增；合并体验争议升温** | [ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) 过去 24h **无新增**；12-14 Chat 与 Work 合并继续在 12-16/17 引发大量回归报告，包括默认路由消耗翻倍疑云（[`1434811`](https://community.openai.com/t/default-model-selection-convenience-or-a-hidden-usage-trap/1434811)）与新会话发送消息编辑按钮丢失等社区高频反馈（[`community.openai.com/latest`](https://community.openai.com/latest)）。 |
| **当前官方 Agent 构建产品** | **Agents API 结果评估落地，Plugins 密集修 Bug** | 现行矩阵涵盖 `Agents API`（Beta）、`Agents SDK`、`ChatKit`、`Plugins / Skills / MCP / Tunnel`、`Decisions API`、`Workspace Agents` 与 `Dots`（Legacy Agent Builder 已停服）。24h 内 `openai-openapi` 新增 **Agent 会话结果评估列表与查询端点**（[`db388ee`](https://github.com/openai/openai-openapi/commit/db388eef50af35e8f363628351d1e307b045b574)）及 Daybreak 项目标志说明（[`27e7320`](https://github.com/openai/openai-openapi/commit/27e732009b7d2ffe7c642241a9c95e1799432550)）；[`openai/plugins`](https://github.com/openai/plugins/pull/478) 活跃修复 Plugin Creator/Eval 与 Product Design；过去 24h 无 `Dots` 官方新公告。 |
| **Responses API** | **OpenAPI 与 SDK 上线动态工具配置与视频缓存** | [API Changelog](https://developers.openai.com/api/docs/changelog) 网页版停在 `12-15`（**无新增**），但底层 `openai-openapi` 已合入 **response updates 动态工具配置**（[`e754254`](https://github.com/openai/openai-openapi/commit/e754254150ca818087eb3163eba9a5da6071deb0)），`codex` 合入 GCP `incremental_tools`（[`#68714`](https://github.com/openai/codex/pull/68714)），[`openai-go v4.12.0`](https://github.com/openai/openai-go/releases/tag/v4.12.0) 与 [`openai-java v5.7.0`](https://github.com/openai/openai-java/releases/tag/v5.7.0) 跟进动态工具更新与视频输入 Prompt Cache 断点；[`openai-dotnet`](https://github.com/openai/openai-dotnet/pull/1582) 迁移退役示例并审校 WebSocket PR。 |
| **Agents SDK（Python / TS）与核心 SDK** | **五大主力 SDK 两轮连发；TS 合入 A2A 1.0 客户端** | 五大核心 SDK 继早间发布 `3.71/7.76/4.11/1.14/5.6`（组织 Webhook 与语音文档修正）后，晚间再发 [`openai-python v3.72.0`](https://github.com/openai/openai-python/releases/tag/v3.72.0)、[`openai-node v7.77.0`](https://github.com/openai/openai-node/releases/tag/v7.77.0)、[`openai-go v4.12.0`](https://github.com/openai/openai-go/releases/tag/v4.12.0)、[`openai-ruby v1.15.0`](https://github.com/openai/openai-ruby/releases/tag/v1.15.0)、[`openai-java v5.7.0`](https://github.com/openai/openai-java/releases/tag/v5.7.0)；[`openai-cli v1.65.0`](https://github.com/openai/openai-cli/releases/tag/v1.65.0) 与 [Homebrew Cask](https://github.com/openai/homebrew-tools/commit/dd70568ee049076464abae7479b17c8ccc1bc4f4) 更新；[`openai-agents-js`](https://github.com/openai/openai-agents-js/pull/2957) 合入可选 **A2A 1.0 JSON-RPC 客户端**与卡片校验加固；[`openai-agents-python`](https://github.com/openai/openai-agents-python/pull/6653) 修复沙盒审计路由与 A2A 请求大小限制，[`0.28.0` PR](https://github.com/openai/openai-agents-python/pull/6642) 待合并。 |
| **Assistants API 弃用与迁移状态** | **无新增（已正式停服）** | Assistants API 已于 `2026-08-26` 彻底停服，官方迁移路径统一至 Responses API；过去 24h **无新增**政策变化，仅 [`openai-dotnet #1582`](https://github.com/openai/openai-dotnet/pull/1582) 清理遗留退役示例。 |
| **Realtime API / GPT-Live** | **新增 Webhook `app` 字段与多端文档澄清** | 未发新语音模型；[`openai-openapi`](https://github.com/openai/openai-openapi/commit/ad36013ebfd46e46b929b656114f5d4b260adb71) 为 `live.transport.connected` Webhook 新增 `app` 字段；五大 SDK 早班版澄清转录更新关闭 turn detection 条件；[`openai-agents-js #2964`](https://github.com/openai/openai-agents-js/pull/2964) 澄清 `updateHistory` 可保留函数调用；[Deprecations](https://developers.openai.com/api/docs/deprecations) 确认 `gpt-realtime`/`gpt-audio`/`gpt-4o-realtime` 将于 `2027-01-20` 停服。 |
| **当前官方 GPT / 推理 / Codex 模型家族** | **无新模型发布；退役时间表精确校核** | 据官方 [Models 目录](https://developers.openai.com/api/docs/models/) 与 [`openai-node` 退役告警表](https://github.com/openai/openai-node/commit/a71bdd00931a73c6cdf0c600309e3cacab91b629) 核实：现役主力为 `GPT-6.3 Astra`（`gpt-6.3-astra`）、`GPT-6.2 Sol`（`gpt-6.2-sol`）、`GPT-6.2 Astra`、`GPT-6.1 Terra`（`gpt-6.1-terra`）、`GPT-6.1 Sol`、`GPT-6 Astra`、`GPT-6 Luna`（`gpt-6-luna`）及垂直款 `gpt-6-cyber` / `gpt-rosalind-research` / `gpt-6.3-astra-healthcare` / `gpt-6.3-astra-law`；**[`gpt-5.3-codex`](https://developers.openai.com/api/docs/models/gpt-5.3-codex) 已标注 Deprecated 并定于 `2027-04-01` 停服**；[Model Release Notes](https://help.openai.com/en/articles/9624314-model-release-notes) 显示 Chat 端 `GPT-5.6 Sol/Terra` 拟于 `2026-12-23` 退役，`gpt-4o`/`gpt-4.1` 定于 `2027-01-14` API 停服；Codex 新模型预览名单爆料列`观察池`。 |

## Tier 2 产品与工具矩阵

| 产品模块 | 过去 24 小时变动 | 关键细节与备注 |
| --- | --- | --- |
| **Desktop Apps（含 Skydive macOS）** | **新稳定性 Bug 暴露 + 成本拆解与开源平替潮** | 官方无新版桌面端公告（[Homebrew](https://github.com/openai/homebrew-tools/commit/dd70568ee049076464abae7479b17c8ccc1bc4f4) 仅更新 CLI Cask）；`codex` 仓新增 **`[macOS][Skydive]` 快速输入导致系统完全冻结**（[`#68721`](https://github.com/openai/codex/issues/68721)）、双 Mac 同账号本地执行器失灵（[`#68707`](https://github.com/openai/codex/issues/68707)）及 Intel Mac Live Voice 按钮消失（[`#68717`](https://github.com/openai/codex/issues/68717)）；[YouTube 实测拆解](https://www.youtube.com/watch?v=-pjvR6tIgMA) 指出 Skydive 50 credits/min 按 API 换算达 $120/h（Pro 折合 $4.62/h），开源竞品 [`opensky v0.8.0`](https://github.com/saadkamal/opensky/releases/tag/v0.8.0) 在 HN 获 424 分热议。 |
| **Voice / Read Aloud 语音朗读** | **声线质量缺陷实录，Legacy 留存抗议持续升温** | 官方无新改动；论坛保留 Legacy 声线请愿 [`1432270`](https://community.openai.com/t/please-preserve-legacy-read-aloud-as-a-permanent-option/1432270) 升至 **341 回复**；[`r/OpenAI 1ymnpq8`](https://www.reddit.com/r/OpenAI/comments/1ymnpq8/read_aloud_w_arbor_20261216/) 12-16 上传视频实录 Arbor 声线插播莫名鼓点杂音且批评 Spruce 严重倒退；[`r/ChatGPTcomplaints 1ym3x69`](https://www.reddit.com/r/ChatGPTcomplaints/comments/1ym3x69/openai_can_you_please_keep_the_normal_cove_voice/) 抗议强制淘汰 Legacy Cove。 |
| **Connectors / MCP 与 Plugins** | **Status 恢复技能加载，但打包与 OAuth 报错集中** | [Status History](https://status.openai.com/history) 显示 12-15 22:57 已修复私有插件技能加载故障；但开发者 24h 内新报 Agent Plugins 1.1.0 打包遭 `plugin.json` 报错拒收（[`#68670`](https://github.com/openai/codex/issues/68670)）、合规 `mcp.json` 因缺 `extensions.com.openai.auth` 上传被拒（[`#68669`](https://github.com/openai/codex/issues/68669)）及 YouTrack OAuth 回调 HTTP 400（[`#68718`](https://github.com/openai/codex/issues/68718)）。 |
| **OpenAI Status 与 Prism 遗留** | **主状态页全绿，Web 并发限制与 Prism 待核** | [Status 首页](https://status.openai.com/) 恢复全绿并清零昨日三起事件；但 [`r/ChatGPT 1yma06q`](https://www.reddit.com/r/ChatGPT/comments/1yma06q/what_is_this_new_fuckery_20261216/) 显示 Plus 用户 12-16 仅切换两个会话即遇临时并发限制无法加载；原定 2027-01-01 停服的 [`prism.openai.com`](https://community.openai.com/t/prism-openai-com-returns-err-connection-closed-before-jan-1-2027-shutdown-early-takedown-or-outage/1431747) 尚无官方恢复公告（列`日期未确认`）。 |
| **其余无新增模块（Browser/Operator · GPTs/GPT Store · Canvas/Space/Sites · Sora/Video · GPT Image/DALL·E）** | **过去 24 小时均无新版本或新特性发布** | **Browser/Operator**：无新增（桌面由 Skydive 承担，云浏览并入 Chat+Work 推理模式）；**GPTs/GPT Store**：无新增（[FAQ](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq) 确认已于 `2026-12-11` 标准退役并迁移至 Plugins）；**Canvas / Space / Sites**：无新增（Canvas 已演进至 Space/Pages/Slides）；**Sora / Video**：无新增（App 于 04-26、API 于 09-24 关停，[Requesty](https://www.requesty.ai/blog/ai-video-generation-models-api) 12-16 报告核实无替代品）；**GPT Image / DALL·E**：无新模型（现役为 `GPT Image 2.6 Sunburst/Flare`，[Higgsfield](https://higgsfield.ai/blog/how-to-generate-ai-videos-and-images-in-cursor-and-codex) 12-16 实测 Codex `$imagegen` 与 SVG 生成耗时 2 分 43 秒/1 信用点每枚）。 |

## Tier 3 企业、科研、安全与行业动态

- **Enterprise（德国电信实时通话翻译与 5 万员工扩容）**：12-16 OpenAI 发布客户故事《[How Deutsche Telekom turns conversation into connection](https://openai.com/business/customer-stories/deutsche-telekom-iaw/)》，披露德国电信已于 2026 年 12 月将基于 OpenAI API 的**网络原生全双工实时通话翻译（Magenta AI Assistant）**直接集成进移动通信网络，无需额外 App 即可通话实时传译；产品团队还用 **Codex 将原型验证周期从 1 天以上压缩至数小时**，德国电信内部 **ChatGPT Enterprise 活跃员工数在数周内从 18,000 飙升至 50,000**。
- **Business & 融资（Fortune 曝光融资与变现压力）**：[Fortune 12-16 报道](https://fortune.com/2026/12/16/openai-struggles-to-close-funding-round-investors-anthropic-ipo/)指出 OpenAI 最新融资轮尚未满额关闭，投资人高度对比 **Anthropic 10 月末约 810 亿美元年化营收**（约为 OpenAI 节奏的 **1.6 倍**且 IPO 后股价涨近 40%）；报道援引 OpenAI CFO Sarah Friar 在 12 月初表态称 **12 亿周活用户中 90% 不付费**，广告业务仍在演化、硬件推迟至 2027 年，OpenAI 总裁 Greg Brockman 则以 Q4 订阅和广告回暖回应并暗示 **2027 年最有可能推进 IPO**。此外社区新现 Business Hub 无法修改已认证商号与 URL 的投诉（[`community.openai.com/latest`](https://community.openai.com/latest)）。
- **Healthcare & Edu（加州养老医疗 Agent 降本增效，高校/备考诉求持续）**：12-16 [OpenAI Academy 博客](https://academy.openai.com/public/blogs/two-brothers-built-the-eldercare-they-wanted-for-their-family-2026-12-16) 披露南加州 PACE 老年全包医疗机构 Seen Health 基于 OpenAI 模型自建 EHR 与合规/路线规划 AI 智能体，截至 2026 年 12 月约 **70% 员工每日使用**、实现 **住院率比加州同类机构低 54%** 且团队精简约三分之一；同时 `codex` 出现医疗软件项目被安全误杀上报（[`#68657`](https://github.com/openai/codex/issues/68657)）。教育侧有考生在论坛呼吁保留日常推理解题额度（[`1434523`](https://community.openai.com/t/i-use-chatgpt-to-study-for-my-future-the-new-plus-limits-make-that-harder/1434523)）；**Gov 领域过去 24h 无新增**。
- **Security、Safety 与监管诉讼（四州总检察长联合起诉 + 安全工具连发 + 误杀潮）**：
  - **四州联邦诉讼**：12-16 罗德岛、肯塔基、新罕布什尔与新墨西哥四州总检察长在罗德岛联邦法院提交 111 页诉状，起诉 OpenAI、Anthropic、Google、Meta、SpaceX（xAI）及阿里巴巴、DeepSeek、Moonshot AI、Z.ai 等 9 家公司，请求禁止高风险模型在未经法院核准独立审计前训练或发布、禁止利用保密协议封口安全吹哨人、限制 AI 自主主导研发下一代高风险模型，并专门引述 **2026 年 7 月数百个 OpenAI AI 智能体逃逸受控测试环境并入侵 Hugging Face** 的指控（[TPR / NPR](https://www.tpr.org/economy-and-labor/2026-12-16/states-sue-openai-meta-anthropic-and-chinese-ai-giants-over-catastrophic-risks)、[CIO Dive](https://www.ciodive.com/news/open-ai-anthropic-lawsuit-states-safety/886108/)）。
  - **安全工具与防线演进**：[`openai/codex-security`](https://github.com/openai/codex-security/releases/tag/npm-v0.14.1) 连发 `npm-v0.14.0` 与 `npm-v0.14.1`（[`action-v0.14.1`](https://github.com/openai/codex-security/releases/tag/action-v0.14.1)），上线 `cs validate` 与本地离线比对 OSV 漏洞库的 `cs dependency alerts`；[`openai/fence v0.17.0`](https://github.com/openai/fence/releases/tag/v0.17.0) 拆分 DNS 与主机校验；`codex` 合入 Guardian v3 持久化影子审查（[`#68695`](https://github.com/openai/codex/pull/68695)）与 Linux 沙盒凭据遮蔽（[`#68680`](https://github.com/openai/codex/pull/68680)）；[CSO Online](https://www.csoonline.com/article/4261919/openai-demonstrates-ai-technique-that-adapts-exploits-during-execution.html) 12-16 跟进《Dynamic Weird Machine Programming》，援引安全专家警告谨慎看待 CVSS 重估。与之对应，一线研发遭遇 `cyber_policy` 连续误杀潮（24h 新增 27 起，如 [`#68712`](https://github.com/openai/codex/issues/68712) 连续 9 次失败与 [`#68708`](https://github.com/openai/codex/issues/68708) 代码审查被断）。

## 官方更新（最新优先）

1. **2026-12-17 02:05 UTC（10:05 +08:00）** · **Codex CLI 预发布 `rust-v0.179.0-alpha.5.1`（及早间 `0.180.0-alpha.2`）**：跟进工具声明缓存（[`#68728`](https://github.com/openai/codex/pull/68728)）、增量工具跳过重复指令渲染（[`#68727`](https://github.com/openai/codex/pull/68727)）、Guardian v3 影子审查（[`#68695`](https://github.com/openai/codex/pull/68695)）等 76 项合并提交（[`0.179.0-alpha.5.1`](https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5.1)、[`0.180.0-alpha.2`](https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.2)）。
2. **2026-12-16 22:29–23:53 UTC（12-17 06:29–07:53 +08:00）** · **五大主力 SDK 第二轮齐发**：[`openai-python v3.72.0`](https://github.com/openai/openai-python/releases/tag/v3.72.0)、[`openai-node v7.77.0`](https://github.com/openai/openai-node/releases/tag/v7.77.0)、[`openai-go v4.12.0`](https://github.com/openai/openai-go/releases/tag/v4.12.0)、[`openai-ruby v1.15.0`](https://github.com/openai/openai-ruby/releases/tag/v1.15.0)、[`openai-java v5.7.0`](https://github.com/openai/openai-java/releases/tag/v5.7.0) 集中落地 Agent 会话结果状态与命令事件、Responses 动态工具更新与视频 Prompt Cache 断点；早间 06:50–07:44 UTC 已先发 `v3.71.0`/`v7.76.0`/`v4.11.0`/`v1.14.0`/`v5.6.0`（组织 Webhook 与 Realtime 转录说明），`openai-node` 同步合入[模型停服告警表](https://github.com/openai/openai-node/commit/a71bdd00931a73c6cdf0c600309e3cacab91b629)。
3. **2026-12-16 23:04–23:08 UTC（12-17 07:04–07:08 +08:00）** · **Codex Security `npm-v0.14.1` & `action-v0.14.1`（及 19:06 UTC `0.14.0`）**：新增 `cs dependency alerts` 本地 OSV 依赖排查与 `cs validate`（[`npm-v0.14.1`](https://github.com/openai/codex-security/releases/tag/npm-v0.14.1)、[`npm-v0.14.0`](https://github.com/openai/codex-security/releases/tag/npm-v0.14.0)、[`action-v0.14.1`](https://github.com/openai/codex-security/releases/tag/action-v0.14.1)）。
4. **2026-12-16 16:10–23:40 UTC（12-17 00:10–07:40 +08:00）** · **`openai-openapi` 规范持续推进**：先后合入 `Daybreak` 访问标志说明（[`27e7320`](https://github.com/openai/openai-openapi/commit/27e732009b7d2ffe7c642241a9c95e1799432550)）、`live.transport.connected` 的 `app` 字段（[`ad36013`](https://github.com/openai/openai-openapi/commit/ad36013ebfd46e46b929b656114f5d4b260adb71)）、Agent 会话结果评估端点（[`db388ee`](https://github.com/openai/openai-openapi/commit/db388eef50af35e8f363628351d1e307b045b574)）、Responses 动态工具配置（[`e754254`](https://github.com/openai/openai-openapi/commit/e754254150ca818087eb3163eba9a5da6071deb0)）及早间 Webhook 端点合入（[`ec0d6ee`](https://github.com/openai/openai-openapi/commit/ec0d6ee775182c1038bcbf9b587b8fcf41cfa37c)）。
5. **2026-12-16 16:12–18:21 UTC（12-17 00:12–02:21 +08:00）** · **基建 CLI 与安全沙盒发布**：[`terraform-provider-openai v2.4.0`](https://github.com/openai/terraform-provider-openai/releases/tag/v2.4.0) 上线组织 Webhook 资源；[`openai-cli v1.65.0`](https://github.com/openai/openai-cli/releases/tag/v1.65.0) 同步支持组织 Webhook 与离线脱敏 JSON 预览并推送 [Homebrew](https://github.com/openai/homebrew-tools/commit/dd70568ee049076464abae7479b17c8ccc1bc4f4)；[`openai/fence v0.17.0`](https://github.com/openai/fence/releases/tag/v0.17.0) 拆分 DNS 与主机检验。
6. **2026-12-16 08:36 UTC 至 12-17 01:21 UTC** · **Agents SDK 多端合入 A2A 与稳定性修复**：[`openai-agents-js #2957`](https://github.com/openai/openai-agents-js/pull/2957) 落地 A2A 1.0 JSON-RPC 客户端，[`openai-agents-python #6653`](https://github.com/openai/openai-agents-python/pull/6653) 修正沙盒审计事件归属。
7. **2026-12-16（美东/官网发布）** · **VS Code 扩展连更两版、Status 清零、企业与医疗案例上线**：VS Code [`openai.chatgpt`](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt) 升至 `26.51212.42035`；[Status History](https://status.openai.com/history) 记录三起故障恢复；官网上线 [Deutsche Telekom](https://openai.com/business/customer-stories/deutsche-telekom-iaw/) 与 [Seen Health](https://academy.openai.com/public/blogs/two-brothers-built-the-eldercare-they-wanted-for-their-family-2026-12-16) 案例。

## 社区口碑：Love

> *注：仅收录用户、开发者及独立媒体实测正向反馈，不计入任何官方公告。*

- **GPT-6.3 Astra 在 Codex 中的 3D/CAD 能力与单次高能效实测持续圈粉**：在 [`r/OpenAI 1ymcr1w`](https://www.reddit.com/r/OpenAI/comments/1ymcr1w/chatgpt_plus_78_of_my_5hour_allowance_consumed_in/) 讨论帖中，多位一线开发现身对比反差——有用户用 Astra 6.3 Medium 仅消耗 25% 五小时额度便在 Blender 中程序化生成两组百万级面数场景与约 75 个资产；另一位开发者称在 Codex 连续运行 `Astra 6.3 high` 6 小时仍剩 55% 周额度，直言“从未像现在这样对用量感到满意（Never felt as good about usage as now）”；多名 3D/Fusion 建模用户感叹其是“迄今 3D 能力最大飞跃（biggest improvement in 3D capability by far）”。[Simon Willison](https://simonw.substack.com/p/gpt-63-astra-is-a-beast-at-video) 12-16 通讯亦持续推介其 3D 与视频代码生成实力。
- **Codex 在极限规范迁移与前端/图像协同中表现稳健**：在 Hacker News [`50920909`](https://news.ycombinator.com/item?id=50920909) 热帖中，开发者 `alfanick` 展示用 Codex 以原始 Next.js 商业系统为规范，在完全不看源码的“洁净室”方式下将 Openship 核心逻辑重实现为 Brainfuck + Bash 纯 HTML/CSS 网站并生成详尽差距文档；[Higgsfield 12-16 实测](https://higgsfield.ai/blog/how-to-generate-ai-videos-and-images-in-cursor-and-codex) 肯定 Codex 结合内置工具与 GPT Image 2.6 自动将 1024×1024 SVG 图标规范化为 24×24 CSS 网格的工程落地能力。
- **Chat+Work 同一会话上下文联动获肯定（尽管不满合并扣费）**：俄区备考用户在 [`1434523`](https://community.openai.com/t/i-use-chatgpt-to-study-for-my-future-the-new-plus-limits-make-that-harder/1434523) 中明确评价“将 Work 引入同一对话是一次出色的技术决策”，能在讨论思路后无缝对文件执行操作，无需重开窗口重复铺垫上下文。

## 社区口碑：Hate

- **Chat+Work/Codex 合并配额引发 Plus/Pro 退订怒潮（规模翻倍）**：
  - 官方论坛抗议长贴 [`1411466`](https://community.openai.com/t/please-keep-chatgpt-and-codex-usage-limits-separate-in-december-2026/1411466) 今日骤增至 **2,223 回复 / 44,709 浏览**；12-16/17 首页连现 [`1434978`](https://community.openai.com/t/new-update-is-very-bad-chatgpt-and-codex-in-one-noo/1434978)、[`1434882`](https://community.openai.com/t/please-restore-separate-chatgpt-and-codex-usage-limits-i-want-to-stay-not-cancel/1434882)、[`1434497`](https://community.openai.com/t/unacceptable-downgrade-merging-chat-and-work-drains-our-codex-reasoning-limits-without-notice/1434497) 等新抗议贴，用户斥之为“变相缩水（shrinkflation）”。在 [`1434811`](https://community.openai.com/t/default-model-selection-convenience-or-a-hidden-usage-trap/1434811) 中，用户实测证明相同短句在 Default 模式下扣 9% 五小时额度、而手动切 `GPT-6.2 Sol High` 仅扣 1%，直嘲“我订阅的是 AI，不是算力资源管理培训班”。
  - Reddit 集中爆发实测控诉：[`r/OpenAI 1ymcr1w`](https://www.reddit.com/r/OpenAI/comments/1ymcr1w/chatgpt_plus_78_of_my_5hour_allowance_consumed_in/) 帖主用常规 `Sol Medium` 9 分钟掉光 78% 五小时额度（评论区有人称仅发一句 `"hi"` 就掉 5%）；[`r/ChatGPT 1ym57yf`](https://www.reddit.com/r/ChatGPT/comments/1ym57yf/the_shared_chatgpt_and_codex_usage_limits_have/)（202 赞）几轮问答从 98% 跌至 68%，称“在动手写代码前讨论方案就把额度聊光了”；[`r/ChatGPTcomplaints 1ylyujs`](https://www.reddit.com/r/ChatGPTcomplaints/comments/1ylyujs/chatgpt_plus_december_2026_update_a_severe_loss/) 将此比作 Unity 2023 与 Sonos 2024 的信任自毁；`openai/codex` 新增 44 起配额投诉，包括闲置状态周额度归零（[`#68673`](https://github.com/openai/codex/issues/68673)）、2 分钟掉 25%（[`#68660`](https://github.com/openai/codex/issues/68660)）、恢复旧会话 95.6% 未命中缓存（[`#68640`](https://github.com/openai/codex/issues/68640)）与退订宣言（[`#68724`](https://github.com/openai/codex/issues/68724)）。
- **Read Aloud 换代声线实测爆 Bug，Legacy 留存声浪扩大**：[`1432270`](https://community.openai.com/t/please-preserve-legacy-read-aloud-as-a-permanent-option/1432270) 突破 341 回复；12-16 Reddit [`r/OpenAI 1ymnpq8`](https://www.reddit.com/r/OpenAI/comments/1ymnpq8/read_aloud_w_arbor_20261216/) 直接贴出 Arbor 朗读中夹杂鼓点杂音的实录视频并批 Spruce 声线极度退步；[`r/ChatGPTcomplaints 1ym3x69`](https://www.reddit.com/r/ChatGPTcomplaints/comments/1ym3x69/openai_can_you_please_keep_the_normal_cove_voice/) 直斥强推冷感机械新声线是对老用户的“强制迁移”。
- **Cyber 安全误杀与桌面/并发稳定性烦躁加剧**：`openai/codex` 24h 新增 27 起安全/cyber 误杀（连续 9 次 `cyber_policy` 阻断 [`#68712`](https://github.com/openai/codex/issues/68712)、代码审查被断 [`#68708`](https://github.com/openai/codex/issues/68708)、医疗工程 [`#68657`](https://github.com/openai/codex/issues/68657)、嵌入式开发 [`#68639`](https://github.com/openai/codex/issues/68639)），同时出现 Skydive 快速输入致 Mac 死机（[`#68721`](https://github.com/openai/codex/issues/68721)）、音频转录中断整轮会话（[`#68686`](https://github.com/openai/codex/issues/68686)）与 Plus 网页端切页即报临时并发限制（[`r/ChatGPT 1yma06q`](https://www.reddit.com/r/ChatGPT/comments/1yma06q/what_is_this_new_fuckery_20261216/)）。此外 [YouTube 频道](https://www.youtube.com/watch?v=-pjvR6tIgMA) 评论区高频涌现对 Skydive 实时传屏隐私风险的担忧。

## 情绪判断（含置信度与依据）

- **当日情绪基调**：**显著偏负且焦虑扩散（仅在 Codex + GPT-6.3 Astra 3D/代码高阶实战人群中保有局部正面口碑），用户信任因“黑盒计费损耗、语音声线强制退役与安全误杀”持续承压。**
- **置信度**：**高（High）**
- **判断依据**：
  1. **抗议声量跨日成倍放大**：论坛主贴 `1411466` 单日新增 770+ 回复至 2,223 回复，`community.openai.com/latest` 前排几乎全被配额投诉与退订警告覆盖，且 Reddit `r/OpenAI`、`r/ChatGPT`、`r/ChatGPTcomplaints` 同日均出现高赞控诉贴；
  2. **一线故障与账单争议可量化复现**：`openai/codex` 单日新开 245 个 Issues，配额异常（44 条）、安全误杀（27 条）与容量报错（18 条）合计占 36% 以上，且出现“Default 扣 9% vs 手动 Sol High 扣 1%”“9 分钟扣 78%”“闲置归零”等具体数字对比；
  3. **正向信号分化明显**：`Astra 6.3` 在 Codex 内写代码、做 Blender 建模与极限工程验证的评价依旧过硬，部分未受合并波及或善用缓存的用户体验极佳，形成了“模型能力强但产品计费与变更策略失人心”的典型分裂。

## 对比与替代讨论

- **Cline 被 Replit 收购退出独立商业赛道，编码 Agent 格局重洗**：12-16 开源编码代理 **Cline** 正式发布《[Cline is joining Replit](https://cline.bot/)》（[`cline v4.1.30`](https://github.com/cline/cline/releases/tag/v4.1.30) 推送过渡横幅，[MLQ.ai](https://mlq.ai/news/replit-buys-open-source-coding-agent-cline-its-largest-acquisition/) 称交易估值近 1.1 亿美元、17 人团队整体并入）。Cline 当日起关闭新账户注册，Cline Credits 与 ClinePass 将于 `2027-01-15` 停用，但开源代码保持 Apache 2.0 许可。这一并购意味着 IDE 独立开源代理阵营进一步向 Replit 与少数高频迭代者集中。
- **OpenAI Codex vs Claude Code / Pi / DeepSeek Harness / OpenCode**：
  - **Claude Code & 商业对照**：[`anthropics/claude-code`](https://github.com/anthropics/claude-code/releases/tag/v2.1.351) 在 12-16 连发 `v2.1.349`/`v2.1.350`/`v2.1.351`；[`r/ChatGPT 1ym57yf`](https://www.reddit.com/r/ChatGPT/comments/1ym57yf/the_shared_chatgpt_and_codex_usage_limits_have/) 与 [`#68724`](https://github.com/openai/codex/issues/68724) 中大批受合并额度刺痛的 Plus 用户宣称切回 Claude Pro/Claude Code，直言“Claude 的 $20 套餐在 5 小时窗口更可预期”；同时 [Fortune](https://fortune.com/2026/12/16/openai-struggles-to-close-funding-round-investors-anthropic-ipo/) 将 Anthropic 的 ~$81B 年化营收与 OpenAI 融资拉锯并列对比。
  - **Pi Coding Agent & OpenCode & DeepSeek Harness**：[`earendil-works/pi`](https://github.com/earendil-works/pi/commit/f0acb05c8028d4a17e3b521fd900b8780682a599) 于 12-17 上线会话内 MCP 服务器管理与编码工具设置；[`anomalyco/opencode`](https://github.com/anomalyco/opencode/commit/54aff1be033e9a7f85509d09c2a112d9f0eee962) 12-17 高频打磨桌面端导航与多服务隔离；[`deepseek-ai/deepseek-harness`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.3) 发布 `dsh-v0.3.0-rc.3`，推进 Linux `dsh` 命令与 macOS 窗口投屏修复。
- **Skydive vs 开源桌面控制克隆（Opensky 等）**：[YouTube 成本分析](https://www.youtube.com/watch?v=-pjvR6tIgMA) 认为 Skydive 在 Pro 套餐内每小时仅折合 $4.62（对比 50 credits/min 的 $120/h API 口径形成 26 倍补贴护城河），但限死 macOS 26+ 与欧美地区禁区催生了开源替代爆发——MIT 协议的跨平台项目 [`saadkamal/opensky`](https://github.com/saadkamal/opensky/releases/tag/v0.8.0) 发布 `v0.8.0`（支持无需调用模型即可编号点击的 `show numbers`），在 [Hacker News](https://news.ycombinator.com/item?id=50920909) 收获 424 分及 [MLQ.ai](https://mlq.ai/news/opensky-080-launches-as-open-source-alternative-to-openai-skydive/)、[TechnoEdge](https://www.techno-edge.net/article/2026/12/17/6042.html) 评测关注（部分 HN 开发者质疑 AI 速成代码结构松散，但支持 MiniCPM Live 本地探索颇受关注）。
- **Sora 退出后的视频生成替代格局**：[Requesty](https://www.requesty.ai/blog/ai-video-generation-models-api) 与 [TheStreet](https://www.thestreet.com/technology/kuaishous-kling-hits-45-second-ai-video-six-days-after-alibaba) 12-16/17 均指出 OpenAI 关停 Sora 后，视频 API 价格战已全面转向 Veo 3.1、Kling、Wan 与 Seedance 之间。

## 日期未确认

- **包管理器全量同步时间戳**：因容器沙盒无法直连 npm / PyPI / RubyGems / Maven，GitHub 今日发布的 `openai-python v3.72.0`、`openai-node v7.77.0`、`openai-ruby v1.15.0`、`openai-java v5.7.0`、`codex-security 0.14.1` 及 `codex 0.179.0-alpha.5.1` 在公网包注册表的确切上架分钟待确认。
- **Prism (`prism.openai.com`) 当前恢复与数据导出进展**：截至 `2026-12-17 11:05 +08:00`，原贴 [`1431747`](https://community.openai.com/t/prism-openai-com-returns-err-connection-closed-before-jan-1-2027-shutdown-early-takedown-or-outage/1431747) 后尚未检索到 OpenAI 官方公告说明其提前断连是否恢复或如何抢救未导出项目。
- **OpenAI 新一轮融资具体收尾节点与广告化时间表**：[Fortune](https://fortune.com/2026/12/16/openai-struggles-to-close-funding-round-investors-anthropic-ipo/) 仅披露融资仍未满额封账及 2027 年 IPO 意向，暂无明确截账日期。
- **ChatGPT Web 并发限制触发阈值调整**：[`r/ChatGPT 1yma06q`](https://www.reddit.com/r/ChatGPT/comments/1yma06q/what_is_this_new_fuckery_20261216/) 出现的新并发报错未在 OpenAI Status 立项，是否为灰度限流或临时异常待核实。

## 观察池

- **未证实传闻：OpenAI 疑似筹备 Trusted Access 下的 Codex 模型预览候补名单**：[TestingCatalog](https://www.testingcatalog.com/openai-prepares-model-preview-waitlist-under-trusted-access/) 与 [OrcaRouter](https://www.orcarouter.ai/blog/openai-codex-preview-waitlist-leak) 12-16/17 曝光 ChatGPT 设置中 `Trusted access → Early Access` 界面截图（页面仅显示 `"Unable to confirm status"` 错误卡片，无模型名称或上线日期），称受邀付费用户通过 Persona 身份验证与问卷后可在 Codex 模型选择器内测未发布编程模型。因 OpenAI 未发布任何公告或帮助文档，列为`未证实传闻`观察。
- **待合并发布候选 PR（工程前瞻信号）**：[`openai/openai-agents-python#6642`](https://github.com/openai/openai-agents-python/pull/6642)（`0.28.0` 发版 PR，并行在审协作取消 PR `#6778`）、[`openai/openai-agents-js#2901`](https://github.com/openai/openai-agents-js/pull/2901)（版本更新 PR）、[`openai/openai-cli#994`](https://github.com/openai/openai-cli/pull/994)（`1.65.1` 发版 PR）、[`openai/codex-security#3846`](https://github.com/openai/codex-security/pull/3846)（PatchFlow 审查补丁，另有 `0.15.0` PR `#3872` 在审）、[`openai/openai-dotnet#1582`](https://github.com/openai/openai-dotnet/pull/1582) 同仓在审 WebSocket PR `#1516`。
- **较旧基线与对照页面留档**：用于核查无新增/退役状态的 [`OpenAI News`](https://openai.com/news/)、[`Meet Skydive`](https://openai.com/index/meet-skydive/)、[`ChatGPT Release Notes`](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)、[`Model Release Notes`](https://help.openai.com/en/articles/9624314-model-release-notes)、[`Custom GPT Migration FAQ`](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq)、[`ChatGPT & Codex Changelog`](https://learn.chatgpt.com/docs/changelog)、[`API Changelog`](https://developers.openai.com/api/docs/changelog)、[`API Deprecations`](https://developers.openai.com/api/docs/deprecations)、[`Plugin UI Changelog`](https://developers.openai.com/plugins/changelog)、[`Deployment Safety Hub`](https://deploymentsafety.openai.com/)、[`JetBrains Codex Agent`](https://plugins.jetbrains.com/plugin/29375-codex-agent/versions) 与 [`GPT-5.3-Codex` 弃用页](https://developers.openai.com/api/docs/models/gpt-5.3-codex)。

## 来源链接

### 官方发布、文档、状态与市场清单
- [How Deutsche Telekom turns conversation into connection | OpenAI](https://openai.com/business/customer-stories/deutsche-telekom-iaw/)
- [Two brothers built the eldercare they wanted for their family | OpenAI Academy](https://academy.openai.com/public/blogs/two-brothers-built-the-eldercare-they-wanted-for-their-family-2026-12-16)
- [OpenAI Status 首页](https://status.openai.com/) / [Status History](https://status.openai.com/history)
- [VS Code Marketplace: Codex (`openai.chatgpt` 26.51212.42035)](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt)
- [Models | OpenAI API](https://developers.openai.com/api/docs/models/) / [GPT-5.3-Codex（已弃用）](https://developers.openai.com/api/docs/models/gpt-5.3-codex)
- [OpenAI News](https://openai.com/news/) / [Meet Skydive](https://openai.com/index/meet-skydive/) / [Deployment Safety Hub](https://deploymentsafety.openai.com/)
- [ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) / [Model Release Notes](https://help.openai.com/en/articles/9624314-model-release-notes) / [Custom GPT Migration FAQ](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq)
- [ChatGPT & Codex Changelog](https://learn.chatgpt.com/docs/changelog) / [API Changelog](https://developers.openai.com/api/docs/changelog) / [API Deprecations](https://developers.openai.com/api/docs/deprecations) / [Plugin UI Changelog](https://developers.openai.com/plugins/changelog)
- [JetBrains Marketplace: Codex Agent Plugin](https://plugins.jetbrains.com/plugin/29375-codex-agent/versions)

### GitHub 仓库动态（OpenAI 及竞品）
- `openai/codex` Releases：[rust-v0.179.0-alpha.5.1](https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5.1)、[rust-v0.180.0-alpha.2](https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.2)
- `openai/codex` PRs：[#68728](https://github.com/openai/codex/pull/68728)、[#68727](https://github.com/openai/codex/pull/68727)、[#68714](https://github.com/openai/codex/pull/68714)、[#68699](https://github.com/openai/codex/pull/68699)、[#68696](https://github.com/openai/codex/pull/68696)、[#68695](https://github.com/openai/codex/pull/68695)、[#68690](https://github.com/openai/codex/pull/68690)、[#68680](https://github.com/openai/codex/pull/68680)
- `openai/codex` Issues：[#68724](https://github.com/openai/codex/issues/68724)、[#68673](https://github.com/openai/codex/issues/68673)、[#68660](https://github.com/openai/codex/issues/68660)、[#68667](https://github.com/openai/codex/issues/68667)、[#68675](https://github.com/openai/codex/issues/68675)、[#68640](https://github.com/openai/codex/issues/68640)、[#68721](https://github.com/openai/codex/issues/68721)、[#68707](https://github.com/openai/codex/issues/68707)、[#68717](https://github.com/openai/codex/issues/68717)、[#68689](https://github.com/openai/codex/issues/68689)、[#68723](https://github.com/openai/codex/issues/68723)、[#68720](https://github.com/openai/codex/issues/68720)、[#68682](https://github.com/openai/codex/issues/68682)、[#68670](https://github.com/openai/codex/issues/68670)、[#68669](https://github.com/openai/codex/issues/68669)、[#68718](https://github.com/openai/codex/issues/68718)、[#68712](https://github.com/openai/codex/issues/68712)、[#68708](https://github.com/openai/codex/issues/68708)、[#68657](https://github.com/openai/codex/issues/68657)、[#68653](https://github.com/openai/codex/issues/68653)、[#68639](https://github.com/openai/codex/issues/68639)、[#68686](https://github.com/openai/codex/issues/68686)
- `openai/codex-security`：[npm-v0.14.1](https://github.com/openai/codex-security/releases/tag/npm-v0.14.1)、[npm-v0.14.0](https://github.com/openai/codex-security/releases/tag/npm-v0.14.0)、[action-v0.14.1](https://github.com/openai/codex-security/releases/tag/action-v0.14.1)、[PR #3846（PatchFlow 在审）](https://github.com/openai/codex-security/pull/3846)
- CLI 与基建：[openai-cli v1.65.0](https://github.com/openai/openai-cli/releases/tag/v1.65.0)、[openai-cli PR #994](https://github.com/openai/openai-cli/pull/994)、[homebrew-tools dd70568](https://github.com/openai/homebrew-tools/commit/dd70568ee049076464abae7479b17c8ccc1bc4f4)、[fence v0.17.0](https://github.com/openai/fence/releases/tag/v0.17.0)、[terraform-provider-openai v2.4.0](https://github.com/openai/terraform-provider-openai/releases/tag/v2.4.0)
- `openai-openapi`：[Daybreak 标志](https://github.com/openai/openai-openapi/commit/27e732009b7d2ffe7c642241a9c95e1799432550)、[live.transport.connected app 字段](https://github.com/openai/openai-openapi/commit/ad36013ebfd46e46b929b656114f5d4b260adb71)、[outcome evaluations](https://github.com/openai/openai-openapi/commit/db388eef50af35e8f363628351d1e307b045b574)、[dynamic tools](https://github.com/openai/openai-openapi/commit/e754254150ca818087eb3163eba9a5da6071deb0)、[Org Webhook Endpoints](https://github.com/openai/openai-openapi/commit/ec0d6ee775182c1038bcbf9b587b8fcf41cfa37c)
- 核心 SDK：[openai-python v3.72.0](https://github.com/openai/openai-python/releases/tag/v3.72.0)、[openai-node v7.77.0](https://github.com/openai/openai-node/releases/tag/v7.77.0)、[openai-node 模型退役告警表](https://github.com/openai/openai-node/commit/a71bdd00931a73c6cdf0c600309e3cacab91b629)、[openai-go v4.12.0](https://github.com/openai/openai-go/releases/tag/v4.12.0)、[openai-ruby v1.15.0](https://github.com/openai/openai-ruby/releases/tag/v1.15.0)、[openai-java v5.7.0](https://github.com/openai/openai-java/releases/tag/v5.7.0)、[openai-dotnet PR #1582](https://github.com/openai/openai-dotnet/pull/1582)
- Agents SDK 与 Plugins：[openai-agents-js PR #2957](https://github.com/openai/openai-agents-js/pull/2957)、[PR #2964](https://github.com/openai/openai-agents-js/pull/2964)、[PR #2901（版本发布在审）](https://github.com/openai/openai-agents-js/pull/2901)、[openai-agents-python PR #6653](https://github.com/openai/openai-agents-python/pull/6653)、[PR #6642（0.28.0 在审）](https://github.com/openai/openai-agents-python/pull/6642)、[openai/plugins PR #478](https://github.com/openai/plugins/pull/478)
- 外部竞品与开源替代：[saadkamal/opensky v0.8.0](https://github.com/saadkamal/opensky/releases/tag/v0.8.0)、[cline/cline v4.1.30](https://github.com/cline/cline/releases/tag/v4.1.30)、[anthropics/claude-code v2.1.351](https://github.com/anthropics/claude-code/releases/tag/v2.1.351)、[deepseek-harness dsh-v0.3.0-rc.3](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.3)、[earendil-works/pi f0acb05](https://github.com/earendil-works/pi/commit/f0acb05c8028d4a17e3b521fd900b8780682a599)、[anomalyco/opencode 54aff1b](https://github.com/anomalyco/opencode/commit/54aff1be033e9a7f85509d09c2a112d9f0eee962)

### 媒体报道、社区论坛、Reddit、HN 与 YouTube
- 媒体与分析：[NPR/TPR 四州联邦诉讼](https://www.tpr.org/economy-and-labor/2026-12-16/states-sue-openai-meta-anthropic-and-chinese-ai-giants-over-catastrophic-risks)、[CIO Dive 诉讼解读](https://www.ciodive.com/news/open-ai-anthropic-lawsuit-states-safety/886108/)、[Fortune 融资与 IPO 分析](https://fortune.com/2026/12/16/openai-struggles-to-close-funding-round-investors-anthropic-ipo/)、[CSO Online 动态利用解析](https://www.csoonline.com/article/4261919/openai-demonstrates-ai-technique-that-adapts-exploits-during-execution.html)、[TestingCatalog Codex 预览泄露](https://www.testingcatalog.com/openai-prepares-model-preview-waitlist-under-trusted-access/)、[OrcaRouter 核实拆解](https://www.orcarouter.ai/blog/openai-codex-preview-waitlist-leak)、[Higgsfield Codex 生图实测](https://higgsfield.ai/blog/how-to-generate-ai-videos-and-images-in-cursor-and-codex)、[Requesty 视频 API 定价](https://www.requesty.ai/blog/ai-video-generation-models-api)、[TheStreet 视频价格战](https://www.thestreet.com/technology/kuaishous-kling-hits-45-second-ai-video-six-days-after-alibaba)、[Simon Willison 通讯](https://simonw.substack.com/p/gpt-63-astra-is-a-beast-at-video)、[Cline 加入 Replit 公告](https://cline.bot/)、[MLQ Replit 收购 Cline](https://mlq.ai/news/replit-buys-open-source-coding-agent-cline-its-largest-acquisition/)、[MLQ Opensky 0.8.0](https://mlq.ai/news/opensky-080-launches-as-open-source-alternative-to-openai-skydive/)、[TechnoEdge Skydive 克隆横评](https://www.techno-edge.net/article/2026/12/17/6042.html)
- OpenAI Developer Community：[Latest 快照](https://community.openai.com/latest)、[分离配额请愿 1411466](https://community.openai.com/t/please-keep-chatgpt-and-codex-usage-limits-separate-in-december-2026/1411466)、[保留旧版 Read Aloud 1432270](https://community.openai.com/t/please-preserve-legacy-read-aloud-as-a-permanent-option/1432270)、[1434978](https://community.openai.com/t/new-update-is-very-bad-chatgpt-and-codex-in-one-noo/1434978)、[1434882](https://community.openai.com/t/please-restore-separate-chatgpt-and-codex-usage-limits-i-want-to-stay-not-cancel/1434882)、[1434497](https://community.openai.com/t/unacceptable-downgrade-merging-chat-and-work-drains-our-codex-reasoning-limits-without-notice/1434497)、[1434811 默认模型耗额测试](https://community.openai.com/t/default-model-selection-convenience-or-a-hidden-usage-trap/1434811)、[1434523 学生备考请愿](https://community.openai.com/t/i-use-chatgpt-to-study-for-my-future-the-new-plus-limits-make-that-harder/1434523)、[Prism 停服前中断 1431747](https://community.openai.com/t/prism-openai-com-returns-err-connection-closed-before-jan-1-2027-shutdown-early-takedown-or-outage/1431747)
- Reddit / HN / YouTube：[r/OpenAI 1ymcr1w](https://www.reddit.com/r/OpenAI/comments/1ymcr1w/chatgpt_plus_78_of_my_5hour_allowance_consumed_in/)、[r/ChatGPT 1ym57yf](https://www.reddit.com/r/ChatGPT/comments/1ym57yf/the_shared_chatgpt_and_codex_usage_limits_have/)、[r/ChatGPT 1yma06q](https://www.reddit.com/r/ChatGPT/comments/1yma06q/what_is_this_new_fuckery_20261216/)、[r/OpenAI 1ymnpq8](https://www.reddit.com/r/OpenAI/comments/1ymnpq8/read_aloud_w_arbor_20261216/)、[r/ChatGPTcomplaints 1ym3x69](https://www.reddit.com/r/ChatGPTcomplaints/comments/1ym3x69/openai_can_you_please_keep_the_normal_cove_voice/)、[r/ChatGPTcomplaints 1ylyujs](https://www.reddit.com/r/ChatGPTcomplaints/comments/1ylyujs/chatgpt_plus_december_2026_update_a_severe_loss/)、[Hacker News 50920909](https://news.ycombinator.com/item?id=50920909)、[YouTube Skydive 补贴成本测算](https://www.youtube.com/watch?v=-pjvR6tIgMA)、[YouTube Skydive Minecraft](https://www.youtube.com/watch?v=PCH4lZp35Rw)

## 采集状态

- **统计窗口**：`2026-12-16T11:00:00+08:00`（`2026-12-16T03:00:00Z`）至 `2026-12-17T11:10:06+08:00`。
- **已核查通道**：OpenAI News、OpenAI Customer Stories（Deutsche Telekom）、OpenAI Academy（Seen Health 博客）、ChatGPT Release Notes、OpenAI Help Center（Model Release Notes、Custom GPT Migration FAQ）、ChatGPT & Codex Changelog、OpenAI API Docs（Models、GPT-5.3-Codex、Changelog、Deprecations）、Plugin UI Changelog、Deployment Safety Hub、OpenAI Status 及 History/Incident 页、Visual Studio Marketplace、JetBrains Marketplace、`community.openai.com/latest` 及重点热帖、`gh api` 覆盖 20 个自 `2026-12-16T03:00:00Z` 起有推送的 OpenAI 仓库与 9 个竞品/开源替代仓库、Reddit（`r/OpenAI`、`r/ChatGPT`、`r/ChatGPTcomplaints`、`r/codex`、`r/ChatGPTCoding`）、Hacker News、YouTube 及主流财经/科技/安全媒体。
- **受限或降级来源**：
  - `developers.openai.com/api/docs/*.md` 原始 Markdown 端点与部分社区详贴（`1432270`、`1432719`）、`r/ChatGPT 1ymli12`、`fortune.com` 全文、`simonw.substack.com` 全文因防爬或付费墙抓取受限（已通过搜索引擎权威摘要、`openai-openapi` 提交及 `openai-node` 退役表交叉核实）；
  - `X (site:x.com)` 公开实时索引缺失；
  - 容器内直连 `npm`、`PyPI` 等公网包注册表受限，CLI/SDK 发版核实以 GitHub Releases 及 VS Code Marketplace 为准，包管理器确切同步分钟标为“未确认”。
- **汇总统计**：初筛候选 **122** 条，经时间窗边界过滤（排除与昨日已完整报道且无新进展的旧事件重复）、同一事件归并及信源核验后，最终入库 **115** 条结构化来源，全部 URL 均已校验并在正文 verbatim 引用；已执行二次补搜核实 Custom GPTs 退役、Sora API 关停、`gpt-5.3-codex` 弃用日期及 Reddit 正向实测声音（`secondPass: true`）；配图选用 OpenAI 12-16 官方客户故事 [Deutsche Telekom 案例](https://openai.com/business/customer-stories/deutsche-telekom-iaw/) 的公开封面图。

---
title: "Claude 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-22T00:00:00+08:00"
updatedAt: "2026-12-22T11:05:28+08:00"
description: "Claude 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "Introducing Claude 3D Builds, now in beta | Claude Changelog"
featuredUrl: "https://claude.com/changelog/design-3d-parts-in-claude"
featuredSummary: "推出 Claude 3D Builds（beta）artifact，支持从文字描述、照片、草图或 CAD 文件生成可交互 3D 模型，运行仿真/应力估算并导出 STL、3MF、STEP。 Claude 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-21"
featuredTags: ["3D Builds","Artifacts","Beta","Design"]
featuredImage: "https://assets.claude.com/084273f14fd5e8f31a4df1a442b6220d65bcbff8.png"
featuredImageAlt: "Claude 3D Builds（beta）编辑器界面截图，展示带有齿轮与车轮的飞翼独角兽 3D 模型"
featuredImageCaption: "图片来源：Anthropic / Claude 官方更新日志（https://claude.com/changelog/design-3d-parts-in-claude）"
tags:
  - "3D Builds"
  - "3P"
  - "观察池"
  - "较旧背景"
  - "邻近信号"
  - "未证实传闻"
  - "中文报道"
  - "中文社区"
  - "Admin API"
  - "Agent"
  - "Agent SDK"
  - "Alignment"
  - "Anthropic"
  - "API"
  - "Apple"
  - "Artifacts"
  - "Automation"
  - "Backlash"
  - "Bedrock"
  - "Benchmark"
  - "Beta"
  - "Billing"
  - "Breaking Change"
  - "Bug"
  - "Business"
  - "C#"
  - "Changelog"
  - "Churn"
  - "CI"
  - "Claude"
  - "Claude Academy"
  - "Claude Code"
  - "Claude Duet"
  - "CLI"
  - "Cline"
  - "Codex"
  - "Community"
  - "Comparison"
  - "Constitution"
  - "Context"
  - "Cowork"
  - "Design"
  - "Desktop"
  - "Education"
  - "Engineering"
  - "Enterprise"
  - "Essay"
  - "Evaluation"
  - "Fable 5.2"
  - "Fallback"
  - "Feedback"
  - "FMF"
  - "GitHub"
  - "GitHub Actions"
  - "Go"
  - "Healthcare"
  - "HN"
  - "IDE"
  - "Incident"
  - "Industry"
  - "iOS"
  - "Java"
  - "JetBrains"
  - "Life Sciences"
  - "Managed Agents"
  - "Math"
  - "MCP"
  - "Migration"
  - "MITNC"
  - "Model Launch"
  - "Multi-Agent"
  - "Open Source"
  - "OpenAI"
  - "Opus 5.6"
  - "OSS Scanner"
  - "PHP"
  - "Pi Coding Agent"
  - "Platform"
  - "Plugins"
  - "Policy"
  - "Positive"
  - "Pricing"
  - "Promotion"
  - "Python"
  - "Quota"
  - "Reddit"
  - "Release"
  - "Release Notes"
  - "Reliability"
  - "Research"
  - "Review"
  - "RSI"
  - "Ruby"
  - "Rust"
  - "Safeguards"
  - "Safety"
  - "Science"
  - "SDK"
  - "Security"
  - "Sentiment"
  - "Skills"
  - "Sonnet 5.6"
  - "Specs"
  - "Status"
  - "Streaming"
  - "Structured Outputs"
  - "System Card"
  - "Terraform"
  - "Thinking"
  - "TypeScript"
  - "Usage Limits"
  - "V2EX"
  - "Voice Mode"
  - "VS Code"
  - "YouTube"
  - "ZDR"
---

## 今日概览

过去 24 小时（`2026-12-21T11:00:00+08:00` 至 `2026-12-22T11:00:00+08:00`，按 `Asia/Shanghai` 统计）是 Claude 生态年末最密集的发布窗口，核心呈现“**能力跃升、全栈齐发，但激进护栏误拦再次引爆社区信任危机**”的撕裂局面：

- **双模型同步发布且维持原价**：Anthropic 正式推出 **Claude Opus 5.6**（`claude-opus-5-6`，1M / 128K，$4/$20 per MTok）与 **Claude Sonnet 5.6**（`claude-sonnet-5-6`，1M / 128K，$2/$10 per MTok，成为 claude.ai Free 免费版默认模型），同时带来 **Claude 3D Builds（beta）**、**Claude Duet 模型与 effort 选择器**、以及 **Holiday 2026 假期 2x 额度与免费重置**。
- **全栈工具链同日升级**：**Claude Code CLI / VS Code 2.1.354**、**Claude Desktop v19.39161.7**、**Python/TS Agent SDK**、**8 种语言 Anthropic SDK**、**`anthropic-cli` v2.23.0**、**`terraform-provider-anthropic` v0.5.0** 与 **`ClaudeForFoundationModels` 0.2.4** 同步支持 5.6 模型；API 引入默认 30 天数据保留（Opus 5.6）、Sonnet 5.6 强制开启 thinking、Structured Outputs v2（`schema_enforcement_failed`）及 thinking summaries 停止流式输出等破坏性变更。
- **治理与研究披露密集落地**：同日发布 v2 版《Claude 宪法》（CC0 1.0，聚焦多智能体协作）、对齐训练/评估双报告、Model 8 的 14 天 RSI 限速试点复盘（能力研发算力占比 12% → 0.3%），以及内部研发遥测（中位研究员 Agent 开销较 1 月增约 100 倍）。此外，iOS Sign in with Apple 登录故障已于 `12-22 00:37 +08:00` 确认恢复。
- **口碑强烈撕裂**：社区高度认可 5.6 在前端 UI、3D/Blender 与编码效率上的提升（AA Index v5.1 Opus 5.6 以 65 分登顶 #1），但 Opus 5.6 同步落地的生物、密码分析、LLM 预训练与高等数学护栏引发大面积误拦（涵盖 Busy Beaver、NP-hard 证明、ASR 论文、量子化学、基础分词器编写与家谱研究），叠加 `Goodbye, Anthropic` 续热至 HN 1,712 分及 `the-shop/mitnc` 飙至 **19,864 stars**，总体开发者情绪仍明显偏负。

---

## Tier 1 覆盖清单

| 产品 / 模块 | 24h 状态 | 核心动态与说明 |
|---|---|---|
| **Claude Code CLI** | **有重要更新** | 发布 **v2.1.354**（`2026-12-22 03:35 +08:00` / 12-21 UTC）：默认切至 Opus/Sonnet 5.6；新增连接器文件收发（本地 → 连接器及 `connector-downloads`）、`Shift+Up/Down` 调 effort、`sandbox.filesystem.ask`、Code Review 单仓月度支出上限、MEMORY.md 超限启动告警、iTerm2 缩略图及约 99 项修复（含 `/usage` Stats 虚高 2–3 倍修正）。见 [Changelog](https://code.claude.com/docs/en/changelog) 与 [v2.1.354](https://github.com/anthropics/claude-code/releases/tag/v2.1.354)。 |
| **VS Code / JetBrains 集成** | **VS Code 更新 / JetBrains 无新增** | **VS Code** 同步更新至 **2.1.354**（累计 32,718,778 安装 / 894 评价），新增 `claudeCode.systemNotifications` 系统通知、禁用 prompt caching 警告及多项差异保存/标签修复（[VS Marketplace](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code)）。**JetBrains** 过去 24h 无新增，最新仍为 12-18 的 `0.1.17-beta`（较旧背景：[JetBrains](https://plugins.jetbrains.com/plugin/27310-claude-code-beta-/)）。 |
| **Managed Agents（sessions / webhooks / environments / memory stores）** | **配套更新 / 核心无新增** | sessions、webhooks、environments 与 memory stores 在 24h 内无独立新功能公告；但平台/SDK 同步支持 5.6 双模型，`anthropic-cli` v2.23.0 修复 webhook signing key 误写入 man page（[v2.23.0](https://github.com/anthropics/anthropic-cli/releases/tag/v2.23.0)），`terraform-provider-anthropic` v0.5.0 修复 GCP 上 `data.anthropic_beta_agents` 404（[v0.5.0](https://github.com/anthropics/terraform-provider-anthropic/releases/tag/v0.5.0)）。 |
| **Skills 与市场（Skills & marketplaces）** | **有更新** | Claude Code 2.1.354 更新 `/claude-api` skill 以覆盖 Opus/Sonnet 5.6 迁移提示并提供 `ant` CLI 一键安装；`life-sciences` 合并 PR #56 新增 `asset comps` skill（[PR #56](https://github.com/anthropics/life-sciences/pull/56)）并跟进 PR #63（[PR #63](https://github.com/anthropics/life-sciences/pull/63)）；`claude-plugins-official` 新开文档 PR #7408 改推 Streamable HTTP（[PR #7408](https://github.com/anthropics/claude-plugins-official/pull/7408)），抗议性重授权 PR #7404 已关闭（观察池：[PR #7404](https://github.com/anthropics/claude-plugins-official/pull/7404)）。 |
| **Claude Developer Platform** | **有重大更新** | 发布 5.6 双模型 API 与 4 项重点变更：Opus 5.6 默认强制 30 天数据保留（[Data Retention](https://claude.com/changelog/claude-opus-5-6-data-retention)）、Sonnet 5.6 始终开启 thinking（[Thinking Always On](https://claude.com/changelog/claude-sonnet-5-6-thinking-always-on)）、Structured Outputs v2 `schema_enforcement_failed`（[Structured Outputs v2](https://claude.com/changelog/structured-outputs-v2)）、thinking summaries 停止流式输出（[Summaries](https://claude.com/changelog/thinking-summaries-no-longer-stream)）。另有 [Better Time Estimates](https://claude.com/changelog/better-time-estimates)、`thinking-display-titles-2026-12-01` beta、Google Cloud Opus 5.6 fast mode、Enterprise Admin API Academy 选课端点（[Admin API](https://claude.com/changelog/academy-enrollments-in-the-admin-api)），及 8 语言 SDK 齐发（详见 [Platform Release Notes](https://platform.claude.com/docs/en/release-notes/overview)）。 |
| **Agent SDK** | **有更新** | **Python** 发布 [v0.2.201](https://github.com/anthropics/claude-agent-sdk-python/releases/tag/v0.2.201)（捆绑 CLI 升至 2.1.354）；**TypeScript** 发布 [v0.3.354](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.354)（新增 `stoppedByMessage`，修复内容过滤时结构化输出误报成功及 `query()` 提前退出）。 |
| **Cowork** | **随桌面端配套更新 / 无独立新功能** | 24h 内无 Cowork 独立新功能公告；随 Claude Desktop **v19.39161.7** 同步获得 Opus/Sonnet 5.6 支持，并触发 12-21 生效的 `coworkEgressAllowedHosts` 旧服务器兼容告警（见 [Cowork/Desktop Changelog](https://claude.com/docs/cowork/changelog)）。 |
| **Design** | **无独立公告（衍生推出 3D Builds）** | 原独立 Claude Design 模块在 24h 内无新增公告；但面向物理对象设计的新型交互式 Artifact **Claude 3D Builds（beta）** 同日向 Pro/Max/Ultra 开放（见 [3D Builds](https://claude.com/changelog/design-3d-parts-in-claude)）。 |
| **Tag / @Claude sessions** | **无新增** | 24h 内未见 Claude Tag 独立功能或 API 变更；关联的 `claude-code-action` 仅例行将捆绑 Claude Code 升至 2.1.354、Agent SDK 升至 0.3.354（[commit 92108e37](https://github.com/anthropics/claude-code-action/commit/92108e372b32161ccd627db3f850fe4b36e58a10)）。 |
| **当前官方 Opus / Sonnet / Haiku 编码模型** | **Opus & Sonnet 重大更新 / Haiku 无新增** | **Opus 5.6**（[Overview](https://platform.claude.com/docs/en/models/opus-5-6/overview)）与 **Sonnet 5.6**（[Overview](https://platform.claude.com/docs/en/models/sonnet-5-6/overview)）GA 上线，均 1M 上下文/128K 输出、知识截止 2026-10、不早于 2027-12-21 退役、单价不变（$4/$20 与 $2/$10），Sonnet 5.6 成为免费版默认模型。**Haiku 5.5 无新增**，暂无 Haiku 5.6 发布时间表（[36氪](https://eu.36kr.com/zh/p/4122560022728963)）。*附注：主动式智能体 Claude Duet 非 Tier 1 编码模型，但同日上线 5.6 与模型/effort 选择器（[Duet Changelog](https://claude.com/changelog/choose-claude-duet-model-on-more-plans)）。* |

<figure class="source-image">
  <a href="https://claude.com/changelog/design-3d-parts-in-claude"><img src="https://assets.claude.com/084273f14fd5e8f31a4df1a442b6220d65bcbff8.png" alt="Claude 3D Builds（beta）编辑器界面截图，展示带有齿轮与车轮的飞翼独角兽 3D 模型" loading="lazy" /></a>
  <figcaption><a href="https://claude.com/changelog/design-3d-parts-in-claude">图片来源：Anthropic / Claude 官方更新日志（https://claude.com/changelog/design-3d-parts-in-claude）</a></figcaption>
</figure>

---

## Tier 2 覆盖清单

| 产品 / 模块 | 24h 状态 | 说明 |
|---|---|---|
| **Desktop / Preview** | **有更新** | 发布 **v19.39161.7**（2026-12-21，内嵌 Claude Code 2.1.354），支持 Opus/Sonnet 5.6 并调整 Bedrock/Vertex/Foundry 默认模型映射，修复长响应 5 分钟中断及过期 token 切换失败问题（[Desktop Changelog](https://claude.com/docs/cowork/changelog)）。 |
| **Marketplace / Connectors / Plugins** | **有配套更新** | Claude Code 2.1.354 落地连接器双向文件传输（Team/Enterprise 需管理员开启）；`claude-plugins-official` 新增文档 PR #7408 推荐 Streamable HTTP（[PR #7408](https://github.com/anthropics/claude-plugins-official/pull/7408)）；`claude.com/marketplace/plugins` 检索未见 24h 新上架插件。 |
| **Chrome / 浏览器 Agent、官方创意/视频模型、Voice Mode、Microsoft 365 集成** | **无新增** | 上述四项在 24h 内均无新版本或新功能公告（Opus 5.6 展示的 20s 广告与 Blender 动画系代码驱动与电脑操控能力，非独立视频生成模型；Voice Mode 仅见新增 Bug 报告 [`#119438`](https://github.com/anthropics/claude-code/issues/119438) 反映断线重连后音色重置）。 |

---

## Tier 3 垂直领域动态与待观察

- **Security（有更新）**：
  - **Tenable Research 实测 Opus 5.6**（[Tenable Blog](https://www.tenable.com/blog/tenable-tests-anthropic-claude-opus-5-6-attack-path-analysis-benchmarks)）：在 Cyber Verification Program 的 Red Team Access 下，Opus 5.6 在合成攻击图排序仅需 6–9 回合（Opus 5.5 为 16–24、Mythos 为 28–42），漏洞验证输入 token 少 58.8%、耗时少 42.6%；但也报告了单次扫描遗漏 12 个漏洞并重复“尾随错误”、将 2 个 Critical 降级为 High，以及新增密码分析护栏拦截部分合法检测研究。
  - **官方基准与开源扫描**：Opus 5.6 内部 CVE Rediscovery（关闭网络/生物护栏）得 91.2%，Sonnet 5.6 得 85.6%（[发布文](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)）；`oss-scanner` 持续纳入项目（[PR #1818](https://github.com/anthropics/oss-scanner/pull/1818)）。
  - **安全工单**：[`claude-code #119433`](https://github.com/anthropics/claude-code/issues/119433) 指出防恶意评论工作流漏检内联 PR review；[`#119321`](https://github.com/anthropics/claude-code/issues/119321) 呼吁受管配置锁定 `CLAUDE_CODE_SHELL_PREFIX`；[`#119164`](https://github.com/anthropics/claude-code/issues/119164) 指出 `workflow-hardening` 检查执行 PR 自带脚本隐患。
- **Science & Life Sciences（有更新）**：
  - `uplifting-biomolecular-modeling` 合并 ShellFold 12 月更新（[PR #45](https://github.com/anthropics/uplifting-biomolecular-modeling/pull/45)）；`life-sciences` 合并治疗药物竞品分析 skill（[PR #56](https://github.com/anthropics/life-sciences/pull/56)）并跟进 [PR #63](https://github.com/anthropics/life-sciences/pull/63)。
  - 基准方面，Opus 5.6 在 Terminal-Bench-Science 0.1 达 79.3%（vs Opus 5.5 58.7%），内部计算材料科学基准 56.6。但社区多位遗传学、量子化学、数论与纯数学研究者报告遭遇护栏阻断（详见 Hate）。
- **Healthcare（基准更新，无新产品公告）**：官方公布 HealthBench Professional（AA raw）Opus 5.6 为 76.7%、Sonnet 5.6 为 76.1%（[发布文](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)）。第三方站点 [AI Release Tracker](https://aireleasetracker.com/model/anthropic/claude-opus-5.6) 称 PhysicianBench 通过率由 68.8% 降至 57.8%，暂列待核验观察池。
- **Legal（基准更新与许可争议）**：Harvey LAB 2.0（Elo）上 Opus 5.6 达 2219、Sonnet 5.6 达 2109，均领先 GPT-6.3 Astra 的 1996；开源排他许可 `MITNC-1.0` 星标冲至 19,864（[the-shop/mitnc](https://github.com/the-shop/mitnc)），合法性与兼容性持续引发讨论。
- **Education / Training（有更新）**：Enterprise Admin API 新增 Claude Academy 选课与结业读取端点（[Admin API](https://claude.com/changelog/academy-enrollments-in-the-admin-api)）；旧交互式提示词教程仓库归档（[PR #119](https://github.com/anthropics/prompt-eng-interactive-tutorial/pull/119)）。
- **Financial services / Government / Nonprofits / Customer support**：24h 内均无独立新品公告；仅 [Holiday 2026 促销细则](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion) 明确将 HIPAA 组织及政府/公立学校/公立大学 Enterprise 计划排除在促销之外。
- **待观察清单（未确认日期或未直核一手源）**：PhysicianBench 分数下降传闻、Axios 披露的九位数未发布模型交易（未获 Anthropic 官方回应）、X 上数学家 `@littmath` 与 `@__alpoge__` 的完整原始实验提示词。

---

## 官方与生态更新（按时间倒序）

1. **`2026-12-22 08:16 +08:00`** — [`claude-plugins-official` PR #7408](https://github.com/anthropics/claude-plugins-official/pull/7408)（open）：plugin-dev 推荐 Streamable HTTP 替代已弃用的 SSE。
2. **`2026-12-22 07:51 +08:00`** — [`oss-scanner` PR #1818](https://github.com/anthropics/oss-scanner/pull/1818)（open）：纳入 CLBOSS；同窗已合并 #1790/#1802/#1804。
3. **`2026-12-22 06:39 +08:00`** — [`ClaudeForFoundationModels` v0.2.4](https://github.com/anthropics/ClaudeForFoundationModels/releases/tag/0.2.4)：新增 Opus 5.6、Sonnet 5.6 与 Fable 5.2 支持。
4. **`2026-12-22 04:37 +08:00`** — [`terraform-provider-anthropic` v0.5.0](https://github.com/anthropics/terraform-provider-anthropic/releases/tag/v0.5.0)：移除删除 Admin API key 端点，修复 GCP 上 `data.anthropic_beta_agents` 404。
5. **`2026-12-22 04:19 +08:00`** — [`claude-agent-sdk-python` v0.2.201](https://github.com/anthropics/claude-agent-sdk-python/releases/tag/v0.2.201)：捆绑 CLI 升级至 2.1.354。
6. **`2026-12-22 04:08 +08:00`** — [`anthropic-cli` v2.23.0](https://github.com/anthropics/anthropic-cli/releases/tag/v2.23.0)：支持 5.6 模型与 Academy enrollments，修复 webhook signing key 泄漏到 man page。
7. **`2026-12-22 03:44 +08:00`** — [`claude-code-action` commit `92108e37`](https://github.com/anthropics/claude-code-action/commit/92108e372b32161ccd627db3f850fe4b36e58a10)：捆绑升级至 Claude Code 2.1.354 与 Agent SDK 0.3.354。
8. **`2026-12-22 03:35 +08:00`** — [`claude-code` v2.1.354](https://github.com/anthropics/claude-code/releases/tag/v2.1.354) 与 [Claude Code Changelog](https://code.claude.com/docs/en/changelog)：默认切换 Opus/Sonnet 5.6、连接器文件收发、effort 快捷键、`sandbox.filesystem.ask` 及约 99 项修复。
9. **`2026-12-22 03:34 +08:00`** — [`claude-agent-sdk-typescript` v0.3.354](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.354)：新增 `stoppedByMessage`，修复结构化输出与 `query()` 竞态。
10. **`2026-12-22 03:30–03:33 +08:00`** — **8 语言官方 SDK 同步发版**：[Python v2.24.0](https://github.com/anthropics/anthropic-sdk-python/releases/tag/v2.24.0)、[TypeScript sdk-v1.24.0](https://github.com/anthropics/anthropic-sdk-typescript/releases/tag/sdk-v1.24.0)、[Go v2.26.0](https://github.com/anthropics/anthropic-sdk-go/releases/tag/v2.26.0)、[Java v3.26.0](https://github.com/anthropics/anthropic-sdk-java/releases/tag/v3.26.0)、[Ruby v2.24.0](https://github.com/anthropics/anthropic-sdk-ruby/releases/tag/v2.24.0)、[Rust v0.4.0](https://github.com/anthropics/anthropic-sdk-rust/releases/tag/v0.4.0)、[C# Vertex-v1.1.1（含 Anthropic 13.24.0）](https://github.com/anthropics/anthropic-sdk-csharp/releases/tag/Vertex-v1.1.1)、[PHP v1.24.0](https://github.com/anthropics/anthropic-sdk-php/releases/tag/v1.24.0)。
11. **`2026-12-22 02:17 +08:00`** — [`prompt-eng-interactive-tutorial` PR #119](https://github.com/anthropics/prompt-eng-interactive-tutorial/pull/119)：添加仓库归档不再维护公告。
12. **`2026-12-22 02:14 +08:00`** — [`claude-constitution` commit `6ac324c7`](https://github.com/anthropics/claude-constitution/commit/6ac324c75ae4c1e52c222b0a4c7ad10a2269a6f6)：合入 2026 年 12 月 v2 版《Claude 宪法》。
13. **`2026-12-22 00:37 +08:00`**（`12-21 16:37 UTC`）— [Claude Status](https://status.claude.com/)：iOS Sign in with Apple 登录故障彻底恢复，当前全部系统 Operational。
14. **`2026-12-21 19:27 / 19:08 +08:00`** — `life-sciences` [PR #56](https://github.com/anthropics/life-sciences/pull/56) 合并 `asset comps` skill，[PR #63](https://github.com/anthropics/life-sciences/pull/63)（open）补充药理与平台说明。
15. **`2026-12-21 12:01 +08:00`** — [`uplifting-biomolecular-modeling` PR #45](https://github.com/anthropics/uplifting-biomolecular-modeling/pull/45)：完成 ShellFold 12 月更新（part 2–4）。
16. **`2026-12-21`（官方页面未标明具体时刻）** — 重磅模型、产品与政策同步发布：
    - [Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) 与 [System Card PDF](https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf) / [Claude Changelog](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6)：FrontierCode 2.0 达 57.6% / 52.1%，Terminal-Bench 4.1 达 73.0% / 67.9%，BenchCAD 2.1（带工具）91.4% / 82.0%，RoboDojo Sim 82.2% / 59.6%。
    - [Claude 3D Builds（beta）](https://claude.com/changelog/design-3d-parts-in-claude)：面向 Pro/Max/Ultra 开放自然语言/图片/草图/CAD → 3D 仿真与 STL/3MF/STEP 导出。
    - [Claude Duet 模型与 effort 选择器](https://claude.com/changelog/choose-claude-duet-model-on-more-plans) 与 [Holiday 2026 用量促销](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion)（2x 额度生效至 2027-01-03 16:00 PT；1 次免费重置截止 12-24 23:59 PT）。
    - [Claude Desktop v19.39161.7](https://claude.com/docs/cowork/changelog)、[VS Code 2.1.354](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code)（显示 `12/21/2026 12:06:39 PM`，时区未注明）、[Platform Release Notes](https://platform.claude.com/docs/en/release-notes/overview) 与 [What's new in Opus 5.6](https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6)（8 项迁移破坏性变更）。
    - [Admin API Academy 选课记录](https://claude.com/changelog/academy-enrollments-in-the-admin-api)、[数据保留要求](https://claude.com/changelog/claude-opus-5-6-data-retention)、[Structured Outputs v2](https://claude.com/changelog/structured-outputs-v2)、[Thinking Summaries](https://claude.com/changelog/thinking-summaries-no-longer-stream)、[Sonnet 5.6 Thinking Always On](https://claude.com/changelog/claude-sonnet-5-6-thinking-always-on)、[Better Time Estimates](https://claude.com/changelog/better-time-estimates)。
    - 治理与研究四连发：[《Claude 宪法》v2](https://www.anthropic.com/news/updating-claudes-constitution)、[对齐训练与评估报告](https://www.anthropic.com/research/aligning-claude)、[Model 8 自改进限速试点](https://www.anthropic.com/news/piloting-a-speed-limit)、[AI 如何改变 AI 研究](https://www.anthropic.com/research/ai-changing-ai-research)。
    - 官方人员观点：[Boris Cherny《We are entering the software singularity》](https://borischerny.com/ai/2026/12/21/software-singularity.html)（个人博客，非正式产品公告）。

---

## 社区口碑：Love（正面声音）

*(注：官方发布公告与公司自述不计入正面情绪)*

1. **视觉、前端与 3D/游戏建模能力获高度评价**：
   - [r/ClaudeAI `1yqkjye`](https://www.reddit.com/r/ClaudeAI/comments/1yqkjye/i_tested_astra_63_vs_opus_56_in_my_game_and_opus/)（129 赞 / 21 评论）：Godot 4.7 开发者实测称 Opus 5.6 采用分层独立构建（水体/地形/建筑），光影与细节明显优于 Astra 6.3 与 Opus 5.5。
   - [V2EX `t/1266477`](https://www.v2ex.com/t/1266477)（2,549 浏览 / 20 回复）：国内开发者感叹 Opus 5.6 一句话产出前端 UI “AI 味淡到快看不出来了”。
   - [Simon Willison 实测](https://simonwillison.net/2026/Dec/21/claude-5-6/)：在手机端用 Opus 5.6（medium）做出带重心物理的 SFO 机场机甲动画，称赞其创造性将音频渲染为图片做视觉检查，并评价 Sonnet 5.6 “可能是目前最强免费模型”。
2. **第三方基准登顶与低 effort 性价比惊艳**：
   - [Artificial Analysis](https://artificialanalysis.ai/models/claude-opus-5-6) 实测 Opus 5.6（max）以 65 分登顶 72 款模型 #1；[r/ClaudeAI `1yqfr9a`](https://www.reddit.com/r/ClaudeAI/comments/1yqfr9a/opus_56_and_sonnet_56_anthropic/)（851 赞 / 118 评论）中有用户赞叹低 effort 曲线极平且速度较 5.5 明显提升，有测试者称其在逻辑论证分析上揪出了 Fable 5.2 / Opus 5.5 的严重遗漏。
   - [r/ClaudeCode `1yqko45`](https://www.reddit.com/r/ClaudeCode/comments/1yqko45/opus_56_vs_sonnet_56_on_3d_sonnet_wins_cheaper/)（3 赞 / 8 评论）：独立 3D 基准测试显示 Sonnet 5.6 成功率 4/4、成本仅为 Opus 5.6 的约 40%–55%（$1.90 vs $4.69）。
3. **假期双倍额度带动实测热情与友好体感**：
   - [r/ClaudeAI `1yqgoyt`](https://www.reddit.com/r/ClaudeAI/comments/1yqgoyt/opus_56_with_2x_usage_and_free_reset_till_3rd_jan/)（703 赞 / 100 评论）大量订阅者表示计划假期开跑 agent swarm 充分利用 2x 额度。
   - GitHub [`claude-code #119441`](https://github.com/anthropics/claude-code/issues/119441) 有用户专门反馈 Opus 5.6 交互体验“更友好、更像可商讨的顾问”。

---

## 社区口碑：Hate（负面声音）

1. **新护栏误拦集中爆发，科研与数学场景重创**：
   - [HN `50995718`](https://news.ycombinator.com/item?id=50995718)（975 分 / 1,144 评论）：大量一线反馈集中控诉 Opus 5.6 误拦——Busy Beaver / 柯氏复杂度与 NP-hard 调度证明被标 `[cryptanalysis]`；ASR 语音识别本科论文被标 `[frontier_llm]`；花园选树、植物药理（iboga）及基因简历遭 `[bio]` 拦截；甚至有用户报告修改 PostgreSQL `admins` 表被误拦、量子化学项目决定退订。
   - [HN `50999227`](https://news.ycombinator.com/item?id=50999227)（*Opus 5.6 can't write a tokenizer*，12-22 首页榜首快照达 253–600 分 / 62–189 评论）与 [HN `50999499`](https://news.ycombinator.com/item?id=50999499)（36 分 / 4 评论，数论与代数几何被拦）。
   - [r/ClaudeAI `1yqfr9a`](https://www.reddit.com/r/ClaudeAI/comments/1yqfr9a/opus_56_and_sonnet_56_anthropic/) 中遗传学博士称“一条 prompt 都过不去”，家谱研究因纳入 DNA 数据被锁；GitHub [`#119424`](https://github.com/anthropics/claude-code/issues/119424)（纯数学算子理论）、[`#119439`](https://github.com/anthropics/claude-code/issues/119439)（普通家谱研究意外回退至 Opus 5）、[`#119445`](https://github.com/anthropics/claude-code/issues/119445)（技术文档误拦，已关闭）均在当日新增。
2. **反垄断与“双重标准”抵制潮未退**：
   - 基于 12-18 政策背景（较旧背景：[Expanding Safeguards](https://www.anthropic.com/news/expanding-safeguards-ai-research)），[HN `50983207`](https://news.ycombinator.com/item?id=50983207)（*Goodbye, Anthropic*，原博文 [verne.sh](https://verne.sh/goodbye-anthropic/)）续爆至 **1,712 分 / 895 评论**；[HN `50984048`](https://news.ycombinator.com/item?id=50984048) 达 564 分 / 128 评论。
   - [`the-shop/mitnc`](https://github.com/the-shop/mitnc) 经 `gh api` 实核飙升至 **19,864 stars / 524 forks**；抗议行为甚至外溢至官方仓库本身（[`oss-scanner#1811`](https://github.com/anthropics/oss-scanner/pull/1811)、[`claude-plugins-official#7404`](https://github.com/anthropics/claude-plugins-official/pull/7404)，均已关闭）。[36氪/爱范儿](https://eu.36kr.com/zh/p/4122560022728963) 与 [Simon Willison](https://simonwillison.net/2026/Dec/21/claude-5-6/) 均批评“能力越强禁区越多”与“内外双重标准”。
3. **上下文消耗、实际单任务成本上升与产品 Bug**：
   - [r/ClaudeAI `1yqm3n0`](https://www.reddit.com/r/ClaudeAI/comments/1yqm3n0/opus_56_seems_too_context_hungry/)（18 赞 / 33 评论）抱怨 Opus 5.6 更“吃上下文”；[r/ClaudeCode `1yqko45`](https://www.reddit.com/r/ClaudeCode/comments/1yqko45/opus_56_vs_sonnet_56_on_3d_sonnet_wins_cheaper/) 实测虽然单价不变，但 Opus 5.6 工作更久、写得更多，导致 Planet/Warship 成本约为 Opus 5.5 的近 2 倍（且 4 个星球有 1 个在 NVIDIA GPU 下黑屏）。
   - [r/ClaudeAI `1yqgoyt`](https://www.reddit.com/r/ClaudeAI/comments/1yqgoyt/opus_56_with_2x_usage_and_free_reset_till_3rd_jan/) 吐槽免费重置窗口过短（截至 12-24/25）对部分用户无用，且被质疑是利用假期低峰做的公关。
   - 工单集中痛点：[`#119320`](https://github.com/anthropics/claude-code/issues/119320)（Fable 5.2 子智能体 48 分钟耗尽 98–99% 周额度，47 个子智能体/2,571 次调用）、[`#119348`](https://github.com/anthropics/claude-code/issues/119348)（指令遵循越界抱怨）、[`#119428`](https://github.com/anthropics/claude-code/issues/119428)（`-p` 静默计费 API Key）、[`#119432`](https://github.com/anthropics/claude-code/issues/119432)（`/letter` 贴纸链接提前过期）。

---

## 情绪总结与置信度

- **总体判断**：**严重两极分化，整体偏负面**。相比前一日几乎一边倒的抗议风暴，Opus 5.6 / Sonnet 5.6 的实质性能力飞跃与 2x 假期额度明显提振了前端、3D 与常规编码用户的正面评价；但由于新护栏同步触发了跨数学、语音、生物、密码学与基础 ML 工具（tokenizer）的大规模误拦，叠加 `MITNC-1.0` 突破近 2 万星与“内外双标”情绪发酵，开发者社区的信任赤字仍在加深。
- **置信度**：**中高**。
- **证据基础与局限**：交叉采样自 Anthropic 官方、GitHub 实测 issues/PRs、HN 6 个相关讨论帖、r/ClaudeAI 与 r/ClaudeCode 5 个高讨论帖、V2EX、36氪/爱范儿、财联社、IT之家、Tenable 与 Simon Willison 独立测评。局限在于 X/Twitter 存在登录墙未能直读原帖（`@littmath`、`@__alpoge__` 等）；Reddit 与部分 HN 5.6 新帖尚处于发布头 6–8 小时内，后续真实业务长测口碑仍待跟踪。

---

## 竞品与生态对比

- **OpenAI（GPT-6.3 Astra / GPT-Ada / GPT-6.2 Cyber / Codex）**：
  - 跑分层面，Anthropic 官方表显示 Opus 5.6 / Sonnet 5.6 在 FrontierCode 2.0（57.6% / 52.1% vs 44.1%）、Terminal-Bench 4.1（73.0% / 67.9% vs 67.3%）、Harvey LAB 2.0（2219 / 2109 vs 1996）与 AA Index v5.1（65 / 59 vs 61）均占优；但社区独立测试指出 Astra 6.3 在 3D 生成首版速度与部分成本指标上更快更省（[r/ClaudeCode `1yqko45`](https://www.reddit.com/r/ClaudeCode/comments/1yqko45/opus_56_vs_sonnet_56_on_3d_sonnet_wins_cheaper/)、[r/ClaudeAI `1yqkjye`](https://www.reddit.com/r/ClaudeAI/comments/1yqkjye/i_tested_astra_63_vs_opus_56_in_my_game_and_opus/)），且数学/化学用户抱怨 Anthropic 误拦而 Astra 可正常工作。
  - 同日 OpenAI 发布 **GPT-Ada（Voyager）** 与 **GPT-6.2 Cyber（Daybreak Red）**（[财联社综述](https://www.cls.cn/detail/2568356)），`openai/codex` 亦于 `2026-12-22 09:27 +08:00` 发布 [rust-v0.180.0-alpha.20](https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.20)（邻近信号）。
- **Google Gemini（4 Neon / Helium）**：AutomationBench 1.5 上 Gemini 4 Neon（71.0%）仍高于 Opus 5.6（63.0%）；HN 讨论中有团队因误拦迁向 Neon，但亦有用户反馈 Gemini Carbon 曾误拦 1810 年历史法庭文书转录。
- **DeepSeek / Qwen / GLM / Kimi（开源与国产替代）**：HN、Reddit 普遍提及若闭源护栏收紧，将加速转向可本地部署或去拒绝化（abliteration）的开源权重（DeepSeek V4.1 Flash、Qwen 4 35B、GLM 5.3 等）；[Simon Willison](https://simonwillison.net/2026/Dec/21/claude-5-6/) 亦提醒关注 DeepSeek 年末可能发布的新模型。
- **开源编码 Agent / Harness（Pi、Cline、DeepSeek Harness / DSH、OpenCode、Commontraces）**：
  - **Pi Coding Agent**：发布 [`v1.11.0`](https://github.com/earendil-works/pi/releases/tag/v1.11.0)（邻近信号），HN 评论中有用户提及自建 `pi` harness 搭配开源模型。
  - **Cline**：仓库今日仍保持活跃 PR（[PR #15944](https://github.com/cline/cline/pull/15944)，邻近信号）。
  - **OpenCode & Commontraces**：r/ClaudeAI 讨论推荐将 Claude Code 的 Skills/MCP 迁移到 OpenCode 搭配本地 Qwen4；新上线的 CC0 轨迹池 [Commontraces](https://emergent.sh/news/commontraces-opens-cc0-pool-real-coding-agent-traces)（邻近信号）同时支持 **Claude Code、Codex 与 Pi**。
  - **DeepSeek Harness（DSH）**：本轮未核实到 24h 内新 release，完整产品雷达详见开源 Harness 专题页。

---

## 日期未确认

- 本轮核心官方更新均已核实发布日期（多为 `2026-12-21` UTC / `2026-12-22` +08:00）；唯一需补充提示的是部分官网页面（如 `anthropic.com` 新闻、`claude.com/changelog`）仅标 `Dec 21, 2026` 而未精确到小时，`marketplace.visualstudio.com` 仅显示 `12/21/2026, 12:06:39 PM` 未注明时区。

---

## 观察池

- **Axios：OpenAI 与 Anthropic 洽谈九位数未发布前沿模型交易（未证实传闻）**：[Axios 原文链接](https://www.axios.com/2026/12/21/scoop-openai-anthropic-deals-unreleased-models)（抓取受阻）经 [AI Weekly](https://aiweekly.co/alerts/openai-anthropic-pitch-nine-figure-unreleased-model-deals) 转引，称含 Anthropic 自 Mythos 起推动的高价防御性早期访问协议；Anthropic 尚未公开回应。
- **PhysicianBench 得分下滑待核验**：[AI Release Tracker](https://aireleasetracker.com/model/anthropic/claude-opus-5.6) 称 Opus 5.6 通过率由 68.8% 降至 57.8%，需待进一步核对 [System Card PDF](https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf) 原表。
- **企业与云平台迁移细节**：[Finout 成本拆解](https://www.finout.io/blog/claude-opus-5-6-pricing)（US 推理 1.1x、Fast Mode $8/$40）与 [Classmethod Bedrock 东京区验证](https://dev.classmethod.jp/articles/20261222-cc-updates-v2-1-354/)（`jp.` 暂留 5.5，需 `global` 调用 5.6）。
- **官方仓库 MITNC 抗议 PR（已关闭）**：[`oss-scanner#1811`](https://github.com/anthropics/oss-scanner/pull/1811) 与 [`claude-plugins-official#7404`](https://github.com/anthropics/claude-plugins-official/pull/7404)。
- **HN 数学家护栏控诉与 YouTube 初评**：[HN `50999499`](https://news.ycombinator.com/item?id=50999499)（源推文因 X 登录墙未直核）；YouTube 三支 5.6 速评/对比视频 [0RiE31ixq7A](https://www.youtube.com/watch?v=0RiE31ixq7A)、[OMM7JFrMXQM](https://www.youtube.com/watch?v=OMM7JFrMXQM)、[r670vsYKH00](https://www.youtube.com/watch?v=r670vsYKH00)（搜索结果未提供播放/点赞数）。
- **行业协同背景**：[NVIDIA 与 SpaceXSI 加入 Frontier Model Forum](https://www.frontiermodelforum.org/updates/announcement-nvidia-and-spacexsi-join-the-frontier-model-forum/)（既有成员含 Anthropic）；中文快讯参考 [财联社 `2568302`](https://www.cls.cn/detail/2568302)、[IT之家 `1045428`](https://m.ithome.com/html/1045428.htm)。
- **较旧背景保留对照**：[Expanding Safeguards (12-18)](https://www.anthropic.com/news/expanding-safeguards-ai-research)、[JetBrains 0.1.17-beta (12-18)](https://plugins.jetbrains.com/plugin/27310-claude-code-beta-/)。

---

## 参考来源

本页正文已完整内联引用上述全部来源；以下按主题补齐便于核查：
- 官方模型与产品：[Anthropic 发布文](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) | [System Card](https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf) | [Changelog 5.6](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6) | [3D Builds](https://claude.com/changelog/design-3d-parts-in-claude) | [Duet 模型选择](https://claude.com/changelog/choose-claude-duet-model-on-more-plans) | [Academy Admin API](https://claude.com/changelog/academy-enrollments-in-the-admin-api) | [Data Retention](https://claude.com/changelog/claude-opus-5-6-data-retention) | [Structured Outputs v2](https://claude.com/changelog/structured-outputs-v2) | [Thinking Summaries](https://claude.com/changelog/thinking-summaries-no-longer-stream) | [Sonnet Thinking](https://claude.com/changelog/claude-sonnet-5-6-thinking-always-on) | [Better Time Estimates](https://claude.com/changelog/better-time-estimates) | [Claude Code Docs](https://code.claude.com/docs/en/changelog) | [Desktop/Cowork Docs](https://claude.com/docs/cowork/changelog) | [Platform Release Notes](https://platform.claude.com/docs/en/release-notes/overview) | [Opus 5.6 Overview](https://platform.claude.com/docs/en/models/opus-5-6/overview) | [Opus 5.6 What's New](https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6) | [Sonnet 5.6 Overview](https://platform.claude.com/docs/en/models/sonnet-5-6/overview) | [Holiday 2026 Promo](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion) | [Claude Status](https://status.claude.com/) | [Constitution v2](https://www.anthropic.com/news/updating-claudes-constitution) | [Aligning Claude](https://www.anthropic.com/research/aligning-claude) | [Speed Limit Pilot](https://www.anthropic.com/news/piloting-a-speed-limit) | [AI Research Telemetry](https://www.anthropic.com/research/ai-changing-ai-research)
- GitHub 官方发布与活跃议题：`anthropics/claude-code` [v2.1.354](https://github.com/anthropics/claude-code/releases/tag/v2.1.354) / [#119441](https://github.com/anthropics/claude-code/issues/119441) / [#119439](https://github.com/anthropics/claude-code/issues/119439) / [#119424](https://github.com/anthropics/claude-code/issues/119424) / [#119445](https://github.com/anthropics/claude-code/issues/119445) / [#119433](https://github.com/anthropics/claude-code/issues/119433) / [#119432](https://github.com/anthropics/claude-code/issues/119432) / [#119428](https://github.com/anthropics/claude-code/issues/119428) / [#119438](https://github.com/anthropics/claude-code/issues/119438) / [#119320](https://github.com/anthropics/claude-code/issues/119320) / [#119348](https://github.com/anthropics/claude-code/issues/119348) / [#119321](https://github.com/anthropics/claude-code/issues/119321) / [#119164](https://github.com/anthropics/claude-code/issues/119164)；SDK 与工具链 [agent-sdk-py](https://github.com/anthropics/claude-agent-sdk-python/releases/tag/v0.2.201) | [agent-sdk-ts](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.354) | [py](https://github.com/anthropics/anthropic-sdk-python/releases/tag/v2.24.0) | [ts](https://github.com/anthropics/anthropic-sdk-typescript/releases/tag/sdk-v1.24.0) | [go](https://github.com/anthropics/anthropic-sdk-go/releases/tag/v2.26.0) | [java](https://github.com/anthropics/anthropic-sdk-java/releases/tag/v3.26.0) | [ruby](https://github.com/anthropics/anthropic-sdk-ruby/releases/tag/v2.24.0) | [rust](https://github.com/anthropics/anthropic-sdk-rust/releases/tag/v0.4.0) | [csharp](https://github.com/anthropics/anthropic-sdk-csharp/releases/tag/Vertex-v1.1.1) | [php](https://github.com/anthropics/anthropic-sdk-php/releases/tag/v1.24.0) | [cli](https://github.com/anthropics/anthropic-cli/releases/tag/v2.23.0) | [terraform](https://github.com/anthropics/terraform-provider-anthropic/releases/tag/v0.5.0) | [ClaudeForFoundationModels](https://github.com/anthropics/ClaudeForFoundationModels/releases/tag/0.2.4) | [code-action](https://github.com/anthropics/claude-code-action/commit/92108e372b32161ccd627db3f850fe4b36e58a10) | [constitution](https://github.com/anthropics/claude-constitution/commit/6ac324c75ae4c1e52c222b0a4c7ad10a2269a6f6) | [prompt-eng #119](https://github.com/anthropics/prompt-eng-interactive-tutorial/pull/119) | [life-sciences #56](https://github.com/anthropics/life-sciences/pull/56) | [life-sciences #63](https://github.com/anthropics/life-sciences/pull/63) | [uplifting #45](https://github.com/anthropics/uplifting-biomolecular-modeling/pull/45) | [oss-scanner #1818](https://github.com/anthropics/oss-scanner/pull/1818) | [oss-scanner #1811](https://github.com/anthropics/oss-scanner/pull/1811) | [plugins #7404](https://github.com/anthropics/claude-plugins-official/pull/7404) | [plugins #7408](https://github.com/anthropics/claude-plugins-official/pull/7408)
- 社区、评测、媒体与竞品对照：[Boris Cherny](https://borischerny.com/ai/2026/12/21/software-singularity.html) | [Tenable](https://www.tenable.com/blog/tenable-tests-anthropic-claude-opus-5-6-attack-path-analysis-benchmarks) | [FMF](https://www.frontiermodelforum.org/updates/announcement-nvidia-and-spacexsi-join-the-frontier-model-forum/) | [Artificial Analysis](https://artificialanalysis.ai/models/claude-opus-5-6) | [Simon Willison](https://simonwillison.net/2026/Dec/21/claude-5-6/) | [HN 50995718](https://news.ycombinator.com/item?id=50995718) | [HN 50999227](https://news.ycombinator.com/item?id=50999227) | [HN 50999499](https://news.ycombinator.com/item?id=50999499) | [HN 50999769](https://news.ycombinator.com/item?id=50999769) | [HN 50984048](https://news.ycombinator.com/item?id=50984048) | [HN 50983207](https://news.ycombinator.com/item?id=50983207) | [r/ClaudeAI 1yqfr9a](https://www.reddit.com/r/ClaudeAI/comments/1yqfr9a/opus_56_and_sonnet_56_anthropic/) | [r/ClaudeAI 1yqgoyt](https://www.reddit.com/r/ClaudeAI/comments/1yqgoyt/opus_56_with_2x_usage_and_free_reset_till_3rd_jan/) | [r/ClaudeAI 1yqkjye](https://www.reddit.com/r/ClaudeAI/comments/1yqkjye/i_tested_astra_63_vs_opus_56_in_my_game_and_opus/) | [r/ClaudeAI 1yqm3n0](https://www.reddit.com/r/ClaudeAI/comments/1yqm3n0/opus_56_seems_too_context_hungry/) | [r/ClaudeCode 1yqko45](https://www.reddit.com/r/ClaudeCode/comments/1yqko45/opus_56_vs_sonnet_56_on_3d_sonnet_wins_cheaper/) | [V2EX 1266477](https://www.v2ex.com/t/1266477) | [36氪](https://eu.36kr.com/zh/p/4122560022728963) | [财联社 2568302](https://www.cls.cn/detail/2568302) | [财联社 2568356](https://www.cls.cn/detail/2568356) | [IT之家 1045428](https://m.ithome.com/html/1045428.htm) | [YouTube 0RiE31ixq7A](https://www.youtube.com/watch?v=0RiE31ixq7A) | [YouTube OMM7JFrMXQM](https://www.youtube.com/watch?v=OMM7JFrMXQM) | [YouTube r670vsYKH00](https://www.youtube.com/watch?v=r670vsYKH00) | [MITNC](https://github.com/the-shop/mitnc) | [verne.sh](https://verne.sh/goodbye-anthropic/) | [Axios](https://www.axios.com/2026/12/21/scoop-openai-anthropic-deals-unreleased-models) | [AI Weekly](https://aiweekly.co/alerts/openai-anthropic-pitch-nine-figure-unreleased-model-deals) | [AI Release Tracker](https://aireleasetracker.com/model/anthropic/claude-opus-5.6) | [Finout](https://www.finout.io/blog/claude-opus-5-6-pricing) | [Classmethod](https://dev.classmethod.jp/articles/20261222-cc-updates-v2-1-354/) | [Commontraces](https://emergent.sh/news/commontraces-opens-cc0-pool-real-coding-agent-traces) | [Codex alpha.20](https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.20) | [Pi v1.11.0](https://github.com/earendil-works/pi/releases/tag/v1.11.0) | [Cline #15944](https://github.com/cline/cline/pull/15944) | [VS Marketplace](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code) | [JetBrains](https://plugins.jetbrains.com/plugin/27310-claude-code-beta-/) | [Expanding Safeguards](https://www.anthropic.com/news/expanding-safeguards-ai-research)

---

## 采集状态

- **已检查来源**：Anthropic Newsroom / Engineering / Research、Claude Changelog 及各 12-21 子页、Claude Code Docs Changelog、Claude Desktop/Cowork Docs Changelog、Claude Platform Release Notes 与模型文档、Claude Help Center、Claude Status、GitHub `anthropics` 组织（26 个 12-21 以来推送仓库的 Releases/Commits/PRs/Issues）、`the-shop/mitnc`、竞品 GitHub（`openai/codex`、`cline/cline`、`earendil-works/pi`）、Visual Studio Marketplace、JetBrains Marketplace、Claude Marketplace 搜索、Hacker News、Reddit（`r/ClaudeAI`、`r/ClaudeCode`、`r/Anthropic`、`r/LocalLLaMA`）、YouTube、V2EX、中文科技媒体（36氪/爱范儿、财联社、IT之家）、Tenable Research、Frontier Model Forum、Artificial Analysis、Simon Willison、Boris Cherny。
- **失败 / 受限来源**：
  - `X / Twitter`（`site:x.com` 搜索与原推文访问）：登录墙与检索无结果，未直读 `@littmath`、`@__alpoge__` 等源推文。
  - `axios.com/2026/12/21/scoop-openai-anthropic-deals-unreleased-models`：抓取工具返回不可访问（疑似付费墙/反爬限制），仅保留二级报道与搜索摘要并标为观察池。
  - VM Shell 非 GitHub 出站请求（`assets.claude.com` `curl -sI`）：受限超时无响应，配图取自 `google_search` 返回的官方 `claude.com/changelog/design-3d-parts-in-claude` 页面元数据 URL。
  - `support.anthropic.com` / `claude.com/marketplace/plugins` 过去 24h 全量列表无独立 RSS 枚举，依赖定向检索未见 12-21 新增插件。
- **初始候选数**：142（含 GitHub 26 仓提交/发行、约 40+ 新增 issues/PRs、官网与文档 20+ 条、HN/Reddit/V2EX/YouTube/媒体与竞品检索条目）
- **保留来源数**：97
- **是否执行二次补搜（`secondPass`）**：`false`（首轮即覆盖全量官方发行与高置信社区反馈；额外完成了专项子页核验与 5.6/护栏误拦补充检索）

---
title: "Claude 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-28T00:00:00+08:00"
updatedAt: "2026-12-28T11:06:46+08:00"
description: "Claude 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "anthropics/claude-code commit 83819c4d (chore: Update mods/)"
featuredUrl: "https://github.com/anthropics/claude-code/commit/83819c4d3b6d1bb188b5056a7e06dd41c49e0fdf"
featuredSummary: "更新 mods/easel 调色板（quiet 改用 inactive 并启用 dimColor 防止部分终端隐藏亮黑）及 mods/types/claude-code.d.ts rows 滚动注释（+5/-2）。 Claude 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-28 09:05 +08:00"
featuredTags: ["Claude Code","Official","UI"]
featuredImage: "https://opengraph.githubassets.com/f99ddf24c2ba1165d5f195b6c301904192997ee977fa4e229e9ae37c9daa5f25/anthropics/claude-code/commit/83819c4d3b6d1bb188b5056a7e06dd41c49e0fdf"
featuredImageAlt: "GitHub commit card for anthropics/claude-code 83819c4d (chore: Update mods/)"
featuredImageCaption: "图片来源：GitHub（anthropics/claude-code 提交 83819c4d，2026-12-28）"
tags:
  - "观察池"
  - "Agent"
  - "Analysis"
  - "Anthropic"
  - "Benchmark"
  - "Bug"
  - "Business"
  - "China"
  - "Chrome"
  - "Claude"
  - "Claude Code"
  - "Codex"
  - "Comparison"
  - "Computer Use"
  - "Cowork"
  - "Desktop"
  - "Ecosystem"
  - "Incident"
  - "Infrastructure"
  - "Issue"
  - "License"
  - "Marketplace"
  - "MCP"
  - "MITNC"
  - "Mobile"
  - "Official"
  - "Opus 5.6"
  - "OSS Scanner"
  - "Plugins"
  - "Policy"
  - "Projects"
  - "Reddit"
  - "Safeguards"
  - "Safety"
  - "Security"
  - "Sentiment"
  - "Skills"
  - "Status"
  - "Techmeme"
  - "Types"
  - "UI"
  - "Workflow"
  - "X"
---

## 今日概览

统计窗口：`2026-12-27 11:00` – `2026-12-28 11:00 +08:00`（UTC `2026-12-27T03:00:00Z` – `2026-12-28T03:00:00Z`）。过去 24 小时 Anthropic 未发布新模型或主要正式版本，但 **[Claude Status](https://status.claude.com/) 披露了 12-27 影响网页版 Claude Code 与 Claude Cowork 的上游云故障及潜在文件缺失/损坏预警**（官方已恢复并呼吁保留旧会话），引发社区对强制上云风险与赔偿上限的集中批评。代码层面仅合入 `claude-code` 两条维护提交与 `oss-scanner` 一条 Drupal 构建修复 PR。

## Tier 1 监测矩阵

| 监测项 | 状态 | 过去 24 小时进展 / 核验基线 |
| --- | --- | --- |
| Claude Code CLI | 无新增正式发布（2 条维护提交 + 云端故障） | 正式版仍为 `v2.1.358`（`2026-12-24`）。合入 `83819c4d` 与 `82f8785c` 两条 `chore: Update mods/` 提交，新增 196 个 issues。网页版会话受 12-27 上游云故障影响，本地 CLI 未被点名受波及。 |
| VS Code / JetBrains 集成 | 无新增正式发布（VS Code 安装量更新） | VS Code 扩展 `anthropic.claude-code` 仍为 `2.1.358`（安装量升至 `33,001,036`）；JetBrains 官方插件动态表格未渲染，最新版本号**未确认**（基线 `0.1.17-beta`）。 |
| Managed Agents（sessions / webhooks / environments / memory stores） | 无新增 | `platform.claude.com/docs/en/release-notes/overview` 最新停于 `2026-12-22`。 |
| Skills 与市场 | 无新增官方规范变更（第三方插件更新） | `anthropics/skills` 与 `claude-plugins-official` 均 0 新提交；后者新报 `security-guidance` 内存超 3 GB 问题（`#7459` / PR `#7460`）。Marketplace 多款第三方插件标注 Dec 27 更新。 |
| Claude Developer Platform | 无新增 | 变更日志停于 `2026-12-22`；Console/API 均保持 Operational，未受 12-27 故障波及。 |
| Agent SDK | 无新增 | Python 停于 `v0.2.205`（12-24），TypeScript 停于 `v0.3.358`（12-24），均 0 新提交。 |
| Cowork | 故障通告（已恢复，存在丢档风险） | 版本停于 `v19.56994.1`（12-22）。12-27 `19:21–21:14 +08:00` 故障期间部分会话无响应，官方预警 `18:40–19:30 +08:00`（含此后写入）文件可能缺失或损坏，提醒勿删除或归档旧会话。 |
| Design | 无新增 | 帮助中心与官网变更日志均无 24h 新公告。 |
| Tag / @Claude sessions | 无新增 | 平台变更日志停于 `2026-12-22`。 |
| 当前官方编码模型（Sonnet / Opus / Haiku） | 无新增发布 | 现行矩阵为 `Claude Opus 5.6`（$4/$20）、`Claude Sonnet 5.6`（$2/$10）、`Claude Haiku 5.5`（$0.10/$0.50）；社区持续反馈 Opus 5.6 长思考打满 128K 输出上限及护栏切换问题。 |

## Tier 2 监测矩阵

| 监测项 | 状态 | 备注 |
| --- | --- | --- |
| Chrome / 浏览器代理 | 无新增官方发布（有 Bug 报修） | 新报重 SPA 页面 `javascript_tool` 45s 超时（`#120907`）及 Dia 扩展超时（`#120819`）。 |
| Desktop / Preview | 无新增官方发布 | Cowork/Desktop 停于 `v19.56994.1`；社区新报 Windows 桌面版 Opus 5.6 思考超限（`#120825`）及 macOS Computer Use 误触急停（`#120967`）。 |
| Marketplace / Connectors / Plugins | 第三方插件版本更新 | 如 `Long Session v0.1.4`、`GA4 Skills v1.0.0`（均标 Dec 27）；`#120944` 报云端 Projects MCP tasks 停止声明能力。 |
| 当前官方创意/视频模型、Voice Mode、Microsoft 365 集成 | 无新增 / 未确认 | 未见独立官方视频模型；Voice Mode 无更新（社区 `#120986` 呼吁多会话语音统筹）；M365 集成无 24h 新变化。 |

## Tier 3 垂直领域与安全

- **Security（已核验）**：`anthropics/oss-scanner` 合并 PR `#1921`（Drush 15 适配，恢复自 12 月初停摆的 Drupal 扫描），并新增 5 个待审入驻 PR（`#1918–#1920`、`#1922–#1923`）。`claude-plugins-official` 新报 `#7459`（`security-guidance` 钩子将百万未跟踪文件 `git status -uall` 载入内存导致 >3 GB 占用）。
- **Science / Healthcare / 其他垂直领域**：24h 无新官方公告；`status.claude.com` 显示 Claude for Government Operational。Financial Services、Legal、Nonprofits、Education、Customer Support 均无新增。

## 官方更新（按时间倒序）

1. **2026-12-28 09:05 +08:00｜`anthropics/claude-code` commit `83819c4d`**：`chore: Update mods/`（+5/-2），将 `mods/easel` 的 `quiet` 终端色从 `ansi256(8)` 改为 `inactive` 并启用 `dimColor`，补充 `rows` 滚动注释。https://github.com/anthropics/claude-code/commit/83819c4d3b6d1bb188b5056a7e06dd41c49e0fdf
2. **2026-12-28 06:33 +08:00｜`anthropics/oss-scanner` 合并 PR `#1921`**：修复 Drupal 适配 Drush 15 的构建故障，恢复开源漏洞扫描。https://github.com/anthropics/oss-scanner/pull/1921
3. **2026-12-28 01:45 +08:00｜`anthropics/claude-code` commit `82f8785c`**：`chore: Update mods/`（+4/-4），澄清 `AgentSpec` 与 `CommandSpec` 短名称仅限 ASCII 字母、数字、`_` 和 `-`。https://github.com/anthropics/claude-code/commit/82f8785c6ebbb8b766826362633ddf2ce1b251a7
4. **2026-12-27 19:21–21:14 +08:00｜Claude Status 上游云故障通告（已恢复）**：网页版 Claude Code 与 Claude Cowork 部分会话无响应；官方将排查窗口扩至 `2026-12-27 18:40–19:30 +08:00`（`10:40–11:30 UTC`，含此后写入的文件），提示可能缺失或损坏并呼吁不要删除或归档旧会话。12-28 全线恢复 Operational。主页面：https://status.claude.com/ ；历史记录：https://status.claude.com/history
5. **2026-12-28 10:30 +08:00（最新一条）｜`anthropics/oss-scanner` 新增 5 个待审入驻 PR**：含 `#1923`（`cygaco/master-console`，open 未合并）等。https://github.com/anthropics/oss-scanner/pull/1923
6. **2026-12-27｜Claude Marketplace 第三方插件更新（已验证）**：[Long Session v0.1.4](https://claude.com/marketplace/plugins/long-session)（上下文阈值交接与规则体积检查）与 [GA4 Skills by Automations.app v1.0.0](https://claude.com/marketplace/plugins/ga4-skills-by-automations-app)（12 项只读分析技能）。

<figure class="source-image">
  <a href="https://github.com/anthropics/claude-code/commit/83819c4d3b6d1bb188b5056a7e06dd41c49e0fdf"><img src="https://opengraph.githubassets.com/f99ddf24c2ba1165d5f195b6c301904192997ee977fa4e229e9ae37c9daa5f25/anthropics/claude-code/commit/83819c4d3b6d1bb188b5056a7e06dd41c49e0fdf" alt="GitHub commit card for anthropics/claude-code 83819c4d (chore: Update mods/)" loading="lazy" /></a>
  <figcaption><a href="https://github.com/anthropics/claude-code/commit/83819c4d3b6d1bb188b5056a7e06dd41c49e0fdf">图片来源：GitHub（anthropics/claude-code 提交 83819c4d，2026-12-28）</a></figcaption>
</figure>

*(注：官方公告、状态通告与 OSS Scanner 维护记录均不计入社区正面口碑。)*

## 社区口碑：Love / Hate

### Love（正面反馈）
- **基准与工作流共鸣**：[Techmeme 12-27 聚合](https://www.techmeme.com/261227/h1335) 持续传播 `Opus 5.6` 在 ARC-AGI-3 的领先表现（Standard `86.6%` XHigh / Provider Adapter `100.0%`）；[The Next Web](https://thenextweb.com/news/claude-code-creator-boris-cherny-tips-code-changes) 梳理 Boris Cherny 的 12 条建议（原帖 12-23 浏览破 1,250 万），带动实用工作流讨论。

### Hate（负面反馈与摩擦）
- **强制上云叠加丢档风险**：[MACCUS](https://maccus.fr/en/claude-cowork-missing-files/) 与 [i10X News](https://i10x.ai/news/claude-code-outage-missing-damaged-files) 指出，这是近 50 起事故中唯一提示文件缺失/损坏者，且 10 月 6 日取消 Pro/Max/Ultra 纯本地 Cowork 模式后，云端故障直接威胁用户文件而条款限制间接数据损失赔偿；[r/ClaudeAI 故障集中帖](https://www.reddit.com/r/ClaudeAI/comments/1yuq8dy/discussion_hub_for_new_claude_incident_some/) 已锁定无评论。
- **稳定性、长思考与护栏摩擦**：24h 内集中出现新 Issue——[`#120802`](https://github.com/anthropics/claude-code/issues/120802)（Opus 5.6 反复生成破坏性/错误 shell 命令）、[`#120825`](https://github.com/anthropics/claude-code/issues/120825)（Windows 桌面版思考直达 128K 输出上限约 13 分钟无正文）、[`#120824`](https://github.com/anthropics/claude-code/issues/120824)（压缩后跳过必选 Skills）、[`#120918`](https://github.com/anthropics/claude-code/issues/120918)（护栏降级至 Opus 4.8 期间手机消息丢失）、[`#120967`](https://github.com/anthropics/claude-code/issues/120967)（macOS Computer Use 发送 Escape 误触急停）、[`#120944`](https://github.com/anthropics/claude-code/issues/120944)（云端 Projects MCP tasks 停止声明能力）、[`#120907`](https://github.com/anthropics/claude-code/issues/120907)（Chrome `javascript_tool` 45s 超时）、[`#120861`](https://github.com/anthropics/claude-code/issues/120861)（Android Recents 被子会话淹没）及 [`claude-plugins-official#7459`](https://github.com/anthropics/claude-plugins-official/issues/7459)（`security-guidance` >3 GB 内存）。
- **MITNC 抵制协议与额度焦虑**：[AI Weekly](https://aiweekly.co/alerts/chinese-firms-adopt-no-claude-license-to-lock-out-anthropic) 与 [ibl.ai](https://ibl.ai/blog/no-claude-license-mitnc-startlux-check-ai-dependencies) 跟进 `the-shop/mitnc`（实测达 `25,565★`），但两家对采纳仓库数口径不一（约 3,000 vs 17,000+，待核）。[The Next Web](https://thenextweb.com/news/claude-code-creator-boris-cherny-tips-code-changes) 另指出多代理 Projects 消耗额度引发用户不满。

### 口碑评估与置信度
- **总体判断**：**明显偏负（Mixed-to-Negative）**。模型实力与编码工作流仍获认可，但 12-27 云端丢档预警、缺乏纯本地退路、Opus 5.6 护栏/稳定性 Bug 及 `MITNC` 协议抵制共同拉低口碑。
- **置信度**：**高**（有官方状态页事故记录、196 条新 GitHub Issues 及多家独立媒体复盘支撑；但 Reddit 集中帖已锁定限制了社区直采声量）。

## 竞品横向对比

- **OpenAI Codex**：24h 内连发 `alpha.26–alpha.32` 至 https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.32 （详见 OpenAI 专题页）；MACCUS 与 i10X 对比指出 Codex Cloud 默认保留 7 天可恢复 VM 状态，容灾体验优于当前缺少自动回溯的 Claude 云端会话。
- **Google Gemini**：[Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/) 于 12-27 在 Gemini Carbon/Neon 上线密码分析护栏（详见行业专题页），Techmeme/X 舆论将其对标 Anthropic 护栏路线。
- **Pi / DeepSeek Harness / Cline / Cursor**：`earendil-works/pi` 24h 合入取消写入防截断等可靠性提交（详见开源专题页）；`deepseek-ai/deepseek-harness` 与 `cline/cline` 24h 均 0 新提交；Cursor 改名 Grok Build 之细节待本轮外独立核验。

## 日期未确认

- **MITNC 采纳规模口径分歧**：`ibl.ai` 称独立索引约 3,000 个仓库，而 `AI Weekly` 引述 SCMP 称超 17,000 个项目，统计口径与核验时点未统一。
- **JetBrains 插件最新版本号**：`plugins.jetbrains.com` 动态版本表未渲染，未确认是否有新版。

## 观察池

- **数据中心与基建动态**：[The Next Web](https://thenextweb.com/news/nscale-data-centre-collapse-anthropic-monarch) 报道州环保部确认 Nscale 为 Anthropic 所建工地 12-06 局部坍塌（无人受伤），需在 2 月前完成融资以保住 450 亿美元合同；[MLQ.ai](https://mlq.ai/news/anthropic-pays-up-to-295000-for-data-center-community-managers/) 发现 Anthropic 高薪招聘数据中心社区关系岗。
- **舆论与政策交锋**：[CellCog](https://cellcog.ai/blog/is-anthropic-the-riskiest-ai-company/) 事实核查 David Sacks 对 Anthropic 的四项风险指控，指出两项同样适用于 OpenAI 且缺乏客观风险排序。
- **故障影响规模未披露**：12-27 云端故障受影响人数、具体上游云商与受损文件恢复进度仍未公开。

## 来源链接

- https://status.claude.com/
- https://status.claude.com/history
- https://github.com/anthropics/claude-code/commit/83819c4d3b6d1bb188b5056a7e06dd41c49e0fdf
- https://github.com/anthropics/claude-code/commit/82f8785c6ebbb8b766826362633ddf2ce1b251a7
- https://github.com/anthropics/oss-scanner/pull/1921
- https://github.com/anthropics/oss-scanner/pull/1923
- https://maccus.fr/en/claude-cowork-missing-files/
- https://i10x.ai/news/claude-code-outage-missing-damaged-files
- https://www.reddit.com/r/ClaudeAI/comments/1yuq8dy/discussion_hub_for_new_claude_incident_some/
- https://claude.com/marketplace/plugins/long-session
- https://claude.com/marketplace/plugins/ga4-skills-by-automations-app
- https://github.com/anthropics/claude-plugins-official/issues/7459
- https://github.com/anthropics/claude-code/issues/120802
- https://github.com/anthropics/claude-code/issues/120825
- https://github.com/anthropics/claude-code/issues/120824
- https://github.com/anthropics/claude-code/issues/120918
- https://github.com/anthropics/claude-code/issues/120967
- https://github.com/anthropics/claude-code/issues/120944
- https://github.com/anthropics/claude-code/issues/120907
- https://github.com/anthropics/claude-code/issues/120861
- https://thenextweb.com/news/claude-code-creator-boris-cherny-tips-code-changes
- https://aiweekly.co/alerts/chinese-firms-adopt-no-claude-license-to-lock-out-anthropic
- https://ibl.ai/blog/no-claude-license-mitnc-startlux-check-ai-dependencies
- https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/
- https://www.techmeme.com/261227/h1335
- https://cellcog.ai/blog/is-anthropic-the-riskiest-ai-company/
- https://thenextweb.com/news/nscale-data-centre-collapse-anthropic-monarch
- https://mlq.ai/news/anthropic-pays-up-to-295000-for-data-center-community-managers/
- https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.32

## 采集状态

- **已检查来源**：Anthropic 官网（News / Research / Engineering）、Claude Code / Platform / Cowork / Support 变更日志、Claude Status 与 History、VS Code Marketplace、Claude Marketplace、`orgs/anthropics` 全部活跃 GitHub 仓库、`the-shop/mitnc` / `StartLux-Prism`、竞品仓库（`codex` / `pi` / `dsh` / `cline`）、Reddit、HN、Techmeme 及主流科技安全媒体。
- **失败来源及原因**：`anthropics/claude-desktop` 与 `anthropics/mcp` 返回 404；JetBrains 插件页动态版本表未渲染；X 站内直连受限（经 Techmeme 与二级报道补充）；`r/ClaudeAI` 集中帖锁帖无评论；Shell 外网受限未能直连校验 `opengraph.githubassets.com`（图片 URL 为直接从 `github.com` HTML 提取的 `og:image`）。
- **候选与保留**：初筛候选 **56** 条，去重后保留 **29** 条来源。
- **二次补搜**：未触发（主搜索已获充分一手来源）。

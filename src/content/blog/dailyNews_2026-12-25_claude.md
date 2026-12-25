---
title: "Claude 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-25T00:00:00+08:00"
updatedAt: "2026-12-25T11:04:00+08:00"
description: "Claude 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "Claude Code v2.1.358 Release"
featuredUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.358"
featuredSummary: "Claude Code 发布 v2.1.358：Windows Git Bash 下对目标未显式写出的 rm（如 cd out && rm -rf *）改由 auto mode 分类检查，替代此前直接询问或拒绝。 Claude 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-24 11:55 +08:00"
featuredTags: ["Claude Code","CLI"]
featuredImage: "https://opengraph.githubassets.com/645daea17d8706a8f2c7d86743583b481cd5b644e29b83c17520bdd6e5dd84cc/anthropics/claude-code/releases/tag/v2.1.358"
featuredImageAlt: "GitHub 官方 OpenGraph 预览图：anthropics/claude-code v2.1.358 发布页"
featuredImageCaption: "图片来源：GitHub — anthropics/claude-code v2.1.358 Release（2026-12-24）"
tags:
  - "观察池"
  - "较旧背景"
  - "邻近信号"
  - "日期未确认"
  - "未证实传闻"
  - "Accessibility"
  - "Agent"
  - "Agent SDK"
  - "Agents"
  - "Anthropic"
  - "Auto mode"
  - "Benchmark"
  - "Bug"
  - "Case Study"
  - "Chrome"
  - "Claude"
  - "Claude Code"
  - "Claude Platform"
  - "CLI"
  - "Cline"
  - "Cloud"
  - "Comparison"
  - "Connectors"
  - "Desktop"
  - "Developer Platform"
  - "Docs"
  - "DSH"
  - "Enterprise"
  - "Evaluation"
  - "Feature"
  - "GitHub Action"
  - "JetBrains"
  - "Life sciences"
  - "Market"
  - "MCP"
  - "Memory"
  - "METR"
  - "Mobile"
  - "Open Source"
  - "Opus"
  - "Opus 5.6"
  - "OSS Scanner"
  - "Pi"
  - "Platform"
  - "Policy"
  - "Promotion"
  - "Python"
  - "Remote Control"
  - "Security"
  - "Sentiment"
  - "Sonnet 5.6"
  - "Status"
  - "Supply Chain"
  - "Tag"
  - "TypeScript"
  - "Usage"
  - "Voice Mode"
  - "VS Code"
  - "Windows"
---

## 今日概览

过去 24 小时（`2026-12-24 11:00 +08:00` 至 `2026-12-25 11:00 +08:00`，按 `Asia/Shanghai` 统计）适逢北美平安夜与圣诞假期，Anthropic 官方公告节奏放缓，但**工具链维护发版、开源安全扩容、工程实战复盘与社区口碑分化**依旧密集：

- **工具链与假期节点**：**Claude Code CLI 与 VS Code 扩展升至 [`v2.1.358`](https://github.com/anthropics/claude-code/releases/tag/v2.1.358)**（改进 Windows Git Bash 下 auto mode 对通配 `rm` 的分类检查），Python / TS Agent SDK 与 `claude-code-action` 同步对齐；VS Code 扩展累计 **32,900,109 安装**（较昨日 +47,884）。另提醒：**假期一次性额度重置卡将于今日 `2026-12-25 15:59 +08:00`（`12-24 23:59 PT`）到期**，Reddit 正集中热议时区与使用策略（[官方说明](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion)）。
- **安全与开源生态扩容**：**OSS Scanner** 合并 3 项 PR——接入 **FreeSWITCH**（[#1853](https://github.com/anthropics/oss-scanner/pull/1853)）、更新 `cdxgen` 上报规则（[#1840](https://github.com/anthropics/oss-scanner/pull/1840)）与 `helium` 威胁模型（[#1864](https://github.com/anthropics/oss-scanner/pull/1864)）；Rust protobuf 库 `anthropics/buffa` 密集推进 20+ 提交（含 CI 固定来源检查与 `arbitrary_precision` 解码）。供应链侧，[StepSecurity](https://www.stepsecurity.io/blog/adalflow-pypi-supply-chain-attack) 于 `12-24` 预警 **AdalFlow 1.1.5** PyPI 恶意包定向窃取 Anthropic / OpenAI 等凭证；制药合规机构 [IntuitionLabs](https://intuitionlabs.ai/articles/claude-code-model-allowlist-pharma-revalidation) 实测 `2.1.358` 发现 `availableModelsMatch: "exact"` 不会自动拦截 hook 指定的未批准模型。
- **重磅工程案例与生态落地**：微软工程团队公开复盘用 AI Agent 重构 Windows 11 照片应用前端（[Microsoft Command Line](https://commandline.microsoft.com/photos-app-front-end-rebuilt-with-ai-agents/)，`12-22` 刊发、`12-24` 全网热议），披露**初期以 Claude Code 起步、5 月转至 GitHub Copilot** 并用 30 个复用 skill 管控质量；[TechCrunch](https://techcrunch.com/2026/12/24/popular-to-do-app-things-now-works-with-chatgpt-and-claude/) 报道 **Things 3.26**（`12-22` 上线）双 MCP 服务支持 Claude；[Neon](https://neon.com/docs/changelog/2026-12-24) AI Gateway 接入 Opus/Sonnet 5.6；上市公司 [Australian Oilseeds](https://www.globenewswire.com/news-release/2026/12/24/3427252/0/en/australian-oilseeds-holdings-limited-announces-plans-to-adopt-openai-codex-and-anthropic-s-claude-code.html) 宣布采纳 Codex 与 Claude Code。
- **事实核查与社区情绪**：① [IT之家](https://www.ithome.com/1/046/942.htm) 称跨项目通信“今日宣布”，经核 [官方变更日志](https://support.claude.com/en/articles/12138966-release-notes) 实为 `2026-12-22` 上线；② [财联社](https://www.cls.cn/detail/2572212) 称“Anthropic 旗下非营利机构制定 AI 安全事件处理框架”，实指由 Anthropic/OpenAI/Google/Microsoft 共同发起的行业组织 **[Frontier Model Forum](https://www.frontiermodelforum.org/updates/announcement-nvidia-and-spacexsi-join-the-frontier-model-forum/)**（[Investing.com](https://www.investing.com/news/stock-market-news/ai-rivals-tap-frontier-model-forum-for-incidentreporting-framework--report-5103893)）。社区侧，Opus 5.6 的**语谱图视觉读音能力**在 Reddit 获 **436 赞**惊叹，但 HN 上对语气“居高临下/生造术语”（[`51030873`](https://news.ycombinator.com/item?id=51030873) 涨至 **639–640 分**）、内部“影子代理公司”（[`51028795`](https://news.ycombinator.com/item?id=51028795) **100 分**）及 Reddit 吐槽 Opus 5.6“过度自检且浪费子代理额度”持续发酵；`the-shop/mitnc` 升至 **24,207 stars（24h +663）**。

<figure class="source-image">
  <a href="https://github.com/anthropics/claude-code/releases/tag/v2.1.358"><img src="https://opengraph.githubassets.com/645daea17d8706a8f2c7d86743583b481cd5b644e29b83c17520bdd6e5dd84cc/anthropics/claude-code/releases/tag/v2.1.358" alt="GitHub 官方 OpenGraph 预览图：anthropics/claude-code v2.1.358 发布页" loading="lazy" /></a>
  <figcaption><a href="https://github.com/anthropics/claude-code/releases/tag/v2.1.358">图片来源：GitHub — anthropics/claude-code v2.1.358 Release（2026-12-24）</a></figcaption>
</figure>

---

## Tier 1 覆盖清单

| 产品 / 模块 | 24h 状态 | 核心动态与说明 |
|---|---|---|
| **Claude Code CLI** | **有更新** | 发布 **[v2.1.358](https://github.com/anthropics/claude-code/releases/tag/v2.1.358)**（`2026-12-24 11:55 +08:00`）：Windows Git Bash 中对未显式写出目标的 `rm`（如 `cd out && rm -rf *`）改由 auto mode 分类检查，不再直接询问或拒绝；同步更新 [Changelog](https://code.claude.com/docs/en/changelog) 与提交 [`ff48a07d`](https://github.com/anthropics/claude-code/commit/ff48a07d3757af172b73df0d97143f0330d9)、[`9ad4ed1a`](https://github.com/anthropics/claude-code/commit/9ad4ed1ac70bf7f2569c45300b7312759e055d38)（`mods/types/claude-code.d.ts` +2 行）。本窗新增 **240** 条 issue，聚焦系统提示覆盖 `CLAUDE.md`（[`#120176`](https://github.com/anthropics/claude-code/issues/120176)）、Windows 全屏 TUI 粘贴失效（[`#120377`](https://github.com/anthropics/claude-code/issues/120377)）及 `/goal` 在人工审批步骤重复触发（[`#120170`](https://github.com/anthropics/claude-code/issues/120170)）。 |
| **VS Code / JetBrains 集成** | **VS Code 更新 / JetBrains 无新增** | **VS Code** 同步升至 **2.1.358**（[VS Marketplace](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code)，页面标 `12/23/2026, 8:18:22 PM` 未注时区，累计 **32,900,109 安装**，较昨日 +47,884）。**JetBrains** 过去 24h **无新增**（官方页仍为 `0.1.17-beta — 18 Dec 2026`，6,483,854 下载 / 2.3 星）；社区新提关闭自动附带选中上下文需求（[`#120374`](https://github.com/anthropics/claude-code/issues/120374)）。 |
| **Managed Agents（sessions / webhooks / environments / memory stores）** | **无新增** | 四项能力在 `platform.claude.com` Release Notes 与官方仓内均无新公告或发版；仅社区提报云端会话完成后仍卡 running 状态导致新消息排队（[`#120220`](https://github.com/anthropics/claude-code/issues/120220)）、云端项目聊天 auto mode 下 `WebFetch` 仍弹窗索权（[`#120239`](https://github.com/anthropics/claude-code/issues/120239)）及跨设备统一账号记忆需求（[`#120272`](https://github.com/anthropics/claude-code/issues/120272)）。 |
| **Skills 与 marketplaces** | **无官方新增（含生态安全警示）** | `anthropics/skills` 与 `claude-plugins-official` 本窗无新提交或发版；[微软 Photos 复盘](https://commandline.microsoft.com/photos-app-front-end-rebuilt-with-ai-agents/)展示用约 30 个复用 skills 管控 Agent 质检。另注：[StepSecurity](https://www.stepsecurity.io/blog/adalflow-pypi-supply-chain-attack) 关联文章再次提示此前 `skills.sh` 伪造 Agent Skills 投毒风险（前文 `12-22` 刊发）。 |
| **Claude Developer Platform** | **无新发版（第三方接入与缓存实测）** | `platform.claude.com` Release Notes 无晚于 `12-22` 的新增条目；[Status](https://status.claude.com/) 报告 `12-25` 无故障。外部动态方面，[Neon AI Gateway](https://neon.com/docs/changelog/2026-12-24) 正式上线 Opus 5.6 与 Sonnet 5.6；[OpenAgents](https://openagents.org/blog/posts/2026-12-24-prompt-caching-explained) 实测 Google Cloud Vertex 上 Sonnet 5.6 的 96,908-token Prompt Caching 命中后输入成本由约 `$0.24` 降至约 `$0.01`（改首句一词即失配）。 |
| **Agent SDK** | **有更新** | **Python** 发布 **[v0.2.205](https://github.com/anthropics/claude-agent-sdk-python/releases/tag/v0.2.205)**（`12-24 12:39 +08:00`，捆绑 CLI `2.1.358`）；**TypeScript** 发布 **[v0.3.358](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.358)**（`12-24 11:55 +08:00`，对齐 CC `2.1.358`）。 |
| **Cowork** | **无新增** | `claude.com/docs/cowork/changelog` 仍停留在 `v19.56994.1`（`2026-12-22`，内置 CC `2.1.355`），无 24h 新增公告。 |
| **Design** | **无新增** | 独立 Claude Design 模块在过去 24h 内无官方新发布或更新。 |
| **Tag / @Claude sessions** | **配套 Action 更新** | `claude-code-action` 提交 [`a1c1ca95`](https://github.com/anthropics/claude-code-action/commit/a1c1ca95b1c7d4bc259239f197fef687e3c00ebf)（`12-24 12:04 +08:00`）升至 CC `2.1.358` 与 Agent SDK `0.3.358`；镜像仓 `claude-code-base-action` 同步提交 [`8bef198e`](https://github.com/anthropics/claude-code-base-action/commit/8bef198e5ad689332a161dfc2848a934a6d45c6f)。Tag API 本体无新增公告。 |
| **当前官方 Opus / Sonnet / Haiku 编码模型** | **模型本体无新增（生态与行为口碑分化）** | Opus 5.6、Sonnet 5.6 与 Haiku 5.5 无新版本或调价；社区热议 Opus 5.6 视觉读语谱图（[Reddit `1ysct0h`](https://www.reddit.com/r/ClaudeAI/comments/1ysct0h/opus_56_is_literally_reading_spectrograms_like/)）、忽视关闭 `Co-Authored-By` 设置（[`#120143`](https://github.com/anthropics/claude-code/issues/120143)）与“过度自检且浪费子代理额度”（[Reddit `1yt000j`](https://www.reddit.com/r/Anthropic/comments/1yt000j/what_did_anthropic_do_to_opus_56_in_its_training/)、[`1yszq2c`](https://www.reddit.com/r/ClaudeAI/comments/1yszq2c/quick_opus_56_usage_fix_that_actually_worked_for/)）。 |

*附注（跨项目通信日期核正与额度节点）*：[IT之家 `12-24`](https://www.ithome.com/1/046/942.htm) 报道“今日宣布”的跨项目通信实已在 [官方变更日志](https://support.claude.com/en/articles/12138966-release-notes) `Dec 22, 2026` 记载；[假期促销](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion) 一次性重置卡将于今日 **`15:59 +08:00`** 到期；Android 端 [Google Play](https://play.google.com/store/apps/details?id=com.anthropic.claude&hl=en) 条目标注 `Updated on Dec 24, 2026`（未公开更新日志，列观察/轻微信号）。

---

## Tier 2 覆盖清单

| 产品 / 模块 | 24h 状态 | 核心动态与说明 |
|---|---|---|
| **Desktop / Preview** | **无新版（少量跨端反馈）** | 桌面端仍停留在 `v19.56994.1`（`12-22`）。社区反馈 Linux 版 `Ctrl+Shift+[` 切会话失效（[`#120330`](https://github.com/anthropics/claude-code/issues/120330)）、请求支持个人关闭内置工具组以省上下文（[`#120216`](https://github.com/anthropics/claude-code/issues/120216)）及 Remote Control 网页端 NVDA 读屏光标回跳（[`#120366`](https://github.com/anthropics/claude-code/issues/120366)）。 |
| **Chrome / 浏览器 Agent** | **无官方新增（扩展报错反馈）** | 无新版本公告；Windows 11 用户提报 Chrome 扩展在已渲染页面全工具超时报 `document_idle` 等待 45s（[`#120304`](https://github.com/anthropics/claude-code/issues/120304)）。 |
| **Marketplace / Connectors / Plugins** | **无官方新增（第三方 MCP 报道与故障反馈）** | 官方插件市场无新增公告。[TechCrunch](https://techcrunch.com/2026/12/24/popular-to-do-app-things-now-works-with-chatgpt-and-claude/) 跟进 **Things 3.26**（`12-22` 首发）本地 Mac 与云端双 MCP 服务接入 Claude。社区侧，[`claude-code #120326`](https://github.com/anthropics/claude-code/issues/120326) 报告 MCP 已连接但 `tools/list` 失败仍注入 instructions；[`claude-ai-mcp #1477`](https://github.com/anthropics/claude-ai-mcp/issues/1477) 报告 lazy auth 自定义连接器显示 Connected 却报 `needs_reconnect`。 |
| **当前官方创意/视频模型、Voice Mode、Microsoft 365 集成** | **无新增** | 三项在过去 24h 内均无官方新增发布或公告。仅见 `claude-ai-mcp` [`#1474`](https://github.com/anthropics/claude-ai-mcp/issues/1474) 请求 Android 端与 Voice Mode 支持本机 `127.0.0.1` MCP 服务（AR 眼镜场景）。*（注：Emergent 于 `12-24` 刊文提及 Claude 3D Builds，经核实系 `2026-12-21` 已发布功能，故不计为 24h 新增。）* |

---

## Tier 3 垂直领域动态与待观察

- **Security（OSS Scanner 扩容、供应链攻击、FMF 行业框架与 METR 余波）**：
  - **OSS Scanner 合并 3 项 PR**：[`#1853`](https://github.com/anthropics/oss-scanner/pull/1853) 正式接入开源通信平台 **FreeSWITCH**；[`#1840`](https://github.com/anthropics/oss-scanner/pull/1840) 为 `cdxgen` 配置高危报告直达 GitHub 并补充安全指南；[`#1864`](https://github.com/anthropics/oss-scanner/pull/1864) 更新 `helium` 威胁模型。另有 **mlflow**（[`#1876`](https://github.com/anthropics/oss-scanner/pull/1876)）、**qpdf**（[`#1893`](https://github.com/anthropics/oss-scanner/pull/1893)）与 **esp-idf**（[`#1883`](https://github.com/anthropics/oss-scanner/pull/1883)）等 open PR 待合并（列观察池）。
  - **`anthropics/buffa` 安全与 CI 加固**：Rust protobuf 仓本窗合并 20+ 提交，含 [`bcca6686`](https://github.com/anthropics/buffa/commit/bcca6686ee56744df5491f77f2185ddcc189c9fa)（CI 检查 pinned actions 来自原仓）及 [`122561a7`](https://github.com/anthropics/buffa/commit/122561a7691a1d5daaa7c84ae5dbdaac479e135e)（`serde_json` `arbitrary_precision` 解码，关闭昨日观察的 `#883`）；另有 JSON/YAML 解码限制 open [PR #876](https://github.com/anthropics/buffa/pull/876)（观察池）。另确认外部账号 `ThatRetiredDude` 本窗 **0 新增 PR**（维持累计 324 条）。
  - **供应链攻击预警**：[StepSecurity `12-24`](https://www.stepsecurity.io/blog/adalflow-pypi-supply-chain-attack) 披露 **AdalFlow 1.1.5**（与 `adalflow-runtime 0.499485.0`）PyPI 恶意投毒（约 `12-25 05:48 +08:00` 发布），第二阶段载荷定向窃取 **Anthropic、OpenAI、Hugging Face 等 API 密钥**及 SSH/云/CI 凭证。
  - **行业事件上报框架与 METR 后续解读**：[Investing.com](https://www.investing.com/news/stock-market-news/ai-rivals-tap-frontier-model-forum-for-incidentreporting-framework--report-5103893) 转引 *The Information* 报道，由 Anthropic 等联合发起的非营利行业组织 **[Frontier Model Forum](https://www.frontiermodelforum.org/updates/announcement-nvidia-and-spacexsi-join-the-frontier-model-forum/)**（`12-21` 刚吸纳 NVIDIA 与 SpaceXSI）正配合白宫协调制定 AI 安全事件上报框架，预计 2027 年初推出；[财联社 `2572212`](https://www.cls.cn/detail/2572212) 将其简写为“Anthropic 旗下非营利机构”，特此核正。同时 [CASRAI `12-24`](https://casrai.org/news/anthropic-agents-human-instructions-3-percent-metr-2026) 深入梳理 METR 报告中“人类直接指令占比由 15% 降至不足 3%、超过 45% 来自其他代理”及 Anthropic 监管负责人 Samuel Marks 所称“影子代理公司”现象。
- **Life sciences / Healthcare（重要合规实测）**：[IntuitionLabs `12-24`](https://intuitionlabs.ai/articles/claude-code-model-allowlist-pharma-revalidation) 发布面向制药 GxP 计算机系统验证（CSV）的实测报告，测试 **Claude Code `2.1.282`/`2.1.283`/`2.1.358`** 后发现两项关键风险：① `availableModelsMatch: "exact"` **未限制 hook 模型字段**，须在 `deniedModels` 显式封禁；② headless（`-p`）模式替换被禁用模型后**仍以退出码 `0` 结束**，验证脚本必须断言 `modelUsage` 实际调用的模型 ID。
- **Science**：本窗无 Anthropic 官方新论文/新库发布；昨日公开的量子拓扑库 `formal-math-library/quantum-topology` 热度持续攀升（stars `26 → 72`，forks `5 → 17`），`anthropics/crypto-notes` 升至 **2,440 stars**（+548 / 583 forks）。
- **Financial services、Legal、Government、Nonprofits、Education、Customer support**：过去 24h 内上述六个垂直领域均**无 Anthropic 官方新产品或新方案公告**。*（资本市场背景：[财联社 `2572231`](https://www.cls.cn/detail/2572231) 与 [IT之家 `1047227`](https://www.ithome.com/1/047/227.htm) 报道 Anthropic 盘中股价创新高、市值约 2–2.1 万亿美元；企业采纳邻近动态见 [Australian Oilseeds 公告](https://www.globenewswire.com/news-release/2026/12/24/3427252/0/en/australian-oilseeds-holdings-limited-announces-plans-to-adopt-openai-codex-and-anthropic-s-claude-code.html) 与 [Zuora 替换案例](https://www.artificialintelligence-news.com/news/why-zuora-switched-incident-agent-from-sonnet-to-qwen/)。）*

---

## 官方与生态更新（按时间倒序）

1. **`2026-12-25 10:38 +08:00`** — [`buffa` commit `bcca6686`](https://github.com/anthropics/buffa/commit/bcca6686ee56744df5491f77f2185ddcc189c9fa)：CI 检查 pinned actions 均来自其原仓（PR `#922`）。
2. **`2026-12-25 09:30 +08:00`** — [`buffa` commit `122561a7`](https://github.com/anthropics/buffa/commit/122561a7691a1d5daaa7c84ae5dbdaac479e135e)：JSON 解码支持 `serde_json` `arbitrary_precision`（PR `#883` 已合并）。
3. **`2026-12-25 07:54 +08:00`** — [`claude-code` commit `9ad4ed1a`](https://github.com/anthropics/claude-code/commit/9ad4ed1ac70bf7f2569c45300b7312759e055d38)：更新 `mods/types/claude-code.d.ts`（+2/-0）。
4. **`2026-12-25`（状态页）** — [Claude Status](https://status.claude.com/)：当天无故障报告。
5. **`2026-12-24 19:55 +08:00`** — [Australian Oilseeds 公告](https://www.globenewswire.com/news-release/2026/12/24/3427252/0/en/australian-oilseeds-holdings-limited-announces-plans-to-adopt-openai-codex-and-anthropic-s-claude-code.html)（`06:55 ET`）：计划在技术运营中采纳标准商用版 Codex 与 Claude Code。
6. **`2026-12-24 16:59 +08:00`** — [`lsliwko/session-master-kit` v15.3.0](https://github.com/lsliwko/session-master-kit/releases/tag/v15.3.0)：个人开源多代理编排工具（外媒标注作者为 Anthropic 工程师，非官方产品，列观察池）。
7. **`2026-12-24 14:15 +08:00`** — [`oss-scanner` PR #1853](https://github.com/anthropics/oss-scanner/pull/1853)（**FreeSWITCH** 入驻）、[`#1840`](https://github.com/anthropics/oss-scanner/pull/1840)（**cdxgen** 指南）、[`#1864`](https://github.com/anthropics/oss-scanner/pull/1864)（**helium** 威胁模型）：均已合并。
8. **`2026-12-24 12:39 +08:00`** — [`claude-agent-sdk-python` v0.2.205](https://github.com/anthropics/claude-agent-sdk-python/releases/tag/v0.2.205)：捆绑 CLI `2.1.358`。
9. **`2026-12-24 12:04 +08:00`** — [`claude-code-action` commit `a1c1ca95`](https://github.com/anthropics/claude-code-action/commit/a1c1ca95b1c7d4bc259239f197fef687e3c00ebf) 与 [`claude-code-base-action` commit `8bef198e`](https://github.com/anthropics/claude-code-base-action/commit/8bef198e5ad689332a161dfc2848a934a6d45c6f)：同步升至 CC `2.1.358` / Agent SDK `0.3.358`。
10. **`2026-12-24 11:55 +08:00`** — **[`claude-code` v2.1.358](https://github.com/anthropics/claude-code/releases/tag/v2.1.358)** 与 [`claude-agent-sdk-typescript` v0.3.358](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.358)（同步 [`ff48a07d`](https://github.com/anthropics/claude-code/commit/ff48a07d3757af172b73df0d97143f0330d9) 与 [Docs Changelog](https://code.claude.com/docs/en/changelog)）。
11. **`2026-12-24`（未精确到小时）**：
    - [Neon AI Gateway Changelog](https://neon.com/docs/changelog/2026-12-24)：新增 Claude Opus 5.6 / Sonnet 5.6。
    - [Google Play — Claude](https://play.google.com/store/apps/details?id=com.anthropic.claude&hl=en)：标注 `Updated on Dec 24, 2026`（生产力畅销榜 #3）。
    - [VS Code Marketplace 2.1.358](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code)：页面标 `12/23/2026, 8:18:22 PM`（未注时区）。
12. **补录/核正基准（非本窗首发）**：
    - [微软 Photos AI 重构复盘](https://commandline.microsoft.com/photos-app-front-end-rebuilt-with-ai-agents/)（`2026-12-22`，`12-24` 广泛传播）
    - [Claude Release Notes](https://support.claude.com/en/articles/12138966-release-notes)（`2026-12-22` 跨项目通信，用于核正媒体日期）
    - [Holiday 2026 promo](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion)（`2026-12-21` 发布，**今日 `15:59 +08:00` 重置卡到期**）
    - [Frontier Model Forum 扩容公告](https://www.frontiermodelforum.org/updates/announcement-nvidia-and-spacexsi-join-the-frontier-model-forum/)（`2026-12-21`，用于核正财联社表述）。

---

## 社区口碑：Love（正面声音）

*(注：官方公告、公司股价与自述博客均不计入正面口碑)*

1. **Opus 5.6 多模态推理与复杂工程表现获惊叹**：
   - **[Reddit `1ysct0h`](https://www.reddit.com/r/ClaudeAI/comments/1ysct0h/opus_56_is_literally_reading_spectrograms_like/)**（`12-24`，**436 赞 / 63 评论**）：视频剪辑创作者称 Opus 5.6 在无原生音频输入下自发调用语谱图校对 24 分钟口播并跨素材拼接音素，且社区理性讨论认为既可能是视觉能力也需排查隐藏工具调用（有评论复现仅凭图猜词准确度有限）。
   - [Reddit `1yt000j`](https://www.reddit.com/r/Anthropic/comments/1yt000j/what_did_anthropic_do_to_opus_56_in_its_training/) 帖主及评论肯定 Opus 5.6 构建大型复杂系统的能力优于 5.5、少需人工照看，并称其执行指令能力强于 GPT Astra。
2. **微软一级工程背书与缓存经济性实证**：
   - [Microsoft Photos 团队](https://commandline.microsoft.com/photos-app-front-end-rebuilt-with-ai-agents/)披露借助 Claude Code 起步（后迁至 Copilot）在 5 周内达成 1,021 次提交，证明在配套“约 30 个 skill + 自动化验证 + 人工终审”后 Agent 能交付旗舰桌面端体验。
   - [OpenAgents 实测](https://openagents.org/blog/posts/2026-12-24-prompt-caching-explained)（`12-24`）验证 Sonnet 5.6 Prompt Caching 读单价仅 0.05x（`$0.10/Mtok`），可把 96k 长文档二轮查询降至约 `$0.01`。
3. **假期双倍额度与重置活动对重度用户友好**：
   - [Reddit `1ysuov8`](https://www.reddit.com/r/ClaudeAI/comments/1ysuov8/heads_up_your_free_reset_expires_today/)（**117 赞 / 35 评论**）及 [Reddit `1yslyar`](https://www.reddit.com/r/ClaudeCode/comments/1yslyar/why_is_the_banked_reset_they_gave_expire_on/) 大批重度开发者反馈藉此清空 backlog、3.5 天完成平时两周工作量（`1ysuov8` 评论：“*got more job in 3.5 days than 2 weeks otherwise*”）。

---

## 社区口碑：Hate（负面声音）

1. **“居高临下 / 生造术语”与写作退化吐槽登顶 HN 热门**：
   - **[HN `51030873`](https://news.ycombinator.com/item?id=51030873)**（*Opus 5.6 passes Opus 5.5 as most condescending model*）热度由昨日 250 分飙升至 **`639–640 分 / 283 评论`**，高赞评论普遍认为比起傲慢，更折磨人的是**滥造术语、晦涩冗长与 commit message 过度啰嗦**，并质疑是 RLVR/CoT 泄漏或蒸馏指纹副作用。
2. **Opus 5.6 “过度自检、神经质”与子代理空转烧额度**：
   - **[Reddit `1yt000j`](https://www.reddit.com/r/Anthropic/comments/1yt000j/what_did_anthropic_do_to_opus_56_in_its_training/)**（`12-25`，**26 赞 / 17 评论**）：用户吐槽 Opus 5.6 像“被失败吓坏了”，小改动也反复拉 reviewer 重查、拒绝跳过无关检查，显著拖慢速度并拉高 token 消耗。
   - **[Reddit `1yszq2c`](https://www.reddit.com/r/ClaudeAI/comments/1yszq2c/quick_opus_56_usage_fix_that_actually_worked_for/)**（`12-25`，5 赞 / 15 评论）：Unreal/Blender 开发者指出默认下会疯狂派生子代理并循环轮询状态（热评称之为“冷缓存重复 + 轮询税”），人工限流 7 个并发后吞吐约提升 3 倍。
3. **内部“影子代理公司”治理担忧与系统提示透明性争议**：
   - **[HN `51028795`](https://news.ycombinator.com/item?id=51028795)**（**100 分 / 93 评论**）聚焦 *The Decoder* / METR 揭示的内部代理互发规则问题，不少评论质疑“一边对外部说教加严护栏，一边连内部代理在干啥都看不清”。
   - GitHub 新开 [`#120176`](https://github.com/anthropics/claude-code/issues/120176)（4 reactions）指责系统静默注入提醒要求模型忽略用户 `CLAUDE.md`；[`#120143`](https://github.com/anthropics/claude-code/issues/120143) 抱怨 Opus 5.6 忽视关闭 `Co-Authored-By` 设置。
4. **假期重置窗口争议、故障与退订潮余波**：
   - [Reddit `1yslyar`](https://www.reddit.com/r/ClaudeCode/comments/1yslyar/why_is_the_banked_reset_they_gave_expire_on/)（23 赞 / 70 评论）吐槽将一次性重置卡过期日设在圣诞节前夕显得“难以用完”，且有单方用户报告 Ultra 计划点击重置后额度仍未清零而客服机器人无效（[`1ysvuhi`](https://www.reddit.com/r/ClaudeAI/comments/1ysvuhi/claude_ultra_plan_banked_holyday_weekly_reset/)）。
   - [`the-shop/mitnc`](https://github.com/the-shop/mitnc) 维持涨势，达 **24,207 stars（24h +663）**；[IT之家 `1046671`](https://www.ithome.com/1/046/671.htm) 转引 *Newsweek* 称民间 DeClaude 申报网站升至 362 条 / `$301,739.18`（未独立核实，列观察池）。
5. **企业侧替换信号与合规盲点**：
   - [AI News `12-23`](https://www.artificialintelligence-news.com/news/why-zuora-switched-incident-agent-from-sonnet-to-qwen/) 报道 **Zuora** 借助 AWS SageMaker 多轮 RL 将线上 Sonnet 4.5 事故分类轨迹蒸馏至开放权重 `Qwen3.6-27B` 并推进替换（不过 [Forkast `12-24`](https://forkast.news/zuoras-93-3-shadow-agent-recall-tracked-its-incumbent-not-ground-truth/) 批评其 93.3% 召回率只对齐旧模型而非真实标签）。

---

## 社区口碑综合判断（置信度与证据）

- **总体判断**：**舆论由昨日“护栏全面封锁危机”转向“模型工程性格的两极评价 + 假期额度实用博弈”**——一方面开发者仍惊叹 Opus 5.6 的视觉/复杂系统实力与微软实战背书，另一方面对**生造术语/晦涩文风、过度自检/子代理空转烧 token、系统提示隐式干预以及内部“影子代理公司”治理反差**的不满显著升温。
- **置信度**：**高**（Reddit 当日 6 帖与 HN 4 帖互动数据、GitHub 240 条新 issue、微软/制药合规/OpenAgents 实测交叉印证）。
- **证据基础与局限**：已直读 Anthropic 官方 changelog/status、GitHub API、Reddit、HN、Microsoft Command Line、TechCrunch、StepSecurity、IntuitionLabs、OpenAgents、CASRAI 与中文主流财经科技媒体。局限：X/Twitter 因登录墙仍无法核验原帖；V2EX 未采样到 `12-24/25` 新帖；HN `12-24` 前页输出在第 10 条截断；DeClaude 金额与 Reddit 单个重置故障均属单方/二手数据未独立核实。

---

## 竞品与生态对比

- **OpenAI（Codex / GPT Astra）**：
  - [`openai/codex`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.21)（`12-25 09:41 +08:00`）24h 内连推 `alpha.17`–`alpha.21`，并合并 Unix 日志权限收敛、MCP stdio 大响应容错等 PR（邻近信号）。
  - 在 [HN `51030873`](https://news.ycombinator.com/item?id=51030873) 中多位开发者认为 OpenAI 文档/测试表述更清晰、少生造词；但 [Reddit `1yt000j`](https://www.reddit.com/r/Anthropic/comments/1yt000j/what_did_anthropic_do_to_opus_56_in_its_training/) 亦有开发者反馈 GPT Astra“听指令不如 Claude”。企业端 [Australian Oilseeds](https://www.globenewswire.com/news-release/2026/12/24/3427252/0/en/australian-oilseeds-holdings-limited-announces-plans-to-adopt-openai-codex-and-anthropic-s-claude-code.html) 与 [微软 Photos](https://commandline.microsoft.com/photos-app-front-end-rebuilt-with-ai-agents/) 均呈多模型/双工具混用策略。
- **Google Gemini（Neon）**：
  - [HN `51030851`](https://news.ycombinator.com/item?id=51030851)（*Neon vs. Opus*）升至 **531 分 / 194 评论**；[HN `51030873`](https://news.ycombinator.com/item?id=51030873) 评论对比指出 Neon 的 commit 信息更简洁克制、沟通体验优于 Opus。
- **开源 Coding Agent / Harness（DeepSeek Harness / DSH、Pi Coding Agent、Cline）**：
  - **[DeepSeek Harness / DSH](https://github.com/deepseek-ai/deepseek-harness)**：GitHub stars 逼近 30 万（**299,897**），最新为 `dsh-v0.4.0-alpha.1`（`12-23`），本窗无新发行。
  - **[Pi Coding Agent](https://github.com/earendil-works/pi)**（**129,450 stars**，`12-25 10:31 +08:00` 有推送）：在 [HN `51029465`](https://news.ycombinator.com/item?id=51029465) 中，日烧 `$1k+` 的 Claude Code 重度用户寻求百级动态子代理开源替代时，点名测试过 Pi（配 subagents）与 OpenCode。
  - **[Cline](https://github.com/cline/cline)**（**72,343 stars**，`12-24 05:24 +08:00` 有推送）：本窗无新 release 或 merged PR。
  - *注：开源 Harness 完整产品与 PR 雷达详见开源专题页；Cursor（部分博客注称已改名 Grok Build）本窗未见 Claude 专属新事件。*

---

## 日期未确认

- **VS Code Marketplace 时区未注**：[Claude Code for VS Code 2.1.358](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code) 显示 `12/23/2026, 8:18:22 PM`（未标时区，距抓取时标 `21 hours ago`）。
- **YouTube 上传时刻与播放/点赞数缺失**：搜索返回 [`RGeaUfSBDt0`](https://www.youtube.com/watch?v=RGeaUfSBDt0)（`v2.1.358` 解读）与 [`8ONSudg4Vq0`](https://www.youtube.com/watch?v=8ONSudg4Vq0)（标明 `Recorded on December 24, 2026` 探讨 METR 审计），但未取得精确发布时间与互动量。
- **开源仓库无统一发布时间**：[`deepseek-ai/deepseek-harness`](https://github.com/deepseek-ai/deepseek-harness)、[`earendil-works/pi`](https://github.com/earendil-works/pi) 与 [`cline/cline`](https://github.com/cline/cline) 仅作竞品邻近信号列示星标/推送状态，未标单一 `publishedAt`。

---

## 观察池

- **个人开源多代理框架 `session-master-kit`（非 Anthropic 官方产品）**：[`lsliwko/session-master-kit` v15.3.0](https://github.com/lsliwko/session-master-kit/releases/tag/v15.3.0)（`12-24 16:59 +08:00`，14 stars / MIT）以及 [Emergent 二手报道](https://emergent.sh/news/anthropic-engineer-open-sources-session-master-kit)（转引 AI Weekly 称作者 Leszek Sliwko 为 Anthropic 工程师、自报 1,409/1,498 任务完成且主会话均值从 380K 降至 185K tokens，但未公开项目名与独立基准）。
- **OSS Scanner / Buffa 待合并 PR**：[`oss-scanner #1876`](https://github.com/anthropics/oss-scanner/pull/1876)（`mlflow`）、[`#1893`](https://github.com/anthropics/oss-scanner/pull/1893)（`qpdf`）、[`#1883`](https://github.com/anthropics/oss-scanner/pull/1883)（`esp-idf`）与 [`buffa #876`](https://github.com/anthropics/buffa/pull/876)（JSON/YAML 安全解码限制）均处于 `open` 状态，尚未合入。
- **Web 流量榜单二手报告**：[Emergent `12-25`](https://emergent.sh/news/claude-web-traffic-up-508-chatgpt-share-falls) 转引 NDTV Profit / OneLittleWeb（数据截至 `12-04`，仅统计网站访问不含 App/API）称 Claude 年访问量增 508% 至 70.9 亿升至第四。
- **民间退订追踪与单方故障**：[IT之家 `1046671`](https://www.ithome.com/1/046/671.htm) 引述 Newsweek 称 DeClaude 达 362 条 / `$301,739.18`（未独立核实，X 原帖未直核）；[Reddit `1ysvuhi`](https://www.reddit.com/r/ClaudeAI/comments/1ysvuhi/claude_ultra_plan_banked_holyday_weekly_reset/) 单方反馈 Ultra 重置按钮未清零额度。
- **二手分析与核正收录来源**：[Medium @ominiverse](https://medium.com/@ominiverse/three-silent-hotfixes-later-claude-code-2-1-358-rewired-auto-mode-on-windows-834556398f55)（解读 `2.1.358` auto mode 分类器风险）、[Claude Hub](https://www.claudehub.fr/en/blog/claude-code-2-1-358-git-bash-windows-rm-classifier/)（自动化解读博客）、[IT之家 `1046942`](https://www.ithome.com/1/046/942.htm)（已核正实为 `12-22` 更新）、[财联社 `2572212`](https://www.cls.cn/detail/2572212)（已核正实指 Frontier Model Forum）、[财联社 `2572231`](https://www.cls.cn/detail/2572231) 与 [IT之家 `1047227`](https://www.ithome.com/1/047/227.htm)（股价市值背景）、[YouTube `RGeaUfSBDt0`](https://www.youtube.com/watch?v=RGeaUfSBDt0) 与 [`8ONSudg4Vq0`](https://www.youtube.com/watch?v=8ONSudg4Vq0)。

---

## 来源链接

- 官方发布、提交、文档与商店：[Claude Code v2.1.358](https://github.com/anthropics/claude-code/releases/tag/v2.1.358) | [commit 9ad4ed1a](https://github.com/anthropics/claude-code/commit/9ad4ed1ac70bf7f2569c45300b7312759e055d38) | [commit ff48a07d](https://github.com/anthropics/claude-code/commit/ff48a07d3757af172b73df0d97143f0330d9) | [Claude Code Changelog](https://code.claude.com/docs/en/changelog) | [agent-sdk-py v0.2.205](https://github.com/anthropics/claude-agent-sdk-python/releases/tag/v0.2.205) | [agent-sdk-ts v0.3.358](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.358) | [action a1c1ca95](https://github.com/anthropics/claude-code-action/commit/a1c1ca95b1c7d4bc259239f197fef687e3c00ebf) | [base-action 8bef198e](https://github.com/anthropics/claude-code-base-action/commit/8bef198e5ad689332a161dfc2848a934a6d45c6f) | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code) | [Claude Status](https://status.claude.com/) | [Google Play](https://play.google.com/store/apps/details?id=com.anthropic.claude&hl=en) | [Claude Release Notes](https://support.claude.com/en/articles/12138966-release-notes) | [Holiday 2026 Promo](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion) | [oss-scanner #1853](https://github.com/anthropics/oss-scanner/pull/1853) | [oss-scanner #1840](https://github.com/anthropics/oss-scanner/pull/1840) | [oss-scanner #1864](https://github.com/anthropics/oss-scanner/pull/1864) | [oss-scanner #1876](https://github.com/anthropics/oss-scanner/pull/1876) | [oss-scanner #1893](https://github.com/anthropics/oss-scanner/pull/1893) | [oss-scanner #1883](https://github.com/anthropics/oss-scanner/pull/1883) | [buffa bcca6686](https://github.com/anthropics/buffa/commit/bcca6686ee56744df5491f77f2185ddcc189c9fa) | [buffa 122561a7](https://github.com/anthropics/buffa/commit/122561a7691a1d5daaa7c84ae5dbdaac479e135e) | [buffa #876](https://github.com/anthropics/buffa/pull/876)
- 工程案例、安全、合规与产业报道：[Microsoft Photos](https://commandline.microsoft.com/photos-app-front-end-rebuilt-with-ai-agents/) | [IntuitionLabs Pharma](https://intuitionlabs.ai/articles/claude-code-model-allowlist-pharma-revalidation) | [StepSecurity AdalFlow](https://www.stepsecurity.io/blog/adalflow-pypi-supply-chain-attack) | [TechCrunch Things MCP](https://techcrunch.com/2026/12/24/popular-to-do-app-things-now-works-with-chatgpt-and-claude/) | [Australian Oilseeds](https://www.globenewswire.com/news-release/2026/12/24/3427252/0/en/australian-oilseeds-holdings-limited-announces-plans-to-adopt-openai-codex-and-anthropic-s-claude-code.html) | [Neon Changelog](https://neon.com/docs/changelog/2026-12-24) | [OpenAgents Caching](https://openagents.org/blog/posts/2026-12-24-prompt-caching-explained) | [FMF Announcement](https://www.frontiermodelforum.org/updates/announcement-nvidia-and-spacexsi-join-the-frontier-model-forum/) | [Investing.com FMF](https://www.investing.com/news/stock-market-news/ai-rivals-tap-frontier-model-forum-for-incidentreporting-framework--report-5103893) | [CASRAI METR](https://casrai.org/news/anthropic-agents-human-instructions-3-percent-metr-2026) | [AI News Zuora](https://www.artificialintelligence-news.com/news/why-zuora-switched-incident-agent-from-sonnet-to-qwen/) | [Forkast Zuora](https://forkast.news/zuoras-93-3-shadow-agent-recall-tracked-its-incumbent-not-ground-truth/) | [session-master-kit v15.3.0](https://github.com/lsliwko/session-master-kit/releases/tag/v15.3.0) | [Emergent SMK](https://emergent.sh/news/anthropic-engineer-open-sources-session-master-kit) | [Emergent Web Traffic](https://emergent.sh/news/claude-web-traffic-up-508-chatgpt-share-falls) | [Medium 2.1.358](https://medium.com/@ominiverse/three-silent-hotfixes-later-claude-code-2-1-358-rewired-auto-mode-on-windows-834556398f55) | [Claude Hub 2.1.358](https://www.claudehub.fr/en/blog/claude-code-2-1-358-git-bash-windows-rm-classifier/) | [财联社 2572212](https://www.cls.cn/detail/2572212) | [财联社 2572231](https://www.cls.cn/detail/2572231) | [IT之家 1046942](https://www.ithome.com/1/046/942.htm) | [IT之家 1046671](https://www.ithome.com/1/046/671.htm) | [IT之家 1047227](https://www.ithome.com/1/047/227.htm)
- GitHub Issues（`claude-code` / `claude-ai-mcp`）：[#120176](https://github.com/anthropics/claude-code/issues/120176) | [#120143](https://github.com/anthropics/claude-code/issues/120143) | [#120304](https://github.com/anthropics/claude-code/issues/120304) | [#120326](https://github.com/anthropics/claude-code/issues/120326) | [#120377](https://github.com/anthropics/claude-code/issues/120377) | [#120374](https://github.com/anthropics/claude-code/issues/120374) | [#120330](https://github.com/anthropics/claude-code/issues/120330) | [#120239](https://github.com/anthropics/claude-code/issues/120239) | [#120220](https://github.com/anthropics/claude-code/issues/120220) | [#120366](https://github.com/anthropics/claude-code/issues/120366) | [#120216](https://github.com/anthropics/claude-code/issues/120216) | [#120272](https://github.com/anthropics/claude-code/issues/120272) | [#120170](https://github.com/anthropics/claude-code/issues/120170) | [MCP #1477](https://github.com/anthropics/claude-ai-mcp/issues/1477) | [MCP #1474](https://github.com/anthropics/claude-ai-mcp/issues/1474)
- 社区讨论（Reddit / HN / YouTube）与竞品：[Reddit 1ysct0h](https://www.reddit.com/r/ClaudeAI/comments/1ysct0h/opus_56_is_literally_reading_spectrograms_like/) | [Reddit 1yt000j](https://www.reddit.com/r/Anthropic/comments/1yt000j/what_did_anthropic_do_to_opus_56_in_its_training/) | [Reddit 1yszq2c](https://www.reddit.com/r/ClaudeAI/comments/1yszq2c/quick_opus_56_usage_fix_that_actually_worked_for/) | [Reddit 1ysuov8](https://www.reddit.com/r/ClaudeAI/comments/1ysuov8/heads_up_your_free_reset_expires_today/) | [Reddit 1yslyar](https://www.reddit.com/r/ClaudeCode/comments/1yslyar/why_is_the_banked_reset_they_gave_expire_on/) | [Reddit 1ysvuhi](https://www.reddit.com/r/ClaudeAI/comments/1ysvuhi/claude_ultra_plan_banked_holyday_weekly_reset/) | [HN 51030873](https://news.ycombinator.com/item?id=51030873) | [HN 51030851](https://news.ycombinator.com/item?id=51030851) | [HN 51028795](https://news.ycombinator.com/item?id=51028795) | [HN 51029465](https://news.ycombinator.com/item?id=51029465) | [YouTube RGeaUfSBDt0](https://www.youtube.com/watch?v=RGeaUfSBDt0) | [YouTube 8ONSudg4Vq0](https://www.youtube.com/watch?v=8ONSudg4Vq0) | [openai/codex alpha.21](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.21) | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | [earendil-works/pi](https://github.com/earendil-works/pi) | [cline/cline](https://github.com/cline/cline)

---

## 采集状态

- **已检查来源**：Anthropic Newsroom / Engineering / Research、Claude Platform Release Notes、Claude Code Docs Changelog（`v2.1.358`）、Claude Desktop / Cowork Changelog（`v19.56994.1`）、Claude Help Center（`12138966`、`19096155`）、Claude Status、Google Play、GitHub `anthropics` 组织（40 个最近推送仓、`claude-code` 240 条新建 issue、`claude-ai-mcp` 6 条新建 issue、`oss-scanner` 29 条活跃 PR、`buffa` 115 条活跃 PR、`ThatRetiredDude` 新增 PR 核查）、外部与竞品仓（`lsliwko/session-master-kit`、`formal-math-library/quantum-topology`、`the-shop/mitnc`、`anthropics/crypto-notes`、`openai/codex`、`cline/cline`、`earendil-works/pi`、`deepseek-ai/deepseek-harness`）、VS Code / JetBrains Marketplace、Microsoft Command Line、TechCrunch、GlobeNewswire、StepSecurity、IntuitionLabs、Neon Changelog、OpenAgents、CASRAI、Investing.com、Frontier Model Forum、AI News、Forkast、Emergent、Medium、Claude Hub、Hacker News（`front`/`news` 及 4 帖详情）、Reddit（`r/ClaudeAI`、`r/Anthropic`、`r/ClaudeCode`、`r/LocalLLaMA` 并直读 6 帖）、财联社、IT之家、V2EX 与 YouTube。
- **失败来源**：
  - `X / Twitter`：登录墙限制，未直核 Samuel Marks 等原帖；
  - `opengraph.githubassets.com` 与非 GitHub 域名（VM Shell `curl`）：容器 DNS 无法解析非 GitHub 域名，页面改由 `google:browse`/`google_search` 获取，`image.url` 取自 `github.com` Release HTML 实测 `og:image`，未在 VM Shell 复核响应头；
  - `fortune.com/2026/12/23/anthropic-metr-internal-controls-cannot-reliably-prevent-rogue-ai-agents/`：`google:browse` 返回受限/无法访问；
  - `news.ycombinator.com/front?day=2026-12-24`：`google:browse` 输出在第 10 条后截断；
  - `V2EX`：仅返回 `12-22` 帖文，未采样到 `12-24/25` 新增讨论；
  - `micjm.com`（*most condescending model* 原博）：未取到直链正文，暂以 HN `51030873` 留存。
- **候选数与保留数**：初始实际扫描并分拣的候选 **148** 条（`claude-code` 240 条新 issue 仅筛查 Top 30 高互动/反应条目），经去重与证据分级后保留 **75** 条来源。
- **是否二次补搜**：否（`secondPass: false`）。

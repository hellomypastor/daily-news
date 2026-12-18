---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-18T00:00:00+08:00"
updatedAt: "2026-12-18T11:10:16+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "openai/codex rust-v0.179.0 Release"
featuredUrl: "https://github.com/openai/codex/releases/tag/rust-v0.179.0"
featuredSummary: "Codex CLI 发布 GA rust-v0.179.0，新增 focus mode、transcript select、Cloud 钉选、文件管理器打开、无沙盒二次审批等。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-17T22:51:58Z"
featuredTags: ["官方更新","Codex","CLI","GitHub Release"]
featuredImage: "https://opengraph.githubassets.com/14246b5b8c4a9c7b175b39ffd1de403b4022f0bc2d9f3df2de371636c0747347/openai/codex/releases/tag/rust-v0.179.0"
featuredImageAlt: "openai/codex rust-v0.179.0 GitHub Release 预览图"
featuredImageCaption: "Codex CLI rust-v0.179.0（2026-12-17）GitHub Release 官方预览图，新增 focus mode、transcript select 与文件管理器直达。"
tags:
  - ".NET"
  - "安全"
  - "安全与合规"
  - "安全与客服"
  - "案例"
  - "参考文档"
  - "待发版"
  - "定价与限额"
  - "故障"
  - "观察池"
  - "官方更新"
  - "官方状态"
  - "基础设施"
  - "计费透明"
  - "较旧背景"
  - "竞品对比"
  - "跨Agent协作"
  - "媒体报道"
  - "模型"
  - "弃用"
  - "日期未确认"
  - "社区"
  - "社区口碑"
  - "视频"
  - "诉讼"
  - "讨论"
  - "未证实传闻"
  - "文档"
  - "无新增"
  - "硬件"
  - "语音与创作"
  - "预发布"
  - "Agent"
  - "Agents SDK"
  - "API"
  - "Assistants API"
  - "Audio"
  - "Benchmark"
  - "Bug"
  - "Business"
  - "ChatGPT"
  - "ChatGPT Plus"
  - "ChatGPT Sheets"
  - "Claude Code"
  - "CLI"
  - "Cline"
  - "Cloud"
  - "Code Mode"
  - "Codex"
  - "Codex Security"
  - "Cookbook"
  - "Cyber误报"
  - "DeepSeek Harness"
  - "Desktop"
  - "Dots"
  - "Edu"
  - "Enterprise"
  - "GitHub Release"
  - "Go"
  - "GPT-6 Luna"
  - "GPT-6.3 Astra"
  - "Guardrails"
  - "Hacker News"
  - "Harness"
  - "Hate"
  - "IDE"
  - "Image"
  - "Java"
  - "JetBrains"
  - "Love"
  - "MCP"
  - "Microsoft Copilot"
  - "OpenAI"
  - "OpenAPI"
  - "OpenCode"
  - "Opensky"
  - "Oracle"
  - "Pi"
  - "Plugins"
  - "Projects"
  - "Python"
  - "Realtime"
  - "Ruby"
  - "Sandbox"
  - "SDK"
  - "Skills"
  - "Skydive"
  - "Space"
  - "Stargate"
  - "Terraform"
  - "Tier 3"
  - "TypeScript"
  - "Video"
  - "Voice"
  - "VS Code"
---

## 今日概览

过去 24 小时（北京时间 `2026-12-17 11:00` 至 `2026-12-18 11:00`），OpenAI 工程端与企业产品线维持高频推进：**Codex CLI** 发布正式版 `rust-v0.179.0` 并合并 80 个 PR，VS Code 扩展 `openai.chatgpt` 升至 `26.51215.22330`；`openai-openapi` 密集落地工具音频输入输出、`configurable agent execution environments`、实时视频帧增量（`live delegation video frame chunks`）、5 个新语音枚举以及 `Deprecate Assistants API` 标注。应用与企业侧，`ChatGPT Business` 在 Space 中上线 **`ChatGPT Sheets`**，微软 Copilot 正式接入 **`GPT-6.3 Astra`**，美国 FERC 5-0 批复 Oracle-OpenAI Project Jupiter 配套燃气管道，官方并发布英国抹茶品牌 PerfectTed 案例。

社区口碑则呈**显著极化并偏负面（中高置信度）**：一方面，GPT-6.3 Astra 在多模态文档复原（Epstein 碎纸复原演示）、复杂 3D/音频工程及 Skydive 跨 Agent 编排上持续走红；另一方面，**ChatGPT 与 Codex 共享周限额合并、付费提前重置周限额（`20001507`）、94.7% 额度去向不明等计费与透明度危机全面发酵**，官方论坛联名请愿帖 24 小时暴增 1,118 条回复至 3,341 条，叠加 Projects 仅限 Instant 回归、212 条新增 Codex Issue（含 43 条限额、21 条 503 容量报错、13 条 cyber 误报）以及前员工在 4 州诉讼中提交的安全审查证词，引发开发者强烈不满与替代工具迁移讨论。

---

## Tier 1：核心编程与 Agent 生态

| 产品 / 领域 | 过去 24 小时动态 | 状态 | 主要来源 |
| --- | --- | --- | --- |
| **Codex CLI (`openai/codex`)** | 发布 GA `rust-v0.179.0`（`2026-12-17T22:51:58Z`）及预发布 `rust-v0.180.0-alpha.3`、`rust-v0.179.0-alpha.5.2`；过去 24h 合并 80 PR（含 `harness_v1` 托管历史、远程插件两阶段校验、App Server 工作区存图）、新增 212 Issue | **有更新** | https://github.com/openai/codex/releases/tag/rust-v0.179.0 |
| **IDE 插件（VS Code / JetBrains）** | VS Code `openai.chatgpt` 于 `2026-12-17` 更新至 `26.51215.22330`（安装量 17,917,176）；JetBrains `Codex Agent` 停留在 `262.1102.17`（`2026-11-19`） | **VS Code 有更新；JetBrains 无新增** | https://marketplace.visualstudio.com/items?itemName=openai.chatgpt 、 https://plugins.jetbrains.com/plugin/29375-codex-agent/versions |
| **Codex cloud / remote & PR agents** | `rust-v0.179.0` 新增代理总览本地钉选 Cloud 任务并修复重连重复/不完整回复（`#68016`/`#67796`/`#68277`），另合并 `#69026` 刷新执行器 rendezvous URL；独立 Cloud/PR Agent 产品公告未见新增 | **局部客户端/协议更新（独立公告无新增）** | https://learn.chatgpt.com/docs/changelog 、 https://github.com/openai/codex/pull/69026 |
| **ChatGPT agentic mode（含 Deep Research / 工作区交互）** | `ChatGPT Business` 在 Space 推出可由 ChatGPT 直接协同更新单元格与公式的 **`ChatGPT Sheets`**；ChatGPT 独立 Agentic Mode / Deep Research 本周期未见新版发布说明 | **Space 表格协同更新（独立 Agentic Mode 无新增）** | https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes |
| **官方 Agent 构建产品（Responses API / Agents SDK / Harness）** | `openai-openapi` 新增 `configurable agent execution environments`（`9b3364b`）与工具音频输入输出（`06091a7`）并同步合入多语言 SDK；`openai-agents-python` 合并 `#6802`（GPT-6 Luna Live 委派），`openai-agents-js` 合并 `#2967`，`openai/codex` 合并 `#69032`（`harness_v1`）；各 SDK 正式版 tag 均无新增（`3.73.0`/`7.78.0`/`0.28.0` 仍在发布 PR 队列） | **底层协议与主干合并（正式 SDK Release 无新增）** | https://github.com/openai/openai-openapi/commit/9b3364b1cf103cb8192d521687d666a4b1cee4bf 、 https://github.com/openai/openai-agents-python/pull/6802 |
| **Assistants API 弃用与迁移** | `openai-openapi` 于 `2026-12-17T17:29:32Z` 提交 `0873050` 标注 `Deprecate Assistants API`；API 弃用总表核查无新增关停模型时间变更 | **OpenAPI 规范弃用提交** | https://github.com/openai/openai-openapi/commit/0873050c19e6aa01ab8529c96108bfa97b86ecbb 、 https://developers.openai.com/api/docs/deprecations |
| **Realtime API / GPT-Live** | `openai-openapi` 新增 `live delegation video frame chunks`（`9c2abe7`）、会话 `include_input_audio` 参数及 5 个新语音选项（`aabha`/`sandeul`/`orkun`/`yaz`/`bailin`）；`openai-agents-python` 合并 `#6797`/`#6802` | **有更新（OpenAPI 与 Agents 主干）** | https://github.com/openai/openai-openapi/commit/9c2abe7b9df52f5559aa2a658b1dfc29a60677c8 |
| **官方 GPT / 推理 / Codex 模型家族** | 微软 Copilot 于 `2026-12-17` 正式接入 **`GPT-6.3 Astra`**；Help 文档 `20001354` 说明 `GPT-6.3 Astra` 消耗为 `6.2 Astra` 的 `3×`；OpenAI 原生模型目录过去 24h **无新增**新模型发布（`gpt-6.3-sol` 仅在测试代码出现，属**未确认**信号，列观察池）；`gpt-5.3-codex` 仍标注 2027-04-01 关停 | **微软侧上线；OpenAI 原生新模型无新增（`gpt-6.3-sol` 未确认）** | https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-3-astra-in-microsoft-copilot/4583376 、 https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt |

<figure class="source-image">
  <a href="https://github.com/openai/codex/releases/tag/rust-v0.179.0"><img src="https://opengraph.githubassets.com/14246b5b8c4a9c7b175b39ffd1de403b4022f0bc2d9f3df2de371636c0747347/openai/codex/releases/tag/rust-v0.179.0" alt="openai/codex rust-v0.179.0 GitHub Release 预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/openai/codex/releases/tag/rust-v0.179.0">Codex CLI rust-v0.179.0（2026-12-17）GitHub Release 官方预览图，新增 focus mode、transcript select 与文件管理器直达。</a></figcaption>
</figure>

---

## Tier 2：桌面、浏览器、创作与连接器生态

| 产品 / 领域 | 过去 24 小时动态 | 状态 | 主要来源 |
| --- | --- | --- | --- |
| **浏览器与 Operator / Atlas、GPTs / GPT Store、Sora / 视频生成** | 过去 24h 在 `openai.com/news/`、`chatgpt-release-notes`（最近条目录至 `2026-12-15`）及官方渠道均未见新功能或新版本发布 | **无新增** | https://openai.com/news/ 、 https://help.openai.com/en/articles/6825453-chatgpt-release-notes |
| **桌面端与 Skydive** | Reddit 热议 `Skydive` 跨 Agent 编排并触发 VDI 安全提示；另有社区帖反馈 macOS 客户端 `26.12.15.22330` 出现 Intelligent UI 按钮消失回归（见「日期未确认」）；官方未发布桌面独立更新说明 | **社区反馈与回归信号（官方无独立公告）** | https://www.reddit.com/r/OpenAI/comments/1yn2783/skydive_is_far_bigger_than_most_people_realize/ |
| **Canvas / Space / ChatGPT Sheets / Sites** | **`ChatGPT Sheets`** 于 `2026-12-17` 正式写入 `ChatGPT Business Release Notes`，支持在 Space 内网页/桌面端实时编辑公式与单元格评论，移动端暂仅只读；Canvas / Sites **无新增** | **ChatGPT Sheets 上线；Canvas / Sites 无新增** | https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes 、 https://ai-tldr.dev/releases/openai-chatgpt-sheets-space/ |
| **GPT Image / DALL·E** | 独立图像模型与官方 API 版本**无新增**；`openai/codex` 合并 `#68998` 支持 app server 将生成图片写入工作区，第三方 ElevenCreative MCP 也向 ChatGPT 引入外部图像/视频模型 | **Codex 工作区存图 PR（独立模型无新增）** | https://github.com/openai/codex/pull/68998 |
| **Voice / Read Aloud** | `openai-openapi` 新增 `'aabha'`、`'sandeul'`、`'orkun'`、`'yaz'`、`'bailin'` 语音枚举提交；社区保留 `Legacy Read Aloud` 请愿帖 24h 从 341 回复涨至 560 回复（`Keep Standard Voice Mode!` 亦超千条回复） | **OpenAPI 语音新增 + 社区保留旧版抗议升温** | https://github.com/openai/openai-openapi/commit/8f616242e97b72d6d5a327d75ae98929146112d2 、 https://community.openai.com/t/please-preserve-legacy-read-aloud-as-a-permanent-option/1432270 |
| **Connectors / MCP / Plugins** | `openai/plugins` 合并 `#484` 更新 Daybreak Red Team 至 `0.1.15`；`openai/codex` 新增 `/mcp login` 自动补全、`#69031` 远程插件两阶段校验与 `#68972` MCP 任务进度显示；第三方 ElevenLabs 推出 `ElevenCreative MCP`（赞助文章披露） | **有更新** | https://github.com/openai/plugins/pull/484 、 https://github.com/openai/codex/pull/69031 、 https://www.testingcatalog.com/elevenlabs-launches-elevencreative-mcp-for-chatgpt/ |

---

## Tier 3：Enterprise、Business、Edu、Gov、Science 与安全合规

- **ChatGPT Business 与客户实践**：除 Space 内 `ChatGPT Sheets` 面向符合条件的 Plus、Pro、Business 与 Enterprise 账户推送外，OpenAI 于 `2026-12-17` 发布英国抹茶品牌 **PerfectTed** 客户案例（约 90 名员工、年化营收约 1 亿美元节奏）。官方披露其在 2026 年累计记录 **84,000+ 次 ChatGPT 交互**（1 月至 11 月翻倍），并通过 ChatGPT、OpenAI API 与 **Codex** 串联活动审批与仓储物流，为活动运营团队节省约 **600 小时**，将部分营销落地周期从数月缩短至数周（https://openai.com/business/customer-stories/perfectted/ 、 https://www.youtube.com/watch?v=orzfno7-BBo ）。
- **微软 Copilot 集成 GPT-6.3 Astra**：微软于 `2026-12-17` 在 Copilot 博客宣布将 **GPT-6.3 Astra** 全面上线至 **Copilot Cowork、Word、Excel、PowerPoint 及 Copilot Chat**（Frontier 分批推送），结合 Work IQ 企业上下文、按量计费及微软独立网络与安全评估（https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-3-astra-in-microsoft-copilot/4583376 ）。
- **Enterprise / Edu / Gov / Science & Healthcare**：Enterprise & Edu Release Notes 最新条目仍为 `2026-12-16` 的多 IdP SSO 支持，过去 24h **无新增**（仅通过 `ChatGPT Sheets` 共享受益）；**Gov** 与 **Science & Healthcare** 官方通道本周期均**无新增**（https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes ）。
- **Stargate / Oracle-OpenAI 基础设施审批**：美国联邦能源管理委员会（FERC）以 **5-0** 投票批准长度 17.8 英里的 Green Chile Lateral 天然气管道，用于支撑 Oracle 与 OpenAI 位于新墨西哥州 Doña Ana 县、规模达 1,650 亿美元的 **Project Jupiter** AI 数据中心集群；Oracle 声明指出该项目不占用市政或工业用水，新墨西哥州关于 Bloom Energy 燃料电池的空气质量许可仍是 2027 年关键推进节点（https://www.oracle.com/news/announcement/oracle-statement-2026-12-17/ 、 https://www.livemint.com/companies/news/us-approves-natural-gas-pipeline-for-oracle-openais-165-billion-ai-data-centre-project-11797531075691.html ）。
- **安全与合规（4 州诉讼宣誓证词与 Codex Security）**：
  - TechCrunch 报道（美西时间 12 月 16 日 16:21 / 北京时间 12 月 17 日 08:21 发布）：前 OpenAI 安全研究员 **Jasmine Wang** 与 **Tomek Korbak**（同案亦涉及 Jeffrey Wu 及前 Anthropic 员工）在由 4 个州参与的相关诉讼中提交宣誓证词，指控 OpenAI 发布团队曾自行批准自身安全案例、施压外部评估机构缩短测试周期，并曾使用名为 `'agent-swarms-are-safe'` 的 Slack 频道及试图在 Hugging Face 事件后限制 METR 报告公开范围（https://techcrunch.com/2026/12/16/former-ai-researchers-allege-openai-and-anthropic-bent-safety-standards-to-stay-competitive/ ）。
  - 工程侧，`openai/codex-security` 过去 24h 合并 20 个提交（最新 npm tag 仍为 `npm-v0.14.1`），落地 `Patch-Multipass` 修复（`#3846`）及 `cs patch run`（`#4000`）与依赖审查后攻击链生成（https://github.com/openai/codex-security/commit/e3e0249021cd20f260e3ddb3a11f10e59c83cab2 ）；与此同时，Codex CLI 在 24h 内收到 13 条涉及 cyber 安全策略误报的 Issue。

---

## 官方更新（最新优先）

以下按发布/合并时间倒序列出过去 24 小时可核验的官方发布、主干代码提交、帮助文档更新及运行状态记录：

1. **`2026-12-18T02:49:28Z`（北京时间 10:49）— `openai/codex` 合并系列运行时与插件 PR**：依次合并 `#69032`（`Support harness_v1 for hosted history and notes`）、`#69031`（`02:48:52Z`，远程插件两阶段校验）、`#69026`（`02:35:36Z`，重连刷新过期或被拒的执行器 rendezvous URL）、`#69018`（`02:21:39Z`，Code Mode 模型可选启用历史/笔记工具），以及稍早的 `#69005`（`/usage` 跟随当前激活账号与提供方）、`#69001`（内置与托管审查 Skill 去重）、`#68998`（app server 将生成图片保存至工作区）、`#68989`（Vim Normal 模式方块光标）、`#68980`（V2 Worker 共享预算作用域限定至根 Turn）与 `#68972`（任务型 MCP 工具显示实时进度）。参见： https://github.com/openai/codex/pull/69032 、 https://github.com/openai/codex/pull/69031 、 https://github.com/openai/codex/pull/69026 、 https://github.com/openai/codex/pull/69018 、 https://github.com/openai/codex/pull/69005 、 https://github.com/openai/codex/pull/69001 、 https://github.com/openai/codex/pull/68998 、 https://github.com/openai/codex/pull/68989 、 https://github.com/openai/codex/pull/68980 、 https://github.com/openai/codex/pull/68972 。
2. **`2026-12-18T02:45:22Z`（北京时间 10:45）— `openai/openai-node` 合并 `#3332`**：率先将 `openai-openapi` 新增的 `configurable agent execution environments` 合入 TypeScript SDK（`openai-python`/`openai-go`/`openai-java` 对应 PR 尚在待合并队列），参见 https://github.com/openai/openai-node/pull/3332 。
3. **`2026-12-18T00:21Z`–`01:42Z`（北京时间 08:21–09:42）— `openai/openai-openapi` 连续提交 16 次更新中的核心规范变动**：包括 `8f61624`（`01:42:45Z`）与 `e4640db`（`01:36:02Z`）等共 5 个新语音枚举（`'aabha'`、`'sandeul'`、`'orkun'`、`'yaz'`、`'bailin'`）、`9c2abe7`（`01:07:53Z`，`Add support for live delegation video frame chunks`，在 `session.delegation.video.delta` 增加 `video_frame_count`）以及 `9b3364b`（`00:21:37Z`，`Add support for configurable agent execution environments`），参见 https://github.com/openai/openai-openapi/commit/8f616242e97b72d6d5a327d75ae98929146112d2 、 https://github.com/openai/openai-openapi/commit/e4640db28ac1c0895cc7030ecb60c165798ee20d 、 https://github.com/openai/openai-openapi/commit/9c2abe7b9df52f5559aa2a658b1dfc29a60677c8 、 https://github.com/openai/openai-openapi/commit/9b3364b1cf103cb8192d521687d666a4b1cee4bf 。
4. **`2026-12-18T00:03:23Z`（北京时间 08:03）— `openai/plugins` 合并 `#484`**：继 `#483` 后将 Daybreak Red Team 插件升级至 `0.1.15`，面向 API-key 用户提供适配（https://github.com/openai/plugins/pull/484 ）。
5. **`2026-12-18`（实时状态与 Help 文档更新）— Plus/模型指引更新与支持系统未决故障**：
   - `What is ChatGPT Plus?`（约 5 分钟前更新）与 `Choosing a model in ChatGPT`（约 18 小时前更新）补充说明：触及共享限额后在原对话切换到 Instant 仍可能无法直接点击发送，需点击 `Continue with Instant` 或新开 Instant 对话；并明确 `GPT-6.3 Astra` 消耗量为 `GPT-6.2 Astra` 的 `3×`（https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus 、 https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt ）。
   - `status.openai.com` 显示当前存在未解决事故 **`Issue creating new support requests`**（Identified，建议改发邮件至 `support@openai.com`），Help Center 同步挂出 **`Delays opening and sharing files in ChatGPT`** 横幅；此前 12 月 17 日 `Elevated errors with ChatGPT conversations` 已于 10:25 AM 恢复（https://status.openai.com/ 、 https://status.openai.com/history ）。
6. **`2026-12-17T23:55:26Z` / `23:19:23Z`（北京时间 12 月 18 日 07:55 / 07:19）— Go SDK 与 Codex Security**：`openai/openai-go` 合并 `#1432` 增加 API Key 过期策略（https://github.com/openai/openai-go/pull/1432 ）；`openai/codex-security` 合并 `#3846`（`Patch-Multipass` 评审修复，https://github.com/openai/codex-security/commit/e3e0249021cd20f260e3ddb3a11f10e59c83cab2 ）。
7. **`2026-12-17T22:51:58Z`（北京时间 12 月 18 日 06:51）— Codex CLI 发布正式版 `rust-v0.179.0`**：此前先发布了预发布 `rust-v0.180.0-alpha.3`（`21:39:44Z`）与 `rust-v0.179.0-alpha.5.2`（`19:41:19Z`），随后正式发布 `rust-v0.179.0` 并同步更新于 `learn.chatgpt.com/docs/changelog`（`2026-12-17`）。重点新增 `Ctrl+X` + `o` 专注模式隐藏两侧栏、transcript 选择模式 Vim 复制与回车打开链接、代理总览本地钉选 Cloud 任务、macOS/Linux 侧边栏直接在文件管理器打开/显示文件、分组命令逐条展开与 `/mcp login` 服务器自动补全；修复无沙盒重试独立审批、保留符号链接只读沙盒约束、HTTP 启动失败后恢复 MCP 工具、滚轮滚动、WSL PNG 剪贴板粘贴及 Cloud 重连重复/不完整回复；并刷新 `$openai-docs` GPT-6.3 Astra 迁移文档、提供 Linux ARM64 静态 `ripgrep` 与 Responses HTTP 连接池复用优化。来源： https://github.com/openai/codex/releases/tag/rust-v0.179.0 、 https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.3 、 https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5.2 、 https://learn.chatgpt.com/docs/changelog 。

8. **`2026-12-17T22:00Z` 附近（约 5 小时前更新）— `Paid weekly ChatGPT and Codex rate limit resets` 帮助文档**：OpenAI 正式说明符合条件的 Plus 与 Pro 个人账户可在桌面端 Usage 设置或周限额横幅中购买“立即重置周限额”。文档明确该机制是**将常规周配额提前使用，而非赠送额外额度**，下次自动重置日将改按“使用恢复后配额的首条请求起算 7 天”，且不可储存、不可退款（https://help.openai.com/en/articles/20001507-paid-weekly-chatgpt-and-codex-rate-limit-resets ）。
9. **`2026-12-17T21:18Z`–`21:44Z` — Cookbook 多沙盒验证与 `06091a7` 多语言 SDK 同步落地**：`openai/openai-cookbook` 提交 `a922c0f`（`21:30:44Z`）验证 Daytona、Modal、Blaxel、DigitalOcean、E2B、Databricks、AWS、Vercel、Docker、OCI、Cloudflare 等 10+ 沙盒环境下的 Agent Turn 完成性（https://github.com/openai/openai-cookbook/commit/a922c0f59acb36357e4007bd21e25c7b950f8244 ）；同时 `openai/openai-openapi` 在 `19:06:50Z` 提交的 `06091a7`（`Add support for audio content in tool outputs and inputs`，https://github.com/openai/openai-openapi/commit/06091a76d99d271d0c74e6291519cdb55fe996c1 ）于 `21:18Z`–`21:19Z` 批量合入 `openai-agents-js#2967`（https://github.com/openai/openai-agents-js/pull/2967 ）、`openai-go#1431`（https://github.com/openai/openai-go/pull/1431 ）、`openai-ruby#1252`（https://github.com/openai/openai-ruby/pull/1252 ）、`openai-node#3325`（https://github.com/openai/openai-node/pull/3325 ）、`openai-java#1554`（https://github.com/openai/openai-java/pull/1554 ）、`openai-python#4461`（https://github.com/openai/openai-python/pull/4461 ）与 `openai-cli#996`（https://github.com/openai/openai-cli/pull/996 ）。稍晚 `21:44:47Z` `openai-openapi` 提交 `ae57ada` 为组织费用模型新增 `list_amount` 字段（https://github.com/openai/openai-openapi/commit/ae57ada20bf5497c69b16d224b3126166f44b7a7 ）。
10. **`2026-12-17`（10:36:25 AM 标记）— VS Code `openai.chatgpt` 升至 `26.51215.22330`**：安装总量达 **17,917,176**（较前日 `26.51212.42035` / `17,879,456` 净增约 37,720），参见 https://marketplace.visualstudio.com/items?itemName=openai.chatgpt 。
11. **`2026-12-17T07:19Z`–`18:33Z` — .NET/Agents/Guardrails/Terraform 主干及 Assistants 弃用提交**：`openai-dotnet#1588`（`18:33:14Z`，Chat 音频与微调停用更新，https://github.com/openai/openai-dotnet/pull/1588 ）、`openai-agents-python#6802`（`18:18:39Z`，GPT-6 Luna Live 委派，https://github.com/openai/openai-agents-python/pull/6802 ）、`openai-guardrails-js#192`（`18:09:09Z`，GPT-6 Luna 快速入门，https://github.com/openai/openai-guardrails-js/pull/192 ）、`openai-openapi` `0873050`（`17:29:32Z`，标记 `Deprecate Assistants API` 与实时转录字段更新，https://github.com/openai/openai-openapi/commit/0873050c19e6aa01ab8529c96108bfa97b86ecbb ）以及 `terraform-provider-openai#205`（`07:19:07Z`，遇到停用的 429 限制后仍保持读取运行，https://github.com/openai/terraform-provider-openai/pull/205 ）。
12. **`2026-12-17` — `ChatGPT Sheets` in Space 上线与 PerfectTed 案例、API Changelog 无新增**：`ChatGPT Business Release Notes` 正式公布 Space 内 **`ChatGPT Sheets`** 上线并获媒体跟进（https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes 、 https://finance.biggo.com/news/f76ed849-9e35-4420-87dd-f1a72e425c9d ）；PerfectTed 客户案例上线；另核查 `developers.openai.com/api/docs/changelog` 最近一条仍停留在 `2026-12-15`（无新增，https://developers.openai.com/api/docs/changelog ）。

---

## 社区口碑：Love

- **GPT-6.3 Astra 多模态碎纸复原演示破圈（附技术质疑讨论）**：斯坦福计算机系学生 Thijs Simonian 展示利用 **GPT-6.3 Astra** 拼接 182 份被粉碎的 Epstein 相关文件碎片（据称复原 9,772 片中的 8,768 片，约 86%–89.7%，对比此前披露 FBI 复原率为 22.11%），引爆 Reddit 与韩媒报道：`r/ChatGPT` 帖获 **7.5K 赞 / 261 条评论**（https://www.reddit.com/r/ChatGPT/comments/1ymsaii/ ），`r/OpenAI` 同题帖获 **3.6K 赞 / 256 条评论**（https://www.reddit.com/r/OpenAI/comments/1ymsa4p/gpt_63_astra_unshreds_182_epstein_files_that_the/ ），朝鲜日报英文版于 `2026-12-18` 跟进报道（https://www.chosun.com/english/industry-en/2026/12/18/T4KS7AW7LFAW7FTP3SAOQ5XF7U/ ）。同时，部分网友对其另一类唇语识别表现提出核实追问（`r/OpenAI` 另帖 2.4K 赞 / 330 条评论争论识别准确率，https://www.reddit.com/r/OpenAI/comments/1yn054j/is_that_actually_true_or_is_gpt63_astra_wrong/ ）。
- **Codex + GPT-6.3 Astra 高复杂度工程与逆向开发**：
  - 开发者用 3 天时间、消耗约 25 亿 Token 通过 GPT-6.3 Astra 打造网页端物理建模三角钢琴 **`Open Grand`**，在 `r/codex` 获 **221 赞 / 66 条评论**（作者坦诚混用了部分 bitKlavier 采样以完善音色，https://www.reddit.com/r/codex/comments/1yn491h/i_asked_63_astra_to_physically_simulate_a_concert/ ）。
  - 另有开发者用 Codex 完成经典游戏《动物森友会》多人联机协议逆向工程（**100 赞 / 47 条评论**，https://www.reddit.com/r/codex/comments/1ymqr5c/i_used_codex_to_reverse_engineer_animal_crossing/ ）；`r/codex` 上还有液压机物理模拟及 UE5 + Blender 联动开发高赞案例因创建日期未显式落盘纳入「日期未确认」一并留档。
- **Skydive 与跨 Agent 自主协同引发惊叹**：`r/OpenAI` 热帖（**293 赞 / 281 条评论**）展示 **Skydive** 直接接管 AWS DNS 配置并作为编排层驱动 Claude Code 工作（同时评论区重点提醒 VDI 虚拟桌面环境下的权限安全风险，https://www.reddit.com/r/OpenAI/comments/1yn2783/skydive_is_far_bigger_than_most_people_realize/ ）；`r/ChatGPT` 另一热帖（**475 赞 / 162 条评论**）记录 Astra 在 NeuroLab 科研任务中主动建议并在浏览器直接打开 Claude 协同分析（https://www.reddit.com/r/ChatGPT/comments/1ymy6kf/chatgpt_spontaneously_suggested_talking_to_claude/ ）。

---

## 社区口碑：Hate

- **共享限额合并 + 付费提前重置周额度引发全面众怒**：
  - 官方论坛要求把 ChatGPT 与 Codex 用量配额拆回独立的联名请愿帖，24 小时内从 2,223 条回复飙升至 **3,341 条回复 / 61,004 次浏览**（单日净增 1,118 条，https://community.openai.com/t/please-keep-chatgpt-and-codex-usage-limits-separate-in-december-2026/1411466 ）。
  - 针对新上线的 `Paid weekly ChatGPT and Codex rate limit resets`（`20001507`），`r/codex` 帖子获 **377 赞 / 257 条评论**（https://www.reddit.com/r/codex/comments/1ymnna7/uh_oh/ ）——用户拆穿重置只是提前透支原有周配额且顺延刷新周期而非扩容，痛批其相当于 `"selling a solution for a problem they created"`。
- **额度黑盒与“无法核销”的计费争议**：
  - `r/codex` 热帖（**455 赞 / 130 条评论**）贴出客服回复截图，显示官方客服承认不同 Plus 用户同价可能获得不同配额，且无法核查异常的 7% 扣除来源（https://www.reddit.com/r/codex/comments/1ymycg1/openai_acknowledges_that_chatgpt_plus_subscribers/ ）。
  - `r/OpenAI` 一名 Pro（$100 档）用户抱怨其额外购买的 2,500 Credits（约 90 美元）在约 1 小时内耗尽，而 OpenAI 支持团队仅能核算出其中 131.94 Credits 的明细——高达 **94.7% 的消费去向无法说明**（https://www.reddit.com/r/OpenAI/comments/1yn0dfx/openai_support_cannot_verify_how_947_of_my/ ）。
  - 过去 24 小时 `openai/codex` 新增的 212 条 Issue 中，共有 **43 条涉及限额/配额/计费异常**（含 `#69034`、`#69021`、`#69020`、`#69007`、`#68973`、`#68952` 等）及 Instant 模式误扣费（相关论坛帖见「日期未确认」）。
- **语音与模型退场抗议持续升级**：OpenAI 官方论坛 `community.openai.com/latest` 显示，要求永久保留旧版朗读的请愿帖由前日 341 回复涨至 **560 回复 / 3,533 浏览**（https://community.openai.com/t/please-preserve-legacy-read-aloud-as-a-permanent-option/1432270 ）；同时 `Keep Standard Voice Mode!`（1,001 条回复）与 `Please keep GPT-5.6 Sol available`（964 条回复）仍在社区首页高频置顶（https://community.openai.com/latest ）。
- **Project-Only Memory 降智锁死与客户端回归 Bug**：
  - `r/ChatGPT`（**697 赞 / 226 条评论**，https://www.reddit.com/r/ChatGPT/comments/1ymrdl0/what_the_f_are_we_doing/ ）与 `r/codex`（https://www.reddit.com/r/codex/comments/1ynbvj6/instant_is_the_only_available_option_in_projects/ ）集中吐槽启用“仅项目内记忆（project-only memory）”的 Project 会强制将模型锁死在 `GPT-6.2 Sol Instant`；据用户转述，支持人员解释高阶推理依赖 Work 特性，与项目隔离记忆不兼容，引发隐私与工作流用户强烈反弹。
  - Dots（Agent 调度组件）被指移除或拒绝 `GPT-6.3 Astra` 子代理调用（https://www.reddit.com/r/OpenAI/comments/1yn2ddt/openai_removed_astra_63_from_dot/ ，关联 GitHub Issue `#68860`、`#68894`）；Codex `/goal` 循环出现 Token 暴走消耗（`#68964`、`#68965`）。
- **服务端 503 容量报错、Cyber 误杀与盗刷客服焦虑**：
  - 过去 24h `openai/codex` 出现 **21 条容量/503/409/432 报错 Issue**（如 `#68870`、`#68818`）以及 **13 条 cyber 安全误杀 Issue**（如 `#69003`、`#69000`、`#68981`、`#68978`）；`r/codex` 另有 Minecraft 模组开发被错误拦截触发国家安全警告的吐槽帖（**141 赞 / 43 条评论**，https://www.reddit.com/r/codex/comments/1ymnlzh/apparently_a_minecraft_mod_violates_national/ ）。
  - 巴黎商户称信用卡遭盗刷 19 笔 Pro 500 预授权（合计 8,691.52 欧元 / 单笔 ₹44,830.51），评论区多数澄清系持卡人卡号泄露而非 OpenAI 自身安全漏洞，但官方工单创建故障（`status.openai.com` 确认中）进一步放大了用户的焦躁情绪（https://www.reddit.com/r/codex/comments/1ymyry4/security_flaw_in_openai_warning_869152_in_openai/ ）。

---

## 情绪判断

- **整体情绪**：**极化但明显偏负面（Negative-Skewed Polarized）**
- **置信度**：**中高（Medium-High）**
- **判断依据（注：官方发布与客户案例均不计入正面口碑）**：
  1. **负面规模与增速压倒正面赞誉**：核心社区的反对声浪直接集中在“真金白银与核心可用性”上——官方论坛合并限额抗议帖 24h 暴增 1,118 条至 **3,341 条回复（61,004 浏览）**，`Read Aloud` 保留帖升至 **560 回复**，加上 `Paid weekly resets`（377 赞/257 评）、Plus 配额不对等承认（455 赞/130 评）、Pro 94.7% 额度无法核销、Projects 锁死 Instant（697 赞/226 评）以及 `openai/codex` 单日新增 212 条 Issue（限额 43 + 容量 21 + 误杀 13），负面反馈不仅数量占优且覆盖免费到 $100 Pro 全层级。
  2. **正面声浪高度聚焦于单点高能演示而非日常体验**：GPT-6.3 Astra 碎纸复原虽然在 `r/ChatGPT`（7.5K 赞）与 `r/OpenAI`（3.6K 赞）拿到最高流量，但同时伴随着“唇语准确率质疑”（2.4K 赞/330 评）和“高消耗（2.5B Token 建钢琴、Astra 3× 计费倍率）”的现实约束；相比之下，日常高频使用者在工单系统异常（`status.openai.com`）与透明度缺失下的挫折感更具持续扩散力。

---

## 对比与替代讨论

过去 24 小时主要竞争对手与替代 Agent 生态同样高强度迭代，部分用户因 Codex 限额争议流向以下工具进行比对：

- **Anthropic Claude Code (`v2.1.352`)**：于 `2026-12-17T18:35:15Z` 发布 `v2.1.352`（https://github.com/anthropics/claude-code/releases/tag/v2.1.352 ），新增 `/code-review --stack` 栈式审查、MCP 参数白名单规则、`pluginRedirects`、`/diff` 多仓库标签页、`sandbox.network.allowLocalPorts` 及 GCP `/fast` 支持；社区亦出现 Skydive 与 ChatGPT 主动调用/协作 Claude 的讨论。
- **DeepSeek Harness (`dsh-v0.3.0-rc.4`)**：于 `2026-12-17T11:51:53Z` 发布预发布版 `dsh-v0.3.0-rc.4`（https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.4 ），将 Bash 工具 `description` 调整为可选参数，保持活跃版本节奏。
- **Pi Coding Agent (`earendil-works/pi`)**：于 `2026-12-18T03:00:05Z` 持续推进主干提交 `d7fdb6f`（另有 `2f5b9b2` 重构工具分类命名空间），保持轻量高频率社区维护（https://github.com/earendil-works/pi/commit/d7fdb6f7a5fa22fc21ce4f6ae15f0ca2b587d42c ）。
- **OpenCode (`v2.6.3`)**：于 `2026-12-17T20:43:56Z` 发布 `v2.6.3`（并推进 GUI Plugin SDK 1.22 提交 `ce27919`），成为开源终端编码替代方案中的活跃力量（https://github.com/anomalyco/opencode/releases/tag/v2.6.3 ）。
- **Opensky (`v0.9.1`)**：GitHub 星标飙升至 **4,925**，于 `2026-12-17T17:46:40Z` 发布 `v0.9.1`（继 `v0.9.0` 后快速修补，https://github.com/saadkamal/opensky/releases/tag/v0.9.1 ）；其在 Hacker News 讨论帖热度升至 **590 分 / 154 条评论**（https://news.ycombinator.com/item?id=50920909 ），YouTube 也出现实测评测视频（https://www.youtube.com/watch?v=_z-ykzmftqk ）。
- **Cline（无新增）与 Cursor / 外部基准**：`cline/cline` 自 `2026-12-16` 发布 `v4.1.30`（伴随 Replit 收购背景）后过去 24h 无新提交与发布（https://github.com/cline/cline/releases/tag/v4.1.30 ）；另 Hacker News 出现 Impulse AI 自称 MLE-bench 代理（22 分 / 3 条评论），宣称在 MLE-bench High 达到 66.7%、Lite 达到 86.4%（并在其对比测试中列出 Codex 13/22 与 Claude Code 14/22，https://news.ycombinator.com/item?id=50936869 ），属自报基准仅供参考。

---

## 日期未确认

下列高相关性社区帖子与报道在采集时未直接读取到精确到日/时分的原始发布时间戳（虽均来自过去 24h 活跃列表或提及 12 月 17 日更新），按规范保留于此并留空 `publishedAt`：

- **macOS 客户端 `26.12.15.22330` 按钮消失回归**：OpenAI 社区帖反馈 12 月 17 日更新后 macOS App 缺失 Intelligent UI 按钮（https://community.openai.com/t/macos-app-regression-intelligent-ui-buttons-missing-after-december-17-update/1437686 ）。
- **Plus 共享限额实测基准与 Instant 误扣费排查**：OpenAI 社区两篇围绕 Plus 共享限额对比 `GPT-6.2 Sol`/`GPT-6`/`GPT-5.6` 及关闭自动高智能后 Instant 仍消耗自定义 MCP 配额的实测贴（https://community.openai.com/t/chatgpt-plus-shared-usage-limits-a-real-world-comparative-benchmark-of-gpt-6-2-sol-gpt-6-and-gpt-5-6/1437366 、 https://community.openai.com/t/instant-mode-is-consuming-my-usage-allowance-even-with-automatic-higher-intelligence-disabled-why/1438119 ）。
- **Project-Only Memory 限制补充帖**：`r/OpenAI` 关于仅项目记忆下模型被降级锁定的补充讨论帖（https://www.reddit.com/r/OpenAI/comments/1ymd57t/ ）。
- **Codex 物理与 3D 联动开发演示**：`r/codex` 用不足 10% Pro 额度做出 200 物体液压机模拟游戏帖（https://www.reddit.com/r/codex/comments/1ymfvf1/i_built_an_absurdly_ssssatisfying_hydraulic_press/ ）及为 GPT-6.3 Astra 接入 Unreal Engine 5 + Blender 的帖（**549 赞 / 277 条评论**，https://www.reddit.com/r/codex/comments/1ym7ad5/i_gave_astra_63_access_to_unreal_engine_5_blender/ ）。
- **BigGo 中文财经跟进报道**：跟进 Epstein 碎纸拼图并转述尚未独立核实的 Intelligence 四位 PIN 码演示（https://finance.biggo.com.tw/news/6eea56da-7caf-4a8f-8526-8007f6724738 ）。

---

## 观察池

以下条目属于待合并发布队列、二手传闻、代码字符串前瞻信号或尚未证实的社区猜测，**均不作为已证实发布事实**：

- **传闻：OpenAI 首款智能音箱据报推迟至 2027 年 3–4 月（`未证实传闻`）**：二手财经站点转述 *The Information* 付费报道称，由 Jony Ive 参与设计、售价 300 美元以上的甜甜圈造型 AI 音箱因供应链复杂性，上市时间从 2027 年 2 月推迟至最快 3 月或 4 月，且据称 Greg Brockman 推动其至少纳入一项企业功能（https://mlq.ai/news/openais-first-300-plus-donut-shaped-ai-speaker-reportedly-slips-past-february-2027/ 、 https://emergent.sh/news/openai-smart-speaker-reportedly-delayed-past-february-2027 ）。
- **前瞻信号：代码测试中的 `"gpt-6.3-sol"` 字符串（`未证实传闻`）**：`r/codex` 帖子（91–97 赞）指出 `model_welcome_tests.rs` 第 128 行出现 `"gpt-6.3-sol"` 字样，猜测月底前发布，尚无任何官方模型公告印证（https://www.reddit.com/r/codex/comments/1yn2euo/63_sol_is_coming_by_end_of_month_i_guess/ ）。
- **前瞻 UI 信号：ChatGPT Phone 验证来电显示与 Profile 社交动态流（`未证实传闻`）**：TestingCatalog 于 `2026-12-17` 披露前端界面线索，包括 `/settings/phone` 下面向 Dots 通话的已验证来电显示与 Google Meet 通知面板，以及 ChatGPT 个人资料页 `"New Post"` 社交流 UI，均未正式上线（https://www.testingcatalog.com/openai-prepares-verified-caller-id-for-chatgpt-dots-calls/ 、 https://www.testingcatalog.com/openai-works-on-new-social-features-for-chatgpt-profiles/ ）。
- **未证实社区猜测：Reddit 营销水军怀疑帖**：`r/codex` 有用户发帖（47 赞 / 63 评）质疑近期正向案例集中出现是否属于官方 Reddit 推广活动，目前无任何实证（https://www.reddit.com/r/codex/comments/1ymajwk/is_openai_running_a_reddit_campaign/ ）。
- **待合并官方队列（尚未正式发版/合并）**：`openai-python` `3.73.0` 发布 PR `#4444`（https://github.com/openai/openai-python/pull/4444 ）、`openai-node` `7.78.0` 发布 PR `#3314`（https://github.com/openai/openai-node/pull/3314 ）、`openai-agents-python` `0.28.0` 发布 PR `#6642`（https://github.com/openai/openai-agents-python/pull/6642 ）以及 `openai-cookbook` 开放 PR `#3513`（`Migrate from Claude Managed Agents to the OpenAI Agents API`，https://github.com/openai/openai-cookbook/pull/3513 ）。

---

## 来源链接

- Codex CLI `rust-v0.179.0` Release： https://github.com/openai/codex/releases/tag/rust-v0.179.0
- Codex CLI 预发布：`rust-v0.180.0-alpha.3`（ https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.3 ）、`rust-v0.179.0-alpha.5.2`（ https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5.2 ）
- ChatGPT / Codex Changelog： https://learn.chatgpt.com/docs/changelog
- Codex 近期合并 PR：`#69032`（ https://github.com/openai/codex/pull/69032 ）、`#69031`（ https://github.com/openai/codex/pull/69031 ）、`#69026`（ https://github.com/openai/codex/pull/69026 ）、`#69018`（ https://github.com/openai/codex/pull/69018 ）、`#69005`（ https://github.com/openai/codex/pull/69005 ）、`#69001`（ https://github.com/openai/codex/pull/69001 ）、`#68998`（ https://github.com/openai/codex/pull/68998 ）、`#68989`（ https://github.com/openai/codex/pull/68989 ）、`#68980`（ https://github.com/openai/codex/pull/68980 ）、`#68972`（ https://github.com/openai/codex/pull/68972 ）
- IDE 插件市场：VS Code `openai.chatgpt`（ https://marketplace.visualstudio.com/items?itemName=openai.chatgpt ）、JetBrains `Codex Agent`（ https://plugins.jetbrains.com/plugin/29375-codex-agent/versions ）
- OpenAI OpenAPI 提交：`06091a7`（ https://github.com/openai/openai-openapi/commit/06091a76d99d271d0c74e6291519cdb55fe996c1 ）、`9b3364b`（ https://github.com/openai/openai-openapi/commit/9b3364b1cf103cb8192d521687d666a4b1cee4bf ）、`9c2abe7`（ https://github.com/openai/openai-openapi/commit/9c2abe7b9df52f5559aa2a658b1dfc29a60677c8 ）、`e4640db`（ https://github.com/openai/openai-openapi/commit/e4640db28ac1c0895cc7030ecb60c165798ee20d ）、`8f61624`（ https://github.com/openai/openai-openapi/commit/8f616242e97b72d6d5a327d75ae98929146112d2 ）、`ae57ada`（ https://github.com/openai/openai-openapi/commit/ae57ada20bf5497c69b16d224b3126166f44b7a7 ）、`0873050`（ https://github.com/openai/openai-openapi/commit/0873050c19e6aa01ab8529c96108bfa97b86ecbb ）
- 多语言 SDK 与安全/插件/Cookbook：`openai-python#4461`（ https://github.com/openai/openai-python/pull/4461 ）、`openai-node#3332`（ https://github.com/openai/openai-node/pull/3332 ）、`openai-node#3325`（ https://github.com/openai/openai-node/pull/3325 ）、`openai-go#1432`（ https://github.com/openai/openai-go/pull/1432 ）、`openai-go#1431`（ https://github.com/openai/openai-go/pull/1431 ）、`openai-java#1554`（ https://github.com/openai/openai-java/pull/1554 ）、`openai-ruby#1252`（ https://github.com/openai/openai-ruby/pull/1252 ）、`openai-dotnet#1588`（ https://github.com/openai/openai-dotnet/pull/1588 ）、`openai-cli#996`（ https://github.com/openai/openai-cli/pull/996 ）、`terraform-provider-openai#205`（ https://github.com/openai/terraform-provider-openai/pull/205 ）、`openai-agents-python#6802`（ https://github.com/openai/openai-agents-python/pull/6802 ）、`openai-agents-js#2967`（ https://github.com/openai/openai-agents-js/pull/2967 ）、`codex-security#3846`（ https://github.com/openai/codex-security/commit/e3e0249021cd20f260e3ddb3a11f10e59c83cab2 ）、`plugins#484`（ https://github.com/openai/plugins/pull/484 ）、`openai-cookbook` `a922c0f`（ https://github.com/openai/openai-cookbook/commit/a922c0f59acb36357e4007bd21e25c7b950f8244 ）、`openai-guardrails-js#192`（ https://github.com/openai/openai-guardrails-js/pull/192 ）
- OpenAI 官方博客、Help Center、Status 与文档：ChatGPT Business Release Notes（ https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes ）、AI/TLDR 报道（ https://ai-tldr.dev/releases/openai-chatgpt-sheets-space/ ）、BigGo 报道（ https://finance.biggo.com/news/f76ed849-9e35-4420-87dd-f1a72e425c9d ）、Paid Weekly Resets（ https://help.openai.com/en/articles/20001507-paid-weekly-chatgpt-and-codex-rate-limit-resets ）、What is ChatGPT Plus（ https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus ）、Choosing a model in ChatGPT（ https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt ）、PerfectTed 案例（ https://openai.com/business/customer-stories/perfectted/ ）与 YouTube 视频（ https://www.youtube.com/watch?v=orzfno7-BBo ）、OpenAI Status（ https://status.openai.com/ ）与历史记录（ https://status.openai.com/history ）、API Deprecations（ https://developers.openai.com/api/docs/deprecations ）、Enterprise & Edu Release Notes（ https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes ）、ChatGPT Release Notes（ https://help.openai.com/en/articles/6825453-chatgpt-release-notes ）、API Changelog（ https://developers.openai.com/api/docs/changelog ）、OpenAI News（ https://openai.com/news/ ）
- Tier 3 合作与新闻：Microsoft Copilot Blog（ https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-3-astra-in-microsoft-copilot/4583376 ）、Oracle Statement（ https://www.oracle.com/news/announcement/oracle-statement-2026-12-17/ ）、Livemint（ https://www.livemint.com/companies/news/us-approves-natural-gas-pipeline-for-oracle-openais-165-billion-ai-data-centre-project-11797531075691.html ）、TechCrunch 诉讼报道（ https://techcrunch.com/2026/12/16/former-ai-researchers-allege-openai-and-anthropic-bent-safety-standards-to-stay-competitive/ ）、TestingCatalog ElevenCreative MCP（ https://www.testingcatalog.com/elevenlabs-launches-elevencreative-mcp-for-chatgpt/ ）
- 社区讨论（Love & Hate）：Epstein 碎纸复原 Reddit 与韩媒（ https://www.reddit.com/r/OpenAI/comments/1ymsa4p/gpt_63_astra_unshreds_182_epstein_files_that_the/ 、 https://www.reddit.com/r/ChatGPT/comments/1ymsaii/ 、 https://www.chosun.com/english/industry-en/2026/12/18/T4KS7AW7LFAW7FTP3SAOQ5XF7U/ ）、唇语核实贴（ https://www.reddit.com/r/OpenAI/comments/1yn054j/is_that_actually_true_or_is_gpt63_astra_wrong/ ）、Open Grand（ https://www.reddit.com/r/codex/comments/1yn491h/i_asked_63_astra_to_physically_simulate_a_concert/ ）、动物森友会逆向（ https://www.reddit.com/r/codex/comments/1ymqr5c/i_used_codex_to_reverse_engineer_animal_crossing/ ）、Skydive（ https://www.reddit.com/r/OpenAI/comments/1yn2783/skydive_is_far_bigger_than_most_people_realize/ ）、ChatGPT 协同 Claude（ https://www.reddit.com/r/ChatGPT/comments/1ymy6kf/chatgpt_spontaneously_suggested_talking_to_claude/ ）、论坛限额请愿（ https://community.openai.com/t/please-keep-chatgpt-and-codex-usage-limits-separate-in-december-2026/1411466 ）、Read Aloud 请愿（ https://community.openai.com/t/please-preserve-legacy-read-aloud-as-a-permanent-option/1432270 ）、论坛首页（ https://community.openai.com/latest ）、付费周重置吐槽（ https://www.reddit.com/r/codex/comments/1ymnna7/uh_oh/ ）、Plus 差异承认（ https://www.reddit.com/r/codex/comments/1ymycg1/openai_acknowledges_that_chatgpt_plus_subscribers/ ）、Pro 94.7% 额度不明（ https://www.reddit.com/r/OpenAI/comments/1yn0dfx/openai_support_cannot_verify_how_947_of_my/ ）、Projects 仅限 Instant（ https://www.reddit.com/r/ChatGPT/comments/1ymrdl0/what_the_f_are_we_doing/ 、 https://www.reddit.com/r/codex/comments/1ynbvj6/instant_is_the_only_available_option_in_projects/ ）、Dots 移除 Astra（ https://www.reddit.com/r/OpenAI/comments/1yn2ddt/openai_removed_astra_63_from_dot/ ）、Minecraft 模组误判（ https://www.reddit.com/r/codex/comments/1ymnlzh/apparently_a_minecraft_mod_violates_national/ ）、巴黎商户盗刷讨论（ https://www.reddit.com/r/codex/comments/1ymyry4/security_flaw_in_openai_warning_869152_in_openai/ ）
- 竞品与替代参照：Claude Code `v2.1.352`（ https://github.com/anthropics/claude-code/releases/tag/v2.1.352 ）、DeepSeek Harness `dsh-v0.3.0-rc.4`（ https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.4 ）、Pi `d7fdb6f`（ https://github.com/earendil-works/pi/commit/d7fdb6f7a5fa22fc21ce4f6ae15f0ca2b587d42c ）、OpenCode `v2.6.3`（ https://github.com/anomalyco/opencode/releases/tag/v2.6.3 ）、Cline `v4.1.30`（ https://github.com/cline/cline/releases/tag/v4.1.30 ）、Opensky `v0.9.1`（ https://github.com/saadkamal/opensky/releases/tag/v0.9.1 ）、Opensky HN（ https://news.ycombinator.com/item?id=50920909 ）、Opensky YouTube 评测（ https://www.youtube.com/watch?v=_z-ykzmftqk ）、Impulse AI MLE-bench HN（ https://news.ycombinator.com/item?id=50936869 ）
- 日期未确认与观察池：macOS 按钮回归（ https://community.openai.com/t/macos-app-regression-intelligent-ui-buttons-missing-after-december-17-update/1437686 ）、Plus 共享限额基准（ https://community.openai.com/t/chatgpt-plus-shared-usage-limits-a-real-world-comparative-benchmark-of-gpt-6-2-sol-gpt-6-and-gpt-5-6/1437366 ）、Instant 模式 MCP 扣费（ https://community.openai.com/t/instant-mode-is-consuming-my-usage-allowance-even-with-automatic-higher-intelligence-disabled-why/1438119 ）、Project-only memory 讨论（ https://www.reddit.com/r/OpenAI/comments/1ymd57t/ ）、液压机模拟（ https://www.reddit.com/r/codex/comments/1ymfvf1/i_built_an_absurdly_ssssatisfying_hydraulic_press/ ）、UE5 + Blender（ https://www.reddit.com/r/codex/comments/1ym7ad5/i_gave_astra_63_access_to_unreal_engine_5_blender/ ）、BigGo 碎纸报道（ https://finance.biggo.com.tw/news/6eea56da-7caf-4a8f-8526-8007f6724738 ）、音箱传闻 MLQ.ai（ https://mlq.ai/news/openais-first-300-plus-donut-shaped-ai-speaker-reportedly-slips-past-february-2027/ ）与 Emergent（ https://emergent.sh/news/openai-smart-speaker-reportedly-delayed-past-february-2027 ）、`gpt-6.3-sol` 猜测（ https://www.reddit.com/r/codex/comments/1yn2euo/63_sol_is_coming_by_end_of_month_i_guess/ ）、TestingCatalog Phone（ https://www.testingcatalog.com/openai-prepares-verified-caller-id-for-chatgpt-dots-calls/ ）与 Social（ https://www.testingcatalog.com/openai-works-on-new-social-features-for-chatgpt-profiles/ ）、Reddit 营销质疑（ https://www.reddit.com/r/codex/comments/1ymajwk/is_openai_running_a_reddit_campaign/ ）、待发版队列（ https://github.com/openai/openai-python/pull/4444 、 https://github.com/openai/openai-node/pull/3314 、 https://github.com/openai/openai-agents-python/pull/6642 、 https://github.com/openai/openai-cookbook/pull/3513 ）。

---

## 采集状态

- **核心采集窗口**：`2026-12-17 11:00 +08:00`（`2026-12-17T03:00:00Z`）至 `2026-12-18 11:00 +08:00`（`2026-12-18T03:00:00Z`）。
- **已核查来源**：`gh api` 检查 `orgs/openai/repos?sort=pushed` 及过去 24h 全量发布、提交、PR 与 `openai/codex` 212 条新增 Issue（含 `openai-openapi`、`openai-python`/`node`/`go`/`java`/`ruby`/`dotnet`/`cli`、`terraform-provider-openai`、`openai-agents-python`/`js`、`codex-security`、`plugins`、`openai-cookbook`、`openai-guardrails-js` 等），同步核查竞品仓库 `anthropics/claude-code`、`cline/cline`、`earendil-works/pi`、`deepseek-ai/deepseek-harness`、`anomalyco/opencode`、`saadkamal/opensky`；通过 `google:browse` 与 `google_search` 核查 `openai.com/news/`、PerfectTed 案例、`help.openai.com`（`6825453`、`11391654`、`10128477`、`20001507`、`6950777`、`20001354`）、`learn.chatgpt.com/docs/changelog`、`developers.openai.com`（changelog/deprecations/models/plugins）、`deploymentsafety.openai.com/`、`status.openai.com/` 与 `/history`、`community.openai.com/latest`、VS Code 与 JetBrains 插件市场、Reddit（`r/OpenAI`、`r/ChatGPT`、`r/codex`、`r/ChatGPTCoding`、`r/singularity`）、Hacker News、YouTube、Microsoft Copilot Blog、Oracle/Livemint、TechCrunch、TestingCatalog、Chosun Ilbo、BigGo、MLQ.ai、Emergent 与 AI/TLDR。
- **失败或受限来源**：`https://www.reddit.com/r/ChatGPTcomplaints/top/?t=day` 在 `google:browse` 中访问受限无法抓取；受沙盒网络限制，VM 内直接 DNS 访问非 GitHub 外部站点（如 `openai.com`、`techcommunity.microsoft.com`、`opengraph.githubassets.com`）失败，已全部改由 `google:browse` / `google_search` 完成页面内容核验，配图 `og:image` 已从 `openai/codex` 官方 Release HTML 元数据直接提取并校验格式。
- **第二轮补充检索**：`false`（主轮在核心 24 小时窗口内已保留足够可核验事实条目与社区口碑样本；待发版队列、二手硬件延迟传闻与缺省时间戳帖已按规范隔离至「日期未确认」与「观察池」）。

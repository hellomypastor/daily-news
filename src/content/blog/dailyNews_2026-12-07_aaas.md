---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-07T00:00:00+08:00"
updatedAt: "2026-12-07T11:35:57+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "Multiplayer Agents Everywhere you Work | Cursor (Grok Build) Changelog"
featuredUrl: "https://cursor.com/changelog"
featuredSummary: "12 月 7 日发布 Changelog（顶部标注 Cursor is now Grok Build）：@Build 在 Slack、Teams、Linear、GitHub、Jira 默认启用多人协同，改用团队服务账号隔离个人密钥与本地文件并按当前引导成员鉴权/归因/计费。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-07"
featuredTags: ["xAI","Grok Build","Cloud Agents","Multiplayer"]
featuredImage: "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/uploads/changelog-og.png"
featuredImageAlt: "Cursor / Grok Build 官方 Changelog 预览图（2026 年 12 月 7 日发布 Multiplayer Agents 云端多人协作更新）"
featuredImageCaption: "图片来源：Cursor / Grok Build 官方 Changelog"
tags:
  - "阿里云"
  - "百度搭子"
  - "豆包工作"
  - "观察池"
  - "较旧背景"
  - "开源边界"
  - "邻近信号"
  - "企业案例"
  - "千问办公"
  - "日期未确认"
  - "详见 Claude 专题页"
  - "详见 OpenAI 专题页"
  - "详见开源专题页"
  - "运行可靠性"
  - "运行状态"
  - "字节跳动"
  - "AaaS"
  - "Agent"
  - "Agent Infra"
  - "AgentCore"
  - "Agents API"
  - "Agents SDK"
  - "AI Coding"
  - "Anthropic"
  - "Antigravity"
  - "Anything"
  - "Azure Local"
  - "Browser Agent"
  - "Browser Run"
  - "camelRun"
  - "CLI"
  - "Cline"
  - "Cline Cloud"
  - "Cloud Agent"
  - "Cloud Agents"
  - "Cloudflare"
  - "Cloudflare Workers"
  - "Codex"
  - "Codex Cloud"
  - "Cognition"
  - "Cowork"
  - "Coze"
  - "Cursor"
  - "Devin"
  - "Devin Bots"
  - "Dispatch"
  - "DLP"
  - "Enterprise Policy"
  - "Foundry Local"
  - "Freehand"
  - "Gemini CLI"
  - "Google"
  - "Google Antigravity"
  - "Grok Bot"
  - "Grok Build"
  - "Harness"
  - "Hosted Apps"
  - "Hosted MCP"
  - "Kilo Code"
  - "Kitesurf"
  - "Lockdown Mode"
  - "Managed Agent"
  - "Managed Agents"
  - "Managed Harness"
  - "Microsoft"
  - "MiniMax"
  - "Multi-Agent"
  - "Multiplayer"
  - "OpenAI"
  - "Opus 5.5"
  - "Qoder"
  - "Qwen Code"
  - "Remote Agents"
  - "Replit"
  - "Safeguards"
  - "Sandbox"
  - "Scheduled Tasks"
  - "SDK"
  - "Sierra"
  - "Skydive"
  - "ThinkHarness"
  - "TRAE"
  - "WorkBuddy"
  - "xAI"
---

# AaaS（Agent-as-a-Service）行业动态日报（2026-12-07）

过去 24 小时（2026-12-06 11:00 至 2026-12-07 11:20 +08:00），AaaS 行业聚焦**团队托管权限隔离、云端运行态商业出清与低价多模型替代**三大主线：xAI 旗下 Grok Build（Cursor）于 12 月 7 日将 Cloud Agents 默认升级为多人协同（Multiplayer Agents），用团队服务账号替代个人密钥上云；曾估值 1 亿美元的托管应用与云端 Agent 平台 Anything/Skydive 宣布分阶段关停并引流 Replit；同时 camelRun（`qaml-ai/run`）基于 Cloudflare Workers 推出按活跃时长计费（$0.05/活跃小时）的兼容 Anthropic/OpenAI Agent API 开源与托管运行态。国内方面，字节跳动（豆包工作、飞书与火山引擎）、阿里（千问办公、Qoder/AgentCore）、腾讯 WorkBuddy 与百度搭子在 2027 上半年投入超 10 亿元广告预算的同时，一线大厂云销售的独立席位变现与“企业用 AI Coding 自建替代外采”矛盾显现。

## Top items

- **xAI / Grok Build（Cursor）推出 Multiplayer Cloud Agents**：12 月 7 日发布官方 Changelog（页面顶部标注“Cursor is now Grok Build”），`@Build` 在 Slack、Microsoft Teams、Linear、GitHub 和 Jira 默认启用多人实时接管与引导，改为团队服务账号运行云端 VM，不再向云端加载个人密钥、本地文件或个人 Skills，授权与归因/计费按当前活跃引导成员隔离（需开启 `Team Followups`）。（[官方 Changelog](https://cursor.com/changelog)）
- **Anything 与旗下云端 Agent 平台 Skydive 宣布关停**：TechCrunch 披露 Anything（2025 年 9 月以 1 亿美元估值融资 1100 万美元，12 月花 200 万美元购入域名，宣称 150 万用户）已关闭注册，编辑器与托管将分别于 12 月 11 日和 2027 年 1 月 4 日下线并引导用户迁移至 Replit；其 2026 年 8 月上线、在云电脑上通过 Slack/Email/iMessage 跑任务的托管 Agent 平台 Skydive 同步于 1 月 4 日关停。（[TechCrunch](https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/)）
- **camelRun 开源并上线 Cloudflare Workers 兼容托管运行态**：`qaml-ai/run`（Show HN 公布）基于 Cloudflare Durable Objects、Linux 容器与 `camelFS` 提供可自托管或直接使用的 `run.camelai.com/v2`，按活跃时长计费（$0.05/活跃 Agent 小时、闲置 $0、活跃 bash $0.18/小时、BYOK 零加价），官方测试通过 `162/200（81.0%）` `@anthropic-ai/sdk` Managed Agents 用例与 `107/107（100%）` `openai` SDK Agents API 用例。（[GitHub `qaml-ai/run`](https://github.com/qaml-ai/run)，详见 Claude 专题页）
- **Cognition Devin 客户披露规模化生产账本**：Launchpoint 于 12 月 6 日发布案例，披露 2026 年 8 月起在 22 个 Devin Bot（约占团队 30%）上累计运行 10,473 次会话、开启 2,806 个 PR、合并 1,920 个（合并率 68.4%），单次会话均价 $3.54、单个已合并 PR 成本 $19.31，且超 50% PR 由非工程人员通过 Slack 与 GitHub 发起。（[Launchpoint 案例](https://www.launchpointhq.com/blog/how-launchpoint-ships-with-devin)）
- **OpenAI Java SDK v5.0.0 正式落地 Agents API 治理字段与旧接口退场**：删除已退役的 Assistants/Threads/Videos/Evals 绑定，为 Agent 会话新增 `cyber access programs` 与 `subagent token usage`（input/output/cache/reasoning）拆分；OpenAI Status 同时显示 Codex Cloud 启动/恢复任务间歇报错仍在监控中，ChatGPT 对话错误已缓解监控。（[openai-java v5.0.0](https://github.com/openai/openai-java/releases/tag/v5.0.0) / [OpenAI Status](https://status.openai.com/api/v2/summary.json)，详见 OpenAI 专题页）
- **国内 AI 办公广告战与大厂云商业化反差调查**：钛媒体 12 月 6 日报道，阿里千问办公、字节豆包工作 2027 上半年各自投放预算约 4 亿元，叠加上腾讯 WorkBuddy 合计超 10 亿元（百度搭子近一月被估算约 1 亿元）；但受访字节一线商业化人员称 8 月以来独立成单为零，腾讯云受访销售 8 个月仅售出约 100–200 个 ¥198/月席位，且某车企测试反映“AI Coding 让部分企业转向自建办公工具”。（[钛媒体报道](https://www.tmtpost.com/8228425.html)）

<figure class="source-image">
  <a href="https://cursor.com/changelog"><img src="https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/uploads/changelog-og.png" alt="Cursor / Grok Build 官方 Changelog 预览图（2026 年 12 月 7 日发布 Multiplayer Agents 云端多人协作更新）" loading="lazy" /></a>
  <figcaption><a href="https://cursor.com/changelog">图片来源：Cursor / Grok Build 官方 Changelog</a></figcaption>
</figure>

## 远程 / 云端 Agent 执行

- **团队接管与密钥隔离成为云端 Agent 默认安全边界**：Grok Build（Cursor）Multiplayer Agents（[官方 Changelog](https://cursor.com/changelog)）将“人机协同”从单人云会话推进到多人在 Slack/Teams/Linear/GitHub/Jira 同一线程内接力引导，核心架构变更在于将云端 VM 身份从“个人凭据托管”转为“团队服务账号 + 按活跃引导者即时鉴权/归因/计费”。相比之下，72 小时观察池中 OpenAI 与 Sierra 发布的内部云 Agent 案例（[Sierra × Codex](https://openai.com/business/customer-stories/sierra-internal-ai-codex/)，详见 OpenAI 专题页）也展示企业围绕 Codex app server 构建 80 项 RBAC 权限、两天产出 100+ PR / 5 万行代码的治理模式。
- **托管运行态的可靠性与平台封禁摩擦**：
  - **Anthropic Cowork Dispatch 今起分阶段关停，Browser Agent 封禁波及 AWS 控制台**：`anthropics/claude-code#114233` 累计 148+ 评论并登上 HN，多国用户实测自 12 月 5 日起 Claude Chrome/内置浏览器封禁 `amazon.*`、KDP、Seller Central 与 `console.aws.amazon.com`（提示“not allowed due to safety restrictions”）；另据帮助中心未标注日期的说明与 12 月 1 日邮件整理，Cowork Dispatch 于 12 月 7 日起分阶段弹出关停提示、12 月 14 日停止服务（[Issue #114233](https://github.com/anthropics/claude-code/issues/114233) / [Dispatch 文档](https://support.claude.com/en/articles/13947068-assign-tasks-from-anywhere-in-claude-cowork) / [退场时间线](https://www.grandlinux.com/en/blogs/claude-dispatch-retirement.html)，详见 Claude 专题页）。
  - **OpenAI Codex Cloud 与 ChatGPT Scheduled Tasks 运行观察**：`status.openai.com` 确认自 12 月 5 日 03:10 +08:00 开启的 Codex Cloud 任务启动/恢复间歇错误仍在监控（impact 为 `none`），12 月 7 日 10:58–11:01 +08:00 亦处理了一次 ChatGPT 对话错误升高（`minor`）；社区另有用户贴出经客服复核的 13 次 Scheduled Tasks 测试中 6 次零工具调用与提前标记完成的回归反馈（[OpenAI Status](https://status.openai.com/api/v2/summary.json) / [OpenAI 社区](https://community.openai.com/t/critical-chatgpt-plus-scheduled-tasks-regression-zero-tool-calls-restricted-web-access-and-premature-completion-confirmed-by-openai-support/1426446)，详见 OpenAI 专题页）；代码侧 Codex `#66091` 合并了在 TUI 实验菜单中直接查看本地与 Cloud 任务的改动（[Codex #66091](https://github.com/openai/codex/commit/06aeb39f193b75ac2d8ab94dcdb5b373d0afed0e)，详见 OpenAI 专题页）。
- **独立托管运行态的低成本替代与商业出清并行**：Anything/Skydive 的退出凸显纯托管应用与个人消费级云端 Agent 面临高算力与获客双重挤压（[TechCrunch](https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/)）；而 `qaml-ai/run`（camelRun）则以 Cloudflare Durable Objects + 按活跃时间不加价 token 的极简托管协议切入，让开发者用现有 Anthropic/OpenAI 官方 SDK 即可迁移到自带工作区持久化的第三方运行态（[GitHub `qaml-ai/run`](https://github.com/qaml-ai/run)，详见 Claude 专题页）。

## 海外厂商

### Cognition Devin（强制检查）

- **过去 24 小时官方发布渠道无新增**：已逐一检查 `cognition.ai/blog`、`devin.ai/blog`、`docs.devin.ai/release-notes/overview`、`docs.devin.ai/cli/changelog/stable`、`devin.ai/pricing` 与 `status.devin.ai`，均无 2026-12-06 11:00 后新增文章、版本发布或计费变更（`docs.devin.ai/2026` 抓取受限未返回内容，不重复昨日已报道的 12 月 4 日旧版本）。
- **外部新增生产数据（2026-12-06）**：Launchpoint 发布工程实践报告，自 2026 年 8 月接入以来已运行 10,473 次 Devin 会话、创建 2,806 个 PR 并合并 1,920 个（合并率 68.4%），平均单会话 $3.54、单合并 PR $19.31；22 个 Devin Bot 约占团队 30% 人力规模，超过半数 PR 由非工程角色通过 Slack 与 GitHub 协同发起（[Launchpoint 案例](https://www.launchpointhq.com/blog/how-launchpoint-ships-with-devin)）。

### xAI / Grok（强制检查）

- **过去 24 小时官方直接站点无新增，Grok Build（Cursor）发布重要更新**：`x.ai/news`、`grok.com/news`、`grok.com/product/bot/changelog`、`grok.com/product/build/changelog`（仍停留在 12 月 3 日 `2.0.9`）、`docs.x.ai` 与 `grok.com/pricing` 过去 24 小时无新增公告；但同一品牌体系下的 [Cursor / Grok Build 官方 Changelog](https://cursor.com/changelog) 于 12 月 7 日发布 **Multiplayer Agents Everywhere you Work**，确认“Cursor is now Grok Build”。
- **协作托管与插件生态**：`@Build` 云端 Agent 在 Slack、Teams、Linear、GitHub、Jira 默认开放多人实时跟进与控制权交接，改用团队服务账号加载权限而剥离个人敏感环境；72 小时观察池中 `cursor/plugins` PR `#1438`（12 月 6 日 `06:25 +08:00`）另新增 62 个服务端直连（`type: http`、`placement: server`、支持 OAuth DCR）的托管 MCP 插件，扩大云端 Agent 外部工具面（[cursor/plugins#1438](https://github.com/cursor/plugins/pull/1438)，详见开源专题页）。
- **服务状态监控（不重复旧历史链接）**：`status.x.ai/api/v2/summary.json` 接口返回 HTTP 403，但关联状态接口 `status.cursor.com`（元数据指向 `status.x.ai`）返回实时状态：全部 11 个组件（含 `Grok Build: Cloud Agents`、`Automations`、`Review Agents`、`Grok Bot`、`Dashboard` 等）当前均为 `operational`；最近一次故障为 12 月 5 日凌晨与午后已解决的 API 模型中断（critical）及 Tab 补全异常（major）（[SpaceXSI / Grok Build 实时状态](https://status.cursor.com/api/v2/summary.json)）。

### Google Antigravity / Cloudflare / Microsoft / 其余海外厂商

- **Google Antigravity 500 万周活与 Remote Agents 套件（观察池 24–72h + 24h 反馈）**：9to5Google 于 12 月 6 日早间报道 Varun Mohan 披露 Antigravity 周活达 500 万、AI Ultra 订阅自 10 月起翻倍以上并重置 Gemini 配额，同时总结近期 Remote Agents 套件：`/swarm`、云端终端与 Git 推送、`.agents/environment.json` 环境配置、上传 Skills、云端浏览器操作、80+ 插件、代理注入 Network Secrets 及定时自动化（[9to5Google](https://9to5google.com/2026/12/05/google-antigravity-5-million-users/)）。同时 Google 开发者论坛出现用户反馈 Antigravity 平台调用 Opus 5.5 少数短轮即耗尽 5 小时与每周一半配额的异常（[Google AI 论坛](https://discuss.ai.google.dev/t/bug-claude-opus-5-5-instantly-drained-100-of-5h-limit-and-50-of-weekly-limit-after-a-few-short-turns/210244)，详见 Claude 专题页）。
- **Cloudflare Agents SDK v0.35.0（观察池 24–72h）**：引入 `ThinkHarness`、实验性 `Code Mode`、带类型 CDP `Browser` `hostObserver`、单行 8 MB SQLite 支持以及支持多实例隔离的 `Tasks`/`Sessions`/`Streams`，强化边缘持久化 Agent 编排基础（[cloudflare/agents@0.35.0](https://github.com/cloudflare/agents/releases/tag/agents@0.35.0)）。
- **Kilo Code v7.8.44（Pre-release，观察池）**：为组织管理新增 `/reload` 热重载、禁用 BYOK/PostHog 遥测、Gateway 账单接入以及 Cloud Agent 传输层错误脱敏（`#16823`）；但其 `kilo cloud` CLI 目前仍止步于托管账号权限门控，云端 Agent 尚未对外开放（[Kilo Code v7.8.44](https://github.com/Kilo-Org/kilocode/releases/tag/v7.8.44)，详见开源专题页）。
- **其余海外重点厂商扫描结果（无新增）**：已检查 `ampcode.com/news`、`factory.com/news`、`blog.replit.com`、`changelog.langchain.com`，以及 Lindy、CrewAI、GitHub coding agent、Amazon Q / AWS Bedrock AgentCore、Manus、Genspark 检索，过去 24 小时未见面向 AaaS 的新版本或新能力发布（Replit 主要因 Anything 停服导流而被提及）。

## 中国市场（含字节跳动）

- **字节跳动：豆包工作投放与飞书/火山引擎协同变现面临现实约束**：
  - **商业化与渠道整合**：钛媒体 12 月 6 日深度报道指出，字节跳动**豆包工作** 2027 上半年广告预算据业内估算约 4 亿元（与阿里千问办公体量相当），飞书商业化团队已于今年 7 月并入火山引擎，宣称 20 亿元 ARR 主要来自原有飞书客户升舱；但受访字节一线商业化人员表示“自 8 月以来独立成单为零”（[钛媒体报道](https://www.tmtpost.com/8228425.html)）。
  - **Coze 与 TRAE 生态衔接观察**：Coze 个人版官网此前已公告将于 12 月 11 日起衔接至 TRAE 轻量版（`lite.trae.cn`），企业套餐退场按已披露时间推进（过去 24 小时 Coze 官网无新增变更）。12 月 7 日凌晨 TRAE 官方中文社区出现单次任务消耗 5585 积分的用户反馈帖（单个案，观察池）（[TRAE 社区反馈](https://forum.trae.cn/t/topic/609718)）。
- **阿里云：AgentCore 基础设施抓手与千问办公跨线阻力**：
  - 阿里云 SVP 刘伟光 12 月 4 日对科创板日报/财联社表示，AI Coding 与企业部署每个 Agent 都会自动创建云端沙盒与存储实例，有望推动 2027 年 Agent 收入追上 2026 年 MaaS 收入（[财联社/科创板日报](https://www.cls.cn/detail/2553234)）；同日 `Qoder CLI 1.1.106` 发布更新，限制 `AGENTS.md`（24/32 KiB）与 Rules（8/16 KiB）上下文容量并修复 Bash 内存泄漏与 SDK/ACP 重复加载 MCP 问题（[Qoder CLI 日志](https://changelog.qoder.com/zh/cli)）。
  - 钛媒体同时指出，阿里**千问办公** 2027 上半年预算约 4 亿元，但部分阿里云销售因单价与考核重心原因对交叉推销办公席位积极性有限（[钛媒体报道](https://www.tmtpost.com/8228425.html)）。
- **腾讯 WorkBuddy 与百度搭子（百亿级流量战下的转化瓶颈）**：钛媒体报道，腾讯 WorkBuddy 与字节/阿里共同推高明年上半年超 10 亿元 AI 办公广告预算，但官方口径的“千万级 DAU / 日均 100 万亿 Token / 前 100 强 60% 客户覆盖”与一线云销售“8 个月仅售出约 100–200 个 ¥198/月席位”形成反差；百度**百度搭子**近一月被估算投放约 1 亿元。某车企测试则显示，AI Coding 工具正促使客户评估自建替代标准化办公 Agent 采购（[钛媒体报道](https://www.tmtpost.com/8228425.html)）。
- **MiniMax / 智谱 / 月之暗面 / DeepSeek**：MiniMax 12 月 6 日伙伴日披露约 30% Agent RL 运行在 CPU 沙盒，为压降推理与环境成本自建了约八成集群、沙盒与 SSD KV 算力存储系统 `MFlashKV`，未发布对外 AaaS 平台（[MiniMax 伙伴日](https://www.tmtpost.com/8230850.html)）。智谱、月之暗面（Kimi `MoonshotAI/kha` 仍停留在 12 月 3 日 `v0.6.0`）与 DeepSeek 过去 24 小时未见新增 AaaS 托管产品动态。

## Coding Agent / Harness 的 AaaS 边界

- **`QwenLM/qwen-code v0.29.5` 核实属于可自托管开源 Harness，而非阿里云公有云 AaaS**：经核查仓库 `packages/managed-agent-server/README.md` 与 PR `#18155`，该版本引入的“Hosted Agent Sessions”隔离 Shell（Bubblewrap 只读 rootfs + 断网模式）与 Hosted Harness lease/drain 修复，服务于独立开源 Spring Boot 控制面 `managed-agent-server` 与本地/自建机器 Runtime Broker（`qwen serve --managed...`），无 DataWorks 依赖，未接入阿里云公有云托管服务，因此归入开源 Harness 邻近边界（[Qwen Code v0.29.5](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.5)，详见开源专题页）。
- **Kilo Code `v7.8.44` 跨在边界上**：既包含企业组织策略与 Cloud Agent 报错脱敏代码，但因 `kilo cloud` 仍未向外部托管用户开放，暂按未上线能力的观察池跟踪（[Kilo Code v7.8.44](https://github.com/Kilo-Org/kilocode/releases/tag/v7.8.44)）。
- **纯粹本地/CI Harness（明确排除出核心 AaaS）**：微软 `FreeHand v0.1.3` 仅在本地/CI CLI 新增 Bedrock/Azure/Foundry/Vertex 模型预设与无头 `-p` 斜杠命令（[Freehand v0.1.3](https://github.com/microsoft/FreeHand/releases/tag/v0.1.3)，详见开源专题页）；`vrknetha/symphony-forge` 为本地多 Agent Plan/Build/Review Python 编排脚本（[symphony-forge](https://github.com/vrknetha/symphony-forge)，详见 Claude / OpenAI 专题页）；`Cline Cloud` 产品页仍无日期标注且 Slack/Linear 连接器仍标“Coming soon”，过去 24 小时无新进展（[Cline Cloud](https://cline.bot/cloud)）。结合开源专题页检索，Cline `v4.1.28`、Pi `v1.8.0`、DeepSeek Harness `dsh-v0.2.3-alpha.4`、OpenCode `v2.4.5`、Aider `v0.86.2`（静默）、Continue（只读未维护）与 Roo Code（已归档）过去 24 小时均无新增托管云 AaaS 发布。

## AaaS vs MaaS / PaaS

- **AaaS 核心判定标准**：是否由服务方托管运行态生命周期、异步任务队列、持久化工作区/沙盒、权限凭据隔离、并发配额或端到端计费账本。今日案例中，Grok Build Multiplayer Cloud Agents、OpenAI Codex Cloud / `openai-java v5.0.0` subagent 与 cyber access 治理、camelRun 托管运行态、Anything/Skydive 的托管应用与云电脑执行均直接落入 AaaS。
- **MaaS 边界**：仅提供模型推理接口、Token 限额或模型路由，不含云端任务宿主环境与状态编排（例如未绑定云端托管执行器的纯 API 接入，及 Google NeurIPS `CI-Reasoner` 4B 护栏研究与 `gemini-api` CLI 桥接层）。
- **PaaS / 自托管基建边界**：仅提供底层容器/浏览器引擎、无服务器原语、自建沙盒集群或需用户自管集群的开源控制面（例如 MiniMax 自建的约 80% 集群与 `MFlashKV`、Cloudflare Browser Run Kitesurf 引擎更新、微软自托管 Azure Local `Foundry Local 1.1.0`、以及 `Qwen Code v0.29.5` 开源 `managed-agent-server`），均置入下文“邻近信号观察池”。

## 日期未确认

- **Google Antigravity Remote Agents 文档**：官方说明明确仅向个人 AI Pro / AI Ultra 账号提供 Google 托管的隔离云端环境（Workspace 与 Cloud 账号暂不支持），但文档页面未标注具体发布或最后更新日期（[Antigravity Remote Agents 文档](https://antigravity.google/docs/remote-agents/)）。
- **Anthropic Cowork Dispatch 关停帮助文档**：帮助中心标注“Updated this week”说明将分阶段关闭 Dispatch，但正文未载明具体公历启动日；12 月 7 日开始弹窗、12 月 14 日下线的时间点系由第三方整理的 12 月 1 日官方邮件交叉印证（[Dispatch 帮助文档](https://support.claude.com/en/articles/13947068-assign-tasks-from-anywhere-in-claude-cowork) / [退场时间线](https://www.grandlinux.com/en/blogs/claude-dispatch-retirement.html)，详见 Claude 专题页）。
- **Cline Cloud 产品页**：仍处于未标注上线日期的公开介绍页，支持浏览器内最多 10 路并行云端沙盒会话与桌面 `/cloud` 接力，Slack/Linear 连接器仍标“Coming soon”（[Cline Cloud](https://cline.bot/cloud)）。

## 未证实传闻

- **Claude Browser Agent 封禁无管理员覆盖通道的用户转述（1 处来源）**：`claude-code#114233` 中有用户在评论区转述 Anthropic Support 回复称 `amazon.*` 与 `console.aws.amazon.com` 的安全拦截当前不存在用户或管理员放行开关，因属单方用户转述、尚无官方公告正文背书，暂按待官方正式确认标注（[Issue #114233](https://github.com/anthropics/claude-code/issues/114233)，详见 Claude 专题页）。
- **国内 AI 办公广告预算与一线成单访谈估算（1 处深度调查媒体源）**：钛媒体报道中对字节/阿里/腾讯/百度明年上半年投入规模及受访销售成单数据的引用来自记者一线采访与业内测算，尚未见各上市公司财报或官方投放公告直接披露（[钛媒体报道](https://www.tmtpost.com/8228425.html)）。
- **TRAE 社区单任务高积分消耗反馈（1 处个案贴）**：`forum.trae.cn` 单个用户发帖反映单任务消耗 5585 积分，尚无官方复盘结论或普遍性故障通告（[TRAE 社区反馈](https://forum.trae.cn/t/topic/609718)）。

## 邻近信号观察池

- **Qwen Code v0.29.5 自托管控制面与沙盒加固（开源 Harness）**：开源 Spring Boot `managed-agent-server` 增加 Bubblewrap 只读根文件系统/断网配置与 lease/drain 修复，强化自托管部署安全，不含公有云托管服务（[Qwen Code v0.29.5](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.5)，详见开源专题页）。
- **Microsoft Freehand v0.1.3（本地/CI Harness）**：新增 Bedrock/Azure/Foundry/Vertex 模型预设与无头 `-p` 斜杠命令（[Freehand v0.1.3](https://github.com/microsoft/FreeHand/releases/tag/v0.1.3)，详见开源专题页）。
- **Symphony Forge（本地多 Agent 编排 CLI）**：将 Claude Code、Codex 与 Antigravity 串联为本地 Plan/Build/Review 循环（[symphony-forge](https://github.com/vrknetha/symphony-forge)，详见 Claude / OpenAI 专题页）。
- **MiniMax 自建基础设施披露（MaaS / 自研 Infra）**：12 月 6 日伙伴日称约 30% Agent RL 运行在 CPU 沙盒，公司自建约 80% 集群、沙盒与 `MFlashKV` 存储架构以压降成本（[MiniMax 伙伴日](https://www.tmtpost.com/8230850.html)）。
- **ChatGPT Lockdown Mode 防泄漏能力边界分析（安全治理观察）**：Jazz Security 12 月 6 日评估指出 Lockdown Mode 关闭了 Agent Mode 与 Deep Research，但未限制 Codex 网络访问、文件上传与 Memory（[Jazz Security](https://jazz.security/dlp-explained/dlp-basics/does-chatgpt-lockdown-mode-stop-company-data-leaks/)，详见 OpenAI 专题页）。
- **Google NeurIPS 2026 Sydney 科研工具链展示（生态桥接）**：公开 `Google Antigravity for Science` `/teamwork`、连接 Antigravity/Claude Code/Cursor 的 `gemini-api` CLI 及 `CI-Reasoner` 4B 护栏模型（[Google Research](https://research.google/conferences-and-events/google-at-neurips-2026-sydney/)）。
- **Cloudflare Browser Run Kitesurf（PaaS 浏览器引擎）**：12 月 4 日更新 WebMCP 事件与 Playwright `storageState` 支持，为上层 AaaS 提供底层浏览器执行原语（[Cloudflare AI Changelog](https://developers.cloudflare.com/changelog/product-group/ai/)）。
- **Microsoft Agents and Tools with Foundry Local 1.1.0（较旧背景，12-03）**：在客户自管 Azure Local Kubernetes 集群上新增 `ServiceAccount` 令牌鉴权与 mTLS 嵌入（[Microsoft Learn](https://learn.microsoft.com/en-us/azure/azure-arc/agents-tools-foundry-local/release-notes)）。

## 趋势

1. **“团队服务账号 + 即时引导人计费”取代个人凭据直通云端**：从 Grok Build Multiplayer Agents 到 Sierra 的 80 项 RBAC 管控，云端 Agent 正从“代跑个人本地环境”转向与企业身份体系解耦的共享服务账号。
2. **独立托管消费应用分化，低利润 PaaS 封装层出清加速**：Anything 与 Skydive 在 1 亿美元估值一年后相继关停，显示仅靠上层界面封装模型与云沙盒难以支撑获客与算力成本；另一端，`camelRun` 等以按秒/按活跃小时零 Token 加价的方式把云端工作区商品化。
3. **企业“买 SaaS 席位”与“用 Coding Agent 自建 + 买云沙盒”博弈加剧**：国内外大厂一边以超 10 亿元市场费用强推标准化办公 Agent 席位，一边却发现客户和开发者开始直接借助底层 Coding Agent + 云沙盒自建定制流程，收入重心正从上层席位向底层沙盒、存储与治理 API 转移。

## 来源链接

- [Multiplayer Agents Everywhere you Work | Cursor (Grok Build) Changelog](https://cursor.com/changelog)
- [SpaceXSI / Grok Build Live Service Status](https://status.cursor.com/api/v2/summary.json)
- [Vibe-coding startup Anything shuts down its AI app builder a year after reaching $100M valuation](https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/)
- [camelRun (qaml-ai/run): Open-source & hosted Cloudflare Workers agent runtime](https://github.com/qaml-ai/run)
- [Launchpoint: 1,900+ Merged PRs and 22 AI Teammates on Devin](https://www.launchpointhq.com/blog/how-launchpoint-ships-with-devin)
- [OpenAI Java SDK v5.0.0](https://github.com/openai/openai-java/releases/tag/v5.0.0)
- [OpenAI Status: ChatGPT Conversations & Codex Cloud Monitoring](https://status.openai.com/api/v2/summary.json)
- [Claude in Chrome & Built-in Browser Blocks Amazon and AWS (#114233)](https://github.com/anthropics/claude-code/issues/114233)
- [2027年，AI办公广告战才真正打响（钛媒体）](https://www.tmtpost.com/8228425.html)
- [Codex #66091: Expose local and Cloud tasks in TUI experimental menu](https://github.com/openai/codex/commit/06aeb39f193b75ac2d8ab94dcdb5b373d0afed0e)
- [ChatGPT Plus Scheduled Tasks Regression](https://community.openai.com/t/critical-chatgpt-plus-scheduled-tasks-regression-zero-tool-calls-restricted-web-access-and-premature-completion-confirmed-by-openai-support/1426446)
- [TRAE 社区单任务消耗 5585 积分反馈](https://forum.trae.cn/t/topic/609718)
- [Antigravity 平台 Opus 5.5 短轮耗尽限额报告](https://discuss.ai.google.dev/t/bug-claude-opus-5-5-instantly-drained-100-of-5h-limit-and-50-of-weekly-limit-after-a-few-short-turns/210244)
- [Kilo Code v7.8.44 (Pre-release)](https://github.com/Kilo-Org/kilocode/releases/tag/v7.8.44)
- [Qwen Code v0.29.5](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.5)
- [Microsoft Freehand v0.1.3 (Preview)](https://github.com/microsoft/FreeHand/releases/tag/v0.1.3)
- [Symphony Forge (Multi-agent Plan/Build/Review CLI)](https://github.com/vrknetha/symphony-forge)
- [MiniMax伙伴日：自建八成集群/沙盒/存储基建与 MFlashKV（钛媒体）](https://www.tmtpost.com/8230850.html)
- [ChatGPT Lockdown Mode 防泄漏边界分析](https://jazz.security/dlp-explained/dlp-basics/does-chatgpt-lockdown-mode-stop-company-data-leaks/)
- [Google at NeurIPS 2026 Sydney Showcase](https://research.google/conferences-and-events/google-at-neurips-2026-sydney/)
- [Google Antigravity 5M Weekly Users, Quota Reset & Remote Agents Toolkit](https://9to5google.com/2026/12/05/google-antigravity-5-million-users/)
- [cursor/plugins PR #1438: 62 Hosted MCP Plugins](https://github.com/cursor/plugins/pull/1438)
- [Cloudflare Agents SDK v0.35.0](https://github.com/cloudflare/agents/releases/tag/agents@0.35.0)
- [Sierra × Codex App Server Cloud Agent Case Study](https://openai.com/business/customer-stories/sierra-internal-ai-codex/)
- [阿里云刘伟光谈2027：AI Coding 规模化 Agent 收入有望追上 MaaS](https://www.cls.cn/detail/2553234)
- [Qoder CLI 1.1.106 更新日志](https://changelog.qoder.com/zh/cli)
- [Cloudflare Browser Run Kitesurf WebMCP Updates](https://developers.cloudflare.com/changelog/product-group/ai/)
- [Microsoft Agents and Tools with Foundry Local 1.1.0](https://learn.microsoft.com/en-us/azure/azure-arc/agents-tools-foundry-local/release-notes)
- [Remote Agents | Google Antigravity Docs](https://antigravity.google/docs/remote-agents/)
- [Assign tasks from anywhere in Claude Cowork (Dispatch Retirement)](https://support.claude.com/en/articles/13947068-assign-tasks-from-anywhere-in-claude-cowork)
- [Anthropic Is Retiring Claude Dispatch from December 7, 2026](https://www.grandlinux.com/en/blogs/claude-dispatch-retirement.html)
- [Cline Cloud Product Page](https://cline.bot/cloud)

## 采集状态

- 扫描时间与窗口：Asia/Shanghai `2026-12-07 11:20 +08:00`；主窗口 `2026-12-06 11:00`–`2026-12-07 11:20 +08:00`，观察窗 `2026-12-04 11:00`–`2026-12-06 11:00 +08:00`。
- 强制与全面核查：已检查 Cognition Devin 与 xAI/Grok 全量官方页面、海外与国内主流厂商及 Coding Agent/Harness 边界（严格剔除 2026-12-06 日报已覆盖的旧版背景链接，未为充数重复旧历史页）；已同步核对同日 `claude.json`、`openai.json`、`open-source.json` 并标注跨页交叉说明。
- 抓取与退避：`checkedSources` 共 60 个，失败 3 个（`docs.devin.ai/2026` 访问受限、`status.x.ai/api/v2/summary.json` 返回 HTTP 403、`anything.com/closing` 无法直连），已分别通过 `docs.devin.ai/release-notes/overview`、`status.cursor.com/api/v2/summary.json` 与 TechCrunch/Skydive 交叉补齐。
- 筛选统计：原始候选 `candidateCount = 41`，去重并校验日期/AaaS 边界后保留 32 条来源，未触发二次检索（`secondPass = false`）。

今日扫描完成，共 32 条动态，重点：xAI 旗下 Grok Build（Cursor）上线团队服务账号隔离的 Multiplayer Cloud Agents；Anything 与云端 Agent 平台 Skydive 宣布分阶段关停并引流 Replit；camelRun 推出基于 Cloudflare Workers 的低价兼容 Managed Agents 托管运行态；字节豆包工作与阿里/腾讯/百度 AI 办公在超 10 亿元广告预算下面临一线席位销售摩擦与自建替代挑战。

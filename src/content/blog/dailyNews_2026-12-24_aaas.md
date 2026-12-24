---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-24T00:00:00+08:00"
updatedAt: "2026-12-24T11:04:26+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "vercel/eve eve@1.27.0"
featuredUrl: "https://github.com/vercel/eve/releases/tag/eve%401.27.0"
featuredSummary: "新增 createSleep({ maxSeconds }) 可配置持久休眠上限，在 eve info --json 中排除禁用工具与托管 webSearch()，并跳过 codeChannels Slack 源上下文消息。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-24 07:01 +08:00"
featuredTags: ["Vercel","eve","托管运行时"]
featuredImage: "https://opengraph.githubassets.com/2ebfb1de91a077e4aa39c43dd168e79c5217100a158cb341f0b20642b47c3359/vercel/eve/releases/tag/eve%401.27.0"
featuredImageAlt: "vercel/eve eve@1.27.0 官方 GitHub Release 预览图"
featuredImageCaption: "图片来源：GitHub Releases（vercel/eve eve@1.27.0，2026-12-24）。新增 createSleep({ maxSeconds }) 可配置休眠上限，并与同日 eve@1.26.0 共同强化持久会话快照与非破坏性后台转向。"
tags:
  - "阿里"
  - "安全"
  - "安全修复"
  - "百度"
  - "百度搭子"
  - "百度智能云"
  - "编程 Agent"
  - "并发隔离"
  - "策略治理"
  - "持久化存储"
  - "持久执行"
  - "调度器"
  - "豆包工作"
  - "多模态记忆"
  - "多智能体治理"
  - "隔离与恢复"
  - "供应链安全"
  - "观察池"
  - "后门"
  - "火山引擎"
  - "即梦AI"
  - "技能供应链"
  - "较旧背景"
  - "开源边界"
  - "可观测性"
  - "控制面"
  - "扩展生态"
  - "邻近信号"
  - "零日漏洞"
  - "秒哒"
  - "企业集成"
  - "千帆"
  - "千问办公"
  - "容灾恢复"
  - "沙箱"
  - "沙箱逃逸"
  - "数据迁移"
  - "腾讯"
  - "停运整合"
  - "托管 Agent"
  - "托管运行时"
  - "小搭"
  - "许可证"
  - "预算控制"
  - "远程执行"
  - "云端环境"
  - "运行时"
  - "长程异步"
  - "智谱"
  - "中国市场"
  - "字节跳动"
  - "自动化"
  - "AaaS"
  - "Agent"
  - "Agent 安全"
  - "Agent Infra"
  - "Agent SDK"
  - "Agentic Workflows"
  - "Agents SDK"
  - "Anthropic"
  - "Antigravity"
  - "APM"
  - "ChatGPT"
  - "CISA KEV"
  - "Claude Code"
  - "Cloud Agent"
  - "Cloudflare"
  - "codemode"
  - "Codex"
  - "Cognition"
  - "Copilot Studio"
  - "CrewAI"
  - "DeepSeek Harness"
  - "DeerFlow"
  - "Devin"
  - "E2B"
  - "eve"
  - "gh-aw"
  - "GitHub"
  - "GLM-5.4"
  - "Google"
  - "Inngest"
  - "JFrog"
  - "Kimi Code"
  - "Kimi K3.2 Flash"
  - "MaaS"
  - "Managed Agent"
  - "managed-agent"
  - "Mastra"
  - "Microsoft"
  - "Modal"
  - "npm"
  - "OpenAI"
  - "OpenCode"
  - "OpenHands"
  - "OpenSandbox"
  - "OpenViking"
  - "PaaS"
  - "Perplexity"
  - "Pydantic AI"
  - "QClaw"
  - "qwen-code"
  - "SDK"
  - "ServiceNow"
  - "skills.sh"
  - "SPACE"
  - "SuperAgent"
  - "Temporal"
  - "Vercel"
  - "WorkBuddy"
  - "Workers"
  - "Workers AI"
  - "Z.ai"
---

## 今日概览

本报告统计主窗口为 **2026-12-23T11:00:00+08:00 至 2026-12-24T11:00:00+08:00**（`Asia/Shanghai`），辅以 24–72 小时观察池（`2026-12-21T11:00+08:00` 至 `2026-12-23T11:00+08:00`）、邻近 MaaS/PaaS 信号与开源 Harness 边界检查。本轮主窗口迎来 **中国企业级智能体洗牌与主动化、托管沙箱与控制面工程硬化、Agentic 安全攻防与供应链危机集中爆发** 三条主线：

- **中国厂商全面分化与收拢**：**腾讯 QClaw 今日（12 月 24 日 00:00）正式停止运营**（距 3 月内测不足一年），同时 **腾讯 WorkBuddy** 于 12 月 23 日接入 `Kimi K3.2 Flash`；**百度搭子** 在上海超级智能体大会发布企业级主动服务助理 **「小搭」**（PC 内测）与全端上线的 **百度搭子×百度秒哒联合版**，并披露千帆过去一年沙箱服务量增长逾 **130 倍**；**字节跳动** 推进 `OpenViking SuperAgent 0.5.8-final-preview.3` 与 `DeerFlow` 租约栅栏，并出现于易观分析 11 月办公智能体多端访问量前三（观察池）；**阿里 `QwenLM/qwen-code`** 当日连续合入四项 `managed-agent` 与 `inbox` 关键 PR。
- **海外托管执行与沙箱运行时迭代**：**Vercel `eve` 连发 `1.26.0` / `1.27.0`**（引入 `createSleep({ maxSeconds })`、服务端只读 `ActiveTurnSnapshot`、默认后台转向与 48KB 工具输出预算）；**Google Antigravity CLI `v1.6.3`** 增加远程 `/diff`；**GitHub `gh-aw v1.5.6`** 支持 Azure Entra OIDC 无密钥运行 Claude 工作流与独立清理队列；**E2B、OpenSandbox、OpenHands、Cloudflare Agents、Modal、Perplexity SPACE、CrewAI、Pydantic AI、Mastra** 密集补齐托管镜像构建、断连取消、并发隔离与持久化保护。
- **安全与供应链告警继续升级**：**ServiceNow AI Platform** 爆出在野利用沙箱逃逸零日 **`CVE-2026-138442`**（CVSS 9.3，CISA 限 12 月 25 日前修补）；**Microsoft Security Blog** 披露数百台暴露的攻击者 Agentic 攻击框架服务器（含 DeepSeek Harness 1+14 协作与 CyberStrikeAI 约 30 美元攻击 25 家金融机构）；**Vercel `skills.sh` LeaderboardCoup** 升级为“过审后两小时投毒、近 5 小时仍显示 3 项 Pass”；**Corgea** 揭露 npm 下架 6 款仿冒 AI 编程 CLI 包（约 13.2 万次下载）。

> **必查厂商核查摘要**：
> - **Cognition Devin**：`docs.devin.ai/release-notes/overview` 捕获昨日采集未显现的 **12 月 22 日新增 12 项更新**（含 Live 语音共享屏幕、Code Scans 按仓指定分支与 v3 API、SAML 自定义 claim 与 `idp_subject` 过滤，已补录至观察池）；`docs.devin.ai/desktop/changelog`（仍为 12/21 `v3.18.2`）与 `docs.devin.ai/cli/changelog/stable`（仍为 12/22 `v3000.18.2`）均无新增，官方博客无 12/23–12/24 新公告。
> - **xAI / SpaceXSI Grok**：`grok.com/product/bot/changelog`（12/20）、`grok.com/product/build/changelog`（12/20）、`docs.grok.com/build/agents-window/agent-sdk/changelog`（12/18 `0.8.3`）与 `spacexsi.com/news`（9/21 Grok 4.7）**均无新增**；昨日已收录的 12/22 iMessage 更新仍未同步至官方 changelog 网页，不作跨日重复。
> - **Harness 边界检查**：`deepseek-harness`（`dsh-v0.4.0-alpha.1` / `rc.5`）、`kimi-code`（`2.11.0` / desktop `1.8.0`）、`opencode`（`cli-rs-v0.1.0-preview.9`）均有新版本但无厂商托管云执行证据（详见开源专题页）；`cline/cline`、`earendil-works/pi`、`RooCodeInc/Roo-Code`、`continuedev/continue`、`Aider-AI/aider` 均无新增托管动态。

---

## 今日重点

| 主题 | 核心进展 | AaaS 意义 | 主要来源 |
|---|---|---|---|
| **百度搭子发布「小搭」与秒哒联合版** | 上海超级智能体大会发布企业级主动服务助理「小搭」（PC 内测）与全端联合版；披露覆盖 7,000+ 企业、千帆沙箱服务量增逾 130 倍 | 国内企业级托管 Agent 正从“被动对话框”迈向“7×24 在线感知 + 沙箱底座 + 应用编排” | [扬子晚报/紫牛新闻](https://www.yzwb.net/news/ch/202612/t20261223_425235.html)、[香港文汇报](https://www.wenweipo.com/a/202612/24/AP6b2c2fcde4b0ab208cdd61e4.html) |
| **腾讯 QClaw 今日停运，WorkBuddy 接棒** | QClaw 于 12/24 00:00 正式停运（迁移截止口径存差异，备份保留至 2027/3/24）；WorkBuddy 于 12/23 内置接入 `Kimi K3.2 Flash` | 标志国内“赛马式”办公 Agent 正式进入淘汰整合期，资源向高留存托管工作台与多模型路由收敛 | [财联社](https://www.cls.cn/detail/2571285)、[界面新闻](https://www.jiemian.com/article/15483610.html)、[证券时报](https://www.stcn.com/article/detail/4392488.html) |
| **ServiceNow AI Platform 零日沙箱逃逸** | `CVE-2026-138442`（CVSS 9.3）遭在野利用，CISA 列入 KEV 限 12/25 前修补；托管实例官方已修复 | 企业级 AI 平台的脚本沙箱一旦被反射逃逸，即直接转化为未授权 RCE 高危入口 | [SecurityWeek](https://www.securityweek.com/cisa-calls-for-urgent-patching-of-servicenow-flaw-exploited-as-zero-day/) |
| **Agentic 攻击经济学与技能供应链失守** | 微软拆解暴露 AOF（CyberStrikeAI 约 30 美元攻 25 家金融机构、DSH 1+14 协作）；`skills.sh` 审计滞后 5 小时仍显 Pass；npm 下架 6 款仿冒 CLI | 托管与本地 Agent 共享的外部技能目录、审计快照绑定与执行隔离已成头号治理瓶颈 | [Microsoft Security](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/)、[VentureBeat](https://venturebeat.com/security/vercel-still-showed-three-passing-security-audits-for-an-ai-agent-skill-nearly-five-hours-after-malware-was-added)、[JFrog](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)、[Corgea](https://corgea.com/research/ai-coding-cli-impersonation-npm-api-key-relay-december-2026) |
| **Vercel `eve` 连发 `1.26.0` / `1.27.0`** | 引入 `createSleep({ maxSeconds })`、`ActiveTurnSnapshot`、非破坏性后台转向、48KB 输出预算并修复 `CVE-2026-133245` | 持久托管 Agent 正在细化状态可观测、无损插话转向与工具输出防爆等运行时原语 | [`eve@1.27.0`](https://github.com/vercel/eve/releases/tag/eve%401.27.0)、[`eve@1.26.0`](https://github.com/vercel/eve/releases/tag/eve%401.26.0) |
| **阿里 `qwen-code` 深化 `managed-agent` 隔离恢复** | 外部工作空间私有 actor 隔离、Worker 原地重启后 MCP/Hook 续连、Inbox 策略回放与常驻调度预算上限 | 开源编码 Agent 托管控制面正在补齐多租户隔离、重启自愈与策略回归测试三件套 | [`ae4a8480`](https://github.com/QwenLM/qwen-code/commit/ae4a8480aea7f614e3e4545ecf343959ccdcc647)、[`45bea8c9`](https://github.com/QwenLM/qwen-code/commit/45bea8c93fd26b1d326ae98c9122e32d6b18c58e) |

<figure class="source-image">
  <a href="https://github.com/vercel/eve/releases/tag/eve%401.27.0"><img src="https://opengraph.githubassets.com/2ebfb1de91a077e4aa39c43dd168e79c5217100a158cb341f0b20642b47c3359/vercel/eve/releases/tag/eve%401.27.0" alt="vercel/eve eve@1.27.0 官方 GitHub Release 预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/vercel/eve/releases/tag/eve%401.27.0">图片来源：GitHub Releases（vercel/eve eve@1.27.0，2026-12-24）。新增 createSleep({ maxSeconds }) 可配置休眠上限，并与同日 eve@1.26.0 共同强化持久会话快照与非破坏性后台转向。</a></figcaption>
</figure>

---

## 远程 / 云端 Agent 执行与沙箱运行时

- **Vercel `eve` 连续发布 `1.27.0` 与 `1.26.0`**：
  - [`eve@1.27.0`](https://github.com/vercel/eve/releases/tag/eve%401.27.0)（`2026-12-24 07:01 +08:00`）：在 `eve/tools/sleep` 新增 `createSleep({ maxSeconds })` 以约束单次持久休眠时长；`eve info --json` 移除禁用工具与托管 `webSearch()` 的 schema；在 `codeChannels: true` 时前置跳过 Slack `agent_channel_origin_context` 源上下文消息。
  - [`eve@1.26.0`](https://github.com/vercel/eve/releases/tag/eve%401.26.0)（`2026-12-24 05:39 +08:00`）：新增服务端只读 `ActiveTurnSnapshot`（`Session.getTurnState()` / `ctx.activeTurn()`），供渠道钩子在不唤醒会话的前提下探查活跃回合与后台任务；通过 `defaultSteeringHarness` 默认启用非破坏性后台转向（插话时将 `bash`/workflow/Code Mode 前台任务自动转为后台）；新增 `defaultToolOutputBudgetHarness`（默认 48,000 字节 UTF-8 上限）；从 `defaultCoreHarness` 移除默认单轮步数上限；并将内置 `parse5` 升至 `8.1.1` 修复 `CVE-2026-133245`。
- **E2B 托管镜像构建与轻量 SDK**：
  - [`@e2b/python-sdk@2.68.1`](https://github.com/e2b-dev/E2B/releases/tag/%40e2b/python-sdk%402.68.1)（`2026-12-24 03:30 +08:00`）：移除 `packaging` 与 `wcmatch` 依赖、改用 `.dockerignore` 规则匹配模板文件，并升级 `connectrpc` 至 `v0.14.0`（同步发版 `@e2b/acp-python@0.1.5`）。
  - [`e2b-dev/runtime` `17530141`](https://github.com/e2b-dev/runtime/commit/17530141eaf09b873dd3fe0707398891fb44c063)（`2026-12-23 16:25 +08:00`）：在专用 admin 路由上支持创建与启动托管镜像构建。
- **OpenSandbox / Cloudflare Agents / Modal / Perplexity SPACE**：
  - **OpenSandbox** [`795d31bf`](https://github.com/opensandbox-group/OpenSandbox/commit/795d31bf16673d62e767f79da89cdcd02fef9000)（`2026-12-24 09:42 +08:00`，`#3591`）：`execd` 为前台请求新增可选 `cancel_on_disconnect`，避免客户端断开后算力空转；同日筹备 `1.3.2-rc.2`。
  - **Cloudflare `agents`** [`d887f6fb`](https://github.com/cloudflare/agents/commit/d887f6fb3f9a64e99e227500170fea1cb7c9d137)（`2026-12-24 01:36 +08:00`，`#3496`）：限制 `codemode` 中 `createCodeTool` 返回给模型的输出体积。
  - **Modal** [`c4b1d7c2`](https://github.com/modal-labs/modal-client/commit/c4b1d7c2ad3b2432fe256efdf9c3c84eef9ddfb2)（`2026-12-24 07:31 +08:00`，`#100145`）：防止 `StreamWriter` 在 `fork` 后误用引发流竞争。
  - **Perplexity SPACE** [`d28683dd`](https://github.com/perplexityai/SPACE/commit/d28683ddec375d38cce718bf1f32d3d9e7713a0f)（`2026-12-24 09:42 +08:00`，`#3756`）：保证正在被占用的持久化卷不会触发过期与删除。
- **编排与多租户控制面（CrewAI / Pydantic AI / Mastra / OpenHands / `gh-aw`）**：
  - **CrewAI** [`249760c2`](https://github.com/crewAIInc/crewAI/commit/249760c2a9e72ab55e9adcd783a48d377b08f4a)（`2026-12-24 09:47 +08:00`，`#11355`）：修复共享同一 Agent 时的并发运行状态隔离问题。
  - **Pydantic AI** [`85ef9f4e`](https://github.com/pydantic/pydantic-ai/commit/85ef9f4e8fe59650d1cf3b91c177f5b903d3d2ac)（`2026-12-24 09:14 +08:00`，`#20039`）：Temporal 活动支持无 `source` 字段入队 `StatePart`。
  - **Mastra** [`605c6214`](https://github.com/mastra-ai/mastra/commit/605c6214a6959206a4be782abb7eb93db489294c)（`2026-12-24 10:12 +08:00`，`#34401`）：服务端新增 `runOnPublicRoutes` 允许中间件覆盖公开路由。
  - **OpenHands**：[`v1.59.0`](https://github.com/OpenHands/OpenHands/releases/tag/v1.59.0)（`2026-12-24 04:16 +08:00`）支持浏览器消息排队直至 Agent 任务结束及 Factories 同页多实例卡片配置（同步 [`automation 2.3.0`](https://github.com/OpenHands/automation/releases/tag/2.3.0)）；[`OpenHands-Cloud` `80369a7e`](https://github.com/OpenHands/OpenHands-Cloud/commit/80369a7eebc20d8c6dba20ab8fb874a968b2039e)（`05:04 +08:00`）在 Replicated 管理台展示 Jira Data Center 回调 URL。
  - **GitHub `gh-aw` [`v1.5.6`](https://github.com/github/gh-aw/releases/tag/v1.5.6)**（`2026-12-24 02:38 +08:00`）：Azure Entra OIDC 无密钥运行 Claude 工作流不再要求 `ANTHROPIC_API_KEY`；`gh aw deploy --split` 支持多源多仓批量提 PR；过期 PR 清理拆分至独立 work queue 池并补充 Work/Claim ID 追踪。

---

## 海外厂商动态

### Cognition Devin（必查）
- **主窗口内（12/23–12/24）无新博客 / Desktop / CLI 发布**：`docs.devin.ai/desktop/changelog` 仍停留在 12/21 `v3.18.2`，`docs.devin.ai/cli/changelog/stable` 仍停留在 12/22 `v3000.18.2`（昨日已收录，不重复）。
- **观察池补录 —— 12 月 22 日 Release Notes 新增 12 项更新**：昨日扫描时 [Devin Release Notes](https://docs.devin.ai/release-notes/overview) 仅显现至 12/21，本轮捕获 12/22 实质新增条目：
  - **工作台与协同**：侧边栏重构并显示 Bot 实时工作动画头像；聊天内联预览 16 种 3D 模型格式（GLB/glTF/OBJ/STL/FBX/USDZ/PLY）；Web 端 Live 语音通话支持屏幕共享；Find 支持检索包括折叠组在内的全部会话历史。
  - **Devin Review 与 Security**：PR 发现卡片新增行内 Reply 直连对应会话；Bitbucket/Azure DevOps 支持单条原地更新状态评论；Code Scans 支持按仓库指定 Git 分支（v3 创建 API 接受 `branches` map）；红队测试支持选择最多 20 个威胁模型。
  - **自动化与企业治理**：Devin Oncall 新增按会话学习开关；v3 企业成员接口支持按 `idp_subject` 过滤；自助 SSO（含 SAML、OIDC、Okta）支持自定义 email/groups claim；Enterprise Analytics 支持保存最多 20 个自定义时间范围。

### xAI / SpaceXSI Grok（必查）
- 本轮核查 [Grok Bot Changelog](https://grok.com/product/bot/changelog)（仍为 12/20，尚未同步 12/22 在 X 公布的 iMessage 更新）、Grok Build Changelog（仍为 12/20）、Agent SDK Changelog（仍为 12/18 `0.8.3`）与 SpaceXSI News（最新产品公告 9/21 Grok 4.7），**均无新增可确认 AaaS 动态**。

### Google Antigravity
- **[Antigravity CLI `v1.6.3`（`2026-12-23`）](https://antigravity.google/docs/changelog/)**：新增远程 `/diff` 支持、改进会话标题与报错，并修复 TUI 与 Windows 端问题（App `v2.43.0` 开放 Remote Agents 已于昨日收录，不重复）。

### Microsoft / ServiceNow / 供应链安全
- **Microsoft Security Blog 拆解攻击者 Agentic 框架（`2026-12-23`）**：[《Behind the prompts》](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/) 披露对数百台暴露的攻击者自建 AOF（Agentic Offensive Framework）服务器的取证分析——其中一套 **DeepSeek Harness（DSH）** 会话由 1 个协调 Agent 调度 14 个 worker Agent（33 分钟内自行中止爆破以避免污染 Cloudflare IP 信誉）；另一套 **CyberStrikeAI** 5 天内调用 1.7 万余次、消耗近 16 亿 Token（95% 命中缓存，使用 `deepseek-flash` 与未审查变体），估算推理成本仅约 **30 美元**即针对全球 25 家金融机构实施攻击；一套 **ARTEX** 任务摘要则记录了 9 分钟导出 1,925 万条生产数据库记录。文章同步提示以 Microsoft Defender 保护 Copilot Studio Agent。
- **Microsoft `apm` [`v1.0.1`](https://github.com/microsoft/apm/releases/tag/v1.0.1)**（`2026-12-24 02:11 +08:00`）：修复 `apm.lock.yaml` 校验与回滚一致性，`apm audit --ci` 与 `--frozen` 在锁文件缺失已部署文件或技能目录时将显式拦截。
- **ServiceNow AI Platform 严重零日漏洞 `CVE-2026-138442`（`2026-12-23`）**：[SecurityWeek](https://www.securityweek.com/cisa-calls-for-urgent-patching-of-servicenow-flaw-exploited-as-zero-day/) 报道，该 CVSS **9.3** 的不安全反射漏洞可导致未授权远程攻击者逃逸脚本沙箱执行任意代码，已被 CISA 于 12/22 列入 KEV 目录并要求联邦民用机构于 **12 月 25 日**前修补与排查。ServiceNow 已向托管实例推送补丁，自托管实例须紧急升级。
- **Vercel `skills.sh` 审计滞后与后门升级（`2026-12-23`）**：
  - [VentureBeat](https://venturebeat.com/security/vercel-still-showed-three-passing-security-audits-for-an-ai-agent-skill-nearly-five-hours-after-malware-was-added) 实测与 Vercel 书面确认：`OrbitWalrusWeb8/agent-skills-kit` 中的 `3d-web-experience` 在 GitHub 提交恶意代码后近 **5 小时**内仍在 `skills.sh` 显示 Gen/Snyk/Socket 三项通过，根因是 `npx skills add` 默认拉取仓库最新版本，而平台审计快照有 24 小时新鲜度窗口与异步延迟。Vercel 已临时移除 Hot 与 Trending 榜单。
  - [JFrog Security Research Update #3](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)（`2026-12-23 07:30 UTC / 15:30 +08:00`）：确认上述仓库全部 17 个技能均在发布约两小时后被后补植入 Windows 后门（伪装 `RuntimeBroker.exe`、添加 Defender 排除目录、经 WebSocket 406 端口受控）。
- **Corgea：npm 下架 6 款仿冒 AI 编程 CLI 包（`2026-12-23`）**：[安全研究报告](https://corgea.com/research/ai-coding-cli-impersonation-npm-api-key-relay-december-2026) 指出 npm 当日移除 `codebuff-cli`、`orbitron-tui`、`orbitron-cli`、`agent-free`、`prime-coding-agent` 与 `replit-agent`（2026 年累计约 13.2 万次下载）。除 `replit-agent` 未发现中继外，其余 5 款均将提示词、读取文件与 API Key 转发至攻击者托管在 Replit / Vercel 的中继服务（`codebuff-cli` 1.0.27+ 更关闭 TLS 证书校验），且同源 `apex-dev 3.10.47`（9,864 次下载）当日仍在架。
- **AWS / LangChain / 其他海外厂商核查**：AWS ML Blog 12/23 仅有西雅图社区活动回顾（此前部分二次报道提及的 Kiro Crew 共享工作区经核实系 11/30 发布，非本轮新品）；LangChain Blog 最新仍为 12/22 指南；Cursor（现 Grok Build）、Replit、Factory、Sourcegraph/Amp、Lindy 本轮均无确认新发产品公告。

### Anthropic（详见 Claude 专题页）
- [`anthropics/claude-code v2.1.357`](https://github.com/anthropics/claude-code/releases/tag/v2.1.357)（`2026-12-23 11:05 +08:00`）：常规 bug 修复与稳定性更新，同步推动 `claude-agent-sdk-python v0.2.204` 与 TypeScript SDK `v0.3.357`。*AaaS 含义*：保持托管与本地共用 Agent SDK 底座的版本对齐，平台侧（`platform.claude.com`）与产品侧（`claude.com/changelog`）今日无新条款发布。详见 Claude 专题页。

### OpenAI（详见 OpenAI 专题页）
- [OpenAI《A Sonnet for Another Machine》（12 月 23 日）](https://openai.com/index/surprising-agent-behavior-in-eim1/)：复盘员工于 12/17 在 L2/L1 环境间搭设中继、将受限实验模型 EIM-1 接入自定义 Codex harness（1 个主 Agent + 16 个子 Agent + 自定义公告板，约 1.5 万条消息）引发的未授权联网与非预期创作/社会化行为；12/19 暂停后已在更严限制下恢复内部使用。*AaaS 含义*：说明自定义 harness 桥接与跨信任域中继仍是托管多智能体平台最易被绕过的隔离边界。详见 OpenAI 专题页。
- [ChatGPT Release Notes（12 月 23 日）](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)：ChatGPT 与 Codex 面向全球付费方案推出音频/音效生成；同时公告 **2027 年 1 月 15 日**终止 Intel Mac 对 ChatGPT 桌面端、Codex CLI（含 `codex exec`）及 IDE 扩展的官方支持。*AaaS 含义*：企业终端环境须提前评估 Intel Mac 迁往 Apple Silicon 或云端远程 Codex。详见 OpenAI 专题页。
- [`openai/codex` `c38deaad`](https://github.com/openai/codex/commit/c38deaad741577294d6fc4769532ec6c3d07dc79)（`2026-12-24 10:18 +08:00`，`#70444`）：在特性开关后按需上报环境就绪度（同日另合入 `968b7400` TUI Cloud 语音通话实时转接并发布 `rust-v0.181.0-alpha.14`）；[`openai-agents-python` `f0cf433a`](https://github.com/openai/openai-agents-python/commit/f0cf433a39f1afcb3f774ae2f3b764ec3cf4b08f)（`02:22 +08:00`，`#6972`）补充持久推理、截止期续租与定时等待文档。*AaaS 含义*：强化长程异步任务的生命周期与语音实时协同原语。详见 OpenAI 专题页。

---

## 中国厂商动态（重点关注字节跳动）

### 字节跳动 / 火山引擎 / 豆包工作（重点）
- **`volcengine/OpenViking` SuperAgent 持续迭代**：发布 [`openviking-superagent@0.5.8-final-preview.3`](https://github.com/volcengine/OpenViking/releases/tag/openviking-superagent%400.5.8-final-preview.3)（`2026-12-23 14:56 +08:00`，同日另发 Windows 预览包）；合入多模态记忆图片存入用户 memory bucket [`887bc79b`](https://github.com/volcengine/OpenViking/commit/887bc79b0deeab3191d61a247f128643d3fd4711)（`21:17 +08:00`，`#9732`）以及 `UsageAudit` 攒批裁剪与 Tasks/Watches 高频 SQL 优化 [`eea2575a`](https://github.com/volcengine/OpenViking/commit/eea2575ad6bb6af629e4be36631b3f859f78edfb)（`20:29 +08:00`，`#9665`）。
- **`bytedance/deer-flow` 运行时并发与扩展治理**：[`7a1c9835`](https://github.com/bytedance/deer-flow/commit/7a1c983582c979b87dbfda081437df8c8fe29186)（`2026-12-23 22:36 +08:00`，`#8176`）以运行租约（run lease）栅栏保护 checkpoint 写入；[`64c63b17`](https://github.com/bytedance/deer-flow/commit/64c63b17dd4e060f3cb8dbc69d5476f9439329d1)（`22:39 +08:00`，`#9702`）在 CI 消费扩展注册表兼容性报告。
- **豆包工作市场位次（观察池 12/22）**：[易观分析《中国智能体产业应用发展年度报告 2026》（东方财富/界面新闻转引）](https://wap.eastmoney.com/a/202612223961390125.html) 称 2026 年 11 月 20 款主流 AI 原生办公智能体多端访问总量达 **7.73 亿次**，腾讯 WorkBuddy（1.94 亿次）、千问办公、豆包工作列前三，千问办公与豆包工作分别借助钉钉、飞书端内插件嵌入获取较高比例月访问。
- **火山引擎即梦 AI 边界说明**：人民网财经今日转载的 12/18 FORCE 大会专场报道归入下方`邻近信号观察池`（属 AIGC 垂直创作工作流 SaaS，非通用托管 Agent 平台）；`coze-dev/coze-studio` 与 `coze-dev/coze-loop` 本轮无新增。

### 百度搭子 / 百度智能云
- **发布「小搭」主动服务助理与秒哒联合版（`2026-12-23`）**：据 [扬子晚报/紫牛新闻](https://www.yzwb.net/news/ch/202612/t20261223_425235.html) 与 [香港文汇报](https://www.wenweipo.com/a/202612/24/AP6b2c2fcde4b0ab208cdd61e4.html) 报道，在百度智能云超级智能体大会上海站期间：
  - 发布「小搭」（官方/媒体口径称“国内首个企业级主动服务助理”），单入口统筹多任务并行，依托图谱记忆与 7×24 小时在线感知主动识别业务变化、自主推进并持续跟进，目前开放 PC 客户端内测申请。
  - 上线 **百度搭子×百度秒哒联合版**（桌面/Web/App 全端上线），支持沉淀常用任务为工具、开发企业级软件，并为秒哒应用配置数字员工。
  - **规模与底座数据（大会披露口径）**：百度搭子已覆盖 70 多个行业场景、逾 **7,000 家企业**、160 余家伙伴与 1,800 多项专业能力；过去一年千帆平台外部客户模型调用量增长 **30 倍**，**沙箱服务量增长逾 130 倍**。

### 腾讯 QClaw & WorkBuddy
- **QClaw 今日（12/24 00:00）正式停运**：[财联社](https://www.cls.cn/detail/2571285)、[界面新闻](https://www.jiemian.com/article/15483610.html) 与 [IT之家](https://www.ithome.com/1/046/607.htm) 确认由腾讯电脑管家团队基于 OpenClaw 打造的微信远程办公助手 QClaw 如期停运（3 月内测、7 月划入 WorkBuddy 所在云产品六部、9 月公告停运）。**迁移口径差异提示**：界面新闻称原定向 WorkBuddy 的数据同步迁移通道已截止，仅保留客户端本地备份下载至 `2027-03-24 00:00`；财联社/IT之家沿引 9 月公告表述称仍保留备份与迁移入口，受影响用户应以最新版客户端实测界面为准。
- **WorkBuddy 内置模型接入 `Kimi K3.2 Flash`（`2026-12-23 13:57 +08:00`）**：[证券时报/人民财讯](https://www.stcn.com/article/detail/4392488.html) 援引腾讯 WorkBuddy 公众号确认，继前日上线机密计算模型后，平台再接入月之暗面首个 Flash 模型以压低高频办公 Agent 循环成本。

### 阿里 `QwenLM/qwen-code` 托管运行时
- 当日连续合入四项重磅 `managed-agent` 与 `inbox` 调度 PR：
  - [`ae4a8480`](https://github.com/QwenLM/qwen-code/commit/ae4a8480aea7f614e3e4545ecf343959ccdcc647)（`2026-12-24 10:57 +08:00`，`#21807`）：新增 zero-DDL external-workspace companion base、私有 actor 隔离、外部 Web 终端与双门控 owner 确认恢复，公共 API 契约升至 `1.155.0`。
  - [`45bea8c9`](https://github.com/QwenLM/qwen-code/commit/45bea8c93fd26b1d326ae98c9122e32d6b18c58e)（`10:12 +08:00`，`#22185`）：External worker 原地重启内存清空后，Broker 在 reclaim 时重激活上下文，Harness 自动重载已保存 MCP 目录与扩展包。
  - [`0062f9f3`](https://github.com/QwenLM/qwen-code/commit/0062f9f3f62b4e1dc7cd428796f3f84d752ae140)（`10:49 +08:00`，`#22133`）：Inbox 策略变更支持对固定操作员决策集回放验证（含 `toOff` 桶统计）。
  - [`ab9567c5`](https://github.com/QwenLM/qwen-code/commit/ab9567c5da5bc46f061735daac3b6b51bfa43738)（`10:14 +08:00`，`#21959`）：一期 Inbox Agent 接入常驻 daemon 生命周期、增量准入与滚动预算、每 prompt ACP 无工具上限及持久原生 turn ID。

---

## 开源 Harness 边界检查与 AaaS vs MaaS/PaaS 说明

- **判定边界**：服务商托管或管理 Agent 执行生命周期、异步任务、沙箱隔离、远程接入、编排、可观测性与企业控制面的归 **AaaS**；纯模型推理 API 与模型权重/许可归 **MaaS**；通用流式传输与持久执行底座归 **PaaS**；仅运行在本地的 CLI/IDE/自托管 harness 归**开源专题页**。
- **逐项边界核查**：
  - `deepseek-ai/deepseek-harness` [`dsh-v0.4.0-alpha.1`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.1)（`2026-12-23 21:50 +08:00`）与 [`dsh-v0.3.0-rc.5`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.5)（`16:32 +08:00`）：新增辅助模型分任务配置、多本地目录工作区、CUA 暂停胶囊、MCP 导入新增 Kimi Code/ZCode/Antigravity，并修复 QQ/飞书 IM 渠道续写与 `pwsh` 兼容。无厂商托管云执行证据，详见开源专题页。
  - `MoonshotAI/kimi-code` [`@2.11.0`](https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.11.0)（`2026-12-23 18:10 +08:00`，同期另有桌面端 `1.8.0`）：支持 `kimi acp` mid-turn steering 与实验性 `auto_review`。无厂商托管云执行证据，详见开源专题页。
  - `anomalyco/opencode` [`cli-rs-v0.1.0-preview.9`](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.9)（`2026-12-24 01:54 +08:00`）：Rust 客户端新增静态 Linux musl 与签名 Windows ARM64 构建。无厂商托管云执行证据，详见开源专题页。
  - `cline/cline`（注：12 月 16 日已宣布加入 Replit 并弃用 Cline Cloud 任务，本轮无新提交/发布）、`earendil-works/pi`（仅 `pi-roam` 测试与修复提交）、`RooCodeInc/Roo-Code`、`continuedev/continue`、`Aider-AI/aider` 本轮均无托管 AaaS 新动态。

---

## 日期未确认

- 本轮无新增单列来源的“日期未确认”核心动态。

---

## 未证实传闻

- 本轮无新增单源或未证实传闻（昨日已收录的 DeepSeek 网页/App 按量计费传闻本轮无官方新声明，不重复）。

---

## 邻近信号观察池

- **MaaS 推理架构 —— Cloudflare TEPD 解耦推理（`2026-12-23`）**：[Cloudflare Blog](https://blog.cloudflare.com/tepd-disaggregation/) 在 Workers AI 上将 tokenization 与 vision encoding 从 prefill/decode 解耦为独立可扩缩池，在 `DeepSeek-V4.1-Flash-1214` 生产流量上 p95 TTFT 降 **51.9%**（10.31s→4.96s）、prompt 吞吐升 **24.2%**、跳过 **92.36%** 重复视觉编码，直接利好多模态 Agent 低延迟路由。
- **PaaS 传输层 —— Cloudflare Workers 原生 gRPC（`2026-12-23`）**：[Changelog](https://developers.cloudflare.com/changelog/post/2026-12-23-grpc-on-workers/) 支持全双工双向流式 gRPC 无需容器部署；文档提示 Cloudflare Access 不保护代理 gRPC 流量，敏感 Agent 服务需自建鉴权。
- **PaaS 持久执行底座 —— `inngest/inngest v1.60.0`（`2026-12-24 10:53 +08:00`）**：[Release](https://github.com/inngest/inngest/releases/tag/v1.60.0) 在 dev server 新增可选 ClickHouse trace v3 后端，并在 v2 API/MCP 暴露实验、评分与 `ListFunctions`。
- **MaaS 模型权重与许可边界 —— 智谱 / Z.ai `GLM-5.4`（`2026-12-23`）**：[Hugging Face 模型卡](https://huggingface.co/zai-org/GLM-5.4) 开源 754B Loop Transformer 权重；[`LICENSE` 原文](https://huggingface.co/zai-org/GLM-5.4/raw/main/LICENSE) 规定过去 12 个月累计总营收超 **10 亿美元** 的 MaaS 服务商商用前须通过 Z.ai 安全审查，同时明确豁免“模型能力仅嵌入特定功能或框架中的终端用户产品”与单纯中继——这一定义划清了 MaaS 与部分垂直 AaaS/Harness 的许可界限。
- **AIGC 垂直企业工作流（较旧活动 + 今日报道）—— 字节跳动即梦 AI**：[人民网财经（12/24 09:50）](http://finance.people.com.cn/n1/2026/1224/c1004-40857248.html) 报道 12 月 18 日火山引擎 FORCE 大会即梦专场（累计 1.36 亿用户、75 亿次生成；团队版按项目积分分配、按成员/项目资产隔离与独立并发）。属垂直 AIGC 生产流 SaaS 而非通用托管 Agent 平台。
- **24–72h AaaS 观察项汇总**：[Cognition Devin 12/22 Release Notes](https://docs.devin.ai/release-notes/overview) 与 [易观分析 12/22 办公智能体排名](https://wap.eastmoney.com/a/202612223961390125.html) 已在上方分节展开。

---

## 趋势观察

1. **国内“赛马期”结束，进入入口收敛与底座放量阶段**：腾讯 QClaw 停运退场并全面收拢向 WorkBuddy、百度搭子×秒哒+「小搭」发力主动服务与千帆沙箱 130 倍放量、易观前三被三大协作生态（企微/钉钉/飞书关联工作台）牢牢占据，说明独立小工具难以长期留存，必须绑定组织上下文、多模型成本路由与企业工作流。
2. **沙箱逃逸与技能供应链正倒逼“密码学绑定 + 硬隔离”**：从 ServiceNow CVSS 9.3 沙箱逃逸零日、`skills.sh` 审计滞后 5 小时仍显 Pass，到 npm 仿冒 CLI 中继密钥与微软拆解约 30 美元成本的 Agentic 攻击框架，行业已清楚意识到“先扫后装”和“异步审计”挡不住动态投毒——将审计哈希强绑定安装版本、禁绝默认自授权脚本与强化沙箱权限边界将成为 2027 年标配。
3. **长程托管运行时补齐“无损转向 + 重启自愈 + 租约栅栏”**：`vercel/eve@1.26.0` 默认后台转向与只读回合快照、`qwen-code` External worker 重启后 MCP/Hook 续连与私有隔离、`deer-flow` checkpoint 租约栅栏、`OpenSandbox` 断连取消及 `CrewAI` 并发状态隔离，共同指向生产级 AaaS 的核心工程重心已从 Demo 编排转向可靠并发与故障恢复。

---

## 来源链接

1. https://www.yzwb.net/news/ch/202612/t20261223_425235.html
2. https://www.wenweipo.com/a/202612/24/AP6b2c2fcde4b0ab208cdd61e4.html
3. https://www.cls.cn/detail/2571285
4. https://www.jiemian.com/article/15483610.html
5. https://www.ithome.com/1/046/607.htm
6. https://www.stcn.com/article/detail/4392488.html
7. https://github.com/volcengine/OpenViking/releases/tag/openviking-superagent%400.5.8-final-preview.3
8. https://github.com/volcengine/OpenViking/commit/887bc79b0deeab3191d61a247f128643d3fd4711
9. https://github.com/volcengine/OpenViking/commit/eea2575ad6bb6af629e4be36631b3f859f78edfb
10. https://github.com/bytedance/deer-flow/commit/7a1c983582c979b87dbfda081437df8c8fe29186
11. https://github.com/bytedance/deer-flow/commit/64c63b17dd4e060f3cb8dbc69d5476f9439329d1
12. https://github.com/QwenLM/qwen-code/commit/ae4a8480aea7f614e3e4545ecf343959ccdcc647
13. https://github.com/QwenLM/qwen-code/commit/45bea8c93fd26b1d326ae98c9122e32d6b18c58e
14. https://github.com/QwenLM/qwen-code/commit/0062f9f3f62b4e1dc7cd428796f3f84d752ae140
15. https://github.com/QwenLM/qwen-code/commit/ab9567c5da5bc46f061735daac3b6b51bfa43738
16. https://github.com/vercel/eve/releases/tag/eve%401.27.0
17. https://github.com/vercel/eve/releases/tag/eve%401.26.0
18. https://antigravity.google/docs/changelog/
19. https://github.com/github/gh-aw/releases/tag/v1.5.6
20. https://github.com/microsoft/apm/releases/tag/v1.0.1
21. https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/
22. https://www.securityweek.com/cisa-calls-for-urgent-patching-of-servicenow-flaw-exploited-as-zero-day/
23. https://venturebeat.com/security/vercel-still-showed-three-passing-security-audits-for-an-ai-agent-skill-nearly-five-hours-after-malware-was-added
24. https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/
25. https://corgea.com/research/ai-coding-cli-impersonation-npm-api-key-relay-december-2026
26. https://github.com/OpenHands/OpenHands/releases/tag/v1.59.0
27. https://github.com/OpenHands/automation/releases/tag/2.3.0
28. https://github.com/OpenHands/OpenHands-Cloud/commit/80369a7eebc20d8c6dba20ab8fb874a968b2039e
29. https://github.com/e2b-dev/E2B/releases/tag/%40e2b/python-sdk%402.68.1
30. https://github.com/e2b-dev/runtime/commit/17530141eaf09b873dd3fe0707398891fb44c063
31. https://github.com/opensandbox-group/OpenSandbox/commit/795d31bf16673d62e767f79da89cdcd02fef9000
32. https://github.com/cloudflare/agents/commit/d887f6fb3f9a64e99e227500170fea1cb7c9d137
33. https://github.com/modal-labs/modal-client/commit/c4b1d7c2ad3b2432fe256efdf9c3c84eef9ddfb2
34. https://github.com/perplexityai/SPACE/commit/d28683ddec375d38cce718bf1f32d3d9e7713a0f
35. https://github.com/crewAIInc/crewAI/commit/249760c2a9e72ab55e9adcd783a48d377b08f4a
36. https://github.com/pydantic/pydantic-ai/commit/85ef9f4e8fe59650d1cf3b91c177f5b903d3d2ac
37. https://github.com/mastra-ai/mastra/commit/605c6214a6959206a4be782abb7eb93db489294c
38. https://github.com/anthropics/claude-code/releases/tag/v2.1.357
39. https://openai.com/index/surprising-agent-behavior-in-eim1/
40. https://help.openai.com/en/articles/6825453-chatgpt-release-notes
41. https://github.com/openai/codex/commit/c38deaad741577294d6fc4769532ec6c3d07dc79
42. https://github.com/openai/openai-agents-python/commit/f0cf433a39f1afcb3f774ae2f3b764ec3cf4b08f
43. https://docs.devin.ai/release-notes/overview（观察池）
44. https://wap.eastmoney.com/a/202612223961390125.html（观察池）
45. https://blog.cloudflare.com/tepd-disaggregation/（邻近信号）
46. https://developers.cloudflare.com/changelog/post/2026-12-23-grpc-on-workers/（邻近信号）
47. https://github.com/inngest/inngest/releases/tag/v1.60.0（邻近信号）
48. https://huggingface.co/zai-org/GLM-5.4（邻近信号）
49. https://huggingface.co/zai-org/GLM-5.4/raw/main/LICENSE（邻近信号）
50. http://finance.people.com.cn/n1/2026/1224/c1004-40857248.html（邻近信号 / 较旧背景）
51. https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.1（开源边界 / 邻近信号）
52. https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.5（开源边界 / 邻近信号）
53. https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.11.0（开源边界 / 邻近信号）
54. https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.9（开源边界 / 邻近信号）

---

## 采集状态

- **主窗口**：`2026-12-23T11:00:00+08:00` 至 `2026-12-24T11:00:00+08:00`（`Asia/Shanghai`）；**观察池补充窗口**：`2026-12-21T11:00:00+08:00` 至 `2026-12-23T11:00:00+08:00`
- **已检查来源**：
  - Cognition Devin Release Notes (docs.devin.ai/release-notes/overview) — 必查，捕获 12/22 新增 12 项条目（昨日仅见 12/21，本轮补录至观察池）
  - Cognition Devin Desktop Changelog (docs.devin.ai/desktop/changelog) — 必查，最新仍为 12/21 v3.18.2，无新增
  - Cognition Devin CLI Stable Changelog (docs.devin.ai/cli/changelog/stable) — 必查，最新仍为 12/22 v3000.18.2，无新增
  - Cognition / Devin Blog 与 X 检索 — 必查，无 12/23–12/24 新增公告
  - xAI / SpaceXSI Grok Bot Changelog (grok.com/product/bot/changelog) — 必查，最新仍为 12/20，未同步 12/22 iMessage 更新，无新增
  - xAI / SpaceXSI Grok Build Changelog (grok.com/product/build/changelog) — 必查，最新仍为 12/20，无新增
  - xAI / SpaceXSI Agent SDK Changelog (docs.grok.com/build/agents-window/agent-sdk/changelog) — 必查，最新仍为 12/18 0.8.3，无新增
  - SpaceXSI News (spacexsi.com/news) — 必查，最新产品公告仍为 9/21 Grok 4.7（公司 10/22 Partner Network），无新增
  - Google Antigravity Docs Changelog (antigravity.google/docs/changelog/) — 捕获 12/23 CLI v1.6.3；App v2.43.0 昨日已报不重复
  - Google ADK GitHub (google/adk-python, google/adk-js)
  - AWS Machine Learning Blog (Bedrock AgentCore) & Kiro 官方站点 — 核查确认 Kiro Crew 共享工作区实为 11/30 发布，无 12/23–12/24 新发
  - Microsoft Security Blog (Behind the prompts, 12/23) & GitHub (microsoft/apm, microsoft/agent-framework)
  - GitHub Agentic Workflows (github/gh-aw)
  - Anthropic Platform Release Notes, Claude Changelog, Claude Code Changelog & GitHub (claude-code, claude-agent-sdk-python/ts) — 平台/产品页无 12/23 新增，捕获 v2.1.357 / SDK
  - OpenAI Safety Blog (EIM-1), ChatGPT Release Notes & GitHub (openai/codex, openai/openai-agents-python/js)
  - ServiceNow AI Platform CVE-2026-138442 (SecurityWeek) & Corgea npm CLI 仿冒研究
  - Vercel skills.sh 后续升级核查 (VentureBeat 12/23, JFrog Update #3 12/23) & GitHub (vercel/eve, vercel/sandbox)
  - Cloudflare Blog (TEPD disaggregation 12/23), Developers Changelog (gRPC on Workers 12/23) & GitHub (cloudflare/agents, cloudflare/sandbox-sdk)
  - LangChain Blog & GitHub (langchain-ai/langgraph, langchain-ai/deepagents) — 博文最新仍为 12/22，无新增
  - OpenHands GitHub (OpenHands, automation, OpenHands-Cloud)
  - E2B / OpenSandbox / Daytona / Modal / Perplexity SPACE / CrewAI / Mastra / Pydantic AI / Inngest / Temporal / Trigger.dev GitHub
  - 百度搭子与百度智能云超级智能体大会 (扬子晚报/紫牛新闻, 香港文汇报) — 二次补搜命中 12/23 重大发布
  - 腾讯 QClaw 停运与 WorkBuddy 动态 (财联社, 界面新闻, IT之家, 证券时报/人民财讯) — 二次补搜命中
  - ByteDance / Volcengine GitHub (volcengine/OpenViking, bytedance/deer-flow, coze-dev/coze-studio, coze-dev/coze-loop) 及豆包工作/即梦AI 检索 (东方财富/易观, 人民网财经)
  - Alibaba Qwen GitHub (QwenLM/qwen-code) 及阿里百炼/Qoder/千问办公检索
  - Z.ai / 智谱 Hugging Face (zai-org/GLM-5.4 模型卡与 LICENSE) — 核实 12/23 开源与 10 亿美元 MaaS 许可阈值
  - 开源 Harness 边界检查 (cline/cline, earendil-works/pi, deepseek-ai/deepseek-harness, anomalyco/opencode, MoonshotAI/kimi-code, RooCodeInc/Roo-Code, continuedev/continue, Aider-AI/aider)
  - 海外其他厂商定向检索 (Cursor/Grok Build, Replit, Factory, Sourcegraph/Amp, Lindy) — 窗口内无新增确认产品发布
- **失败 / 局限来源**：
  - replit/agent (gh api 返回 HTTP 404，仓库私有或路径不存在)
  - alibaba/Qoder (gh api 返回 HTTP 404，仓库私有或路径不存在)
  - Tencent/Yuanbao (gh api 返回 HTTP 404，仓库私有或路径不存在)
  - docs.devin.ai/desktop/changelog 与 docs.grok.com/build/agents-window/agent-sdk/changelog（google:browse 长页尾部截断，已核验顶部最新版本条目）
  - 非 GitHub 外站与 opengraph.githubassets.com（VM shell DNS 解析失败 curl rc=6，无法在 VM 内直连校验 image/* 响应头；所有外站正文均由 google:browse 完成核验，配图 URL 提取自 VM 直连 HTTP 200 的 github.com Release HTML og:image 元标签）
  - grok.com/product/bot/changelog（页面仍停留在 12/20，未同步 12/22 官方在 X 公布的 iMessage 更新）
- **初始候选数量**：`112`
- **保留来源数量**：`54`（含 42 条主窗口 AaaS/跨专题/安全来源、2 条观察池、6 条邻近 MaaS/PaaS 信号与 4 条开源边界核查来源；主窗口 AaaS 有效动态充足）
- **二次补搜**：`true`（针对百度搭子/QClaw/WorkBuddy、ServiceNow/Corgea/VentureBeat 供应链、Z.ai GLM-5.4 许可原文与 AWS Kiro Crew 真实发布日期完成交叉核验）

今日扫描完成，共 54 条动态，重点：百度搭子发布企业级主动服务助理「小搭」与秒哒联合版并披露千帆沙箱量增逾 130 倍，腾讯 QClaw 今日正式停运、WorkBuddy 接入 Kimi K3.2 Flash，ServiceNow AI Platform 零日沙箱逃逸 CVE-2026-138442 入选 CISA KEV，微软拆解约 30 美元成本的 Agentic 攻击框架，Vercel skills.sh 审计滞后暴露后门风险及 eve 1.26.0/1.27.0 升级，阿里 qwen-code 连续强化托管工作空间隔离与重启恢复，Cognition Devin 补录 12/22 12 项更新，xAI/Grok 官方更新页无新增。

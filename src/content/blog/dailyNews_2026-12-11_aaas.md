---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-11T00:00:00+08:00"
updatedAt: "2026-12-11T11:22:28+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "AWS Bedrock AgentCore 推出 Continuous Insights 持续在线失败模式归因"
featuredUrl: "https://aws.amazon.com/blogs/machine-learning/track-agent-failures-with-continuous-insights-in-amazon-bedrock-agentcore/"
featuredSummary: "在 AgentCore Evaluations 中基于 Failure Analysis 持续聚类在线失败会话并维持永久 ID 与修复建议，首发不额外收取洞察费用，演示中将失败会话由 73 降至 19。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-10"
featuredTags: ["AWS","Bedrock AgentCore","Observability","Continuous Insights"]
featuredImage: "https://d2908q01vomqb2.cloudfront.net/f1f836cb4ea6efb2a0b1b99f41ad8b103eff4b59/2026/12/03/ML-22429-featured-image.png"
featuredImageAlt: "AWS 官方《Track agent failures with continuous insights in Amazon Bedrock AgentCore》配图，对比传统批次洞察与 Continuous Insights 跨周期持久化跟踪 Agent 失败模式"
featuredImageCaption: "图片来源：AWS Machine Learning Blog（Amazon Bedrock AgentCore Continuous Insights）"
tags:
  - "阿里巴巴"
  - "百度"
  - "百度搭子"
  - "百度智能云"
  - "观察池"
  - "扣子"
  - "邻近信号"
  - "千问办公"
  - "日期未确认"
  - "社区反馈"
  - "算力"
  - "腾讯"
  - "网易有道"
  - "未证实传闻"
  - "致远互联"
  - "字节跳动"
  - "AaaS"
  - "Agent"
  - "Agent SDK"
  - "AI Employee"
  - "AI Gateway"
  - "Amp"
  - "Anthropic"
  - "Antigravity"
  - "Approval"
  - "Artifacts"
  - "Async Agent"
  - "AWS"
  - "AWS Quick"
  - "Bedrock AgentCore"
  - "Benchmark"
  - "Billing"
  - "Browser Agent"
  - "Case Study"
  - "ChatCut"
  - "ChatGPT"
  - "ChatGPT Work"
  - "Chrome"
  - "Claude Code"
  - "Claude Duet"
  - "CLI"
  - "Cloud Agent"
  - "Cloud Computer"
  - "Cloudflare"
  - "Codex"
  - "Codex Security"
  - "Coding Harness"
  - "Cognition"
  - "CoMi"
  - "Commercialization"
  - "Connector"
  - "Continuous Insights"
  - "Copilot"
  - "Cortex Agents"
  - "Cost Attribution"
  - "Cursor"
  - "Cutover"
  - "Data"
  - "Databricks"
  - "DeepSeek"
  - "DeepSeek Harness"
  - "Defense"
  - "Desktop"
  - "Devin"
  - "Dots"
  - "Enterprise"
  - "Enterprise Agent"
  - "Eve"
  - "Factory"
  - "Fennec"
  - "Financial Services"
  - "GA"
  - "Gemini Agent"
  - "Genie"
  - "GitHub"
  - "GitLab"
  - "Global Expansion"
  - "Google"
  - "Google Cloud"
  - "Governance"
  - "GPT-6.2 Cyber"
  - "Grok Bot"
  - "Grok Build"
  - "Hacker News"
  - "Harness"
  - "Healthcare"
  - "HubSpot"
  - "Incident"
  - "Infrastructure"
  - "IPO"
  - "LangGraph"
  - "LobsterAI"
  - "MaaS"
  - "Managed Agent"
  - "MaxKB"
  - "MCP"
  - "Memory"
  - "Microsoft Teams"
  - "MiniMax"
  - "OAuth"
  - "Observability"
  - "Office Agent"
  - "Open Source"
  - "OpenAI"
  - "OpenHands"
  - "Orbs"
  - "Outage"
  - "PaaS"
  - "Pi"
  - "Plugins"
  - "Preview"
  - "Pricing"
  - "Projects"
  - "Prompt Injection"
  - "Public Sector"
  - "Python"
  - "Qoder"
  - "QoderWake"
  - "Quota"
  - "Radius"
  - "Relay"
  - "Reliability"
  - "Replicate"
  - "Runtime"
  - "SaaS"
  - "Safety"
  - "Sandbox"
  - "Science"
  - "SDK"
  - "Security"
  - "Skills"
  - "Slack"
  - "Snowflake"
  - "Subagent"
  - "Tool Calling"
  - "TRAE"
  - "TRAE 轻量版"
  - "TypeScript"
  - "Vercel"
  - "Vertical Agent"
  - "Video Agent"
  - "Viktor"
  - "WorkBuddy"
  - "Workflow"
  - "xAI"
---

# AaaS（Agent-as-a-Service）行业动态日报（2026-12-11）

> 覆盖时间窗（Asia/Shanghai）：主窗口 `2026-12-10 11:00 +08:00` 至 `2026-12-11T11:22:28+08:00`，辅以 24–72 小时观察池补充，并与同日 Claude、OpenAI、开源专题页交叉对齐（不重复收录昨日 `2026-12-10` 已发条目，仅在原有官方页出现新批次发布时增量报道）。

## 重点动态

Anthropic 宣布主动式工作 Agent **Claude Duet** 正式退出研究预览并取消候补名单，向 **150+ 国家**的 Pro、Max、Ultra 与 Team（12 月 17 日默认开启；暂不含 EEA、英国与瑞士）用户开放 iOS、Android、Mac 与 Web 端（[Claude Duet Changelog](https://claude.com/changelog/claude-duet-out-of-research-preview)）。Duet 默认由 `Claude Opus 5.5` 驱动，配备**云端电脑与可实时接管远程浏览器**（支持 1Password、Tasks 共享待办与直连调度 Claude Code 会话），标记个人与团队托管 Agent 从“被动聊天窗口”迈向常驻数字幕僚长（详见 Claude 专题页）。

- **AWS Bedrock AgentCore 上线 Continuous Insights 并披露规模化生产案例**：AWS 推出 [Continuous Insights](https://aws.amazon.com/blogs/machine-learning/track-agent-failures-with-continuous-insights-in-amazon-bedrock-agentcore/) 对线上 Agent 会话的失败模式做持续跨周期聚类、固定 ID 追踪与修复建议，同时公开管理 3,360 万台苹果设备的 [Jamf 迁入 AgentCore Runtime 后周活增约 3 倍](https://aws.amazon.com/blogs/machine-learning/how-jamf-built-an-agentic-ai-assistant-with-amazon-bedrock-agentcore/) 及 [Databox 借 AgentCore Memory 落地毫秒级隔离记忆](https://aws.amazon.com/blogs/machine-learning/how-databox-built-personalization-into-genie-with-amazon-bedrock-agentcore-memory/) 的生产数据。
- **Databricks 发布 Genie for Financial Services**：[Databricks 推出五大金融领域 Genie Context Engines](https://www.databricks.com/company/newsroom/press-releases/databricks-launches-genie-financial-services)（信贷、财资、KYC/AML、承保精算、投研），将行业本体、Unity Catalog 治理血缘与 10 家金融数据源直接编译为可审计企业 Agent，已获 S&P Dow Jones Indices 与 Aon 生产部署。
- **GitHub Copilot 开放 Programmatic Tool Calling 公测与 Issue Artifacts GA**：GitHub 在 CLI、App、VS Code 与 SDK 开放 [Programmatic tool calling](https://blog.github.com/changelog/2026-12-10-programmatic-tool-calling-in-github-copilot/) 受限 JS 批量工具编排，同时全面 GA [Issue artifacts](https://blog.github.com/changelog/2026-12-10-issue-artifacts-ga/) 将计划、HTML 原型与 Slack 线程持久化入 Issue 供编码 Agent 消费。
- **字节扣子（Coze）12 月 11 日正式进入 TRAE 轻量版切换期，百度发布五级模型与百度搭子 Harness**：实测 [`docs.coze.cn`](https://docs.coze.cn/) 今日已切换为 **“什么是 TRAE 轻量版”**，[`code-lite.trae.cn`](https://code-lite.trae.cn/) 挂出升级预告但社区出现切换摩擦反馈；[百度智能云公布企业智能体五级能力模型（L1–L5）](http://www.gd.chinanews.com.cn/2026/2026-12-10/451141.shtml)，披露由 Harness 引擎驱动的“百度搭子”与 L4 安全隔离 Agent API。
- **云端可用性与安全护栏警示密集显现**：OpenAI 网页及 Codex Web 昨晚经历 68 分钟 HTTP 403 故障（详见 OpenAI 专题页）、Grok Bot 出现近两小时建会异常、Anthropic 今晨爆发 22 分钟故障（详见 Claude 专题页）；国内腾讯 WorkBuddy 则因“误删一天工作并答错解封题”登上热搜，暴露消费级托管 Agent 与企业级回滚护栏的显著落差。

<figure class="source-image">
  <a href="https://aws.amazon.com/blogs/machine-learning/track-agent-failures-with-continuous-insights-in-amazon-bedrock-agentcore/"><img src="https://d2908q01vomqb2.cloudfront.net/f1f836cb4ea6efb2a0b1b99f41ad8b103eff4b59/2026/12/03/ML-22429-featured-image.png" alt="AWS 官方《Track agent failures with continuous insights in Amazon Bedrock AgentCore》配图，对比传统批次洞察与 Continuous Insights 跨周期持久化跟踪 Agent 失败模式" loading="lazy" /></a>
  <figcaption><a href="https://aws.amazon.com/blogs/machine-learning/track-agent-failures-with-continuous-insights-in-amazon-bedrock-agentcore/">图片来源：AWS Machine Learning Blog（Amazon Bedrock AgentCore Continuous Insights）</a></figcaption>
</figure>

## 远程/云端 Agent 执行

- **Claude Duet 云端电脑、接管浏览器与 Platform 成本归因**：[Claude Duet 正式发布文章](https://claude.com/resources/articles/claude-duet-waitlist-lifted)披露，用户在后台任务遇到登录或付款断点时可随时接管云端浏览器再交还 Agent，并在不弹出逐次审批卡的 Auto 护栏下调度多个 Claude Code 会话，整体打扰频率较预览期降低约 1/3（与主订阅共享用量额度）。开发平台侧，[Claude Platform 12 月 10 日发布说明](https://platform.claude.com/docs/en/release-notes/overview) 上线 **Admin API Project Tags（beta）** 精确划分 `claude.ai` 项目成本归属并细化 Message Batches OTel spans；工程端同晨发布 [`Claude Code v2.1.345`](https://github.com/anthropics/claude-code/releases/tag/v2.1.345)（支持 `/workflows` 按 `p` 断点恢复工作流、Entra ID/Workforce Identity 登录及 `allowManagedExcludedCommandsOnly`）、[`Agent SDK TS v0.3.345`](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.345)、[`Agent SDK Python v0.2.191`](https://github.com/anthropics/claude-agent-sdk-python/releases/tag/v0.2.191) 及 [`anthropic-cli v2.19.0`](https://github.com/anthropics/anthropic-cli/releases/tag/v2.19.0)（详见 Claude 专题页）。
- **AWS Bedrock AgentCore 持续优化闭环与多区域交付**：
  - **Continuous Insights**：基于内置 `Failure Analysis` 在线评估自动为反复发生的 Agent 故障（如理赔金额越界或格式大小写校验漏判）建立恒定 ID 档案与修复建议（首发阶段不收额外洞察费，100 次并发测试中配合编程助手修复后将故障会话从 73 降至 19）。
  - **生产实证与多区域扩容**：Jamf 从自建 Lambda 迁移至多区域 **AgentCore Runtime + Strands SDK** 支撑 7.66 万+ 组织运维苹果设备；Databox 在 `us-east-1` 用 **AgentCore Memory** 为 LangGraph 分析师提供跨会话偏好与摘要加载（中位 0.39 秒、超时 3 秒自动降级、严格按用户与工作区隔离命名空间且无痕会话不落库）；同日异步办公助手 **AWS Quick** 扩展至[巴黎](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-available-europe-paris-region/)、[圣保罗](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-available-in-south-america-sao-paulo-region/)与[孟买](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-asia-pacific-mumbai-region/)区域。
- **OpenAI Codex Cloud、Security 升级与 12 月 11 日既定退场兑现**：[`Codex CLI rust-v0.177.0`](https://github.com/openai/codex/releases/tag/rust-v0.177.0)（含 `0.176.0`）新增 Cloud `/plugins` 搜索补全、审批直达用户及网关 OTel 导出（注：Linux 非 AVX 服务器存在 `SIGILL` 崩溃回归）；[`codex-security npm-v0.13.0`](https://github.com/openai/codex-security/releases/tag/npm-v0.13.0) 默认启用 Daybreak Blue 并加入漏洞可达性与容器迁移校验；[`mcp-extensions 0.2.2`](https://github.com/openai/mcp-extensions/releases/tag/node-v0.2.2) 支持多步表单交互。与此同时，12 月 11 日节点正式抵达：除 FedRAMP 及延期租户外，标准 Custom GPT 按期转入 Plugins 迁移退场窗（[`GPTs in ChatGPT`](https://help.openai.com/en/articles/8554407-gpts-in-chatgpt)），API `gpt-5` 与 `o3` 系列正式关停且语音全面切向 `GPT-Live`（详见 OpenAI 专题页）。
- **Snowflake 托管 MCP 自动后台化与 Vercel Board 事件总线（24–72h 补遗）**：
  - [Snowflake 托管 MCP Server](https://docs.snowflake.com/en/release-notes/2026/other/2026-12-08-mcp-agent-tool-wait)（12 月 8 日公告，昨日未收）现对耗时超 ~45 秒的 `CORTEX_AGENT_RUN` / `CODING_AGENT` 调用自动转入后台执行并返回句柄，由客户端通过 `ASYNC_AGENT_RUN_STATUS` 轮询获取结果以避免 MCP 超时；同步推出 [Cortex Agents for Slack（Preview）](https://docs.snowflake.com/en/release-notes/2026/other/2026-12-08-cortex-agents-slack-preview)及 12 月 9 日 [Snowflake App Runtime 应用隔离与无服务器水平扩缩容预览](https://docs.snowflake.com/en/release-notes/2026/other/2026-12-09-horizon-catalog-connectors-stable-egress-ips)。
  - [Vercel Board MCP Events](https://vercel.com/changelog/vercel-board-now-supports-mcp-events)（12 月 9 日）使 `eve`、`OpenCode`、`Hermes` 等代理能够免轮询响应看板帖子与 CI 构建失败事件；同日 [Factory 接入 Vercel AI Gateway](https://vercel.com/changelog/use-your-ai-gateway-credits-in-factory) 实现免 API Key 团队统一扣费。
  - [Amp at Honeycomb](https://ampcode.com/notes/amp-at-honeycomb)（12 月 10 日）披露 100+ 研发团队过去半年从本地 Agent 全面迁入 **Amp 云端 Orbs**，基本停用本地开发环境并在内部 Autobots 平台实现 220/240 个 PR 直连多人共享 Amp 线程，且将常规人工代码审查转为可选项。
- **三大云端平台 24 小时集中可用性事故**：[OpenAI 状态页](https://status.openai.com/api/v2/incidents.json)记录 `2026-12-10 17:32–18:40 +08:00` ChatGPT Web/Work/Dots/Codex Web 经历 68 分钟 HTTP 403 故障（详见 OpenAI 专题页）；[Cursor/Grok 状态页](https://status.cursor.com/api/v2/incidents.json)记录 `20:54–22:36 +08:00` Grok Bot 错误率上升致无法新建会话；[Claude 状态页](https://stspg.io/pdz23zjf7lbg)记录 `2026-12-11 08:26–09:17 +08:00` 模型高错误率波及 API、Claude Code 与 Cowork（详见 Claude 专题页）。

## 海外厂商

### Cognition Devin（强制核查）

- **有新增（12 月 10 日与 12 月 9 日 Release Notes 双批次更新）**：
  - **12 月 10 日批次**（[`docs.devin.ai/release-notes/overview`](https://docs.devin.ai/release-notes/overview)）：Enterprise 新增**仅管理员分享 Bot**（admin-only sharing control）开关、Usage policies 直达 Budgets/Usage tiers 统一面板、Enterprise Review 支持全局及组织级 Autofix 开关与 GitHub Teams 评审人、PR 链接默认在 Devin Review 内打开；Automations 正式拆分 `security-scan` 与 `general code-scan` 发现触发器并支持多站点 Jira 联动；Marketplace 插件安装默认随版本自动跟随（可单独锁定）；Slack Code 频道支持线程内回复，Microsoft Teams 实现消息链接引用展开并与 Slack 对齐“仅被 `@` 时在线程回复”及专用频道配置；安全渗透测试报告增补修复验证状态；Computer Viewer 支持最多 4 台游戏手柄直通。
  - **12 月 9 日批次（昨日未收补齐）**：Microsoft Teams 全面落地与 Slack 一致的会话控制命令（含 `Outpost` 资源池选择、机器指派与 `kill`/`archive` 回复），Azure DevOps 支持 Code Owners 审阅及非阻塞告警，渗透测试表新增 `Rediscovered` 复发标记，Slack 加入请求可由管理员邮件一键审批。
- **无新增官网核查项**：`cognition.ai/blog`（最新 12 月 3 日）、`devin.ai/blog`（最新 12 月 8 日）、`docs.devin.ai/cli/changelog/stable`（最新 12 月 9 日 `v3000.17.16`）、`devin.ai/pricing`（$0 / $80 Teams / Enterprise 无变更）与 `status.devin.ai`（`All Systems Operational`，11 月 29 日后无事故）均无新增。

### xAI / Grok（强制核查）

- **有新增（IDC 领导者报告、Grok Build Desktop 3.33、批量托管 MCP 与 Grok Bot 故障）**：
  - **IDC MarketScape 领导者定调云端与自托管体系**：12 月 10 日 [`grok.com/news`](https://grok.com/news/idc-marketscape-leader-agentic-coding-software-engineering-technologies) 宣布 SpaceXSI（Grok Build）入选 IDC MarketScape 2026–2027 领导者象限，强调在单一 Harness 与治理模型下同时支撑交互开发与长时 **Cloud Agents**（支持云端与自托管部署、智能路由 Grok 与 Anthropic/OpenAI 模型），且使用 Projects 协同的团队 PR 合并量达 5 倍。
  - **Grok Build Desktop 3.33（12 月 9 日补遗）**：[`grok.com/product/build/changelog#desktop-v3.33`](https://grok.com/product/build/changelog#desktop-v3.33) 新增跨窗口会话同步、通过 SSH 在远程主机指定分支拉起会话、`Continue on` 一键切换当前运行宿主机、Agent 录屏播放器与 AWS Bedrock / Azure OpenAI 独立密钥面板。
  - **托管 MCP 连接器与状态/社区监控**：12 月 11 日凌晨至晨间 [`cursor/plugins`](https://github.com/cursor/plugins/pull/1497) 连续合入 **`#1497`（7 个 OAuth DCR 托管 MCP）、`#1498`（3 个托管 MCP）、`#1499`（SOTA2/ASINRating/GroceryPulse/Salsmart）及 `#1500`（podtyper）**；`xai-org/plugin-marketplace` 完成 12 月 10 日例行版本钉选。运营监控方面，[`status.cursor.com`](https://status.cursor.com/api/v2/incidents.json) 记录昨晚 Grok Bot 近两小时故障（已解决）；[`forum.cursor.com`](https://forum.cursor.com/t/shared-bots-or-lightweight-teams-between-personal-accounts/180453) 出现个人账号间共享 Bot 团队诉求及 [`1.10.0` 审批故障反馈](https://forum.cursor.com/t/1-10-0-causes-approval-related-issues/180338)。
- **无新增核查项**：`x.ai/news`（浏览器核验最新 10 月 22 日）、`grok.com/product/bot/changelog`（最新 12 月 9 日 `1.10.0`）、`grok.com/product/api/changelog`、`docs.x.ai/developers/release-notes`、`grok.com/pricing` 与 `cursor.com/changelog`（最新 12 月 7 日）本窗口均无新增；`status.x.ai/api/v2/summary.json` 返回 404。

### Google、GitHub、Databricks、OpenAI 及其他平台

- **Google Chrome Skills、Cortex Framework 7.1 与 Antigravity Looker 插件**：
  - [Chrome Gemini Skills 升级](https://blog.google/products-and-platforms/products/chrome/gemini-chrome-skills-update/)（12 月 10 日）支持挂载团队规范参考文件、对话构建开放 `SKILL.md` 技能及按当前网页自动激活，并由 VirusTotal 自动扫描恶意注入与高风险动作人工确认。
  - [Google Cloud Cortex Framework 7.1 与 Operational Data Engine 预览](https://cloud.google.com/blog/products/data-analytics/whats-new-with-cortex-framework-ground-gemini-agents-faster/)（12 月 11 日发布）面向 SAP ERP、CRM 与边缘工业遥测提供企业级 Gemini Agent 数据基座；[Looker 插件在 Antigravity 市场正式 GA](https://cloud.google.com/blog/products/business-intelligence/build-and-query-looker-from-antigravity-with-new-plugin/)，通过浏览器 OAuth 免本地二进制直连 Looker 托管 `https://<domain>/mcp` 语义层；[Google Public Sector 专栏](https://cloud.google.com/blog/topics/public-sector/securing-the-agentic-era-against-complex-threats/) 探讨政企自主 Agent 零信任防护。（`docs.cloud.google.com/gemini/enterprise/docs/release-notes` 无 12 月 10–11 日新增；Google Jules 维持只读待 12 月 31 日关停；[AI 论坛 #212219](https://discuss.ai.google.dev/t/google-antigravity-account-restricted/212219) 仍有账号受限投诉。）
- **GitHub Copilot 编程式工具调用与 Issue Artifacts**：除在重点动态提及的 [Programmatic tool calling](https://blog.github.com/changelog/2026-12-10-programmatic-tool-calling-in-github-copilot/) 与 [Issue artifacts GA](https://blog.github.com/changelog/2026-12-10-issue-artifacts-ga/) 外，GitHub 同步构建从 Slack 线程直接生成带上下文工件的 Issue 并交由编码 Agent 接力处理的工作流闭环。
- **Databricks `Genie for Financial Services`**：[官方新闻稿](https://www.databricks.com/company/newsroom/press-releases/databricks-launches-genie-financial-services)上线 5 套金融领域 Context Engines 与基准验证问题，支持在企业自管 Unity Catalog 权限体系下联合 FactSet、Moody's、S&P Global、MSCI、LSEG、Nasdaq 等 10 家数据伙伴输出可追溯决策；制造、零售与医疗版本将于 2027 年 1 月跟进。
- **OpenAI 企业与行业落地**：[Lockheed Martin 宣布全员部署集成 Chat/Work/Codex 的 ChatGPT Desktop](https://news.lockheedmartin.com/2026-12-10-Lockheed-Martin-and-OpenAI-Expand-Collaboration-to-Accelerate-Productivity-and-Support-National-Security) 并依托军用级 LAIC 设施评测前沿模型；[Quest Diagnostics 正式接入 ChatGPT Health](https://newsroom.questdiagnostics.com/2026-12-10-Quest-Diagnostics-Expands-Access-to-Lab-Results-and-Patient-Scheduling-Through-ChatGPT) 服务全美 2,000 家采样点；[CryoAnalysisBench](https://openai.com/index/reconstructing-molecular-structures-with-ai/) 展示断网 Codex 容器自主编写 GPU 科研代码（详见 OpenAI 专题页）。
- **常规核查无新增海外厂商**：`Microsoft Copilot Studio`（最新 12 月 9 日）、`LangSmith Managed Agents`（最新 12 月 9 日）、`Replit`（最新 12 月 4 日）、`Lindy`（最新 11 月 20 日）、`CrewAI`（最新 6 月）、`Workday`（最新 12 月 9 日）、`Manus`（最新 12 月 7 日）与 `Factory`（除接入 Vercel AI Gateway 计费外官网新闻无新增）本时间窗均无新发布。

## 中国厂商（重点：字节跳动）

### 字节跳动（12 月 11 日扣子切换实况追踪）

- **扣子（Coze）向 `TRAE 轻量版` 切换日实地核验与过渡摩擦**：今天（12 月 11 日）为官方既定并轨启动日。实时访问显示：原文档站 [`docs.coze.cn`](https://docs.coze.cn/) 今日已全面更新为 **“什么是 TRAE 轻量版”**，将其重新定义为“面向 Agent 时代的新一代 AI 团队协作平台”，强调项目级对话、资产沉淀与多 Agent 协作；[`code-lite.trae.cn`](https://code-lite.trae.cn/) 展示“扣子将于 12 月 11 日正式升级为 TRAE 轻量版”提示页面；`www.coze.cn` 与 `code.coze.cn` 仍在并行过渡期内（持续至 2027 年 1 月 7 日），`lite.trae.cn` 在本环境访问出现 TLS 握手超时。另一方面，[`TRAE 官方社区 #611443`](https://forum.trae.cn/t/topic/611443) 今晨出现用户反馈称扣子页面暂未弹出合并引导且新版轻量版入口偶发 404（连论坛官方问答机器人尚未检索到新文档），另有用户反映升级 [`TRAE CN 3.4.32` 后历史对话消失](https://forum.trae.cn/t/topic/611279)及[`“我的助理”任务打开报网络错误`](https://forum.trae.cn/t/topic/611470)，显示多入口大迁徙首日仍存在灰度同步与会话衔接体验摩擦。
- **豆包工作 / 火山引擎**：前日已报道算力预算提至 2000 亿元+ 与豆包工作开放 21 个工作台及剪映/即梦插件后，过去 24 小时未见新产品发布（`无新增`）。

### 百度、阿里、腾讯与垂直/开源企业级平台

- **百度发布企业智能体五级能力模型与 `百度搭子` Harness 架构**：12 月 10 日百度智能云广州超级智能体大会上，百度执行副总裁沈抖发布 **“企业智能体落地五级能力模型”（L1 个人辅助 → L2 任务委托 → L3 流程闭环 → L4 规模运营 → L5 持续进化）**（[`中新网广东`](http://www.gd.chinanews.com.cn/2026/2026-12-10/451141.shtml)、[`中国青年网`](https://news.youth.cn/jsxw/202612/t20261210_17008756.htm)）。官方披露 **百度搭子** 在 L1/L2 由 **Harness 引擎**调度专业智能体（100 项任务评测单任务平均耗时低于 10 分钟），L4 升级带安全隔离与审计的 **Agent API**，向上连接已在山东港口集团船舶自动化配载落地的自我演化超级智能体 **伐谋** 与 **秒哒**，底层由千帆 Agent Infra 承载，并联合广州联通推出五大行业方案。
- **阿里巴巴推出千问办公餐饮版与 Qoder 连续迭代**：
  - **千问办公餐饮版上线**（[`36 氪`](https://36kr.com/newsflashes/4105861377181191)、[`潮新闻`](https://tidenews.com.cn/news.html?id=3637870)）：12 月 10 日发布面向餐饮商家的垂直 Agent 产品，原生接入淘宝闪购、客如云等门店经营与 SaaS 系统，支持商家通过单个 Agent 跨平台、多门店调数与决策。
  - **Qoder 更新**：[`Qoder CLI 1.1.110`](https://changelog.qoder.com/zh/cli)（12 月 10 日）修复 `/mcp reload` 丢失 `--mcp-config`/环境变量配置、`AlwaysLoad` 工具缓存失效与 BYOK 权限过滤并精简 MCP 上下文占用；[`QoderWake 1.2.31`](https://changelog.qoder.com/zh/qoderwake)（12 月 9 日补齐）允许会话与 **WakerFlow** 直接调用已就绪连接器并修复群组首轮消息拒收。`CloudAgents`、`Agent SDK`、`IDE` 与 `Mobile` 无新增。
- **腾讯 WorkBuddy “删完一天工作”安全风波与商业体量披露**：12 月 10–11 日，科技博主曝光 **WorkBuddy** 误解指令在数分钟内删空其在线第三方网站当日工作致账号被封，并在“推荐”代答解封题时答错导致封禁延长至 1 天，“WorkBuddy删完一天工作”冲上热搜（[`新浪科技`](https://finance.sina.cn/tech/2026-12-10/detail-inkcrnar8890852.d.html)、[`观察者网`](https://www.guancha.cn/CaiJing/2026_12_11_911948.shtml)、[`i 黑马`](http://www.iheima.com/article-405354.html)）。媒体同时披露 WorkBuddy **日活已超 1000 万、日均 Token 消耗超 100 万亿、近七天年化收入破 5 亿美元并覆盖中国百强企业 60%**；业界聚焦安全白皮书所述批量超量暂停与整轮回滚仅在付费企业版运行而引发的个人版护栏边界争议，截至发稿腾讯尚未公开回应。
- **网易有道 `LobsterAI 3.0`、致远互联 `CoMi 3.0 Harness`、MaxKB `v3.0.0` 与 ChatCut `0.12.13`**：
  - **网易有道 `LobsterAI 3.0`**（[`36 氪`](https://36kr.com/newsflashes/4105857857996552)、[`Pandaily`](https://pandaily.com/netease-youdao-lobsterai-3-deepseek-harness-mobile-app)、[`官网`](https://lobsterai.youdao.com/)）：12 月 10 日全面弃用 OpenClaw 切换至国产 **DeepSeek Harness（DSH）** 并发布移动端 **LobsterAI App**（统一微信/企微/钉钉/飞书远程派单），运行速度提升 64%、交付率提升 10.7%、Token 消耗下降 21.8%。
  - **致远互联 `CoMi 3.0 Harness`**（[`人民网`](http://finance.people.com.cn/n1/2026/1210/c1004-40849182.html)）：以组织、岗位、权限与流程图谱 `CoMi OG` 为核心接入现有办公系统，强化国产企业级 Agent 的边界管控与可追溯审计。
  - **MaxKB `v3.0.0`**（[`MaxKB 官方博客`](https://www.maxkb.cn/blog/maxkb-v3-release)，12 月 11 日）：上线自然语言自动生成工作流、门户级 MCP 集成、LDAP/飞书/钉钉/企微同步及企业版（X-Pack）按用户设置 **Token 配额**与长连接 IM 机器人。
  - **ChatCut `0.12.13`**（[`ChatCut 更新日志`](https://chatcut.io/zh/docs/changelog/2026-12-10-nano-banana-3-desktop-0-12-13-darkroom-color-pancake-x-articles)，12 月 10 日）：全端及 Agent 插件上线 `Nano Banana 3`、X 长文与跨端同步的账号级云端资源库收藏。
- **智谱、Moonshot/Kimi、MiniMax、DeepSeek 动态分隔**：上述厂商本窗口均无新增商业化多租户 AaaS 平台发版；DeepSeek Harness 由网易 LobsterAI 3.0 商用落地，MiniMax Code 发布技术报告及 MiniMax M4 昇腾部署，DeepSeek 传筹备 2500 亿美元 IPO，均按属性分列下方边界与观察池。

## Coding Agent / Harness 的 AaaS 边界

- **Pi `v1.9.1` 上线 `Radius` 会员与推理/MCP 托管层（正式跨入商业化服务边界）**：Earendil 发布 [`Pi 1.9.1`](https://github.com/earendil-works/pi/releases/tag/v1.9.1)（`05:52 +08:00`）并正式推出 [`Radius`](https://earendil.com/posts/radius/) 会员（$15–$195/月）与企业 PAYG 服务账号、日/月预算上限、虚拟模型路由及内置 **Radius MCP**（提供 Parallel 联网检索、**Artifact 托管存储**与组织管理控制），并透露正用内部 **Pi Durable** 驱动 GitHub Issue 分诊代理 `Triagent`，把“远程、持久化与多人基础设施”列为下一里程碑。Radius 现阶段承担托管推理路由、制品存储与配额治理，远程执行宿主机仍在路线图中（详见开源专题页）。
- **DeepSeek Harness（DSH）借网易 `LobsterAI 3.0` 落地办公端云协同**：[`deepseek-ai/deepseek-harness`](https://github.com/deepseek-ai/deepseek-harness) 与 [`dsh.works`](https://dsh.works/) 本窗口代码无新增（停留在 12 月 5 日提交）；但网易有道开源桌面办公 Agent `LobsterAI 3.0` 以 DSH 作为核心运行时并配合移动端 App 与多 IM 远程派单，构成“本地电脑执行 + 云端消息/App 调度”的混合边界案例（详见开源专题页）。
- **开源容器化宿主机与协调器边界（详见开源专题页）**：[`HubSpot Engineering`](https://hubspot.engineering/blog/giving-agents-a-real-computer/) 分享自建云端 Dev Container / 轻量化 VM 宿主机以解决全栈编译与空闲挂起；[`OpenHands v1.53.0`](https://github.com/OpenHands/OpenHands/releases/tag/v1.53.0) 强化 Automate 事件触发编辑与团队共享会话；[`Vercel Eve eve@1.11.0`](https://github.com/vercel/eve/releases/tag/eve%401.11.0) 新增动态网关路由与流事件；[`MiniMax Code` (`arXiv:2612.13801`)](https://arxiv.org/abs/2612.13801) 公开 8 款 Harness 帕累托实测并内置非阻塞协调器，但上述四项或属自建基础设施实践、或尚未形成供应商商业化多租户 SaaS 托管（详见开源专题页）。
- **无新增云端 AaaS 核查清单**：**Cline**（确认 `cline.bot/cloud` 与 `docs.cline.bot/usage/cloud-agents` 已提供浏览器 10 并发沙盒，但本窗口 `cline/cline` 与云端产品均无新版本发布）、**OpenCode**（仅 Rust 客户端 `cli-rs-v0.1.0-preview.5` 与本地超时收敛）、**Aider**（无新增）、**Continue**（只读停更）与 **Roo Code**（已归档）本窗口均无新的云端 AaaS 动态。

## AaaS 与 MaaS/PaaS 边界说明

- **核心 AaaS 纳入标准**：具备托管运行环境/云端电脑、异步任务挂起与后台恢复、托管长期记忆/制品存储、企业级 RBAC/审批/审计闭环、按组织或项目归因计费与在线失败聚类评测能力（如 Claude Duet、AgentCore Continuous Insights & Memory/Runtime、Databricks Genie for Financial Services、GitHub Issue Artifacts、Devin Teams/Enterprise、Grok Build Cloud Agents、Snowflake 托管 MCP 自动后台化、百度搭子 L4 Agent API、千问办公餐饮版、扣子→TRAE 轻量版）。
- **MaaS / PaaS / 本地工具剔除原则**：单纯的云 API 请求拦截代理（Cloudflare Cloud Workload Security）、单纯多模型推理网关上架（Vercel AI Gateway 接入 HappyWan）、国产芯片推理降本（MiniMax M4 昇腾部署）、纯公司 IPO 传闻（DeepSeek）及纯本地 CLI 调试工具均不混入核心 AaaS 条目，统一归入下方邻近观察池。

## 日期未确认

- **`Fennec` — 多机常驻编码 Agent 宿主平台（官网无发布日期）**：[`Fennec`](https://runfennec.com/) 于 Show HN 亮相（[`HN #50840570`](https://news.ycombinator.com/item?id=50840570)，`2026-12-11 00:42 +08:00`），支持混合云端电脑与闲置 Mac 统一运行 Claude Code/Codex/Pi/Grok Build 并提供三档本地权限审批，因官网落地页未标注日期列为待核（详见开源专题页）。
- **`Relay` — 容器外强校验后台编码/Lean 证明系统（官网无发布日期）**：[`Relay`](https://seanre.id/relay/) 于 Show HN 亮相（[`HN #50841390`](https://news.ycombinator.com/item?id=50841390)，`2026-12-11 01:43 +08:00`），将代码修改与预算/验收规则物理隔离在云端容器内外直至全部测试通过才提交 PR，官网未标日期（详见开源专题页）。
- **Anthropic 新版 Projects 强制切换与 Replicate 下线 404 状态跟踪**：12 月 10 日社区在 [`r/claude`](https://www.reddit.com/r/claude/comments/1yhfu7l/new_projects_and_threads_are_awful_will_not_renew/) 与 [`claude-code#116237`](https://github.com/anthropics/claude-code/issues/116237) 集中反映客户端已触及新版 Projects 强制迁移且经典项目失共享权限，但官方仍未公布正式变更说明；另有开发者反馈 [`replicate.com/anthropic` 返回 404](https://www.reddit.com/r/Anthropic/comments/1yhgwx9/anthropic_gone_from_replicate/)，下线准确日期尚未公告（详见 Claude 专题页）。

## 未证实传闻

- **`ChatGPT Dots` 小范围测试主动外呼电话（来源：1 家科技媒体 `9to5Mac` 报道，OpenAI 官方尚未确认）**：[`9to5Mac`](https://9to5mac.com/2026/12/09/openai-is-testing-a-chatgpt-feature-for-people-who-avoid-phone-calls/) 称 OpenAI 正向少数用户测试让 Dots 主动向外拨打电话并强制声明 AI 身份，官方无帮助文档或上线公告（详见 OpenAI 专题页）。
- **`GPT-6.2 Cyber` 硬件固件二进制扫描付费服务（来源：1 家财经媒体 `Fortune` 报道大会演示，官方无文档与报价）**：[`Fortune`](https://fortune.com/2026/12/08/openai-is-launching-a-binary-scanning-service-to-help-businesses-find-hidden-security-flaws-in-hardware-devices/) 称总裁 Greg Brockman 演示以 `GPT-6.2 Cyber` 扫描硬件固件并拟联合 Dell/Cisco/Nvidia 商业化，但官方 API 模型页返回 404（详见 OpenAI 专题页）。
- **`GPT-6.3 Astra` 与 `Persistent` 代理模式（来源：X 单线爆料账号及 Reddit 讨论，经开源代码核查未实证）**：网传企业端出现 `gpt-6.3-astra` 与持续代理模式，[`OrcaRouter 源码核查`](https://www.orcarouter.ai/blog/gpt-6-3-astra-persistent-reasoning-leak) 查明公开 `openai/codex` 模型目录无 `6.3` 记录且 `Persistent` 仅为指令驱动预算模式，官方无任何发布（详见 OpenAI 专题页）。

## 邻近信号观察池

### 社区运维、配额与可靠性摩擦（观察池）

- **OpenAI 多端可靠性与共享限额反弹**：论坛持续新增长期用户抗议信（[`#1429272`](https://community.openai.com/t/an-open-letter-to-openai-from-a-long-term-chatgpt-subscriber/1429272)）反对 Chat/Work/Codex 共享配额；客户端侧爆出 [macOS ChatGPT Work 持续卡死重连](https://community.openai.com/t/chatgpt-work-stuck-on-reconnecting-to-this-computer-on-macos-workarounds-and-discussion/1428810)、[Windows Codex Desktop Pro 版 8 分钟停滞](https://community.openai.com/t/case-21682951-codex-desktop-on-windows-recurring-capacity-errors-and-eight-minute-stalls-on-pro/1428961) 及 [`r/codex` 反馈 Codex Security 配额恢复后未保留检查点从头重扫](https://www.reddit.com/r/codex/comments/1yhjd6g/codex_security_is_buggy_now/)（详见 OpenAI 专题页）。
- **Anthropic 并行子代理配额与会话留存焦虑**：[`claude-code#116200`](https://github.com/anthropics/claude-code/issues/116200) 报告自 12 月 10 日起并行子代理耗额骤增，针对默认 30 天本地会话清理的备份工具 [`0xSero/claude-exit`](https://github.com/0xSero/claude-exit) 登上 HN（详见 Claude 专题页）。

### PaaS 安全控制面、MaaS 底座与生态动态

- **PaaS 云工作负载策略拦截**：[Cloudflare Cloud Workload Security（Beta）](https://blog.cloudflare.com/introducing-cloud-workload-security/) 将 Rego 策略代理内嵌进开发者、CI/CD 与工作负载访问 AWS/GCP/Cloudflare API 的请求路径，在危险云资源生成前拦截报错，可作为托管编码/运维 Agent 的外围云权限防线。
- **MaaS 网关与国产推理降本**：[Vercel AI Gateway 上线阿里 HappyWan](https://vercel.com/changelog/happywan-and-happywan-prime-now-available-on-ai-gateway)；[MiniMax M4 在昇腾 950DT 与平头哥真武 M890 完成部署](https://www.cls.cn/detail/2559334)（称全国产 SSD 方案降本 99.4%）；[DeepSeek 传以 2500 亿美元估值筹备上海 IPO](https://maccus.fr/en/deepseek-ipo-250-billion/)（详见开源专题页）。
- **Agent 供应链与新兴 SaaS 观察**：[GitLab 19.2+ 页面硬编码隐藏 `gl-hidden` AI 提示指令](https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/)引发社区对隐式引导编码 Agent 的安全警觉（详见开源专题页）；AI 员工平台 [Viktor 批量发表 Claude Agent Harnesses 对比长文](https://viktor.com/blog/agent-harnesses-with-claude-explained)。

## 趋势研判

1. **AaaS 价值重心正从“单次执行成功率”转向“跨周期在线失败归因与成本精细核算”**：AWS AgentCore Continuous Insights 用恒定 ID 追踪线上失效模式收敛率、Claude Platform Admin API 开放 Project Tags 按项目归因成本、GitHub 推出 Programmatic Tool Calling 降往返开销，表明企业采购托管 Agent 已进入 FinOps 与 SRE 可观测深水区。
2. **托管 Agent 入口与企业数据本体/工作流深度合拢**：Databricks Genie for Financial Services、Google Cortex 7.1 与 Antigravity 托管 Looker MCP、千问办公餐饮版及致远互联 CoMi OG 说明，单纯接入通用大模型工具已不足以满足合规业务需求，“企业本体定义 + 既有 SaaS 写回 + 权限血缘审计”正成为商业化护城河。
3. **可用性抖动与“个人版 vs 企业版”护栏落差倒逼渐进式权限设计**：过去 24 小时 OpenAI、Grok Bot 与 Anthropic 接连发生云端事故，加上腾讯 WorkBuddy 误删风波与字节扣子并轨 TRAE 轻量版的过渡期报错，印证多端调度与高危操作必须配齐可回滚快照、分级权限隔离与本地/云端故障退路。

## 来源链接

- [Claude Changelog：Claude Duet 退出研究预览](https://claude.com/changelog/claude-duet-out-of-research-preview)
- [Anthropic Resources：Claude Duet 开放与云端电脑/Claude Code 联动](https://claude.com/resources/articles/claude-duet-waitlist-lifted)
- [Claude Platform Release Notes（12 月 10 日 Project Tags Beta 与 Batch OTel）](https://platform.claude.com/docs/en/release-notes/overview)
- [Claude Code v2.1.345 Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.345)
- [Claude Agent SDK TypeScript v0.3.345 Release Notes](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.345)
- [Claude Agent SDK Python v0.2.191 Release Notes](https://github.com/anthropics/claude-agent-sdk-python/releases/tag/v0.2.191)
- [anthropic-cli v2.19.0 Release Notes](https://github.com/anthropics/anthropic-cli/releases/tag/v2.19.0)
- [Claude Status：12 月 11 日早间 22 分钟模型与 Cowork/Code 故障](https://stspg.io/pdz23zjf7lbg)
- [AWS ML Blog：Amazon Bedrock AgentCore Continuous Insights 在线失败跟踪](https://aws.amazon.com/blogs/machine-learning/track-agent-failures-with-continuous-insights-in-amazon-bedrock-agentcore/)
- [AWS ML Blog：Jamf 基于 AgentCore Runtime 重构多区域企业助手](https://aws.amazon.com/blogs/machine-learning/how-jamf-built-an-agentic-ai-assistant-with-amazon-bedrock-agentcore/)
- [AWS ML Blog：Databox 使用 AgentCore Memory 落地长期隔离记忆](https://aws.amazon.com/blogs/machine-learning/how-databox-built-personalization-into-genie-with-amazon-bedrock-agentcore-memory/)
- [AWS What's New：AWS Quick 扩展至欧洲（巴黎）区域](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-available-europe-paris-region/)
- [AWS What's New：AWS Quick 扩展至南美（圣保罗）区域](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-available-in-south-america-sao-paulo-region/)
- [AWS What's New：AWS Quick 扩展至亚太（孟买）区域](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-asia-pacific-mumbai-region/)
- [Databricks Newsroom：推出 Genie for Financial Services](https://www.databricks.com/company/newsroom/press-releases/databricks-launches-genie-financial-services)
- [GitHub Changelog：GitHub Copilot Programmatic Tool Calling 公测](https://blog.github.com/changelog/2026-12-10-programmatic-tool-calling-in-github-copilot/)
- [GitHub Changelog：Issue Artifacts 正式 GA](https://blog.github.com/changelog/2026-12-10-issue-artifacts-ga/)
- [OpenAI Codex rust-v0.177.0 Release Notes](https://github.com/openai/codex/releases/tag/rust-v0.177.0)
- [OpenAI Codex Security npm-v0.13.0 Release Notes](https://github.com/openai/codex-security/releases/tag/npm-v0.13.0)
- [OpenAI mcp-extensions node-v0.2.2 Release Notes](https://github.com/openai/mcp-extensions/releases/tag/node-v0.2.2)
- [OpenAI Help Center：GPTs in ChatGPT（12 月 11 日标准退场窗口）](https://help.openai.com/en/articles/8554407-gpts-in-chatgpt)
- [OpenAI Status：12 月 10 日 ChatGPT Web 与 Codex Web 68 分钟 403 故障](https://status.openai.com/api/v2/incidents.json)
- [Lockheed Martin：全员扩展部署集成 Chat/Work/Codex 的 ChatGPT Desktop](https://news.lockheedmartin.com/2026-12-10-Lockheed-Martin-and-OpenAI-Expand-Collaboration-to-Accelerate-Productivity-and-Support-National-Security)
- [Quest Diagnostics：接入 ChatGPT Health 提供化验查询与预约](https://newsroom.questdiagnostics.com/2026-12-10-Quest-Diagnostics-Expands-Access-to-Lab-Results-and-Patient-Scheduling-Through-ChatGPT)
- [OpenAI Research：CryoAnalysisBench 验证断网 Codex 容器科研编程](https://openai.com/index/reconstructing-molecular-structures-with-ai/)
- [Devin Release Notes（12 月 9–10 日 Enterprise、Teams 与扫描触发更新）](https://docs.devin.ai/release-notes/overview)
- [Grok News：SpaceXSI 入选 IDC MarketScape Agentic Coding 领导者](https://grok.com/news/idc-marketscape-leader-agentic-coding-software-engineering-technologies)
- [Grok Build Changelog：Desktop 3.33（跨窗口同步、SSH 分支与 Continue on）](https://grok.com/product/build/changelog#desktop-v3.33)
- [cursor/plugins PR #1497：批量合入 7 个 OAuth DCR 托管 MCP 插件](https://github.com/cursor/plugins/pull/1497)
- [cursor/plugins PR #1498：合入 3 个第三方托管 MCP 插件](https://github.com/cursor/plugins/pull/1498)
- [cursor/plugins PR #1499：合入 SOTA2、ASINRating、GroceryPulse 与 Salsmart MCP](https://github.com/cursor/plugins/pull/1499)
- [cursor/plugins PR #1500：合入 Podtyper 托管 MCP 插件](https://github.com/cursor/plugins/pull/1500)
- [Cursor Status：Grok Bot 12 月 10 日晚故障记录](https://status.cursor.com/api/v2/incidents.json)
- [Cursor Forum：Grok Bot 1.10.0 审批异常反馈](https://forum.cursor.com/t/1-10-0-causes-approval-related-issues/180338)
- [Cursor Forum：呼吁个人账号间共享 Bots 机制](https://forum.cursor.com/t/shared-bots-or-lightweight-teams-between-personal-accounts/180453)
- [Google Blog：Chrome Gemini Skills 新增参考文件与自动触发](https://blog.google/products-and-platforms/products/chrome/gemini-chrome-skills-update/)
- [Google Cloud Blog：Cortex Framework 7.1 与 Operational Data Engine 预览](https://cloud.google.com/blog/products/data-analytics/whats-new-with-cortex-framework-ground-gemini-agents-faster/)
- [Google Cloud Blog：Antigravity 正式 GA 托管 Looker MCP 插件](https://cloud.google.com/blog/products/business-intelligence/build-and-query-looker-from-antigravity-with-new-plugin/)
- [Google Cloud Blog：政企自主 Agent 安全威胁防御](https://cloud.google.com/blog/topics/public-sector/securing-the-agentic-era-against-complex-threats/)
- [Google AI 论坛：12 月 11 日 Antigravity 账号受限新帖](https://discuss.ai.google.dev/t/google-antigravity-account-restricted/212219)
- [Snowflake Docs：托管 MCP Server 长耗时代理自动转入后台执行](https://docs.snowflake.com/en/release-notes/2026/other/2026-12-08-mcp-agent-tool-wait)
- [Snowflake Docs：Cortex Agents for Slack（Preview）](https://docs.snowflake.com/en/release-notes/2026/other/2026-12-08-cortex-agents-slack-preview)
- [Snowflake Docs：App Runtime 应用隔离与 serverless 水平扩缩容预览](https://docs.snowflake.com/en/release-notes/2026/other/2026-12-09-horizon-catalog-connectors-stable-egress-ips)
- [Vercel Changelog：Vercel Board 支持 MCP Events](https://vercel.com/changelog/vercel-board-now-supports-mcp-events)
- [Vercel Changelog：Factory 接入 Vercel AI Gateway 额度结算](https://vercel.com/changelog/use-your-ai-gateway-credits-in-factory)
- [Amp Chronicle：Honeycomb 迁入 Amp 云端 Orbs 的半年实战](https://ampcode.com/notes/amp-at-honeycomb)
- [TRAE 轻量版官方文档中心（原 docs.coze.cn 今日切换上线）](https://docs.coze.cn/)
- [TRAE 编程轻量版站点（code-lite.trae.cn 升级提示页）](https://code-lite.trae.cn/)
- [TRAE 官方社区 #611443：12 月 11 日反馈并轨引导缺失与轻量版 404](https://forum.trae.cn/t/topic/611443)
- [TRAE 官方社区 #611279：升级 TRAE CN 后历史会话丢失反馈](https://forum.trae.cn/t/topic/611279)
- [TRAE 官方社区 #611470：TRAE CN 3.4.32 任务打开报网络错误](https://forum.trae.cn/t/topic/611470)
- [中新网广东：百度智能云发布企业智能体五级模型与百度搭子 Harness](http://www.gd.chinanews.com.cn/2026/2026-12-10/451141.shtml)
- [中国青年网：百度智能云联合广州联通推五大行业方案](https://news.youth.cn/jsxw/202612/t20261210_17008756.htm)
- [36氪：阿里巴巴正式上线千问办公餐饮版](https://36kr.com/newsflashes/4105861377181191)
- [潮新闻：千问办公餐饮版打通跨平台多门店 SaaS](https://tidenews.com.cn/news.html?id=3637870)
- [Qoder CLI Changelog（12 月 10 日 1.1.110 修复 MCP 与 BYOK 权限）](https://changelog.qoder.com/zh/cli)
- [QoderWake Changelog（12 月 9 日 1.2.31 直调就绪连接器）](https://changelog.qoder.com/zh/qoderwake)
- [新浪科技：网友吐槽腾讯 WorkBuddy 误删一天工作与答错解封题](https://finance.sina.cn/tech/2026-12-10/detail-inkcrnar8890852.d.html)
- [观察者网：WorkBuddy 干活翻车热议与千万日活/5 亿美元年化披露](https://www.guancha.cn/CaiJing/2026_12_11_911948.shtml)
- [i黑马：WorkBuddy 企业版与个人版安全护栏差异讨论](http://www.iheima.com/article-405354.html)
- [36氪：网易发布国内首个基于 DSH 的 AI 办公产品 LobsterAI 3.0](https://36kr.com/newsflashes/4105857857996552)
- [Pandaily：LobsterAI 3.0 移动端远程控管迁入 DeepSeek Harness](https://pandaily.com/netease-youdao-lobsterai-3-deepseek-harness-mobile-app)
- [网易有道 LobsterAI 官网（基于 DSH 的开源桌面与多 IM 远程派单）](https://lobsterai.youdao.com/)
- [人民网：致远互联发布 CoMi 3.0 Harness 企业边界治理平台](http://finance.people.com.cn/n1/2026/1210/c1004-40849182.html)
- [MaxKB 官方博客：发布 v3.0.0（AI 工作流、门户 MCP 与用户 Token 配额）](https://www.maxkb.cn/blog/maxkb-v3-release)
- [ChatCut 更新日志（12 月 10 日 0.12.13 与跨端共享资源库）](https://chatcut.io/zh/docs/changelog/2026-12-10-nano-banana-3-desktop-0-12-13-darkroom-color-pancake-x-articles)
- [Earendil Blog：正式推出 Radius 会员与托管推理/MCP 管理层](https://earendil.com/posts/radius/)
- [Pi Coding Agent v1.9.1 Release Notes](https://github.com/earendil-works/pi/releases/tag/v1.9.1)
- [HubSpot Engineering：从 WASM 沙盒迁至持久化云端 Dev Container](https://hubspot.engineering/blog/giving-agents-a-real-computer/)
- [OpenHands v1.53.0 Release Notes](https://github.com/OpenHands/OpenHands/releases/tag/v1.53.0)
- [Vercel Eve eve@1.11.0 Release Notes](https://github.com/vercel/eve/releases/tag/eve%401.11.0)
- [arXiv:2612.13801：MiniMax Code 8 款编码 Harness 帕累托效率报告](https://arxiv.org/abs/2612.13801)
- [Fennec 官网（跨云端与本地 Mac 多机常驻 Agent 宿主，日期未确认）](https://runfennec.com/)
- [Show HN #50840570：Fennec 开源常驻编码 Agent 宿主发布时间记录](https://news.ycombinator.com/item?id=50840570)
- [Relay 官网（断网容器执行与容器外校验后台 PR 代理，日期未确认）](https://seanre.id/relay/)
- [Show HN #50841390：Relay 云端后台编码代理发布时间记录](https://news.ycombinator.com/item?id=50841390)
- [Reddit r/claude：12 月 10 日新版 Projects 强制切换争议](https://www.reddit.com/r/claude/comments/1yhfu7l/new_projects_and_threads_are_awful_will_not_renew/)
- [claude-code#116237：经典项目切换后失去协同共享能力](https://github.com/anthropics/claude-code/issues/116237)
- [Reddit r/Anthropic：反馈 Replicate 平台 Anthropic 主页返回 404](https://www.reddit.com/r/Anthropic/comments/1yhgwx9/anthropic_gone_from_replicate/)
- [9to5Mac：传闻 OpenAI 小范围测试 Dots 主动外呼电话（单源）](https://9to5mac.com/2026/12/09/openai-is-testing-a-chatgpt-feature-for-people-who-avoid-phone-calls/)
- [Fortune：传闻 OpenAI 拟推 GPT-6.2 Cyber 固件扫描服务（单源）](https://fortune.com/2026/12/08/openai-is-launching-a-binary-scanning-service-to-help-businesses-find-hidden-security-flaws-in-hardware-devices/)
- [OrcaRouter：核查 GPT-6.3 Astra 与 Persistent 模式传闻无发布实证](https://www.orcarouter.ai/blog/gpt-6-3-astra-persistent-reasoning-leak)
- [OpenAI Community：长期订阅者公开信继续抗议共享使用限额](https://community.openai.com/t/an-open-letter-to-openai-from-a-long-term-chatgpt-subscriber/1429272)
- [OpenAI Community：macOS ChatGPT Work 持续卡死重连](https://community.openai.com/t/chatgpt-work-stuck-on-reconnecting-to-this-computer-on-macos-workarounds-and-discussion/1428810)
- [OpenAI Community：Windows Codex Desktop Pro 版 8 分钟停滞反馈](https://community.openai.com/t/case-21682951-codex-desktop-on-windows-recurring-capacity-errors-and-eight-minute-stalls-on-pro/1428961)
- [Reddit r/codex：Codex Security 配额恢复后丢进度重扫](https://www.reddit.com/r/codex/comments/1yhjd6g/codex_security_is_buggy_now/)
- [claude-code#116200：反馈 12 月 10 日起并行子代理额度消耗剧增](https://github.com/anthropics/claude-code/issues/116200)
- [GitHub：claude-exit 备份工具折射 30 天本地会话清理焦虑](https://github.com/0xSero/claude-exit)
- [Cloudflare Blog：推出 Cloud Workload Security（Beta）事前策略拦截](https://blog.cloudflare.com/introducing-cloud-workload-security/)
- [Vercel Changelog：AI Gateway 上线 HappyWan（邻近 MaaS 路由）](https://vercel.com/changelog/happywan-and-happywan-prime-now-available-on-ai-gateway)
- [财联社：MiniMax M4 在昇腾 950DT 与真武 M890 部署降本 99.4%](https://www.cls.cn/detail/2559334)
- [MACCUS / Reuters：报道 DeepSeek 拟以 2500 亿美元估值筹备上海 IPO](https://maccus.fr/en/deepseek-ipo-250-billion/)
- [DeraPage：GitLab 19.2+ 注入隐藏 gl-hidden AI 指令争议](https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/)
- [Viktor Blog：AI 员工平台批量发文拆解 Claude Agent Harnesses](https://viktor.com/blog/agent-harnesses-with-claude-explained)

## 采集状态

- 时间窗（Asia/Shanghai）：主窗 `2026-12-10 11:00 +08:00` – `2026-12-11T11:22:28+08:00`（辅以 24–72h 补遗观察池与同日跨专题核对）。
- 强制核查记录：
  - **Cognition Devin**：`docs.devin.ai/release-notes/overview` 12 月 9–10 日双批次有新增；`cognition.ai/blog`、`devin.ai/blog`、`docs.devin.ai/cli/changelog/stable`（最新 12 月 9 日 `v3000.17.16`）、`devin.ai/pricing` 与 `status.devin.ai` 本窗口无新增。
  - **xAI / Grok / Cursor**：`grok.com/news`（IDC MarketScape 领导者）、`grok.com/product/build/changelog#desktop-v3.33`（12 月 9 日补遗）、`cursor/plugins`（4 批新增托管 MCP PR）、`status.cursor.com`（Grok Bot 晚间故障）及 `forum.cursor.com` 有新增；`x.ai/news`（浏览器核验）、`grok.com/product/bot/changelog`、`grok.com/product/api/changelog`、`docs.x.ai/developers/release-notes`、`grok.com/pricing` 与 `cursor.com/changelog` 无新增；`status.x.ai/api/v2/summary.json` 返回 HTTP 404。
  - **Coding Agent / Harness 边界**：Pi `v1.9.1` 正式上线 Radius 托管推理/MCP 管理层；DSH 由网易 LobsterAI 3.0 商用落地；Cline（`cline.bot/cloud`）、OpenCode、Aider、Continue、Roo Code 本窗口无新云端 AaaS 发行。
- 跨专题对齐：已核对同日 `claude.json`、`openai.json` 与 `open-source.json` 并标注 `详见 Claude/OpenAI/开源专题页`。
- 候选筛选与验证：`candidateCount = 148`，去重与边界收敛后保留 `94` 条；配图 URL 经 `curl -sIL` 与二进制校验确认 `HTTP/2 200`、`content-type: image/png`（`1152x576`）。

今日扫描完成，共 94 条动态，重点：Anthropic Claude Duet 退出研究预览并向 150+ 国家开放、AWS Bedrock AgentCore 上线 Continuous Insights 在线失败跟踪与生产案例、Databricks 发布 Genie for Financial Services、GitHub Copilot 公测编程式工具调用与 GA Issue Artifacts、字节扣子今日进入 TRAE 轻量版切换窗口（含社区切换摩擦反馈），以及百度智能云发布五级模型与“百度搭子”Harness、网易 LobsterAI 3.0 切换 DSH 引擎及腾讯 WorkBuddy 误删风波。

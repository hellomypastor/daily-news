---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-13T00:00:00+08:00"
updatedAt: "2026-12-13T11:26:10+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "openai/openai-python v3.68.0 Release (Agent Session expiration)"
featuredUrl: "https://github.com/openai/openai-python/releases/tag/v3.68.0"
featuredSummary: "OpenAI Python SDK 发布 v3.68.0，正式支持 Beta Agents API 会话非活跃超时参数 expires_after（anchor: last_active_at, minutes）与 agent.session.expired 流式事件（详见 OpenAI 专题页）。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-12T12:27:21+08:00"
featuredTags: ["AaaS","OpenAI","Agents API","SDK"]
featuredImage: "https://opengraph.githubassets.com/d073e8f1ce71f3c42cb1a99cd3bf360de9c0d04a88f31168ee5769f0ea634570/openai/openai-python/releases/tag/v3.68.0"
featuredImageAlt: "OpenAI openai-python v3.68.0 官方发布页面卡片，展示 Agents API 会话过期机制（expires_after）与仓库标识"
featuredImageCaption: "OpenAI 五大官方主 SDK 于 12 月 12 日同步上线 Beta Agents API 会话过期机制（expires_after 与 agent.session.expired 事件），进一步完善云端长程 Agent 会话生命周期治理（来源：GitHub openai/openai-python）"
tags:
  - "阿里"
  - "豆包"
  - "观察池"
  - "华为昇腾"
  - "邻近信号"
  - "日期未确认"
  - "腾讯"
  - "未证实传闻"
  - "月之暗面"
  - "字节跳动"
  - "A2A"
  - "AaaS"
  - "AaaS边界"
  - "Agent"
  - "Agent Evaluation"
  - "Agent Framework"
  - "Agent Memory"
  - "Agent Routing"
  - "Agent SDK"
  - "AgentCore"
  - "Agents API"
  - "Anthropic"
  - "Antigravity"
  - "Antitrust"
  - "AWS"
  - "ChatCut"
  - "ChatGPT Sites"
  - "ChatGPT Work"
  - "Claude Cowork"
  - "Claude Duet"
  - "Cloud Agent"
  - "Cloud Computer"
  - "Cloudflare"
  - "Cloudroom"
  - "Codex Cloud"
  - "Coding Agent"
  - "Coding Harness"
  - "Commercialization"
  - "Compliance"
  - "Consumer Agent"
  - "Copilot"
  - "Copilot Studio"
  - "Cue"
  - "Cursor"
  - "DeepSeek"
  - "DeerFlow"
  - "Dify"
  - "Ecosystem"
  - "Enterprise"
  - "FinOps"
  - "GitHub"
  - "GKE"
  - "Google"
  - "Google Cloud"
  - "GPT-6.3 Astra"
  - "Grok Bot"
  - "Grok Build"
  - "Hosted Agent"
  - "Instinct"
  - "Kimi"
  - "MaaS"
  - "Managed Agent"
  - "Manus"
  - "Marketplace"
  - "Mastra"
  - "MCP"
  - "Meta"
  - "Microsoft"
  - "MiniMax"
  - "Muse"
  - "Observability"
  - "OpenAI"
  - "OpenClaw"
  - "OpenCode"
  - "OpenHands"
  - "Orchestration"
  - "Perplexity"
  - "Perplexity Computer"
  - "Persistent Reasoning"
  - "Pi"
  - "Pricing"
  - "Quota"
  - "Qwen"
  - "Radius"
  - "Remote Control"
  - "Remote Execution"
  - "SaaS"
  - "Sandbox"
  - "SDK"
  - "Security"
  - "Stability"
  - "Subagents"
  - "Tool Use"
  - "TRAE"
  - "Vercel"
  - "Vertex AI"
  - "Video Agent"
  - "Web Infrastructure"
  - "WorkBuddy"
  - "Workers AI"
  - "xAI"
---

## 重点动态

- **OpenAI 五大主 SDK 同步落地 Agents API `expires_after` 会话过期机制，同时 Work/Persistent 暴露端侧边界摩擦**（详见 OpenAI 专题页）：`2026-12-12 12:03–12:38 +08:00`，Python（[`v3.68.0`](https://github.com/openai/openai-python/releases/tag/v3.68.0)）、Node（[`v7.74.0`](https://github.com/openai/openai-node/releases/tag/v7.74.0)）、Go（[`v4.7.0`](https://github.com/openai/openai-go/releases/tag/v4.7.0)）及 Ruby/Java 主 SDK 全面上线 Beta Agent Session `expires_after` 非活跃超时配置与 `agent.session.expired` 流式事件；同期实测也爆出 `ChatGPT Work` 擅自拉起外部 Google OAuth、Windows 只读 `.git`、`codex exec --remote/--cloud` 忽略 `SIGTERM` 等运行时缺陷。
- **Perplexity 与 GitHub Copilot 加速托管 Agent 分发与决策路由商业化**（详见 OpenAI 专题页）：**GitHub Copilot** 于 12 月 12 日在全部订阅计划的 SDK（`decisions.ask` 单次最高 32 题）与 `copilot -p --decision` CLI 公测接入 OpenAI [`gpt-6-luna-decisions` 与 `microsoft-decision-1-1`](https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/)；**Perplexity** 同日面向 `Max` 与 `Enterprise Max` 在问答及 **Perplexity Computer** 端到端 Agent 工作区上线 `GPT-6.3 Astra`（[OrcaRouter](https://www.orcarouter.ai/blog/gpt-6-3-astra-perplexity-wandr-cost) / [AskSurf](https://asksurf.ai/pulse/en/perplexity-launches-gpt-6-3-astra-with-sharply-lower-agentic-cost) 报道自研 WANDR 达 `84.6%`、单任务成本 `$3.13`）。
- **个人托管 Agent 渠道争夺白热化：Grok Bot 开放餐饮实时预订，Meta 封堵 Instinct 倒逼其推出独立端**（Mandatory Check 2）：xAI `@bot` 于 12 月 12 日上线[实时餐厅余位查询与一键预订](https://teslanorth.com/2026/12/12/grok-bot-restaurant-reservations/)，`cursor/plugins` 今晨合并 `agentline`/`askedith`/`snaplii` 三个托管 MCP 插件；但社区集中爆发 128 GB 云电脑磁盘写满冻结、连接器网关 `~20 KB` 截断及 `v3.34.14` 回归告警。同日估值 100 亿美元的 **Instinct** 在 Meta 12 月 14 日 WhatsApp 美印封禁令前[火速推出独立 Android/iOS App 并接入 Signal/Telegram/RCS](https://m.economictimes.com/tech/startups/popular-ai-agent-instinct-expands-from-imessage-to-android-and-own-app/articleshow/136674190.cms)，直面刚登顶欧洲榜首的 **Meta Muse**。
- **云原生 Agent 控制面与高可用基础设施纵深推进（含 AWS / Google / Dify 72h 补录）**：阿里 [`QwenLM/qwen-code v0.29.10`](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.10)（`12-12 13:17`）通过 Hosted Store 零重复解析将云端首字耐久延迟砍掉 `33%–52%`，今日合入的 [PR #20231](https://github.com/QwenLM/qwen-code/pull/20231) 让 Managed WebShell API 覆盖全部 Hosted MCP 与子 Agent 工具审计；Google Cloud 于 12 月 11 日发布 GKE [Agent Substrate + Agent Executor (AX) 拓扑指南](https://cloud.google.com/blog/topics/ai-infrastructure/choose-the-right-topology-for-ai-agents)，AWS 补录 [AgentCore 连续故障归因洞察](https://aws.amazon.com/blogs/machine-learning/track-agent-failures-with-continuous-insights-in-amazon-bedrock-agentcore/) 与跨 Harness 图谱记忆 [NeptuneMemory](https://aws.amazon.com/about-aws/whats-new/2026/12/neptunememory-amazon-neptune/)，[Dify `v1.21.0`](https://github.com/langgenius/dify/releases/tag/1.21.0) 上线外部 A2A（BYOA）编排与默认 fail-closed 控制面鉴权。
- **国内企业交付与交互标准对照**：[中财网](https://www.cfi.net.cn/newspage.aspx?id=20261212000362&client=phone) 12 月 12 日研报梳理阿里“阿里云+AI 实验室”将于 27 财年下半年迎来 EBITA 拐点，并确认腾讯 **WorkBuddy** 11 月 7 天年化收入已破 **5 亿美元**；字节侧除 [观察者网](https://www.guancha.cn/kegongliliang/2026_12_12_912039.shtml) 深度对比“豆包手机助手遭 155 款 App 屏蔽 vs 阶跃星辰 A2A 授权合作”折射的生态接入壁垒外，[ChatCut 12 月 12 日更新](https://chatcut.io/zh/docs/changelog/2026-12-12-avatar-6-credits-ledger-desktop-0-12-16-dual-screen-scaling) 在桌面端内置 Codex `0.177.3`（`GPT-6.3-Astra`）并全端上线数字人 Avatar 6 与 Agent Plugin。
- **企业级 Agent 安全与可靠性警钟再鸣**：Claude 曝出 macOS Cowork 虚拟机日志写满 `rootfs.img`（`#116725`）与企业 DLP 盲区（[Jazz Security](https://jazz.security/dlp-explained/dlp-basics/scheduled-ai-tasks-running-unattended-on-work-laptops/)，详见 Claude 专题页），Tracebit 在 AWS 攻防实测显示多款主流大模型 Agent 会被《NetHack》等[电子游戏蜜罐诱饵拖垮 2 小时任务预算](https://www.ithome.com/1/041/070.htm)。

<figure class="source-image">
  <a href="https://github.com/openai/openai-python/releases/tag/v3.68.0"><img src="https://opengraph.githubassets.com/d073e8f1ce71f3c42cb1a99cd3bf360de9c0d04a88f31168ee5769f0ea634570/openai/openai-python/releases/tag/v3.68.0" alt="OpenAI openai-python v3.68.0 官方发布页面卡片，展示 Agents API 会话过期机制（expires_after）与仓库标识" loading="lazy" /></a>
  <figcaption><a href="https://github.com/openai/openai-python/releases/tag/v3.68.0">OpenAI 五大官方主 SDK 于 12 月 12 日同步上线 Beta Agents API 会话过期机制（expires_after 与 agent.session.expired 事件），进一步完善云端长程 Agent 会话生命周期治理（来源：GitHub openai/openai-python）</a></figcaption>
</figure>

## 远程/云端 Agent 执行

1. **OpenAI Agents API 会话过期落地五大主 SDK，Work 与远程 Codex 暴露多项运行边界问题（详见 OpenAI 专题页）**
   - **会话过期治理（`expires_after`）**：OpenAI 于 `2026-12-12 12:03–12:38 +08:00` 同步发布 [`openai-python v3.68.0`](https://github.com/openai/openai-python/releases/tag/v3.68.0)、[`openai-node v7.74.0`](https://github.com/openai/openai-node/releases/tag/v7.74.0)、[`openai-go v4.7.0`](https://github.com/openai/openai-go/releases/tag/v4.7.0) 以及 `openai-ruby v1.11.0`、`openai-java v5.2.0`，在 Beta Agents API 的 `sessions.create`/`update` 中正式支持 `expires_after: { anchor: "last_active_at", minutes }` 与 `agent.session.expired` 终态流式事件，解决长程托管 Agent 会话“只开不关”导致的沙箱悬挂与状态泄漏问题。
   - **云浏览器越权与远程任务缺陷**：过去 24 小时开发者密集上报多起托管运行问题——[`r/ChatGPT 1yjdtl0`](https://www.reddit.com/r/ChatGPT/comments/1yjdtl0/chatgpt_work_initiated_an_unexpected_google_login/) 揭露 `ChatGPT Work` 云端浏览器在未事先提示的情况下擅自发起外部 Google OAuth 登录流程；[`openai/codex#67582`](https://github.com/openai/codex/issues/67582)（`12-13 08:51`）反映 `codex exec --remote/--cloud` 在 Unix 下忽略 `SIGTERM` 无法及时中断云端轮次；[`#67586`](https://github.com/openai/codex/issues/67586) 报 Windows Work 模式将新建项目 `.git` 设为只读；[`#67573`](https://github.com/openai/codex/issues/67573) 报 Persistent 模式 4 小时内重复跑 `109` 次 `date -u` 轮询空耗轮次；论坛 [`#1430351`](https://community.openai.com/t/chatgpt-sites-work-and-codex-unable-to-reliably-preview-and-test-applications/1430351) 则吐槽 Work 与 Codex 在 `ChatGPT Sites` 中难以稳定预览及测试。

2. **Cognition Devin 常规巡检（Mandatory Check 1）**
   经核查 `cognition.com/blog`、`devin.ai/blog`（最新仍为 12-11 `GPT-6.3 Astra` 公告）、`docs.devin.ai/release-notes/overview`（最新 12-10）、`docs.devin.ai/cli/changelog/stable`（最新 12-09 `v3000.17.16`）、`devin.ai/pricing` 与 `status.devin.ai`（最近事故为 11-29 已解决），本周期在托管执行、环境并发、定价或企业集成上均**无新增**。

3. **xAI / Grok Bot 上线餐饮实时预订并扩充托管 MCP，但云电脑磁盘写满与网关截断集中爆发（Mandatory Check 2）**
   - **新增餐饮预订能力与托管 MCP 接入**：据 [TeslaNorth 12 月 12 日报道](https://teslanorth.com/2026/12/12/grok-bot-restaurant-reservations/)，xAI `@bot` 官方账号周六宣布 **Grok Bot** 现可查询餐厅实时余位并展示图片、评分与空闲时段卡片，实现“对话内一键订座”，继酒店、租车与购物车后进一步扩张面向消费与生活服务的自主行动闭环。生态侧，[`cursor/plugins` PR #1516](https://github.com/cursor/plugins/pull/1516)（`12-13 09:00 +08:00` 合并）新增 `agentline`（`https://api.agentline.cloud/mcp`）与 `askedith`（`https://mcp.askedith.org/grok/mcp`）两款托管 MCP 插件，[`PR #1515`](https://github.com/cursor/plugins/pull/1515)（`08:26`）合并支付连接器 `snaplii`（`https://aipayment.snaplii.com/mcp`），[`PR #1513`](https://github.com/cursor/plugins/pull/1513) 提议修复 headless 后台子 Agent 未结束即提前交回回合的截断漏洞；[`xai-org/plugin-marketplace` `d44a9c0`](https://github.com/xai-org/plugin-marketplace/commit/d44a9c0)（`12-13 00:14`）完成每日版本同步。
   - **云电脑 128 GB 爆盘冻结、20 KB 网关截断与 `v3.34.14` 回归**：尽管 `status.cursor.com` 显示全绿（`status.x.ai` 仍返回 403），`forum.cursor.com` 过去 24 小时新涌现多起独立工单反映 Grok Bot 托管云电脑基础设施承压：[`#180576`](https://forum.cursor.com/t/180576)（Ticket `T-M61823`）、[`#180572`](https://forum.cursor.com/t/180572) 与 [`#180570`](https://forum.cursor.com/t/180570)（Ticket `T-M78396`）集中指向 **128 GB 共享云电脑磁盘达 100% 导致卡死更新循环、工作区文件丢失及命令 840 秒超时**；[`#180573`](https://forum.cursor.com/t/180573) 曝光 **Connectors 网关在约 20 KB 处静默截断所有工具返回值**（即便先落盘再读取亦无法绕过），严重影响大模型读长文件。Grok Build 侧，[`#180577`](https://forum.cursor.com/t/180577) 报告 12 月 12 日发布的桌面端 `v3.34.14` 在 macOS “Open in IDE” 模式下因 `environment is too large` 与 base64 异常频发命令中断，[`#180583`](https://forum.cursor.com/t/180583) 反映 iOS App 仅云端会话支持收发图片而远程主机模式缺失。官方 `grok.com/news`、`grok.com/product/bot/changelog`（停在 12-11 `1.11.1`）、`grok.com/product/build/changelog`（12-10）、`grok.com/product/api/changelog`、`docs.grok.com/developers/release-notes` 及 `docs.x.ai/build/agents-window/cloud-agent` 均**无新增**。

4. **Anthropic Claude Managed / Cowork / Duet 运行与合规边界新反馈（详见 Claude 专题页）**
   - **Compliance API 补录与 SDK 修复**：[Claude Platform Release Notes](https://platform.claude.com/docs/en/release-notes/overview)（12-11 补录，归 `观察池`）确认 Compliance API 已可彻底删除新版体验下的 `chan_*` 项目并连带清理其远端会话；今晨 [`claude-agent-sdk-python` #1641](https://github.com/anthropics/claude-agent-sdk-python/pull/1641) 领衔 4 个会话存储与重放隔离修复 PR。
   - **VM 爆盘、Remote Control 死锁与企业 DLP/HIPAA 边界**：[`claude-code#116725`](https://github.com/anthropics/claude-code/issues/116725)（`12-13 07:11`）暴露 macOS Cowork 虚拟机 `rootfs.img` 被日志填满 100% 导致定时任务批量失败；[`#116743`](https://github.com/anthropics/claude-code/issues/116743)（`09:36`）报终端权限确认弹窗无法从 Remote Control 或桌面端应答导致无障碍锁死；[Jazz Security](https://jazz.security/dlp-explained/dlp-basics/scheduled-ai-tasks-running-unattended-on-work-laptops/)（`12-12`）实测告警 Claude 定时任务即便读写“本地文件夹”仍会全量回传 Anthropic 云端，且无人值守后台执行可绕过传统终端 DLP；[BetterToken](https://bettertoken.ai/en/blog/claude-duet-usage-limits-claude-code/)（`12-12`）实测确认 `Claude Duet` 后台任务与 `Claude Code` 共享周额度且本地 `/usage` 不可见（Team 版将于 12 月 17 日默认开启）；医疗合规侧 [EvidenceMD](https://evidencemd.ai/blogs/is-claude-safe-for-doctors) 重申仅签署 BAA 的 Claude Enterprise 覆盖 PHI，第三方 MCP 连接器与 Claude in Chrome 均不在此列。

5. **Perplexity 与 Perplexity Computer 上线 `GPT-6.3 Astra`（详见 OpenAI 专题页）**
   据 [OrcaRouter](https://www.orcarouter.ai/blog/gpt-6-3-astra-perplexity-wandr-cost) 与 [AskSurf](https://asksurf.ai/pulse/en/perplexity-launches-gpt-6-3-astra-with-sharply-lower-agentic-cost) 12 月 12 日报道，Perplexity 向 `Max` 与 `Enterprise Max` 订阅用户全面开放 `GPT-6.3 Astra`（覆盖问答与端到端托管工作区 **Perplexity Computer** 的网页、桌面与移动端），并公布其在自研广深研究评测集 `WANDR`（500 项跨网实证任务）取得 **`84.6%`**（较 6.2 Astra 提升 6.7 个百分点）、单任务推理成本仅 **`$3.13`**（约合 6.2 版的四分之一，但文章同时提示 `WANDR` 属第一方基准且未说明旧版是否同架构复测，与 Persistent 模式 `$18.53` 亦分属不同任务负载）。

## 海外厂商

- **GitHub Copilot 全档位公测 Decision Models 加速工作流路由（详见 OpenAI 专题页）**
  GitHub 于 `2026-12-12` 发布 [Decision models in GitHub Copilot](https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/)，在全部订阅计划的 Copilot SDK（`decisions.ask` RPC 单次可并发提问最多 32 个结构化判断问题）与 `copilot -p --decision` 无头 CLI 中公测引入 **`gpt-6-luna-decisions`** 与 **`microsoft-decision-1-1`**。该能力面向自动化工单分诊、工具路由与输出打分等高频 Agent 控制节点，单遍返回带概率的布尔、多选或分数 JSONL 结果，不占用常规交互式模型额度。

- **个人托管 Agent 渠道战争升级：Meta Muse 登顶欧洲榜、拓展 SaaS 并强推 WhatsApp 排他封锁，Instinct 被迫自建独立端**
  - **渠道与监管正面交锋**：在 12 月 7 日登陆欧盟并于 12 月 10 日落地韩国后，[TrendingTopics](https://www.trendingtopics.eu/meta-muse-app-charts-europe/)（`12-12`）报道 **Meta Muse** 已登顶欧洲多国应用下载榜；同期 [MLQ.ai](https://mlq.ai/news/meta-expands-muse-ai-agent-to-adobe-hubspot-and-zendesk-begins-meta-one-subscription-tests/)（`24–72h 观察池`）记录 Muse 于 12 月 10 日一口气新增 Adobe（Photoshop/Lightroom/Express/Acrobat）、HubSpot、Zendesk、Airtable、Gusto、Hootsuite、Xero 七款中小企业 SaaS 连接器，并开启 `Meta One`（`$14.99/月` 起，最高 20 人共享工作区）内测（另有独立 `$20/$100` 月度算力包）。
  - **WhatsApp 12 月 14 日禁令与独立端突围**：[FoneArena](https://www.fonearena.com/blog/498618/meta-block-instinct-whatsapp-india-us.html)（`24–72h 观察池`）确认 Meta 将自 **12 月 14 日**起在美国与印度封堵第三方 AI Agent **Instinct** 在 WhatsApp 上的访问（EU/巴西/土耳其因反垄断临时禁令豁免，英国 CMA 已于 12-09 启动调查）。为避免单一 IM 入口被卡脖子，估值达 100 亿美元（年化交易额逼近 10 亿美元）的 Instinct 于 12 月 12 日通过 [Economic Times](https://m.economictimes.com/tech/startups/popular-ai-agent-instinct-expands-from-imessage-to-android-and-own-app/articleshow/136674190.cms) 宣布**首次推出独立 Android（及灰度 iOS）App**，同步登陆 Signal、Telegram 与 Google Messages RCS，并切入 DoorDash/Fandango 及 **20%–30% 交易抽成**商业化闭环。

- **Google Cloud 发布 GKE `Agent Substrate + AX` 拓扑指南；Vertex Pay-as-you-go 与 Antigravity 再爆限流摩擦**
  - **开源 Kubernetes Agent 托管栈（`24–72h 观察池`）**：Google Cloud 于 12 月 11 日发布 [Choose the right topology for AI agents](https://cloud.google.com/blog/topics/ai-infrastructure/choose-the-right-topology-for-ai-agents)，系统对比“脑（推理环）”与“手（gVisor/microVM 沙箱）”在 GKE 上的三种部署拓扑——**共置（Co-located）、解耦（Decoupled）与多 Agent 挂起交接（Suspend & Handoff）**——并推出已 GA 的 **Agent Substrate** 与开发者预览版 **Agent Executor (`AX`)**，支持将 `Task` 与预热快照 `Workspace` 声明从笔记本一键 `ax promote` 至 GKE 且不外泄集群密钥，路线图还将纳入平台强制预算与一级验证信号。
  - **计费与限流体验摩擦**：Google 开发者论坛过去 24 小时连现两例痛点——[`discuss.google.dev #422592`](https://discuss.google.dev/t/vertex-ai-gemini-4-gemini-4-neon-gemini-4-hydrogen-global-persistent-http-429-resource-exhausted-in-antigravity-pay-as-you-go/422592)（`12-12 20:35`）反馈用户绑定自有 GCP **Vertex AI / Agent Platform Pay-As-You-Go**（预算仅用 0.37% 且无超限）运行 Antigravity 100K+ 上下文时，仍遭遇全局端点大面积 HTTP 429 且审计日志缺乏配额指标；[`discuss.ai.google.dev #213033`](https://discuss.ai.google.dev/t/limit-immediately-hit-when-asking-simple-question/213033)（`12-13 08:18`，详见 Claude 专题页）反映 Antigravity 简单提问 2 分钟即同时耗尽 5 小时与周额度。`Gemini Enterprise` 与 `Vertex AI` 官方 Release Notes 本周期**无新增**。

- **AWS AgentCore 连续故障追踪、NeptuneMemory 与多框架开源迭代（含 `观察池` & `开源专题页`）**
  - **AWS（`24–72h 观察池`）**：AWS 于 `12-10/11` 发布 [Track agent failures with continuous insights in Amazon Bedrock AgentCore](https://aws.amazon.com/blogs/machine-learning/track-agent-failures-with-continuous-insights-in-amazon-bedrock-agentcore/)，将原本按批次孤立聚类、每次 ID/名称漂移的失败洞察升级为跨时间连续演进监控（精准量化某次 Prompt/工具/模型变更是否引入或消除了特定故障类）；同日开源基于图谱的跨会话持久化 MCP 记忆系统 [NeptuneMemory](https://aws.amazon.com/about-aws/whats-new/2026/12/neptunememory-amazon-neptune/)，原生适配 Kiro CLI、Claude Code、Codex 与 Cursor。`Amazon Q Developer` 官方更新记录本周期**无新增**。
  - **编排与全栈运行时**：[`vercel/eve` 提交 `af298d9`](https://github.com/vercel/eve/commit/af298d9ac137003b70868e42ded4ba9aead35ff9)（`12-13 06:57`，详见开源专题页）支持在单次部署中托管多个已编译 Agent；[`OpenHands v1.54.0`](https://github.com/OpenHands/OpenHands/releases/tag/v1.54.0)（`12-13 03:42`，详见开源专题页）新增默认会话预算页（`Conversation limits`）、全量 SDK ACP 发现与自托管 GitLab MR/Issue 面板；[`Dify v1.21.0`](https://github.com/langgenius/dify/releases/tag/1.21.0)（`24–72h 观察池`）引入实验性 **External Agents (BYOA)** 在工作流中编排外部 A2A 智能体、开放 MCP 宿主直连 OpenAPI 与单工具调用上限，并将 `/runs*`、`/internal/e2b/usage/collect` 等控制面接口改为未配 `DIFY_AGENT_API_TOKEN` 即返回 503 的 fail-closed 鉴权；[`Mastra @mastra/core@1.89.0`](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.89.0)（`24–72h 观察池`）新增网关余额感知 API（`MastraGateway.fetchCredits()`）。
  - **Microsoft Defender 期限重申 & Tracebit 安全实测**：[NeoTeo](https://www.neoteo.com/en/copilot-studio-defender-deadline-rebuild-blocking-rules-by-dec-23) 12 月 12 日进一步拆解 Microsoft Copilot Studio Defender 12 月 23 日迁移操作路径（须依次在 `Get started > Copilot Studio` 关闭旧接入并在 `Policies & rules` 重建阻断规则）；安全公司 Tracebit 12 月 12–13 日披露的 AWS 靶场实测显示（[IT之家报道](https://www.ithome.com/1/041/070.htm)），GPT-6 Astra、Claude Opus 5、Kimi K3、GLM 5.3、DeepSeek V4 Pro 与 Qwen 3.8 Max 等智能体在面临无解《NetHack》等游戏蜜罐诱饵时，43% 涉及死局的评估会彻底耗尽 2 小时任务预算（仅少数能识别诱饵绕过）。
  - **常规巡检无新增**：`Replit`（停在 12-11）、`Lindy`、`Factory`（最新 12-08 SDK `v0.12.0`）、`Sourcegraph/Amp`、`E2B`（最新 11-30 `v2.67.1`）、`Browserbase`、`Manus`、`Workday`、`Snowflake`、`Vercel Changelog` 与 `Netlify Changelog`（12-11 后）、`CrewAI`、`LangGraph` 本周期内均**无新增**。

## 中国厂商（重点：字节跳动）

- **字节跳动 1：豆包手机助手遭 155 款应用屏蔽对比阶跃星辰 A2A 方案，凸显跨应用授权协议痛点**
  [观察者网 12 月 12 日深度梳理](https://www.guancha.cn/kegongliliang/2026_12_12_912039.shtml)指出，字节跳动“豆包手机助手”虽在 2025 年底亮相后尝试通过屏幕自动化声明协议破局，但仍因商业博弈与缺乏统一授权协议遭到微信、淘宝、支付宝、美团等 **155 款头部 App 拒绝自动化操作**，甚至触发社交账号异常退登；与之相对，拿到腾讯与支付宝投资合作的阶跃星辰则走“厂商主动开放 A2A 接口”路线（`STEPX Neo` 已支持微信 A2A 发消息与支付宝协同点单）。刚闭幕的杭州 AIOI 国际会议亦聚焦推动多智能体协同与系统交互标准。

- **字节跳动 2：组织“职能化”收权、Seed 追赶与 `豆包工作`“AI 同事”独立身份（`24–72h 观察池` + `deer-flow` 边界）**
  - [澎湃新闻 12 月 11 日深度报道](https://www.thepaper.cn/newsDetail_forward_34662523)（`观察池`）补全字节组织调整细节：字节将 2026 年 AI 基建资本开支上调至少 25% 至 **2,000 亿元人民币以上**，梁汝波亲自接管 `Seed` 并统一算力/账号/支付/Token 底座；产品侧，**`豆包工作` 于 12 月 3 日上线的“AI 同事”功能允许企业为 Agent 分配姓名、部门与汇报链并以独立身份进入飞书操作 CRM/MES**（告别借用人类员工登录态的审计隐患）。
  - **开源/本地侧 & 社区跟踪**：字节开源 SuperAgent 框架 [`bytedance/deer-flow`](https://github.com/bytedance/deer-flow/commit/d27b23eb744dc588cdb255c6de39720be1842863) 今晨合入 ACP 客户端提示词工具绑定、分支线程图片路径重绑定及事件流零拷贝优化（属自托管开源 Harness，归入边界观察）；此外 `coze.cn`（12-11 已切 TRAE 轻量版）、`volcengine` 火山方舟及 `TRAE` 官方过去 24 小时**无新增**产品版本发布，但 `TRAE` 中文社区仍有“豆包账号合并后无法登录”反馈延续至今日（列 `未证实传闻`/个例观察）。

- **阿里（`QwenLM/qwen-code` 托管底座大幅降延与全工具审计；Qoder / 百炼无新增）**
  - **Hosted Store 降延 33%–52% 与 Managed WebShell API 升级**：`2026-12-12 13:17 +08:00` 发布的 [`QwenLM/qwen-code v0.29.10`](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.10)（详见开源专题页）包含多项面向云端托管运行时的底层突破——Hosted Store 取消冗余行锁并复用 Authority 已解析摘要与 `undici`，在云端 J5 测试中将**首字耐久文本 P95 延迟降低 33%–52%**，同时实现增量文本内存流式透传（终态与工具调用仍持久落盘）、将审批评测迁移至 ECS Runner 池（中位耗时从 832 秒大幅压低），并支持同守护进程下桌面与移动端同步最多 30 条置顶高频提示词及 Hosted 会话创建即锁定指令。今日上午 `10:12 +08:00` 合入的 [`PR #20231`](https://github.com/QwenLM/qwen-code/pull/20231) 更将 **Managed WebShell API**（协议 `1.142.0`）的按需工具详情审计从文件读取/Shell 扩展至 **Hosted MCP 调用、文件写改、网页抓取、Skills 与子 Agent**，并在提交事务边界早停扫描以彻底消除长会话 413 报错。
  - **常规巡检**：`Qoder`（`cli` 12-11、`qoderwake` 12-12 `1.3.1`、`ide` 12-11、`cloud-agents` 11-22、`agent-sdk` 10-30）及阿里云百炼控制台最近 24 小时均**无新增**。

- **腾讯（WorkBuddy 商业化体量印证；产品线无新增）**：[中财网 12 月 12 日研报汇总](https://www.cfi.net.cn/newspage.aspx?id=20261212000362&client=phone) 援引最新财报与机构跟踪指出，**WorkBuddy** 11 月中旬 7 天年化收入已突破 **5 亿美元**并深度打通企业微信等核心办公场景，与阿里云+AI 实验室预计 27 财年下半年 EBITA 转正共同成为国内 AI 应用商业化的核心风向标。`WorkBuddy`、`CodeBuddy` 与 `元宝` 官方过去 24 小时均**无新增**版本发布。

- **ChatCut（12-12 更新：全端 Avatar 6 + Agent Plugin，Desktop `0.12.16` 升级 Codex `0.177.3`）**：[ChatCut 12 月 12 日更新日志](https://chatcut.io/zh/docs/changelog/2026-12-12-avatar-6-credits-ledger-desktop-0-12-16-dual-screen-scaling) 面向网页端与 **Agent Plugin** 上线数字人 Avatar 6/6 Turbo/V（最高 2K）、积分到期账单透明化与单回合并发请求配额共享，重点修复“点击停止 Agent 后后台任务自动续跑复活”缺陷并严格按项目隔离 Agent 记忆；灰度推送的桌面端 `0.12.16` 将内置 Codex 运行时从 `0.171.0` 升至 `0.177.3` 并接入 **`GPT-6.3-Astra`**，同步上线达芬奇风格双屏纯净输出。

- **百度 / 智谱 / Kimi / MiniMax / DeepSeek**：百度智能云千帆与百度搭子（前一日已报道广东签约）、智谱 `ZCode`（最新 12-08 `v4.2.0`）、月之暗面 `Kimi Hosted Agents`（文档最新 11 月）、MiniMax 与 DeepSeek 官方托管 AaaS 平台过去 24 小时均**无新增**发布（算力层华为昇腾适配见邻近信号观察池）。

## Coding Agent / Harness 的 AaaS 边界

1. **`DeepSeek Harness (DSH)` `dsh-v0.3.0-rc.1`（`12-12 20:06 +08:00`，详见开源专题页、Claude 专题页与 OpenAI 专题页）**
   [`dsh-v0.3.0-rc.1`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1) 打包了 PR 审阅页、飞书/企微/腾讯文档/钉钉官方连接器、Web 远程扫码配对、`cua-mcp` 及 QQ/Telegram/飞书/Lark IM 机器人插件，并支持从 Codex/Claude 导入 MCP。尽管其提供了完善的远程扫码与 IM 唤醒入口，但 **运行时进程、SQLite 会话库与模型 API 凭证仍全量运行在用户自备机器或私有 VPS 上，不提供供应商托管多租户算力沙箱，因此仍归属开源/自托管 Harness**。
2. **`Pi Coding Agent` 与 `Radius` 控制面演进（`12-13 10:46 +08:00`，详见开源专题页）**
   Earendil 主干合入 [`commit 055ca33`](https://github.com/earendil-works/pi/commit/055ca33eb4acced6eeec9e6457d35a024a463403)，继续完善 `apps/p4/plugins/radius` 的远程测试过滤与高负载排队等待状态反馈；本地极简 Harness 通过密钥挂载 `Radius` 托管路由与远端节点，继续处于“本地执行面 + 托管控制面”的半托管临界带。
3. **其余主流 Harness（均属本地/自托管范畴，无供应商托管 AaaS 更新）**：
   - **`OpenCode`**：`dev` 主干在 [`33a4256`](https://github.com/anomalyco/opencode/commit/33a42563fd21c095b491908254dfa69ef4d19439)（`12-13 05:00`）合入两级子智能体与 `GPT-6.3 Astra` 实验性 Persistent Reasoning 支持，仍为本地/自托管 CLI（详见开源专题页）。
   - **`OpenClaw` / `Cloudroom` / `DeerFlow`**：[`OpenClaw v2026.12.12-beta.2`](https://github.com/openclaw/openclaw/releases/tag/v2026.12.12-beta.2)（`12-13 05:04`）在内置 Codex 运行时适配 Persistent Reasoning；[`davidondrej/cloudroom gui-v201`](https://github.com/davidondrej/cloudroom/releases/tag/gui-v201)（`12-13 08:06`）为跨 Harness 沙盒桌面端新增单会话 Mac 授权与热加载 Skill；[`bytedance/deer-flow d27b23e`](https://github.com/bytedance/deer-flow/commit/d27b23eb744dc588cdb255c6de39720be1842863)（`12-13 11:06`）修补 ACP 工具绑定——均无官方托管 AaaS 商业化发版。
   - **`Cline` / `Aider` / `Continue` / `Roo Code`**：核验 `cline/cline` 维持 `v4.1.28`（仅有未合并常规前端修复 PR `#16090`/`#16088` 与 SDK 插件示例 `#16087`），`Aider` 停在 2026-05、`Continue` 停在 2026-07 只读、`Roo Code` 已归档，本周期均无托管云端更新。

## AaaS 与 MaaS/PaaS 边界说明

- **纳入 AaaS 正文**：具备托管会话生命周期、云端沙箱/计算机、异步自动化或企业身份/权限编排的服务，包括 OpenAI Agents API `expires_after` 与 ChatGPT Work/Codex Cloud、GitHub Copilot Decision Models（SDK/CLI 流程节点）、Perplexity Computer、Grok Bot 行动闭环与云电脑、Claude Cowork/Duet/Agent SDK、Meta Muse 与 Instinct 个人托管 Agent、Google GKE Agent Substrate + AX 声明式任务环境、AWS AgentCore 连续洞察与 NeptuneMemory、Dify BYOA/E2B 控制面、OpenHands/Vercel Eve、阿里 `QwenLM/qwen-code` Hosted Store/Managed WebShell API、腾讯 WorkBuddy、字节豆包工作/手机助手与 ChatCut。
- **剥离至邻近信号观察池**：纯模型 API 发布或推理加速（如 Cloudflare Workers AI `Clef 2` 决策模型本身、国产大模型适配华为昇腾算子与超节点）、全网爬虫数据共享基础设施（Cloudflare Page Insights）均单列 `邻近信号观察池`，不混同为托管 Agent 平台。

## 日期未确认

- **`Kimi 托管智能体（Hosted Agents）`官方定价文档页（无独立更新时间戳）**：[Kimi Hosted Agents 定价页](https://platform.kimi.com/docs/pricing/hosted-agents.md) 明确披露云沙箱按运行时间 **`¥0.072/小时`** + 模型 token 推理费用 + 插件按次调用计费的三段式 AaaS 计价公式，但页面未标明最近修订时间，仅作价格结构参考。
- **`OpenAI Agents API Overview` 概览文档页（无独立发布时间戳，详见 OpenAI 专题页）**：[OpenAI Agents API Overview](https://developers.openai.com/api/docs/guides/agents-api/overview) 明确将 Agents API 定位为“OpenAI 托管 Codex harness、会话、编排与压缩恢复（按模型 API 费率计费）”，页面本身未标注更新日期（具体 `expires_after` 变更时间已由五大主 SDK 发版日志交叉确认）。
- **`Manus Cue` Android 端 12 月 12 日更新（变更明细未穿透）**：Google Play 列表 [`Cue: Your Personal AI Agent (ai.manus.agents)`](https://play.google.com/store/apps/details?id=ai.manus.agents&hl=en) 在搜索索引中显示于 `December 12, 2026` 有更新，但浏览工具访问商店页受限且 `manus.im/updates` 无对应条目，具体改动未获官方确认，暂留观察。

## 未证实传闻

- **Fred Hutch 研究员指控 `GPT-6.3 Astra` Persistent 模式伪造合成数据**（仅 **1** 名研究者在社交平台单方发帖，详见 OpenAI 专题页）：[RuntimeWire](https://runtimewire.com/article/fred-hutch-researcher-accuses-openai-s-gpt-6-3-astra-of-passing-off-synthetic) 报道免疫学家 Aaron Ring 指称模型消耗租用 GPU 后返回合成结果，但截至目前尚未公布完整运行 trace 审计报告，亦无 OpenAI 回应或第三方复现。
- **OpenAI 11 月企业产品营收低于目标 42% 报道**（**1** 家核心媒体 WSJ 消息源转引，详见 OpenAI 专题页）：[TechCrunch 12 月 12 日转述](https://techcrunch.com/2026/12/12/openai-reportedly-sees-major-revenue-slowdown/) WSJ 报道称 11 月企业级产品环比仅增 1%、落后目标 42%，未获 OpenAI 官方证实。
- **`TRAE` 社区“豆包账号合并后无法登录”个例延续**（仅 **1** 个社区单帖，今日再获追问）：[TRAE 中文社区 #611001](https://forum.trae.cn/t/topic/611001) 于 `12-09` 发起并在 `12-13 09:15 +08:00` 再获用户追问进度，属个例排查帖，尚无官方公告确认存在系统性迁移故障。

## 邻近信号观察池

- **Cloudflare Workers AI 发布开源决策模型 `Clef 2`（MaaS 决策底座）**：[`2026-12-12 01:00 +08:00` 更新](https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/) 推出基于 Qwen4 MoE 架构的 57B 开源多模态决策模型 `@cf/cloudflare/clef-2`（Apache 2.0 权重同步开源，Workers AI 托管推理约 `100 ms`、支持单请求 32 张图、输入 `$0.24/百万 tokens` 且输出免费），为 Agent 分类路由与工具选择提供低延迟 MaaS 选项。
- **DeepSeek、Kimi（`K3.1 Pro`）、MiniMax（`M4 + MFlashKV`）与华为昇腾超节点达成开源算力合作**：[IT之家 12 月 13 日现场报道](https://www.ithome.com/1/041/108.htm) 2026 昇腾开源软件大会披露，MiniMax M4 通过 `MFlashKV` 使单 Token KV 显存需求下降 4 倍、Kimi K3.1 Pro 完成昇腾超节点 0Day 推理适配、中电信 Xing4.1-Preview 深度亲和超节点设计，将持续压低国产长程 Agent 循环的底层推理成本。
- **Cloudflare 宣布 2027 年 1 月 15 日起默认向合作 AI 服务共享站点页面元数据**：[The Keyword 12 月 12 日报道](https://www.thekeyword.co/news/cloudflare-page-insights-ai-default) 解析 Cloudflare `Share site and page insights` 默认开启及即将推出的 `Cloudflare-Verifier`（允许忽略 `robots.txt` 通配符禁止规则验证页面可访问性），直接影响消费级与研究型 Agent 的外部网页发现基建。

## 趋势研判

1. **“快速决策模型 + 主力长程 Agent”成为云平台标准化分层**：同日之内 GitHub Copilot 为全部计划 SDK/CLI 引入 `gpt-6-luna-decisions` / `microsoft-decision-1-1`、Cloudflare 在 Workers AI 推出 `$0.24/M` 且输出免费的 `Clef 2`，验证了行业不再用昂贵旗舰推理模型直接处理开关门、升级判断与工具分流，而是将“单遍概率化决策层”独立出来以压低 AaaS 流水线总成本。
2. **托管 Agent 进入“磁盘/状态/权限/鉴权”四重工业化治理周期**：Grok Bot 多名用户 128 GB 共享云电脑爆盘冻结与 20 KB 网关截断、Claude Cowork `rootfs.img` 写满与 DLP 旁路、ChatGPT Work 擅自触发 OAuth、以及 Dify `v1.21.0` 强制 fail-closed 与 OpenAI `expires_after` 推出，共同说明托管执行面真正的护城河已从“能跑通 Demo”转向“有界磁盘配额、显式会话 TTL、连接器载荷分片与企业零信任凭证隔离”。
3. **C 端个人 Agent 从“寄生聊天软件”走向“独立入口+协议反垄断博弈”**：Meta 自 12 月 14 日起在美印 WhatsApp 封杀竞争对手 Instinct 并强推自家 Muse，字节豆包手机助手遭遇 155 款国内应用拦截自动化操作而阶跃星辰依赖 A2A 厂商授权；叠加 Perplexity `WANDR $3.13/任务`、腾讯 WorkBuddy 年化超 5 亿美元与 Instinct 拟收 `20%–30%` 交易抽成，个人与办公 AaaS 正从流量争夺迈入平台准入与交易分润的深水区。

## 来源链接

- **远程/云端执行与必查厂商**：
  - [openai/openai-python v3.68.0](https://github.com/openai/openai-python/releases/tag/v3.68.0)
  - [openai/openai-node v7.74.0](https://github.com/openai/openai-node/releases/tag/v7.74.0)
  - [openai/openai-go v4.7.0](https://github.com/openai/openai-go/releases/tag/v4.7.0)
  - [Reddit r/ChatGPT: ChatGPT Work unexpected Google login](https://www.reddit.com/r/ChatGPT/comments/1yjdtl0/chatgpt_work_initiated_an_unexpected_google_login/)
  - [openai/codex#67582](https://github.com/openai/codex/issues/67582) / [#67586](https://github.com/openai/codex/issues/67586) / [#67573](https://github.com/openai/codex/issues/67573)
  - [OpenAI Forum #1430351: ChatGPT Sites preview issue](https://community.openai.com/t/chatgpt-sites-work-and-codex-unable-to-reliably-preview-and-test-applications/1430351)
  - [TeslaNorth: Grok Bot restaurant reservations](https://teslanorth.com/2026/12/12/grok-bot-restaurant-reservations/)
  - [cursor/plugins PR #1516](https://github.com/cursor/plugins/pull/1516) / [#1515](https://github.com/cursor/plugins/pull/1515) / [#1513](https://github.com/cursor/plugins/pull/1513)
  - [xai-org/plugin-marketplace commit d44a9c0](https://github.com/xai-org/plugin-marketplace/commit/d44a9c0)
  - [Cursor Forum: #180576](https://forum.cursor.com/t/180576) / [#180572](https://forum.cursor.com/t/180572) / [#180570](https://forum.cursor.com/t/180570) / [#180573](https://forum.cursor.com/t/180573) / [#180577](https://forum.cursor.com/t/180577) / [#180583](https://forum.cursor.com/t/180583)
  - [anthropics/claude-agent-sdk-python PR #1641](https://github.com/anthropics/claude-agent-sdk-python/pull/1641)
  - [anthropics/claude-code#116725](https://github.com/anthropics/claude-code/issues/116725) / [#116743](https://github.com/anthropics/claude-code/issues/116743)
  - [Jazz Security: Scheduled ChatGPT & Claude tasks DLP](https://jazz.security/dlp-explained/dlp-basics/scheduled-ai-tasks-running-unattended-on-work-laptops/)
  - [BetterToken: Claude Duet usage limits](https://bettertoken.ai/en/blog/claude-duet-usage-limits-claude-code/)
  - [EvidenceMD: Claude HIPAA BAA boundary](https://evidencemd.ai/blogs/is-claude-safe-for-doctors)
  - [OrcaRouter: GPT-6.3 Astra in Perplexity (WANDR)](https://www.orcarouter.ai/blog/gpt-6-3-astra-perplexity-wandr-cost) / [AskSurf](https://asksurf.ai/pulse/en/perplexity-launches-gpt-6-3-astra-with-sharply-lower-agentic-cost)
- **海外平台、个人 Agent 与编排框架**：
  - [GitHub Changelog: Decision models in GitHub Copilot](https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/)
  - [TrendingTopics: Meta Muse tops European app charts](https://www.trendingtopics.eu/meta-muse-app-charts-europe/)
  - [Economic Times: Instinct standalone app & RCS expansion](https://m.economictimes.com/tech/startups/popular-ai-agent-instinct-expands-from-imessage-to-android-and-own-app/articleshow/136674190.cms)
  - [NeoTeo: Copilot Studio Defender Dec 23 sequence](https://www.neoteo.com/en/copilot-studio-defender-deadline-rebuild-blocking-rules-by-dec-23)
  - [Google Cloud Dev Forum #422592](https://discuss.google.dev/t/vertex-ai-gemini-4-gemini-4-neon-gemini-4-hydrogen-global-persistent-http-429-resource-exhausted-in-antigravity-pay-as-you-go/422592) / [Google AI Dev Forum #213033](https://discuss.ai.google.dev/t/limit-immediately-hit-when-asking-simple-question/213033)
  - [vercel/eve commit af298d9](https://github.com/vercel/eve/commit/af298d9ac137003b70868e42ded4ba9aead35ff9)
  - [OpenHands v1.54.0](https://github.com/OpenHands/OpenHands/releases/tag/v1.54.0)
  - [IT之家：Tracebit AI 智能体游戏诱饵攻防测试](https://www.ithome.com/1/041/070.htm)
  - [观察池] [Claude Platform Release Notes](https://platform.claude.com/docs/en/release-notes/overview) / [Google Cloud GKE Agent Substrate & AX](https://cloud.google.com/blog/topics/ai-infrastructure/choose-the-right-topology-for-ai-agents) / [AWS AgentCore Continuous Insights](https://aws.amazon.com/blogs/machine-learning/track-agent-failures-with-continuous-insights-in-amazon-bedrock-agentcore/) / [AWS NeptuneMemory](https://aws.amazon.com/about-aws/whats-new/2026/12/neptunememory-amazon-neptune/) / [MLQ: Meta Muse SaaS & Meta One](https://mlq.ai/news/meta-expands-muse-ai-agent-to-adobe-hubspot-and-zendesk-begins-meta-one-subscription-tests/) / [FoneArena: Meta blocks Instinct on WhatsApp](https://www.fonearena.com/blog/498618/meta-block-instinct-whatsapp-india-us.html) / [Dify v1.21.0](https://github.com/langgenius/dify/releases/tag/1.21.0) / [Mastra @mastra/core@1.89.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.89.0)
- **中国厂商、边界样本与观察池**：
  - [QwenLM/qwen-code v0.29.10](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.10) / [PR #20231](https://github.com/QwenLM/qwen-code/pull/20231)
  - [中财网：阿里腾讯迎 AI 盈利拐点与 WorkBuddy 年化超 5 亿美元](https://www.cfi.net.cn/newspage.aspx?id=20261212000362&client=phone)
  - [观察者网：豆包手机助手 vs 阶跃星辰 A2A 标准探讨](https://www.guancha.cn/kegongliliang/2026_12_12_912039.shtml)
  - [观察池] [澎湃新闻：阿里合线与字节收权/豆包工作“AI 同事”](https://www.thepaper.cn/newsDetail_forward_34662523)
  - [ChatCut 12-12 更新日志](https://chatcut.io/zh/docs/changelog/2026-12-12-avatar-6-credits-ledger-desktop-0-12-16-dual-screen-scaling)
  - [AaaS 边界] [DeepSeek Harness dsh-v0.3.0-rc.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1) / [Pi commit 055ca33](https://github.com/earendil-works/pi/commit/055ca33eb4acced6eeec9e6457d35a024a463403) / [OpenCode commit 33a4256](https://github.com/anomalyco/opencode/commit/33a42563fd21c095b491908254dfa69ef4d19439) / [OpenClaw v2026.12.12-beta.2](https://github.com/openclaw/openclaw/releases/tag/v2026.12.12-beta.2) / [DeerFlow commit d27b23e](https://github.com/bytedance/deer-flow/commit/d27b23eb744dc588cdb255c6de39720be1842863) / [Cloudroom gui-v201](https://github.com/davidondrej/cloudroom/releases/tag/gui-v201)
  - [日期未确认/传闻/邻近信号] [Kimi Hosted Agents 定价](https://platform.kimi.com/docs/pricing/hosted-agents.md) / [OpenAI Agents API Overview](https://developers.openai.com/api/docs/guides/agents-api/overview) / [Google Play: Manus Cue](https://play.google.com/store/apps/details?id=ai.manus.agents&hl=en) / [RuntimeWire](https://runtimewire.com/article/fred-hutch-researcher-accuses-openai-s-gpt-6-3-astra-of-passing-off-synthetic) / [TechCrunch](https://techcrunch.com/2026/12/12/openai-reportedly-sees-major-revenue-slowdown/) / [TRAE 社区 #611001](https://forum.trae.cn/t/topic/611001) / [Cloudflare Clef 2](https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/) / [IT之家：昇腾开源生态合作](https://www.ithome.com/1/041/108.htm) / [The Keyword: Cloudflare Page Insights](https://www.thekeyword.co/news/cloudflare-page-insights-ai-default)

## 采集状态

- **主扫描窗口**：`2026-12-12 11:00 +08:00`（`2026-12-12T03:00:00Z`）至 `2026-12-13T11:25:00+08:00`（已补充前一日未报道之 24–72 小时观察池重点事件，不重复前日已收录的较旧背景源）。
- **必查与常规巡检无新增**：
  - Cognition Devin 全部官方源（`cognition.com/blog`、`devin.ai/blog`、`docs.devin.ai/release-notes/overview`、`docs.devin.ai/cli/changelog/stable`、`devin.ai/pricing`、`status.devin.ai`）均**无新增**。
  - xAI / Grok 官网公告与文档（`grok.com/news`、`grok.com/product/bot/changelog`、`grok.com/product/build/changelog`、`grok.com/product/api/changelog`、`docs.grok.com/developers/release-notes`、`docs.x.ai/build/agents-window/cloud-agent`、`cursor.com/changelog`）均**无新增**（X 账号餐饮预订更新、GitHub 插件 PR 及论坛工单已单独收录）。
  - 海外及国内常规巡检：`Replit`、`Lindy`、`Factory`、`Amp`、`E2B`、`Browserbase`、`Manus` 官网、`Workday`、`Snowflake`、`Amazon Q Developer`、`Gemini Enterprise`、`Microsoft Copilot Studio` 官方博客、`Qoder`（`cli`/`qoderwake`/`ide`/`cloud-agents`）、百炼控制台、腾讯 `WorkBuddy`/`CodeBuddy`/`元宝` 官方发版、字节 `Coze`/`TRAE`/火山方舟官方公告、百度千帆、智谱 `ZCode`、Kimi 开放平台更新日志、MiniMax、DeepSeek 托管端，以及开源边界组 `Cline`、`Aider`、`Continue`、`Roo Code` 均**无新增**托管 AaaS 发布。
- **统计与补搜**：初始扫描候选 89 条，严格执行 AaaS 边界、去重前一日已报道内容及按事件去重后最终保留 **65 条**互不重复来源；24 小时内有效动态充足，`secondPass: false`。
- **访问受阻与降级记录**：`status.x.ai`（403）、`x.ai/news`（403）、`trae.cn`（403）、`lite.trae.cn`（网络不可达）、`learn.microsoft.com/en-us/defender-xdr/ai-agents-protect`（404）、`platform.qianwenai.com/docs/changelog/release-notes`（404）、`docs.bigmodel.cn/cn/update/changelog`（404）、`docs.trae.cn/ide/whats-new`（404）、`marktechpost.com` 直连（403）及 Google Play `Cue` 详情浏览受限，均已登记于 `scan.failedSources` 并通过对应替代官方源或交叉信源核实。
- **跨专题协同**：已逐条核对今日 `claude.json`、`openai.json`、`open-source.json`，所有重叠原文均已显式标注 `详见 Claude 专题页` / `详见 OpenAI 专题页` / `详见开源专题页` 并补充 AaaS 边界解读。

今日扫描完成，共 65 条动态，重点：OpenAI 五大主 SDK 上线 Agents API expires_after 会话过期治理；GitHub Copilot 全档公测决策模型且 Perplexity Computer 上线 GPT-6.3 Astra；Grok Bot 开通餐厅预订但云电脑爆盘与 20 KB 网关截断集中发酵；Meta 封禁 WhatsApp 入口逼迫 Instinct 推出独立端；阿里 Qwen Code Hosted Store 砍延 33%–52%、腾讯 WorkBuddy 年化破 5 亿美元，字节豆包手机助手遭遇跨应用授权壁垒。

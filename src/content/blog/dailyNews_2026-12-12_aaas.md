---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-12T00:00:00+08:00"
updatedAt: "2026-12-12T11:29:22+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "Introducing Claude Managed Agents for Amazon Bedrock (preview)"
featuredUrl: "https://aws.amazon.com/blogs/machine-learning/introducing-claude-managed-agents-for-amazon-bedrock-preview/"
featuredSummary: "AWS 详解 Amazon Bedrock 版 Claude Managed Agents 架构：托管运行 Agent 循环、会话状态与跨会话 Memory Store，工具执行支持 AgentCore Runtime 每会话隔离容器或通过纯出站权限 bedrock:CreateAnthropicSessionConnection 在客户自管算力运行 Tool Runner，支持 AgentCore Gateway IAM 签名调 MCP/Lambda、最多 20 个子 Agent 协同及 KMS/CloudTrail/CloudWatch 治理。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-12T00:12:47+08:00"
featuredTags: ["AaaS","AWS","Claude","Managed Agent","Cloud Agent"]
featuredImage: "https://d2908q01vomqb2.cloudfront.net/f1f836cb4ea6efb2a0b1b99f41ad8b103eff4b59/2026/12/10/ML-22350-featured-image-1121x630.png"
featuredImageAlt: "Claude Managed Agents for Amazon Bedrock 架构与预览配图"
featuredImageCaption: "AWS 发布 Amazon Bedrock 版 Claude Managed Agents（Preview）架构详述，将长程 Agent 循环、会话状态、AgentCore Runtime 容器隔离与自管算力出站连接器整合为托管 AaaS 服务（来源：AWS ML Blog）"
tags:
  - "阿里"
  - "百度"
  - "百度搭子"
  - "观察池"
  - "火山引擎"
  - "扣子"
  - "邻近信号"
  - "千问办公"
  - "日期未确认"
  - "腾讯"
  - "未证实传闻"
  - "闲鱼"
  - "月之暗面"
  - "字节跳动"
  - "AaaS"
  - "AaaS边界"
  - "Agent"
  - "Agent Identity"
  - "Agent Plan"
  - "Agent Runners"
  - "AI Search"
  - "Anthropic"
  - "Anything"
  - "App Builder"
  - "AWS"
  - "AWS Bedrock"
  - "B站"
  - "Benchmark"
  - "Bot Governance"
  - "Browser Agent"
  - "Browserbase"
  - "ChatCut"
  - "ChatGPT Work"
  - "Claude"
  - "Claude Cowork"
  - "CLI"
  - "Cline"
  - "Cloud Agent"
  - "Cloud Computer"
  - "Cloudflare"
  - "Codex"
  - "Coding Agent"
  - "Coding Harness"
  - "Cognition"
  - "Commercialization"
  - "Compliance"
  - "Copilot"
  - "Copilot Studio"
  - "CrewAI"
  - "Cursor"
  - "Databricks"
  - "DeepAgents"
  - "DeepSeek"
  - "Desktop Agent"
  - "Devin"
  - "Ecosystem"
  - "Education"
  - "Enterprise"
  - "Enterprise Agent"
  - "Enterprise Governance"
  - "FinOps"
  - "Gemini"
  - "Genie"
  - "GitHub"
  - "Google"
  - "Google Cloud"
  - "Governance"
  - "GPT-6.3 Astra"
  - "Grok Bot"
  - "Grok Build"
  - "Guardrails"
  - "IM Agent"
  - "Inference Infra"
  - "Kimi Work"
  - "LangChain"
  - "LangGraph"
  - "LangSmith"
  - "Long-Running Agent"
  - "MaaS"
  - "Managed Agent"
  - "Market Consolidation"
  - "Marketplace"
  - "MCP"
  - "Microsoft"
  - "MiniMax"
  - "Model Router"
  - "Multi-Agent"
  - "Multimodal Agent"
  - "Netlify"
  - "Observability"
  - "OpenAI"
  - "OpenCode"
  - "Orchestration"
  - "Pi"
  - "Pricing"
  - "Qoder"
  - "Qoder IDE"
  - "QoderWake"
  - "Quota"
  - "Qwen"
  - "Radius"
  - "Replit"
  - "Responses API"
  - "SDK"
  - "Security"
  - "Security Agent"
  - "Stability"
  - "TRAE"
  - "Vercel"
  - "Vertex AI"
  - "Video Agent"
  - "Work IQ"
  - "WorkBuddy"
  - "Worker"
  - "xAI"
---

## 重点动态

- **AWS × Anthropic 详解 Bedrock 版 `Claude Managed Agents`（Preview）托管架构**（`2026-12-12 00:12 +08:00`，详见 Claude 专题页）：AWS 披露了 [Introducing Claude Managed Agents for Amazon Bedrock (preview)](https://aws.amazon.com/blogs/machine-learning/introducing-claude-managed-agents-for-amazon-bedrock-preview/) 与 [示例仓库](https://github.com/aws-samples/anthropic-on-aws/tree/main/claude-managed-agents-for-amazon-bedrock)，由 AWS 全托管 Agent Loop、会话持久化与跨会话 Memory Store，同时支持通过 AgentCore Runtime 每会话隔离容器或仅凭 `bedrock:CreateAnthropicSessionConnection` 纯出站权限在客户自管算力运行 Tool Runner。
- **字节跳动 12 月 18 日起全面推行 `Agent Plan` 统一定额配额，并正式将“扣子”切换为 `TRAE 轻量版`**：字节内部推出覆盖内外部模型与 AI 工具的 [Agent Plan 资源包政策](https://www.ithome.com/1/040/501.htm)（技术等序列每月 `1,500 美元`、其他序列 `500 美元`，超额按 5%/10%/100% 阶梯分担，团队项目与数字员工设独立配额）；同期原 [扣子官网](https://www.coze.cn/) 已在 12 月 11 日正式切换展示 `TRAE 轻量版` 与 `TRAE 编程轻量版`。
- **OpenAI 上线 Responses API 24 小时 `persistent` 模式并推进多云托管 Agent 落地**（详见 OpenAI 专题页）：[Persistent reasoning](https://developers.openai.com/api/docs/guides/persistent-reasoning)（Beta）支持最长 24 小时云端自主运行；`GPT-6.3 Astra` 同步上线 [GitHub Copilot 编程 Agent](https://blog.github.com/changelog/2026-12-11-gpt-6-3-astra-in-github-copilot/)、[Cognition Devin](https://devin.ai/blog/gpt-6-3-astra)（FrontierCode 2.0 得分 44.1%、单任务成本降至 `$4.56`）、[Netlify Agent Runners](https://www.netlify.com/changelog/gpt-6-3-astra-ai-gateway-agent-runners/)、[Amazon Bedrock](https://aws.amazon.com/about-aws/whats-new/2026/12/openai-gpt-6-3-astra-on-amazon-bedrock/) 与 [Vertex AI](https://docs.cloud.google.com/gemini/platform/models/partner-models/openai/gpt-6-3-astra)。
- **xAI `Grok Bot 1.11.1` 发布屏幕指向与审计日志，社区同期集中反馈云电脑冻结**：[Grok Bot 1.11.1](https://grok.com/product/bot/changelog) 带来 macOS Point and Chat、断连时服务端加载私有 Skills、Team 审计日志与采购自动审批；但 12 月 11–12 日 Cursor 社区连续爆出共享云电脑冻结 840 秒超时（[#180529](https://forum.cursor.com/t/180529)）与更新死循环（[#180488](https://forum.cursor.com/t/180488)）。
- **企业 AI Agent 治理告警与平台洗牌**：Microsoft 警告 [Defender in Copilot Studio 旧版接入将于 12 月 23 日退役](https://www.computerworld.com/article/4259987/microsoft-gives-copilot-studio-customers-until-december-23-to-preserve-real-time-ai-agent-protections.html)，未手动重建阻断规则将静默退化为审计模式；应用构建平台 [Anything](https://www.anything.com/docs/closure) 于 12 月 11 日关闭编辑器，Replit 随即上线一键导入通道。
- **国内垂直商用与生态整合提速**：广州联通与百度智能云落地 [百度搭子百万坐席广东计划](https://www.cnr.cn/gd/guangdongyaowen/20261212/t20261212_527901214.shtml)，腾讯 [WorkBuddy 教育公益版](https://www.yzwb.net/news/ch/202612/t20261212_421499.html) 覆盖昆山 3.3 万名教师，[Kimi Work](https://www.ithome.com/1/040/417.htm) 接入 30+ 办公插件并发布 macOS 技能录制，[Qoder CLI / QoderWake / Qoder IDE](https://changelog.qoder.com/cli) 连续迭代。

<figure class="source-image">
  <a href="https://aws.amazon.com/blogs/machine-learning/introducing-claude-managed-agents-for-amazon-bedrock-preview/"><img src="https://d2908q01vomqb2.cloudfront.net/f1f836cb4ea6efb2a0b1b99f41ad8b103eff4b59/2026/12/10/ML-22350-featured-image-1121x630.png" alt="Claude Managed Agents for Amazon Bedrock 架构与预览配图" loading="lazy" /></a>
  <figcaption><a href="https://aws.amazon.com/blogs/machine-learning/introducing-claude-managed-agents-for-amazon-bedrock-preview/">AWS 发布 Amazon Bedrock 版 Claude Managed Agents（Preview）架构详述，将长程 Agent 循环、会话状态、AgentCore Runtime 容器隔离与自管算力出站连接器整合为托管 AaaS 服务（来源：AWS ML Blog）</a></figcaption>
</figure>

## 远程/云端 Agent 执行

1. **Amazon Bedrock 版 `Claude Managed Agents`（Preview）托管循环与出站执行器架构披露（详见 Claude 专题页）**
   AWS 官方工程博客发布 [Introducing Claude Managed Agents for Amazon Bedrock (preview)](https://aws.amazon.com/blogs/machine-learning/introducing-claude-managed-agents-for-amazon-bedrock-preview/)，并开放 [claude-managed-agents-for-amazon-bedrock 示例仓库](https://github.com/aws-samples/anthropic-on-aws/tree/main/claude-managed-agents-for-amazon-bedrock)。该服务将长程 Agent 最难自建的“模型循环、工具沙箱、会话持久化与流式事件中断控制”托管至 Bedrock 侧，同时将工具权限留在客户 AWS 账号边界内：
   - **双模运行环境**：既可在 Amazon Bedrock AgentCore Runtime 上按会话拉起隔离微容器（内置 bash/读写/编辑/搜索与 7 个 Memory 工具），也可在客户自有 EC2/ECS/EKS/Lambda 乃至本地开发机启动 Tool Runner，仅凭 `bedrock:CreateAnthropicSessionConnection` 最小 IAM 权限**纯出站回连**会话，无需开放任何入站端口。
   - **Gateway 与多 Agent 编排**：通过 AgentCore Gateway 以 Agent IAM Role（SigV4）代签调用背后 MCP Server 与 Lambda，消除客户端密钥管理；单名协调者 Agent 可在同一会话与工具执行器内调度最多 20 个子 Agent，并搭配跨会话持久化 Memory Store、KMS 客户密钥、CloudTrail 与 CloudWatch Logs 全链路审计。服务本身不加收编排费，按 Bedrock 模型与 AgentCore 底层资源计费。

2. **OpenAI Responses API 24 小时 `persistent` 模式、`ChatGPT Work` 与安全实战（详见 OpenAI 专题页）**
   - **云端 24 小时持久运行**：[Persistent reasoning](https://developers.openai.com/api/docs/guides/persistent-reasoning)（Beta）允许开发者设置 `reasoning.experimental.persistent.deadline="24h"` 并挂载托管 `clock` 工具，使 `GPT-6.3 Astra` 在长达 24 小时的墙上时间内自主验证假设、迭代重构或监控长周期作业（当前暂不支持 Conversations API 与多 Agent）。
   - **长时任务工作台切换与安全落地**：[OpenAI 长时任务文档](https://learn.chatgpt.com/docs/long-running-work) 明确由 `ChatGPT Work` 正式接替旧版 `agent mode`，配套 `tunnel-client v0.0.23` 加固本地 MCP 穿透安全；同时 [Mozilla 案例披露](https://openai.com/business/customer-stories/mozilla-firefox-security) 借助 GPT-6 Cyber 与托管 Codex SDK 在三周内发现 146 个 Firefox 安全漏洞（其中 17 个为高危/严重级）。
   - **多云部署版图同步扩张**：除自家云端入口外，`GPT-6.3 Astra` 本周期内同步登陆 [Amazon Bedrock](https://aws.amazon.com/about-aws/whats-new/2026/12/openai-gpt-6-3-astra-on-amazon-bedrock/) 与 [Google Cloud Vertex AI](https://docs.cloud.google.com/gemini/platform/models/partner-models/openai/gpt-6-3-astra)。

3. **Cognition Devin 上线 `GPT-6.3 Astra`（Mandatory Check 1）**
   Cognition 于 12 月 11 日宣布 [GPT-6.3 Astra 正式上线 Devin Desktop 与 Devin CLI](https://devin.ai/blog/gpt-6-3-astra)。官方基准显示，在真实工程与可合并性评测集 FrontierCode 2.0 中，GPT-6.3 Astra 取得 `44.1%`（与 GPT-6.2 Astra 的 `44.2%` 持平），但单任务平均成本从 `$5.97` 降至 `$4.56`（降幅约 25%，输出 token 少 `18%`）；在 `xhigh` 思考档位下仍保持 `43.9%` 高分且单任务仅 `$2.89`。经核验，`cognition.com/blog`、`devin.ai/blog`、`docs.devin.ai/release-notes/overview`（最新 12-10）、`docs.devin.ai/cli/changelog/stable`（最新 `v3000.17.16` 12-09）、`devin.ai/pricing` 及 `status.devin.ai` 均**无新增**。

4. **xAI / Grok Bot `1.11.1`、`Grok Build Desktop 3.34` 补录与云电脑稳定性追踪（Mandatory Check 2）**
   - **Grok Bot `1.11.1`（12-11）**：[Grok Bot Changelog](https://grok.com/product/bot/changelog) 发布 macOS **Point and Chat**（菜单栏或快捷键指向屏幕任意内容直接发起上下文任务）；当 Bot 云电脑不可用时改由服务端技能库直接加载私有 Skills 与例行日程；**Team Audit Log** 新增护栏/Hook 拦截或暂停动作审计记录；支持聊天口令 `"pay now, auto approve"` 触发采购自动授权（单笔 Pay 链接 24h 有效、购物车保留 14 天）；优化 Tailscale 内网路由与 Settings 说明，将账单与月度消费上限合并为统一 Spend 面板，并支持 Google Slides 原位编辑及 Pages 交互式街道地图。
   - **Grok Build Desktop `3.34`（12-10，24–72h 补录）**：[Grok Build Changelog](https://grok.com/product/build/changelog) 强化 Cloud Agent 体验（按云环境分栏侧边栏、掉线点 `Try Again` 不再重复起新 Agent、后台桌面预览保活、只读云端文件折行）与 Computer Use 窗口边缘吸附悬浮预览；企业安全方面新增团队管理员按组授予 Marketplace 插件权限、支持 Kerberos/帐密企业代理、切断本地 MCP 获取 Grok Build 登录态并封禁未授权外链图片。同日 `Grok Bot 1.10.2` 支持跨团队/全组织共享 Team Bot 与 AWS 凭证插件。
   - **生态扩展与社区云电脑稳定性告警**：`cursor/plugins` 于 12 月 11–12 日连续合并三个托管 MCP 插件——[PR #1510 runneth](https://github.com/cursor/plugins/pull/1510)、[PR #1511 polymarket](https://github.com/cursor/plugins/pull/1511) 与 [PR #1512 nansen](https://github.com/cursor/plugins/pull/1512)，[xai-org/plugin-marketplace](https://github.com/xai-org/plugin-marketplace/commit/8020539) 同步 Pin 版本（`8020539`）。但在执行稳定性侧，[Cursor Forum #180529](https://forum.cursor.com/t/180529)（12-12 反馈共享云电脑自 11 日冻结且命令行 840s 超时、`CopyFromBox` 报 502）、[#180488](https://forum.cursor.com/t/180488)（共享云电脑卡在更新循环）、[#180485](https://forum.cursor.com/t/180485)（Windows `v1.11.0` 报 `"Bot's computer: Unreachable"`）与 [#180489](https://forum.cursor.com/t/180489)（Cursor CLI 私有 Worker `agent worker start` 间歇性 HTTP 503 `rpc_unavailable`）集中出现；官方状态 API `status.cursor.com` 显示全部正常，而 `status.x.ai` 根域返回 HTTP 403。经核，`grok.com/news`、`grok.com/product/api/changelog`、`docs.grok.com/developers/release-notes`、`docs.x.ai/build/agents-window/cloud-agent` 与 `cursor.com/changelog`（最新 12-07）均**无新增**。

5. **Anthropic Cowork `Dispatch` 退役收敛云端，状态页切至请求级可用性（详见 Claude 专题页）**
   Anthropic 于 12 月 11 日正式退役本地设备桥接器 [Dispatch in Claude Cowork](https://claude.com/changelog/dispatch-is-now-retired)（另见 [Help Center 13947068](https://support.claude.com/en/articles/13947068-what-happened-to-dispatch-in-claude-cowork)），不再允许发送新 Dispatch 消息且停用本地定时任务，将远程协作彻底集中到云端运行的新版 Cowork 与 Projects（beta），旧记忆与历史保留至少 30 天导出/迁移期。同日 [Status 页面改版](https://claude.com/changelog/status-page-uptime-from-requests) 以每 5 分钟实际请求成功率统计可用性（Claude Code 30 天达 `99.96%`），为企业 SLA 验收提供更接近真实执行面的观测依据。

6. **Browserbase 基于历史运行轨迹重构云浏览器模型路由器（24–72h 补录）**
   云端浏览器 Agent 基础设施 Browserbase 在 [Model Router 工程实践](https://www.browserbase.com/blog/how-we-optimized-model-router-to-cut-browser-workflow-costs) 中指出，生产流量里 88% 的 Stagehand 调用属于同一站点重复工作流；传统按 prompt 长度分类会使准确率从 `89.0%` 跌至 `73.5%`。新架构改用约 4ms 的缓存历史运行统计，将连续 3 次以上且成功率 ≥90% 的路径动态切至 `lite` 模型（转移 77% `act` 与 75% `extract` 调用且命中集历史成功率达 `99.8%`），连败 2 次立即升档 `power` 并设 30% 熔断，展现云端 Agent 通过运行时记忆自我降本的新路径。

## 海外厂商

- **GitHub Copilot 编程 Agent 接入 `GPT-6.3 Astra` 并修复云端 Agent 用量归因**（详见 OpenAI 专题页）
  GitHub 于 12 月 11 日起向 Pro+、Max、Business 与 Enterprise 全面推送 [GPT-6.3 Astra in GitHub Copilot](https://blog.github.com/changelog/2026-12-11-gpt-6-3-astra-in-github-copilot/)，重点增强 Copilot coding agent 与 Copilot CLI 的长程终端任务吞吐并按模型列表价计量。同时，[GitHub Copilot 用量报表修复公告](https://blog.github.com/changelog/2026-12-11-two-fixes-to-copilot-usage-reporting-ga/) 修复了一项影响企业管理层统计的统计失真：此前共享云端执行底座导致 Copilot code review 被误计入 `used_copilot_cloud_agent` / `used_copilot_coding_agent` 活跃用户，且单次审查拆成多后台会话重复计数；自 12 月 10 日报表起两者解耦归类，并预告明年 1 月切换 `ai_adoption_phase v2` 区分 Code-first、Agent-use 与 Agent-first 三阶段。

- **Microsoft Copilot Studio Defender 12 月 23 日规则失效倒计时**
  Computerworld 12 月 11/12 日发布警示 [Microsoft gives Copilot Studio customers until December 23 to preserve real-time AI agent protections](https://www.computerworld.com/article/4259987/microsoft-gives-copilot-studio-customers-until-december-23-to-preserve-real-time-ai-agent-protections.html)：Microsoft Defender 对 Copilot Studio Agent 的旧版接入体验将于 12 月 23 日退休，**现有实时拦截护栏不会自动迁移**；若企业 IT 未在节前手动禁用旧接入并重建自定义阻断策略，节假日期间未迁移 Agent 将“绿灯无报错地”静默降级为仅记录 `BehaviorInfo` 日志的审计模式（发生外泄只报警不拦截）。Microsoft Copilot Studio 与 Foundry 官方博客最近一日**无新增**（仍停留在 12-09）。

- **Google Cloud 强化多 Agent 护栏与实时语音视频架构；Google AI Ultra 试点限流遭吐槽**
  - Google Cloud 发表 [Designing better loops: multi-agent coding guardrails](https://cloud.google.com/blog/topics/developers-practitioners/designing-better-loops-how-to-build-reliable-guardrails-for-multi-agent-coding/)（总结超 1,300 次 Antigravity 与 Claude Code 任务评测，给出隔离容器、评审委员会与工作区快照设计）及 [Live Multimodal Agents 参考架构](https://cloud.google.com/blog/topics/consulting/a-reference-architecture-for-live-multimodal-agents/)（将 `Gemini 3.8 Live` 实时媒体网关、后台异步子 Agent 编排与 Memory Bank 解耦）。
  - 社区摩擦侧，[Google AI Developers Forum #212352](https://discuss.ai.google.dev/t/monthly-quota-exhausted-after-just-2-days-on-google-ai-ultra-no-usage-dashboard/212352) 与 [#212614](https://discuss.ai.google.dev/t/google-ai-ultra-220-month-used-with-hermes-agent-blocked-after-1-day-due-to-429-rate-limits/212614)（12-11）集中反映 `Google AI Ultra` 试点接入 OpenCode、Hermes Agent 等第三方编程 Agent 时，高消费订阅用户在 1–2 天内即触发 429 锁死月度配额且缺少用量透明面板。另外 `Google Jules` 维持 12 月 31 日下线前只读状态，Gemini Enterprise Agent Platform 12 月 9 日后**无新增**。

- **Cloudflare / Vercel / Netlify 运行与治理能力补强**
  - **Cloudflare**：[Turn on Search for Agents with the API](https://developers.cloudflare.com/changelog/post/2026-12-11-search-for-agents-api/)（12-11）支持通过 API 直接开关域级 `search_for_agents` 并绑定 AI Search 实例。
  - **Vercel**：发布 [Vercel Passport Python SDK](https://vercel.com/changelog/vercel-passport-python)（12-11，支持验证 Agent 与访客身份及本地测试凭据）以及 [Vercel Connect 审批工作流](https://vercel.com/changelog/request-vercel-connect-connectors-for-approval)（12-11，成员申请接入外部连接器后需授权管理员审批授权 Scope）；另有 AI Gateway 接入 GPT-6.3 Astra 及 `vercel/ai` 更新 `ai@7.1.5`（详见 OpenAI 专题页）。
  - **Netlify**：[AI Gateway 与 Agent Runners 接入 GPT-6.3 Astra](https://www.netlify.com/changelog/gpt-6-3-astra-ai-gateway-agent-runners/)，提升云端部署与异步 Agent 任务并发质量。

- **Replit 整合 Work IQ 与承接 Anything 停服迁移**
  [Replit 12 月 11 日更新](https://docs.replit.com/updates/2026/12/11/changelog) 面向付费与企业用户 GA 上线 **Microsoft Work IQ**（打通 M365 邮件、会议与文件上下文），同时顺势推出 `Move your Anything app to Replit` 一键 zip 导入向导与折叠式工具调用展示。同日，曾主打 AI 全栈应用的平台 [Anything 发布停服公告](https://www.anything.com/docs/closure)：12 月 11 日正式关停编辑器不再允许新建或修改项目，托管运行时将于 2027 年 1 月 4 日下线、未导出数据 3 月 4 日永久清除，成为海外托管 AI Builder 赛道合并清退的标志性样本。

- **Databricks 企业检索子 Agent 与多 Agent 编排底座迭代（含 LangSmith 72h 补录）**
  - **Databricks**：[Instructed-Retriever-2](https://www.databricks.com/blog/instructed-retriever-2-frontier-quality-search-across-enterprise-data)（12-11）作为主 Agent 可调用的专职检索子 Agent 上线 Genie Agents 与 Genie One，跨越工作区表/看板、非结构化文档以及 Slack/Jira/Google Drive 检索并回传高精排序证据；配合 `Wide & Deep` 并行+迭代测试时扩展，实现较前沿通用模型提速达 2 倍、延迟与推理成本大幅压降。（注：Snowflake 本周期内 AaaS **无新增**，前一日仅上线第三方 MaaS 模型。）
  - **LangSmith Managed Agents（72h 补录）与开源编排框架**：LangChain 12 月 9 日晚推出的 [LangSmith Managed Agents](https://www.langchain.com/blog/langsmith-managed-agents) 将 `Deep Agents` 长程 Harness 与 `LangSmith Agent Server` 封装为全托管/BYOC/自托管持久 Agent 服务（内置隔离沙箱、定时调度、出站白名单与全局急停），配套 [12 月刊调研](https://www.langchain.com/blog/december-2026-langchain-newsletter) 显示 33% 工程师将安全合规列为上线阻碍、仅 12% 对生产回归捕捉有强信心。开源编排侧，[CrewAI 1.15.52](https://github.com/crewAIInc/crewAI/releases/tag/1.15.52)（`2026-12-12 02:52`）转正对话式 Agent 与项目能力并引入异步 `JevDecisionTool`；[LangGraph 1.3.3](https://github.com/langchain-ai/langgraph/releases/tag/1.3.3)（`08:30`）与 [DeepAgents `deepagents-talon==0.1.3` / `code` / `acp`](https://github.com/langchain-ai/deepagents/releases/tag/deepagents-talon%3D%3D0.1.3) 持续优化检查点与多子 Agent 协作。
  - **常规巡检无新增**：`Lindy`（更新日志停留在 Dec 4，未见新功能上线）、`Manus`、`Amp`、`Factory`、`Workday`、`E2B`、`Amazon Q Developer` 本周期内均**无新增** AaaS 发布。

## 中国厂商（重点：字节跳动）

- **字节跳动 1：12 月 18 日起全面落地内部 `Agent Plan` AI 办公资源包，建立“基线+共担+数字员工独立配额”制度**
  据 [IT之家](https://www.ithome.com/1/040/501.htm) 与 [凤凰网科技](https://tech.ifeng.com/c/8ylmDPlZQJN) 等多家媒体 12 月 11 日披露的字节内部通知，字节跳动将于 **2026 年 12 月 18 日**起对全员日常 AI 办公资源统一实行 **Agent Plan** 方案，同时打通自研与外部主流大模型及各类 AI 办公/编程工具：
  - **分序列个人基础额度**：技术、质量保障、AI 数据运营、数据科学、企业解决方案序列每月 `1,500 美元`（约合人民币 10,032 元）；其他序列每月 `500 美元`（约合人民币 3,344 元）。
  - **超额阶梯分担与 ROI 约束**：超出个人基础额度至 `1.5` 倍部分由员工承担 `5%`；`1.5–5` 倍部分员工承担 `10%`；超过 `5` 倍部分 `100%` 自费。
  - **团队/数字员工隔离与数据红线**：面向业务项目及“数字员工”运行申请独立的团队方舟配额（不挤占个人日常额度），同时自 12 月 23 日起严禁个人 AI 账号处理 L2–L4 级机密云文档与代码仓，标志着超大型科技企业率先完成从“鼓励试用”到“Agent 算力 FinOps + 权限隔离”的制度化治理。

- **字节跳动 2：“扣子（Coze）”品牌 12 月 11 日正式切换为 `TRAE 轻量版` / `TRAE 编程轻量版`**
  原 [扣子官网（coze.cn）](https://www.coze.cn/) 已在 12 月 11 日切换展示 **TRAE 轻量版**（`lite.trae.cn`）与 **TRAE 编程轻量版**（`code-lite.trae.cn`），官网横幅明确提示 **2027 年 1 月 7 日后将不再支持从 coze.cn 进入**；同步发布的 [团队与企业版升级指引](https://www.coze.cn/open/docs/guides/coze-brand-upgrade-for-team-and-enterprise) 与 [团队版升级指引](https://www.coze.cn/open/docs/guides/coze-brand-upgrade-for-team) 明确原有空间资产、会员权益、云电脑三方精选 Agent 与 Vibe Coding 全栈部署能力全面并入 TRAE 统一产品与生态体系。

- **字节跳动 3：`volcengine-cli` v2.0.7 备版与 TRAE 社区动态（豆包工作无新增）**
  开源侧 [volcengine/volcengine-cli commit b971add](https://github.com/volcengine/volcengine-cli/commit/b971add) 于 12 月 11 日准备 `v2.0.7` 发布，新增识别 `Antigravity (agy)` 为 Skill 调用方并在 `mcp-user-agent` 中标识 `call_api`/`run_script`。社区侧，[TRAE 中文社区 #611158](https://forum.trae.cn/t/topic/611158) 截至 12 月 12 日凌晨仍有开发者汇报 `api/agent/v5/generate` 接口 502 问题；正向演进方面，[社区 #611912](https://forum.trae.cn/t/topic/611912) 反映用量管理已上线**按项目聚合统计积分**功能，另 [PICO 联合 TRAE 发起「圣诞空间奇境」Vibe Coding 征集赛](https://news.nweon.com/144691)。注：`豆包工作` 教师免费权益发布于 12 月 10 日，最近一日**无新增**版本动作。

- **阿里（Qoder / 千问办公 / 百炼）**：Qoder 连续交付三端维护更新——[Qoder CLI 1.1.111](https://changelog.qoder.com/cli)（12-11 修复远程空闲断连、新增 Headless `--forward-subagent-text` 与 stdio MCP 握手重试）、[QoderWake 1.3.1](https://changelog.qoder.com/qoderwake)（12-11/12 连发 1.3.0 与 1.3.1，增强单 Waker 大包记忆恢复并修复钉钉实时收发及登录配对）、[Qoder IDE 1.44.1](https://changelog.qoder.com/ide)（12-11 新增模型下线日历提示与 diff 单文件一键收拒）；同时 `QwenLM/qwen-code` 12 月 12 日提交 [PR #20052](https://github.com/QwenLM/qwen-code/pull/20052) 实现 `managed-agent` EventTransport 软降级并完善 `acp-bridge` 与 Hosted Store（详见开源专题页）。此外，[澎湃新闻 12 月 12 日报道](https://www.thepaper.cn/newsDetail_forward_34677059) 证实阿里 ATH 12 月 9 日成立企业 AI 事业部整合千问办公、钉钉、Qoder、瓴羊由陈宇森统筹，并援引 QuestMobile 2026 年 10 月数据称千问办公多端 MAU 达 4,670.9 万，位居国内办公 Agent 赛道第一。百炼控制台最近一日**无新增**。

- **百度（百度搭子 × 广州联通百万坐席签约落地）**：[央广网 12 月 12 日报道](https://www.cnr.cn/gd/guangdongyaowen/20261212/t20261212_527901214.shtml) 披露中国联通广州市分公司与百度智能云正式签署战略合作，联合推出政务、工业、医疗、教育、交通五大行业解决方案及 **百度搭子百万坐席支持计划**，确立“中小企业坐席订阅、大型央国企‘坐席+项目’双轨、政务数据不出域私有化+FDE 现场驻场”的分层交付样板，并为南航、广州港集团等五家“首席体验官”单位授牌。千帆平台文档停留在 12 月 10 日，最近一日**无新增**。

- **腾讯（WorkBuddy 昆山 3.3 万教师公益落地；删除争议尚无官方新回应）**：[扬子晚报/紫牛新闻 12 月 12 日报道](https://www.yzwb.net/news/ch/202612/t20261212_421499.html) 显示 12 月 11 日下午 **WorkBuddy 教育公益版**在昆山全域落地，全市 3.3 万名专任教师及教育工作者开通账号用于互动地理仿真、校园数字窗口与双核校本知识库构建。前日引发关注的 WorkBuddy 文件删除争议及 CodeBuddy、元宝桌面端产品线最近一日均**无新增**公告或版本更新。

- **月之暗面（Kimi Work）与 ChatCut**：[Kimi Work 12 月 11 日宣布](https://www.ithome.com/1/040/417.htm) 接入 30+ 款主流办公插件（覆盖飞书、钉钉、企业微信、腾讯会议、WPS 云文档、百度网盘、夸克网盘、Notion 等），并在 macOS 桌面端首发 **技能录制（Record-to-Skill）**，支持直接录制人类操作流沉淀为可复用 Skill。视频侧 [ChatCut 12 月 11 日发布桌面端 0.12.14](https://chatcut.io/zh/docs/changelog/2026-12-11-magi-2-desktop-0-12-14-capcut-fcp-timelines-connectors)，集成 MAGI-2 视频生成与统一连接器面板。

- **智谱 / DeepSeek**：两家官方托管 AaaS 平台最近一日均**无新增**发布。

## Coding Agent / Harness 的 AaaS 边界

结合今日开源专题页的最新代码进展，开源编码 Harness 与托管 AaaS 的结构性分界进一步明晰（详见开源专题页）：

1. **`DeepSeek Harness (DSH)` `dsh-v0.3.0-alpha.1`：典型的本地/自托管执行面**
   `2026-12-11 21:42 +08:00` 发布的 [dsh-v0.3.0-alpha.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-alpha.1) 新增 CUA 桌面操控视觉边界反馈（`#9808`）、PTC `disableNodeApi` 沙箱与 Codex/Claude MCP 导入。尽管其已具备多步骤计算机操作与工具编排能力，但执行进程、沙箱生命周期与模型凭证均完全托管在用户本机或自有服务器中（企业若混用开发者个人 API Key 还面临 Jazz Security 指出的旁路 DLP 风险，详见 Claude 专题页），因此 **DSH 仍属于开源本地 Harness，而非托管 AaaS**。
2. **`Pi v1.10.0` × `Radius`：本地 Harness 嫁接云端控制面的典型跨界样本**
   Earendil 于 `2026-12-12 06:48 +08:00` 发布 [Pi v1.10.0](https://github.com/earendil-works/pi/releases/tag/v1.10.0) 适配 GPT-6.3 Astra，并在 [commit 6fd9725](https://github.com/earendil-works/pi/commit/6fd9725) 中为本地 CLI 按密钥接入 [Radius](https://earendil.com/posts/radius/) 的托管 Provider、MCP 服务端与远端 Machines 路由。尽管 Pi 启动广告近期在 HN 引发社区反弹，但从架构上讲，**Radius 已承担推理路由、Artifact 托管与远程设备中继职能，位于“开源本地 Harness → 混合/半托管 AaaS”的临界带**（区别于尚未落地的纯云端 Durable 执行）；这与 `DSH` 的纯粹自托管形成鲜明对比。
3. **其余主流 Harness 动态**：[Cline PR #16034](https://github.com/cline/cline/pull/16034) 仅完成安全依赖覆盖（维持 `v4.1.28`）、[OpenCode `process-daemon-v0.6.1`](https://github.com/anomalyco/opencode/releases/tag/process-daemon-v0.6.1) 优化本地 PTY 守护，Aider/Continue/Roo Code 本周期均无云端托管更新，继续归口开源专题页。

## AaaS 与 MaaS/PaaS 边界说明

- **归入 AaaS 正文**：凡具备云端/托管 Agent Loop（如 AWS Bedrock `Claude Managed Agents`、LangSmith `Managed Agents`）、长时异步状态或云桌面/云沙箱（OpenAI `persistent` 24h 模式、`ChatGPT Work`、Devin、Grok Bot/Build Cloud Agent、GitHub Copilot cloud agent、Netlify Agent Runners、TRAE 轻量版云电脑）、或组织级 Agent 控制面/计费/审计治理（字节 `Agent Plan`、Defender in Copilot Studio 护栏、GitHub Copilot 归因、Browserbase 路由、Replit/Anything 托管应用生命周期、百度搭子坐席级行业交付、QoderWake/Kimi Work 跨应用执行）均纳入正文。
- **剥离至邻近信号观察池**：纯模型 API 独立上新、推理引擎开源（如 Cloudflare `Infire`、`GPT-6.3 Astra` 纯文本 API 定价、`MiniMax MIM` 模型内测）、或仅反映算力供给治理与泛社区反作弊的外围事件不与托管 Agent 产品混为一谈。

## 日期未确认

- **`claude.ai/u/` 托管入口路径线索**（详见 Claude 专题页）：社区与媒体从 Anthropic 域名探测到用户级 Agent/空间访问路径线索，但官方尚未发布文档或确认上线时间，暂不计入正式发布。
- **腾讯 `Agent Harness Engineer` 招聘线索**：[Tencent Careers postId=2064594834597003264](https://careers.tencent.com/jobdesc.html?postId=2064594834597003264) 公开面向长程 Agent 工具链与运行环境工程师的招聘，页面未标明具体发布日期，仅作研发投入参考（归入邻近信号观察池）。

## 未证实传闻

- **Anthropic “Model 7” 多季度跨度传闻**（仅 **1** 家媒体 VentureBeat 单一信源提及，详见 Claude 专题页）：缺乏 Anthropic 官方确认且偏底层模型迭代，仅作单信源观察留存。
- **Cursor / Grok Bot 多进程异常与 TRAE 4011 三日限流线索**（各自仅 **1** 条社区用户单帖反馈）：[Cursor Forum #180498](https://forum.cursor.com/t/180498) 反映 12 月 10–11 日会话出现 4 项进程完整性中断症状；[TRAE 中文社区 #611863](https://forum.trae.cn/t/topic/611863) 反映账号触发 4011 限流持续三日（官方要求邮件核查个例）。在获得两家官方系统性故障确认或更多独立交叉样本前，严禁将其外推为全局性限流或服务退化。

## 邻近信号观察池

- **Cloudflare 开源 Rust 推理引擎 `Infire`（MaaS/基础设施，详见开源专题页）**：[Open-sourcing Infire](https://blog.cloudflare.com/open-sourcing-infire/)（12-11）展示基于 RDMA 分离式 prefill 的推理引擎架构，在 Kimi K2.7 上较 SGLang prefill 最高提速 `44%`，降低高并发 Agent 循环的底层 Token 延迟。
- **MiniMax 内部模型 `MIM` 开启小范围内测（12-11）**：[MiniMax News](https://www.minimax.cn/news/mim) 宣布对受信任国内企业与科研机构开放内部前沿模型小范围评测，偏底层模型安全性与能力验证。
- **闲鱼 12 月 11 日明令禁售境外大模型账号、API 中转与 Token 商品**：[东方财富网援引闲鱼官方公告](https://finance.eastmoney.com/a/202612123954145877.html) 明确打击境外大模型账号、境内外 API 密钥/中转服务与越狱商品交易，客观上压缩国内灰色“API 转发套壳 Agent”的二级分销通路。
- **B 站公布“AI 大肥鱼”自动化智能体账号治理战果（12-11）**：[IT之家报道](https://www.ithome.com/1/040/787.htm) B 站累计处置约 400 万+ 异常评论并禁言 2 万个违规账号，折射消费级平台对恶意自动化 Agent 的风控对抗常态化。
- **纯 MaaS 与组织招聘边际信号**：`GPT-6.3 Astra` 模型本体 `$8/$40` 计费（详见 OpenAI 专题页）及腾讯 [Agent Harness Engineer 招聘](https://careers.tencent.com/jobdesc.html?postId=2064594834597003264) 同步留档观察。

## 趋势研判

1. **云厂商与编排层正向“托管控制面 + 自管执行面”解耦收敛**：AWS `Claude Managed Agents`（云端状态/Loop + 纯出站自管 Tool Runner）、LangSmith `Managed Agents`（Cloud/BYOC 双模）与 Browserbase 轨迹缓存路由表明，企业客户既要省去自己维护长程 Loop、检查点与记忆库的基建成本，又绝不愿交出 VPC 算力与本地凭证主权；“出站长连接沙箱 + 网关代签 MCP”正在取代全封闭黑盒虚拟机成为行业标准。
2. **订阅制黑盒配额撞墙，Token FinOps 与“默许失效防线”成为企业采购刚需**：一端是 Google AI Ultra 试点第三方编程 Agent 出现一两天耗尽月度配额且缺乏明细仪表盘的剧烈摩擦，另一端是字节跳动用 `Agent Plan`（`$1,500/$500` 基线 + 团队独立池 + 超额 5%/10%/100% 阶梯分担）与 TRAE 按项目统计积分直接把 Agent 算力纳入企业级 ROI 核算；同时微软 Defender 规则 12 月 23 日到期若不迁移将静默降级为“只审计不阻断”，再次提醒买方必须对 Agent 安全策略执行 fail-closed 强校验。
3. **应用层“去赛马化”与尾部清洗同步加速**：海外估值一度过亿美元的 `Anything` 关停编辑器引发向 Replit 迁移，国内字节于 12 月 11 日将“扣子”正式并入 `TRAE 轻量版`、阿里几天前刚把千问办公/钉钉/Qoder/瓴羊拢入同一企业 AI 事业部，AaaS 市场正在告别早期的多套马甲跑马圈地，全面进入“统一底座 + 行业坐席交付（如百度搭子百万坐席）”的深水区。

## 来源链接

- **核心托管与长程执行**：
  - [Introducing Claude Managed Agents for Amazon Bedrock (preview)](https://aws.amazon.com/blogs/machine-learning/introducing-claude-managed-agents-for-amazon-bedrock-preview/)
  - [aws-samples/anthropic-on-aws (Claude Managed Agents 示例)](https://github.com/aws-samples/anthropic-on-aws/tree/main/claude-managed-agents-for-amazon-bedrock)
  - [Anthropic: Dispatch in Claude Cowork is now retired](https://claude.com/changelog/dispatch-is-now-retired)
  - [Anthropic Help Center: What happened to Dispatch](https://support.claude.com/en/articles/13947068-what-happened-to-dispatch-in-claude-cowork)
  - [Anthropic: Status page uptime from requests](https://claude.com/changelog/status-page-uptime-from-requests)
  - [OpenAI API: Persistent reasoning (24h Beta)](https://developers.openai.com/api/docs/guides/persistent-reasoning)
  - [OpenAI Learn: Long-running work & ChatGPT Work](https://learn.chatgpt.com/docs/long-running-work)
  - [AWS What's New: GPT-6.3 Astra on Amazon Bedrock](https://aws.amazon.com/about-aws/whats-new/2026/12/openai-gpt-6-3-astra-on-amazon-bedrock/)
  - [Google Cloud Docs: GPT-6.3 Astra on Vertex AI](https://docs.cloud.google.com/gemini/platform/models/partner-models/openai/gpt-6-3-astra)
  - [OpenAI Business: Mozilla Firefox security with GPT-6 Cyber & Codex](https://openai.com/business/customer-stories/mozilla-firefox-security)
  - [Cognition / Devin: GPT-6.3 Astra is now available in Devin](https://devin.ai/blog/gpt-6-3-astra)
  - [xAI: Grok Bot 1.11.1 Changelog](https://grok.com/product/bot/changelog)
  - [xAI: Grok Build Desktop 3.34 Changelog](https://grok.com/product/build/changelog)
  - [cursor/plugins PR #1512 (nansen)](https://github.com/cursor/plugins/pull/1512) / [#1510 (runneth)](https://github.com/cursor/plugins/pull/1510) / [#1511 (polymarket)](https://github.com/cursor/plugins/pull/1511)
  - [xai-org/plugin-marketplace commit 8020539](https://github.com/xai-org/plugin-marketplace/commit/8020539)
  - [Cursor Forum: #180529](https://forum.cursor.com/t/180529) / [#180488](https://forum.cursor.com/t/180488) / [#180485](https://forum.cursor.com/t/180485) / [#180489](https://forum.cursor.com/t/180489)
  - [Browserbase: How we optimized Model Router](https://www.browserbase.com/blog/how-we-optimized-model-router-to-cut-browser-workflow-costs)
- **海外厂商与编排框架**：
  - [GitHub Changelog: GPT-6.3 Astra in GitHub Copilot](https://blog.github.com/changelog/2026-12-11-gpt-6-3-astra-in-github-copilot/)
  - [GitHub Changelog: Copilot usage reporting fixes](https://blog.github.com/changelog/2026-12-11-two-fixes-to-copilot-usage-reporting-ga/)
  - [Computerworld: Defender in Copilot Studio Dec 23 deadline](https://www.computerworld.com/article/4259987/microsoft-gives-copilot-studio-customers-until-december-23-to-preserve-real-time-ai-agent-protections.html)
  - [Google Cloud: Guardrails for multi-agent coding](https://cloud.google.com/blog/topics/developers-practitioners/designing-better-loops-how-to-build-reliable-guardrails-for-multi-agent-coding/)
  - [Google Cloud: Live multimodal agents reference architecture](https://cloud.google.com/blog/topics/consulting/a-reference-architecture-for-live-multimodal-agents/)
  - [Google AI Dev Forum: Ultra 2-day quota exhaustion (#212352)](https://discuss.ai.google.dev/t/monthly-quota-exhausted-after-just-2-days-on-google-ai-ultra-no-usage-dashboard/212352) / [Hermes 429 block (#212614)](https://discuss.ai.google.dev/t/google-ai-ultra-220-month-used-with-hermes-agent-blocked-after-1-day-due-to-429-rate-limits/212614)
  - [Cloudflare: Turn on Search for Agents with the API](https://developers.cloudflare.com/changelog/post/2026-12-11-search-for-agents-api/)
  - [Vercel: Passport Python SDK](https://vercel.com/changelog/vercel-passport-python) / [Connect approval workflow](https://vercel.com/changelog/request-vercel-connect-connectors-for-approval)
  - [Netlify: GPT-6.3 Astra in AI Gateway and Agent Runners](https://www.netlify.com/changelog/gpt-6-3-astra-ai-gateway-agent-runners/)
  - [Replit Changelog (2026-12-11)](https://docs.replit.com/updates/2026/12/11/changelog)
  - [Anything Docs: Anything is closing](https://www.anything.com/docs/closure)
  - [Databricks: Instructed-Retriever-2](https://www.databricks.com/blog/instructed-retriever-2-frontier-quality-search-across-enterprise-data)
  - [LangChain: LangSmith Managed Agents](https://www.langchain.com/blog/langsmith-managed-agents) / [Dec 2026 Newsletter](https://www.langchain.com/blog/december-2026-langchain-newsletter)
  - [CrewAI 1.15.52](https://github.com/crewAIInc/crewAI/releases/tag/1.15.52) / [LangGraph 1.3.3](https://github.com/langchain-ai/langgraph/releases/tag/1.3.3) / [DeepAgents deepagents-talon 0.1.3](https://github.com/langchain-ai/deepagents/releases/tag/deepagents-talon%3D%3D0.1.3)
- **中国厂商动态**：
  - [IT之家：字节 AI 办公新政 Agent Plan 曝光](https://www.ithome.com/1/040/501.htm) / [凤凰网科技报道](https://tech.ifeng.com/c/8ylmDPlZQJN)
  - [TRAE 轻量版官网（原扣子）](https://www.coze.cn/) / [团队与企业版升级指引](https://www.coze.cn/open/docs/guides/coze-brand-upgrade-for-team-and-enterprise) / [团队版升级指引](https://www.coze.cn/open/docs/guides/coze-brand-upgrade-for-team)
  - [volcengine/volcengine-cli commit b971add](https://github.com/volcengine/volcengine-cli/commit/b971add)
  - [TRAE 社区 #611158](https://forum.trae.cn/t/topic/611158) / [#611912](https://forum.trae.cn/t/topic/611912) / [PICO × TRAE 活动](https://news.nweon.com/144691)
  - [Qoder CLI 1.1.111](https://changelog.qoder.com/cli) / [QoderWake 1.3.1](https://changelog.qoder.com/qoderwake) / [Qoder IDE 1.44.1](https://changelog.qoder.com/ide)
  - [QwenLM/qwen-code PR #20052](https://github.com/QwenLM/qwen-code/pull/20052) / [澎湃新闻：阿里企业 AI 事业部与千问办公 MAU](https://www.thepaper.cn/newsDetail_forward_34677059)
  - [央广网：广州联通 × 百度智能云与百度搭子百万坐席](https://www.cnr.cn/gd/guangdongyaowen/20261212/t20261212_527901214.shtml)
  - [扬子晚报/紫牛新闻：WorkBuddy 教育公益版落地昆山](https://www.yzwb.net/news/ch/202612/t20261212_421499.html)
  - [IT之家：Kimi Work 接入 30+ 插件与技能录制](https://www.ithome.com/1/040/417.htm)
  - [ChatCut 0.12.14 更新日志](https://chatcut.io/zh/docs/changelog/2026-12-11-magi-2-desktop-0-12-14-capcut-fcp-timelines-connectors)
- **边界样本、传闻与邻近信号**：
  - [DeepSeek Harness dsh-v0.3.0-alpha.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-alpha.1) / [Pi v1.10.0](https://github.com/earendil-works/pi/releases/tag/v1.10.0) / [Pi commit 6fd9725](https://github.com/earendil-works/pi/commit/6fd9725) / [Earendil Radius](https://earendil.com/posts/radius/) / [Cline #16034](https://github.com/cline/cline/pull/16034) / [OpenCode process-daemon-v0.6.1](https://github.com/anomalyco/opencode/releases/tag/process-daemon-v0.6.1)
  - [Cursor Forum #180498](https://forum.cursor.com/t/180498) / [TRAE 社区 #611863](https://forum.trae.cn/t/topic/611863)
  - [Cloudflare Infire](https://blog.cloudflare.com/open-sourcing-infire/) / [MiniMax MIM 内测](https://www.minimax.cn/news/mim) / [闲鱼 AI 治理公告](https://finance.eastmoney.com/a/202612123954145877.html) / [B站“AI 大肥鱼”治理](https://www.ithome.com/1/040/787.htm) / [腾讯招聘 Agent Harness Engineer](https://careers.tencent.com/jobdesc.html?postId=2064594834597003264)

## 采集状态

- **主扫描窗口**：`2026-12-11 11:00 +08:00` 至 `2026-12-12T11:29:08+08:00`（24–72 小时观察池补录 `Grok Build Desktop 3.34`、`Browserbase Model Router`、`LangSmith Managed Agents` 及 `Earendil Radius`）。
- **重点必查与常规巡检无新增**：
  - Cognition Devin 除 12 月 11 日 `GPT-6.3 Astra` 上线外，`cognition.com/blog`、`devin.ai/blog`、`docs.devin.ai/release-notes/overview`（12-10）、`docs.devin.ai/cli/changelog/stable`（12-09 `v3000.17.16`）、`status.devin.ai` 均**无新增**。
  - xAI / Grok 除 `Grok Bot 1.11.1`、`cursor/plugins`、`xai-org/plugin-marketplace` 与论坛故障外，`grok.com/news`、`grok.com/product/api/changelog`、`docs.grok.com/developers/release-notes`、`docs.x.ai/build/agents-window/cloud-agent`、`cursor.com/changelog`（12-07）均**无新增**。
  - 海外与国内巡检 `Lindy`（最新 12-04）、`Snowflake`（AaaS 无新增）、`Google Jules`（只读态无新增）、`Gemini Enterprise Agent Platform`（12-09 后无新增）、`Microsoft Copilot Studio Blog`（12-09 后无新增）、`Workday`、`Manus`、`Amp`、`Factory`、`E2B`、`Amazon Q`、阿里百炼控制台、百度千帆（最新 12-10）、字节豆包工作、腾讯 CodeBuddy/元宝、智谱与 DeepSeek 官方托管 AaaS 均**无新增**。
- **采集受限/降级说明**：`status.x.ai` 根域返回 HTTP 403（已通过 `status.cursor.com` API 验证状态）；`docs.coze.cn/coze-brand-upgrade-for-personal` 返回 HTTP 400 UA Forbidden（已改采 `www.coze.cn` 团队/企业版官方升级文档 HTTP 200）；`api-docs.deepseek.com/news`、`open.workbuddy.cn/docs/changelog`、`docs.qoder.com/zh/changelog`、`help.aliyun.com/zh/model-studio/new-features/`、`comate.baidu.com/zh/changelog` 返回 HTTP 404；`163264.com/26195` 请求超时（已改采东方财富网全文转载）。
- **交叉引用同步**：已核对今日 Batch 1 `claude`、`openai`、`open-source` 三份数据源，相关重叠源均已显式标注对应专题页并聚焦 AaaS 托管边界分析。

今日扫描完成，共 72 条动态，重点：AWS Bedrock 详述 Claude Managed Agents（Preview）托管环与出站自管执行器架构；字节跳动敲定 12 月 18 日全员 Agent Plan（$1,500/$500 额度+数字员工独立池）并将扣子正式切换为 TRAE 轻量版；OpenAI Responses API 上线 24 小时 persistent 模式并同步推向 Copilot/Devin/Bedrock/Vertex AI/Netlify；Grok Bot 1.11.1 上线 Point and Chat 但社区爆发共享云电脑冻结；微软警告 Defender in Copilot Studio 规则 12 月 23 日未迁移将静默降级审计模式；百度搭子百万坐席签约广东、Kimi Work 接入 30+ 插件并上线技能录制、Qoder 三端连续迭代。

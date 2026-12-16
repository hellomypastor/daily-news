---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-15T00:00:00+08:00"
updatedAt: "2026-12-15T11:25:00+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "How we rebuilt LangSmith Chat into a persistent agent"
featuredUrl: "https://www.langchain.com/blog/how-we-rebuilt-langsmith-chat-into-a-persistent-agent"
featuredSummary: "LangChain 披露将 LangSmith Chat 重构为运行在 Managed Agents 上的持久化 Agent Engine，配备每会话无凭证沙箱、子代理、定时调度、Slack Agent Auth 与 MCP Server。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-14"
featuredTags: ["LangChain","LangSmith","AaaS","Managed Agents","Persistent Agent"]
featuredImage: "https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/6b184173a43c8c8efef3baf5_persistent-agents-cover-a-v7.png"
featuredImageAlt: "LangChain LangSmith Persistent Agent 架构配图"
featuredImageCaption: "LangChain 披露将 LangSmith Chat 重构为持久化常驻 Agent（Engine）的生产架构（配图来源：LangChain Blog）"
tags:
  - "观察池"
  - "邻近信号"
  - "日期未确认"
  - "未证实传闻"
  - "AaaS"
  - "Access Control"
  - "Agent"
  - "Agent Compute Engine"
  - "Agent Governance"
  - "Agent Team"
  - "Agent Toolkit"
  - "Agents"
  - "Alibaba"
  - "Antigravity"
  - "APM"
  - "Apple"
  - "Approval"
  - "Async Worker"
  - "Benchmark"
  - "Browser Agent"
  - "Browser Isolation"
  - "Browserbase"
  - "Budgets"
  - "ByteDance"
  - "Checkpoint"
  - "CLI"
  - "Cloud Agent"
  - "Cloudflare"
  - "Cloudroom"
  - "CodeBuddy"
  - "Cognition"
  - "Control Plane"
  - "CUA"
  - "Cursor"
  - "DeepAgents"
  - "DeepSeek"
  - "DeerFlow"
  - "Devin"
  - "Dify"
  - "Docs"
  - "Doubao"
  - "DSH"
  - "E2B"
  - "Enterprise"
  - "Eve"
  - "Fact Check"
  - "Gemini Agent"
  - "Google"
  - "Google Cloud"
  - "Grok"
  - "Grok Bot"
  - "Grok Build"
  - "GUI Agent"
  - "Harness Boundary"
  - "Incident"
  - "Kimi Code"
  - "LangChain"
  - "LangGraph"
  - "LangSmith"
  - "MaaS"
  - "Managed Agent"
  - "Managed Agents"
  - "Mastra"
  - "MCP"
  - "MicroSandbox"
  - "Microsoft"
  - "MiniMax"
  - "Moonshot"
  - "Observability"
  - "Open Computer Use"
  - "Open SWE"
  - "OpenAgentCore"
  - "OpenBot"
  - "OpenHands"
  - "OpenViking"
  - "OS"
  - "Outcomes"
  - "PaaS"
  - "Persistent Agent"
  - "Pi"
  - "Plugins"
  - "PR Automation"
  - "Pricing"
  - "Qiniu"
  - "Quota"
  - "Qwen"
  - "Reliability"
  - "Runtime"
  - "Sandbox"
  - "Scheduler"
  - "SDK"
  - "SDLC"
  - "Security"
  - "Stagehand"
  - "Tencent"
  - "TRAE"
  - "Vercel"
  - "Vercel Agent"
  - "Volcengine"
  - "Web Shell"
  - "WebMCP"
  - "WorkBuddy"
  - "WorkBuddy Code"
  - "Workflow"
  - "xAI"
  - "zcode"
  - "Zhipu"
---

# AaaS（Agent-as-a-Service）行业动态日报（2026-12-15）

过去 24 小时（Asia/Shanghai `2026-12-14 11:00` 至 `2026-12-15 11:25`），海外与国内托管 Agent 平台在**“按结果+预算自治（Outcome-Driven Budgets）”、“沙箱与持久化运行时可靠性”**以及**“移动端 OS 围城 vs 云端/无头控制面”**三条主线上集中分化：Cognition 推出 Devin Bots `Outcomes and Budgets`，LangChain 将 LangSmith Chat 重构为基于 Managed Agents 运行的持久化 `Engine`，Google 向免费用户铺开依赖 `Agent Compute Engine` 隔离虚机的连续主动式 Gemini Agent；与此同时，xAI/Grok Bot 在推出 `1.11.2` 审批与仓库连接改进之际暴露出 `>100 GB` 沙箱存储替换清空与回滚事故，字节跳动则在同日一边推出 TRAE 云端「Agent Team」与 Agent Flow、另一边正式下线豆包手机助手系统级 GUI 智能体服务；开源托管侧 MiniMax 发布 Go 重构的 `OpenAgentCore v0.1.0/v0.2.0`。

## 重点动态

- **Cognition Devin 推出 `Outcomes and Budgets`，Agent 从“逐单派活”走向“组织架构图+共享 ACU 预算自治”**：12 月 14 日发布博客与文档，允许团队向组织架构图中的共享 Devin Bot 分配可量化指标目标（Outcome）与共享 ACU/美元预算，Bot 自动拆解方案、调度子会话并在 Slack 与 `app.devin.ai/bots/outcomes` 中汇报进度；Cognition 内部案例自述实现 Datadog 云账单约 `$8M` 年化省钱线索、PR 审查成本降 `50%` 及 CI 中位耗时由 `13` 分钟降至 `4` 分钟（待第三方复现）。详见 [Outcomes and Budgets](https://devin.ai/blog/outcomes-and-budgets)。
- **LangChain 将 LangSmith Chat 重构为持久化常驻 Agent（Engine）**：12 月 14 日 LangChain 公布将原一次性问答助手重写为底层运行在 LangSmith Managed Agents 上的持久化 Agent，为每次对话配独立无凭证沙箱、子代理、用户级定时任务与 Slack `Agent Auth` 多人协同权限，并依托 MCP Server 削减约 `24,700` 行工具胶水代码。详见 [How we rebuilt LangSmith Chat into a persistent agent](https://www.langchain.com/blog/how-we-rebuilt-langsmith-chat-into-a-persistent-agent)。
- **Google 面向免费账户铺开连续主动式 Gemini Agent，并与云端隔离执行器打通**：12 月 14 日 Google 宣布在美、加、澳、韩免费开放 Gemini App 左侧「Agent」新标签页，统一在一个持续线程中完成晨间待办简报、跨 Gmail/Calendar/Password Manager 的网页代办、商业致电询价与 Google Pay 下单（U.S.），后台网页任务运行于 Google Cloud `Agent Compute Engine` 硬件隔离虚机，同步在 70+ 语言上线支持“挂断后继续执行”的代理版 Gemini Live。详见 [Google Blog](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)。
- **xAI / Grok Bot 发布 `1.11.2` 审批与代码库连接能力，同时爆发云电脑磁盘超限丢失隐患**：12 月 14 日 `Grok Bot 1.11.2` 支持在对话回复 `yes` 直接批准待确认卡片、接入 Outlook/Greenhouse 附件及按需引导连接代码库并在授权后自动续跑，但同日 Cursor/Grok 论坛集中出现多起因云电脑持久化存储超过 `100 GB` 上限在睡眠替换时静默清空及跨日回滚的事故。详见 [Grok Bot 1.11.2 更新日志](https://grok.com/product/bot/changelog) 与 [故障确认帖 #180698](https://forum.cursor.com/t/grok-bot-computer-replaced-dec-14-without-notice-all-agent-files-skills-and-secrets-wiped-need-restore/180698)。
- **字节跳动“云端协同上线、手机端 GUI 退场”同日上演**：12 月 14 日字节跳动 TRAE 正式全量上线云端「Agent Team」与可编排人工确认节点的 `Agent Flow`（支持接入飞书群，官方技术支持确认云端 Team 目前仅支持连接 GitHub 仓库）；同晚 22:00，豆包手机助手正式下线努比亚 M153 与 NaviX Ultra 上的系统级智能体服务及 GUI 智能体能力。详见 [快科技报道](https://news.mydrivers.com/1/1173/1173205.htm) 与 [解放日报报道](https://www.shobserver.cn/news/detail?id=1230740)。
- **MiniMax 开源 Go 版托管 Agent 运行时 `OpenAgentCore v0.2.0`**：12 月 14–15 日连续发布 `v0.1.0` 与 `v0.2.0`，提供 MySQL 事件持久化会话、Docker 与 `MicroSandbox` KVM 微虚机双沙箱隔离、`allowed_hosts` 端口白名单网络限制及基于文件所在节点的 Host 亲和调度。详见 [OpenAgentCore v0.2.0](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.2.0)。
- **腾讯宣布 CodeBuddy 更名 WorkBuddy Code，OpenAI / Anthropic 加速控制面收口**：腾讯 12 月 14 日宣布 CodeBuddy 将于 12 月 15 日更名为 WorkBuddy Code 并同步推出 5.0（[IT之家](https://www.ithome.com/1/041/477.htm)）；此外，Anthropic 推出 `Plugins API` GA 与企业 `Auto` 路由（详见 Claude 专题页），OpenAI 将 Chat+Work 与 Codex 额度打通、`Dots` 全球 GA 并推进 V2 Session `persistent` 持久化与 `Skydive` 桌面控制（详见 OpenAI 专题页）。

<figure class="source-image">
  <a href="https://www.langchain.com/blog/how-we-rebuilt-langsmith-chat-into-a-persistent-agent"><img src="https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/6b184173a43c8c8efef3baf5_persistent-agents-cover-a-v7.png" alt="LangChain LangSmith Persistent Agent 架构配图" loading="lazy" /></a>
  <figcaption><a href="https://www.langchain.com/blog/how-we-rebuilt-langsmith-chat-into-a-persistent-agent">LangChain 披露将 LangSmith Chat 重构为持久化常驻 Agent（Engine）的生产架构（配图来源：LangChain Blog）</a></figcaption>
</figure>

## 远程/云端 Agent 执行（Devin 与 xAI/Grok 专项）

### Cognition Devin 专项

- **Outcomes and Budgets 核心机制（2026-12-14）**：Cognition 在 [Outcomes and Budgets](https://devin.ai/blog/outcomes-and-budgets) 及配套文档 [Devin Outcomes](https://docs.devin.ai/work-with-devin/bots/outcomes) 中推出面向长期指标的自治预算控制。每个共享 Bot 可绑定一个一次性或持续性指标（同时至多持有 1 个活跃 Outcome），先探测基线并提交预算提案，经团队或管理员审批后，Bot 及其派生的全部 Devin 子会话共用同一预算池。预算机制会直接改变调度策略：预算充裕时积极探索多路方案，余额趋紧时自动降级常规检查为轻量模型、保留 Ultra 模式给硬核排查，并优先推动已在运行中的 PR 落地；耗尽后暂停并等待人工追加或按月度周期重置（`Lifetime` 与 `Recurring` 双模式；Max 与 Teams 版直接可用，Enterprise 版现处私有测试）。多个 Outcome 的共享 Bot 会汇总呈现在组织架构图（org chart）中，统一展示责任人与花销趋势。
- **自述内部战果与独立核查边界**：Cognition 公布的三项内部用例包括：① 分配 `450 ACUs` 预算的云成本 Bot 当日扫描 Datadog 仪表盘、告警及日志代码（发现冗余维度标签、默认 `debug` 级别转录日志及每次推理重复写入 6 条冗余日志），自述识别约 `$8M` 年化潜在节省（部分二次摘要按年化估算援引为 `$7.8M`）并自动发起清理 PR；② `250 ACUs` 预算的 Devin Review Bot 通过调整内部测试集 harness 将单次 PR 审查均价压低 `50%`；③ 每周 `800 ACUs` 的 CI Bot 合并数百个 PR，把主干中位构建时长从 `13` 分钟降至 `4` 分钟、主干通过率从 `80%` 提升至 `96%`。[explainx.ai 核查](https://explainx.ai/blog/devin-outcomes-budgets-bots-ci-cloud-datadog-savings-claimed-vs-verified-december-2026) 指出上述数值均来自 Cognition 自用案例，尚无第三方独立复核审计，报告将其记为厂商自述生产指标。
- **其余必查入口无 24h 新增**：`cognition.com/blog` 最新更新停留在 12 月 3 日；`devin.ai/blog` 在本篇前最新为 12 月 11 日 GPT-6.3 Astra；`docs.devin.ai/release-notes/overview` 最新至 12 月 11 日；`docs.devin.ai/cli/changelog/stable` 最新为 12 月 9 日 `v3000.17.16`；`devin.ai/pricing` 无新调价；`status.devin.ai/` 抓取受限但公开检索近 24 小时无故障通报。

### xAI / Grok 专项

- **Grok Bot 1.11.2 托管审批、跨团队协同与代码库续跑（2026-12-14）**：官方 [Grok Bot 更新日志](https://grok.com/product/bot/changelog) 与汇总页 [Grok Release notes](https://grok.com/product/changelog) 显示，`1.11.2` 聚焦工作流闭环与托管权限管理：
  - **交互式审批与跨 Bot 协作**：用户在对话中直接回复 `yes` 即可等效点击单张审批/支付卡确认；语音通话支持共享指定屏幕画面；支持对 Team Bot 消息与任务线程打表情反应直接唤醒 Bot，且 Bot 可跨团队检索并向有权限的共享 Bot 发消息；管理员可禁用团队邀请链接。
  - **企业接入、云代理修复与防误判**：支持从 Outlook 邮件与 Greenhouse 下载附件；遇到需代码仓权限的任务时会提示连接仓库并在授权后自动续接原任务（若 GitHub 组织要求 SSO 则给出直达链接）；修复从 Grok Bot 桌面首聊或个人房间启动的云代理发布应用时索要 passphrase 的问题，并修复云代理停止记录 PR 合并状态（误报 `Model Blocked`）的缺陷；对于高敏感财务类后续动作，增加经验证的反欺诈确认邮件自动代确认支持。
- **工程方法论与插件生态**：xAI/Grok 同日发表长文 [Reinventing the SDLC around superintelligence](https://grok.com/news/reinvent-the-sdlc-around-superintelligence)，提出以代码库本身作为 Agent 持久记忆、为 Agent 配备应用运行与性能追踪的“手和眼”（CLI 抓证+形式化验证）以及从“代码库约束 → 静态分析 → 验证 → 自然语言规则 → 人工评审”的倒金字塔约束体系，并在文中举例 Slack 问题可由 Grok Bot 分流给 Cursor Cloud Agent 复现修复。仓库侧 `cursor/plugins` 近 24 小时合并了 Microsoft OneNote（[#1532](https://github.com/cursor/plugins/pull/1532)）、Mailchimp（`#1529`）和 nubank（`#1527`）插件；`xai-org/plugin-marketplace` 则出现新增浏览器库存插件等开放 PR。
- **云电脑持久化存储故障警示（重要）**：与功能扩张并行，12 月 14 日 Cursor/Grok 论坛集中曝光多起托管沙箱故障。在 [#180698](https://forum.cursor.com/t/grok-bot-computer-replaced-dec-14-without-notice-all-agent-files-skills-and-secrets-wiped-need-restore/180698) 等帖子中，Cursor/Grok 工作人员公开确认事故根因为“云电脑睡眠期间后台自动替换宿主机，但账户持久卷超过标准磁盘 `100 GB` 装载阈值（例如 `138 GB` 至 `205 GB`），触发 `store-larger-than-disk` 失败导致新实例空盘启动且工作区与密钥目录清空”，官方不得不临时迁移至大容量磁盘并要求用户自行清理至 `100 GB` 以下。另有单用户报告不涉磁盘满额却在无操作下两次静默回滚至 12 月 10 日快照，以及持续停机 85+ 小时的工单（均转入下方 `观察池` 追踪）。
- **其余必查入口**：`grok.com/product/build/changelog` 最新停留在 12 月 10 日 `3.34`；`grok.com/product/api/changelog` 最新为 9 月 30 日；`docs.grok.com/developers/release-notes` 最新为 11 月 19 日；`status.cursor.com` 显示全服务运行正常；`cursor.com/changelog` 最新停留在 12 月 7 日。`xai-org/xai-sdk-ts v0.2.15` 属实时语音客户端 SDK 修复，归入 `邻近信号观察池`。

## 海外厂商动态

- **LangChain / LangSmith：从问答窗口转型持久化控制面**。12 月 14 日除详述 LangSmith `Engine` 如何复用 Managed Agents 的每会话独立沙箱、长期子代理、用户级定时作业、Slack `Agent Auth` 按提问人鉴权及 MCP Server（将自维护工具收敛至 16 个、移除约 `24,700` 行工具代码）外（[全文链接](https://www.langchain.com/blog/how-we-rebuilt-langsmith-chat-into-a-persistent-agent)），开源项目 `langchain-ai/open-swe` 于 12 月 15 日凌晨连续提交 Robin 异步子代理（`async-worker`）成本计费与模型降级日志审计代码（[`7fde3ea`](https://github.com/langchain-ai/open-swe/commit/7fde3ea0acebc4b5ec3c3f6d3afdfa3d8b3b7b20)），`deepagents` 发布 [`0.7.53`](https://github.com/langchain-ai/deepagents/releases/tag/deepagents%3D%3D0.7.53)。
- **Google：C 端与云端双路扩张，Antigravity 治理承压**。除免费连续式 Gemini Agent 与 `Agent Compute Engine` 虚机隔离外（[Google Blog](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)），Google Cloud 同日发布企业案例 [How Pyl.Tech automated its project delivery governance with the Gemini agent](https://cloud.google.com/blog/products/ai-machine-learning/how-pyltech-automated-its-project-delivery-governance-with-the-gemini-agent)（受抓取限制，日期与主题已由检索核实）。社区侧，Google Antigravity 在 12 月 14–15 日集中出现 Paid AI Ultra/Pro 用户被误判封号且申诉界面重置、及 CLI 额度错配为 Starter 的投诉，纳入 `观察池`。
- **Anthropic：托管插件生态与权限时间表收紧（详见 Claude 专题页）**。过去 24 小时 Anthropic 推出 `Plugins API` 正式版（GA），允许开发者和企业通过服务端接口为托管 Agent 统一挂载可复用插件；Enterprise 新增 `Auto` 智能模型路由器以平衡多步 Agent 任务成本；Agent SDK 同步升级至 TS `0.3.347` / Python `0.2.194`，并临近托管工作区安全与 MFA 控制截止节点。对 AaaS 而言，插件能力与模型路由正从客户端配置正式上收至 Anthropic 服务端控制面。
- **OpenAI：桌控工具、企业会话持久化与跨产品额度打通（详见 OpenAI 专题页）**。OpenAI 同步推进多项直接影响 AaaS 商业形态的更新：推出 `Skydive` macOS 实时电脑控制（`GPT-6.1 Terra`）；打通 Chat+Work 统一入口并与 ChatGPT+Codex 共享用量额度；`Dots` 全球 GA 且默认对 Enterprise 租户开启；OpenAPI 规格落地 V2 Session `persistent` 持久化与 `openai-agents-python v1.0.0-alpha.7`；此外 `openai/codex` 发布 `rust-v0.179.0-alpha.2`。这标志着 OpenAI 将个人对话、团队协作、持久化后台会话与桌面接管纳入同一套租户额度账本。
- **Vercel：从生成代码到主动清理线上技术债**。12 月 14 日 Vercel 宣布 [Vercel Agent 支持自动清理 Vercel Flags](https://vercel.com/changelog/vercel-agent-can-now-clean-up-vercel-flags)（Pro/Enterprise 公测），当生产环境某个开关在单一取值稳定运行超过 3 天后，可通过 `vercel flags cleanup --vercel-agent` 或控制台触发云端 Agent 打开清理代码的 PR（严格受限不自动合并或改动线上配置，按 Vercel Agent 标准用度计费）。同日托管代理框架 `vercel/eve` 发布 [`eve@1.14.0`](https://github.com/vercel/eve/releases/tag/eve%401.14.0)，支持依据 `tracePolicy` 自动抑制 AI Gateway 对话转录留存并统一本地子代理与远端 `eve.audience` 的遥测边界。
- **Cloudflare：Zero Trust 托管工具与浏览器隔离加固**。12 月 14 日 Cloudflare 更新两项平台级控制面能力：[MCP Server Portals 支持 Skills over MCP](https://developers.cloudflare.com/changelog/post/2026-12-14-mcp-portals-skills/)，允许 Agent 通过单一托管入口直接透传上游工作流说明与附件并沿用既有鉴权；[Browser Isolation 推出屏幕水印 Beta](https://developers.cloudflare.com/changelog/post/2026-12-14-screen-watermarking/)，在隔离渲染画面叠加 `{{user.email}}` 与时间戳变量防截屏泄露。开源仓库 `cloudflare/agents` 合并 [#4085](https://github.com/cloudflare/agents/pull/4085) 修复只读连接可越权审批等待工具调用的漏洞；`cloudflare/cloudflare-os` 则推进 Workshop 关联账号实时权限授予（[`#1415`](https://github.com/cloudflare/cloudflare-os/pull/1415) 等开放 PR）。
- **沙箱、远程编排与浏览器执行层（E2B / Cloudroom / Mastra / Stagehand / Microsoft APM）**：
  - **E2B**：发布 [`e2b@2.68.0`](https://github.com/e2b-dev/E2B/releases/tag/e2b%402.68.0)（及 Python SDK `2.68.0`、`desktop@2.5.1`），移除 `openapi-fetch` 依赖改为内置强类型 `HttpClient`，提升沙箱控制 API 轻量化与超时可控性。
  - **Cloudroom**：12 月 15 日发布 [`gui-v203`](https://github.com/davidondrej/cloudroom/releases/tag/gui-v203) 与 [`core-v0.1.160`](https://github.com/davidondrej/cloudroom/releases/tag/core-v0.1.160)，主打“电脑关机状态下仍可在手机端接管云端 `Cloud Director` 对话与配置”，并修复 Cloud 线程中 Claude Code 继承登录环境变量及子代理级联归档逻辑。
  - **Mastra / Stagehand / Microsoft APM**：`mastra-ai/mastra` 合并 [#33387](https://github.com/mastra-ai/mastra/pull/33387) 优化 Redis/Valkey 命名工作流运行态检索；`browserbase/stagehand` 合并 [#3712](https://github.com/browserbase/stagehand/pull/3712) 避免 WebMCP 工具调用竞态丢失响应；`microsoft/apm` 发布 [`v0.40.3`](https://github.com/microsoft/apm/releases/tag/v0.40.3)，修复非默认端口代理凭据处理与 hook 审批提示并加快全局包安装速度。
- **其他海外必查站点核查结果（过去 24h 无新 AaaS 发布）**：GitHub Changelog 12 月 14 日两条为 npm 2FA 绕过令牌下线及 Python 包防火墙（属供应链安全，无 Copilot Coding Agent 更新）；AWS Whats-New 12 月及 Amazon Q 文档历史（最近为 11 月 5 日并入 AWS assistant）；Microsoft Foundry 博客（最新 12 月 11 日）与 Copilot Studio（最新 11 月汇总）；Factory News（最新 12 月 8 日 FEII 评测）；CrewAI Blog（最新 6 月）；Replit Updates（最新 12 月 4 日）；Lindy Changelog（最新 12 月 11 日）；Amp Chronicle（最新 12 月 10 日）；E2B Blog（最新 12 月 7 日）；Dify Blog（最新 12 月 11 日）；Manus 更新页仅展示导航壳无日期条目。

## 中国厂商动态（重点聚焦字节跳动）

### 字节跳动（ByteDance / TRAE / 豆包 / 火山引擎 / DeerFlow）

- **TRAE 正式上线「Agent Team」与云端 Agent Flow，同时暴露 GitHub 强绑定边界**：12 月 14 日字节跳动 TRAE 面向桌面端与网页端全量开放「Agent Team」，并推出一周会员限时免费（[快科技](https://news.mydrivers.com/1/1173/1173205.htm)、[官方社区活动帖 #612674](https://forum.trae.cn/t/topic/612674)）。用户可在 Agent 模式切换至「Agent Team」，由“团队助理”拆分产品、设计、研发、测试角色并通过 `Agent Flow` 串联定时/事件触发及人工确认节点；支持在用户离线时由云端继续推进无需确认的步骤，并可接入**飞书群**下发任务与追踪产出。但据社区第 14–19 楼反馈，官方技术支持明确确认“云端 Agent Team 目前**只能连接 GitHub 仓库，尚不支持本地与内网 Git**”，企业内网落地仍受限于本地 Agent 模式。
- **TRAE 商业化额度收紧引发社区集中反弹（观察池）**：12 月 14–15 日 TRAE 官方中文社区涌现多起投诉（[#612798](https://forum.trae.cn/t/topic/612798)、[#613063](https://forum.trae.cn/t/topic/613063)），会员反馈每日签到免费积分由官方此前宣传的 `200` 连续缩水至 `150` 与 `100`（部分 Lite 年会员实测仅得 `50`），且单次任务消耗体感上涨。叠加多 Agent Team 天然放大 Token/积分消耗，商业化定价透明度正成为用户留存痛点。
- **豆包手机助手于 12 月 14 日 22:00 正式下线系统级智能体（GUI Agent）服务**：开售仅 89 天后，豆包手机助手团队发布公告并在昨晚 22:00 正式停用努比亚 M153、努比亚 NaviX Ultra 两款机型上的系统级智能体与图形界面智能体（GUI）功能（[解放日报](https://www.shobserver.cn/news/detail?id=1230740)、[极客公园](https://www.geekpark.net/news/375362)）。此前超过百款主流 App 出于风控与生态隔离限制跨应用调用，反映出**在缺乏 OS 与第三方应用标准授权接口的情况下，纯端侧拟人点击 GUI AaaS 极易受阻于“App 围城”**，倒逼厂商转向协议化 API/MCP 与云端沙箱。
- **火山引擎 OpenViking、Agent Toolkit 与 DeerFlow 工程化推进**：
  - **OpenViking [`v0.5.9`](https://github.com/volcengine/OpenViking/releases/tag/v0.5.9)**（12 月 14 日，同步发版 `python-sdk@0.1.24` 与 `cli@0.5.6`）：新增基于毫秒时间戳的 CAS 条件写入（返回 `409` 冲突），将 HTTP OVPack `backup`/`restore` 严格限定为单活跃管理员账号调用，默认关闭技能隐式 Item 写入，并修复 PathLock 心跳续约、并发子 Agent 消息捕获及 DSH 工具采集异常。
  - **火山引擎工具链**：[`volcengine-agent-toolkit v1.12.0`](https://github.com/volcengine/volcengine-agent-toolkit/releases/tag/v1.12.0) 与 [`volcengine-cli v2.0.8`](https://github.com/volcengine/volcengine-cli/releases/tag/v2.0.8) 于 12 月 14 日同日发版（后者合入 `proxycli` Dataleap 集成）。
  - **字节跳动 `bytedance/deer-flow`**：12 月 15 日上午合并 [#8620](https://github.com/bytedance/deer-flow/pull/8620)（支持系统管理员查看并暂停其他用户的定时任务）与 [#9264](https://github.com/bytedance/deer-flow/pull/9264)（确保发布目标 SSE 帧前物化 checkpoint 状态），增强多租户后台调度管控力。

### 其他中国厂商（MiniMax、腾讯、阿里云、智谱、月之暗面等）

- **MiniMax 开源托管 Agent 平台 `OpenAgentCore v0.1.0` & `v0.2.0`**：12 月 14 日晚间（UTC 20:35）与 15 日上午（UTC 02:12 / CST 10:12）接连发布 Go 重构版首个正式发行版 [`v0.1.0`](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.1.0) 与 [`v0.2.0`](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.2.0)。该项目定位“开源版 Managed Agents 实现”，支持 MySQL 事件持久化与可打断会话重放、控制面/Runner/Dispatcher 多角色分布式部署，并在 `v0.2.0` 中正式将 `MicroSandbox`（每会话独立 KVM 内核微虚机 + `allowed_hosts` 端口网络隔离）与按工作区文件归属的 Host 亲和路由纳入官方安装器（`E2B` 托管沙箱支持也在 PR `#997` 中推进）。
- **腾讯宣布 CodeBuddy 更名 WorkBuddy Code，5.0 版本整装发布**：12 月 14 日腾讯云与腾讯公关总监张军宣布旗下编程助手 CodeBuddy 将于 12 月 15 日正式更名为 **WorkBuddy Code**，并与 WorkBuddy 职场代理体系打通，同步推出 5.0 版本（主打更稳定的长任务执行、人机协作及自动验证，计划 15 日 19:00 直播实测，官网文档已于 12 月 4 日先行列出 `5.0.0` `/goal`、`Steer`、安全沙箱、Team 模式与 ACP v2 协议）。详见 [IT之家](https://www.ithome.com/1/041/477.htm)。此外 `Tencent/workbuddy-bench` 出现评测感知研究 PR（纳入观察池）。
- **阿里云 Qwen 托管代理租约测试落地与 CUA 驱动更新**：12 月 15 日上午 `QwenLM/qwen-code` 合并 [#20582](https://github.com/QwenLM/qwen-code/pull/20582)，锁定 `managed-agent` 会话写入者协同续约的 `boot-lease` 启动租约与续期窗口测试；另 `QwenLM/open-computer-use` 发布 [`cua-driver-rs-v0.33.0`](https://github.com/QwenLM/open-computer-use/releases/tag/cua-driver-rs-v0.33.0)。`changelog.qoder.com`（IDE 最新 12 月 4 日 `1.43.0`，Cloud Agents / CLI / QoderWake 均无近 24h 新增）与阿里云百炼官网近 24 小时无新公告。
- **智谱 / 月之暗面 / 百度**：智谱 `zai-org/zcode-plugins` 于 12 月 14 日提交 [`62d0be1`](https://github.com/zai-org/zcode-plugins/commit/62d0be1feddfb7137477835a863451d070c9ed06) 上架 `7+1` 法律行业插件包并独立分类（`zcode.z.ai/cn/changelog` 停留在 12 月 8 日）；月之暗面发布 `kimi-code` 金丝雀 CLI 构建（边界观察）；百度文心快码与千帆官方新闻无 12 月 14–15 日 AaaS 新发版。

## Coding Agent / Harness 的 AaaS 边界

本轮扫描对活跃 Coding Agent / Harness 项目逐一按“是否具备托管生命周期、远程沙箱、后台定时、租户控制面或云端计费”进行了边界甄别：

| 项目 | 最新动作（UTC / CST） | 是否属 AaaS | 边界判定与专题归属 |
| :--- | :--- | :---: | :--- |
| `MiniMax-AI/OpenAgentCore` | `v0.1.0` / `v0.2.0`（12-15 10:12 CST） | **是** | 原生提供 MySQL 事件持久化、Docker/MicroSandbox KVM 隔离、多 Dispatcher 亲和调度与控制面 API，属典型开源托管运行时。 |
| `QwenLM/qwen-code` | `#20582` 合并 + `#20457`/`#20590`（12-15） | **混合（含托管底座）** | 含 `managed-agent` 启动租约（`boot-lease`）与 `web-shell` 远端监控设计；纯本地 CLI 功能归开源页，云端租约部分在 AaaS 收录。 |
| `davidondrej/cloudroom` | `gui-v203` & `core-v0.1.160`（12-15 08:14 CST） | **是** | 关机后由手机访问云端 `Cloud Director` 续接 Codex/Claude Code/Pi 会话，属远程托管编排面。 |
| `deepseek-ai/deepseek-harness` (`dsh`) | [`dsh-v0.3.0-rc.2`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2)（12-14 16:36 CST） | **否（本地端）** | 仅更新桌面/CLI 内置 Computer Use 配置与 `cua-mcp` 本地 profile 模板；经查云端适配仓 `qiniu/dsh-agentapi` 自 12 月 2 日后无新增，本次归入本地 Harness 边界（**详见开源专题页**）。 |
| `earendil-works/pi` | [`#13160`](https://github.com/earendil-works/pi/pull/13160)（12-15 07:49 CST 合并） | **否（未发布本地/自托管分支）** | `p4` 尚未发布，本次 PR 仅将本地配置目录规范化为 `~/.config/pi/server/<name>`；`p4` 缓存与 Widget 创新属开源 Harness 范畴（**详见开源专题页**）。 |
| `anomalyco/opencode` | 无 24h 新增（最近为 12-11 `process-daemon-v0.6.1`） | **否（本地守护）** | 已核查无过去 24 小时发版，CodeMode/JS REPL 属开源本地工作流（**详见开源专题页**）。 |
| `openai/codex` | `rust-v0.179.0-alpha.2`（12-15 06:08 CST） | **混合（CLI 侧）** | Rust CLI 新预览版偏本地执行器；但其与 ChatGPT 共享额度及 Codex Cloud 故障链路属云端计费闭环（**详见 OpenAI 专题页**）。 |
| `MoonshotAI/kimi-code` | [`2.11.0-canary.20261215020250`](https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.11.0-canary.20261215020250-ec0fc2a)（12-15 10:21 CST） | **否（本地 CLI）** | 为本地 CLI/桌面金丝雀构建，未见云端托管沙箱或独立多租户控制面增量。 |
| `Cline` / `Aider` / `Continue` / `Roo Code` | 无 24h 发版（最近活动分别为 12-13 / 5 月 / 7 月 / 5 月） | **否** | 均未出现过去 24 小时云端托管新发布，仅记入已检查基线。 |

## AaaS 与 MaaS/PaaS 边界说明

为防止将底层推理接口与通用云基础设施混入托管 Agent 报告，本日报严格执行四维划分标准：

1. **AaaS 正文收录门槛**：必须具备平台侧托管执行生命周期（任务队列/持久化恢复/定时触发）、隔离沙箱或受控云电脑、跨调用鉴权与人类审批门控，或企业多租户预算/席位控制面（如 Devin Outcomes & Budgets、LangSmith Engine/Managed Agents、Grok Bot、Gemini Agent `Agent Compute Engine`、TRAE Cloud Agent Team、OpenAgentCore）。
2. **纯 MaaS 信号分流**：模型本身发布、权重开源、AI 网关路由与纯推理 SDK（如 `DeepSeek-V4.1-Flash-1214` 权重及七牛云/Workers AI/Vercel AI Gateway 接入、`xai-sdk-ts v0.2.15`）一律分流至 `邻近信号观察池`。
3. **纯 PaaS / OS 信号分流**：底层算力采购合约、网络诊断工具及 OS 系统级文本/翻译服务（如 Cloudflare `$8.6B` 通用 CPU 算力协议、Vercel Secure Compute TCP 测试、Apple Intelligence 中国区接入 Qwen）虽直接影响 AaaS 产能与入口格局，但本身不承担异步代理编排，分流至 `邻近信号观察池`。

## 观察池

- **Grok Bot 云电脑未明原因回滚与持续失联工单**：[#180694](https://forum.cursor.com/t/grok-bot-computer-rolled-back-twice-to-dec-10-snapshot-files-from-dec-10-12-missing-ticket-t-m80169/180694) 反映用户在磁盘未满下发生两次静默回滚至 12 月 10 日快照并丢失 10–12 日文件；[#180626](https://forum.cursor.com/t/grok-bot-computer-down-85-hours-no-support-response-in-3-days-t-m66940/180626) 记录云电脑失联超 85 小时的业务中断，官方尚未发布系统性事后复盘公告。
- **Google Antigravity 12 月 14–15 日高频风控误封与额度失步**：开发者论坛集中反馈付费 AI Ultra/Pro 账号遭遇无故 ToS 封禁且 `/appeal` 申诉重置，另有付费用户 CLI 仅显示 Starter 基础额度（[#214060](https://discuss.ai.google.dev/t/entitlement-desync-paid-google-ai-ultra-stuck-on-starter-quota-in-antigravity-cli/214060)），尚无官方说明。
- **字节跳动 TRAE 积分规则社区争议**：社区多帖（[#612798](https://forum.trae.cn/t/topic/612798)、[#613063](https://forum.trae.cn/t/topic/613063)）指出签到奖励自 `200` 连续缩水至 `150/100/50` 且未在官方更新日志同步。
- **尚在评审中的 AaaS 关键未合并 PR（12 月 15 日）**：
  - `OpenHands/OpenHands` [#20572](https://github.com/OpenHands/OpenHands/pull/20572)：控制台面板批量唤醒处于暂停/等待审批状态的会话。
  - `QwenLM/qwen-code` [#20457](https://github.com/QwenLM/qwen-code/pull/20457)：Web Shell 后端运行时健康探测与监控事件环形缓冲区（另有 `#20590` 修复 ACP 定时/后台结果衔接 Goal 下一轮）。
  - `CopilotKit/OpenBot` [#4022](https://github.com/CopilotKit/OpenBot/pull/4022)：单步审批被拒绝后允许 Bot 跳过该步继续执行剩余任务。
  - `Tencent/workbuddy-bench` [#49](https://github.com/Tencent/workbuddy-bench/pull/49)：新增评估感知（evaluation awareness）研究。
  - `langgenius/dify` [#48522](https://github.com/langgenius/dify/pull/48522)：对齐 Python 遥测依赖并保持 Agent 链路追踪隔离。
  - `cloudflare/cloudflare-os` [#1415](https://github.com/cloudflare/cloudflare-os/pull/1415)：Workshop 后端实时读取 Gatekeeper 账号资源授权。
- **Harness 边界动态**：`deepseek-ai/deepseek-harness` [`dsh-v0.3.0-rc.2`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2)（详见开源专题页）、`earendil-works/pi` [`#13160`](https://github.com/earendil-works/pi/pull/13160)（详见开源专题页）及 `MoonshotAI/kimi-code` [`2.11.0-canary.20261215020250`](https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.11.0-canary.20261215020250-ec0fc2a)。

## 日期未确认

- **Pi `p4` 服务端配置重构分支的正式发版时间未确认**：[earendil-works/pi#13160](https://github.com/earendil-works/pi/pull/13160) 虽于 12 月 14 日（UTC）合入，但 PR 说明明确标注“p4 尚未发布”，正式 GA 时间未知。
- **腾讯 WorkBuddy Code 5.0 全面更名切换与 GA 完成时间待确认**：腾讯 12 月 14 日预告将于 12 月 15 日更名并发布 5.0（晚 19:00 直播实测），截至 11:25 CST 尚待官方发布完成公告（文档 `5.0.0` 已于 12 月 4 日上线）。
- **Devin Outcomes 企业版（Enterprise）转正时间未公开**：官方文档确认目前 Max/Teams 已开放，Enterprise 仍为按需开通的 Private Beta，未公布 GA 日期。

## 未证实传闻

- **二手媒体称 Grok Bot 1.11.2“新推出带数据库与用户登录的对话建站托管”（来源数：2 篇二手转引，与官方不符）**：[Startup Fortune](https://startupfortune.com/spacexsi-turns-grok-bot-1112-into-a-bid-to-own-app-building-from-a-single-conversation/) 及少数德语转引稿将 `1.11.2` 描述为新推出全栈数据库与应用托管；原文亦自承“未能读取完整 1.11.2 更新日志”。比对官方 `1.11.2` 日志，该版仅修复桌面首聊/个人房间启动云代理发布应用时误索口令的缺陷，建站能力早先属于 Grok Build，未构成 12 月 14 日新发布功能。
- **Reddit 单用户提及见到 `Grok Bot 1.11.3`（来源数：1）**：社区评论区有单名用户称在部分设备收到 `1.11.3` 更新，但 `grok.com/product/bot/changelog` 无此版本号。
- **Cloudflare `$8.6B` 大单神秘美国客户身份猜测（来源数：0/未证实）**：Cloudflare Form 8-K 与新闻稿未具名该美国 AI 客户，市场讨论尚无一手实证。
- **Devin Outcomes 内部降本幅度指标（来源数：1）**：Datadog 年化 `$8M`（`$7.8M`）节省线索及 Devin Review 降本 `50%` 均来自 Cognition 单方博客案例，目前尚未经过第三方机构独立验证。

## 邻近信号观察池（MaaS / PaaS / OS）

- **Cloudflare 签署 7 年超 86 亿美元 AI CPU 算力与云服务合约（PaaS 基建强信号）**：12 月 14 日 Cloudflare 披露与一家未具名头部美国 AI 公司签署 7 年期逾 `$8.6B` 协议（含 `$7.9B` 专用 CPU 算力底座支持大规模运行 AI Agents，外加逾 `$750M` Cloudflare 云服务消费池），年均合同额超 `$1.2B`，计划投入约 `$2.3B` 资本开支并于 2027 年底前全量交付。说明大规模有状态 Agent 沙箱正把通用 CPU 池推向十亿美元级资本开支中心。详见 [MLQ.ai / Form 8-K 整理](https://mlq.ai/news/cloudflare-signs-86-billion-seven-year-compute-deal-with-a-us-ai-company/)。
- **Vercel AI Gateway 与 Cloudflare Workers AI 同日上架 `DeepSeek V4.1 Flash 1214`（MaaS）**：12 月 14 日两大平台分别通过 [Vercel AI Gateway](https://vercel.com/changelog/deepseek-v4-1-flash-1214-now-available-on-ai-gateway) 与 [Cloudflare Changelog](https://developers.cloudflare.com/changelog/) 接入并行工具调用与 CUA 强化的 `DeepSeek V4.1 Flash 1214`；七牛云亦发布 [迁移指南](https://news.qiniu.com/articles/flash-upgrade-migration-guide)（开源权重详情**详见开源专题页**）。
- **Cloudflare K2 与 Vercel Secure Compute 底层优化（PaaS）**：12 月 14 日 Cloudflare K2 读取规划 P99 延迟从 `0.90s` 降至 `0.51s` 带动 Consume 总体延迟降 `19%`（[Cloudflare Changelog](https://developers.cloudflare.com/changelog/)）；Vercel 同日新增 Secure Compute 专网 DNS/TCP 连通性自检并使 P99 构建耗时缩短 `8s`（[Vercel Docs](https://vercel.com/docs)）。
- **SDK 与状态组件**：xAI 发布 [`xai-sdk-ts v0.2.15`](https://github.com/xai-org/xai-sdk-ts/releases/tag/v0.2.15) 修复实时音频事件监听；LangGraph 发布 [`checkpoint==4.4.0`](https://github.com/langchain-ai/langgraph/releases/tag/checkpoint%3D%3D4.4.0) 强化图状态检查点。
- **Apple Intelligence（iOS/macOS 27.3）12 月 15 日在中国大陆上线并接入阿里云 Qwen（OS/MaaS）**：苹果面向中国大陆用户正式开放翻译、写作工具、视觉智能与照片消除等第一批功能并连接 Qwen 模型，同时**明确声明不包含 WWDC 2026 发布的跨应用代理型新版 Siri AI**，并针对云端调用设置每日额度（[BigGo Finance](https://finance.biggo.jp/news/a304f627-047a-429f-b7dd-f5664693ae6d)）。与豆包手机同日停服对比，进一步印证系统级跨 App 执行权争夺已成 2026 年末分水岭。

## 趋势研判

1. **AaaS 计费与交互正从“Chat 逐轮指令”跃迁至“Outcome + Shared Budget 财务治理”**：无论是 Cognition Devin 的 `Outcomes and Budgets` 组织架构图与 ACU 共享预算池，还是 LangSmith `Engine` 结合最廉价调度原语决定何时唤醒模型、何时静默跳过，托管平台的核心竞争力正转向**让 Agent 像独立成本中心一样算账与止损**。
2. **持久化云电脑的“有状态存储债务”正在反噬早期可用性**：Grok Bot 集中爆发的 `>100 GB` `store-larger-than-disk` 空盘重建与静默回滚，以及 OpenAgentCore `v0.2.0` 紧急补齐 Host 文件亲和路由与工作区保留、OpenViking `v0.5.9` 上线 CAS 条件写与单管理员备份锁，共同说明**无状态函数极易横向扩缩，但托管 Agent 的百 GB 级状态盘迁移与快照一致性仍是 2026 年底最脆弱环节**——这也解释了 Cloudflare `$8.6B` 专用 CPU 大单的底层动因。
3. **手机端“UI 点击外挂”碰壁，协议化与无头云端沙箱成为确定性路径**：豆包手机助手在开卖 89 天后下线系统级 GUI 服务、Apple Intelligence 中国区先行规避跨 App 代理型 Siri，显示终端厂商与超级 App 的生态壁垒在短期内难以绕过；相反，像 TRAE Agent Team 接入飞书群、Devin/LangSmith Engine 驻留 Slack、Vercel Flags Cleanup 直连 GitHub PR 这种基于企业权限与标准化工具协议（MCP/OAuth）的服务端无头工作流，正展现出更稳健的商业化落地空间。

## 来源链接

### 核心 AaaS 精选动态
- [Outcomes and Budgets | Devin](https://devin.ai/blog/outcomes-and-budgets)
- [Devin Outcomes - Devin Docs](https://docs.devin.ai/work-with-devin/bots/outcomes)
- [Devin Outcomes and Budgets: $7.8M Savings Claim Checked](https://explainx.ai/blog/devin-outcomes-budgets-bots-ci-cloud-datadog-savings-claimed-vs-verified-december-2026)
- [Grok Bot 1.11.2 Changelog](https://grok.com/product/bot/changelog)
- [Grok Release notes (Dec 14, 2026)](https://grok.com/product/changelog)
- [Reinventing the SDLC around superintelligence | Grok](https://grok.com/news/reinvent-the-sdlc-around-superintelligence)
- [Grok Bot computer replaced Dec 14 without notice (#180698)](https://forum.cursor.com/t/grok-bot-computer-replaced-dec-14-without-notice-all-agent-files-skills-and-secrets-wiped-need-restore/180698)
- [cursor/plugins#1532 Microsoft OneNote](https://github.com/cursor/plugins/pull/1532)
- [How we rebuilt LangSmith Chat into a persistent agent](https://www.langchain.com/blog/how-we-rebuilt-langsmith-chat-into-a-persistent-agent)
- [langchain-ai/open-swe Robin async-worker pricing](https://github.com/langchain-ai/open-swe/commit/7fde3ea0acebc4b5ec3c3f6d3afdfa3d8b3b7b20)
- [langchain-ai/deepagents 0.7.53](https://github.com/langchain-ai/deepagents/releases/tag/deepagents%3D%3D0.7.53)
- [Meet the new Gemini agent, built to stay steps ahead](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)
- [How Pyl.Tech automated its project delivery governance with the Gemini agent](https://cloud.google.com/blog/products/ai-machine-learning/how-pyltech-automated-its-project-delivery-governance-with-the-gemini-agent)
- [Vercel Agent can now clean up Vercel Flags](https://vercel.com/changelog/vercel-agent-can-now-clean-up-vercel-flags)
- [vercel/eve eve@1.14.0](https://github.com/vercel/eve/releases/tag/eve%401.14.0)
- [Cloudflare MCP server portals support Skills over MCP](https://developers.cloudflare.com/changelog/post/2026-12-14-mcp-portals-skills/)
- [Cloudflare Browser Isolation screen watermarking (beta)](https://developers.cloudflare.com/changelog/post/2026-12-14-screen-watermarking/)
- [cloudflare/agents#4085 readonly connection fix](https://github.com/cloudflare/agents/pull/4085)
- [e2b-dev/E2B e2b@2.68.0](https://github.com/e2b-dev/E2B/releases/tag/e2b%402.68.0)
- [davidondrej/cloudroom gui-v203](https://github.com/davidondrej/cloudroom/releases/tag/gui-v203)
- [davidondrej/cloudroom core-v0.1.160](https://github.com/davidondrej/cloudroom/releases/tag/core-v0.1.160)
- [mastra-ai/mastra#33387 Redis/Valkey workflow runs](https://github.com/mastra-ai/mastra/pull/33387)
- [browserbase/stagehand#3712 WebMCP response race fix](https://github.com/browserbase/stagehand/pull/3712)
- [microsoft/apm v0.40.3](https://github.com/microsoft/apm/releases/tag/v0.40.3)
- [TRAE 上线 Agent Team（快科技）](https://news.mydrivers.com/1/1173/1173205.htm)
- [TRAE「Agent Team」官方社区活动与技术支持回复（#612674）](https://forum.trae.cn/t/topic/612674)
- [豆包手机助手下线系统级智能体服务（解放日报）](https://www.shobserver.cn/news/detail?id=1230740)
- [豆包手机，没能扛过 2026（极客公园）](https://www.geekpark.net/news/375362)
- [volcengine/OpenViking v0.5.9](https://github.com/volcengine/OpenViking/releases/tag/v0.5.9)
- [volcengine/volcengine-agent-toolkit v1.12.0](https://github.com/volcengine/volcengine-agent-toolkit/releases/tag/v1.12.0)
- [volcengine/volcengine-cli v2.0.8](https://github.com/volcengine/volcengine-cli/releases/tag/v2.0.8)
- [bytedance/deer-flow#8620 admin schedule pause](https://github.com/bytedance/deer-flow/pull/8620)
- [bytedance/deer-flow#9264 goal SSE checkpoint](https://github.com/bytedance/deer-flow/pull/9264)
- [MiniMax-AI/OpenAgentCore v0.2.0](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.2.0)
- [MiniMax-AI/OpenAgentCore v0.1.0](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.1.0)
- [腾讯 CodeBuddy 正式更名为 WorkBuddy Code（IT之家）](https://www.ithome.com/1/041/477.htm)
- [QwenLM/qwen-code#20582 managed-agent boot-lease test](https://github.com/QwenLM/qwen-code/pull/20582)
- [QwenLM/open-computer-use cua-driver-rs-v0.33.0](https://github.com/QwenLM/open-computer-use/releases/tag/cua-driver-rs-v0.33.0)
- [zai-org/zcode-plugins 7+1 法律插件上架](https://github.com/zai-org/zcode-plugins/commit/62d0be1feddfb7137477835a863451d070c9ed06)

### 观察池 / 边界观察 / 日期未确认
- [Grok Bot computer rolled back twice to Dec 10 snapshot (#180694)](https://forum.cursor.com/t/grok-bot-computer-rolled-back-twice-to-dec-10-snapshot-files-from-dec-10-12-missing-ticket-t-m80169/180694)
- [Grok Bot computer down 85+ hours (#180626)](https://forum.cursor.com/t/grok-bot-computer-down-85-hours-no-support-response-in-3-days-t-m66940/180626)
- [Google Antigravity Entitlement Desync (#214060)](https://discuss.ai.google.dev/t/entitlement-desync-paid-google-ai-ultra-stuck-on-starter-quota-in-antigravity-cli/214060)
- [TRAE 签到 200->150 积分社区反馈 (#612798)](https://forum.trae.cn/t/topic/612798)
- [TRAE Lite 年会员签到只给 50 积分反馈 (#613063)](https://forum.trae.cn/t/topic/613063)
- [OpenHands#20572 bulk-wake paused agents (Open PR)](https://github.com/OpenHands/OpenHands/pull/20572)
- [QwenLM/qwen-code#20457 web-shell health & monitor (Open PR)](https://github.com/QwenLM/qwen-code/pull/20457)
- [CopilotKit/OpenBot#4022 declined step continues (Open PR)](https://github.com/CopilotKit/OpenBot/pull/4022)
- [Tencent/workbuddy-bench#49 evaluation awareness (Open PR)](https://github.com/Tencent/workbuddy-bench/pull/49)
- [langgenius/dify#48522 agent trace isolation (Open PR)](https://github.com/langgenius/dify/pull/48522)
- [cloudflare/cloudflare-os#1415 workshop gatekeeper grants (Open PR)](https://github.com/cloudflare/cloudflare-os/pull/1415)
- [deepseek-ai/deepseek-harness dsh-v0.3.0-rc.2（边界观察）](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2)
- [earendil-works/pi#13160 p4 server config（边界与日期未确认）](https://github.com/earendil-works/pi/pull/13160)
- [MoonshotAI/kimi-code 2.11.0-canary（边界观察）](https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.11.0-canary.20261215020250-ec0fc2a)

### 未证实传闻
- [Startup Fortune: Grok Bot 1.11.2 二手转引稿（与官方更新日志不符）](https://startupfortune.com/spacexsi-turns-grok-bot-1112-into-a-bid-to-own-app-building-from-a-single-conversation/)

### 邻近信号观察池（MaaS / PaaS / OS）
- [Cloudflare 签署 7 年 $8.6B AI 算力协议（MLQ.ai / Form 8-K）](https://mlq.ai/news/cloudflare-signs-86-billion-seven-year-compute-deal-with-a-us-ai-company/)
- [DeepSeek V4.1 Flash 1214 上线 Vercel AI Gateway](https://vercel.com/changelog/deepseek-v4-1-flash-1214-now-available-on-ai-gateway)
- [Cloudflare Changelog（Workers AI DeepSeek V4.1 Flash 1214 & K2 Consume）](https://developers.cloudflare.com/changelog/)
- [Vercel Docs（Secure Compute 网络测试与构建提速）](https://vercel.com/docs)
- [xai-org/xai-sdk-ts v0.2.15](https://github.com/xai-org/xai-sdk-ts/releases/tag/v0.2.15)
- [langchain-ai/langgraph checkpoint==4.4.0](https://github.com/langchain-ai/langgraph/releases/tag/checkpoint%3D%3D4.4.0)
- [DeepSeek-V4.1-Flash 1214 迁移指南（七牛云）](https://news.qiniu.com/articles/flash-upgrade-migration-guide)
- [Apple Intelligence 中国大陆正式上线接入阿里云 Qwen（BigGo Finance）](https://finance.biggo.jp/news/a304f627-047a-429f-b7dd-f5664693ae6d)

## 采集状态

- **扫描时间窗口**：`2026-12-14T11:00:00+08:00` 至 `2026-12-15T11:25:00+08:00`（Asia/Shanghai）。
- **已检查来源**：共检查 95 个信源（涵盖 Cognition/Devin 博客与文档状态页、xAI/Grok 博客与全产品更新日志、Cursor 论坛与插件仓、LangChain/LangSmith、Google Gemini/Cloud/Antigravity 论坛、Vercel/Eve、Cloudflare Docs/Agents/Cloudflare-OS、GitHub/Microsoft/AWS/Factory/CrewAI/Replit/Lindy/Amp/E2B/Manus/Dify/OpenHands/Mastra/Stagehand/OpenBot/Cloudroom，以及字节跳动 TRAE/豆包/火山引擎/DeerFlow、腾讯 WorkBuddy/CodeBuddy、MiniMax OpenAgentCore、阿里百炼/Qoder/Qwen、智谱 zcode、月之暗面、百度、DeepSeek DSH/七牛云、开源 Harness 仓库与同日 `claude.json` / `openai.json` / `open-source.json` 专题数据）。
- **失败或受限来源（4 处）**：`status.devin.ai`（browse 访问受限，已通过搜索确认无公开故障）；`manus.im/updates`（仅加载导航外壳未披露更新日期）；`cloud.google.com` Pyl.Tech 案例页（browse 受限，已由检索摘要核实日期与主题）；`developers.cloudflare.com/changelog/2026-12-14/` 单日子页（已通过主 changelog 与站内搜索补齐）。
- **候选与跨专题处理**：共评估 76 条候选信号；对 Anthropic、OpenAI 与纯本地开源 Harness 动态已按专题边界分流并标注 `详见 Claude 专题页` / `详见 OpenAI 专题页` / `详见开源专题页`；最终收录去重后外部与社区来源共 62 条（其中核心 AaaS 精选 39 条、观察池与边界观察 14 条、未证实传闻 1 条、MaaS/PaaS/OS 邻近信号 8 条），未执行跨日历史旧文重发。

今日扫描完成，共 62 条动态，重点：Cognition 推出 Devin Bots 共享 ACU 预算与结果自治（Outcomes and Budgets）、LangChain 将 LangSmith Chat 重构为基于 Managed Agents 的持久化常驻 Agent、Google 免费铺开由 Agent Compute Engine 驱动的连续主动式 Gemini Agent、Grok Bot 1.11.2 升级审批协作但遭遇 >100 GB 云电脑替换清空隐患、字节跳动 TRAE 上线云端 Agent Team 同日豆包手机助手停服系统级 GUI 智能体、MiniMax 开源 Go 版托管运行时 OpenAgentCore v0.2.0 与腾讯宣布 CodeBuddy 更名 WorkBuddy Code。

---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-10T00:00:00+08:00"
updatedAt: "2026-12-10T11:25:23+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "LangChain 发布 LangSmith Managed Agents（Cloud/BYOC Beta）"
featuredUrl: "https://www.langchain.com/blog/langsmith-managed-agents"
featuredSummary: "将 Deep Agents 与 LangSmith Agent Server 结合提供全托管记忆、定时心跳、监控触发、隔离沙盒、Context Hub 与审计治理，Plus 版 2026 年底前免费。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-09"
featuredTags: ["LangChain","LangSmith","Managed Agent","BYOC"]
featuredImage: "https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/6b18cf93671e5aee80c113db_6b18cf7a2a0d1649c4969353_introducing-langsmith-managed-agents-cover.png"
featuredImageAlt: "LangChain 官方博客《Build persistent agents with LangSmith Managed Agents》配图"
featuredImageCaption: "图片来源：LangChain 官方博客（LangSmith Managed Agents）"
tags:
  - "阿里巴巴"
  - "豆包工作"
  - "观察池"
  - "火山引擎"
  - "扣子"
  - "邻近信号"
  - "千问办公"
  - "日期未确认"
  - "腾讯"
  - "未证实传闻"
  - "小米"
  - "字节跳动"
  - "AaaS"
  - "Adobe"
  - "Agent"
  - "Agent Harness"
  - "Agent Identity"
  - "Agent Safety"
  - "Agent SDK"
  - "Agent Server"
  - "Agent Traffic"
  - "AgentCore"
  - "Agents SDK"
  - "Anthropic"
  - "Antigravity"
  - "Async Agent"
  - "Async Tools"
  - "Automation"
  - "AWS"
  - "AWS Quick"
  - "AWS Transform"
  - "Benchmark"
  - "Beta"
  - "Browser Use"
  - "BYOC"
  - "ChatCut"
  - "ChatGPT Business"
  - "Claude Code"
  - "Claude Cowork"
  - "CLI"
  - "Cloud Agent"
  - "Cloudflare"
  - "CloudFormation"
  - "CMEK"
  - "Code Review"
  - "Codex"
  - "Coding Agent"
  - "Coding Harness"
  - "Cognition"
  - "Commercialization"
  - "Compliance"
  - "Copilot"
  - "Copilot Studio"
  - "Cortex Agents"
  - "CUGA"
  - "Cursor"
  - "Databricks"
  - "Deep Agents"
  - "Deployment"
  - "Devin"
  - "Docs"
  - "Domyn"
  - "Enterprise"
  - "Enterprise Agent"
  - "FinOps"
  - "GA"
  - "Gemini agent"
  - "Gemini Enterprise"
  - "GitHub"
  - "Google"
  - "Google Cloud"
  - "Google Workspace"
  - "Governance"
  - "Government"
  - "Grok Bot"
  - "Grok Build"
  - "Guardrails"
  - "Harness"
  - "HITL"
  - "HR"
  - "IBM"
  - "JavaScript"
  - "LangChain"
  - "LangGraph"
  - "LangSmith"
  - "MaaS"
  - "Managed Agent"
  - "MCP"
  - "Microsoft"
  - "Microsoft 365"
  - "MiniMax"
  - "Minis"
  - "Multi-Agent"
  - "OAuth"
  - "Observability"
  - "Open Source"
  - "OpenAI"
  - "Orca"
  - "Orchestration"
  - "Payments"
  - "Plugins"
  - "Preview"
  - "Pricing"
  - "Projects"
  - "Python"
  - "Qoder"
  - "QoderWake"
  - "Quota"
  - "Qwen Code"
  - "RBAC"
  - "Reliability"
  - "Remote Control"
  - "Roadmap"
  - "Routing"
  - "Runtime"
  - "Sandbox"
  - "SDK"
  - "Security"
  - "Skills"
  - "Smart Router"
  - "Snowflake"
  - "State"
  - "Subagent"
  - "ToS"
  - "TRAE"
  - "TypeScript"
  - "Video Agent"
  - "WebShell"
  - "WorkBuddy"
  - "Workday"
  - "Workflow"
  - "xAI"
---

# AaaS（Agent-as-a-Service）行业动态日报（2026-12-10）

> 覆盖时间窗（Asia/Shanghai）：主窗口 `2026-12-09 11:00 +08:00` 至 `2026-12-10 11:18 +08:00`，辅以 24–72 小时观察池补充，并与同日 Claude、OpenAI、开源专题页交叉对齐（不重复收录昨日 `2026-12-09` 已发条目，除非存在实质性新版本或新事实）。

## 重点动态

Google CEO Sundar Pichai 宣布企业级 **Gemini agent** 启动全球分阶段全面上线，并同步开启 **Minis** 预览（[Google 官方博客](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/)）。个人版与团队版 Minis 将在未来 10 天陆续推送，其中 Team Minis 拥有独立 Workspace 账号与 `name@agents.yourcompany.com` 专用邮箱、员工级身份标识、默认零权限隔离与人类审批门禁；模型路由层面除默认针对 Gemini 4 Neon 优化外，管理员今日即可选择启用 Anthropic Claude Opus 5.5 / Sonnet 5.5，OpenAI 模型也将于下周进入预览。

- **LangSmith Managed Agents 正式进入 Beta 托管阶段**：LangChain 发布基于开源 Deep Agents 运行时与 LangSmith Agent Server 的托管服务 [LangSmith Managed Agents](https://www.langchain.com/blog/langsmith-managed-agents)，内置三层持久记忆与夜间整理、定时心跳与监控触发、异步子代理集群、出口白名单沙盒及 Context Hub 热更新，支持 Cloud、BYOC 与自托管，并为 2026 年底前新订阅用户免费开放 Plus 计划。
- **Anthropic 异步工具链正式 GA**：[Async tools](https://claude.com/changelog/async-tools-keep-claude-working) 在 Messages API 正式 GA 并在 Claude Managed Agents 开启公测，配合内置 `wait` 工具与托管 `permission_policy`、Security Center GA 与 CMEK 加密落地，让长耗时构建与测试不阻塞主对话控制流（详见 Claude 专题页）。
- **Microsoft Copilot Studio 补齐开发与身份闭环**：微软发布 [MCP apps、Agent memory GA 与 `msagent` CLI](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/new-and-improved-mcp-apps-msagent-cli-and-other-powerful-agent-capabilities-in-microsoft-copilot-studio/)，将对话内沙盒微应用、跨会话记忆、Frontier 预览期 Agent 独立 M365 身份、Edge 电脑操作与终端版本化部署连成一体。
- **AWS Bedrock AgentCore Payments 正式 GA**：[AgentCore Payments](https://aws.amazon.com/blogs/machine-learning/enable-safe-agentic-payments-through-your-agent-with-agentcore-payments/) 统一接入 Stripe、PayPal 与 Amazon Pay，以托管审批弹窗、加密授权凭证与预审批消费上限构建消费级代理支付护栏。
- **中美大厂转向企业系统级收口**：[36 氪梳理显示](https://www.36kr.com/p/4104919313422211)字节跳动将算力预算提至 2000 亿元以上并组建 AI 原生业务孵化团队，豆包工作开放 21 个工作台且加速扣子向 TRAE 轻量版并轨；[阿里巴巴成立企业 AI 事业部](https://companies.caixin.com/2026-12-09/102513567.html)，由陈宇森统筹千问办公、钉钉、Qoder 与瓴羊。

<figure class="source-image">
  <a href="https://www.langchain.com/blog/langsmith-managed-agents"><img src="https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/6b18cf93671e5aee80c113db_6b18cf7a2a0d1649c4969353_introducing-langsmith-managed-agents-cover.png" alt="LangChain 官方博客《Build persistent agents with LangSmith Managed Agents》配图" loading="lazy" /></a>
  <figcaption><a href="https://www.langchain.com/blog/langsmith-managed-agents">图片来源：LangChain 官方博客（LangSmith Managed Agents）</a></figcaption>
</figure>

## 远程/云端 Agent 执行

- **跨终端后台续跑与延迟离线调度**：[Google Cloud 博客披露](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent)，Gemini agent 支持在关闭笔记本后继续云端后台执行并于手机端无缝续接，非 Workspace 团队提供 30 天最多 5 席位免费试用（Team Standard）与 5 倍用量 Team Premium。在底层执行方面，[Google 本月基础设施更新](https://cloud.google.com/blog/products/ai-machine-learning/sharing-the-latest-updates-in-gemini-this-month) 正式 GA **Agent Sandbox**（gVisor 隔离）、**Semantic Governance Policy**、**Agent Anomaly Detection** 与 **Verify AI API**，上线 **BYOC**、**Snapshot API**（暂停/分叉/回滚沙盒）及面向长时后台任务的 **Deferred scheduling**（峰谷调度最高降本 50%）；[Gemini Enterprise 发行说明](https://docs.cloud.google.com/gemini/enterprise/docs/release-notes) 也于 12 月 9 日新增 Workflow Builder 为 Agent 节点绑定 Skills 的能力。
- **LangSmith Managed Agents 工程化部署栈**：配合发布博客，[LangSmith 部署文档](https://docs.langchain.com/langsmith/python/managed-agents-deploy.md) 明确 `mda` CLI 可将代码优先项目编译为托管 LangGraph Agent Server（自动生成 API 与 MCP 端点）并同步 `instructions.md`、`skills/`、`schedules/`、`channels/` 至 Context Hub；上游开源包同日密集更新，[`deepagents==0.7.48`](https://github.com/langchain-ai/deepagents/releases/tag/deepagents%3D%3D0.7.48) 暴露 skills 列表 SDK 钩子，[`langgraph 1.3.1`](https://github.com/langchain-ai/langgraph/releases/tag/1.3.1) 与 [`sdk==0.4.15`](https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.15) 优化消息复制与节点索引开销。
- **Anthropic 异步子代理与 CLI/沙盒收紧**：[Async tools 技术指南](https://claude.com/resources/articles/async-tools) 详解长任务返回 `status: "running"` 后由 `wait` 或事件推进的并发模型，[Claude 平台 12 月 9 日发行说明](https://platform.claude.com/docs/en/release-notes/overview) 同步确认 Managed Agents 的 `permission_policy`（`auto` / `always_ask` / `always_allow`）、自托管暂停状态、Admin/Compliance Connectors API Beta 与 Microsoft Purview MIP 敏感度标签，并正式兑现 [M365 写入工具默认 `Always ask`](https://claude.com/changelog/microsoft-365-write-tools-turning-on)。开发者工具链同晨同步发版：[`anthropic-cli v2.18.0`](https://github.com/anthropics/anthropic-cli/releases/tag/v2.18.0)、[`sandboxes-v0.1.2`](https://github.com/anthropics/anthropic-cli/releases/tag/sandboxes-v0.1.2)、[`claude-code v2.1.341`](https://github.com/anthropics/claude-code/releases/tag/v2.1.341)（收紧 `sandbox.credentials.preset` 凭据读取与修复 Remote Control）及 [`claude-agent-sdk-typescript v0.3.341`](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.341)（详见 Claude 专题页）。
- **Databricks 托管路由与 Snowflake 默认沙盒**：[Databricks Unity Gateway Smart Router](https://www.databricks.com/blog/how-we-cut-our-coding-agent-costs-50-production-unity-gateway-smart-router) 通过在 Claude Code 与 Codex 内部嵌入自演化重放评测路由，跨越 17+ 模型动态分发（约 38%–43% 任务路由至开源权重模型），在约 800 名内部工程师生产环境中将编程 Agent 成本压缩约 50%。[Snowflake Cortex Agents](https://docs.snowflake.com/en/release-notes/bcr-bundles/un-bundled/bcr-agent-sandbox-default-on) 自 12 月 9 日起默认强制开启执行沙盒（保留至 2027 年 2 月 20 日的选择退出窗口）。
- **Cloudflare 共享状态决策与安全审计**：[Cloudflare Agents SDK v0.35.1](https://developers.cloudflare.com/changelog/post/2026-12-09-createai-clef-decisions/) 为 `createAI()` 新增 `ai.decision()` 原语以在多步会话共享状态中执行轻量决策，同日 [重写开源 `security-audit-skill`](https://blog.cloudflare.com/new-security-audit-skill/) 强化在 Claude Code 等环境执行自动化安全核查时的上下文一致性（详见 Claude 专题页、开源专题页）。

## 海外厂商

### Cognition Devin（强制核查）

- **有新增（CLI + 最近一批发布日志）**：[`Devin CLI v3000.17.16`](https://docs.devin.ai/cli/changelog/stable)（12 月 9 日）让 `/handoff` 与 `/pickup` 在 PR 尚未开启前即可在 Cloud 会话间交接，纯文本终端直接输出 Cloud 会话 URL 并从交接 diff 剔除本地敏感凭据；`/cloud-setup` 与 `devin cloud setup` 自动脱敏上传记忆文件中的本地路径、默认不预选内置插件、提交前明示待写入密钥清单并支持更大体积插件；同时修复 WSL2/远程 Linux 下 `devin mcp login` OAuth 异常并增加 `SessionTitle`/`PreCompact` 钩子。此外，[`Devin Release Notes` 12 月 8 日批次](https://docs.devin.ai/release-notes/overview)（前日日报截稿时尚未收录）宣布 Devin Review 停止单条 flag 级 PR 评论并改为双向同步 GitHub 评审摘要、支持 API/MCP 扫描类型过滤与 `Use` 权限取消扫描，Enterprise 拆分 `View groups` 权限并新增 Bitbucket Pipelines 日志与 Linear 私有会话回复唤醒。
- **无新增官网核查项**：`cognition.ai/blog`、`devin.ai/blog`、`devin.ai/pricing`（$20/$80/$200 三档无变更）与 `status.devin.ai`（`All Systems Operational`，无活跃故障）本时间窗内均无新增。

### xAI / Grok（强制核查）

- **有新增（Grok Bot 1.10.0、Cloud Agent 文档与托管 MCP）**：[`Grok Bot 1.10.0`](https://grok.com/product/bot/changelog)（12 月 9 日，同步见 `grok.com/product/changelog`）为团队管理新增 Bot **Transfer ownership** 所有权转移、组织级 **Private Inference** 强制锁定（不可回切标准模型）、云端桌面 **Tailscale** 短域名与公司 tailnet 自动识别；执行层修复失败例程误报 `running`、等待辅助代理结果后再汇报，**并在 Bot 启动或提及 Cloud Agent 时改发具名链接替代卡片**，且支持队友审批回传及手机端 PR 合并实时状态。同日更新的 [`Grok Build Cloud Agents` 文档](https://docs.x.ai/build/agents-window/cloud-agent) 明确 `@Build`（Slack/Linear）、`@cursor`（GitHub）、`@build`（Bitbucket）及 `.cursor/environment.json` 快照/自托管机器协作规范；[`cursor/plugins#1485`](https://github.com/cursor/plugins/pull/1485) 与 [`cursor/plugins#1477`](https://github.com/cursor/plugins/pull/1477) 等多项 PR 于 12 月 10 日晨接连合入 Oracle Fusion Cloud ERP 与 6 个 OAuth DCR 托管 MCP 连接器。
- **运营监控与无新增核查项**：`x.ai/news`、`grok.com/news`、`grok.com/product/build/changelog`（最新 12 月 5 日 `2.0.13`）、`grok.com/product/api/changelog`、`docs.x.ai/developers/release-notes`、`grok.com/pricing`、`cursor.com/changelog`（最新 12 月 7 日）及 `status.cursor.com`（全服务正常）本窗口均无新增（`status.x.ai` 返回 HTTP 403 已在 `failedSources` 注明）。

### Google、Anthropic、Microsoft、AWS、OpenAI 与其他企业平台

- **Google 企业生态扩展**：[Workspace 博客](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace) 展示 Gemini agent 嵌入 Gmail AI Inbox 一键处理跨应用工作流（首批企业客户包括 Deloitte、Logitech、AirAsia Next、BBVA、Capgemini）；[Partner Plugins 博客](https://cloud.google.com/blog/topics/partners/introducing-partner-plugins) 正式引入 **20+ 认证合作伙伴插件与 300+ MCP 连接器**，以 Geminiforce（Salesforce/Slack/Tableau）为核心并覆盖 Atlassian、Datadog、GitHub、Linear、Box 等，强制继承企业 OAuth/RBAC 且零训练。
- **Anthropic 治理、政企订单与安全修复**：除前述异步工具外，Anthropic 发布 [`Security Center GA`](https://claude.com/changelog/security-center-is-generally-available)、[`Unified Claude CMEK GA`](https://claude.com/changelog/unified-claude-works-with-cmek)、[`IP Allowlist API Beta`](https://claude.com/changelog/ip-allowlist-api-beta) 与 [`Multi-Agent Governance 研究`](https://www.anthropic.com/research/multi-agent-governance)（披露内部数千个 Claude Agent 跨团队治理实践，约四成企业已构建多智能体但缺乏统一控制面）；商业与政府侧，美国 CFTC 拟通过 Carahsoft 向 [Claude for Government 授予最高 950 万美元单一来源合同](https://fedscoop.com/cftc-sole-source-anthropic-claude-carahsoft/)，Anthropic 与 Lightspeed 共同投资企业部署商 [Punctua](https://dealroom.co/news/180509-anthropic-and-lightspeed-back-punctua-to-put-claude-to-work/)；安全侧 Black Hat Europe 披露现已修复的 Claude Cowork 沙盒逃逸漏洞 [`CVE-2026-43284`](https://www.darkreading.com/vulnerabilities-threats/linux-bug-sandbox-escape-claude-cowork)（详见 Claude 专题页）。
- **Microsoft、GitHub 与 EU 合规里程碑**：Copilot Studio 同步推出 M365 管理中心消费限额与 Power Platform Admin Cowork 插件；自 12 月 9 日起，[EU/EFTA 商业租户未主动退出者默认启用 Anthropic 作为 M365 Copilot 子处理方](https://skjldlabs.com/en/blog/claude-pa-som-standard-i-microsoft-365-copilot)；[GitHub Copilot 代码审查严重级别过滤](https://blog.github.com/changelog/2026-12-09-filter-comments-by-severity-in-copilot-code-review-ga/) 正式 GA。
- **AWS 与 IBM 联合企业落地**：除 AgentCore Payments 外，[AWS Quick Voice Mode](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-quick-talk-preview/) 开启美东/美西语音异步委派预览；[AWS Transform .NET validation](https://aws.amazon.com/about-aws/whats-new/2026/12/atx-dotnet-validation) 免费提供改造后代码/UI/API 自动校验与修复；[CloudFormation 与 CDK 88 项托管主动护栏](https://aws.amazon.com/blogs/devops/guardrails-for-ai-agents-aws-managed-proactive-controls-in-cloudformation-and-cdk/) 阻止编码与运维 Agent 误删在线资源；[IBM 与 AWS 联合成立转型团队 IATG](https://newsroom.ibm.com/2026-12-09-ibm-and-aws-launch-new-transformation-group-to-help-enterprises-scale-certified-ai-agents-and-prepare-for-quantum-risks)，派驻前线工程师在 Bedrock AgentCore 与 Amazon Connect 上交付认证智能体。
- **OpenAI 多智能体工程化与生态集成**：[Mazda 与 OpenAI FDE 团队](https://openai.com/index/mazda-openai-automotive-design-astra/) 将流体力学规范封装为 Codex skills 驱动 16 个并行 Agent 协同调优，仿真风阻降低 9.3%；[`openai-agents-python v0.27.0`](https://github.com/openai/openai-agents-python/releases/tag/v0.27.0)、[`@openai/agents@0.23.2`](https://github.com/openai/openai-agents-js/releases/tag/%40openai%2Fagents%400.23.2) 与 [`openai-node v7.72.0`](https://github.com/openai/openai-node/releases/tag/v7.72.0) 同步迭代，[`openai/plugins#441`](https://github.com/openai/plugins/pull/441) 上线 Daybreak Red Team 插件；[Adobe 与 OpenAI](https://blog.adobe.com/en/publish/2026/12/09/adobe-openai-advance-creativity-productivity-customer-experience-agentic-ai) 落地 CX Enterprise Coworker 与 Brand Visibility MCP（详见 OpenAI 专题页）。
- **Workday 企业 HR/员工体验 Agent**：Workday 正式 GA [Talent Sentiment Agent](https://blog.workday.com/en-us/introducing-talent-sentiment-agent-turn-employee-feedback-into-action.html)，并在 [FY27 Q4 十款 AI 产品路线图](https://blog.workday.com/en-us/10-ai-products-to-add-to-your-2027-wishlist-fy27-q4.html) 中明确 Talent Acquisition Agent（早测）、Sana Concierge/Coach（协同 M365 Copilot）、Workday Agent Harness 与信任校验组件 Agent Passport。
- **常规检查无新增厂商**：`Replit`（最新 12 月 4 日）、`Lindy`（最新 12 月 4 日）、`CrewAI`（最新 2026 年 6 月）、`Amp`（最新 2025 年 12 月）、`Factory`（最新 11 月 12 日）本窗口均无新动态。

## 中国厂商（重点：字节跳动）

### 字节跳动（重点追踪）

- **组织重整、2000 亿+ 算力加码与“AI 原生”孵化**：[36 氪《AI 进入系统战》报道披露](https://www.36kr.com/p/4104919313422211)（延续前日 Liang Rubo 接管 Seed 后的新线索），原 Seed 负责人吴永辉不再担任一号位，字节同步新设由原抖音负责人韩尚佑领衔的“AI 原生业务孵化团队”及支颖领衔的产品战略线，2026 年算力预算上调超 25% 至 2000 亿元以上，核心指向豆包工作与企业级闭环。
- **豆包工作与剪映/即梦插件联动**：[人民网报道](http://finance.people.com.cn/n1/2026/1210/c1004-40848593.html) 显示“豆包工作”将 Agent 定位为具备独立飞书账号与可审计权限的“AI 同事”，目前已向企业开放 **21 个专业工作台**；[36 氪同日跟进](http://www.36kr.com/p/4105073477965703) 指出豆包工作已打通剪映与即梦插件，可在企业工作流中自动解析需求并完成视频素材生成。
- **扣子（Coze）向 TRAE 轻量版并轨倒计时（12 月 11 日节点）**：字节官方升级文档确认，12 月 11 日起个人版扣子将升级为 **TRAE 轻量版**，域名切换为 `lite.trae.cn` 与 `code-lite.trae.cn`（[品牌升级说明](https://docs.coze.cn/coze-brand-upgrade-for-personal)），既有已部署智能体、API 与服务地址保持兼容不变，账号与积分会员体系全面整合至统一豆包-飞书账号体系（[账号升级说明](https://docs.coze.cn/coze-account-upgrade-and-integration)）。

### 阿里、腾讯、独立平台及其他国内厂商

- **阿里成立企业 AI 事业部并迭代 Qoder**：[财新报道确认](https://companies.caixin.com/2026-12-09/102513567.html)阿里巴巴在 Alibaba Token Hub（ATH）下设立企业 AI 事业部，由 34 岁 MuleRun 创始人陈宇森出任负责人，统筹 **千问办公**（企业用户超 5500 万）、**钉钉**、**Qoder**（用户超 800 万、服务数十万企业）与 **瓴羊**，丁宇兼管千问办公与 Qoder 研发，朋新宇组建技术服务团队。产品端，[`Qoder CLI 1.1.109`](https://changelog.qoder.com/zh/cli)（12 月 9 日）新增插件 Rules 加载并**修复托管 MCP 授权后不生效的问题**；[`QoderWake 1.2.30`](https://changelog.qoder.com/zh/qoderwake)（12 月 8 日补充）推出 **WakerFlow 跨设备多 Waker 协作** 与失败节点重试，CloudAgents 与 Agent SDK 无新增。
- **腾讯 WorkBuddy 与政务标准化推进**：[人民网同篇报道](http://finance.people.com.cn/n1/2026/1210/c1004-40848593.html) 披露腾讯企业级 WorkBuddy 推出**“可观测中心”**，按部门、人员与场景精准核算 Token 与算力成本；**“湾擎”**智能体已在广东省 18 个省直部门试点运行，深圳亦推动发布《人工智能可信办公智能体标准体系》。
- **ChatCut 接入 HappyWan 与定时任务连接器**：AI 视频 Agent 平台 [`ChatCut 0.12.11`](https://chatcut.io/zh/docs/changelog/2026-12-09-happywan-desktop-0-12-11-resolve-prores-x-drafts) 联合其面向 Claude Code、Codex、Antigravity、Grok Bot 等的 Agent 插件，上线 HappyWan 45 秒视频生成、X 草稿直存以及面向定时任务调度与连接器的自动化能力。
- **百度、智谱、Moonshot/Kimi、MiniMax、DeepSeek 动态分隔**：上述厂商本窗口均无新增面向企业/开发者的托管 AaaS 产品上线；其中 MiniMax M4 评测与 DeepSeek/Kimi/MiniMax 等大模型厂具身智能人才扩张已分别归入下方邻近信号与行业观察（详见对应专题页）。

## Coding Agent / Harness 的 AaaS 边界

- **Google AI Ultra 配额下探开源/第三方 Harness（托管推理配额边界）**：Google 启动为期 30 天的 [Google AI Ultra 兼容编程 Agent 试点](https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/)（至 2027 年 1 月 9 日），首次允许订阅用户将单独月度推理配额接入 **Amp、fx、Hermes Agent、omp、OpenClaw、OpenCode、Pi** 调用 Gemini 4 系列模型；Google 同时明确如 Amp、OpenClaw 等产品仍可针对自有托管增值功能单独收费，且严格禁止复用 Antigravity 登录态与非官方 ACP 插件（详见开源专题页）。
- **开源 Harness 触及托管/远端执行边界（均标注邻近边界）**：
  - [`Qwen Code v0.29.8`](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.8) 新增绑定远程 Worker 沙盒的 **Managed WebShell** 内联执行（`!cmd`）以及面向 Managed Agent 技术栈的 OTel 追踪（跨越本地 CLI 与托管执行边界，详见开源专题页）。
  - [`IBM Research CUGA`](https://huggingface.co/blog/ibm-research/cuga-agents-that-wake-up) 开源事件驱动 Harness（Cron、42 类 Push Webhook、Poll）及多IM通道组织级凭据隔离；[`Domyn Agents v0.5.5`](https://www.domyn.com/blog/domyn-agents-open-source-harness-everyone-including-enterprise) 开源基于 Docker 沙盒的企业自托管控制循环；[`Orca v1.4.302`](https://github.com/stablyai/orca/releases/tag/v1.4.302) 增加远程主机 MCP 浏览器 OAuth 登录与多账号故障转移。三者核心运行由用户或企业自托管，尚未形成供应商商业化多租户 AaaS 托管服务（详见开源专题页）。
- **纯本地 CLI / IDE 无新增云端 AaaS 发行**：逐项核查确认 **Cline**（仅有本地模型管理更新，`cline.bot/cloud` 无新增）、**Pi**（仅本地 `v1.9.0`）、**DeepSeek Harness / DSH**（停留在 12 月 5 日提交，`dsh.works` 无新增）、**OpenCode**（仅本地 `v2.5.0`/`v2.5.1`）、**Aider**、**Continue**、**Roo Code** 与 **OpenHands**（仍停留在 12 月 8 日 `v1.51.0`）本窗口均无新的商业化托管或云端生命周期发布。

## AaaS 与 MaaS/PaaS 边界说明

- **AaaS 纳入标准**：具备供应商或云平台**托管运行时、状态/记忆持久化、异步任务与后台续跑、沙盒隔离与密钥代理、团队 RBAC/审批审计、并发/配额治理及独立商业化计费**（如 Google Minis + Agent Sandbox、LangSmith Managed Agents、Anthropic Async tools + Managed Agents、Copilot Studio Agent accounts + `msagent`、AgentCore Payments、Devin Cloud/CLI 交接、Grok Bot 1.10.0、Qoder/豆包工作）。
- **MaaS/PaaS 剔除原则**：单纯的模型 API 推理或评测榜单（如 MiniMax M4 榜单成绩、小米 MiMiMo 700B 基座）、缺乏托管 Agent 生命周期管理的纯本地 CLI/开源容器脚本（如未托管化的开源 Harness 工具），以及一般云基础设施算力新闻均不混入核心 AaaS 条目，统一收入下方观察池。

## 日期未确认

- **Anthropic Team/Enterprise 新版并行 Projects 全面切换状态**：[Anthropic 支持文档](https://support.claude.com/en/articles/18672918-turn-on-the-new-version-of-projects-for-your-team-or-enterprise-organization) 曾标注 12 月 9 日默认面向 Team/Enterprise 开启，但截至 12 月 10 日公开 `claude.com/changelog` 与平台发行说明尚未发布对应确认公告，暂保留为日期未确认跟踪（详见 Claude 专题页）。

## 未证实传闻

- **字节火山引擎围绕 HappyWan 向市场施压传闻（来源：1 篇争议媒体转引及 1 名匿名销售说法，已遭火山引擎销售团队否认）**：[《国际金融报》报道](https://www.ifnews.com/article/2026/12/10/893170.html) 转引午间已删除的单一海外帖文及财新匿名销售传言，称火山引擎围绕阿里 HappyWan 实施价格或资源排他约束；该说法未经多方实证且已被当事方销售公开否认，且核心指向模型 API 价格竞争（邻近 MaaS 信号）。
- **Anthropic 内测企业对话 Auto 模型路由器（来源：1 篇二手科技媒体转引第三方追踪）**：[Dataconomy 单一报道](https://dataconomy.com/2026/12/09/anthropic-tests-auto-router-for-claude-enterprise-chats/) 称 Anthropic 正在 Enterprise 会话中测试 `Auto` 自动选模开关，官方尚未公开确认（详见 Claude 专题页）。

## 邻近信号观察池

### 社区运维痛点与配额摩擦（观察池）

- **多平台云端配额与环境故障集中暴露**：[Antigravity 论坛出现多起 ACP 越权封禁反馈](https://discuss.ai.google.dev/t/antigravity-cli-disabled-for-tos-violation-while-run-through-acp-google-ai-ultra/211712) 与 [登出后周配额异常清零投诉](https://discuss.ai.google.dev/t/bug-report-ag-859-update-gemini-weekly-quota-completely-drained-to-0-overnight-while-signed-out-locked-for-3d-10h/211721)；[Cursor 论坛反馈 Cloud Agent 30 秒超时循环](https://forum.cursor.com/t/cursor-desktop-infinite-loop/180322) 与 [Grok Bot 辅助代理浏览器会话强制落回远程端](https://forum.cursor.com/t/grok-bot-computer-use-helpers-forced-into-a-signed-out-remote-xai-browser-sand-external-browser-xai-persists-after-reset/180359)；[OpenAI 社区针对 ChatGPT Business 共享 Chat/Work/Codex 配额的抗议持续发酵](https://community.openai.com/t/chatgpt-businesss-new-shared-usage-limit-is-driving-me-towards-gemini-and-claude/1428629)，Windows Codex Desktop 亦爆出 [连续 20–30 分钟满载重试循环](https://community.openai.com/t/persistent-selected-model-is-at-capacity-20-30-min-retry-loops-on-windows-codex-desktop/1428619)（详见 OpenAI 专题页）。

### 邻近 MaaS / 全网流量 / 评测信号

- **全网 Agent 自动化流量暴增**：[HUMAN Security 11 月 Agentic Traffic 报告](https://www.humansecurity.com/learn/blog/november-2026-agentic-traffic/) 显示 11 月 Agent 访问流量环比增长 **173%**（同比 42 倍、黑五 77 倍），其中 Meta Muse（74%）、ChatGPT Agent 与 Grok 三者合计贡献 89% 流量，凸显企业与电商站点的 Agent 身份治理与反爬博弈。
- **模型基座与评测侧进展（MaaS）**：[中国信通院“方升”最新评测榜单](https://www.qbitai.com/2026/12/516144.html) 中 MiniMax M4 成为唯一进入全球前十的国产模型；[小米宣布 700B 循环架构基座模型 MiMiMo](https://www.nbd.com.cn/articles/2026-12-10/4674336.html)（详见对应专题页）。

## 趋势研判

1. **“独立 Agent 身份 + 默认最小权限”成为企业 AaaS 新基线**：Google Team Minis 配发独立企业邮箱与组织内注册表、Microsoft Agent accounts、字节豆包工作独立飞书账号与腾讯“湾擎”可信办公标准表明，托管 Agent 正从“借用人类凭据的脚本”正式演进为受审计、可归因成本的“数字员工主体”。
2. **“异步不阻塞 + 峰谷降本 + 混合路由”决定商业化毛利**：Anthropic Async tools、Google Deferred scheduling（最高省 50%）、Databricks Smart Router（降本约 50% 并分流 38%–43% 至开源模型）以及 OpenAI/Google 共同出现的共享配额摩擦说明，AaaS 下一阶段胜负手在于长程状态挂起恢复与推理成本精细调度，而非单次单模型调用能力。
3. **国内大厂正式步入“组织合拢 + 闭环交付”深水区**：阿里将千问办公、钉钉、Qoder、瓴羊收归陈宇森统一作战，字节强化 AI 原生孵化并推动扣子与 TRAE 轻量版、豆包工作深度并网，标志中国 AaaS 竞争正式迈向平台级工作台与企业系统交付较量。

## 来源链接

- [Google CEO：企业级 Gemini agent 全球扩量与 Minis 预览](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/)
- [Google Workspace：Gemini agent 与 Minis 集成详情](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace)
- [Google Cloud：Gemini agent 云端续跑与 Team 商业化方案](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent)
- [Google Cloud：20+ Partner Plugins 与 300+ MCP 连接器](https://cloud.google.com/blog/topics/partners/introducing-partner-plugins)
- [Google Cloud：Agent Sandbox GA、Snapshot API 与延迟调度降本](https://cloud.google.com/blog/products/ai-machine-learning/sharing-the-latest-updates-in-gemini-this-month)
- [Gemini Enterprise Release Notes（12 月 9 日 Workflow Skills）](https://docs.cloud.google.com/gemini/enterprise/docs/release-notes)
- [Google AI Ultra：面向 7 款第三方编程 Agent 开启 30 天配额试点](https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/)
- [Google AI 开发者论坛：ACP 接入 Ultra 触发 Antigravity CLI 封禁反馈](https://discuss.ai.google.dev/t/antigravity-cli-disabled-for-tos-violation-while-run-through-acp-google-ai-ultra/211712)
- [Google AI 开发者论坛：Antigravity 周配额登出清零问题反馈](https://discuss.ai.google.dev/t/bug-report-ag-859-update-gemini-weekly-quota-completely-drained-to-0-overnight-while-signed-out-locked-for-3d-10h/211721)
- [LangChain：发布 LangSmith Managed Agents（Cloud/BYOC Beta）](https://www.langchain.com/blog/langsmith-managed-agents)
- [LangSmith Managed Agents 官方部署文档（mda CLI 与 Context Hub）](https://docs.langchain.com/langsmith/python/managed-agents-deploy.md)
- [LangChain deepagents==0.7.48 Release Notes](https://github.com/langchain-ai/deepagents/releases/tag/deepagents%3D%3D0.7.48)
- [LangGraph 1.3.1 Release Notes](https://github.com/langchain-ai/langgraph/releases/tag/1.3.1)
- [LangGraph SDK 0.4.15 Release Notes](https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.15)
- [Anthropic：Async tools 正式上线（Messages API GA / Managed Agents 公测）](https://claude.com/changelog/async-tools-keep-claude-working)
- [Anthropic：Async tools 技术指南](https://claude.com/resources/articles/async-tools)
- [Claude Platform Release Notes（12 月 9 日批量企业与托管更新）](https://platform.claude.com/docs/en/release-notes/overview)
- [Anthropic：Security Center 正式 GA](https://claude.com/changelog/security-center-is-generally-available)
- [Anthropic：Unified Claude 正式支持 CMEK](https://claude.com/changelog/unified-claude-works-with-cmek)
- [Anthropic：IP Allowlist API Beta 上线](https://claude.com/changelog/ip-allowlist-api-beta)
- [Anthropic：Microsoft 365 写入工具正式默认设为 Always ask](https://claude.com/changelog/microsoft-365-write-tools-turning-on)
- [anthropic-cli v2.18.0 Release Notes](https://github.com/anthropics/anthropic-cli/releases/tag/v2.18.0)
- [anthropic-cli sandboxes-v0.1.2 Release Notes](https://github.com/anthropics/anthropic-cli/releases/tag/sandboxes-v0.1.2)
- [Claude Code v2.1.341 Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.341)
- [Claude Agent SDK TypeScript v0.3.341 Release Notes](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.341)
- [Anthropic Research：多智能体内部治理大规模研究](https://www.anthropic.com/research/multi-agent-governance)
- [FedScoop：CFTC 拟授出最高 950 万美元 Claude for Government 单一来源合同](https://fedscoop.com/cftc-sole-source-anthropic-claude-carahsoft/)
- [Dealroom：Anthropic 与 Lightspeed 投资企业级部署服务商 Punctua](https://dealroom.co/news/180509-anthropic-and-lightspeed-back-punctua-to-put-claude-to-work/)
- [Dark Reading：已修复的 Claude Cowork 沙盒逃逸漏洞 CVE-2026-43284 披露](https://www.darkreading.com/vulnerabilities-threats/linux-bug-sandbox-escape-claude-cowork)
- [Microsoft Copilot Studio：MCP apps、Agent memory GA 与 msagent CLI](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/new-and-improved-mcp-apps-msagent-cli-and-other-powerful-agent-capabilities-in-microsoft-copilot-studio/)
- [Skjold Labs：12 月 9 日起 EU/EFTA M365 Copilot 默认启用 Anthropic 子处理方](https://skjldlabs.com/en/blog/claude-pa-som-standard-i-microsoft-365-copilot)
- [GitHub Changelog：Copilot 代码审查按严重级别过滤正式 GA](https://blog.github.com/changelog/2026-12-09-filter-comments-by-severity-in-copilot-code-review-ga/)
- [AWS ML Blog：Bedrock AgentCore Payments GA 支持 Stripe/PayPal/Amazon Pay](https://aws.amazon.com/blogs/machine-learning/enable-safe-agentic-payments-through-your-agent-with-agentcore-payments/)
- [AWS What's New：AWS Quick Voice Mode 异步语音工作流预览](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-quick-talk-preview/)
- [AWS What's New：AWS Transform .NET 改造自动验证预览](https://aws.amazon.com/about-aws/whats-new/2026/12/atx-dotnet-validation)
- [AWS DevOps Blog：CloudFormation 与 CDK 新增 88 项防 Agent 误删主动护栏](https://aws.amazon.com/blogs/devops/guardrails-for-ai-agents-aws-managed-proactive-controls-in-cloudformation-and-cdk/)
- [IBM Newsroom：IBM 与 AWS 联合成立转型团队 IATG 推动认证 Agent 落地](https://newsroom.ibm.com/2026-12-09-ibm-and-aws-launch-new-transformation-group-to-help-enterprises-scale-certified-ai-agents-and-prepare-for-quantum-risks)
- [Grok Bot Changelog（12 月 9 日 Grok Bot 1.10.0）](https://grok.com/product/bot/changelog)
- [xAI Build Docs：Cloud Agents 多人异步与自托管规范更新](https://docs.x.ai/build/agents-window/cloud-agent)
- [cursor/plugins PR #1485：合入 Oracle Fusion Cloud ERP 托管 MCP](https://github.com/cursor/plugins/pull/1485)
- [cursor/plugins PR #1477：批量合入 6 个 OAuth DCR 托管 MCP 连接器](https://github.com/cursor/plugins/pull/1477)
- [Cursor 论坛：Cloud Agent 环境 30 秒超时与桌面端循环异常反馈](https://forum.cursor.com/t/cursor-desktop-infinite-loop/180322)
- [Cursor 论坛：Grok Bot 辅助代理浏览器强制切回远程未登录会话](https://forum.cursor.com/t/grok-bot-computer-use-helpers-forced-into-a-signed-out-remote-xai-browser-sand-external-browser-xai-persists-after-reset/180359)
- [Devin CLI Changelog（12 月 9 日 v3000.17.16）](https://docs.devin.ai/cli/changelog/stable)
- [Devin Release Notes（12 月 8 日 Review 与 Enterprise 权限批次更新）](https://docs.devin.ai/release-notes/overview)
- [OpenAI：Mazda 借助 Astra 与 Codex skills 构建 16 Agent 仿真流](https://openai.com/index/mazda-openai-automotive-design-astra/)
- [OpenAI Agents SDK Python v0.27.0 Release Notes](https://github.com/openai/openai-agents-python/releases/tag/v0.27.0)
- [OpenAI Agents SDK JS @openai/agents@0.23.2 Release Notes](https://github.com/openai/openai-agents-js/releases/tag/%40openai%2Fagents%400.23.2)
- [OpenAI Node SDK v7.72.0 Release Notes](https://github.com/openai/openai-node/releases/tag/v7.72.0)
- [Adobe Blog：与 OpenAI 深度整合 CX Enterprise Coworker 与 Brand Visibility MCP](https://blog.adobe.com/en/publish/2026/12/09/adobe-openai-advance-creativity-productivity-customer-experience-agentic-ai)
- [openai/plugins PR #441：上线 Daybreak Red Team 安全插件](https://github.com/openai/plugins/pull/441)
- [OpenAI 社区：ChatGPT Business 共享 Chat/Work/Codex 配额引发企业用户抗议](https://community.openai.com/t/chatgpt-businesss-new-shared-usage-limit-is-driving-me-towards-gemini-and-claude/1428629)
- [OpenAI 社区：Plus 与 Windows Codex Desktop 满载重试死循环](https://community.openai.com/t/persistent-selected-model-is-at-capacity-20-30-min-retry-loops-on-windows-codex-desktop/1428619)
- [Databricks：Unity Gateway Smart Router 借托管路由将编程 Agent 成本降约 50%](https://www.databricks.com/blog/how-we-cut-our-coding-agent-costs-50-production-unity-gateway-smart-router)
- [Workday：正式 GA Talent Sentiment Agent](https://blog.workday.com/en-us/introducing-talent-sentiment-agent-turn-employee-feedback-into-action.html)
- [Workday：FY27 Q4 十款 AI 产品与 Agent Harness/Passport 路线图](https://blog.workday.com/en-us/10-ai-products-to-add-to-your-2027-wishlist-fy27-q4.html)
- [Snowflake：12 月 9 日起 Cortex Agents 默认开启执行沙盒隔离](https://docs.snowflake.com/en/release-notes/bcr-bundles/un-bundled/bcr-agent-sandbox-default-on)
- [Cloudflare Changelog：Agents SDK v0.35.1 新增 ai.decision()](https://developers.cloudflare.com/changelog/post/2026-12-09-createai-clef-decisions/)
- [Cloudflare Blog：重写开源 security-audit-skill 强化安全自动化核查](https://blog.cloudflare.com/new-security-audit-skill/)
- [扣子官方文档：12 月 11 日起个人版品牌升级为 TRAE 轻量版与域名迁移](https://docs.coze.cn/coze-brand-upgrade-for-personal)
- [扣子官方文档：账号升级与 TRAE 会员/积分权益整合说明](https://docs.coze.cn/coze-account-upgrade-and-integration)
- [36 氪：字节设 AI 原生孵化团队与超 2000 亿预算，阿里成立企业 AI 事业部](https://www.36kr.com/p/4104919313422211)
- [人民网：豆包工作开放 21 个专业工作台，腾讯 WorkBuddy 推可观测中心](http://finance.people.com.cn/n1/2026/1210/c1004-40848593.html)
- [36 氪：豆包工作接入剪映与即梦插件打通视频工作流](http://www.36kr.com/p/4105073477965703)
- [财新：阿里成立企业 AI 事业部由陈宇森统筹千问办公、钉钉与 Qoder](https://companies.caixin.com/2026-12-09/102513567.html)
- [Qoder CLI Changelog（12 月 9 日 1.1.109 修复托管 MCP 授权）](https://changelog.qoder.com/zh/cli)
- [QoderWake Changelog（12 月 8 日 1.2.30 上线 WakerFlow 跨设备协作）](https://changelog.qoder.com/zh/qoderwake)
- [ChatCut Changelog（12 月 9 日 0.12.11 与 Agent 插件集成定时任务及 HappyWan）](https://chatcut.io/zh/docs/changelog/2026-12-09-happywan-desktop-0-12-11-resolve-prores-x-drafts)
- [Qwen Code v0.29.8 Release Notes（Managed WebShell 与 OTel 追踪）](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.8)
- [IBM Research：开源事件驱动 Harness CUGA 支持 Cron/Webhook 与凭据隔离](https://huggingface.co/blog/ibm-research/cuga-agents-that-wake-up)
- [Domyn：开源企业级 Harness Domyn Agents v0.5.5](https://www.domyn.com/blog/domyn-agents-open-source-harness-everyone-including-enterprise)
- [Orca v1.4.302 Release Notes（远程主机 MCP 浏览器 OAuth 登录）](https://github.com/stablyai/orca/releases/tag/v1.4.302)
- [Anthropic 支持文档：Team/Enterprise 新版 Projects 开启状态待核对](https://support.claude.com/en/articles/18672918-turn-on-the-new-version-of-projects-for-your-team-or-enterprise-organization)
- [国际金融报：字节火山引擎围绕 HappyWan 施压传闻（未证实且遭否认）](https://www.ifnews.com/article/2026/12/10/893170.html)
- [Dataconomy：单一报道称 Anthropic 测试企业对话 Auto 路由器](https://dataconomy.com/2026/12/09/anthropic-tests-auto-router-for-claude-enterprise-chats/)
- [HUMAN Security：11 月全网 Agent 自动化流量环比激增 173%](https://www.humansecurity.com/learn/blog/november-2026-agentic-traffic/)
- [量子位：信通院方升评测 MiniMax M4 成唯一入榜前十国产模型](https://www.qbitai.com/2026/12/516144.html)
- [每日经济新闻：小米推出 700B 循环架构基座模型 MiMiMo](https://www.nbd.com.cn/articles/2026-12-10/4674336.html)

## 采集状态

- 时间窗（Asia/Shanghai）：主窗 `2026-12-09 11:00 +08:00` – `2026-12-10 11:18 +08:00`（辅以 24–72h 观察池与社区运维跟踪）。
- 强制核查记录：Cognition Devin（`cognition.ai/blog`、`devin.ai/blog`、`devin.ai/pricing`、`status.devin.ai` 无新增；`docs.devin.ai/cli/changelog/stable` `v3000.17.16` 及 `docs.devin.ai/release-notes/overview` 12 月 8 日批次有新增）；xAI / Grok（`x.ai/news`、`grok.com/news`、`grok.com/product/build/changelog`、`grok.com/product/api/changelog`、`docs.x.ai/developers/release-notes`、`grok.com/pricing`、`cursor.com/changelog`、`status.cursor.com` 无新增；`grok.com/product/bot/changelog` `1.10.0`、`docs.x.ai/build/agents-window/cloud-agent` 与 `cursor/plugins` 托管 MCP 有新增；`status.x.ai` 返回 HTTP 403 已改查 `status.cursor.com`）。
- 跨专题对齐：已核对同日 `claude.json`、`openai.json`、`open-source.json` 并标注 `详见 Claude/OpenAI/开源专题页`。
- 候选筛选与验证：`candidateCount = 128`，去重与边界收敛后保留 `78` 条；配图 URL 经 `curl -sIL` 验证返回 `HTTP/2 200` 且 `content-type: image/png`。

今日扫描完成，共 78 条动态，重点：Google 全球扩量 Gemini agent 并预览个人/团队 Minis、LangChain 推出 LangSmith Managed Agents Beta、Anthropic Async tools GA、微软 Copilot Studio 上线 MCP apps 与 `msagent` CLI、AWS AgentCore Payments GA，以及字节豆包工作/扣子并轨 TRAE 轻量版与阿里成立企业 AI 事业部。

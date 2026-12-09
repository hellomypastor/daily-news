---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-09T00:00:00+08:00"
updatedAt: "2026-12-09T11:18:40+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "Building Persistent Agents"
featuredUrl: "https://www.langchain.com/blog/building-persistent-agents"
featuredSummary: "LangChain 发布白皮书正式定义“常驻智能体”（列举 xAI Grok Bot、OpenAI Dots 与 Claude Duet），阐明自调度、断点续跑与 LangSmith Managed Agents 提示外治理架构。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-08"
featuredTags: ["LangChain","LangSmith","Persistent Agents","Managed Agents"]
featuredImage: "https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/6b184173a43c8c8efef3baf5_persistent-agents-cover-a-v7.png"
featuredImageAlt: "LangChain 官方《Building Persistent Agents》配图：展示常驻智能体（Persistent Agent）的四大核心支柱——目标导向（Goal-oriented）、始终在线（Always-on）、随时间自我改进（Improves over time）与多人多端协同（Multiplayer and multi-surface）"
featuredImageCaption: "图片来源：LangChain 官方博客《Building Persistent Agents》"
tags:
  - "阿里云"
  - "豆包工作"
  - "观察池"
  - "阶跃星辰"
  - "开源边界"
  - "邻近信号"
  - "潞晨科技"
  - "千问办公"
  - "日期未确认"
  - "腾讯"
  - "未证实传闻"
  - "详见 Claude 专题页"
  - "详见 OpenAI 专题页"
  - "详见开源专题页"
  - "智谱"
  - "中国市场"
  - "字节跳动"
  - "组织调整"
  - "A2A"
  - "AaaS"
  - "Agent"
  - "Agent Gateway"
  - "Agent Infra"
  - "Agent SDK"
  - "Agentar"
  - "Agents SDK"
  - "AI Infra"
  - "Antigravity"
  - "AWS"
  - "Bedrock AgentCore"
  - "Benchmark"
  - "Capture"
  - "Case Study"
  - "Claude Approvals"
  - "Claude Code"
  - "Claude Platform"
  - "Claude Tag"
  - "CLI"
  - "Cloud Agent"
  - "Cloud VM"
  - "Cloudflare"
  - "Code Review"
  - "Codex"
  - "Cognition"
  - "Containers"
  - "Daybreak"
  - "Devin"
  - "Dotmail"
  - "Dots"
  - "Enterprise"
  - "Factory"
  - "GA"
  - "Gemini Enterprise"
  - "GitHub Actions"
  - "Google Cloud"
  - "Grok Bot"
  - "Grok Build"
  - "Hermes Agent"
  - "HiAgent"
  - "Incident"
  - "JetBrains"
  - "Kiro"
  - "LangChain"
  - "LangGraph"
  - "LangSmith"
  - "Managed Agent"
  - "Managed Agents"
  - "MCP"
  - "Microsoft 365"
  - "MiniMax"
  - "Nebius"
  - "OAuth"
  - "OpenAI"
  - "OpenCode"
  - "OpenHands"
  - "OpenRouter"
  - "Persistent Agents"
  - "Pi"
  - "PR Steward"
  - "Qoder"
  - "Qwen Code"
  - "Release"
  - "Sandbox"
  - "Security"
  - "Slack"
  - "Status"
  - "Tailscale"
  - "TypeScript"
  - "WAG"
  - "WorkBuddy"
  - "xAI"
---

# AaaS（Agent-as-a-Service）行业动态日报（2026-12-09）

过去 24 小时（2026-12-08 11:00 至 2026-12-09 11:18 +08:00），AaaS 行业在**常驻型多端智能体（Persistent Agents）、非人身份授权标准与云端沙盒纵深隔离**三条主线全面提速：Anthropic 联合 Okta、OpenAI 等推出 **Workload Authorization Grant（WAG）** 并在 Claude Managed Agents 开启私测，同时全面开放 **Claude Tag in Slack（GA）** 与 **Claude Approvals / PR Steward（beta）**；OpenAI 在 **Codex CLI `0.175.0`** 正式上线脚本化云任务 `codex exec --cloud`，并为 **Dots** 推出独立异步邮箱 **Dotmail** 与 PR 演示视频录制插件 **Capture**；xAI 发布 **Grok Bot `1.9.0`** 强化 Bot 云电脑 Tailscale 网络、Team Bot 协同上限与 Slack/Teams 事件去重退避；Cognition 披露 OpenMBEE 与 NASA JPL 依托并行云端 **Devin** 10 周建成 **OpenSysML**（贡献 **80.8%** 提交）；AWS 推出 **Strands Box on Bedrock AgentCore Runtime** 纵深策略隔离架构，Cloudflare `Agents SDK v0.35.1` 正式在托管运行时内置 **Pi 1.8 与 OpenCode 2.4**，LangChain 正式发表《Building Persistent Agents》白皮书。国内方面，**字节跳动**启动组织调整由 CEO 梁汝波兼任大模型部门负责人、谭待向其汇报，媒体披露**豆包工作** DAU 突破 800 万、企业 ARR 超 20 亿元；腾讯 **WorkBuddy** DAU 破千万、年化收入口径超 5 亿美元并首家接入苹果办公三件套及阶跃微信 A2A 生态；阿里云 **Qoder CLI `1.1.108`** 扩展企业多模态模型与远程控制能力。

## Top items

- **LangChain 发表《Building Persistent Agents》定义“常驻智能体”并发布 Cogent Security 案例**：12 月 8 日 LangChain 联合发布白皮书，首次将 **xAI Grok Bot、OpenAI Dots 与 Claude Duet** 归为职场协同型“常驻智能体（Persistent Agents）”，提出目标导向、事件/自调度始终在线、随记忆演化与多人多端协同四大支柱，并以 LangSmith Managed Agents / Agent Server 承接解耦流式传输、断点续跑与提示外确定性治理；同日披露 **Cogent Security** 依托 LangSmith 观测与 Engine 自修复后台安全上下文集群，周处理逾 5 万条链路、110 万次模型调用与 135 万次工具调用，`langgraph 1.3.0` 亦于今晨同步发布。（[LangChain Persistent Agents 白皮书](https://www.langchain.com/blog/building-persistent-agents) / [Cogent Security 案例](https://www.langchain.com/blog/how-cogent-security-is-building-the-first-ai-native-cyber-defense-factory-with-langsmith) / [LangGraph 1.3.0](https://github.com/langchain-ai/langgraph/releases/tag/1.3.0)）

<figure class="source-image">
  <a href="https://www.langchain.com/blog/building-persistent-agents"><img src="https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/6b184173a43c8c8efef3baf5_persistent-agents-cover-a-v7.png" alt="LangChain 官方《Building Persistent Agents》配图：展示常驻智能体（Persistent Agent）的四大核心支柱——目标导向（Goal-oriented）、始终在线（Always-on）、随时间自我改进（Improves over time）与多人多端协同（Multiplayer and multi-surface）" loading="lazy" /></a>
  <figcaption><a href="https://www.langchain.com/blog/building-persistent-agents">图片来源：LangChain 官方博客《Building Persistent Agents》</a></figcaption>
</figure>

- **Anthropic 发布 WAG 开放授权标准并全量开放 Claude Tag in Slack（GA）**：12 月 8 日 Anthropic 联合 Defakto、Okta、OpenAI、Ping Identity 起草 IETF 草案 **Workload Authorization Grant（WAG）**，在 **Claude Managed Agents** 托管/自托管环境开启私测、**Claude Tag** 开启公测——让托管 Agent 从凭据保险库签发短期 JWT 访问 Datadog、PostHog 等 MCP 服务而无需共享静态密钥（CVS Health 已纳入生产参考架构）。同日 **Claude Tag in Slack** 正式 GA，周活组织已超 2 万家（约 4/5 告警在未 `@` 情况下 1 分钟内响应，Carvana 告警量降 56%），并开放沙盒化频道运行、Org/频道消费限额与 Claude Tag API（beta）；平台亦同步 GA 跨组织 **Centralized Management**。（[WAG 官方公告](https://claude.com/resources/articles/workload-authorization-grant) / [Managed Agents WAG 文档](https://platform.claude.com/docs/en/managed-agents/workload-authorization-grants) / [Claude Tag in Slack GA](https://claude.com/resources/articles/claude-tag-generally-available-in-slack) / [Claude Platform 更新日志](https://platform.claude.com/docs/en/release-notes/overview)，详见 Claude 专题页）
- **xAI 发布 Grok Bot `1.9.0`，强化 Bot 云电脑网络、Team Bot 协同护栏与事件路由可靠性**：12 月 8 日上线的 `Grok Bot 1.9.0` 在消费级购物/航班功能之外交付多项企业 AaaS 核心升级：Bot 云电脑支持个人 Tailscale 网络透传至含 Team Bot 私信在内的非群组会话并开放可信 CA 证书管理；新增 Team Bot 间协作传递机制并硬性限制 **20 条消息上限**防死循环；Slack/Teams 事件触发型 Routine 支持重复投递去重、按名称过滤频道/成员、未发言不刷状态，并在连接器限流或服务端错误时自动等待重试与分页补扫。（[Grok Bot 1.9.0 更新日志](https://grok.com/product/bot/changelog)）
- **Cognition 披露 OpenMBEE 与 NASA JPL 依托并行云端 Devin 10 周建成 OpenSysML**：12 月 8 日联合工程报告显示，原本评估需 15–40 人年的开源 SysML v2 运行时 **OpenSysML**（约 124 万行 Go 代码、14,786 个测试函数、86.9% 行覆盖率）由多名工程师调度并行云端 Devin 会话在 10 周内交付，Devin 在独立云端 VM 上日均跨 30 个分支（峰值 71 个、单日最高 837 次提交与 339 次合并）完成 **13,914 / 17,228 次提交（80.8%）**，并在与 OMG 试点实现差分测试中发现 3 个上游官方 Bug。（[Devin OpenSysML 案例](https://devin.ai/blog/opensysml)）
- **OpenAI 上线 `codex exec --cloud`（Codex CLI `0.175.0`）、Dotmail 与 Capture，Perplexity 披露远程 Codex 集群实践**：12 月 9 日 `09:53 +08:00` 发布的 **Codex CLI `0.175.0`** 正式推出脚本化云任务命令 `codex exec --cloud`（支持恢复云线程与 JSON 流式输出，移除旧 `codex cloud`/`apply`）；12 月 8 日同步上线 **Dotmail**（为 Pro/Business 用户的 Dot 分配 `@dotmail.com` 专属异步邮箱，Enterprise 进入管理预览）与 **Codex Capture** 插件（自动录制 PR 交互视频），Perplexity 案例则披露工程师通过手机与 Slack 触发远程 Codex 实例群自动产出 PR。（[Codex CLI 0.175.0](https://github.com/openai/codex/releases/tag/rust-v0.175.0) / [Dotmail 文档](https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email) / [Codex Capture 文档](https://help.openai.com/en/articles/20001731-capturing-screenshots-and-videos-in-codex) / [Perplexity 案例](https://openai.com/business/customer-stories/perplexity-builds-and-secures-codex/)，详见 OpenAI 专题页）
- **AWS Bedrock AgentCore × Strands Box 纵深隔离上线，Cloudflare Agents SDK 托管运行 Pi 1.8 与 OpenCode 2.4**：AWS 于 12 月 8 日（北京时间 12-09 `03:17`）发布 **Strands Box on AgentCore Runtime**，在“单会话 Firecracker microVM + 内核级 Dogwood 策略引擎 + 外置 AgentCore Gateway 凭据注入 + 无公网 VPC”四层隔离下实现“沙盒零明文密钥”运行；同日 **Cloudflare `Agents SDK v0.35.1`** 正式在 Durable Objects 托管运行时内置 **Pi 1.8** 与 **OpenCode 2.4** 线束，并开放容器快照全生命周期管理与免 SSH 密钥终端连接。（[AWS AgentCore Strands Box](https://aws.amazon.com/blogs/machine-learning/deploy-ai-agents-with-layered-policy-governed-isolation-using-strands-box-on-amazon-bedrock-agentcore-runtime/) / [Cloudflare Agents SDK Pi/OpenCode](https://developers.cloudflare.com/changelog/post/2026-12-08-pi-harness-pi-1-8/)）
- **国内办公与企业 AaaS 披露真实放量与组织收拢：字节跳动 CEO 兼管大模型、豆包工作 ARR 破 20 亿，WorkBuddy 破千万 DAU**：12 月 8 日字节跳动启动组织调整，梁汝波兼任大模型部门负责人，谭待（创造力服务平台）向其汇报；媒体 12 月 9 日披露**豆包工作**上线 3 个月 DAU 破 800 万、企业 ARR 超 20 亿元，腾讯 **WorkBuddy** DAU 破千万、7 日年化收入超 5 亿美元并于 12 月 8 日国内首家通过 MCP 接入苹果办公三件套及阶跃微信 A2A 生态；阿里、字节、腾讯明年上半年在办公 Agent 赛道合计广告预算预计超 10 亿元。（[财联社字节调整](https://www.cls.cn/detail/2556851) / [澎湃 AI 办公商业盘点](https://www.thepaper.cn/newsDetail_forward_34652719) / [亿邦 WorkBuddy 接入苹果三件套](https://www.ebrun.com/ebrungo/zb/728076.shtml)）

## 远程 / 云端 Agent 执行

- **跨平台 Agent 非人身份与委托授权成为核心基础设施**：
  - **Anthropic WAG（Managed Agents 私测 / Claude Tag 公测）**：区别于传统共享 API Key 或个人 OAuth 代理，WAG 为每个托管或自托管 Agent 签发绑定 `agent_id` 与组织 `issuer` 的短期 JWT，经 MCP 授权服务器换取作用域令牌，解决后台工单分拣、监控巡检等团队级无头 Agent 的细粒度审计与单点吊销问题；`anthropics/claude-cookbooks` PR [`#1011`](https://github.com/anthropics/claude-cookbooks/pull/1011) 亦提交了 Managed Agents 与 Agent SDK 的 PR 审查对照示例（[WAG 官方公告](https://claude.com/resources/articles/workload-authorization-grant) / [Managed Agents WAG 文档](https://platform.claude.com/docs/en/managed-agents/workload-authorization-grants)，详见 Claude 专题页）。
  - **Anthropic Claude Approvals（beta）与 PR Steward（beta）及运行时更新**：Anthropic 工程博客披露 23 周内周合并变更增长逾 12 倍（达 38,876 次）下，凭借确定性风险分类器 **Claude Approvals** 与自动解冲突/盯 CI 的 **PR Steward**，到 11 月初实现 96% 合并仅需至多 1 位人工审查（约 1/3 零人工审批）且回滚率降三分之二（[`claude-code-action#2155`](https://github.com/anthropics/claude-code-action/pull/2155) 同步引入 `.claude/approvals.yml`）；其 AaaS 含义在于托管编码 Agent 正从“只管生码”演进为“风险分层门禁 + 自动化合入治理”。同步发布的 `Claude Code v2.1.340` 与 `claude-agent-sdk-typescript v0.3.340` 新增组织锁定推理强度 `lockedEffortLevel`、Gateway 强制加载配置 `managed.require_loaded_settings` 与 IP/UA 审计、Web 端实时输出与文件刷新，以及无头闲置沙盒内存压力自动回收 `CLAUDE_CODE_ENABLE_BG_SHELL_PRESSURE_REAP`。（[Our PRs doubled every 45 days](https://claude.dev/blog/our-prs-doubled-every-45-days/) / [Claude Code v2.1.340](https://github.com/anthropics/claude-code/releases/tag/v2.1.340) / [Agent SDK TS v0.3.340](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.340)，详见 Claude 专题页）
- **异步触发、脚本化云任务与“无密”沙盒执行升级**：
  - **OpenAI Codex `--cloud`、Dotmail、Capture 与 Daybreak 协作**：`Codex CLI 0.175.0` 的 `codex exec --cloud`（见 [ChatGPT & Codex 更新日志](https://learn.chatgpt.com/docs/changelog)）使 CI 与自动化脚本可直接调度/续跑云端线程，AaaS 意义在于补齐非交互场景下本地与云沙盒的编排闭环；[ChatGPT 12 月 8 日更新日志](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) 上线的 **Dotmail** 通过专属域名邮箱接收任务并结合 SPF/DMARC 校验与 Auto-review 实现“免开全盘收件箱授权”的异步邮件触发入口（`openai/codex` [`#66536`](https://github.com/openai/codex/commit/9290ff0e) 正推进 Dot 会话自动化审核卡片）；`Capture` 插件将前端交互改动转化为 PR 视频证据；OpenAI 亦公布使用 Codex 与 **Daybreak** 对微软 Exchange/SharePoint .NET 漏洞 `NemesIIS` 展开二进制分析及可控实验室补丁验证（[Vulnerability Response](https://openai.com/index/vulnerability-response-with-ai/)，详见 OpenAI 专题页）。
  - **AWS Strands Box + Bedrock AgentCore Runtime**：Agent 运行于每个会话独立的 Firecracker microVM 内的开源内核沙盒 `Strands Box`，通过 Dogwood 策略审计文件/命令/HTTP/MCP 行为链，外部请求只携带占位符经出微虚机的 `AgentCore Gateway` 注入 `AgentCore Identity` 真实凭据，配合无公网 `private-vpc` 与 DNS 防火墙，实现“纵使沙盒被突破也拿不到真实 Token”的托管安全模型（[AWS ML 博客](https://aws.amazon.com/blogs/machine-learning/deploy-ai-agents-with-layered-policy-governed-isolation-using-strands-box-on-amazon-bedrock-agentcore-runtime/)）。同日 [CentralSquare 案例](https://aws.amazon.com/blogs/machine-learning/how-centralsquare-builds-and-tests-software-with-ai-driven-development/) 披露政府软件商将 Kiro/Claude Code（经 Bedrock）与 MCP、Playwright 对比测试线束及 CI PR Review Agent 结合，测试编写从 3 周压至 1 天。
  - **Cloudflare 托管容器与无密钥调试**：除 `Agents SDK v0.35.1`（[`agents@0.35.1`](https://github.com/cloudflare/agents/releases/tag/agents%400.35.1)）整合 `Pi 1.8` / `OpenCode 2.4` 与 `agents/models/pi-ai` 外，Cloudflare 于 12 月 8 日新增 [`cf containers snapshots`](https://developers.cloudflare.com/changelog/post/2026-12-08-manage-snapshots/) 快照列举/删除管理与 [`cf containers ssh`](https://developers.cloudflare.com/changelog/post/2026-12-08-shell-without-ssh-keys/)（针对 `durable_object` 调度策略容器免配 SSH 公钥直接进 Shell），配合面向编码 Agent 优化的 [`cf 1.0` GA](https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/)（详见开源专题页），大幅简化持久 Agent 容器生命周期运维。
- **主流托管服务 SLA 追踪**：过去 24 小时 Anthropic 仅发生 1 起 55 分钟的 Claude iOS 内购故障（`2026-12-09 09:17–10:12 +08:00` 已解决，[Claude Status](https://stspg.io/w8qh6bxhn3vr)，详见 Claude 专题页）；OpenAI 发生 1 起 4 分钟的 ChatGPT 会话报错波动（`2026-12-08 15:00–15:04 +08:00` 已解决，[OpenAI Status](https://status.openai.com/incidents/01M9A77Y1ESXC8R0B0SV7Q3M8F)，详见 OpenAI 专题页）；Devin（`status.devin.ai`）与 SpaceXSI/Cursor（`status.cursor.com`）过去 24 小时均无新增运行中断事件。

## 海外厂商

### Cognition Devin（强制检查）

- **12 月 8 日重点案例：OpenMBEE × NASA JPL × Devin 10 周交付 OpenSysML**：经逐一核查 `cognition.ai/blog`、`devin.ai/blog`、`docs.devin.ai/release-notes/overview`（最新仍为 12 月 7 日 IDE 媒体预览与 Review 插件参考文件更新）、`docs.devin.ai/cli/changelog/stable`（最新仍为 12 月 3 日 `v3000.16.16`）、`devin.ai/pricing`（Pro `$20`、Teams `$80`、Max `$200` 无变动）及 `status.devin.ai`（零新故障），以上入口今日均无新增发布，重点新增为 12 月 8 日联合发布的 **OpenSysML** 深度实战报告（[Devin OpenSysML 案例](https://devin.ai/blog/opensysml)）。
- **AaaS 并发工程指标**：该项目以“目标驱动 + 并行云端 VM”模式运行多个 Devin 实例，在 10 周内完成约 124 万行 Go 代码与 4 层验证测试；除 80.8% 提交由 Devin 贡献外，团队通过 `AGENTS.md`、规范条款溯源与 OMG 语料库差分门禁控制并发分支漂移（日均 30 条活跃分支、峰值 71 条），证明重型编译器/系统级仿真运行时可由云端多 Agent 集群压缩周期（从 15–40 人年压缩至 10 周）。

### xAI / Grok（强制检查）

- **12 月 8 日发布 `Grok Bot 1.9.0`（AaaS 核心更新）**：经核查 `x.ai/news`、`grok.com/news`、`grok.com/product/build/changelog`（最新仍为 12 月 5 日 `2.0.13`）、`grok.com/product/api/changelog`、`docs.x.ai/developers/release-notes`、`docs.x.ai/build/agents-window/cloud-agent`、`grok.com/pricing` 与 `cursor.com/changelog`（最新仍为 12 月 7 日 Multiplayer Agents），均无新增更新；`status.x.ai/api/v2/summary.json` 仍返回 HTTP 403，关联接口 `status.cursor.com` 过去 24 小时无新故障。核心新增为 12 月 8 日发布的 **`Grok Bot 1.9.0`**（含 `1.8.0`）（[Grok Bot 更新日志](https://grok.com/product/bot/changelog)）：
  - **持久云端计算机网络与企业合规**：在 Bot 云端电脑中支持个人 Tailscale 网络透传至含 Team Bot 私信在内的非群组会话，并在 `Settings -> Computer` 新增可信 CA 证书添加/移除与离线/屏幕拦截重连恢复。
  - **多 Bot 协同与 Routine 事件总线**：Team Bot 可应其他 Bot 请求向用户现有对话的 Team Bot 回复，且系统强制设定 **20 条对话上限**防止代理互调失控；Slack/Teams 事件触发式 Routine 新增重复投递幂等去重、Slack 人员/频道实名过滤、连接器限流或 5xx 退避重试以及超单次上限的漏项续扫。
  - **连接器与审批控制面**：Connect Apps 清晰标示 `Blocked by team admin` 管控状态并在移除连接时同步中止未完成 OAuth；Auto-review 审批卡显式标出目标网站，非文本文件保存审批改示路径/大小/类型；*注：同版包含的会话内购物车、机票改签规则与天气/地点卡片属消费端助手能力，普通 Grok 模型/API 动向仍归行业页，不计入 AaaS 核心。*
- **`cursor/plugins` 托管 MCP 生态持续扩充**：过去 24 小时合并 3 项更新，含 [`#1183`](https://github.com/cursor/plugins/pull/1183) 新增专为 `grokbot`/`sand` 开放的医疗健康托管 HTTP MCP 插件 **Crimson Health**、[`#1460`](https://github.com/cursor/plugins/pull/1460) 将 **LMTY** 切换至生产服务器 `mcp.lmty.com/mcp`，以及 [`#1472`](https://github.com/cursor/plugins/pull/1472) 调整 X / X-Ads OAuth 权限范围。

### Google Cloud / LangChain / 其余海外厂商

- **Google Cloud Gemini Enterprise（12 月 8 日更新）**：新增 **Google Antigravity** Agent 插件与插件市场的企业管理员开关（控制台及 MDM `admin_settings.json` 中的 `pluginControls` 字段），并一次性为 **Microsoft 365** 数据源新增 **37 项操作**，覆盖 SharePoint/OneDrive Excel 读写、Outlook/To Do 任务规则以及 **Microsoft Teams 会议转录读取与频道回复**；Gemini Notebook 企业版亦开放音频/视频综述风格定制。（[Gemini Enterprise 更新日志](https://docs.cloud.google.com/gemini/enterprise/docs/release-notes)）
- **LangChain / LangSmith（12 月 8–9 日）**：除了《Building Persistent Agents》与 Cogent Security 案例梳理 LangSmith Managed Agents、Agent Server 与 Engine Goals 的生产方法论外，[`langgraph 1.3.0`](https://github.com/langchain-ai/langgraph/releases/tag/1.3.0) 于 `2026-12-09 06:33 +08:00` 正式发布，优化子图与 `v2` 消息流吞吐、取消信号透传并正式停止 Python 3.10 支持（`changelog.langchain.com` 仍维持至 12 月 7 日周报，无更晚条目）。
- **其余海外重点厂商扫描结果（无新增）**：已逐一检查 `github.blog/changelog/`（12 月 8 日仅更新 Dependabot Docker 与 Secret Scanning，Copilot 无新增）、`blog.replit.com`、`lindy.ai/changelog`、`blog.crewai.com` 与 `ampcode.com/news`，过去 24 小时均无新的云端托管 Agent 发布；`factory.com` 推出仅限评测榜单的 `Enterprise Intelligence Index`（归入下文观察池）。

## 中国市场（含字节跳动）

- **字节跳动：CEO 梁汝波兼管大模型并理顺汇报线，豆包工作披露 800 万+ DAU 与 20 亿+ ARR**：
  - **12 月 8 日组织架构调整**：据《科创板日报》等财经媒体获悉，字节跳动推行产品与技术职能化调整，AI 业务线由 CEO **梁汝波兼任大模型部门负责人**，“创造力服务平台”负责人**谭待向梁汝波汇报**，强化大模型研发与云端产品/服务平台协同。（[财联社科创板早报](https://www.cls.cn/detail/2556851)）
  - **豆包工作（Doubao Work）商业化成绩单首次集中披露**：澎湃号“市值榜”与“互联网江湖”12 月 9 日引用字节披露及第三方研究称，豆包工作上线 3 个月 **DAU 突破 800 万**、**企业客户年度经常性收入（ARR）超 20 亿元**；在组织上，飞书产品团队已并入豆包、飞书销售客服并入火山引擎统一售卖 MaaS+SaaS；产品上已上线 21 个专业工作台并开放接入 Kimi、GLM、DeepSeek，且据媒体转引《晚点》信息，字节为豆包工作准备的明年上半年广告预算与阿里的 4 亿元量级相近（字节扣子更名 `TRAE 轻量版` 仍按 12 月 11 日节点推进，今日官方公告无新增变更）。（[澎湃 AI 办公商业盘点](https://www.thepaper.cn/newsDetail_forward_34652719) / [澎湃月活与预算报道](https://www.thepaper.cn/newsDetail_forward_34651784)）
- **腾讯 WorkBuddy：DAU 破千万、7 日年化超 5 亿美元，首接苹果办公三件套与微信 A2A 生态**：
  - **规模与高客单价消耗**：腾讯最新披露 **WorkBuddy DAU 突破 1,000 万**、最近 7 天收入按年化折算**超 5 亿美元**（Q3 收入超 Q2 的 5 倍），已有重度企业/个人用户月均消耗 Token 达 **4 万元**，WorkBuddy 亦成为腾讯云 Q3 收入同比增 35% 的核心驱动之一。（[澎湃 AI 办公商业盘点](https://www.thepaper.cn/newsDetail_forward_34652719)）
  - **12 月 8 日双线生态连接**：WorkBuddy 官宣成为国内首个通过 Apple MCP 接入苹果 **Keynote、Pages、Numbers** 三件套的办公智能体，Mac 端授权后可实时同步改写已打开文稿；同日**阶跃终端 STEPX Neo** 正式支持微信 A2A 协议，腾讯系 **微信、QQ 音乐、微信读书与 WorkBuddy** 均已接入阶跃个人智能体 Amoo。（[亿邦动力](https://www.ebrun.com/ebrungo/zb/728076.shtml) / [每日经济新闻](https://www.nbd.com.cn/articles/2026-12-08/4673196.html)）
- **阿里云 / Qoder：CLI `1.1.108` 强化企业多模态与远控模型，千问办公开放多模型与电商补贴**：
  - **Qoder CLI `1.1.108`（12 月 8 日）**：新增企业账户下发企业配置多模态模型（图生文、文生图、图像编辑）支持，**远程控制模型目录支持 Custom Provider 直连模型**，修复 Subagent 达最大轮次后无法续跑及内置插件 MCP 鉴权失败等问题；`Qoder CloudAgents`、`Agent SDK` 与 `QoderWake` 过去 24 小时均无新增。（[Qoder CLI 更新日志](https://changelog.qoder.com/zh/cli)）
  - **千问办公多模型开放与渠道口径变化**：已上线包含第三方在内的 10 款模型且电商付费用户占比达 20%；QuestMobile 数据显示 10 月纳入“应用插件”口径后千问办公 MAU 报 4,670.9 万、WorkBuddy 报 3,666.5 万、豆包工作报 1,926.3 万，但媒体同时提醒低价促销与插件并表带来的统计口径波动。（[澎湃 AI 办公商业盘点](https://www.thepaper.cn/newsDetail_forward_34652719) / [澎湃月活分析](https://www.thepaper.cn/newsDetail_forward_34651784)）
- **企业与中小企业 AaaS 平台角逐（每日经济新闻 12 月 9 日一线调研）**：报道梳理蚂蚁数科 `Agentar 2.0`、阿里云百炼、腾讯云 ADP、百度智能云千帆与火山引擎 `HiAgent` 正在金融与散点服务业争夺数字员工“底座”（平安银行上半年上线 140 个运营审核智能体、浦发超 440 个 AI 应用、杭州银行月调用超 1,000 万次），同时反映缺自有底座的中小企业依赖现成 AaaS 与行业 Skill 封装降低试错成本。（[每日经济新闻一线调研](https://www.nbd.com.cn/articles/2026-12-09/4673450.html)）
- **百度、智谱、MiniMax、Kimi、DeepSeek**：百度搭子、WPS 灵犀（10 月 MAU 1,201 万）、智谱、MiniMax、Kimi 与 DeepSeek 过去 24 小时均无新的公有云托管 AaaS 产品上线；智谱网络安全红队实战与 MiniMax 安全大模型预告等属模型/能力层信号，归入观察池。

## Coding Agent / Harness 的 AaaS 边界

- **Cloudflare `Agents SDK v0.35.1` 托管运行 Pi 1.8 与 OpenCode 2.4（跨入 AaaS 托管边界）**：开源局部 Harness 正被云厂商直接封装为持久托管服务。Cloudflare 在 Durable Objects 状态持久化运行时中正式支持 `PiHarness`（Pi 1.8）与 `OpenCode 2.4`（要求禁用后者内置 `automations` 避免冲突），由云厂商托管状态迁移、休眠唤醒与容器快照（[Cloudflare Agents SDK 更新](https://developers.cloudflare.com/changelog/post/2026-12-08-pi-harness-pi-1-8/)）。
- **Hermes Agent `v1.0.0`（开源自治但打通 Hermes Cloud 托管纳管与远程控机边界）**：Nous Research 发布的 MIT 开源常驻智能体 `v1.0.0`（[GitHub Release](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0) / [Hermes 官网](https://hermesagent.com)，详见开源专题页）本身属开源可自托管系统，但其新增的 **Hermes Cloud 机器登录即自动发现**、`hermes cloud transfer` 一键迁云，以及云端/远程 Agent 在卡片审批下回连控制本地桌面终端与文件能力，明显跨向云端托管与混合执行边界。
- **OpenCode `v2.4.6`（`2026-12-08 14:21 +08:00`）**：在正式版落地企业策略 `experimental.server.pair`（允许管理员全面封禁配对链接、非回环 HTTP 请求与远程隧道启动，仅保留本地访问），体现企业 IT 对本地编码 Harness 外网远控边界的收紧（[OpenCode v2.4.6](https://github.com/anomalyco/opencode/releases/tag/v2.4.6)，详见开源专题页）。
- **`Qwen Code v0.29.7` 与 `OpenHands v1.51.0`**：`Qwen Code v0.29.7`（`2026-12-09 00:49 +08:00`）重点加固开源自托管 `Managed Agent /acp` 标准化 JSON-RPC 错误封装、>60 KiB Hosted Hook 分块与通过 SSH 操控远程 Docker Daemon 隔离 GitHub 凭据，控制面仍由用户自建而非阿里云公有云 AaaS（[Qwen Code v0.29.7](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.7)，详见开源专题页）；`OpenHands v1.51.0` 支持对话一键转项目并修复服务端持久化，仍属开源自托管/可部署底座（[OpenHands v1.51.0](https://github.com/OpenHands/OpenHands/releases/tag/v1.51.0)，详见开源专题页）。
- **重点关注开源线束零云端托管新增确认**：已逐一核查 GitHub Releases、Commits 与官网——**Cline**（正式版仍为 `v4.1.28`，`cline.bot/cloud` 无新变更，24h 主干仅合并压缩工具结果保留与非信任目录提醒等本地修复）、**Pi**（`earendil-works/pi` 正式版仍为 `v1.8.0`，24h 仅更新 `p4` 桌面打包与 vault）、**DeepSeek Harness / DSH**（`dsh-v0.2.3-alpha.4`，自 12 月 5 日后零提交、`dsh.works` 无新增），以及 **Aider**（`v0.86.0`）、**Continue**（`v2.1.0-vscode` 只读）、**Roo Code**（`v3.54.0` 已归档）、**Kilo Code**（`v7.8.44`），过去 24 小时均无第一方云端托管或 AaaS 新发布。

## AaaS vs MaaS / PaaS

- **AaaS 落入项**：`Anthropic WAG`（托管/自托管 Agent 短期 JWT 身份与凭据保险库）、`Claude Tag in Slack GA`（沙盒化托管频道协同与额度计费）、`Claude Approvals / PR Steward`（PR 合入控制面）、`OpenAI Codex CLI 0.175.0 --cloud` 与 `Dotmail`（异步云执行与专属邮件端点）、`Grok Bot 1.9.0`（云端电脑 Tailscale、多 Bot 20 条传递护栏与事件驱动退避）、`Devin OpenSysML`（并行云端 VM 集群工程交付）、`AWS Strands Box on AgentCore Runtime`、`Google Gemini Enterprise`（Antigravity 插件治理与 M365 动作）、`Cloudflare Agents SDK v0.35.1`（托管 Pi/OpenCode 运行时），以及国内 `豆包工作`、`WorkBuddy`、`千问办公` 与 `Qoder CLI 1.1.108` 远控链路。
- **MaaS / 模型评测边界**：Google `Gemini Enterprise Agent Platform` 12 月 8 日上线的 `Meta Muse Ember 1.1`、`Gemini Robotics ER 2` 与 `Nano Banana 3` 仅属模型接入；`OpenRouter State of AI` 与 `Factory Enterprise Intelligence Index` 属流量与模型/Harness 横评；智谱网络安全测试与 MiniMax 安全模型预告属模型能力范畴。
- **PaaS / 云基建与自托管编排边界**：`AlloyDB Private Service Connect`、`Cloudflare AI Security for Apps` WAF 注入检测、`潞晨科技` 国产算力 Token 工厂融资、开源微虚机编排器 `Koto` 及自建 `Qwen Code / Hermes` 本地部署方案，归入 PaaS 或生态观察池。

## 日期未确认

- **Anthropic Microsoft 365 连接器写操作上限取消计划**：Help Center 文档标注预计于“2026 年 12 月 9 日或之后”取消 11 个 M365 写工具单次对话确认上限并放宽企业策略（HIPAA 豁免），尚未见正式上线公告（[Claude Help Center M365 指南](https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector)，详见 Claude 专题页）。
- **JetBrains AI Assistant 新构建 `263.8311.213` / `263.8311.220`**：12 月 8 日上传插件市场 API，但未附带变更说明，无法确认是否涉及云端 Codex 或 Agent 托管能力（[JetBrains Marketplace API](https://plugins.jetbrains.com/api/plugins/22282/updates)，详见 OpenAI 专题页）。

## 未证实传闻

- **[高管口头规划/未正式上线] OpenAI 拟推出硬件固件“二进制扫描服务”**：OpenAI 总裁 Greg Brockman 于 12 月 8 日 Fortune Brainstorm AI 现场演示用 `GPT-6.2 Cyber` 逆向剖析路由器固件并修补漏洞，称正与 Dell、Cisco、NVIDIA 等合作方试运行并计划推出商用二进制扫描服务，但官方尚无文档、上线日期或定价方案（[Fortune 报道](https://fortune.com/2026/12/08/openai-is-launching-a-binary-scanning-service-to-help-businesses-find-hidden-security-flaws-in-hardware-devices/)，详见 OpenAI 专题页）。
- **[单源社区帖子] 特斯拉车机接入 Grok Bot 语音交互与短信发送**：仅见 X 账号 `@wholemars` 于 12 月 8 日发帖（来源数：1 处，经第三方文章转引）称车主可在特斯拉车内与 Grok Bot 对话并发送短信，尚无 xAI / SpaceXSI 或特斯拉官方确认（[CellCog 综述提及](https://cellcog.ai/blog/langchain-persistent-agents/)）。

## 邻近信号观察池

### 24–72h 观察池（重要但略早于主窗口）

- **Google Cloud `Application Load Balancer as an Agent Gateway`（Preview，12-07）**：在 `us-central1` 与 `europe-west1` 开放区域外部/内部 ALB 作为 Agent Gateway，统一对 Cloud Run 与 Agent Runtime 上的 Agent 及 MCP 流量执行鉴权、凭据治理、安全护栏与可观测性（[Gemini Enterprise Agent Platform 日志](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes)）。
- **AWS Bedrock AgentCore Gateway 统一多服务认证架构（12-08 00:54 +08:00）**：详述以单一 MCP 端点融合 3LO（GitHub App）、2LO（Cognito 机器客户端）与 IAM 签名，避免 Agent 容器接触下游长期密钥（[AWS AgentCore Gateway 指南](https://aws.amazon.com/blogs/machine-learning/unify-multi-service-authentication-for-ai-agents-with-agentcore-gateway/)）。

### MaaS / PaaS / 评测 / 基建与行业采用信号

- **OpenRouter《State of AI 2026》（12-08）**：基于 3.13 千万亿 Token 样本显示 Agent 请求占比已达 79%，开源权重模型占 78% Token 且 91% 输入走缓存，解释了各家 AaaS 平台普遍接入多模型路由并压榨缓存命中的经济动因（[State of AI 2026](https://openrouter.ai/state-of-ai/2026)，详见开源专题页）。
- **Factory《Enterprise Intelligence Index v1.0》（12-08）**：在 Factory 统一线束下横评 10 款模型在 61 项企业编码/DevOps/Skill 任务上的表现，`GPT-6.2 Astra` 以 52.5% 居首，`Gemini 4 Neon`（50.3%）、`Opus 5.5`（49.7%）与 `Kimi K3.1 Pro`（45.9%）紧随其后（[Factory Index](https://factory.com/enterprise-intelligence-index)）。
- **Revolut 依托 Agent 集群月处理 200 万次反洗钱审核（仅保留 1 位人类复核）**：Nebius CMO 在 Fortune Brainstorm AI 披露 Revolut 将反洗钱人工触点从 6 步降至“Agent 团队 + 1 名人类在环”，欺诈预测准确率提升逾 21%，并采用“先用闭源前沿模型验证、再在 Nebius 上以 1/3 成本后训练开源模型规模化”的部署路线（[Fortune Revolut 报道](https://fortune.com/2026/12/08/nebius-cmo-lindsey-irvine-revolut-ai-agents-money-laundering-one-human-in-the-loop/)）。
- **Cloudflare `AI Security for Apps` 升级 WAF 提示注入检测（12-08）**：更新边缘应用安全模型以提升 `cf.llm.prompt.injection_score` 检出精度（[Cloudflare WAF 更新](https://developers.cloudflare.com/changelog/post/2026-12-08-ai-security-for-apps-prompt-injection-detection/)）。
- **开源自建微虚机隔离编排器 `Koto`（12-08）**：Go/gRPC 编写的 Firecracker microVM Agent 编排器，通过宿主机代理保管密钥防止隔离沙盒泄密，与 AWS Strands Box 设计思路呼应（[Koto 官网](https://kotovm.com/)，详见开源专题页）。
- **国内大模型安全场景与算力基建动态**：《科创板日报》披露智谱已在红队测试中借助安全 Harness 发现 2,404 个漏洞并推进 `GLM-5.3` 国产芯片推理，MiniMax 亦预告将发国内最大参数网络安全模型（[财联社智谱/MiniMax 报道](https://www.cls.cn/detail/2556721)）；另 AI 基建厂商**潞晨科技**于 12 月 8 日完成新一轮融资、投后估值达 71 亿元，聚焦基于国产芯片的“模型工厂 + Token 工厂”（[投资界融资报道](https://news.pedaily.cn/202612/572973.shtml)）。

## 趋势

1. **“无密沙盒 + 独立 Agent 身份”成为企业级 AaaS 刚性分水岭**：无论是 Anthropic 牵头制定 WAG 短期 JWT 委派标准、AWS 用 Strands Box + AgentCore Gateway 将真实 Token 移出 microVM，还是 OpenAI Dotmail 用专属地址隔离个人收件箱、Cloudflare 取消容器 SSH 公钥直连，平台都在系统性消灭“把人类长期密钥塞进 Agent 环境”的隐患。
2. **AaaS 竞争重心从“单次生成”转向“常驻在线 + 风险分层自动审批”**：LangChain 将 Grok Bot、OpenAI Dots 与 Claude Duet 统一定义为 Persistent Agents，配合 Grok Bot 1.9.0 的 20 轮协作熔断、Anthropic 的 `Claude Approvals / PR Steward` 以及 Google 对 M365/Teams 与插件市场的细粒度管理，显示企业正在为“7×24 小时无人值守异步工作流”补齐可管、可控、可退避的工程控制面。
3. **国内办公 AaaS 跨入千万 DAU 与多模型路由“组织深水区”**：字节豆包工作与腾讯 WorkBuddy 率先交出 800 万/1,000 万 DAU 与数十亿人民币/数亿美元 ARR 成绩单，但各家同步开放第三方模型并投入数亿级买量后，真正的护城河正向“苹果 iWork / 微信 A2A 等跨生态权限打通”以及“企业组织流程重构与行业 Skill 封装”转移。

## 来源链接

- [Building Persistent Agents | LangChain](https://www.langchain.com/blog/building-persistent-agents)
- [How Cogent Security Is Building the First AI-Native Cyber Defense Factory with LangSmith | LangChain](https://www.langchain.com/blog/how-cogent-security-is-building-the-first-ai-native-cyber-defense-factory-with-langsmith)
- [LangGraph 1.3.0 Release | GitHub](https://github.com/langchain-ai/langgraph/releases/tag/1.3.0)
- [Workload Authorization Grant: an open standard for secure agent access | Claude](https://claude.com/resources/articles/workload-authorization-grant)
- [Workload authorization grants (beta) | Claude Platform Docs](https://platform.claude.com/docs/en/managed-agents/workload-authorization-grants)
- [Claude Tag is now generally available in Slack | Claude](https://claude.com/resources/articles/claude-tag-generally-available-in-slack)
- [Claude Developer Platform Release Notes (Dec 8, 2026)](https://platform.claude.com/docs/en/release-notes/overview)
- [Our PRs doubled every 45 days. Here's how code review kept up. | claude.dev](https://claude.dev/blog/our-prs-doubled-every-45-days/)
- [Claude Code v2.1.340 Release | GitHub](https://github.com/anthropics/claude-code/releases/tag/v2.1.340)
- [claude-agent-sdk-typescript v0.3.340 Release | GitHub](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.340)
- [anthropics/claude-cookbooks PR #1011: Agent SDK & Managed Agents PR review cookbooks](https://github.com/anthropics/claude-cookbooks/pull/1011)
- [anthropics/claude-code-action PR #2155: Add an approvals policy](https://github.com/anthropics/claude-code-action/pull/2155)
- [Claude Status: Claude iOS app purchases failing (Resolved)](https://stspg.io/w8qh6bxhn3vr)
- [Grok Bot 1.9.0 Changelog | Grok](https://grok.com/product/bot/changelog)
- [cursor/plugins PR #1183: Crimson Health hosted MCP plugin](https://github.com/cursor/plugins/pull/1183)
- [cursor/plugins PR #1460: point LMTY at production server](https://github.com/cursor/plugins/pull/1460)
- [cursor/plugins PR #1472: x, x-ads media scope update](https://github.com/cursor/plugins/pull/1472)
- [Systems engineering at a new pace with OpenMBEE, NASA JPL & Devin | Devin](https://devin.ai/blog/opensysml)
- [OpenAI Codex CLI 0.175.0 (rust-v0.175.0) | GitHub](https://github.com/openai/codex/releases/tag/rust-v0.175.0)
- [ChatGPT & Codex Changelog | OpenAI](https://learn.chatgpt.com/docs/changelog)
- [ChatGPT Release Notes (Dec 8, 2026) | OpenAI Help Center](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [Set up and use your dot's email | OpenAI Help Center](https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email)
- [Capturing screenshots and videos in Codex | OpenAI Help Center](https://help.openai.com/en/articles/20001731-capturing-screenshots-and-videos-in-codex)
- [Perplexity builds and secures AI search with Codex and Daybreak | OpenAI](https://openai.com/business/customer-stories/perplexity-builds-and-secures-codex/)
- [Scaling a coordinated response to critical vulnerabilities | OpenAI](https://openai.com/index/vulnerability-response-with-ai/)
- [openai/codex commit 9290ff0e: Show automation review cards in Dot conversations](https://github.com/openai/codex/commit/9290ff0e)
- [OpenAI Status: Elevated errors with ChatGPT conversations (Resolved)](https://status.openai.com/incidents/01M9A77Y1ESXC8R0B0SV7Q3M8F)
- [Deploy AI agents with layered, policy-governed isolation using Strands Box on Amazon Bedrock AgentCore runtime | AWS](https://aws.amazon.com/blogs/machine-learning/deploy-ai-agents-with-layered-policy-governed-isolation-using-strands-box-on-amazon-bedrock-agentcore-runtime/)
- [How CentralSquare builds and tests software with AI-driven development | AWS](https://aws.amazon.com/blogs/machine-learning/how-centralsquare-builds-and-tests-software-with-ai-driven-development/)
- [Gemini Enterprise Release Notes (Dec 8, 2026) | Google Cloud](https://docs.cloud.google.com/gemini/enterprise/docs/release-notes)
- [Agents SDK now supports Pi 1.8 and OpenCode 2.4 | Cloudflare Changelog](https://developers.cloudflare.com/changelog/post/2026-12-08-pi-harness-pi-1-8/)
- [cloudflare/agents@0.35.1 Release | GitHub](https://github.com/cloudflare/agents/releases/tag/agents%400.35.1)
- [List, get, and delete Container snapshots | Cloudflare Changelog](https://developers.cloudflare.com/changelog/post/2026-12-08-manage-snapshots/)
- [Open a shell in a container from the Cloudflare CLI or Wrangler without SSH keys | Cloudflare Changelog](https://developers.cloudflare.com/changelog/post/2026-12-08-shell-without-ssh-keys/)
- [Cloudflare CLI (cf) 1.0 is now generally available | Cloudflare Changelog](https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/)
- [字节跳动组织调整：梁汝波兼任大模型部门负责人（科创板日报/财联社）](https://www.cls.cn/detail/2556851)
- [AI办公，不再只拼大模型（澎湃新闻·澎湃号）](https://www.thepaper.cn/newsDetail_forward_34652719)
- [月活在“注水”：WorkBuddy、千问办公们何时进入下一个Level？（澎湃新闻·澎湃号）](https://www.thepaper.cn/newsDetail_forward_34651784)
- [WorkBuddy 官宣接入苹果办公三件套（亿邦动力）](https://www.ebrun.com/ebrungo/zb/728076.shtml)
- [阶跃终端 STEPX Neo 正式支持微信 A2A 能力并接入 WorkBuddy（每日经济新闻）](https://www.nbd.com.cn/articles/2026-12-08/4673196.html)
- [Qoder CLI 1.1.108 更新日志](https://changelog.qoder.com/zh/cli)
- [一线调研｜金融业用AI智能体跑通了，缺“底座”的中小企业还在等工具（每日经济新闻）](https://www.nbd.com.cn/articles/2026-12-09/4673450.html)
- [Hermes Agent v1.0.0 — The Olympus Release | GitHub](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0)
- [Hermes AI Agent Official Site](https://hermesagent.com)
- [OpenCode v2.4.6 Release | GitHub](https://github.com/anomalyco/opencode/releases/tag/v2.4.6)
- [Qwen Code v0.29.7 Release | GitHub](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.7)
- [OpenHands v1.51.0 Release | GitHub](https://github.com/OpenHands/OpenHands/releases/tag/v1.51.0)
- [Koto: self-hosted Firecracker microVM agent orchestrator](https://kotovm.com/)
- [Set up the Microsoft 365 connector | Claude Help Center](https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector)
- [JetBrains AI Assistant Plugin Updates API](https://plugins.jetbrains.com/api/plugins/22282/updates)
- [OpenAI is launching a 'binary scanning service' | Fortune](https://fortune.com/2026/12/08/openai-is-launching-a-binary-scanning-service-to-help-businesses-find-hidden-security-flaws-in-hardware-devices/)
- [LangChain Names Grok Bot and Dots Persistent Agents | CellCog](https://cellcog.ai/blog/langchain-persistent-agents/)
- [Gemini Enterprise Agent Platform Release Notes | Google Cloud](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes)
- [Unify multi-service authentication for AI agents with AgentCore Gateway | AWS](https://aws.amazon.com/blogs/machine-learning/unify-multi-service-authentication-for-ai-agents-with-agentcore-gateway/)
- [Updated prompt injection detection for AI Security for Apps | Cloudflare Changelog](https://developers.cloudflare.com/changelog/post/2026-12-08-ai-security-for-apps-prompt-injection-detection/)
- [State of AI, 2026 | OpenRouter](https://openrouter.ai/state-of-ai/2026)
- [Factory Enterprise Intelligence Index v1.0](https://factory.com/enterprise-intelligence-index)
- [Nebius CMO: Revolut's AI agents handle 2M AML tasks/month with one human | Fortune](https://fortune.com/2026/12/08/nebius-cmo-lindsey-irvine-revolut-ai-agents-money-laundering-one-human-in-the-loop/)
- [智谱网络安全场景布局与国产芯片适配（科创板日报/财联社）](https://www.cls.cn/detail/2556721)
- [投资界24h：潞晨科技完成新一轮融资与字节组织调整（投资界）](https://news.pedaily.cn/202612/572973.shtml)

## 采集状态

- 扫描时间与窗口：Asia/Shanghai `2026-12-09 11:18 +08:00`；主窗口 `2026-12-08 11:00`–`2026-12-09 11:18 +08:00`，观察窗 `2026-12-06 11:00`–`2026-12-08 11:00 +08:00`。
- 强制与全面核查：已显式核查 Cognition Devin 全系官方入口（新增 OpenMBEE / NASA JPL 10 周建成 OpenSysML 并行云端 VM 案例；其余 CLI/Release Notes/定价/状态无新增）与 xAI / Grok 全系官方入口（新增 `Grok Bot 1.9.0` 及 `cursor/plugins` 3 笔托管 MCP 更新；Grok Build / API changelog 与关联状态无新增）。已完成海外与国内云端 Agent、非人身份授权及 Coding Agent / Harness 托管边界（Cline/Pi/DSH 均无云端托管新增）核查，并与同日 `claude.json`、`openai.json`、`open-source.json` 交叉对账标注 `详见专题页`；严格遵循跨日不重复昨日背景来源原则。
- 抓取与退避：`checkedSources` 共 120 项；`status.x.ai/api/v2/summary.json` 返回 HTTP 403 已改查 `status.cursor.com` 状态接口；`docs.cloud.google.com`、`docs.x.ai/build/agents-window/cloud-agent`、`docs.coze.cn`、`kotovm.com`、部分 `nbd.com.cn` 与 `fortune.com` 受内置浏览限制，均已通过 IPv4 `curl`/Python 直接抓取正文核验；`fleet-changelog` 经 `docs.langchain.com/llms.txt` 交叉确认无新增。
- 筛选统计：原始候选 `candidateCount = 72`，经 AaaS 定义边界甄别与页面内去重后保留 60 条来源，未触发 0 来源二次补搜（`secondPass = false`）。

今日扫描完成，共 60 条动态，重点：Anthropic 推出 WAG 标准并开放 Claude Tag in Slack（GA），xAI 发布 Grok Bot 1.9.0，Devin 公布 NASA JPL/OpenMBEE 并行云端交付 OpenSysML，OpenAI 上线 `codex exec --cloud` 与 Dotmail，AWS/Cloudflare 加码无密沙盒与托管 Harness，字节跳动由梁汝波兼管大模型并披露豆包工作 ARR 超 20 亿元。

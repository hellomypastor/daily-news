---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-06T00:00:00+08:00"
updatedAt: "2026-12-06T11:18:16+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "Reuse memory and history across sessions | OpenAI API"
featuredUrl: "https://developers.openai.com/api/docs/guides/agents-api/sessions/memory-and-history"
featuredSummary: "OpenAI Agents API 正式支持跨会话 memory_stores（带版本并发控制笔记）与 history_stores（跨会话对话检索），补齐托管 Agent 的持久状态控制面。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-05"
featuredTags: ["OpenAI","Agents API","Memory","AaaS","详见 OpenAI 专题页"]
featuredImage: "https://developers.openai.com/og/api/docs/guides/agents-api/sessions/memory-and-history.png"
featuredImageAlt: "OpenAI Developers 官方文档“跨会话复用记忆与历史（Reuse memory and history across sessions）”配图"
featuredImageCaption: "图片来源：OpenAI Developers 官方文档"
tags:
  - "阿里千问办公"
  - "百度搭子"
  - "豆包工作"
  - "观察池"
  - "开源边界"
  - "邻近信号"
  - "日期未确认"
  - "社区自报"
  - "腾讯 WorkBuddy"
  - "详见 Claude 专题页"
  - "详见 OpenAI 专题页"
  - "详见开源专题页"
  - "详见行业专题页"
  - "运行可靠性"
  - "字节跳动"
  - "AaaS"
  - "Agent"
  - "Agents API"
  - "AI Gateway"
  - "AI同事"
  - "Amp"
  - "Background Agent"
  - "BYO-AKS"
  - "China AaaS"
  - "Claude"
  - "Claude Cowork"
  - "Cloud Agent"
  - "Cloud Setup"
  - "Cloudflare"
  - "Codex Cloud"
  - "Cognition"
  - "Copilot Cloud Agent"
  - "Coze"
  - "DeepSeek Harness"
  - "Devin"
  - "DLP"
  - "Enterprise"
  - "Enterprise Security"
  - "Foundry"
  - "GitHub"
  - "GitHub Actions"
  - "Grok"
  - "Grok Bot"
  - "Grok Build"
  - "Hosted Agents"
  - "Incident"
  - "Kimi Hosted Agents"
  - "Managed Agent"
  - "Managed Agents"
  - "Memory"
  - "Metrics"
  - "Microsoft"
  - "Moonshot"
  - "OpenAI"
  - "OpenCode"
  - "PaaS"
  - "Pricing"
  - "Remote Execution"
  - "Routines"
  - "Security Agent"
  - "Session State"
  - "Terraform"
  - "TRAE"
  - "Web Use"
  - "xAI"
---

## 今日概览

采集窗口：**2026-12-05 11:08 至 2026-12-06 11:08（Asia/Shanghai）**，近 72 小时观察窗口：**2026-12-03 11:08 至 2026-12-05 11:08（Asia/Shanghai）**。过去 24 小时 AaaS 核心主轴聚焦于**托管持久化状态**与**云端执行可靠性**：OpenAI 为托管运行的 Agents API 正式推出跨会话 `memory_stores` 与 `history_stores`（[OpenAI 社区公告](https://community.openai.com/t/agents-api-update-memory-and-history-across-sessions/1425641)），并在今天凌晨 03:20（上海时间）收口了一起 Agents API 重大报错事件，同时仍对 Codex Cloud 任务启动与恢复报错保持监控；Anthropic 发布 CI 远程执行器 `claude-code-action` v1.0.296，企业安全与用量边界则出现 Jazz Security 对 12 月 4 日 Enterprise Inference hooks 文件检查排除项的拆解及 Reddit 用户关于 Cowork 单日约 $197 额外用量的成本讨论；中国市场方面，字节跳动官方宣布「扣子（Coze）」将于 12 月 11 日正式升级并入 **TRAE 轻量版**，并与企业端开放的豆包工作「AI 同事」共同强化托管 Agent 的账户与计费底座。

## Top items

**焦点：OpenAI Agents API 新增跨会话 `memory_stores` 与 `history_stores`。** OpenAI 在 [Reuse memory and history across sessions](https://developers.openai.com/api/docs/guides/agents-api/sessions/memory-and-history) 官方指南及 [Developer Community 公告](https://community.openai.com/t/agents-api-update-memory-and-history-across-sessions/1425641)（2026-12-05 20:05 +08:00）中，为 Agents API 引入独立管理的记忆存储（`POST /v1/agents/memory_stores`，支持按路径与 `expected_revision` 并发控制读写笔记）和会话历史存储（`POST /v1/agents/history_stores`，支持跨会话检索历史消息与工具调用上下文）。这让托管在 OpenAI 基础设施上的 Agent 不再受限于单次或无状态沙箱生命周期，是本轮最具代表性的 AaaS 平台能力推进（**详见 OpenAI 专题页**）。

<figure class="source-image">
  <a href="https://developers.openai.com/api/docs/guides/agents-api/sessions/memory-and-history"><img src="https://developers.openai.com/og/api/docs/guides/agents-api/sessions/memory-and-history.png" alt="OpenAI Developers 官方文档“跨会话复用记忆与历史（Reuse memory and history across sessions）”配图" loading="lazy" /></a>
  <figcaption><a href="https://developers.openai.com/api/docs/guides/agents-api/sessions/memory-and-history">图片来源：OpenAI Developers 官方文档</a></figcaption>
</figure>

| 平台 | 窗口与状态 | 核心动态 | AaaS 意义 |
|---|---|---|---|
| OpenAI Agents API | **24h 官方文档与公告** | 上线跨会话 `memory_stores` 与 `history_stores`，支持 Agent 默认绑定或单会话覆盖（[社区公告](https://community.openai.com/t/agents-api-update-memory-and-history-across-sessions/1425641)） | 将长期记忆与跨会话检索下沉为托管运行时一等原语，降低自建持久状态层成本，**详见 OpenAI 专题页**。 |
| OpenAI Status | **24h 故障收口 + 持续监控** | [OpenAI Status](https://status.openai.com) 于 12 月 6 日 03:20 +08:00 解决 `Elevated error rates in the Agents API`（Major），并对 `Intermittent errors starting and resuming Codex Cloud tasks` 保持监控 | 直接反映托管 Agent 控制面与云端任务启停/恢复链路的生产稳定性压力，**详见 OpenAI 专题页**。 |
| Anthropic CI Agent | **24h 官方发布** | [`claude-code-action` v1.0.296](https://github.com/anthropics/claude-code-action/releases/tag/v1.0.296) 于 12 月 6 日 07:25 +08:00 发布，修复安全依赖、`.gitattributes` 恢复与 Mix 主目录工具访问隔离 | 强化 GitHub Actions 远程异步 Coding Agent 的沙箱与文件访问边界，**详见 Claude 专题页**。 |
| 字节跳动 Coze / TRAE | **24h 社区置顶 + 12/4 官方公告** | [TRAE 官方中文社区](https://forum.trae.cn/t/topic/609174)（12 月 5 日）与[扣子官方公告](https://docs.coze.cn/coze-brand-upgrade-for-personal)（12 月 4 日）宣布扣子将于 12 月 11 日升级为 **TRAE 轻量版**，合并账号与双端积分/权益 | 字节将云端智能体/Vibe Coding 平台并入 AI 开发主品牌，统一订阅与积分池，不影响已部署 API。 |
| Anthropic Cowork 口碑 | **24h 社区自报（观察）** | [r/ClaudeAI 成本审计帖](https://www.reddit.com/r/ClaudeAI/comments/1ydwmf2/claude_cowork_200day_in_extra_usage_how_would_you/) 报告 Cowork 多业务定时自动化耗尽周额度后单日追加消费约 $197（自测 62.6% 为常驻规则与连接器开销） | 单个用户样本不可外推整体账单，但暴露定时型托管 Agent 重复加载长上下文的计费痛点，**详见 Claude 专题页**。 |

## 远程 / 云端 Agent 执行

- **OpenAI Agents API 与 Codex Cloud（24h 主窗口）**：除上述跨会话 `memory_stores` / `history_stores` 外，[OpenAI Status](https://status.openai.com) 显示 Agents API 的高报错重大事件从 12 月 5 日 06:46 持续至 12 月 6 日 03:20（上海时间）才恢复；与此同时，`Intermittent errors starting and resuming Codex Cloud tasks` 仍处于 `monitoring` 横幅状态（自 12 月 5 日 03:10 开启）。`openai/codex` 同期推进至 `0.176.0-alpha.23`（与 `alpha.21`、`alpha.22` 均为仅带版本号的预发布标签，无云端功能变更说明），Python SDK 亦发布 `3.64.0`/`3.65.0`、Node SDK 发布 `7.70.0`/`7.71.0`，以上更新背景均**详见 OpenAI 专题页**。
- **Anthropic 远程 CI 与安全边界（24h + 72h 观察）**：[`claude-code-action` v1.0.296](https://github.com/anthropics/claude-code-action/releases/tag/v1.0.296)（12 月 6 日 07:25 +08:00）针对 GitHub CI 远端执行修复了三项工程与隔离问题（升级含安全通告依赖、以基线分支恢复 `.gitattributes`、阻止文件工具触及 Mix 主目录）；而 `claude-plugins-official` PR #7279 为推荐器补充 Atlassian MCP（Jira/Confluence/Bitbucket Cloud），偏向本地/插件配置分发（**详见 Claude 专题页**）。此外，[Claude Platform Release Notes](https://platform.claude.com/docs/en/release-notes/overview) 显示 12 月 3 日推出 **Terraform Provider（`anthropics/anthropic` beta）**，可将 **Claude Managed Agents** 的 agent、environment、vault、skill 及 **Amazon Bedrock 上的 Managed Agents / memory stores / memories** 纳入 IaC 编排；12 月 4 日上线 Claude Enterprise Inference hooks 文件检查 beta，但 [Jazz Security 的 12 月 5 日实测分析](https://jazz.security/dlp-explained/dlp-basics/claude-enterprise-file-checks-confidential-uploads/)指出该检查目前**明确排除 Claude Code、Cowork、cloud sessions、新版 projects、Files API 与 connector 拉取**，凸显云端托管会话在企业 DLP 合规上的治理落差（**详见 Claude 专题页**）。
- **Sourcegraph / Amp Orbs 远程浏览器执行（24–72h 观察）**：[Amp：Web Use in Orbs](https://ampcode.com/news/web-use-in-orbs)（12 月 3 日）为 Amp 的云端运行容器 Orbs 增加 Web Use 能力，支持通过用户住宅或办公网络路由绕开云 IP 拦截、跨 Orb 会话复用 Chrome 登录 Profile、多人协作接管浏览器及 macOS Passkey 登录；配合其前一日推出的 Threads HTTP API，云端异步 Agent 正从纯代码仓库扩展到真实 Web 业务执行。

## 海外厂商

### Cognition Devin（强制检查）

已逐项核查 Cognition 官方博客（`cognition.ai/blog`、`devin.ai/blog`）、Devin Docs 发布说明（`docs.devin.ai/release-notes/overview`、`2026`）、Devin CLI / Desktop / API changelogs 及定价与企业页面（`devin.ai/pricing`）：

- **24 小时主窗口**：12 月 5 日至 6 日未发现新的官方公告或变更日志条目。
- **24–72 小时观察（12 月 3–4 日官方更新）**：
  - **企业管控与集成（[Devin Docs Recent Updates](https://docs.devin.ai/release-notes/overview)，12 月 4 日）**：新增企业级插件按组织精准分发（支持全组织、仅选定组织或排除特定组织下发 skills、hooks、rules、agents 与插件 MCP）；新增 **Linear 评论回复自动路由并唤醒续跑 Devin 会话**（私有会话除外）；OAuth MCP 返回 HTTP 401 时自动引导重新授权登录；Azure DevOps PR 实现内联评审线程回复对齐；自动化目录新增 **PR 审查**与 **Linear/Jira 标签转 PR** 模板。
  - **云端环境迁移与跨工具导入（[Devin CLI Stable Changelog](https://docs.devin.ai/cli/changelog/stable) `v3000.16.16`，12 月 3 日）**：`devin cloud setup` 新增支持导入已启用的 **Grok Build** 插件，并在多个编码 Agent 使用同名 MCP 服务器时保留双方配置，同时标记被组织策略禁用的插件与 MCP。
- **并发与定价**：`devin.ai/pricing` 维持 Free（$0）、Pro（$20/月，含 Devin Cloud 与最高 150 并发上限）、Max（$200/月，含 Devin Bots）、Teams（$80/月，共享按需额度、最多 100 成员、每人最高 150 并发）与 Enterprise 方案，本轮无新增调价。Cognition 12 月 3 日 $78B 估值融资公告已于前一日记录，此处不跨日重复。

### xAI / Grok（强制检查）

已逐项检查 `x.ai/news`、`grok.com/news`、Grok Bot / Grok Build changelogs、`docs.x.ai`、`status.x.ai` 与 `grok.com/pricing`（普通模型/API 资讯不混入本页）：

- **24 小时主窗口与状态核实**：[xAI Status History](https://status.x.ai/history?incident=cursor-desktop%2Fps_502521fc26eb22b9) 保留前次采样引用链接——需明确说明：`status.x.ai` 状态页页脚显示更新于 12 月 5 日 11:19 PST（约 19:19 UTC），截至本轮扫描无活跃故障；该历史链接对应的记录条在状态页列表上显示时间为 11 月 27 日（Grok Build and Cursor: Automations、Cloud Agents、Desktop 出现 33 分钟 chat/agent 请求错误），12 月 5–6 日未新增运行故障。
- **24–72 小时观察（12 月 3–4 日 AaaS 专项动态）**：
  - **Grok Build 安全/迁移云端工作流与企业额度（[Migrate to Post-Quantum Cryptography with Grok Build](https://grok.com/news/post-quantum-migration-with-grok-build)，12 月 4 日）**：推出 **Post-Quantum Upgrade Project** 模板，在用户选定的云环境中由协调 Agent 扫描代码库、制定迁移计划并自动发起升级 PR；同步升级 **Security Review**（拦截弱化后量子保护的 PR）与 **Vulnerability Remediation**（全仓库扫描打补丁）安全 Agent，提供前线部署工程师（FDE）快速接入支持，并向 12 月 2 日前在付的 Teams/Enterprise 组织提供每家一次性 **$1,000** 专项 Grok 额度。
  - **Grok Build 2.0.9 云端发送优化（[Grok Build Changelog](https://grok.com/product/build/changelog#v2.0.9)，12 月 3 日）**：优化 `&` / `grok cloud send` 提交云端会话时的数据上传体积，并在自定义模型端点无法启动云会话时给出明确提示（注：xAI 于 11 月 30 日已将 Cursor 统一并入 Grok Build 2.0）。
  - **Grok Bot 1.7.0 持久例行任务与团队统计（[Grok Bot Changelog](https://grok.com/product/bot/changelog#v1.7.0)，12 月 3 日）**：改进 Routine 管理弹窗与未共享个人 Bot 的已保存登录凭证自动填充，Team Bot Analytics 新增独立用户数与新增用户数卡片。`grok.com/pricing`（Free $0 / Plus $8 / Premium $30 / Super $100 / Ultra $200）含 Cloud agents & automations（Premium 及以上），本轮无调价。

### Microsoft / GitHub / Google / AWS / 其他海外平台

- **Microsoft Foundry BYO-AKS 托管 Agent（12 月 4 日预览，24–72h 观察）**：[Microsoft Learn BYO-AKS 功能对比文档](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agent-own-aks-feature-availability)显示，Microsoft Foundry Hosted Agents 于 12 月 4 日起提供 **Bring-Your-Own AKS（自带 Kubernetes 集群）** 预览部署选项，支持企业零信任基础设施上的会话持久化、Agent 365 身份治理、长时后台执行、语音及定时 Routines，并发受限于自有 AKS 节点池，并支持自有存储账户与 CMK 快照加密。
- **GitHub Copilot Cloud Agent 成效归因（12 月 4 日，24–72h 观察）**：[GitHub Changelog](https://github.blog/changelog/2026-12-04-copilot-usage-metrics-api-adds-pull-request-activity-to-user-reports/) 为 Copilot Usage Metrics API 的用户级 1 日与 28 日报表加入 `pull_requests` 指标，可按人归因 **`Copilot cloud agent`** 创建与合并的 PR 数量（`total_created_by_copilot`、`total_merged_created_by_copilot`），协助企业核算云端异步 Agent 的实际合并产出。同日 VS Code 11 月汇总亦支持把 SSH/WSL/Dev Container 共享为 GitHub Environment 以跨端续跑 Agent 会话。
- **Google / AWS / Cloudflare / 其他平台**：Google Antigravity 与 Vertex AI Agent Engine 过去 72 小时未见新发布公告（Google Jules 仍处于 12 月 31 日关停前的只读导出期）；AWS Bedrock AgentCore 12 月文档集中更新的 Rust SDK、Strands Box 沙箱、工作负载隔离与第三方护栏等能力经核实多于 12 月 1 日在 AWS What's New 发布，已超出 72 小时窗口；Replit、Lindy、CrewAI、LangGraph Platform、Factory、Manus、Genspark 亦已排查，12 月 5–6 日未见新的托管运行面或定价变更公告。

## 中国市场（含字节跳动）

- **字节跳动重点 — 扣子（Coze）正式并入 TRAE 轻量版（12 月 4 日官方文档 + 12 月 5 日社区公告）**：根据[TRAE 官方中文社区置顶公告](https://forum.trae.cn/t/topic/609174)（12 月 5 日 10:00 +08:00）及[扣子官方个人版升级公告](https://docs.coze.cn/coze-brand-upgrade-for-personal)（12 月 4 日，企业版与团队版文档同日发布），自 **2026 年 12 月 11 日** 起，「扣子」将更名为 **TRAE 轻量版**：`coze.cn` 变更为 `lite.trae.cn`、扣子编程 `code.coze.cn` 变更为 `code-lite.trae.cn`（过渡跳转期至 2027 年 1 月 7 日；已部署服务与现有 API 调用地址不变）。个人订阅对齐为 **Lite / Pro / Pro+ / Ultra**，支持与 TRAE 账号绑定后合并积分池并按最高档位共享会员权益。此举把字节的云端智能体/Vibe Coding 平台收拢进统一开发者与商业化账户体系。
- **字节跳动重点 — 豆包工作「AI 同事」开放企业客户（12 月 3 日开放，12 月 5 日媒体实测分析）**：[钛媒体 12 月 5 日深度报道](https://www.tmtpost.com/8229788.html)汇总 12 月 3 日豆包工作面向企业客户正式开放「AI 同事」功能的商业化路径。团队可在飞书中创建具备独立组织身份、部门归属与权限审批边界的 7×24 在线智能体，可接入 MES、CRM 与自研业务系统执行补货、制单与会议任务拆解，并自 11 月起已接入飞书共享 AI 额度与月度上限体系（新企业 14 天试用），官方称已有千余家企业接入。
- **Moonshot / Kimi 托管 Agent SDK 演进（12 月 3 日，24–72h 观察）**：[MoonshotAI KHA v0.6.0](https://github.com/MoonshotAI/kha/releases/tag/v0.6.0)（2026-12-03 13:47 +08:00）为 **Kimi Hosted Agents** Go SDK/CLI 新增带签名校验的项目级 Webhooks、内置工具集及自托管 worker Skill 协议协商，进一步补全 Kimi 24/7 云端沙箱与混合托管运行时控制面（**详见行业专题页**）。
- **腾讯 / 阿里 / 百度端云入口联动（12 月 4 日，24–72h 观察）**：[品玩报道](https://www.pingwest.com/a/320250)称，亿咖通 Flyme AIOS 于 12 月 4 日宣布工作模式同时接入**腾讯云 WorkBuddy**（支持手机远程操控本地电脑）、**阿里千问办公（Qwen Work）**（支持生成并公开发布交互式网页）与**百度搭子（DuMate）**。阿里百炼、Qoder、百度千帆/Comate、智谱、Moonshot/Kimi、MiniMax 与 DeepSeek 官方入口同步检查，过去 24 小时未见新的托管运行面或定价公告（阿里云 Qoder Bot 限免活动发布于 12 月 2 日，已超出 72 小时主观察窗）。

## Coding Agent / Harness 的 AaaS 边界

- **DeepSeek Harness / DSH `dsh-v0.2.3-alpha.4`（24h 窗口边界判定，不计入 AaaS 托管服务）**：[`dsh-v0.2.3-alpha.4`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.4)（12 月 5 日 22:16 +08:00）新增实验性 **SSH Environment 插件**（允许通过 SSH 在远端主机遵循沙箱策略运行工具）、会话续跑插件以及 QQ/Telegram/飞书机器人适配器。但核查仓库定义确认，DSH 是由用户自行运行（`npx @deepseek-ai/dsh web` 或自托管部署）的开源 harness，**并非 DeepSeek 官方托管运行生命周期或收费云服务**，因此不升格为 AaaS 正式产品条目，完整技术细节**详见开源专题页**。
- **Cline、Pi Coding Agent、OpenCode、Aider、Continue、Roo Code**：已全部核查官方仓库与产品页（OpenCode `v2.4.5` 为本地桌面/自托管 SDK 更新；Cline `v4.1.28`、Pi `v1.8.0` 均无窗口内新托管云服务或商业控制面发布），仍归属开源/本地 harness，不计入 AaaS。

## AaaS vs MaaS / PaaS

- **计入 AaaS**：平台托管 Agent 循环、沙箱/云电脑、跨会话持久化记忆与历史存储（如 OpenAI Agents API `memory_stores`/`history_stores`）、异步后台与 CI 执行控制面（如 `claude-code-action`、Devin、Grok Build/Bot、Amp Orbs）、企业组织身份与 BYO-AKS/VPC 托管运行时（Microsoft Foundry BYO-AKS、豆包工作 AI 同事、扣子/TRAE 轻量版）。
- **只算 MaaS / PaaS**：单纯模型推理 API 与 Token 调价属于 MaaS；通用 API 网关策略、无状态容器与浏览器内核原语属于 PaaS，仅放入下述邻近观察池。

## 日期未确认

- [Render：Host your own background coding agent on Render](https://render.com/articles/host-your-own-background-coding-agent-on-render)（延续保留）：提供基于 OpenCode 的远程后台 coding agent 部署模板，并明确提醒并非 hardened sandbox；因官方页面缺少可靠发布日期，继续保留在“日期未确认”，不作为当日新发布。

## 未证实传闻

本轮未发现具备记录价值的单一来源泄露或未证实传闻。

## 邻近信号观察池

- **Cloudflare AI Gateway Policies（12 月 4 日，PaaS/网关边界）**：[Control spend and model access with AI Gateway policies](https://developers.cloudflare.com/changelog/post/2026-12-04-policies/) 允许基于 Cloudflare Access 用户身份与 IdP 分组配置多模型访问白名单和 UTC 周期预算上限。该能力服务于企业 Agent 治理，但属于模型网关与安全策略 PaaS 层，而非托管 Agent 执行生命周期，故列为邻近信号。
- **企业 DLP 对云端 Agent 会话的治理盲区**：[Jazz Security 12 月 5 日分析](https://jazz.security/dlp-explained/dlp-basics/claude-enterprise-file-checks-confidential-uploads/)指出 Anthropic 12 月 4 日的 Inference hooks 文件检查暂不覆盖 Claude Code、Cowork 与 cloud sessions（**详见 Claude 专题页**），侧面说明面向托管/远程 Agent 会话的数据防泄漏仍是企业级 AaaS 落地的共性缺口。

## 趋势

1. **持久状态成为托管 Agent 标配**：从 OpenAI 原生提供跨会话 `memory_stores`/`history_stores` 到 Grok Bot 与豆包工作 AI 同事强调长周期角色记忆，AaaS 正从“单次沙箱执行”走向“跨周/跨月状态沉淀”。
2. **企业控制面从“能不能跑”转向“如何隔离、审计与分账”**：Microsoft Foundry 的 BYO-AKS、Devin 按组织粒度分发插件与 MCP、GitHub 对 `Copilot cloud agent` PR 产出的按人归因、以及企业对 Cowork 定时任务上下文通胀（$197/日自报案例）的反思，共同说明企业采购焦点已转向隔离边界、产出归因与上下文成本治理。
3. **中国厂商加快收拢“低代码智能体 + AI 编码”账户与入口**：字节跳动将扣子并入 TRAE 轻量版并对齐会员/积分体系，同时以豆包工作「AI 同事」切入飞书组织架构，显示国内 AaaS 正围绕开发者生态与高频办公底座进行整合。

## 来源链接

1. [OpenAI Developers：Reuse memory and history across sessions](https://developers.openai.com/api/docs/guides/agents-api/sessions/memory-and-history)
2. [OpenAI Developer Community：Agents API update: Memory and history across sessions](https://community.openai.com/t/agents-api-update-memory-and-history-across-sessions/1425641)
3. [OpenAI Status：Agents API 重大报错解决与 Codex Cloud 任务监控](https://status.openai.com)
4. [Anthropic GitHub：`claude-code-action` v1.0.296](https://github.com/anthropics/claude-code-action/releases/tag/v1.0.296)
5. [TRAE 官方中文社区：扣子更名为 TRAE 轻量版公告](https://forum.trae.cn/t/topic/609174)
6. [扣子官方文档：扣子品牌即将升级为 TRAE 轻量版](https://docs.coze.cn/coze-brand-upgrade-for-personal)
7. [Reddit r/ClaudeAI：Claude Cowork 单日约 $197–$200 额外用量自报与审计](https://www.reddit.com/r/ClaudeAI/comments/1ydwmf2/claude_cowork_200day_in_extra_usage_how_would_you/)
8. [xAI / Grok：Migrate to Post-Quantum Cryptography with Grok Build](https://grok.com/news/post-quantum-migration-with-grok-build)
9. [xAI：Grok Build Changelog（2.0.9）](https://grok.com/product/build/changelog#v2.0.9)
10. [xAI：Grok Bot Changelog（1.7.0）](https://grok.com/product/bot/changelog#v1.7.0)
11. [xAI Status History：Grok Build Cloud Agents / Automations 状态页记录（延续保留）](https://status.x.ai/history?incident=cursor-desktop%2Fps_502521fc26eb22b9)
12. [Cognition Devin Docs：Recent Updates（12 月 4 日）](https://docs.devin.ai/release-notes/overview)
13. [Cognition Devin Docs：Devin CLI Stable Changelog（v3000.16.16）](https://docs.devin.ai/cli/changelog/stable)
14. [Anthropic：Claude Platform Release Notes（Terraform Managed Agents & Inference Hooks）](https://platform.claude.com/docs/en/release-notes/overview)
15. [Jazz Security：Claude Enterprise file checks 边界分析](https://jazz.security/dlp-explained/dlp-basics/claude-enterprise-file-checks-confidential-uploads/)
16. [Microsoft Learn：Foundry Hosted Agents BYO-AKS 预览能力对比](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agent-own-aks-feature-availability)
17. [GitHub Changelog：Copilot usage metrics API 新增用户 PR 活动指标](https://github.blog/changelog/2026-12-04-copilot-usage-metrics-api-adds-pull-request-activity-to-user-reports/)
18. [Amp：Web Use in Orbs](https://ampcode.com/news/web-use-in-orbs)
19. [钛媒体：豆包开始卖 AI 同事：字节想让 AI 真正进入企业](https://www.tmtpost.com/8229788.html)
20. [MoonshotAI KHA v0.6.0（Kimi Hosted Agents Go SDK/CLI）](https://github.com/MoonshotAI/kha/releases/tag/v0.6.0)
21. [品玩：Flyme AIOS 接入 WorkBuddy、千问办公与百度搭子](https://www.pingwest.com/a/320250)
22. [Cloudflare Changelog：Control spend and model access with AI Gateway policies](https://developers.cloudflare.com/changelog/post/2026-12-04-policies/)
23. [Render：Host your own background coding agent on Render（日期未确认，延续保留）](https://render.com/articles/host-your-own-background-coding-agent-on-render)
24. [DeepSeek Harness GitHub：`dsh-v0.2.3-alpha.4`（开源边界参照）](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.4)

## 采集状态

已全面覆盖海外与国内主要托管 Agent 平台，并显式完成 Cognition Devin 与 xAI / Grok（`grok.com/news`、`x.ai/changelog`、`status.x.ai`、`docs.x.ai`）专项核查；同时逐一核验 Cline、Pi、DSH 及四个 Tier 2 harness 是否存在官方托管服务证据，并严格区分 AaaS 与 MaaS/PaaS 边界。失败/受限入口包括 X 未登录时间线、`x.ai` 部分路径 Cloudflare 拦截、AWS AgentCore RSS 404 及部分需登录的国内控制台页面，已全部通过官方替代页面或搜索索引交叉核实。初始候选 **32** 条，去重合并并按窗口分层后保留 **24** 条（含延续保留的 2 条历史来源）；最终来源不为 0，未触发二次补搜（`secondPass: false`）。

今日扫描完成，共 **24** 条动态，重点：OpenAI 为 Agents API 新增跨会话 `memory_stores` 与 `history_stores`（并收口 API 重大报错、持续监控 Codex Cloud 任务启停），Anthropic 推进 `claude-code-action` v1.0.296 与 Managed Agents Terraform 支持，字节跳动宣布扣子升级并入 TRAE 轻量版并向企业开放豆包工作「AI 同事」。

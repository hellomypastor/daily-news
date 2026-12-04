---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-04T00:00:00+08:00"
updatedAt: "2026-12-04T10:48:00+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "Amazon Bedrock AgentCore adds cost visibility for every agent and fleet, plus lower-cost evaluations"
featuredUrl: "https://aws.amazon.com/about-aws/whats-new/2026/12/agentcore-agent-fleet-cost-visibility/"
featuredSummary: "AgentCore 增加 agent/fleet/session/trace/span 成本可见性与告警，并降低 Evaluations 价格；接近 72 小时边界。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-01"
featuredTags: ["AaaS","AgentCore","Observability","Pricing","近三日补充"]
tags:
  - "近三日补充"
  - "邻近信号"
  - "日期未确认"
  - "详见 Claude 专题页"
  - "AaaS"
  - "Agent"
  - "AgentCore"
  - "Claude Code"
  - "Cloud Agent"
  - "Enterprise"
  - "Managed Agent"
  - "Managed Agents"
  - "Managed Runtime"
  - "Observability"
  - "Pricing"
  - "Remote Control"
  - "Terraform"
---

## 今日概览

主采集窗口为 **2026-12-03 10:48 至 2026-12-04 10:48（Asia/Shanghai）**，并补查过去 24–72 小时信号。本轮**没有发现发布时间可精确确认在主窗口内、且满足厂商托管执行生命周期定义的 AaaS 新发布**。第二轮中英文扩搜已完成；最终保留 Claude Managed Agents 的基础设施即代码控制面、AWS AgentCore 的托管运行时更新与成本治理，以及 Claude Code 的企业/远程协作邻近信号，并明确标注时间和边界限制。

## 重点动态

过去 24 小时无小时级时间可确认的 AaaS 重点发布。没有把模型 API、本地 CLI、self-hosted runner、普通 headless 模式或第三方 cloud fork包装成厂商托管服务。

## 远程 / 云端 Agent 执行

| 平台 | 本轮状态 | AaaS 证据与限制 |
|---|---|---|
| Anthropic Claude Managed Agents | 日期未确认 | 12 月 3 日官方 [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview) 宣布 Terraform provider beta，可管理 agents、environments、vaults、skills；在 Bedrock 侧可管理 agents、memory stores 与 memories。它是托管 Agent 控制面更新，但原页没有小时，无法确认是否晚于窗口起点；**详见 Claude 专题页**。 |
| AWS Bedrock AgentCore | 日期未确认 | [December 2026 release notes](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/release-notes.html) 列出 Rust SDK、第三方 guardrails、Agent Registry workload quarantine 等托管运行时能力；页面未给每条日级日期，不能写成 24 小时发布。 |
| Cognition Devin | 无新增 | 已显式检查异步/调度、Automations、Scheduled Sessions、环境、机器配置、并发、计费、企业接入、API/MCP、Cloud Setup 与集成；Recent Updates 最新日期为 12 月 2 日。 |
| xAI Grok Bot / Grok Build | 无新增 | 已查托管 Agent、异步任务、工具使用、编码/远程执行、API 与企业能力；官方新闻入口未见窗口内新条目，普通模型/API 更新不属于本页。 |
| OpenAI Codex cloud / Agent 平台 | 无 AaaS 新增 | 已查 News、ChatGPT/Codex 更新、Agent Builder/SDK 与 API changelog；窗口内 health alerts 等 API 运维变化不是新的托管 Agent 生命周期能力，详见 OpenAI 专题页。 |

## 海外厂商

### Cognition Devin 必查结果

Cognition [Recent Updates](https://docs.devin.ai/release-notes/overview) 最新公开条目为 12 月 2 日。本轮仍逐项检查 Automations、Scheduled Sessions、环境、machine configuration、并发/队列、billing、Enterprise、API/MCP、Cloud Setup、Slack/Teams 与代码托管集成，截止时间前没有新条目；因此不为证明‘已检查’而重复昨日旧来源。

### xAI / Grok 必查结果

已显式检查 xAI/SpaceXSI News、Grok Automations、Grok Bot、Grok Build、API 文档/changelog、deferred/Batch 与状态入口。官方新闻列表在本轮没有新的托管远程环境、持久异步任务、并发队列、企业控制面或 Agent 定价发布。普通 Grok 模型/API 变化属于行业专题；仅出现 tool use 或 coding 字样不足以证明 AaaS。

### AWS AgentCore：托管控制面继续细化，但日期粒度不足

AWS 的 [AgentCore December 2026 release notes](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/release-notes.html) 显示，Rust SDK 可把 Agent 托管到 Runtime，并处理后台任务 busy 状态与 warmup hook；Policy 增加第三方 guardrail 与流式响应检查；Agent Registry 可隔离异常 workload、停止 live sessions。这些都直接关系到托管执行生命周期、身份、安全与运维，但官方汇总页没有为每条提供日级发布日期，故只列入日期未确认。

### Coding Agent / Harness 云端边界检查

- **Cline、Pi Coding Agent / pi、DeepSeek Harness / DSH：** 已查第一方仓库、release、changelog 与文档。Cline 的既有 Cloud、Pi 的 durable/本地能力、DSH 的桌面与仓库功能，本轮没有新的、可确认由供应方托管执行生命周期、远程环境、并发或企业控制面的发布。
- **OpenCode、Aider、Continue、Roo Code：** 已快速检查第一方入口。OpenCode v2.4.4 等本地 harness 更新留在开源专题；本地 worker/background job、headless、自托管服务和第三方 cloud fork不视为原项目 AaaS。

Google、Microsoft/GitHub、Cloudflare、Replit、Cursor、Factory、Sourcegraph/Amp、Lindy、CrewAI 与 LangGraph Platform 官方入口亦已检查，未找到时间与 AaaS 边界同时可核验的主窗口新事件。

## 中国市场（ByteDance 优先）

字节 Coze/火山引擎/Doubao/Trae/Seed、阿里 Bailian/Qoder/通义/夸克、腾讯云 Agent/Hunyuan、百度 AgentBuilder/Comate、智谱、Moonshot/Kimi、MiniMax 与 DeepSeek 均已检查。公开入口未发现同时具备原始公告、明确窗口内时间且满足托管执行定义的新事件；搜索抓取时间没有被当作发布时间。

## AaaS 与 MaaS / PaaS 边界

- **纳入 AaaS：** 厂商管理 Agent 执行环境、异步/定时任务、生命周期、并发、记忆、可观测性、企业控制或商业计费。
- **不纳入：** 单纯模型/API、本地 CLI/IDE/headless、客户自管 runner、通用云资源和第三方托管 fork。
- Terraform 控制面与 Agent Registry/Runtime 更新可影响 AaaS 的部署和治理；但发布时间不足时仍不能伪装成 24 小时确定事实。

## 日期未确认

### Claude Managed Agents Terraform provider beta

[Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview) 明确标注 12 月 3 日，并说明 provider 能管理 Managed Agents 的 agents、environments、vaults、skills，以及 Bedrock 上的 agents、memory stores 与 memories。由于缺少小时级时间，无法判断是否落在 10:48 之后；证据状态为**日期确认、窗口归属未确认**，详见 Claude 专题页。

### AWS AgentCore 12 月托管运行时更新

[AgentCore release notes](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/release-notes.html) 只给出 December 2026 月份分组，没有为 Rust SDK、Policy 和 Registry quarantine 等条目显示日级时间。功能本身由 AWS 官方文档确认，但不能确定是否属于本轮 24 小时。

## 近三日补充

### AgentCore 增加 Agent 与 fleet 成本可见性

AWS 于 12 月 1 日发布 [AgentCore cost visibility](https://aws.amazon.com/about-aws/whats-new/2026/12/agentcore-agent-fleet-cost-visibility/)：Agent Registry 可跨 AWS accounts 查看 agent 成本与使用，Observability 可按 session、trace、span 拆分模型推理、compute、memory、gateway 与 tools 的估算成本，并支持 CloudWatch 成本告警；Evaluations 的内置和自定义 evaluator 价格分别下调 10 倍与 3 倍。该更新具备 AaaS 可观测性、规模化治理和定价证据；由于官方仅给日期且接近 72 小时边界，保守列为近三日补充，不作为主窗口发布。

## 未证实传闻

无。本轮没有值得保留且至少有一个可访问证据来源的 AaaS 泄露或传闻。

## 邻近信号观察池

### Claude Code v2.1.336：企业配置与 Remote Control 权限流

Anthropic 官方 [Claude Code v2.1.336](https://github.com/anthropics/claude-code/releases/tag/v2.1.336) 于上海时间 12 月 4 日 04:16 发布，支持企业 Admin Console 下发 hooks/status line 和第三方云连接 base URL，Remote Control 可处理进程内 agent teammate 的权限请求，并修复云会话稳定性问题。它增强企业治理与远程协作，但 release 没有宣布新的厂商托管执行环境、并发服务或 AaaS 定价，因此只作为邻近信号；**详见 Claude 专题页**。

## 趋势判断

本轮值得关注的不是新的 Agent 品牌，而是托管层继续补齐基础设施即代码、安全隔离、成本拆分和企业治理。判断产品是否为 AaaS，仍要看供应方是否管理执行环境与任务生命周期，不能从 ‘cloud’、‘remote’ 或 ‘background’ 字样直接推断。

## 来源链接

1. [Anthropic：Claude Platform release notes（日期未确认，详见 Claude 专题页）](https://platform.claude.com/docs/en/release-notes/overview)
2. [AWS：Amazon Bedrock AgentCore release notes（日期未确认）](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/release-notes.html)
3. [AWS：AgentCore agent/fleet cost visibility（近三日补充）](https://aws.amazon.com/about-aws/whats-new/2026/12/agentcore-agent-fleet-cost-visibility/)
4. [Anthropic：Claude Code v2.1.336（邻近信号，详见 Claude 专题页）](https://github.com/anthropics/claude-code/releases/tag/v2.1.336)

## 采集状态

- **已检查来源：** 13 组，包含 Cognition Devin、xAI/Grok 与七个 Coding Agent / Harness 的托管边界专项，以及海外、中国主要平台官方入口。
- **失败来源：** 5 类，主要是无窗口内条目、登录/客户端渲染限制、发布日期粒度不足，以及第三方托管与原项目能力混淆。
- **初始候选数：** 15；**保留来源数：** 4（两条日期未确认、一条近三日补充、一条邻近信号）。
- **二次补搜：** 是。因没有小时级时间可确认的 24 小时 AaaS 动态，已扩大中英文关键词，切换官方 release notes、文档、GitHub 第一方仓库与可信二手入口；仍未发现可提升为主窗口事实的新托管 Agent 发布。
- **图片检查：** 已检查四个保留来源；AWS What's New 仅提供通用站点插图，其余为文档/release 页面，没有适合作为本条新闻、来源明确的公开配图，因此本页不配置 image。

今日扫描完成，共 **4** 条动态，重点：托管 Agent 平台在基础设施即代码、安全隔离和成本治理上继续成熟，但主窗口没有可精确确认的新产品发布。

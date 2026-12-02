---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-02T00:00:00+08:00"
updatedAt: "2026-12-02T10:46:49+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTags: []
tags:
  - "邻近信号"
  - "详见 Claude 专题页"
  - "详见 OpenAI 专题页"
  - "AaaS"
  - "Agent"
  - "Claude Code"
  - "Cloud Agent"
  - "Codex"
  - "Enterprise"
  - "Managed Agent"
  - "Self-hosted"
---

## 今日概览

主采集窗口为 **2026-12-01 10:46 至 2026-12-02 10:46（Asia/Shanghai）**，并补查过去 24–72 小时信号。本轮**没有发现发布时间可确认在主窗口内、且满足厂商托管执行生命周期定义的 AaaS 新发布**。规范要求的第二轮扩搜已经完成；最终保留两条窗口内官方工程更新作为‘邻近信号’，它们分别影响 Agent 控制与企业运行能力，但不等于新的托管 Agent 服务。

## 重点动态

过去 24 小时无可确认的 AaaS 重点发布。没有把模型 API、本地 CLI、self-hosted runner 或第三方 cloud fork包装成厂商托管服务。

## 远程 / 云端 Agent 执行

| 平台 | 本轮结论 | AaaS 边界判断 |
|---|---|---|
| Cognition Devin | 无新增 | 已显式检查托管异步执行、Automations、Scheduled Sessions、环境、机器配置、并发、计费、企业接入、API/MCP 与集成；窗口内未见新公告 |
| xAI Grok Bot / Grok Build | 无 AaaS 新增 | 已查 Bot、Build、API、deferred/Batch 和状态入口；未发现新的托管 Agent 环境、异步任务生命周期、并发、定价或企业控制发布 |
| OpenAI Codex cloud / Agent 平台 | 邻近工程更新 | Codex CLI 稳定版涉及 Cloud thread 修复和企业 daemon 策略，但 release 本身是本地 harness 更新，不能据此声称 Codex cloud 发布新托管能力；详见 OpenAI 专题页 |
| Anthropic Managed Agents / Claude | 邻近工程更新 | Claude Code release 涉及 self-hosted runner 健康端点和云会话可靠性，但未宣布新的厂商托管远程执行产品；详见 Claude 专题页 |
| Google / Microsoft / GitHub / AWS / Cloudflare / Replit | 无新增 | 官方入口未发现窗口内可复核的新托管执行公告 |

## 海外厂商

### Cognition Devin 必查结果

- **托管异步执行与调度：** 已检查 Recent Updates、Automations、Scheduled Sessions 与 Bots，窗口内无新增。
- **环境、机器与并发：** 已检查 environments、machine configuration、concurrency 与队列入口，未发现新规格或额度。
- **定价与企业接入：** billing、enterprise access、service users、API、MCP、Slack/Teams 等入口均已核对，未发现窗口内变更。

### xAI / Grok 必查结果

已显式检查 xAI news、Grok Bot、Grok Build changelog/docs、API release notes、deferred/Batch 与状态历史。未找到窗口内由 xAI 托管远程环境、持久异步任务、并发队列、企业控制面或 Agent 定价的新证据。普通模型/API 与本地 Grok Build 变化不满足本页定义，因此不硬凑条目。

### Coding Agent / Harness 云端边界检查

- **Cline、Pi Coding Agent / pi-mono、DeepSeek Harness / DSH：** 已查第一方仓库、release、changelog 和文档，没有窗口内由原项目供应商托管执行生命周期、远程环境、并发、企业控制面或定价的新证据。
- **OpenCode、Aider、Continue、Roo Code：** 已快速检查第一方入口；本地 worker/background job、headless 模式、自托管服务与第三方 cloud fork不视为原项目的 AaaS。

## 中国市场（ByteDance 优先）

字节 Coze/火山引擎/Doubao/Trae/Seed、阿里 Bailian/Qoder/通义/夸克、腾讯云 Agent/Hunyuan、百度 AgentBuilder/Comate、智谱、Moonshot/Kimi、MiniMax 与 DeepSeek 均已检查。公开入口未发现可核实落入主窗口的新托管执行公告；搜索引擎的近期抓取时间没有被当作发布时间。

## AaaS 与 MaaS / PaaS 边界

- **纳入 AaaS：** 平台托管 Agent 执行、异步/定时任务、远程环境、生命周期、并发、可观测性和企业控制面。
- **不纳入：** 单纯模型/API 调用、本地 CLI/headless、开发者自行部署的 harness、self-hosted runner 和第三方托管 fork。
- **邻近信号：** Agent SDK、模型 API 或本地 coding harness 可以影响生态，但没有托管执行证据时分别归开发框架、MaaS 或开发工具。

## 日期未确认

无。本轮发现的无时分或仅有抓取日期候选，均不足以证明新 AaaS 事件，未包装成事实。

## 未证实传闻

无。未发现满足可追溯来源且与 AaaS 直接相关的单源泄漏。

## 邻近信号观察池

### OpenAI Codex 0.173.0：企业控制与 Cloud 可靠性，但不是新托管服务

OpenAI 官方 [Codex 0.173.0 release](https://github.com/openai/codex/releases/tag/rust-v0.173.0) 于 12 月 2 日发布，加入可阻断工具执行的失败 hook、MCP 连接共享和企业 daemon 更新策略，并修复 Cloud thread 与 Guardian 策略刷新。它提高了 Agent harness 的控制与可靠性，但 release 没有宣布新的云端任务生命周期、远程环境或 AaaS 定价，故只作为邻近信号；**详见 OpenAI 专题页**。

### Claude Code v2.1.334：self-hosted runner 与云会话维护

Anthropic 官方 [Claude Code v2.1.334 release](https://github.com/anthropics/claude-code/releases/tag/v2.1.334) 于 12 月 2 日发布，包含 self-hosted runner 健康端点、Gateway 配置预检和云会话可靠性修复。self-hosted runner 由客户管理，不能等同于 Anthropic 新增托管执行服务；**详见 Claude 专题页**。

## 趋势判断

本轮信号集中在 harness 安全控制、企业运维和可靠性维护，不足以证明 AaaS 市场出现新的产品周期。判断边界仍应看谁管理执行环境、任务生命周期、并发和企业控制，而不能从‘Cloud’、‘background’或‘runner’字样直接推断。

## 来源链接

1. [OpenAI：Codex 0.173.0（邻近信号，详见 OpenAI 专题页）](https://github.com/openai/codex/releases/tag/rust-v0.173.0)
2. [Anthropic：Claude Code v2.1.334（邻近信号，详见 Claude 专题页）](https://github.com/anthropics/claude-code/releases/tag/v2.1.334)

## 采集状态

- **已检查来源：** Cognition/Devin 的 release notes、调度、环境、并发、计费、企业与集成入口；xAI/Grok 的 Bot、Build、API 与状态渠道；OpenAI、Anthropic、Google、Microsoft、AWS、Replit、GitHub、Cloudflare 及主要 AaaS 平台；Cline、pi-mono、DeepSeek Harness、OpenCode、Aider、Continue、Roo Code；以及中国厂商官方入口。
- **失败来源：** X 未登录无法稳定核对完整时间线；部分入口仅有搜索抓取日期或需登录；第三方 fork、自托管方案与营销汇总不能作为厂商托管证据。
- **初始候选数：** 11（Devin/xAI 无日期候选、两条官方 harness release、若干旧平台更新与第三方 hosted harness）。
- **保留来源数：** 2（均为窗口内官方邻近信号，不计作 AaaS 发布）。
- **二次补搜：** 是。因过去 24 小时没有满足定义的可确认 AaaS 动态，已扩大中英文关键词并切换官方 release notes、状态页、GitHub 第一方仓库及可信二手入口，仍未发现合格的新托管 Agent 发布。

今日扫描完成，共 **2** 条邻近信号，重点：Codex 与 Claude 的工程更新增强控制和可靠性，但没有证据表明其发布了新的托管 Agent 生命周期能力。

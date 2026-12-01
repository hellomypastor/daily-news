---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-01T00:00:00+08:00"
updatedAt: "2026-12-01T10:42:38+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTags: []
tags:
  - "邻近信号"
  - "平台迁移"
  - "日期未确认"
  - "详见 OpenAI 专题页"
  - "AaaS"
  - "Agent"
  - "Agent Builder"
  - "Cloud Agent"
  - "Coding Agent"
  - "Grok Build"
  - "Managed Agent"
---

## 今日概览

主采集窗口为 **2026-11-30 10:42 至 2026-12-01 10:42（Asia/Shanghai）**，另检查过去 24–72 小时的补充信号。本轮**没有发现发布时间可精确确认在主窗口内的 AaaS 新发布**。二次扩搜后保留两条只有日期、缺少具体时刻的官方候选：OpenAI Agent Builder 关闭，以及 Grok Build 本地 coding harness 更新；前者属于 Agent 平台生命周期变化，后者不满足托管执行定义，因此分别放入“日期未确认”和“邻近信号观察池”。

## 重点动态

过去 24 小时无发布时间可精确确认的重点动态。

## 远程 / 云端 Agent 执行

| 平台 | 本轮结论 | AaaS 边界判断 |
|---|---|---|
| Cognition Devin | 无新增 | 已查托管异步执行、环境、机器配置、并发、定价、企业权限与集成；最新可见 release notes 为 11 月 27 日，不为证明检查而跨日重复 |
| xAI Grok Bot / Grok Build | 日期未确认的邻近更新 | Bot 的持久云电脑符合 AaaS，但 11 月 30 日可见更新仅是本地 Grok Build CLI/TUI；没有新的托管执行、定价或企业控制发布 |
| OpenAI Agent Builder / Codex cloud | 日期未确认的产品生命周期信号 | 官方安全文档写明 Agent Builder 于 11 月 30 日关闭，但无具体时刻；迁移影响托管 Agent 工作流，详见 OpenAI 专题页 |
| Anthropic Managed Agents / Claude | 无新增 | 官方入口未见窗口内托管执行变化，详见 Claude 专题页 |
| Google / Microsoft / GitHub / AWS / Cloudflare / Replit | 无新增 | 官方渠道未发现窗口内可核实的新托管执行公告 |

## 海外厂商

### Cognition Devin 必查结果

- **托管异步执行与调度：** 已检查 Recent Updates、Automations、Scheduled Sessions 与 Bots；窗口内无新增。
- **环境、机器与并发：** 已检查 environment、machine configuration、并发和队列入口；未发现新规格或额度。
- **定价与计费：** billing 与产品入口未见窗口内调整。
- **企业接入与集成：** 企业权限、service users、Slack/Teams/API/MCP 集成均已核对；最新可见更新为 11 月 27 日，超出 72 小时观察范围。

### xAI / Grok 必查结果

已显式检查 xAI news、Grok Bot、Grok Build changelog/docs、API release notes、deferred/Batch 与状态历史。官方 [Grok Build changelog](https://grok.com/product/build/changelog) 标注 **11 月 30 日**发布 1.0.95/1.0.96，内容包括权限提示修复、会话恢复提速和 subagent 状态文案；这些是本地 CLI/TUI harness 更新，既没有厂商托管远程环境，也没有异步任务生命周期、并发或企业控制面的新证据，故不计作 AaaS 发布。页面未给具体时刻，无法确认是否落入 10:42 之后的主窗口。

### Coding Agent / Harness 云端边界检查

- **Cline、Pi Coding Agent / pi-mono、DeepSeek Harness / DSH：** 已查第一方仓库、release、changelog 和文档，没有窗口内由原项目供应商托管执行生命周期、远程环境、并发、企业控制面或定价的新证据。
- **OpenCode、Aider、Continue、Roo Code：** 已快速检查第一方入口；本地 background job、headless 模式、自托管服务与第三方 cloud fork不视为原项目的 AaaS。

## 中国市场（ByteDance 优先）

字节 Coze/火山引擎/Doubao/Trae/Seed、阿里 Bailian/Qoder/通义/夸克、腾讯云 Agent/Hunyuan、百度 AgentBuilder/Comate、智谱、Moonshot/Kimi、MiniMax 与 DeepSeek 均已检查。若干搜索结果显示近期抓取时间，但原页面没有窗口内发布日期，未将其包装成新发布。

## AaaS 与 MaaS / PaaS 边界

- **纳入 AaaS：** 平台托管 Agent 执行、异步/定时任务、远程环境、生命周期、并发、可观测性和企业控制面。
- **不纳入：** 单纯模型/API 调用、本地 CLI/headless、开发者自行部署的 harness、第三方托管 fork。
- **邻近信号：** Agent SDK、模型 API 或本地 coding harness 的更新可以影响生态，但没有托管执行证据时分别归开发框架、MaaS 或开发工具。

## 日期未确认

### OpenAI Agent Builder 于 11 月 30 日关闭

OpenAI 官方 [Agent workflow 安全文档](https://developers.openai.com/api/docs/guides/agent-builder-safety) 写明 Agent Builder 于 **2026 年 11 月 30 日**关闭，并把安全建议转向迁移后的 Agent 工作流。关闭托管式可视化构建入口属于 Agent 平台生命周期变化，但页面没有具体时刻，无法确认它是否发生在本轮 10:42 之后，因此仅以“日期未确认”候选保留；技术迁移细节**详见 OpenAI 专题页**。

## 未证实传闻

无。未发现满足来源可追溯且与 AaaS 直接相关的单源泄漏。

## 邻近信号观察池

- [Grok Build 1.0.95 / 1.0.96](https://grok.com/product/build/changelog) 是 11 月 30 日的官方更新，但内容局限于本地 harness 的权限交互、会话恢复与 subagent UI；它不证明 Grok 提供了新的托管 Agent 生命周期。
- OpenAI Agents SDK Python/TypeScript 与 Codex CLI 在主窗口内有更新，但 SDK 和本地 CLI 本身不构成 AaaS；详见 OpenAI 专题页。
- Claude Code 2.1.333 在主窗口内有 harness、插件和后台会话改进，但未新增厂商托管远程执行证据；详见 Claude 专题页。

## 趋势判断

本轮信号主要是平台迁移与本地 harness 维护，不足以证明 AaaS 市场出现新的产品周期。托管边界仍应以谁管理执行环境、任务生命周期、并发和企业控制为准，而不能由“Agent”“background”或“headless”等词直接推断。

## 来源链接

1. [OpenAI：Safety for agent workflows（日期未确认，详见 OpenAI 专题页）](https://developers.openai.com/api/docs/guides/agent-builder-safety)
2. [xAI：Grok Build changelog（邻近信号）](https://grok.com/product/build/changelog)

## 采集状态

- **已检查来源：** Cognition/Devin 的产品、release notes、调度、环境、并发、计费、企业与集成入口；xAI/Grok 的 Bot、Build、API 与状态渠道；OpenAI、Anthropic、Google、Microsoft、AWS、Replit、GitHub、Cloudflare 及主要 AaaS 平台；Cline、pi-mono、DeepSeek Harness、OpenCode、Aider、Continue、Roo Code；以及中国厂商官方入口。
- **失败来源：** X 未登录无法稳定核对时间线；Devin 最新条目早于 72 小时；两条保留候选都缺少具体发布时刻；部分中国厂商结果混淆抓取时间与发布时间；第三方 fork 与 SEO 汇总不能作为托管证据。
- **初始候选数：** 9（OpenAI Agent Builder、Grok Build 两个版本、Devin 旧更新、三条 SDK/CLI 更新、两个第三方 hosted harness）。
- **保留来源数：** 2（1 条日期未确认的平台生命周期信号；1 条日期未确认的本地 harness 邻近信号）。
- **二次补搜：** 是。因过去 24 小时没有时间可精确确认的 AaaS 动态，已扩大中英文关键词并切换到官方 release notes、状态页、GitHub 第一方仓库与可信二手入口；仍未发现合格的 24 小时托管 Agent 新发布。

今日扫描完成，共 **2** 条动态/观察信号，重点：OpenAI Agent Builder 关闭影响 Agent 工作流迁移，但具体时刻未确认；Grok Build 更新仍属于本地 harness，不误写成 AaaS。

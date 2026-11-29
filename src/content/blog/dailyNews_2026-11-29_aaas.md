---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-11-29T00:00:00+08:00"
updatedAt: "2026-11-29T18:55:41+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "Devin Recent Updates: November 27 and November 26, 2026"
featuredUrl: "https://docs.devin.ai/release-notes/overview"
featuredSummary: "官方 release notes 记录托管 Bot 通信与记忆、企业模型和安全配置、机器标签、service-user/共享权限，以及自动化 Slack 调度通知等更新；具体时刻未提供。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-11-27"
featuredTags: ["Devin","Managed Agent","Enterprise","24–72h"]
tags:
  - "24–72h"
  - "AaaS"
  - "Agent"
  - "Cloud Agent"
  - "Devin"
  - "Enterprise"
  - "Managed Agent"
---

## 今日概览

主采集窗口为 **2026-11-28 18:55 至 2026-11-29 18:55（Asia/Shanghai）**，并将 24–72 小时内信号放入补充区。本轮**没有发现过去 24 小时内可由第一方来源确认的 AaaS 新发布**。在 24–72 小时范围内，Devin 官方 release notes 有一组面向托管 Bot、企业权限、机器配置和自动化通知的增量更新；其余候选要么更旧、要么只是本地 harness / 模型 API，未强行纳入。

## 重点动态

过去 24 小时无已验证重点动态。

## 24–72 小时补充

### Devin：托管 Bot、企业控制与自动化通知继续细化

Cognition 的 [Devin 官方 Recent Updates](https://docs.devin.ai/release-notes/overview) 在 **2026-11-27** 记录：群组共享可开启 Bot-to-Bot 通信，Bot 的夜间记忆整理改用专门规则；企业设置中的模型可用性与安全配置页变为可搜索列表，并公开机器配置标签。相邻的 **11 月 26 日** 条目还包括大型组织 service users 分页、共享权限呈现修正、Devin Oncall 响应语言，以及 Automations 通过 v3 API 向 Slack 发送调度状态通知。

这些变化符合 AaaS 定义：它们针对托管 Bot 生命周期、远程机器配置、企业权限与自动化控制面，而非单纯模型能力。官方页只给出日期、没有具体时刻，因此本页将其归入 24–72 小时补充，不声称精确落在某一小时。

## 远程 / 云端 Agent 执行

| 平台 | 本轮结论 | AaaS 边界判断 |
|---|---|---|
| Cognition Devin | 有 24–72h 补充 | 官方 release notes 涉及托管 Bot、机器配置、企业权限与自动化通知，符合 AaaS |
| xAI Grok Bot / Grok Build | 无新增 | 已查官方 news、Bot changelog、Build 文档；最近托管 Bot / cloud-agent 相关更新早于 72 小时，不重复旧背景 |
| OpenAI Codex cloud / Agents | 无新增 | 已查官方 changelog；本轮没有窗口内新的托管执行证据，详见 OpenAI 专题页 |
| Anthropic managed agents / Claude | 无新增 | 已查官方入口；本轮没有窗口内新托管执行证据，详见 Claude 专题页 |
| Google / Microsoft / GitHub / Cloudflare / Replit | 无新增 | 官方渠道未发现窗口内可核实的新托管执行发布 |

## 海外厂商

### Cognition Devin 必查结果

- **托管异步执行 / 环境：** 11 月 27 日条目列出机器配置标签和 Bot 间通信；未见当日新的并发额度或环境定价。
- **企业接入：** 模型可用性、安全配置、service-user 与共享权限均有控制面更新。
- **集成：** 11 月 26 日 Automations 可经 v3 API 向 Slack 发调度通知；Oncall 增加响应语言设置。
- **定价 / 并发：** 官方 blog、release notes 与 billing 入口未发现窗口内调整，不推测未公开额度。

### xAI / Grok 必查结果

已显式检查 Grok Bot 官方新闻与 changelog、Grok Build 文档、远程登录、headless、workflows、cloud-agent 与工具调用相关入口。Grok Bot 本身满足托管 Agent 定义，但其最近可见官方产品动态早于本页 72 小时观察范围；Grok Build 的普通 CLI、模型/API 与本地 headless 能力不因“Agent”字样自动算作 AaaS。本轮因此记为**无新增**，不使用旧文章填充。

### Coding Agent / Harness 云端边界检查

- **Cline、Pi Coding Agent / pi-mono、DeepSeek Harness / DSH：** 已查第一方仓库、release 与文档，未发现窗口内由厂商托管执行生命周期、远程环境、企业控制面、并发或定价的新证据。
- **OpenCode、Aider、Continue、Roo Code：** 已做快速检查；搜索结果中的后台 job、本地服务或第三方托管 fork 不等于供应商提供的 AaaS。Roo Code 的旧 cloud 退场文档也不是本轮新闻。

## 中国市场（ByteDance 优先）

字节 Coze/火山引擎/Doubao/Trae/Seed、阿里 Bailian/Qoder/通义/夸克、腾讯云、百度、华为云码道、智谱、Moonshot/Kimi、MiniMax 与 DeepSeek 均已检查。搜索索引一度把华为云码道“最新动态”标为近期抓取，但页面内相关 Agent Space、定时任务、沙箱与多 Agent 条目实际发布于更早月份；因此不作为今日或近三日更新。未发现可核实的窗口内中国 AaaS 新发布。

## AaaS 与 MaaS / PaaS 边界

- **纳入：** 托管 Bot 的共享与记忆、远程机器配置、企业权限、自动化调度通知，因为平台管理执行与生命周期。
- **不纳入：** 单纯模型版本、模型 API、CLI 本地后台任务、用户自建远程机器、第三方 fork 的“hosted”描述。
- **谨慎项：** 搜索引擎的抓取日期不是发布时间，不能据此将旧文档升级成新动态。

## 日期未确认

无保留项。第二轮发现的中文厂商页面均能确认其实际条目早于观察窗口，因此没有用“日期未确认”掩盖已知的旧日期。

## 未证实传闻

无。未发现满足“来源可追溯、与 AaaS 直接相关”的单源传闻。

## 邻近信号观察池

- 搜索结果出现若干本地 coding harness 的 background job、continuable subagent 与 headless 模式；这些能力可能成为未来云端托管基础，但当前没有供应商托管执行、远程环境或商业控制面的第一方新证据，故不计作 AaaS 动态。
- 模型/API 发布属于 MaaS，除非同时出现托管 Agent 生命周期与远程执行证据；本轮未把普通 Grok、OpenAI 或其他模型更新纳入。

## 趋势判断

本轮唯一可核实补充显示，成熟 AaaS 平台的增量重点仍在企业治理与运维细节：Bot 间协作、机器配置、权限可见性、组织规模下的 API 性能和自动化通知。由于只有一个官方来源且主窗口为空，不据此推断全行业趋势加速。

## 来源链接

1. [Devin Recent Updates（Cognition / Devin Docs）](https://docs.devin.ai/release-notes/overview)

## 采集状态

- **已检查来源：** Cognition/Devin blog、release notes、Automations/Scheduled Sessions/环境/计费/集成文档；xAI news、Grok Bot changelog、Grok Build docs；OpenAI、Anthropic、Google、Microsoft、Replit、GitHub、Cloudflare；Cline、pi-mono、DeepSeek Harness、OpenCode、Aider、Continue、Roo Code；以及中国产品官方入口。
- **失败来源：** X 未登录无法稳定核对完整时间线；部分中国厂商页面只有近期抓取时间而实际条目较旧；部分 GitHub 结果是非官方 fork，已排除。
- **初始候选数：** 4（Devin 官方 release notes、Grok 旧更新、华为云索引候选、第三方 DSH 托管候选）。
- **保留来源数：** 1（Devin 官方 24–72 小时补充）；其余经核查为超窗旧文档或非第一方托管证据。
- **二次补搜：** 是。因过去 24 小时已验证动态为 0，已扩大中英文关键词，并切换到中国厂商更新页、GitHub 第一方仓库与可信二手索引；仍未发现合格的 24 小时新发布。

今日扫描完成，共 **1** 条动态，重点：Devin 在 24–72 小时范围继续完善托管 Bot、企业权限、机器配置与自动化通知；过去 24 小时无已验证 AaaS 新发布。

---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-04T00:00:00+08:00"
updatedAt: "2026-12-04T10:48:00+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "ChatGPT release notes — December 3, 2026"
featuredUrl: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
featuredSummary: "OpenAI 发布 Tax Checkup，并允许有权限的用户直接在 ChatGPT 中可视化编辑插件名称、说明、skills 与参考文件。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-03"
featuredTags: ["ChatGPT","Plugins","Finances","官方更新"]
tags:
  - "观察池"
  - "官方更新"
  - "Agent"
  - "Agents"
  - "Alignment"
  - "API"
  - "ChatGPT"
  - "Codex"
  - "Codex CLI"
  - "Community"
  - "Evals"
  - "Finances"
  - "Hate"
  - "Health alerts"
  - "Hooks"
  - "MCP"
  - "Observability"
  - "OpenAI"
  - "Plugins"
  - "Safety"
  - "Usage limits"
---

## 今日概览

采集窗口：**2026-12-03 10:48 至 2026-12-04 10:48（Asia/Shanghai）**。本轮确认三类官方更新：ChatGPT 增加 Tax Checkup 并允许有权限的用户直接可视化编辑插件；API 平台新增 Health alerts；OpenAI 发布对齐测量方法文章，明确静态评测、训练/部署监控和对抗审计三条证据链及其限制。Codex 稳定 changelog 最新的 0.173.0 标注为 12 月 2 日，已超出主窗口，保留在观察池。社区负面讨论主要围绕 ChatGPT 与 Codex 共用额度后的透明度和消耗感知，以及安全拦截缺少可解释性。

## Tier 1：编码、Agent 与开发者平台

| 产品 / 入口 | 状态 | 本轮结论 |
|---|---|---|
| Codex CLI | 主窗口无新增 | 官方 [ChatGPT & Codex changelog](https://learn.chatgpt.com/docs/changelog) 最新稳定条目为 2026-12-02 的 0.173.0，早于主窗口；近两日内容见观察池。 |
| VS Code / JetBrains 集成 | 无新增 | 官方入口未见窗口内独立发布。 |
| Codex Cloud / remote tasks / PR agents | 无新增 | 官方产品与开发者入口未见窗口内新公告。 |
| ChatGPT agentic mode / dots | 无新增 | 12 月 2 日 dots 扩围早于本轮起点，不重复写成 24 小时事实。 |
| 当前官方 agent-building 产品 | 有新增 | ChatGPT 现在允许具备权限的用户直接打开并可视化编辑插件的名称、说明、skills 与参考文件，见 [ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)。 |
| Responses API | 无新增 | API changelog 未见窗口内 Responses 端点更新。 |
| Agents SDK Python / TypeScript | 无新增 | 官方 Releases 未见窗口内新的稳定版本。 |
| Assistants API 迁移状态 | 无新增 | deprecations / migration 文档未见窗口内变更。 |
| Realtime API | 无新增 | 官方 changelog 未出现窗口内更新。 |
| 当前 GPT / reasoning / Codex 模型家族 | 无新增 | 模型目录与 changelog 未出现窗口内新型号或快照。 |

## Tier 2：ChatGPT 产品面

| 范围 | 状态 | 说明 |
|---|---|---|
| 浏览器 / Operator 类能力、Desktop | 无新增 | 官方 Release Notes 未见窗口内独立更新。 |
| GPTs / GPT Store、Canvas | 无新增 | 未发现可核实的 24 小时更新。 |
| Sora / 视频、Images / DALL·E | 无新增 | 未发现窗口内官方发布。 |
| Voice、Connectors / MCP | 有新增 | 插件可直接在 ChatGPT 中可视化编辑；这是插件管理体验更新，不等同于 MCP 协议变化。 |
| Finances / 消费者工具 | 有新增（美国限定） | [ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) 于 12 月 3 日记录 Tax Checkup：帮助整理报税信息、估算税额与探索可能适用的税收优惠；不会代报税或付款，面向美国部分 Free、Go、Plus、Pro 用户。 |

## Tier 3：企业、安全与行业方案

- **安全 / 对齐研究：**OpenAI 在 [How we measure alignment](https://openai.com/index/how-we-measure-alignment/) 中把证据分为静态评测、训练与部署观察、以及由 Agent 执行的对抗审计；文章同时强调评测感知、环境仿真偏差、监控漏检与外部有效性限制。
- **平台可观测性：**[OpenAI API Changelog](https://developers.openai.com/api/docs/changelog) 记录 12 月 3 日新增 Health alerts，可在指标越阈值或指定事件触发时，通过已配置通知机制提醒平台用户。
- Enterprise、Business、Edu、Gov、Science 其余入口未见窗口内可核实的新发布。

## 官方更新（由新到旧）

### ChatGPT：Tax Checkup 与直接编辑插件

[ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) 的 12 月 3 日条目同时包含两个产品变化。Tax Checkup 是美国限定的报税准备辅助工具，官方明确它不提交报税表、不付款，重要信息仍需用户自行核对；插件编辑则把原本通过对话描述修改的流程补充为可视化编辑器，具有权限的用户可直接改名、改说明、增删 skills 或修订参考文件。

### API 平台：Health alerts

[API Changelog](https://developers.openai.com/api/docs/changelog) 将 Health alerts 标为 12 月 3 日 Feature。它解决的是平台运行指标和事件通知，不是新模型或 Agent 运行时；官方页面未在条目中给出更细的通知渠道、套餐或区域限制，本页不做推断。

### 安全：对齐测量从单一分数扩展为多证据链

[OpenAI 原文](https://openai.com/index/how-we-measure-alignment/) 说明静态评测适合重复比较已知风险，部署观察适合发现真实工具环境中的意外失败，对抗审计则尝试主动诱发低频但严重的问题。文章明确指出三者都存在限制，因此不能把单一评测分数直接等同于真实部署安全。

## Love

本轮没有足够的、窗口内且可重复核验的独立正向社区样本形成趋势判断。官方发布不计作正向用户情绪。

## Hate

- r/OpenAI 的 [统一 ChatGPT / Codex 用量讨论](https://www.reddit.com/r/OpenAI/comments/1yb3gnf/openai_just_merged_chatgpt_and_codex_usage_limits/) 集中质疑共享额度后的总量、消耗换算和用户获益缺乏清晰说明。该帖是社区体验证据，不足以替代官方计费文档。
- r/ChatGPT 的 [Pro 用户安全拦截投诉](https://www.reddit.com/r/ChatGPT/comments/1yc7lpb/at_least_a_few_times_a_week_i_question_why_im/) 描述私有仓库操作被阻止且无法获知具体拒绝原因。它是单一用户样本，能支持“可解释性受挫”这一观察，但不能证明普遍故障。

## 情绪判断

**偏负面，中等偏低置信度。** 两个可访问社区样本分别指向额度透明度和安全拒绝解释；方向一致但样本量小、缺少官方计量细节与系统性调查，因此不外推为全部用户口碑。

## 对比与生态观察

Codex 0.173.0 的 MCP 连接共享、同步 hooks 阻断与 Guardian 策略刷新说明其 harness 继续加强连接复用和执行前控制，但发布日期早于主窗口，只作近两日背景。与 Claude Code、Cline、Pi Coding Agent、DeepSeek Harness / DSH 比较时，本轮没有具名基准或可复现实验，不能声称任何一方追平或超过另一方；开源 harness 的完整扫描见开源专题页。

## 日期未确认

本轮未保留日期未确认条目。只显示搜索引擎抓取时间、而无原始发布时间的候选未被写成 24 小时事实。

## 观察池

- [Codex CLI 0.173.0 官方 changelog](https://learn.chatgpt.com/docs/changelog) 标注 2026-12-02：新增 MCP 连接默认共享、同步命令/MCP hooks 可在 `PreToolUse` 失败时阻断执行、管理员可关闭 daemon 更新，并包含多个 Agents 概览与 Guardian 策略刷新修复。因日期早于主窗口，本页只作近两日补充。
- 统一额度的具体总量与换算仍需以 OpenAI 账户内官方说明为准；社区帖子只能证明用户疑虑存在，不能反向推导计费规则。

## 来源链接

- [ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [OpenAI API Changelog](https://developers.openai.com/api/docs/changelog)
- [How we measure alignment](https://openai.com/index/how-we-measure-alignment/)
- [ChatGPT & Codex changelog](https://learn.chatgpt.com/docs/changelog)
- [Reddit：统一 ChatGPT / Codex 用量讨论](https://www.reddit.com/r/OpenAI/comments/1yb3gnf/openai_just_merged_chatgpt_and_codex_usage_limits/)
- [Reddit：Pro 用户安全拦截投诉](https://www.reddit.com/r/ChatGPT/comments/1yc7lpb/at_least_a_few_times_a_week_i_question_why_im/)

## 采集状态

- 已检查：OpenAI News / Research / Safety、API changelog / deprecations / Agents / Responses / Realtime / 模型目录、ChatGPT 与 Codex changelog、Codex / Agents SDK 官方 GitHub、ChatGPT 各产品面、Developer Community、Reddit、Hacker News、YouTube 与 X 公开入口。
- 失败或受限：X 未登录搜索无法稳定核对时间与互动量；YouTube 未见可交叉验证的新发布；GitHub 部分预发布只有版本号；Reddit 互动量会变化且单帖不可外推。
- 初始候选：14 条；保留来源：6 条。
- 二次补搜：否（最终来源非 0）。

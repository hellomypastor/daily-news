---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-11-29T00:00:00+08:00"
updatedAt: "2026-11-29T18:55:41+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTags: []
tags:
  - "二手来源"
  - "较旧背景"
  - "日期未确认"
  - "预发布"
  - "Agent"
  - "Agents SDK"
  - "ChatGPT"
  - "Codex"
  - "OpenAI"
  - "Sandbox"
---

## 今日概览

采集窗口为 **2026-11-28 18:55 至 2026-11-29 18:55（Asia/Shanghai）**。本轮在 OpenAI 官方新闻、ChatGPT/Codex 更新记录、API changelog 与官方 GitHub release 中，**未发现能确认落在过去 24 小时内的新产品发布或稳定版更新**。保留下方两个较旧官方工程信号和一个原始日期未核实的活动候选，避免把窗口外内容包装成今日新闻。

## Tier 1：编码、Agent 与开发者平台

| 产品/入口 | 本轮状态 | 核查结果 |
|---|---|---|
| Codex CLI | 无新增 | 官方 GitHub 最新可见条目是 0.174.0-alpha.9，发布时间已早于本轮 24 小时窗口，见“较旧背景” |
| VS Code / JetBrains 集成 | 无新增 | 官方 changelog 与文档未见窗口内更新 |
| Codex cloud / remote tasks / PR agents | 无新增 | 官方新闻、Codex changelog 未见窗口内新公告 |
| ChatGPT agentic mode / Work | 无新增 | ChatGPT release notes 最新可核实条目早于窗口 |
| Agents API / agent-building products | 无新增 | API changelog 未见 11 月 28–29 日条目 |
| Responses API | 无新增 | API changelog 最新可见更新为 11 月 24 日 |
| Agents SDK Python | 无新增 | 最新稳定 release v0.26.0 发布于 11 月 24 日，见“较旧背景” |
| Agents SDK TypeScript | 无新增 | 官方 GitHub release 最新可见版本早于窗口 |
| Assistants API 迁移/弃用 | 无新增 | 官方 changelog 与弃用文档未见窗口内状态变化 |
| Realtime / Live API | 无新增 | 官方 API changelog 未见窗口内新条目 |
| GPT / reasoning / Codex 模型族 | 无新增 | 未发现窗口内官方模型发布；不采用第三方预测补位 |

## Tier 2：终端产品与多模态

浏览器能力、桌面应用、GPTs/GPT Store、Canvas、Sora/视频、GPT Image/DALL·E、语音和 Connectors/MCP 均已检查；官方更新记录未显示窗口内新增，因此合并记为 **无新增**。

## Tier 3：企业、安全与行业方案

Enterprise、Business、Edu、Gov、Science、安全与行业方案入口均已检查，未发现过去 24 小时内可核实的新公告。11 月 24 日 API changelog 中的 Healthcare 模型配置已超出窗口，本页不重复作为今日动态。

## 官方更新（过去 24 小时）

本轮为空。此处“为空”仅表示公开官方入口未发现符合时间窗口的项目，不代表产品后台没有灰度变化。

## Love

本轮没有采集到同时满足“过去 24 小时、可打开原帖、可核对时间”的正向社区样本；官方发布不计作正向口碑。

## Hate

本轮没有采集到同时满足上述证据要求的负向社区样本。搜索结果出现若干更早的额度与版本讨论，但为避免将旧讨论误报为今日情绪，未纳入结论。

## 情绪判断

**中性、低置信度。** 证据基础仅是官方渠道在窗口内无新增，以及未获得合格的新鲜社区样本；这不足以推断用户满意度升降。

## 对比与 Coding Agent 观察

本轮未见可复现评测或具名基准支持 Codex 与 Claude Code、Cline、Pi Coding Agent、DeepSeek Harness/DSH、Cursor 等工具之间出现新的“追平/超过”结论。产品级全量扫描留给开源专题页。

## 较旧背景（不计作 24 小时更新）

- [Codex 0.174.0-alpha.9](https://github.com/openai/codex/releases/tag/rust-v0.174.0-alpha.9) 于 **2026-11-28 00:56 +08:00** 发布，距本轮截止约 42 小时。官方 release 正文只有版本标识，没有变更清单，因此只能确认预发布版本存在，不能据此推断功能变化。
- [OpenAI Agents SDK Python v0.26.0](https://github.com/openai/openai-agents-python/releases/tag/v0.26.0) 于 **2026-11-24 11:15 +08:00** 发布。官方说明涵盖 Docker sandbox 权限收紧、Realtime guardrail/追踪、MCP metadata 优先级和 Codex 工具本地图片授权等工程变更；它是有价值的升级背景，但不是今日新闻。

## 日期未确认

- 二手周报 [AI Engineer Code Summit：OpenAI on New Ways of Working With Codex](https://newruntime.com/weeks/2026-w48/) 将活动列在 11 月 28 日，并称内容涉及桌面、CLI、云端与 API 的共享 Agent harness。当前未找到可核实发布时间的 OpenAI 原始活动页或录像，故仅作为**日期未确认的二手候选**，不把其中概括当成官方新发布。

## 观察池

- Codex 0.174.0-alpha.9 是预发布版本且缺少 release notes；若后续出现稳定版或官方 changelog，应重新核对实际功能差异。
- API changelog、ChatGPT release notes 与 Codex changelog 的公开更新时间并不保证覆盖所有灰度实验；本页不根据界面传闻推断上线范围。

## 来源链接

1. [Codex 0.174.0-alpha.9（OpenAI GitHub）](https://github.com/openai/codex/releases/tag/rust-v0.174.0-alpha.9)
2. [OpenAI Agents SDK Python v0.26.0（OpenAI GitHub）](https://github.com/openai/openai-agents-python/releases/tag/v0.26.0)
3. [AI Engineer Code Summit 候选记录（New Runtime，二手）](https://newruntime.com/weeks/2026-w48/)

## 采集状态

- **已检查来源：** OpenAI News/Index、API changelog、ChatGPT release notes、ChatGPT & Codex changelog、Codex blog、Codex 与 Agents SDK 官方 GitHub releases、Agents SDK 文档、模型/弃用文档、OpenAI Developer Community、Reddit、Hacker News、OpenAI YouTube。
- **失败来源：** X 未登录状态无法稳定核对完整时间线与互动量；Developer Community 搜索索引未返回可确认的窗口内新帖；Codex alpha release 正文缺少变更说明。
- **初始候选数：** 3。
- **保留来源数：** 3（0 条 24 小时内已验证更新；2 条较旧官方背景；1 条日期未确认二手候选）。
- **二次补搜：** 否。最终 sources 不为 0；且已补查 GitHub、社区和二手周报，但没有把它们误记为 24 小时官方更新。

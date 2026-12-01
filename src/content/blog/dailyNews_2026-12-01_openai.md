---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-01T00:00:00+08:00"
updatedAt: "2026-12-01T10:42:38+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "Safety for agent workflows"
featuredUrl: "https://developers.openai.com/api/docs/guides/agent-builder-safety"
featuredSummary: "官方文档确认 Agent Builder 已于 2026-11-30 关闭，并给出迁移后的安全检查重点。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-11-30 +08:00"
featuredTags: ["Agent Builder","Agents SDK","安全"]
featuredImage: "https://developers.openai.com/og/api/docs/guides/agent-builder-safety.png"
featuredImageAlt: "OpenAI 开发者文档中 Agent Builder 安全迁移指南的分享图"
featuredImageCaption: "图片来源：OpenAI Developers"
tags:
  - "安全"
  - "观察池"
  - "社区口碑"
  - "预发布"
  - "Agent"
  - "Agent Builder"
  - "Agents SDK"
  - "ChatGPT"
  - "CLI"
  - "Codex"
  - "OpenAI"
  - "Python"
  - "Realtime"
  - "TypeScript"
---

## 今日概览

采集窗口：2026-11-30 10:42 至 2026-12-01 10:42（Asia/Shanghai）。本轮确认 5 组可报告动态：OpenAI Agent Builder 已在 11 月 30 日按计划关闭；Agents SDK Python 与 TypeScript 同日更新；Codex CLI 连续发布两个 0.174.0 alpha 预览构建。ChatGPT、模型与 API 官方更新页在窗口内没有新的正式发布。

## Tier 1：编码、Agent 与开发者平台

| 产品/入口 | 状态 | 本轮结论 |
|---|---|---|
| Codex CLI | **有新增（预发布）** | `0.174.0-alpha.10` 与 `0.174.0-alpha.11` 在窗口内发布，但 release notes 仅标注版本号，不能据此推断具体功能。 |
| VS Code / JetBrains 集成 | 无新增 | 官方发布与文档入口未见窗口内独立更新。 |
| Codex cloud / remote tasks / PR agents | 无新增 | 未见窗口内新的正式公告。 |
| ChatGPT agentic mode | 无新增 | Release Notes 未出现窗口内条目。 |
| Agent Builder | **已关闭** | 官方文档确认 2026-11-30 关闭，并要求迁移后重新检查步骤间数据、工具权限和人工审批边界。 |
| Responses API | 无新增 | API Changelog 的 11 月最新条目止于 11 月 17 日。 |
| Agents SDK Python | **v0.26.1** | 修复续接/压缩、SQLite 分支、结构化输出、流式函数选择与语音分句等兼容性问题。 |
| Agents SDK TypeScript | **v0.23.0** | 核心、Realtime、OpenAI 适配与扩展包同步更新；顶层包说明强调保留嵌套 response usage 细节。 |
| Assistants API 迁移 | 无新增 | 本轮未发现新的迁移时间线变更；以当前官方 deprecations 文档为准。 |
| Realtime API | 有维护性更新 | Python SDK 修复 Twilio 示例依赖与中日韩语句在语音轮次结束前的流式切分。 |
| GPT / reasoning / Codex 模型家族 | 无新增 | 官方模型与 ChatGPT Release Notes 未见窗口内发布。 |

## Tier 2：ChatGPT 体验与多模态

| 范围 | 状态 |
|---|---|
| 浏览器 / Operator 类能力、桌面端 | 无新增 |
| GPTs / GPT Store、Canvas | 无新增 |
| Sora / 视频、GPT Image / DALL·E | 无新增 |
| Voice | SDK 维护性更新；ChatGPT 产品侧无新增 |
| Connectors / MCP | 无新增 |

## Tier 3：企业、教育、安全与行业方案

本轮未发现 Enterprise、Business、Edu、Gov、Science 或行业方案在窗口内的新正式发布。Agent Builder 关闭属于开发者平台迁移事件，其安全文档特别提醒：迁移不能只复制流程，还要复核不可信输入如何跨步骤传播、每个工具能看到什么数据，以及敏感操作由谁审批。

## 官方更新（从新到旧）

### Codex CLI 0.174.0 alpha 连续预发布

- 12 月 1 日 09:20（上海时间），Codex 发布 [`0.174.0-alpha.11`](https://github.com/openai/codex/releases/tag/rust-v0.174.0-alpha.11)。
- 12 月 1 日 07:02（上海时间），Codex 发布 [`0.174.0-alpha.10`](https://github.com/openai/codex/releases/tag/rust-v0.174.0-alpha.10)。

两项都是预发布，且官方 release notes 没有列出功能差异，因此这里只记录版本与时间，不把仓库提交猜测成面向用户的能力。

### Agents SDK Python v0.26.1

[`openai-agents-python v0.26.1`](https://github.com/openai/openai-agents-python/releases/tag/v0.26.1) 于 12 月 1 日 02:53（上海时间）发布。它是兼容性补丁：避免占位 response ID 进入续接与压缩，修正 SQLite memory 分支复制，保留流式 Chat Completions 的具名函数选择，并改善递归结构化输出与语音分句。官方 release review 将升级风险评为低且称无需应用迁移，但 live provider 不在该轮兼容性检查范围内。

### Agents SDK TypeScript v0.23.0

[`@openai/agents@0.23.0`](https://github.com/openai/openai-agents-js/releases/tag/%40openai/agents%400.23.0) 于 12 月 1 日 03:08（上海时间）发布；相关 core、OpenAI、Realtime 与 extensions 包同步到 0.23.0。顶层 release notes 明确提到依赖更新与嵌套 response usage 细节保留，属于 SDK 维护升级。

### Agent Builder 按计划关闭

OpenAI 官方 [`Safety for agent workflows`](https://developers.openai.com/api/docs/guides/agent-builder-safety) 页面已改为过去时，确认 Agent Builder 于 2026-11-30 关闭，并指向迁移指南。对现有工作流，重要的不只是改用 Agents SDK：还应回归测试每个 handoff 的不可信输入、工具数据暴露面与人工审批点。

<figure class="source-image">
  <a href="https://developers.openai.com/api/docs/guides/agent-builder-safety"><img src="https://developers.openai.com/og/api/docs/guides/agent-builder-safety.png" alt="OpenAI 开发者文档中 Agent Builder 安全迁移指南的分享图" loading="lazy" /></a>
  <figcaption><a href="https://developers.openai.com/api/docs/guides/agent-builder-safety">图片来源：OpenAI Developers</a></figcaption>
</figure>

## Love

- SDK 维护仍活跃：Python 与 TypeScript 两条官方 release 线在同一窗口更新，Python 补丁覆盖会话续接、memory、结构化输出与 voice 等真实运行边界。
- 本轮没有找到足够近期、可核验互动量的独立社区正向样本，因此不把官方发布本身计作正面口碑。

## Hate

- Agent Builder 关闭带来明确迁移成本。一个 11 月 30 日的公开 Reddit 转帖以“关闭并迫使开发者迁移”为标题，但仅有 [1 个赞](https://www.reddit.com/r/TugaTech/comments/1y98gr5/openai_encerra_o_agent_builder_após_14_meses_e/)，样本极弱，只能作为负面信号，不能代表整体用户态度。

## 口碑判断

**混合、低置信度。** 可核实的产品事实主要来自官方 SDK 发布与 Agent Builder 关闭；公开社区在窗口内可访问样本太少。工程侧信号偏正面（维护密度与修复面），平台稳定性情绪偏负面（可视化工作流迁移），但不足以量化总体情绪。

## 对比与生产力观察

Codex 本轮是高频 alpha 构建而非带完整说明的稳定版；OpenAI Agents SDK 则以会话状态、memory、工具选择和实时语音等底层可靠性为主。没有具名评测或可复现实验支持 Codex 与 Claude Code、Cline、Pi Coding Agent、DeepSeek Harness/DSH、Cursor 的性能高下结论；相关 harness 的完整更新留给开源专题页。

## 日期未确认

无。进入正文的条目均能从官方发布页核对日期；未能确认日期的搜索摘要未进入事实区。

## 观察池

- Agent Builder 关闭后的迁移反馈值得继续跟踪，特别是 ChatKit 集成、既有 workflow 导出与审批控制的实际迁移摩擦。当前窗口没有足量一手用户样本。
- Codex `0.174.0-alpha.10/.11` 没有详细 release notes；待后续稳定版 changelog 才能确认用户可见变化。

## 来源链接

1. [OpenAI：Agent workflow 安全与 Agent Builder 关闭](https://developers.openai.com/api/docs/guides/agent-builder-safety)
2. [Codex 0.174.0-alpha.11](https://github.com/openai/codex/releases/tag/rust-v0.174.0-alpha.11)
3. [Codex 0.174.0-alpha.10](https://github.com/openai/codex/releases/tag/rust-v0.174.0-alpha.10)
4. [OpenAI Agents SDK Python v0.26.1](https://github.com/openai/openai-agents-python/releases/tag/v0.26.1)
5. [OpenAI Agents SDK TypeScript v0.23.0](https://github.com/openai/openai-agents-js/releases/tag/%40openai/agents%400.23.0)
6. [Reddit：Agent Builder 关闭转帖（弱样本）](https://www.reddit.com/r/TugaTech/comments/1y98gr5/openai_encerra_o_agent_builder_após_14_meses_e/)

## 采集状态

- 已检查：OpenAI News/Research、API Changelog/Deprecations/开发者文档、ChatGPT Release Notes、Codex Blog、Codex 与两套 Agents SDK GitHub releases，以及 Reddit、HN、X、YouTube 的公开入口。
- 失败/受限：X 无法稳定获取完整公开时间线与互动量；YouTube 未发现可由官方交叉验证的新发布；GitHub 网页 release notes 偶发加载失败，已改用 GitHub 官方 API。
- 初始候选 11 条；合并同一 SDK 包组并剔除越窗重复后，保留 6 个来源、5 组动态。
- 最终来源不为 0，未触发二次补搜（`secondPass=false`）。

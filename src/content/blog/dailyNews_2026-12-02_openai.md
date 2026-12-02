---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-02T00:00:00+08:00"
updatedAt: "2026-12-02T10:46:49+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "Codex 0.173.0"
featuredUrl: "https://github.com/openai/codex/releases/tag/rust-v0.173.0"
featuredSummary: "稳定版加入可阻断工具执行的失败 hook、MCP 连接共享、企业 daemon 更新策略，并修复 Cloud thread 与 Guardian 策略刷新。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-02 10:16 +08:00"
featuredTags: ["Codex","CLI","MCP","安全"]
featuredImage: "https://opengraph.githubassets.com/2026-12-02/openai/codex"
featuredImageAlt: "OpenAI Codex GitHub 仓库的官方分享图"
featuredImageCaption: "图片来源：OpenAI GitHub"
tags:
  - "安全"
  - "额度"
  - "观察池"
  - "模型关闭"
  - "日期未确认"
  - "社区口碑"
  - "预发布"
  - "Agent"
  - "Agents SDK"
  - "ChatGPT"
  - "CLI"
  - "Codex"
  - "GPT Image"
  - "MCP"
  - "OpenAI"
  - "Python"
  - "TypeScript"
---

## 今日概览

采集窗口：2026-12-01 10:46 至 2026-12-02 10:46（Asia/Shanghai）。本轮确认 4 组可报告动态：Codex CLI 发布 `0.173.0` 稳定版并继续推进 `0.174.0` alpha；Agents SDK Python `v0.26.2` 与 TypeScript `0.23.1` 均修复工具审批决策相关风险。ChatGPT Release Notes、OpenAI News 与 API Changelog 在窗口内没有新的正式发布。

## Tier 1：编码、Agent 与开发者平台

| 产品/入口 | 状态 | 本轮结论 |
|---|---|---|
| Codex CLI | **0.173.0 稳定版** | 增加 MCP 连接共享、可阻断工具执行的失败 hook、企业禁用 daemon 更新策略、OAuth 自动发现，并修复 Cloud thread、Guardian 策略与 WebSocket 错误反馈。 |
| VS Code / JetBrains 集成 | 无新增 | 官方发布与文档入口未见窗口内独立更新。 |
| Codex cloud / remote tasks / PR agents | **维护性更新** | 0.173.0 修复 Agents overview 中 Cloud thread 名称、状态和未读标记的刷新；未见新的商业化或可用区公告。 |
| ChatGPT agentic mode | 无新增 | ChatGPT Release Notes 未出现窗口内条目。 |
| Agent Builder / 当前 Agent 构建入口 | 无新增 | 本轮未发现新的迁移或产品公告。 |
| Responses API | 无新增 | API Changelog 在窗口内无新条目。 |
| Agents SDK Python | **v0.26.2** | 修复工具审批默认值变化后误执行此前被拒绝调用的风险，并覆盖 handoff guardrail、session、sandbox 恢复与 Chat Completions 兼容性。 |
| Agents SDK TypeScript | **v0.23.1** | patch notes 致谢同一风险披露并更新 core、Realtime 与 OpenAI 适配依赖。 |
| Assistants API 迁移 | 无新增 | 未发现新的弃用或迁移时间线变化；继续以官方 deprecations 页为准。 |
| Realtime API | 维护性更新 | TypeScript Realtime 包随 0.23.1 更新；未见独立 API 发布。 |
| GPT / reasoning / Codex 模型家族 | 无新增 | 官方模型与 ChatGPT Release Notes 未见窗口内新模型。 |

## Tier 2：ChatGPT 体验与多模态

| 范围 | 状态 |
|---|---|
| 浏览器 / Operator 类能力、桌面端 | 无新增 |
| GPTs / GPT Store、Canvas | 无新增 |
| Sora / 视频 | 无新增 |
| GPT Image / DALL·E | **日期粒度候选**：官方模型页显示 `chatgpt-image-latest` 于 12 月 1 日关闭，但未给出时分，列入“日期未确认”而不当作窗口内确定事件。 |
| Voice | 无新增 |
| Connectors / MCP | Codex 0.173.0 默认共享 MCP 连接并兼容要求以 `initialize` 作为首请求的旧本地服务器；ChatGPT 产品侧无新增。 |

## Tier 3：企业、教育、安全与行业方案

本轮未发现 Enterprise、Business、Edu、Gov、Science 或行业方案在窗口内的新正式发布。Codex 0.173.0 的企业控制面有两项实质变化：管理员可通过托管策略禁用 daemon 的计划与手动更新；运行中的 thread 在重载配置或账号变化后会获取更新后的审批要求与 Guardian 策略。

## 官方更新（从新到旧）

### Codex CLI 0.173.0

[`Codex 0.173.0`](https://github.com/openai/codex/releases/tag/rust-v0.173.0) 于 12 月 2 日 10:16（上海时间）发布。对 Agent 工程最重要的不是终端渲染改进，而是三类执行边界：MCP 连接默认共享且增强旧服务器兼容；同步 command / MCP hook 可把 `onFailure` 设为 `block`，让失败的 `PreToolUse` 检查阻止工具运行；托管策略可以关闭 daemon 更新。Cloud thread 刷新、运行中审批/Guardian 策略刷新及 WebSocket 拒绝原因反馈也得到修复。

<figure class="source-image">
  <a href="https://github.com/openai/codex/releases/tag/rust-v0.173.0"><img src="https://opengraph.githubassets.com/2026-12-02/openai/codex" alt="OpenAI Codex GitHub 仓库的官方分享图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/openai/codex/releases/tag/rust-v0.173.0">图片来源：OpenAI GitHub</a></figcaption>
</figure>

### Codex 0.174.0 alpha 构建链

窗口内还出现 `alpha.12` 至 `alpha.17` 多个预发布；以最新的 [`0.174.0-alpha.17`](https://github.com/openai/codex/releases/tag/rust-v0.174.0-alpha.17) 作为构建链代表记录。该预发布页没有独立功能说明，因此不从版本频率推断用户可见能力，等待后续稳定版 changelog。

### Agents SDK Python v0.26.2

[`openai-agents-python v0.26.2`](https://github.com/openai/openai-agents-python/releases/tag/v0.26.2) 于 12 月 2 日 02:40（上海时间）发布。官方特别致谢外部披露者：当工具审批默认值变化时，此前被拒绝的调用存在重新执行风险；补丁保存逐次审批决策。release review 还覆盖接收方 handoff input guardrail、session window、Cloudflare sandbox hydrate 重试、Chat Completions token 参数与内容过滤兼容性。

### Agents SDK TypeScript 0.23.1

[`@openai/agents@0.23.1`](https://github.com/openai/openai-agents-js/releases/tag/%40openai/agents%400.23.1) 于 12 月 2 日 02:17（上海时间）发布。说明同样点名工具审批默认值变化风险，并同步更新 core、Realtime 与 OpenAI 适配包。由于顶层 notes 主要是依赖传播，本页不猜测未明确列出的行为变化。

## Love

- Codex 0.173.0 给出了完整稳定版说明，工具 hook 阻断、MCP 兼容和企业策略都直接触及 Agent 的可控执行。
- 两套 Agents SDK 在同一窗口修复同类审批风险，并公开致谢披露者，是比单纯版本频率更有意义的维护信号。官方发布本身不计作社区正面口碑。

## Hate

- 一个仍可访问的 [r/codex 讨论](https://www.reddit.com/r/codex/comments/1y9wxmm/whats_happening_to_codex/) 集中抱怨额度重置、banked usage 到期与规则沟通，主帖约 42 赞；但评论中的适用套餐、是否累计等说法没有 OpenAI 官方确认，只能作为负面社区信号。

## 口碑判断

**工程维护偏正面、额度沟通偏负面，整体中低置信度。** 官方证据显示 Codex 与 SDK 的执行控制、安全修复活跃；社区可访问样本主要围绕额度重置，且关键政策细节缺少官方交叉验证，不能外推为全部用户体验。

## 对比与生产力观察

Codex 本轮稳定版强化的是工具执行边界、MCP 复用、Cloud thread 状态和企业策略；Agents SDK 则补齐跨暂停/恢复的审批语义。没有具名评测或可复现实验支持 Codex 与 Claude Code、Cline、Pi Coding Agent、DeepSeek Harness/DSH、Cursor 的性能高下结论；相关 harness 的完整更新留给开源专题页。

## 日期未确认

- OpenAI 官方 [`chatgpt-image-latest` 模型页](https://developers.openai.com/api/docs/models/chatgpt-image-latest?site_locale=en) 显示该模型于 2026-12-01 关闭，并建议 Image API 改用 GPT-Image-2.6 Sunburst 或 Flare。页面只给日期、没有时分，无法确认是否落在本轮 10:46 之后，因此不列为已确认的 24 小时事件。

## 观察池

- r/codex 的额度重置讨论包含大量互相矛盾的用户推测；继续等待 OpenAI 帮助页或官方账号给出可核对的套餐、重置与累计规则。
- `0.174.0-alpha.12` 至 `.17` 的 release 页缺少逐版说明；待稳定版发布后再归纳实际变化。

## 来源链接

1. [OpenAI Codex 0.173.0](https://github.com/openai/codex/releases/tag/rust-v0.173.0)
2. [OpenAI Codex 0.174.0-alpha.17](https://github.com/openai/codex/releases/tag/rust-v0.174.0-alpha.17)
3. [OpenAI Agents SDK Python v0.26.2](https://github.com/openai/openai-agents-python/releases/tag/v0.26.2)
4. [OpenAI Agents SDK TypeScript 0.23.1](https://github.com/openai/openai-agents-js/releases/tag/%40openai/agents%400.23.1)
5. [OpenAI：chatgpt-image-latest 模型页](https://developers.openai.com/api/docs/models/chatgpt-image-latest?site_locale=en)
6. [Reddit r/codex：额度重置讨论](https://www.reddit.com/r/codex/comments/1y9wxmm/whats_happening_to_codex/)

## 采集状态

- 已检查：OpenAI News/Research/Events、API Changelog/Deprecations/模型与 Agent 文档、ChatGPT Release Notes、Plugin UI Changelog、Codex Blog、Codex 与两套 Agents SDK GitHub releases，以及 Reddit、HN、X、YouTube 的公开入口。
- 失败/受限：X 无法稳定取得完整时间线与互动量；YouTube 未发现可由官方交叉验证的新发布；部分 GitHub 网页加载不稳定，已改用 GitHub 官方 API；被删除的 Reddit 帖子未作为证据。
- 初始候选 12 条；合并同一 SDK 包组与连续 alpha 构建后，保留 6 个来源、4 组已确认动态和 1 条日期未确认候选。
- 最终来源不为 0，未触发二次补搜（`secondPass=false`）。

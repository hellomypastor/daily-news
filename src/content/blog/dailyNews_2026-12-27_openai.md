---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-27T00:00:00+08:00"
updatedAt: "2026-12-27T12:41:30+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "openai/codex release rust-v0.181.0-alpha.25"
featuredUrl: "https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.25"
featuredSummary: "Codex CLI 预发布版 rust-v0.181.0-alpha.25，较 alpha.22 累积 24 个提交，涵盖 TUI 侧栏文件夹直达、/status 小于 1 credit 显示与多项 TS/Python SDK 修复。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-27 10:52 +08:00"
featuredTags: ["OpenAI","Codex","CLI","Release"]
featuredImage: "https://opengraph.githubassets.com/8586bef39632d3d7512d3edaa894fa1f1e2757520d0c970ebbf1d0efadbb39c0/openai/codex/releases/tag/rust-v0.181.0-alpha.25"
featuredImageAlt: "openai/codex rust-v0.181.0-alpha.25 release card on GitHub"
featuredImageCaption: "图片来源：GitHub（openai/codex 预发布版 rust-v0.181.0-alpha.25，2026-12-27）"
tags:
  - "观察池"
  - "日期未确认"
  - "未证实传闻"
  - "Agent"
  - "Agents SDK"
  - "Alignment"
  - "Benchmark"
  - "Bug"
  - "Business"
  - "ChatGPT"
  - "Claude Code"
  - "CLI"
  - "Codex"
  - "Codex Security"
  - "Community"
  - "Comparison"
  - "Cookbook"
  - "Cursor"
  - "Daybreak"
  - "Decisions API"
  - "DeepSeek Harness"
  - "Deprecation"
  - "Docs"
  - "GPT-5.6 Sol"
  - "GPT-6 Luna"
  - "GPT-6.3 Astra"
  - "Guardrails"
  - "MCP"
  - "Models"
  - "Multimodal"
  - "Official"
  - "OpenAI"
  - "OpenCode"
  - "Pricing"
  - "Python"
  - "Quota"
  - "Realtime API"
  - "Reasoning"
  - "Release"
  - "Reset"
  - "Responses API"
  - "Safety"
  - "SDK"
  - "Security"
  - "Sentiment"
  - "Show HN"
  - "Sol"
  - "Status"
  - "Tunnel"
  - "TypeScript"
  - "Usage Limits"
  - "Voice"
---

## 今日概览

统计窗口：`2026-12-26 11:00` – `2026-12-27 11:00 +08:00`（UTC `2026-12-26T03:00:00Z` – `2026-12-27T03:00:00Z`）。过去 24 小时 OpenAI 官网新闻与 ChatGPT / API changelog 无新公告，但工程仓库与社区高热持续：

1. **Codex CLI 与 Agents SDK 密集提交**：`openai/codex` 连发 [`rust-v0.181.0-alpha.23`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.23)、[`alpha.24`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.24) 与 [`alpha.25`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.25)，并合入 SDK 线程队列、结构化失败与插件 MCP API Key 保留；`openai-agents-js` [`#3162`](https://github.com/openai/openai-agents-js/pull/3162) 将默认模型切换至 **`gpt-6-luna`**；`codex-security` 合入 44 个提交（含 6.2/6.3 成本估算）。
2. **圣诞额度重置与“静默降级/缩水”争议**：Tibo 补齐第二轮重置并预告 `12-28 08:00 +08:00` 前有第三轮（Business 席位漏发投诉上升）；GitHub 社区出现 `did-it-shrink` 额度审计与 20,179 次 `gpt-6.3-astra` 推理 token 统计，官方均尚未确认。
3. **跨渠道补充**：已合并 X 渠道关于 [`@thsottiaux`](https://x.com/thsottiaux/status/2136595292728484104) 预告、`haylo-alpha`/`hanova-alpha` 内测传闻（`未证实传闻`）、[`@nfusi`](https://x.com/nfusi/status/2136493754932400520) 蛋白评测跳过提示，以及 HN `Show HN: Rex-agent`。

<figure class="source-image">
  <a href="https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.25"><img src="https://opengraph.githubassets.com/8586bef39632d3d7512d3edaa894fa1f1e2757520d0c970ebbf1d0efadbb39c0/openai/codex/releases/tag/rust-v0.181.0-alpha.25" alt="openai/codex rust-v0.181.0-alpha.25 release card on GitHub" loading="lazy" /></a>
  <figcaption><a href="https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.25">图片来源：GitHub（openai/codex 预发布版 rust-v0.181.0-alpha.25，2026-12-27）</a></figcaption>
</figure>

## Tier 1 状态表（逐项单列）

| 监测项 | 状态 | 24h 内最新进展 / 核验基线 |
| --- | --- | --- |
| **Codex CLI** | **有更新（3 个预发布）** | 窗口内发 [`alpha.23`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.23)（12-26 19:25）、[`alpha.24`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.24)（12-27 09:07）、[`alpha.25`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.25)（12-27 10:52）；稳定版仍为 `rust-v0.180.0`（12-23）。切版后另合入 [`#71026`](https://github.com/openai/codex/pull/71026)、[`#71015`](https://github.com/openai/codex/pull/71015)、[`#71014`](https://github.com/openai/codex/pull/71014)。 |
| **VS Code / JetBrains 集成** | 无新增 | 无官方扩展新公告；`codex/changelog` 最新仍为 12-23 `0.180.0`。 |
| **Codex 云端/远程任务与 PR Agent** | 无新增官方公告 | 仅含 SDK 冷恢复租户隔离测试与延迟订阅恢复等内部提交。 |
| **ChatGPT Agentic 模式（含 Dots）** | 无新增官方公告（社区高热） | Release notes 最新仍为 12-23 声音生成与 12-22 Dots；社区集中讨论共享额度与主动唤醒机制（[`Forum 1448827`](https://community.openai.com/t/mcp-events-woke-an-eligible-conversation-without-a-user-message-reliability-and-best-practices/1448827)）。 |
| **官方 Agent 构建产品** | 有仓库维护提交 | `openai-guardrails-python` 合入 5 提交（含 [`#191`](https://github.com/openai/openai-guardrails-python/commit/d4813cc3a243ee01be3f751a762e5e055555ef5b)）；`openai-chatkit-advanced-samples` 合入 4 提交；`tunnel-client` 同步 [`3d5bdb3`](https://github.com/openai/tunnel-client/commit/3d5bdb319bbb148c3fb0490b9a716c171ad14377)。 |
| **Responses API** | 无新增官方 changelog | 最新仍为 12-21 `gpt-6.2-cyber`；`openai-cookbook` 活跃（[`c5595c0`](https://github.com/openai/openai-cookbook/commit/c5595c03d2fa8b1e140b9ad1209c436adacd1b4c)，共 67 提交）。 |
| **Agents SDK（Python / TypeScript）** | **有重要更新** | **TS/JS**：[`#3162`](https://github.com/openai/openai-agents-js/pull/3162) 默认模型切至 `gpt-6-luna`；[`#3159`](https://github.com/openai/openai-agents-js/commit/8d091bd45c637693a5fcf6b00fbb0495b0ad1a4c) 拒重复 item ID。**Python**：[`#7032`](https://github.com/openai/openai-agents-python/pull/7032) 印地/孟加拉语句尾流式切分，[`#7033`](https://github.com/openai/openai-agents-python/pull/7033) 补齐 0.30.0 恢复与重试文档。 |
| **Assistants API 弃用/迁移状态** | 状态未变（已停服） | 官方迁移文档确认已于 `2026-08-26` 正式停服；近期即将弃用项仍为 `tts-1`（`2027-01-06` 停服）。 |
| **Realtime API（含 GPT-Live）** | 无新增官方公告 | 官方最新仍为 `2026-12-18 gpt-live-1.2`；相关示例仓有例行维护提交。 |
| **GPT / 推理 / Codex 模型家族** | 无新官方发布 | 主力矩阵：`gpt-6.3-astra`（\$8/\$40）、`gpt-6.2-sol`（\$2/\$10）、`gpt-6.1-terra`（\$1/\$5）、`gpt-6-luna`（\$0.1/\$0.5）。`GPT-6.3 Sol` 公开状态仍 **未确认**（见未证实传闻）。 |

## Tier 2 能力状态表

| 监测项 | 状态 | 备注 |
| --- | --- | --- |
| **MCP / Connectors** | 社区讨论新增（官方无新公告） | `tunnel-client` 同步更新（[`3d5bdb3`](https://github.com/openai/tunnel-client/commit/3d5bdb319bbb148c3fb0490b9a716c171ad14377)）；[`Forum 1448827`](https://community.openai.com/t/mcp-events-woke-an-eligible-conversation-without-a-user-message-reliability-and-best-practices/1448827) 询问 MCP Events 主动唤醒对话契约。 |
| **Desktop / Browser / Operator / GPTs / Canvas / Sora / GPT Image / Voice** | 无新增官方公告 | 无新发版；[status.openai.com](https://status.openai.com/) 显示 fully operational。 |

## Tier 3（Enterprise / Business / Edu / Gov / Science / 安全）

- **Codex Security 工程活跃**：最新稳定版仍为 `v0.17.0`（12-23），但窗口内合入 44 个提交，重点含 [`#4337`](https://github.com/openai/codex-security/pull/4337)（补齐 GPT-6.2/6.3 Astra、6.1 Terra、6.2 Cyber 成本估算）及 [`03232c0 (#4378)`](https://github.com/openai/codex-security/commit/03232c0df66064b74f604c3b7ec3bf42a656e9db)（扩展 GitHub advisory 版本范围校验与凭证隔离）。
- **Enterprise / Business / Edu**：官方 Release Notes 顶部仍为 `2026-12-22`；[CellCog](https://cellcog.ai/blog/codex-holiday-usage-reset/) 汇总称大量 Business 席位反映未收到 12-26 第二轮重置。
- **行业媒体**：Fortune 刊出 Greg Brockman 访谈涉及二进制扫描服务与潜在 2027 IPO 节奏（正文被拦截，未列入正源）。

## 官方与工程更新（按时间倒序）

1. **`2026-12-27 10:54 +08:00`** — `openai/openai-cookbook` [`c5595c0`](https://github.com/openai/openai-cookbook/commit/c5595c03d2fa8b1e140b9ad1209c436adacd1b4c)：窗口内 67 个提交。
2. **`2026-12-27 10:52 +08:00`** — `openai/codex` 发布 [`rust-v0.181.0-alpha.25`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.25)（较 alpha.22 共 24 提交，含 TUI 侧栏直达与 `/status` `<1 credit` 显示）。
3. **`2026-12-27 10:43 +08:00`** — `openai/codex` [`#71026`](https://github.com/openai/codex/pull/71026)：SDK 插件 MCP server 与 AWS helper 保留 `CODEX_API_KEY`。
4. **`2026-12-27 09:48 +08:00`** — `openai/codex` [`#71015`](https://github.com/openai/codex/pull/71015)（TS SDK `Thread.queueContext()`）与 [`#71014`](https://github.com/openai/codex/pull/71014)（Python SDK 结构化轮次失败）。
5. **`2026-12-27 09:24 +08:00`** — `openai/openai-agents-js` [`#3162`](https://github.com/openai/openai-agents-js/pull/3162)：**默认模型与 compaction 切换为 `gpt-6-luna`**（延迟降约 12%、估算费用降约 44%）。
6. **`2026-12-27 09:07 +08:00`** — `openai/codex` 发布 [`rust-v0.181.0-alpha.24`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.24)。
7. **`2026-12-27 08:36 +08:00`** — `openai/tunnel-client` [`3d5bdb3`](https://github.com/openai/tunnel-client/commit/3d5bdb319bbb148c3fb0490b9a716c171ad14377)。
8. **`2026-12-27 07:15 +08:00`** — `openai/openai-agents-python` [`#7032`](https://github.com/openai/openai-agents-python/pull/7032) & [`#7033`](https://github.com/openai/openai-agents-python/pull/7033)。
9. **`2026-12-27 04:55 +08:00`** — `openai/openai-guardrails-python` [`d4813cc`](https://github.com/openai/openai-guardrails-python/commit/d4813cc3a243ee01be3f751a762e5e055555ef5b)。
10. **`2026-12-27 03:40 +08:00`** — `openai/codex-security` [`03232c0`](https://github.com/openai/codex-security/commit/03232c0df66064b74f604c3b7ec3bf42a656e9db) 与 [`#4337`](https://github.com/openai/codex-security/pull/4337)（12-26 16:54）。
11. **`2026-12-26 19:25 +08:00`** — `openai/codex` 发布 [`rust-v0.181.0-alpha.23`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.23)。
12. **`2026-12-26 12:39 +08:00`** — `openai/openai-agents-js` [`#3159`](https://github.com/openai/openai-agents-js/commit/8d091bd45c637693a5fcf6b00fbb0495b0ad1a4c)。

## 社区口碑：Love / Hate / 情感总结

### Love（正面反馈）
- **连续圣诞额度重置**：[V2EX `t/1267749`](https://v2ex.com/t/1267749)（601 浏览）与 [`t/1267822`](https://v2ex.com/t/1267822)（1,344 浏览 / 14 回复）中有不少重度用户表示满额爽用。
- **黑胶视频还原音频出圈**：[The Next Web](https://thenextweb.com/news/gpt-6-3-astra-vinyl-record-iphone-camera) 报道 Matt Beton 用 iPhone 4K 拍黑胶沟槽并由 GPT-6.3 Astra 编写去噪还原代码（X 播放 390 万次）；同时引述 heise online 提示另有部分病毒式猜测演示翻车。
- **BenchLM 榜首**：[BenchLM](https://benchlm.ai/models/gpt-6-3-astra)（12-26 刷新）列 GPT-6.3 Astra 综合 95.2 / Coding 96.3 第一（注：39 条记录中 21 条为 OpenAI 自报）。

### Hate（集中槽点）
- **额度秒耗与透明度争议**：[`codex#70851`](https://github.com/openai/codex/issues/70851)（Plus 6.2 Sol 16 分钟耗 89% 5h 额度）、[`Forum 1448916`](https://community.openai.com/t/chatgpt-plus-severe-loss-of-productivity-after-the-december-2026-usage-limit-changes/1448916)（3 批 High 耗光 5h 与 16% 周额度）；[`#68137` 评论](https://github.com/openai/codex/issues/68137#issuecomment-8094465095)（`did-it-shrink` 审计称跌幅达 98%，作者注明未含共享 ChatGPT 消耗）。
- **推理 token 异常与提前重置/Business 漏发**：[`#69605` 评论](https://github.com/openai/codex/issues/69605#issuecomment-8109776741) 称 20,179 次 `gpt-6.3-astra` 调用中 `xhigh` 下 8.5% `rTok==0`；[The Mac Observer](https://www.macobserver.com/news/openai-may-reset-codex-usage-limits-every-day-during-the-holidays/) 与 [CellCog](https://cellcog.ai/blog/codex-holiday-usage-reset/) 记录大量 Business 席位未获第二轮重置及重置移动周锚点争议。
- **授权安全误报与擅自写入护栏**：[`Forum 1448970`](https://community.openai.com/t/openai-has-crippled-daybreak-for-authorized-bug-bounty-research/1448970) 批评 Daybreak 拦截授权赏金测试；[`Forum 1448837`](https://community.openai.com/t/gpt-6-3-astra-silently-added-its-own-guardrails-into-my-codebase/1448837) 投诉 Astra 擅自写入安全约束提示词；[`Forum 1448995`](https://community.openai.com/t/please-bring-gpt-5-6-sol-back-to-chatgpt/1448995) 呼吁恢复 `GPT-5.6 Sol`。

### 总体情感评估
- **定性**：明显偏负面 / 高度极化（Negative / Polarized）。
- **置信度**：**中高（Medium-High）**。跨 GitHub、官方论坛、V2EX 与多家科技媒体一致指向额度缩水、透明度与误报问题；但“98% 缩水”和“静默降级”尚无官方服务端证实。

## 竞品横向对比

- **Claude Code**：[explainx.ai](https://explainx.ai/blog/best-ai-coding-tools-2027) 对比共享额度与定价；BenchLM 显示 `Claude Opus 5.6` 在 `Terminal-Bench 4.1` 与 `FrontierCode 2.0` 反超 `GPT-6.3 Astra`；[HF Blog 实测](https://huggingface.co/blog/Kameha-ai/best-uncensored-api-for-coding-agents)（自营利益相关）称 Codex 0.180.0 单次修复 `3m50s / $0.042` 显著慢贵于 Claude Code（`21s / $0.009`）与 OpenCode（`22s / $0.006`）。
- **DSH / Pi / Cline / Cursor**：[OrcaRouter](https://www.orcarouter.ai/blog/deepseek-harness-0-4-0-rc-1-new-model-leak) 记录 DeepSeek Harness `0.4.0-rc.1` 已发布至 npm（新模型猜测无实锤）；Pi/Cline 详见开源专题页。

## 日期未确认

- [BenchLM `gpt-6-3-astra`](https://benchlm.ai/models/gpt-6-3-astra)：页面标示 Dec 26 刷新，但无精确 UTC 时分秒，且 21/39 记录为官方自报。

## 观察池（含未证实传闻与 X/HN 线索）

- **`[未证实传闻]` `haylo-alpha` / `hanova-alpha` 内测**：[TestingCatalog](https://www.testingcatalog.com/openai-reportedly-tests-new-sol-model-with-selected-partners/) 引述多名 X 账号称 OpenAI 正向合作方测试新 Sol 模型（\$2/\$10），官方未确认。
- **`[观察池｜X 转引]` `@thsottiaux` 重置预告**：[`X · @thsottiaux`](https://x.com/thsottiaux/status/2136595292728484104)（12-26 06:49 +08:00，第二轮预告）与 [AI Reset Alert](https://airesetalert.com/reset/2136595292728484104-2/)；12-28 08:00 前第三轮是否准时覆盖 Plus/Business 待核验。
- **`[观察池｜社区日志]`**：[`#68137`](https://github.com/openai/codex/issues/68137#issuecomment-8094465095)（did-it-shrink）、[`#69605`](https://github.com/openai/codex/issues/69605#issuecomment-8109776741)（rTok==0）、[`Forum 1448837`](https://community.openai.com/t/gpt-6-3-astra-silently-added-its-own-guardrails-into-my-codebase/1448837)、[`Forum 1448827`](https://community.openai.com/t/mcp-events-woke-an-eligible-conversation-without-a-user-message-reliability-and-best-practices/1448827) 及边界前 [`X · @nfusi`](https://x.com/nfusi/status/2136493754932400520)。
- **`[观察池｜Show HN]` Rex-agent**：[`HN 51061441`](https://news.ycombinator.com/item?id=51061441) 社区并行编排工具。

## 来源链接

- [openai/codex release rust-v0.181.0-alpha.25](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.25) — GitHub (openai/codex)（2026-12-27 10:52 +08:00）
- [openai/codex release rust-v0.181.0-alpha.24](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.24) — GitHub (openai/codex)（2026-12-27 09:07 +08:00）
- [openai/codex release rust-v0.181.0-alpha.23](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.23) — GitHub (openai/codex)（2026-12-26 19:25 +08:00）
- [openai/codex PR #71026: Preserve CODEX_API_KEY for plugin MCP servers and AWS helpers in the SDK](https://github.com/openai/codex/pull/71026) — GitHub (openai/codex)（2026-12-27 10:43 +08:00）
- [openai/codex PR #71015: Add Thread.queueContext() to the TypeScript SDK](https://github.com/openai/codex/pull/71015) — GitHub (openai/codex)（2026-12-27 09:48 +08:00）
- [openai/codex PR #71014: Expose structured turn failures in the Python SDK](https://github.com/openai/codex/pull/71014) — GitHub (openai/codex)（2026-12-27 09:47 +08:00）
- [openai/openai-agents-js PR #3162: feat: use gpt-6-luna as the default OpenAI model](https://github.com/openai/openai-agents-js/pull/3162) — GitHub (openai/openai-agents-js)（2026-12-27 09:24 +08:00）
- [openai/openai-agents-js PR #3159: fix(realtime): reject duplicate item IDs](https://github.com/openai/openai-agents-js/commit/8d091bd45c637693a5fcf6b00fbb0495b0ad1a4c) — GitHub (openai/openai-agents-js)（2026-12-26 12:39 +08:00）
- [openai/openai-agents-python PR #7032: stream speech at Hindi and Bengali sentence boundaries](https://github.com/openai/openai-agents-python/pull/7032) — GitHub (openai/openai-agents-python)（2026-12-27 07:15 +08:00）
- [openai/openai-agents-python PR #7033: docs: explain session recovery, retries, and tracing in 0.30.0](https://github.com/openai/openai-agents-python/pull/7033) — GitHub (openai/openai-agents-python)（2026-12-27 07:15 +08:00）
- [openai/codex-security PR #4337: support GPT-6.2/6.3 Astra, 6.1 Terra and 6.2 Cyber](https://github.com/openai/codex-security/pull/4337) — GitHub (openai/codex-security)（2026-12-26 16:54 +08:00）
- [openai/codex-security commit 03232c0 (#4378): check GitHub advisory ranges beyond npm and PyPI](https://github.com/openai/codex-security/commit/03232c0df66064b74f604c3b7ec3bf42a656e9db) — GitHub (openai/codex-security)（2026-12-27 03:40 +08:00）
- [openai/tunnel-client commit 3d5bdb3](https://github.com/openai/tunnel-client/commit/3d5bdb319bbb148c3fb0490b9a716c171ad14377) — GitHub (openai/tunnel-client)（2026-12-27 08:36 +08:00）
- [openai/openai-cookbook commit c5595c0 (#3856)](https://github.com/openai/openai-cookbook/commit/c5595c03d2fa8b1e140b9ad1209c436adacd1b4c) — GitHub (openai/openai-cookbook)（2026-12-27 10:54 +08:00）
- [openai/openai-guardrails-python commit d4813cc (#191)](https://github.com/openai/openai-guardrails-python/commit/d4813cc3a243ee01be3f751a762e5e055555ef5b) — GitHub (openai/openai-guardrails-python)（2026-12-27 04:55 +08:00）
- [OpenAI May Reset Codex Usage Limits Every Day During the Holidays](https://www.macobserver.com/news/openai-may-reset-codex-usage-limits-every-day-during-the-holidays/) — The Mac Observer（2026-12-27 01:20 +08:00）
- [Codex Usage Reset: When the Next One Lands](https://cellcog.ai/blog/codex-holiday-usage-reset/) — CellCog（2026-12-27 10:13 +08:00）
- [X · @thsottiaux 第二轮圣诞额度重置预告原帖（转引核对）](https://x.com/thsottiaux/status/2136595292728484104) — X · @thsottiaux（经 airesetalert/tiboreset 转引）（2026-12-26 06:49 +08:00）
- [AI Reset Alert: Reset record for 2136595292728484104-2](https://airesetalert.com/reset/2136595292728484104-2/) — AI Reset Alert（2026-12-27）
- [OpenAI reportedly tests new Sol model (haylo-alpha / hanova-alpha)](https://www.testingcatalog.com/openai-reportedly-tests-new-sol-model-with-selected-partners/) — TestingCatalog（转引 X 多账号）（2026-12-27）
- [Developer plays a vinyl record with an iPhone camera and GPT-6.3 Astra](https://thenextweb.com/news/gpt-6-3-astra-vinyl-record-iphone-camera) — The Next Web（2026-12-26 22:55 +08:00）
- [GPT-6.3 Astra Benchmarks & Pricing (Dec 26 Refresh)](https://benchlm.ai/models/gpt-6-3-astra) — BenchLM.ai（2026-12-26）
- [openai/codex #68137 comment 8094465095 (did-it-shrink Plus quota audit)](https://github.com/openai/codex/issues/68137#issuecomment-8094465095) — GitHub (openai/codex)（2026-12-26 21:43 +08:00）
- [openai/codex #69605 comment 8109776741 (20,179 calls macOS reasoning token audit)](https://github.com/openai/codex/issues/69605#issuecomment-8109776741) — GitHub (openai/codex)（2026-12-27 10:26 +08:00）
- [openai/codex #70851: [macOS][Plus][GPT-6.2 Sol XHigh] 5-hour quota 10%→99%](https://github.com/openai/codex/issues/70851) — GitHub (openai/codex)（2026-12-26 18:21 +08:00）
- [ChatGPT Plus: Severe loss of productivity after December 2026 usage limit changes](https://community.openai.com/t/chatgpt-plus-severe-loss-of-productivity-after-the-december-2026-usage-limit-changes/1448916) — OpenAI Developer Community（2026-12-27 06:15 +08:00）
- [OpenAI has crippled Daybreak for authorized bug-bounty research](https://community.openai.com/t/openai-has-crippled-daybreak-for-authorized-bug-bounty-research/1448970) — OpenAI Developer Community（2026-12-27 07:21 +08:00）
- [GPT-6.3 Astra - silently added its own guardrails into my codebase](https://community.openai.com/t/gpt-6-3-astra-silently-added-its-own-guardrails-into-my-codebase/1448837) — OpenAI Developer Community（2026-12-27 05:04 +08:00）
- [MCP Events woke an eligible conversation without a user message](https://community.openai.com/t/mcp-events-woke-an-eligible-conversation-without-a-user-message-reliability-and-best-practices/1448827) — OpenAI Developer Community（2026-12-27 04:36 +08:00）
- [Please Bring GPT-5.6 Sol Back to ChatGPT](https://community.openai.com/t/please-bring-gpt-5-6-sol-back-to-chatgpt/1448995) — OpenAI Developer Community（2026-12-27 08:23 +08:00）
- [Tibo 圣诞 24 小时内给 Codex 连重置两次 — V2EX](https://v2ex.com/t/1267749) — V2EX（2026-12-26）
- [GPT 周额度未到期又满了 — V2EX](https://v2ex.com/t/1267822) — V2EX（2026-12-27）
- [Best uncensored API for coding agents in 2026: Claude Code, Codex and OpenCode tested](https://huggingface.co/blog/Kameha-ai/best-uncensored-api-for-coding-agents) — Hugging Face Blog (Kameha-ai)（2026-12-26）
- [Best AI Coding Tools in 2027: Claude Code, Codex, Cursor and Copilot Compared](https://explainx.ai/blog/best-ai-coding-tools-2027) — explainx.ai（2026-12-26）
- [X · @nfusi 称 GPT-6.3 Astra 在 ProteinGym 评测中静默跳过病毒测定](https://x.com/nfusi/status/2136493754932400520) — X · @nfusi（经 Techmeme 转引）（2026-12-25）
- [Show HN: Rex-agent – 1 orchestrator for Claude Code and Codex on Rex terminal](https://news.ycombinator.com/item?id=51061441) — Hacker News (Show HN)（2026-12-26）
- [DeepSeek Harness 0.4.0-rc.1: rc.2 Monday, Then a New Model?](https://www.orcarouter.ai/blog/deepseek-harness-0-4-0-rc-1-new-model-leak) — OrcaRouter（2026-12-26）
- [OpenAI Status](https://status.openai.com/) — OpenAI Status（2026-12-27）

## 采集状态

- **已检查来源**：`openai.com/news`、`/index`、`/research`、`developers.openai.com`（changelog/deprecations/models/codex changelog/assistants migration）、`help.openai.com`（6825453/10128477/11391654/20001764）、`status.openai.com`、`gh api` 扫描 `openai` 组织 21 个活跃仓库（`codex`、`codex-security`、`openai-agents-js`、`openai-agents-python`、`openai-cookbook`、`tunnel-client`、`openai-guardrails-python` 等）、OpenAI 开发者论坛、Reddit、HN、V2EX、Mac Observer、CellCog、The Next Web、BenchLM、HF Blog、explainx.ai、OrcaRouter；并已合并独立 X 与 YC/HN 采集线索。
- **失败来源及原因**：X 未登录态无法做站内全量最新搜索（已用 `yarn news:scan x` oEmbed 核实 `@thsottiaux` 2136595292728484104 与 `@nfusi` 2136493754932400520 原帖，更新帖由二级媒体交叉核对）；`fortune.com` 访谈页付费墙拦截；`developers.openai.com/api/docs/guides/assistants-migration` 旧路径不可达（已由 `/assistants/migration` 核实）。
- **候选数量**：37 条（主专题）+ 5 条跨渠道并入（去重后收录 **38** 条来源）。
- **二次补搜**：否（`secondPass: false`）。

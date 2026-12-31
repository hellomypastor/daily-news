---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-31T00:00:00+08:00"
updatedAt: "2026-12-31T11:06:00+08:00"
description: "五大官方 SDK 同步发版扩展 Models 分页/Agents 会话/gpt-6.2-cyber/Live 控制，Agents SDK 与 Codex Security 密集修复沙箱与 MCP 边界，社区聚焦静默路由疑云与额度黑盒。"
featuredTitle: "openai/openai-node v7.83.0: expand model listing, agent, media, and admin APIs"
featuredUrl: "https://github.com/openai/openai-node/releases/tag/v7.83.0"
featuredSummary: "Node/TS SDK 同步扩展 Models 游标分页、gpt-6.2-cyber、Agents 会话、webhooks、API Key 过期策略、Daybreak Blue 权限审计、Costs list_amount 与 Live gain_db/video_seconds，宣布 Node 22 于 2027-04-30 EOL。 五大官方 SDK 同步发版扩展 Models 分页/Agents 会话/gpt-6.2-cyber/Live 控制，Agents SDK 与 Codex Security 密集修复沙箱与 MCP 边界，社区聚焦静默路由疑云与额度黑盒。"
featuredPublishedAt: "2026-12-31 04:55 +08:00"
featuredTags: ["Official","SDK","Node.js","Responses API","Release"]
featuredImage: "https://opengraph.githubassets.com/7a0e77d3222ecfe7c0dce33024e0b6da4adeda3a33d8940aa24828a6b18e13c2/openai/openai-node/releases/tag/v7.83.0"
featuredImageAlt: "openai/openai-node Release v7.83.0 GitHub 社交预览图"
featuredImageCaption: "图片来源：GitHub（openai/openai-node v7.83.0，2026-12-31）"
tags:
  - "观察池"
  - "较旧背景"
  - "日期未确认"
  - "Agent"
  - "Agents SDK"
  - "AppSec"
  - "Audio"
  - "Auth"
  - "Benchmark"
  - "Breaking"
  - "Business Hub"
  - "ChatGPT"
  - "Chips"
  - "Churn"
  - "Claude Code"
  - "Codex"
  - "Codex Security"
  - "Community"
  - "Compaction"
  - "Comparison"
  - "Concurrency"
  - "Cookbook"
  - "Desktop Agent"
  - "Docs"
  - "Dots"
  - "Engineering"
  - "ESP32"
  - "Files"
  - "Foundation"
  - "Frontend"
  - "Go"
  - "GPT-6.3 Astra"
  - "GPT-Live"
  - "HITL"
  - "Imports"
  - "Infrastructure"
  - "IoT"
  - "Java"
  - "Live"
  - "Love"
  - "MCP"
  - "Media"
  - "Memory"
  - "Node.js"
  - "Official"
  - "OpenAI"
  - "OpenAPI"
  - "PTY"
  - "Python"
  - "Quota"
  - "Realtime"
  - "Release"
  - "Reliability"
  - "Responses API"
  - "Routing"
  - "Ruby"
  - "Safety"
  - "Sandbox"
  - "SDK"
  - "Security"
  - "Sentiment"
  - "Skydive"
  - "Snapshot"
  - "Streaming"
  - "Structured Outputs"
  - "Subagent"
  - "Telemetry"
  - "Tool Approval"
  - "Twilio"
  - "TypeScript"
  - "VAD"
---

## 今日概览

采集窗口：**2026-12-30 11:00 +08:00 至 2026-12-31 11:00 +08:00**（Asia/Shanghai）。本窗口内 OpenAI 未发布新模型，但工程与 SDK 端极其密集：**OpenAPI `8485dc7`** 与 **Node / Python / Java / Go / Ruby 五大官方 SDK 同步发版**，补齐 Models 游标分页、`gpt-6.2-cyber`、Agents 会话历史/异步 webhook、API Key 过期策略、Cyber 权限审计、`list_amount` 与 Live `gain_db`/`video_seconds`；**Agents SDK Python（23 PR）与 JS（27 PR）** 集中修复沙箱保存失败阻塞恢复、内联压缩并发覆盖与 HITL 审批有效参数预览；**`codex-security` 合并 98 个 PR** 并发布 MCP `info` 配置收敛的破坏性安全修复。社区口碑方面，**强烈偏负（高置信度）**，核心焦点从配额黑盒升级为双 Pro 账号同机对照引发的“疑似静默路由/降级”争议（尚无官方服务端确认）。

## Tier 1 产品与开发者平台逐项状态

| 产品 / 能力 | 24h 状态 | 最新版本 / 动态（+08:00） | 说明 |
| --- | --- | --- | --- |
| Codex CLI | 无新发版 / 166 新 Issue | 稳定版 `0.180.0`（12-23）；alpha.34（12-29） | 新 Issue 聚焦疑似静默路由（`#71696`/`#71683`）、Dots 夜间耗额（`#71858`）、网安误报（`#71851`/`#71853`） |
| VS Code / JetBrains 集成 | 无新增 | VS Code `26.51218.102019`；JetBrains `262.1102.17` | 无新官方版本 |
| Codex Cloud / 远程与 PR Agent | 无官方新增 | `codex-action v1.16`（12-18） | 社区报 Remote 断连与 Default 云任务不召回指令 |
| ChatGPT Agentic Mode（Work/Dots/Skydive） | 帮助页刷新（无新功能） | `20001753` 刷新，`status.openai.com` 全绿 | 确认 Skydive 假日每周 1h 免费至 `2027-01-02 10:00 PT`；`#71858` 报 Dot 等待登录过夜耗 31% 周额 |
| 官方 Agent 构建产品（Codex Security / Cookbook / Samples） | 大量主干合入（未发版） | `codex-security` 98 PR；`cookbook` 7 PR；`samples` 7 PR | MCP `info` 仅服务端配置（`#4450`）、Apiiro 风险导入（`#4335`）、凭证隔离（`#4400`） |
| Responses API | OpenAPI + 5 大 SDK 发版 | `openai-node v7.83.0`、`python v3.77.0`、`java v5.13.0`、`go v4.17.0`、`ruby v1.21.1`（12-31 04:52–05:07） | OpenAPI `8485dc7` 新增 `user_data` PDF 上传用途与 30 天过期；同步扩展 Models 分页、Agents/Webhooks/Costs |
| Agents SDK Python / TypeScript | 大量主干合入（未发版） | Python 23 PR；JS 27 PR | 沙箱保存失败阻塞恢复（`#7145`/`#3260`）、内联压缩并发保护（`#3230`）、有效审批参数（`#7133`/`#3253`） |
| Assistants API 弃用 / 迁移状态 | 无变化（已关停） | `2026-08-26` 已关停 | 近期退场：`tts-1`/`gpt-4o-mini-tts`（2027-01-06）、`gpt-4o`/`4.1`（2027-01-14）、`gpt-realtime` 旧版（2027-01-20）、`gpt-5.3-codex`（2027-04-01） |
| Realtime API / GPT-Live | SDK + Demo + ESP32 更新 | `twilio-demo` 7 PR；`live-esp32` 8 PR | 5 大 SDK 新增 `gain_db`/`video_seconds`；Twilio 补静音间隙保活 VAD；ESP32 支持 64 KiB 大事件单次解析 |
| 官方 GPT / 推理 / Codex 模型家族 | 无新模型 | `gpt-6.3-astra`（`$8/$40`）、`gpt-6.2-sol`（`$2/$10`）、`gpt-6.1-terra`（`$1/$5`）、`gpt-6-luna`（`$0.1/$0.5`）、`gpt-6.2-cyber` | 无 `GPT-6.5 Nova` 或 `GPT-7` 官方记录 |

## Tier 2 产品与集成状态

| 产品 / 能力 | 24h 状态 | 说明 |
| --- | --- | --- |
| Voice & Connectors / MCP | 工程更新 | SDK 增 Live `gain_db`；`twilio-demo#22` 修静音停顿；`codex-security#4450`/`#4542` 收紧 MCP 配置与会话归属 |
| Browser/Operator · Desktop · Plugins · Canvas · Sora · GPT Image | 无新功能 | `help.openai.com` 刷新多篇文档（`20001756` 再次提示 Intel Mac `2027-01-15` 停支持）；`Sora` 已关停；`community-plugins` 0 提交 |

## Tier 3 企业、商业与生态

- **ChatGPT Business Hub 60 天改名规则**：Help Center [`20001635`](https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt) 与 [Search Engine Roundtable](https://www.seroundtable.com/chatgpt-business-name-60-days-42803.html) 明确公开商家名称每 60 天可改一次（需关联原名，大小写可随时改且不重置冷却期）。
- **Enterprise / Rate Card / SDK 管理**：`11481834` 与 `10128477` 刷新（无新日期发布条目）；5 大 SDK 新增组织/项目 API Key 过期策略、Cyber/Daybreak Blue 权限审计与 `list_amount` 折扣前成本。

## 官方与工程更新（时间倒序，不计入正面口碑）

1. **`2026-12-31 10:20 +08:00`** — [`openai-agents-js#3230`](https://github.com/openai/openai-agents-js/pull/3230)：修复同 `Session` 并发运行期间内联压缩用旧标记隐藏另一轮写入的历史 turn。
2. **`2026-12-31 09:38 +08:00`** — [`openai-live-esp32#76`](https://github.com/openai/openai-live-esp32/pull/76)：接受高达 64 KiB 入站 Live 事件并复用单次 cJSON 解析树（同批 `#80` 限 5 分钟空闲 TLS 预热、`#75` 默认关闭串口转录日志）。
3. **`2026-12-31 09:15 / 07:58 +08:00`** — [`openai-agents-js#3260`](https://github.com/openai/openai-agents-js/pull/3260) & [`openai-agents-python#7145`](https://github.com/openai/openai-agents-python/pull/7145)：沙箱快照保存失败后阻止恢复暂停运行与序列化 `RunState`，防获批工具在旧/空工作区执行（fail-closed）。
4. **`2026-12-31 08:28 +08:00`** — [`openai-realtime-twilio-demo#22`](https://github.com/openai/openai-realtime-twilio-demo/pull/22)：按时间戳补回 Twilio PCMU 来电音频停顿静音帧，修复服务端 VAD 回合检测。
5. **`2026-12-31 07:32 +08:00`** — [`openai-agents-python#7144`](https://github.com/openai/openai-agents-python/pull/7144)：恢复快照时重新应用 ephemeral 目录下单独声明的 manifest 输入文件；JS 侧 `#3213` 新增 `restoreOnCreate` 命名远端快照恢复，Python `#7142` / JS `#3232` 释放 E2B 前等待恢复完成。
6. **`2026-12-31 05:42 +08:00`** — [`openai-openapi` `8485dc7`](https://github.com/openai/openai-openapi/commit/8485dc76e807cb2a35b6aa1dee6843ae8f73286e)：新增 Responses API PDF 上传用途 `user_data` 及 `expires_after` 自动过期说明，同步触发 CLI/Python/Node/Java/Ruby 五仓 PR。
7. **`2026-12-31 05:34 +08:00`** — [`openai-cookbook#3961`](https://github.com/openai/openai-cookbook/pull/3961)：关联 10 篇指南与可运行目录（同批 `#3959` 将 AWS AgentCore 离线演练与付费运行分离）。
8. **`2026-12-31 04:52–05:07 +08:00`** — 五大官方 SDK 同步发版：[`openai-node v7.83.0`](https://github.com/openai/openai-node/releases/tag/v7.83.0)（`models.list` 路径参数迁移并宣布 Node.js 22 于 `2027-04-30` EOL）、[`openai-python v3.77.0`](https://github.com/openai/openai-python/releases/tag/v3.77.0)（`prompt_cache_breakpoint` 禁显式 `None`）、[`openai-java v5.13.0`](https://github.com/openai/openai-java/releases/tag/v5.13.0)、[`openai-go v4.17.0`](https://github.com/openai/openai-go/releases/tag/v4.17.0)、[`openai-ruby v1.21.1`](https://github.com/openai/openai-ruby/releases/tag/v1.21.1)。
9. **`2026-12-31 04:39 +08:00`** — [`codex-security#4450`](https://github.com/openai/codex-security/pull/4450)（破坏性修复）：MCP `info` 仅使用服务端选定配置；同批 [`#4542`](https://github.com/openai/codex-security/pull/4542)（会话归属校验）、[`#4400`](https://github.com/openai/codex-security/pull/4400)（跨扫描凭证隔离）、[`#4335`](https://github.com/openai/codex-security/pull/4335)（Apiiro 风险导入）。
10. **`2026-12-31 00:44 +08:00`** — [`openai-structured-outputs-samples#64`](https://github.com/openai/openai-structured-outputs-samples/pull/64)：全部示例迁至 Responses API（`store: false`），Resume 用 `gpt-6-luna`，Generative UI 用 `gpt-6.3-astra`。
11. **`2026-12-30 18:34 / 21:32 +08:00`** — [`openai-agents-python#7133`](https://github.com/openai/openai-agents-python/pull/7133) & [`openai-agents-js#3253`](https://github.com/openai/openai-agents-js/pull/3253)：HITL 工具审批前暴露归一化后的有效参数（`effective_arguments` / `getPreparedArguments()`）；同窗口另有 [`agents-python#7137`](https://github.com/openai/openai-agents-python/pull/7137)（流取消保快照）、[`#7127`](https://github.com/openai/openai-agents-python/pull/7127)（PTY PID 复用归属保护）、[`#7125`](https://github.com/openai/openai-agents-python/pull/7125)（防旧 response ID 复用）与 [`agents-js#3233`](https://github.com/openai/openai-agents-js/pull/3233)（持久化生成内存）。

<figure class="source-image">
  <a href="https://github.com/openai/openai-node/releases/tag/v7.83.0"><img src="https://opengraph.githubassets.com/7a0e77d3222ecfe7c0dce33024e0b6da4adeda3a33d8940aa24828a6b18e13c2/openai/openai-node/releases/tag/v7.83.0" alt="openai/openai-node Release v7.83.0 GitHub 社交预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/openai/openai-node/releases/tag/v7.83.0">图片来源：GitHub（openai/openai-node v7.83.0，2026-12-31）</a></figcaption>
</figure>

## 社区口碑：Love / Hate / 情绪置信度

### Love
- [`r/OpenAI/1yxmx68`](https://www.reddit.com/r/OpenAI/comments/1yxmx68/i_asked_codex_to_make_a_90second_trailer_for_my/)（`2026-12-30`）：开发者让 Codex 无专用 Skill 编排 Playwright/JS/FFmpeg 制作 90 秒开源宣传片，并另起独立 Astra 子代理通读 39 页文档审片纠错。
- [BenchLM 前端榜](https://benchlm.ai/leaderboards/frontend)（`2026-12-30` 快照，第三方评测）：`GPT-6.3 Astra` 以 `93.9`（Estimated）居首，领先 `GPT-6.2 Astra`（`88.6`）与 `Sol`（`88.3`）。

### Hate（强烈负面，主导论坛与 Issue）
- **疑似账号级“静默路由/降级”与音频拒收争议（待服务端核实）**：
  - [`openai/codex#71696`](https://github.com/openai/codex/issues/71696)（`12-30 13:27 +08:00`）：macOS 同机双 Pro 账号重置后对照，受影响号行为匹配 `gpt-5.6-luna`，对照号匹配 Astra。
  - [`openai/codex#71683`](https://github.com/openai/codex/issues/71683)（`12-30 11:53 +08:00`）：Windows 双 Pro 账号 `localAudio` WAV 转录出现 `21/21` vs `0/21` 差异。
  - [`community.openai.com#1451494`](https://community.openai.com/t/pro-100-windows-astra-6-3-regression-persists-after-quota-reset-cli-rollback-and-clean-profile/1451494)（`12-30 14:33 +08:00`）：Pro 100 用户附回滚、干净配置与指纹证据，客服称无法查验实际后端服务模型。
  - [`community.openai.com#1451955`](https://community.openai.com/t/silently-downgrading-gpt-6-3-astra-in-the-backend-is-straight-up-sabotage/1451955)（`12-31 05:49 +08:00`）：用户指返回 `gpt-6.3-astra` 标签却拒收音频、自测从 `7/7` 跌至 `3/7–4/7` 并宣布转回 Claude Opus。
- **配额黑盒与护栏误报**：[`openai/codex#71858`](https://github.com/openai/codex/issues/71858)（`12-31 10:03 +08:00`）报 Pro 200 的 Dot 仅等待网页登录 3.5h 扣光 `31%` 周额度；[`#71851`](https://github.com/openai/codex/issues/71851)（`08:08 +08:00`）报编译器开发被误判 cybersec。

### 综合情绪判断
- **倾向**：**强烈偏负（Strongly Negative）**。
- **置信度**：**高**（跨 `openai/codex` 166 新 Issue、官方开发者论坛与 Reddit 出现同机双账号对照报告；但“后端故意替换模型”尚无 OpenAI 官方确认）。

## 竞品对比与生态观察

- [`r/ChatGPTCoding/1yxeier`](https://www.reddit.com/r/ChatGPTCoding/comments/1yxeier/running_claude_code_and_codex_on_the_same_task/)（`2026-12-30`）：分享从同一 Git commit 隔离并行运行 Claude Code 与 Codex 并用外部统一测试集验收的工作流。
- [TechNode](https://technode.com/2026/12/30/openais-skydive-has-a-chinese-challenger-is-talking-the-new-clicking/)（`2026-12-30`）：对比 OpenAI `Skydive` 实时视频流方案与中国 CyboPal 开源客户端 `PauliBot`（无障碍控件树优先降本）。
- [Clawdboard](https://clawdboard.ai/stats/tools)（`2026-12-30 05:27 +08:00` 快照，105 名自愿开发者小样本）：API 等效消耗 `Claude Code 71.6%` > `Codex CLI 20.6%` > `Pi 3.0%` > `OpenCode 2.6%` > `Hermes Agent 1.8%` > `DSH 0.0%`（Cline/Pi/DSH 雷达详见开源专题页）。

## 日期未确认

- **Help Center 多篇刷新页**（[`20001635`](https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt)、[`20001753`](https://help.openai.com/en/articles/20001753-skydive-holiday-promo)）：页面仅标相对刷新时间，无精确时间戳与 diff。
- **[Search Engine Roundtable](https://www.seroundtable.com/chatgpt-business-name-60-days-42803.html)**（`2026-12-30`）：报道 Business Hub 60 天改名规则，未标注显式时区。

## 观察池

- **[Oracle 拟向 Broadcom 借款 $15.7B 采购 OpenAI 定制 Jalapeño 芯片](https://www.tradingview.com/news/gurufocus:d2f21813d094b:0-oracle-could-borrow-15-7-billion-at-5-5-for-openai-s-chips/)**（`2026-12-30`，转引 The Information）：未获 OpenAI 官方确认。
- **[OpenAI Foundation: 2026 in Review](https://openaifoundation.org/news/openai-foundation-2026-in-review)**（**官网实为 `2026-12-23`**，12-30 媒体集中转述）：提前 3 个月签署超 `$1B` 资助协议覆盖 200+ 机构。
- **[Emergent: GPT Codex vs Claude Fable](https://emergent.sh/learn/gpt-codex-vs-claude-fable)**（`2026-12-30`）：对比已弃用的 `GPT-5.3-Codex`（2027-04-01 退场），基准版本滞后。

## 未证实传闻

- **`GPT-6.5 Nova` 传闻**：官网与模型页无任何记录。
- **“OpenAI 为省算力故意对合规账号静默降级”**：社区猜测，尚无官方回应或服务端日志证实。

## 来源链接

1. https://github.com/openai/openai-node/releases/tag/v7.83.0
2. https://github.com/openai/openai-python/releases/tag/v3.77.0
3. https://github.com/openai/openai-java/releases/tag/v5.13.0
4. https://github.com/openai/openai-go/releases/tag/v4.17.0
5. https://github.com/openai/openai-ruby/releases/tag/v1.21.1
6. https://github.com/openai/openai-openapi/commit/8485dc76e807cb2a35b6aa1dee6843ae8f73286e
7. https://github.com/openai/openai-agents-js/pull/3230
8. https://github.com/openai/openai-agents-python/pull/7145
9. https://github.com/openai/openai-agents-js/pull/3260
10. https://github.com/openai/openai-agents-python/pull/7144
11. https://github.com/openai/openai-agents-js/pull/3213
12. https://github.com/openai/openai-agents-python/pull/7133
13. https://github.com/openai/openai-agents-js/pull/3253
14. https://github.com/openai/openai-agents-python/pull/7137
15. https://github.com/openai/openai-agents-python/pull/7127
16. https://github.com/openai/openai-agents-python/pull/7125
17. https://github.com/openai/openai-agents-js/pull/3233
18. https://github.com/openai/codex-security/pull/4450
19. https://github.com/openai/codex-security/pull/4542
20. https://github.com/openai/codex-security/pull/4400
21. https://github.com/openai/codex-security/pull/4335
22. https://github.com/openai/openai-live-esp32/pull/76
23. https://github.com/openai/openai-realtime-twilio-demo/pull/22
24. https://github.com/openai/openai-structured-outputs-samples/pull/64
25. https://github.com/openai/openai-cookbook/pull/3961
26. https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt
27. https://www.seroundtable.com/chatgpt-business-name-60-days-42803.html
28. https://help.openai.com/en/articles/20001753-skydive-holiday-promo
29. https://github.com/openai/codex/issues/71696
30. https://github.com/openai/codex/issues/71683
31. https://github.com/openai/codex/issues/71858
32. https://github.com/openai/codex/issues/71851
33. https://community.openai.com/t/pro-100-windows-astra-6-3-regression-persists-after-quota-reset-cli-rollback-and-clean-profile/1451494
34. https://community.openai.com/t/silently-downgrading-gpt-6-3-astra-in-the-backend-is-straight-up-sabotage/1451955
35. https://www.reddit.com/r/OpenAI/comments/1yxmx68/i_asked_codex_to_make_a_90second_trailer_for_my/
36. https://www.reddit.com/r/ChatGPTCoding/comments/1yxeier/running_claude_code_and_codex_on_the_same_task/
37. https://technode.com/2026/12/30/openais-skydive-has-a-chinese-challenger-is-talking-the-new-clicking/
38. https://clawdboard.ai/stats/tools
39. https://benchlm.ai/leaderboards/frontend
40. https://openaifoundation.org/news/openai-foundation-2026-in-review
41. https://www.tradingview.com/news/gurufocus:d2f21813d094b:0-oracle-could-borrow-15-7-billion-at-5-5-for-openai-s-chips/
42. https://emergent.sh/learn/gpt-codex-vs-claude-fable

## 采集状态

- **已检查来源**：Tier 1/2/3 全部必查产品、`orgs/openai` 35 活跃仓（精扫 20 仓）、`openai.com/news`、`developers.openai.com`、`status.openai.com`、`help.openai.com`、`openaifoundation.org`、`community.openai.com`、Reddit 四大版块、HN front、Techmeme、Clawdboard、BenchLM 与 TechNode。
- **失败来源及原因**：`aistupidlevel.info/models/gpt-6-3-astra` browse 受阻；`x.com` 直连未检出 OpenAI 相关原帖；GitHub Search API 二次限流（改 REST 补齐）；部分官方长页截断；Shell 无法对 `opengraph.githubassets.com` 做 HEAD 探测。
- **候选数量 / 保留数量 / 二次补搜**：约 360 条初筛（含 codex 166 新 Issue、codex-security 98 PR、agents-python/js 50 PR 及媒体社区），去重保留 42 条；`secondPass=true`。

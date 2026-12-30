---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-30T00:00:00+08:00"
updatedAt: "2026-12-30T11:06:26+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "openai/openai-agents-python PR #7107: Codex turn cleanup when descendants inherit pipes"
featuredUrl: "https://github.com/openai/openai-agents-python/pull/7107"
featuredSummary: "空闲超时、取消或早关闭流时主动释放管道句柄并丢弃排队输入，消除后代进程继承管道造成的 Turn 退出永久挂起（同时保留退出码 7 与诊断信息）。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-30 07:58 +08:00"
featuredTags: ["Agents SDK","Codex","Subprocess","Engineering"]
featuredImage: "https://opengraph.githubassets.com/96d71f04247cb234c8a15120f885c73eab8662369d7bb1e281b21e9cec5299e7/openai/openai-agents-python/pull/7107"
featuredImageAlt: "openai/openai-agents-python PR #7107 GitHub 社交预览图（Codex turn cleanup when descendants inherit pipes）"
featuredImageCaption: "图片来源：GitHub（openai/openai-agents-python PR #7107，2026-12-30）"
tags:
  - "观察池"
  - "近两日补充"
  - "日期未确认"
  - "Agent"
  - "Agents SDK"
  - "Audio"
  - "Auth"
  - "Backpressure"
  - "Benchmark"
  - "Business"
  - "ChatGPT"
  - "Codex"
  - "Codex Cloud"
  - "Codex Security"
  - "Community"
  - "Comparison"
  - "Concurrency"
  - "Cookbook"
  - "Counter-Evidence"
  - "Data Residency"
  - "Docker"
  - "Docs"
  - "E2B"
  - "Engineering"
  - "Evals"
  - "Git"
  - "HITL"
  - "iOS"
  - "Limits"
  - "MCP"
  - "Memory"
  - "Migration"
  - "npm"
  - "OAuth"
  - "Official"
  - "OpenAI"
  - "Packaging"
  - "Plugins"
  - "Prompt Cache"
  - "Quota"
  - "Realtime"
  - "Release"
  - "Reliability"
  - "RFC 9421"
  - "Sandbox"
  - "Sentiment"
  - "Session"
  - "Streaming"
  - "Subprocess"
  - "Supply Chain"
  - "Telemetry"
  - "TypeScript"
  - "Usage"
  - "X"
  - "Zod"
---

## 今日概览

主窗口：`2026-12-29 11:00` – `2026-12-30 11:00 +08:00`（UTC `2026-12-29T03:00:00Z` – `2026-12-30T03:00:00Z`）。过去 24 小时 OpenAI **无新模型或 CLI 正式发版**，但工程与文档线高频推进：**`openai-agents-python`（39 个合并 PR）与 `openai-agents-js`（30 个合并 PR）集中修复 E2B 清理、Codex 子进程继承管道挂起、流取消后重复回放、共享沙箱死锁与地区端点识别**；**`codex-security` 合并 17 个 PR**（含共享 `auth.json` 软链防刷新令牌竞争与 RFC 9421 评测）；**Developers Blog 与 Help Center 同步发布 3D 空间音效指南与多项 2026-12-29 文档更新**（含 Business 优惠 12-31 到期与 `tts-1` 明年 1-06 退场）。社区口碑则**明显偏负**，核心痛点直指 **Prompt Cache 突然失效导致单句问候耗光 11%–12% 的 5 小时额度**、Dots 限额阻断普通对话及误封申诉自动秒关。

## Tier 1 必查矩阵（逐项列出）

| 产品 / 能力 | 主窗口状态 | 最新版本 / 动态与时间（+08:00） | 说明 |
| --- | --- | --- | --- |
| Codex CLI | 无新发版 / 无主干提交 | `rust-v0.181.0-alpha.34`（`12-29 01:39`）；稳定版 `0.180.0`（`12-23`） | 24h 内新增 **170 个 Issue**（缓存、配额、压缩与崩溃） |
| VS Code / JetBrains 集成 | 无新增 | VS Code `26.51218.102019`（`12-28`）；JetBrains `262.1102.17`（`11-19`） | 新增 `codex#71660` 报错输入栏无响应 |
| Codex Cloud / 远程与 PR Agent | 无官方新增 | `codex-action v1.16`（`12-18`） | 昨日 iOS 实时预览公告获 `Inc.` 评论与 [`@OpenAIDevs`](https://x.com/OpenAIDevs/status/2137619257206976604) 补录 |
| ChatGPT Agentic Mode（Work / Dots / Skydive） | 无新功能（故障争议升温） | `status.openai.com` 全正常 | 论坛集中反馈 Cloud Browser 启动失败、Dots 阻断普通聊天与 Windows Skydive 闪退 |
| Agent 构建产品（Cookbook / Codex Security） | **显著工程更新** | `codex-security` **17 合并 PR**；`openai-cookbook` **8 合并 PR** | Cookbook 完成 68 篇指南目录 README 迁移（`#3943`）与双工语音迁移（`#3948`） |
| Responses API | API 日志无新增（SDK 加固） | 停于 `12-21` `gpt-6.2-cyber` | `agents-python#7108`/`agents-js#3219` 加固地区端点与 EOF 检查 |
| Agents SDK Python / TS | **大量主干合入（未发版）** | Python **39 PR**（仍 `v0.30.0`）；JS **30 PR**（仍 `0.25.0`） | 见下方官方动态表 |
| Assistants API 弃用/迁移 | 无变化（已关停） | `2026-08-26` 关停 | 后续退场：`tts-1`/`gpt-4o-mini-tts`（`2027-01-06`）、`gpt-4o`/`4.1`（`2027-01-14`）、`gpt-realtime`（`2027-01-20`） |
| Realtime API / GPT-Live | **Cookbook 与 SDK 新增** | `gpt-live-1.2`（`12-18`） | `cookbook#3948` 迁至 `gpt-realtime-2.1-mini`；`agents-python#7088` 加未读音频字节上限 |
| GPT / 推理 / Codex 模型家族 | 无新模型（帮助页更新） | 现行 `gpt-6.3-astra` / `6.2-sol` / `6.1-terra` / `6-luna` | `12003714` 与 `20001516` 确认 12-31 结束 Business Fast 优惠 |

## Tier 2 覆盖矩阵

| 产品 / 能力 | 主窗口状态 | 最新动态 / 说明 |
| --- | --- | --- |
| Voice & 音效生成 | **官方博客 + 帮助页更新** | Developers Blog 发布 3D 空间音效教程，Help Center `20001764` 确认全球付费开放（无 API、禁歌词/克隆） |
| GPTs / GPT Store（→ Plugins） | 文档更新 | `20001256`（`12-29`）重申 12-11 已退场，企业管理员迁至 `2027-02-28` 截止 |
| Connectors / MCP | SDK 安全与依赖修复 | `agents-js#3208` 将 `@modelcontextprotocol/client` 转为必选依赖；`codex-security#4514` 修复带引号路径 |
| Browser / Operator · Desktop · Sora · Canvas · GPT Image | 无新功能 / 已退场 | `Sora` 帮页 `20001152` 确认关停；`Canvas` 已移除；macOS `~/.codex` 软链触发 TCC panic 报修（`#71669`） |

## Tier 3 企业、安全、科研与商业

- **Business / Enterprise / Edu / Gov**：帮助页 `12003714`（`12-29`）确认 12-31 到期临时优惠与 `GPT-6.3 Astra` 约为 `6.2 Astra` 3× 额度；论坛报 Business 席位卡死 `On hold`（`#1451408`）。
- **Safety / Security**：`openai/codex-security` 合并 17 PR（含 RFC 9421 签名覆盖评测 `#4507`、共享登录软链 `#4495`、npm tarball 锁源 `#4519`）。
- **监管与司法**：美国众议院能源与商业委员会宣布 Sam Altman 将出席 `2027-02-09` AI 安全听证会（详见行业专题页）；四州 AG 诉讼公开 7 份宣誓证词（见观察池与行业专题页）。

## 官方与工程动态（最新优先）

| 时间（+08:00） | 来源 | 标题与要点 | 链接 |
| --- | --- | --- | --- |
| `2026-12-30 10:52` | GitHub · `openai/codex-security` | **`#4406`**：补丁分支推送增加 `--no-follow-tags`，防泄露本地附注标签。 | https://github.com/openai/codex-security/pull/4406 |
| `2026-12-30 09:27` | GitHub · `openai-agents-python` | **`#6909`**：显式 `delete()` 确保即使上下文进入失败也回收 E2B 沙箱并排空终端进程。 | https://github.com/openai/openai-agents-python/pull/6909 |
| `2026-12-30 09:26` | GitHub · `openai-agents-js` | **`#3229`**：可选 Zod 字段回退 JSON Schema 时保留数值/长度/格式约束。 | https://github.com/openai/openai-agents-js/pull/3229 |
| `2026-12-30 09:20` | GitHub · `openai-agents-js` | **`#3228`**：对齐 Python [`#7104`](https://github.com/openai/openai-agents-python/pull/7104)，在 `response_done` 结束钩子取消流后拒绝不安全续跑，防重复回放函数结果。 | https://github.com/openai/openai-agents-js/pull/3228 |
| `2026-12-30 09:19` | GitHub · `openai-agents-js` | **`#3227`**：修复共享沙箱会话下嵌套 Memory Agent 互相等待 flush 的死锁。 | https://github.com/openai/openai-agents-js/pull/3227 |
| `2026-12-30 08:40` | GitHub · `openai-agents-python` | **`#7111`**：防止 `persistSession: true` 并发调用 Codex 时重复创建多个线程。 | https://github.com/openai/openai-agents-python/pull/7111 |
| `2026-12-30 08:28` | GitHub · `openai-agents-python` | **`#7110`**：首次流式审批暂停写入 Session 失败时保留错误并在 `to_state()` 恢复前核对批次。 | https://github.com/openai/openai-agents-python/pull/7110 |
| `2026-12-30 08:00` | GitHub · `openai-agents-python` | **`#7108`**：识别 10 个官方文档地区 OpenAI 域名（HTTPS/WSS），执行 EOF 与流用量校验（JS 镜像 `#3219`）。 | https://github.com/openai/openai-agents-python/pull/7108 |
| `2026-12-30 07:58` | GitHub · `openai-agents-python` | **`#7107`**：**解决后台子进程继承管道导致 Codex Turn 退出挂起**（释放句柄、丢弃排队输入、保留退出码 7 与诊断信息）。 | https://github.com/openai/openai-agents-python/pull/7107 |
| `2026-12-30 07:38` | GitHub · `openai/codex-security` | **`#4495`**（`auth.json` 软链共享登录防一次性 refresh token 互踢）与 **[`#4507`](https://github.com/openai/codex-security/pull/4507)**（RFC 9421 请求签名覆盖评测）。 | https://github.com/openai/codex-security/pull/4495 |
| `2026-12-30 07:26` | GitHub · `openai-agents-js` | **`#3208`**：将 `@modelcontextprotocol/client` 改为必选依赖，修复 `--omit=optional` 加载失败。 | https://github.com/openai/openai-agents-js/pull/3208 |
| `2026-12-30 07:08` | GitHub · `openai/codex-security` | **`#4519`**：锁定绝对 registry tarball 至 npm 正式包，防 fork 冒充；同批 [`#4505`](https://github.com/openai/codex-security/pull/4505) 评测切软链。 | https://github.com/openai/codex-security/pull/4519 |
| `2026-12-29 21:23` | GitHub · `openai-agents-python` | **`#7088`**：Realtime Runner 新增可选 `max_buffered_audio_bytes` 防止慢消费者堆积音频 OOM。 | https://github.com/openai/openai-agents-python/pull/7088 |
| `2026-12-29 17:15` | GitHub · `openai-agents-js` | **`#3190`**：快照与复用指纹排除 `ephemeral: false` 的 UnixLocal/Docker 挂载。 | https://github.com/openai/openai-agents-js/pull/3190 |
| `2026-12-29 16:40` | GitHub · `openai/openai-cookbook` | **`#3948`**：赶在 `2027-01-06` TTS 关停前将双工评测语音迁至 `gpt-realtime-2.1-mini`；同日 [`#3943`](https://github.com/openai/openai-cookbook/pull/3943) 完成全部 68 篇指南迁移。 | https://github.com/openai/openai-cookbook/pull/3948 |
| `2026-12-29` | OpenAI Developers Blog | **`How to make your 3D worlds sound better`**：展示 `GPT-6.3 Astra` + 立体声音效 + WebAssembly/HRTF `AudioWorklet` 空间音频工作流。 | https://developers.openai.com/blog/how-to-make-your-3d-worlds-sound-better |
| `2026-12-29` | OpenAI Help Center | **`20001764`**：Sound Generation 全球付费开放说明（无 API）；另有 [`12003714`](https://help.openai.com/en/articles/12003714-chatgpt-business-models-and-limits)（Business 限额与 12-31 优惠到期）、[`20001516`](https://help.openai.com/en/articles/20001516-managing-usage-with-gpt-6-astra-in-chatgpt-and-codex) 与 [`20001256`](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt)。 | https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex |

<figure class="source-image">
  <a href="https://github.com/openai/openai-agents-python/pull/7107"><img src="https://opengraph.githubassets.com/96d71f04247cb234c8a15120f885c73eab8662369d7bb1e281b21e9cec5299e7/openai/openai-agents-python/pull/7107" alt="openai/openai-agents-python PR #7107 GitHub 社交预览图（Codex turn cleanup when descendants inherit pipes）" loading="lazy" /></a>
  <figcaption><a href="https://github.com/openai/openai-agents-python/pull/7107">图片来源：GitHub（openai/openai-agents-python PR #7107，2026-12-30）</a></figcaption>
</figure>

*(注：官方发布与工程合入不计入正面社区口碑。)*

## 社区口碑（Love / Hate / 结论）

### Love
- `r/OpenAI`（`1ywwirq`）中个别用户肯定 Codex 实际构建能力（如完成 Fusion CAD 插件与 macOS ANT+/BTLE 功率计应用）；腾讯 Hypa（详见行业专题页）亦复用 Codex 脚手架控制机器人。

### Hate
- **Prompt Cache 崩塌与配额骤降（最突出痛点）**：[`community.openai.com#1451139`](https://community.openai.com/t/codex-desktop-11-quota-consumed-by-a-greeting-and-12-after-a-55-minute-break-due-to-prompt-cache-loss/1451139) 对照实测显示 429K 上下文会话（`GPT-6.2 Sol Medium`）仅暂停 55 分钟后发 `"oi"`，命中率自 `99.97%` 跌至 `3.22%`（精准退回 `13,824` token），单次烧掉 **12% 的 5h 额度**；[`r/OpenAI/1ywwirq`](https://www.reddit.com/r/OpenAI/comments/1ywwirq/) Plus 用户报 9 分钟耗光 80% 额度；`codex#71487` 报 Pro 周配额在 `48% ↔ 100%` 间抖动。
- **质量波动抱怨 vs 外部基准对照**：论坛 `#1450809` / `#1451213` 等抱怨 `GPT-6.3 Astra` 偶发指令漂移或知识截断疑虑，但外部 [`aistupidlevel.info`](https://aistupidlevel.info/models/gpt-6-3-astra)（`12-30 00:05 UTC`）显示 `94 ± 2.2/100` 无持续下跌，提示更可能系路由/缓存或账号侧方差。
- **封号申诉秒关、Dots 限额与故障**：论坛 `#1451407`/`#1451273` 反馈付费号无预警封禁且申诉 21 秒被机器人秒关；`#1451078`/`#1451289` 指 Dots 日限额阻断普通对话；`#1451256` 报 Work Cloud Browser 自 12-28 无法启动；`codex#71669`/`#71671` 报 macOS 软链 panic 与 Windows Skydive 闪退。

### 综合情感判断
- **倾向**：**明显偏负（Strongly Negative）**。
- **置信度**：**高** — 跨 OpenAI 论坛、Reddit 与 `openai/codex` GitHub Issue（170 条/24h）均带遥测日志交叉印证；但“静默降智”缺乏服务端实锤，按待确认抱怨标注。

## 竞品对比
- **[`Clawdboard`（`12-29 03:34 UTC`，105 名自愿开发者样本）](https://clawdboard.ai/stats/tools)**：API 等效消耗 `Claude Code` **71.5%** > `Codex CLI` **20.7%** > `Pi` **3.0%** > `OpenCode` **2.6%** > `Hermes Agent` **1.8%** > `DSH` **0.0%**（小样本自选偏差，仅作参考）。
- **腾讯 Hypa / Perch / Skydive vs PauliBot**：`TechNode`（`12-30`）对比 Skydive 实时视频流桌面操控与 PauliBot 无障碍树优先方案；`Cline` 未见新 24h 对比帖。

## 补漏（24–48h 新发现）
- **[`X · @OpenAIDevs/status/2137619257206976604`](https://x.com/OpenAIDevs/status/2137619257206976604)**（按 Snowflake ID 推算 `2026-12-29 02:38:40 +08:00`，智源社区 `12-30` 引用）：Codex Cloud 支持 iPhone/iPad 应用免 Xcode 浏览器实时预览。
- **`openai/codex#71401`**（`12-28 21:29` 开，`12-30 04:23 +08:00` 更新）：`0.180.0` 缓存回退烧掉 62% 额度报告。
- **CNA / Reuters 四州 AG 诉讼全文**（`2026-12-29 01:07 +08:00`）：补全 7 份宣誓证词涉事研究员姓名与 OpenAI 否认回应（详见行业专题页）。

## 日期未确认
- `developers.openai.com/blog/how-to-make-your-3d-worlds-sound-better` 及 Help Center `20001764`、`12003714`、`20001516`、`20001256` 页面仅标 `Dec 29, 2026`，无精确时分。
- `X · @OpenAIDevs/status/2137619257206976604` `oEmbed` 受阻，时间戳由 Snowflake ID 估算。

## 观察池与未证实传闻
- **观察池**：FT（付费墙 `12-28`）据称 OpenAI 未达 Q4 内部销售目标、年化约 $50B、季亏 $13.5B 并瞄准 2027 H1 IPO（[`Compound`](https://www.compound.ie/) 等二手转述，未获官方确认）；四州诉讼法院卷宗未直读；`GPT-6.3 Astra` 静默降智传言（与第三方稳态基准相左）。
- **未证实传闻**：论坛猜测“ChatGPT Ada / GPT-7 即将上线”；匿名评论称“3 天重置 4 次额度”。

## 来源链接
- [openai/codex-security PR #4406](https://github.com/openai/codex-security/pull/4406)
- [openai/openai-agents-python PR #6909](https://github.com/openai/openai-agents-python/pull/6909)
- [openai/openai-agents-js PR #3229](https://github.com/openai/openai-agents-js/pull/3229)
- [openai/openai-agents-js PR #3228](https://github.com/openai/openai-agents-js/pull/3228)
- [openai/openai-agents-python PR #7104](https://github.com/openai/openai-agents-python/pull/7104)
- [openai/openai-agents-js PR #3227](https://github.com/openai/openai-agents-js/pull/3227)
- [openai/openai-agents-python PR #7111](https://github.com/openai/openai-agents-python/pull/7111)
- [openai/openai-agents-python PR #7110](https://github.com/openai/openai-agents-python/pull/7110)
- [openai/openai-agents-python PR #7108](https://github.com/openai/openai-agents-python/pull/7108)
- [openai/openai-agents-python PR #7107](https://github.com/openai/openai-agents-python/pull/7107)
- [openai/codex-security PR #4495](https://github.com/openai/codex-security/pull/4495)
- [openai/codex-security PR #4507](https://github.com/openai/codex-security/pull/4507)
- [openai/openai-agents-js PR #3208](https://github.com/openai/openai-agents-js/pull/3208)
- [openai/codex-security PR #4519](https://github.com/openai/codex-security/pull/4519)
- [openai/codex-security PR #4505](https://github.com/openai/codex-security/pull/4505)
- [openai/openai-agents-python PR #7088](https://github.com/openai/openai-agents-python/pull/7088)
- [openai/openai-agents-js PR #3190](https://github.com/openai/openai-agents-js/pull/3190)
- [openai/openai-cookbook PR #3948](https://github.com/openai/openai-cookbook/pull/3948)
- [openai/openai-cookbook PR #3943](https://github.com/openai/openai-cookbook/pull/3943)
- [OpenAI Blog: How to make your 3D worlds sound better](https://developers.openai.com/blog/how-to-make-your-3d-worlds-sound-better)
- [Help Center: Generating sound in ChatGPT and Codex](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex)
- [Help Center: ChatGPT Business models and limits](https://help.openai.com/en/articles/12003714-chatgpt-business-models-and-limits)
- [Help Center: Managing usage with GPT-6 Astra](https://help.openai.com/en/articles/20001516-managing-usage-with-gpt-6-astra-in-chatgpt-and-codex)
- [Help Center: Plugins in ChatGPT](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt)
- [OpenAI Community #1451139](https://community.openai.com/t/codex-desktop-11-quota-consumed-by-a-greeting-and-12-after-a-55-minute-break-due-to-prompt-cache-loss/1451139)
- [r/OpenAI 1ywwirq](https://www.reddit.com/r/OpenAI/comments/1ywwirq/)
- [aistupidlevel.info: GPT-6.3 Astra](https://aistupidlevel.info/models/gpt-6-3-astra)
- [Clawdboard Tool Stats](https://clawdboard.ai/stats/tools)
- [X · @OpenAIDevs/status/2137619257206976604](https://x.com/OpenAIDevs/status/2137619257206976604)

## 采集状态

- **已检查来源**：`openai.com/news`、`developers.openai.com`（changelog/deprecations/models/blog）、`status.openai.com`、`help.openai.com` 9 篇核心文档、VS Code / JetBrains 市场、`orgs/openai` 全部 30 活跃仓（`codex`、`openai-agents-python/js`、`codex-security`、`openai-cookbook`、`openai-python/node/go/java`、`openai-live-esp32`、`community-plugins` 等）、OpenAI 论坛、Reddit、HN、Clawdboard 与 aistupidlevel。
- **失败来源及原因**：`pymnts.com` / `ft.com` 受阻或付费墙；`site:x.com` / `oEmbed` 与部分 Reddit 子版搜索为空；`deprecations` 页面被 browse 截断（Assistants 关停已另核）；Shell 仅通 `github.com`。
- **候选与保留**：初筛候选 **245** 条，去重保留 **29** 条核心来源。
- **二次补搜**：已执行（`secondPass: true`），完成 Developers Blog 音效指南、Help Center `20001764`/`12003714`、`codex-security#4495`/`#4507` 与 `agents-python#7107` 源码级核验。

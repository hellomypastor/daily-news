---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-28T00:00:00+08:00"
updatedAt: "2026-12-28T11:06:46+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "openai/codex release rust-v0.181.0-alpha.32"
featuredUrl: "https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.32"
featuredSummary: "Codex CLI 过去 24 小时连续发布 alpha.26 至 alpha.32 共 7 个预发布版本（稳定版仍停留在 0.180.0）。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-28 04:21 +08:00"
featuredTags: ["codex","cli","release","prerelease"]
featuredImage: "https://opengraph.githubassets.com/faf14a72a41d312e89e8f3f2a1a4ad053c4ee7b401289abc786c053d9b03a714/openai/codex/releases/tag/rust-v0.181.0-alpha.32"
featuredImageAlt: "openai/codex rust-v0.181.0-alpha.32 GitHub Release 社交预览图"
featuredImageCaption: "图片来源：GitHub（openai/codex 预发布版 rust-v0.181.0-alpha.32，2026-12-28）"
tags:
  - "观察池"
  - "日期未确认"
  - "未证实传闻"
  - "admin-api"
  - "Agent"
  - "agents-api"
  - "agents-sdk"
  - "analysis"
  - "approvals"
  - "arc-agi-3"
  - "benchmarks"
  - "bsd"
  - "bug-report"
  - "business"
  - "chatgpt"
  - "ChatGPT"
  - "chatgpt-plus"
  - "claude-code"
  - "claude-opus-5.6"
  - "cli"
  - "codex"
  - "Codex"
  - "codex-security"
  - "community"
  - "comparison"
  - "cookbook"
  - "default-model"
  - "degradation"
  - "demo"
  - "dependency-trace"
  - "docs"
  - "duplex"
  - "evals"
  - "exec-server"
  - "fix"
  - "github-connector"
  - "gpt-6-luna"
  - "gpt-6.3-astra"
  - "hacker-news"
  - "handoff"
  - "holiday-reset"
  - "lean"
  - "macos"
  - "mcp"
  - "models"
  - "OpenAI"
  - "openai-go"
  - "openai-math"
  - "openai-python"
  - "orchestration"
  - "plugins"
  - "prerelease"
  - "pro-200"
  - "promptfoo"
  - "python"
  - "python-sdk"
  - "quota"
  - "rate-limits"
  - "realtime"
  - "release"
  - "remote"
  - "routing"
  - "science"
  - "sdk"
  - "security"
  - "sentiment"
  - "shared-pool"
  - "skydive"
  - "spotify"
  - "steering"
  - "support"
  - "tui"
  - "typescript"
  - "typescript-sdk"
  - "usage-reset"
  - "ux"
  - "verification"
  - "voice"
  - "X"
---

## 今日概览

统计窗口：`2026-12-27 11:00` – `2026-12-28 11:00 +08:00`（UTC `2026-12-27T03:00:00Z` – `2026-12-28T03:00:00Z`）。过去 24 小时 OpenAI 官方未发新商用模型或稳定版更新，但开源工程与研究两条线密集推进：**`openai/math` 合入宣称证明完整 BSD 猜想的 8 篇手稿及 Lean 形式化**（MIT 独立验证已通过 70/88 项检查，其余 9 项高负载挑战仍在运行）；**`openai/codex` 连发 7 个 alpha 预发布并大规模扩充 Python/TS SDK steering 与 MCP 能力**；**`openai-agents-python` 将默认模型切至 `gpt-6-luna`**。社区口碑焦点集中在假期重置推后周刷新周期、Business 席位静默降级争议以及 Skydive 空闲计费体验。

## Tier 1 监测矩阵

| 监测项 | 状态 | 过去 24 小时进展 / 核验基线 |
| --- | --- | --- |
| Codex CLI | 有新增（alpha 预发布 + 主干提交，无稳定版） | 连发 `rust-v0.181.0-alpha.26` 至 `alpha.32` 共 7 个预发布；稳定版停于 `0.180.0`（`2026-12-23`）。主干合入 82 次提交，含 TUI 重置误报修复（`#71157`）与 Noise 二进制校验下载（`#71239`）。 |
| VS Code / JetBrains 集成 | 官方无新增（第三方更新） | 官方 VS Code 扩展 `openai.chatgpt` 仍为 12-22/23 版本，JetBrains 无新官方发布；第三方 `Codex History Viewer v3.2.1` 于 12-27 更新。 |
| Codex cloud / remote tasks & PR agents | SDK/连接层更新；云端无新公告 | `#71239` 新增 exec-server Noise 加密连接上的校验二进制下载；`codex-action` 停于 `v1.16`（12-18）。 |
| ChatGPT agentic mode（Work / Dots / Sites / Space / Skydive） | 官方无新增；社区争议活跃 | 帮助中心最新停于 12-23；论坛集中反馈 Skydive 最小化后仍静默消耗周额度（`#1449658`）以及 12-14 合并共享池后的限额摩擦。 |
| 官方 Agent 构建产品（Agents API / Codex SDK / ChatKit） | 有新增（SDK / API / Cookbook） | Codex Python/TS SDK 批量合入 steering（`#71230`）、轮次内切换模型（`#71218`）、进程内 MCP（`#71107`）等；`openai-python#4546` 同步扩展 Agent 会话结果/环境/事件类型；`openai-cookbook#3835` 将数据分析示例移植到 TS。 |
| Responses API | Changelog 无新增；SDK 对齐 | API changelog 最新停于 12-21（`gpt-6.2-cyber`）；`openai-python#4546` 同步更新分页、媒体、组织 Webhook/成本筛选等接口。 |
| Agents SDK Python / TypeScript | 有新增（主干 PR，无新发版） | Python（`#7036`、`#7024`、`#7051`）切默认模型至 `gpt-6-luna` 并补齐远程输入队列与 steering；JS（`#3127`、`#3165`、`#3166`）补齐本地/远程 steering、handoff 审批恢复与采样默认值修复。 |
| Assistants API 弃用/迁移状态 | 无新变化（已停服） | 官方文档确认 Assistants API 已于 `2026-08-26` 关停，迁移指引指向 Responses 与 Conversations API。 |
| Realtime API / GPT-Live | 小幅 demo/Cookbook 修复 | 官方 API 停于 12-18 `gpt-live-1.2`；`openai-realtime-agents#180` 与 `openai-cookbook#3919` 分别修复建联错误报告与双工 PCM 时序。 |
| 当前官方 GPT / 推理 / Codex 模型家族 | 无新模型发布；默认模型切换 | 现行矩阵含 `gpt-6.3-astra`、`gpt-6.2-cyber`、`gpt-6-luna` 等。`openai-agents-python#7036` 将默认模型由 `gpt-5.6-luna` 迁至 `gpt-6-luna`；`openai/math#11` 使用未公开内部模型生成证明。 |

## Tier 2 监测矩阵

| 监测项 | 状态 | 备注 |
| --- | --- | --- |
| 浏览器 / Operator | 无新增 | 内置云端浏览器无 12-27/28 新变更记录（`ChatGPT Atlas` 已于 2026 年夏停用）。 |
| Desktop apps | 官方无新发版；Bug 反馈活跃 | `codex#70062`、`#70463`、`#64663` 等 Windows/macOS 端问题在 12-28 持续更新。 |
| GPTs / GPT Store、Canvas、Sora/视频、GPT Image/DALL·E | 无新增 | 自定义 GPTs 正向 Plugins 迁移（论坛 `#1449691` 呼吁筛选标签）；Sora 与 DALL·E 2/3 已停用；现行图像模型为 `gpt-image-2.6-sunburst/flare`。 |
| Voice、Connectors / MCP | 小幅修复；Spotify 传闻 | `openai-realtime-agents#180` 与 `openai-cookbook#3919` 修复语音边界；Codex SDK 大幅扩展 MCP；TestingCatalog 曝光疑似内置 Spotify 播放器截图（未证实）。 |

## Tier 3（企业、科研与安全）

- **科研（`openai/math#11`）**：合入 8 篇手稿（`family 387`，称 2,478 页）与 Lean 形式化证明，宣称证明数域上阿贝尔簇的完整 Birch–Swinnerton-Dyer（BSD）猜想。MIT Andrew V. Sutherland 独立验证页（https://math.mit.edu/~drew/full-bsd/ ，更新于 `2026-12-28 01:27 +08:00`）显示 **70/88 项检查通过**，其余 9/11 项仍在 384 GB AWS 隔离机运行；页面声明仅校验 OpenAI 提供的挑战陈述，尚未经过同行评审。Greg Brockman 相关推文（[X · @gdb](https://x.com/gdb/status/2137109245749575957) ，按帖子 ID 推算 `2026-12-27 16:52 +08:00`，未直连 oEmbed，已由 GitHub 一手仓库核实）亦引发关注。
- **企业与安全**：`openai/codex-security` 在 24h 内合并 14 个依赖追踪与清单修复 PR（如 `#4439`）；同时 `r/codex` 与论坛报告付费 Business 席位缺失 12-27 假期重置与疑似静默降级。

## 官方更新（按时间倒序）

1. **2026-12-28 10:17 +08:00｜`openai-agents-python` PR `#7051`**：修复模型启动阶段触发 steering 时丢失/截断当前 turn 状态。https://github.com/openai/openai-agents-python/pull/7051
2. **2026-12-28 10:11 +08:00｜`openai-agents-js` PR `#3166`**：修复请求体重复指定 `gpt-6-luna` 时覆盖采样默认值。https://github.com/openai/openai-agents-js/pull/3166
3. **2026-12-28 10:08 +08:00｜`openai-agents-js` PR `#3165`**：为已声明的自定义 handoff 目标恢复待审批状态。https://github.com/openai/openai-agents-js/pull/3165
4. **2026-12-28 09:36 +08:00｜`openai-realtime-agents` PR `#180`**：将格式错误的 Realtime 会话响应明确报为初始化错误。https://github.com/openai/openai-realtime-agents/pull/180
5. **2026-12-28 08:23 +08:00｜`openai/codex-security` PR `#4439`**：本窗口合并 14 个提交，增强 Dockerfile.prod 依赖追踪、Pub 漏洞范围及 cnpm/npmmirror/Maven/go.mod 清单处理。https://github.com/openai/codex-security/pull/4439
6. **2026-12-28 06:51 +08:00｜`openai-cookbook` PR `#3835` 与 `#3918`**：将 Agents API 数据分析示例移植至 TypeScript，并在 Node 26 严格 TS 下运行 Promptfoo 评测（[PR #3918](https://github.com/openai/openai-cookbook/pull/3918)）。https://github.com/openai/openai-cookbook/pull/3835
7. **2026-12-28 04:56 +08:00｜`openai/openai-python` PR `#4546`**：30 文件大更新，同步模型列表分页、Agent 会话结果/环境/事件类型、媒体输入与组织 Webhook/成本筛选。https://github.com/openai/openai-python/pull/4546
8. **2026-12-28 04:21 +08:00｜`openai/codex` 发布 `rust-v0.181.0-alpha.32`**：24h 内连发 `alpha.26–32` 共 7 个预发布版。https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.32
9. **2026-12-28 03:58 +08:00｜`openai-go` commit `fbb09626f`**：修正模型列表响应示例。https://github.com/openai/openai-go/commit/fbb09626f
10. **2026-12-28 03:34 +08:00｜`openai-cookbook` PR `#3919`**：修复全双工语音评测跨 PCM 数据包边界的时序保持。https://github.com/openai/openai-cookbook/pull/3919
11. **2026-12-28 02:47 +08:00｜`openai/codex` PR `#71239`**：在 exec-server Noise 加密连接上支持带校验的二进制文件下载。https://github.com/openai/codex/pull/71239
12. **2026-12-28 01:44 +08:00｜`openai/codex` PR `#71230`**：支持 TS Codex SDK 在运行回合动态 steer。https://github.com/openai/codex/pull/71230
13. **2026-12-28 00:40 +08:00｜`openai/codex` PR `#71218`**：支持 Python Codex SDK 在单回合内切换模型（同批含进程内 MCP 等 40+ PR）。https://github.com/openai/codex/pull/71218
14. **2026-12-27 19:27 +08:00｜`openai/codex` PR `#71157`**：避免 TUI 将未确认的额度重置误报为失败。https://github.com/openai/codex/pull/71157
15. **2026-12-27 15:49 / 15:41 +08:00｜Agents SDK steering 同步上线**：JS [`#3127`](https://github.com/openai/openai-agents-js/pull/3127) 与 Python [`#7024`](https://github.com/openai/openai-agents-python/pull/7024) 支持远程运行输入队列与 steering。
16. **2026-12-27 15:10 +08:00｜`openai/math` PR `#11`**：合入 `family 387` 完整 BSD 手稿及 Lean 形式化。https://github.com/openai/math/pull/11
17. **2026-12-27 11:38 +08:00｜`openai-agents-python` PR `#7036`**：默认模型由 `gpt-5.6-luna` 切换至 `gpt-6-luna`。https://github.com/openai/openai-agents-python/pull/7036

<figure class="source-image">
  <a href="https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.32"><img src="https://opengraph.githubassets.com/faf14a72a41d312e89e8f3f2a1a4ad053c4ee7b401289abc786c053d9b03a714/openai/codex/releases/tag/rust-v0.181.0-alpha.32" alt="openai/codex rust-v0.181.0-alpha.32 GitHub Release 社交预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.32">图片来源：GitHub（openai/codex 预发布版 rust-v0.181.0-alpha.32，2026-12-28）</a></figcaption>
</figure>

*(注：官方发版、PR 与研究合入不计入社区正面口碑。)*

## 社区口碑：Love / Hate

### Love（正面反馈）
- **假期重置与数学推进速度**：[Andro-News](https://andro-news.com/en/openai-teases-daily-holiday-resets-for-codex-usage-limits/) 提到连续重置减轻了假期试验压力；[MACCUS](https://maccus.fr/en/openai-full-bsd-proof/) 转引数学家对弱 BSD 到完整 BSD 仅间隔 6 天的震撼评价。

### Hate（负面反馈与摩擦）
- **假期重置覆盖周刷新日 & Business 遗漏**：[论坛 `#1449696`](https://community.openai.com/t/pro-200-why-do-three-christmas-resets-replace-our-scheduled-weekly-refresh/1449696) 多名 Pro 200 用户抱怨在余量 90–95% 时被强制重置并推后原定周刷新日；[论坛 `#1449046`](https://community.openai.com/t/business-workspace-missing-the-december-27-codex-holiday-reset/1449046) 反馈 Business 工作区未收到 12-27 重置。
- **共享池计量与 Skydive 空闲扣费**：[r/ChatGPT `1yruluq`（Update #3）](https://www.reddit.com/r/ChatGPT/comments/1yruluq/chatgpt_plus_what_exactly_is_still_included_in/) 称锁定 Instant 用 GitHub 连接器单次耗掉 27% 5h / 4% 周额度；[论坛 `#1449658`](https://community.openai.com/t/skydive-meters-your-allowance-while-it-sits-idle-minimising-isnt-stopping-and-the-indicator-is-far-too-easy-to-miss/1449658) 抱怨 Mac 版 Skydive 最小化后仍静默消耗 41% 周额度。
- **疑似静默降级争议升级**：[r/codex `1yv79at`](https://www.reddit.com/r/codex/comments/1yv79at/silent_peraccount_codex_degradation_has_now/) 与 [`openai/codex#71282`](https://github.com/openai/codex/issues/71282) 反映 4/11 付费 Business 席位及部分 Pro 200 账号出现 `cached_input=0` / 疑似路由至 `gpt-5.6-luna`（**官方尚未确认根因**）。
- **数学验证负担**：[HN `#51072320`](https://news.ycombinator.com/item?id=51072320)（103 pts / 28 评论）讨论 AI 生成海量证明后人类数学家核对可读性与陈述等价性的负担。

### 口碑评估与置信度
- **总体判断**：**额度/路由/稳定性维度明显偏负，数学进展呈现惊叹与审慎怀疑并存**。
- **置信度**：**高**（计费/降级情绪在 Reddit、官方论坛、GitHub Issues 多源印证；BSD 评论尚处早期，置信度中等）。

## 竞品横向对比

- **Claude Code**：[WinBuzzer](https://winbuzzer.com/2026/12/27/how-ai-scores-rose-from-under-1-percent-to-100-percent-on-arc-agi-3-puzzle-games-xcxwbn/) 回顾 ARC-AGI-3：标准测试下 Opus 5.6（`86.6%` XHigh）领先 GPT-6.3 Astra（`83%` Max），Provider Adapter 下两者均达 `100%`（估算成本 `$7,700` vs `$13,000`）。[Andro-News](https://andro-news.com/en/openai-teases-daily-holiday-resets-for-codex-usage-limits/) 对比 OpenAI 重置推后周期 vs Anthropic 自动 2× 额度保留刷新日。[AI Post Hub](https://www.aiposthub.com/en/openfactory-agently-claude-codex-terminal-en-75bd68/) 报道 OpenFactory 编排双端时观察到 Codex 跳过评审的个案。
- **Cursor / Cline / Pi / DSH**：本窗口暂无针对 Codex 的新权威基准横评；生态信号详见开源专题页与行业专题页。

## 日期未确认

- **`openai/math#11` 手稿内部署日期与公开推文时间**：手稿内标 `Dec 25`，GitHub 合并时间为 `12-27 15:10 +08:00`；`@gdb` 推文时间按 ID 推算。
- **静默降级争议起止时间**：多名用户在 12-19 至 12-28 不同时间报告，服务端根因未确认。

## 观察池

- **内置 Spotify 播放器泄露截图**：[TestingCatalog](https://www.testingcatalog.com/chatgpt-is-working-on-a-built-in-spotify-music-player/) 转引泄露截图称 ChatGPT 正在测试内置播放器，**未证实**。
- **Codex 每日重置预告（X 二手线索）**：[X · @thsottiaux](https://x.com/thsottiaux/status/2137338978378641753)（按帖子 ID 推算 `2026-12-28 08:04 +08:00`，仅二手摘录、未直连 oEmbed）称美西 16:00 执行重置；并无正式长期政策承诺。

## 来源链接

- https://github.com/openai/openai-agents-python/pull/7051
- https://github.com/openai/openai-agents-js/pull/3166
- https://github.com/openai/openai-agents-js/pull/3165
- https://github.com/openai/openai-realtime-agents/pull/180
- https://github.com/openai/codex-security/pull/4439
- https://github.com/openai/openai-cookbook/pull/3835
- https://github.com/openai/openai-cookbook/pull/3918
- https://github.com/openai/openai-python/pull/4546
- https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.32
- https://github.com/openai/openai-go/commit/fbb09626f
- https://github.com/openai/openai-cookbook/pull/3919
- https://github.com/openai/codex/pull/71239
- https://github.com/openai/codex/pull/71230
- https://github.com/openai/codex/pull/71218
- https://github.com/openai/codex/pull/71157
- https://github.com/openai/openai-agents-js/pull/3127
- https://github.com/openai/openai-agents-python/pull/7024
- https://github.com/openai/math/pull/11
- https://github.com/openai/openai-agents-python/pull/7036
- https://math.mit.edu/~drew/full-bsd/
- https://maccus.fr/en/openai-full-bsd-proof/
- https://news.ycombinator.com/item?id=51072320
- https://andro-news.com/en/openai-teases-daily-holiday-resets-for-codex-usage-limits/
- https://winbuzzer.com/2026/12/27/how-ai-scores-rose-from-under-1-percent-to-100-percent-on-arc-agi-3-puzzle-games-xcxwbn/
- https://www.testingcatalog.com/chatgpt-is-working-on-a-built-in-spotify-music-player/
- https://www.reddit.com/r/codex/comments/1yv79at/silent_peraccount_codex_degradation_has_now/
- https://github.com/openai/codex/issues/71282
- https://community.openai.com/t/pro-200-why-do-three-christmas-resets-replace-our-scheduled-weekly-refresh/1449696
- https://community.openai.com/t/business-workspace-missing-the-december-27-codex-holiday-reset/1449046
- https://community.openai.com/t/skydive-meters-your-allowance-while-it-sits-idle-minimising-isnt-stopping-and-the-indicator-is-far-too-easy-to-miss/1449658
- https://www.reddit.com/r/ChatGPT/comments/1yruluq/chatgpt_plus_what_exactly_is_still_included_in/
- https://www.aiposthub.com/en/openfactory-agently-claude-codex-terminal-en-75bd68/
- https://x.com/gdb/status/2137109245749575957
- https://x.com/thsottiaux/status/2137338978378641753

## 采集状态

- **已检查来源**：`orgs/openai` 全量近期活跃仓（`codex`、`codex-security`、`openai-agents-python/js`、`openai-python/go/node/java`、`openai-cookbook`、`openai-realtime-agents`、`math` 等）；OpenAI 官方文档/状态页；MIT `full-bsd` 验证页；OpenAI Developer Community、Reddit、HN、V2EX 与独立媒体；X 独立采集线索（`@gdb`、`@thsottiaux`）。
- **失败来源及原因**：X 直连与 oEmbed 受环境限制（时间按帖子 ID 推算）；`platform.openai.com` 已迁至 `developers.openai.com`；`r/ChatGPTCoding`、`r/singularity` 无新帖；NYT 付费墙；Shell 无法直连 `opengraph.githubassets.com`（图片 URL 为直接提取自 `github.com` HTML 的 `og:image`）。
- **候选与保留**：初筛候选 **152** 条，去重后保留 **34** 条来源。
- **二次补搜**：未触发（主搜索已获充分一手来源）。

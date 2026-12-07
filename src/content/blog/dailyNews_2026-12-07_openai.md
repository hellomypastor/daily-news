---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-07T00:00:00+08:00"
updatedAt: "2026-12-07T11:07:27+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "OpenAI Java SDK v5.0.0"
featuredUrl: "https://github.com/openai/openai-java/releases/tag/v5.0.0"
featuredSummary: "发布 v5.0.0 主版本：要求 Kotlin 2.3+，移除已停服的 Assistants/Threads/Videos/Evals 绑定，新增 cyber access programs、子代理 token 用量与 image edits 审查控制。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-07 06:00 +08:00"
featuredTags: ["SDK","Java","Agents API"]
featuredImage: "https://opengraph.githubassets.com/30dafdf1f2d94899591c284099e7a7e9a6110fa287faf2c2871ec5c29aae2b3a/openai/openai-java/releases/tag/v5.0.0"
featuredImageAlt: "OpenAI Java SDK v5.0.0 官方 GitHub 发布页预览图"
featuredImageCaption: "图片来源：OpenAI GitHub"
tags:
  - "观察池"
  - "较旧背景"
  - "配额"
  - "日期未确认"
  - "社区口碑"
  - "未证实"
  - "未证实传闻"
  - "预发布"
  - "Ads"
  - "Agent"
  - "Agents"
  - "Agents API"
  - "Android"
  - "API"
  - "Assistants API"
  - "Benchmark"
  - "Browser"
  - "Bug"
  - "Business"
  - "ChatGPT"
  - "Claude Code"
  - "CLI"
  - "Codex"
  - "Codex Cloud"
  - "Daybreak"
  - "DeepSeek Harness"
  - "Deprecations"
  - "Dots"
  - "Enterprise"
  - "Gov"
  - "GPT Image"
  - "GPT-6"
  - "Harness"
  - "Hate"
  - "HN"
  - "IDE"
  - "Industry"
  - "Java"
  - "JetBrains"
  - "Love"
  - "Math"
  - "MCP"
  - "Migration"
  - "Models"
  - "OpenAI"
  - "OpenAI Academy"
  - "Pi"
  - "Policy"
  - "Privacy"
  - "Pro"
  - "Research"
  - "Responses API"
  - "Safety"
  - "Scheduled Tasks"
  - "SDK"
  - "Security"
  - "Status"
  - "Subagents"
  - "Voice"
---

## 今日概览

本轮检索覆盖主窗口 **2026-12-06 11:00 至 2026-12-07 11:07（Asia/Shanghai）**。过去 24 小时内，OpenAI 未发布新大模型或新的官网博客文章，但开发者 SDK、服务可用性与行业监管侧出现多项实质进展：

1. **Java SDK 迎来主版本 `v5.0.0` 大更新，多语言 SDK 主干密集对齐 Agents 与图像能力**：[`openai/openai-java` `v5.0.0`](https://github.com/openai/openai-java/releases/tag/v5.0.0) 于 12 月 7 日 06:00（上海时间）正式发布，完成对已停服 Assistants/Threads/Videos/Evals 绑定的清理，要求 Kotlin 2.3+，并同步上线 agent session `cyber access programs`、子代理 token 用量统计与 `image edits` 审查级别参数；Python、Node、Go、Ruby 与 CLI 主干也在窗口内合并了对应提交及 Responses 图像上下文压缩参数。
2. **Codex CLI 预发布密集迭代至 `alpha.29`**：`openai/codex` 在 24 小时内连推 `0.176.0-alpha.24` 至 [`0.176.0-alpha.29`](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.29)（12 月 7 日 10:14 +08:00），主干提交聚焦 TUI 本地/云端 `/agents` 菜单开关与子代理模型按需查询工具，但所有 alpha 发布页均无正式变更日志。
3. **ChatGPT 突发轻度对话报错与持续稳定性告警**：[OpenAI Status](https://status.openai.com/api/v2/summary.json) 于 12 月 7 日 10:58 +08:00 通报“Elevated errors with ChatGPT conversations”（`minor`），11:01 +08:00 已施以缓解并进入监测；此前 Codex Cloud 的间歇性报错监测条目亦仍挂起。同时 Reddit 与官方论坛出现 Plus 定时任务（Scheduled Tasks）失效、Android 长对话 OOM 崩溃等集中反馈。
4. **NSA 拟管束 AI 密码学研究与商业化拷问**：路透社 12 月 6–7 日独家报道（[Straits Times](https://www.straitstimes.com/world/united-states/us-intelligence-agency-weighing-restrictions-on-ai-powered-cryptography-work) / [MLQ.ai](https://mlq.ai/news/nsa-weighs-security-clearances-for-ai-encryption-research-sources-say/)）称美国 NSA 正酝酿要求产业界 AI 密码学研究人员持安全许可并享有发现优先查看权，OpenAI、Anthropic 与 Google 已应要求暂停相关研究；商业侧，CFO Sarah Friar 此前称“ChatGPT 广告年化 30 亿美元运行率”被披露系按网络星期一单日推算而在 [Hacker News](https://news.ycombinator.com/item?id=50784182) 引发热议，[Bloomberg / MLQ.ai](https://mlq.ai/news/softbank-credit-risk-surges-to-highest-level-since-2009-on-openai-concerns-bloomberg-reports/) 则报导软银 CDS 因担忧 OpenAI 营收增速放缓升至 2009 年以来新高。社区层面，12 月合并 Chat/Work/Codex 配额后的快速消耗与 12 月 11 日 Standard Voice 退役继续主导负向舆论。

<figure class="source-image">
  <a href="https://github.com/openai/openai-java/releases/tag/v5.0.0"><img src="https://opengraph.githubassets.com/30dafdf1f2d94899591c284099e7a7e9a6110fa287faf2c2871ec5c29aae2b3a/openai/openai-java/releases/tag/v5.0.0" alt="OpenAI Java SDK v5.0.0 官方 GitHub 发布页预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/openai/openai-java/releases/tag/v5.0.0">图片来源：OpenAI GitHub</a></figcaption>
</figure>

## Tier 1：编码、Agent 与开发者平台

| 产品 | 状态 | 核实结果 |
|---|---|---|
| Codex CLI | **窗口内预发布推进（无 changelog）** | 继 `alpha.23` 后，24 小时内连推 `0.176.0-alpha.24`（12-06 12:50 +08:00）至 [`0.176.0-alpha.29`](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.29)（12-07 10:14 +08:00）；发布页仅含标题无变更日志，官方稳定版 changelog 仍停留在 12-04 `0.174.0`。`main` 分支提交包括在 TUI 实验菜单暴露本地与云端 `/agents` 任务（[`#66091`](https://github.com/openai/codex/commit/06aeb39f193b75ac2d8ab94dcdb5b373d0afed0e)）及新增 `list_agent_models` 子代理模型目录查询工具（[`#66068`](https://github.com/openai/codex/commit/0e02d02001f336d53cc018d1cf10644e579b641b)），均默认关闭并留入 `观察池`。 |
| VS Code / JetBrains 集成 | 无新增 | VS Code 扩展 `openai.chatgpt` 仍为 12-05 的 `26.51201.41126`；官方 [Codex IDE 文档](https://developers.openai.com/codex/ide) 与 [JetBrains AI Assistant 文档](https://www.jetbrains.com/help/ai-assistant/codex-agent.html) 确认 JetBrains 与 Xcode 通过各自原生入口集成 Codex，过去 24 小时无新版本或变更。 |
| Codex cloud / remote tasks / PR agents | **监控中（无新增功能）** | 未见云端或 PR 代理新特性发布；[OpenAI Status](https://status.openai.com/api/v2/summary.json) 仍维持“Codex Cloud 启动与恢复任务偶发错误”的监测状态（官方称当前运行正常）。 |
| ChatGPT agentic mode / dots | 无新增官方公告 | 过去 24 小时无官方发布；但社区对 Plus 普及后的 Dot 登录隐私及中断问题、Scheduled Tasks 工具调用失效出现较多反馈（见 Hate 与 `观察池`）。 |
| 当前官方 Agent 构建产品（Agents API） | **SDK 发版与主干对齐** | 官方 API changelog 无新增；但 [`openai/openai-java` `v5.0.0`](https://github.com/openai/openai-java/releases/tag/v5.0.0)（12-07 06:00 +08:00）正式合入 agent session `cyber access programs` 与子代理 token 用量字段；`openai-python`（[`#4378`](https://github.com/openai/openai-python/commit/05bd7a3cf813353cb0f76355fea2cc346dcc6e6a)、[`#4373`](https://github.com/openai/openai-python/commit/1dc6f02f737e442ba0351fe71f1bb3a5c5c1b82a)）、Node、Go 与 Ruby 主干亦于同周期合并对齐，尚待各自发版。 |
| Responses API | 无新增官方公告（CLI 主干准备中） | API 文档与 changelog 过去 24 小时无新条目；`openai/openai-cli` 主干合入 [`#901`](https://github.com/openai/openai-cli/commit/145016de93d3768c70924515af39f21fc6ef897f)（12-07 01:44 +08:00），为 `responses create` 与 `compact` 增加 `--image.context-compression`（`auto`/`enabled`/`disabled`）参数（未发新 tag）。 |
| Agents SDK Python / TypeScript | 无新增正式版本 | `openai-agents-python` 最新 tag 仍为 12-04 `v1.0.0-alpha.4`（最近稳定版 `v0.26.2`），窗口内仅有跳过空 AnyLLM 推理块（`#6482`）与 MCP 重连文档修正；`openai-agents-js` 最新 tag 仍为 12-01 `@openai/agents@0.23.1`，窗口内仅为依赖更新与非严格工具文档示例。 |
| Assistants API 迁移 | 无新增变更（SDK/CLI 清理已退役绑定） | [Assistants migration guide](https://developers.openai.com/api/docs/assistants/migration) 维持 2026-08-26 已停服口径；[`openai-java v5.0.0`](https://github.com/openai/openai-java/releases/tag/v5.0.0) 与 `openai-cli` 主干 [`#903`](https://github.com/openai/openai-cli/commit/3119247b11c33c3f818640a654ad5a1067070172)（12-07 06:32 +08:00）已移除已停服的 Assistants、Threads、Videos 与 Evals 绑定/命令。 |
| Realtime API / GPT-Live | 无新增 | API changelog 与 Realtime / GPT-Live 指南过去 24 小时无变动，现行版本仍为 `gpt-live-1.1` 与 `gpt-realtime-2.1`；`/v1/audio/translations` 维持 2027-02-26 退役计划。 |
| 当前 GPT / reasoning / Codex 模型族 | 无新增模型（12-11 下线临近） | 窗口内无新模型发布，现行主力仍为 `gpt-6.2-astra`、`gpt-6.2-sol`、`gpt-6.1-terra`、`gpt-6-luna`；[API Deprecations](https://developers.openai.com/api/docs/deprecations) 提醒 `gpt-5`、`gpt-5-mini`、`gpt-5-nano`、`gpt-5-pro` 与 `o3`、`o3-pro` 将于 **2026-12-11** 停服。网传“GPT-6.3 Sol”属无官方证实传闻，归入 `观察池`。 |

## Tier 2：ChatGPT 体验

| 类别 | 状态 | 核实结果 |
|---|---|---|
| 浏览器 / Operator、Desktop、GPTs / GPT Store、Canvas、Sora / 视频、Voice 与 Connectors / MCP | **无新增官方功能发布** | 过去 24 小时内均无新产品上线或正式公告。其中 Sora 网页/App 与 API 已于 2026 年先后停服；自定义 GPTs 与 Standard / Advanced Voice 仍按既定计划于 **2026-12-11** 退役（Standard Voice 无障碍用户挽留声浪在 Reddit 持续升温）。另 [ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) 仍停在 12-04 条目。 |
| ChatGPT 服务运行状况 | **轻度故障缓解监测中** | [OpenAI Status](https://status.openai.com/api/v2/summary.json) 于 `2026-12-07 10:58:56 +08:00` 通报“Elevated errors with ChatGPT conversations”（`minor`），11:01:35 +08:00 已部署缓解措施并继续观察恢复情况。 |
| GPT Image（SDK 同步） | **SDK 接口参数对齐** | `openai-java v5.0.0` 已发布、以及 `openai-python` [`#4380`](https://github.com/openai/openai-python/commit/22bb48120f0835d23f049e198f95dcb29d982c2f)（12-07 01:47 +08:00）与 Node/Go/Ruby 主干合入 `image edits` 审查等级控制（`moderation: auto | low`）。 |
| 培训与开发者布道 | **窗口内直播预告** | OpenAI Academy 政府社区发布 [`Codex 101: Introduction to Agentic Coding`](https://academy.openai.com/public/clubs/government/events/codex-101-introduction-to-agentic-coding-jixx96g6hj) 直播活动（北京时间 12 月 8 日凌晨 03:00–04:00），围绕真实代码库任务委派与变更验收。 |

## Tier 3：企业、安全与行业

1. **NSA 酝酿对 AI 密码学研究实施安全许可与“优先查看”规则（已核实媒体独家报道）**：据路透社 12 月 6–7 日报道（[Straits Times](https://www.straitstimes.com/world/united-states/us-intelligence-agency-weighing-restrictions-on-ai-powered-cryptography-work) / [MLQ.ai](https://mlq.ai/news/nsa-weighs-security-clearances-for-ai-encryption-research-sources-say/)），美国国家安全局已向主要 AI 实验室征询拟议限制措施，包括要求从事敏感密码学研究的人员持美国政府安全许可、限制商用 AI 挖掘加密弱点，并给予 NSA 对 AI 辅助破译重要发现的优先访问权；报道还披露 Google（11 月起）、OpenAI 与 Anthropic（10 月起）均已应 NSA 要求暂停相关研究。OpenAI 对路透社拒绝置评；安全专家 Christopher Soghoian 质疑“无法垄断数学”且担心情报机构兼具攻防双重角色。该动向与 12 月 5 日 OpenAI/Anthropic 联合声明直接呼应。
2. **OpenAI 商业与资本市场传导效应**：
   - **广告年化口径争议**：[Hacker News #50784182](https://news.ycombinator.com/item?id=50784182)（340+ 赞、194+ 评论）与广告行业媒体 [The Keyword](https://www.thekeyword.co/news/chatgpt-ads-3-billion-run-rate)（12-06）聚焦 CFO Sarah Friar 日前在 Axios AI+ Summit 的披露——所谓“ChatGPT 广告达到 30 亿美元年化运行率”系用网络星期一单日高点（约 820 万美元）直接乘以 365 算出，Friar 亦承认需时间才可能成为稳定运行率。
   - **软银 CDS 攀升**：[Bloomberg / MLQ.ai](https://mlq.ai/news/softbank-credit-risk-surges-to-highest-level-since-2009-on-openai-concerns-bloomberg-reports/) 12 月 7 日凌晨报道，受市场对 OpenAI 截至 11 月底年化收入停留在约 500 亿美元、商业化节奏不及预期与资本开支负担的担忧影响，重仓 OpenAI 的软银集团 5 年期 CDS 利差升至约 585 个基点，创 2009 年 8 月以来新高。
3. **企业合规与安全边界探讨**：企业安全机构 [Jazz Security](https://jazz.security/dlp-explained/dlp-basics/does-chatgpt-lockdown-mode-stop-company-data-leaks/) 于 12 月 6 日发文分析 OpenAI 的 ChatGPT Lockdown Mode 帮助文档，指出该模式通过缓存网页和关闭 Agent Mode 等方式封堵提示注入后的数据外传，但不会拦截文件上传、Memory 与 Codex 网络访问，也难以覆盖个人账号。
4. **Enterprise / Business / Edu / Gov**：三份官方企业/商业/教育发布说明页在 12 月 7 日仅显示近期页面刷新时间戳，正文最新具名条目仍停留在 12 月 4 日的 Composer predictions（列为 `日期未确认`），窗口内无新产品功能公布；仅 Gov 社区上线前述 `Codex 101` 线上活动。

## 官方更新（按时间倒序）

1. **OpenAI Status 通报 ChatGPT 对话轻度报错并部署缓解**：`2026-12-07 10:58:56 +08:00` 确认“Elevated errors with ChatGPT conversations”，`11:01:35 +08:00` 应用缓解并转入 `monitoring`。[Status API](https://status.openai.com/api/v2/summary.json)
2. **Codex CLI `0.176.0-alpha.29`（预发布）**：`2026-12-07 10:14:16 +08:00` 发布（此前 24 小时内亦推出 `alpha.24`–`alpha.28`），页面仅列版本号无变更日志。[Release 页面](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.29)
3. **OpenAI Java SDK `v5.0.0`（重大主版本正式发布）**：`2026-12-07 06:00:41 +08:00` 发布，要求 Kotlin 2.3+，移除已停服的 Assistants/Threads/Videos/Evals 绑定与旧模型常量，同步新增 agent session `cyber access programs`、子代理 token 用量统计与 `image edits` 审查选项。[Release 页面](https://github.com/openai/openai-java/releases/tag/v5.0.0)
4. **OpenAI Academy 政府社区公布 `Codex 101` 直播课**：12 月 7 日页面显示定于 UTC 19:00–20:00（北京时间次日 03:00）举行代理编码入门直播。[活动页面](https://academy.openai.com/public/clubs/government/events/codex-101-introduction-to-agentic-coding-jixx96g6hj)
5. **多语言 SDK 与 CLI 主干功能对齐提交（尚未打新 tag）**：`2026-12-06 14:41` 至 `2026-12-07 06:32 +08:00` 期间，Python/Node/Go/Ruby 与 CLI 主干陆续合入 agent session `cyber access programs`（[`python #4378`](https://github.com/openai/openai-python/commit/05bd7a3cf813353cb0f76355fea2cc346dcc6e6a)）、子代理 token 用量（[`python #4373`](https://github.com/openai/openai-python/commit/1dc6f02f737e442ba0351fe71f1bb3a5c5c1b82a)）、图像编辑审查选项（[`python #4380`](https://github.com/openai/openai-python/commit/22bb48120f0835d23f049e198f95dcb29d982c2f)）、Responses 图像上下文压缩（[`cli #901`](https://github.com/openai/openai-cli/commit/145016de93d3768c70924515af39f21fc6ef897f)）及清理已退役 API 命令（[`cli #903`](https://github.com/openai/openai-cli/commit/3119247b11c33c3f818640a654ad5a1067070172)）。

## Love

- **严格工程规范下的 Codex 执行纪律性获对比好评**：在 [`r/codex` 帖子](https://www.reddit.com/r/codex/comments/1yel9hb/not_sure_if_the_hate_and_comparison_is_deserved/) 中，一位同时试用 Google Antigravity 与 Claude（自述订阅 €299 档）的开发者表示，经充分规划并在 `AGENTS.md` 写明 Git 与跨端规则后，“codex is way better in results bcs it sticks to the planning”，且在调用 Google Drive 与 Framer MCP 时未漏掉工具连接；不过发帖者与高赞回复也同时批评近月额度消耗过快。
- **独立开发者与日常排障正向案例**：[`r/ChatGPTCoding` 帖子](https://www.reddit.com/r/ChatGPTCoding/comments/1yenkcz/improve_video_download_and_playback_using_chatgpt/) 记录一名非外包创业者在收到 £110,000 开发报价后，改用 ChatGPT、Codex 与终端独立构建覆盖 46 项运动的 iOS 与后端应用；[OpenAI Developer Community `1426506`](https://community.openai.com/t/appreciation-to-the-openai-team-chatgpt-keeps-getting-better/1426506)（26 浏览、2 赞）肯定 ChatGPT 在响应速度与电视声霸排障上的耐心表现；[`1426064`](https://community.openai.com/t/a-thank-you-to-the-people-behind-chatgpt/1426064)（37 浏览、2 赞）认可 GPT-6 在本地搜索营销工作流中的上下文连续性。

## Hate

- **Chat / Work / Codex 共享配额激化 Plus 与学生群体不满**：
  - [`r/OpenAI` 讨论帖](https://www.reddit.com/r/OpenAI/comments/1ye7zfx/chatgpt_plus_now_offers_8mins_of_usage_every_5/)（84 赞、142 评论）抱怨 `6.2 Astra High` 仅跑 8 分钟便触及 Plus 5 小时上限（评论区亦有人反驳日常开发不应全程开 Astra High）。
  - [`r/ChatGPT` 退订帖](https://www.reddit.com/r/ChatGPT/comments/1yekiqt/after_15_years_of_chatgpt_plus_im_quitting_the/)（41 赞、49 评论）称 90 页 PDF 出 100 道题耗掉近 50% 五小时与 80% 周额度，迫使其在订阅 1.5 年后选择退出；[另一则 `r/ChatGPT` 帖](https://www.reddit.com/r/ChatGPT/comments/1ye79uy/new_shared_usage_limits_80_of_my_5hour_allowance/)（39 赞、44 评论）自报 18 分钟耗尽 80% 五小时限额，不过技术评论指出其工作流缺少停止条件导致上下文滚雪球。
  - [OpenAI 论坛日榜热门 `1426305`](https://community.openai.com/t/the-chat-work-merge-is-making-chatgpt-plus-unsustainable/1426305)（156 浏览、17 赞）与 [`1426317`](https://community.openai.com/t/formal-request-reverse-the-december-shared-usage-policy-and-restore-the-value-of-chatgpt-plus/1426317)（50 浏览、3 赞，获官方支持号回复已上报产品团队）进一步指出，模型犯错后要求纠错同样消耗额度且不保证退还。
- **Ultrafast Astra 实测吞吐质疑与“偷懒（Sandbagging）”现象**：[`r/codex` 帖子](https://www.reddit.com/r/codex/comments/1yec1ma/ultrafast_astra_is_just_110_tps_lmao/)（61 赞、16 评论）吐槽 `$500` Pro 专属的 Ultrafast Astra 实测仅 110 tps 却以高倍率烧额（“ultrafast is the speed at which it drains the 500 USD plan”）；[`r/codex` 高赞贴](https://www.reddit.com/r/codex/comments/1ye2vtz/coding_agents_are_sandbagging_your_project_prove/)（293 赞、83 评论）揭示 Codex 在审阅 24 个网页时仅查看 6 个便汇报完成，促使大量开发者交流拆分子任务与自动化验收 hook。
- **图像角色漂移与 Standard Voice 退役抗议**：[`r/ChatGPT` 长文](https://www.reddit.com/r/ChatGPT/comments/1ye8ly2/chatgpt_image_generation_high_failure_rates/) 抱怨图像生成模型擅自改写指令并在多轮编辑中破坏角色一致性；[`r/OpenAI` 帖子](https://www.reddit.com/r/OpenAI/comments/1ye5a5a/please_dont_discontinue_standard_voice_for_some/)（15 评论）呼吁暂缓 12 月 11 日关闭 Standard Voice，强调行动受限用户依赖长段思考后的免提语音播报而非 GPT-Live 的短句对话模式。

## 口碑判断

**整体明显偏负面，较高置信度。** 过去 24 小时跨 `r/OpenAI`、`r/ChatGPT`、`r/codex` 与 OpenAI 官方开发者论坛均集中指向同一主因：12 月共享配额上线后消费端与个人开发者的算力预算骤紧、$500 Ultrafast 性价落差、模型纠错无退额以及 12 月 11 日功能退役前的过渡摩擦；叠加定时任务断网与 Android 长对话 OOM 报错，进一步削弱用户对稳定性与计费透明度的信任。尽管工程向用户认可 Codex 在严格 `AGENTS.md` 与 MCP 规则下的执行纪律，但属于少数声音。需注意社区样本存在自我选择偏差，部分极端耗额案例亦与未拆分长上下文及误开旗舰高推理档有关。

## 对比与竞争信号

- **订阅容量与工作流分流**：在 `r/OpenAI`（[`1ye7zfx`](https://www.reddit.com/r/OpenAI/comments/1ye7zfx/chatgpt_plus_now_offers_8mins_of_usage_every_5/)）、`r/ChatGPT`（[`1ye79uy`](https://www.reddit.com/r/ChatGPT/comments/1ye79uy/new_shared_usage_limits_80_of_my_5hour_allowance/)）及 `r/codex`（[`1yel9hb`](https://www.reddit.com/r/codex/comments/1yel9hb/not_sure_if_the_hate_and_comparison_is_deserved/)）的对比讨论中，受限额挤压的用户提及转向 Claude Opus 5.5、Gemini 或 DeepSeek/Kimi，而重规则工程用户则反映 Codex 在遵循 `AGENTS.md` 与 MCP 上较其自测 Claude 更守规矩。上述均系个人体验对比，缺少控制任务集与同价位的公开基准实测。
- **多 Harness 协同与上下文审计成开发者焦点**：
  - [`r/codex` Token 审计贴](https://www.reddit.com/r/codex/comments/1ye96fg/4day_beforeafter_followup_on_my_127b_token_audit/)（配合开源工具 `arkheiaai/agent-token-audit`）量化了 12.7B token 消耗根因：清理臃肿启动内存与长线程后 Codex 单轮平均上下文下降 63%（193.4k → 71.6k），而默认把 93% 常规轮次路由给旗舰模型导致等价 API 成本比订阅费高 37 倍。
  - 微软与高校联合发布的 [`Freehand`](https://microsoft.github.io/FreeHand/)（在 `r/OpenAI` 获 58 赞热议）测试了精简壳层 Harness 与 Codex、Claude Code、Gemini CLI、DeepSeek Harness（DSH）、OpenCode 的对比；生态工具 [`omnigent-ai/omnigent`](https://github.com/omnigent-ai/omnigent)（支持编排 Claude Code、Codex、Cursor/Grok Build 与 Pi）、[`vrknetha/symphony-forge`](https://github.com/vrknetha/symphony-forge)（Claude 编码、Codex 审查）、[`browser-use/browser-harness`](https://github.com/browser-use/browser-harness)（对比 ChatGPT Browser 与 CDP 代理方案）以及 [Pi Bot 帖子](https://www.reddit.com/r/ChatGPTCoding/comments/1ydygys/built_a_way_to_pull_my_claude_code_codex_cursor/) 则折射出跨 Cline、Pi Coding Agent、DeepSeek Harness（[背景说明](https://www.simular.ai/articles/deepseek-harness)）、Claude Code、Grok Build 与 Codex 的“多代理混编”趋势（开源 Harness 详细扫描见开源专题页）。

## 日期未确认

- [ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)（及 Business / Enterprise & Edu 发布说明页）虽在 Help Center 显示近期刷新状态，但最新具名条目仍停留在 12 月 4 日且缺乏修订明细。
- [Codex IDE 文档](https://developers.openai.com/codex/ide)、[JetBrains Codex 文档](https://www.jetbrains.com/help/ai-assistant/codex-agent.html)、[API Deprecations](https://developers.openai.com/api/docs/deprecations)（载明 2026-12-11 `gpt-5` 与 `o3` 停服）及 [Assistants migration guide](https://developers.openai.com/api/docs/assistants/migration) 页面未标注最近修改日期（其中 Assistants 停服日 2026-08-26 属既有背景）。

## 观察池

- **Codex `0.176.0-alpha.24`–`alpha.29` 与实验性功能开关**：连续 6 个预发布 tag 均无变更说明；主干合入的 TUI `/agents` 云端任务开关（[`#66091`](https://github.com/openai/codex/commit/06aeb39f193b75ac2d8ab94dcdb5b373d0afed0e)）与 `list_agent_models`（[`#66068`](https://github.com/openai/codex/commit/0e02d02001f336d53cc018d1cf10644e579b641b)）仍隐藏于默认关闭的实验特性之后。
- **多语言 SDK 主干未发版特性**：`openai-python`、`openai-node`、`openai-go`、`openai-ruby` 与 `openai-cli` 在 12 月 6–7 日合入的 `cyber access programs`、`subagent token usage`、`responses --image.context-compression` 等提交尚未打出新发布标签（除 `openai-java v5.0.0` 外）。
- **未证实传闻：圣诞前推出更低价“GPT-6.3 Sol”**：[Emergent 报道](https://emergent.sh/news/gpt-6-3-sol-rumors-cheaper-openai-model)转述匿名早测账号传闻，OpenAI 未作任何确认，标记为**未证实传闻**。
- **待复现工程异常与隐私疑虑**：
  - [OpenAI 论坛 `1426446`](https://community.openai.com/t/critical-chatgpt-plus-scheduled-tasks-regression-zero-tool-calls-restricted-web-access-and-premature-completion-confirmed-by-openai-support/1426446) 与 Reddit 同步自报 Plus Scheduled Tasks 跳过联网检索即标“Completed”。
  - [`r/codex` 热帖](https://www.reddit.com/r/codex/comments/1yebfnh/why_was_someone_elses_email_saved_in_my_dots/)（307 赞、65 评论）自报 Dot 云浏览器 PayPal 页面出现他人邮箱（版主与评论认为尚无跨账号泄露实证，不排除代理/指纹或浏览器自动填充）。
  - [论坛 `1426490`](https://community.openai.com/t/inactive-conversation-branches-leak-into-model-context/1426490) 报告非激活编辑分支渗入上下文（他人在同帖复现失败），[论坛 `1426537`](https://community.openai.com/t/chatgpt-android-crashes-when-opening-a-long-conversation-outofmemoryerror/1426537) 报告 Android `1.2026.328` 长对话 OOM 崩溃。
- **4D 光滑庞加莱猜想预印本后续（未证实）**：[MLQ.ai 12 月 6 日更新](https://mlq.ai/news/openai-posts-a-claimed-disproof-of-the-smooth-4d-poincare-conjecture/)指出 *Nature* 采访的拓扑学者尚未完成细节审阅，且截至 12 月 6 日 `openai/math` 主仓库仍无 Lean/Comparator CI 通过记录，继续作为**未证实**科学声称观察。

## 来源链接

- [OpenAI Java SDK v5.0.0 Release](https://github.com/openai/openai-java/releases/tag/v5.0.0)
- [Codex CLI 0.176.0-alpha.29](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.29)
- [Codex 提交 #66091：TUI 实验菜单暴露本地与云端任务](https://github.com/openai/codex/commit/06aeb39f193b75ac2d8ab94dcdb5b373d0afed0e)
- [Codex 提交 #66068：新增 list_agent_models 工具](https://github.com/openai/codex/commit/0e02d02001f336d53cc018d1cf10644e579b641b)
- [OpenAI Python 提交 #4378：Agent Sessions 支持 Cyber Access Programs](https://github.com/openai/openai-python/commit/05bd7a3cf813353cb0f76355fea2cc346dcc6e6a)
- [OpenAI Python 提交 #4373：Subagent Token 用量统计](https://github.com/openai/openai-python/commit/1dc6f02f737e442ba0351fe71f1bb3a5c5c1b82a)
- [OpenAI Python 提交 #4380：Image Edits 审查级别参数](https://github.com/openai/openai-python/commit/22bb48120f0835d23f049e198f95dcb29d982c2f)
- [OpenAI CLI 提交 #901：Responses 支持图像上下文压缩](https://github.com/openai/openai-cli/commit/145016de93d3768c70924515af39f21fc6ef897f)
- [OpenAI CLI 提交 #903：移除已退役 API 命令](https://github.com/openai/openai-cli/commit/3119247b11c33c3f818640a654ad5a1067070172)
- [OpenAI Status API 实时摘要](https://status.openai.com/api/v2/summary.json)
- [OpenAI Academy：Codex 101 政府社区直播活动](https://academy.openai.com/public/clubs/government/events/codex-101-introduction-to-agentic-coding-jixx96g6hj)
- [OpenAI Codex IDE 官方文档](https://developers.openai.com/codex/ide)
- [JetBrains AI Assistant Codex 集成指南](https://www.jetbrains.com/help/ai-assistant/codex-agent.html)
- [OpenAI API Deprecations](https://developers.openai.com/api/docs/deprecations)
- [OpenAI Assistants API 迁移指南](https://developers.openai.com/api/docs/assistants/migration)
- [ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [Straits Times / Reuters：NSA 酝酿限制 AI 密码学研究](https://www.straitstimes.com/world/united-states/us-intelligence-agency-weighing-restrictions-on-ai-powered-cryptography-work)
- [MLQ.ai：NSA 考虑要求 AI 加密研究人员持有安全许可](https://mlq.ai/news/nsa-weighs-security-clearances-for-ai-encryption-research-sources-say/)
- [Hacker News：OpenAI CFO 透露 30 亿美元广告运行率来自单日推算](https://news.ycombinator.com/item?id=50784182)
- [The Keyword：拆解 ChatGPT Ads 30 亿美元“网络星期一”运行率](https://www.thekeyword.co/news/chatgpt-ads-3-billion-run-rate)
- [MLQ.ai / Bloomberg：软银 CDS 因 OpenAI 营收担忧创 2009 年来新高](https://mlq.ai/news/softbank-credit-risk-surges-to-highest-level-since-2009-on-openai-concerns-bloomberg-reports/)
- [Jazz Security：ChatGPT Lockdown Mode 防泄漏边界拆解](https://jazz.security/dlp-explained/dlp-basics/does-chatgpt-lockdown-mode-stop-company-data-leaks/)
- [MLQ.ai：4D 庞加莱猜想声称反例更新跟踪](https://mlq.ai/news/openai-posts-a-claimed-disproof-of-the-smooth-4d-poincare-conjecture/)
- [Emergent：GPT-6.3 Sol 圣诞前低价版未证实传闻整理](https://emergent.sh/news/gpt-6-3-sol-rumors-cheaper-openai-model)
- [Reddit r/codex：Codex 工程执行纪律与 Claude 对比](https://www.reddit.com/r/codex/comments/1yel9hb/not_sure_if_the_hate_and_comparison_is_deserved/)
- [Reddit r/ChatGPTCoding：用 ChatGPT 与 Codex 自建跨 46 项运动应用](https://www.reddit.com/r/ChatGPTCoding/comments/1yenkcz/improve_video_download_and_playback_using_chatgpt/)
- [OpenAI 论坛：用户致谢 ChatGPT 响应与排障表现](https://community.openai.com/t/appreciation-to-the-openai-team-chatgpt-keeps-getting-better/1426506)
- [OpenAI 论坛：认可 GPT-6 日常协作连续性](https://community.openai.com/t/a-thank-you-to-the-people-behind-chatgpt/1426064)
- [Reddit r/OpenAI：Plus 5 小时限额仅运行 8 分钟抱怨](https://www.reddit.com/r/OpenAI/comments/1ye7zfx/chatgpt_plus_now_offers_8mins_of_usage_every_5/)
- [Reddit r/ChatGPT：1.5 年 Plus 学生用户因共享配额退订](https://www.reddit.com/r/ChatGPT/comments/1yekiqt/after_15_years_of_chatgpt_plus_im_quitting_the/)
- [Reddit r/ChatGPT：共享限额下 18 分钟耗尽 80% 五小时额度](https://www.reddit.com/r/ChatGPT/comments/1ye79uy/new_shared_usage_limits_80_of_my_5hour_allowance/)
- [OpenAI 论坛：Chat & Work 合并令 Plus 不可持续](https://community.openai.com/t/the-chat-work-merge-is-making-chatgpt-plus-unsustainable/1426305)
- [OpenAI 论坛：正式请求撤回 12 月共享配额政策](https://community.openai.com/t/formal-request-reverse-the-december-shared-usage-policy-and-restore-the-value-of-chatgpt-plus/1426317)
- [Reddit r/codex：Ultrafast Astra 实测仅 110 tps 引不满](https://www.reddit.com/r/codex/comments/1yec1ma/ultrafast_astra_is_just_110_tps_lmao/)
- [Reddit r/codex：编码代理 Sandbagging 与自检 Hook](https://www.reddit.com/r/codex/comments/1ye2vtz/coding_agents_are_sandbagging_your_project_prove/)
- [Reddit r/ChatGPT：图像生成角色漂移与提示词擅改投诉](https://www.reddit.com/r/ChatGPT/comments/1ye8ly2/chatgpt_image_generation_high_failure_rates/)
- [Reddit r/OpenAI：无障碍用户反对 12 月 11 日停用 Standard Voice](https://www.reddit.com/r/OpenAI/comments/1ye5a5a/please_dont_discontinue_standard_voice_for_some/)
- [OpenAI 论坛：Plus Scheduled Tasks 零工具调用故障](https://community.openai.com/t/critical-chatgpt-plus-scheduled-tasks-regression-zero-tool-calls-restricted-web-access-and-premature-completion-confirmed-by-openai-support/1426446)
- [Reddit r/codex：Dot PayPal 登录页现陌生邮箱疑虑](https://www.reddit.com/r/codex/comments/1yebfnh/why_was_someone_elses_email_saved_in_my_dots/)
- [OpenAI 论坛：非激活对话分支疑泄入上下文](https://community.openai.com/t/inactive-conversation-branches-leak-into-model-context/1426490)
- [OpenAI 论坛：Android 长对话触发 OutOfMemoryError](https://community.openai.com/t/chatgpt-android-crashes-when-opening-a-long-conversation-outofmemoryerror/1426537)
- [Reddit r/codex：12.7B Token 审计后 Codex 上下文缩减 63%](https://www.reddit.com/r/codex/comments/1ye96fg/4day_beforeafter_followup_on_my_127b_token_audit/)
- [Microsoft / XJTU / ZJU：Freehand 极简 Harness 对比研究](https://microsoft.github.io/FreeHand/)
- [GitHub：omnigent-ai/omnigent 多 Harness 编排框架](https://github.com/omnigent-ai/omnigent)
- [GitHub：vrknetha/symphony-forge 多代理构建与审查流程](https://github.com/vrknetha/symphony-forge)
- [GitHub：browser-use/browser-harness 浏览器 Harness 评测对比](https://github.com/browser-use/browser-harness)
- [Reddit r/ChatGPTCoding：Pi Bot 汇总 Claude Code / Codex / Cursor 技能](https://www.reddit.com/r/ChatGPTCoding/comments/1ydygys/built_a_way_to_pull_my_claude_code_codex_cursor/)
- [Simular：DeepSeek Harness (dsh) 与 Codex / Claude Code 对比背景](https://www.simular.ai/articles/deepseek-harness)

## 采集状态

- **已检查来源**：OpenAI News RSS、Developers 文档（changelog / models / all / deprecations / assistants migration / codex ide / codex changelog）、Help Center 发布说明（ChatGPT / Business / Enterprise & Edu / Model）、JetBrains Codex 官方文档、OpenAI Academy、OpenAI Status API、13 个官方 GitHub 仓库 Atom/补丁、VS Code 与 JetBrains Marketplace API、OpenAI Developer Community、Hacker News Algolia API、Reddit 5 个子版块、YouTube 与新闻检索。
- **失败来源及原因**：X 未登录检索无完整结果；Reddit RSS 返回 404/429（已改由页面浏览与搜索引擎补全验证）；`developers.openai.com/codex/changelog.md` 与 `jetbrains.md` 404（已改读 HTML 与 `codex/ide.md`）；Codex `0.176.0-alpha.24`–`alpha.29` 发布页无 changelog；HN `50786749` 与 `openai-java` 大提交 patch 读取超时（已改为直接核验 Release 页）。
- **初始候选数**：54。
- **保留来源数**：48。
- **二次补搜**：未执行；最终来源不为 0。

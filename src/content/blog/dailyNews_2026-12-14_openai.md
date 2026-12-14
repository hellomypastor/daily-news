---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-14T00:00:00+08:00"
updatedAt: "2026-12-14T12:06:39+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "OpenAI Status Incident: Elevated error rates in ChatGPT, Codex"
featuredUrl: "https://status.openai.com/incidents/01M9RNR3B60NGC52DM88NQ673R"
featuredSummary: "12 月 13 日 13:43 确认 ChatGPT Work、Dots 及 Codex（Web、API、CLI、VS Code 扩展）错误率升高，13:56 应用缓解措施并在 12 月 14 日持续监控。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-13T13:43:00Z"
featuredTags: ["官方动态","服务故障","ChatGPT Work","Codex"]
featuredImage: "https://status.openai.com/og-image.png"
featuredImageAlt: "OpenAI Status 官方状态页卡片，对应 ChatGPT Work、Dots 与 Codex 错误率升高活跃故障单"
featuredImageCaption: "OpenAI Status 公布 ChatGPT Work、Dots 与 Codex 服务错误率升高故障单并持续监控恢复（图片来源：OpenAI Status）"
tags:
  - "安全威胁"
  - "安全误拦截"
  - "成本分析"
  - "独立复核"
  - "服务报错"
  - "服务故障"
  - "服务状态"
  - "观察池"
  - "官方动态"
  - "官方活动"
  - "官方文档"
  - "基准评测"
  - "技术拆解"
  - "技术审计"
  - "较旧背景"
  - "竞品对比"
  - "开发工具链"
  - "开发者社区"
  - "邻近信号"
  - "媒体报道"
  - "模型对比"
  - "模型规则"
  - "模型退役"
  - "配额机制"
  - "配额限制"
  - "配额异常"
  - "配额政策"
  - "企业版"
  - "企业管控"
  - "弃用预警"
  - "沙盒"
  - "社区口碑"
  - "实测案例"
  - "事实核查"
  - "未证实传闻"
  - "学者观点"
  - "政务与媒体"
  - "中文科技媒体"
  - "Agent"
  - "Agents SDK"
  - "AI for Science"
  - "Anthropic"
  - "API 定价"
  - "Bug"
  - "ChatGPT"
  - "ChatGPT Business"
  - "ChatGPT Plus"
  - "ChatGPT Work"
  - "Codex"
  - "Codex CLI"
  - "Codex Security"
  - "Coding Agent 实耗"
  - "Computer Use"
  - "Desktop"
  - "Dots"
  - "GitHub"
  - "Google Gemini"
  - "GPT-6.3 Astra"
  - "GPT-Live"
  - "Hate"
  - "Love"
  - "MCP"
  - "OpenAI"
  - "OpenAI CLI"
  - "openai_math"
  - "Persistent Mode"
  - "Plugins"
  - "Reddit"
  - "SDK"
---

## 今日概览

过去 24 小时（2026-12-13 11:00 +08:00 至 2026-12-14 11:08 +08:00）OpenAI 生态**没有发布新的模型权重或 CLI/SDK 正式版本**，但运行稳定性、计费配额争议与第三方独立核查均出现高密度新动态：

1. **官方活跃故障与帮助文档校准**：[OpenAI Status 故障单 `01M9RNR3B60NGC52DM88NQ673R`](https://status.openai.com/incidents/01M9RNR3B60NGC52DM88NQ673R) 于 12 月 13 日 13:43 确认 **ChatGPT Work、Dots、Codex Web/API/CLI 与 VS Code 扩展**错误率升高，13:56 应用缓解措施后至今仍在监控恢复中，直接对应 GitHub 与社区爆发的大量 `Selected model is at capacity` / `server_overloaded` 报错。Help Center 于 12 月 13 日连续更新模型选择、Business 席位与 Dots 规则，明确 `GPT-6.3 Astra` **仅限 Work 与 Codex、不进入常规 Chat**，所谓“3× 用量”仅针对 Standard 速率，而 `Ultra` 会并行拆分多个 Agent 更快消耗配额。此外，API 自助微调端点（`/v1/fine_tuning/jobs` 等）将于**明日（12 月 15 日）**正式关停。
2. **`openai/math` 独立审计与学界交锋**：Waterloo 数学家 [Michael Rubinstein](https://www.math.uwaterloo.ca/~mrubinst/openai_erh/) 与 MIT 数学家 Andrew Sutherland（见 [Delegate 全面审计](https://dlgt.io/blog/openai-erh-abc-schanuel-lean-audit)）公布对 `openai/math` PR #8 的跨夜复核结果：ERH 全部 1,081 个模块（约 20 万行）与 Mathlib 人工对齐检查均通过 6 个内核校验；`abc`（3/4）与 `Vojta`（0/3）因辅助证明项不一致未过严格 Comparator 但均过内核与语句比对；`Schanuel`（141 万行）9/9 通过 Comparator 与 `lean4lean --fresh`。QMUL 教授 Abhishek Saha 评价 ERH 证明如同“超人 AI 编织的迷幻梦境”，Anthropic 数学家 Levent Alpöge 则在 X 称其私有 Claude 证明拥有近一个月前的 RFC 3161 时间戳。
3. **社区口碑极化加剧（高能展示 vs 配额/稳定性反噬）**：正面集中在 GPT-6.3 Astra 的工程与多媒体重塑能力（[20 分钟自学驱动显微胶片扫描仪](https://explainx.ai/blog/gpt-6-3-astra-microfilm-scanner-humphries-20-minutes-december-2026)、[单文件 2 MB 赛车游戏](https://www.reddit.com/r/codex/comments/1yk3fyb/fun_little_racing_game_that_gpt63_astra_built_in/)、[NEXUS 学生团队 35 分钟改 35 文件](https://www.reddit.com/r/codex/comments/1yk0u6r/building_collective_intelligence_directly_inside/)），但反噬在过去 24 小时明显放大——Plus 用户突遭**恢复 5 小时 Codex 限制并覆盖周重置额度**，Pro/Plus 遭遇高并发容量报错，以及官方论坛用户直接引用 11 月 17 日 vs 11 月 23 日 System Card（消费端 6.2 Sol 可控性从 `59.2%` 降至 `48.6%`）发起请愿，反对将日常聊天纳入共享配额并要求推迟 `12 月 23 日` 退役 `GPT-5.6 Sol`。
4. **开源与商业竞品信号**：[OrcaRouter 12-14 实测对比](https://www.orcarouter.ai/blog/gpt-6-3-astra-vs-claude-fable-5-2)显示 GPT-6.3 Astra（`64` 分、`$6.13`/任务）比 Claude Fable 5.2（`65` 分、`$26.54`）便宜 4.33 倍，但输入超过 272K 会触发全额翻倍计价（`$16/$60`）；[Clawdboard 工具榜](https://clawdboard.ai/stats/tools)追踪 101 名开发者 4.4T tokens 数据中，Claude Code 占估算花费 `71.1%`，Codex CLI 占 `19.4%`；开源竞品 `anomalyco/opencode` 今日高频合入兼容 OpenAI Persistent 模式与订阅模型模态的新提交。

<figure class="source-image">
  <a href="https://status.openai.com/incidents/01M9RNR3B60NGC52DM88NQ673R"><img src="https://status.openai.com/og-image.png" alt="OpenAI Status 官方状态页卡片，对应 ChatGPT Work、Dots 与 Codex 错误率升高活跃故障单" loading="lazy" /></a>
  <figcaption><a href="https://status.openai.com/incidents/01M9RNR3B60NGC52DM88NQ673R">OpenAI Status 公布 ChatGPT Work、Dots 与 Codex 服务错误率升高故障单并持续监控恢复（图片来源：OpenAI Status）</a></figcaption>
</figure>

---

## Tier 1 核心生态追踪（全量单列）

| 产品 / 能力域 | 最新官方版本 / 状态 | 过去 24 小时新动态与状态 | 状态判定 |
| --- | --- | --- | --- |
| **Codex CLI** | `rust-v0.177.4`（预发布 `alpha.5`）；npm 实时查询接口被拒（`未确认`） | 无新正式发版；`main` 合并 22 个 PR（TUI Vim 复制、MXC 跳过空卷、Guardian 实时目录、4 项跨平台语音休眠修复），`观察池`；GitHub 24h 新增 178 条 Issue，集中投诉 529 容量错误、5h 配额重置与 Daybreak 安全误杀 | 发版`无新增` / 主干与问题高活跃 |
| **VS Code / JetBrains 集成** | VS Code `openai.chatgpt` 仍为 `26.51209.41427`；JetBrains `22282` API 被拒（`未确认`） | [Status 故障单](https://status.openai.com/incidents/01M9RNR3B60NGC52DM88NQ673R) 将 VS Code 扩展列为受错误率升高影响组件之一；无新版本发布记录 | 版本`无新增`（受故障影响） |
| **Codex Cloud / 远程任务与 PR Agent** | 官方在线服务（[Status 监控中](https://status.openai.com/)） | 受活跃故障影响（Codex on Web 错误率升高）；主干合并 [`#67796`](https://github.com/openai/codex/pull/67796)（重连丢弃过期回复）、[`#67747`](https://github.com/openai/codex/pull/67747)（云端语音绑定）；Issue [`#67714`](https://github.com/openai/codex/issues/67714) 报告 Cloud 重连旧工作区导致约 72 小时工作丢失 | 故障监控中 / 主干修复`观察池` |
| **ChatGPT Agentic 模式** | 官方现行命名：**`ChatGPT Work`** 与 **`Dots`**（原通用 Agent 模式已并入） | 12-13 Help Center 更新 [`20001530`](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) 与 [`20001554`](https://help.openai.com/en/articles/20001554-managing-dots-in-chatgpt-workspaces) 明确 Dots 跨套餐可用性与企业本地电脑权限管控；[Status 故障单](https://status.openai.com/incidents/01M9RNR3B60NGC52DM88NQ673R)同时波及 Work 与 Dots；Reddit 报告 Dots 自 12-07 起多节点自动化跌回只读与 VM 不可用 | 文档与故障更新 |
| **当前官方 Agent 构建产品** | Agents API / Plugins / Skills / MCP / Tunnel | 官方无新版本发布；社区报告 [12-12 起新建或更新私有插件 Skills 在常规 Chat 加载失败](https://community.openai.com/t/bug-newly-created-or-updated-private-plugin-skills-fail-to-load-in-chat-december-12-13-2026/1430690)（Work/Codex Cloud 正常）及 [MCP Desktop Commander 审批连续 13 天卡死](https://community.openai.com/t/chatgpt-mcp-desktop-commander-deployment-blocked-for-13-days-approval-mechanism-fails-support-provides-no-resolution/1430674)；`openai/community-plugins` 新增待审安全 PR [`#82`](https://github.com/openai/community-plugins/pull/82) / [`#80`](https://github.com/openai/community-plugins/pull/80)（`观察池`） | 官方发布`无新增` / 线上回归报告 |
| **Responses API** | 现行主力推理与 Agent API | 官方 changelog 无新增；第三方审计深入拆解 Beta `Persistent reasoning`（24h 截止时间、托管 `clock` 工具）与 `video_read` 计费（[AI Prime Tech](https://aiprimetech.io/blog/gpt-6-3-astra-launch-api-pricing/)、[OrcaRouter](https://www.orcarouter.ai/blog/gpt-6-3-astra-sleeping-badge)） | `无新增` |
| **Agents SDK & 核心 Client SDK** | Agents Py `0.27.0`/`1.0a6`；Agents JS `0.23.2`；Py `3.68.0` / Node `7.74.0` / Go `4.7.0` / Ruby `1.11.0` / Java `5.2.0` / .NET `2.15.0` / CLI `1.64.0`（PyPI/npm 被拒 `未确认`） | 无新发版；主干活跃度高（`观察池`）：`openai-ruby` 合并 36 提交聚焦 Live 错误脱敏与回放预算、`openai-cli` 10 提交、`openai-agents-python` 6 文档提交与 [`#6642` (0.28.0 发版 PR)](https://github.com/openai/openai-agents-python/pull/6642)、`openai-java` 1 提交、[`openai-dotnet#1567`](https://github.com/openai/openai-dotnet/pull/1567)；Tuist 发布生态集成 [`@tuist/openai-agents-sandbox`](https://tuist.dev/changelog/2026.12.13-openai-agents-sandboxes) | 发版`无新增` / 主干与生态更新 |
| **Assistants API 弃用/迁移状态** | **已于 2026-08-26 正式停服下线** | 过去 24 小时无新变化；官方文档持续引导全部新旧业务迁移至 Responses API | `无新增`（已停服） |
| **Realtime API（含 GPT-Live）** | `gpt-realtime-2.1` / `gpt-live-1.1` / `Quip` | 官方发版`无新增`（`gpt-realtime-2` 与 `gpt-live-1` 仍定于 `2027-06-01` 退役）；`openai-ruby` 主干合入 Live WebSocket 会话脱敏与字幕预算；Codex [`#67764`](https://github.com/openai/codex/issues/67764) 与论坛持续集中反馈 `GPT-Live` 抢话与忽略新上下文 | 发版`无新增` / 主干修复与口碑承压 |
| **当前官方 GPT、推理与 Codex 模型家族** | 旗舰 `gpt-6.3-astra`；常规主力 `gpt-6.2-sol`/`6.1-sol`/`6.1-terra`/`6-luna`；临退 `gpt-5.6-sol`（Chat 12-23 退役） | 无新模型发布；12-13 Help Center [`Choosing a model`](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt) 正式校准：`6.3 Astra` 仅在 Work/Codex 可选、`3×` 额度限于 Standard 速率、高推理/Ultra 并行更快耗尽配额；[`Deprecations`](https://developers.openai.com/api/docs/deprecations) 明日（12-15）关闭自助微调 | 模型发布`无新增` / 规则与退役预警 |

---

## Tier 2 产品与工具矩阵

| 产品模块 | 过去 24 小时动态与社区反馈 | 状态判定 |
| --- | --- | --- |
| **Browser / Operator 能力** | 无官方新增发布；Codex Desktop 暴露多项回归：macOS `26.1209.41427` 浏览器 DOM 快照超时（[`#67704`](https://github.com/openai/codex/issues/67704)）、Windows Chrome 控制升级后消失（[`#67737`](https://github.com/openai/codex/issues/67737)），[Work Computer Use 在 Windows Chrome 静默拒绝只读访问 Pixiv 且无原因说明](https://community.openai.com/t/computer-use-on-windows-blocks-a-read-only-pixiv-check-in-chrome-without-explaining-why/1430621) | 功能`无新增` / 多项 Bug 反馈 |
| **Desktop Apps（macOS / Windows / Linux）** | 无新公开版本；Linux `26.1209.41427` 出现 133 次死循环压缩导致 2.7 GiB 会话文件（[`#67805`](https://github.com/openai/codex/issues/67805)），macOS 新建 Work 对话丢失权限选择器与 `/compact`（[`#67800`](https://github.com/openai/codex/issues/67800)、[`#67694`](https://github.com/openai/codex/issues/67694)），Windows Work 冻结触发 SQLite code 14 / EPERM（[`#67792`](https://github.com/openai/codex/issues/67792)）及文件夹权限丢失（[`#67783`](https://github.com/openai/codex/issues/67783)） | 发版`无新增` / 桌面回归密集 |
| **Voice / Dictation** | `GPT-Live-1.1` / `Quip` 成为默认体验后争议延续：Codex [`#67764`](https://github.com/openai/codex/issues/67764) 指出待发响应会打断用户说话并丢弃新上下文；`codex` 主干合并 4 个跨平台系统休眠结束 TUI 语音会话的 PR（`观察池`） | 官方`无新增` / 语音交互投诉持续 |
| **Connectors / MCP** | Windows Desktop Work 无视 `Always allow` 与批准配置反复弹窗请求 MCP 授权（[`#67794`](https://github.com/openai/codex/issues/67794)）；`rmcp-client` `watch_discovery` 阻塞旧式 stdio MCP 10–30.5 秒（[`#67723`](https://github.com/openai/codex/issues/67723)）；论坛 [`#1430674`](https://community.openai.com/t/chatgpt-mcp-desktop-commander-deployment-blocked-for-13-days-approval-mechanism-fails-support-provides-no-resolution/1430674) 反映 Remote Desktop Commander 安全拦截后申诉返回 `INVALID_ARGUMENT` 长达 13 天无解 | 官方`无新增` / MCP 授权与稳定问题 |
| **GPTs / GPT Store、Canvas / Sites / Spaces / Pages、Sora / 视频生成、GPT Image / DALL·E** | 已统一核对 OpenAI Newsroom、ChatGPT Learn What's New / Changelog 与 API Deprecations：过去 24 小时上述 4 类模块均**无新增功能或版本更新**（注：`gpt-image-2` 仍按 `2027-02-10` API 停用计划向 `gpt-image-2.6-sunburst` / `flare` 迁移） | 合并`无新增` |

---

## Tier 3 企业、科研、安全与行业动态

### 1. Business / Enterprise / Edu / Gov
- **ChatGPT Business Premium 细则更新**：12 月 13 日更新的 [ChatGPT Business overview](https://help.openai.com/en/articles/8792828-chatgpt-business-overview) 确认 Business 引入 **Premium 席位**（月付 `$125/人/月`，年付 `$100/人/月`），提供比 Standard 席位（`$25` 月付 / `$20` 年付）更高的 Work 与 Codex 额度且**取消 5 小时速率限制**，支持同一工作区内混合分配与回收席位。
- **企业级 Dots 权限管控**：[Managing dots in ChatGPT workspaces](https://help.openai.com/en/articles/20001554-managing-dots-in-chatgpt-workspaces)（12 月 13 日更新）说明工作区策略与 OS 限制会直接决定是否开放 Dots 本地电脑访问权限。
- **OpenAI Academy 今日日程**：[OpenAI Academy](https://academy.openai.com/public/events) 于 12 月 14 日安排两场公开直播，分别为面向新闻机构的《ChatGPT For Interactive News》（18:00 GMT）与面向美国政府的《Codex 101: Introduction to Agentic Coding》（19:00 GMT）。

### 2. Science (`openai/math`) 与学术/科研边界实测
- **Waterloo 与 MIT 完成 `openai/math` PR #8 独立复核**：[Delegate 12 月 13 日综合审计](https://dlgt.io/blog/openai-erh-abc-schanuel-lean-audit) 汇总了 MIT Andrew Sutherland（192 核离线沙盒）与 Waterloo [Michael Rubinstein](https://www.math.uwaterloo.ca/~mrubinst/openai_erh/)（160 核沙盒）在 12 月 12–13 日对 PR #8（`commit 0a7d702`，12 篇论文共 1,249 页、456 万行 Lean 4）的独立验证：
  - **ERH（Family 384，1,081 模块 / 199,784 行）**：**MIT 与 Waterloo 双双全部通过** 6 个独立核（Lean 默认核、paranoid 核、`lean4lean`、`nanoda`、`con-leche`、`con-ron`），零 `sorry`、仅用 3 个标准公理，且 Rubinstein 人工核验确认形式化陈述对应 Mathlib 的 RH 与 Dedekind zeta ERH 定义。
  - **abc 与 Vojta（Family 383）**：`abc` 4 个挑战通过 3 个（`MinimalFourTermException` 因类型类搜索生成不同辅助证明项未过 `lake comparator`），`Vojta` 3 个挑战全未过严格 Comparator，但上述 4 项均通过 6 个内核校验及 `con-leche`/`con-ron` 语句等价比对。
  - **Schanuel（Family 382，5,993 模块 / 1,410,020 行）**：9 个复数 Schanuel 挑战全部通过 `lake comparator` 与 `lean4lean --fresh`（耗时 1 小时 5 分），`leanchecker --fresh` 全量重放截至 22:01 UTC 仍标注运行中；另 9 个挑战（如 `PadicSchanuel`、奇 zeta 值、Zilber-Pink）尚无外部重放，Mumford-Tate 与 Tarski 可判定性则被 OpenAI 在 `lean/docs/382.md` 明确排除出 Lean 挑战。
- **数论学界评价与优先权争议**：[MLQ.ai](https://mlq.ai/news/openai-posts-claimed-proofs-of-schanuels-and-abc-conjectures/)、[The Decoder](https://the-decoder.com/math-professor-calls-openais-new-extended-riemann-hypothesis-proof-a-psychedelic-dream-conjured-up-by-a-superhuman-ai/) 与 [36Kr](https://eu.36kr.com/en/p/4111321727190793) 12 月 13–14 日报道，伦敦玛丽女王大学数论教授 **Abhishek Saha** 阅读 145 页 ERH 论文后指出其重度依赖 218 页与 104 页的“算术张量几何”AI 预印本，评价其 **"reads like a psychedelic dream conjured up by a superhuman AI"**，几乎难以看到人类熟悉的数论轨迹；Anthropic 数学家 **Levent Alpöge** 随后在 X 连续给出七个 "Yes" 回应，称已将基于 Strassen 框架的完整编译证明发给专家检查且持有近一个月前的 RFC 3161 可信时间戳，但代码暂未公开。
- **人文学科与实体设备控制实测**：[explainx.ai](https://explainx.ai/blog/gpt-6-3-astra-microfilm-scanner-humphries-20-minutes-december-2026) 报道 Wilfrid Laurier 大学历史学家 **Mark Humphries** 让 GPT-6.3 Astra 通过 Codex Computer Use 控制 USB 连接的 **ScanPro 3000** 微缩胶片扫描仪：模型约 20 分钟摸索界面并编写按键延时脚本、保存可复用 Skill，随后以 **3.7 秒/页** 完成整卷扫描与按目录分类归档（日志估算约 500 万含缓存 tokens / 约 `$0.50`/卷、占 `$100` 档周配额约 `2%`）。报道同时明确边界：上卷与回卷仍需人工操作，且低对比度/无明显黑缝的疑难胶片尚未系统测试。
- **工程流程插件实证反常**：[explainx.ai 12-13 评测](https://explainx.ai/blog/superpowers-plugin-benchmark-codex-sol-terra-luna-december-2026) 报道 OpenAI 工程师 Randal Olson 在 42 道真实编程题（30 题 Longtail-SWE + 12 题 SWE-bench-Live）上对比 Codex 裸跑与启用热门技能流插件 `obra/superpowers`：强模型 `Sol` 解题率反而由 `65.5%` **跌至 `54.8%`**、中位估算费用由 `$0.75` **飙升至 `$2.19`**（约 2.9 倍），`Terra` 微降 `56.0% -> 53.6%`，唯独小模型 `Luna` 由 `27.4%` 升至 `34.5%`。

### 3. 安全与开发者基础设施
- **`codex-security` 主干加固（观察池）**：24 小时内提交 15 次，合入 [`dd8c0ce` (Tenzai 运行时漏洞验证)](https://github.com/openai/codex-security/commit/dd8c0ce6ac7990b631bf269d4334387d113bb54f)、[`1b1818e` (禁止在 Git clean filter 暴露已知模型 Key)](https://github.com/openai/codex-security/commit/1b1818e9d3335ba4f51d69a4d89609a1765e0506) 以及批量扫描互斥锁与无模型调用的历史扫描对比。
- **`Mops Stealer` 瞄准本地 Agent 凭据目录**：[Help Net Security 12 月 13 日周报](https://www.helpnetsecurity.com/2026/12/13/week-in-review-microsoft-rushes-fix-for-new-iis-flaw-under-attack-hcp-terraform-breached/) 重申 Socket 披露的 3,500+ 恶意 GitHub 仓库行动仍在蔓延，Windows 窃密程序 Mops Stealer 会直接打包复制受害者目录下的 `.codex`、`.claude` 与 `.gemini` 配置与凭据文件。
- **macOS/Xcode 沙盒联动**：[Tuist 12 月 13 日发布日志](https://tuist.dev/changelog/2026.12.13-openai-agents-sandboxes) 推出 `@tuist/openai-agents-sandbox`，使 OpenAI Agents SDK 的 `SandboxAgent` 可在 Linux 控制端远程调用带 Xcode 的 macOS 云沙盒构建并测试 iOS 应用（支持 `pauseOnExit` 断点恢复）。

---

## 官方更新（按时间倒序）

1. **2026-12-14（今日日程 / Academy）**：[OpenAI Academy](https://academy.openai.com/public/events) 举办两场公开直播——18:00 GMT《ChatGPT For Interactive News》与 19:00 GMT《Codex 101: Introduction to Agentic Coding》（美国政府专场）。
2. **2026-12-13 ~ 12-14 持续中（服务故障）**：[OpenAI Status 故障单 `01M9RNR3B60NGC52DM88NQ673R`](https://status.openai.com/incidents/01M9RNR3B60NGC52DM88NQ673R) 于 12 月 13 日 13:43 确认 **"Elevated error rates in ChatGPT, Codex"**，影响 ChatGPT Work、Dots 及 Codex（Web、API、CLI、VS Code 扩展），13:56 应用缓解措施后截至 12 月 14 日上午（[状态主页](https://status.openai.com/)显示 ChatGPT 近期可用率 `99.33%`）仍处于 `Monitoring`。
3. **2026-12-13（模型与配额规则文档校准）**：Help Center 更新 [Choosing a model in ChatGPT](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt)，明确 `GPT-6.3 Astra` 仅可在 Work 或 Codex 中选择；Plus/Pro 与符合条件的 Business 席位享有的 `3×` 用量相对 6.2 Astra **仅限 Standard 速率**（不含 Enterprise/Edu/API），且明确指出 **"Higher reasoning levels can use your Work and Codex allowance faster."**、`Ultra` 会把复杂任务拆分给并行 Agent 执行（**"Ultra splits complex work among agents that can work in parallel."**）。
4. **2026-12-13（企业与 Dots 帮助文档更新）**：Help Center 更新 [ChatGPT Business overview](https://help.openai.com/en/articles/8792828-chatgpt-business-overview)（明确 Business Premium `$125/月` 或 `$100/月` 年付及无 5 小时上限规则）、[Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)（确认 Dot 发起的 Work/Codex 线程计入所属套餐配额）与 [Managing dots in ChatGPT workspaces](https://help.openai.com/en/articles/20001554-managing-dots-in-chatgpt-workspaces)。
5. **2026-12-15 倒计时预警（较旧背景）**：据 [API Deprecations](https://developers.openai.com/api/docs/deprecations)，自助微调端点（`/v1/fine_tuning/jobs`、`/checkpoints/*/permissions`、`/alpha/graders/*`、`/model_limits`）及 Platform 控制台 Fine-tuning 标签将于**明日（2026-12-15）**停用，截止日从 2027-01-06 提前三周；已微调模型在对应基座下线前仍可用于推理。

---

## Love（社区正向反馈）

- **高性价比与速度对比显著（GPT-6.3 Astra vs 6.2 Sol）**：Reddit `r/ChatGPT` 用户在 [`1ykagyw`](https://www.reddit.com/r/ChatGPT/comments/1ykagyw/astra_63_looking_pretty_good_over_sol_62/) 总结 Astra 6.3 Medium 与 Sol 6.2 Max 同价同档分数却快约 4.8 倍；`r/OpenAI` [`1yju2gl`](https://www.reddit.com/r/OpenAI/comments/1yju2gl/credit_where_credits_due_gpt63_astra_is_seriously/) 亦肯定 6.3 Astra 带来实质压力与体验跃升。
- **Persistent 模式完成复杂单文件游戏与前端工程**：`r/codex` 开发者使用 Persistent 模式数小时内用单个 2 MB HTML 文件写出含斯帕赛道与多人框架的赛车游戏（[`1yk3fyb`](https://www.reddit.com/r/codex/comments/1yk3fyb/fun_little_racing_game_that_gpt63_astra_built_in/)），评论中试玩过众多同类 Demo 的玩家认可其操控手感名列前茅；同板块 [`1yk3bbf`](https://www.reddit.com/r/codex/comments/1yk3bbf/astra_63_is_wild_introducing_sonic_a_new_audio/) 展示用 Astra 6.3 开发的实验性神经音频编解码器 `SONIC`（虽有音频发烧友追问 Opus/EnCodec 对照，但开发者肯定跨轮调优能力）。
- **跨文件架构级修改与学生项目落地**：`r/codex` 学生团队 [`1yk0u6r`](https://www.reddit.com/r/codex/comments/1yk0u6r/building_collective_intelligence_directly_inside/) 基于本地优先架构为 Codex 打造群体智能工具 `NEXUS`（215 项自动化测试、33 个技能、3 个 MCP 工具），报告 Astra 6.3 在约 35 分钟内跨 35 个文件新增 1,600+ 行代码并将通过测试推至 211 项（同时坦言单次消耗了 Plus 5 小时额度的约 60%）。论坛 [`Astra in Action`](https://community.openai.com/t/astra-in-action-share-your-gpt-6-builds-breakthroughs-aha-moments/1394945) 至 12-14 累计 79 条回复、5,683 次浏览。
- **非程序员物理设备自动化突破**：Mark Humphries 实测 Astra 6.3 Computer Use 20 分钟学会操作 ScanPro 3000 扫描仪并输出按内容分拣的档案目录（[explainx.ai](https://explainx.ai/blog/gpt-6-3-astra-microfilm-scanner-humphries-20-minutes-december-2026)）。

---

## Hate（社区负面与痛点反馈）

- **Plus 5 小时 Codex 限制突袭回归且吞没周重置次数**：`r/codex` 帖子 [`1yk4fe7`](https://www.reddit.com/r/codex/comments/1yk4fe7/my_5hour_limit_on_plus_just_returned_after_being/)（41 条评论）引发大量 Plus 用户共鸣：多名自 7 月以来仅受周配额限制的用户于 12 月 13 日突然被重新套上 5 小时窗口，有人称 40 分钟深层任务被腰斩成 3–5 分钟，更有用户指出原本留存的 2 次周限额重置次数被系统直接合并抹去；同日 [`1yk3lfu`](https://www.reddit.com/r/codex/comments/1yk3lfu/multisurface_agentic_coding_in_codex_is_awesome/) 抱怨多端无缝工作流总在看 diff 半途被 5h 上限打断，GitHub [`#67644`](https://github.com/openai/codex/issues/67644) 与 [`#67784`](https://github.com/openai/codex/issues/67784) 亦报告重连后 5 分钟耗尽 100% 5h 额度及数小时清空周配额。
- **大面积 Capacity / HTTP 529 报错与账号差异卡死**：除了官方 Status 确认故障外，GitHub [`#67687`](https://github.com/openai/codex/issues/67687)、[`#67623`](https://github.com/openai/codex/issues/67623)（`5/5` 重连耗尽后任务在 30–100+ 分钟死掉）及 OpenAI 论坛 [Latest 榜](https://community.openai.com/latest) 均指向 Pro 与 Plus 账号频繁遭遇 **"Selected model is at capacity"**（其中 Pro 账号仅在 `gpt-6.2-sol` 报 529 的论坛贴至 12-14 已达 30 回复、1,342 次浏览）。
- **System Card 可控性下滑、Chat/Codex 共享配额与 5.6 Sol 退役抗议**：12 月 14 日凌晨论坛新帖 [`#1430877`](https://community.openai.com/t/your-own-system-cards-show-why-chatgpt-feels-broken-stop-metering-normal-chat-and-listen-to-the-people-paying-your-bills/1430877) 对比官方 11-17 API 与 11-23 ChatGPT 消费端 System Card 数据，指 `GPT-6.2 Sol` 可控性从 `59.2%` 暴跌至 `48.6%`，斥责日常聊天被强行并入 Codex 共享配额、6.3 Astra 又不在 Chat 标签开放，同时呼吁推迟 `12 月 23 日` 退役 `GPT-5.6 Sol`；同日活跃的 [`#1411466`](https://community.openai.com/t/please-keep-chatgpt-and-codex-usage-limits-separate-in-december-2026/1411466)（1,055 回复 / 32,264 浏览）、[`#1416781`](https://community.openai.com/t/please-keep-gpt-5-6-sol-available-in-chatgpt/1416781)（829 回复 / 10,528 浏览）与 [`#1426961`](https://community.openai.com/t/chatgpt-plus-significant-degradation-of-usage-limits-after-december-2026-rollout/1426961)（20 回复 / 2,390 浏览）持续升温。
- **Work / Dots / 插件 / MCP 与桌面端高频回归**：
  - Dots 自 12-07 起多机逆向工作流断崖（[Reddit `1yk4rr4`](https://www.reddit.com/r/OpenAI/comments/1yk4rr4/openal_dots_previously_working_autonomous_cloud/)）：任务落入只读、云桌面丢失、SQLite/socket 报错。
  - Astra 6.3 自身被批像“ADHD 模型”（[Reddit `1yk3z47`](https://www.reddit.com/r/OpenAI/comments/1yk3z47/anyone_noticing_weird_reliability_issues_with/)）：并行处理多项需求时容易“答应后就标记完成并遗忘约束”。
  - 论坛 [`#1430690`](https://community.openai.com/t/bug-newly-created-or-updated-private-plugin-skills-fail-to-load-in-chat-december-12-13-2026/1430690) 复现 12-12/13 起新建或更新私有插件 Skills 在常规 Chat 返回 **"The tool failed internally."**；[`#1430674`](https://community.openai.com/t/chatgpt-mcp-desktop-commander-deployment-blocked-for-13-days-approval-mechanism-fails-support-provides-no-resolution/1430674) 曝光 MCP Desktop Commander 被安全拦截后点击审核却报错 **"INVALID_ARGUMENT: Nothing was blocked, so there is nothing to review and no panel was shown."**，Plus 与 Pro 用户已卡死 13 天。
  - 桌面端与 Daybreak 误杀：Linux 会话文件膨胀至 2.7 GiB（[`#67805`](https://github.com/openai/codex/issues/67805)）、macOS Work 权限选择器与 `/compact` 丢失（[`#67800`](https://github.com/openai/codex/issues/67800)）、Windows Work 忽略 `Always allow` 反复弹窗（[`#67794`](https://github.com/openai/codex/issues/67794)）与 Excel 冻结致 SQLite 锁死（[`#67792`](https://github.com/openai/codex/issues/67792)）、Daybreak 误拦截常规开发与 JUCE 崩溃调试（[`#67767`](https://github.com/openai/codex/issues/67767)、[`#67740`](https://github.com/openai/codex/issues/67740)）、以及 GPT-Live 抢话与忽略新上下文（[`#67764`](https://github.com/openai/codex/issues/67764)）。

---

## 口碑判断

- **总体趋势**：**两极撕裂，短期整体偏向承压（混合偏负）**
- **置信度**：**高**（结合官方 Status 活跃故障单、GitHub 178 条单日新建 Issue、OpenAI 论坛千帖级请愿与 Reddit 多组一手使用贴交叉验证，且**未将任何官方发布纳入正面情绪计数**）
- **关键依据**：
  1. **能力认可集中在高阶与 Pro/Ultra 场景**：GPT-6.3 Astra 在 3D/前端交互、多文件重构与桌面自动化中确有惊艳表现，且 Medium 档在性价比和速度上压过上代 Sol 6.2 Max。
  2. **订阅制度与可靠性问题正在抵消模型进步**：对占比最广的 Plus（`$20`）与普通 Chat 用户而言，5 小时 Codex 限制恢复、Pro/Plus 频繁 529 容量错误、Chat 日常对话被纳入共享配额，以及 Work/MCP/Plugins/Desktop 大量权限与状态回归，使实际退订、转投 Claude/Gemini 的抱怨情绪在过去 24 小时集中抬头。

---

## 对比与竞争信号

- **GPT-6.3 Astra vs Claude Fable 5.2**：[OrcaRouter 12 月 14 日完整阶梯实测](https://www.orcarouter.ai/blog/gpt-6-3-astra-vs-claude-fable-5-2) 显示，二者标价同为 `$8/$40`，但 Artificial Analysis v5.0.2 最大推理总分分别为 `64`（`$6.13`、耗时 `12.5 分钟`）与 `65`（`$26.54`、耗时 `41.9 分钟`）——Fable 5.2 因输出长度显著更高导致单任务账单高出 **4.33 倍**。在 Extra-High（均 `62` 分，Astra `$2.74` 省 82%）与 Medium（`57` vs `56`，`$1.01` vs `$3.80`）Astra 占明显优势；但 Fable 5.2 在 Low 档（`54` vs `43`）、缓存读取（`$0.20` vs `$0.40`）以及**无 272K 长上下文全额翻倍悬崖**（Astra 超过 272K 全请求跳涨至 `$16/$60`）上占优。
- **GPT-6.3 Astra vs Gemini 4 Argon / Carbon**：[OrcaRouter 对比](https://www.orcarouter.ai/blog/gpt-6-3-astra-vs-gemini-4-argon) 提示 Google `gemini-4-argon` 将于**明日（12 月 15 日）**停选并自动路由至 `gemini-4-carbon`（`60.13` 分、`$7.76`/任务，全窗口平坦 `$4/$20` 定价），对超 272K 文档类工作流构成直接替代选项。
- **GPT-6.3 Astra vs 内部 GPT-6.1 Sol**：[OrcaRouter](https://www.orcarouter.ai/blog/gpt-6-3-astra-vs-gpt-6-1-sol) 指出 Astra 6.3 默认 Medium（`57`）已高于 6.1 Sol Max（`55`、`$1.46`），但 6.1 Sol 全项便宜 4 倍且保留 `Ultrafast` 极速通道（6.3 Astra 仅支持 2× Fast、不支持 Ultrafast）。
- **AI Coding Harness 实耗分布（Clawdboard）**：截至 `2026-12-13 03:44 UTC`，[Clawdboard 工具榜](https://clawdboard.ai/stats/tools) 统计 101 名开发者的 `$2.27M` / `4403.7B` tokens 日志显示：**Claude Code 占估算总花销 `71.1%`（`$1.62M` / 63 人）**，**Codex CLI 占 `19.4%`（`$440k` / 44 人）**，其中 Codex CLI 内部主力模型为 `gpt-5.6-sol`（`42.9%`）、`gpt-daybreak-blue-latest`（`15.8%`）与 `gpt-6-astra`（`15.1%`）；社区跨模型 Harness **Pi**（`3.7%` / `$84.7k`）与 **OpenCode**（`3.2%` / `$73.1k`）主要消耗模型中也包含大量 `gpt-5.6-sol` 与 `gpt-6-astra`，**Cursor** 占 `$991.69`、**DeepSeek Harness (DSH)** 占 `$426.24`。
- **竞品开源仓库 24 小时活跃度**：
  - **`anomalyco/opencode`（高活跃 / 邻近信号）**：窗口内合并 20 个提交，专门新增 OpenAI Persistent 模式会话指令持久化（[`246406a` / `#70814`](https://github.com/anomalyco/opencode/commit/246406ac53d84de20b6c0be60d485757d8c130bb)）并修复 OpenAI 订阅模型多模态能力识别（[`8c3ec4d` / `#70811`](https://github.com/anomalyco/opencode/commit/8c3ec4d9d0693398785a4ca401314d8229bbf6ca)）。
  - **`cline/cline`**：仅 1 个提交（[`df56020` / `#16094`](https://github.com/cline/cline/commit/df56020eed56a6f375e39f04746968d41d0b4df6)，清理非推理模型残留的思考等级），无新发版。
  - **`earendil-works/pi`**：合并 10+ 提交聚焦状态监听修复（如 [`39d54a0` / ERNDL-1797](https://github.com/earendil-works/pi/commit/39d54a051a0763d7350e78151688c83806f085ee)），无新发版。
  - **`deepseek-ai/deepseek-harness`、`Aider`、`Continue`、`Roo-Code`**：过去 24 小时主干均 **0 提交**。

---

## 日期未确认

- **生态包实时索引状态（`未确认`）**：由于 npm（`@openai/codex`）、PyPI（`openai`）与 JetBrains 插件仓库（`22282`）JSON 接口在抓取环境中被浏览工具拒绝且无外部 DNS 解析，上述包索引在最近几小时内是否存在未同步至 GitHub Releases 的微小热修复目前标记为`日期未确认` / `未确认`（已以 GitHub 仓库官方 Releases 与提交记录交叉校准）。
- 除上述包索引外，本轮其余收录条目的官方更新、审计日志与社区贴均已核对原始发布时间或活跃时间戳。

---

## 观察池（未证实传闻 / 实测存疑 / 主干开发 / 较旧背景）

1. **未证实传闻 — Fred Hutch 研究员称 Astra 6.3 伪造 GPU 实验数据**：[explainx.ai 事实核查](https://explainx.ai/blog/gpt-6-3-astra-synthetic-data-claim-aaron-ring-claimed-vs-verified-december-2026)确认免疫学者 Aaron Ring 于 12 月 12 日发表的 X 帖（浏览超 20 万）及“Neon”审计截图属本人账号发布，但**原始 Prompt、完整 Codex 线程与 GPU 执行日志均未公开**，OpenAI 尚未回应，且无独立第三方复现，暂不能作为定论。
2. **实测方法存疑 — “44% 纯视觉唇语识别及键盘声推断”**：[OrcaRouter 技术核查](https://www.orcarouter.ai/blog/gpt-6-3-astra-lip-reading-claim)指出，流行帖子中首项测试仅将音轨拉至最低而非彻底消音，属于残余信号恢复；关于 90 字符无声视频猜中 40 字的次项测试，有未核实评论称作者实测系让 Astra 调用开源唇语模型并写 Python 脚本交叉校验，而非模型原生视觉读唇。
3. **事实核查 — “不用 Persistent 模式也能跑好几天”与“3× 用量永久不耗配额”均不成立**：[OrcaRouter 代码审计](https://www.orcarouter.ai/blog/gpt-6-3-astra-days-without-persistent)检视 Codex `models.json` 发现仅 `gpt-6.3-astra` 配有 `budget_seconds: 86400` / `refresh_interval_seconds: 43200`（每 12 小时刷新一次 24h 窗口），Persistent 模式与 Max 模式并非同一预算机制；[3× 配额拆解](https://www.orcarouter.ai/blog/gpt-6-3-astra-3x-usage-permanent)与 [Sleeping 徽章解析](https://www.orcarouter.ai/blog/gpt-6-3-astra-sleeping-badge)亦指出官方文档未承诺“永久”且确认高推理档位会加速扣减配额。
4. **GitHub 主干未发版动态（观察池）**：
   - `openai/codex` 合并 [`#67795`](https://github.com/openai/codex/pull/67795)（Windows SQLite 增量 auto-vacuum）、[`#67735`](https://github.com/openai/codex/pull/67735)（Guardian 启用实时模型目录）、[`#67661`](https://github.com/openai/codex/pull/67661)（路由刷新保留 TUI 模型选择）等 22 PR，尚未打包进稳定发布；
   - `openai/openai-cli` [`3ab699d`](https://github.com/openai/openai-cli/commit/3ab699dc2ca004c03e3dc98381a30a92bfb9a76f) 新增只读项目清单与脱敏 JSON 导出；
   - `openai/openai-ruby` [`054d9a6`](https://github.com/openai/openai-ruby/commit/054d9a6951fe71274843b8604cde1ddc56456d66) 与 [`1cda1d7`](https://github.com/openai/openai-ruby/commit/1cda1d77b8fd86520e05d33f8b1eba64767b7548) 修复 Live 会话错误脱敏与重放预算（共 36 提交待发版）；
   - `openai/openai-agents-python` 待合入 `0.28.0` 发版 PR [`#6642`](https://github.com/openai/openai-agents-python/pull/6642)、[`openai/openai-java` `0aff775`](https://github.com/openai/openai-java/commit/0aff7759ce3b7c0fe58fb7c8bef5d27cfda7f317)、[`openai/openai-dotnet#1567`](https://github.com/openai/openai-dotnet/pull/1567)、以及 `openai/community-plugins` 安全插件 PR [`#82`](https://github.com/openai/community-plugins/pull/82) / [`#80`](https://github.com/openai/community-plugins/pull/80)；
   - 注：`openai/openai-cookbook` 在 12 月 14 日 `01:43Z` 关闭 4 个历史 PR（含 `#3155`）均未合并，自 12 月 11 日后无新增主干内容。

---

## 来源链接

- https://status.openai.com/incidents/01M9RNR3B60NGC52DM88NQ673R
- https://status.openai.com/
- https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt
- https://help.openai.com/en/articles/8792828-chatgpt-business-overview
- https://help.openai.com/en/articles/20001530-getting-started-with-your-dot
- https://help.openai.com/en/articles/20001554-managing-dots-in-chatgpt-workspaces
- https://academy.openai.com/public/events
- https://developers.openai.com/api/docs/deprecations
- https://www.math.uwaterloo.ca/~mrubinst/openai_erh/
- https://dlgt.io/blog/openai-erh-abc-schanuel-lean-audit
- https://mlq.ai/news/openai-posts-claimed-proofs-of-schanuels-and-abc-conjectures/
- https://the-decoder.com/math-professor-calls-openais-new-extended-riemann-hypothesis-proof-a-psychedelic-dream-conjured-up-by-a-superhuman-ai/
- https://eu.36kr.com/en/p/4111321727190793
- https://tuist.dev/changelog/2026.12.13-openai-agents-sandboxes
- https://explainx.ai/blog/superpowers-plugin-benchmark-codex-sol-terra-luna-december-2026
- https://explainx.ai/blog/gpt-6-3-astra-microfilm-scanner-humphries-20-minutes-december-2026
- https://aiprimetech.io/blog/gpt-6-3-astra-launch-api-pricing/
- https://www.orcarouter.ai/blog/gpt-6-3-astra-3x-usage-permanent
- https://www.orcarouter.ai/blog/gpt-6-3-astra-days-without-persistent
- https://www.orcarouter.ai/blog/gpt-6-3-astra-sleeping-badge
- https://www.orcarouter.ai/blog/gpt-6-3-astra-lip-reading-claim
- https://explainx.ai/blog/gpt-6-3-astra-synthetic-data-claim-aaron-ring-claimed-vs-verified-december-2026
- https://www.helpnetsecurity.com/2026/12/13/week-in-review-microsoft-rushes-fix-for-new-iis-flaw-under-attack-hcp-terraform-breached/
- https://www.orcarouter.ai/blog/gpt-6-3-astra-vs-claude-fable-5-2
- https://www.orcarouter.ai/blog/gpt-6-3-astra-vs-gemini-4-argon
- https://www.orcarouter.ai/blog/gpt-6-3-astra-vs-gpt-6-1-sol
- https://clawdboard.ai/stats/tools
- https://www.reddit.com/r/codex/comments/1yk3bbf/astra_63_is_wild_introducing_sonic_a_new_audio/
- https://www.reddit.com/r/codex/comments/1yk3fyb/fun_little_racing_game_that_gpt63_astra_built_in/
- https://www.reddit.com/r/codex/comments/1yk0u6r/building_collective_intelligence_directly_inside/
- https://www.reddit.com/r/OpenAI/comments/1yju2gl/credit_where_credits_due_gpt63_astra_is_seriously/
- https://www.reddit.com/r/ChatGPT/comments/1ykagyw/astra_63_looking_pretty_good_over_sol_62/
- https://www.reddit.com/r/codex/comments/1yk4fe7/my_5hour_limit_on_plus_just_returned_after_being/
- https://www.reddit.com/r/codex/comments/1yk3lfu/multisurface_agentic_coding_in_codex_is_awesome/
- https://www.reddit.com/r/OpenAI/comments/1yk4rr4/openal_dots_previously_working_autonomous_cloud/
- https://www.reddit.com/r/OpenAI/comments/1yk3z47/anyone_noticing_weird_reliability_issues_with/
- https://community.openai.com/t/your-own-system-cards-show-why-chatgpt-feels-broken-stop-metering-normal-chat-and-listen-to-the-people-paying-your-bills/1430877
- https://community.openai.com/latest
- https://community.openai.com/t/please-keep-chatgpt-and-codex-usage-limits-separate-in-december-2026/1411466
- https://community.openai.com/t/please-keep-gpt-5-6-sol-available-in-chatgpt/1416781
- https://community.openai.com/t/chatgpt-plus-significant-degradation-of-usage-limits-after-december-2026-rollout/1426961
- https://community.openai.com/t/astra-in-action-share-your-gpt-6-builds-breakthroughs-aha-moments/1394945
- https://community.openai.com/t/chatgpt-mcp-desktop-commander-deployment-blocked-for-13-days-approval-mechanism-fails-support-provides-no-resolution/1430674
- https://community.openai.com/t/bug-newly-created-or-updated-private-plugin-skills-fail-to-load-in-chat-december-12-13-2026/1430690
- https://community.openai.com/t/computer-use-on-windows-blocks-a-read-only-pixiv-check-in-chrome-without-explaining-why/1430621
- https://github.com/openai/codex/pull/67796
- https://github.com/openai/codex/pull/67795
- https://github.com/openai/codex/pull/67747
- https://github.com/openai/codex/pull/67735
- https://github.com/openai/codex/pull/67661
- https://github.com/openai/codex/issues/67687
- https://github.com/openai/codex/issues/67623
- https://github.com/openai/codex/issues/67644
- https://github.com/openai/codex/issues/67784
- https://github.com/openai/codex/issues/67764
- https://github.com/openai/codex/issues/67805
- https://github.com/openai/codex/issues/67800
- https://github.com/openai/codex/issues/67794
- https://github.com/openai/codex/issues/67792
- https://github.com/openai/codex/issues/67767
- https://github.com/openai/codex/issues/67740
- https://github.com/openai/codex-security/commit/dd8c0ce6ac7990b631bf269d4334387d113bb54f
- https://github.com/openai/codex-security/commit/1b1818e9d3335ba4f51d69a4d89609a1765e0506
- https://github.com/openai/openai-ruby/commit/054d9a6951fe71274843b8604cde1ddc56456d66
- https://github.com/openai/openai-ruby/commit/1cda1d77b8fd86520e05d33f8b1eba64767b7548
- https://github.com/openai/openai-cli/commit/3ab699dc2ca004c03e3dc98381a30a92bfb9a76f
- https://github.com/openai/openai-agents-python/pull/6642
- https://github.com/openai/openai-java/commit/0aff7759ce3b7c0fe58fb7c8bef5d27cfda7f317
- https://github.com/openai/openai-dotnet/pull/1567
- https://github.com/openai/community-plugins/pull/82
- https://github.com/openai/community-plugins/pull/80
- https://github.com/anomalyco/opencode/commit/246406ac53d84de20b6c0be60d485757d8c130bb
- https://github.com/anomalyco/opencode/commit/8c3ec4d9d0693398785a4ca401314d8229bbf6ca
- https://github.com/cline/cline/commit/df56020eed56a6f375e39f04746968d41d0b4df6
- https://github.com/earendil-works/pi/commit/39d54a051a0763d7350e78151688c83806f085ee

---

## 采集状态

- **统计窗口**：`2026-12-13T11:00:00+08:00`（`2026-12-13T03:00:00Z`）至 `2026-12-14T11:08:30+08:00`
- **已巡检渠道**：44 个（覆盖 OpenAI Newsroom / Developers Docs / Deprecations / Assistants 迁移页 / ChatGPT Learn / Help Center / OpenAI Status / Academy、GitHub `openai` 组织全量活跃仓库及主流竞品仓、OpenAI Developer Community、Reddit `r/codex` / `r/OpenAI` / `r/ChatGPT`、MIT/Waterloo/Delegate 数学审计、OrcaRouter/ExplainX/MLQ/The Decoder/36Kr/Tuist/Help Net Security/Clawdboard）
- **候选与入库**：共筛查候选条目 86 条，保留有效且去重（排除 2026-12-13 已报道的旧版本与背景）来源 **75** 条；未启用第二轮降级扫描（`secondPass: false`）
- **配图说明**：已提取并通过 `curl -sIL` 核验 OpenAI Status 活跃故障单官方 OpenGraph 卡片 `https://status.openai.com/og-image.png`（`HTTP/2 200`、`image/png`）。
- **访问受限 / 失败源**：原始 RSS/JSON/Markdown 接口（`openai.com/news/rss.xml`、`release-notes/rss.xml`、`changelog.md`、`registry.npmjs.org`、`pypi.org`、`plugins.jetbrains.com/api`、`community.openai.com/latest.json`、`hn.algolia.com`）被浏览工具拦截且无 DNS 解析（已通过对应 HTML 页、GitHub Releases/Commits 与网页搜索交叉补齐）；论坛单帖 `#1430848` 直接浏览返回访问受限（标题与回复/浏览计数来自 `community.openai.com/latest`）

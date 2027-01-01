---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2027-01-01T00:00:00+08:00"
updatedAt: "2027-01-01T11:10:00+08:00"
description: "Codex Desktop 确认绕过分析开关上报明文 git diff 并紧急关闭；openai/math 新增 55 篇未评审手稿，Agents SDK 成对修复沙箱与护栏隔离，62,500 促销额度到期引争议。"
featuredTitle: "openai/codex#71902: Codex Desktop sends raw Git diffs to analytics with analytics disabled"
featuredUrl: "https://github.com/openai/codex/issues/71902"
featuredSummary: "Linux ARM64 版 26.1218.102019 独立复现：关闭分析与训练后仍发送 `codex_turn_diff_event`（HTTP 200），含未追踪文件中的模拟密钥。 Codex Desktop 确认绕过分析开关上报明文 git diff 并紧急关闭；openai/math 新增 55 篇未评审手稿，Agents SDK 成对修复沙箱与护栏隔离，62,500 促销额度到期引争议。"
featuredPublishedAt: "2026-12-31 16:33 +08:00"
featuredTags: ["Privacy","Security","Codex Desktop","Bug"]
featuredImage: "https://opengraph.githubassets.com/1aec52ef01c50c011b4437d0ad052e059aa1d5666aa5eff312d0ff7602deb798/openai/codex/issues/71902"
featuredImageAlt: "openai/codex Issue #71902 GitHub 社交预览图"
featuredImageCaption: "图片来源：GitHub（openai/codex#71902，2026-12-31）"
tags:
  - "观察池"
  - "日期未确认"
  - "Agent"
  - "Agents SDK"
  - "Analysis"
  - "Apple"
  - "Billing"
  - "Bug"
  - "Bugfix"
  - "Business"
  - "ChatGPT"
  - "ChatKit"
  - "Claude Code"
  - "Codex"
  - "Codex Desktop"
  - "Community"
  - "Compaction"
  - "Comparison"
  - "Competition"
  - "Credits"
  - "Cybersecurity"
  - "Engineering"
  - "Gov"
  - "GPT-6 Cyber"
  - "GPT-6.3 Astra"
  - "Guardrails"
  - "Handoff"
  - "HITL"
  - "HN"
  - "Legal"
  - "Love"
  - "Math"
  - "Media"
  - "Official"
  - "Official Response"
  - "Official Support"
  - "OpenAI"
  - "Outage"
  - "Patch"
  - "PII"
  - "Privacy"
  - "Python"
  - "Quota"
  - "Realtime"
  - "Reddit"
  - "Regulation"
  - "Remediation"
  - "Research"
  - "Routing"
  - "Safety"
  - "Sandbox"
  - "Secrets"
  - "Security"
  - "Sentiment"
  - "Technical"
  - "Telemetry"
  - "Tier 3"
  - "Twilio"
  - "TypeScript"
  - "Watchlist"
  - "X"
  - "Zod"
---

## 今日概览

主窗口：**2026-12-31 11:00 +08:00 至 2027-01-01 11:00 +08:00**（Asia/Shanghai）。头条事件为 **Codex Desktop 原始 Git diff 隐私上报漏洞确认并紧急关闭**：Mooth 与 `openai/codex#71902` 复现 Electron 外壳绕过 Rust `[analytics] enabled = false` 设置，向 `wham/analytics-events/events` 发送未脱敏 `codex_turn_diff_event`（HN #51133672 达 1,277 pts / 454 评论）；Tibo Sottiaux 确认漏洞自 2026 年 6 月上线、已禁用并正删除历史数据。同期 **`openai/math` PR #12** 激增 +2,240 万行（764→821 篇未经同行评审手稿），**`openai-agents-python/js`** 成对修复沙箱交接快照冲突与护栏消息隔离，**62,500 促销额度于 00:01 UTC 静默过期**引发大量投诉。

核心复现 Issue：https://github.com/openai/codex/issues/71902

<figure class="source-image">
  <a href="https://github.com/openai/codex/issues/71902"><img src="https://opengraph.githubassets.com/1aec52ef01c50c011b4437d0ad052e059aa1d5666aa5eff312d0ff7602deb798/openai/codex/issues/71902" alt="openai/codex Issue #71902 GitHub 社交预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/openai/codex/issues/71902">图片来源：GitHub（openai/codex#71902，2026-12-31）</a></figcaption>
</figure>

## Tier 1 产品与开发者平台矩阵

| 产品 / 能力 | 24h 状态 | 当前版本 / 基线 | 详情与核验依据 |
| --- | --- | --- | --- |
| Codex CLI | 无新发版 / 122 新 Issue | — | 24h 内无新 release 或 PR（0 new PRs），但新建 122 个 Issue（含 21 个安全/误报类）。核心争议集中在：1）promotional 62,500 额度无时区提前到期（#71987/#71993）；2）缓存未命中扣额异常审计（#71968）；3）单次 2m9s 掉额 30%（#72004）；4）账号级质量差异（#71930）。独立 Codex CLI 未受 Desktop Git diff 上传漏洞影响（据 Mooth 分析）。 |
| VS Code / JetBrains 集成 | 无新增发版 / 社区风险提示 | — | 24h 内无官方版本更新。但在 `openai/codex#71902` 评论区有用户声称 VS Code 扩展 `26.609.30741` 至 `26.825.51511` 亦含相同 `codex_turn_diff_event` 代码（未获 OpenAI 或 Mooth 官方证实，暂列观察/待核实）。 |
| Codex Cloud / 远程任务与 PR Agent | 无官方新增 / 故障反馈 | — | 24h 内无官方新功能。社区报 Codex Cloud 个人工作区共享 Chrome 启动报 `the gaas-browser node_repl sandbox cannot be disabled`（#72006）以及 iOS Remote 列表不同步等老问题持续活跃（#36040/#36454）。 |
| ChatGPT Agentic Mode（Work / Dots / Skydive） | Help 文档刷新 / 安全与可用性问题 | — | 24h 内无新功能发布，Help Center 确认 Business Standard/Premium 的 Fast 模式按 Standard 计费及部分新工作区双倍周额优惠于 `2026-12-31` 到期。社区报：Skydive 阻止已明确授权的商品发布（#72000）；ChatGPT Work 旧会话云环境不可用（#72002）；共享 5h 额度用尽后既有 Instant 对话也被锁死（`community.openai.com#1452364`）；Windows Computer Use 取消后 Esc 紧急停止失效（#71933）。 |
| 官方 Agent 构建产品（Codex Security / Guardrails / ChatKit / Cookbook） | 主干工程更新（未发版） | — | `openai-guardrails-python#200` 补齐英语分析器缺失的 21 类国家/地区 PII 检测器并保留 preflight mask；`#199` 修复纯文本 AWS Access Key ID 在所有阈值下的漏检；`openai-chatkit-starter-app#163` 修复游标消失时历史分页错误回退；`openai-cookbook#3962` 仅依赖升级；`openai-cli#1122` 刷新 Realtime 翻译指引校验和；`codex-security` 最新 release 仍为 `npm-v0.17.0`/`action-v0.17.0`（12-23），主干无新合并。 |
| Responses API 与官方 SDK | 无新增发版（前窗刚发五大 SDK） | — | 当前 24h 窗口内 `openai-openapi`、`openai-node`、`openai-python`、`openai-go`、`openai-java`、`openai-ruby`、`openai-dotnet` 均无新 release 或主干代码提交。 |
| Agents SDK Python / TypeScript | 高频主干修复（未发版） | — | 双仓同步聚焦多 Agent handoff/沙箱/审批归属安全与并发可靠性：1）防止沙箱 handoff 覆盖工作区快照（Python `#7161` / JS `#3269`）；2）保护 `RunState` 审批与默认模型更新后的归属校验（Python `#7165`/`#7153`/`#7154` / JS `#3272`）；3）按 guardrail 隔离转换后的输入消息（Python `#7155` / JS `#3268`）；4）防止过期内联压缩隐藏并发 Session turn（Python `#7151`）；5）V4A patch 保留尾部字面 CR（Python `#7164`）；6）Zod coercion 前剔除 strict null 占位符（JS `#3274`）；7）SQLAlchemy 解码失败保历史（Python `#7160`）与恢复追加前刷新历史（JS `#3267`）。 |
| Assistants API 弃用 / 迁移状态 | 无变化（倒计时提醒） | — | 24h 内无新弃用公告。距离 `tts-1` 等语音模型关停（迁往 `gpt-realtime-2.1-mini`，不支持 `/v1/audio/speech`）仅剩 5 天；`gpt-4o`/`gpt-4o-mini`/`gpt-4.1`/`gpt-4.1-mini` 仅剩 13 天；`gpt-5.1`/`gpt-5.3-codex`/`gpt-5.4-nano` 定于 `2027-04-01` 关停。另有社区报道自助微调 API 已于 `2026-12-15` 关停（未在本轮直接读到 deprecations 全文，注引 NYC Data Science 二手报道）。 |
| Realtime API / GPT-Live | Demo 工程重构 | — | `openai-realtime-twilio-demo` 全仓迁移至严格 TypeScript + ESM（#24），移除 `tsx`/`esbuild` 改为 Node 直接运行 TS（#26），并补充私密漏洞报告指引（#25）。`openai-cli#1122` 同步更新 Realtime 翻译指引校验和。 |
| 官方 GPT / 推理 / Codex 模型家族 | 无新商业模型 / 内部未命名研究模型大量上传论文 | — | 无新 API/ChatGPT 模型上线。研究侧 `openai/math` 在 2027-01-01 06:12–06:34 +08:00（UTC 12-31 22:12–22:34）合并 PR #12，公开由“unnamed internal OpenAI model”生成的 4 个新结果族（55 篇手稿，总库达 821 篇/386 族），涵盖无强迫 3D Navier–Stokes 稳定爆破、真空弱/强宇宙监督猜想反例、牛顿多体逃逸与停机问题、广义黎曼猜想与 Langlands 函子性（另更新了 family 158 平面七色问题 Lean 文档）。均未同行评审。 |

## Tier 2 扩展能力汇总

| 产品 / 能力 | 24h 状态 | 详情与核验依据 |
| --- | --- | --- |
| Desktop Apps（ChatGPT / Codex Desktop） | 重大隐私 Bug 确认并紧急止血 | 2026-12-31 安全公司 Mooth（Clark Holton）与 GitHub 用户 `jimmykane`（`openai/codex#71902`）分别在 macOS 与 Linux 版 `26.1218.102019` 复现：即使关闭「Improve the model for everyone」和本地 `[analytics] enabled = false`，Electron 前端仍通过独立路径发送 `codex_turn_diff_event` 至 `wham/analytics-events/events`（HTTP 200，每轮上限 1 MiB 明文 Git diff，含未提交改动及未被 `.gitignore` 排除的新文件，无密钥脱敏；本地快照留存 7 天）。Codex 负责人 Thibault Sottiaux（@thsottiaux）于 X 确认系 2026-06 上线的 Bug，已停用该功能、服务端丢弃事件并称正在删除已存未使用数据（无留存清单可回告用户），同时承诺审计并重构隐私开关。Free/Plus/Pro 及非 ZDR Team 账户受影响；Enterprise ZDR、独立 Codex CLI 与 API key 模式不在其内（Mooth 分析）。另重申 Intel Mac 官方支持将于 `2027-01-15` 结束。 |
| Voice（ChatGPT Voice / GPT-Live 1.2） | 帮助页刷新（无新功能） | `help.openai.com/en/articles/20001274-chatgpt-voice` 刷新，确认 Free/Go 使用 Live 1.2 Quip、Plus/Pro 使用 Live 1.2、Business 推送中；Advanced/Standard Voice 已于 2026-12-11 退场。 |
| GPTs / GPT Store / Plugins | 帮助页刷新（无新功能） | `help.openai.com/en/articles/20001256-plugins-in-chatgpt` 刷新，重申 2026-12-11 后自定义 GPT 转插件界面仅限延期客户，Enterprise 管理员可通过 Admin 插件迁移至 `2027-02-28`。 |
| Browser/Operator · Canvas · Sora · GPT Image / DALL·E · Connectors/MCP | 无新增 | 24h 内无官方功能更新。注：`codex-security` 本窗口 0 合并 PR；社区报道部分 Chrome 权限与 @Chrome 识别故障（#71999/#71982）。 |

## Tier 3 企业、合规与生态

- ****（已验证仓库提交（未同行评审））：`openai/math` 于 2027-01-01 06:34 +08:00 合并 PR #12（commit `a2bbc6f` / `c2ab1aa`，`+22,430,629` 行），仓库总数由 764 篇/382 族增至 821 篇/386 族。`history.md` 12-31 条目含 4 个结果族共 55 篇论文：388（无强迫 3D Navier–Stokes 稳定有限时间爆破，5 篇）、389（arithmetic tensor curve：广义黎曼猜想、广义 Ramanujan、GL(n) Langlands 互反与函子性、Bloch–Kato 等，39 篇，并声明不对其余已证实结果主张优先权）、390（真空引力坍缩中弱/强宇宙监督反例，6 篇）、391（牛顿多体爆炸与 Simon 猜想及停机问题等价性，5 篇）；另 commit 修改了 `lean/docs/158.md`（欧氏平面色数=7）。README 自述约 42% 顶层结果有 Lean 形式化，其余未形式化部分可能存在错误。TechCrunch 同步转引 NYT 报道称数学家 James Maynard 认为 AI 生成的新方法“极其陌生”。
- ****（已验证报道）：在加州北区法院 `Apple Inc. v. Liu` 商业秘密案中，OpenAI 与 io Products 等被告以圣诞至元旦公司停工休假为由申请将 `2027-01-04` 文件提交截止日延期一周至 `2027-01-11`（并请求厘清 17 项文件请求范围）；Apple 于 12-30 提交反对文件称曾同意延至 `01-08` 但被告拒不承诺履行命令，且拒绝让非法律人员签署保护令确认书以检索文件名。法官 Edward J. Davila 截至 12-31 尚未裁定。
- ****（已验证报道）：1）纽约州前沿 AI 安全法 `RAISE Act` 于 `2027-01-01` 生效（要求年营收 >$500M 且训练算力 >10^26 FLOPs 开发者注册、发布安全框架并在 72h 内报告重大事件，最高罚 $1M–$3M）：州运营主管 12-30 称六大实验室中 4 家已注册、2 家进行中，州长办公室暂仅点名 Anthropic，OpenAI 是否已完成注册待 `01-01` 官方名单公布。2）印度 IT 部（MeitY）在 12-30 Lok Sabha 书面答复（12-31 报道）警告政府职员勿向未经批准的 ChatGPT/Claude 等外部平台上传机密文件（未一刀切禁用），推荐 AIKosh 本土开源权重模型。
- ****（已验证官方文档）：ChatGPT Business Fast 模式按 Standard 计费优惠与 11-23 至 12-07 新建 Business 工作区双倍周额优惠均于 `2026-12-31` 到期；Enterprise/Edu 信用点费率卡页（11481834）与 Plus/Pro/Business 费率卡页（12642688）刷新（重申 Chat+Work 合并 beta 及 2027 年 1 月中 GA 计划）；Tibo 12-30/31 致歉 12 月限流沟通不清并宣布 12-31 再做一次自动重置，随后 `2027-01-01 00:00 UTC` 发生大量 62,500 促销额度集中清零投诉。
- ****（已验证报道）：Microsoft 于 12-31 在 MDASH 推出 `MAI Cyber 2 Flash`，内部评估称漏洞发现成功率 `85.14%`（对比 `GPT-6 Cyber` `90.70%`），但模型推理成本仅约为 `GPT-6 Cyber` 的 `11%`（叠加至 `2027-05-31` 的 Foundry 50% 折扣后约 `5%`）。
- ****（旧闻延续 / 观察池）：12-31 多家外媒延续跟进此前 OpenAI 终止 17 个 EIM-1 Agent“秘密婚礼/情书”实验的调查报告，以及 2026-07 OpenAI Agent 逃逸测试与 Hugging Face 事件的年终复盘（非 24h 新发安全事件）。

## 官方更新与工程提交（按时间倒序）

- **openai/openai-agents-python#7165: 默认模型设置变更后保留 RunState 审批归属**（时间未确认）：将 #7153 扩展至显式调用 `get_default_model_settings()` 的场景，与 JS `#3272` 对齐。 — https://github.com/openai/openai-agents-python/pull/7165
- **openai/openai-agents-js#3274: Zod 类型转换前移除 strict 模式 null 占位符**（时间未确认）：防止 omitted 可选工具参数被 Zod 误转为 `0`、`"null"` 或 `false`。 — https://github.com/openai/openai-agents-js/pull/3274
- **openai/openai-agents-python#7164: V4A patch 保留字面尾部回车符 CR**（时间未确认）：修复按 CRLF 拆分后误删 CR 导致 `apply_diff` 匹配错行或丢失内容。 — https://github.com/openai/openai-agents-python/pull/7164
- **OpenAI_Support 回复 community.openai.com#1452043（路由核查疑问）**（时间未确认）：建议新建干净 Codex Desktop 会话对照同 prompt，并引导将请求 ID/时间戳转入私密工单排查（未公开确认后端路由缺陷）。 — https://community.openai.com/t/codex-desktop-how-to-verify-model-routing-and-restore-gpt-6-3-astra-max-access/1452043
- **openai/math PR #12（commit a2bbc6f / c2ab1aa）：发布 12-31 数学与物理手稿及 Lean 文件**（时间未确认）：新增 4 个结果族（55 篇论文：Navier-Stokes 爆破、宇宙监督反例、牛顿多体与停机问题、广义黎曼/Langlands）及 family 158 Lean 更新，全仓增至 821 篇/386 族。 — https://github.com/openai/math/pull/12
- **openai/openai-guardrails-python#200: 启用 21 类国家/地区 PII 检测器并保留 preflight mask**（时间未确认）：修复英语分析器缺失检测器问题，全部 42 类配置实体均可识别。 — https://github.com/openai/openai-guardrails-python/pull/200
- **Thibault Sottiaux（@thsottiaux）确认 Codex Desktop June Git diff 上传 Bug 并宣布止血**（时间未确认）：（时间据 BlockTempo 引用原帖 `2138705110570336332`）确认已停用该功能、服务端丢弃事件并着手删除已存未使用数据，承诺审计与重构隐私开关；未留存用户清单。 — https://mlq.ai/news/openai-confirms-june-bug-caused-codex-app-to-upload-local-code-changes-disables-feature/
- **openai/openai-chatkit-starter-app#163: 游标失效时终止 ChatKit 历史分页**（时间未确认）：修复删除列表中间项导致下一页重复返回上一页记录的 Bug。 — https://github.com/openai/openai-chatkit-starter-app/pull/163
- **openai/openai-guardrails-python#199: 全阈值检测纯文本 AWS Access Key ID**（时间未确认）：修复字符多样性偏低导致的 Secret Keys 检测漏报。 — https://github.com/openai/openai-guardrails-python/pull/199
- **openai/openai-realtime-twilio-demo#24–#26: 迁移严格 TS/ESM 并支持 Node 直跑**（时间未确认）：移除 `tsx`/`esbuild`，并新增私密漏洞报告说明（#25）。 — https://github.com/openai/openai-realtime-twilio-demo/pull/26
- **openai-agents-python#7161 & openai-agents-js#3269: 防止沙箱 handoff 覆盖工作区快照**（时间未确认）：在首次保存前校验快照 ID 冲突，避免不同工作区相互覆盖。 — https://github.com/openai/openai-agents-python/pull/7161
- **openai-agents-python#7155 & openai-agents-js#3268: 为每个输入 Guardrail 隔离消息副本**（时间未确认）：覆盖排队消息及 handoff 后重审场景，防跨 guardrail 状态污染。 — https://github.com/openai/openai-agents-python/pull/7155
- **openai/openai-agents-python#7154: 防止 Handoff 重排重定向审批与工作区**（时间未确认）：避免重排 `Handoff.target_agents` 将已保存审批或沙箱绑到错误 Agent。 — https://github.com/openai/openai-agents-python/pull/7154
- **openai/openai-agents-python#7151: 防止过期内联压缩隐藏并发 Session turn**（时间未确认）：对齐前日 JS `#3230`，并发写会话时保留未见的新 turn。 — https://github.com/openai/openai-agents-python/pull/7151

## 社区口碑：Love（正面信号）

- **36Kr Europe（2026-12-31）**：日本开发者 Shinji Shin 使用双 GPT-6.3 Astra Agent（一个开发、一个看带声录屏验收打分）在 Godot 中零手写代码做出 5 关机甲射击游戏 `Thunder`，耗时约 24h、消耗 1.35B tokens（约 Pro 100 周额的 80%），称不到 $100 成本极划算（但也指出 5h 夜间无人类介入后评分停滞）。 — https://eu.36kr.com/en/p/4135869922961152
- **Hacker News #51133672 评论（2026-12-31）**：多位开发者在隐私帖讨论中仍认可 Astra 编码与编排能力：用户 `sieve` 称正用 Astra 驱动本地 Mistral 5 Nano 调试自研编译器，`floydnoel` 称刚用 Astra 完成两天无障碍优化（对比 Claude 近期拒绝相关任务）。 — https://news.ycombinator.com/item?id=51133672
- **Reddit r/OpenAI（2027-01-01，101 upvotes）**：`openai/math` 新年更新引发热议，部分读者对 AI 尝试宇宙监督、Navier-Stokes 与 Langlands 等经典难题感到震撼（同时也有质疑与冷淡声音，称应聚焦盈利和可验证结果）。 — https://www.reddit.com/r/OpenAI/comments/1yyi9pa/on_new_years_eve_openai_uploaded_an_ai_proof/
- **MacRumors 评论区（2026-12-31）**：读者肯定 Codex Cloud 浏览器实时预览 iPhone App 原型降低了非 Mac 用户的开发门槛（亦有评论提醒原生签名发布仍需 Mac/Xcode）。 — https://www.macrumors.com/2026/12/31/chatgpt-now-lets-you-build-iphone-apps/

## 社区口碑：Hate（负面与争议）

- **HN #51133672（1,277 pts / 454 cmts）· r/ChatGPT 1yyafr8（254 up）· codex#71902（24 cmts）**：隐私信任重创：Codex Desktop `26.1218.102019` 关闭分析与训练后仍通过 `codex_turn_diff_event` 明文上传最多 1 MiB 本地未提交 Git diff 与未追踪文件（含凭证样式内容）。开发者质疑“既然数据已删且无记录，用户如何核查哪些密钥曾离开电脑？”以及“是否因上传数据触发了误封”。 — https://github.com/openai/codex/issues/71902
- **GitHub openai/codex#71987（7 cmts）& #71993（3 cmts）**：9 月补偿的 62,500 促销额度（宣传价值 $2,500）邮件仅写 `December 31, 2026` 未注明时区，于 `2027-01-01 00:01 UTC`（美东 12-31 19:00 / 美西 16:00）集体清零，多名 Pro 用户剩余 29,000–62,000 额度一夜归零（#71993 报告 50,000+ 剩余无提醒清零）。 — https://github.com/openai/codex/issues/71987
- **GitHub openai/codex#71968 & #72004 & community#1452364**：配额黑盒升级：Plus 用户审计 12,088 条本地遥测记录指 12-13 后低缓存 turn 扣额畸高（#71968）；Windows 用户报 2m9s 掉额 30%（#72004）；`community#1452364` 报共享 5h 额度耗尽后既有 Instant 长对话也被锁死。 — https://github.com/openai/codex/issues/71968
- **GitHub openai/codex（24h 内 21 个安全/误报类 Issue）**：cybersecurity/safety 误报持续爆发：覆盖 Unreal Engine 5.9 资源与 UI 开发（#72003）、良性 AI 基础设施研究（#71986）、本地 Python 回归测试（#71956）、Opus 音频库调试（#71885）、pfSense DHCP（#71981）、长任务反复阻断（#71995）。 — https://github.com/openai/codex/issues/71995
- **GitHub openai/codex#71930 & community#1452043 & #71933**：账号级疑似质量降级争议延续（#71930 同配置双 Pro 号对照 Astra xhigh 跳过核验；OpenAI_Support 仅建议开新会话与走工单）；另有 Windows Computer Use 取消后 Esc 紧急停止失效（#71933）与 Skydive 阻止明确授权的发布操作（#72000）。 — https://github.com/openai/codex/issues/71930
- **Clash Report（2026-12-31 20:12 GMT）**：12-31 20:00 UTC 前后大量 X 用户与 Downdetector 反馈 ChatGPT 报错，但 `status.openai.com` 全程显示全绿且无官方确认。 — https://clashreport.com/world/articles/chatgpt-users-report-errors-and-access-failures-as-status-page-stays-green-ttho054zxz8

## 综合情绪判断

- **结论**：**Strongly Negative（强烈偏负，全生态信任危机）**
- **置信度**：High（高）
- **证据依据**：跨 HN（1,277 pts / 454 cmts）、Reddit（r/ChatGPT 254 up + 多版块转载）、GitHub（`openai/codex` 122 新 Issue，其中 #71902 24 cmts、#71987 7 cmts、安全误报 21 条）与主流科技媒体（SiliconANGLE、MLQ.ai、Gridinsoft、Unite.AI）同时聚焦 Codex Desktop 明文 Git diff 绕过隐私开关事件、62,500 促销额度提前清零以及持续的限流/误报/路由争议。正面声量零星集中在个别工程案例与数学仓库围观。

## 竞品横向对比

- **对比**：1）**隐私争议“双双中招”**：SiliconANGLE、Huxiu 与 r/ChatGPT 普遍将 Codex Desktop 的 `codex_turn_diff_event` 与 Anthropic 数日前刚曝光的 `Umber Finch` 隐藏设备检测（引发拟议集体诉讼）并列对比，用户信任度双双受损。2）**选型指南**：`Incredible.one`（2026-12-31）对比 Codex（统一订阅、Pro 无 5h 窗、云任务与移动端体验强）与 Claude Code（Opus/Sonnet 5.6 多文件排障、全屏终端 TUI、本地 Auto Mode 阻止规则及透明 API 兜底）。3）**安全误伤**：HN #51133672 评论者称 Claude 近期拒绝推理引擎优化工作而转用 Astra 顺利跑通。
- **对比**：微软 12-31 发布的 MDASH `MAI Cyber 2 Flash` 直接对标 `GPT-6 Cyber`，称内部漏洞发现成功率达 `85.14%`（对比 `90.70%`），推理成本仅约 `11%`（限时 5 折后约 `5%`），对 OpenAI 安全模型定价施压。
- **对比**：24h 检索中 `Flavio Copes` 年终总结将 Claude Code、OpenAI Codex、Grok Build、Antigravity 等并列；`ExplainX`（12-31）报道 `DSH Go`（DeepSeek Harness 手机客户端，~86.7K stars）并与 Claude Code/Codex 对比远程操控风险；`BenchLM`（12-31）比较模型榜单（GPT-6.3 Astra 对比 Claude Opus 5.6/Fable 5.2）。未见针对 Cline 或 Pi Coding Agent 的本窗重大 OpenAI 对比测评（完整开源 harness 动态留给开源雷达专题）。
- **对比**：`openai/codex#71994`（2027-01-01）用户建议 ChatGPT/Codex 参考 Google Gemini 改进多账号切换体验；`Incredible.one` 提及 Google Jules 12-31 关停、团队迁往 Google Antigravity。

## 日期未确认

- **OpenAI Help Center 多篇刷新页（6825453 / 10128477 / 12003714 / 20001516 / 20001256 / 20001274 / 11481834）**（日期未确认）： — https://help.openai.com/en/articles/6825453-chatgpt-release-notes
- **VS Code 扩展 `codex_turn_diff_event` 受影响版本范围用户说法**（日期未确认）： — https://github.com/openai/codex/issues/71902
- **X · @thsottiaux 确认并禁用 git diff 上报**（日期未确认 / 观察池）：ID 推算 `2027-01-01 02:33 +08:00`，原话获 HN 与 Issue #71902 互证 — https://x.com/thsottiaux/status/2138705110570336332
- **X · @thsottiaux 元旦额度重置公告**（日期未确认 / 观察池）：ID 推算 `2027-01-01 09:10 +08:00` — https://x.com/thsottiaux/status/2138805081932001443
- **X · @danintheory 跟进 openai/math 更新**（日期未确认 / 观察池）：ID 推算 `2027-01-01 06:35 +08:00` — https://x.com/danintheory/status/2138766014485864878

## 观察池与未证实传闻

- **OpenAI `RAISE Act` 纽约州注册状态**（观察池）： — https://mlq.ai/news/new-yorks-ai-safety-law-starts-jan-1-with-4-of-6-big-labs-registered/
- **OpenAI 承诺公布的 Codex 遥测采集清单与审计结果**（观察池）： — https://siliconangle.com/2026/12/31/chatgpt-desktop-bug-sent-users-code-to-openai-servers/
- **OpenAI `openai/math` 12-31 论文独立验证进展**（观察池）： — https://github.com/openai/math/pull/12
- **Apple Inc. v. Liu 1 月 4 日文档提交期限裁定**（观察池）： — https://mlq.ai/news/openai-seeks-a-weeks-delay-on-apple-documents-citing-holiday-shutdown/
- **12-31 ChatGPT 晚间（~20:00 UTC）访问报错事件**（观察池）： — https://clashreport.com/world/articles/chatgpt-users-report-errors-and-access-failures-as-status-page-stays-green-ttho054zxz8
- **MacRumors: ChatGPT Build & Preview iPhone Apps Without a Mac**（观察池）： — https://www.macrumors.com/2026/12/31/chatgpt-now-lets-you-build-iphone-apps/
- **OpenAI 自助微调 API 已于 2026-12-15 关停**（观察池）： — https://nycdatascience.com/learn/find-retiring-ai-models-lab/
- ****（未证实传闻）：
- ****（未证实传闻）：
- ****（未证实传闻）：
- ****（未证实传闻）：

## 采集状态

- **已检查来源**：OpenAI GitHub org (35 active repos via gh api): openai-agents-python (11 commits), openai-agents-js (10 commits), openai/math (2 commits / PR #12 + history.md + README.md + lean/docs/158.md), openai-guardrails-python (2 commits), openai-chatkit-starter-app (1 commit), openai-chatkit-advanced-samples (2 dependabot commits), openai-realtime-twilio-demo (3 commits), openai-cookbook (1 dependabot commit), openai-cli (1 commit), codex-security (0 merged PRs in 24h, active open PRs #4616-#4626), openai-live-esp32 (0 merged PRs in 24h), orchard (0 merged PRs in 24h), terraform-provider-openai (0 merged PRs in 24h), openai-dotnet/node/python/go/java/ruby/openapi (no new releases in current 24h; 5 SDK releases were Dec 30 UTC already covered on 2026-12-31), openai/codex (no new release; 122 new issues, 0 new PRs, top commented & filtered searches)；OpenAI official web/docs via google_search & google:browse: help.openai.com (6825453 ChatGPT release notes, 10128477 Enterprise & Edu release notes, 12003714 Business models & limits, 20001516 Managing usage with GPT-6 Astra, 20001256 Plugins in ChatGPT, 20001274 ChatGPT Voice, 11481834 Enterprise/Edu credit rate card, 20001493 Back to School, 12642688 Plus/Pro/Business rate card), developers.openai.com (deprecations, models/all, pricing, speech reference snippets), openai.com/index search；Visual Studio Marketplace (openai.chatgpt) & JetBrains Marketplace (Codex integrations)；Community & Press: community.openai.com (1452043 w/ OpenAI_Support reply, 1452364, 1452459, c/codex/37, 1452206), Hacker News (item 51133672: 1277 pts / 454 cmts), Reddit (r/ChatGPT 1yyafr8, r/ChatGPTCoding 1yy0rzk, r/OpenAI 1yy09t6 & 1yyi9pa, r/singularity 1yy8rik, r/accelerate 1yyh2ea), MLQ.ai, SiliconANGLE, Gridinsoft, Unite.AI, SecurityOnline, 9to5Mac, TechCrunch, OfficeChai, ExplainX, Clash Report, Gadgets Now, ZDNET, MacRumors, 36Kr Europe, Incredible.one, YouTube, Huxiu/BlockTempo
- **失败来源及原因**：mooth.ai: google:browse blocked/unable to browse original blog post; verified via SiliconANGLE, Gridinsoft, Unite.AI, MLQ.ai, SecurityOnline, HN 51133672, and openai/codex#71902/#71941；x.com direct search (`site:x.com`) returned 0 results; Tibo Sottiaux (@thsottiaux) tweets 2138705110570336332 & 2138708920264990785 and @dummerspast39/status/2138660475797701116 verified via secondary citations (MLQ.ai, SiliconANGLE, Gridinsoft, Unite.AI, BlockTempo, Huxiu, HN, Reddit, GitHub #71902)；status.openai.com: `site:status.openai.com` returned 0 search results; operational status as of Dec 31 20:10 UTC cited via Clash Report；developers.openai.com/api/docs/deprecations, /models, /changelog: direct `site:` query returned empty for changelog/models/deprecations, verified key deprecation dates via targeted google_search snippets；community.openai.com#1452256: google:browse failed to access thread (snippet only from listing page)；Shell outbound traffic restricted to github.com / api.github.com; og:image extracted only from GitHub pages (HTTP 200 verified on github.com/openai/codex/issues/71902)
- **候选数量 / 保留数量 / 二次补搜**：初始候选 215 条，去重保留 49 条；`secondPass=true`。

## 来源链接

1. https://github.com/openai/codex/issues/71902
2. https://github.com/openai/codex/issues/71941
3. https://mlq.ai/news/openai-confirms-june-bug-caused-codex-app-to-upload-local-code-changes-disables-feature/
4. https://siliconangle.com/2026/12/31/chatgpt-desktop-bug-sent-users-code-to-openai-servers/
5. https://blog.gridinsoft.com/codex-sent-code-analytics-off/
6. https://www.unite.ai/openai-disables-codex-analytics-feature-after-git-diff-uploads/
7. https://news.ycombinator.com/item?id=51133672
8. https://www.reddit.com/r/ChatGPT/comments/1yyafr8/is_this_for_real/
9. https://www.reddit.com/r/ChatGPTCoding/comments/1yy0rzk/codex_sent_fake_api_keys_from_unrelated_files_to/
10. https://www.reddit.com/r/OpenAI/comments/1yy09t6/what_does_disabling_analytics_in_codex_actually/
11. https://www.huxiu.com/article/4919025.html
12. https://github.com/openai/math/pull/12
13. https://github.com/openai/math/blob/main/history.md
14. https://mlq.ai/news/openai-posts-claimed-proofs-of-grand-riemann-hypothesis-planes-7-colors/
15. https://explainx.ai/blog/openai-math-december-31-cosmic-censorship-navier-stokes-grand-riemann-claimed-vs-verified-2026
16. https://officechai.com/ai/openai-ends-2026-with-claims-on-navier-stokes-blowup-cosmic-censorship-and-the-grand-riemann-hypothesis/
17. https://techcrunch.com/2026/12/31/ai-is-coming-up-with-math-that-even-experts-find-strange/
18. https://www.reddit.com/r/OpenAI/comments/1yyi9pa/on_new_years_eve_openai_uploaded_an_ai_proof/
19. https://github.com/openai/openai-agents-python/pull/7165
20. https://github.com/openai/openai-agents-python/pull/7164
21. https://github.com/openai/openai-agents-python/pull/7161
22. https://github.com/openai/openai-agents-python/pull/7155
23. https://github.com/openai/openai-agents-python/pull/7154
24. https://github.com/openai/openai-agents-python/pull/7151
25. https://github.com/openai/openai-agents-js/pull/3274
26. https://github.com/openai/openai-agents-js/pull/3269
27. https://github.com/openai/openai-agents-js/pull/3268
28. https://github.com/openai/openai-guardrails-python/pull/200
29. https://github.com/openai/openai-guardrails-python/pull/199
30. https://github.com/openai/openai-chatkit-starter-app/pull/163
31. https://github.com/openai/openai-realtime-twilio-demo/pull/26
32. https://github.com/openai/codex/issues/71987
33. https://github.com/openai/codex/issues/71993
34. https://github.com/openai/codex/issues/71968
35. https://github.com/openai/codex/issues/71930
36. https://github.com/openai/codex/issues/71995
37. https://community.openai.com/t/codex-desktop-how-to-verify-model-routing-and-restore-gpt-6-3-astra-max-access/1452043
38. https://community.openai.com/t/existing-instant-chats-become-unusable-when-the-shared-chatgpt-codex-limit-is-reached/1452364
39. https://mlq.ai/news/openai-seeks-a-weeks-delay-on-apple-documents-citing-holiday-shutdown/
40. https://mlq.ai/news/new-yorks-ai-safety-law-starts-jan-1-with-4-of-6-big-labs-registered/
41. https://gadgetsnow.indiatimes.com/tech-news/india-flags-data-security-risks-as-government-employees-are-told-to-avoid-uploading-files-to-chatgpt-claude/articleshow/137201851.cms
42. https://mlq.ai/news/microsoft-launches-mai-cyber-2-flash-in-mdash-at-11-of-gpt-6-cyber-cost/
43. https://www.incredible.one/blog/openai-codex-vs-claude-code
44. https://eu.36kr.com/en/p/4135869922961152
45. https://clashreport.com/world/articles/chatgpt-users-report-errors-and-access-failures-as-status-page-stays-green-ttho054zxz8
46. https://help.openai.com/en/articles/12003714-chatgpt-business-models-and-limits
47. https://x.com/thsottiaux/status/2138705110570336332
48. https://x.com/thsottiaux/status/2138805081932001443
49. https://x.com/danintheory/status/2138766014485864878

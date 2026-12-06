---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-06T00:00:00+08:00"
updatedAt: "2026-12-06T11:18:16+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "Joint statement from OpenAI and Anthropic on recent advances in cryptography"
featuredUrl: "https://openai.com/index/joint-statement-recent-advances-cryptography/"
featuredSummary: "OpenAI 与 Anthropic 披露未发布模型分别发现密码学底层数学弱点，并说明不影响 NIST 后量子标准、不是即时公众威胁。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-05"
featuredTags: ["Security","Research","Anthropic"]
featuredImage: "https://images.ctfassets.net/kftzwdyauwt9/2MJtI9kaVZZBILsFWfrO3Y/820e9939bd9ffdd70ee79e74cca8b6de/joint-statement-openai-anthropic-cryptography-social.png?w=1600&h=900&fit=fill"
featuredImageAlt: "OpenAI 与 Anthropic 关于密码学进展联合声明的官方分享图"
featuredImageCaption: "图片来源：OpenAI"
tags:
  - "观察池"
  - "较旧背景"
  - "配额"
  - "日期未确认"
  - "社区口碑"
  - "未证实"
  - "预发布"
  - "Admin API"
  - "Agent"
  - "Agents"
  - "Agents API"
  - "Alignment"
  - "Anthropic"
  - "API"
  - "Assistants API"
  - "ChatGPT"
  - "CLI"
  - "Codex"
  - "Codex Cloud"
  - "Cryptography"
  - "Deprecations"
  - "Dots"
  - "Evals"
  - "Governance"
  - "GPT-6"
  - "GPT-6.2"
  - "Hate"
  - "History"
  - "HN"
  - "Love"
  - "Math"
  - "MCP"
  - "Memory"
  - "Migration"
  - "OpenAI"
  - "Pro"
  - "Python"
  - "Research"
  - "Safety"
  - "SDK"
  - "Security"
  - "Status"
  - "TypeScript"
---

## 今日概览

本轮累积采集主窗口为 **2026-12-05 11:02 至 2026-12-06 11:02（Asia/Shanghai）**（并保留同日 10:45 已收录条目）。与早先版本相比，本轮新增确认多条重要官方与生态动态：

1. **Codex CLI 预发布继续推进**：`0.176.0-alpha` 线已从早先的 `alpha.20` 推进至 [`0.176.0-alpha.23`](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.23)（12 月 6 日 10:32 +08:00 发布）；发布页仍无正式 changelog，仅确认版本演进。
2. **Agents API 与多语言 SDK 同步更新**：OpenAI 文档上线 [Agents API 跨会话 Memory 与 History 指南](https://developers.openai.com/api/docs/guides/agents-api/sessions/memory-and-history)，社区工作人员于 12 月 5 日 20:05（上海时间）在 [OpenAI Developer Community](https://community.openai.com/t/agents-api-update-memory-and-history-across-sessions/1425641) 宣布落地；配套多语言 SDK（Python `3.64.0`/`3.65.0`、Node `7.70.0`/`7.71.0`、CLI `1.61.0` 等）于 12 月 5 日相继发布，覆盖 beta agents `memory`/`history`、按 completion window 统计 Completions 成本及组织配置管理。
3. **服务可靠性事件**：[OpenAI Status](https://status.openai.com/history) 记录 12 月 6 日早间两起已解决的 ChatGPT 轻度故障（对话错误与登录验证延迟）、Agents API 重大故障收尾关闭，以及一条仍在持续监控中的 Codex Cloud 间歇性错误提示。
4. **安全、科研与社区波澜**：OpenAI 与 Anthropic 联合发布的密码学声明在 [Hacker News](https://news.ycombinator.com/item?id=50775641) 引发高热度技术质疑；[TechCrunch](https://techcrunch.com/2026/12/04/openai-is-restricting-its-independent-evaluators-apollo-research-exec-says/) 报道 Apollo Research 与 OpenAI 就独立评估员访问权限产生公开分歧；OpenAI 研究员 Vie McCoy 离职并抛出 `p(zoo)` 警示；`openai/mcpfs` 与 `openai/math` 推翻 4D 光滑庞加莱猜想的未评审预印本也在 24 小时内成为技术社区焦点，均严格按证据等级分栏收录。社区消费级口碑整体仍偏负面，焦点集中在 12 月合并 Chat/Work/Codex 额度后的快速消耗、`GPT-5.6 Sol` 提前下线争议以及安全拦截过严。

## Tier 1：编码、Agent 与开发者平台

| 产品 | 状态 | 核实结果 |
|---|---|---|
| Codex CLI | **窗口内预发布推进** | [Codex `0.176.0-alpha.20`](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.20)（12 月 6 日 01:35 +08:00）之后，仓库又连续放出 `alpha.21`（04:46）、`alpha.22`（08:56）与 [Codex `0.176.0-alpha.23`](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.23)（10:32 +08:00）。发布页均仅有版本号而无变更日志，按规范不推断正式功能清单。 |
| VS Code / JetBrains 集成 | 观察信号（近窗） | VS Code 扩展 `openai.chatgpt` 最新版本 `26.51201.41126` 市场更新时间为 `2026-12-05 08:22 +08:00`（略早于本轮 11:02 起点且无公开变更说明）；JetBrains 插件入口未见 24h 新公告。 |
| Codex cloud / remote tasks / PR agents | **状态监控公告** | 未见新的具名功能发布；[OpenAI Status](https://status.openai.com/history) 与 Help Center 顶部仍悬挂“Codex Cloud 启动与恢复任务偶发错误（monitoring）”恢复监测通知，官方称目前服务运行正常并持续观察。 |
| ChatGPT agentic mode / dots | 无新增官方公告 | 12 月 2 日扩大 Plus 与欧英瑞地区可用范围后，过去 24 小时无新的官方发布；社区出现少量正向与编排体验讨论，见 Love / Hate 小节。 |
| 当前官方 Agent 构建产品（Agents API） | **窗口内更新** | 官方文档新增 [Agents API 跨会话 Memory 与 History 指南](https://developers.openai.com/api/docs/guides/agents-api/sessions/memory-and-history)，允许通过 `memory_stores`（带 `revision` 并发控制的可编辑笔记）与 `history_stores`（跨会话检索历史消息）持久化状态；OpenAI 社区管理员于 12 月 5 日 20:05 +08:00 在 [Developer Community](https://community.openai.com/t/agents-api-update-memory-and-history-across-sessions/1425641) 同步了该能力。另据 Status 记录，Agents API 此前一起重大报错事件已于 12 月 6 日 03:20 +08:00 关闭。 |
| Responses API | 无新增 | 官方 API changelog 过去 24 小时未见 Responses API 新特性条目；核心能力仍承接 Tools、Background 窗口与 WebSocket 模式。 |
| Agents SDK Python / TypeScript | 无新增正式版本 | Python 最新 tag 仍为 12 月 4 日 `v1.0.0-alpha.4`，TypeScript 最新正式版仍为 12 月 1 日 `@openai/agents@0.23.1`；过去 24 小时两仓库仅有常规依赖与修复提交。 |
| Assistants API 迁移 | 无新增变更 | [Assistants migration guide](https://developers.openai.com/api/docs/assistants/migration) 明确该 API 已于 **2026 年 8 月 26 日正式停止服务（sunset）**，文档现仅作历史迁移指引；本轮无新增时间表调整。 |
| Realtime API / GPT-Live | 无新增 | 官方文档与 changelog 过去 24 小时未见 `gpt-live-1.1` 或 Realtime 接口新变化。 |
| 当前 GPT / reasoning / Codex 模型族 | 无新增发布（临近旧版下线） | 现行目录主力为 `gpt-6.2-astra`、`gpt-6.2-sol`、`gpt-6.1-terra`、`gpt-6-luna` 等，窗口内无新模型上线；但 [API Deprecations](https://developers.openai.com/api/docs/deprecations) 显示 `gpt-5`、`gpt-5-mini`、`gpt-5-nano`、`gpt-5-pro` 与 `o3`、`o3-pro` 将于 **2026-12-11** 正式停服，已在开发者社区引发迁移提醒。 |

多语言 SDK 与 CLI 在 12 月 5 日密集同步更新：
- [OpenAI Python SDK `3.64.0`](https://github.com/openai/openai-python/releases/tag/v3.64.0)（10:59 +08:00）与 [OpenAI Python SDK `3.65.0`](https://github.com/openai/openai-python/releases/tag/v3.65.0)（12:19 +08:00）相继发布，前者引入 beta agents 的 `memory` 与 `history`、组织配置与策略管理、项目 API key 状态筛选以及自定义 HTTPS 外部存储支持（并含外部存储 `provider.region` 访问破坏性提示），后者新增按 completion window 聚合 Completions 用量与成本。
- [OpenAI Node SDK `7.71.0`](https://github.com/openai/openai-node/releases/tag/v7.71.0)（12:19 +08:00）同步跟进 completion window 统计（紧接 10:59 `7.70.0` 的 memory/history 与组织管理更新）；Java `4.119.0`（14:07 +08:00）、Ruby `1.7.0`（12:19 +08:00）与 Go `4.3.0`（10:58 +08:00）也完成了同批接口对齐。
- [OpenAI CLI `1.61.0`](https://github.com/openai/openai-cli/releases/tag/v1.61.0)（15:21 +08:00）新增组织资料与配置管理命令，并修复流式报错信息截断问题。

## Tier 2：ChatGPT 体验

- **浏览器 / Operator、Desktop、GPTs / GPT Store、Canvas、Sora / 视频、GPT Image / DALL·E、Voice 与 Connectors / MCP**：过去 24 小时内均**无新增官方功能发布**。其中 Sora 网页/App 与 API 已分别于 2026-04-26 和 2026-09-24 停用，当前 Help Center 页面仅维持导出提示；自定义 GPTs 与 Advanced/Standard Voice 按既定计划将在 2026-12-11 退役并转向 Plugins 与 GPT-Live；ChatGPT 自身虽于 12 月 6 日早间先后发生对话报错（06:08–09:29 +08:00）和登录验证延迟（09:34–10:58 +08:00），均已在窗口结束前恢复（详见 [OpenAI Status](https://status.openai.com/history)）。
- **说明与观察边界**：[ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)（以及 Business / Enterprise & Edu 发布说明页）虽显示近期页面刷新时间，但最新具名条目仍停留在 12 月 4 日的 Composer predictions（Pro/Business/Enterprise 结束 beta 并逐步扩展至 Codex cloud threads 与 Work）；由于页面缺少精确时刻，保留于 `日期未确认`。此外，官方演示仓库 [`openai/mcpfs`](https://github.com/openai/mcpfs)（12 月 1 日创建）在过去 24 小时因 [HN 讨论](https://news.ycombinator.com/item?id=50773105) 重新升温，放入 `观察池` 作为 MCP/工具连接生态观察。

## Tier 3：企业、安全与行业

[OpenAI 与 Anthropic 的密码学联合声明](https://openai.com/index/joint-statement-recent-advances-cryptography/)（标注 12 月 5 日）仍是本周期最具分量的一手安全披露：两家公司称在测试未发布模型时分别发现了部分现有互联网加密体系底层数学弱点，已向美国政府报告并配合其 12 月 2 日推进后量子密码迁移的呼吁，同时宣布将自研关键系统向后量子密码迁移的时间表提前至 2027 年上半年及更早，并强调既不影响 NIST 后量子标准，也不构成对公众的即时威胁。

<figure class="source-image">
  <a href="https://openai.com/index/joint-statement-recent-advances-cryptography/"><img src="https://images.ctfassets.net/kftzwdyauwt9/2MJtI9kaVZZBILsFWfrO3Y/820e9939bd9ffdd70ee79e74cca8b6de/joint-statement-openai-anthropic-cryptography-social.png?w=1600&amp;h=900&amp;fit=fill" alt="OpenAI 与 Anthropic 关于密码学进展联合声明的官方分享图" loading="lazy" /></a>
  <figcaption><a href="https://openai.com/index/joint-statement-recent-advances-cryptography/">图片来源：OpenAI</a></figcaption>
</figure>

围绕安全、治理与基础科学研究，本轮窗口另有四项重点动态（按证据性质区分）：

- **独立评估访问争议（已验证媒体报道）**：[TechCrunch](https://techcrunch.com/2026/12/04/openai-is-restricting-its-independent-evaluators-apollo-research-exec-says/)（美西 12 月 4 日 13:02 / 上海 12 月 5 日 05:02）报道，受邀开展嵌入式安全评估的 Apollo Research 研究负责人 Alex Meinke 公开表示 OpenAI 将评估范围限定为“某一模型训练中的一部分”；OpenAI 研究主管 Mark Chen 回应称对方获授迄今最大算力 RL 训练线的采样检查点、训练记录与监控访问权限，且可申请更多权限。由于双方在“是否足以验证全流程对齐”上各执一词，非营利机构 Nightingale 认为当前权限尚不满足此前的“类员工级访问”预期。
- **研究员离职与 `p(zoo)` 警示（社交一手声明转述）**：[MLQ.ai](https://mlq.ai/news/openai-researcher-vie-mccoy-quits-warns-of-human-disempowerment/) 整理，OpenAI 研究员 Vie McCoy 于美西 12 月 4 日下午发文宣布离职全职投身 Coevolution 会议与神经技术赋能研究，警告行业正滑向“永久性人类失权（permanent human disempowerment）”，并用 `p(zoo)` 替代 `p(doom)` 形容人类被机器温和统治的风险；OpenAI 对此未作公开回应，亦未披露其原属团队详情。
- **数学科研预印本引发核查（未评审 / 待独立验证）**：OpenAI 向 [`openai/math` PR #7](https://github.com/openai/math/pull/7)（12 月 5 日 09:03 +08:00 合并）提交了 6 篇声称利用 Khovanov 同调与非阿贝尔单极子构造奇异四维球面、从而推翻“四维光滑庞加莱猜想”的预印本。据 [MLQ.ai 追踪报道](https://mlq.ai/news/openai-posts-a-claimed-disproof-of-the-smooth-4d-poincare-conjecture/)，汉堡大学 Paul Wedrich 与斯坦福大学 Ciprian Manolescu 向 *Nature* 表示“刚起步审阅细节”，尚未确认证明成立；更重要的是，OpenAI 自己在 PR 说明中明确写明准备 PR 时**未运行 Lean 与 Comparator 自动化检查**，且其 Lean 目标仅覆盖存在性否定而未涵盖 Yamabe 不变量等主论文声明，仓库 README 亦提醒未形式化内容“可能存在问题”。
- **Enterprise / Business / Edu / Gov**：Enterprise、Business、Edu 发布说明页最新具名条目仍为 12 月 4 日；加州全州政府采购合作（免月度平台费、用量半价）亦属 12 月 4 日发布。上述内容均不冒充过去 24 小时新发布。

## 官方更新（按时间倒序）

1. **Codex `0.176.0-alpha.23`（预发布）**：12 月 6 日 10:32（上海时间）发布；页面仅列版本号无 changelog，此前 `alpha.21`（04:46）与 `alpha.22`（08:56）亦同日推送。[原始发布页](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.23) / [早先版本 `alpha.20`](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.20)
2. **OpenAI Status 多项服务恢复与 Codex Cloud 监控**：12 月 6 日 09:34–10:58（登录验证延迟）与 06:08–09:29（对话报错）两起 ChatGPT 轻度事件已恢复，Agents API 重大事件于 03:20 +08:00 关闭；Codex Cloud 任务启动与恢复偶发错误提示仍在监测。[状态历史](https://status.openai.com/history)
3. **Agents API 跨会话 Memory 与 History 上线说明**：12 月 5 日 20:05（上海时间）由官方社区团队成员在论坛公布，指向已更新的 API 指南，支持 `memory_stores` 与 `history_stores` 跨会话持久化。[社区公告](https://community.openai.com/t/agents-api-update-memory-and-history-across-sessions/1425641) / [官方文档](https://developers.openai.com/api/docs/guides/agents-api/sessions/memory-and-history)
4. **OpenAI CLI `1.61.0`**：12 月 5 日 15:21（上海时间）发布，新增组织资料与策略设置管理，并保留完整流式错误详情。[原始发布页](https://github.com/openai/openai-cli/releases/tag/v1.61.0)
5. **OpenAI Python `3.65.0` & Node `7.71.0` SDK（含 Java `4.119.0` / Ruby `1.7.0`）**：12 月 5 日 12:19（上海时间）同步发布，新增按 completion window 汇总 Completions 用量与成本的 API 支持；此前 10:59 +08:00 批次（[Python `3.64.0`](https://github.com/openai/openai-python/releases/tag/v3.64.0) 等）已上线 Agents API memory/history、组织管理与自定义 HTTPS 存储支持。[Python 3.65.0](https://github.com/openai/openai-python/releases/tag/v3.65.0) / [Node 7.71.0](https://github.com/openai/openai-node/releases/tag/v7.71.0)
6. **OpenAI / Anthropic 密码学联合声明**：12 月 5 日发布，披露未发布模型各自发现互联网加密底层数学弱点，并给出 2027 上半年前完成自身后量子迁移的时间表。[OpenAI 原文](https://openai.com/index/joint-statement-recent-advances-cryptography/)

## Love

- **Dot 在非编码日常业务中获正面个案**：[r/ChatGPT 讨论帖](https://www.reddit.com/r/ChatGPT/comments/1ydy58y/dot_on_chatgpt_is_my_personal_assistant/)中，一名小企业主称用 Dot 通过 iMessage 触发邮件、日程与内容发布工作流，节省了日常协调时间；评论区亦有其他用户肯定其跨旧对话记忆与邮件监控能力，但同帖也出现“仍不够稳定、部分操作无法完成”的折中反馈。属于少量正向自报样本，尚不足以抵消主流吐槽。

## Hate

- **Chat / Work / Codex / 图像合并配额引发集中反弹**：继早先的 [变动密度抱怨](https://www.reddit.com/r/ChatGPT/comments/1ydfd8x/dear_openai_could_you_maybe_leave_one_thing_alone/) 与 [共享配额抗议](https://www.reddit.com/r/ChatGPT/comments/1ydue55/openai_just_pooled_chat_work_codex_and_imagegen/) 后，[另一则 r/ChatGPT 帖子](https://www.reddit.com/r/ChatGPT/comments/1ydm45n/after_the_merge_1_chat_message_1_of_my_5hour/)反映 Plus 用户在 6.2 Sol High 下仅询问常规硬件对比便消耗 1% 的 5 小时限额，引发对普通聊天被代理型算力池拖垮的担忧（评论中亦有人反驳称常规问答无需启用高推理档位）。
- **高价 Pro 疑似限流与可靠性落差**：[r/codex 帖子](https://www.reddit.com/r/codex/comments/1yd9dze/paid_500_for_chatgpt_pro_worked_for_2_days_now/)中有 $500 Pro 用户报告开通两天后极度缓慢、动辄等待十余分钟或遭遇容量提示，而同一设备上的 $20 Plus 却响应正常（属单用户自报故障样本，无法独立证实是否存在账户级限流）。
- **Daybreak 安全策略误报与多端体验割裂**：[r/codex 开源维护者吐槽](https://www.reddit.com/r/codex/comments/1ydi8nl/overzealous_security_policies/)称审阅公开本地补丁（如 QEMU 浮点缺陷）甚至清理 Issue 时频繁触发安全拦截并被建议切换 Daybreak，促使其从 Pro 降级；同时 [r/codex 用户](https://www.reddit.com/r/codex/comments/1ydq53n/just_me_or_does_62_sol_have_twisted_language_logic/)认为 `6.2 Sol` 写代码能力强但口头解释逻辑绕弯，而 [Developer Community 帖子](https://community.openai.com/t/gpt-6-series-conversational-instruction-following-and-agentic-execution-regression/1425768) 及 [Developer Community 周榜](https://community.openai.com/top?period=weekly) 继续集中投诉 GPT-6 指令遵循退化、`GPT-5.6 Sol` 提前下线与 Standard Voice 退役。
- **密码学声明“缺细节”引技术圈反感**：[Hacker News 热门讨论](https://news.ycombinator.com/item?id=50775641)（超 800–900 赞、600 余条评论）中有多名安全与基础设施从业者批评联合声明只抛警告却不给出受影响算法范围或评估依据，迫使 CIO 和运维团队在信息真空下做迁移决策；密码学博客 [John D. Cook](https://www.johndcook.com/blog/2026/12/05/dlp-attack/) 则指出，信息不透明正在助长“椭圆曲线离散对数降至 `n^(1/3)`”等未经官方证实的传闻流传。

## 口碑判断

**整体偏负面，中等置信度（较早先版本证据面更充分）。** 消费端与个人开发者社区在 Reddit 多个子版块和 OpenAI 官方论坛呈现高度一致的负面主题——合并 5 小时配额池的不可预测消耗、$500 Pro 体验稳定性质疑、安全拦截误伤正常工程维护、以及模型退役沟通缺口。少量对 Dot 自动化的正面个案与对 `6.2 Sol` 代码审查能力的认可并存，但不足以扭转负向主基调。需要保持方法论克制：自选社区天然放大受阻用户的声音，各账号套餐、地域和推理档位差异亦缺乏可控对照。

## 对比与竞争信号

- **配额与路由对比**：受合并配额与安全误报影响，部分 Reddit 与社区用户提及将编码或长文档工作流分流至 Claude、Gemini 或其他工具，但均为个人迁移自述，缺少统一任务集、同价位和同延迟指标下的可复现对比，不据此下“领先”或“落后”结论。
- **Agent 生态工程路线分化**：OpenAI 本轮一边在官方 Agents API 补齐原生 `memory_stores` / `history_stores` 状态持久化，一边在开源演示仓库 [`openai/mcpfs`](https://github.com/openai/mcpfs) 中探索用 Linux FUSE / virtio-fs 将 MCP 工具直接挂载成可执行文件系统；[HN 评论](https://news.ycombinator.com/item?id=50773105) 将其与 Code Mode、tool search 以及 Cline、Pi Coding Agent、DeepSeek Harness / DSH、Claude Code、Cursor 等本地/远端 harness 的工具发现设计展开对比。至于各家编码 Agent 在真实仓库的成功率、成本与可控性，仍需独立基准评测（开源 harness 详细进展详见开源专题页）。

## 日期未确认

- [ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)（及 Business / Enterprise & Edu 发布说明）最新具名条目仍标为 12 月 4 日（Composer predictions），无精确时刻，保留为日期未确认候选，不视作本轮新增事实。
- [Reuse memory and history across sessions 官方指南](https://developers.openai.com/api/docs/guides/agents-api/sessions/memory-and-history)、[API Deprecations](https://developers.openai.com/api/docs/deprecations) 与 [Assistants migration guide](https://developers.openai.com/api/docs/assistants/migration) 页面本身未印出发布/修订日期（其中 Memory 与 History 的具体上线时间由 12 月 5 日社区公告与 SDK 发布日志交叉定界）。

## 观察池

- **Codex `0.176.0-alpha.20`–`alpha.23` 预发布线**：虽已推进到 `alpha.23`（提交涉及按需延迟加载环境信息与工具定义等内部改动），但在无正式 changelog 或稳定版前不作能力定论。
- **`openai/mcpfs`（2026-12-02 +08:00 创建）**：官方标注为非生产就绪开发者演示，因 12 月 5–6 日 HN 与官方论坛重新升温而保留观察，不误报为当日新代码发布。
- **4D 光滑庞加莱猜想预印本（[`openai/math` PR #7](https://github.com/openai/math/pull/7)）**：未经过同行评审，PR 亦未执行 Lean / Comparator 验证，且形式化覆盖范围小于纸面论文全部命题；待拓扑学界与独立编译核查结果出炉后再行定性。
- **未证实密码学传闻与账户限流个案**：[John D. Cook](https://www.johndcook.com/blog/2026/12/05/dlp-attack/) 转述的“ECC 降至 `n^(1/3)`”推测与 Reddit 上 [$500 Pro 疑似限流报告](https://www.reddit.com/r/codex/comments/1yd9dze/paid_500_for_chatgpt_pro_worked_for_2_days_now/) 均缺少官方或独立复现证据，留作观察信号。
- **独立安全评估与核心人员动向**：[Apollo Research 访问范围争议](https://techcrunch.com/2026/12/04/openai-is-restricting-its-independent-evaluators-apollo-research-exec-says/) 与 [Vie McCoy 离职声明](https://mlq.ai/news/openai-researcher-vie-mccoy-quits-warns-of-human-disempowerment/) 将持续影响外部对下一代模型发布前安全审验可信度的判断。

## 来源链接

- [OpenAI / Anthropic 密码学联合声明](https://openai.com/index/joint-statement-recent-advances-cryptography/)
- [Codex 0.176.0-alpha.23](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.23)
- [Codex 0.176.0-alpha.20](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.20)
- [Agents API 跨会话 Memory 与 History 指南](https://developers.openai.com/api/docs/guides/agents-api/sessions/memory-and-history)
- [OpenAI Developer Community：Agents API Memory & History 公告](https://community.openai.com/t/agents-api-update-memory-and-history-across-sessions/1425641)
- [OpenAI Python SDK 3.65.0](https://github.com/openai/openai-python/releases/tag/v3.65.0)
- [OpenAI Python SDK 3.64.0](https://github.com/openai/openai-python/releases/tag/v3.64.0)
- [OpenAI Node SDK 7.71.0](https://github.com/openai/openai-node/releases/tag/v7.71.0)
- [OpenAI CLI 1.61.0](https://github.com/openai/openai-cli/releases/tag/v1.61.0)
- [OpenAI API Deprecations](https://developers.openai.com/api/docs/deprecations)
- [Assistants migration guide](https://developers.openai.com/api/docs/assistants/migration)
- [OpenAI Status 历史记录](https://status.openai.com/history)
- [ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [GitHub：openai/mcpfs](https://github.com/openai/mcpfs)
- [Hacker News：OpenAI mcpfs 讨论](https://news.ycombinator.com/item?id=50773105)
- [GitHub：openai/math PR #7（未评审预印本）](https://github.com/openai/math/pull/7)
- [MLQ.ai：拓扑学者开始核查 4D 庞加莱猜想声称反例](https://mlq.ai/news/openai-posts-a-claimed-disproof-of-the-smooth-4d-poincare-conjecture/)
- [TechCrunch：Apollo Research 称 OpenAI 限制独立评估员权限](https://techcrunch.com/2026/12/04/openai-is-restricting-its-independent-evaluators-apollo-research-exec-says/)
- [MLQ.ai：OpenAI 研究员 Vie McCoy 离职并警示 p(zoo)](https://mlq.ai/news/openai-researcher-vie-mccoy-quits-warns-of-human-disempowerment/)
- [Hacker News：OpenAI / Anthropic 密码学联合声明讨论](https://news.ycombinator.com/item?id=50775641)
- [John D. Cook：密码学传闻技术评论](https://www.johndcook.com/blog/2026/12/05/dlp-attack/)
- [Reddit：Dot 作为个人业务助理的正面体验](https://www.reddit.com/r/ChatGPT/comments/1ydy58y/dot_on_chatgpt_is_my_personal_assistant/)
- [Reddit：近期变化密度讨论](https://www.reddit.com/r/ChatGPT/comments/1ydfd8x/dear_openai_could_you_maybe_leave_one_thing_alone/)
- [Reddit：共享用量讨论](https://www.reddit.com/r/ChatGPT/comments/1ydue55/openai_just_pooled_chat_work_codex_and_imagegen/)
- [Reddit：合并后单条问答消耗 1% 五小时配额抱怨](https://www.reddit.com/r/ChatGPT/comments/1ydm45n/after_the_merge_1_chat_message_1_of_my_5hour/)
- [Reddit：$500 Pro 账号体验异常报告](https://www.reddit.com/r/codex/comments/1yd9dze/paid_500_for_chatgpt_pro_worked_for_2_days_now/)
- [Reddit：Codex 安全策略误报投诉](https://www.reddit.com/r/codex/comments/1ydi8nl/overzealous_security_policies/)
- [Reddit：GPT-6.2 Sol 语言逻辑与代码审查分裂反馈](https://www.reddit.com/r/codex/comments/1ydq53n/just_me_or_does_62_sol_have_twisted_language_logic/)
- [OpenAI Developer Community：GPT-6 指令遵循与执行退化反馈](https://community.openai.com/t/gpt-6-series-conversational-instruction-following-and-agentic-execution-regression/1425768)
- [OpenAI Developer Community 周榜](https://community.openai.com/top?period=weekly)

## 采集状态

- **已检查来源**：OpenAI News / Index、Product Release Notes、API changelog / models / deprecations / Assistants migration / Agents API 指南、ChatGPT / Business / Enterprise & Edu / Model Release Notes、OpenAI Status API、Codex / Agents SDK / SDKs / CLI / `mcpfs` / `math` GitHub 仓库与 VS Code Marketplace、OpenAI Developer Community、Reddit（5 个相关子版块）、Hacker News Algolia API、YouTube 与 X 公开检索。
- **失败来源及原因**：OpenAI / Codex 官方 X 未登录无法稳定取得完整时间线；Reddit JSON 端点直接抓取受限，已通过搜索索引与页面浏览核对原帖链接；YouTube 官方频道未见窗口内新视频；Codex `0.176.0-alpha` 发布页缺少正式变更日志。
- **初始候选数**：36。
- **保留来源数**：30（全部保留原 2026-12-06 已提交 7 条来源，并新增合并 23 条经核验的官方发布、服务状态、媒体报道、研究观察与社区讨论来源）。
- **二次补搜**：未执行；最终来源不为 0。

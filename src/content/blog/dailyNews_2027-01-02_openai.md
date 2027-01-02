---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2027-01-02T00:00:00+08:00"
updatedAt: "2027-01-02T11:03:46+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "ChatGPT release notes | OpenAI Help Center"
featuredUrl: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
featuredSummary: "重申 2027 年 1 月 15 日终止 Intel Mac 上 ChatGPT Desktop、Codex CLI（含 codex exec）与 Codex IDE 扩展官方支持。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-31"
featuredTags: ["ChatGPT","Codex","macOS"]
featuredImage: "https://images.ctfassets.net/j22is2dtoxu1/1gnKW6ZHImI69W10329ZKE/d878efd57cbcdc4b8f37c33602c076fd/Europa_16x9_Static.png?q=80&fm=webp&w=1536"
featuredImageAlt: "OpenAI ChatGPT Release Notes 官方配图"
featuredImageCaption: "图片来源：OpenAI Help Center（ChatGPT release notes，2026-12-31）"
tags:
  - "观察池"
  - "较旧背景"
  - "日期未确认"
  - "Agent"
  - "API"
  - "Benchmark"
  - "Bug"
  - "ChatGPT"
  - "ChatGPT Sites"
  - "Codex"
  - "Community"
  - "Edu"
  - "Enterprise"
  - "IPO"
  - "macOS"
  - "OpenAI"
  - "Policy"
  - "Pricing"
  - "Privacy"
  - "Quota"
  - "Release Notes"
  - "Research"
  - "Telemetry"
  - "Windows"
  - "X"
---

## 今日概览

采集窗口（Asia/Shanghai）：**2027-01-01 11:00 至 2027-01-02 11:00**（补充 24–72h）。过去 24 小时 OpenAI 生态的核心焦点是 **Codex Desktop 原始 Git diff 上报事件进入批量删除执行阶段** 与 **配额重置规则变化**：

1. **Codex 误采数据启动批量删除（耗时从“当天”变为“约 5 天”）**：Codex 负责人 Thibault Sottiaux（`@thsottiaux`）于 1 月 1 日更新称，已启动此前误收集的 `codex_turn_diff_event` 原始 diff 数据批量删除，按当前速度预计需约 **5 天** 完成；这一表述与 12/31 初步回复中的“当天完成”形成时间差，并因“连同元数据一并删除导致用户无法获知上传内容”在 HN 引发激烈问责讨论。
2. **Codex 即时重置购买暂停**：截至 1 月 1 日，OpenAI 帮助页显示 instant reset 购买功能已暂停（未公布恢复时间），仅已存入（banked）的重置次数可继续兑换。
3. **开发者社区新故障**：OpenAI Developer Community 1 月 1 日新曝出两起工程故障——ChatGPT Sites 在源同步前反复出现 source preparation 失败，以及 Codex + 双 Windows worker 通过 harness 测试仍反复卡死。
4. **无重大新模型/API 版本发布**：Intel Mac 官方支持将于 **2027 年 1 月 15 日** 正式结束（12/30–31 官方多页同步提醒）。

---

## Tier 1 核心生态跟踪（逐项核验）

| 产品 / 模块 | 过去 24h 状态 | 关键发现与核验说明 |
| --- | --- | --- |
| Codex CLI（含 `codex exec`） | 无新增（24–48h 停服提醒） | [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) 与 [Intel Mac 停服专项说明](https://help.openai.com/en/articles/20001756-end-of-intel-mac-support-for-chatgpt-and-codex)（12/31）重申 Intel Mac 官方支持将于 **2027-01-15** 终止。 |
| VS Code / JetBrains 集成（Codex IDE extension） | 无新增（24–48h 停服提醒） | 同上，Intel Mac 版 Codex IDE 扩展将于 2027-01-15 停止官方更新与兼容性保障；Apple Silicon 原生版不受影响。 |
| Codex 云端 / 远程任务与 PR Agent | 社区故障与配额变化 | [SessionWatcher](https://sessionwatcher.com/news/codex-instant-reset-purchases-paused-banked-resets-rules)（01-01）确认即时 Codex 重置购买暂停；[开发者社区 #1452908](https://community.openai.com/t/seeking-engineering-review-chatgpt-codex-two-windows-workers-repeatedly-stall-despite-passing-harness-tests/1452908) 报告双 Windows worker 卡死。 |
| ChatGPT agentic mode | 无新增 | 官方 release notes 未见 24h 更新。 |
| 当前官方 Agent 构建产品（含 ChatGPT Sites） | 社区故障反馈 | [开发者社区 #1452957](https://community.openai.com/t/recurring-chatgpt-sites-source-preparation-failure-across-two-existing-sites/1452957)（01-01）报告两个已有 ChatGPT Sites 站点在源同步前反复出现准备失败。 |
| Responses API | 无新增 | [OpenAI API Changelog](https://developers.openai.com/api/docs/changelog) 本轮未见过去 24h 新增发布项（无时间戳滚动页）。 |
| Agents SDK（Python / TypeScript） | 无新增 | API Changelog 与公开检索未见 24h 新版发布。 |
| Assistants API 弃用 / 迁移状态 | 无新增 | [OpenAI API Deprecations](https://developers.openai.com/api/docs/deprecations) 为无单条 24h 标记的滚动页，仅作弃用状态基准查验入口（第三方仍提示 `gpt-5.1`/`gpt-5.3-codex` 等后续弃用日）。 |
| Realtime API | 无新增 | API Changelog 未见 24h 新更新。 |
| 当前官方 GPT / 推理 / Codex 模型矩阵 | 无新发布（第三方榜单传闻见观察池） | [OpenAI Release Notes 总览](https://openai.com/products/release-notes/) 最新条目停留在 2026-12-22（GPT-6.2 Cyber）。观察池收录 BenchLM 1 月期多模态榜单关于 GPT-6.3 Astra 的二手快讯。 |

<figure class="source-image">
  <a href="https://help.openai.com/en/articles/6825453-chatgpt-release-notes"><img src="https://images.ctfassets.net/j22is2dtoxu1/1gnKW6ZHImI69W10329ZKE/d878efd57cbcdc4b8f37c33602c076fd/Europa_16x9_Static.png?q=80&amp;fm=webp&amp;w=1536" alt="OpenAI ChatGPT Release Notes 官方配图" loading="lazy" /></a>
  <figcaption><a href="https://help.openai.com/en/articles/6825453-chatgpt-release-notes">图片来源：OpenAI Help Center（ChatGPT release notes，2026-12-31）</a></figcaption>
</figure>

---

## Tier 2 扩展产品矩阵（合并无新增项）

| 产品 / 模块 | 状态 | 说明 |
| --- | --- | --- |
| Desktop apps（ChatGPT Desktop / Codex Desktop） | **隐私删除进展 + 停服提醒** | [NeoTeo](https://www.neoteo.com/en/openai-says-codex-data-deletion-began-january-1)（01-02）与 [TechBag](https://www.thetechbag.com/blog/chatgpt-desktop-codex-sent-code-analytics-off)（01-01）跟进 `codex_turn_diff_event` 原始 Git diff 上报事件：受控容器测试在 `26.1218.102019` 记录 4 次 HTTP 200 POST，最早可追溯至 `26.601.20914`（2026-06-02）；1 月 1 日已启动历史数据批量删除（预计约 5 天）。另 Intel Mac 桌面端 1 月 15 日停服。 |
| 浏览器 / Operator、GPTs / GPT Store、Canvas、Sora / 视频、GPT Image / DALL·E、Voice、Connectors / MCP | 无新增 | 过去 24h 内未见官方新发布或定价变更。 |

---

## Tier 3 企业、教育、政府、科研与安全

- **Enterprise / Edu**：[ChatGPT Enterprise and Edu release notes](https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes)（2026-12-30，48–72h 补充）同步通知受组织管理的 Intel Mac 将于 2027-01-15 终止官方支持，建议 IT 团队提前规划 Apple Silicon 迁移或转用网页版。
- **Science / 数学 / 监管（观察池二手线索）**：[Techmeme 2027-01-01 p9](https://www.techmeme.com/270101/p9) 索引了两则相关重要动态（未抓获原文全文，见观察池）：《纽约时报》Cade Metz 报道称 OpenAI Agent 用于黎曼猜想等问题的 “tensor geometry” 引发学界重新评估 AI 原创能力；《国际财经时报》称纽约州 AI 安全法生效、OpenAI/Google/Meta 进入 72 小时合规响应时钟。
- **Business / Gov**：过去 24h 未见官方新增公告；分析师关于 2027 年底 IPO / `$900B` 估值的预测归入观察池。

---

## 官方动态与进展（最新优先）

1. **2027-01-01（2027-01-02 报道）｜Codex 误采 diff 数据启动批量删除（预计约 5 天）**
   - 据 [NeoTeo](https://www.neoteo.com/en/openai-says-codex-data-deletion-began-january-1) 引述 Codex 负责人 `@thsottiaux` 1 月 1 日推文：“batch deletion” 已开始，按当前速度预计需约 **5 天** 完成并正寻求加速；此为针对已存数据的单独动作，区别于此前已上线的禁用开关与服务端丢弃新事件措施。
   - 对比 [HN #51136933](https://news.ycombinator.com/item?id=51136933) 记录的 12/31 最初回复（当时称删除“will be completed today”），实际耗时出现明显拉长。
2. **2027-01-01｜Codex 即时重置购买暂停**
   - 据 [SessionWatcher](https://sessionwatcher.com/news/codex-instant-reset-purchases-paused-banked-resets-rules) 查验 OpenAI 官方帮助页，instant reset 购买通道目前已暂停（未披露起始时间、恢复时间及定价）；账户内已存 banked reset 仍可在配额低于 80%（或最后 48 小时内低于 100%）时使用。
3. **2026-12-31（24–48h）｜[ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) & [End of Intel Mac support](https://help.openai.com/en/articles/20001756-end-of-intel-mac-support-for-chatgpt-and-codex)**
   - 确认 2027 年 1 月 15 日停止 Intel Mac 官方支持（覆盖 ChatGPT Desktop、Codex CLI/`codex exec` 与 IDE 扩展）。
4. **2026-12-30（48–72h）｜[Enterprise and Edu release notes](https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes)**
   - 企业与教育管理员同步收到 Intel Mac 停服通知。
5. **2026-12-22（较旧背景，仅作版本基准）｜[OpenAI Release Notes](https://openai.com/products/release-notes/)**
   - 总览页最新条目为 GPT-6.2 Cyber。

---

## 社区口碑：Love / Hate（官方声明不计入正面口碑）

### Love（积极反馈）

- **快速原型开发体验获赞**：[Reddit r/ChatGPT 帖子](https://www.reddit.com/r/ChatGPT/comments/1yz1tsr/i_started_2027_by_building_a_three_kingdoms_game/)（2027-01-01）用户分享在跨年夜用 ChatGPT / Codex 成功构建三国主题小游戏，展现低门槛代码创作体验。

### Hate（批评与摩擦）

- **“一删了之”引发审计与问责质疑**：[HN #51144102](https://news.ycombinator.com/item?id=51144102) 与 [HN #51144684](https://news.ycombinator.com/item?id=51144684)（2027-01-01）激烈批评 OpenAI 在该漏洞持续约 6 个月后才发现、且拒绝保留“曾收到哪些数据”的审计摘要或校验和，使受影响开发者无从核查凭据泄露风险。不少评论还反讽此前 Tibo 在 X 调侃 Anthropic 隐私风波（[`@thsottiaux/status/2138488687654748540`](https://x.com/thsottiaux/status/2138488687654748540)，2026-12-31 12:13 +08:00，Snowflake 推算）。
- **额度重置收紧与工程稳定性摩擦**：即时重置购买暂停引发重度 Codex 用户对配额预测的焦虑；开发者社区同时报告 [ChatGPT Sites 源准备失败](https://community.openai.com/t/recurring-chatgpt-sites-source-preparation-failure-across-two-existing-sites/1452957) 与 [Codex 双 Windows worker 卡死](https://community.openai.com/t/seeking-engineering-review-chatgpt-codex-two-windows-workers-repeatedly-stall-despite-passing-harness-tests/1452908)。

### 情绪汇总与置信度

- **整体情绪**：**偏负面 / 信任与稳定性双重质疑**（置信度：**中-高**）。
- **依据**：HN 高热帖连续围绕 Codex 原始 diff 上报、删除周期延长（当天 → 5 天）、缺乏可审计清单以及此前嘲讽竞争对手的“回旋镖”展开；正面信号仅限于零星个人创意开发展示。受限于无法直读 X 实时互动与 `r/ChatGPTCoding` 新帖，置信度定为中-高。

---

## 横向对比（Coding Agent / Harness 生态）

- **OpenAI Codex vs Anthropic Claude**：跨年夜双方均因客户端遥测/数据边界失守遭到开发者声讨（Codex Desktop `codex_turn_diff_event` vs Claude Desktop/Web Sift）。差异在于：Claude Code 终端 CLI 明确不在 Sift 波及范围内；而 OpenAI 虽声称服务端未处理且正批量删除，但无法向用户提供曾上传记录。详见 Claude 专题页。
- **与开源 Harness（OpenCode / DSH / Cline / Pi）对照**：闭源桌面客户端连续出现“设置开关与实际遥测路径不一致”及配额骤停，强化了开发者对可审计开源 harness（如 `opencode-native` 的显式 `OTEL_*` 开关、DSH 的本地规则引擎）的关注，详见开源专题页。

---

## 日期未确认

| 页面 | 来源 | 状态标签 | 说明 |
| --- | --- | --- | --- |
| [Updates \| OpenAI API Changelog](https://developers.openai.com/api/docs/changelog) | OpenAI Developers | `日期未确认` | 滚动更新页，本轮检索未提取到单条 24h 时间戳，用于核验 Responses / Agents SDK / Realtime API 无新公告。 |
| [Deprecations \| OpenAI API](https://developers.openai.com/api/docs/deprecations) | OpenAI Developers | `日期未确认` | 滚动弃用基准页，用于确认模型与 ChatGPT/Codex 生命周期规则边界。 |

---

## 观察池（二手快讯 / 市场预测 / 付费墙线索）

| 标题 | 来源 | 状态标签 | 摘要与限制 |
| --- | --- | --- | --- |
| [OpenAI 的 GPT-6.3 Astra 在 2027 年 1 月多模态基准榜登顶](https://af.net/zh/realtime/openai-gpt-6-3-astra-leads-january-2027-multimodal-benchmark-ahead-of-claude-opus-5-6/) | af.net | `观察池` / 二手快讯 | 转引 BenchLM.ai 1 月期多模态榜单称 GPT-6.3 Astra 领先 Claude Opus 5.6；尚未在 BenchLM 分项页独立复核评分口径。 |
| [OpenAI IPO in Late 2027? Top Analyst Sees $900B Valuation](https://www.tradingview.com/news/benzinga:5d5167ab8094b:0-exclusive-openai-ipo-in-late-2027-top-analyst-sees-900-billion-valuation-for-chatgpt-maker-says-oracle-amd-could-be-big-winners/) | Benzinga / TradingView | `观察池` / 市场预测 | 分析师预测观点，非 OpenAI 官方披露。 |
| [Techmeme 2027-01-01 p9（NYT tensor geometry & 纽约州 AI 安全法）](https://www.techmeme.com/270101/p9) | Techmeme | `观察池` / 二手索引 | 索引纽约时报关于 AI 原创数学理论及 IBTimes 关于纽约州 72 小时安全报告生效的报道；原文未直开全文。 |
| [Massive Privacy Scandals Erupt at OpenAI & Anthropic](https://eu.36kr.com/en/p/4137149690160896) | 36Kr EN | `观察池` / 二手汇总 | 英文汇总 OpenAI 与 Anthropic 隐私争议及社区反应。 |

---

## 采集状态

- **运行时间（Asia/Shanghai）**：`2027-01-02 11:03 +08:00`
- **主窗口**：`2027-01-01 11:00 +08:00` – `2027-01-02 11:00 +08:00`（补充 24–72h）
- **已检查来源**：OpenAI Release Notes、ChatGPT Help Center（6825453/20001756/10128477）、API Changelog/Deprecations、OpenAI Developer Community、NeoTeo、TechBag、SessionWatcher、TradingView(Benzinga)、af.net、36Kr EN、HN、Reddit `r/ChatGPT`/`r/OpenAI`、Techmeme、`@thsottiaux` 引用链接核验。
- **失败来源及原因**：`yarn news:scan x`（VM 无外网直连及缺 `node_modules`，未能直读 `@thsottiaux` 1/1 推文 ID）；NYT / IBTimes 原文（付费墙/未直开）；`r/ChatGPTCoding`/`r/singularity` 无 24h 新贴。
- **初始候选数 / 收录数**：21 / 20（去除重复引用）。
- **二次补搜**：否（`secondPass: false`）。

---

## 来源链接

1. https://www.neoteo.com/en/openai-says-codex-data-deletion-began-january-1
2. https://www.thetechbag.com/blog/chatgpt-desktop-codex-sent-code-analytics-off
3. https://sessionwatcher.com/news/codex-instant-reset-purchases-paused-banked-resets-rules
4. https://community.openai.com/t/recurring-chatgpt-sites-source-preparation-failure-across-two-existing-sites/1452957
5. https://community.openai.com/t/seeking-engineering-review-chatgpt-codex-two-windows-workers-repeatedly-stall-despite-passing-harness-tests/1452908
6. https://help.openai.com/en/articles/6825453-chatgpt-release-notes
7. https://help.openai.com/en/articles/20001756-end-of-intel-mac-support-for-chatgpt-and-codex
8. https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes
9. https://x.com/thsottiaux/status/2138488687654748540
10. https://news.ycombinator.com/item?id=51144102
11. https://news.ycombinator.com/item?id=51144684
12. https://news.ycombinator.com/item?id=51136933
13. https://www.reddit.com/r/ChatGPT/comments/1yz1tsr/i_started_2027_by_building_a_three_kingdoms_game/
14. https://openai.com/products/release-notes/
15. https://developers.openai.com/api/docs/changelog
16. https://developers.openai.com/api/docs/deprecations
17. https://af.net/zh/realtime/openai-gpt-6-3-astra-leads-january-2027-multimodal-benchmark-ahead-of-claude-opus-5-6/
18. https://www.tradingview.com/news/benzinga:5d5167ab8094b:0-exclusive-openai-ipo-in-late-2027-top-analyst-sees-900-billion-valuation-for-chatgpt-maker-says-oracle-amd-could-be-big-winners/
19. https://www.techmeme.com/270101/p9
20. https://eu.36kr.com/en/p/4137149690160896

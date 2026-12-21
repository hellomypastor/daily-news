---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-20T00:00:00+08:00"
updatedAt: "2026-12-20T11:05:53+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "How a small wealth firm puts ChatGPT, Codex, and dots to work"
featuredUrl: "https://openai.com/business/customer-stories/abundance-wealth-counselors/"
featuredSummary: "OpenAI 官方客户案例：Abundance Wealth Counselors 利用 ChatGPT、Codex 与 dot（Cayde）自动化税务/合规文档、主动预警邮件与表格错误并开发内部理财顾问插件。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-18 (页面标注；12-19 索引上线)"
featuredTags: ["Business","Codex","Dots","Customer Story"]
featuredImage: "https://images.ctfassets.net/kftzwdyauwt9/20Fc8jtshi3xDix8DkIKFh/82a40d90bf56b3eb8c2d2cd7ada354ae/abundance-wealth-counselors-cover.png?w=3840&q=90&fm=webp"
featuredImageAlt: "OpenAI 官方客户案例《How a small wealth firm puts ChatGPT, Codex, and dots to work》封面图（绿色与象牙白信纸背景上的白色 Abundance 标识）"
featuredImageCaption: "图片来源：OpenAI 官方客户案例页（2026-12-18 发布，12-19 索引上线）"
tags:
  - "观察池"
  - "较旧背景"
  - "日期未确认"
  - "中文"
  - "A2A"
  - "Agent"
  - "Agents API"
  - "Agents SDK"
  - "API"
  - "Benchmark"
  - "BSD"
  - "Bug"
  - "Business"
  - "Changelog"
  - "ChatGPT"
  - "Claimed"
  - "Claude Code"
  - "CLI"
  - "Cloud"
  - "Codex"
  - "Community"
  - "Comparison"
  - "Cookbook"
  - "Cursor"
  - "Customer Story"
  - "Deprecation"
  - "Deprecations"
  - "Desktop"
  - "Docker"
  - "Dots"
  - "Edu"
  - "Enterprise"
  - "Europe"
  - "False Positive"
  - "Go"
  - "Google"
  - "GPT Image"
  - "GPT-5.6 Sol"
  - "GPT-6.3 Astra"
  - "GPT-Live"
  - "Guardrails"
  - "Hate"
  - "Images"
  - "Industry"
  - "Instant"
  - "Java"
  - "JetBrains"
  - "Lean"
  - "Limits"
  - "Love"
  - "Math"
  - "MCP"
  - "News"
  - "Node"
  - "Official"
  - "Open Source"
  - "OpenAI"
  - "OpenCode"
  - "Oversight"
  - "Perplexity"
  - "Pi"
  - "Polarized"
  - "Preprint"
  - "Pricing"
  - "Promo"
  - "Prompt Injection"
  - "Python"
  - "Realtime"
  - "Reddit"
  - "Release Notes"
  - "Reliability"
  - "Reset"
  - "Responses API"
  - "Ruby"
  - "Safety"
  - "Science"
  - "SDK"
  - "Security"
  - "Sentiment"
  - "Showcase"
  - "Skydive"
  - "Status"
  - "Tracker"
  - "TypeScript"
  - "UI"
  - "Usage"
  - "V2EX"
  - "Verification"
  - "VS Code"
  - "Windows"
  - "YouTube"
---

## 今日概览

过去 24 小时（北京时间 `2026-12-19 11:00` 至 `2026-12-20 11:00`，UTC `2026-12-19T03:00:00Z` 至 `2026-12-20T03:00:00Z`）适逢美西周六，OpenAI 官网与 API 变更日志未发新产品公告，但 **GitHub 科学仓库、SDK/Codex 工程线、安全研究与社区舆论**均出现重量级变动：

- **科学/数学大事件（`openai/math` family 386，声称待独立验证）**：UTC `2026-12-20T01:19:36Z` 合并 `PR #10`（变更 **23,659** 个文件、约 **376 万行**新增，含 23,600 个 Lean 源文件），发布 4 篇预印本并**声称**证明有理数域椭圆曲线 **BSD 秩猜想**、数域阿贝尔簇 Tate–Shafarevich 群有限性、椭圆曲线及其对称幂黎曼假设以及正特征下除子 Tate 猜想。官方 README 与 PR 均强调尚未经独立数学界同行评议（一般情形首项系数仍未确定，PR 作者亦未在本地重跑 Lean/Comparator）。
- **Codex 全局第 79 次重置 + Skydive 假期试用细则与安全风波**：Codex 负责人 Tibo 宣布并落地全局重置（北京时间 `2026-12-20 06:21` 回满 100%）；OpenAI Help Center 更新 Skydive 假期免费试用细则（明确 Business Standard 全球含欧洲可用，Plus 排除 EEA/英国/瑞士），媒体提醒后台静音监听仍计额；与此同时，**Zoom 高级研究员报告“Acoustic Cascade”音频提示注入**（通话录音 2.6 秒无审批触发 Skydive 打开网页，OpenAI 暂未回应）。
- **SDK 与客户端持续迭代**：VS Code 扩展 `openai.chatgpt` 升至 **`26.51215.41732`**（安装量 **17,981,292**）；`openai-node` 发布 **`v7.80.0`**；`openai-python` / `node` / `go` / `java` 均在主干同步新增模型家族与 API 来源成本过滤；`openai-agents-js` 正式合入 `#2973`（将本地 Agent 暴露为 A2A 任务）；OpenAI Business 索引上线客户案例 `Abundance Wealth Counselors`（页面日期 12 月 18 日）。
- **社区口碑延续显著偏负面（中高置信度）**：官方论坛拆分限额请愿帖 24h 再涨 **477 回复 / 13,468 浏览**至 **4,631 回复 / 89,708 浏览**；`Legacy Read Aloud` 涨至 **796 回复**（+100）；**Instant 仍误扣共享配额且锁死旧对话**、**强制全局重置顺延周期**、**重置后额度疑似加速消耗**与 **GPT-5.6 Sol 12 月 23 日停用公开信**成为新一轮集中吐槽点；`openai/codex` 24h 新增 **186 条 Issue**（限额/计费/重置 77、安全误拦 37、Skydive 36、Windows 102）。

---

## Tier 1 表格

| 产品 / 能力 | 过去 24 小时动态 | 状态 | 主要来源 |
| --- | --- | --- | --- |
| **Codex CLI (`openai/codex`)** | 仓库升至 **139,220 stars**；24h 无新 release（最新仍为 `rust-v0.180.0-alpha.8`），但合并 **12 个 PR**（含 `#69508` 交互式 UI 指南、`#69505` 图像环境归属、`#69471` TUI 流式工作行、`#69322` 用量警告独立门控、`#69310` 模型目录 ETag 刷新），新增 **186 条 Issue**（限额/重置 77、容量/503 27、安全/误拦 37、Skydive 36、Windows 102） | **有更新（无新 release）** | https://github.com/openai/codex/pull/69508 、 https://github.com/openai/codex/pull/69322 |
| **VS Code 集成 (`openai.chatgpt`)** | 于 `12/18/2026 9:44:13 PM PST`（UTC `12-19 05:44` / 北京时间 `13:44`）更新至 **`26.51215.41732`**，累计安装 **17,981,292**（较前日净增约 27,653） | **有更新** | https://marketplace.visualstudio.com/items?itemName=openai.chatgpt |
| **JetBrains 集成 (`Codex Agent`)** | 仍停留在 `262.1102.17`（`2026-11-19` 发布），无新版 | **无新增** | https://plugins.jetbrains.com/plugin/29375-codex-agent/versions |
| **Codex cloud / 远程任务与 PR Agent** | 底层合并 `#69499`（补丁上报保留执行环境上下文）与 `#69503`（回退保留可见 Turn 元数据）；论坛有 Pro 100 用户报 Codex Web “not authorized to access this cloud environment”（`1440546`）；无新 Cloud / PR Agent 产品公告 | **底层 PR 更新（独立公告无新增）** | https://github.com/openai/codex/pull/69499 、 https://community.openai.com/t/6-3-astra-pro-quality-issues-3d-skill/1440546 |
| **ChatGPT agentic mode（含 Work / Skydive）** | Help Center 更新 **Skydive 假期免费试用规则**（每周 1h Default 速度，独立于 Codex 限额，截止 2027-01-02 10:00 PT；Business Standard 含欧洲可用，Plus 排除 EEA/英国/瑞士）；Zoom 研究员披露“Acoustic Cascade”音频注入演示；Codex 仓库新增 36 条 Skydive 相关 Issue | **有更新（文档 + 安全风波）** | https://help.openai.com/en/articles/20001753-skydive-holiday-promo 、 https://mlq.ai/news/zoom-researcher-says-an-audio-clip-on-a-call-made-openais-skydive-act/ |
| **当前官方 Agent 构建产品（Agents API / Dots）** | `openai-go` 提交 `4c44a8a` 增加异步 Agent 操作 webhook 解码支持；OpenAI 客户案例展示 `dot`（Cayde）跨邮件/Planner/Outlook 主动预警；`openai/openai-agents-js` 正式合入 `#2973` 本地 Agent A2A 暴露；独立产品公告无新增 | **有更新（SDK + 案例）** | https://github.com/openai/openai-go/commit/4c44a8a62c321c2cb0d2fa6ed4197197fb774b5e 、 https://openai.com/business/customer-stories/abundance-wealth-counselors/ |
| **Responses API** | **`openai-node v7.80.0`** 正式支持配置更新中的工具变更并优化 SSE CPU/错误处理；`openai-python` 优化 Responses worker 计费暂停共享（`de8493f`）并新增成本过滤（`0f1856b`）；`openai-ruby` 修复流停止时关闭 HTTP body（`0657ff6`） | **有更新（SDK 同步）** | https://github.com/openai/openai-node/releases/tag/v7.80.0 、 https://github.com/openai/openai-python/commit/de8493fc149643b6cd84e5fb3d097d3d2ead0ace |
| **Agents SDK（Python / TypeScript）** | **均无新 release**（Py 仍为 `v0.28.0`、JS 仍为 `@0.24.0`），但主干活跃：Python 24h **6 次提交**（`88c051a` 取消收尾、`d5d3b09` 护栏结果保留、`c671013` GPT-Live 摄像头示例）；JS 24h **19 次提交**（合入 **`#2973` A2A 任务暴露**、`313f59a` 工具分派一致性、`75866e9` WebRTC 静音保视频轨） | **有主干提交（无新 release）** | https://github.com/openai/openai-agents-js/commit/23004bd10005904f506287c2a5cc4edb543c5dcb 、 https://github.com/openai/openai-agents-python/commit/88c051acdf05b4d24bda4937641392a0e0f40602 |
| **Assistants API 弃用/迁移状态** | 核查 `developers.openai.com/api/docs/deprecations` 及第三方弃用追踪（`bearly.ai`）：无新增停用变更（此前已正式停用并引导迁移至 Responses API） | **无新增** | https://developers.openai.com/api/docs/deprecations |
| **Realtime API / GPT-Live API** | `developers.openai.com/api/docs/changelog` 过去 24h **无新条目**（最新仍为 12-18 `gpt-live-1.2`）；SDK 端持续打磨：`openai-go` `4c44a8a` 增加 Live 传输应用数据，`agents-js` `75866e9` 修复静音时视频轨保持 | **文档无新增；SDK 适配迭代** | https://developers.openai.com/api/docs/changelog 、 https://github.com/openai/openai-agents-js/commit/75866e955c4f2254a39242d82b39248e8fa15d36 |
| **官方 GPT / 推理 / Codex 模型家族** | 过去 24h **无新模型发布**；主力仍为 `GPT-6.3 Astra`、`GPT-6.2 Sol`、`GPT-6.1 Terra`、`GPT-6 Luna` 与 `GPT-Live-1.2`；第三方追踪确认 ChatGPT/Work/Codex 中 **GPT-5.6 Sol / Terra 拟于 `2026-12-23` 停用**，社区出现留存公开信；**TinkerBench**（12-18 发布、12-19 广泛发酵）中 `GPT-6.3 Astra` 以 31.4（AA 榜口径 30.5）居首 | **无新模型；停用临近与新基准关注** | https://thinkingmachines.ai/news/tinkerbench/ 、 https://community.openai.com/t/open-letter-to-openai-keep-gpt-5-6-sol-available-in-legacy/1442192 |

<figure class="source-image">
  <a href="https://openai.com/business/customer-stories/abundance-wealth-counselors/"><img src="https://images.ctfassets.net/kftzwdyauwt9/20Fc8jtshi3xDix8DkIKFh/82a40d90bf56b3eb8c2d2cd7ada354ae/abundance-wealth-counselors-cover.png?w=3840&amp;q=90&amp;fm=webp" alt="OpenAI 官方客户案例《How a small wealth firm puts ChatGPT, Codex, and dots to work》封面图（绿色与象牙白信纸背景上的白色 Abundance 标识）" loading="lazy" /></a>
  <figcaption><a href="https://openai.com/business/customer-stories/abundance-wealth-counselors/">图片来源：OpenAI 官方客户案例页（2026-12-18 发布，12-19 索引上线）</a></figcaption>
</figure>

---

## Tier 2 表格

| 产品 / 领域 | 过去 24 小时动态 | 状态 | 主要来源 |
| --- | --- | --- | --- |
| **浏览器 / Operator / Atlas、GPTs / GPT Store、Canvas、Sora / 视频生成** | 经核查 `openai.com/news/`、`chatgpt-release-notes` 及全网检索，上述四项过去 24h 均无官方新增发布（注：第三方回顾提及 Atlas 与 Sora 此前已关停，Custom GPTs 已于 12-11 进入退场迁移阶段） | **无新增** | https://openai.com/news/ 、 https://help.openai.com/en/articles/6825453-chatgpt-release-notes |
| **桌面端（macOS / Windows）与 Skydive** | Windows 版 Skydive 已铺开并配套 **1 小时/周假期免费试用细则**（Business Standard 全球含欧洲可用，Pro/Premium 后台静音监听仍消耗共享额度，Default 50 credits/min）；GitHub 集中暴露 Windows 崩溃/冻结（`#69482`）、SQLite 任务无法加载（`#69491`）、粘贴中文残缺（`#69506`）等 bug | **有更新（细则 + 实测问题）** | https://help.openai.com/en/articles/20001753-skydive-holiday-promo 、 https://github.com/openai/codex/issues/69506 |
| **GPT Image / DALL·E** | 官方无新版本发布；`openai-go` `4c44a8a` 增加加密图像编辑状态支持；论坛生图共享额度投诉帖升至 **33 回复 / 6,460 浏览**（创作者不满单张耗 2%–10% 5h 额度） | **官方无新增；社区投诉发酵** | https://community.openai.com/t/new-shared-usage-limits-are-making-image-generation-unusable-for-plus-users/1431918 |
| **Voice / Read Aloud** | 官方无新语音版本；社区保留旧版 `Read Aloud` 请愿帖 24h 飙升 **+100 回复 / +1,410 浏览至 796 / 6,603**（同时出现中文普通话音质退化新投诉）；`Keep Standard Voice Mode!` 升至 **1,048 / 14,251** | **官方无新增；抗议持续升温** | https://community.openai.com/latest |
| **Connectors / MCP / Plugins** | `openai/codex` 合并 `#69475` 复用线程连接请求完整 MCP 状态；Google 开源 **SpannerCG**（MCP 代码图索引）与 AI Governance Institute **v0.3 MCP** 均首发支持 OpenAI Codex；`agents-python` 有待合并 MCP 严格 Schema 修复（`#6830`，列观察池） | **有更新（生态与底层修复）** | https://github.com/openai/codex/pull/69475 、 https://emergent.sh/news/google-launches-spannercg-cut-coding-agent-token-use |

---

## Tier 3

- **Business 与行业客户案例**：OpenAI 官站上线并多语言索引客户案例 **`How a small wealth firm puts ChatGPT, Codex, and dots to work`**（页面标注 `2026-12-18`，12-19 全面索引上线，https://openai.com/business/customer-stories/abundance-wealth-counselors/ ）。北美小型财富管理公司 **Abundance Wealth Counselors** 的 COO/CCO Ryan Ohlson 介绍了使用 ChatGPT 拆分命名 K-1 税表 PDF、用 `dot`（Cayde）监控邮件并主动发现附件表格公式错误及跟踪 DocuSign 批次、用 Codex 构建基于 Tamarac 交易数据的顾问准备技能与实习生在线入职平台。同时，**ChatGPT Business Standard** 在 EEA/英国/瑞士获得 Skydive 每周 1 小时假期免费试用资格，成为欧洲团队目前唯一官方合规入口（https://i10x.ai/news/openai-skydive-windows-holiday-promo-europe-business-access ）。
- **Enterprise 与 Edu**：`ChatGPT Enterprise and Edu release notes` 页面显示 7 小时前更新，但页内可见最新具体功能条目仍为 `2026-12-17` 的 **Managed Authorization for plugins in beta**（https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes ）。过去 24h **无新 Enterprise / Edu 公告**。
- **Gov**：本周期检索未见 ChatGPT Gov 独立新公告（**无新增**）。
- **Science / 前沿数学（`openai/math` family 386，声称/待独立验证）**：
  - OpenAI 于 UTC `2026-12-20T01:19:36Z` 向 `openai/math` 合并 **`PR #10`**（`dr-openai` 提交、`jrl-openai` 合并，变更 **23,659 文件 / +3,761,776 行**），新增 4 篇预印本 PDF 与 23,600 个 Lean 源文件（https://github.com/openai/math/pull/10 、 https://github.com/openai/math/blob/main/history.md 、 https://github.com/openai/math/blob/main/lean/docs/386.md ）。
  - **四篇预印本**：有理数域椭圆曲线 BSD 秩猜想（alphaXiv 称修订后达 896 页，https://github.com/openai/math/blob/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf 、 https://www.alphaxiv.org/abs/2612.birch-and-swinnerton-dyer-rank-conjecture ）、数域阿贝尔簇 Tate–Shafarevich 群有限性（https://github.com/openai/math/blob/main/preprints/Finiteness-of-Tate-Shafarevich-groups-of-abelian-varieties-over-number-fields-December-19-2026/paper.pdf ）、椭圆曲线及其对称幂黎曼假设（https://github.com/openai/math/blob/main/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/paper.pdf ）以及正特征下除子 Tate 猜想（https://github.com/openai/math/blob/main/preprints/The-Tate-conjecture-for-divisors-in-positive-characteristic-December-19-2026/paper.pdf ）。
  - **证据边界**：OpenAI README 将其定性为“raw research data”；`history.md` 明确指出**一般情形下 BSD 首项系数仍未确定**，`lean/docs/386.md` 标注高阶对称幂拓展在 Lean 形式化之外，PR 作者亦注明“I did not run Lean or Comparator locally”。**截至 12 月 20 日，尚无独立数学家、学术期刊或克雷数学研究所（CMI）确认该证明成立**（详见 https://explainx.ai/blog/openai-birch-swinnerton-dyer-rank-conjecture-preprints-claimed-vs-verified-december-2026 ；注：该文章误以为 PR #10 未提及 Lean，系其仅检视 `history.md` 所致）。中文媒体 AppSo 网易号亦跟进报道并引述社媒动态（https://www.163.com/dy/article/LEJA1AHN0511CSAO.html?clickfrom=w_dy ）。同期 `《Science》` 将“AI 变革数学”评为 2026 年度突破，同时提示机器证明复杂难核验（https://mlq.ai/news/science-names-ais-transformation-of-math-its-2026-breakthrough-of-the-year/ ）。
- **安全与漏洞披露**：
  - **Skydive “Acoustic Cascade” 音频提示注入风险（独立安全测试报告）**：Zoom 高级研究科学家 Yuhang Yao 测试称，通话另一端播放的一段录音可在 **2.6 秒内无用户审批**触发 Skydive 打开网页（`"Someone on a Zoom call could control your Mac with a simple audio recording"`）；但跨设备链式传播尚未被实际演示，截至 12-19 OpenAI 暂未公开回应（https://mlq.ai/news/zoom-researcher-says-an-audio-clip-on-a-call-made-openais-skydive-act/ ）。
  - **Codex 安全误拦持续**：过去 24h 新增 **37 条**相关 Issue，包括开发个人期权模拟交易程序（`#69501`）及研究伏尼契手稿（`#69481`）遭网络安全警告拦截。
  - **内部研究监督跟进**：Emergent 等媒体继续跟进解读 12-18 发布的 `Staying in the loop` 报告（https://emergent.sh/news/openai-study-researchers-unsure-codex-decisions ）。
- **服务状态页核查**：`status.openai.com` 全线显示 `We're fully operational`（API 99.95%、ChatGPT 99.35%），无当前活跃事件（https://status.openai.com/ ）。

---

## 官方更新（最新在前）

1. **`2026-12-20T02:33:37Z`（北京时间 10:33）— `openai/codex` 24h 合并 12 个 PR**：重点包括 `#69508`（交互式 UI 指南与输出 Schema 状态）、`#69505`（图像归属环境追踪）、`#69503`（回退保留可见 Turn 元数据）、`#69499`（补丁环境上下文保留）、`#69475`（MCP 状态请求连接复用）、`#69471`（TUI 流式工作行保持可见）、`#69322`（成员用量与上限警告独立门控）与 `#69310`（按模型 ETag 刷新目录）。链接： https://github.com/openai/codex/pull/69508 、 https://github.com/openai/codex/pull/69505 、 https://github.com/openai/codex/pull/69503 、 https://github.com/openai/codex/pull/69499 、 https://github.com/openai/codex/pull/69475 、 https://github.com/openai/codex/pull/69471 、 https://github.com/openai/codex/pull/69322 、 https://github.com/openai/codex/pull/69310 。
2. **`2026-12-20T02:26:14Z` — Agents SDK 主干高频迭代（无新 release）**：
   - `openai/openai-agents-python`（6 提交）：`88c051a`（取消后完成流式清理）、`d5d3b09`（保留已完成的输入护栏结果）、`c671013`（GPT-Live 示例新增摄像头服装库存盘点）。链接： https://github.com/openai/openai-agents-python/commit/88c051acdf05b4d24bda4937641392a0e0f40602 、 https://github.com/openai/openai-agents-python/commit/d5d3b09bbb81fd821cb3fc0811f7a1c1727a47d7 、 https://github.com/openai/openai-agents-python/commit/c671013a51ed61c3ac7610aa0680d46f45ab6ff8 。
   - `openai/openai-agents-js`（19 提交）：合入 **`23004bd` / `#2973`**（将本地 Agent 暴露为 A2A 任务）、`313f59a`（Realtime Agent/工具分派一致性）、`75866e9`（静音 WebRTC 音频时保留视频轨）。链接： https://github.com/openai/openai-agents-js/commit/23004bd10005904f506287c2a5cc4edb543c5dcb 、 https://github.com/openai/openai-agents-js/commit/313f59a3b83c36128e7c9242bd8de776776e03b1 、 https://github.com/openai/openai-agents-js/commit/75866e955c4f2254a39242d82b39248e8fa15d36 。
3. **`2026-12-20T02:07:34Z` — 多语言官方 SDK 同步成本过滤与稳定性改进（含 `openai-node v7.80.0`）**：
   - `openai/openai-node` 发布 **`v7.80.0`**（`19:55:28Z`，支持 Responses 配置更新工具变更并优化 SSE CPU 与错误处理），主干另提交 `207eafa`（成本过滤）。链接： https://github.com/openai/openai-node/releases/tag/v7.80.0 、 https://github.com/openai/openai-node/commit/207eafa1d53c7e9e9be01c934f24f7d8bdddc9bf 。
   - `openai/openai-java`：`12fcfbe`（API 来源成本与用量过滤）与 `2330bf2`（关闭异步流时取消 OkHttp 请求）；`openai/openai-python`：`0f1856b`（成本过滤）与 `de8493f`（Responses worker 共享计费暂停）；`openai/openai-go`：`4c44a8a`（用量过滤、加密图像编辑状态、Agent webhook 解码与 Live 数据）；`openai/openai-ruby`：`0657ff6`（流停止关闭 HTTP body）。链接： https://github.com/openai/openai-java/commit/12fcfbebdcbfc4b7609cabc3bc8a2aa73d1303a6 、 https://github.com/openai/openai-java/commit/2330bf2659b4e67d4af84ac6ed525bf5b28517bb 、 https://github.com/openai/openai-python/commit/0f1856bcae86860967a1025f242cc92c9aae57e5 、 https://github.com/openai/openai-python/commit/de8493fc149643b6cd84e5fb3d097d3d2ead0ace 、 https://github.com/openai/openai-go/commit/4c44a8a62c321c2cb0d2fa6ed4197197fb774b5e 、 https://github.com/openai/openai-ruby/commit/0657ff6608e3b03b907683768f2f240a8365d63e 。
4. **`2026-12-20T01:19:36Z`（北京时间 09:19）— `openai/math` 合并 `PR #10`（family 386 预印本 + Lean 源码，待独立验证）**：新增 4 篇预印本与 23,600 个 Lean 源文件（+3,761,776 行）。详见 Tier 3 科学板块。链接： https://github.com/openai/math/pull/10 、 https://github.com/openai/math/blob/main/history.md 、 https://github.com/openai/math/blob/main/lean/docs/386.md 。
5. **`2026-12-20`（北京时间 06:21 / PST `12-19 14:21`）— Codex 第 79 次全局额度重置落地**：追踪器记录 Tibo `@thsottiaux` 此前预告并在 12-19 下午 PST 完成全局重置回满 100%。链接： https://opentherank.com/codex-reset/ 。
6. **`2026-12-20` — Help Center 更新 `Skydive holiday promo` 细则**：明确 Plus/Business Standard 每周 1h 免费试用截止 `2027-01-02 10:00 PT`、独立于 Codex 限额及欧洲差异（Business Standard 含欧洲可用）。链接： https://help.openai.com/en/articles/20001753-skydive-holiday-promo 、 https://i10x.ai/news/openai-skydive-windows-holiday-promo-europe-business-access 、 https://maccus.fr/en/skydive-windows-free-hour/ 。
7. **`2026-12-18 21:44:13 PST`（北京时间 12-19 13:44）— VS Code 扩展 `openai.chatgpt` 更新至 `26.51215.41732`**：累计安装量达 **17,981,292**。链接： https://marketplace.visualstudio.com/items?itemName=openai.chatgpt 。
8. **`2026-12-18`（12-19 全面索引）— OpenAI Business 上线客户案例 `Abundance Wealth Counselors`**：展示 ChatGPT + Codex + `dot` 在小型财富管理公司的合规与自动化落地。链接： https://openai.com/business/customer-stories/abundance-wealth-counselors/ 。

---

## 社区正面口碑（Love）

- **前沿数学进展引发加速派热捧（`r/accelerate`）**：`openai/math` family 386 预印本在 `r/accelerate` 获 **154 赞 / 39 踩**（https://www.reddit.com/r/accelerate/comments/1yp2vn9/gpt_has_proposed_a_solution_to_the_birch_and/ ），多位用户表达高度振奋（但也有人理性指出“896 pages, checking will take longer than the posting”）。
- **部分用户仍肯定 `$20/月` 性价比与能力跃升**：`r/OpenAI` 帖子 `Did we all forget this is pretty much magic?`（虽被踩至 1 赞 / 16 踩，但评论区仍获部分认同，https://www.reddit.com/r/OpenAI/comments/1yp17r8/did_we_all_forget_this_is_pretty_much_magic/ ）称两年前模型还数不清字母 R，如今 `$20` 即可一键生成实用应用；评论者 `pushdose`、`ArkadeHyve` 亦表示相对人力成本仍极划算。
- **开发者用 Codex 完成 iOS 独立游戏上架**：`r/codex` 开发者 `mandadario` 分享自 2026 年 3 月起累计 166 次提交、借助 Codex 开发并免费上架 App Store 的街机射击游戏 *Starfall Vanguard*（https://www.reddit.com/r/codex/comments/1yoy0g8/i_made_my_first_game_with_codex_and_its_released/ ），虽遭评论区“AI slop”争议，仍体现 Codex 的个人交付能力。
- **中文社区对全局重置的调侃式欢迎**：V2EX 讨论帖（948 浏览 / 5 回复，https://v2ex.com/t/1265907 ）中，有刚好剩 3% 额度的用户直呼及时，亦有用户连开十几个任务赶在重置前耗完额度。
- *注：OpenAI 官方客户案例 `Abundance Wealth Counselors` 属厂商宣传材料，不计入独立社区正面口碑。*

---

## 社区负面吐槽（Hate）

- **共享限额请愿继续飙升 + Instant 仍违背政策扣额**：
  - 官方论坛要求拆分 ChatGPT 与 Codex 配额的核心请愿帖（统计来源：https://community.openai.com/latest ）24h 内再增 **477 回复 / 13,468 浏览**，达到 **4,631 回复 / 89,708 浏览**。
  - **12 月 19 日实测故障未修复**：Plus 用户 `prosperong` 详述全天禁用 Codex、仅用普通 Instant 文本对话，5h 额度在 11 分钟内从 **100% 降至 79%** 且已有旧对话再度被锁死（https://community.openai.com/t/bug-instant-mode-consumes-shared-usage-allowance-issue-persists-after-reported-fix/1441480 ）；12-20 仍有新帖继续投诉锁定旧对话（https://community.openai.com/t/blocking-existing-chats-after-usage-limit-makes-chatgpt-plus-no-longer-worth-paying-for/1442492 ）。
  - **生图创作者声讨**：`New Shared Usage Limits Are Making Image Generation Unusable for Plus Users` 升至 **33 回复 / 6,460 浏览**（https://community.openai.com/t/new-shared-usage-limits-are-making-image-generation-unusable-for-plus-users/1431918 ），吐槽单张图即扣 2%–10% 5h 额度、误判重试仍扣额（`OpenAI_Support` 此前曾于 12-16 回复称正在修复）。
- **“强制全局重置”反遭骂声与消耗速度质疑**：
  - 论坛帖 `Keep Your Forced Global Resets!`（https://community.openai.com/t/to-openai-and-thibault-sottiaux-keep-your-forced-global-resets/1441025 ）批评全局重置强行顺延常规周重置日、摧毁周末规划（`"We are customers, not beggars."`），要求改为自愿兑换的 banked reset。
  - `r/ChatGPT`（12 赞 / 11 踩，https://www.reddit.com/r/ChatGPT/comments/1yp197j/my_weekly_allowance_is_being_burned_faster_after/ ）与 **`openai/codex#69500`**（Pro Windows 用户）同时反映 **12-19 全局重置后额度消耗体感骤增**（`#69500` 声称约快 8 倍）；`r/ChatGPT` 另有一帖质疑周额度仅够用 2–3 天（https://www.reddit.com/r/ChatGPT/comments/1yp3byr/confused_about_the_new_weekly_limits_why_did_my/ ）。
  - **`openai/codex` 24h 新增 186 条 Issue**，其中 **77 条**命中 `limit/quota/usage/credit/billing/reset`（含 `#69512` Pro 200 投诉 Skydive 耗额过高、`#69504` 无活跃开发却掉额）、**27 条**命中 `503/capacity/timeout/overloaded/429`（另 `#69490` 报告 `Request blocked`）、**37 条**命中安全/误拦（`#69501`、`#69481`）。
- **GPT-5.6 Sol 停用与 Read Aloud 退化抗议升级**：
  - 距 12 月 23 日停用仅数天，论坛涌现公开信要求保留 `GPT-5.6 Sol` 付费 Legacy 通道（https://community.openai.com/t/open-letter-to-openai-keep-gpt-5-6-sol-available-in-legacy/1442192 ），主请愿帖升至 **1,011 回复 / 15,515 浏览**。
  - `Legacy Read Aloud` 请愿单日净增 **100 回复**至 **796 / 6,603**（另有中文普通话音质退化新投诉）；`Keep Standard Voice Mode!` 升至 **1,048 / 14,251**（https://community.openai.com/latest ）。
- **Windows Skydive Bug 与 6.3 Astra Pro 质量质疑**：
  - GitHub 集中报告 Windows 版 Skydive 冻结（`#69482`）、SQLite 重启报错（`#69491`）、粘贴中文残缺（`#69506`）以及 Python/TS SDK 阻塞或崩溃隐患（`#69513`、`#69511`）。
  - 论坛 `6.3 Astra Pro Quality Issues [3D skill]`（9 回复 / 204 浏览，https://community.openai.com/t/6-3-astra-pro-quality-issues-3d-skill/1440546 ）与 `Skydive Launch` 批评帖（https://community.openai.com/t/openai-what-message-does-the-skydive-launch-send-to-your-paying-customers/1442340 ）继续表达付费订阅者对体验稳定性与商业诚信的失望。

---

## 情绪与可信度评估

- **整体情绪**：**持续显著偏负面、极化明显（Negative-Skewed Polarized）**
- **置信度**：**中高（Medium-High）**
- **证据依据**：
  1. **硬指标显示“送重置”并未止血**：Tibo 刚完成第 79 次全局重置，但论坛核心限额请愿帖仍以 **+477 回复 / +13,468 浏览**的速度冲上 **4,631 / 89,708**，`Legacy Read Aloud` 再涨 100 回复；同时重置本身引发了“顺延重置日”与“重置后掉额变快”的新一波反弹，`openai/codex` 限额/计费/重置相关新 Issue 达 **77/186**。
  2. **前沿科研声望与消费端信任进一步脱节**：尽管 `openai/math` family 386 在 `r/accelerate` 激起高昂热情（154 赞）且 TinkerBench 证明 `GPT-6.3 Astra` 微调能力领先，但日常付费用户面对的是 Instant 误扣配额、生图缩水、语音退化、12-23 模型退场和 Skydive 音频注入风波——`r/OpenAI` 为 `$20` 辩护的帖子被踩至 1 赞 / 16 踩，侧面印证了当前情绪逆风。
  3. **置信度边界**：本轮未能直接抓到 X 原帖、HN 当日新热帖及 Reddit 全量 JSON（部分 Reddit/论坛单帖 browse 受阻），情绪评估基于 `community.openai.com/latest` 实时增量、多篇可读原帖、186 条 GitHub 新 Issue 全量检索及 V2EX/媒体交叉印证，足以维持中高置信度判断。

---

## 横向对比（含 Cline / Pi Coding Agent / DSH / Claude Code / Cursor 等提及）

- **Perplexity for Mac（v26.50.0）挖角 Codex / Claude Code**：9to5Mac 12 月 19 日报道，Perplexity Mac 端新增从 **OpenAI Codex** 与 **Claude Code** 一键导入项目、技能与连接器（对话不迁出），并点名 T3 Code 与 Raycast Agents 允许复用双订阅（https://9to5mac.com/2026/12/19/perplexity-for-mac-import-codex-claude-code/ ）。
- **Google 开源 SpannerCG & AI Governance MCP（跨工具生态）**：Google 于 12 月 19 日开源 SpannerCG（Cloud Spanner 代码图 MCP 索引，自报至多省 50% Token），首发插件覆盖 **Claude Code、Google Antigravity 与 OpenAI Codex**（https://emergent.sh/news/google-launches-spannercg-cut-coding-agent-token-use ）；AI Governance Institute 同日发布 v0.3 MCP server，直接适配 **Claude Code、Codex 与 Cursor**（https://aigovernance.com/news/free-mcp-server-brings-governance-controls-into-claude-code-codex-and-cursor ）。
- **TinkerBench 微调代理基准（`GPT-6.3 Astra` 领先）**：Thinking Machines Lab 公布 20 任务微调基准（12-18 发布、12-19 广泛传播），**GPT-6.3 Astra** 得 **31.4**（AA 独立框架口径 **30.5**），领先 Claude Fable 5.2（28.7 / 27.1）与 Opus 5.5（26.9 / 23.8）（https://thinkingmachines.ai/news/tinkerbench/ ）。
- **开源 Skydive 替代阵营爆发式发版**：
  - `saadkamal/opensky`：升至 **6,229 stars**，24h 连发 `v0.9.3`/`v0.9.4`/**`v0.9.5`**（https://github.com/saadkamal/opensky/releases/tag/v0.9.5 ）。
  - `web-casa/divemakeup`：升至 **1,056 stars**，24h 连发 `v0.5.2`–**`v0.7.0`**（灵动岛 UX、CLI 桥接与 Desktop Skills，https://github.com/web-casa/divemakeup/releases/tag/v0.7.0 ）。
  - `walidboulanouar/freefall`（较旧背景）：已达 **34,023 stars**，但过去 24h **无新增提交**（最新 `v0.3.0` 发布于 12-17，https://github.com/walidboulanouar/freefall ）。
- **OpenCode (`v2.6.5`)**：**234,564 stars**，24h 提交 **160 次**并发布 `v2.6.5`（可配置 Prompt 快捷键，https://github.com/anomalyco/opencode/releases/tag/v2.6.5 ）。
- **Pi Coding Agent (`earendil-works/pi`)**：**127,801 stars**，24h 无新 release（最新 `v1.10.0`），但主干保持 **189 次提交**极高频迭代（最新 `029347b`，https://github.com/earendil-works/pi/commit/029347b87598f76498aaa7da590953a128ed8958 ）；同日 Laravel News 社区发表 `ddev-pi` 安全容器运行教程（https://laravel-news.com/community/run-pi-coding-agent-safely-inside-docker-using-ddev-20607 ）。完整生态雷达详见开源专题页。
- **Claude Code (`anthropics/claude-code`)**：**159,782 stars**，过去 24h 无新 release（最新仍为 `v2.1.353`），仅 1 次维护提交 `2e0468c`（https://github.com/anthropics/claude-code/commit/2e0468c387578a14e6f5facb759beb661cccb7cb ）。
- **Cline（无新增）与 DeepSeek Harness / DSH（无新增）**：`cline/cline`（72,250 stars）停留在 `2026-12-16` 的 `v4.1.30`（24h 0 新提交）；`deepseek-ai/deepseek-harness`（297,641 stars）停留在 `2026-12-17` 的 `dsh-v0.3.0-rc.4`（24h 0 新提交）。两者完整扫描详见开源专题页。
- **Cursor**：今日无独立重大版本新闻，主要与 Codex、Claude Code 一同出现在治理 MCP 插件支持名单及多 Agent 编排插件中。

---

## 日期未确认

以下高相关社区帖因 browsing 拦截未能核验完整正文与精确时间戳，按规范留空 `publishedAt` 并单独列档：

- **Dot 云端浏览器访问 X 仍报 403**：`OpenAI relies on X for key Codex announcements, but its Dot cloud browser still gets 403`（论坛首页显示 3 回复 / 37 浏览，原帖访问受阻，https://community.openai.com/t/openai-relies-on-x-for-key-codex-announcements-but-its-dot-cloud-browser-still-gets-403/1442500 ）。
- **r/ChatGPT 重置反馈帖**：`Just got reset. Damn, how much did that hickup cost them?`（搜索摘要提及“刚收到重置”及“昨晚退订”，原帖 browse 被拒，https://www.reddit.com/r/ChatGPT/comments/1yp0tat/just_got_reset_damn_how_much_did_that_hickup_cost/ ）。

---

## 观察池

以下条目属待合并 PR、第三方汇总、跨生态线索或未审校视频，**不作为已证实发布事实**：

- **官方仓库待合并 PR 队列**：
  - `openai/openai-agents-python` `#6829`（`stop streamed output checks on input guardrail rejection`，https://github.com/openai/openai-agents-python/pull/6829 ）
  - `openai/openai-agents-python` `#6830`（`preserve optional MCP arguments during strict schema conversion`，https://github.com/openai/openai-agents-python/pull/6830 ）
  - `openai/openai-agents-js` `#2972`（`chore: update versions`，https://github.com/openai/openai-agents-js/pull/2972 ）
  - `openai/openai-cookbook` `#3545`（`Fix possible refunds being graded as completed credits`，https://github.com/openai/openai-cookbook/pull/3545 ）
- **跨 Agent 编排插件线索**：Claude Marketplace 上架 `Delegating to Agents`（支持委派至 Codex、Cursor、Pi、Claude Code 与 Hermes，https://claude.com/marketplace/plugins/delegating-to-agents ）。
- **第三方弃用追踪页面**：Bearly 汇总表交叉印证 `GPT-5.6 Sol / Terra` 拟于 `2026-12-23` 退出 ChatGPT/Work/Codex（Sol 保留于 Daybreak Blue），非官方公告直页（https://bearly.ai/guides/ai-model-deprecations ）。
- **第三方 YouTube 视频线索（未审校完整字幕）**：`GPT-Live-1.2 Explained`（https://www.youtube.com/watch?v=JvrGx6cZYzg ）与 `Is the Riemann Hypothesis Actually Solved?`（https://www.youtube.com/watch?v=qrgy8Yj1sbU ）。

---

## 来源链接

- 官方发布、文档、状态与 IDE 市场：
  - Abundance Wealth Counselors 客户案例： https://openai.com/business/customer-stories/abundance-wealth-counselors/
  - Skydive holiday promo： https://help.openai.com/en/articles/20001753-skydive-holiday-promo
  - ChatGPT release notes： https://help.openai.com/en/articles/6825453-chatgpt-release-notes
  - ChatGPT Enterprise and Edu release notes： https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes
  - OpenAI News： https://openai.com/news/
  - OpenAI API Changelog： https://developers.openai.com/api/docs/changelog
  - OpenAI API Deprecations： https://developers.openai.com/api/docs/deprecations
  - OpenAI Status： https://status.openai.com/
  - VS Code `openai.chatgpt`： https://marketplace.visualstudio.com/items?itemName=openai.chatgpt
  - JetBrains `Codex Agent`： https://plugins.jetbrains.com/plugin/29375-codex-agent/versions
- `openai/math` family 386（声称待验证）：
  - PR #10： https://github.com/openai/math/pull/10
  - history.md： https://github.com/openai/math/blob/main/history.md
  - lean/docs/386.md： https://github.com/openai/math/blob/main/lean/docs/386.md
  - BSD 预印本 PDF： https://github.com/openai/math/blob/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf
  - Tate–Shafarevich 预印本 PDF： https://github.com/openai/math/blob/main/preprints/Finiteness-of-Tate-Shafarevich-groups-of-abelian-varieties-over-number-fields-December-19-2026/paper.pdf
  - Elliptic RH 预印本 PDF： https://github.com/openai/math/blob/main/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/paper.pdf
  - Tate conjecture 预印本 PDF： https://github.com/openai/math/blob/main/preprints/The-Tate-conjecture-for-divisors-in-positive-characteristic-December-19-2026/paper.pdf
- `openai/codex` 合并 PR 与典型 Issue：
  - PR：`#69508`（ https://github.com/openai/codex/pull/69508 ）、`#69505`（ https://github.com/openai/codex/pull/69505 ）、`#69503`（ https://github.com/openai/codex/pull/69503 ）、`#69499`（ https://github.com/openai/codex/pull/69499 ）、`#69475`（ https://github.com/openai/codex/pull/69475 ）、`#69471`（ https://github.com/openai/codex/pull/69471 ）、`#69322`（ https://github.com/openai/codex/pull/69322 ）、`#69310`（ https://github.com/openai/codex/pull/69310 ）
  - Issue：`#69513`（ https://github.com/openai/codex/issues/69513 ）、`#69512`（ https://github.com/openai/codex/issues/69512 ）、`#69511`（ https://github.com/openai/codex/issues/69511 ）、`#69506`（ https://github.com/openai/codex/issues/69506 ）、`#69504`（ https://github.com/openai/codex/issues/69504 ）、`#69501`（ https://github.com/openai/codex/issues/69501 ）、`#69500`（ https://github.com/openai/codex/issues/69500 ）、`#69491`（ https://github.com/openai/codex/issues/69491 ）、`#69490`（ https://github.com/openai/codex/issues/69490 ）、`#69482`（ https://github.com/openai/codex/issues/69482 ）、`#69481`（ https://github.com/openai/codex/issues/69481 ）
- SDK 与 Agents SDK：
  - `openai-node`：`v7.80.0`（ https://github.com/openai/openai-node/releases/tag/v7.80.0 ）、`207eafa`（ https://github.com/openai/openai-node/commit/207eafa1d53c7e9e9be01c934f24f7d8bdddc9bf ）
  - `openai-python`：`0f1856b`（ https://github.com/openai/openai-python/commit/0f1856bcae86860967a1025f242cc92c9aae57e5 ）、`de8493f`（ https://github.com/openai/openai-python/commit/de8493fc149643b6cd84e5fb3d097d3d2ead0ace ）
  - `openai-go`：`4c44a8a`（ https://github.com/openai/openai-go/commit/4c44a8a62c321c2cb0d2fa6ed4197197fb774b5e ）
  - `openai-java`：`12fcfbe`（ https://github.com/openai/openai-java/commit/12fcfbebdcbfc4b7609cabc3bc8a2aa73d1303a6 ）、`2330bf2`（ https://github.com/openai/openai-java/commit/2330bf2659b4e67d4af84ac6ed525bf5b28517bb ）
  - `openai-ruby`：`0657ff6`（ https://github.com/openai/openai-ruby/commit/0657ff6608e3b03b907683768f2f240a8365d63e ）
  - `openai-agents-python`：`88c051a`（ https://github.com/openai/openai-agents-python/commit/88c051acdf05b4d24bda4937641392a0e0f40602 ）、`d5d3b09`（ https://github.com/openai/openai-agents-python/commit/d5d3b09bbb81fd821cb3fc0811f7a1c1727a47d7 ）、`c671013`（ https://github.com/openai/openai-agents-python/commit/c671013a51ed61c3ac7610aa0680d46f45ab6ff8 ）
  - `openai-agents-js`：`23004bd`（ https://github.com/openai/openai-agents-js/commit/23004bd10005904f506287c2a5cc4edb543c5dcb ）、`313f59a`（ https://github.com/openai/openai-agents-js/commit/313f59a3b83c36128e7c9242bd8de776776e03b1 ）、`75866e9`（ https://github.com/openai/openai-agents-js/commit/75866e955c4f2254a39242d82b39248e8fa15d36 ）
- 媒体、安全与评测：MLQ.ai Skydive（ https://mlq.ai/news/zoom-researcher-says-an-audio-clip-on-a-call-made-openais-skydive-act/ ）、i10X（ https://i10x.ai/news/openai-skydive-windows-holiday-promo-europe-business-access ）、MACCUS（ https://maccus.fr/en/skydive-windows-free-hour/ ）、explainx.ai BSD（ https://explainx.ai/blog/openai-birch-swinnerton-dyer-rank-conjecture-preprints-claimed-vs-verified-december-2026 ）、alphaXiv（ https://www.alphaxiv.org/abs/2612.birch-and-swinnerton-dyer-rank-conjecture ）、AppSo 网易号（ https://www.163.com/dy/article/LEJA1AHN0511CSAO.html?clickfrom=w_dy ）、Thinking Machines TinkerBench（ https://thinkingmachines.ai/news/tinkerbench/ ）、OpenTheRank Reset Tracker（ https://opentherank.com/codex-reset/ ）、Emergent Codex 监督（ https://emergent.sh/news/openai-study-researchers-unsure-codex-decisions ）、MLQ.ai Science Breakthrough（ https://mlq.ai/news/science-names-ais-transformation-of-math-its-2026-breakthrough-of-the-year/ ）
- 社区口碑：论坛首页（ https://community.openai.com/latest ）、`1441025`（ https://community.openai.com/t/to-openai-and-thibault-sottiaux-keep-your-forced-global-resets/1441025 ）、`1441480`（ https://community.openai.com/t/bug-instant-mode-consumes-shared-usage-allowance-issue-persists-after-reported-fix/1441480 ）、`1442192`（ https://community.openai.com/t/open-letter-to-openai-keep-gpt-5-6-sol-available-in-legacy/1442192 ）、`1431918`（ https://community.openai.com/t/new-shared-usage-limits-are-making-image-generation-unusable-for-plus-users/1431918 ）、`1440546`（ https://community.openai.com/t/6-3-astra-pro-quality-issues-3d-skill/1440546 ）、`1442340`（ https://community.openai.com/t/openai-what-message-does-the-skydive-launch-send-to-your-paying-customers/1442340 ）、`1442492`（ https://community.openai.com/t/blocking-existing-chats-after-usage-limit-makes-chatgpt-plus-no-longer-worth-paying-for/1442492 ）、Reddit `1yp197j`（ https://www.reddit.com/r/ChatGPT/comments/1yp197j/my_weekly_allowance_is_being_burned_faster_after/ ）、`1yp3byr`（ https://www.reddit.com/r/ChatGPT/comments/1yp3byr/confused_about_the_new_weekly_limits_why_did_my/ ）、`1yp17r8`（ https://www.reddit.com/r/OpenAI/comments/1yp17r8/did_we_all_forget_this_is_pretty_much_magic/ ）、`1yoy0g8`（ https://www.reddit.com/r/codex/comments/1yoy0g8/i_made_my_first_game_with_codex_and_its_released/ ）、`1yp2vn9`（ https://www.reddit.com/r/accelerate/comments/1yp2vn9/gpt_has_proposed_a_solution_to_the_birch_and/ ）、V2EX（ https://v2ex.com/t/1265907 ）
- 横向对比与生态：9to5Mac Perplexity（ https://9to5mac.com/2026/12/19/perplexity-for-mac-import-codex-claude-code/ ）、Google SpannerCG（ https://emergent.sh/news/google-launches-spannercg-cut-coding-agent-token-use ）、AI Governance MCP（ https://aigovernance.com/news/free-mcp-server-brings-governance-controls-into-claude-code-codex-and-cursor ）、Laravel News `ddev-pi`（ https://laravel-news.com/community/run-pi-coding-agent-safely-inside-docker-using-ddev-20607 ）、OpenCode `v2.6.5`（ https://github.com/anomalyco/opencode/releases/tag/v2.6.5 ）、Opensky `v0.9.5`（ https://github.com/saadkamal/opensky/releases/tag/v0.9.5 ）、Dive Makeup `v0.7.0`（ https://github.com/web-casa/divemakeup/releases/tag/v0.7.0 ）、Pi `029347b`（ https://github.com/earendil-works/pi/commit/029347b87598f76498aaa7da590953a128ed8958 ）、Claude Code `2e0468c`（ https://github.com/anthropics/claude-code/commit/2e0468c387578a14e6f5facb759beb661cccb7cb ）、Freefall（ https://github.com/walidboulanouar/freefall ）
- 日期未确认与观察池：`1442500`（ https://community.openai.com/t/openai-relies-on-x-for-key-codex-announcements-but-its-dot-cloud-browser-still-gets-403/1442500 ）、`1yp0tat`（ https://www.reddit.com/r/ChatGPT/comments/1yp0tat/just_got_reset_damn_how_much_did_that_hickup_cost/ ）、`openai-agents-python#6829`（ https://github.com/openai/openai-agents-python/pull/6829 ）、`#6830`（ https://github.com/openai/openai-agents-python/pull/6830 ）、`openai-agents-js#2972`（ https://github.com/openai/openai-agents-js/pull/2972 ）、`openai-cookbook#3545`（ https://github.com/openai/openai-cookbook/pull/3545 ）、Claude Marketplace `Delegating to Agents`（ https://claude.com/marketplace/plugins/delegating-to-agents ）、YouTube（ https://www.youtube.com/watch?v=JvrGx6cZYzg 、 https://www.youtube.com/watch?v=qrgy8Yj1sbU ）、Bearly 弃用追踪（ https://bearly.ai/guides/ai-model-deprecations ）

---

## 采集状态

- **采集窗口**：北京时间 `2026-12-19 11:00` 至 `2026-12-20 11:00`（UTC `2026-12-19T03:00:00Z` 至 `2026-12-20T03:00:00Z`）
- **已检查来源**：GitHub `gh api`（`orgs/openai/repos` 近期推送全览 + 22 个 OpenAI 官方仓库含 `openai/math` + 9 个竞品/生态仓库含 `freefall` 与 `spannercg`）、Google Search & Browse（`openai.com/news/`、`abundance-wealth-counselors`、`developers.openai.com/api/docs/changelog` 与 `deprecations`、`help.openai.com` release notes / `10128477` / `20001753-skydive-holiday-promo`、`status.openai.com`、`marketplace.visualstudio.com`、`plugins.jetbrains.com`、`community.openai.com/latest` 及重点帖、Reddit `r/OpenAI`/`r/ChatGPT`/`r/codex`/`r/accelerate`/`r/ChatGPTCoding` 检索、V2EX、`opentherank.com`、`mlq.ai`、`i10x.ai`、`maccus.fr`、`explainx.ai`、`alphaxiv.org`、`163.com`/AppSo、`thinkingmachines.ai`、`9to5mac.com`、`emergent.sh`、`aigovernance.com`、`laravel-news.com`、`bearly.ai`、YouTube）
- **失败/受限来源**：VM shell 对非 GitHub 域名存在 DNS 解析限制（`images.ctfassets.net`、`opengraph.githubassets.com`、`status.openai.com`、`community.openai.com`、`reddit.com`、`hn.algolia.com` 无法通过 curl 直连探测）；`site:x.com` 返回 0 条（登录墙/索引限制）；`google:browse` 被拒/不可访问：`community.openai.com/.../1442500`、`reddit.com/r/ChatGPT/.../1yp0tat`、`reddit.com/r/OpenAI/.../1yodzle`、`emergent.sh/.../tinkerbench-ranks-ai-agents-fine-tuning-gpt-63-astra-leads`（已改读一手源 `thinkingmachines.ai/news/tinkerbench/`）；`site:news.ycombinator.com` 未检出 12-19/20 新上榜相关主帖；`r/ChatGPTCoding` 未能全量枚举 12-19/20 新帖；`help.openai.com/11391654`（Business release notes）在批量浏览时被截断。
- **初始候选数**：132；**保留去重来源数**：94；**是否执行二次补搜**：否（`secondPass: false`）
- **图片核验状态**：`image.url` 取自 `openai.com/business/customer-stories/abundance-wealth-counselors/`（页面日期 `2026-12-18`，`12-19` 全面索引上线）在 `google_search` 返回的官方公开封面图元数据（`images.ctfassets.net`）；受 VM shell 非 GitHub DNS 限制，未能在本地通过 `curl` 探测 HTTP 200 / `Content-Type`，已在汇报中如实说明。

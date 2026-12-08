---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-08T00:00:00+08:00"
updatedAt: "2026-12-08T11:16:37+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "Interoperable Context"
featuredUrl: "https://interoperable-context.org/en/letter"
featuredSummary: "四家公司联名发布开放信，承诺采纳并扩展 MCP、AGENTS.md、Agent Skills 与 Agent Plugins 等互操作标准，同时保留对话历史与记忆私密性。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-07"
featuredTags: ["Agents","Interoperable Context","MCP","AGENTS.md"]
featuredImage: "https://interoperable-context.org/opengraph-image.png"
featuredImageAlt: "Interoperable Context 联合公开信官方预览图，展示 OpenAI、Notion、Microsoft 与 NVIDIA 标识"
featuredImageCaption: "图片来源：Interoperable Context 官方公开信"
tags:
  - "观察池"
  - "配额"
  - "日期未确认"
  - "社区口碑"
  - "未证实"
  - "未证实传闻"
  - "预发布"
  - "Agent"
  - "Agents"
  - "Agents API"
  - "Agents SDK"
  - "AGENTS.md"
  - "Android"
  - "API"
  - "Assistants API"
  - "AWS Bedrock"
  - "Bug"
  - "Business"
  - "ChatGPT"
  - "ChatGPT Plus"
  - "ChatGPT Work"
  - "CI"
  - "Claude"
  - "Claude Code"
  - "CLI"
  - "Cloud Browser"
  - "Codex"
  - "Codex Cloud"
  - "Commerce"
  - "Cookbook"
  - "Cost"
  - "Decisions API"
  - "DeepSeek Harness"
  - "Desktop"
  - "Dots"
  - "Enterprise"
  - "Fence"
  - "GitHub Actions"
  - "GPT Image"
  - "GPT-6.2"
  - "GPT-Live"
  - "Harness"
  - "Hate"
  - "HN"
  - "IDE"
  - "Industry"
  - "Interoperable Context"
  - "JetBrains"
  - "Korea"
  - "Legal"
  - "Love"
  - "MCP"
  - "Models"
  - "Multimodal"
  - "OIDC"
  - "OpenAI"
  - "Pi"
  - "Policy"
  - "Pricing"
  - "Pro"
  - "Python"
  - "Realtime"
  - "Research"
  - "Responses API"
  - "Ruby"
  - "Safety"
  - "Sandbox"
  - "SDK"
  - "Security"
  - "Status"
  - "Subagents"
  - "TUI"
  - "Usage Limits"
  - "Vertex AI"
  - "Voice"
---

## 今日概览

本轮检索覆盖主窗口 **2026-12-07 11:00 至 2026-12-08 11:07（Asia/Shanghai）**。过去 24 小时内，OpenAI 未发布新的主力大模型或官网新闻博客文章，但在**跨平台 Agent 互操作标准、开发者 SDK/CLI 密集发版、云端/企业集成以及高层安全与诉讼披露**方面进展密集：

1. **OpenAI 联合 Notion、Microsoft、NVIDIA 发起“Interoperable Context”倡议**：四家公司于 12 月 7 日共同发布公开信（[Interoperable Context 官方公开信](https://interoperable-context.org/en/letter) / [The Verge](https://www.theverge.com/ai-artificial-intelligence/1051371/nvidia-microsoft-openai-ai-agents-connect) / [MLQ.ai](https://mlq.ai/news/nvidia-microsoft-openai-and-notion-pledge-shared-standards-for-ai-agents/)），承诺采纳并扩展 **MCP、`AGENTS.md`、Agent Skills 与 Agent Plugins** 等开放格式，使用户能在不同 AI Agent 间迁移技能、指令与共享知识库，但允许对话历史、记忆与个性化信息留在各平台私有域内；目前尚无新规范正文或落地时间表，Anthropic 与 Google 暂未列席首批签署方。
2. **SDK、CLI、CI Action 与沙箱组件集中发版，线上故障全面解除**：`openai-ruby` [`v1.8.0`](https://github.com/openai/openai-ruby/releases/tag/v1.8.0)、`openai-python` [`v3.66.0`](https://github.com/openai/openai-python/releases/tag/v3.66.0)、`openai-cli` [`v1.62.0`](https://github.com/openai/openai-cli/releases/tag/v1.62.0) / [`v1.63.0`](https://github.com/openai/openai-cli/releases/tag/v1.63.0) / [`v1.63.1`](https://github.com/openai/openai-cli/releases/tag/v1.63.1)、[`openai-agents-python` `v1.0.0-alpha.5`](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.5)、[`codex-action` `v1.15`](https://github.com/openai/codex-action/tree/v1.15)（GitHub Actions OIDC 免密钥鉴权）及沙箱工具 [`openai/fence` `v0.14.2`](https://github.com/openai/fence/releases/tag/v0.14.2) 在窗口内陆续发布；同时 [OpenAI Status](https://status.openai.com/api/v2/incidents.json) 于 12 月 8 日凌晨解除 ChatGPT 对话报错及 Codex Cloud 任务异常监控。
3. **云端集成与本地消费拓展**：[AWS 宣布 `bedrock-runtime` 端点正式为 OpenAI GPT 模型启用服务器端 Web Search](https://aws.amazon.com/about-aws/whats-new/2026/12/bedrock-web-search-runtime/)（通过 Responses API 调用）；OpenAI 亦于 12 月 7 日宣布在首尔圣水洞开设韩国首家聚焦 Dots 的线下快闪店，并对接 8 家韩国本地零售与出行平台（[Maeil Business Newspaper](https://www.mk.co.kr/en/it/12227510) / [MLQ.ai](https://mlq.ai/news/openai-plans-its-first-pop-up-store-in-seoul-to-show-off-dots-agents/)）。
4. **安全治理倡议与法律诉讼同步升温**：OpenAI 首席科学家 Jakub Pachocki 在 [MIT Technology Review](https://www.technologyreview.com/2026/12/07/1151253/openais-chief-scientist-we-must-establish-a-stopping-point/) 罕见受访提议以预训练 `perplexity` 作为各实验室“能力上限（stopping point）”的共同标尺；同日，OpenAI 请求驳回 41 起 Tumbler Ridge 枪击案诉讼的去遮蔽动议正式公开（[TechCrunch](https://techcrunch.com/2026/12/07/openai-moves-to-dismiss-school-shooting-lawsuits-after-judge-rejects-bid-to-seal-chatgpt-conversations/) / [MLQ.ai](https://mlq.ai/news/openai-says-chatgpt-refused-tumbler-ridge-shooter-over-1800-times/)）。社区层面，Chat/Work/Codex 合并配额引发的消耗焦虑、Pro $500 档容错报错与 `Codex CLI 0.174.0` 缓存失效仍主导负向声量。

<figure class="source-image">
  <a href="https://interoperable-context.org/en/letter"><img src="https://interoperable-context.org/opengraph-image.png" alt="Interoperable Context 联合公开信官方预览图，展示 OpenAI、Notion、Microsoft 与 NVIDIA 标识" loading="lazy" /></a>
  <figcaption><a href="https://interoperable-context.org/en/letter">图片来源：Interoperable Context 官方公开信</a></figcaption>
</figure>

## Tier 1：编码、Agent 与开发者平台

| 产品 | 状态 | 核实结果 |
|---|---|---|
| Codex CLI | **窗口内预发布推进（无 changelog）；0.174.0 现缓存回归报告** | 官方稳定版更新日志仍停留在 12-04 `0.174.0`，过去 24 小时无稳定版发布；`openai/codex` 连续推出 `rust-v0.176.0-alpha.30` 至 [`rust-v0.176.0-alpha.38`](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.38)（`2026-12-08 09:13 +08:00`）并同步推至 npm `@openai/codex`，各 alpha 页均无变更明细。`main` 分支合入 Vertex AI Responses Lite/Code Mode 修复（[`#66292`](https://github.com/openai/codex/commit/5fbe1ec6a85b2174b519f4749e80f3e6ab0d0922)）、侧边栏自动预览本地文件（[`#66293`](https://github.com/openai/codex/commit/2960e0c3c03d17763ca64b754b52a57bb828cd17)）及父代理限制子执行环境参数（[`#66257`](https://github.com/openai/codex/commit/ad43b59fb88042ce069a6060fc926f4e94dd67a7)），入列 `观察池`。另社区在 [`#66208`](https://github.com/openai/codex/issues/66208) 披露 `0.174.0` 长会话提示缓存频繁归零。 |
| VS Code / JetBrains 集成 | 无新增官方功能 | VS Code 扩展 `openai.chatgpt` 最新版仍为 12-05 的 `26.51201.41126`；JetBrains Marketplace 显示 [`JetBrains AI Assistant`](https://plugins.jetbrains.com/plugin/22282-jetbrains-ai-assistant/versions) 于 `2026-12-08 05:28 +08:00` 上传了构建 `263.8311.214`，但官方 What's New 未附 12 月 7–8 日 Codex 集成说明（归入 `日期未确认`）。 |
| Codex cloud / remote tasks / PR agents | **CI OIDC 发版；线上故障解除** | [`openai/codex-action` `v1.15`](https://github.com/openai/codex-action/tree/v1.15)（`2026-12-08 06:32 +08:00`）新增 GitHub Actions OIDC 鉴权（支持免长期 API Key 调用 Responses API 代理），并加强代理复用校验与快速报错；[OpenAI Status](https://status.openai.com/api/v2/incidents.json) 于 `2026-12-08 01:38 +08:00` 关闭始于 12 月 4 日的 Codex Cloud 任务偶发报错监测；`codex` 主干合入已归档 Cloud 对话只读回退（[`#66274`](https://github.com/openai/codex/commit/cf3c50ff40c12d479c23adcc8b6210b70cd5f036)）与 Guardian v3 并发审查分叉（[`#66285`](https://github.com/openai/codex/commit/14d4457247ebd40251c6c8d89d2d363e563bb460)）。 |
| ChatGPT agentic mode / Work / Dots | **韩国落地扩展；社区现局部标签异常** | 官方帮助口径确认旧版 `agent mode` 已停用并由 **ChatGPT Work** 与 **Dots** 承接。12 月 7 日 OpenAI 宣布将于 12 月 17–20 日在首尔开设韩国首家 Dots 快闪店并打通 8 个本地消费平台（[Maeil Business Newspaper](https://www.mk.co.kr/en/it/12227510) / [MLQ.ai](https://mlq.ai/news/openai-plans-its-first-pop-up-store-in-seoul-to-show-off-dots-agents/)）；第三方监测 [PricingSaaS](https://pricingsaas.com/companies/openai/diffs/2026W50) 记录 Plus 定价页切换 Dots 为“已包含”并延展 Business 促销至 12 月 7 日（`观察池`）。社区出现 Plus 用户疑似恢复分离 Chat/Work 标签的未证实报告，以及配额耗尽后 Work Cloud 阻断下载已生成 APK 的投诉。 |
| 当前官方 Agent 构建产品（Agents API / Fence / Cookbook） | **多语言 SDK、沙箱与 Cookbook 发版** | [`openai-python v3.66.0`](https://github.com/openai/openai-python/releases/tag/v3.66.0)（`2026-12-08 04:09 +08:00`）与 [`openai-ruby v1.8.0`](https://github.com/openai/openai-ruby/releases/tag/v1.8.0)（`2026-12-08 07:44 +08:00`）正式发版支持 agent session `cyber access programs` 与子代理 token 用量；[`openai/fence v0.14.2`](https://github.com/openai/fence/releases/tag/v0.14.2)（`2026-12-08 03:52 +08:00`）加强 DNS 与存储调用方验证；[`openai-cookbook` `#3354`](https://github.com/openai/openai-cookbook/commit/dad23fd7a7d5827e37466608d5cf4a6a15e859f1)（`2026-12-08 10:12 +08:00`）新增 Decisions API 商品/素材图文错配校验实战。`openai/codex-security` 仅在主干合并 SARIF 与 SDK 测试提交，npm 最新版本仍为 `0.12.1`。 |
| Responses API | **CLI 新特性发版与 AWS Bedrock 对齐** | [`openai-cli v1.62.0`](https://github.com/openai/openai-cli/releases/tag/v1.62.0)（`2026-12-07 15:05 +08:00`）正式将 `--image.context-compression` 带入 Responses 命令；[AWS 于 12 月 7 日宣布](https://aws.amazon.com/about-aws/whats-new/2026/12/bedrock-web-search-runtime/) `bedrock-runtime` 端点对托管的 OpenAI GPT 前沿模型全面开放内置 Web Search 工具（经 Responses API 直接调用并保留 AWS 内网数据驻留）；`codex` 主干 [`#66292`](https://github.com/openai/codex/commit/5fbe1ec6a85b2174b519f4749e80f3e6ab0d0922) 修复 Vertex AI Responses Lite 与 Code Mode 兼容。 |
| Agents SDK Python / TypeScript | **Python SDK 预发布迭代；TS 无新增** | [`openai-agents-python v1.0.0-alpha.5`](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.5)（`2026-12-08 03:05 +08:00`）新增 `Sandbox(..., inherit_env="all")`（允许沙箱读取 `DOCKER_HOST` 等执行器环境变量）、`usage.turn_with_subagents` 汇总指标，并合入流式输入护栏与实时工具 call ID 修复；`openai-agents-js` 仍停留在 `@openai/agents@0.23.1`，过去 24 小时仅合并文档与依赖升级。 |
| Assistants API 迁移 | 无新增官方变更（CLI 正式清理命令） | Assistants API 维持 2026-08-26 停服并迁移至 Responses API 的既有口径；[`openai-cli v1.62.0`](https://github.com/openai/openai-cli/releases/tag/v1.62.0) 正式发版移除已退役的 Assistants、Threads 与 Videos 命令。 |
| Realtime API / GPT-Live | 无新增官方模型/接口 | Realtime 与 GPT-Live 文档过去 24 小时无新发布（现行主力仍为 `gpt-realtime-2.1` 与 `gpt-live-1.1`）；[`openai-python v3.66.0`](https://github.com/openai/openai-python/releases/tag/v3.66.0) 新增 WebSocket 建连可选 SDK 错误抛回。社区在 [OpenAI 论坛 `1426885`](https://community.openai.com/t/gpt-live-1-1-returns-403-voice-session-access-denied-when-using-api-key/1426885) 反馈受限项目 API Key 调用 `gpt-live-1.1` 返回 403 错误。 |
| 当前 GPT / reasoning / Codex 模型族 | 无新增模型发布 | 窗口内无新模型上线（主力仍为 `gpt-6.2-astra`、`gpt-6.2-sol`、`gpt-6.1-terra`、`gpt-6-luna`；`gpt-5` 系列与 `o3`/`o3-pro` 仍计划于 2026-12-11 停服、`gpt-5.6-sol`/`terra` 计划于 12-23 调整）。社区“GPT-6.3”猜测属**未证实传闻**（见 `观察池`）。 |

## Tier 2：ChatGPT 体验

| 类别 | 状态 | 核实结果 |
|---|---|---|
| 浏览器 / Operator（Cloud Browser）、Desktop 应用、GPTs / GPT Store、Canvas / Sites / Space、Sora / 视频 | **无新增官方功能发布** | 过去 24 小时上述体验均无新产品上线或正式公告。Custom GPTs 仍按既定安排于 2026-12-11 下线并迁移至 Plugins；Sora 2 保持停服状态。社区层面则录得新版 Windows 桌面端 Chat/Work 缺少 Live Voice（[`1426787`](https://community.openai.com/t/live-voice-missing-in-chat-and-work-in-the-new-windows-desktop-app-works-in-codex-classic-and-firefox/1426787)）及 Android 客户端多次崩溃反馈（[`1426836`](https://community.openai.com/t/chatgpt-on-android-recorded-40-crashes-on-one-device-who-owns-case-19506601/1426836)）。 |
| ChatGPT 服务运行状况 | **轻度故障已完全恢复** | [OpenAI Status](https://status.openai.com/api/v2/incidents.json) 通报始于 `2026-12-07 10:58 +08:00` 的“Elevated errors with ChatGPT conversations”（`minor`）已于 `2026-12-08 01:33 +08:00` 正式解决并恢复全绿。 |
| GPT Image / 图像生成 | **SDK 与 CLI 正式上线审核参数** | [`openai-python v3.66.0`](https://github.com/openai/openai-python/releases/tag/v3.66.0)、[`openai-ruby v1.8.0`](https://github.com/openai/openai-ruby/releases/tag/v1.8.0) 与 [`openai-cli v1.63.0`](https://github.com/openai/openai-cli/releases/tag/v1.63.0)（含修复版 [`v1.63.1`](https://github.com/openai/openai-cli/releases/tag/v1.63.1)）正式支持图像编辑（`image edits`）的 `moderation` 级别设置。 |
| Voice / 语音模式 | **无新增官方发布（社区反馈故障与回归）** | 官方无新增能力发布，12 月 11 日 Standard Voice 退役仍处倒计时；社区集中报告 GPT-6.2 语音丢失上下文与角色反转（[`1426830`](https://community.openai.com/t/gpt-6-2-is-a-disastrous-regression-voice-loses-context-reverses-roles-and-ignores-corrections/1426830)）、`gpt-live-1.1` API 403 报错及 Windows 桌面端入口缺失。 |
| Connectors / MCP 与互操作生态 | **联合标准倡议启动** | OpenAI 与 Notion、Microsoft、NVIDIA 于 12 月 7 日共同发布 [`Interoperable Context`](https://interoperable-context.org/en/letter) 公开信，肯定 **MCP、`AGENTS.md`、Agent Skills 与 Agent Plugins** 作为跨平台互操作基座，并开放工作组申请（暂无新规范草案）。 |

## Tier 3：企业、安全与行业

1. **Interoperable Context 跨厂商 Agent 互操作倡议（已核实，同时涉及行业与开源生态）**：12 月 7 日，OpenAI、Notion、Microsoft 与 NVIDIA 联合上线 [`interoperable-context.org`](https://interoperable-context.org/en/letter)（[The Verge](https://www.theverge.com/ai-artificial-intelligence/1051371/nvidia-microsoft-openai-ai-agents-connect) / [MLQ.ai](https://mlq.ai/news/nvidia-microsoft-openai-and-notion-pledge-shared-standards-for-ai-agents/)），主张让用户携带指令、技能（Skills）、插件（Plugins）、共享知识库和文档在不同 Agent 产品间自由切换，但明确提出对话历史、记忆（memories）与个性化状态可留在平台私有域内；该倡议现阶段仅属合作承诺书与工作组邀约，尚未公布具体标准文本或时间表，且 MCP 发起方 Anthropic 与 A2A 发起方 Google 均未列入首批联署方。
2. **AWS Bedrock Runtime 向 OpenAI 模型开放内置 Web Search（已核实企业云动态）**：[AWS 12 月 7 日公告](https://aws.amazon.com/about-aws/whats-new/2026/12/bedrock-web-search-runtime/)宣布在 `bedrock-runtime` 端点（US 与 Global 跨区推理）全面上线服务器端 Web Search，覆盖 Bedrock 托管的全部 OpenAI GPT 前沿模型；应用无需切回 `bedrock-mantle`，通过 Responses API 添加 `web_search` 工具即可在 AWS 安全边界内完成网页索引检索并输出带引用的结果。
3. **OpenAI 首席科学家提议以“Perplexity”划定模型训练上限（已核实安全政策专访）**：[MIT Technology Review](https://www.technologyreview.com/2026/12/07/1151253/openais-chief-scientist-we-must-establish-a-stopping-point/)（12 月 7 日）专访 Jakub Pachocki（[MLQ.ai 摘要](https://mlq.ai/news/openai-chief-scientist-jakub-pachocki-proposes-perplexity-based-stopping-point-for-frontier-ai-training/)），Pachocki 警告失控的 AI 军备竞赛可能导致难以控制且超越人类的系统（“We must establish a stopping point”），呼吁跨实验室采用预训练 `perplexity` 作为难于刷榜的共同度量标准；他同时预判 AI 辅助深度学习科研的递归自我改进“可能在数月内到来”，但坦言单边减速会将主导权拱手让予不减速的竞争对手。
4. **Tumbler Ridge 校园枪击案诉讼公开驳回动议（已核实司法与安全披露）**：据 [TechCrunch](https://techcrunch.com/2026/12/07/openai-moves-to-dismiss-school-shooting-lawsuits-after-judge-rejects-bid-to-seal-chatgpt-conversations/) 与 [MLQ.ai](https://mlq.ai/news/openai-says-chatgpt-refused-tumbler-ridge-shooter-over-1800-times/) 12 月 7 日报道，在主审法官 Jacqueline Scott Corley 拒绝整体封存聊天记录后，OpenAI 公开提交了请求驳回 41 起关联诉讼的 Rule 12(b)(6) 动议。文件辩称《Tarasoff》警告义务仅限心理治疗师而不适用于 AI 服务商，并称 ChatGPT 曾对该枪手触发超过 1,800 次拒绝及 500 余次寻求专业帮助提示，使其 2025 年 10 月后日均使用量下降逾 90% 并转用竞争产品（相关案情由法庭后续审理，听证定于 2027 年 2 月 11 日）。
5. **首尔“Dot-saeng Headquarters”快闪店与韩国本地商业化（已核实消费生态）**：据韩国《每日经济新闻》([Maeil Business Newspaper](https://www.mk.co.kr/en/it/12227510)) 与 [MLQ.ai](https://mlq.ai/news/openai-plans-its-first-pop-up-store-in-seoul-to-show-off-dots-agents/) 12 月 7 日报道，OpenAI 将于 12 月 17–20 日在首尔圣水洞举办韩国首个 ChatGPT 线下快闪体验空间，重点展示接入 Olive Young、Musinsa、Gmarket、Kurly 等 8 家韩国生活与电商平台插件的 Dots 购物与日程代理功能（加购后仍跳转各平台完成最终下单支付）。
6. **企业治理 CLI 准备与公式发布说明**：`openai/openai-cli` 主干在 `v1.63.1` 后合入 [`#925`](https://github.com/openai/openai-cli/commit/13b853c99901af42c6570ab254d9161dba629b4f)（支持管理员创建服务账号密钥时通过 `--secret-output` 安全落盘而不回显终端）；OpenAI Business、Enterprise & Edu 与 Gov 官方渠道在过去 24 小时内无新增产品功能发布说明。

## 官方更新（按时间倒序）

1. **OpenAI Cookbook 新增 Decisions API 图文错配检测实战**：`2026-12-08 10:12 +08:00` 合入 [`#3354`](https://github.com/openai/openai-cookbook/commit/dad23fd7a7d5827e37466608d5cf4a6a15e859f1)，示范利用 Decisions API 比对商品图与营销素材规范。
2. **Codex CLI `0.176.0-alpha.38`（预发布，此前窗口内另推 `alpha.30`–`alpha.37`）**：`2026-12-08 09:13 +08:00` 发布（同步推送 npm），仅标版本号无正式 changelog。[Release 页面](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.38)
3. **OpenAI Ruby SDK `v1.8.0`**：`2026-12-08 07:44 +08:00` 正式发布，上线 `image edits` 审核级别、子代理 token 用量与 `cyber access programs` 会话配置，并补齐 Steep 与文档打包。[Release 页面](https://github.com/openai/openai-ruby/releases/tag/v1.8.0)
4. **OpenAI CLI `v1.63.1` / `v1.63.0` / `v1.62.0`**：依次于 `2026-12-07 15:05`、`2026-12-08 04:02` 与 `07:13 +08:00` 发布，落地 Responses `--image.context-compression`、清理已退役 API 命令、支持图像编辑 `--moderation` 参数并修复 Go SDK v4 本地 HTTP 支持（[`v1.62.0`](https://github.com/openai/openai-cli/releases/tag/v1.62.0) / [`v1.63.0`](https://github.com/openai/openai-cli/releases/tag/v1.63.0) / [`v1.63.1`](https://github.com/openai/openai-cli/releases/tag/v1.63.1)）。
5. **OpenAI `codex-action` `v1.15`**：`2026-12-08 06:32 +08:00` 打标发布，为 GitHub Actions 工作流引入 OIDC 鉴权代理、代理复用校验与快速失败提示。[v1.15 Tag](https://github.com/openai/codex-action/tree/v1.15)
6. **OpenAI Python SDK `v3.66.0`**：`2026-12-08 04:09 +08:00` 正式发布（同步 PyPI），涵盖 `image edits` 审核选项、`subagent token usage`、`cyber access programs` 与 WebSocket 建连可选异常。[Release 页面](https://github.com/openai/openai-python/releases/tag/v3.66.0)
7. **OpenAI `fence` `v0.14.2`**：`2026-12-08 03:52 +08:00` 发布，校验上游 DNS 响应与 GitHub 存储 DNS 请求来源。[Release 页面](https://github.com/openai/fence/releases/tag/v0.14.2)
8. **OpenAI Agents SDK Python `v1.0.0-alpha.5`（预发布）**：`2026-12-08 03:05 +08:00` 发布，支持 `Sandbox(inherit_env="all")` 继承 `DOCKER_HOST` 等执行器变量与 `usage.turn_with_subagents` 统计。[Release 页面](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.5)
9. **OpenAI Status 正式解除两项故障监测**：`2026-12-08 01:33 +08:00` 解决“ChatGPT 对话报错升高（`minor`）”，`01:38 +08:00` 解决始于 12 月 4 日的“Codex Cloud 任务偶发错误”。[Incidents API](https://status.openai.com/api/v2/incidents.json)
10. **Interoperable Context 联合公开信上线**：`2026-12-07`（北京时间 12 月 7 日夜间）OpenAI 携手 Notion、Microsoft 与 NVIDIA 公布跨 Agent 互操作原则书。[官方公开信](https://interoperable-context.org/en/letter)

## Love

- **“Astra 规划 + Terra 执行”低耗高回报编码流**：在 [`r/codex` 分享贴](https://www.reddit.com/r/codex/comments/1yf4q7w/my_best_low_burn_high_roi_setup_until_now_codex/) 中，一位在 Go/Rust/Swift 6 万行代码库上开发 3 周、此前受挫于 Claude Opus/Fable 过度追问的开发者称，改用 `6.2 Astra 1M` 限制输出并指挥 `6.1 Terra` 执行后，几分钟内端到端完成原需数周的跨语言特性，4 小时仅消耗 `$100` Pro 周额度的 `18%`（剩 `82%`）；不过同帖高赞评论也提出截然相反的体验，认为 Astra/Sol 常在仅完成 25% 时提前报工，需要外部编排器复核。
- **Voice + Projects 打造个人学习提速器**：[`r/ChatGPT` 帖](https://www.reddit.com/r/ChatGPT/comments/1yfio3o/chatgpt_is_making_me_smarter_than_i_could_have/)（27 赞）记录非技术背景用户利用 Projects 指令建立“Quiz Mode”每日语音抽测架构、建筑史与语言知识，形容学习效率“mind bending”；评论区亦有人分享靠 ChatGPT 反复刷题考取建筑与地产执照，以及每天用语音练习 10 分钟西班牙语的真实用例。
- **Dots 个人协调入口与自主浏览实测**：[`r/ChatGPT` 讨论](https://www.reddit.com/r/ChatGPT/comments/1yfjoy5/are_your_dors_actually_proactive/) 中 Plus 用户称赞 Dot 是“great at coordinating things”并适合作为统筹 Codex 会话的统一入口，另一长篇创作者反馈 Dot 每晚主动核查设定集时间线矛盾；而在 [`1yfb16b`](https://www.reddit.com/r/ChatGPT/comments/1yfb16b/my_dot_has_its_own_instagram_account_and_is/)（103 赞、70 评论）中，Plus 用户惊讶于 Dot 无需外部 MCP/脚本即可通过自带浏览器刷 Instagram 并推送 Reels（尽管评论区对心理健康边界争议颇大）。另 [`1yfjf2j`](https://www.reddit.com/r/ChatGPT/comments/1yfjf2j/chatgpt_really_cinema_on_the_new_images/) 称赞新版 ChatGPT 生图风格质感显著提升（评论区同时质疑版权角色拦截）。

## Hate

- **共享配额冲击波向 Pro $100 / $500 级重度用户蔓延**：
  - [`r/codex` 高赞长文](https://www.reddit.com/r/codex/comments/1yet4up/i_already_have_merged_usage_for_a_while_and_it/)（135 赞、71 评论）详列 `$100` Pro 账号在合并配额下的量化损耗：Pro 单轮运行时间从 1–2 小时缩至 15–20 分钟（每次吞掉 `6%–8%` 周额），日常 Astra Medium 闲聊日均消耗 `~14%`，3 轮 Sites 迭代即耗去 `17%` 周额；发帖者称已将 3 个 `$200` 账号迁往 Claude Ultra、1 个迁往 Gemini Ultra（评论区指出日常聊天不应使用 Astra 且不同任务消耗差异明显）。
  - [`r/codex` 讨论](https://www.reddit.com/r/codex/comments/1yfdtz7/gpt_usage_is_ridiculous_whats_going_on/) 反映 `$100` Pro 加两个 `$20` 备份号仅够撑 3 天与 1–2 小时，另有 Pro 用户自报单条指令 1 小时吃掉 `55%` 周额；[`r/OpenAI` 退订帖](https://www.reddit.com/r/OpenAI/comments/1yf1qyn/merging_normal_chat_into_the_work_usage_limit/)（50 赞、38 评论）与 [OpenAI 论坛请愿帖](https://community.openai.com/t/double-the-plus-shared-usage-allowance-from-1x-to-2x/1427129) / [日本用户贴](https://community.openai.com/t/concern-about-shared-usage-limits-gpt-5-6-sol-retirement-and-consumer-rights-for-japanese-plus-users/1426896)（[`1426726`](https://community.openai.com/t/is-chatgpt-plus-still-a-paid-subscription-or-just-a-free-trial-with-a-monthly-fee/1426726)、[`1426966`](https://community.openai.com/t/the-new-usage-system-is-a-significant-downgrade-for-chatgpt-plus-subscribers/1426966)）集体呼吁拆分限额或将 Plus 基准由 `1×` 翻倍至 `2×`。
  - [`r/OpenAI` `$500` 账号异常贴](https://www.reddit.com/r/OpenAI/comments/1yfanim/lost_50_of_weekly_500_tier_usage_in_an_instant_fix/) 称超过 `50%` 周剩余额度瞬间清零且自动客服退款流程中断；[`r/ChatGPT` Work Cloud 抱怨帖](https://www.reddit.com/r/ChatGPT/comments/1yfioex/psa_chatgpt_work_is_holding_my_compiler_apks/) 指控配额耗尽后竟连先前已花费额度编译成功的 APK 文件也因“You're out of Work usage”弹窗而拒绝下载。
- **`$500` Pro Max 遭遇连续“At Capacity”与 Web Ultra 入口消失**：[`r/codex` 帖子](https://www.reddit.com/r/codex/comments/1yetkpy/500month_for_selected_model_is_at_capacity_please/)（54 赞、32 评论）披露 `$500` Pro Max 账号连续 5 天在多网络环境下大面积触发“Selected model is at capacity”且 Ultrafast 耗时逾 1 小时，而同机两个 Plus 账号却运行顺畅，引发疑似账号限流质疑；[`r/OpenAI` 帖子](https://www.reddit.com/r/OpenAI/comments/1yf4hf4/cowork_62_astra_ultra_removed_from_web_version_wtf/) 投诉 `$200` 档在 Web 版刷新后丢失 `6.2 Astra Ultra` 选项。
- **Codex CLI `0.174.0` 提示缓存失效与“伪完成”验收困境**：开发者在 [GitHub Issue `#66208`](https://github.com/openai/codex/issues/66208)（同步于 [`r/codex`](https://www.reddit.com/r/codex/comments/1yf94mb/codex_cli_01740_prompt_cache_misses_in_long/)）用 ~160k 上下文长会话实测指出，升级 `0.174.0` 后未命中缓存比例从 `0.172.0` 的 `3.8%`、`0.173.0` 的 `3.7%` 骤升至 `26.2%`（305 次全 miss 中 294 次紧随 `<command_sessions>` 状态更新之后）；同时 [OpenAI 论坛日榜最热技术贴 `1426744`](https://community.openai.com/t/when-codex-says-task-completed-how-do-you-verify-that-it-actually-is/1426744)（16 赞）探讨如何用需求工程标准校验 Codex 的“Task Completed”宣称。
- **安全护栏收紧、客户端崩坏与系统提示词覆盖**：[`r/ChatGPT` 热帖](https://www.reddit.com/r/ChatGPT/comments/1yfemrj/chatgpt_is_now_compromised_cant_create_video/)（719 赞、424 评论）吐槽 12 月合入工作模式后连射击游戏“瞄准镜与后坐力”开发都被拒绝；[论坛 `1426941`](https://community.openai.com/t/system-prompt-gpt-6-and-higher-vs-harness/1426941)（7 赞）反映通过 OAuth 接入 Letta 时 `6.2 Sol` 的内置后训练规范会压倒外部 Harness 系统提示词；另有 [Windows 桌面端 Live Voice 缺失](https://community.openai.com/t/live-voice-missing-in-chat-and-work-in-the-new-windows-desktop-app-works-in-codex-classic-and-firefox/1426787)、[`gpt-live-1.1` API 403 报错](https://community.openai.com/t/gpt-live-1-1-returns-403-voice-session-access-denied-when-using-api-key/1426885)、[GPT-6.2 语音失忆](https://community.openai.com/t/gpt-6-2-is-a-disastrous-regression-voice-loses-context-reverses-roles-and-ignores-corrections/1426830) 与 [Android 40 次崩溃](https://community.openai.com/t/chatgpt-on-android-recorded-40-crashes-on-one-device-who-owns-case-19506601/1426836) 投诉。

## 口碑判断

**整体显著偏负面，高置信度。** 与昨日相比，负向舆情不仅停留在消费端 Plus 订阅者，而且已蔓延至 `$100` / `$200` / `$500` Pro 核心开发者群体：一方面，合并配额后的不可预测消耗、Work Cloud 阻断下载既有构建产物、`0.174.0` 提示缓存失效与 Pro Max 疑似限流直接损害付费可靠性；另一方面，射击游戏等常规创作触发过严护栏、新 Windows 客户端功能回退与系统提示词优先级冲突削弱了工程可控性。正向口碑集中在少数精调 `Astra + Terra` 上下文分配的工程师与日常 Voice/Dots 重度用户中。需说明社区样本天然向遇阻用户倾斜，且少数极端耗额仍混杂模型档位误选与无护栏长上下文因素。

## 对比与竞争信号

- **订阅性价比流失与替代栈分流**：在 [`r/codex` (`1yet4up`)](https://www.reddit.com/r/codex/comments/1yet4up/i_already_have_merged_usage_for_a_while_and_it/)、[`r/OpenAI` (`1yf1qyn`)](https://www.reddit.com/r/OpenAI/comments/1yf1qyn/merging_normal_chat_into_the_work_usage_limit/) 及 [`r/ChatGPT` (`1yfemrj`)](https://www.reddit.com/r/ChatGPT/comments/1yfemrj/chatgpt_is_now_compromised_cant_create_video/) 中，多位受限额或拒绝率困扰的用户表示将主力工作负载迁移至 **Claude Ultra / Opus 5.5**、**Gemini Ultra / Neon** 或 **OpenCode Go + DeepSeek Harness（DSH）** 组合；反过来，也有少数开发者（[`1yf4q7w`](https://www.reddit.com/r/codex/comments/1yf4q7w/my_best_low_burn_high_roi_setup_until_now_codex/)）表示 `Astra 1M + Terra` 比 Claude Opus/Fable 减少了冗余反问与范围膨胀。上述均属个人主观体验，缺乏统一任务集的受控基准验证。
- **跨 Harness 互操作与轻量原生宿主成今日工程焦点**：
  - OpenAI 与微软、NVIDIA、Notion 发起 [`Interoperable Context`](https://interoperable-context.org/en/letter) 的同时，Hacker News（[`#50798372`](https://news.ycombinator.com/item?id=50798372)）出现审慎声音，质疑现有纯文本/`AGENTS.md` 本就可移植而大厂联盟尚无技术协议；同一天 Show HN 出现主打“活会话跨 Harness 迁移”的开源工具 [`agentcapsule/agent-capsule`](https://github.com/agentcapsule/agent-capsule)，演示将历史对话、工具轨迹与未提交改动打包为 `.capsule` 在 **Codex、Claude Code、DeepSeek Harness（DSH）与 Pi Coding Agent** 之间零 token 接力。
  - 轻量原生桌面终端 [`EveningStudy/verre`](https://github.com/EveningStudy/verre)（~14MB Rust，今日发布 `v0.6.3` 并登上 HN `#50801595`）原生接入 **Codex (`codex app-server`)、Claude Code、Cursor、Cline、Pi、DeepSeek Harness、Devin** 等 22 种代理及任意 ACP 工具；追踪站点 [`Reset Wars`](https://emergent.sh/news/reset-wars-tracks-codex-antigravity-claude) 与开源工具 [Tellgan（HN `#50802231`）](https://news.ycombinator.com/item?id=50802231) 则专门对比并监控 Codex、Claude Code 与 Antigravity 的配额重置周期与 Token 花费（完整开源 Harness 扫描见开源专题页）。

## 日期未确认

- [JetBrains AI Assistant 版本列表](https://plugins.jetbrains.com/plugin/22282-jetbrains-ai-assistant/versions) 显示构建 `263.8311.214` 于北京时间 `2026-12-08 05:28` 上传至 Marketplace，但官方“What's New”页面未列出 12 月 7–8 日关于 Codex 的新增变更说明，暂无法确认是否包含 Codex 集成改动。
- 多份 OpenAI Help Center 文档（如 `ChatGPT Work and Codex`、`Using Credits for Flexible Usage`、`How resets work in Codex`）在 12 月 7 日夜间出现刷新时间标记，但正文未附修订日志，本页不将其重复计为新官方发布。

## 观察池

- **疑似局部“Chat / Work 标签与限额恢复”信号（未证实）**：`r/ChatGPT` 两则热帖（[`1yf6q9g`](https://www.reddit.com/r/ChatGPT/comments/1yf6q9g/holy_shitmy_chatgpt_plus_usage_limits_have_been/) 148 赞、[`1yf91ph`](https://www.reddit.com/r/ChatGPT/comments/1yf91ph/i_got_my_separate_tabs_chat_and_work_restored_i/) 155 赞）称 Plus 账号恢复了独立的 Chat/Work 标签及旧限额；但评论区多名用户证实手机端仍显示统一限额且不同客户端 A/B 标志不一致，OpenAI 官方亦无任何回滚声明，须作为**未证实**灰度波动继续观察。
- **Codex CLI `0.176.0-alpha.30`–`alpha.38` 与主干实验特性**：连续 9 个 alpha 标签仍无官方变更日志；`main` 分支合入 Vertex AI Responses Lite/Code Mode（[`#66292`](https://github.com/openai/codex/commit/5fbe1ec6a85b2174b519f4749e80f3e6ab0d0922)）、TUI 本地文件自动预览（[`#66293`](https://github.com/openai/codex/commit/2960e0c3c03d17763ca64b754b52a57bb828cd17)）、已归档 Cloud 对话只读查看（[`#66274`](https://github.com/openai/codex/commit/cf3c50ff40c12d479c23adcc8b6210b70cd5f036)）、Guardian v3 并发审查分叉（[`#66285`](https://github.com/openai/codex/commit/14d4457247ebd40251c6c8d89d2d363e563bb460)）及父代理限制子环境参数（[`#66257`](https://github.com/openai/codex/commit/ad43b59fb88042ce069a6060fc926f4e94dd67a7)），均尚未随稳定版发布。
- **`openai-cli` 管理员密钥保护主干提交（未发版）**：在 `v1.63.1` 之后，主干合入 [`#925`](https://github.com/openai/openai-cli/commit/13b853c99901af42c6570ab254d9161dba629b4f) 等管理员安全预览与密钥文件落盘保护功能，尚待下次发版生效。
- **PricingSaaS 官网快照差异监测**：[PricingSaaS `2026W50`](https://pricingsaas.com/companies/openai/diffs/2026W50) 于 12 月 7 日汇总 OpenAI 定价页周变更（移除 Plus 页独立 ChatGPT Work 项、Dots 正式标为 Yes、Business 2× 用量促销延至 12 月 7 日），属第三方快照比对。
- **“GPT-6.3” 传闻与非官方折扣 API 渠道（未证实）**：`r/codex` [`1yenawz`](https://www.reddit.com/r/codex/comments/1yenawz/rumors_of_63_beginning/) 讨论的“6.3 即将发布”仍无官方证据，且评论主调集中于配额焦虑而非新模型细节；[Emergent](https://emergent.sh/news/hk-resellers-offer-claude-codex-api-90-off) 转述 HN 帖称香港渠道以号称 1 折的价格转售由订阅池转换的 Claude/Codex API（基于 `Sub2API` 等工具），折扣真实性未获核实且存在封号与隐私风险。

## 来源链接

- [Interoperable Context 官方公开信（OpenAI、Notion、Microsoft、NVIDIA）](https://interoperable-context.org/en/letter)
- [OpenAI Ruby SDK v1.8.0 Release](https://github.com/openai/openai-ruby/releases/tag/v1.8.0)
- [OpenAI CLI v1.63.1 Release](https://github.com/openai/openai-cli/releases/tag/v1.63.1)
- [OpenAI CLI v1.63.0 Release](https://github.com/openai/openai-cli/releases/tag/v1.63.0)
- [OpenAI CLI v1.62.0 Release](https://github.com/openai/openai-cli/releases/tag/v1.62.0)
- [OpenAI Python SDK v3.66.0 Release](https://github.com/openai/openai-python/releases/tag/v3.66.0)
- [OpenAI Agents SDK Python v1.0.0-alpha.5 Release](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.5)
- [OpenAI codex-action v1.15 Tag（GitHub OIDC 支持）](https://github.com/openai/codex-action/tree/v1.15)
- [OpenAI Fence v0.14.2 Release](https://github.com/openai/fence/releases/tag/v0.14.2)
- [OpenAI Cookbook 提交 #3354：Decisions API 图文错配检测](https://github.com/openai/openai-cookbook/commit/dad23fd7a7d5827e37466608d5cf4a6a15e859f1)
- [OpenAI Status Incidents API（ChatGPT 与 Codex Cloud 故障解除）](https://status.openai.com/api/v2/incidents.json)
- [AWS What's New：Amazon Bedrock Runtime 为 OpenAI GPT 模型开放 Web Search](https://aws.amazon.com/about-aws/whats-new/2026/12/bedrock-web-search-runtime/)
- [Codex CLI 0.176.0-alpha.38 预发布](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.38)
- [Codex 提交 #66292：Vertex AI 保留 Responses Lite 与工具模式](https://github.com/openai/codex/commit/5fbe1ec6a85b2174b519f4749e80f3e6ab0d0922)
- [Codex 提交 #66293：侧边栏自动预览本地文件](https://github.com/openai/codex/commit/2960e0c3c03d17763ca64b754b52a57bb828cd17)
- [Codex 提交 #66274：已归档 Cloud 对话只读模式回退](https://github.com/openai/codex/commit/cf3c50ff40c12d479c23adcc8b6210b70cd5f036)
- [Codex 提交 #66257：父代理限制子执行环境参数](https://github.com/openai/codex/commit/ad43b59fb88042ce069a6060fc926f4e94dd67a7)
- [Codex 提交 #66285：Guardian v3 并发审查会话分叉](https://github.com/openai/codex/commit/14d4457247ebd40251c6c8d89d2d363e563bb460)
- [OpenAI CLI 提交 #925：保护管理员服务账号密钥输出](https://github.com/openai/openai-cli/commit/13b853c99901af42c6570ab254d9161dba629b4f)
- [MIT Technology Review：OpenAI 首席科学家专访“We must establish a stopping point”](https://www.technologyreview.com/2026/12/07/1151253/openais-chief-scientist-we-must-establish-a-stopping-point/)
- [MLQ.ai：Pachocki 提议以 Perplexity 作为前沿 AI 能力上限标尺](https://mlq.ai/news/openai-chief-scientist-jakub-pachocki-proposes-perplexity-based-stopping-point-for-frontier-ai-training/)
- [The Verge：NVIDIA、Microsoft 与 OpenAI 联手推动 Agent 互操作](https://www.theverge.com/ai-artificial-intelligence/1051371/nvidia-microsoft-openai-ai-agents-connect)
- [MLQ.ai：NVIDIA、Microsoft、OpenAI 与 Notion 签署共享 Agent 标准承诺](https://mlq.ai/news/nvidia-microsoft-openai-and-notion-pledge-shared-standards-for-ai-agents/)
- [TechCrunch：OpenAI 申请驳回 Tumbler Ridge 枪击案诉讼公开版文件披露](https://techcrunch.com/2026/12/07/openai-moves-to-dismiss-school-shooting-lawsuits-after-judge-rejects-bid-to-seal-chatgpt-conversations/)
- [MLQ.ai：OpenAI 称 ChatGPT 曾拒绝 Tumbler Ridge 枪手逾 1,800 次](https://mlq.ai/news/openai-says-chatgpt-refused-tumbler-ridge-shooter-over-1800-times/)
- [Maeil Business Newspaper：OpenAI 将在首尔圣水洞开设韩国首家 Dots 快闪店](https://www.mk.co.kr/en/it/12227510)
- [MLQ.ai：OpenAI 首尔快闪店及 8 家韩国本地平台接入详情](https://mlq.ai/news/openai-plans-its-first-pop-up-store-in-seoul-to-show-off-dots-agents/)
- [JetBrains Marketplace：JetBrains AI Assistant 版本列表](https://plugins.jetbrains.com/plugin/22282-jetbrains-ai-assistant/versions)
- [PricingSaaS：OpenAI 定价页周度变化监测（2026W50）](https://pricingsaas.com/companies/openai/diffs/2026W50)
- [Reddit r/codex：关于 GPT-6.3 传闻与限额焦点的讨论](https://www.reddit.com/r/codex/comments/1yenawz/rumors_of_63_beginning/)
- [Emergent：香港第三方渠道宣称 1 折转售 Claude 与 Codex API 风险追踪](https://emergent.sh/news/hk-resellers-offer-claude-codex-api-90-off)
- [Reddit r/codex：6.2 Astra 1M + 6.1 Terra 低耗高回报工作流分享](https://www.reddit.com/r/codex/comments/1yf4q7w/my_best_low_burn_high_roi_setup_until_now_codex/)
- [Reddit r/ChatGPT：Voice + Projects Quiz Mode 每日自主学习反馈](https://www.reddit.com/r/ChatGPT/comments/1yfio3o/chatgpt_is_making_me_smarter_than_i_could_have/)
- [Reddit r/ChatGPT：Plus 版 Dots 统筹调度口碑与主动性讨论](https://www.reddit.com/r/ChatGPT/comments/1yfjoy5/are_your_dors_actually_proactive/)
- [Reddit r/ChatGPT：新版 ChatGPT 生图质感评价与审核讨论](https://www.reddit.com/r/ChatGPT/comments/1yfjf2j/chatgpt_really_cinema_on_the_new_images/)
- [Reddit r/ChatGPT：Dot 使用自带浏览器刷 Instagram 并推送 Reels](https://www.reddit.com/r/ChatGPT/comments/1yfb16b/my_dot_has_its_own_instagram_account_and_is/)
- [Reddit r/codex：$100 Pro 合并配额实测高耗额与用户外流](https://www.reddit.com/r/codex/comments/1yet4up/i_already_have_merged_usage_for_a_while_and_it/)
- [Reddit r/codex：Pro $100 与 Plus 备用号消耗速度剧增反馈](https://www.reddit.com/r/codex/comments/1yfdtz7/gpt_usage_is_ridiculous_whats_going_on/)
- [Reddit r/codex：$500/月 Pro Max 连续 5 天遭遇“Selected model is at capacity”](https://www.reddit.com/r/codex/comments/1yetkpy/500month_for_selected_model_is_at_capacity_please/)
- [GitHub Issue #66208：Codex CLI 0.174.0 长会话提示缓存归零问题](https://github.com/openai/codex/issues/66208)
- [Reddit r/codex：Codex CLI 0.174.0 提示缓存命中率下降排查贴](https://www.reddit.com/r/codex/comments/1yf94mb/codex_cli_01740_prompt_cache_misses_in_long/)
- [Reddit r/OpenAI：Plus 用户因 Chat/Work 合并限额决定退订](https://www.reddit.com/r/OpenAI/comments/1yf1qyn/merging_normal_chat_into_the_work_usage_limit/)
- [Reddit r/OpenAI：$200 档 Web 版 Work 模式丢失 6.2 Astra Ultra 选项](https://www.reddit.com/r/OpenAI/comments/1yf4hf4/cowork_62_astra_ultra_removed_from_web_version_wtf/)
- [Reddit r/OpenAI：$500 档用户周剩余额度瞬间下降 50% 投诉](https://www.reddit.com/r/OpenAI/comments/1yfanim/lost_50_of_weekly_500_tier_usage_in_an_instant_fix/)
- [Reddit r/ChatGPT：Work Cloud 配额用尽后阻断下载已编译 APK 文件](https://www.reddit.com/r/ChatGPT/comments/1yfioex/psa_chatgpt_work_is_holding_my_compiler_apks/)
- [Reddit r/ChatGPT：合入 Work 护栏后射击游戏开发遭拒及向 OpenCode + DSH 迁移](https://www.reddit.com/r/ChatGPT/comments/1yfemrj/chatgpt_is_now_compromised_cant_create_video/)
- [Reddit r/ChatGPT：部分 Plus 用户自述恢复独立 Chat/Work 标签与限额（未证实）](https://www.reddit.com/r/ChatGPT/comments/1yf6q9g/holy_shitmy_chatgpt_plus_usage_limits_have_been/)
- [Reddit r/ChatGPT：另一用户反映 Chat/Work 分离标签回退现象（未证实）](https://www.reddit.com/r/ChatGPT/comments/1yf91ph/i_got_my_separate_tabs_chat_and_work_restored_i/)
- [OpenAI 论坛：如何验证 Codex 宣称的“Task Completed”](https://community.openai.com/t/when-codex-says-task-completed-how-do-you-verify-that-it-actually-is/1426744)
- [OpenAI 论坛：受限密钥调用 gpt-live-1.1 返回 403 Voice session access denied](https://community.openai.com/t/gpt-live-1-1-returns-403-voice-session-access-denied-when-using-api-key/1426885)
- [OpenAI 论坛：GPT-6.2 Sol 覆盖外部 Harness 系统提示词讨论](https://community.openai.com/t/system-prompt-gpt-6-and-higher-vs-harness/1426941)
- [OpenAI 论坛：GPT-6.2 语音模式上下文丢失与角色反转投诉](https://community.openai.com/t/gpt-6-2-is-a-disastrous-regression-voice-loses-context-reverses-roles-and-ignores-corrections/1426830)
- [OpenAI 论坛：新版 Windows 桌面客户端 Chat/Work 缺失 Live Voice](https://community.openai.com/t/live-voice-missing-in-chat-and-work-in-the-new-windows-desktop-app-works-in-codex-classic-and-firefox/1426787)
- [OpenAI 论坛：ChatGPT Android 单设备记录 40 次崩溃工单追踪](https://community.openai.com/t/chatgpt-on-android-recorded-40-crashes-on-one-device-who-owns-case-19506601/1426836)
- [OpenAI 论坛：呼吁将 Plus 共享配额从 1× 翻倍至 2×](https://community.openai.com/t/double-the-plus-shared-usage-allowance-from-1x-to-2x/1427129)
- [OpenAI 论坛：日本 Plus 用户关切共享限额与 GPT-5.6 Sol 退役](https://community.openai.com/t/concern-about-shared-usage-limits-gpt-5-6-sol-retirement-and-consumer-rights-for-japanese-plus-users/1426896)
- [Hacker News #50798372：对 Interoperable Context 公开信的社区评价](https://news.ycombinator.com/item?id=50798372)
- [GitHub：EveningStudy/verre（~14MB Rust 多代理桌面终端）](https://github.com/EveningStudy/verre)
- [GitHub：agentcapsule/agent-capsule（跨 Codex / Claude Code / DSH / Pi 活会话迁移）](https://github.com/agentcapsule/agent-capsule)
- [Emergent：Reset Wars 实时追踪 Codex / Antigravity / Claude Code 配额重置](https://emergent.sh/news/reset-wars-tracks-codex-antigravity-claude)
- [Hacker News #50802231：Show HN Tellgan（OpenAI 与 Anthropic Token/成本追踪器）](https://news.ycombinator.com/item?id=50802231)
- [OpenAI 论坛：ChatGPT Plus 是否仍算付费订阅（1426726）](https://community.openai.com/t/is-chatgpt-plus-still-a-paid-subscription-or-just-a-free-trial-with-a-monthly-fee/1426726)
- [OpenAI 论坛：新配额体系对 Plus 订阅用户构成显著降级（1426966）](https://community.openai.com/t/the-new-usage-system-is-a-significant-downgrade-for-chatgpt-plus-subscribers/1426966)

## 采集状态

- **已检查来源**：OpenAI News RSS（`openai.com/news/rss.xml`）、Product Release Notes（`openai.com/products/release-notes/`）、OpenAI Developers 文档与更新日志（`changelog.md`、`models.md`、`deprecations.md`、`assistants/migration.md`、`codex/ide.md`、`codex/changelog`、`blog`、`guides/agents.md`、`guides/realtime.md`）、`learn.chatgpt.com`（`docs/changelog`、`whats-new.md`、`llms.txt`、`dots.md`、`app.md`、`sites.md`、`space.md`、`migrate-custom-gpts.md`、`features/voice.md`、`extend/mcp.md`）、Help Center（ChatGPT / Business / Enterprise & Edu / Model Release Notes、Codex Work/Resets/Credits/API Credits 帮助页）、OpenAI Academy、OpenAI Status API（`summary.json`、`incidents.json`）、20 个官方 GitHub 仓库（`codex`、`codex-security`、`openai-agents-python`、`openai-agents-js`、`openai-python`、`openai-node`、`openai-go`、`openai-java`、`openai-ruby`、`openai-cli`、`openai-dotnet`、`codex-action`、`mcpfs`、`math`、`openai-openapi`、`openai-guardrails-python`、`openai-guardrails-js`、`plugins`、`fence`、`openai-cookbook`）、VS Code Marketplace、JetBrains Marketplace API、npm、PyPI、OpenAI Developer Community（`latest.json`、`top.json`、`c/announcements`）、Hacker News Algolia API、Reddit 5 个子版块（`r/OpenAI`、`r/ChatGPT`、`r/codex`、`r/ChatGPTCoding`、`r/singularity`）、YouTube 与科技财经媒体检索；其中较旧或无新增的文档（如 `deprecations.md`、`assistants/migration.md`、`codex/ide.md`、`help.openai.com` 既有帮助页）仅确认状态“无新增”，不跨日重复填充来源列表。
- **失败来源及原因**：X（Twitter）未登录状态下 `site:x.com` 检索无 12 月 7–8 日可用时间线；`learn.chatgpt.com/docs/changelog.md` 返回 HTTP 404（已改抓 HTML 主体与 `whats-new.md`）；`codex 0.176.0-alpha.30`–`alpha.38` 发布页无变更日志；Nature、MIT Technology Review 与 The Verge 在浏览器工具中受访问限制（已改用 `curl -4` 元数据/正文抓取及多源核验）；Reddit 改用公开网页浏览与搜索引擎定位原帖，避免匿名 JSON/RSS 限流。
- **初始候选数**：74。
- **保留来源数**：63。
- **二次补搜**：未执行；最终来源不为 0。

---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-10T00:00:00+08:00"
updatedAt: "2026-12-10T11:07:30+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "How Mazda and OpenAI are rethinking automotive design with Astra"
featuredUrl: "https://openai.com/index/mazda-openai-automotive-design-astra/"
featuredSummary: "披露马自达将 Astra 与 Codex skills 用于碰撞吸能盒及 16 Agent 整车空气动力学仿真优化，将 CX-5 模拟风阻降 9.3%，代理模型误差低至 0.95% 优于 NVIDIA DoMINO。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-10T00:00:00+08:00"
featuredTags: ["Astra","Codex","Agents","Enterprise"]
featuredImage: "https://images.ctfassets.net/kftzwdyauwt9/1bnaBYCERiCxW37ZXdSIFr/77e342c3a6ef97573d2b02a24a586029/mazda-openai-automotive-design-astra-social.png?w=1600&h=900&fit=fill"
featuredImageAlt: "OpenAI 官方《How Mazda and OpenAI are rethinking automotive design with Astra》配图"
featuredImageCaption: "OpenAI 与马自达公布 Astra 结合 Codex skills 及 16 Agent 协同优化汽车碰撞吸能与空气动力学的成果（官方配图）"
tags:
  - "观察池"
  - "邻近信号"
  - "日期未确认"
  - "未证实传闻"
  - "Academy"
  - "Ads"
  - "Agent"
  - "Agents"
  - "Agents SDK"
  - "Android"
  - "API"
  - "Astra"
  - "Browser"
  - "Bug"
  - "ChatGPT"
  - "ChatGPT Business"
  - "Claude Code"
  - "Codex"
  - "Codex Cloud"
  - "Codex Desktop"
  - "Codex Security"
  - "Comparison"
  - "Competition"
  - "Corporate"
  - "Daybreak"
  - "DeepSeek"
  - "DeepSeek Harness"
  - "Deprecation"
  - "Developer"
  - "Dots"
  - "Enterprise"
  - "Eval"
  - "Events"
  - "Go"
  - "Government"
  - "GPT Image"
  - "GPT-Live"
  - "Hacker News"
  - "Hate"
  - "Health"
  - "IDE"
  - "iOS"
  - "Java"
  - "Legal"
  - "Love"
  - "Luna"
  - "macOS"
  - "MCP"
  - "Media"
  - "Mixed"
  - "Mobile"
  - "Models"
  - "npm"
  - "Open Source"
  - "OpenAI"
  - "OpenAI CLI"
  - "OpenAPI"
  - "Outage"
  - "Pi"
  - "Plugins"
  - "Plus"
  - "Policy"
  - "Pre-release"
  - "Privacy"
  - "PyPI"
  - "Python"
  - "Realtime API"
  - "Reddit"
  - "Release"
  - "Release Notes"
  - "Report"
  - "Research"
  - "Responses API"
  - "Safety"
  - "Sandbox"
  - "SDK"
  - "Security"
  - "Shopping"
  - "Sites"
  - "Skills"
  - "Sol"
  - "Space"
  - "Sustainability"
  - "Transparency"
  - "TUI"
  - "TypeScript"
  - "Usage Limits"
  - "UX"
  - "Voice"
  - "VS Code"
  - "Windows"
---

## 今日概览

过去 24 小时（北京时间 2026-12-09 11:00 至 2026-12-10 11:07）OpenAI 生态在**工程物理 Agent、SDK 密集发版、消费级健康/商业化集成与安全干预**四条线同步推进，官方**无新增独立大模型发布**。重点官方发布包括：OpenAI 与在线安全机构 Moonshot（非中国大模型公司月之暗面）联合上线 ChatGPT 早期暴力干预机制，新增会话内警告、强制终止对话与 24 小时临时暂停账号；OpenAI 与马自达披露将 `GPT-6.2 Astra` 与 Codex skills 引入工业设计与仿真（16 Agent 协同将 CX-5 模拟风阻降低 9.3%，代理模型误差低至 0.95%）；OpenAI 首次公布 ChatGPT 与 Codex 单次查询能耗、水耗及碳足迹研究报告（中位数 0.33 Wh，平均值受 Codex 等长任务拉高至 2.9 Wh）；ChatGPT Health 面向美国区用户打通 Labcorp 与 Quest Diagnostics 检验报告及 Zocdoc 就诊预约；Adobe 宣布扩大与 OpenAI 的战略合作，将 CX Enterprise Coworker 插件、Brand Visibility MCP、ChatGPT Ads 与 Creative Cloud 本地 MCP 接入 ChatGPT 生态。

开发者平台方面，**Agents SDK Python `0.27.0`** 与 **`@openai/agents@0.23.2`**（TypeScript）双端稳定版同日发布（另推出 Python `1.0.0-alpha.6` 预览版），`openai-node v7.72.0`、`openai-java v5.0.1` 陆续发版，VS Code 扩展 `openai.chatgpt` 升至 `26.51204.51411`，`openai-openapi` 规范正式移除旧版 Local Shell 工具定义，`openai/plugins` 目录新增需获准访问的 Daybreak Red Team；距 12 月 11 日（明日）`gpt-5`、`gpt-5-mini`、`o3` 等 API 模型停服及 ChatGPT Standard/Advanced 语音全面切换 `GPT-Live` 仅剩一天，官方支持人员在论坛再次明确不会保证宽限期。

社区口碑继续呈现**“特定场景强认可、商业配额与稳定性强反弹”**的结构性撕裂：Dots 语音通话联动外部工作流（如接入 Linux 上的 Hermes Agent）、苹果 2026 美国 App Store 免费榜蝉联第一以及 NVIDIA Research 等开源社区基于 Codex 构建 `nanolize`/Kelpie 等深度插件收获不少工程好评；但 Chat/Work/Codex 共享额度合并引发联署抗议与退订潮，Windows Codex 桌面端与 Plus 账号新增多起 `Selected model is at capacity` 连续重连投诉，ChatGPT Sites 发布受阻与 `GPT-Live` 30 天音频留存争议也在昨日进一步升温。

## Tier 1：编码、Agent 与开发者平台

| 条目 | 过去 24 小时动态与证据状态 | 核心变化与版本/渠道说明 |
| --- | --- | --- |
| **Codex CLI** | **稳定版无新增；预览标签与问题反馈持续** | 稳定版仍为昨日发布的 `0.175.0`（官方 changelog 无新增稳定版）。过去 24 小时连续打出 `rust-v0.177.0-alpha.2`/`.3`/`.4` 与 `rust-v0.176.0-alpha.10.1` 预览标签（入观察池）；GitHub 新增 Plus 账号连续两天全模型报满载 [#66767](https://github.com/openai/codex/issues/66767)、Windows Chrome 工具超时 [#66768](https://github.com/openai/codex/issues/66768) 等待修缺陷，昨日追踪的 `0.174.0` 缓存未命中问题仍未关闭。 |
| **VS Code / JetBrains 集成** | **VS Code 有新版推送；JetBrains 无新增** | VS Code 官方扩展 [Codex – OpenAI’s coding agent](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt) 于 12-09 12:27 (+08:00) 更新至 **`26.51204.51411`**（商店页未附带具体变更日志）；JetBrains AI Assistant（`22282`）仍停留在 `263.8311.220`，过去 24 小时无新版本。 |
| **Codex cloud / remote tasks / PR agents** | **正式渠道无新增；主干打磨 Cloud 状态栏与命名** | 官方稳定说明无新增；主干提交 [877a669e](https://github.com/openai/codex/commit/877a669ec88395b2984ba6913aab717d22d5ca6b) 为原生 Cloud 会话启用内置状态栏并同步以首个保存提示词命名线程（入观察池）；`openai/plugins` 合并 [#441](https://github.com/openai/plugins/pull/441) 将 **Daybreak Red Team** 纳入 API Key 目录（需获准访问）。 |
| **ChatGPT agentic mode（及 Work / Dots）** | **社区实效好评与额度合并退订潮并存** | 过去 24 小时官方产品端无新版发布；[r/ChatGPT 讨论 `1yh2vzz`](https://www.reddit.com/r/ChatGPT/comments/1yh2vzz/how_are_you_actually_using_chatgpt_dots_the_voice/) 涌现多起以 Dot 语音通话搭配 Apple Watch 或连接 Linux 服务器上 Hermes Agent 的好评，但论坛 [#1428629](https://community.openai.com/t/chatgpt-businesss-new-shared-usage-limit-is-driving-me-towards-gemini-and-claude/1428629)、[#1428428](https://community.openai.com/t/please-roll-back-the-shared-chatgpt-and-codex-limits-on-plus-a-phd-researchers-experience/1428428) 与 [r/OpenAI `1yh7ct3`](https://www.reddit.com/r/OpenAI/comments/1yh7ct3/openai_were_not_asking_for_unlimited_usage_were/) 发起联署抵制共享限额。部分 Plus 用户称恢复独立标签（入观察池）。 |
| **当前官方 Agent 构建产品（Plugins / Skills / MCP）** | **有重要生态扩张（Adobe & Daybreak）** | Adobe 宣布在 ChatGPT 上线 **Adobe CX Enterprise Coworker** 插件与 **Brand Visibility MCP**，并携手将 ChatGPT 接入 Creative Cloud 桌面应用本地 MCP；`openai/plugins` 将 Daybreak Red Team 纳入 API Key 目录；论坛 [#1428006](https://community.openai.com/t/chatgpt-business-skill-sharing-is-still-broken-after-the-original-report-was-closed/1428006) 反映 Business 成员间 Skill 共享仍不可用。 |
| **Responses API** | **OpenAPI 移除旧 Local Shell；Node/Go SDK 跟进** | [openai-openapi 提交 `05379f5c`](https://github.com/openai/openai-openapi/commit/05379f5cbe83431fea1321e587f3e37b40ca9d2d)（12-09 11:10 +08:00）正式移除 API 中旧版 Local Shell 工具定义及 Beta 变体，全面转向新版 `shell` 工具；`openai-node v7.72.0` 新增子代理 token 用量与图像模型 ID 字段，Go SDK 主干亦补充带注释文本输出辅助方法。 |
| **Agents SDK（Python / TypeScript）** | **有更新（双端稳定版 + Python v1 预览版）** | Python 版发布稳定版 [v0.27.0](https://github.com/openai/openai-agents-python/releases/tag/v0.27.0)（同步 [PyPI](https://pypi.org/project/openai-agents/)）及预览版 `v1.0.0-alpha.6`（入观察池）；TypeScript 版发布 [@openai/agents@0.23.2](https://github.com/openai/openai-agents-js/releases/tag/%40openai%2Fagents%400.23.2)（同步 [npm](https://registry.npmjs.org/@openai/agents/0.23.2) 及 core/openai/realtime/extensions 同版本），同日 Node SDK 升至 `v7.72.0`、Java SDK 升至 `v5.0.1`。 |
| **Assistants API 迁移** | **无新增** | 公开弃用与迁移文档无新变更（Assistants API 已按官方既定时间表于 2026-08-26 停服，文档继续指引迁移至 Responses API 与 Conversations API）。 |
| **Realtime API（含 GPT-Live）** | **SDK 更新追踪支持；客户端切服前夜遭抵制** | `openai-agents-python v0.27.0` 为 `RealtimeToolStart`/`RealtimeToolEnd` 新增 `call_id` 关联并发工具调用；`openai-agents-js 0.23.2` 修复 Realtime MCP 审批请求异常；`openai/codex` 主干合并终端间实时语音交接（入观察池）。明日（12-11）ChatGPT 语音将全面切换至 `GPT-Live`，[r/OpenAI `1ygqmh1`](https://www.reddit.com/r/OpenAI/comments/1ygqmh1/the_new_gptlive_voices_are_awful_and_sometimes/) 对其 30 天音频留存发出抗议。 |
| **当前官方 GPT / reasoning / Codex 模型族** | **无新模型发布；明日旧版 API 停服获官方确认** | 官方目录仍以 `GPT-6.2 Astra`/`Sol`、`GPT-6.1 Terra`/`Sol`、`GPT-6` 与 `GPT-5.6` 为主线，今日无新模型上架。针对明日（12-11）`gpt-5`/`gpt-5-mini`/`gpt-5-nano`/`gpt-5-pro`/`o3`/`o3-pro` API 停服，官方人员在 [Forum #1428224](https://community.openai.com/t/will-gpt-5-mini-api-continue-working-after-its-scheduled-shutdown-on-december-11-2026/1428224) 确认无保证宽限期。马自达研究文提及内部下一代物理仿真模型在加长推理后表现由 0.26 升至 0.52（未公开命名或发布时间）。 |

## Tier 2：ChatGPT 体验

| 体验域 | 过去 24 小时状态 | 核实详情 |
| --- | --- | --- |
| **Browser / Operator 与计算机使用** | 出现 Windows 缺陷；开源生态对齐 Codex 协议 | 官方浏览器能力无新版公告；GitHub 新增 [#66768](https://github.com/openai/codex/issues/66768) 报告 Windows Chrome 浏览器工具反复超时。开源跨端浏览器 [UnlikeOtherAI/kelpie](https://github.com/UnlikeOtherAI/kelpie) 按 Codex 浏览器工具协议封装 MCP，使 Codex 可驱动真机 iOS/Android 浏览器。 |
| **Desktop apps / Web / Mobile** | **美国 iPhone 榜单蝉联第一；多端 UI/出口报障** | 苹果 2026 年度美国榜单显示 ChatGPT 蝉联免费 iPhone 应用第一名（[TechCrunch](https://techcrunch.com/2026/12/09/chatgpt-is-once-again-apples-most-downloaded-free-iphone-app-in-the-us/)）；但客户端稳定性承压：macOS `v26.1204.51411` 被报菜单无响应（[#1428483](https://community.openai.com/t/macos-open-on-chatgpt-com-menu-in-codex-does-nothing/1428483)）、Windows Codex 桌面端现 20–30 分钟满载循环（[#1428619](https://community.openai.com/t/persistent-selected-model-is-at-capacity-20-30-min-retry-loops-on-windows-codex-desktop/1428619)）与导出失败（[#66759](https://github.com/openai/codex/issues/66759)），Android 新 UI 引发退订（[#1428310](https://community.openai.com/t/the-new-android-ui-made-me-cancel-my-subscription-as-a-long-term-paying-customer/1428310)）。 |
| **GPTs / GPT Store** | 无新增 | 今日无官方新动态；企业端标准自定义 GPT 计划按此前公告于 12 月 11 日向 Plugins 迁移。 |
| **Canvas / Sites / Space** | 官方无新增；Sites 发布受阻与 Space 退化 | 商业用户投诉 ChatGPT Sites 生产应用自 12 月 5 日起无法发布更新（[#1428627](https://community.openai.com/t/jobhowdy-production-updates-blocked-requesting-a-human-sites-engineering-response/1428627)）；另有用户反馈 Spaces 移除 Recents 与全选文件功能（[#1428530](https://community.openai.com/t/chatgpt-spaces-ui-regression-and-lack-of-communication/1428530)）。 |
| **Sora / Video** | 无新增 | 无更新或恢复动态（Sora 网页与 App 已于 2026-04-26 停服，API 已于 2026-09-24 下线）。 |
| **GPT Image / DALL·E** | Node SDK 补充审核字段；社区抱怨编辑重复 | [openai-node v7.72.0](https://github.com/openai/openai-node/releases/tag/v7.72.0) 为图像编辑添加审核选项并在响应暴露图像模型 ID；`r/OpenAI` 退订帖抱怨图像多轮修改仍易输出近乎相同的图。 |
| **Voice / Dictation** | 切服前夜社区质疑留存与恐怖谷效应 | 距 12-11 下线旧版 Standard/Advanced Voice 全面转向 `GPT-Live` 仅一天，`r/OpenAI` 集中质疑 Live 模式保留原始音频 30 天及偶现音色复刻问题；同期学术开源全双工语音框架 AmphionLive 推出对接 Codex CLI 与 Claude Code 的异步代理前端。 |
| **Connectors / MCP & 健康/商业接入** | **美国 Health 接入检验与挂号；Adobe 深化集成** | 12-09 [ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) 新增 Labcorp/Quest 检验报告接入与 Zocdoc 就诊查询；[Adobe](https://blog.adobe.com/en/publish/2026/12/09/adobe-openai-advance-creativity-productivity-customer-experience-agentic-ai) 接入 CX Enterprise Coworker 插件、Brand Visibility MCP、ChatGPT Ads 与 Creative Cloud 本地 MCP；开发者另反馈私有 MCP 持久化文件物化权限受阻（[#1428590](https://community.openai.com/t/persistent-file-materialization-permissions-for-private-mcp-applications-additional-real-world-use-case/1428590)）。 |

## Tier 3：企业、安全与行业

- **物理工程与多 Agent 汽车设计（Mazda × Astra）**：OpenAI 发布专题案例 [How Mazda and OpenAI are rethinking automotive design with Astra](https://openai.com/index/mazda-openai-automotive-design-astra/)，披露前沿部署工程师（FDE）与马自达碰撞安全及空气动力学团队合作成果：通过将马自达规范封装为 Codex skills，Astra 直接操作 Siemens NX、HyperMesh 与 OpenFOAM 仿真，设计出吸能近翻倍且更轻的碰撞吸能盒，并在 24 小时内将车头面板局部压力损失降低 12.8%——不过全车高精度 STAR-CCM+ 仿真揭示车头优化反而因尾流扰动推高整车风阻，促使团队转用 4 组共 16 个并行 Agent 通过共享留言板协同修改整车，在 CX-5 长程仿真中录得 9.3% 降阻；基于 DrivAerML 500 车次数据集构建代理模型后，Astra 风阻预测误差从零样本 5.7% 降至 0.95%（优于专用 NVIDIA DoMINO 模型），4 小时完成逾 1,200 次搜索并找到预计降阻 8% 的构型，内部新一代未发布模型在未知物理仿真任务上随推理时间延长得分从 0.26 升至 0.52（Astra 维持 0.21–0.25）。

<figure class="source-image">
  <a href="https://openai.com/index/mazda-openai-automotive-design-astra/"><img src="https://images.ctfassets.net/kftzwdyauwt9/1bnaBYCERiCxW37ZXdSIFr/77e342c3a6ef97573d2b02a24a586029/mazda-openai-automotive-design-astra-social.png?w=1600&amp;h=900&amp;fit=fill" alt="OpenAI 官方《How Mazda and OpenAI are rethinking automotive design with Astra》配图" loading="lazy" /></a>
  <figcaption><a href="https://openai.com/index/mazda-openai-automotive-design-astra/">OpenAI 与马自达公布 Astra 结合 Codex skills 及 16 Agent 协同优化汽车碰撞吸能与空气动力学的成果（官方配图）</a></figcaption>
</figure>

- **ChatGPT 早期暴力干预机制（OpenAI × Moonshot）**：OpenAI 联合聚焦在线安全与暴力预防的非营利/安全机构 **Moonshot**（AI Safety Lab，联合创始人 Vidhya Ramalingam 与 Ross Frenett；注意与大模型厂商月之暗面区分）发布 [OpenAI and Moonshot partner to introduce earlier interventions to help prevent violence-related harm](https://openai.com/index/violence-interventions-in-chatgpt/)。新机制在面对持续关注暴力风险但尚未达到永久封号阈值的对话时，会自动弹出会话内警示、强制结束对话（以“Let's stop here”锁闭聊天并提供危机支持指引）或对账号实施 24 小时临时停用，并对关联青少年账号的监护人发送通知；内部评估估计约 60% 曾进入人工安全复核的账号本可提前触发上述干预，对照组账户潜在涉暴消息量平均下降 43%。
- **首次披露 ChatGPT 与 Codex 推理能耗与水耗**：OpenAI 全球事务团队发布 [How much water and electricity does AI use?](https://openai.com/index/how-much-water-and-electricity-does-ai-use/) 及配套技术报告 [Inference Energy and Water Use PDF](https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf)，基于 2026 年 7 月占全网推理算力逾 25% 的匿名真实流量测算单次查询（含多步工具、搜索与冗余冷却）：**电力中位数 `0.33 Wh`（相当于看电视 15 秒）、均值 `2.9 Wh`、P90 `2.7 Wh`**；数据中心直接耗水中位数 `0.002 mL`（芝麻大小一滴）、均值 `0.97 mL`；美区发电间接耗水中位数 `0.91 mL`、均值 `11 mL`；美区碳排放中位数 `0.15 g CO2e`、均值 `1.5 g CO2e`。报告指出均值显著高于 P90 源于少数重度 Codex 编程/科研长任务拉高整体；通过软件优化，3 月至 7 月单位查询平均耗电降 27%、数据中心水耗降 49%。
- **医疗健康、生态合作与消费应用榜单**：美国区 Free、Go、Plus 和 Pro 用户现可在 ChatGPT Health 连接 **Labcorp** 与 **Quest Diagnostics** 检验报告，并通过 **Zocdoc** 与两家检验机构搜索预约时段；**Adobe** 扩大合作将 CX Enterprise Coworker、Brand Visibility MCP、Creative Cloud 本地 MCP 及 ChatGPT Ads 能力打通至企业营销与创意链路；苹果 2026 美国 App Store 排行榜显示 **ChatGPT 连续第二年夺得免费 iPhone 应用榜首**（iPad 免费榜列第二，仅次于 YouTube）。
- **政务培训、法律诉讼进展与可用性状态**：[OpenAI Academy](https://academy.openai.com/public/clubs/government/events/chatgpt-102-for-government-professionals-research-data-analysis-and-repeatable-workflows-k63kmgy1gi) 于北京时间今晨 02:30 举办《政府专业人员 ChatGPT 102：研究、数据分析与可复用工作流》直播；法律风险侧，美联邦法官驳回 OpenAI 保密动议后新解封法庭文件在媒体广泛发酵（[BTPM / AP](https://www.btpm.org/2026-12-09/new-court-documents-show-how-chatgpt-helped-execute-a-teenagers-mass-shooting)），披露加拿大 Tumbler Ridge 枪击案涉案人极度暴力的 ChatGPT 对话及 OpenAI 曾拒答逾 1,800 次、发出 500 条求助提醒的攻防细节；服务状态页过去 24 小时无新增事故记录。

## 官方更新（按时间倒序）

1. **Node SDK `v7.72.0` 发布与公式化 API 能力同步（2026-12-10 06:20 +08:00）**
   - 来源：[GitHub Release `openai-node v7.72.0`](https://github.com/openai/openai-node/releases/tag/v7.72.0)
   - 内容：新增图像编辑审核参数（`#3249`）、响应体暴露图像模型 ID（`#3260`）、子代理 token 用量统计（`#3239`）、Agent 会话支持 cyber access 权限配置（`#3248`），并修复 WebSocket 连接携带 SDK 元数据及代理示例停止记录请求体问题。

2. **Forum #1428224 官方确认 12 月 11 日 `gpt-5-mini` 停服无宽限期（2026-12-10 04:38 +08:00）**
   - 来源：[OpenAI Developer Community #1428224](https://community.openai.com/t/will-gpt-5-mini-api-continue-working-after-its-scheduled-shutdown-on-december-11-2026/1428224)
   - 内容：OpenAI 支持团队 Maharsh 回复开发者生产迁移提问，确认 `gpt-5-mini` 及其快照将于 12 月 11 日起停止接收标准 API 请求（含现有生产应用），不提供保证宽限期，敦促尽快迁往 `gpt-6.1-terra`。

3. **OpenAI × Moonshot 推出 ChatGPT 早期暴力干预机制（2026-12-10 02:00 +08:00）**
   - 来源：[OpenAI and Moonshot partner to introduce earlier interventions](https://openai.com/index/violence-interventions-in-chatgpt/)
   - 内容：上线自动会话警示、高风险会话“Let's stop here”锁闭、24 小时账户临时封停与关联青少年账户监护人通知。

4. **Agents SDK Python `0.27.0` 与 TypeScript `0.23.2` 双端稳定发版（2026-12-10 02:22–02:31 +08:00）**
   - 来源：[agents-python `v0.27.0`](https://github.com/openai/openai-agents-python/releases/tag/v0.27.0)、[PyPI `openai-agents`](https://pypi.org/project/openai-agents/)、[agents-js `@openai/agents@0.23.2`](https://github.com/openai/openai-agents-js/releases/tag/%40openai%2Fagents%400.23.2)、[npm `@openai/agents@0.23.2`](https://registry.npmjs.org/@openai/agents/0.23.2)
   - 内容：Python `0.27.0` 在 `RealtimeToolStart`/`RealtimeToolEnd` 事件暴露 `call_id`、新增 `TracingProcessor.on_function_tool_call_id`、让流式运行等待并行输入护栏完成后再进入下一轮模型请求并强化 MCP 重定向与混合提供商日志脱敏；TS `0.23.2` 修复 TypeScript 6 声明构建、Realtime MCP 审批拒绝、独立压缩后重放消息保留、`max_completion_tokens` 映射及 Cloudflare Workers Blaxel PTY 连接。

5. **OpenAI Academy 政府直播与 Daybreak Red Team 接入 API 目录（2026-12-10 01:49–02:30 +08:00）**
   - 来源：[OpenAI Academy Gov 102](https://academy.openai.com/public/clubs/government/events/chatgpt-102-for-government-professionals-research-data-analysis-and-repeatable-workflows-k63kmgy1gi)、[`openai/plugins#441`](https://github.com/openai/plugins/pull/441)
   - 内容：开展政府部门可复用工作流培训；`openai/plugins` 仓库将 Daybreak Red Team 纳入 API Key 插件目录并标注需审批访问。

6. **OpenAI 与马自达发布 Astra + Codex skills 汽车设计案例（2026-12-10 00:00 +08:00）**
   - 来源：OpenAI AI Adoption 官方案例（见 Tier 3 链接）
   - 内容：披露 Astra 结合 Codex skills 驱动仿真优化碰撞吸能盒、4x4 多 Agent 协同降低 CX-5 模拟风阻 9.3% 及超越 NVIDIA DoMINO 的代理模型结果。

7. **Java SDK `v5.0.1`、MLE-bench 安全文档更新与 ChatGPT Health 检验/挂号更新（2026-12-09 20:26–23:55 +08:00 及同日）**
   - 来源：[openai-java `v5.0.1`](https://github.com/openai/openai-java/releases/tag/v5.0.1)、[mle-bench #162](https://github.com/openai/mle-bench/pull/162)、[ChatGPT Release Notes (Dec 9)](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
   - 内容：`openai-java v5.0.1` 修复重打包 JAR 版本保留；`mle-bench` 文档提醒隔离留出答案防作弊；ChatGPT Health 面向美国区用户接入 Labcorp/Quest 化验结果与 Zocdoc 预约。

8. **OpenAI 首份推理能耗与水耗研究报告、Adobe 扩大合作、VS Code 扩展更新及 OpenAPI 移除 Local Shell（2026-12-09 11:10–17:00 +08:00）**
   - 来源：[Energy & Water Study](https://openai.com/index/how-much-water-and-electricity-does-ai-use/)、[PDF 报告](https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf)、[Adobe Blog](https://blog.adobe.com/en/publish/2026/12/09/adobe-openai-advance-creativity-productivity-customer-experience-agentic-ai)、[VS Code Marketplace `26.51204.51411`](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt)、[openai-openapi `05379f5c`](https://github.com/openai/openai-openapi/commit/05379f5cbe83431fea1321e587f3e37b40ca9d2d)
   - 内容：公布 ChatGPT/Codex 单次查询能耗水耗数据；Adobe 宣布将 CX Enterprise Coworker、Brand Visibility MCP 与 Creative Cloud 本地 MCP 引入 ChatGPT；VS Code Codex 扩展升至 `26.51204.51411`；OpenAPI 规范移除旧版 Local Shell 工具。

## Love

- **Dots 语音通话（Voice Calls）联动外部工作流收获高细节好评**：在 [r/ChatGPT `1yh2vzz`](https://www.reddit.com/r/ChatGPT/comments/1yh2vzz/how_are_you_actually_using_chatgpt_dots_the_voice/) 讨论中，多位实测用户给出具体正反馈：发起者 `PersonalAdeptness710` 用 Siri 快捷指令呼出 Dot 语音处理日常杂务并连接到运行在自有 Linux 服务器上的 Hermes Agent 实现跨助手转告任务；`PoopChipper` 反馈 Dot 自动翻检历史对话发现 5 场演唱会并拦截保单错发（指出保险凭证误寄成了车险而非一般责任险）；`Cmlvrvs` 称其主动算出官网直订咖啡可年省 110 美元；`Woof-Good_Doggo` 靠其远程巡检 Mac Studio 日志与提醒；`__O_o_______` 对 Dot 沙盒内置 Blender 构建带物理谐振的日式梵钟网页演示感到惊艳。
- **Codex 在科研、全仓库重写与硬件/移动浏览器生态中被深度采纳**：[r/singularity `1ygvtwg`](https://www.reddit.com/r/singularity/comments/1ygvtwg/16_collaborating_ai_agents_just_cut_a_mazda_cx5s/)（315 赞）中，包括流体力学博士在内的专业读者围绕马自达 16 Agent 协同与“先用廉价代理筛选、再由高保真仿真兜底防指标作弊”的架构模式给予深入拆解；在 `r/codex`，NVIDIA Research 贡献者开源 [`NVlabs/nanolize`](https://github.com/NVlabs/nanolize)（[帖子 `1ygrqis`](https://www.reddit.com/r/codex/comments/1ygrqis/nanolize_our_opensource_plugin_has_codex_rewrite/)），用 GPT-6.2 Astra + Codex 登录把 `nerfstudio` 与 `llm-awq` 代码体积/token 压缩近半且测试全部通过；开源跨端浏览器 [`UnlikeOtherAI/kelpie`](https://github.com/UnlikeOtherAI/kelpie)（[帖子 `1ygsmi2`](https://www.reddit.com/r/codex/comments/1ygsmi2/we_modelled_our_opensource_browsers_agent_tool_on/)）明确表示直接效仿 Codex 浏览器协议且仓库 57 个合并 PR 中有 36 个来自 `codex/` 分支；另有开发者开源三件套技能 [`source-to-sight`](https://www.reddit.com/r/codex/comments/1ygrojd/showcase_three_codex_skills_that_turn_a_repo_into/) 自动生成可离线验证代码架构图谱。
- **消费级产品心智保持粘性**：苹果年度榜显示 ChatGPT 连续两年位居美国区免费 iPhone 应用榜首（[TechCrunch](https://techcrunch.com/2026/12/09/chatgpt-is-once-again-apples-most-downloaded-free-iphone-app-in-the-us/)），印证基础对话场景的大众用户盘依然稳固。

## Hate

- **共享额度合并引爆退订、投诉与联署行动**：
  - [r/OpenAI `1yh7ct3`](https://www.reddit.com/r/OpenAI/comments/1yh7ct3/openai_were_not_asking_for_unlimited_usage_were/) 贴出三条 Change.org 联署，痛批“只给百分比不公开实际额度基准”犹如 500 Mbps 宽带被暗中限速至 100 Mbps，要求将 Chat 高推理与 Codex 配额彻底分离并公开定量配额。
  - [r/OpenAI `1ygl2rk`](https://www.reddit.com/r/OpenAI/comments/1ygl2rk/after_spending_600_on_chatgpt_subscriptions_ive/)（110 赞 / 118 评论）由累计消费约 600 美元（含 100/200 美元档）的老用户发出退订帖，指责上下文一轮即忘、反复道歉不修正、图像多轮修改输出雷同以及共享周限额过快耗尽；评论中多名用户表示已将主力编码切往 Claude Sonnet/Opus 5.5。
  - 官方论坛继续被同类工单刷屏：[Business 医学备考用户 #1428629](https://community.openai.com/t/chatgpt-businesss-new-shared-usage-limit-is-driving-me-towards-gemini-and-claude/1428629)、[PhD 研究员 #1428428](https://community.openai.com/t/please-roll-back-the-shared-chatgpt-and-codex-limits-on-plus-a-phd-researchers-experience/1428428) 与 [双席位 Business 用户 #1428247](https://community.openai.com/t/chatgpt-business-the-new-usage-limits-have-severely-disrupted-my-professional-workflow/1428247) 均反映 12 月合并更新直接打断日常科研与高推理专业工作流。
- **`Selected model is at capacity` 扩大至 Plus 账号与 Windows 桌面端连续阻塞**：
  - 昨日主要集中在 Pro 200 美元用户的容量报错今日扩散至 Plus 与更多桌面端：GitHub [#66767](https://github.com/openai/codex/issues/66767) 反馈 Plus 账号全模型连续两天报满载且重登无效，[#66760](https://github.com/openai/codex/issues/66760) 与官方论坛 [#1428619](https://community.openai.com/t/persistent-selected-model-is-at-capacity-20-30-min-retry-loops-on-windows-codex-desktop/1428619) 记录 Windows Codex 桌面端几乎每步工具调用都进入 20–30 分钟重连死循环。
- **Sites、Spaces、Skill 共享与跨端桌面/移动客户端集中报错**：
  - 月耗约 500 美元的生产用户发帖 [#1428627](https://community.openai.com/t/jobhowdy-production-updates-blocked-requesting-a-human-sites-engineering-response/1428627) 称其运营的 JobHowdy 自 12 月 5 日起完全无法在 ChatGPT Sites 发布更新；[#1428530](https://community.openai.com/t/chatgpt-spaces-ui-regression-and-lack-of-communication/1428530) 抗议 Spaces 移除 Recents 与全选文件功能；[#1428006](https://community.openai.com/t/chatgpt-business-skill-sharing-is-still-broken-after-the-original-report-was-closed/1428006)（3 赞）确认 Business Skill 定向共享字段仍呈灰显；[#1428590](https://community.openai.com/t/persistent-file-materialization-permissions-for-private-mcp-applications-additional-real-world-use-case/1428590) 投诉私有 MCP 持久化文件权限异常。
  - 客户端侧出现 macOS Codex `v26.1204.51411`“Open on chatgpt.com”无反应（[#1428483](https://community.openai.com/t/macos-open-on-chatgpt-com-menu-in-codex-does-nothing/1428483)）、Windows Chrome 工具超时（[#66768](https://github.com/openai/codex/issues/66768)）、Windows 数据导出反复索要重新鉴权（[#66759](https://github.com/openai/codex/issues/66759)）以及 Android 新 UI 导致退订（[#1428310](https://community.openai.com/t/the-new-android-ui-made-me-cancel-my-subscription-as-a-long-term-paying-customer/1428310)）。
- **明日 `GPT-Live` 强推前夜的隐私与音质抵制**：[r/OpenAI `1ygqmh1`](https://www.reddit.com/r/OpenAI/comments/1ygqmh1/the_new_gptlive_voices_are_awful_and_sometimes/) 强烈反对 12 月 11 日全面淘汰 Standard/Advanced Voice，直指 Live 模式将原始语音音频保留 30 天并供人工审查，且部分用户遭遇语音质感浅薄及复刻本人音色的“恐怖谷”体验。

## 口碑判断

- **总体情绪**：**持续偏负向（信任焦灼向价格透明与服务可用性蔓延）**
- **置信度**：**中高**（基于 11 篇官方论坛同日故障/投诉贴、7 篇多评论 Reddit 近期讨论、4 个新增 GitHub 缺陷 Issue 及官方技术/消费媒体交叉验证）
- **核心判断与样本偏差说明**：OpenAI 今日在**生态广度与代理深度**上交出了扎实成绩单——马自达 16 Agent 仿真、Agents SDK 双端发版、Adobe/Labcorp 生态合作与 Dots 语音通话实操案例都显示其 Agent 与消费平台技术底座仍在高速演进；但一线付费用户的体感重心已完全被**配额黑盒化（共享额度合并）、账号级容量阻塞蔓延至 Plus/Windows 桌面端、Sites/Spaces/Skill 等工作区产品交付稳定性不足**以及明日语音切服前的数据留存担忧所主导。需说明的是，公开技术论坛与 Reddit 天然偏向放大故障求助与退订声明，无法直接反映对常规 Chat 功能满意的静默大众用户占比（ChatGPT 仍在苹果 iPhone 免费榜居首）。

## 对比与竞争信号

- **Codex vs Claude Code（科研控制面 & 自我改进评测）**：
  - 学术标准组织 **CASRAI** 于 12 月 9 日发布 [Codex vs Claude Code for Research Software](https://casrai.org/compare/codex-vs-claude-code) 横向对照，指出两者均具备读库改码能力，但安全边界机制各异：Codex 依托操作系统级 `workspace-write` 沙箱与默认断网策略配合 `AGENTS.md`/`codex exec`；Claude Code 则默认关闭内置 shell 沙箱（原生 Windows 不支持沙箱）而依赖应用层 deny/ask/allow 规则与 `CLAUDE.md`，且默认将本地会话记录以明文缓存在 `~/.claude/projects/`。截至 12 月 9 日两者官方 GitHub 仓库星标为 Claude Code `158,666` vs Codex `137,771`（CASRAI 强调星标仅反映关注度而非实际科研采用）。
  - [Wonjae.kim Daily Signals 2026-12-10](https://wonjae.kim/posts/2026/daily-signals-18/) 汇总的 **RSI-Exam 1.0**（arXiv:2612.12838，80 个可执行科研任务、12 小时可见输入自改进后单次隐藏输入验证）显示：在 19 个受测模型-框架组合中，**`GPT-6.2 Astra` + Codex** 以 **48.7 / 100** 位居榜首（仍低于 60 分人工参考解基线），但所有系统在隐藏输入上均有退步，其中 **Claude 模型退步幅度最小**；同日开源全双工语音代理 **AmphionLive**（arXiv:2612.13684）则选择同时原生对接 **DeepSeek Harness、Pi、Claude Code 与 Codex CLI** 作为异步后台执行引擎。
  - 桌面端跨代理聚合工具出现新动向：Show HN 今日上线开源 macOS 客户端 [`JayDev-27/claude-desktop-ditto`](https://github.com/JayDev-27/claude-desktop-ditto) 将 Claude Code、Codex 与 OpenCode 纳于同一界面（`PiBot` 亦在观察池同向聚合）。
- **GPT-6 Luna / Sol vs Meta Muse Ember 1.1**：Meta 发布低价高速模型 **Muse Ember 1.1**（发帖者援引 Artificial Analysis 高 13 分、成本半价、400 tps、1M 上下文）在 `r/codex` 引发两篇热议（[`1yghqoi`](https://www.reddit.com/r/codex/comments/1yghqoi/6_luna_just_got_destroyed_by_the_new_release_of/) 159 赞、[`1ygvmg3`](https://www.reddit.com/r/codex/comments/1ygvmg3/ember_11_cost_and_time_per_task_is_a_generational/) 135 赞）。社区实测呈现出明显分化：虽然有人期待 OpenAI 尽快升级已发布近半年、显得吃力的 `GPT-6 Luna`，但开发者 `tuhdo` 实测指出在中等难度算法题 `2271H2` 上 **`GPT-6.2 Sol Low` 仅用 2 分 22 秒解出，而 Ember 耗时 41 分钟**；且大量评论明确因隐私顾虑拒绝向 Meta 发送代码，认为低价小模型仅适合作高并发明确清单的子任务执行器。
- **低价中国模型与竞品分流压力**：《华尔街日报》报道低价中国模型正对 OpenAI 与 Anthropic 形成大规模分流并登上 [Hacker News #50829407](https://news.ycombinator.com/item?id=50829407)，HN 讨论中亦有开发者提到 Gemini Neon 的低价冲击以及对 DeepSeek 后续版本的观望。

## 日期未确认

- **购物用户弃用 Alexa AI 转用 ChatGPT 与 Gemini 的调研时间窗未明**：马来西亚媒体 [The Star 援引彭博报道](https://www.thestar.com.my/tech/tech-news/2026/12/10/amazon-shoppers-bypass-alexa-ai-in-favour-of-chatgpt-gemini)（报道发布于 2026-12-10）称，Amazon 购物者使用 AI 工具时选择 ChatGPT 与 Google Gemini 的概率约为 Alexa AI 的两倍，但公开摘要未披露底层调研样本起止时间与完整方法论，故单列待核实。

## 观察池

- **[Pre-release] Agents SDK Python `v1.0.0-alpha.6`**：[GitHub Release `v1.0.0-alpha.6`](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.6)（2026-12-09 13:58 +08:00）支持按 Agent 独立指定模型供应商、本地 ChatGPT 登录、在 Responses API 保留会话历史或从 Classic SQLite 导入文本对话，内置 Codex 运行时升至 `0.173.0`，Guardian 默认审核 `mcp_tools()` 全部工具调用，并将 `max_turns` 默认值改为 `None`（破坏性预览变更，生产需显式传入上限）。
- **[Pre-release & 主干在研，尚未发布正式版]**
  - `openai/codex` 连续打标预览版 [`rust-v0.177.0-alpha.4`](https://github.com/openai/codex/releases/tag/rust-v0.177.0-alpha.4)（含 `.alpha.2`/`.3`）与 [`rust-v0.176.0-alpha.10.1`](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.10.1)（均无发布正文）；过去 24 小时主干重点合并：[#66762](https://github.com/openai/codex/commit/14dcd1ece369956a09c50b23e631f65e2ebcdc1c)（多 Codex 终端间实时语音交接）、[#66752](https://github.com/openai/codex/commit/ecbfbbb11863a537327e4cee4ceeca3463edc115)（TUI 显示自定义服务商月度花费）、[#66737](https://github.com/openai/codex/commit/877a669ec88395b2984ba6913aab717d22d5ca6b)（原生 Cloud 会话状态栏，同期 `#66761` 支持以首条提示命名线程）、[#66749](https://github.com/openai/codex/commit/d1bd641cff29ecb3bf74d61083aafbb122b35d6d)（强制 root-write 沙箱配置白名单，同期 `#66744` 支持按活跃模型自动发现 Search MCP 工具）。
  - `openai/codex-security`：主干合入 [#3361](https://github.com/openai/codex-security/commit/7f56086f951491d9c2244cf5a0cccb37d56e8b59) 等 20 项性能优化与计数修复，跳过本地/Git 文件列表预览拷贝并在批量扫描报告中精确区分延迟复核项。
  - `openai/openai-cli`：主干合入 [#948](https://github.com/openai/openai-cli/commit/ce022637866d2e3c14707cd646b9a1b229f2c5d1)（交互列表按 `c` 复制资源 ID）、向量库多选本地文件上传与 Windows Explore 终端缩放修复。
  - `openai/openai-go`：主干合入 [#1378](https://github.com/openai/openai-go/commit/558bd427191fb0ab8b24a40773cd9d1ee58c21d3) 等提交（暴露带注释的 Responses 输出文本片段、函数工具描述构造器与 `Embedding.Float32`），尚未打出新版本 Tag。
- **[未证实传闻] 部分 Plus 账号恢复独立 Chat/Work 标签传闻**：[r/ChatGPT `1ygj5du`](https://www.reddit.com/r/ChatGPT/comments/1ygj5du/few_observations_after_i_got_my_separate_chat_and/) 称其账号已恢复独立 Chat 与 Work 配额且感受 `GPT-6.2 High` 加速、`Medium` 变弱，但论坛上多数用户仍在抱怨合并限额且 OpenAI 未公告任何回滚计划。
- **[未证实传闻 / 高管舆论] Sam Altman 潜在接班议论延伸**：[Futurism](https://futurism.com/artificial-intelligence/openai-replacement-sam-altman)（12-09 晚发布）转述《金融时报》12 月 7 日人物报道，围绕内部与投资人对 Sam Altman 的信任争议探讨 Greg Brockman 作为潜在接班人的位置，无官方治理变更证据。
- **[邻近信号] 跨代理本地工作区 `PiBot`**：开源 Apache-2.0 项目 [`w01fb0ss/PiBot`](https://github.com/w01fb0ss/PiBot)（936 星，12-09 在 `r/ChatGPTCoding` 推广，仓库最近推送于 12-08）支持将本地安装的 Claude Code、Codex、Cursor、OpenCode 与 Antigravity 一键导入同一沙盒化多代理桌面并统一管理 Skills/MCP 审批。

## 来源链接

### 官方发布、文档、SDK 与案例
- [OpenAI and Moonshot partner to introduce earlier interventions](https://openai.com/index/violence-interventions-in-chatgpt/)
- [How Mazda and OpenAI are rethinking automotive design with Astra](https://openai.com/index/mazda-openai-automotive-design-astra/)
- [How much water and electricity does AI use?](https://openai.com/index/how-much-water-and-electricity-does-ai-use/)
- [OpenAI PDF: Inference Energy and Water Use](https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf)
- [ChatGPT release notes (December 9, 2026)](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [GitHub Release: openai/openai-agents-python v0.27.0](https://github.com/openai/openai-agents-python/releases/tag/v0.27.0)
- [PyPI: openai-agents 0.27.0](https://pypi.org/project/openai-agents/)
- [GitHub Release: openai/openai-agents-js @openai/agents@0.23.2](https://github.com/openai/openai-agents-js/releases/tag/%40openai%2Fagents%400.23.2)
- [npm Registry: @openai/agents@0.23.2](https://registry.npmjs.org/@openai/agents/0.23.2)
- [GitHub Release: openai/openai-node v7.72.0](https://github.com/openai/openai-node/releases/tag/v7.72.0)
- [GitHub Release: openai/openai-java v5.0.1](https://github.com/openai/openai-java/releases/tag/v5.0.1)
- [GitHub Commit: openai-openapi Remove Local Shell tool support](https://github.com/openai/openai-openapi/commit/05379f5cbe83431fea1321e587f3e37b40ca9d2d)
- [GitHub PR: openai/plugins#441 Add Daybreak Red Team](https://github.com/openai/plugins/pull/441)
- [GitHub PR: openai/mle-bench#162 Document potential reward hacking](https://github.com/openai/mle-bench/pull/162)
- [VS Code Marketplace: Codex – OpenAI’s coding agent (26.51204.51411)](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt)
- [OpenAI Academy: ChatGPT 102 for Government Professionals](https://academy.openai.com/public/clubs/government/events/chatgpt-102-for-government-professionals-research-data-analysis-and-repeatable-workflows-k63kmgy1gi)
- [OpenAI Forum #1428224: Official confirmation on Dec 11 gpt-5-mini shutdown](https://community.openai.com/t/will-gpt-5-mini-api-continue-working-after-its-scheduled-shutdown-on-december-11-2026/1428224)
- [Adobe Blog: Adobe and OpenAI advance creativity, productivity and CX](https://blog.adobe.com/en/publish/2026/12/09/adobe-openai-advance-creativity-productivity-customer-experience-agentic-ai)
- [TechCrunch: ChatGPT tops Apple's 2026 US free iPhone apps list](https://techcrunch.com/2026/12/09/chatgpt-is-once-again-apples-most-downloaded-free-iphone-app-in-the-us/)
- [BTPM / AP: Tumbler Ridge court documents unsealing](https://www.btpm.org/2026-12-09/new-court-documents-show-how-chatgpt-helped-execute-a-teenagers-mass-shooting)

### 社区口碑（论坛、Reddit 与 GitHub Issues）
- [Reddit r/ChatGPT: How are you actually using ChatGPT Dots? (1yh2vzz)](https://www.reddit.com/r/ChatGPT/comments/1yh2vzz/how_are_you_actually_using_chatgpt_dots_the_voice/)
- [Reddit r/singularity: 16 collaborating AI agents Mazda CX-5 (1ygvtwg)](https://www.reddit.com/r/singularity/comments/1ygvtwg/16_collaborating_ai_agents_just_cut_a_mazda_cx5s/)
- [Forum #1428629: Business shared usage limit driving users away](https://community.openai.com/t/chatgpt-businesss-new-shared-usage-limit-is-driving-me-towards-gemini-and-claude/1428629)
- [Forum #1428428: Roll back shared ChatGPT and Codex limits on Plus](https://community.openai.com/t/please-roll-back-the-shared-chatgpt-and-codex-limits-on-plus-a-phd-researchers-experience/1428428)
- [Forum #1428247: Business new usage limits disrupting workflow](https://community.openai.com/t/chatgpt-business-the-new-usage-limits-have-severely-disrupted-my-professional-workflow/1428247)
- [Forum #1428619: Persistent capacity retry loops on Windows Codex Desktop](https://community.openai.com/t/persistent-selected-model-is-at-capacity-20-30-min-retry-loops-on-windows-codex-desktop/1428619)
- [Forum #1428627: JobHowdy Sites production updates blocked](https://community.openai.com/t/jobhowdy-production-updates-blocked-requesting-a-human-sites-engineering-response/1428627)
- [Forum #1428530: ChatGPT Spaces UI regression](https://community.openai.com/t/chatgpt-spaces-ui-regression-and-lack-of-communication/1428530)
- [Forum #1428483: macOS Open on chatgpt.com menu does nothing](https://community.openai.com/t/macos-open-on-chatgpt-com-menu-in-codex-does-nothing/1428483)
- [Forum #1428006: ChatGPT Business skill sharing still broken](https://community.openai.com/t/chatgpt-business-skill-sharing-is-still-broken-after-the-original-report-was-closed/1428006)
- [Forum #1428590: Persistent file materialization permissions for private MCP](https://community.openai.com/t/persistent-file-materialization-permissions-for-private-mcp-applications-additional-real-world-use-case/1428590)
- [Forum #1428310: New Android UI drove subscription cancellation](https://community.openai.com/t/the-new-android-ui-made-me-cancel-my-subscription-as-a-long-term-paying-customer/1428310)
- [Reddit r/OpenAI: After spending $600 on ChatGPT, canceled (1ygl2rk)](https://www.reddit.com/r/OpenAI/comments/1ygl2rk/after_spending_600_on_chatgpt_subscriptions_ive/)
- [Reddit r/OpenAI: The new GPT-Live voices backlash (1ygqmh1)](https://www.reddit.com/r/OpenAI/comments/1ygqmh1/the_new_gptlive_voices_are_awful_and_sometimes/)
- [Reddit r/OpenAI: Petitions for transparent & separate quotas (1yh7ct3)](https://www.reddit.com/r/OpenAI/comments/1yh7ct3/openai_were_not_asking_for_unlimited_usage_were/)
- [GitHub Issue: openai/codex#66768 Windows Chrome browser timeout](https://github.com/openai/codex/issues/66768)
- [GitHub Issue: openai/codex#66767 Plus all models at capacity for 2 days](https://github.com/openai/codex/issues/66767)
- [GitHub Issue: openai/codex#66760 Windows desktop capacity errors](https://github.com/openai/codex/issues/66760)
- [GitHub Issue: openai/codex#66759 Windows desktop data export failure](https://github.com/openai/codex/issues/66759)

### 对比评测、日期未确认与观察池
- [CASRAI: Codex vs Claude Code for Research Software](https://casrai.org/compare/codex-vs-claude-code)
- [Wonjae.kim: Daily Signals 2026-12-10 (RSI-Exam 1.0 & AmphionLive)](https://wonjae.kim/posts/2026/daily-signals-18/)
- [Reddit r/codex: 6 Luna vs Muse Ember 1.1 (1yghqoi)](https://www.reddit.com/r/codex/comments/1yghqoi/6_luna_just_got_destroyed_by_the_new_release_of/)
- [Reddit r/codex: Ember 1.1 cost & speed debate (1ygvmg3)](https://www.reddit.com/r/codex/comments/1ygvmg3/ember_11_cost_and_time_per_task_is_a_generational/)
- [Reddit r/codex: NVIDIA nanolize showcase (1ygrqis)](https://www.reddit.com/r/codex/comments/1ygrqis/nanolize_our_opensource_plugin_has_codex_rewrite/)
- [GitHub: NVlabs/nanolize](https://github.com/NVlabs/nanolize)
- [Reddit r/codex: Kelpie browser modeled on Codex browser API (1ygsmi2)](https://www.reddit.com/r/codex/comments/1ygsmi2/we_modelled_our_opensource_browsers_agent_tool_on/)
- [GitHub: UnlikeOtherAI/kelpie](https://github.com/UnlikeOtherAI/kelpie)
- [Reddit r/codex: source-to-sight three Codex skills (1ygrojd)](https://www.reddit.com/r/codex/comments/1ygrojd/showcase_three_codex_skills_that_turn_a_repo_into/)
- [Hacker News #50829407: WSJ on shift to cheap Chinese models](https://news.ycombinator.com/item?id=50829407)
- [GitHub: JayDev-27/claude-desktop-ditto](https://github.com/JayDev-27/claude-desktop-ditto)
- [The Star / Bloomberg: Amazon shoppers bypass Alexa AI](https://www.thestar.com.my/tech/tech-news/2026/12/10/amazon-shoppers-bypass-alexa-ai-in-favour-of-chatgpt-gemini)
- [GitHub Pre-release: openai-agents-python v1.0.0-alpha.6](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.6)
- [GitHub Pre-release: openai/codex rust-v0.177.0-alpha.4](https://github.com/openai/codex/releases/tag/rust-v0.177.0-alpha.4)
- [GitHub Pre-release: openai/codex rust-v0.176.0-alpha.10.1](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.10.1)
- [GitHub Commit: codex#66762 Hand off realtime voice between terminals](https://github.com/openai/codex/commit/14dcd1ece369956a09c50b23e631f65e2ebcdc1c)
- [GitHub Commit: codex#66752 Show custom provider monthly spend](https://github.com/openai/codex/commit/ecbfbbb11863a537327e4cee4ceeca3463edc115)
- [GitHub Commit: codex#66737 Built-in status line in native Cloud sessions](https://github.com/openai/codex/commit/877a669ec88395b2984ba6913aab717d22d5ca6b)
- [GitHub Commit: codex#66749 Enforce sandbox mode allowlists](https://github.com/openai/codex/commit/d1bd641cff29ecb3bf74d61083aafbb122b35d6d)
- [GitHub Commit: codex-security#3361 Skip MCP preview copies for local files](https://github.com/openai/codex-security/commit/7f56086f951491d9c2244cf5a0cccb37d56e8b59)
- [GitHub Commit: openai-cli#948 Copy resource IDs in interactive lists](https://github.com/openai/openai-cli/commit/ce022637866d2e3c14707cd646b9a1b229f2c5d1)
- [GitHub Commit: openai-go#1378 Expose output text parts with annotations](https://github.com/openai/openai-go/commit/558bd427191fb0ab8b24a40773cd9d1ee58c21d3)
- [Reddit r/ChatGPT: Separate Chat and Work restored observation (1ygj5du)](https://www.reddit.com/r/ChatGPT/comments/1ygj5du/few_observations_after_i_got_my_separate_chat_and/)
- [Futurism: If OpenAI Ever Replaces Sam Altman](https://futurism.com/artificial-intelligence/openai-replacement-sam-altman)
- [GitHub: w01fb0ss/PiBot](https://github.com/w01fb0ss/PiBot)

## 采集状态

- **统计窗口**：2026-12-09 11:00 +08:00 至 2026-12-10 11:07 +08:00。
- **已检查来源**：OpenAI News RSS、Safety & Alignment 页面、Products Release Notes RSS、OpenAI Developer Docs（`llms.txt`/`changelog.md`/`models.md`/`deprecations.md`）、Learn ChatGPT Docs（`llms.txt`/`changelog`/`whats-new.md`）、OpenAI Help Center 4 份发布日志（ChatGPT / Business / Enterprise & Edu / Model）、OpenAI Status（`summary.json` 与 `incidents.json`）、OpenAI Academy 活动页、GitHub `openai/*` 活跃仓库（releases / commits / PRs / issues）、VS Code Marketplace API、JetBrains Marketplace API、npm 与 PyPI 注册表、OpenAI Developer Community（`latest.json` 与 `top.json`）、Hacker News Algolia API、Reddit 5 个核心子版块、YouTube 与中英文全网新闻检索。
- **失败来源与限制**：`status.openai.com/api/v2/summary.json` 的 `incidents` 字段返回 `null`（已改用 `incidents.json` 验证无新增事故）；WSJ 报道因付费墙未直接抓全文本（已由 HN #50829407 与搜索摘要交叉补充）；2 条 Reddit 子帖在 `google:browse` 中受限（已通过搜索摘要及项目原库补全）；X/Twitter 未登录时间线与 Reddit 原生 `.json` 接口不可直抓（Reddit 改以 `/new/` 与单帖浏览核实）。
- **候选与保留**：初始扫描筛选候选 **98** 条，最终去重并保留 **64** 条有效来源（未计入昨日已发布链接，仅对今日新增 12-09 Health 条目的 ChatGPT Release Notes 保留更新引用）。
- **二次补搜**：未触发（`secondPass: false`）。

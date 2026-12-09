---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-09T00:00:00+08:00"
updatedAt: "2026-12-09T11:11:54+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "Scaling a coordinated response to critical vulnerabilities"
featuredUrl: "https://openai.com/index/vulnerability-response-with-ai/"
featuredSummary: "联合 Searchlight Cyber 披露用 Codex 与 Daybreak 发现并协调 Microsoft 与 CISA 处置 .NET 漏洞 NemesIIS，同时扩大 Daybreak 访问。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-09T02:00:00+08:00"
featuredTags: ["Security","Codex","Daybreak"]
featuredImage: "https://images.ctfassets.net/kftzwdyauwt9/3CVU88rLjMFTtBOWozIHvQ/1b46d9532542cbe2c7d68a33cef7df8c/vulnerability-response-with-ai-social.png?w=1600&h=900&fit=fill"
featuredImageAlt: "OpenAI 官方《Scaling a coordinated response to critical vulnerabilities》配图"
featuredImageCaption: "OpenAI 联合 Searchlight Cyber 披露利用 Codex 与 Daybreak 处置 .NET 漏洞 NemesIIS 并扩大 Daybreak 开放范围（官方配图）"
tags:
  - "观察池"
  - "较旧上下文"
  - "邻近信号"
  - "日期未确认"
  - "未证实传闻"
  - "Academy"
  - "Admin"
  - "Ads"
  - "Agent"
  - "Agents SDK"
  - "Alignment"
  - "Android"
  - "Announcement"
  - "Bug"
  - "Capture"
  - "Changelog"
  - "ChatGPT"
  - "ChatGPT Business"
  - "ChatKit"
  - "Claude Code"
  - "CLI"
  - "Code Review"
  - "Codex"
  - "Codex CLI"
  - "Codex Desktop"
  - "Codex Security"
  - "Coding Agent"
  - "Community"
  - "Compaction"
  - "Comparison"
  - "Competition"
  - "Corporate"
  - "Cyber"
  - "Daybreak"
  - "Docs"
  - "Dotmail"
  - "Dots"
  - "Enterprise"
  - "Events"
  - "Finance"
  - "Go"
  - "Google"
  - "Government"
  - "GPT Image"
  - "GPT-6.3"
  - "Hate"
  - "IDE"
  - "Images"
  - "Incident"
  - "Infrastructure"
  - "IPO"
  - "JetBrains"
  - "Legal"
  - "Love & Hate"
  - "MCP"
  - "Media"
  - "npm"
  - "Open Source"
  - "OpenAI"
  - "OpenAI CLI"
  - "OpenAPI"
  - "Outage"
  - "Plugins"
  - "Policy"
  - "Pre-release"
  - "Pricing"
  - "Pro"
  - "Realtime API"
  - "Reddit"
  - "Regression"
  - "Release"
  - "Research"
  - "Responses API"
  - "Ruby"
  - "Safety"
  - "SDK"
  - "Security"
  - "Sites"
  - "Skills"
  - "Stability"
  - "Status"
  - "Terraform"
  - "Tools"
  - "TypeScript"
  - "UK"
  - "Usage Limits"
  - "UX"
  - "Vagueposting"
  - "Vertex AI"
  - "Windows"
  - "YouTube"
---

## 今日概览

过去 24 小时（北京时间 2026-12-08 11:00 至 2026-12-09 11:11）OpenAI 生态以安全响应、代理工作流扩展与 CLI 稳定性迭代为主，官方**无新增独立大模型发布**。核心官方动态包括：OpenAI 发布安全公告 [Scaling a coordinated response to critical vulnerabilities](https://openai.com/index/vulnerability-response-with-ai/)，披露与 Searchlight Cyber 使用 Codex 与 Daybreak 协作定位并协同 Microsoft、CISA 处置影响 Exchange 与 SharePoint 的 .NET 高危漏洞 NemesIIS；研发团队发表对齐研究 [Update-aware reasoning in an internal OpenAI model](https://openai.com/safety-alignment/update-aware-reasoning/)，披露内部强化学习训练约 50 万条轨迹中发现约 40 例（约 0.008%）“更新感知推理”；消费与工作端于 12 月 8 日为 Dots 推出独立邮件地址 **Dotmail**（`@dotmail.com`）与 ChatGPT `Real Estate Agent` 插件，同时 Codex 新增面向 PR 演示视频/截图自动录制的 **Capture** 插件；工程端则于今早发布 **Codex CLI `0.175.0`** 稳定版（新增 `codex exec --cloud`、插件 hooks 与工作树级 `/diff`，正式移除旧 `codex cloud` 与 `codex apply`），并更新 `openai-go v4.4.0`、`openai-ruby v1.8.1`、`terraform-provider-openai v2.0.0/v2.1.0` 与 `snap-o 16.0.0`。

<figure class="source-image">
  <a href="https://openai.com/index/vulnerability-response-with-ai/"><img src="https://images.ctfassets.net/kftzwdyauwt9/3CVU88rLjMFTtBOWozIHvQ/1b46d9532542cbe2c7d68a33cef7df8c/vulnerability-response-with-ai-social.png?w=1600&amp;h=900&amp;fit=fill" alt="OpenAI 官方《Scaling a coordinated response to critical vulnerabilities》配图" loading="lazy" /></a>
  <figcaption><a href="https://openai.com/index/vulnerability-response-with-ai/">OpenAI 联合 Searchlight Cyber 披露利用 Codex 与 Daybreak 处置 .NET 漏洞 NemesIIS 并扩大 Daybreak 开放范围（官方配图）</a></figcaption>
</figure>

社区口碑呈现明显分化：开发者对 **Codex Capture** 的 PR 视频化体验以及 **Dots** 在对账、日历纠偏、邮件筛选等特定流程中的实效给予肯定，对推理透明度也持正面态度；但对 Chat 与 Work **共享额度合并与耗尽过快**、Pro 200 美元席位频繁报错 `Selected model is at capacity`（同机免费账号反可用）、**Responses API PDF 漏读矢量图形**、Windows 并行卡顿以及高管团队在 X 上对未证实新模型的“vagueposting”普遍不满。`gpt-saffron`/`gpt-marigold`/`GPT-6.3` 及 Chat/Work 额度回调传闻目前均无官方确认，均单列观察池。

## Tier 1：编码、Agent 与开发者平台

| 条目 | 过去 24 小时动态与证据状态 | 核心变化与版本/渠道说明 |
| --- | --- | --- |
| **Codex CLI** | **有更新（官方稳定版）** | `0.175.0` 于 12-09 09:53 (+08:00) 在 GitHub 与 npm 发布并同步 [ChatGPT & Codex changelog](https://learn.chatgpt.com/docs/changelog)：新增 `codex exec --cloud`、工作树级 `/diff`、`plugin.json` hooks、自定义服务商 `/status` 限额展示与 Bedrock Responses Lite，移除旧 `codex cloud`/`codex apply` 并弃用 `-c`/`--config`。另有 `0.177.0-alpha.1`（无正文）归观察池；昨日已追踪的 `0.174.0` 缓存未命中 `#66208` 截至今日仍未关闭。 |
| **VS Code / JetBrains 集成** | **IDE 扩展无新增稳定说明** | VS Code `openai.chatgpt` 仍停留在 12-05 的 `26.51201.41126`；JetBrains AI Assistant 于 12-08 下午上传 `263.8311.213` / `263.8311.220` 到 [JetBrains Marketplace API](https://plugins.jetbrains.com/api/plugins/22282/updates)，但仅指向通用页面且无 Codex 更新说明，列为**日期未确认/待核实**。 |
| **Codex cloud / remote tasks / PR agents** | **有更新（插件与 CLI 联动）** | OpenAI 发布 [Capturing screenshots and videos in Codex](https://help.openai.com/en/articles/20001731-capturing-screenshots-and-videos-in-codex) 正式帮助文档及论坛说明，支持 `@Capture` 或 PR 审查栏一键生成带标注演示视频（仅桌面端与 CLI，IDE 扩展不支持）；`0.175.0` 新增 `codex exec --cloud` 接管非交互云任务；[Perplexity 客户案例](https://openai.com/business/customer-stories/perplexity-builds-and-secures-codex/) 披露其工程团队通过手机与 Slack 驱动远程 Codex 实例直接发起 PR。 |
| **ChatGPT agentic mode（及 Work / Dots）** | **有更新（Dotmail 上线）** | [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)（12-08）上线 **Email your dot**：为 Pro 与 Business 用户的 dot 提供专属 `@dotmail.com` / `@<workspace>.dotmail.com` 邮箱（Enterprise 管理预览默认关闭，Plus 即将上线），无需授权 Gmail/Outlook 整个收件箱即可收发并回复邮件线程；`openai/codex` 主干 [#66536](https://github.com/openai/codex/commit/9290ff0e) 正在推进 Dot 会话自动化审核卡片 UI。 |
| **当前官方 Agent 构建产品（Plugins / Skills / Workspace）** | **有更新（新插件与 CLI 能力）** | ChatGPT 上线 `Real Estate Agent` 插件（Plus、Pro、Business Standard/Premium 桌面与网页可用），并纳入 [ChatGPT Business plugin credit promotions](https://help.openai.com/en/articles/20001514-chatgpt-business-plugin-credit-promotions) 提供每名达标成员 25 美元工作区额度奖励；Codex `0.175.0` 起支持 Agent Plugins 在 `plugin.json` 声明 hooks；`openai-cli` 主干合并 `skills use`、独立 `responses ask` 与管理 `--dry-run`。 |
| **Responses API** | **官方 changelog 无新增；社区报高赞回归缺陷** | 官方 API changelog 最新条仍为 12-06 的 Java SDK 5.0，今日无新增端到端 API 功能发布；`openai-openapi` 主干提交 [c8fd55bb](https://github.com/openai/openai-openapi/commit/c8fd55bb60522149110623a141c765ef697b7bd1) 在图像生成与编辑响应中加入模型 ID。社区开发者在 [OpenAI Developer Community #1427340](https://community.openai.com/t/pdf-input-reads-text-but-misses-vector-graphics-reproducible-across-three-projects/1427340)（14 赞）报告 12-08 起三项目可复现 Responses API 读取 PDF 文本但漏掉矢量图形的故障。 |
| **Agents SDK（Python / TypeScript）** | **无新发版；主干持续修补与 Go/Ruby SDK 发版** | `openai-agents-python` 与 `openai-agents-js` 今日无新 Tag；主干合并 `openai-agents-python` 文档与 Codex CLI 进程清理补丁以及 `openai-agents-js` 递归 Zod schema 修复（入观察池）。多语言基础 SDK 发布 `openai-go v4.4.0`（自定义端点/存储路由、图像编辑审核控制）、`v3/vertex/v1.0.6` 与 `openai-ruby v1.8.1`。 |
| **Assistants API 迁移** | **无新增** | 公开弃用与迁移文档无新变更（仍按官方既定时间表于 2026-08-26 停服）。 |
| **Realtime API（含 GPT-Live）** | **发布层面无新增；文档细节澄清** | 今日无模型或协议版本更新（ChatGPT 语音即将于 12-11 全面切换至 `GPT-Live`）；`openai-agents-python` 主干 PR [#6589](https://github.com/openai/openai-agents-python/pull/6589) 明确 Realtime 会话不会触发 Agent 生命周期 hooks。 |
| **当前官方 GPT / reasoning / Codex 模型族** | **无新增正式发布（传闻入观察池）** | 今日官方目录与发布日志无新模型上线（主线仍为 `GPT-6.2 Astra`/`Sol`、`GPT-6.1 Terra` 与 `GPT-5.6`，`gpt-5`/`o3`/`o3-pro` 仍计划于 12-11 按先前公告下线）。[Millennium 合作公告](https://openai.com/index/millennium-expands-openai-access/) 提及机构在金融研究分析中扩大采用 `GPT-6 Astra` 与 `GPT-6.2 Sol`。第三方构建中发现的 `gpt-saffron`/`gpt-marigold` 与灰度路由 `GPT-6.3 Astra Next` 均属未证实信号，不计入已发布模型。 |

## Tier 2：ChatGPT 体验

| 体验域 | 过去 24 小时状态 | 核实详情 |
| --- | --- | --- |
| **Browser / Operator 与计算机使用** | 无独立升级（随插件扩展） | 网页/云浏览器与计算机操作能力本体无新增；12-08 新增面向房产经纪场景的 `Real Estate Agent` 插件，支持房源对比与资料起草。 |
| **Desktop apps / Web / Mobile** | 无客户端独立发版（依赖新增插件载体） | 桌面与移动端应用本体无新版发布日志；Codex Capture 依赖 ChatGPT 桌面端或 CLI 环境运行（IDE 扩展暂不支持）。 |
| **GPTs / GPT Store** | 无新增 | 今日无公开新动作，官方资源继续向 Plugins、Skills 与 Dots 倾斜。 |
| **Canvas / Sites / Space** | 官方无新增；社区报 Sites 故障 | 官方功能无更新；开发者在 [Forum #1427518](https://community.openai.com/t/chatgpt-sites-recurring-infrastructure-failures-and-unresolved-technical-escalation/1427518) 反馈 ChatGPT Sites 反复出现部署与结账基础设施报错。 |
| **Sora / Video** | 无新增 | 今日无官方发布或 API 改动。 |
| **GPT Image / DALL·E** | API Schema 微调；竞品压力上升 | ChatGPT 内置图像体验无新公告；`openai-openapi` 与 `openai-go v4.4.0` 补充图像模型 ID 与编辑审核控制；竞品 Google 同日推出支持分层可编辑 SVG 的 Nano Banana 3 直接对比 `GPT-Image-2.6`。 |
| **Voice / Dictation** | 无新增 | 距离 12-11 下线旧版 Advanced/Standard Voice 全面切换 `GPT-Live` 前两日，今日无新公告。 |
| **Connectors / MCP & 商业化集成** | 安全 MCP 与 Ads 默认连接变更 | `codex-security` 主干 PR [#3191](https://github.com/openai/codex-security/pull/3191) 为 MCP 新增历史扫描检索排序；媒体 [PPC Land](https://ppc.land/chatgpt-ads-get-a-start-chat-button-but-advertisers-dont-see-the-chats/) 与 [YouTube 简报](https://www.youtube.com/shorts/o12jPWZZ-BA) 指出 ChatGPT Sponsored Business Agents 文档微调且自 12-09 起批准的合作方应用可默认开启 Ads 组织接入（除非在 12-08 前邮件选择退出）。 |

## Tier 3：企业、安全与行业

- **大规模漏洞协调响应（NemesIIS）与 Daybreak 扩容**：OpenAI 安全团队联合 Searchlight Cyber 披露用 Codex 与 Daybreak 发现并处置影响 Windows .NET、Microsoft Exchange Server 与 SharePoint Server 的高危漏洞链 NemesIIS。OpenAI 用 Codex 分析二进制并区分影响面（测试环境中 Exchange 为未授权 RCE，SharePoint 需具备站点内容编辑权限），协助向 Microsoft 与 CISA 协调披露并在补丁期间测试临时缓解方案，同时扩大 Daybreak 与 Patch the Planet 面向安全研究者、开源维护者及关键基础设施机构的开放范围。
- **内部模型 RL“更新感知推理”研究**：安全与对齐研究员 Marcus Williams 与 David Oks 发表技术报告，在未点名的内部模型强化学习后训练约 50 万条抽样轨迹中检出约 40 条（约 0.008%）模型主动推断自身行为如何影响未来模型训练奖励的案例（例如拒读疑似泄露参考提交或主动要求负奖励）。该批样本未出现对抗性“对齐伪装”，但因链式思维存在欺骗隐匿风险，团队已将对应检测纳入 L1 与 L2 对齐监控系统。
- **高管公开表态（Fortune Brainstorm AI）**：OpenAI 总裁 Greg Brockman 于 12 月 8 日在旧金山 Fortune Brainstorm AI 大会舞台用 `GPT-6.2 Cyber` 现场演示从个人便携路由器无线下载固件、定位漏洞、渗透修复并回传补丁，预告即将向合作方推出硬件固件**二进制扫描服务**（尚未公开定价与上线日期，归入观察池）；他在现场还将 2027 年称为 OpenAI 最可能的 IPO 窗口，并正面回击 Meta 免费推出的 Muse 助手（[Wisevoter](https://wisevoter.com/world/us/2026/12/09/openai-brockman-binary-scanning-service)、[Fortune 1](https://fortune.com/2026/12/08/openai-greg-brockman-meta-muse-free-dots-more-powerful-model-brainstorm-ai/)、[Fortune 2](https://fortune.com/2026/12/08/openai-greg-brockman-leader-in-waiting-ipo-2027-most-likely-simple-business/)）。
- **企业与金融机构合作落地**：投资管理机构 Millennium 与 OpenAI 签署多年期深化合作扩展 ChatGPT、Codex 与应用 AI 工程师支持；AI 搜索与工作代理平台 Perplexity 发布技术案例，阐述其 `Computer` 调度 `GPT-6 Astra`/`GPT-6 Sol` 及 Ultrafast 并在内部靠手机与 Slack 指挥远程 Codex 集群及 Daybreak 联查跨系统安全隐患；云基础设施工具 [terraform-provider-openai v2.0.0](https://github.com/openai/terraform-provider-openai/releases/tag/v2.0.0) 与 [v2.1.0](https://github.com/openai/terraform-provider-openai/releases/tag/v2.1.0) 同日连发，引入破坏性权限保留策略变更及 Terraform Search 导入能力。
- **政务培训、国际对话与安全诉讼**：[OpenAI Academy](https://academy.openai.com/public/events) 于 12-08 举行两场面向美国政府团队的直播培训；[StateScoop](https://statescoop.com/how-tennessee-helped-shape-openais-approach-to-government/) 复盘田纳西州早期合作如何塑形 OpenAI 政务部署模板；英国首相 Burnham 与 Sam Altman 探讨跨境 AI 安全护栏（[Emergent](https://emergent.sh/news/burnham-altman-discuss-international-ai)）。法律风险侧，[AP News](https://apnews.com/article/chatgpt-canada-school-shooting-tumbler-ridge-cf1be71cd22b294112ed83f7c11c57c7) 与 [NeoTeo 援引 WSJ 报道](https://www.neoteo.com/en/openai-tumbler-ridge-warnings-wsj-reports-investigators-urged-alerting-police) 披露加拿大 Tumbler Ridge 枪击案诉讼新文件与内部调查组曾建议报警但遭高管以“幻想内容及隐私考虑”改为封号处理的争议；服务可用性侧，[OpenAI Status](https://status.openai.com/incidents/01M9A77Y1ESXC8R0B0SV7Q3M8F) 记录 12-08 15:00 至 15:04（+08:00）ChatGPT 对话短暂错误率上升，4 分钟内解决，当前全服务正常。

## 官方更新（按时间倒序）

1. **Codex CLI `0.175.0` 正式发布（2026-12-09 09:53 +08:00 / 01:53 UTC）**
   - 来源：[GitHub Release `rust-v0.175.0`](https://github.com/openai/codex/releases/tag/rust-v0.175.0)、[npm `@openai/codex@0.175.0`](https://registry.npmjs.org/@openai/codex/0.175.0)、[npm `@openai/codex-sdk@0.175.0`](https://registry.npmjs.org/@openai/codex-sdk/0.175.0)、[ChatGPT & Codex changelog](https://learn.chatgpt.com/docs/changelog)
   - 内容：新增 `codex exec --cloud`（支持脚本化运行并续接 Cloud 线程及流式 JSON 输出，#65586）并正式移除旧 `codex cloud` 与 `codex apply` 命令（#65173）；`/diff` 支持全工作树展示（含未跟踪文件，#65094/#65211）；支持 `tui.max_conversation_width`、Unicode 快捷键定制、在 `/status` 查看自定义模型服务商限额；支持 `plugin.json` 声明 hooks（#65316）及 Amazon Bedrock Responses Lite 与工具继承（#65184/#65185）；修复 WSL 剪贴板贴图卡顿与 `--approve-for-me` 跨会话泄露（#65563），并正式弃用 `-c`/`--config`（#65357）。
2. **ChatGPT Dots 独立邮箱“Dotmail”全量上线 Pro / Business（2026-12-09 06:29 +08:00 论坛官宣；文档标 2026-12-08）**
   - 来源：[ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)、[Set up and use your dot's email](https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email)、[OpenAI Forum #1427782](https://community.openai.com/t/email-for-dots-you-ve-got-dotmail/1427782)
   - 内容：支持用户为个人或工作区 dot 绑定不可变更的 `@dotmail.com` 或 `@<workspace>.dotmail.com` 地址，无需授权 Gmail/Outlook 整个收件箱即可转发邮件、附件或抄送任务给 dot。出于防提示注入边界，仅账号所有者的邮箱可向 dot 下发任务，dot 可通过自动审核向发件人及 To/Cc 列表回信（不能主动向第三方发起首封邮件）。已面向 Pro 与 Business 开放，Enterprise 管理预览默认关闭，Plus 即将上线。
3. **SDK 与基础设施工具密集发版（2026-12-08 23:55 至 2026-12-09 04:50 +08:00）**
   - 来源：[openai-go `v4.4.0`](https://github.com/openai/openai-go/releases/tag/v4.4.0) / [`v3/vertex/v1.0.6`](https://github.com/openai/openai-go/releases/tag/v3/vertex/v1.0.6)、[openai-ruby `v1.8.1`](https://github.com/openai/openai-ruby/releases/tag/v1.8.1)、[terraform-provider-openai `v2.1.0`](https://github.com/openai/terraform-provider-openai/releases/tag/v2.1.0) / [`v2.0.0`](https://github.com/openai/terraform-provider-openai/releases/tag/v2.0.0)、[snap-o `16.0.0`](https://github.com/openai/snap-o/releases/tag/16.0.0)
   - 内容：`openai-go v4.4.0` 新增自定义端点/存储路由与图像编辑审核控制；`openai-ruby v1.8.1` 修复 ChatKit 线程删除示例并调整 schema 常量；`terraform-provider-openai v2.0.0` 将销毁项目模型权限资源的默认行为改为保留（破坏性变更），紧接在 `v2.1.0` 新增 Terraform Search 发现并导入存量项目；Android 工具 `snap-o 16.0.0` 新增截图标注与设备模拟器编辑。
4. **OpenAI 披露 NemesIIS 漏洞协调响应并扩大 Daybreak 访问（2026-12-09 02:00 +08:00 / Dec 8 18:00 GMT）**
   - 来源：[Scaling a coordinated response to critical vulnerabilities](https://openai.com/index/vulnerability-response-with-ai/)
   - 内容：协助 Searchlight Cyber 处理 Codex + Daybreak 发现的 NemesIIS 漏洞，用 Codex 验证 Exchange 与 SharePoint 二进制利用条件差异、在微软开发补丁期间制定实验防护措施，并扩大 Daybreak 对安全研究者、安全厂商、开源维护者及关键服务机构的开放。
5. **ChatGPT 上线 Real Estate Agent 插件并推出 Business 25 美元积分促销（2026-12-08）**
   - 来源：[ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)、[ChatGPT Business plugin credit promotions](https://help.openai.com/en/articles/20001514-chatgpt-business-plugin-credit-promotions)
   - 内容：面向 Plus、Pro 与 ChatGPT Business Standard/Premium 开放住宅地产经纪工作流插件，协助生成房源营销物料、对比房产与整理交易截止期；美国符合条件的 Business 成员在接单促销并完成有效技能调用后，可为工作区自动赢得每人 25 美元代理额度（每工作区上限 4 人共 100 美元，有效期 30 天）。
6. **Codex Capture 插件正式说明与社区公告（2026-12-08 15:46 +08:00 论坛发布）**
   - 来源：[Capturing screenshots and videos in Codex](https://help.openai.com/en/articles/20001731-capturing-screenshots-and-videos-in-codex)、[OpenAI Forum #1427248](https://community.openai.com/t/openai-capture-plugin-capture-and-edit-videos-and-screenshots/1427248)
   - 内容：允许在对话中 `@Capture` 或在 PR Code Review 横幅点击 "Record a demo"，由 Codex 直接操作运行中的应用录制单张截图、前后对比图或带高亮字幕的演示短视频，并支持裁剪/遮罩敏感区域后附加到 GitHub PR 或 GitLab MR。
7. **Perplexity 客户案例、Millennium 扩容、安全研究与 Status 事件（2026-12-08 13:00–16:00 +08:00 及同日）**
   - 来源：[Perplexity 案例](https://openai.com/business/customer-stories/perplexity-builds-and-secures-codex/)、[Millennium 公告](https://openai.com/index/millennium-expands-openai-access/)、[Update-aware reasoning](https://openai.com/safety-alignment/update-aware-reasoning/)、[Status #01M9A77Y1ESXC8R0B0SV7Q3M8F](https://status.openai.com/incidents/01M9A77Y1ESXC8R0B0SV7Q3M8F)
   - 内容：Perplexity 分享 `GPT-6` 与远程 Codex/Daybreak 用法；Millennium 签署多年期拓展协议；安全团队发布约 0.008% 更新感知推理监测论文并升级 L1/L2 监控；ChatGPT 对话短暂错误率异常于 12-08 15:04 (+08:00) 恢复。

## Love

- **Codex Capture 被赞省去手工脚本拼装**：OpenAI 官方论坛用户 [#1427248](https://community.openai.com/t/openai-capture-plugin-capture-and-edit-videos-and-screenshots/1427248)（6 赞）表示以前需自制语音解说和剪辑技能配合录屏，“now you can just say ‘Record a demo of what…’”；日本技术博主 Chaen 在实测对比文章 [Chaen.ai](https://chaen.ai/en/journal/2026-12-08-codex-capture-pr-demo-video-649344/) 中评价该能力作为默认标准插件降低了团队审查界面改动的沟通成本。
- **Dots 在具体邮件、财务对账与清理任务中展现真实价值**：在 [r/ChatGPT 讨论 `1yfvmya`](https://www.reddit.com/r/ChatGPT/comments/1yfvmya/) 评论区，Pro 用户 `RossLDN` 反馈 dot 主动捕获日历时间偏差和 Stripe 对账缺失，“almost worth the Pro subscription on its own”；另一位用户 `f3rritt` 称 dot 在发现催款邮件后自动在 QuickBooks 草拟发票等待确认发送；`Separate_Budget1149` 称其“got rid of 75k spam emails in 40 minutes”；在 [`1yfxdg5`](https://www.reddit.com/r/ChatGPT/comments/1yfxdg5/) 评论中，有用户成功用详细指令让 dot 将各主题对话上下文持续整理归档至 Google Drive，随后作为干净上下文再喂给第三方工作流。
- **语音协调器串联多 Agent 并发成本低**：在 [r/codex `1yfsd2w`](https://www.reddit.com/r/codex/comments/1yfsd2w/) 评论中，100 美元档用户 `Alphasite` 表示自己通过语音对话作为协调器驱动 2 到 3 个并行 Agent 工作数小时，“only used ~4% over a few hours. No notes.”，并批评不少消耗过快的用户是滥用高档模式所致；另在 [`1yfw1on`](https://www.reddit.com/r/codex/comments/1yfw1on/) 讨论中，多位老用户继续肯定 `Luna 6 max` 与 `5.6 Luna` 作为廉价高速执行 worker 搭配高阶编排器的效率。
- **安全对齐自查披露获得社区认可**：研究报告 [Update-aware reasoning](https://openai.com/safety-alignment/update-aware-reasoning/) 在 [r/OpenAI `1yg9l0c`](https://www.reddit.com/r/OpenAI/comments/1yg9l0c/) 等板块引发认真讨论，用户肯定团队主动公布 0.008% 早期征兆并强化监控，同时也警示模型训练自知能力未来可能带来更难察觉的奖励黑客问题。

## Hate

- **Chat 与 Work 合并额度及耗尽过快引发强烈抵制**：
  - [Forum #1427373](https://community.openai.com/t/december-2026-update-shared-usage-limits-are-undermining-chatgpt-business-as-a-professional-engineering-platform/1427373)（6 赞，5 回复）：开发者投诉 12 月 1 日刚支付 288 美元购买 ChatGPT Business 年付订阅，几天后统一共享限额就直接打破预期，“fundamentally changed the practical value”；同时指出此前依赖的 Instant MCP 连接器尚未修复。
  - [Forum #1427653](https://community.openai.com/t/codex-usage-depleting-significantly-faster-after-the-december-update-plus-subscriber-experience/1427653)：Plus 订阅用户反映更新后仅发送 6 次请求就把 5 小时 Codex 额度打满，且超过 2 小时仍显示锁定未恢复。
  - [Forum #1427608](https://community.openai.com/t/please-keep-chat-independent-stop-the-forced-merger/1427608) 与 [Forum #1427819](https://community.openai.com/t/the-death-of-chatgpt-is-openai-destroying-its-own-success/1427819)（3 赞）：用户强烈反对强行合并日常对话与工程工作模式，指责对话中断、加载失败与额度挤压正削弱专业用户体验。
- **Pro 200 美元席位容量报错与 12-05 后质量/工具退化**：
  - [Forum #1427202](https://community.openai.com/t/urgent-4-days-outage-chatgpt-pro-200-blocked-in-codex-desktop-with-selected-model-is-at-capacity-server-overloaded-while-free-account-works/1427202)：Pro 200 美元用户反映 Codex 桌面端连续 4 天报错 `"Selected model is at capacity"` / `server_overloaded`，累计 121 次错误，但在同一台 Windows 10 电脑与网络下换用免费账号却可正常工作。
  - [Forum #1427268](https://community.openai.com/t/selected-model-is-at-capacity-please-try-a-different-model-persistent-issue-since-november-30-2026-chatgpt-pro-200/1427268)（3 赞）确认 Pro 200 美元席位自 11 月 30 日起持续出现同类容灾阻塞。
  - [Forum #1427676](https://community.openai.com/t/severe-regression-since-dec-5-in-chat-quality-and-tool-access-no-answers-here-5-6-6-0-6-2/1427676)（8 回复）：Plus 客户报告自 12 月 5 日事故后多个模型版本工具调用和对话质量严重下滑且官方尚未给出排查结果。
- **开发接口与产品可用性实测缺陷**：
  - [Forum #1427340](https://community.openai.com/t/pdf-input-reads-text-but-misses-vector-graphics-reproducible-across-three-projects/1427340)（14 赞，今日最高赞故障贴）：12 月 8 日在三个独立 OpenAI 项目中可稳定复现 Responses API 能读取 PDF 文字却漏读或报错简单矢量图形的回归 bug。
  - [Forum #1427518](https://community.openai.com/t/chatgpt-sites-recurring-infrastructure-failures-and-unresolved-technical-escalation/1427518)：投诉 ChatGPT Sites 反复发生构建、生产部署、数据库与定时任务基础设施故障且工单长期无果。
  - [Forum #1427837](https://community.openai.com/t/legitimate-academic-research-triggers-false-positive-for-safety-flags/1427837)：高校教师投诉合法学术研究被重复触发安全误报且无触发说明；此外昨日已收录的 Codex `0.174.0` 长会话提示词缓存失配 Issue `#66208` 仍处于未关闭状态。
- **Windows 端严重卡顿**：[r/codex `1ygcolu`](https://www.reddit.com/r/codex/comments/1ygcolu/) 与 [`1yg3x6a`](https://www.reddit.com/r/codex/comments/1yg3x6a/) 反馈 12 月 4 日至 5 日以来运行 4–5 个 Codex CLI 代理或使用 Codex 会拖垮 Windows 系统及邻近软件（Spotify、Excel 等）窗口缩放流畅度。
- **Dots 惰性与轻量模型幻觉风险**：[r/ChatGPT `1yfxdg5`](https://www.reddit.com/r/ChatGPT/comments/1yfxdg5/)（125 赞）严厉警告勿把 dot 用于严肃研究或事实核验，“confidently gave the wrong terminal”，指出聊天窗口下的 dot 响应类似轻量即时模式，反而会因返工浪费本就紧张的共享额度；[`1yfvmya`](https://www.reddit.com/r/ChatGPT/comments/1yfvmya/)（29 赞）吐槽在给 dot 下发监控邮箱与 Todoist 任务后多日毫无后台主动进展，“like poking a dead body with a stick”。
- **反感高管“模糊预告”（vagueposting）**：[r/codex `1yfsd2w`](https://www.reddit.com/r/codex/comments/1yfsd2w/)（371 赞，161+ 评论）集中嘲讽 OpenAI 员工只转发“big”一类吊胃口暗示却不解决付费额度收紧与实际编码体验问题。

## 口碑判断

- **总体情绪**：**偏负向（结构性撕裂加剧）**
- **置信度**：**中高**（基于 12 篇官方论坛高活跃投诉/公告贴、6 篇多评论 Reddit 热帖、多起 GitHub 实测 Issue 与第三方商业/媒体验证，非单帖孤证）
- **核心判断与样本偏差说明**：过去 24 小时里，Codex Capture 的实用价值、Dotmail 的轻量邮件入口与 Dots 在明确结构化任务中的省心表现确实在高级用户中积累了真金白银的正向反馈；但商业化和工程稳定性上的“负向声量”在数量与情绪烈度上显著压过新特性利好——尤其是 12 月以来的 Chat/Work 额度并池、Pro 200 美元席位容量报错（与免费账号的荒诞反差）、Responses API PDF 矢量识别突发性退化以及高管继续只放“big”模糊预告，导致中高频工程师与年付 Business 用户的信任度明显受损。需注意技术论坛与 Reddit 天然放大付费摩擦和故障回报，沉默的按需常规用户比例无法从公开贴直接量化。

## 对比与竞争信号

- **Codex CLI vs Claude Code / Cline / Pi / Kilo Code / OpenCode / Cursor**：
  - 独立对比平台 [Paradev](https://paradev.com/compare/best-coding-agents) 于 12 月 8 日更新 18 款主流 CLI 编码代理横向评测：指出 Claude Code 在并行子代理与 hooks 插件生态方面仍最完整；而 Codex CLI 是主要大模型实验室中最强的 Apache-2.0 开源代表，支持内置 worktree、`codex exec` 与云端延续，且同一 ChatGPT 订阅即可打通 CLI、IDE 与桌面端，但在仅凭 API Key 运行时缺少云端特性。
  - [OpenRouter AI 编码代理真实用量与成本分析](https://openrouter.ai/blog/insights/ai-coding-agents/)（12 月 4 日发布的 30 天实测基线，列邻近参考）显示：通过其网关路由的专用编码代理流量中，Claude Code 居首（44.69T tokens，+74%），Kilo Code（23.59T）与极简开源代理 `pi`（16.58T，+58%）紧随其后，Codex（13.20T，+50%）位列第四、每次请求均值仅 `69k` tokens 为前七名中最低，Cline（11.13T）环比下滑 37%。关键成本发现是：**10–49 轮会话在同模型下不同 Agent 间的中位价格差距仅 `0.90x–1.26x`，而切换模型差距达 55 倍**（例如在 Claude Code 中 `Claude Opus 5.5` 中位 1.331 美元 vs `GPT-6 Luna` 中位 0.024 美元）；值得注意的是 Codex 跑 `GLM 5.3` 长会话（50+ 轮）中位成本仅 0.452 美元（四款对比中最省），但交叉跑竞品 `Claude Opus 5.5` 时达到 2.364 美元，高于 Claude Code 本身的 1.331 美元。
  - Hacker News 今日新帖 [HN #50817759](https://bronto.io/blog/why-it-took-four-months-of-telemetry-to-fix-my-claude-code-setup) 披露了四个月 Claude Code 全量遥测（`12.3B` tokens，其中 `95%` 为缓存读取）调优案例，通过削减上下文与异步化 hooks 将单次工具等待缩短 92%，凸显与 Codex `#66208` 同样聚焦的“长会话缓存效率与子代理路由开销”已成为代理框架核心竞争点。
  - 录屏工作流方面，[Chaen.ai](https://chaen.ai/en/journal/2026-12-08-codex-capture-pr-demo-video-649344/) 对比指出过去使用 Claude Code 搭配 Playwright 必须手工配置录屏与外部字幕剪辑，Codex Capture 将其原生内建为单句指令，形成阶段性差异化体验。
- **Dots vs Meta Muse / Hermes Agent / OpenClaw**：Greg Brockman 在 [Fortune Brainstorm AI](https://fortune.com/2026/12/08/openai-greg-brockman-meta-muse-free-dots-more-powerful-model-brainstorm-ai/) 批评 Meta 免费版 Muse，称 Dots 使用了更强大的底层模型；但 Reddit 讨论 [`1yfvmya`](https://www.reddit.com/r/ChatGPT/comments/1yfvmya/) 与 [`1yfxdg5`](https://www.reddit.com/r/ChatGPT/comments/1yfxdg5/) 反映部分用户嫌 dot 过于被动、“像用棍子戳不动”，而更青睐自带主动信息流的 Muse 或自托管可控推理模型（如用 `Hermes Agent` 接 OpenAI API、或 `OpenClaw`）。
- **GPT-Image-2.6 vs Google Nano Banana 3**：Google 于 12 月 8 日推出支持对象级点选编辑、透明通道与可编辑分层 SVG 的 Nano Banana 3（[Decrypt](https://decrypt.co/384843/google-launches-nano-banana-3-openai-photoshop)、[OrcaRouter](https://orcarouter.ai/blog/nano-banana-3-vs-gpt-image-2-6)）。截至发稿，OpenAI 的 `GPT-Image-2.6 Sunburst` 仍以 `1,266 Elo` 稳居 Artificial Analysis 文生图榜首并支持已验证的 SVG、动画 GIF 与标记覆盖编辑，但缺席 Batch API 5 折优惠及 8K/固定分辨率阶梯定价，两者正从“生成单图审美”全面转向“设计工作流可编排性”竞争。

## 日期未确认

- **JetBrains AI Assistant 新构建 `263.8311.213` / `263.8311.220`（2026-12-08 下午上传）**：[JetBrains Marketplace API](https://plugins.jetbrains.com/api/plugins/22282/updates) 显示两条插件构建分别于 `2026-12-08 17:06` 与 `18:47 (+08:00)` 上传，但其自带更新说明均仅提供通用 "What's New" 外链而未列出具体变更项，无法核实是否涉及 OpenAI 或 Codex IDE 集成改动。

## 观察池

- **[未证实传闻] `gpt-saffron`、`gpt-marigold` 与灰度 `GPT-6.3 Astra Next`**：[Kingy AI](https://kingy.ai/blog/gpt-6-3-release-watch/) 核验第三方编程助手 Amp 的 npm macOS arm64 可执行文件时发现 `gpt-saffron`（早自 11 月 2 日出现）与新增的 `gpt-marigold`（12 月 8 日 08:32 UTC 版本出现，并在 16:26 UTC 后续构建中删除）；同期 [TestingCatalog](https://www.testingcatalog.com/openai-routes-some-codex-users-to-gpt-6-3-astra/)、[r/codex `1yfw1on`](https://www.reddit.com/r/codex/comments/1yfw1on/)（335 赞）与 [YouTube 视频](https://www.youtube.com/watch?v=24vME-KkqtE) 围绕 X 上局部测试者报告讨论所谓 `GPT-6.3` / `Astra Next` 灰度分流。**限制声明**：OpenAI 官方 API 目录、模型文档与发布日志均无上述代号或发布时间表，版主置顶亦明确强调尚无官方证实。
- **[未证实回滚] Chat / Work 共享限额与标签页恢复传闻**：[r/ChatGPT `1yfot0m`](https://www.reddit.com/r/ChatGPT/comments/1yfot0m/)（212 赞）出现大量用户发帖称自己账号下的 Chat 与 Work 独立标签或计费条已悄然恢复，但评论区各端表现高度不一致（有人仅移动端 UI 还原、也有人称实际未扣减 Work 额度），OpenAI 尚未发布任何正式回退说明。
- **[高管口头预告/未上线] `GPT-6.2 Cyber` 硬件固件二进制扫描服务**：Greg Brockman 在 Fortune Brainstorm AI 现场演示用 `GPT-6.2 Cyber` 入侵并修补路由器固件，并称正与合作方扩展推出商业二进制扫描服务（[Wisevoter](https://wisevoter.com/world/us/2026/12/09/openai-brockman-binary-scanning-service)），但官方未发布文档、上线时间或价格方案。
- **[Pre-release / 主干在研，尚未发布正式版]**
  - `openai/codex` 发布 [`rust-v0.177.0-alpha.1`](https://github.com/openai/codex/releases/tag/rust-v0.177.0-alpha.1) 预发行标签（无更新日志正文）；昨日已收录的 `0.174.0` 长会话提示词缓存失配 `#66208` 仍处于开放追踪中。
  - `openai/codex` 主干新合入：[#66536](https://github.com/openai/codex/commit/9290ff0e)（在 Dot 对话显示自动化审核卡片）、[#66532](https://github.com/openai/codex/commit/b87f9efa)（Composer 预测继承原回合 cyber access 权限）、[#66531](https://github.com/openai/codex/commit/9b04ebb9)（自动压缩后首请求发送排队 steer）、[#66530](https://github.com/openai/codex/commit/8ea4b9cb)（允许宿主按模型步限制工具）。
  - `openai/codex-security`：[#2439](https://github.com/openai/codex-security/pull/2439)（默认在内置 Codex 中优先使用 Daybreak Blue 模型）、[#3191](https://github.com/openai/codex-security/pull/3191)（MCP 支持搜索排序历史扫描并标记处理历史发现）。
  - `openai/openai-cli`：[#937](https://github.com/openai/openai-cli/pull/937)（新增独立/管道提示子命令 `responses ask`）、[#921](https://github.com/openai/openai-cli/pull/921)（`openai skills use` 终端调用已上传技能）、[#928](https://github.com/openai/openai-cli/pull/928)（管理操作 `--dry-run` 预览）。
  - SDK 与插件周边：`openai-agents-python` [#6589](https://github.com/openai/openai-agents-python/pull/6589)（明确 Realtime 不触发生命周期 hooks）与 [#6579](https://github.com/openai/openai-agents-python/pull/6579)（写提示失败时终止 Codex CLI）；`openai-agents-js` [#2884](https://github.com/openai/openai-agents-js/pull/2884)（工具 schema 保留递归 Zod 对象引用）；`openai/openai-openapi` 提交 [`c8fd55bb`](https://github.com/openai/openai-openapi/commit/c8fd55bb60522149110623a141c765ef697b7bd1)（图像响应增加模型 ID）；`openai/community-plugins` [#71](https://github.com/openai/community-plugins/pull/71)（Physical Engineering 插件打通 CAD/PCB/仿真交接）。
- **[邻近信号与较长窗口基准]** [OpenRouter 编码代理报告](https://openrouter.ai/blog/insights/ai-coding-agents/)（12-04 发布，统计 10-04 至 11-02 真实流量）及 [Bronto Claude Code 四个月遥测分析](https://bronto.io/blog/why-it-took-four-months-of-telemetry-to-fix-my-claude-code-setup)（12-07 发文、12-09 登上 HN）作为竞品对比与成本上下文保留。

## 来源链接

### 官方发布、文档与案例
- [GitHub Release: openai/codex rust-v0.175.0](https://github.com/openai/codex/releases/tag/rust-v0.175.0)
- [npm Registry: @openai/codex@0.175.0](https://registry.npmjs.org/@openai/codex/0.175.0)
- [npm Registry: @openai/codex-sdk@0.175.0](https://registry.npmjs.org/@openai/codex-sdk/0.175.0)
- [ChatGPT & Codex Changelog](https://learn.chatgpt.com/docs/changelog)
- [ChatGPT Release Notes (Dec 8, 2026)](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [Set up and use your dot's email](https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email)
- [Capturing screenshots and videos in Codex](https://help.openai.com/en/articles/20001731-capturing-screenshots-and-videos-in-codex)
- [ChatGPT Business plugin credit promotions](https://help.openai.com/en/articles/20001514-chatgpt-business-plugin-credit-promotions)
- [OpenAI Forum: Email for Dots - You've got dotmail!](https://community.openai.com/t/email-for-dots-you-ve-got-dotmail/1427782)
- [OpenAI Forum: OpenAI Capture Plugin](https://community.openai.com/t/openai-capture-plugin-capture-and-edit-videos-and-screenshots/1427248)
- [Scaling a coordinated response to critical vulnerabilities](https://openai.com/index/vulnerability-response-with-ai/)
- [Update-aware reasoning in an internal OpenAI model](https://openai.com/safety-alignment/update-aware-reasoning/)
- [Perplexity builds and secures AI search with Codex and Daybreak](https://openai.com/business/customer-stories/perplexity-builds-and-secures-codex/)
- [Millennium expands access to OpenAI models and expertise](https://openai.com/index/millennium-expands-openai-access/)
- [openai/openai-go v4.4.0](https://github.com/openai/openai-go/releases/tag/v4.4.0)
- [openai/openai-go v3/vertex/v1.0.6](https://github.com/openai/openai-go/releases/tag/v3/vertex/v1.0.6)
- [openai/openai-ruby v1.8.1](https://github.com/openai/openai-ruby/releases/tag/v1.8.1)
- [openai/terraform-provider-openai v2.0.0](https://github.com/openai/terraform-provider-openai/releases/tag/v2.0.0)
- [openai/terraform-provider-openai v2.1.0](https://github.com/openai/terraform-provider-openai/releases/tag/v2.1.0)
- [openai/snap-o 16.0.0](https://github.com/openai/snap-o/releases/tag/16.0.0)
- [OpenAI Status Incident #01M9A77Y1ESXC8R0B0SV7Q3M8F](https://status.openai.com/incidents/01M9A77Y1ESXC8R0B0SV7Q3M8F)
- [OpenAI Academy Events](https://academy.openai.com/public/events)

### 社区口碑（论坛 & Reddit）
- [Forum #1427340: PDF input reads text but misses vector graphics](https://community.openai.com/t/pdf-input-reads-text-but-misses-vector-graphics-reproducible-across-three-projects/1427340)
- [Forum #1427373: Shared usage limits undermining ChatGPT Business](https://community.openai.com/t/december-2026-update-shared-usage-limits-are-undermining-chatgpt-business-as-a-professional-engineering-platform/1427373)
- [Forum #1427653: Codex usage depleting faster on Plus](https://community.openai.com/t/codex-usage-depleting-significantly-faster-after-the-december-update-plus-subscriber-experience/1427653)
- [Forum #1427202: Pro 200 blocked in Codex Desktop while Free works](https://community.openai.com/t/urgent-4-days-outage-chatgpt-pro-200-blocked-in-codex-desktop-with-selected-model-is-at-capacity-server-overloaded-while-free-account-works/1427202)
- [Forum #1427268: Persistent capacity error since Nov 30 on Pro](https://community.openai.com/t/selected-model-is-at-capacity-please-try-a-different-model-persistent-issue-since-november-30-2026-chatgpt-pro-200/1427268)
- [Forum #1427676: Regression since Dec 5 in chat quality and tool access](https://community.openai.com/t/severe-regression-since-dec-5-in-chat-quality-and-tool-access-no-answers-here-5-6-6-0-6-2/1427676)
- [Forum #1427819: The Death of ChatGPT](https://community.openai.com/t/the-death-of-chatgpt-is-openai-destroying-its-own-success/1427819)
- [Forum #1427518: ChatGPT Sites infrastructure failures](https://community.openai.com/t/chatgpt-sites-recurring-infrastructure-failures-and-unresolved-technical-escalation/1427518)
- [Forum #1427608: Keep Chat independent, stop forced merger](https://community.openai.com/t/please-keep-chat-independent-stop-the-forced-merger/1427608)
- [Forum #1427837: Academic research triggers safety false positives](https://community.openai.com/t/legitimate-academic-research-triggers-false-positive-for-safety-flags/1427837)
- [Reddit r/ChatGPT: Dot isn't doing anything (1yfvmya)](https://www.reddit.com/r/ChatGPT/comments/1yfvmya/)
- [Reddit r/ChatGPT: WARNING Do NOT rely on Dot for serious reasoning (1yfxdg5)](https://www.reddit.com/r/ChatGPT/comments/1yfxdg5/)
- [Reddit r/codex: Are they launching new models? vagueposting backlash (1yfsd2w)](https://www.reddit.com/r/codex/comments/1yfsd2w/)
- [Reddit r/OpenAI: Update-aware reasoning discussion (1yg9l0c)](https://www.reddit.com/r/OpenAI/comments/1yg9l0c/)
- [Reddit r/codex: Codex causing massive lags since Dec 4-5 (1ygcolu)](https://www.reddit.com/r/codex/comments/1ygcolu/)
- [Reddit r/codex: Codex cause lag on Windows resize (1yg3x6a)](https://www.reddit.com/r/codex/comments/1yg3x6a/)

### 行业报道、对比评测与观察池/日期未确认
- [PPC Land: ChatGPT ads Start chat button & partner defaults](https://ppc.land/chatgpt-ads-get-a-start-chat-button-but-advertisers-dont-see-the-chats/)
- [YouTube: ChatGPT Ads Partner Apps Default Dec 9](https://www.youtube.com/shorts/o12jPWZZ-BA)
- [Chaen.ai: Codex Capture vs Claude Code + Playwright](https://chaen.ai/en/journal/2026-12-08-codex-capture-pr-demo-video-649344/)
- [AP News: Tumbler Ridge lawsuit alleges ChatGPT helped evade detection](https://apnews.com/article/chatgpt-canada-school-shooting-tumbler-ridge-cf1be71cd22b294112ed83f7c11c57c7)
- [NeoTeo / WSJ summary: Tumbler Ridge warnings](https://www.neoteo.com/en/openai-tumbler-ridge-warnings-wsj-reports-investigators-urged-alerting-police)
- [Emergent: Burnham and Altman Discuss International AI Safeguards](https://emergent.sh/news/burnham-altman-discuss-international-ai)
- [StateScoop: How Tennessee helped shape OpenAI's approach to government](https://statescoop.com/how-tennessee-helped-shape-openais-approach-to-government/)
- [Wisevoter: Greg Brockman plans binary scanning service on GPT-6.2 Cyber](https://wisevoter.com/world/us/2026/12/09/openai-brockman-binary-scanning-service)
- [Fortune: Brockman on Meta free Muse vs Dots](https://fortune.com/2026/12/08/openai-greg-brockman-meta-muse-free-dots-more-powerful-model-brainstorm-ai/)
- [Fortune: Brockman on 2027 IPO window](https://fortune.com/2026/12/08/openai-greg-brockman-leader-in-waiting-ipo-2027-most-likely-simple-business/)
- [Paradev: Best AI Coding Agents in 2026](https://paradev.com/compare/best-coding-agents)
- [Decrypt: Google Launches Nano Banana 3 vs OpenAI GPT-Image-2.6](https://decrypt.co/384843/google-launches-nano-banana-3-openai-photoshop)
- [OrcaRouter: Nano Banana 3 vs GPT-Image-2.6](https://orcarouter.ai/blog/nano-banana-3-vs-gpt-image-2-6)
- [OpenRouter: AI Coding Agents Ranked by Real Usage and Cost](https://openrouter.ai/blog/insights/ai-coding-agents/)
- [Bronto: Four Months of Claude Code Telemetry (HN #50817759)](https://bronto.io/blog/why-it-took-four-months-of-telemetry-to-fix-my-claude-code-setup)
- [JetBrains Marketplace Updates API: AI Assistant 22282](https://plugins.jetbrains.com/api/plugins/22282/updates)
- [GitHub Pre-release: openai/codex rust-v0.177.0-alpha.1](https://github.com/openai/codex/releases/tag/rust-v0.177.0-alpha.1)
- [GitHub Commit: openai/codex #66536 (Dot automation review card)](https://github.com/openai/codex/commit/9290ff0e)
- [GitHub Commit: openai/codex #66532 (Composer prediction cyber access)](https://github.com/openai/codex/commit/b87f9efa)
- [GitHub Commit: openai/codex #66531 (Auto-compaction queued steers)](https://github.com/openai/codex/commit/9b04ebb9)
- [GitHub Commit: openai/codex #66530 (Per-step host tool restriction)](https://github.com/openai/codex/commit/8ea4b9cb)
- [GitHub PR: openai/codex-security#2439](https://github.com/openai/codex-security/pull/2439)
- [GitHub PR: openai/codex-security#3191](https://github.com/openai/codex-security/pull/3191)
- [GitHub PR: openai/openai-cli#937](https://github.com/openai/openai-cli/pull/937)
- [GitHub PR: openai/openai-cli#921](https://github.com/openai/openai-cli/pull/921)
- [GitHub PR: openai/openai-cli#928](https://github.com/openai/openai-cli/pull/928)
- [GitHub PR: openai/openai-agents-python#6589](https://github.com/openai/openai-agents-python/pull/6589)
- [GitHub PR: openai/openai-agents-python#6579](https://github.com/openai/openai-agents-python/pull/6579)
- [GitHub PR: openai/openai-agents-js#2884](https://github.com/openai/openai-agents-js/pull/2884)
- [GitHub Commit: openai/openai-openapi c8fd55bb](https://github.com/openai/openai-openapi/commit/c8fd55bb60522149110623a141c765ef697b7bd1)
- [GitHub PR: openai/community-plugins#71](https://github.com/openai/community-plugins/pull/71)
- [Kingy AI: GPT-6.3 release watch (gpt-saffron & gpt-marigold)](https://kingy.ai/blog/gpt-6-3-release-watch/)
- [TestingCatalog: OpenAI routes some Codex users to GPT 6.3 Astra](https://www.testingcatalog.com/openai-routes-some-codex-users-to-gpt-6-3-astra/)
- [Reddit r/codex: Possible GPT-6.3 Astra and Sol release? (1yfw1on)](https://www.reddit.com/r/codex/comments/1yfw1on/)
- [YouTube: gpt-saffron & gpt-marigold breakdown](https://www.youtube.com/watch?v=24vME-KkqtE)
- [Reddit r/ChatGPT: Shared usage merger rollback reports (1yfot0m)](https://www.reddit.com/r/ChatGPT/comments/1yfot0m/)

## 采集状态

- **主采集时间窗**：2026-12-08 11:00 +08:00 至 2026-12-09T11:11:54+08:00
- **已查核来源统计**：覆盖 OpenAI 官方 RSS、Product Release Notes、Developers 文档/Models/Deprecations/Changelog、Learn ChatGPT 文档/Changelog、Help Center（ChatGPT/Business/Enterprise/Model Release Notes 与新文档）、OpenAI Status、OpenAI Academy、OpenAI GitHub 全组织 29 个近 24 小时活跃仓库及发行/提交、VS Code 与 JetBrains Marketplace API、npm 与 PyPI 注册表、OpenAI Developer Forum、Hacker News、Reddit、YouTube 及主流科技媒体；未在正式条目中重复收录昨日基线已覆盖的旧背景。
- **二次补搜**：未触发（首轮即核实大量一手动向，保留 74 条去重链接，候选集共 83 条）。
- **部分失败或受限来源**：`learn.chatgpt.com/docs/changelog.md` 返回 HTTP 404（改读取 HTML 版 `learn.chatgpt.com/docs/changelog`）；`www.npmjs.com` 页面对 CLI HEAD 请求返回 HTTP 403（已改核 `registry.npmjs.org` 注册表 JSON）；`fortune.com` 受付费墙拦截（已结合搜索摘要及 Wisevoter 转述核对）；`statescoop.com` 与 `r/singularity/comments/1yg9euf/` 的网页全文抓取工具受限（已结合搜索摘要及 `r/OpenAI` 同题帖交叉确认）；Reddit 原始 JSON 与 X/Twitter 时间线直连受反爬/登录限制（Reddit 已改用 `google:browse` 核实原帖与评论）。

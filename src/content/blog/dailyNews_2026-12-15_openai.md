---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-15T00:00:00+08:00"
updatedAt: "2026-12-15T11:10:56+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "Meet Skydive"
featuredUrl: "https://openai.com/index/meet-skydive/"
featuredSummary: "OpenAI 发布 macOS 版 ChatGPT 实时桌面控制功能 Skydive，通过实时屏幕视频流与音频流由 GPT-6.1 Terra 驱动，步级响应较旧版提速 17×（Fastest 26×），面向非 EEA/UK/CH Pro 及全球 Business Premium 开放。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-14"
featuredTags: ["官方","Skydive","Tier1","Tier2"]
featuredImage: "https://images.ctfassets.net/kftzwdyauwt9/6y5aYY5EyCijGgcWMLBTyH/741474c664d176a852c575a1244b08ef/meet-skydive-open-graph.png?w=1600&h=900&fit=fill"
featuredImageAlt: "OpenAI Skydive 实时语音与桌面电脑控制官方配图"
featuredImageCaption: "OpenAI 发布 macOS 桌面实时电脑控制能力 Skydive，基于 GPT-6.1 Terra 视频流与音频流实现逾 10 倍响应提速"
tags:
  - "安全"
  - "定价与配额"
  - "对齐"
  - "故障"
  - "观察池"
  - "官方"
  - "较旧背景"
  - "竞品"
  - "媒体"
  - "模型"
  - "弃用"
  - "日期未确认"
  - "社区"
  - "治理"
  - "Agent"
  - "Agents"
  - "AgentsSDK"
  - "API"
  - "Assistants"
  - "Business"
  - "ChatGPT"
  - "Codex"
  - "Desktop"
  - "Dots"
  - "Enterprise"
  - "Forum"
  - "GitHub"
  - "Gov"
  - "GPTs"
  - "Hate"
  - "HN"
  - "Love"
  - "OpenAI"
  - "Plugins"
  - "Reddit"
  - "SDK"
  - "Security"
  - "Skydive"
  - "Sora"
  - "Tier1"
  - "Tier2"
  - "Tier3"
  - "YouTube"
---

## 今日概览

过去 24 小时（北京时间 `2026-12-14T11:00:00+08:00` 至 `2026-12-15T11:10:56+08:00`），OpenAI 迎来年末最密集的产品架构与治理同步发布日。官方在 ChatGPT macOS 桌面端正式推出实时屏幕视频流与语音操控能力 **Skydive**（[官方公告](https://openai.com/index/meet-skydive/)），底层由 **GPT-6.1 Terra** 驱动，摒弃过去“截图—推理—点击—再截图”的串行回合循环，改为连续桌面视频流与音频 Token 流输入；OpenAI 宣称单步操作响应速度较旧版提升 17 倍（Pro 500 `Fastest` 档位达 26 倍）、OSWorld 2.1 端到端任务由 11 分钟缩至约 2 分钟，但目前仅面向非 EEA/英国/瑞士的 Pro 用户及全球 Business Premium 用户开放。同日，OpenAI 正式将 ChatGPT 的 **Chat 与 Work 标签页合二为一**、在 Plus/Pro/Business 落地 **ChatGPT 与 Codex 共享 Token 额度**，并宣布 **Dots** 全球全量（含 EEA/英国/瑞士）及企业版默认开启。

<figure class="source-image">
  <a href="https://openai.com/index/meet-skydive/"><img src="https://images.ctfassets.net/kftzwdyauwt9/6y5aYY5EyCijGgcWMLBTyH/741474c664d176a852c575a1244b08ef/meet-skydive-open-graph.png?w=1600&amp;h=900&amp;fit=fill" alt="OpenAI Skydive 实时语音与桌面电脑控制官方配图" loading="lazy" /></a>
  <figcaption><a href="https://openai.com/index/meet-skydive/">OpenAI 发布 macOS 桌面实时电脑控制能力 Skydive，基于 GPT-6.1 Terra 视频流与音频流实现逾 10 倍响应提速</a></figcaption>
</figure>

研发与治理侧同样看点密集：对齐团队负责人 Kai Chen 与 OpenAI 发文承诺**不追求完全递归自我改进（Full RSI）**并将原“RSI”团队更名为 **Research Intelligence**；Dean Ball 发文探讨以市场化/强制性保险承保前沿实验室内部“失控风险”。GitHub 仓库侧，`openai-openapi` 新增法律模型 `gpt-6.3-astra-law` 与 V2 Session `persistent` 推理级别，官方五大主力 SDK 集中发布小版本，同时 **Vite CVE-2026-140097（CVSS 9.1）** 野外漏洞正专项收割 Codex Token 等 AI 编码凭证，而 OpenAI Status 当前正处于 **ChatGPT 打开与分享文件延迟**实时故障调查中。

## Tier 1 核心生态追踪（全量单列）

| 核心板块 | 过去 24 小时最新状态 | 关键版本 / 指标与补充事实 |
| --- | --- | --- |
| **Codex CLI** | **有预发布与高密度 Issues，稳定版未变** | GitHub 稳定版仍为 [`rust-v0.177.4`](https://github.com/openai/codex/releases/tag/rust-v0.177.4)（12-12）；24h 内连发 `rust-v0.178.0-alpha.6`/`alpha.7`/`alpha.5.1` 及 [`rust-v0.179.0-alpha.2`](https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.2) 共 4 个 alpha；全仓合并 76 PR、新增 201 Issues；受 Vite CVE-2026-140097 凭证窃取预警影响（npm 注册表是否同步未确认）。 |
| **VS Code / JetBrains 集成** | **无新 GA 发行，受事故与口碑双重承压** | 官方 Changelog 与仓库未发布新版 IDE 插件；`12-13` Codex 异常率事故中 VS Code extension 仍列受影响监控组件；`r/codex` 用户发帖批评 VS Code Codex 扩展 Harness 不如 GitHub Copilot 内置体验（JetBrains 插件库直连同步未确认）。 |
| **Codex Cloud / 远程任务与 PR Agent** | **无新功能更新，12-13 事故仍在监控** | `status.openai.com` 显示 12-13 起 Codex on Web/API 异常率升高事件仍处于 `Monitoring`；论坛持续出现 Pro 200（200 美元档） 订阅无法访问 Codex Cloud 及长达 12 天不稳且工单被关闭的投诉。 |
| **ChatGPT Agentic 模式（Work 合并 / Dots / Skydive）** | **重大架构合并与全球放量** | 12-14 起移除独立 Chat/Work 标签页并入单一会话，默认 `Instant` 可自动升维（`Medium+` 解锁云浏览器/Slides/Sites）；Plus/Pro/Business 启用 ChatGPT+Codex 共享额度；Dots 面向 Plus/Pro/Business 全球开放（含 EEA/UK/CH）且 Enterprise 默认开启；macOS 桌面端上线 Skydive（5~25h/周共享额度）。 |
| **当前官方 Agent 构建产品** | **现行矩阵更新（Agent Builder 已停服）** | 据官方文档基线，**Agent Builder 已于 2026-11-30 停服**；当前官方产品体系为 `Agents API`、`Agents SDK`、`ChatKit`、`Plugins / Skills / MCP / Tunnel`、`Decisions API`、`Workspace Agents` 与 ChatGPT `Dots`。24h 内 [`openai/plugins#450`](https://github.com/openai/plugins/pull/450) 合入 Daybreak 本地安全技能。 |
| **Responses API** | **OpenAPI Schema 新增模型与会话级别** | `openai-openapi` 新增 [`gpt-6.3-astra-law`](https://github.com/openai/openai-openapi/commit/81025de8e07aa81f23719e0ba498a5dd6fe5f837) 至 Responses/Completions 枚举，并向 V2 Session API 新增 [`persistent`](https://github.com/openai/openai-openapi/commit/f81ac051321282918aa7591b962e0a7f14cf9c58) 推理级别（无时间上限）；公开文档基线仍为 12-11 上线的 `gpt-6.3-astra`、`video_read` 与 `persistent reasoning` beta。 |
| **Agents SDK（Python / TS）与核心 SDK** | **Python SDK 预发布 + 五大核心 SDK 齐发** | [`openai-agents-python v1.0.0-alpha.7`](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.7) 发布（Temporal 目录视图与诊断，`0.28.0` 仍待 PR `#6642`）；`openai-agents-js` 新增 4 笔文档/示例提交；GA 核心库集中发版：`openai-python v3.69.1`、`openai-node v7.74.1`、`openai-go v4.8.0`、`openai-ruby v1.12.1`、`openai-java v5.4.0`（含组织水印配置）；各库已合入 `gpt-6.3-astra-law` PR 待下次发版。 |
| **Assistants API 弃用与迁移状态** | **已正式日落，微调与 Daybreak 别名同日收紧** | [`Assistants API`](https://developers.openai.com/api/docs/assistants/migration) 已于 `2026-08-26` 彻底日落停服，官方要求全部迁往 `Responses API` + `Conversations`。24h 内 `openai-openapi` 新增 [`fine-tuning` 自助微调端点](https://github.com/openai/openai-openapi/commit/eea0050ca0a87290db4b409a8bdbdcd3750be86b)停服公告（`2026-12-15` 今日关闭）及 [`Daybreak Blue/Red latest` 别名](https://github.com/openai/openai-openapi/commit/1d9bb02cf6e1893cd7a4cd09ee4f2a18d5425547)弃用（`2026-12-14` 例外租户退场）。 |
| **Realtime API / GPT-Live** | **无新 API 版本，Skydive 传输架构引关注** | 官方未发新 Realtime/GPT-Live 文档；社区分析桌面包称 Skydive 疑采用 WebRTC 通道传输；Reddit 出现一例 GPT-Live 误判通话已结束并旁白议论用户的体验故障汇报（时间与复现待确认）。 |
| **当前官方 GPT / 推理 / Codex 模型家族** | **Chat 滑块重构 + `astra-law` 入库** | ChatGPT 统一滑块由 `GPT-6.2 Sol`（Instant/Medium/High）与 `GPT-6.3 Astra`（Light/Medium/Pro）组成，Chat 端以 `Pro` 替代原 Work `Ultra` 标签，`GPT-6.2 Sol Work` 迁至 `Older models`；`Skydive` 固定使用 `GPT-6.1 Terra`；API Schema 入库 `gpt-6.3-astra-law`；Codex 中 `GPT-6.3 Astra` 正面临配额消耗快与风控误报争议。 |

## Tier 2 产品与工具矩阵

| 产品模块 | 过去 24 小时变动 | 关键细节与备注 |
| --- | --- | --- |
| **Browser / Operator 能力** | **内置浏览器并入主对话 + Skydive 接管本地 GUI** | 原 Work 内置云浏览器随 Chat+Work 合并进入主对话，选中 `Medium` 及以上推理即可触发网页操作与网站托管；macOS 本地由 Skydive 接管屏幕视频流操作。 |
| **Desktop Apps（含 Skydive macOS）** | **macOS 上线 Skydive，Windows 故障与缺席承压** | macOS ChatGPT 桌面端新增 Skydive（需屏幕录制、辅助功能/设备控制权限，支持 `Control+Space` 呼出与鼠标/双击 `Esc` 瞬时接管）；论坛反映未明示 macOS 系统门槛（疑需较新版 macOS）；Windows 端暂无 Skydive 时间表，且报 Work 模式无法建新对话及闲置掉额度 Bug。 |
| **Voice / 听写与输入** | **无独立 Voice 新版，Skydive 引入桌面持续听写** | Skydive 支持与语音对话无缝混合（`Command+D` 切换），且后台持续聆听会按分钟消耗共享额度；另见社区反映疑似语音误判挂断异常。 |
| **Connectors / MCP 与 Plugins** | **Daybreak 安全技能入库，Dots-Slack 报错持续** | `openai/plugins#450` 将 Daybreak 本地安全技能加入 Codex API-key 目录；`openai/codex` 已内置 `/plugins` 支持；论坛反馈个人 `Dot` 重新授权 Slack 时触发 HTTP 500 故障仍未获解决。 |
| **Status 与 Pricing / 配额机制** | **新增实时文件故障 + 共享额度正式生效** | `status.openai.com` 当前正在调查 **“Delays opening and sharing files in ChatGPT”**（影响 Pages 附件与共享对话文件处理卡死），同时 `12-13` ChatGPT/Codex 异常率升高仍在 Monitoring；ChatGPT 与 Codex 正式共享额度池，仅 `Instant` 文本不扣额度；Skydive `Fastest` 为 Pro 500 专属且消耗极快。 |
| **其余无新增模块（GPTs / Canvas·Pages·Sites / Sora / GPT Image）** | **无新功能上线（含退场余波与故障关联）** | **GPTs/GPT Store** 已过 `2026-12-11` 标准退场期（FedRAMP 与核准延期企业可延至 `2027-02-28`），社区挽留贴仍在活跃；**Pages** 上传附件受今日 ChatGPT 文件处理延迟实时故障波及，Canvas/Sites 无新增特性；**Sora** App（04-26）与 API（09-24）均已永久下线无替代模型；**GPT Image** 无版本更新，仅见社区反馈生图高额消耗共享额度。 |

## Tier 3 企业、科研、安全与行业动态

- **企业级（Business / Enterprise / Gov）**：
  - **权限继承与规模化放量**：[Enterprise and Edu release notes](https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes) 于 `12-14` 更新说明，Business 工作区原位升级 Enterprise 时将继承支持的成员权限，但 Dots 本地电脑控制等能力仍需单独审批。同日 [Dots 官方页更新](https://openai.com/index/introducing-dots/)确认 Dots 已在 **ChatGPT Enterprise 工作区默认开启**，且可在全球（含 EEA/英国/瑞士）的 Plus/Pro/Business 账号中使用；**Skydive** 全球同步面向 **Business Premium** 席位开放（5 小时/周），Enterprise 尚未接入。
  - **运维自动化与政府培训**：Terraform 官方仓开出 [`openai/terraform-provider-openai#197`](https://github.com/openai/terraform-provider-openai/pull/197)，准备支持以代码管理 ChatGPT 工作区策略与查询群组；[OpenAI Academy](https://academy.openai.com/public/events) 于美东/GMT 12-14 举行面向美国政府的 Codex 101 与新闻互动直播，并于今日（12-15 19:00 / 20:30 GMT）继续开展政府版 ChatGPT 101 与管理员部署专场。
- **科研、对齐、法律模型与前沿治理**：
  - **明确否决无人类监督的全递归自我改进**：对齐团队负责人 Kai Chen 与 OpenAI 发布《[Preserving human understanding in the age of superintelligence](https://openai.com/index/preserving-human-understanding/)》，把“维护人类理解力与主体性”定为显式研发目标，要求模型输出保持可解释（坦承内部已饱受模型产出冗长“slop”文本困扰）、工作负载负责人签署人类安全案例声明，并正式宣布**不追求完全递归自我改进（Full RSI）**、将原“RSI”研究团队更名为 **Research Intelligence**。
  - **用保险定价约束前沿内部实验**：Dean Ball 于官方专栏发表《[Is insurance the answer?](https://openai.com/index/is-insurance-the-answer/)》（文首标注仅代表个人观点），以 OAI-HF 内部事件为例，提议要求前沿实验室为内部实验的“失控风险”购买商业或互助保险，由承担赔付风险的保险公司遴选真正独立的第三方技术评估机构，为监管“卡死创新”与“流于形式”提供市场化中间解。
  - **领域模型**：`openai-openapi` 新增 [`gpt-6.3-astra-law`](https://github.com/openai/openai-openapi/commit/81025de8e07aa81f23719e0ba498a5dd6fe5f837)，指向法律垂直配置的 GPT-6.3 Astra；`openai/math` 仓过去 24 小时无新增提交。
- **安全、基础设施与供应链警报**：
  - **Skydive 并行安全栈与隐私边界**：据 [Skydive 公告](https://openai.com/index/meet-skydive/) 与 [GPT-6.1 Terra System Card Skydive 附录](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive)，OpenAI 为匹配毫秒级桌面操作重做了两阶段并行实时安全栈（激活探针 + 快速推理复核），发送消息或永久删文件前会暂停数秒等待确认。OpenAI 承诺不存储也不拿原始音视频训练，但**一旦安全检查触发告警，系统会留存提示词/语音转写、屏幕文本摘要及操作日志 30 天**并经人工审核（VentureBeat 指出 Skydive **不具备本地隐私黑盒遮罩区**，屏幕后台窗口内容同样会随视频流上传检测）。
  - **高危供应链漏洞收割 Codex Token**：安全追踪披露 **Vite dev server 漏洞 CVE-2026-140097**（CVSS 9.1，CISA KEV 要求联邦机构 12-14 前完成修补）正遭大规模野外利用，攻击者针对通过 `--host` 暴露的 Vite 开发服务注入隐藏 `/_sw_rpc` 端点并读取磁盘，专项窃取 **OpenAI Codex Token**、Claude Code 密钥与 Google Antigravity/Gemini CLI OAuth 凭证（[AI Weekly](https://aiweekly.co/alerts/vite-flaw-harvests-claude-code-codex-gemini-cli-credentials)）。
  - **安全工具更新与风控误杀**：[`openai/fence v0.16.0`](https://github.com/openai/fence/releases/tag/v0.16.0) 发布；[`openai/codex-security`](https://github.com/openai/codex-security/commit/a877d7325922715fed68eec63edb737826135874) 过去 24 小时密集合入十余笔评估与路径识别修复；与之形成反差的是，Codex 仓出现多起 `cyber_policy` 误报阻断正常开发/数学证明投诉（`#68089`、`#68008`、`#67961`）。

## 官方更新（按时间倒序）

1. **2026-12-15（正在调查）** · **OpenAI Status 新增 ChatGPT 文件处理延迟实时事故**：上传至 ChatGPT（含 Pages 附件及共享对话文件）可能长期处于处理中或无法打开分享（[status.openai.com](https://status.openai.com/)）。
2. **2026-12-15 01:32 UTC（09:32 +08:00）** · **`openai-openapi` 新增 `gpt-6.3-astra-law` 与六大官方库适配 PR**：将法律向模型加入 Responses/Completions 模型列表（[`81025de`](https://github.com/openai/openai-openapi/commit/81025de8e07aa81f23719e0ba498a5dd6fe5f837)，`openai-python#4417`、`openai-node#3283`、`openai-go#1404`、`openai-ruby#1217`、`openai-java#1532`、`openai-cli#980` 均已合并待发版）。
3. **2026-12-14 22:08–22:28 UTC（12-15 06:08–06:28 +08:00）** · **五大主力 SDK 集中发布正式版本**：包括 [`openai-python v3.69.1`](https://github.com/openai/openai-python/releases/tag/v3.69.1)、[`openai-node v7.74.1`](https://github.com/openai/openai-node/releases/tag/v7.74.1)、[`openai-go v4.8.0`](https://github.com/openai/openai-go/releases/tag/v4.8.0)、[`openai-ruby v1.12.1`](https://github.com/openai/openai-ruby/releases/tag/v1.12.1)、[`openai-java v5.4.0`](https://github.com/openai/openai-java/releases/tag/v5.4.0)；同期 [`codex rust-v0.179.0-alpha.2`](https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.2) 等 4 个 alpha 预发布上线。
4. **2026-12-14 21:47 UTC（12-15 05:47 +08:00）** · **V2 Session APIs 新增 `persistent` 推理级别与多项端点退场公告**：`openai-openapi` 添加无时间截止上限的 [`persistent`](https://github.com/openai/openai-openapi/commit/f81ac051321282918aa7591b962e0a7f14cf9c58) 配置，并于同日明确 [`Daybreak Blue/Red latest`](https://github.com/openai/openai-openapi/commit/1d9bb02cf6e1893cd7a4cd09ee4f2a18d5425547) 别名（12-14）与[自助微调端点](https://github.com/openai/openai-openapi/commit/eea0050ca0a87290db4b409a8bdbdcd3750be86b)（12-15）下线；[`openai/plugins#450`](https://github.com/openai/plugins/pull/450) 上线 Daybreak 本地安全技能。
5. **2026-12-14 18:01–18:53 UTC（12-15 02:01–02:53 +08:00）** · **`openai/fence v0.16.0` 与 `openai-agents-python v1.0.0-alpha.7` 发布**：分别更新沙箱防护工具与 Agents SDK 1.0 Temporal 诊断（[`fence v0.16.0`](https://github.com/openai/fence/releases/tag/v0.16.0)、[`agents-python alpha.7`](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.7)）。
6. **2026-12-14（美东白天/下午）** · **发布 `Skydive` macOS 实时电脑控制与 GPT-6.1 Terra 安全附录**：支持桌面视频流+语音并发控制，Pro 100/200/500 分别约 5/10/25 小时/周（Fastest 2.7h/周），Business Premium 5h/周（[Meet Skydive](https://openai.com/index/meet-skydive/)、[帮助文档](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac)、[Terra 安全附录](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive)）。
7. **2026-12-14** · **Chat 与 Work 合并、ChatGPT+Codex 共享额度、Dots 全球/企业默认开启**：更新 [ChatGPT & Codex Changelog](https://learn.chatgpt.com/docs/changelog)、[合版指南](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt)、[共享额度说明](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)、[ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)、[Enterprise Release Notes](https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes) 及 [Introducing dots](https://openai.com/index/introducing-dots/)。
8. **2026-12-14** · **发表对齐与 AI 保险治理长文**：[Preserving human understanding](https://openai.com/index/preserving-human-understanding/)（声明不追求 Full RSI、更名 Research Intelligence）与 [Is insurance the answer?](https://openai.com/index/is-insurance-the-answer/)。

## Love（社区正向反馈）

> *注：仅统计用户、开发者与第三方评测真实反馈，不计入 OpenAI 官方公告。*

- **Skydive 无障碍剪辑视频产生强烈情感共鸣**：两位残障创作者用语音通过 Skydive 操控 Premiere Pro 剪辑的演示视频在 Reddit 引爆好评，[`r/OpenAI 1ykvcc8`](https://www.reddit.com/r/OpenAI/comments/1ykvcc8/meet_skydive_use_your_computer_at_the_speed_of/) 与 [`r/singularity 1ykv9dv`](https://www.reddit.com/r/singularity/comments/1ykv9dv/okay_skydive_is_magic/) 众多用户称这是真正意义上的无障碍杀手级应用，呼吁将其纳入政府残障补助免费覆盖。
- **“实时视频流替代截图回合制”架构获技术人员认可**：[`r/ClaudeCode 1ykvzvg`](https://www.reddit.com/r/ClaudeCode/comments/1ykvzvg/cant_wait_for_skydive_in_claude_code/) 中大量习惯 Playwright 的开发者赞叹连续桌面视频流能捕捉悬停态和加载动画；Hacker News [`50895017`](https://news.ycombinator.com/item?id=50895017) 热议串中，习惯语音思维的用户称体验宛如电影《Her》。
- **一线实测速度与长程编码表现**：[VentureBeat](https://venturebeat.com/orchestration/openai-unveils-skydive-a-persistent-audio-visual-agent-that-controls-your-entire-computer-by-voice-in-near-realtime) 与 [36Kr](https://m.36kr.com/p/4112666091177474) 转述 MacStories 现场上手（链接详见观察池）及 2048 声控实测均肯定延迟骤降（数秒内即可按指令自动生成 RSS Apple Shortcut）；另有开发视频博主力赞突破（[YouTube](https://www.youtube.com/watch?v=ku-poG2uOuQ)）。编码方面，[`r/codex 1yl1j1y`](https://www.reddit.com/r/codex/comments/1yl1j1y/astra_63_persistence_has_been_building_rustcraft/) 分享使用 **GPT-6.3 Astra Persistent** 模式全周末连续用 Rust 从零打造可运行类 Minecraft 开源项目 `RustCraft`，稳定度获赞。

## Hate（社区负面与痛点反馈）

- **Skydive 配额极窄、区域/系统封锁与“隐私裸奔”引发激烈抵制**：
  - **配额焦虑与定价倒挂**：Plus/Free 无缘体验，100 美元档 Pro 100 仅够全周约 5 小时（[`r/codex 1ykxvh0`](https://www.reddit.com/r/codex/comments/1ykxvh0/openai_launches_skydive_realtime_computer_use/) 直呼“吃同一份便当盒”），甚至有用户仅跑 95 分钟任务进展有限便烧掉超 25% 周额度（[`codex#68084`](https://github.com/openai/codex/issues/68084)），论坛呼吁推出独立廉价订阅（[`1431470`](https://community.openai.com/t/suggestion-for-a-standalone-chatgpt-skydive-subscription/1431470)）。
  - **平台与地区歧视感强烈**：EEA/英国/瑞士 Pro 用户被排除引发欧洲用户群嘲，仅限 macOS 且未前置提示系统版本要求引发 Windows 与老版本 Mac 用户密集抗议（[`1431335`](https://community.openai.com/t/disappointed-in-macos-prioritization-yet-again-i-want-to-use-skydive/1431335)、[`1431360`](https://community.openai.com/t/please-support-skydive-on-macos-15-sequoia-for-apple-silicon-macs/1431360)）。
  - **屏幕隐私与办公实用性质疑**：[VentureBeat](https://venturebeat.com/orchestration/openai-unveils-skydive-a-persistent-audio-visual-agent-that-controls-your-entire-computer-by-voice-in-near-realtime) 指出无本地黑盒遮罩区，背景敏感信息全量上云（若触发风控还留存 30 天文本屏幕摘要）；HN [`50895621`](https://news.ycombinator.com/item?id=50895621) 与 [`r/OpenAI 1ykw803`](https://www.reddit.com/r/OpenAI/comments/1ykw803/the_implications_of_skydive_are_truly_scary/) 担忧麦克风劫持、爬虫防线崩溃及高昂价格泡沫；HN [`50895017`](https://news.ycombinator.com/item?id=50895017) 不少开发者吐槽开放办公区对着电脑持续“动嘴”既尴尬又费嗓子，打字更快；[Gizmodo](https://gizmodo.com/sam-altman-thinks-openai-just-had-its-iphone-moment-2000852534) 与 [MLQ.ai](https://mlq.ai/news/openai-debuts-skydive-on-macos-streaming-live-desktop-video-for-up-to-26x-faster-gpt-6-computer-control/) 也围绕其实际落地门槛与 Altman “iPhone 时刻”类比展开质疑。
- **ChatGPT 与 Codex 正式合池计费引爆付费用户反弹**：
  - 官方社区抗议长帖 [`1411466`](https://community.openai.com/t/please-keep-chatgpt-and-codex-usage-limits-separate-in-december-2026/1411466) 今日活跃度飙至 **1,118 回复 / 33,767 浏览**；GitHub 同日集中涌现严重额度 Bug：`#67899`（GPT-6.3 Astra High 1 分钟烧 20% 五小时额度）、[`#67942`](https://github.com/openai/codex/issues/67942)（Pro 实测消耗达文档标称 `0.33x` 的 3 倍多，达 `1.06x`）、[`#67993`](https://github.com/openai/codex/issues/67993)（简单打招呼扣 5%）、[`#68078`](https://github.com/openai/codex/issues/68078) 与 [`#68056`](https://github.com/openai/codex/issues/68056)（Windows 客户端未跑任务或闲置状态“Unknown”扣走 84.9% 周额度）。社区另有反馈生图高耗共用额度（待核实原帖）。
- **稳定性、客服黑洞与产品功能退步**：
  - 论坛出现 Pro 200（200 美元档） 订阅 Codex 连续 12 天不可用而客服直接结案（[`1431235`](https://community.openai.com/t/chatgpt-pro-200-codex-still-unreliable-after-12-days-original-support-case-closed-without-resolution/1431235)）、86 天 23 个工单 3 次导出数据全失败（[`r/OpenAI 1yl2nbz`](https://www.reddit.com/r/OpenAI/comments/1yl2nbz/86_days_23_support_case_references_3_failed_data/)）、macOS 桌面端 Work 无法开启新对话（[`codex#68065`](https://github.com/openai/codex/issues/68065)）、Codex 桌面端/CLI 缺失 Work 已具备的视频理解能力（[`codex#68073`](https://github.com/openai/codex/issues/68073)），以及 Dot 重连 Slack 报 500 错（[`1429549`](https://community.openai.com/t/existing-dot-cannot-reconnect-to-slack-after-allow-http-500/1429549)）。
- **风控误杀与旧款偏好流失余波**：
  - 正规 Mesa 驱动开发（[`#68008`](https://github.com/openai/codex/issues/68008)）、9 小时数学图灵完备推导（[`#67961`](https://github.com/openai/codex/issues/67961)）与 CLI 日常开发（[`#68089`](https://github.com/openai/codex/issues/68089)）屡遭 `cyber_policy` 误报中断；要求保留 `GPT-5.6 Sol` 的 [`1416781`](https://community.openai.com/t/please-keep-gpt-5-6-sol-available-in-chatgpt/1416781) 达 **840 回复 / 11,237 浏览**；`Monday` 与 Custom GPTs 退场引发持续悼念与重建倡议（[`1425031`](https://community.openai.com/t/lets-rebuild-monday-and-preserve-it-for-the-future/1425031)）。

## 口碑判断

- **当日情绪基调**：**技术范式惊艳，但商业配额、地域/平台限制与服务稳定性严重拖累，整体情绪强烈分化且负面抱怨占优。**
- **置信度**：**中高（High-Medium）**
- **判断依据**：
  1. HN 双热帖与 Reddit 主讨论串均由 Skydive 的“无障碍/视频流零延迟”高赞快速转向对其“5h/周共享额度、欧洲禁入、仅限 Mac 与全屏无遮罩隐私风险”的深度质疑；
  2. 官方社区首页被合并额度抗议（1,118 回复）、模型留存抗议（840 回复）、客服闭环失灵与 Skydive 系统限制抱怨占据；
  3. GitHub `openai/codex` 在 24 小时内净增 201 条 Issues，集中于实测额度异常扣减（`#67899`/`#67942`/`#68056`）与风控误杀（`#67961`/`#68008`），反映核心开发者的日常信赖度正承压。

## 对比与竞争信号

- **DeepSeek Harness (`dsh`)**：`deepseek-ai/deepseek-harness` 于 `2026-12-14` 发布 [`dsh-v0.3.0-rc.2`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2)，正式引入 Computer Use 插件开关、签名辅助与 `cua-mcp` 配置，并同步升级 `pi-ai 1.10.0`，正面切入桌面控制赛道；同日 [The New Stack](https://thenewstack.io/deepseek-flash-parallel-calls/) 报道 DeepSeek 廉价版 Flash 凭借并行工具调用在编码基准中击败 GPT-6.2 Sol 与 Claude Opus 5.5。
- **OpenCode (`anomalyco/opencode`)**：过去 24 小时维持高频工程提交（如 [`ce949a5`](https://github.com/anomalyco/opencode/commit/ce949a59cafe9cbca9bfec5b04c0de3088210c40) 为未知 Claude Agent 增加 1M 上下文回退并推进桌面端零 DOM 分配流式渲染）；[The New Stack](https://thenewstack.io/opencode-persistent-javascript-repl/) 报道其正在测试持久 JavaScript REPL 以避免 Agent 反复重写相同脚本。
- **Microsoft Freehand & Pi Coding Agent**：[The New Stack](https://thenewstack.io/microsoft-freehand-agent-harness/) 报道微软开源极简纯 Bash Agent Harness **Freehand**（直言主流框架过于臃肿，宣称在部分评测超越 Claude Code 与 Codex）；[`earendil-works/pi`](https://github.com/earendil-works/pi/commit/891f6c5229e7e443cb367b4e2ca092642705d8e2) 24h 内仍有 10 笔缓存预热与防过期重放修复提交，无新版发布。
- **Claude Code / Cursor / Copilot / Cline 等对比**：[`r/ClaudeCode 1ykvzvg`](https://www.reddit.com/r/ClaudeCode/comments/1ykvzvg/cant_wait_for_skydive_in_claude_code/) 热盼 Anthropic 在 Claude Code 跟进类似 Skydive 的直播视频流机制；[VentureBeat](https://venturebeat.com/orchestration/openai-unveils-skydive-a-persistent-audio-visual-agent-that-controls-your-entire-computer-by-voice-in-near-realtime) 指出开发者可以信任 Claude Code 在终端处理纯文本，但对将整块屏幕直播给云端顾虑重重；[`r/codex 1ykzg1q`](https://www.reddit.com/r/codex/comments/1ykzg1q/codex_for_copilot_extension/) 开发者认为 VS Code Codex 扩展不如 GitHub Copilot Harness；`cline/cline`、`Aider-AI/aider`、`continuedev/continue`、`RooCodeInc/Roo-Code` 过去 24h 均无新提交或发版；第三方统计 [Clawdboard](https://clawdboard.ai/stats/tools)（跨期累计基线）显示 Codex CLI 占 19.4%（主力消耗 `gpt-5.6-sol`、`gpt-daybreak-blue-latest`、`gpt-6-astra`），OpenCode 3.2%、Pi 3.7%、Cursor 0%。

## 日期未确认

- **各官方包注册表与 IDE 市场实际同步时刻**：`npm @openai/codex`、PyPI `openai` / `openai-agents` 及 VS Code / JetBrains 插件中心是否已同步各仓库最新标签与预发布，因当前环境 `curl` 解析受限无法直连验证。
- **GPT-Image 极速耗尽共享额度案例与 GPT-Live 自言自语事件**：搜索与社区摘要出现 Plus 用户生图 8 张耗尽 70% 五小时额度，以及 Reddit 汇报 `GPT-Live` 误判通话结束自言自语案例，均因原帖链接未能精准定位发帖时间戳，暂列“日期未确认”。
- **Skydive Windows 版与 EEA/英国/瑞士 Pro 解锁日**：OpenAI 仅在官方文中标注 `soon`，未提供具体排期日期。
- **Clawdboard 工具消费榜**：页面统计累计自 2025–2026 年起算，非过去 24 小时增量，仅作为社区生态基线。

## 观察池

- **未获独立复现的官方与社区性能宣称**：Skydive 在 OSWorld 2.1 上耗时由 11 分钟缩至约 2 分钟（约 5.5× 提速）及“准确率相近”并未公开精确百分比，[OrcaRouter](https://www.orcarouter.ai/blog/openai-skydive-gpt-6-1-terra) 与 [CellCog](https://cellcog.ai/blog/openai-skydive/) 指出所有倍数目前均为 OpenAI 单方发布，尚无独立复现实验；[ExplainX](https://explainx.ai/blog/openai-skydive-voice-computer-use-mac-chatgpt-pro-december-2026) 亦针对 17× 与 26× 口径差异做了细粒度拆解。
- **Skydive 底层架构逆向猜测**：`r/codex` [`1ykxvh0`](https://www.reddit.com/r/codex/comments/1ykxvh0/openai_launches_skydive_realtime_computer_use/) 提及二进制内含 LiveKitWebRTC `/realtime/sd` 通道，`r/ClaudeCode` 评论猜测其推理依赖 Cerebras 芯片加速，二者均未获 OpenAI 官方证实；另见 MacStories 与 Trending Topics 对其“受限于慢速 App”及底层智能度有限的二手引述，因原站抓取被拒，暂作观察信号。
- **GitHub 待合并与待发版预备信号**：[`openai/openai-python#4416`](https://github.com/openai/openai-python/pull/4416)（Web Search 支持返回图片结果，Open PR）；[`openai/openai-agents-python#6642`](https://github.com/openai/openai-agents-python/pull/6642)（`0.28.0` 发版 PR，待合并）；[`openai/terraform-provider-openai#197`](https://github.com/openai/terraform-provider-openai/pull/197)（ChatGPT 工作区策略支持，Open PR）；已合入 SDK 仓库的 `gpt-6.3-astra-law` 与 V2 Session `persistent` 级别需等下轮正式 SDK 发版生效。
- **较旧背景与持续发酵老帖**：[ChatGPT Business release notes](https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes)（12-08 更新，作 Business 基线）、[GPTs in ChatGPT](https://help.openai.com/en/articles/8554407-gpts-in-chatgpt)（12-11 标准退场文档）、[Sora 退场说明](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation)（09-24 API 下线基线）、[`codex-security#3693`](https://github.com/openai/codex-security/pull/3693)（12-12 PQC 审计技能 PR）、[`community-plugins#78`](https://github.com/openai/community-plugins/pull/78)（12-13 Siemens NX 预览 PR）、[ExplainX 深度解读 Human Understanding](https://explainx.ai/blog/openai-preserving-human-understanding-no-full-recursive-self-improvement-december-2026) 及上述老论坛帖均保留溯源标注。

## 来源链接

### 官方发布、文档、安全卡片与状态页
- [Meet Skydive | OpenAI](https://openai.com/index/meet-skydive/)
- [Using Skydive on your Mac | OpenAI Help Center](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac)
- [GPT-6.1 Terra System Card: Skydive Appendix](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive)
- [Preserving human understanding in the age of superintelligence](https://openai.com/index/preserving-human-understanding/)
- [Is insurance the answer?](https://openai.com/index/is-insurance-the-answer/)
- [Introducing dots (Dec 14 Update)](https://openai.com/index/introducing-dots/)
- [ChatGPT & Codex changelog](https://learn.chatgpt.com/docs/changelog)
- [Bringing Chat and Work together in ChatGPT](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt)
- [Understanding ChatGPT and Codex shared usage limits](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)
- [About ChatGPT Pro tiers](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers)
- [Choosing a model in ChatGPT](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt)
- [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [ChatGPT Enterprise and Edu release notes](https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes)
- [ChatGPT Business release notes（较旧基线）](https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes)
- [GPTs in ChatGPT（较旧基线）](https://help.openai.com/en/articles/8554407-gpts-in-chatgpt)
- [What to know about the Sora discontinuation（较旧基线）](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation)
- [OpenAI API Changelog（较旧基线）](https://developers.openai.com/api/docs/changelog)
- [Assistants migration guide（较旧基线）](https://developers.openai.com/api/docs/assistants/migration)
- [Agent Builder migration guide（较旧基线）](https://developers.openai.com/api/docs/guides/agent-builder)
- [OpenAI Academy Events](https://academy.openai.com/public/events)
- [OpenAI Status（实时文件延迟故障）](https://status.openai.com/)
- [Incident 01M9RNR3B60NGC52DM88NQ673R（监控中）](https://status.openai.com/incidents/01M9RNR3B60NGC52DM88NQ673R)

### GitHub 仓库动态（OpenAI 及竞品）
- [openai-python v3.69.1](https://github.com/openai/openai-python/releases/tag/v3.69.1) / [PR #4416 (Web Search 图片结果)](https://github.com/openai/openai-python/pull/4416)
- [openai-node v7.74.1](https://github.com/openai/openai-node/releases/tag/v7.74.1)
- [openai-go v4.8.0](https://github.com/openai/openai-go/releases/tag/v4.8.0)
- [openai-ruby v1.12.1](https://github.com/openai/openai-ruby/releases/tag/v1.12.1)
- [openai-java v5.4.0](https://github.com/openai/openai-java/releases/tag/v5.4.0)
- [openai/fence v0.16.0](https://github.com/openai/fence/releases/tag/v0.16.0)
- [openai-agents-python v1.0.0-alpha.7](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.7) / [PR #6642 (0.28.0)](https://github.com/openai/openai-agents-python/pull/6642)
- [openai-agents-js commit 1f4590c](https://github.com/openai/openai-agents-js/commit/1f4590c208e3a3b7a8eaaef996f966b2adb2af35)
- [openai/codex rust-v0.179.0-alpha.2](https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.2) / [稳定版 rust-v0.177.4](https://github.com/openai/codex/releases/tag/rust-v0.177.4)
- [openai-openapi commit 81025de (`gpt-6.3-astra-law`)](https://github.com/openai/openai-openapi/commit/81025de8e07aa81f23719e0ba498a5dd6fe5f837) / [commit f81ac05 (`persistent`)](https://github.com/openai/openai-openapi/commit/f81ac051321282918aa7591b962e0a7f14cf9c58) / [commit 1d9bb02 (Daybreak 弃用)](https://github.com/openai/openai-openapi/commit/1d9bb02cf6e1893cd7a4cd09ee4f2a18d5425547) / [commit eea0050 (Fine-tuning 停服)](https://github.com/openai/openai-openapi/commit/eea0050ca0a87290db4b409a8bdbdcd3750be86b)
- [openai/plugins#450](https://github.com/openai/plugins/pull/450) / [openai/community-plugins#78](https://github.com/openai/community-plugins/pull/78)
- [openai/codex-security commit a877d73](https://github.com/openai/codex-security/commit/a877d7325922715fed68eec63edb737826135874) / [PR #3693](https://github.com/openai/codex-security/pull/3693)
- [openai/terraform-provider-openai#197](https://github.com/openai/terraform-provider-openai/pull/197)
- Codex 热点 Issues：[67899](https://github.com/openai/codex/issues/67899)、[67942](https://github.com/openai/codex/issues/67942)、[67993](https://github.com/openai/codex/issues/67993)、[68078](https://github.com/openai/codex/issues/68078)、[68056](https://github.com/openai/codex/issues/68056)、[68073](https://github.com/openai/codex/issues/68073)、[68065](https://github.com/openai/codex/issues/68065)、[68084](https://github.com/openai/codex/issues/68084)、[68089](https://github.com/openai/codex/issues/68089)、[68008](https://github.com/openai/codex/issues/68008)、[67961](https://github.com/openai/codex/issues/67961)
- 竞品仓库：[deepseek-harness dsh-v0.3.0-rc.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2)、[opencode commit ce949a5](https://github.com/anomalyco/opencode/commit/ce949a59cafe9cbca9bfec5b04c0de3088210c40)、[pi commit 891f6c5](https://github.com/earendil-works/pi/commit/891f6c5229e7e443cb367b4e2ca092642705d8e2)

### 社区、安全预警与科技媒体
- [AI Weekly: Vite CVE-2026-140097 窃取 Claude Code/Codex/Gemini CLI 凭证](https://aiweekly.co/alerts/vite-flaw-harvests-claude-code-codex-gemini-cli-credentials)
- [VentureBeat: OpenAI Skydive 评测与隐私分析](https://venturebeat.com/orchestration/openai-unveils-skydive-a-persistent-audio-visual-agent-that-controls-your-entire-computer-by-voice-in-near-realtime)
- [OrcaRouter: OpenAI Skydive 5.5x 实测口径拆解](https://www.orcarouter.ai/blog/openai-skydive-gpt-6-1-terra)
- [CellCog: OpenAI Skydive 速度宣称核验](https://cellcog.ai/blog/openai-skydive/)
- [ExplainX: Skydive 速度与时长限制解析](https://explainx.ai/blog/openai-skydive-voice-computer-use-mac-chatgpt-pro-december-2026) / [Human Understanding 与停止 Full RSI 解读](https://explainx.ai/blog/openai-preserving-human-understanding-no-full-recursive-self-improvement-december-2026)
- [Gizmodo: Sam Altman iPhone 时刻争议报道](https://gizmodo.com/sam-altman-thinks-openai-just-had-its-iphone-moment-2000852534)
- [MLQ.ai: OpenAI Skydive macOS 报道](https://mlq.ai/news/openai-debuts-skydive-on-macos-streaming-live-desktop-video-for-up-to-26x-faster-gpt-6-computer-control/)
- [36氪: Skydive 中文深度报道](https://m.36kr.com/p/4112666091177474)
- [YouTube: Skydive 评测视频](https://www.youtube.com/watch?v=ku-poG2uOuQ)
- [The New Stack: OpenCode JS REPL](https://thenewstack.io/opencode-persistent-javascript-repl/) / [Microsoft Freehand](https://thenewstack.io/microsoft-freehand-agent-harness/) / [DeepSeek Flash 并行调用](https://thenewstack.io/deepseek-flash-parallel-calls/)
- [Hacker News 50895017](https://news.ycombinator.com/item?id=50895017) / [Hacker News 50895621](https://news.ycombinator.com/item?id=50895621)
- Reddit：[r/OpenAI 1ykvcc8](https://www.reddit.com/r/OpenAI/comments/1ykvcc8/meet_skydive_use_your_computer_at_the_speed_of/)、[r/OpenAI 1ykw803](https://www.reddit.com/r/OpenAI/comments/1ykw803/the_implications_of_skydive_are_truly_scary/)、[r/OpenAI 1yl2nbz](https://www.reddit.com/r/OpenAI/comments/1yl2nbz/86_days_23_support_case_references_3_failed_data/)、[r/singularity 1ykv9dv](https://www.reddit.com/r/singularity/comments/1ykv9dv/okay_skydive_is_magic/)、[r/ClaudeCode 1ykvzvg](https://www.reddit.com/r/ClaudeCode/comments/1ykvzvg/cant_wait_for_skydive_in_claude_code/)、[r/codex 1ykxvh0](https://www.reddit.com/r/codex/comments/1ykxvh0/openai_launches_skydive_realtime_computer_use/)、[r/codex 1yl1j1y](https://www.reddit.com/r/codex/comments/1yl1j1y/astra_63_persistence_has_been_building_rustcraft/)、[r/codex 1ykzg1q](https://www.reddit.com/r/codex/comments/1ykzg1q/codex_for_copilot_extension/)
- OpenAI Developer Community：[Latest 首页快照](https://community.openai.com/latest)、[Pro 200（200 美元档） 12天故障闭单](https://community.openai.com/t/chatgpt-pro-200-codex-still-unreliable-after-12-days-original-support-case-closed-without-resolution/1431235)、[macOS 优先抱怨](https://community.openai.com/t/disappointed-in-macos-prioritization-yet-again-i-want-to-use-skydive/1431335)、[macOS 15 支持请求](https://community.openai.com/t/please-support-skydive-on-macos-15-sequoia-for-apple-silicon-macs/1431360)、[Skydive 独立订阅请求](https://community.openai.com/t/suggestion-for-a-standalone-chatgpt-skydive-subscription/1431470)、[分离配额抗议 1411466](https://community.openai.com/t/please-keep-chatgpt-and-codex-usage-limits-separate-in-december-2026/1411466)、[保留 GPT-5.6 Sol 1416781](https://community.openai.com/t/please-keep-gpt-5-6-sol-available-in-chatgpt/1416781)、[Dot Slack HTTP 500](https://community.openai.com/t/existing-dot-cannot-reconnect-to-slack-after-allow-http-500/1429549)、[重建 Monday 1425031](https://community.openai.com/t/lets-rebuild-monday-and-preserve-it-for-the-future/1425031)
- [Clawdboard 累计统计基线](https://clawdboard.ai/stats/tools)

## 采集状态

- **统计窗口**：`2026-12-14T11:00:00+08:00`（`2026-12-14T03:00:00Z`）至 `2026-12-15T11:10:56+08:00`。
- **已完成检查通道**：OpenAI 官方新闻与政策博文、Deployment Safety Hub、ChatGPT & Codex Changelog、OpenAI Help Center 多篇最新 FAQ 与版本说明、API Changelog/迁移文档、OpenAI Academy、OpenAI Status 实时页面及历史事故页、`community.openai.com/latest`、`gh api` 全量 21 个 OpenAI 官方仓库与 7 个竞品仓库、Hacker News、Reddit 五大核心板块、安全漏洞通报与多家主流科技媒体。
- **受限或降级来源**：`openai.com/index/gpt-6-1-terra-system-card/`（不可用，已改由 `deploymentsafety.openai.com` 补全）；MacStories 与 Trending Topics 原文抓取被拒（通过多方引述与摘要核实）；Help Center `20001264` 抓取受限；`x.com` 公开检索返回为空；`1431335` 单帖受限（已通过论坛列表页核实标题与活动数据）；容器内 `curl` 因 DNS 限制无法直查 npm/PyPI/JetBrains 注册表同步。
- **汇总统计**：候选池共 **100** 条，经去重与核验共正式入库 **90** 条结构化来源链接，配图采用 `openai.com/index/meet-skydive/` 官方 OpenGraph 高清配图（已核实链接有效性与非观察池标记）。

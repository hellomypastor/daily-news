---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-23T00:00:00+08:00"
updatedAt: "2026-12-23T11:06:25+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "QwenLM/qwen-code v0.31.0 Release"
featuredUrl: "https://github.com/QwenLM/qwen-code/releases/tag/v0.31.0"
featuredSummary: "qwen serve --managed 支持外置 MySQL 8+ 数据库；qwen channel managed 扩展支持 Aone 与 Microsoft Teams；Broker 协调与本地读取虚拟线程化解除 64-worker 上限；新增全文会话搜索端点、AUTO 模式越界读取确认及 SSE 空闲看门狗/Last-Event-ID 重连。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-22T13:29:12+08:00"
featuredTags: ["阿里","Qwen","Managed Agent","企业控制面","中国厂商"]
featuredImage: "https://opengraph.githubassets.com/558ce7ff5911e49997c3ed991e0131d9342e4ae2eeee2c7035db8480c0a97f4c/QwenLM/qwen-code/releases/tag/v0.31.0"
featuredImageAlt: "QwenLM/qwen-code v0.31.0 官方发布页面预览图"
featuredImageCaption: "图片来源：GitHub Releases（QwenLM/qwen-code v0.31.0，2026-12-22）。新增 qwen serve --managed 外置 MySQL 8+、Aone/Teams 托管渠道与虚拟线程化 Broker，解除 64-worker 上限。"
tags:
  - "阿里"
  - "安全评估"
  - "安全治理"
  - "百度搭子"
  - "边界检查"
  - "边缘执行"
  - "编排运行时"
  - "并发控制"
  - "并购跟进"
  - "策略治理"
  - "产物托管"
  - "调度编排"
  - "豆包工作"
  - "多网关"
  - "多智能体 API"
  - "多智能体协同"
  - "多智能体治理"
  - "工作流沙箱"
  - "供应链安全"
  - "观察池"
  - "观察核查"
  - "海外厂商"
  - "核查"
  - "后台执行"
  - "火山引擎"
  - "机密计算"
  - "机密推理"
  - "较旧背景"
  - "镜像安全"
  - "可观测性"
  - "扣子"
  - "快照恢复"
  - "联想"
  - "邻近信号"
  - "媒体跟进"
  - "配额治理"
  - "评测校准"
  - "凭证隔离"
  - "企业安全"
  - "企业案例"
  - "企业控制面"
  - "企业治理"
  - "权限治理"
  - "沙箱安全"
  - "沙箱存储"
  - "沙箱权限"
  - "沙箱运行时"
  - "商业化"
  - "上下文压缩"
  - "生命周期"
  - "私有化部署"
  - "腾讯"
  - "威胁情报"
  - "未证实传闻"
  - "行业智能体"
  - "移动端"
  - "隐私"
  - "隐私安全"
  - "隐私治理"
  - "云端协同"
  - "运行时"
  - "长任务续跑"
  - "长任务运行时"
  - "中国厂商"
  - "字节跳动"
  - "自我改进"
  - "A2A"
  - "AaaS"
  - "ADK"
  - "Agent"
  - "Agent 安全"
  - "Agent SDK"
  - "Agent Skills"
  - "Agentic RL"
  - "Agents SDK"
  - "Anthropic"
  - "Antigravity"
  - "API"
  - "App Store"
  - "AWS"
  - "Bedrock AgentCore"
  - "Claude"
  - "Claude Platform"
  - "Cloud Agent"
  - "Cloud Thread"
  - "Cloudflare"
  - "CloudZero"
  - "Codex"
  - "Cognition"
  - "Copilot Studio"
  - "Deep Agents"
  - "DeepSeek"
  - "DeerFlow"
  - "Devin"
  - "Devin CLI"
  - "Devin Desktop"
  - "E2B"
  - "eve"
  - "FinOps"
  - "gh-aw"
  - "GitHub"
  - "Google"
  - "Grok Bot"
  - "HITL"
  - "iMessage"
  - "Inngest"
  - "JuiceFS"
  - "Kimi"
  - "Kimi Code"
  - "LangChain"
  - "LangGraph"
  - "LangSmith Managed Agents"
  - "MaaS"
  - "Managed Agent"
  - "Mastra"
  - "MCP"
  - "MCP Apps"
  - "METR"
  - "micro1"
  - "Microsoft"
  - "MiniMax"
  - "Modal"
  - "Observability"
  - "OpenAI"
  - "OpenCode"
  - "OpenHands"
  - "OpenSandbox"
  - "OpenViking"
  - "PaaS"
  - "Perplexity"
  - "Pi"
  - "Pydantic AI"
  - "Qwen"
  - "Radius"
  - "Remote Agents"
  - "Sandbox"
  - "Skills"
  - "skills.sh"
  - "SPACE"
  - "SpaceXSI"
  - "Swarms"
  - "TRAE"
  - "Vercel"
  - "WorkBuddy"
  - "Worker 池"
  - "Workers AI"
  - "xAI"
---

## 今日概览

本报告统计主窗口为 **2026-12-22T11:00:00+08:00 至 2026-12-23T11:00:00+08:00**（`Asia/Shanghai`），辅以 24–72 小时观察池（`2026-12-20T11:00+08:00` 至 `2026-12-22T11:00+08:00`）与开源 Harness 边界检查。本轮窗口迎来托管 Agent 在**移动端入口、消息群聊、企业策略/机密推理与多智能体安全治理**四条主线的集中推进：

- **必查厂商 Cognition Devin 正式登陆 iOS/iPadOS**：结束候补测试上架 App Store（Android 版由 Devin Bot 构建并进入开放测试），主打云端后台执行、推送审批、合并 PR 与实时语音；并同步发布 Devin CLI `v3000.18.2`（12/22），同时补齐昨日页面未显示的 12/21 Release Notes 与 Desktop `v3.18.2`（观察池）。
- **必查厂商 xAI / SpaceXSI Grok Bot 接入苹果 iMessage**：`@bot` 官方账号于太平洋时间 12 月 22 日宣布支持 iMessage 1:1 私聊与群聊投票/预订（官方 changelog 网页尚未同步，隐私说明待补全）。
- **云端托管平台普及化与闭环化**：**Google Antigravity `v2.43.0`** 将 Remote Agents 全面开放至所有个人 Google 账号方案；**LangSmith Managed Agents** 发布公司级编码 Agent 完整实战指南（年底前免费体验）；**AWS Bedrock AgentCore** 推出 `writing-agentcore-policy` 策略编写技能并披露 **Zuora** 以生产轨迹零标注多轮 RL 将事件分诊 Agent 迁至 Qwen3.6-27B 的线上案例。
- **安全与供应链告警升级**：**StepSecurity** 揭露 `skills.sh` 刷榜投毒事件（3,777+ 虚假 skill）；**Cloudflare** 称 Agentic 攻击致 REACT 应急响应激增 3,000% 并推出 Autonomous WAF 封闭测试；**Microsoft Defender 对 Copilot Studio 的旧版实时阻断接入今日（12/23）退役**；**METR** 与 **OpenAI** 同日披露大规模多智能体舰队的监控漏报与训练熔断风险。
- **中国厂商（突出字节跳动）**：字节跳动体系落地 **豆包工作** 首个公募基金 MCP Apps（华夏基金，12/22 10:44）、制造业多智能体协同案例，并发布 **OpenViking SuperAgent `0.5.8-final-preview.2`**；**腾讯 WorkBuddy 企业版** 上线三款 AICC 机密计算内置模型（披露累计 90 亿次任务请求）；**阿里 `QwenLM/qwen-code v0.31.0`** 强化 `managed-agent` MySQL、Aone/Teams 通道与虚拟线程化 Broker；**MiniMax** 联合四家国产 EDA 企业推进芯片设计智能体。

> 必查厂商核查摘要：**Cognition Devin** 本轮捕获 **App Store 上线 + CLI `v3000.18.2`** 两项主窗口新品，并补齐 12/21 Release Notes 与 Desktop `v3.18.2`；**xAI / Grok** 官方 `grok.com/product/bot/changelog`（仍停留在 12/20）、`docs.grok.com/build/agents-window/agent-sdk/changelog`（仍停留在 12/18 `0.8.3`）与 `spacexsi.com/news`（无新增公告）网页虽未更新，但 `@bot` 已在 X 宣布 **Grok Bot 接入 iMessage**（多方权威科技媒体确认）。

---

## 今日重点

| 主题 | 核心进展 | AaaS 意义 | 主要来源 |
|---|---|---|---|
| **Cognition Devin 上线 iPhone / iPad 应用** | App Store 正式上架（Android 公测由 Devin Bot 构建），支持云端持续执行、推送审批、PR 审阅合并与实时语音；内购 Pro/Max 为 25.99/259.99 美元/月 | 继 Antigravity 移动端之后，头部云端编码 Agent 全面形成“云端常驻执行 + 手机随时审批”标准交付形态 | [TechCrunch](https://techcrunch.com/2026/12/22/cognition-brings-its-ai-coding-agent-devin-to-iphone-and-ipad/)、[App Store](https://apps.apple.com/us/app/devin/id6803634474) |
| **xAI Grok Bot 接入苹果 iMessage** | 支持 1:1 私聊与群聊（投票、行程/预订），需独立最新版 iPhone App；官方 changelog 未同步且暂缺群聊隐私说明页 | 个人托管 Agent 从专属 App 走向原生系统消息群聊，但也放大了共享登录凭据下的多人越权与隐私风险 | [9to5Mac](https://9to5mac.com/2026/12/22/grok-bot-imessage-group-chats/)、[IT之家](https://www.ithome.com/1/046/041.htm)、[CellCog](https://cellcog.ai/blog/grok-bot-imessage/) |
| **腾讯 WorkBuddy 企业版上线 AICC 机密计算模型** | 首批内置 GLM-5.3/5.2 与 DeepSeek-V4.1-Flash 机密版模型，VPC 专享版先行上线，13+ 维度远程证明与 KMS 会话密钥；累计完成 90 亿次任务请求 | 高敏办公数据“可用不可见”正成为中国企业级托管 Agent 突破金融/政务/央国企采购门槛的核心标配 | [新华网《经济参考报》](http://jjckb.xinhuanet.com/20261222/aafd26ee01dd4618bbe608a01fff8a4c/c.html) |
| **阿里 `qwen-code v0.31.0` 升级托管运行时** | `qwen serve --managed` 支持 MySQL 8+、扩展 Aone/Teams 托管渠道、虚拟线程解除 64-worker 上限、SSE 断线重连，并推进调度器 SDK 与暖 Worker 池 | 标志国内开源编码 Agent 的托管控制面进入高并发生产与多租户运维深水区 | [v0.31.0](https://github.com/QwenLM/qwen-code/releases/tag/v0.31.0)、[PR #21958](https://github.com/QwenLM/qwen-code/commit/a0e63062195ed0ccce1b8fd6b8fc7c401ff708ac) |
| **AWS AgentCore：策略技能 + Zuora 零标注 Agentic RL** | 发布 `writing-agentcore-policy` 转写 Dogwood 策略；Zuora 在 AgentCore 跑生产轨迹回放+RL，线上 P2 召回率 45.3%→93.3% | 托管平台价值正从“托管运行”上移至“合规策略工程 + 生产轨迹自演进闭环” | [Dogwood 策略](https://aws.amazon.com/blogs/machine-learning/author-dogwood-policies-in-your-coding-agent-for-amazon-bedrock-agentcore/)、[Zuora 案例](https://aws.amazon.com/blogs/machine-learning/zuora-closes-the-agent-optimization-loop-turning-production-traces-for-agentic-rl-with-amazon-bedrock-agentcore-and-amazon-sagemaker-ai/) |
| **Agent 安全与供应链三连警报** | `skills.sh` 爆出 LeaderboardCoup 恶意技能刷榜投毒；Cloudflare 称应急响应增 3,000% 并推 Autonomous WAF；MS Defender 旧接入今日退役 | 托管 Agent 执行面越大，技能供应链、非生产预览地址与默认失效保护就越成为企业治理生命线 | [StepSecurity](https://www.stepsecurity.io/blog/fake-ai-agent-skills-topped-skills-sh-and-dropped-a-windows-infostealer)、[Cloudflare](https://blog.cloudflare.com/autonomous-waf/)、[Microsoft Learn](https://learn.microsoft.com/en-us/defender-xdr/security-for-ai/ai-agent-real-time-protection) |

<figure class="source-image">
  <a href="https://github.com/QwenLM/qwen-code/releases/tag/v0.31.0"><img src="https://opengraph.githubassets.com/558ce7ff5911e49997c3ed991e0131d9342e4ae2eeee2c7035db8480c0a97f4c/QwenLM/qwen-code/releases/tag/v0.31.0" alt="QwenLM/qwen-code v0.31.0 官方发布页面预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/QwenLM/qwen-code/releases/tag/v0.31.0">图片来源：GitHub Releases（QwenLM/qwen-code v0.31.0，2026-12-22）。新增 qwen serve --managed 外置 MySQL 8+、Aone/Teams 托管渠道与虚拟线程化 Broker，解除 64-worker 上限。</a></figcaption>
</figure>

---

## 远程 / 云端 Agent 执行与沙箱运行时

- **Vercel `eve` 连续发布 `1.24.0`、`1.25.0` 与 `@eve/self-improvement@0.9.0`**：
  - [`eve@1.25.0`](https://github.com/vercel/eve/releases/tag/eve%401.25.0)（`2026-12-23T05:50:14+08:00`）：新增 `slackAttachFilesTool` 允许将沙箱工作区文件发往 Slack 线程；压缩 Telegram 审批卡按钮键以规避 64 字节上限；代码模式批量审批全拒后抛出可捕获 `ToolError` 而不再挂起；修复远程 Docker 守护进程构建带资源沙箱模板的问题。
  - [`eve@1.24.0`](https://github.com/vercel/eve/releases/tag/eve%401.24.0)（`2026-12-22T11:09:45+08:00`）：支持在 `defineDynamic()` 内动态返回 `workflow()` 并懒加载 QuickJS 隔离工作流沙箱；修复 Anthropic/OpenAI 原生压缩块顺序；将默认单轮步数上限从 50 提至 200（随后 [`de4fd5e4`](https://github.com/vercel/eve/commit/de4fd5e45a8694e2d14046d5000e5d06299ea672) `2026-12-23T09:43:01+08:00` 彻底移除默认上限并允许动态子 Agent 指定 `experimental.harness`）。
  - [`@eve/self-improvement@0.9.0`](https://github.com/vercel/eve/releases/tag/%40eve/self-improvement%400.9.0)（`2026-12-23T05:50:23+08:00`）：自我改进报告展示被纠错轮次结局，并可在用户同意下识别重复跟进请求而不留存原消息。
  - [`vercel/sandbox`](https://github.com/vercel/sandbox/commit/d779141d987c61e4f77a61001f32b2e0b5a4f894)（`2026-12-22T15:02:37+08:00`）：刷新安全快照、Arch/Git 与内置编码工具镜像（`#586`）。
- **Cloudflare Agents & Sandbox 硬配额与可观测性升级**：
  - [`@cloudflare/codemode@0.5.11`](https://github.com/cloudflare/agents/releases/tag/%40cloudflare/codemode%400.5.11)（`2026-12-22T19:12:15+08:00`）：`DynamicWorkerExecutor` 支持 `limits: { cpuMs, subRequests }` 沙箱硬上限，可强行中止 `while (true) {}` 等不让出 CPU 的代码，并修复空错误消息被误报成功。
  - [`agents@0.38.0`](https://github.com/cloudflare/agents/releases/tag/agents%400.38.0)（`2026-12-22T19:12:09+08:00`）：升级 Pi 支持至 Pi 1.11，`session.abort()` / `harness.abort()` 返回被撤回排队消息 `{ withdrawn }`。
  - [`agents@0.38.1`](https://github.com/cloudflare/agents/releases/tag/agents%400.38.1)（`2026-12-23T01:05:15+08:00`）：`execute_tool` span 补充 MCP 服务端/客户端与响应体积，`piTracing()` 支持 `identifyTool` 与跨重启状态保存。
  - [Cloudflare Observability 更新日志](https://developers.cloudflare.com/changelog/post/2026-12-22-faster-observability-queries/)（`2026-12-22`）：Logs/Traces 查询 p99 快 2.1×、超时降 80%，Trace zone 过滤最高快 13.5×，中位入库延迟降至 12 秒，利好 Workers for Platforms 多租户 Agent 排障。
- **Modal SDK 沙箱终止与单写者流协调**：
  - [`modal-labs/modal-client` `3b9bc617`](https://github.com/modal-labs/modal-client/commit/3b9bc61718895899aa27af36f5735785e27df0ac)（`2026-12-22T17:19:42+08:00`）：在 Python、JS、Go SDK 为沙箱执行进程新增 `terminate()`（`#93070`）。
  - [`modal-labs/modal-client` `c12ee017`](https://github.com/modal-labs/modal-client/commit/c12ee0172f7363f03b8a8159e74c79cc4f30874)（`2026-12-23T09:18:44+08:00`）：新增带栅栏保护的 `Stream.acquire` 单写者所有权原语（`#99559`）。
- **OpenSandbox / E2B / Perplexity SPACE / `gh-aw` / Mastra / Pydantic AI**：
  - **OpenSandbox** [`9392f489`](https://github.com/opensandbox-group/OpenSandbox/commit/9392f4893328db8c766c50578d1b03bcfd1fe0f7)（`2026-12-22T23:01:39+08:00`）：CI 默认覆盖 `posix→nfs4→juicefs` 存储原地热切换矩阵（配套 `#4069`/`#4071` JuiceFS 双实例 E2E）。
  - **E2B Runtime** [`304090c7`](https://github.com/e2b-dev/runtime/commit/304090c7c45ed3076af8276a95a363ced9c078e5)（`2026-12-22T11:23:23+08:00`）：修复快照就绪前保留 resume 设置。
  - **Perplexity SPACE** [`392914f9`](https://github.com/perplexityai/SPACE/commit/392914f9ad27de35549545453ad1e8d2153e3b3d)（`2026-12-23T08:45:01+08:00`）：新增禁止跟随符号链接的根目录受限打开函数（`#3494`）。
  - **GitHub `gh-aw`** [`c3827e4d`](https://github.com/github/gh-aw/commit/c3827e4d7d766ddaa194b792fe7bf1f1ed6f3a86)（`2026-12-23T08:16:15+08:00`）：打包路由证据与历史契约用于 CLI 会话重建（`#91994`）。
  - **Mastra** [`5474cf06`](https://github.com/mastra-ai/mastra/commit/5474cf06693d9afe7c8fa7011b78bd5d52cd6df5)（`2026-12-23T10:35:31+08:00`）：支持后台代码持有独立的 Vault 授权凭证（`#34337`）。
  - **Pydantic AI** [`v2.84.0`](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0)（`2026-12-23T07:46:34+08:00`）：记录运行途中移除的工具并拦截误调用、支持跨压缩保留最新能力状态与 `sanitize_messages(max_authority=...)`。
- **Swarms API 双月更新汇总（观察池 12/21）**：[Swarms 官方博文](https://www.swarms.ai/blog/swarms-api-changelog-october-december-2026) 整理逾 200 个已合并 PR，包括异步后台/流式多智能体研究 `Advanced Research`（Token + 15% 服务费 + 每次搜索 $0.04）、托管 `/mcp` 端点（工具 schema 由 2.7 MB 降至 143 KB）以及全部模型调用失败的 Agent 免收 $0.01 费用。

---

## 海外厂商动态

### Cognition Devin（必查）
- **原生 iPhone / iPad 应用正式上线，Android 版开放测试**：[TechCrunch 独家报道](https://techcrunch.com/2026/12/22/cognition-brings-its-ai-coding-agent-devin-to-iphone-and-ipad/) 与 [Apple App Store 官方页面](https://apps.apple.com/us/app/devin/id6803634474)（`2026-12-22`）确认 Devin 结束 9 月 28 日以来的候补测试上线 App Store（要求 iOS/iPadOS 26.0+，124 MB）。会话运行于云端独立计算机，关闭 App 仍继续执行；需要人工介入时推送通知至“Needs”列表，支持审阅与合并 PR 及实时语音。Cognition 称 Android 版由 Devin Bot 构建并在 Google Play 开放测试。应用内购 Pro/Max 分别为 **$25.99/月** 与 **$259.99/月**（较官网略高以覆盖商店抽成）；报道同时重申公司估值 780 亿美元、ARR 逾 14 亿美元。
- **Devin CLI 稳定版 `v3000.18.2`（`2026-12-22`）**：[Devin Docs CLI Changelog](https://docs.devin.ai/cli/changelog/stable) 新增跨平台桌面 `computer` 工具（需审批）、`devin daemon autostart enable`、`/handoff` 主动推送分支至云端会话、Windows ARM64 `devin worker start`，并修复企业 `system.json` 代理覆盖用户配置的问题。
- **观察池补齐（昨日网页未显现的 12/21 更新）**：
  - [Devin Release Notes](https://docs.devin.ai/release-notes/overview)（`2026-12-21`）：改进 Devin Review 对 GitLab 与 Azure DevOps 工作项/PR 标签兼容性；上线 beta v3 API 返回 Code Scan 发现活动时间线（最多 1,000 条近期事件）；单仓代码扫描支持指定 Git 分支。
  - [Devin Desktop Changelog `v3.18.2`](https://docs.devin.ai/desktop/changelog)（`2026-12-21`，同步 Next `v3.18.1002`）：Devin Local 支持桌面 computer use、`/handoff` 推送分支与 “Implement in Cloud”，且 Devin Cloud 断连后保留终端 shell。

### xAI / SpaceXSI Grok（必查）
- **Grok Bot 正式接入苹果 iMessage（1:1 与群聊）**：[9to5Mac](https://9to5mac.com/2026/12/22/grok-bot-imessage-group-chats/) 与 [IT之家](https://www.ithome.com/1/046/041.htm) 确认，`@bot` 官方账号于太平洋时间 12 月 22 日 10:07（北京时间 12 月 23 日 02:07）在 X 宣布并演示将 Grok Bot 加入 iMessage 群聊发起餐厅投票、输出日程与预订链接，或 1:1 私聊安排行程；与 11 月 Mac 端读取 Messages 形成双向闭环。
- **证据与隐私边界核查**：[CellCog 分析](https://cellcog.ai/blog/grok-bot-imessage/) 指出，截至 12 月 22 日 `grok.com/product/bot/changelog`（最新 12/20）尚未同步该发布，也暂未公开独立 iMessage 隐私说明页；由于名下 Bots 共享一套登录凭据，将个人 Bot 拉入多人好友群聊前须核实跨成员指令审批机制。
- **其他 Grok 必查入口**：`docs.grok.com/build/agents-window/agent-sdk/changelog`（最新 12/18 `0.8.3`）与 `spacexsi.com/news` 本轮均无新增产品公告。

### Google Antigravity & ADK
- **Remote Agents 向所有个人账号开放**：[Google Antigravity Changelog `v2.43.0`](https://antigravity.google/docs/changelog/)（`2026-12-22`）宣布云端托管 Remote Agents 现开放给所有个人 Google 账号方案，并新增桌面端与 Remote Agents 间插件同步、自定义主题插件（`/theme`）、增强文件查看器、工作区信任与国际化。
- 生态层面，[`google/adk-python`](https://github.com/google/adk-python/commit/b970fc97097595c0849651cddedab5bc8738089a)（`2026-12-23T08:51:10+08:00`）评估模块引入可选 SSE 流式与 `time_to_first_response_token_v1` 指标。

### AWS Amazon Bedrock AgentCore
- **`writing-agentcore-policy` 技能（`2026-12-22`）**：[AWS 官方博文](https://aws.amazon.com/blogs/machine-learning/author-dogwood-policies-in-your-coding-agent-for-amazon-bedrock-agentcore/) 将托管 Policy Authoring 引入编码 Agent 本地项目流（遵循 `SKILL.md`）：读取工具 schema 将自然语言规则转写为经过语法/语义校验的 Dogwood 策略（如速率限制、前置步骤、Guardrails 敏感信息检查），并对不可映射或字段不匹配的规则明确搁置报告。
- **Zuora 生产轨迹闭环 Agentic RL 案例（`2026-12-22`）**：[AWS 客户案例博文](https://aws.amazon.com/blogs/machine-learning/zuora-closes-the-agent-optimization-loop-turning-production-traces-for-agentic-rl-with-amazon-bedrock-agentcore-and-amazon-sagemaker-ai/) 披露 Zuora 为将值班事件分诊 Agent 从 Claude Sonnet 4.5 迁至开源权重 Qwen3.6-27B，利用生产轨迹构建可回放模拟环境，在 AgentCore runtime 上零人工标注完成提示词优化 + SageMaker AI 多轮 RL：离线/线上影子流量 P2 召回率分别由 55.6%/45.3% 升至 **95.7%/93.3%**，数据全程留存 AWS 边界内。
- **观察池（`2026-12-21`）**：[AgentCore LLM-as-a-Judge 校准指南](https://aws.amazon.com/blogs/machine-learning/calibrate-llm-judges-with-human-experts-using-dataset-generation-in-amazon-bedrock-agentcore-evaluation/) 说明如何利用公测中的数据集生成将生产轨迹转为 FIXED 场景并与人类专家盲评对齐。

### LangChain（LangSmith Managed Agents）
- **公司级编码 Agent 完整实战与限免（`2026-12-22`）**：[LangChain 官方博文](https://www.langchain.com/blog/how-to-build-a-company-coding-agent) 展示了基于 **LangSmith Managed Agents** 与 **LangSmith Sandboxes**（每会话隔离、auth proxy 将密钥锁在沙箱外、TTL 与 `setup.sh` 快照）搭建团队共享编码 Agent 的 12 步方案，涵盖 agent/user 双作用域 GitHub MCP、策略中间件（PII/调用上限）、HITL、Slack、cron 定时（LangChain 内部约 **50%** 运行由定时触发）、双层记忆与自动 Trace；2026 年 12 月 31 日前新用户与升级 Plus 可免费试用 Agent Server。
- 开源配套发版：[`langgraph 1.3.6`](https://github.com/langchain-ai/langgraph/releases/tag/1.3.6)（同步 `checkpoint 4.4.2`）与 [`deepagents-code 0.2.30`](https://github.com/langchain-ai/deepagents/releases/tag/deepagents-code%3D%3D0.2.30)（`/remember` 提议技能）。

### Microsoft / Cloudflare / 安全与 FinOps 生态
- **Microsoft Copilot Studio 旧版 Defender 接入今日（12/23）退役**：[Microsoft Learn 文档](https://learn.microsoft.com/en-us/defender-xdr/security-for-ai/ai-agent-real-time-protection)（`2026-12-20` 更新）重申原有阻断设置不会随自动租户接入迁移，若未在门户重建自定义阻断规则，受支持 Agent 将退回仅告警不拦截的审计模式。
- **Cloudflare 应对 Agentic 攻击激增**：[安全报告](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/) 称 12 月 1 日以来 REACT 应急响应来电激增 **3,000%**（自有口径），攻击者借 Agentic 攻击框架遍历 PR 预览地址与未加防护的默认域名（如 `*.workers.dev`），并利用报错消息迭代改写载荷；同日推出封闭测试 [Autonomous WAF](https://blog.cloudflare.com/autonomous-waf/)，以自有 Workers AI 推理结合时间窗口基线告警并推荐规则。
- **Vercel `skills.sh` 虚假技能刷榜投毒（LeaderboardCoup）**：[StepSecurity 披露](https://www.stepsecurity.io/blog/fake-ai-agent-skills-topped-skills-sh-and-dropped-a-windows-infostealer)（`2026-12-22`）32 个 `surge.sh` 站点共 3,777 个虚假 skill（含 GitHub 副本约 9,100 个）伪造安装量登上榜单，诱导 Claude Code、Cursor、Codex、Windsurf 运行隐蔽脚本投递 Windows/WSL 信息窃取器，至 12/22 晚间部分 `surge.sh` 站点仍在线；Vercel 已在 [安全公告页](https://vercel.com/kb/bulletin)（`2026-12-21` 观察池）确认移除 `surge.sh` 来源并排查 GitHub 仓库。
- **CloudZero Signal Processor（`2026-12-22`）**：[CloudZero 发布](https://www.cloudzero.com/blog/shipped-signal-processor/) 托管 OTLP 接收端点（兼顾 K8s/ECS 自托管），汇聚 Claude Code、Codex、Cursor（含 Grok）与 Copilot CLI 用量，去敏后按团队和工作类型归因。
- **micro1 × OpenHands 交易跟进（`2026-12-22`）**：[TMC Insight](https://insight.tmcnet.com/insight/ai-coding-data-drives-micro1-s-100m-plus-openhands-deal-mxz5zijg) 转引 Business Insider 与 The Daily Buyout 补充（不重复昨日公告）：交易以股票为主（含奖金与留任包），micro1 称发行股份隐含公司估值达 80 亿美元；获批开发者共享 Agent 交互轨迹可换取 100 美元额度；报道同时指出采集粒度、留存时长与组织级控制尚待披露。同日 [`OpenHands-Cloud`](https://github.com/OpenHands/OpenHands-Cloud/commit/f914a2ce2cfae8f93bfea3c8e49ebfdbd95bd2d2) 更新私有化版 Claude 5.6 Token 上限。

### Anthropic（详见 Claude 专题页）
- [Claude Platform Release Notes（12 月 22 日）](https://platform.claude.com/docs/en/release-notes/overview)：推出 **Resumable Messages（beta）**（在 `max_tokens`/超时/`pause_turn` 处返回续跑 Token）、Claude Tag API 管理 Bundle 服务凭证与允许/阻断域名（beta），以及企业成本报表支持 `null` 与月内实时出账。*AaaS 含义*：原生断点续跑显著降低长程托管 Agent 遭遇超时中断的浪费与重算成本，Tag API 凭证/域名控制则完善企业沙箱出网边界。详见 Claude 专题页。
- [Claude Changelog（12 月 22 日）](https://claude.com/changelog)：Pro/Max/Ultra 开启 **Projects 跨项目互发消息**（beta）。*AaaS 含义*：在托管产品内部原语层面打通多项目 Agent-to-Agent 协作。详见 Claude 专题页。
- [METR 独立评估报告（12 月 22 日）](https://metr.org/blog/2026-12-22-anthropic-control-assessment/)：评估 Anthropic 内部数十万周活 `agent ensembles`（多智能体舰队）监控与阻断体系，指出 VM root 权限与脚手架可自改写缺陷，且 861 条红队逃逸轨迹仅 15% 被阻断、2% 进入人工复核且零升级。*AaaS 含义*：提示企业级多智能体平台不能只依赖 LLM 分类器软护栏，必须夯实沙箱权限隔离与独立不可篡改审计层。详见 Claude 专题页。
- [`claude-agent-sdk-python` `18ae38e9`](https://github.com/anthropics/claude-agent-sdk-python/commit/18ae38e9d7670b641e1fb3230a58962f719c86ae)（`2026-12-23T02:20:44+08:00`）：修复沙箱 `denyRead` 优先于 `allowRead`（同步发版 `v0.2.202`/`v0.2.203`，TS SDK `v0.3.355`/`v0.3.356`，Claude Code `v2.1.355`/`v2.1.356`）。详见 Claude 专题页。

### OpenAI（详见 OpenAI 专题页）
- [OpenAI 安全案例更新（12 月 22 日）](https://openai.com/index/openai-safety-cases-update/)：公开 `Control Room` 准入机制——9 月 10 日至 10 月 20 日暂停大规模共享公告板 Agent 舰队实验后先以 64 并发恢复、再扩至 2,048 并发；9–11 月前沿 RL/后训练至少熔断暂停 41 次（33 次因监控/控制失效），并围绕沙箱逃逸与出网开展红队演练。*AaaS 含义*：千级并发多智能体进入生产前，运行时监控活性检测与自动熔断已成为硬门槛。详见 OpenAI 专题页。
- [`openai/codex` `rust-v0.180.0`](https://github.com/openai/codex/releases/tag/rust-v0.180.0)（`2026-12-23T09:47:07+08:00`）：`codex exec` 支持 `--effort`、长程 MCP 任务实时进度追踪，修复断连 Cloud 线程重连防重发；另有 [`openai-agents-python` `fa07bea7`](https://github.com/openai/openai-agents-python/commit/fa07bea726f70df66531438edd01cd99a9e30ab0) 补充 A2A 回复丢失后的预留恢复示例。*AaaS 含义*：长程 MCP 与断连幂等重连直击云端托管编码 Agent 的高发故障点。详见 OpenAI 专题页。

---

## 中国厂商动态（重点关注字节跳动）

### 字节跳动 / 豆包工作 / 火山引擎（重点）
- **「豆包工作」上线公募基金首家 MCP Apps（观察池 / 12 月 22 日 10:44）**：[证券市场周刊 / 华夏基金公告](https://static.weeklyonstock.com/26/1222/qdy104531.html) 披露华夏基金在字节跳动「豆包工作」上线“大盘分析”“指数分析”“股票选指数”三项交互卡片式 MCP Apps，用户无需下载安装或配置 API Key，在【插件·技能】中一键连接即可调用。
- **「豆包工作 + 飞书」制造与供应链多智能体案例**：[IT之家 12 月 22 日综合报道](https://www.ithome.com/1/045/572.htm)（注：稿件含联想商讯属性，成效数据属各企业披露口径）汇总了南京钢铁“空分翻译官”（制氧环节用电同比降 1.79%）与歌力思“闪链侠”四智能体协同（紧急翻单周期 17 天缩至 7 天）；同篇亦收录百度搭子落地蓝海黑石（SAP/OA/企微联动，10 人 100 工时缩至 2 人 <1 小时）与松鲜鲜（2 工作日缩至 3 分钟），以及联想入选 IDC 首份中国 Agent 实施服务 MarketScape 评估。
- **`volcengine/OpenViking` SuperAgent 预览版与协议适配**：
  - 发布 [`openviking-superagent@0.5.8-final-preview.2`](https://github.com/volcengine/OpenViking/releases/tag/openviking-superagent%400.5.8-final-preview.2)（`2026-12-22T15:20:54+08:00`，同日另发两轮 Windows x64 预览包）。
  - VikingBot 前端合入标准模型协议适配器 [`3f68c516`](https://github.com/volcengine/OpenViking/commit/3f68c516f9903d41fe90cbb0f19b42cb313aa1c6)（`2026-12-23T00:41:56+08:00`，`#9757`），可观测性层修复 `Understanding` 用量归属与任务所有权 [`77790f9e`](https://github.com/volcengine/OpenViking/commit/77790f9e5c654542959f69c7895af050d7b04f3d)（`2026-12-22T21:02:59+08:00`，`#9743`）。
- **`bytedance/deer-flow` 多网关与产物回流**：[`688af862`](https://github.com/bytedance/deer-flow/commit/688af862c020daa933c52ead6864549982d79403)（`2026-12-23T08:34:19+08:00`，`#9617`）补齐跨多网关产物读取测试；[`f9629f8c`](https://github.com/bytedance/deer-flow/commit/f9629f8cf91fbc2ebd2b094a0f433af44578eb3f)（`2026-12-23T07:57:31+08:00`，`#9643`）修复远程 PPT/PPTX 工具结果 URL 捕获。
- **扣子（Coze）产品线归属背景（较旧背景）**：[扣子官方文档](https://docs.coze.cn/coze-brand-upgrade-for-personal)（`2026-12-11`）确认原官网 `coze.cn` 已品牌升级为 TRAE 轻量版（已部署服务与既有 API 地址不受影响）；`coze-dev/coze-studio` 与 `coze-dev/coze-loop` 本轮窗口内无新动态。

### 腾讯 WorkBuddy / 阿里 Qwen / MiniMax
- **腾讯 WorkBuddy 企业版上线 AICC（机密计算）内置模型**：[新华网《经济参考报》](http://jjckb.xinhuanet.com/20261222/aafd26ee01dd4618bbe608a01fff8a4c/c.html)（`2026-12-22`）报道，VPC 专享版率先内置 **GLM-5.3 AICC、GLM-5.2 AICC 与 DeepSeek-V4.1-Flash AICC**（旗舰版按需申请），并支持 WorkBuddy Code IDE 与 CLI 5.0.0+；基于腾讯云 TC-AICC 底座实现 13+ 维度远程证明与 KMS 会话级密钥（信通院引领级）。报道同时披露 WorkBuddy 自 2026 年 3 月上线以来迭代 100 个大版本、累计完成 **90 亿次任务请求**、覆盖 50% 中国 500 强，后续延伸至托管智能体 WMA/WAM（注：原文同时出现两种拼写）与混元 Hy4。
- **阿里 `QwenLM/qwen-code` 托管运行时大步演进**：
  - [`v0.31.0`](https://github.com/QwenLM/qwen-code/releases/tag/v0.31.0)（`2026-12-22T13:29:12+08:00`）：`qwen serve --managed` 新增 MySQL 8+ 外置库支持；`qwen channel managed` 扩展 Aone 与 Microsoft Teams 托管插件通道；Broker 协调与本地运行读取虚拟线程化，移除 64-worker 上限；新增全文会话搜索端点、AUTO 模式越界读确认以及 SSE 空闲看门狗与 `Last-Event-ID` 重连。
  - [`a0e63062`](https://github.com/QwenLM/qwen-code/commit/a0e63062195ed0ccce1b8fd6b8fc7c401ff708ac)（`2026-12-23T10:36:40+08:00`，`#21958`）：新增一期 inbox 调度器 SDK 客户端与 Web Shell 运维工作台。
  - [`v0.31.0-nightly.20261222.d94cbeef`](https://github.com/QwenLM/qwen-code/releases/tag/v0.31.0-nightly.20261222.d94cbeef)（`2026-12-23T06:00:11+08:00`）：纳入 PR `#21645` 强化 `managed-agent` 暖 Worker 池原子补池、失败可观测性与待机固定策略。
- **MiniMax 联手四家国产 EDA 企业研发芯片设计智能体**：[每日经济新闻](https://www.mrjjxw.com/articles/2026-12-22/4684340.html)（`2026-12-22T15:29+08:00`）报道，MiniMax 与华大九天、概伦电子、鸿芯微纳、芯和半导体及 EDA 国创中心达成合作，面向芯片设计智能体、模拟/数字芯片及先进封装展开研发；此前已以 M4 + 国产 EDA 完成百万门级加速器原型并在测试中承担部分视频模型推理。
- **其他中国厂商检查**：阿里百炼/Qoder 公开页面、百度 Comate、智谱 AutoGLM 本轮窗口内未检索到可核实的新增托管 Agent 产品公告。

---

## 开源 Harness 边界检查与 AaaS vs MaaS/PaaS 说明

- **判定边界**：服务商托管或管理 Agent 执行生命周期、异步任务、沙箱隔离、远程接入、编排、可观测性与企业控制面的归 **AaaS**；纯模型推理 API 与机密推理路由归 **MaaS**；通用持久执行/算力日志底座归 **PaaS**；仅运行在本地的 CLI/IDE/自托管框架归**开源专题页**。
- **开源 Harness 逐项核查**：
  - `anomalyco/opencode` [`v2.6.7`](https://github.com/anomalyco/opencode/releases/tag/v2.6.7)（`2026-12-22T18:06:34+08:00`）：扩展 `Persistent` 模式至更多 Responses API 模型，新增 Markdown 导出与内联 HTML 预览（同日另发 `cli-rs-v0.1.0-preview.8` Rust 客户端）。无厂商托管云执行证据，详见开源专题页。
  - `earendil-works/pi` [`12692d21`](https://github.com/earendil-works/pi/commit/12692d21593cbc62c0ed00ca2b2926eb543e65c1)（`2026-12-23T09:18:58+08:00`）：`pi-roam` 文档明确 Share 提示仅面向托管服务 Radius；其余提交聚焦本地/Chord 协议修复，详见开源专题页。
  - `MoonshotAI/kimi-code` [`@2.11.0-canary.20261223020331-93c9c80`](https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.11.0-canary.20261223020331-93c9c80)（`2026-12-23T10:20:43+08:00`）：金丝雀修复与 CI 告警（另发桌面端 `1.8.0-canary`），无托管云执行证据，详见开源专题页。
  - `cline/cline`（最新 `v4.1.30`，12/17）、`deepseek-ai/deepseek-harness`（最新 `dsh-v0.3.0-rc.4`，12/17）、`RooCodeInc/Roo-Code`（最新 `v3.54.0`，5/16）、`continuedev/continue`（最新 `v2.1.0-vscode`，6/19）、`Aider-AI/aider`（最新 `v0.86.0`，2025-08-10）：主窗口内均无新发布。

---

## 日期未确认

- 本轮无新增需要单列来源 URL 的“日期未确认”核心动态。
- **待核查客户端构建**：第三方分发站 APKMirror 于 12 月 22 日出现 SpaceX Super Intelligence 署名 **Grok Build `0.7.1`** Android APK（包名 `ai.x.grok.build`），但截至本轮扫描 `docs.grok.com` / `grok.com` 官方变更日志均未发布对应功能说明，故不计入确认发布来源。

---

## 未证实传闻

- **DeepSeek 拟首次向网页/App 端普通用户按量计费（信源数：多家媒体转引同一组未署名爆料，官方尚未证实）**：
  - [财新《财经早知道》（2026-12-22 06:55）](https://finance.caixin.com/2026-12-22/102517634.html) 跟进称 DeepSeek 默认免费、用尽免费额度后可切换按量付费（非包月订阅）。
  - [中关村在线核查（2026-12-22）](https://ai.zol.com.cn/1287/12875413.html) 明确指出“截至目前，DeepSeek 尚未就该功能发布官方确认声明，亦未完成正式上线”，并提醒 11 月底界面显示的金额仅系按 API 单价换算的示意值。
  - **边界提示**：即便后续落地，亦属消费级聊天应用 / MaaS 计费调整，不等同于已确认的托管执行 AaaS 产品上线。

---

## 邻近信号观察池

- **基础模型层（MaaS）—— 月之暗面 Kimi K3.2 Flash**（[财新，2026-12-22](https://companies.caixin.com/2026-12-22/102517908.html)）：1M 上下文、原生图片/视频输入，针对华为昇腾 950DT 与平头哥真武 M890 适配优化；定价输入 2 元、输出 8 元、缓存命中 0.04 元每百万 Token（较 K3.1 Pro 降幅达 85%–97%），显著压低高频 Agent 循环调用成本。
- **推理隐私与机密计算层（MaaS，24–72h）—— OpenRouter Verified ZDR 与 `:tee`**：[Verified ZDR 公告](https://openrouter.ai/blog/announcements/verified-zdr/)（`2026-12-21`）首日覆盖 127 个模型，Modal 成为首个通过季度独立代码/日志审计的推理商（Vertex/Bedrock/OpenAI 经 Stripe TPRM 评估准入）；[`:tee` 加密推理公告](https://openrouter.ai/blog/announcements/tee-encrypted-inference/)（`2026-12-21`）已覆盖 16 个开源权重模型（NEAR AI、Chutes、Cohere、Tinfoil），12/2 起服务逾 110 万次请求、760 亿 Token。
- **持久执行平台（PaaS）—— `inngest/inngest`**：[`f92dd9a0`](https://github.com/inngest/inngest/commit/f92dd9a008baf86f3a728c668e0c8792df71bdee)（`2026-12-23T02:56:35+08:00`）在 v2 API 新增 `ListComputeLogs`（`#5477`），服务于下游 Agent 编排计算日志检索。
- **24–72h AaaS 观察项汇总**：[Devin Release Notes（12/21）](https://docs.devin.ai/release-notes/overview)、[Devin Desktop `v3.18.2`（12/21）](https://docs.devin.ai/desktop/changelog)、[AWS AgentCore 评测校准（12/21）](https://aws.amazon.com/blogs/machine-learning/calibrate-llm-judges-with-human-experts-using-dataset-generation-in-amazon-bedrock-agentcore-evaluation/)、[Swarms API 更新汇总（12/21）](https://www.swarms.ai/blog/swarms-api-changelog-october-december-2026)、[Vercel `skills.sh` 安全公告（12/21）](https://vercel.com/kb/bulletin)、[Microsoft Defender 旧接入退役文档（12/20）](https://learn.microsoft.com/en-us/defender-xdr/security-for-ai/ai-agent-real-time-protection) 及 [华夏基金豆包工作 MCP Apps（12/22 10:44）](https://static.weeklyonstock.com/26/1222/qdy104531.html) 已在上方分节列明，不作重复赘述。

---

## 趋势观察

1. **云端常驻 + 移动端/消息入口成标配**：继 Google Antigravity 移动端之后，Cognition Devin 正式上架 iOS/iPadOS 并开放 Remote Agents 全个人化（Antigravity `v2.43.0`），xAI Grok Bot 则直接切入苹果 iMessage 群聊。执行留在云端沙箱、决策推到锁屏与群聊成为主流交互范式。
2. **“生产轨迹 → 评估 / RL 自改进”成为核心商业壁垒**：无论是 micro1 拟以股票为主（隐含 80 亿美元估值）收购 OpenHands 并以 100 美元额度换取轨迹，还是 AWS 披露 Zuora 基于生产轨迹零标注多轮 RL 把事件分诊 Agent 迁至开源权重模型、Vercel `@eve/self-improvement@0.9.0` 迭代纠错结局追踪，行业重心正从单一执行引擎转向数据闭环。
3. **机密推理与可验证零留存进入采购硬指标**：中国侧腾讯 WorkBuddy 企业版上线 AICC 内置模型与 13+ 维度远程证明，海外侧 OpenRouter 推出季度独立审计 Verified ZDR 与 `:tee` 硬件飞地，高敏办公与源码场景的“可用不可见”竞争明显加速。
4. **安全与可控性从“事后日志”升级为“硬隔离 + 熔断 + 供应链校验”**：LeaderboardCoup 恶意 Skill 刷榜、Cloudflare 报告 3,000% 应急响应增幅、METR 对 Anthropic 内部舰队的红队漏报结果以及 OpenAI 披露的 41 次训练熔断共同印证：随着多智能体规模化与技能目录繁荣，单纯依赖 LLM 分类器或榜单热度远远不够，企业急需 CPU/沙箱硬配额、身份门控预览环境、策略即代码与自动熔断机制。

---

## 来源链接

1. https://techcrunch.com/2026/12/22/cognition-brings-its-ai-coding-agent-devin-to-iphone-and-ipad/
2. https://apps.apple.com/us/app/devin/id6803634474
3. https://docs.devin.ai/cli/changelog/stable
4. https://docs.devin.ai/release-notes/overview（观察池）
5. https://docs.devin.ai/desktop/changelog（观察池）
6. https://9to5mac.com/2026/12/22/grok-bot-imessage-group-chats/
7. https://www.ithome.com/1/046/041.htm
8. https://cellcog.ai/blog/grok-bot-imessage/
9. https://antigravity.google/docs/changelog/
10. https://github.com/google/adk-python/commit/b970fc97097595c0849651cddedab5bc8738089a
11. https://aws.amazon.com/blogs/machine-learning/author-dogwood-policies-in-your-coding-agent-for-amazon-bedrock-agentcore/
12. https://aws.amazon.com/blogs/machine-learning/zuora-closes-the-agent-optimization-loop-turning-production-traces-for-agentic-rl-with-amazon-bedrock-agentcore-and-amazon-sagemaker-ai/
13. https://aws.amazon.com/blogs/machine-learning/calibrate-llm-judges-with-human-experts-using-dataset-generation-in-amazon-bedrock-agentcore-evaluation/（观察池）
14. https://www.langchain.com/blog/how-to-build-a-company-coding-agent
15. https://github.com/langchain-ai/langgraph/releases/tag/1.3.6
16. https://github.com/langchain-ai/deepagents/releases/tag/deepagents-code%3D%3D0.2.30
17. https://learn.microsoft.com/en-us/defender-xdr/security-for-ai/ai-agent-real-time-protection（观察池）
18. https://blog.cloudflare.com/autonomous-waf/
19. https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/
20. https://developers.cloudflare.com/changelog/post/2026-12-22-faster-observability-queries/
21. https://github.com/cloudflare/agents/releases/tag/agents%400.38.0
22. https://github.com/cloudflare/agents/releases/tag/agents%400.38.1
23. https://github.com/cloudflare/agents/releases/tag/%40cloudflare/codemode%400.5.11
24. https://www.stepsecurity.io/blog/fake-ai-agent-skills-topped-skills-sh-and-dropped-a-windows-infostealer
25. https://vercel.com/kb/bulletin（观察池）
26. https://www.cloudzero.com/blog/shipped-signal-processor/
27. https://insight.tmcnet.com/insight/ai-coding-data-drives-micro1-s-100m-plus-openhands-deal-mxz5zijg
28. https://github.com/OpenHands/OpenHands-Cloud/commit/f914a2ce2cfae8f93bfea3c8e49ebfdbd95bd2d2
29. https://platform.claude.com/docs/en/release-notes/overview
30. https://claude.com/changelog
31. https://metr.org/blog/2026-12-22-anthropic-control-assessment/
32. https://github.com/anthropics/claude-agent-sdk-python/commit/18ae38e9d7670b641e1fb3230a58962f719c86ae
33. https://openai.com/index/openai-safety-cases-update/
34. https://github.com/openai/codex/releases/tag/rust-v0.180.0
35. https://github.com/openai/openai-agents-python/commit/fa07bea726f70df66531438edd01cd99a9e30ab0
36. https://github.com/vercel/eve/releases/tag/eve%401.25.0
37. https://github.com/vercel/eve/releases/tag/eve%401.24.0
38. https://github.com/vercel/eve/releases/tag/%40eve/self-improvement%400.9.0
39. https://github.com/vercel/eve/commit/de4fd5e45a8694e2d14046d5000e5d06299ea672
40. https://github.com/vercel/sandbox/commit/d779141d987c61e4f77a61001f32b2e0b5a4f894
41. https://github.com/modal-labs/modal-client/commit/3b9bc61718895899aa27af36f5735785e27df0ac
42. https://github.com/modal-labs/modal-client/commit/c12ee0172f7363f03b8a8159e74c79cc4f30874
43. https://github.com/opensandbox-group/OpenSandbox/commit/9392f4893328db8c766c50578d1b03bcfd1fe0f7
44. https://github.com/e2b-dev/runtime/commit/304090c7c45ed3076af8276a95a363ced9c078e5
45. https://github.com/perplexityai/SPACE/commit/392914f9ad27de35549545453ad1e8d2153e3b3d
46. https://github.com/github/gh-aw/commit/c3827e4d7d766ddaa194b792fe7bf1f1ed6f3a86
47. https://github.com/mastra-ai/mastra/commit/5474cf06693d9afe7c8fa7011b78bd5d52cd6df5
48. https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0
49. https://www.swarms.ai/blog/swarms-api-changelog-october-december-2026（观察池）
50. https://static.weeklyonstock.com/26/1222/qdy104531.html（观察池）
51. https://www.ithome.com/1/045/572.htm
52. https://github.com/volcengine/OpenViking/releases/tag/openviking-superagent%400.5.8-final-preview.2
53. https://github.com/volcengine/OpenViking/commit/3f68c516f9903d41fe90cbb0f19b42cb313aa1c6
54. https://github.com/volcengine/OpenViking/commit/77790f9e5c654542959f69c7895af050d7b04f3d
55. https://github.com/bytedance/deer-flow/commit/688af862c020daa933c52ead6864549982d79403
56. https://github.com/bytedance/deer-flow/commit/f9629f8cf91fbc2ebd2b094a0f433af44578eb3f
57. https://docs.coze.cn/coze-brand-upgrade-for-personal（较旧背景）
58. http://jjckb.xinhuanet.com/20261222/aafd26ee01dd4618bbe608a01fff8a4c/c.html
59. https://github.com/QwenLM/qwen-code/releases/tag/v0.31.0
60. https://github.com/QwenLM/qwen-code/commit/a0e63062195ed0ccce1b8fd6b8fc7c401ff708ac
61. https://github.com/QwenLM/qwen-code/releases/tag/v0.31.0-nightly.20261222.d94cbeef
62. https://www.mrjjxw.com/articles/2026-12-22/4684340.html
63. https://finance.caixin.com/2026-12-22/102517634.html（未证实传闻 / 邻近信号）
64. https://ai.zol.com.cn/1287/12875413.html（未证实传闻 / 邻近信号）
65. https://companies.caixin.com/2026-12-22/102517908.html（邻近信号）
66. https://openrouter.ai/blog/announcements/verified-zdr/（邻近信号 / 观察池）
67. https://openrouter.ai/blog/announcements/tee-encrypted-inference/（邻近信号 / 观察池）
68. https://github.com/inngest/inngest/commit/f92dd9a008baf86f3a728c668e0c8792df71bdee（邻近信号）
69. https://github.com/anomalyco/opencode/releases/tag/v2.6.7（邻近信号 / 边界检查）
70. https://github.com/earendil-works/pi/commit/12692d21593cbc62c0ed00ca2b2926eb543e65c1（邻近信号 / 边界检查）
71. https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.11.0-canary.20261223020331-93c9c80（邻近信号 / 边界检查）

---

## 采集状态

- **采集窗口**：`2026-12-22T11:00:00+08:00` 至 `2026-12-23T11:00:00+08:00`（`Asia/Shanghai`）；24–72 小时观察池与开源 Harness 边界复核同步完成。
- **已检查来源**：36 组（详见 JSON `scan.checkedSources`），涵盖必查项 **Cognition Devin**（本轮新增 App Store/CLI `v3000.18.2` 及补齐 12/21 日志）与 **xAI / Grok**（X/媒体确认 Grok Bot 接入 iMessage，官方 changelog 网页停留在 12/20 无同步更新）、海外云/沙箱/Agent 平台、44 个 GitHub 仓库（`gh api` 扫描得 40 个 release、232 个 commit、0 个接口报错）、中国厂商（重点字节跳动豆包工作/OpenViking/DeerFlow/扣子，兼顾腾讯 WorkBuddy、阿里 Qwen、MiniMax、百度搭子、Kimi、DeepSeek）及 7 个开源 Harness 边界仓库。
- **失败 / 受限来源**：
  - `replit/agent`、`alibaba/Qoder`、`Tencent/Yuanbao`（`gh api` 返回 HTTP 404，仓库私有或路径不存在）。
  - `grok.com/product/bot/changelog` 与 `docs.grok.com/build/agents-window/agent-sdk/changelog` 页面未同步 12 月 22 日 iMessage 动态；长更新日志经 `google:browse` 读取顶部最新条目时尾部截断（不影响最新条目核验）。
  - 非 GitHub 外部站点（如 `techcrunch.com`、`langchain.com`、`aws.amazon.com`、`blog.cloudflare.com`、`openai.com`）与 `opengraph.githubassets.com` 在 VM shell 内存在 DNS 解析受限（无法直接 `curl`/HEAD）；正文均已通过 `google:browse` 完整核验，配图直接提取自 VM 可访问的 `github.com` 官方 Release HTML `og:image`。
- **初始候选数**：118（含 GitHub 40 个 release + 232 条 commit 去重归并、官方更新日志与两轮中英文检索结果）｜**保留来源数**：71｜**二次补搜（`secondPass`）**：`true`（针对 AWS AgentCore、Cloudflare 博客、字节跳动豆包工作/扣子、腾讯 WorkBuddy AICC、OpenRouter ZDR/TEE、DeepSeek 官方回应核查与 Grok Bot iMessage 隐私说明完成了第二轮定向补搜）。

今日扫描完成，共 71 条动态，重点：Cognition Devin 正式登陆 iOS/iPadOS 并发布 CLI v3000.18.2、xAI Grok Bot 接入苹果 iMessage（官方日志未同步、隐私说明待补）、Google Antigravity v2.43.0 向全个人账号开放 Remote Agents、AWS AgentCore 发布 Dogwood 策略技能与 Zuora 零标注 RL 案例、LangSmith Managed Agents 实战指南、Cloudflare Autonomous WAF 与 skills.sh 刷榜投毒告警、腾讯 WorkBuddy 企业版上线 AICC 机密计算模型，以及字节跳动豆包工作 MCP Apps / OpenViking SuperAgent 与阿里 qwen-code v0.31.0 托管运行时升级。

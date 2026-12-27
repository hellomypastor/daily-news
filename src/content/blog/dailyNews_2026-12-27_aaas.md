---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-27T00:00:00+08:00"
updatedAt: "2026-12-27T12:41:30+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "QwenLM/qwen-code v0.32.0 Release"
featuredUrl: "https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0"
featuredSummary: "Hosted Harness 停机交接、多租户 Fleet Ops API/控制台、Webhook 定时任务（HMAC-SHA256）、SSH_LOCAL worktree 及 Skills 原地运行（详见开源专题页）。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-26 15:10 +08:00"
featuredTags: ["AaaS","Alibaba","Qwen","Release"]
featuredImage: "https://opengraph.githubassets.com/228c659243c9bd7148cc019a0439c700947afd07a28c94c386e7172fd62d99e9/QwenLM/qwen-code/releases/tag/v0.32.0"
featuredImageAlt: "QwenLM/qwen-code v0.32.0 发布页面预览图"
featuredImageCaption: "图片来源：GitHub Release（QwenLM/qwen-code v0.32.0，2026-12-26）"
tags:
  - "观察池"
  - "较旧背景"
  - "邻近信号"
  - "日期未确认"
  - "未证实传闻"
  - "AaaS"
  - "ADK"
  - "Agent"
  - "Agents SDK"
  - "Alibaba"
  - "Antigravity"
  - "Async"
  - "AWS"
  - "Baidu"
  - "Billing"
  - "ByteDance"
  - "China"
  - "Cloud Agent"
  - "Cloud Runtime"
  - "Codex"
  - "Comparison"
  - "CrewAI"
  - "CVE"
  - "DeepSeek Harness"
  - "DeerFlow"
  - "Design"
  - "Desktop"
  - "E2B"
  - "Fleet"
  - "Google"
  - "Grok"
  - "Hosted Agent"
  - "Isolation"
  - "LangChain"
  - "Lark"
  - "Launch YC"
  - "Lifecycle"
  - "LobeHub"
  - "MaaS"
  - "Managed Agent"
  - "MCP"
  - "Modal"
  - "Multi-tenant"
  - "Observability"
  - "OIDC"
  - "OpenAI"
  - "OpenSandbox"
  - "OpenViking"
  - "Outage"
  - "Perplexity"
  - "Pricing"
  - "Quota"
  - "Qwen"
  - "Region Routing"
  - "Release"
  - "Reliability"
  - "Routing"
  - "Safety"
  - "Sandbox"
  - "SDK"
  - "Security"
  - "Show HN"
  - "Slack"
  - "SPACE"
  - "SSH"
  - "Vercel"
  - "Voice Agent"
  - "Volcengine"
  - "Worker"
  - "Workflow"
  - "xAI"
---

## 今日概览

主窗口：`2026-12-26 11:00` – `2026-12-27 11:00 +08:00`（UTC `2026-12-26T03:00:00Z` – `2026-12-27T03:00:00Z`）。AaaS 托管执行平台重心明显转向 **多租户控制面安全、会话无损交接、默认鉴权与异构 OS 云环境补课**。

## 今日重点

1. **[`QwenLM/qwen-code v0.32.0`](https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0) 及多租户架构提案**（[`desktop`](https://github.com/QwenLM/qwen-code/releases/tag/desktop-v0.32.0) / [`sdk-typescript`](https://github.com/QwenLM/qwen-code/releases/tag/sdk-typescript-v0.1.62)）：补齐 Hosted Harness 停机交接、Fleet Ops API/控制台、HMAC-SHA256 Webhook 定时任务及 `SSH_LOCAL` worktree；12-27 连续合入多租户安全设计提案 [`#22631`](https://github.com/QwenLM/qwen-code/commit/36f7a033d347cf3910cccf3d3afc2cbf5cc78934)、`worker roots/service` CLI [`#22634`](https://github.com/QwenLM/qwen-code/commit/cf72aba967bb53b645a73965680c00e04922e7e2)、Personal Worker 目录浏览器 [`#22632`](https://github.com/QwenLM/qwen-code/commit/3a60f902c1ff241191b12b7a888f877241b81cc2)、Fleet 串扰修复 [`#22658`](https://github.com/QwenLM/qwen-code/commit/946a8a346213230c1e14cc7d8f9ddbaf137133f0) 与 FG11e 恢复门禁 [`#22671`](https://github.com/QwenLM/qwen-code/commit/fd0b0190d1458bad08fd6ecb09550f85619dfd6b)（详见开源专题页）。
2. **OpenSandbox 与 E2B 多租户沙箱同步加固**：无状态 HMAC 令牌、MCP 暂停/恢复、私有服务日志/分叉收敛与凭证 host 校验全面落地。
3. **xAI / SpaceXSI 官方员工确认两项云端运行态缺陷**：macOS Cloud Agents 缺失 OIDC token socket（[`#181415`](https://forum.cursor.com/t/oidc-token-socket-missing-on-macos-cloud-agents/181415)）与 Grok Bot 群聊附件报 `File not found`（[`#181426`](https://forum.cursor.com/t/group-chat-images-and-file-attachments-fail-with-file-not-found-on-both-mobile-and-desktop-1-1-works-fine-ticket-t-o28794/181426)）。
4. **Red Hat Agent Sandbox [`CVE-2026-158192`](https://brandefense.io/knowledge-hub/vulnerabilities/cve-2026-158192/)（CVSS 9.9）复核仍无修复包**（对照 [Red Hat CNA 公告](https://access.redhat.com/security/cve/cve-2026-158192)）。
5. **字节跳动 DeerFlow 与火山引擎 OpenViking** 持续强化远端 Pod 冷接管校验、租约恢复、SSRF 防护与飞书卡片历史留存。

<figure class="source-image">
  <a href="https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0"><img src="https://opengraph.githubassets.com/228c659243c9bd7148cc019a0439c700947afd07a28c94c386e7172fd62d99e9/QwenLM/qwen-code/releases/tag/v0.32.0" alt="QwenLM/qwen-code v0.32.0 发布页面预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0">图片来源：GitHub Release（QwenLM/qwen-code v0.32.0，2026-12-26）</a></figcaption>
</figure>

## 远程 / 云端 Agent 执行与沙箱运行时

- **OpenSandbox**：[`#4224`](https://github.com/opensandbox-group/OpenSandbox/commit/3f24b0c0b9026379aa3eb4c8bec98cf1087f3cd7) 无状态 HMAC 派生令牌；[`#4143`](https://github.com/opensandbox-group/OpenSandbox/commit/d130c4f4e6843d45d857f8154810c59f304d8e54) MCP `sandbox_pause`/`sandbox_resume`；[`#4075`](https://github.com/opensandbox-group/OpenSandbox/commit/bce56718f0902234c0c5f152009ac60a6bcd603d) 续租与 Docker TTL 到期记录；[`#4183`](https://github.com/opensandbox-group/OpenSandbox/commit/88702a8551d39155cfcaa2af338f4c665f2070b4) `osb command wait`；[`#4230`](https://github.com/opensandbox-group/OpenSandbox/commit/c1256e08464762dbcb50e9fc77e7929cc3f2a497) 自托管 NFSv4 `netns` 隔离。
- **E2B Runtime**：日志（[`b4b7f04b`](https://github.com/e2b-dev/runtime/commit/b4b7f04be44897067002d25f44eabef64b6a5a13)）与分叉（[`73840b66`](https://github.com/e2b-dev/runtime/commit/73840b662c305aa6bfb7e210aa161d52cf737faf)）迁入私有沙箱服务；团队 shard 持久化（[`e9fe6681`](https://github.com/e2b-dev/runtime/commit/e9fe6681d13bcbae9ceea3976e4975af8dfc442d)）；host 凭证校验（[`54008614`](https://github.com/e2b-dev/runtime/commit/5400861415aeae7867ca30aeb68d10392a70d127)）；快照统一 deadline 与可写列表（[`b05a2361`](https://github.com/e2b-dev/runtime/commit/b05a2361bf1c1a86dad952badb7c6d638fc0b767)、[`344268e9`](https://github.com/e2b-dev/runtime/commit/344268e9b98c8592eabab93aaba26595adafe261)）。
- **Modal Client**：默认指向托管 ModalDB（[`#100985`](https://github.com/modal-labs/modal-client/commit/f13f2a4111777e219e79013662a7391a18bcece9)）、KVQ/Workflows 直连 URL（[`#100974`](https://github.com/modal-labs/modal-client/commit/d20170af52a3ad5fb79eedbeb6f7ec3d44407ac3)）与 Workflow SDK `region` 路由（[`#101009`](https://github.com/modal-labs/modal-client/commit/3fa7905de59e00da445babbdc4b0ea2d13bcd711)）。
- **Perplexity SPACE**：Volume 独立开关与防共用存储桶校验（[`#3855`](https://github.com/perplexityai/SPACE/commit/bccf5e410fad6e1d6ac574ccadd40c1c8acceb7a)、[`#3866`](https://github.com/perplexityai/SPACE/commit/300e7835883dc0fa947ba9cac46855c35ba3b36c)）及分叉竞争写入追踪（[`#3854`](https://github.com/perplexityai/SPACE/commit/d9d18bc1d735fcfd210701dba8da9b22c8bf30da)）。
- **Vercel Eve**：`turn.settled` 补入 `scheduleOccurrenceId`（[`#8361`](https://github.com/vercel/eve/commit/bb1b453c93ed339074a2f365f01847b328e8d66e)），超时仍保留已完成用量与成本（[`#8363`](https://github.com/vercel/eve/commit/78e26cdbfae4b2e8aff97011f955e5b3b4978208)）。
- **横向参考**：[TechMagazine 沙箱对比](https://techmagazine.ai/ai-coding-agent-sandboxes-compared/)。

## 海外厂商动态

### Cognition Devin（必查）
- **无新增**：已逐项核查 `docs.devin.ai/release-notes/overview`（最新 12-23）、`desktop/changelog`（最新 12-25 `v3.18.13`）、`cli/changelog/stable`（最新 12-25 `v3000.18.13`）、`cognition.ai/blog`（12-16）与 `CognitionAI` GitHub 公开推送。

### xAI / SpaceXSI / Grok（必查）
- 官方 changelog 与 `xai-org` 均 **无新增**，但官方社区论坛确认 2 项托管运行态缺陷：
  - [`forum.cursor.com#181415`](https://forum.cursor.com/t/oidc-token-socket-missing-on-macos-cloud-agents/181415)：员工确认 macOS Cloud Agents 暂不支持 `CURSOR_AGENT_SOCKET` OIDC socket（文档与实际不符）。
  - [`forum.cursor.com#181426`](https://forum.cursor.com/t/group-chat-images-and-file-attachments-fail-with-file-not-found-on-both-mobile-and-desktop-1-1-works-fine-ticket-t-o28794/181426)：员工确认多 Bot 群聊附件同步故障报 `File not found`（1:1 私聊正常）。
  - *（普通模型/API 核查无新增，详见行业专题页。）*

### LobeHub / LangChain / CrewAI / Google ADK / HarnessRouter（YC）
- **[`lobehub/lobehub v2.3.12`](https://github.com/lobehub/lobehub/releases/tag/v2.3.12)**（X 线索交叉核实）：新增 Go OIDC 服务、原生 `/mcp` 端点、跨设备远程视图、Claude Code 跨设备 MCP 代理与运行中 Devin 会话 steering（详见开源专题页）。
- **LangChain DeepAgents / Robin**：发布 [`deepagents==0.7.57`](https://github.com/langchain-ai/deepagents/releases/tag/deepagents%3D%3D0.7.57)，`dcode robin` 新增托管线程状态徽章直跳（[`#8928`](https://github.com/langchain-ai/deepagents/commit/ed71e1d4afefeda5799ed93a5178eb734f73b945)）与 Robin Auto 路由（[`#8910`](https://github.com/langchain-ai/deepagents/commit/0a53e6dbe02aaf4ba35eeb25e36cd973f5eda287)）。
- **CrewAI**：[`1.15.55`](https://github.com/crewAIInc/crewAI/releases/tag/1.15.55) 切换自研 OTLP/MCP 客户端，屏蔽 trace 凭证并加强 SSRF 防护。
- **Google ADK**：[`adk-js#1691`](https://github.com/google/adk-js/commit/6a2970a4211950abb1b9c895bc659681833e0728) 优雅关闭插件；[`adk-python`](https://github.com/google/adk-python/commit/a946fefa483946fe0de7ca02219900f21026bf09) 修复 Slack 误发思考过程。
- **Launch YC · HarnessRouter**：[`RealtimeHarness v0.4.22`](https://github.com/HarnessRouter/RealtimeHarness/releases/tag/v0.4.22) 修复 GPT-Live 文本轮次路由（详见开源专题页；关联托管运行时 HarnessRouter Cloud）。

### Anthropic（详见 Claude 专题页） & OpenAI（详见 OpenAI 专题页）
- **Anthropic**：`platform.claude.com` 停于 12-22，24h 无新增托管发布（详见 Claude 专题页）。
- **OpenAI**：`codex` 发布 [`rust-v0.181.0-alpha.25`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.25) 并含冷恢复跨租户隔离测试（[`#71010`](https://github.com/openai/codex/commit/dd7039b77e914ddf2b8bf1aae97c862ab06477f0)）与 `Thread.queueContext()`（[`#71015`](https://github.com/openai/codex/commit/a75f23f4b4f7a6b7e55d50451572af5383b1bdc2)）；`openai-agents-js` 默认切换 `gpt-6-luna`（[`#3162`](https://github.com/openai/openai-agents-js/commit/807221b011b383c2c4544b89b071ac6b54425639)）并完善 Hosted MCP 重试文档（[`#3161`](https://github.com/openai/openai-agents-js/commit/2492b0d76fd067882313d4847a3a5d8e534e5276)）；[CellCog](https://cellcog.ai/blog/codex-holiday-usage-reset/) 记录圣诞连续重置与 Business 席位漏发（详见 OpenAI 专题页；AaaS 含义：高并发异步任务对订阅配额弹性补偿的压力）。

## 中国厂商动态（重点关注字节跳动）

### 字节跳动 / 火山引擎（重点）
- **`bytedance/deer-flow`**：远端 Pod 冷接管前校验 Ready/Service UID（[`#9263`](https://github.com/bytedance/deer-flow/commit/92f380b9e4401173f3a0f9bf431c9385091ceb7f)）；批次 SQLite 租约恢复遵守暂停/恢复（[`#9675`](https://github.com/bytedance/deer-flow/commit/9e62330c920c62519910a37b94dcf725cf342e7b)）；`url_safety` 加固防 SSRF（[`#9801`](https://github.com/bytedance/deer-flow/commit/27b3d478948b93da387bdedd8ad1cc5ad74d9ef2)）；降级熔断准入防护（[`#9644`](https://github.com/bytedance/deer-flow/commit/948b4ad8fd1ab71587928822b31a4c757b0ffd7d)）。
- **`volcengine/OpenViking`**：修复重载定时器状态丢失（[`#9903`](https://github.com/volcengine/OpenViking/commit/cfd88760bfde7248e5dfa793d04def8ad1d5d79e)）并保留飞书内联卡片文本至历史（[`#9972`](https://github.com/volcengine/OpenViking/commit/a5b735a42162cab72f94c22707ffca692018f30f)）。

### 阿里与其余国内厂商
- 阿里 `QwenLM/qwen-code v0.32.0` 见今日重点；Qoder IDE 停于 12-25 `1.46.0`（无新增）。腾讯、百度、智谱、MiniMax、Kimi、DeepSeek 24h 内均无新的托管执行商业发布。

## 开源 Harness 边界检查与 AaaS vs MaaS/PaaS 说明

- **纳入 AaaS 核心**：`QwenLM/qwen-code`（含 Hosted Harness 交接、Fleet Ops、多租户安全设计）。
- **排除在 AaaS 核心外（归开源专题页）**：[`deepseek-harness dsh-v0.4.0-rc.1`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1)（无托管/多租户 SaaS 证据）、`Pi Coding Agent`（仅本地/自有设备 `pi-roam`）、`OpenCode`（Rust 本地客户端）、`Kimi Code`（桌面 canary）；`Cline`/`Aider`/`Continue`/`Roo Code` 24h 无新增。

## 日期未确认

- [Liquid Co-Invest Agents](https://es.tradingview.com/news/panews:9a3b8cbc0acdf:0/)：转引 X 宣称推出自动交易智能体，官网与精确上线时间未确认。

## 未证实传闻（均注明信源数）

- **Grok Bot 云端电脑频繁 VM 暂停与 OOM（信源数：1）**：[`forum.cursor.com#181424`](https://forum.cursor.com/t/grok-bot-computer-frequent-vm-pauses-187-min-24h-dec-24-disk-rollback-and-sand-host-4-7-gb-rss-102-cpu-follow-up-to-178018/181424)，无官方回复。
- **Grok Build Alpha `1.0.121`（信源数：1）**：[YouTube 线索](https://www.youtube.com/watch?v=1PeUy2nPTDI)，官方 changelog 未收录。
- **Google Antigravity Neon 路由传闻（信源数：多 X 爆料，未官宣）**：[`X · @Mr_Salio`](https://x.com/Mr_Salio/status/2136835830194794862)（经 `yarn news:scan x` oEmbed 核实称路由至 `Gemini-4-neon-s`）与 [TestingCatalog](https://www.testingcatalog.com/google-testers-spot-gemini-4-neon-routing-and-hydrogen-fast/)（详见行业专题页）。

## 邻近信号观察池（MaaS / PaaS / 安全与背景）

- **MaaS**：[量子位 `Ling-3.3-flash`](https://www.qbitai.com/2026/12/519715.html)（模型定价更新，无托管执行面，详见行业专题页）。
- **安全与成本**：[StepSecurity Open Mercato CI](https://www.stepsecurity.io/blog/open-mercato-ci-incident-maintainer-account-ci-secrets-npm)（收集脚本扫描 `dtn_` Daytona 等密钥，详见开源专题页）；[OptScale AWS AgentCore 拆解](https://optscale.ai/blog/aws-agentcore-explained)（运行面仅占假设账单 ~1.6%，Token 仍为主成本）。
- **YC / Show HN 背景**：[Launch YC · Kilvin](https://www.ycombinator.com/launches/aR8-kilvin-build-applications-that-work-together)（12-21 窗口外背景，托管内部应用共享虚拟桌面）；[Show HN `Scuro`](https://github.com/frizzoot/Scuro)（Linux MicroVM 沙箱基础设施，详见开源专题页）；边界前 [`X · @elonmusk`](https://x.com/elonmusk/status/2136618679265804741) 转发 Grok Bot Amex 代办案例。
- **24–72h 补查观察池**：[百度搭子央国企采购复盘](https://www.ebrun.com/20261225/731254.shtml)（12-25）、[火山方舟 Managed Agents 文档](https://ark.volcengine.com/region:cn-beijing/docs/overview)（12-24）、[办公智能体榜单口径拆解](https://www.woshipm.com/ai/6517310.html)（12-25）。

## 趋势观察

1. **多租户控制面与会话无损交接成为分水岭**：Qwen Code、Codex SDK 跨租户测试与 E2B shard/私有服务化均围绕安全隔离与高可用移交展开。
2. **沙箱默认鉴权与凭证边界经受实战检验**：CVE-2026-158192、OpenSandbox HMAC、CrewAI 屏蔽 trace 凭证与 CI 扫 `dtn_` 密钥指向同一痛点。
3. **跨 OS 云端环境仍存一致性缺口**：macOS Cloud Agents OIDC socket 缺失凸显异构云端桌面/VM 仍在补课。

## 来源链接

- [QwenLM/qwen-code v0.32.0 Release](https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0) — GitHub · QwenLM/qwen-code（2026-12-26 15:10 +08:00）
- [QwenLM/qwen-code desktop-v0.32.0 Release](https://github.com/QwenLM/qwen-code/releases/tag/desktop-v0.32.0) — GitHub · QwenLM/qwen-code（2026-12-26 15:48 +08:00）
- [QwenLM/qwen-code sdk-typescript-v0.1.62 Release](https://github.com/QwenLM/qwen-code/releases/tag/sdk-typescript-v0.1.62) — GitHub · QwenLM/qwen-code（2026-12-26 15:46 +08:00）
- [docs(managed-agent): multi-tenant security, session ownership and provider admission (#22631)](https://github.com/QwenLM/qwen-code/commit/36f7a033d347cf3910cccf3d3afc2cbf5cc78934) — GitHub · QwenLM/qwen-code（2026-12-27）
- [feat(worker,web-shell): worker roots/service CLI & loopback SSH tunnel pairing (#22634)](https://github.com/QwenLM/qwen-code/commit/cf72aba967bb53b645a73965680c00e04922e7e2) — GitHub · QwenLM/qwen-code（2026-12-27）
- [feat(managed-agent): Personal Worker directory browser (#22632)](https://github.com/QwenLM/qwen-code/commit/3a60f902c1ff241191b12b7a888f877241b81cc2) — GitHub · QwenLM/qwen-code（2026-12-27）
- [fix(web-shell): preserve Managed Fleet pending actions with same ID across sessions (#22658)](https://github.com/QwenLM/qwen-code/commit/946a8a346213230c1e14cc7d8f9ddbaf137133f0) — GitHub · QwenLM/qwen-code（2026-12-27）
- [test(managed-agent): gate FG11e task expiry, journal gaps, and wake recovery (#22671)](https://github.com/QwenLM/qwen-code/commit/fd0b0190d1458bad08fd6ecb09550f85619dfd6b) — GitHub · QwenLM/qwen-code（2026-12-27）
- [OpenSandbox: migrate BatchSandbox/AgentSandbox token to stateless HMAC (#4224)](https://github.com/opensandbox-group/OpenSandbox/commit/3f24b0c0b9026379aa3eb4c8bec98cf1087f3cd7) — GitHub · OpenSandbox（2026-12-27）
- [OpenSandbox: add sandbox_pause and sandbox_resume MCP tools (#4143)](https://github.com/opensandbox-group/OpenSandbox/commit/d130c4f4e6843d45d857f8154810c59f304d8e54) — GitHub · OpenSandbox（2026-12-27）
- [OpenSandbox: record renewals and Docker TTL expiry in lifecycle history (#4075)](https://github.com/opensandbox-group/OpenSandbox/commit/bce56718f0902234c0c5f152009ac60a6bcd603d) — GitHub · OpenSandbox（2026-12-27）
- [OpenSandbox: add osb command wait for tracked background commands (#4183)](https://github.com/opensandbox-group/OpenSandbox/commit/88702a8551d39155cfcaa2af338f4c665f2070b4) — GitHub · OpenSandbox（2026-12-27）
- [OpenSandbox: isolate self-hosted NFSv4 worker client via netns (#4230)](https://github.com/opensandbox-group/OpenSandbox/commit/c1256e08464762dbcb50e9fc77e7929cc3f2a497) — GitHub · OpenSandbox（2026-12-27）
- [e2b-dev/runtime: list the snapshots a node may still write](https://github.com/e2b-dev/runtime/commit/344268e9b98c8592eabab93aaba26595adafe261) — GitHub · e2b-dev/runtime（2026-12-27）
- [e2b-dev/runtime: give every writer of a snapshot one deadline](https://github.com/e2b-dev/runtime/commit/b05a2361bf1c1a86dad952badb7c6d638fc0b767) — GitHub · e2b-dev/runtime（2026-12-27）
- [e2b-dev/runtime: fork sandboxes through the private sandbox service](https://github.com/e2b-dev/runtime/commit/73840b662c305aa6bfb7e210aa161d52cf737faf) — GitHub · e2b-dev/runtime（2026-12-27）
- [e2b-dev/runtime: store each team's shard](https://github.com/e2b-dev/runtime/commit/e9fe6681d13bcbae9ceea3976e4975af8dfc442d) — GitHub · e2b-dev/runtime（2026-12-26）
- [e2b-dev/runtime: reject project credentials that do not match the project host](https://github.com/e2b-dev/runtime/commit/5400861415aeae7867ca30aeb68d10392a70d127) — GitHub · e2b-dev/runtime（2026-12-26）
- [e2b-dev/runtime: serve sandbox logs through the private sandbox service](https://github.com/e2b-dev/runtime/commit/b4b7f04be44897067002d25f44eabef64b6a5a13) — GitHub · e2b-dev/runtime（2026-12-26）
- [modal-client: Point DEFAULT_DATABASES_URL at hosted ModalDB (#100985)](https://github.com/modal-labs/modal-client/commit/f13f2a4111777e219e79013662a7391a18bcece9) — GitHub · modal-labs/modal-client（2026-12-27）
- [modal-client: Switch default KVQ and Workflows URLs to direct (#100974)](https://github.com/modal-labs/modal-client/commit/d20170af52a3ad5fb79eedbeb6f7ec3d44407ac3) — GitHub · modal-labs/modal-client（2026-12-27）
- [modal-client: Add region routing to Workflow SDK (#101009)](https://github.com/modal-labs/modal-client/commit/3fa7905de59e00da445babbdc4b0ea2d13bcd711) — GitHub · modal-labs/modal-client（2026-12-27）
- [perplexityai/SPACE: name the writer behind a fork create's lost ownership (#3854)](https://github.com/perplexityai/SPACE/commit/d9d18bc1d735fcfd210701dba8da9b22c8bf30da) — GitHub · perplexityai/SPACE（2026-12-27）
- [perplexityai/SPACE: open volume operations by dedicated flag (#3855)](https://github.com/perplexityai/SPACE/commit/bccf5e410fad6e1d6ac574ccadd40c1c8acceb7a) — GitHub · perplexityai/SPACE（2026-12-27）
- [perplexityai/SPACE: refuse startup when volumes share snapshots bucket (#3866)](https://github.com/perplexityai/SPACE/commit/300e7835883dc0fa947ba9cac46855c35ba3b36c) — GitHub · perplexityai/SPACE（2026-12-27）
- [vercel/eve: include scheduleOccurrenceId on turn.settled event (#8361)](https://github.com/vercel/eve/commit/bb1b453c93ed339074a2f365f01847b328e8d66e) — GitHub · vercel/eve（2026-12-27 03:07 +08:00）
- [vercel/eve: preserve completed eve usage and cost across mid-call timeouts (#8363)](https://github.com/vercel/eve/commit/78e26cdbfae4b2e8aff97011f955e5b3b4978208) — GitHub · vercel/eve（2026-12-27 10:24 +08:00）
- [OIDC token socket missing on macOS Cloud Agents (Staff confirmed)](https://forum.cursor.com/t/oidc-token-socket-missing-on-macos-cloud-agents/181415) — Grok Community Forum（2026-12-26 18:59 +08:00）
- [Grok Bot group chat attachments fail with File not found (Staff confirmed)](https://forum.cursor.com/t/group-chat-images-and-file-attachments-fail-with-file-not-found-on-both-mobile-and-desktop-1-1-works-fine-ticket-t-o28794/181426) — Grok Community Forum（2026-12-27 01:28 +08:00）
- [lobehub/lobehub v2.3.12 Release](https://github.com/lobehub/lobehub/releases/tag/v2.3.12) — GitHub · lobehub/lobehub（2026-12-26 12:31 +08:00）
- [langchain-ai/deepagents deepagents==0.7.57 Release](https://github.com/langchain-ai/deepagents/releases/tag/deepagents%3D%3D0.7.57) — GitHub · langchain-ai/deepagents（2026-12-27 07:43 +08:00）
- [deepagents: open the hosted thread from its status badge (#8928)](https://github.com/langchain-ai/deepagents/commit/ed71e1d4afefeda5799ed93a5178eb734f73b945) — GitHub · langchain-ai/deepagents（2026-12-27）
- [deepagents: support Robin Auto model mode in dcode robin (#8910)](https://github.com/langchain-ai/deepagents/commit/0a53e6dbe02aaf4ba35eeb25e36cd973f5eda287) — GitHub · langchain-ai/deepagents（2026-12-27）
- [openai/codex rust-v0.181.0-alpha.25 Release](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.25) — GitHub · openai/codex（2026-12-27 10:52 +08:00）
- [openai/codex: Test tenant isolation on cold thread resume (#71010)](https://github.com/openai/codex/commit/dd7039b77e914ddf2b8bf1aae97c862ab06477f0) — GitHub · openai/codex（2026-12-27）
- [openai/codex: Add Thread.queueContext() to TS SDK (#71015)](https://github.com/openai/codex/commit/a75f23f4b4f7a6b7e55d50451572af5383b1bdc2) — GitHub · openai/codex（2026-12-27）
- [openai-agents-js: use gpt-6-luna as default OpenAI model (#3162)](https://github.com/openai/openai-agents-js/commit/807221b011b383c2c4544b89b071ac6b54425639) — GitHub · openai/openai-agents-js（2026-12-27 09:24 +08:00）
- [openai-agents-js: document when runner blocks hosted MCP retries (#3161)](https://github.com/openai/openai-agents-js/commit/2492b0d76fd067882313d4847a3a5d8e534e5276) — GitHub · openai/openai-agents-js（2026-12-27）
- [Codex Usage Reset: When the Next One Lands](https://cellcog.ai/blog/codex-holiday-usage-reset/) — CellCog（2026-12-27 10:13 +08:00）
- [crewAIInc/crewAI 1.15.55 Release](https://github.com/crewAIInc/crewAI/releases/tag/1.15.55) — GitHub · crewAIInc/crewAI（2026-12-27 06:01 +08:00）
- [google/adk-js: close plugins on runner shutdown (#1691)](https://github.com/google/adk-js/commit/6a2970a4211950abb1b9c895bc659681833e0728) — GitHub · google/adk-js（2026-12-27）
- [google/adk-python: do not post model thoughts as Slack replies](https://github.com/google/adk-python/commit/a946fefa483946fe0de7ca02219900f21026bf09) — GitHub · google/adk-python（2026-12-27）
- [bytedance/deer-flow: verify remote Pods before cold adoption (#9263)](https://github.com/bytedance/deer-flow/commit/92f380b9e4401173f3a0f9bf431c9385091ceb7f) — GitHub · bytedance/deer-flow（2026-12-26）
- [bytedance/deer-flow: respect outage pauses/resumes during SQLite lease recovery (#9675)](https://github.com/bytedance/deer-flow/commit/9e62330c920c62519910a37b94dcf725cf342e7b) — GitHub · bytedance/deer-flow（2026-12-26）
- [bytedance/deer-flow: harden url_safety against SSRF bypasses (#9801)](https://github.com/bytedance/deer-flow/commit/27b3d478948b93da387bdedd8ad1cc5ad74d9ef2) — GitHub · bytedance/deer-flow（2026-12-27）
- [bytedance/deer-flow: guard fallback circuit admission (#9644)](https://github.com/bytedance/deer-flow/commit/948b4ad8fd1ab71587928822b31a4c757b0ffd7d) — GitHub · bytedance/deer-flow（2026-12-27）
- [volcengine/OpenViking: prevent OV timer state loss on reload (#9903)](https://github.com/volcengine/OpenViking/commit/cfd88760bfde7248e5dfa793d04def8ad1d5d79e) — GitHub · volcengine/OpenViking（2026-12-26 11:30 +08:00）
- [volcengine/OpenViking: preserve delivered Lark card text in history (#9972)](https://github.com/volcengine/OpenViking/commit/a5b735a42162cab72f94c22707ffca692018f30f) — GitHub · volcengine/OpenViking（2026-12-27 10:54 +08:00）
- [CVE-2026-158192: Agent Sandbox Router Flaw (CVSS 9.9)](https://brandefense.io/knowledge-hub/vulnerabilities/cve-2026-158192/) — Brandefense（2026-12-26）
- [CVE-2026-158192 - Red Hat Customer Portal](https://access.redhat.com/security/cve/cve-2026-158192) — Red Hat Security（2026-12-23）
- [Open Mercato CI Incident: 32 Stored CI Secrets Exposed](https://www.stepsecurity.io/blog/open-mercato-ci-incident-maintainer-account-ci-secrets-npm) — StepSecurity（2026-12-27 08:55 +08:00）
- [AWS AgentCore Explained: 13 Services and How They Bill](https://optscale.ai/blog/aws-agentcore-explained) — OptScale AI（2026-12-26）
- [AI Coding Agent Sandboxes Compared for 2027](https://techmagazine.ai/ai-coding-agent-sandboxes-compared/) — TechMagazine（2026-12-26）
- [HarnessRouter/RealtimeHarness v0.4.22 (Launch YC S23)](https://github.com/HarnessRouter/RealtimeHarness/releases/tag/v0.4.22) — Launch YC · HarnessRouter / GitHub（2026-12-27 00:20 +08:00）
- [Launch YC · Kilvin: Build applications that work together](https://www.ycombinator.com/launches/aR8-kilvin-build-applications-that-work-together) — Launch YC · Kilvin（2026-12-21）
- [frizzoot/Scuro (Show HN: Linux MicroVM engine)](https://github.com/frizzoot/Scuro) — GitHub / Show HN（2026-12-26）
- [X · @elonmusk 引述 @Jack_Raines Grok Bot 自动注册 Amex 优惠用例](https://x.com/elonmusk/status/2136618679265804741) — X · @elonmusk（经归档与财经转引）（2026-12-26 08:22 +08:00）
- [Grok Bot computer frequent VM pauses and sand-host OOM (single-user report)](https://forum.cursor.com/t/grok-bot-computer-frequent-vm-pauses-187-min-24h-dec-24-disk-rollback-and-sand-host-4-7-gb-rss-102-cpu-follow-up-to-178018/181424) — Grok Community Forum（2026-12-26 23:56 +08:00）
- [Grok Build v1.0.121 Alpha (single-source YouTube claim)](https://www.youtube.com/watch?v=1PeUy2nPTDI) — YouTube（2026-12-27）
- [Google testers spot Gemini 4 Neon routing and hydrogen-fast quota ID](https://www.testingcatalog.com/google-testers-spot-gemini-4-neon-routing-and-hydrogen-fast/) — TestingCatalog（转引 X）（2026-12-27）
- [蚂蚁百灵发布 Ling-3.3-flash（MaaS 邻近信号）](https://www.qbitai.com/2026/12/519715.html) — 量子位（2026-12-26 19:41 +08:00）
- [Liquid 推出 AI 交易智能体 Co-Invest Agents](https://es.tradingview.com/news/panews:9a3b8cbc0acdf:0/) — PANews / TradingView（日期未确认）
- [DeepSeek Harness dsh-v0.4.0-rc.1 Release (boundary check)](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1) — GitHub · deepseek-ai/deepseek-harness（2026-12-27 00:14 +08:00）
- [连拿央国企大标背后百度搭子没把 Agent 当工具卖](https://www.ebrun.com/20261225/731254.shtml) — 亿邦动力 · 钛媒体（2026-12-25 13:11 +08:00）
- [Managed Agents 概述 - 火山方舟文档](https://ark.volcengine.com/region:cn-beijing/docs/overview) — 火山方舟文档（2026-12-24）
- [WorkBuddy、豆包、千问都说自己第一，真相是？](https://www.woshipm.com/ai/6517310.html) — 人人都是产品经理（2026-12-25）

- [测试者 @Mr_Salio 称 Antigravity 中 Gemini 4 Neon xhigh 路由至 Gemini-4-neon-s](https://x.com/Mr_Salio/status/2136835830194794862) — X · @Mr_Salio（2026-12-26）

## 采集状态

- **已检查来源**：**Cognition Devin（必查）**（`docs.devin.ai` release-notes/desktop/cli changelog、`cognition.ai/blog`、`CognitionAI` GitHub，均无新增）；**xAI/SpaceXSI/Grok（必查）**（`grok.com/product/bot/changelog`、`build/changelog`、`agent-sdk/changelog`、`grok.com/news`、`spacexsi.com/news`、`xai-org` GitHub 均无新增；`forum.cursor.com` 命中 2 条员工确认缺陷）；**OSS Harness 边界检查**（Cline、Pi、DSH、OpenCode、Aider、Continue、Roo Code、Kimi Code、Hermes Agent）；GitHub 沙箱与框架（OpenSandbox、E2B、Modal、Perplexity SPACE、Vercel Eve/Sandbox、CrewAI、LangChain DeepAgents、Google ADK、ByteDance DeerFlow、Volcengine OpenViking、Qwen Code、LobeHub、OpenAI Codex/Agents JS）；厂商文档与安全媒体；并已合并独立 X 与 YC/HN 线索。
- **失败来源及原因**：`https://docs.anthropic.com/en/release-notes/claude-code` 旧路径不可达（已由官方新文档与 GitHub Releases 核实）；X 未登录态无法做站内全量最新搜索（已通过 `yarn news:scan x` Techmeme + oEmbed 核实关键原帖；`yarn news:scan yc` 正常完成）。
- **候选数量**：61 条 + 6 条跨渠道并入（去重后收录 **67** 条来源）。
- **二次补搜**：是（`secondPass: true`）。

今日扫描完成，共 16 条重点动态，重点：QwenLM/qwen-code v0.32.0 及多租户架构提案、OpenSandbox 无状态 HMAC 与 MCP 暂停/恢复、E2B/Modal/Perplexity 沙箱演进、SpaceXSI/Grok 员工确认两项云端缺陷、CVE-2026-158192 复核仍无修复包。

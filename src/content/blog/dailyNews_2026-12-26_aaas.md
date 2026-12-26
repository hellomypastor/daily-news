---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-26T00:00:00+08:00"
updatedAt: "2026-12-26T11:06:01+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "vercel/eve eve@1.28.0 Release"
featuredUrl: "https://github.com/vercel/eve/releases/tag/eve%401.28.0"
featuredSummary: "发布 eve@1.28.0：新增 allowEmptyStop 空停恢复重试、多渠道 sessionKey 与 continuationToken（兼容 Slack 255 字符 action_id）、eve/instrumentation 导出 otel()、OpenRouter/BYOK marketCostUsd、MCP 连接 SEP-2640 Skills 按需发现与缓存复用、SandboxNetworkRule 代理响应规则、4m/6m 流超时与 2 次重试上限（适配 800s serverless 预算），并升级 Nitro 3.0.26122300 / @vercel/sandbox 5.4.1 / ai 7.1.20。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-26 01:04 +08:00"
featuredTags: ["Vercel","eve","Hosted Runtime","MCP","OpenTelemetry"]
featuredImage: "https://opengraph.githubassets.com/04b42a27f755f7de0ef5093531d8e3642ac71457f995d5b856e6ec7a9abaef5c/vercel/eve/releases/tag/eve%401.28.0"
featuredImageAlt: "vercel/eve eve@1.28.0 官方 GitHub Release 预览图"
featuredImageCaption: "图片来源：GitHub Releases（vercel/eve eve@1.28.0，2026-12-26）。新增 allowEmptyStop 恢复、多渠道 sessionKey 与 continuationToken、eve/instrumentation otel()、MCP SEP-2640 Skills 发现及 SandboxNetworkRule 代理响应规则。"
tags:
  - "百度搭子"
  - "豆包工作"
  - "观察池"
  - "邻近信号"
  - "千帆"
  - "千问办公"
  - "未证实传闻"
  - "小搭"
  - "A2A"
  - "AaaS"
  - "ADK"
  - "Agent"
  - "Agent Mesh"
  - "Agent SDK"
  - "Agent37"
  - "Agents SDK"
  - "Alibaba"
  - "Amazon"
  - "Baidu"
  - "Benchmark"
  - "ByteDance"
  - "ChatCut"
  - "Checkpoint"
  - "Claude Code"
  - "CLI"
  - "Cloud Agent"
  - "Cloud Sandbox"
  - "Codex"
  - "Cognition"
  - "Commerce Agent"
  - "Compaction"
  - "Computer Use"
  - "ContextForge"
  - "CVE"
  - "Daemon"
  - "deepagents"
  - "DeepSeek"
  - "DeepSeek Harness"
  - "DeerFlow"
  - "Desktop"
  - "Devin"
  - "E2B"
  - "Egress"
  - "Enterprise"
  - "eve"
  - "Factory"
  - "Gateway"
  - "Google"
  - "Grok"
  - "Grok Bot"
  - "Grok Build"
  - "Handoff"
  - "Harness Engineering"
  - "Hermes Agent"
  - "Hosted Runtime"
  - "Hy4.1 flash"
  - "IBM"
  - "Idempotency"
  - "Kimi Code"
  - "LangChain"
  - "M&A"
  - "MaaS"
  - "Managed Agent"
  - "Managed Execution"
  - "MCP"
  - "Meta"
  - "Modal"
  - "MoonshotAI"
  - "Multi-Agent"
  - "Multi-Tenant"
  - "Nous Research"
  - "Observability"
  - "OIDC"
  - "Open Source Boundary"
  - "OpenAI"
  - "OpenCode"
  - "OpenSandbox"
  - "OpenTelemetry"
  - "OpenViking"
  - "Organization"
  - "Permissions"
  - "Perplexity"
  - "Personal Worker"
  - "Pi"
  - "pi-roam"
  - "Pricing"
  - "Prompt Caching"
  - "Pydantic AI"
  - "Qoder"
  - "Queue"
  - "Qwen"
  - "Remote Control"
  - "Remote SSH"
  - "Research"
  - "RSIBench"
  - "Runtime"
  - "Sandbox"
  - "Search API"
  - "Security"
  - "Seed"
  - "Serve"
  - "Skills"
  - "SPACE"
  - "SpaceXSI"
  - "Streams"
  - "Studio"
  - "SuperAgent"
  - "Swarm"
  - "Tencent"
  - "Vercel"
  - "VikingBot"
  - "Volcengine"
  - "Volume"
  - "WorkBuddy"
  - "Worker"
  - "Workflow"
  - "xAI"
---

## 今日概览

本报告主窗口为 **2026-12-25T11:00:00+08:00 至 2026-12-26T11:00:00+08:00**（`Asia/Shanghai`），辅以 24–72 小时观察池与漏检补录（`2026-12-23T11:00+08:00` 至 `2026-12-25T11:00+08:00`，并对前日漏检的 `12/22` 重要变更单独注明日期）、邻近 MaaS/PaaS 信号与开源 Harness 边界检查。圣诞假期余波下海外大厂博客仍较安静，但 **托管运行时发版、企业级控制面与安全补录非常密集**：

- **托管运行时与沙箱层全线硬化**：**Vercel `eve@1.28.0`** 打包推出空停恢复、多渠道 `sessionKey`/`continuationToken`、原生 `otel()`、MCP SEP-2640 Skills 动态发现与 800s serverless 预算流超时；**`vercel/sandbox`** 修复 Expat `CVE-2026-154165`；**E2B `runtime`** 新增沙箱构建/分叉血缘与私有沙箱监控服务；**Modal** 将默认 Streams 切至 `modal.direct` 并推进 `Workflow.start`/`QueueV2` 租约；**OpenSandbox** 与 **Perplexity SPACE** 强化 egress 槽位与持久卷控制面一致性。
- **中国与海外头部厂商同步加码企业托管与“本地节点并网”**：**字节跳动 `deer-flow`** 上线 **OIDC 用户组共享自定义 Agent** 与提交后返回的 `AgentRuns.wait()`，**`OpenViking`** 推进账号级目录清理与 `studio.openviking.ai`；**阿里 `qwen-code`** 合入本地 Managed Agent **Personal Worker 模式**、OpenTelemetry 逐请求观测收敛，并暂停回滚 Swarm 实验运行时；**Cognition Devin** 在圣诞节发布 Desktop `v3.18.13` 与 CLI `v3000.18.13`；观察池补录 **Factory 收购 Composite**（`12/23`）、**xAI/SpaceXSI Agent SDK `0.8.6`/`0.8.7`**（`12/22` 漏检修正）以及 **百度搭子「小搭」**（`12/23` 大会核实纠偏）。
- **MCP / A2A 多租户安全与跨生态边界信号**：观察池补齐 **IBM ContextForge MCP Gateway 11 项 CVE 全量清单**与 **Google Agent Mesh `CVE-2026-158230`**（fail-open，`v0.3.0` 修复）；**ChatCut Agent Plugin `1.12.0`** 反其道而行，将 Claude Code 默认连接从云端托管 HTTP MCP 切回本地桌面端 stdio MCP；**腾讯混元 `Hy4.1 flash`** 将 WorkBuddy Harness 纳入 RL 后训练，验证“AaaS Harness 反哺 MaaS 模型”新范式。

> **必查厂商核查摘要**：
> - **Cognition Devin**：`docs.devin.ai/desktop/changelog` 与 `docs.devin.ai/cli/changelog/stable` 捕获 **12/25 新增版本 `v3.18.13` / `v3000.18.13`**；`docs.devin.ai/release-notes/overview`（最新仍为 12/22）与 `cognition.ai/blog`（12/16）无新增。
> - **xAI / SpaceXSI Grok**：`grok.com/product/bot/changelog`（12/20）、`grok.com/product/build/changelog`（12/20，Desktop 12/16）、`spacexsi.com/news`（9/21 Grok 4.7）无新增；但 **`docs.grok.com/build/agents-window/agent-sdk/changelog` 核出 12/22 的 `0.8.6`/`0.8.7`**（修正昨日仍标 `0.8.3` 的漏检，已入观察池补录）。
> - **Harness 边界检查**：`earendil-works/pi` 发 `v1.12.0` 且 `pi-roam` 明确运行在用户自有机器；`MoonshotAI/kimi-code` 与 `anomalyco/opencode` 无厂商托管证据；`ollama`、`cline`、`deepseek-harness`、`Roo-Code`、`continue`、`aider` 窗口内无新发版。

---

## 今日重点

| 主题 | 核心进展 | AaaS 意义 | 主要来源 |
|---|---|---|---|
| **Vercel `eve@1.28.0` 正式发版** | 汇总 `allowEmptyStop`、多渠道 `sessionKey`/`continuationToken`、`otel()`、BYOK `marketCostUsd`、SEP-2640 MCP Skills 发现、代理响应规则与 800s 流超时 | 将托管 Agent 编排、计费透明、MCP 技能动态装载与 serverless 预算收敛为开箱原语 | [`eve@1.28.0`](https://github.com/vercel/eve/releases/tag/eve%401.28.0)、[`#8340`](https://github.com/vercel/eve/commit/c98f2df6) |
| **阿里 `qwen-code` 落地 Personal Worker 与 OTel 收敛** | 合入本地 Managed Agent 的 Personal Worker 配对模式（`#22468`）、逐请求观测统一走 OTel（`#21874`），同时暂停并回滚 Swarm 运行时（`#22532`） | “云端 Gateway + 本地个人工作节点”成为兼顾数据驻留与统一调度的务实混合 AaaS 路线 | [`461bbfdc`](https://github.com/QwenLM/qwen-code/commit/461bbfdc)、[`f6a028ed`](https://github.com/QwenLM/qwen-code/commit/f6a028ed)、[`422bf5f8`](https://github.com/QwenLM/qwen-code/commit/422bf5f8) |
| **字节 `deer-flow` OIDC 组共享与 `OpenViking` 账号级治理** | `deer-flow` 支持按 OIDC group 共享自定义 Agent 且隔离用户线程/凭据；`OpenViking` 新增账号级目录清理与 Studio 401 精确清密 | 字节系开源 Agent 底座加速补齐多租户 RBAC、凭据隔离与幂等等待语义 | [`951f8630`](https://github.com/bytedance/deer-flow/commit/951f8630)、[`449c46f9`](https://github.com/bytedance/deer-flow/commit/449c46f9)、[`adbda7e9`](https://github.com/volcengine/OpenViking/commit/adbda7e9) |
| **Cognition Devin 圣诞双补丁 `3.18.13` / `3000.18.13`** | Desktop 修复 Remote SSH 连 Windows 启动 Local 会话、审查栏越界及断连流恢复；CLI 修复 `--permission-mode` 恢复覆盖 | 持续打磨本地/远程 SSH 混合执行与权限模式一致性 | [Desktop 3.18.13](https://docs.devin.ai/desktop/changelog)、[CLI 3000.18.13](https://docs.devin.ai/cli/changelog/stable) |
| **观察池大额补录：Factory 收购 Composite 与 MCP/A2A 漏洞全量** | Factory `12/23` 收购浏览器 Agent 公司 Composite；IBM ContextForge 11 项 CVE 与 Google Agent Mesh `CVE-2026-158230` 汇总 | 编码 Agent 向整机 GUI 延伸；共享 MCP/A2A 网关的 fail-open 与跨租户越权成首要风险面 | [Factory News](https://factory.com/news)、[Agent Mesh](https://github.com/google/agentmesh/security/advisories/GHSA-g2j8-hmvc-5r3x)、[ContextForge 11 CVE](https://debono.co.jp/media/ibm-contextforge-mcp-gateway-dec-cves/) |
| **ChatCut `1.12.0` 将 Claude Code 默认 MCP 切回本地** | 新增 DeepSeek Harness 插件，同时将 Claude Code 默认连接从云端 HTTP MCP 改为桌面端 stdio MCP | 提示部分重IO/音视频垂直工具正重新权衡“托管 HTTP MCP”与“零延迟本地 MCP”默认路径 | [ChatCut 1.12.0](https://chatcut.io/zh/docs/changelog/2026-12-25-agent-plugin-1-12-0-web-viewer-zoom-memory-default-fixes) |

<figure class="source-image">
  <a href="https://github.com/vercel/eve/releases/tag/eve%401.28.0"><img src="https://opengraph.githubassets.com/04b42a27f755f7de0ef5093531d8e3642ac71457f995d5b856e6ec7a9abaef5c/vercel/eve/releases/tag/eve%401.28.0" alt="vercel/eve eve@1.28.0 官方 GitHub Release 预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/vercel/eve/releases/tag/eve%401.28.0">图片来源：GitHub Releases（vercel/eve eve@1.28.0，2026-12-26）。新增 allowEmptyStop 恢复、多渠道 sessionKey 与 continuationToken、eve/instrumentation otel()、MCP SEP-2640 Skills 发现及 SandboxNetworkRule 代理响应规则。</a></figcaption>
</figure>

---

## 远程 / 云端 Agent 执行与沙箱运行时

- **Vercel `eve` 与 `sandbox`**：
  - **[`eve@1.28.0`](https://github.com/vercel/eve/releases/tag/eve%401.28.0)**（`2026-12-26 01:04 +08:00`）：汇总多项托管运行时特性——`HarnessModelOptions`/`HarnessRequest` 新增 `allowEmptyStop` 支持空停重试（`#8288`）；`telegramChannel()`/`slackChannel()`/`teamsChannel()` 支持 `sessionKey` 解析，`chatSdkChannel()` 支持 `continuationToken` 覆盖并适配 Slack 255 字符 `action_id`（`#8259`）；`eve/instrumentation` 导出 `otel()` 免加载 `@vercel/otel`（`#8269`）；记录 BYOK `marketCostUsd` 与 OpenRouter 美元成本（`#8270`）；MCP 支持 SEP-2640 Skills 按需发现与 manifest 缓存（`#8254`/`#8256`）；`SandboxNetworkRule` 新增防火墙代理直接响应规则（`#8229`）；默认流超时降至首包 4 分钟/包间 6 分钟并限制停滞重试 2 次以适配 800 秒 serverless 预算（`#8288`）；升级 `@vercel/sandbox 5.4.1`、`@modelcontextprotocol/server 2.6.0`、Nitro `3.0.26122300`（`#8322`/`#8311`）。同步发布 [`@eve/self-improvement@0.9.1`](https://github.com/vercel/eve/releases/tag/%40eve/self-improvement%400.9.1) 与 [`@eve/video@0.1.4`](https://github.com/vercel/eve/releases/tag/%40eve/video%400.1.4)。
  - [`c98f2df6`](https://github.com/vercel/eve/commit/c98f2df6)（`04:19 +08:00`，`#8340`）：压缩上下文时保留 AI Gateway 模型 ID 并补充实时 e2e 夹具。
  - [`vercel/sandbox` `d3e48c9a`](https://github.com/vercel/sandbox/commit/d3e48c9a)（`05:07 +08:00`，`#590`）：刷新 Managed Images 的 Ubuntu 安全快照，合入 Expat `CVE-2026-154165` 修复。
- **E2B `runtime`**：
  - [`c7e09750`](https://github.com/e2b-dev/runtime/commit/c7e09750)（`04:22 +08:00`）：在 API 层记录沙箱构建与 fork checkpoint 血缘（lineage），配合同批 `38f3b62a` 记录模板构建血缘。
  - [`97765509`](https://github.com/e2b-dev/runtime/commit/97765509)（`02:23 +08:00`）：经由私有沙箱服务对外提供沙箱监控指标（同批 `346eece7` 切换沙箱连接路径）。
  - [`55a74e45`](https://github.com/e2b-dev/runtime/commit/55a74e45)（`08:38 +08:00`）：在指定集群上禁止向已删除沙箱保存或分叉快照。
- **OpenSandbox / Modal / Perplexity SPACE**：
  - **OpenSandbox**：[`9099b7e6`](https://github.com/opensandbox-group/OpenSandbox/commit/9099b7e6)（`08:45 +08:00`，`#4157`）防止接收器重启时未快照注册挤占在服 Fast Sandbox 的 egress 槽位；[`5b50bea5`](https://github.com/opensandbox-group/OpenSandbox/commit/5b50bea5)（`12-25 22:57 +08:00`，`#4172`）在客户端正常断开时清理 H2 客户端与上游连接。
  - **Modal `modal-client`**：[`fba3975a`](https://github.com/modal-labs/modal-client/commit/fba3975a)（`05:45 +08:00`，`#100794`）默认 Streams URL 切换至 `modal.direct`；[`bbf6e240`](https://github.com/modal-labs/modal-client/commit/bbf6e240)（`12-25 21:04 +08:00`，`#100681`）在 `Workflow.start` 中省略未设输入；[`17da3ee5`](https://github.com/modal-labs/modal-client/commit/17da3ee5)（`12-25 19:17 +08:00`，`#100686`）在 `QueueV2` 消息上暴露剩余租约时间。
  - **Perplexity SPACE**：[`50677724`](https://github.com/perplexityai/SPACE/commit/50677724)（`01:12 +08:00`，`#3844`）让 `node-mgr` 与控制面版本戳比对持久卷列表，同日配套 `#3817` 调用限时、`#3837` 锁截止时间与 `#3832` 卷属主校验。
- **编排框架与托管工作空间（LangChain `deepagents` / Pydantic AI）**：
  - **LangChain `deepagents`**：[`fef7771d`](https://github.com/langchain-ai/deepagents/commit/fef7771d)（`05:24 +08:00`，`#8877`）将 Talon 时钟从系统提示词迁入用户消息，防止每轮击穿提示词缓存；[`a37699ea`](https://github.com/langchain-ai/deepagents/commit/a37699ea)（`12-25 18:03 +08:00`，`#8873`）限制继承模型 Worker 输出上限并显式上报远程 Worker 失败。
  - **Pydantic AI**：[`30596c69`](https://github.com/pydantic/pydantic-ai/commit/30596c69)（`10:31 +08:00`，`#20321`）为 Pax `/workspace` 新增 `agent37` 托管沙箱提供方。
- *无新增确认*：`OpenHands`、`crewAI`、`langgraph`、`cloudflare/agents`、`cloudflare/sandbox-sdk`、`daytona`、`inngest`、`temporal`、`trigger.dev`、`google/adk-*`、`microsoft/agent-framework` 主窗口内无新发版。

---

## 海外厂商动态

### Cognition Devin（必查）
- **[Devin Desktop `v3.18.13`（`2026-12-25`）](https://docs.devin.ai/desktop/changelog)**：圣诞补丁修复通过 Remote SSH 连接 Windows 主机时无法启动 Devin Local 会话、回答问题所附文件/图片未传给 Agent、审查栏操作误影响其他本地会话及韩/日输入法重复输入；同时降低运行期 CPU 占用，并在标签页隐藏或断连后提升聊天重连与流恢复可靠性。
- **[Devin CLI `v3000.18.13`（`2026-12-25`）](https://docs.devin.ai/cli/changelog/stable)**：修复 `devin --permission-mode <mode> --continue/--resume` 未按命令行新指定模式启动恢复会话的问题。
- *其他必查页*：`docs.devin.ai/release-notes/overview`（最新仍为 12/22）与 `cognition.ai/blog`（12/16）均无新增。

### xAI / SpaceXSI Grok（必查）
- **主窗口无新增**：`grok.com/product/bot/changelog`（12/20）、`grok.com/product/build/changelog`（12/20；Desktop 12/16）与 `spacexsi.com/news`（9/21 Grok 4.7）无新增；但在核查 **`docs.grok.com/build/agents-window/agent-sdk/changelog`** 时捕获 **12/22 `0.8.6` / `0.8.7` 更新**（昨日漏检，已放「观察池」补录纠偏）。

### Nous Research / ChatCut
- **[Nous Research `hermes-agent` `canary.20261225T064627Z-v1.1.1`](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261225T064627Z-v1.1.1)**（`12-25 15:36 +08:00`）：macOS arm64、Windows x64/arm64 原生安装与聊天冒烟均通过，后续提交改进网关 BMP→PNG 图片转换与备用模型回切。
- **[ChatCut Agent Plugin `1.12.0`（`2026-12-25`）](https://chatcut.io/zh/docs/changelog/2026-12-25-agent-plugin-1-12-0-web-viewer-zoom-memory-default-fixes)**：新增 DeepSeek Harness 插件并默认开启跨项目 Agent 记忆，同时将 Claude Code 插件默认连接从**云端托管 HTTP MCP 切换为本地桌面端 stdio MCP**（托管网页端保留为按需选项），凸显重媒体任务在延迟与本地读写上对云端托管 MCP 的回摆。

### Anthropic（详见 Claude 专题页）
- 主窗口内 `claude-code`、`claude-agent-sdk-python/ts`、Claude Platform Release Notes 与 Claude Changelog 均无新产品发布（仅例行 `chore: Update mods/`）。详见 Claude 专题页。

### OpenAI（详见 OpenAI 专题页）
- **[`openai/codex` `rust-v0.181.0-alpha.22`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.22)**（`12-25 12:29 +08:00`）：切出 alpha.22，正式包含限制 Unix rollout 日志与会话索引仅属主可读的 `#70646`。详见 OpenAI 专题页。
- **Agents SDK（Python / JS）双端对齐加固**：
  - Python [`a5c9c903`](https://github.com/openai/openai-agents-python/commit/a5c9c903)（`#7023`）与 JS [`db033d90`](https://github.com/openai/openai-agents-js/commit/db033d90)（`#3157`）在存在未决同步工具调用或待响应托管 MCP 审批时推迟手动压缩（即使 `force=True`）。
  - Python [`28adceaf`](https://github.com/openai/openai-agents-python/commit/28adceaf)（`#7020`）拒绝在取消服务端托管函数调用后执行不安全恢复；JS [`0839d429`](https://github.com/openai/openai-agents-js/commit/0839d429)（`#3155`）在清理阶段保护共享 Blaxel Drives。详见 OpenAI 专题页。

*说明*：Google Antigravity 文档（最新仍为 `12/24 v2.43.1`）、Cloudflare Changelog（`12/23`）、AWS Security Bulletins（`12/22`）、Replit、Cursor、Lindy 与 Microsoft Copilot Studio 本轮均无 `12/25–12/26` 新公告。

---

## 中国厂商动态（重点关注字节跳动）

### 字节跳动 / 火山引擎（重点）
- **`bytedance/deer-flow` 企业多租户与可靠性提交**：
  - [`951f8630`](https://github.com/bytedance/deer-flow/commit/951f8630)（`00:20 +08:00`，`#9705`）：**支持通过 OIDC `groups_claim` 向组织用户组共享自定义 Agent**，成员以各自独立的线程、记忆和凭据运行，无法篡改或删除共享 Agent 本体。
  - [`40c0d6a4`](https://github.com/bytedance/deer-flow/commit/40c0d6a4)（`09:07 +08:00`，`#9804`）：仅重试缺失的部署 MCP 服务而不阻塞健康工具读请求，并发读者间共享重试。
  - [`449c46f9`](https://github.com/bytedance/deer-flow/commit/449c46f9)（`08:58 +08:00`，`#9632`）与 [`93c3d29c`](https://github.com/bytedance/deer-flow/commit/93c3d29c)（`07:59 +08:00`，`#9648`）：确保 `AgentRuns.wait()` 在运行结果提交落盘后返回，并对齐无状态 `/wait` 的重放幂等标记。
- **`volcengine/OpenViking` 托管 Studio 与 SuperAgent 持续打磨**：
  - [`4b4cbd7a`](https://github.com/volcengine/OpenViking/commit/4b4cbd7a)（`11:01 +08:00`，紧贴窗口截止线，`#9919`）将文档搜索与 VikingBot 组件指向 `studio.openviking.ai`；[`f14cc08e`](https://github.com/volcengine/OpenViking/commit/f14cc08e)（`10:57 +08:00`，`#9911`）在 Studio 切换用户收到 401 时仅清理被拒密钥；[`69fc7fe4`](https://github.com/volcengine/OpenViking/commit/69fc7fe4)（`01:09 +08:00`，`#9901`）细化 SuperAgent 邮箱健康度与微信渠道卡片；[`adbda7e9`](https://github.com/volcengine/OpenViking/commit/adbda7e9)（`12-25 17:27 +08:00`，`#9870`）支持账号级目录过期清理；[`2c492899`](https://github.com/volcengine/OpenViking/commit/2c492899)（`12-25 19:08 +08:00`，`#9850`）允许 Skill 通过 `compile.okf_config` 声明 Wiki 目录分类。
  - *注*：`trae-agent`、`coze-studio`、`coze-loop` 主窗口无新提交；Seed 负责人吴永辉离职报道归入「邻近信号观察池」。

### 阿里 `QwenLM/qwen-code` / Qoder / 千问办公
- **`qwen-code` 托管节点与可观测性重大演进**：
  - [`461bbfdc`](https://github.com/QwenLM/qwen-code/commit/461bbfdc)（`10:29 +08:00`，`#22468`）：本地 Managed Agent 新增 **Personal Worker 模式**——用户无需放弃本地会话，即可在 Web Shell 签发一次性注册令牌配对可信 Gateway、显式授权项目目录并独立启停工作节点。
  - [`f6a028ed`](https://github.com/QwenLM/qwen-code/commit/f6a028ed)（`10:30 +08:00`，`#21874`）：不改 Java 服务端/OpenAPI/数据库，将托管本地模式的逐请求可观测性统一收拢到 **OpenTelemetry spans**。
  - [`422bf5f8`](https://github.com/QwenLM/qwen-code/commit/422bf5f8)（`10:45 +08:00`，`#22532`）：**回滚 Swarm 运行时与实验开关（`#22469`）**，明确标注暂停 Swarm 方向以便重新评估。
  - [`bun-aot-preview-v0.31.1`](https://github.com/QwenLM/qwen-code/releases/tag/bun-aot-preview-v0.31.1)（`00:06 +08:00`）：覆盖三平台（Linux arm64 默认 16-worker `serve`、macOS arm64 签章公证）并内置 `qwen update`/守护进程自更新。
- **[Qoder IDE `1.46.0`（`2026-12-25`）](https://changelog.qoder.com/zh/ide)**：远端断连后自动拦截审阅与 AI 写入防误改，修复 Windows `.code-workspace` 会话从手机端续聊时的误报。
- **[易方达基金入驻千问办公（`2026-12-25` 报道）](https://static.weeklyonstock.com/26/1225/wbf143716.html)**：披露易方达于 12 月 14 日首批上线千问办公桌面端（提供「指数画像」与「指数投资陪伴官」），并同步勾勒国内金融机构在 AaaS 多平台上的分发格局——WorkBuddy/豆包工作承接技能任务，千问 App/办公提供智能体与常驻投研入口。

---

## 开源 Harness 边界检查与 AaaS vs MaaS/PaaS 说明

- **判定边界**：服务商托管或管理 Agent 执行生命周期、异步任务、沙箱隔离、远程接入、编排、可观测性与企业控制面的归 **AaaS**；纯模型推理 API 与权重/搜索工具 API 归 **MaaS / 邻近信号**；通用流式/存储底座归 **PaaS**；仅运行于本地或用户自托管机器的 CLI/IDE/Harness 归**开源专题页**。
- **逐项核查**：
  - **`earendil-works/pi` [`v1.12.0`](https://github.com/earendil-works/pi/releases/tag/v1.12.0)**（`02:51 +08:00`）：修复 `semver` ReDoS（`GHSA-rfgr-cjwv-66j6`）与 bash 超时计时；同期主干高频提交的 `pi-roam` 在其 README 中明确定位为「运行在你自己机器上的个人服务器（`a server on your machine with a worker per session`）」，**无厂商托管证据，归开源专题页**。
  - **`MoonshotAI/kimi-code` [`desktop@1.9.0-canary.20261225211823-be117e0`](https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.9.0-canary.20261225211823-be117e0)**（`05:49 +08:00`）：主干 `#7217`（`9cc07605`）加入私有 Node.js 插件后端、动态模型提供方与统一 UI 扩展运行时，但仍无厂商托管执行证据，详见开源专题页。
  - **`anomalyco/opencode` [`e8252515`](https://github.com/anomalyco/opencode/commit/e8252515)**（`07:05 +08:00`）：修复 `ai-rs` WebSocket 连接池挂起与 fallback 竞态，无厂商托管证据，详见开源专题页。
  - `ollama/ollama`、`cline/cline`、`deepseek-ai/deepseek-harness`、`RooCodeInc/Roo-Code`、`continuedev/continue`、`Aider-AI/aider` 本轮均无新发版（`ollama` 仅测试与 `ollama ps` 修复提交）。

---

## 日期未确认

- 本轮未新增日期无法确认的独立 AaaS 产品发布条目（DeepSeek Search API 文档横幅无发布日期，已附 TechNode `12/26` 报道归入「邻近信号观察池」）。

---

## 未证实传闻

- **Grok Bot 后台任务重试循环耗尽周额度 & X 连接器无法发带图帖（各 1 名用户报告 / 未获官方证实）**：据 [The Daily Bot（`2026-12-25`）](https://buttondown.com/nyfe/archive/the-daily-bot-dec-25-leave-grok-bots-full-computer/) 汇总，1 名论坛用户报告后台任务陷入数小时静默重试（称消耗周额度 68%），另有 1 名用户报告 X 连接器不支持发布带图帖；截至发稿均无官方人员回应，**不得视为已确认故障**。（同文另记录员工确认的希伯来语 Windows 全屏退出快捷键 `Esc`/双击 `Alt` 与桌面端 `1.15.1` 分发源状态。）
- **亚马逊与 OpenAI、Meta 谈判第三方购物 Agent 接入（媒体转引谈判传闻 / 未达成协议）**：[AI Weekly（`2026-12-26`）](https://aiweekly.co/alerts/amazon-weighs-openai-meta-agent-tie-ins-wary-of-meta-terms) 与 [Emergent（`2026-12-25`）](https://emergent.sh/news/amazon-reportedly-weighs-access-openai-meta-agents) 转引《金融时报》称，亚马逊正讨论让 OpenAI 与 Meta 的购物 Agent 访问其电商平台，但在数据共享与交易抽成上对 Meta Muse 保持警惕（参考模板为仅推荐导流、结账留在亚马逊的 Instinct 合作），目前**尚无签署协议或官方条款**。
- **Grok 4.8 发布时间表与潜在 Grok Bot 灰度（1 组转引源 / 未获 xAI 官方确认，MaaS 邻近）**：[Emergent（`2026-12-26`）](https://emergent.sh/news/grok-4-8-release-timeline-musk) 综合马斯克 X 帖文与媒体转引称 Grok 4.8 测试版将于圣诞后上线并提及既往 Grok Bot 小范围推送设想，但 SpaceXSI/xAI 官方未发任何公告、基准或定价，不作为已确认 AaaS 变动。

---

## 邻近信号观察池

- **MaaS 反哺 AaaS —— 腾讯混元 `Hy4.1 flash` 引入 WorkBuddy Harness 做 RL 训练**：据 [财新网（`12/25`）](https://companies.caixin.com/2026-12-25/102519013.html) 与 [OrcaRouter（`12/24`）](https://www.orcarouter.ai/blog/tencent-hy4-1-flash-open-weights)，腾讯 `12/21` 先在 WorkBuddy 白名单内测、`12/24` 公开 220B（12B 激活）权重，将 **WorkBuddy Harness 纳入强化学习循环**提升 PPT/Word/表格与 Computer Use（厂商自报 OSWorld 2.1 `74.9%`，TokenHub 尚未挂出正式模型 ID 价目行）。
- **组织架构信号（腾讯 / 字节）**：[TechNode（`12/26`）](https://technode.com/2026/12/26/tencent-restructures-pioneering-ai-research-lab-youtu-to-bring-research-closer-to-products/) 报道腾讯重组优图实验室并入 CSIG 等业务线；[联合早报（`12/25`）](https://www.zaobao.com.sg/news/china/story20261225-10204999) 援引澎湃/一财称字节 Seed 基础研究负责人吴永辉因个人家庭原因将离职（月初 CEO 梁汝波已兼任 Seed Model 负责人），字节尚未公开回应。
- **工具 API 信号 —— DeepSeek Search API 上线图像搜索**：[TechNode（`12/26`）](https://technode.com/2026/12/26/deepseek-opens-image-search-api-to-developers-at-the-same-price-as-text-search/) 与 [DeepSeek API Docs 首页横幅](https://api-docs.deepseek.com/) 确认新增文搜图/图搜图/框选搜图，单次返回最多 50 条图文结果且与文本搜索同价（无官方独立公告日期）。
- **研究与基准信号**：
  - **[RSIBench（`arXiv:2612.41450`，`12/24` 提交）](https://arxiv.org/abs/2612.41450)**：冻结模型权重，让 7 款前沿模型在 5 轮递归中自行编辑 Pi harness 的 18 个模块，全部在留出集获正收益（`+0.55` 至 `+8.33 pp`，Claude Opus 5 最高），同时揭示跨领域迁移不对称与训练过拟合风险。
  - **[Agent Handoffs 研究（`arXiv:2612.40097v1`，`12/25`）](https://arxiv.org/html/2612.40097v1)**：深圳大学预印本在 360 任务 1,440 次自然语言交接中测得 `29.0%` 决策翻转（即使全主题可召回仍翻转 `32.7%`）；结构化 JGHP 协议将受限任务联合准确率提高 `+18.8 pp`（`55.2%→74.0%`），但在已放行任务中可能因警告暗示降低通过率，提示多智能体交接并非中性容器。
  - **[BenchLM（`12/25`）](https://benchlm.ai/blog/posts/ai-agents-for-business)**：重算 Zapier AutomationBench 1.5.3 数据指出最强模型后台（HR/财务/运营）`pass^5` 达 `81.5%`、前台（销售/营销/客服）仅 `51.4%`，且同为 `45%` 完成率下不同模型单任务成本跨越 `$0.77–$5.27`（近 7 倍）。

---

## 观察池（24–72 小时及漏检补录）

- **Factory 收购浏览器 Agent 公司 Composite（`2026-12-23`，昨日漏检补录）**：[Factory News](https://factory.com/news) 与 [MLQ.ai（`12/24`）](https://mlq.ai/news/factory-buys-browser-agent-startup-composite-to-take-droids-beyond-code/) 确认收购此前获 NFDG 领投 560 万美元种子轮的 Composite，将 Droid 从代码库推进至无 API 的企业应用与整机操作（未披露交易金额与上线时间）。
- **xAI / SpaceXSI Agent SDK `0.8.6` / `0.8.7`（`2026-12-22`，前日漏检纠偏补录）**：[官方文档](https://docs.grok.com/build/agents-window/agent-sdk/changelog) 显示 `0.8.6` 与 `0.8.7` 已于 `12/22` 发布（修正昨日仍标停留在 `0.8.3`）：新增 Grok Build 托管 Stop 按钮与个人级 MCP Connect 卡片、拒绝第三方 MCP 在 `cursor.com`/`grok.com`/`x.ai` 域发起登录、修复 Slack 文件令牌泄露与 OAuth 回调 XSS、支持云 Agent 追问动态跟随部署模型与 fallback，以及修复 `deployment update` 与 playground 链接跳转。
- **Google ADK + Remote MCP 数据中心供应链平台（`2026-12-22` 发文 / `12/25` 登 Hacker News 首页热议）**：[Google Developers Blog](https://developers.googleblog.com/how-google-builds-a-data-center-supply-chain-ai-platform-with-adk-and-mcp/) 披露用 ADK + Gemini 4 Hydrogen + 双层 IAM + Remote MCP 将版本化语义契约同时服务于运营对话助手与 IDE 编码 Agent，并用 `sqlglot` AST 校验与并行 Map-Reduce 合同审计落地。
- **MCP / A2A 网关多租户安全全量补录**：
  - **Google Agent Mesh `CVE-2026-158230`（`12/23` 公开 CVE，CVSS 4.0 `7.6` High）**：官方 [`GHSA-g2j8-hmvc-5r3x`](https://github.com/google/agentmesh/security/advisories/GHSA-g2j8-hmvc-5r3x) 与 [Crystal Method（`12/26`）](https://crystal-method.com/ja/news/agent-mesh-cve-2026-158230/) 确认 `POST /sts/token` 在存储读取 egress 策略失败时 fail-open 跳过校验，影响 `v0.1.0-rc.9` 至 `<v0.3.0`，须升级 `v0.3.0+`（暂未列入 CISA KEV）。
  - **IBM ContextForge MCP Gateway 11 项 CVE 全量清单（`12/23 UTC` = `12/24 04:19–05:18 +08:00` 公开）**：[debono（`12/24`）](https://debono.co.jp/media/ibm-contextforge-mcp-gateway-dec-cves/) 汇总补齐昨日仅列 3 项的缺口——共 11 项（10 项 High，最高 `CVE-2026-127068` CVSS `8.5`），涵盖跨团队/租户 A2A 操控、SSO 账户接管、未签角色/期限的 HMAC 身份头与 TLS 证书文件流用，均在 `v1.1.3+`（最新 `v1.1.4`）修复。
- **百度搭子发布「小搭」与搭子×秒哒联合版（`2026-12-23` 大会核实纠偏）**：[上观新闻（`12/24`）](https://www.jfdaily.com/news/detail?id=1235617) 与 [TechNode（`12/25`）](https://technode.com/2026/12/25/baidu-unveils-proactive-ai-assistant-as-its-enterprise-agent-platform-reaches-7000-companies/) 核实发布时间为 **12 月 23 日（周三）上海大会**（纠正部分外媒误标 `12/25`），披露服务 `7,000+` 企业、千帆外部模型调用量一年增 **30×**、云沙箱用量增超 **130×**，并计划 2027 年培训超 `10,000` 名 FDE。
- **ChatGPT & Codex CLI `0.180.0`（`2026-12-23`）**：[官方更新日志](https://learn.chatgpt.com/docs/changelog) 汇总长时 MCP 任务进度展示、Cloud 线程断连恢复防重发、Linux 沙箱 symlink/bind-mount 修复及默认启用自动审批。详见 OpenAI 专题页。

---

## 趋势观察

1. **“云端控制面 + 本地工作节点”成为企业级 AaaS 的务实主流**：`qwen-code` 合入 Personal Worker 模式、`Devin Desktop 3.18.13` 打磨 Remote SSH Windows Local 会话、`ChatCut 1.12.0` 将 Claude Code 默认连接切回本地 stdio MCP，与 `deer-flow` OIDC 组共享并重——企业客户既要统一身份/编排/可观测性（OTel），又希望将代码、大媒体资产与执行留在自有节点。
2. **Agent 评估与构建正转向“Harness 层自演进 + 交接协议结构化”**：腾讯 `Hy4.1 flash` 将 WorkBuddy Harness 写入 RL 训练、`RSIBench` 证明固定权重自改 Harness 即可带来最高 `+8.33 pp` 提升，而深圳大学交接研究与 BenchLM（7 倍单任务成本差）则提醒：多智能体系统的真正瓶颈正在从单模型能力转向 **交接语义失真、失败重试账单与后台/前台可校验性差异**。
3. **MCP / A2A 控制面漏洞进入“批量清债期”**：从 IBM ContextForge 单日 11 项 CVE 到 Google Agent Mesh fail-open `CVE-2026-158230`，共享网关正在成为多租户权限逃逸的集中爆发区，fail-closed、短期绑定令牌与默认拒绝跨队调用正成为企业采购硬门槛。

---

## 来源链接

1. https://github.com/vercel/eve/releases/tag/eve%401.28.0
2. https://github.com/vercel/eve/releases/tag/%40eve/self-improvement%400.9.1
3. https://github.com/vercel/eve/releases/tag/%40eve/video%400.1.4
4. https://github.com/vercel/eve/commit/c98f2df6
5. https://github.com/vercel/sandbox/commit/d3e48c9a
6. https://github.com/e2b-dev/runtime/commit/c7e09750
7. https://github.com/e2b-dev/runtime/commit/97765509
8. https://github.com/e2b-dev/runtime/commit/55a74e45
9. https://github.com/opensandbox-group/OpenSandbox/commit/9099b7e6
10. https://github.com/opensandbox-group/OpenSandbox/commit/5b50bea5
11. https://github.com/modal-labs/modal-client/commit/fba3975a
12. https://github.com/modal-labs/modal-client/commit/bbf6e240
13. https://github.com/modal-labs/modal-client/commit/17da3ee5
14. https://github.com/perplexityai/SPACE/commit/50677724
15. https://github.com/langchain-ai/deepagents/commit/fef7771d
16. https://github.com/langchain-ai/deepagents/commit/a37699ea
17. https://github.com/pydantic/pydantic-ai/commit/30596c69
18. https://docs.devin.ai/desktop/changelog
19. https://docs.devin.ai/cli/changelog/stable
20. https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261225T064627Z-v1.1.1
21. https://chatcut.io/zh/docs/changelog/2026-12-25-agent-plugin-1-12-0-web-viewer-zoom-memory-default-fixes
22. https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.22
23. https://github.com/openai/openai-agents-python/commit/a5c9c903
24. https://github.com/openai/openai-agents-python/commit/28adceaf
25. https://github.com/openai/openai-agents-js/commit/db033d90
26. https://github.com/openai/openai-agents-js/commit/0839d429
27. https://github.com/bytedance/deer-flow/commit/951f8630
28. https://github.com/bytedance/deer-flow/commit/40c0d6a4
29. https://github.com/bytedance/deer-flow/commit/449c46f9
30. https://github.com/bytedance/deer-flow/commit/93c3d29c
31. https://github.com/volcengine/OpenViking/commit/4b4cbd7a
32. https://github.com/volcengine/OpenViking/commit/f14cc08e
33. https://github.com/volcengine/OpenViking/commit/69fc7fe4
34. https://github.com/volcengine/OpenViking/commit/adbda7e9
35. https://github.com/volcengine/OpenViking/commit/2c492899
36. https://github.com/QwenLM/qwen-code/commit/461bbfdc
37. https://github.com/QwenLM/qwen-code/commit/f6a028ed
38. https://github.com/QwenLM/qwen-code/commit/422bf5f8
39. https://github.com/QwenLM/qwen-code/releases/tag/bun-aot-preview-v0.31.1
40. https://changelog.qoder.com/zh/ide
41. https://static.weeklyonstock.com/26/1225/wbf143716.html
42. https://github.com/earendil-works/pi/releases/tag/v1.12.0
43. https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.9.0-canary.20261225211823-be117e0
44. https://github.com/anomalyco/opencode/commit/e8252515
45. https://buttondown.com/nyfe/archive/the-daily-bot-dec-25-leave-grok-bots-full-computer/
46. https://aiweekly.co/alerts/amazon-weighs-openai-meta-agent-tie-ins-wary-of-meta-terms
47. https://emergent.sh/news/amazon-reportedly-weighs-access-openai-meta-agents
48. https://emergent.sh/news/grok-4-8-release-timeline-musk
49. https://companies.caixin.com/2026-12-25/102519013.html
50. https://www.orcarouter.ai/blog/tencent-hy4-1-flash-open-weights
51. https://technode.com/2026/12/26/tencent-restructures-pioneering-ai-research-lab-youtu-to-bring-research-closer-to-products/
52. https://www.zaobao.com.sg/news/china/story20261225-10204999
53. https://technode.com/2026/12/26/deepseek-opens-image-search-api-to-developers-at-the-same-price-as-text-search/
54. https://api-docs.deepseek.com/
55. https://arxiv.org/abs/2612.41450
56. https://arxiv.org/html/2612.40097v1
57. https://benchlm.ai/blog/posts/ai-agents-for-business
58. https://factory.com/news
59. https://mlq.ai/news/factory-buys-browser-agent-startup-composite-to-take-droids-beyond-code/
60. https://developers.googleblog.com/how-google-builds-a-data-center-supply-chain-ai-platform-with-adk-and-mcp/
61. https://github.com/google/agentmesh/security/advisories/GHSA-g2j8-hmvc-5r3x
62. https://crystal-method.com/ja/news/agent-mesh-cve-2026-158230/
63. https://debono.co.jp/media/ibm-contextforge-mcp-gateway-dec-cves/
64. https://docs.grok.com/build/agents-window/agent-sdk/changelog
65. https://www.jfdaily.com/news/detail?id=1235617
66. https://technode.com/2026/12/25/baidu-unveils-proactive-ai-assistant-as-its-enterprise-agent-platform-reaches-7000-companies/
67. https://learn.chatgpt.com/docs/changelog

---

## 采集状态

- **主窗口**：`2026-12-25T11:00:00+08:00` 至 `2026-12-26T11:00:00+08:00`（`Asia/Shanghai`）；**观察池窗口**：`2026-12-23T11:00+08:00` 至 `2026-12-25T11:00+08:00`（含前日漏检 `12/22` 纠偏补录）
- **已检查来源**：
  - Cognition Devin Release Notes (docs.devin.ai/release-notes/overview) — 必查，最新仍为 12/22，无新增
  - Cognition Devin Desktop Changelog (docs.devin.ai/desktop/changelog) — 必查，捕获 12/25 v3.18.13
  - Cognition Devin CLI Stable Changelog (docs.devin.ai/cli/changelog/stable) — 必查，捕获 12/25 v3000.18.13
  - Cognition Blog (cognition.ai/blog) — 必查，最新仍为 12/16，无新增
  - xAI / SpaceXSI Grok Bot Changelog (grok.com/product/bot/changelog) — 必查，最新仍为 12/20，无新增
  - xAI / SpaceXSI Grok Build Changelog (grok.com/product/build/changelog) — 必查，最新仍为 12/20（Desktop 12/16），无新增
  - xAI / SpaceXSI Agent SDK Changelog (docs.grok.com/build/agents-window/agent-sdk/changelog) — 必查，核出 12/22 0.8.6/0.8.7（补录纠正昨日停在 0.8.3）
  - SpaceXSI News (spacexsi.com/news) — 必查，最新仍为 9/21 Grok 4.7（公司 10/22），无新增
  - Google Antigravity Docs Changelog (antigravity.google/docs/changelog/) — 最新仍为 12/24 v2.43.1，无新增
  - Google Developers Blog & ADK (google/adk-python, google/adk-js, developers.googleblog.com) — 补录 12/22 ADK+MCP 供应链案例
  - Cloudflare Developers Changelog & GitHub (cloudflare/agents, cloudflare/sandbox-sdk) — 最新仍为 12/23 gRPC on Workers，无新增
  - AWS Security Bulletins (aws.amazon.com/security/security-bulletins/) — 最新仍为 12/22 2026-238-AWS / 12/21 2026-237-AWS，无新增
  - Anthropic Platform Release Notes, Claude Changelog & GitHub (claude-code, claude-agent-sdk-python/ts) — 均无 12/25–12/26 新发布（仅 chore mods 提交）
  - OpenAI News, ChatGPT & Codex Changelog & GitHub (openai/codex, openai-agents-python/js) — 捕获 alpha.22、SDK 提交与 12/23 0.180.0
  - LangChain Blog & GitHub (langchain-ai/langgraph, langchain-ai/deepagents) — Blog 最新仍为 12/23；捕获 deepagents Talon 11 条新提交
  - Vercel GitHub (vercel/eve, vercel/sandbox) — 捕获 eve@1.28.0、@eve/self-improvement@0.9.1、@eve/video@0.1.4 与 sandbox #590
  - E2B, OpenSandbox, Modal, Perplexity SPACE, OpenHands, CrewAI, Daytona, Mastra, Pydantic AI, Inngest, Temporal, Trigger.dev, GitHub gh-aw, Microsoft agent-framework, NousResearch/hermes-agent
  - ByteDance / Volcengine GitHub (volcengine/OpenViking, bytedance/deer-flow, bytedance/trae-agent, coze-dev/coze-studio, coze-dev/coze-loop) & 吴永辉动向（联合早报/财新）
  - Alibaba Qwen GitHub (QwenLM/qwen-code), Qoder Changelog (changelog.qoder.com/zh/ide) & 易方达×千问办公（证券市场周刊）
  - Baidu 搭子/小搭核实（上观新闻/TechNode 交叉核实 12/23 大会日期）& Tencent 混元 Hy4.1 flash/优图重组（财新/OrcaRouter/TechNode）
  - DeepSeek Search API（TechNode/api-docs.deepseek.com）& ChatCut 1.12.0 & Factory News (factory.com/news) & 安全公告 (google/agentmesh, IBM/mcp-context-forge)
  - 海外二次检索 (Replit, Cursor, Factory, Sourcegraph/Amp, Lindy, Microsoft Copilot Studio, Perplexity Computer, Amazon × OpenAI/Meta FT 转引, The Daily Bot)
  - 学术与研究信号 (arXiv 2612.41450 RSIBench, arXiv 2612.40097v1 Handoffs, BenchLM AutomationBench)
  - 开源 Harness 边界检查 (earendil-works/pi v1.12.0 & pi-roam, MoonshotAI/kimi-code, anomalyco/opencode, ollama/ollama, cline/cline, deepseek-ai/deepseek-harness, RooCodeInc/Roo-Code, continuedev/continue, Aider-AI/aider)
- **失败 / 局限来源**：
  - docs.devin.ai/cli/changelog/next（google:browse 返回无法访问）
  - arxiv.org/abs/2612.40097（google:browse 无法打开摘要页，已改用 arxiv.org/html/2612.40097v1 完成核验）
  - ft.com 付费墙报道（未直读 FT 原文，Amazon 谈判仅据 AI Weekly 与 Emergent 转引并标注为未达成协议）
  - 非 GitHub 外站与 opengraph.githubassets.com（VM shell 无外网 DNS 解析；正文通过 google:browse 核验，配图 URL 提取自 VM 直连 HTTP 200 的 github.com Release HTML og:image 元标签）
  - docs.devin.ai/desktop/changelog、docs.devin.ai/cli/changelog/stable、grok.com/product/bot/changelog、docs.grok.com/build/agents-window/agent-sdk/changelog（google:browse 长页尾部截断，已核验顶部最新版本条目）
  - cursor.com/changelog、replit.com/blog、Microsoft Copilot Studio 官方更新页（通过定向检索核查，窗口内无 12/25–12/26 新发确认公告）
  - api-docs.deepseek.com（文档首页横幅确认图搜上线，但未标注具体上线时间戳）
- **初始候选数量**：`138`
- **保留来源数量**：`67`（含主窗口 AaaS/运行时/中国/海外/跨专题、开源边界检查、未证实传闻/谈判、邻近信号与观察池/漏检补录）
- **二次补搜**：`true`（针对 Devin Desktop/CLI 圣诞更新、Grok Agent SDK 0.8.6/0.8.7 漏检纠偏、Factory 收购 Composite、百度搭子大会原始日期核实、Google Agent Mesh 与 IBM ContextForge 11 项 CVE、Amazon 谈判及 DeepSeek/腾讯 Hy4.1 flash 交叉验证完成多轮补搜）

今日扫描完成，共 67 条动态，重点：Vercel eve@1.28.0 正式发版、阿里 qwen-code 落地 Personal Worker 模式并回滚 Swarm 运行时、字节 deer-flow 上线 OIDC 组共享与 OpenViking 推进账号级治理、Cognition Devin 发布 3.18.13/3000.18.13 圣诞补丁、观察池补录 Factory 收购 Composite 与 xAI Agent SDK 0.8.6/0.8.7 及 IBM/Google MCP-A2A 安全全量、ChatCut 1.12.0 将 Claude Code 默认 MCP 切回本地。

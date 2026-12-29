---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-29T00:00:00+08:00"
updatedAt: "2026-12-29T11:06:32+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "QwenLM/qwen-code v0.34.0 Release"
featuredUrl: "https://github.com/QwenLM/qwen-code/releases/tag/v0.34.0"
featuredSummary: "落地外部 Worker 丢失替换、user_shell_outcome_unknown、OSS 离线备份、独立 Managed Git 与单槽 standby。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-29 09:00 +08:00"
featuredTags: ["AaaS","Alibaba","Qwen","Release"]
featuredImage: "https://opengraph.githubassets.com/a6c7477ab7a5842eff9a299deba26d5bb31a770d4b72097b17ebb0e330cc1adc/QwenLM/qwen-code/releases/tag/v0.34.0"
featuredImageAlt: "QwenLM/qwen-code v0.34.0 GitHub Release 社交预览图"
featuredImageCaption: "图片来源：GitHub Release（QwenLM/qwen-code v0.34.0，2026-12-29）"
tags:
  - "观察池"
  - "邻近信号"
  - "未证实传闻"
  - "AaaS"
  - "Agent"
  - "Agent Vault"
  - "AgentCore"
  - "Alibaba"
  - "Audit"
  - "Automation"
  - "AWS"
  - "Baidu"
  - "Benchmark"
  - "Billing"
  - "ByteDance"
  - "CAS"
  - "China"
  - "Cloud Agent"
  - "Codex"
  - "Codex Cloud"
  - "ColdStart"
  - "Copilot Studio"
  - "Cua"
  - "DeepSeek"
  - "Dify"
  - "Enterprise"
  - "Evals"
  - "FinOps"
  - "GovCloud"
  - "Grok"
  - "HarnessRouter"
  - "HITL"
  - "Infisical"
  - "Infra"
  - "iOS"
  - "Isolation"
  - "LobeHub"
  - "Managed Agent"
  - "MCP"
  - "Microsoft"
  - "Mistral"
  - "Modal"
  - "MultiModel"
  - "Observability"
  - "OpenAI"
  - "OpenSandbox"
  - "Outage"
  - "Performance"
  - "Perplexity"
  - "Pricing"
  - "Qwen"
  - "Regulation"
  - "Release"
  - "Reliability"
  - "Sandbox"
  - "Schedule"
  - "Scheduler"
  - "SDK"
  - "Security"
  - "Skills"
  - "SPACE"
  - "Tencent"
  - "UK"
  - "VendorBlog"
  - "Vercel"
  - "VM"
  - "Volcengine"
  - "xAI"
  - "YC"
---

## 今日重点（近 24 小时）

采集窗口：`2026-12-28 11:00` – `2026-12-29 11:00 +08:00`（观察池 24–72h 仅收昨日未覆盖新发现）。**必查项**：**Cognition Devin** 官方更新日志与 `CognitionAI` GitHub 均 **无新增**；**xAI / Grok** 官方发布通道 **无新增**，但官方论坛新出现 Grok Bot 云电脑不可达（员工已恢复）与 Grok Build `/goal` 暂停后继续执行失控扣费讨论。

1. **OpenAI Codex Cloud 上线 iPhone/iPad 应用浏览器实时预览**（详见 OpenAI 专题页）：免 Xcode 实时交互预览 SwiftUI 子集原型，签名与真机安装仍需 Mac + Xcode。
2. **AWS 发布 BMA 预览架构详文与 WEX AgentCore 生产案例**：[AWS ML Blog](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/) 纠偏口径——BMA 并非 12-28 首发（9-29 DevDay 限量预览、12-01 re:Invent 扩面），本次详述托管 Codex harness、IAM/SigV4 与出站 `codex exec-server`；同日联合 WEX 披露生产 **AgentCore MCP Gateway** 90 天处理约 **1,420 万次 MCP 请求 / 99.4 万次工具调用**、零系统错误。
3. **阿里云 `QwenLM/qwen-code` 发布 `v0.34.0`**：密集落地外部 Worker 丢失替换、`user_shell_outcome_unknown` 不确定状态语义、OSS 离线备份、独立 Managed Git 引擎与单跳 `bootstrap-and-prompt` 冷启动优化。
4. **Mistral Vibe 云端沙箱入侵后续披露**：确认波及 **Vibe Code 与 Vibe Work**，且 GitHub 组织审计日志 Git 事件仅保留 7 天，11-03/04 记录在通知前已过期。
5. **AWS Quick GovCloud（US-West）上线后台协作 Agent** 与 **微软 Copilot Cowork 多模型清单**（5 款 Claude、零 MAI 模型）。

## 远程 / 云端 Agent 执行与沙箱运行时

| 平台 / 项目 | 核心动态 | 日期/状态 | AaaS 意义 | 来源链接 |
| --- | --- | --- | --- | --- |
| OpenAI Codex Cloud | 新增 iPhone/iPad 应用浏览器实时预览（详见 OpenAI 专题页） | `2026-12-29 04:16 +08:00` | 云端编码延伸至移动原型实时验证（[9to5Mac](https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/)、[IT之家](https://www.ithome.com/1/048/818.htm)）。 | https://community.openai.com/t/build-and-preview-iphone-apps-from-your-iphone/1450446 |
| AWS BMA | 托管 OpenAI Codex harness 预览架构详文（详见 OpenAI 专题页） | `2026-12-28` | 三重 IAM 隔离、零入站端口出站连接、4 区域零附加费（[MLQ.ai](https://mlq.ai/news/aws-launches-bedrock-managed-agents-for-openai-in-4-regions/)、[TNW](https://thenextweb.com/news/aws-bedrock-managed-agents-openai-codex-preview)）。 | https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/ |
| OpenSandbox | `virtio-blk` JuiceFS 共享卷基准（`#4170`）、OSEP-0040 凭证加密（`#3773`）等 | `2026-12-28 16:07–19:59 +08:00` | 补齐块存储延迟/强刷权衡（详见 Agent 工程实践专题）、[控制台历史 `#4053`](https://github.com/opensandbox-group/OpenSandbox/pull/4053)、[`memfd` 隔离 `#4294`](https://github.com/opensandbox-group/OpenSandbox/pull/4294) 与 [OSSFS 防穿越 `#4271`](https://github.com/opensandbox-group/OpenSandbox/pull/4271)。 | https://github.com/opensandbox-group/OpenSandbox/pull/4170 |
| Perplexity SPACE | Landlock ABI 3 隔离（`#3911`）、Firecracker 准入（`#3933`）与端口出口白名单（`#3929`） | `2026-12-29 02:49–07:31 +08:00` | 内核级约束子进程树与 file worker（详见 Agent 工程实践专题），[按端口 `egress.allow` `#3929`](https://github.com/perplexityai/SPACE/pull/3929) 与 [`#3933`](https://github.com/perplexityai/SPACE/pull/3933) 缩小攻击面。 | https://github.com/perplexityai/SPACE/pull/3911 |
| HarnessRouter (YC S23) | `RealtimeHarness v0.4.24`（孤儿流截断）与 `harnessrouter v0.47.7`（代理安全修复） | `2026-12-28 13:14` / `12-29 09:04 +08:00` | 无读者流 2 分钟截断保留用量回执；[`v0.47.7`](https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.47.7) 强制 Dassi 浏览器仅走任务代理。 | https://github.com/HarnessRouter/RealtimeHarness/releases/tag/v0.4.24 |
| Cua (YC P25) | `cua-spacesd-v0.27.6` 修复端口泄漏、origin 缺口并加固 microVM init | `2026-12-29 09:39 +08:00` | 24h 内 29 个 release 全面加固远程桌面与沙箱守护进程（详见 YC 专题页）。 | https://github.com/trycua/cua/releases/tag/cua-spacesd-v0.27.6 |
| Modal | `modal-client` 准备客户 VM RDMA（`#101341`） | `2026-12-29 00:20 +08:00` | 为高带宽多节点 VM 算力做服务端铺垫。 | https://github.com/modal-labs/modal-client/commit/83b5205 |
| Vercel Eve | `#8336` Sentry 式 Top-10 自我改进分诊与调查记忆（详见开源专题页） | `2026-12-29 02:26 +08:00` | 提升长程托管 Agent 可观测性与回归闭环。 | https://github.com/vercel/eve/pull/8336 |

## 海外厂商

- **AWS WEX 生产案例**：[`AgentCore MCP Gateway`](https://aws.amazon.com/blogs/machine-learning/how-wex-built-a-shared-identity-aware-mcp-gateway-for-people-and-agents-with-amazon-bedrock-agentcore/)（`2026-12-28`）服务近 6,500 员工与内部 Agent，90 天 1,420 万次 MCP 请求零系统错误（Okta OIDC + Cedar + 每用户令牌库）。
- **AWS Quick GovCloud（US-West）**：[`Flows 与升级后台协作 Agent`](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-quick-flows-govcloud-west/)（`2026-12-28`），数据驻留美国政府云并支持 M365 GCC High。
- **Mistral Vibe**：[BleepingComputer](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/) 证实波及 Vibe Code 与 Vibe Work；[The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html) 提示 GitHub Git 审计日志 7 天到期已丢失。
- **Microsoft**：[IT之家 / Windows Latest](https://m.ithome.com/html/1048844.htm) 梳理 Copilot Cowork 含 5 款 Claude、零 MAI 模型；[WindowsForum](https://windowsforum.com/news/copilot-studio-gcc-service-principal-ownership-targets-january-2027-but-user-connections-may-remain.458918/) 追踪 Copilot Studio GCC 目标 `2027-01` 支持服务主体所有权。
- **Infisical (YC W23)**：[`v0.167.32`](https://github.com/Infisical/infisical/releases/tag/v0.167.32)（`12-28 22:12 +08:00`）随版上线 Agent Vault Home 页与机器身份启停。
- **LobeHub**：[`#26036`](https://github.com/lobehub/lobehub/pull/26036)（`12-29 09:26 +08:00`）统一上报 `lobehub_agent_*` 指标对比 Go 引擎与原引擎，并支持调用用户设备本地模型。
- **OpenAI SDK（交叉引用）**：[`openai-agents-python#7007`](https://github.com/openai/openai-agents-python/pull/7007) 与 [`openai-agents-js#3148`](https://github.com/openai/openai-agents-js/pull/3148) 同步合入原生 Skills & Plugins（详见 OpenAI 专题页）。
- **xAI / Grok 论坛运行态（员工回复）**：[`#181509`](https://forum.cursor.com/t/grok-bot-cloud-computer-unreachable-and-couldnt-load-computer-update-status-ticket-t-o40365/181509)（Grok Bot 云电脑不可达，员工已恢复）；[`#181488`](https://forum.cursor.com/t/goal-continues-execution-after-pause-background-task-reactivation-missing-termination-controls-and-excessive-token-consumption/181488)（员工确认 3.36.4 暂缺暂停/结束与硬上限，正排查 `/goal` 暂停后继续执行）。
- **沙箱对比博客**：[Minitap](https://www.minitap.ai/magazine/sandboxes-for-ai-agent-evals) 对比 E2B、Vercel Sandbox、Daytona 与 Minitap 的快照/并发/出口隔离（注意厂商利益相关）。

## 中国厂商（重点：字节跳动）

- **字节跳动 / 火山引擎（重点）**：
  - **`bytedance/deer-flow`**：[`#9834`](https://github.com/bytedance/deer-flow/pull/9834)（托管协调 Worker 在 `resume` 进入图前失败时恢复待审 HITL）、[`#9932`](https://github.com/bytedance/deer-flow/pull/9932)（跨多 Gateway Worker 尊重通知重试退避）、[`#9404`](https://github.com/bytedance/deer-flow/pull/9404)（复用单锁快照消除 AIO 沙箱重复下载）。
  - **`volcengine/OpenViking`**：[`#10083`](https://github.com/volcengine/OpenViking/pull/10083)（SuperAgent 每日定时任务按目标分钟第 `0` 秒排程，防继承创建/补跑秒数）。
- **阿里云 / `QwenLM/qwen-code`（大版）**：发布 [`v0.34.0`](https://github.com/QwenLM/qwen-code/releases/tag/v0.34.0)（外部 Worker 丢失替换、`user_shell_outcome_unknown`、OSS 离线备份、独立 Managed Git 与单槽 standby）、[`v0.33.1`](https://github.com/QwenLM/qwen-code/releases/tag/v0.33.1) 与 [`bun-aot-preview-v0.32.0`](https://github.com/QwenLM/qwen-code/releases/tag/bun-aot-preview-v0.32.0)；后续冷启动系列合入 [`#22931`](https://github.com/QwenLM/qwen-code/pull/22931)、[`#22627`](https://github.com/QwenLM/qwen-code/pull/22627)、[`#22628`](https://github.com/QwenLM/qwen-code/pull/22628) 与 [`#22964`](https://github.com/QwenLM/qwen-code/pull/22964)（CAS 指针派生扩展元数据）。
- **Dify**：[`#49822`](https://github.com/langgenius/dify/pull/49822)（`12-29 10:52 +08:00`）支持共享子网 K8s 下 HMAC-SHA256 校验网关 `X-Request-ID`。
- **国家安全生态**：[国家计算机病毒协同分析平台上线智能体技能包](https://www.ithome.com/1/048/850.htm)（`12-29 09:30 +08:00`），支持对话内样本上传与多引擎并行检测。

<figure class="source-image">
  <a href="https://github.com/QwenLM/qwen-code/releases/tag/v0.34.0"><img src="https://opengraph.githubassets.com/a6c7477ab7a5842eff9a299deba26d5bb31a770d4b72097b17ebb0e330cc1adc/QwenLM/qwen-code/releases/tag/v0.34.0" alt="QwenLM/qwen-code v0.34.0 GitHub Release 社交预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/QwenLM/qwen-code/releases/tag/v0.34.0">图片来源：GitHub Release（QwenLM/qwen-code v0.34.0，2026-12-29）</a></figcaption>
</figure>

## AaaS vs MaaS / PaaS 边界说明

- 本页聚焦**托管执行、会话持久化、调度、隔离、凭证与控制面**；Cline/Pi/DSH/OpenCode/Aider/Continue/Roo Code 本窗口均无新增托管控制面（归开源专题页）。
- 字节跳动已归档桌面开源仓 `UI-TARS-desktop` 的 `CVE-2026-81735`、独立平台收缩综述与英国 FCA 警告均属安全/监管/战略邻近信号，置于下方观察池。

## 日期未确认

- BleepingComputer `10:45 AM` 未标明时区缩写（仅记 `2026-12-28`）；微软 Copilot Cowork 文档页受限，清单经多源交叉核实。

## 未证实传闻

- **DeepSeek Harness（DSH）“本地模型仍外传敏感对话”争议（来源数：1）**：[Zeniteq](https://www.zeniteq.com/news/deepseek-harness-faces-unverified-data-sharing-claims-m4zd4j) 引述单一开发者 X 帖；文档证实默认启用面向 `deepseek.com` 的会话日志插件，但“选本地/其他模型仍外传敏感内容”尚无独立验证与官方回应，严禁作为确认事实。

## 邻近信号观察池（监管 / 战略 / 24–72h 新发现）

- **监管信号**：[英国 FCA 警告消费者勿向 ChatGPT Dots / Meta Muse 等 AI Agent 交出银行密码](https://www.globalbankingandfinance.com/uk-watchdog-tells-consumers-share-bank-details-ai-agents/)（`2026-12-29`，汇丰等已禁用 Agent 访问账户）。
- **国内平台收缩梳理**：[TMC Insight](https://insight.tmcnet.com/insight/chinas-tech-giants-scale-back-standalone-ai-agent-apps-9a1f85)（`12-28`）汇总腾讯/百度/阿里/字节退场独立平台并入工作流（含字节 Coze 中国版更名 TRAE Lite，SSO/SDK 配置截止 `2027-01-07`）。
- **开源 MCP 安全警示（非托管 AaaS）**：[Pluto Security](https://pluto.security/blog/cvss-10-in-bytedance/)（`12-28`）披露字节已归档 `UI-TARS-desktop` 的 `mcp-http-server` 存在在野利用 `CVE-2026-81735`（CVSS 10.0）与未修复 DNS rebinding。
- **24–72h 新发现**：[Grok Build Remote Control 标题缺失 `#181475`](https://forum.cursor.com/t/remote-control-lists-local-agents-window-chats-as-untitled-because-daemon-session-titles-are-never-written/181475)（`12-28 08:29 +08:00`，员工已复现确认）。

## 趋势观察

1. **云厂商全面接管模型无关 Harness 控制面**：AWS 同日以 BMA 与 WEX AgentCore MCP Gateway 确立“会话与身份驻留云端 + 工具出站执行”企业范式。
2. **沙箱与 MCP 隔离向深水区推进**：凭证保险库静态加密（OSEP-0040）、Landlock ABI 3 进程树隔离与按端口级出口白名单成为标配。
3. **长程异步执行迈向确定性终止与结果显式化**：`user_shell_outcome_unknown`、孤儿流 2 分钟截断回执与 `/goal` 缺硬上限的扣费争议共同指向硬预算与可审计取消。

## 来源链接

- [AWS BMA Preview Architecture Blog](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/)
- [MLQ.ai: AWS BMA 4 regions](https://mlq.ai/news/aws-launches-bedrock-managed-agents-for-openai-in-4-regions/)
- [TNW: AWS BMA timeline](https://thenextweb.com/news/aws-bedrock-managed-agents-openai-codex-preview)
- [AWS WEX AgentCore MCP Gateway](https://aws.amazon.com/blogs/machine-learning/how-wex-built-a-shared-identity-aware-mcp-gateway-for-people-and-agents-with-amazon-bedrock-agentcore/)
- [AWS Quick GovCloud US-West](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-quick-flows-govcloud-west/)
- [OpenAI 论坛 #1450446](https://community.openai.com/t/build-and-preview-iphone-apps-from-your-iphone/1450446)
- [9to5Mac: Codex Cloud iPhone previews](https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/)
- [IT之家：Codex Cloud 预览](https://www.ithome.com/1/048/818.htm)
- [BleepingComputer: Mistral Vibe](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/)
- [The Hacker News: Mistral Vibe](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)
- [Qwen Code v0.34.0](https://github.com/QwenLM/qwen-code/releases/tag/v0.34.0)
- [Qwen Code v0.33.1](https://github.com/QwenLM/qwen-code/releases/tag/v0.33.1)
- [Qwen Code bun-aot-preview-v0.32.0](https://github.com/QwenLM/qwen-code/releases/tag/bun-aot-preview-v0.32.0)
- [qwen-code PR #22931](https://github.com/QwenLM/qwen-code/pull/22931)
- [qwen-code PR #22627](https://github.com/QwenLM/qwen-code/pull/22627)
- [qwen-code PR #22628](https://github.com/QwenLM/qwen-code/pull/22628)
- [qwen-code PR #22964](https://github.com/QwenLM/qwen-code/pull/22964)
- [OpenSandbox PR #3773](https://github.com/opensandbox-group/OpenSandbox/pull/3773)
- [OpenSandbox PR #4053](https://github.com/opensandbox-group/OpenSandbox/pull/4053)
- [OpenSandbox PR #4170](https://github.com/opensandbox-group/OpenSandbox/pull/4170)
- [OpenSandbox PR #4294](https://github.com/opensandbox-group/OpenSandbox/pull/4294)
- [OpenSandbox PR #4271](https://github.com/opensandbox-group/OpenSandbox/pull/4271)
- [perplexityai/SPACE PR #3911](https://github.com/perplexityai/SPACE/pull/3911)
- [perplexityai/SPACE PR #3933](https://github.com/perplexityai/SPACE/pull/3933)
- [perplexityai/SPACE PR #3929](https://github.com/perplexityai/SPACE/pull/3929)
- [HarnessRouter/harnessrouter v0.47.7](https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.47.7)
- [HarnessRouter/RealtimeHarness v0.4.24](https://github.com/HarnessRouter/RealtimeHarness/releases/tag/v0.4.24)
- [trycua/cua cua-spacesd-v0.27.6](https://github.com/trycua/cua/releases/tag/cua-spacesd-v0.27.6)
- [Infisical v0.167.32](https://github.com/Infisical/infisical/releases/tag/v0.167.32)
- [vercel/eve PR #8336](https://github.com/vercel/eve/pull/8336)
- [modal-client commit 83b5205](https://github.com/modal-labs/modal-client/commit/83b5205)
- [openai-agents-python PR #7007](https://github.com/openai/openai-agents-python/pull/7007)
- [openai-agents-js PR #3148](https://github.com/openai/openai-agents-js/pull/3148)
- [bytedance/deer-flow PR #9834](https://github.com/bytedance/deer-flow/pull/9834)
- [bytedance/deer-flow PR #9932](https://github.com/bytedance/deer-flow/pull/9932)
- [bytedance/deer-flow PR #9404](https://github.com/bytedance/deer-flow/pull/9404)
- [volcengine/OpenViking PR #10083](https://github.com/volcengine/OpenViking/pull/10083)
- [langgenius/dify PR #49822](https://github.com/langgenius/dify/pull/49822)
- [lobehub/lobehub PR #26036](https://github.com/lobehub/lobehub/pull/26036)
- [Grok 论坛 #181509](https://forum.cursor.com/t/grok-bot-cloud-computer-unreachable-and-couldnt-load-computer-update-status-ticket-t-o40365/181509)
- [Grok 论坛 #181488](https://forum.cursor.com/t/goal-continues-execution-after-pause-background-task-reactivation-missing-termination-controls-and-excessive-token-consumption/181488)
- [Grok 论坛 #181475](https://forum.cursor.com/t/remote-control-lists-local-agents-window-chats-as-untitled-because-daemon-session-titles-are-never-written/181475)
- [IT之家：Copilot Cowork 清单](https://m.ithome.com/html/1048844.htm)
- [WindowsForum: Copilot Studio GCC](https://windowsforum.com/news/copilot-studio-gcc-service-principal-ownership-targets-january-2027-but-user-connections-may-remain.458918/)
- [IT之家：国家病毒协同分析平台智能体技能包](https://www.ithome.com/1/048/850.htm)
- [GBAF / Reuters: UK FCA warning](https://www.globalbankingandfinance.com/uk-watchdog-tells-consumers-share-bank-details-ai-agents/)
- [TMC Insight: China standalone agent pullback](https://insight.tmcnet.com/insight/chinas-tech-giants-scale-back-standalone-ai-agent-apps-9a1f85)
- [Pluto Security: UI-TARS CVE-2026-81735](https://pluto.security/blog/cvss-10-in-bytedance/)
- [Zeniteq: DSH unverified claim](https://www.zeniteq.com/news/deepseek-harness-faces-unverified-data-sharing-claims-m4zd4j)
- [Minitap: Sandboxes for AI agent evals](https://www.minitap.ai/magazine/sandboxes-for-ai-agent-evals)

## 采集状态

- **已检查来源**：**Cognition Devin（必查）**（官方更新日志/博客/`CognitionAI` GitHub 均无新增）；**xAI/Grok（必查）**（官方发布通道无新增，论坛新增 #181509/#181488/#181475）；AWS、OpenAI、Anthropic、Google、Microsoft、Mistral、OpenSandbox、SPACE、Vercel、Modal、HarnessRouter、Cua、Infisical、LobeHub、ByteDance/火山引擎、阿里 Qwen Code、Dify、国家安全生态及 7 款本地 Harness AaaS 边界核查。
- **失败来源及原因**：`docs.aws.amazon.com`、`learn.microsoft.com` 与 `reuters.com`/`pymnts.com` browse 受限；`awslabs` 两仓库 404；`x.com` 直连受限；Shell 未校验 `opengraph.githubassets.com`。
- **候选与保留**：初筛候选 **79** 条，去重后保留 **50** 条来源。
- **二次补搜**：已执行（`secondPass: true`），核实 BMA 预览时间线、WEX 一手博客及 DeepSeek Harness 官方文档与未证实传闻边界。

今日扫描完成，共 50 条动态，重点：OpenAI Codex Cloud 上线 iPhone/iPad 应用实时预览、AWS 详解托管 Codex harness 的 BMA 架构并披露 WEX AgentCore 90 天 1,420 万次 MCP 生产案例、Qwen Code v0.34.0 密集落地托管扩展与恢复门禁、Mistral Vibe 入侵确认波及 Vibe Code/Work 且面临 GitHub 7 天日志盲区、英国 FCA 警示勿向 AI Agent 交出银行密码。

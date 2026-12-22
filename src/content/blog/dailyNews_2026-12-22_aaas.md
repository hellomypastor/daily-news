---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-22T00:00:00+08:00"
updatedAt: "2026-12-22T11:05:42+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "OpenHands/OpenHands v1.58.0 Release"
featuredUrl: "https://github.com/OpenHands/OpenHands/releases/tag/v1.58.0"
featuredSummary: "新增服务账号会话的 All Hands Mode 跟进能力（#20196）、工厂表格与时序指标卡片（#20920、#20911），并修复首页选模型误改组织默认 LLM 配置的问题（#20907）。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-22T07:19:18+08:00"
featuredTags: ["OpenHands","Cloud Agent","企业治理","海外厂商"]
featuredImage: "https://opengraph.githubassets.com/93cdb7cccb5fe879aff68e32ce9332d4254f99e74e7cf233be14e9c5a35ade7e/OpenHands/OpenHands/releases/tag/v1.58.0"
featuredImageAlt: "OpenHands/OpenHands v1.58.0 官方发布页面预览图"
featuredImageCaption: "图片来源：GitHub Releases（OpenHands/OpenHands v1.58.0，2026-12-22）。新增服务账号 All Hands Mode 与工厂指标卡片；同日 OpenHands 宣布同意被 micro1 以逾 1 亿美元收购。"
tags:
  - "阿里"
  - "安全隔离"
  - "安全接入"
  - "安全治理"
  - "边界检查"
  - "边缘执行"
  - "并发控制"
  - "并购"
  - "持久执行"
  - "存储编排"
  - "定价"
  - "多智能体协同"
  - "服务账号"
  - "海外厂商"
  - "核查"
  - "后台子智能体"
  - "火山引擎"
  - "较旧背景"
  - "可观测性"
  - "快照"
  - "邻近信号"
  - "媒体跟进"
  - "密钥管理"
  - "模型层"
  - "企业管控"
  - "企业接入"
  - "企业治理"
  - "启动性能"
  - "融资"
  - "沙箱检查点"
  - "沙箱运行时"
  - "商业化"
  - "上下文管理"
  - "未证实传闻"
  - "行业报道"
  - "异步编排"
  - "异步网关"
  - "远程协作"
  - "中国厂商"
  - "字节跳动"
  - "自动化编排"
  - "A2A"
  - "AaaS"
  - "ADK"
  - "Agent"
  - "Agent SDK"
  - "Agentic Workflows"
  - "Agents"
  - "Agents SDK"
  - "AI IDE"
  - "Anthropic"
  - "Antigravity"
  - "AWS Bedrock"
  - "Claude Code"
  - "Claude Duet"
  - "Cloud Agent"
  - "Cloudflare"
  - "Codex"
  - "DeepSeek"
  - "DeerFlow"
  - "Devin"
  - "E2B"
  - "Earendil"
  - "Embedded Agent"
  - "eve"
  - "GitHub"
  - "Google"
  - "Grok Build"
  - "Inngest"
  - "Jules"
  - "Kimi Code"
  - "MaaS"
  - "Managed Agent"
  - "Managed Agents"
  - "MCP"
  - "Meta"
  - "micro1"
  - "Muse Network"
  - "OpenAI"
  - "OpenCode"
  - "OpenHands"
  - "OpenSandbox"
  - "OpenViking"
  - "PaaS"
  - "Perplexity"
  - "Pi"
  - "Pi Roam"
  - "Qwen"
  - "Radius"
  - "Remote Agents"
  - "SPACE"
  - "Vercel"
---

## 今日概览

本报告统计主窗口为 **2026-12-21T11:00:00+08:00 至 2026-12-22T11:00:00+08:00**（`Asia/Shanghai`），辅以 24–72 小时观察窗口与开源 Harness 边界核查。本轮窗口迎来 AaaS 赛道高度密集的并购、融资、多智能体互联与安全事件：

- **并购与数据闭环**：AI 训练数据公司 **micro1** 宣布达成协议以逾 1 亿美元收购 **OpenHands**，将生产级 Agent 控制平面与其评估/改进层 **Cortex** 融合，并推出“数据换免费 Token/额度”模式；同日 OpenHands 发布 `v1.58.0` 与 `automation 2.2.0`。
- **Harness 迈向托管协作**：**Pi** 开发商 **Earendil** 完成 2,500 万美元种子轮融资，发布开源协作 Agent OS **Pi Roam** 公测版，并以可选云服务 **Radius**（公测期免费提供 **Radius Roaming**）承接远程接入、推理与预算管控。
- **跨用户多智能体协同**：**Meta** 推出 **Muse Network** 与可共享 Spaces，在独立沙箱与端到端加密 VM 通道之上打通可信用户个人 Agent 之间的后台协作。
- **移动端远程控制**：**Google Antigravity** 上线原生 Android 与 iOS/iPadOS 应用，统一管控云端隔离 **Remote Agents** 与加密配对桌面端/CLI，但暂排除 EEA、英国、瑞士与 Gemini Enterprise 账号。
- **AI IDE 安全警钟**：**Pluto Security** 披露 VS Code 受限模式零点击 RCE 漏洞（`CVE-2026-70094`）在分支 IDE 中的修复分化：**Cognition Devin Desktop** 已修复，**Google Antigravity IDE** 修复中，**Anysphere Grok Build** 仍在等待回应。
- **中国与字节跳动进展**：字节跳动火山引擎发布 **OpenViking v0.5.10**（统一多后端元数据存储、离线迁移与异步全量备份恢复），并推进 **DeerFlow** 异步 SSE 网关与上下文裁剪修复；阿里 **Qwen** 持续加固 `managed-agent` schema 兼容性与指标持久化解耦。

> 必查厂商核查摘要：**Cognition Devin** 官方更新日志（`docs.devin.ai/release-notes/overview` 最新 2026-12-18、`desktop/changelog` 最新 2026-12-20 `v3.17.27`、`desktop/changelog-next` 最新 2026-12-15）与 **xAI / Grok** 官方更新日志（`grok.com/product/bot/changelog` 最新 2026-12-20、`docs.grok.com/build/agents-window/agent-sdk/changelog` 最新 2026-12-18、`spacexsi.com/news` 无 12 月新公告）在主窗口内均**无新增**产品发布，故不重复收录昨日旧条目；本页仅收录 12 月 21 日 Pluto Security 新披露的安全状态对比（涉及 Devin Desktop 与 Grok Build）。

---

## 今日重点

| 主题 | 核心进展 | AaaS 意义 | 主要来源 |
|---|---|---|---|
| **micro1 收购 OpenHands（逾 1 亿美元）** | micro1 同意收购 OpenHands（28 人团队加入），整合成 Agent 部署+评估+自改进闭环，并开放“共享运行数据换免费额度/Token” | 头部开源 Agent 平台与数据/RL 飞轮合流，企业级自托管控制平面与数据主权成为核心卖点 | [micro1 官方公告](https://www.micro1.ai/blog/micro1-acquires-openhands)、[OpenHands 官方博文](https://www.openhands.dev/blog/openhands-joins-micro1)、[SiliconANGLE](https://siliconangle.com/2026/12/21/micro1-acquires-ai-agent-startup-openhands-for-100m/) |
| **Earendil 融资 2,500 万美元并推 Pi Roam + Radius Roaming** | USV/Accel/Balderton 领投种子轮，开源多人协作 Agent 平台 Pi Roam 公测，搭配 Radius 提供远程连接与推理预算控制 | 典型开源 Harness（Pi）向托管远程接入与商业化控制面延伸，但当前 Alpha 尚缺沙箱隔离 | [Earendil 融资公告](https://earendil.com/posts/announcing-roam-and-seed/)、[Pi Roam 详解](https://earendil.com/posts/pi-roam/)、[TechCrunch](https://techcrunch.com/2026/12/21/earendil-releases-pi-roam-an-open-source-agentic-operating-system/)、[SiliconANGLE](https://siliconangle.com/2026/12/21/agent-harness-developer-earendil-raises-25m-in-seed-funding/) |
| **Meta 发布 Muse Network 与共享 Spaces** | 允许个人 Muse 在双端授权、端到端加密通道与独立沙箱审核下与其他用户的 Muse 后台协同，并将接入 WhatsApp | 将托管 Agent 从“单用户执行”推进到“跨用户 Agent-to-Agent 协同网络”，同时强化提示注入隔离 | [Meta Newsroom](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/)、[SiliconANGLE](https://siliconangle.com/2026/12/21/metas-muse-agents-can-now-talk-to-other-muse-agents-and-collaborate-on-shared-goals/) |
| **Google Antigravity 上线原生 Android / iOS 应用** | 移动端统一调度隔离云端 Remote Agents 与配对桌面端/CLI，支持审批与代码 diff 预览，暂排除 EEA/UK/CH 及 Enterprise | 远程异步编程 Agent 的“随身审批控制台”标配化，加速移动端与云端长任务绑定 | [Antigravity 官方博客](https://antigravity.google/blog/antigravity-mobile/)、[9to5Google](https://9to5google.com/2026/12/21/google-antigravity-android-iphone/)、[MACCUS](https://maccus.fr/en/google-antigravity-android-ios/) |
| **AI IDE 零点击 RCE（CVE-2026-70094）分化** | 上游 VS Code 修复逾一月后，Devin Desktop 已于 12 月 8 日修复，Antigravity IDE 修复中，Grok Build 3.34.14 仍待回应 | 凸显桌面 Fork 型 IDE 的安全补丁滞后风险，进一步强化隔离云端沙箱执行的企业理由 | [Pluto Security](https://pluto.security/blog/ai-ides-zero-click-rce/)、[MACCUS](https://maccus.fr/en/cursor-antigravity-folder-rce/) |
| **OpenHands `v1.58.0` 与 `automation 2.2.0`** | 服务账号自动化任务支持 All Hands Mode 跟进，新增 git-sync 旧密钥轮换与工厂指标卡片 | 持续夯实企业级无人值守自动化、服务账号治理与可观测性面板 | [OpenHands v1.58.0](https://github.com/OpenHands/OpenHands/releases/tag/v1.58.0)、[automation 2.2.0](https://github.com/OpenHands/automation/releases/tag/2.2.0) |

<figure class="source-image">
  <a href="https://github.com/OpenHands/OpenHands/releases/tag/v1.58.0"><img src="https://opengraph.githubassets.com/93cdb7cccb5fe879aff68e32ce9332d4254f99e74e7cf233be14e9c5a35ade7e/OpenHands/OpenHands/releases/tag/v1.58.0" alt="OpenHands/OpenHands v1.58.0 官方发布页面预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/OpenHands/OpenHands/releases/tag/v1.58.0">图片来源：GitHub Releases（OpenHands/OpenHands v1.58.0，2026-12-22）。新增服务账号 All Hands Mode 与工厂指标卡片；同日 OpenHands 宣布同意被 micro1 以逾 1 亿美元收购。</a></figcaption>
</figure>

---

## 远程 / 云端 Agent 执行与沙箱运行时

- **OpenSandbox（阿里云开源体系关联）持续打磨启动性能、安全接入与存储**：
  - PR `#4033` 将 `execd` 资源快照预热移出 `/internal/init`，缩短沙箱初始化关键路径（`2026-12-22T10:20:25+08:00`）：https://github.com/opensandbox-group/OpenSandbox/commit/c9f550c9ac19ae7d828ca8b0453e02cbe2e04869
  - PR `#4019` 为 `sandbox create` CLI 新增 `--secure-access` 参数（`2026-12-21T20:25:04+08:00`）：https://github.com/opensandbox-group/OpenSandbox/commit/020362e517dfb2f6ba4d1e2499a70f4783435b6d
  - PR `#4007` 为 `fast-sandbox` Helm Chart 新增 `volumestore` 配置（`2026-12-21T17:58:17+08:00`）：https://github.com/opensandbox-group/OpenSandbox/commit/24115dc06958711d4d2939d6e21a14473e4bcd1c
- **E2B Runtime 强化快照并发安全、日志回退与密钥审计**：
  - 修复同名模板构建启动时误丢弃正在保存的快照（`2026-12-22T04:22:03+08:00`）：https://github.com/e2b-dev/runtime/commit/abcafafb8a5480d1459b7afb191a878fc443547d
  - 未配置日志采集器时，orchestrator 将沙箱日志写入服务日志（`2026-12-22T03:22:17+08:00`）：https://github.com/e2b-dev/runtime/commit/44dac83de7b2838291d1673773090fbc1b68ddef
  - API 层新增发布 API Key 创建与吊销事件（`2026-12-22T01:22:20+08:00`）：https://github.com/e2b-dev/runtime/commit/d584c917afbabadb719258f8ab31e4407fdd9665
- **Perplexity SPACE 沙箱检查点与并发限流修复**：
  - PR `#3647` 确保 `sbx-mgr` 在首次路由发布前恢复检查点（`2026-12-22T10:37:10+08:00`）：https://github.com/perplexityai/SPACE/commit/0fe0e0bbd41a21fee184dabc773b29e0d3701169
  - PR `#3653` 允许高负载下的 `redis-limiter` 集群连接池突破短 checkout 截止时间扩容（`2026-12-22T09:28:13+08:00`）：https://github.com/perplexityai/SPACE/commit/5baa731d0af326689fa98bfcfcddb02bd3a79062
- **Cloudflare Agents**：PR `#3524` 在 `codemode` 的 `DynamicWorkerExecutor` 中支持 Worker Loader 限制（`2026-12-21T22:52:54+08:00`）：https://github.com/cloudflare/agents/commit/c2b6fb04f7fc6ed0c3394e728f64d249970af54a
- **GitHub Agentic Workflows（`gh-aw`）**：
  - `v1.5.4` 预发布（`2026-12-22T09:26:35+08:00`）迎来破坏性重构：队列运行时迁至 JS，编译后的队列作业不再挂载 `gh-aw` 二进制并移除多个 `work-queue` CLI 子命令；同时新增 `blocked_by` 依赖链、自适应路由 9 项判定观察值及 MCP 网关透传 `OTEL_RESOURCE_ATTRIBUTES`：https://github.com/github/gh-aw/releases/tag/v1.5.4
  - 12 月 21 日官方博文复盘每小时自动修复 CI 的 `avenger` 工作流（Copilot 引擎、上限 50 轮），如实记录了 PR 回退为 Issue `#90930`、三次运行均触发 `github.com:443` 防火墙拦截及审计工具 session checkpoint 报错等现实摩擦：https://github.github.com/gh-aw/blog/2026-12-21-agent-of-the-day/
- **Vercel `eve`**：
  - `eve@1.23.0`（`2026-12-22T08:12:29+08:00`）支持按通道/调用方自定义 MCP 指令与工具白名单、`replaceSession()` 无重挂载切换持久化会话，并通过有界持久定时器在等待子 Agent 或持久工作流工具期间刷新 Slack 线程状态：https://github.com/vercel/eve/releases/tag/eve%401.23.0
  - `eve@1.22.0`（`2026-12-22T03:30:25+08:00`）增加跨框架自定义 `fetch` 选项及 transcript block reducer 导出：https://github.com/vercel/eve/releases/tag/eve%401.22.0

---

## 海外厂商动态

### micro1 × OpenHands：并购与“数据换算力”闭环
- 12 月 21 日，micro1 宣布达成收购 **OpenHands** 的协议，交易价值**逾 1 亿美元**（含留任方案）。[micro1 官方博客](https://www.micro1.ai/blog/micro1-acquires-openhands)披露 OpenHands 拥有逾 95,000 GitHub Stars 与 6,000 万次以上下载；[OpenHands CEO Robert Brennan 公告](https://www.openhands.dev/blog/openhands-joins-micro1)确认 28 名成员将作为 Open Source Agents 团队加入 micro1。[SiliconANGLE 报道](https://siliconangle.com/2026/12/21/micro1-acquires-ai-agent-startup-openhands-for-100m/)补充 OpenHands 此前累计融资约 2,340 万美元，micro1 此前融资据报估值达 40 亿美元，整合后 Graham Neubig 将出任 micro1 研究副总裁。
- **商业化与 AaaS 含义**：OpenHands 企业版提供主权控制平面（云端或客户自有基础设施），叠加 micro1 Cortex 评估与改进层形成“部署—评估—回流改进”闭环；同时 SaaS/开源用户可选择自愿共享 Agent 轨迹数据换取免费额度/Token（不共享也可继续自带 LLM 使用开源版）。
- 同日，[OpenHands/OpenHands v1.58.0](https://github.com/OpenHands/OpenHands/releases/tag/v1.58.0) 与 [OpenHands/automation 2.2.0](https://github.com/OpenHands/automation/releases/tag/2.2.0) 落地服务账号 All Hands Mode 跟进、git-sync 密钥轮换与工厂指标卡片。

### Earendil（Pi / Pi Roam / Radius）：开源 Harness 跨入托管服务
- 12 月 21 日，[Earendil 宣布](https://earendil.com/posts/announcing-roam-and-seed/)完成 **2,500 万美元种子轮融资**（USV、Accel、Balderton 领投），并公测开源多人协作 Agent OS **Pi Roam**。[Pi Roam 官方技术说明](https://earendil.com/posts/pi-roam/)指出其基于 Pi Durable 与 Chord、以 Web 协议优先，**数据留在用户可控设备**；但明确标注当前 Alpha **尚未内置沙箱隔离**（Agent 对宿主机拥有完整访问权限），也不含备份与定时任务。
- [TechCrunch 报道](https://techcrunch.com/2026/12/21/earendil-releases-pi-roam-an-open-source-agentic-operating-system/)引用 CEO Colin Daymond Hanna 称 Pi Durable 周下载量达 240 万次。[SiliconANGLE](https://siliconangle.com/2026/12/21/agent-harness-developer-earendil-raises-25m-in-seed-funding/)强调其商业化载体 **Radius**（公测期免费提供 **Radius Roaming** 远程接入，后续规划存储与算力）提供预算上限、用量监控与提示词精简能力。
- 较旧背景（定价参照，不计入当日新品）：[Radius 12 月 10 日公告](https://earendil.com/posts/radius/)显示正式会员月费 15–195 美元（每消费 5 美元赠 1 美元），PAYG 每 1,000 美元赠 100 美元，含托管推理、MCP 服务、路由规则与产物托管。

### Meta：Muse Network 与跨用户多智能体协同
- [Meta Newsroom 12 月 21 日公告](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/)发布 **Muse Network** 与可共享 **Spaces**：个人 Muse 可在后台与伴侣、家人、朋友及同事的 Muse 协作比对日历、协调行程、跟进项目，用户可逐连接设置共享规则并在连接页实时查看对话，后续将接入 WhatsApp。
- [SiliconANGLE 补充报道](https://siliconangle.com/2026/12/21/metas-muse-agents-can-now-talk-to-other-muse-agents-and-collaborate-on-shared-goals/)指出，为防提示注入，每段跨 Agent 对话都在独立沙箱中运行，负责读取对方消息的 Agent 仅能提出回复草案，须经独立审核 Agent 核对共享规则后才可发出，且仅限向 Facebook 好友或 Instagram 互关用户发起邀请。

### Google Antigravity & ADK
- [Google Antigravity 官方博客](https://antigravity.google/blog/antigravity-mobile/) 12 月 21 日推出原生 Android 与 iOS/iPadOS 应用，将云端隔离 **Remote Agents**（无需开机，支持 GitHub 与 Google Cloud 插件）与加密配对桌面端/CLI 的 **Remote Control** 收敛到单一移动端仪表盘，支持锁屏推送（仅阻塞或完成时触发）、代码 diff 审阅与终端命令审批；**暂不支持 EEA、英国、瑞士及 Gemini Enterprise 账号**。
- [9to5Google](https://9to5google.com/2026/12/21/google-antigravity-android-iphone/) 确认其取代原网页端 `antigravity.google.com/remote`（注：其文末表述 Workspace 暂先支持 Android、iOS 即将上线，与官方博客“on Android and iOS”口径略有出入）。[MACCUS 核查](https://maccus.fr/en/google-antigravity-android-ios/)补充移动端暂不支持文件树、终端、Git 界面与实时语音，且 Play 商店说明 EEA/UK/CH 限制属临时性，同时重申 Jules 将于 12 月 31 日关闭。
- 生态组件方面，[`google/adk-python`](https://github.com/google/adk-python/commit/60566084d3e4a5c0986db6168740709e6cdb8c9f) 修复为 `AgentRegistry` 凭据请求 `cloud-platform` OAuth scope。

### Anthropic（详见 Claude 专题页）
- [Claude Platform Release Notes（12 月 21 日）](https://platform.claude.com/docs/en/release-notes/overview)：发布 Opus 5.6 与 Sonnet 5.6，同步落地 Amazon Bedrock、Claude Platform on AWS、Google Cloud Agent Platform（Anthropic/Google 托管）及 Microsoft Foundry；Google Cloud 推出 Opus 5.6 fast mode；新增 `schema_enforcement_failed` 停止原因及 Enterprise Admin API 读取 Claude Academy 进度。*AaaS 含义*：多云托管平台同步上线与严格结构化输出错误处理直接降低企业生产 Agent 的跨云迁移与解析故障风险。详见 Claude 专题页。
- [Claude Changelog（12 月 21 日）](https://claude.com/changelog)：主动式托管 Agent **Claude Duet** 现支持在 Pro/Max/Ultra（及组织允许的 Team）方案自选模型与 effort 强度，并上线 Claude 3D Builds 测试版。*AaaS 含义*：托管 Agent 开始将“成本—智能档位”控制下放给终端用户与组织管理员。详见 Claude 专题页。
- [`anthropics/claude-agent-sdk-typescript v0.3.354`](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.354)（`2026-12-22T03:34:37+08:00`）：修复刚唤醒后台子 Agent 时 `query()` 提前退出丢失结果，以及定时唤醒挂起时后台子 Agent/工作流在 10 分钟被误杀的问题；[`claude-agent-sdk-python v0.2.201`](https://github.com/anthropics/claude-agent-sdk-python/releases/tag/v0.2.201)（`2026-12-22T04:19:31+08:00`）同步发版（未附详细变更日志）；[`claude-code v2.1.354`](https://github.com/anthropics/claude-code/releases/tag/v2.1.354)（`2026-12-22T03:35:06+08:00`）默认切换至 Opus/Sonnet 5.6 并为企业保留管理员审批开关。详见 Claude 专题页。

### OpenAI（详见 OpenAI 专题页）
- [`openai/openai-agents-python v0.29.0`](https://github.com/openai/openai-agents-python/releases/tag/v0.29.0)（`2026-12-22T05:11:58+08:00`）：新增可选 **A2A Agent executor**（`#6670`）、非流式 Runner 任务协作式取消（`#6778`），并在 A2A 侧加强畸形 Agent Card 与超长 continuation 防护。*AaaS 含义*：标准化 A2A 执行器与协作取消直接补齐跨平台多智能体编排与长任务中止语义。详见 OpenAI 专题页。

### 安全与必查厂商（Cognition Devin / xAI Grok）核查
- **Pluto Security 披露 CVE-2026-70094 在 AI IDE 分支中的滞后**（[原文](https://pluto.security/blog/ai-ides-zero-click-rce/)、[MACCUS 跟进](https://maccus.fr/en/cursor-antigravity-folder-rce/)）：上游 VS Code 1.145.3 已于 11 月 10 日修复受限模式 JavaScript Debugger 零点击 RCE，且研究者已发现武器化 PoC。截至 12 月 21 日：**Cognition Devin Desktop** 已于 12 月 8 日在 `3.17.16` 发布修复；**Google Antigravity IDE** `2.8.0` 仍受影响（官方已接受并修复中）；**Anysphere Grok Build** `3.34.14` 于 12 月 14 日经 HackerOne 上报后尚待回复；Posit Positron 仍受影响；Amazon Kiro `1.7.25` 包含修复组件但尚未经 Pluto 复测确认。
- **必查厂商核查（无新增产品更新）**：
  - **Cognition Devin**：已查 `docs.devin.ai/release-notes/overview`（最新停留在 2026-12-18）、`docs.devin.ai/desktop/changelog`（最新 2026-12-20 `v3.17.27`）、`docs.devin.ai/desktop/changelog-next`（最新 2026-12-15）与 `devin.ai/blog` 检索——主窗口内**无新增**云端/托管功能公告。
  - **xAI / Grok**：已查 `grok.com/product/bot/changelog`（最新停留在 2026-12-20）、`docs.grok.com/build/agents-window/agent-sdk/changelog`（最新 2026-12-18 `0.8.3`）与 `spacexsi.com/news`（最新产品公告 2026-09-21）——主窗口内**无新增**托管 Agent/Grok Bot/Grok Build 更新。

---

## 中国厂商动态（重点关注字节跳动）

### 字节跳动 / 火山引擎（重点）
- **`volcengine/OpenViking v0.5.10` 发布**（`2026-12-21T11:11:48+08:00`，同步发布 `python-sdk@0.1.25` 与 `cli@0.5.7`）：新增统一 `storage.meta_store` 入口，支持 `file`、`sqlite`、`http`、`mysql`、`postgres` 统一装配 Account、Task/Work、Watch、Compile 四类持久化存储；提供保留 API Key 与 OAuth 授权的 `File → SQLite` 离线迁移工具；新增覆盖多账号身份、向量、ACL 与 Live Context 的 ROOT 全量备份与恢复（HTTP 返回 `202` 与 `task_id` 异步下载）。https://github.com/volcengine/OpenViking/releases/tag/v0.5.10
- **OpenViking 数据库并发调优**：PR `#9685`（`2026-12-21T21:25:31+08:00`）保留 PostgreSQL 连接池连接并将默认大小调至 32。https://github.com/volcengine/OpenViking/commit/41a2347c37e92e70fe246529804f9985a298ccb2
- **`bytedance/deer-flow` 异步网关与上下文稳定性修复**：
  - PR `#9565`（`2026-12-22T08:36:45+08:00`）：首读前 SSE 流中断时重新核验 store-only 运行状态。https://github.com/bytedance/deer-flow/commit/02c707933b2713740dccc223509de36372b7b37f
  - PR `#9569`（`2026-12-22T09:36:41+08:00`）：上下文裁剪时保持异常/原始工具调用与结果配对。https://github.com/bytedance/deer-flow/commit/f8fa22e2e23adef1ad27a17b9a006b7f39b56f8f
- 其余字节线（Coze 开源仓库 `coze-dev/coze-studio`、`coze-dev/coze-loop`、Trae、豆包）：本轮主窗口内未检索到新增托管 Agent 产品级公告。

### 阿里 Qwen / 其他中国厂商
- **阿里 `QwenLM/qwen-code` `managed-agent` 持续演进**：
  - PR `#21738`（`2026-12-22T10:57:25+08:00`）：允许旧版本构建在兼容的新 schema 上启动，改善托管集群灰度发布与回滚平滑度。https://github.com/QwenLM/qwen-code/commit/4c9f71cc68b6a031149eca5aa6bd0ea5e69aaa56
  - PR `#21739`（`2026-12-22T10:33:36+08:00`）：支持独立于 OpenTelemetry 开关关闭 Turn/Tool 阶段耗时持久化。https://github.com/QwenLM/qwen-code/commit/256590cbe3317b289458e71a8b48af26eb312aad
- **阿里百炼 / Qoder、腾讯元宝 / WorkBuddy、百度智能体 / Comate、智谱、MiniMax**：本轮公开渠道与已检查仓库内未发现主窗口内可核实的新增 AaaS 产品发布（注：百度文心智能体平台 12 月 31 日停服属此前 12 月 16 日旧闻，本页不作重复列示；Moonshot Kimi Code 补丁见下方边界检查）。

---

## 开源 Harness 边界检查与 AaaS vs MaaS/PaaS 说明

- **AaaS 边界判定原则**：凡由服务商托管/管理 Agent 执行生命周期、异步任务、隔离环境、远程接入、多租户编排、可观测性或企业权限计费的服务纳入主内容；纯模型推理 API 归 **MaaS**，通用持久函数/计算底座归 **PaaS**，仅在本地运行的 CLI/IDE/自托管 Harness 归**开源专题页**。
- **跨界重点（Pi / Earendil）**：开源 Harness `earendil-works/pi` 的 [`v1.11.0`](https://github.com/earendil-works/pi/releases/tag/v1.11.0)（`2026-12-22T06:24:09+08:00`，新增 `classifier`/`image` 模型声明及 Opus/Sonnet 5.6）本身仍属本地/开源框架（详见开源专题页），但同日 Earendil 以 **Pi Roam + Radius Roaming** 提供托管远程访问与推理预算管理，正式跨入 AaaS 边界。
- **其余 Harness 边界核查（主窗口内无新增托管云执行）**：
  - `anomalyco/opencode` [`cli-rs-v0.1.0-preview.7`](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.7)（`2026-12-22T06:27:34+08:00`）：Rust 重写终端客户端 `opencode-native`，属本地客户端。详见开源专题页。
  - `MoonshotAI/kimi-code` [`@moonshot-ai/kimi-code@2.10.2`](https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.10.2)（`2026-12-21T21:53:11+08:00`）与 [`kimi-code-desktop@1.7.2`](https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.7.2)（`2026-12-21T22:10:48+08:00`）：仅修复本地 CLI/桌面端 Anthropic redacted thinking 问题，无托管云执行证据。详见开源专题页。
  - `cline/cline`（最新 `v4.1.30`，2026-12-16）、`deepseek-ai/deepseek-harness`（最新 `dsh-v0.3.0-rc.4`，2026-12-17）、`RooCodeInc/Roo-Code`（最新 `v3.54.0`，2026-05-15）、`continuedev/continue`（最新 `v2.1.0-vscode`，2026-06-19）、`Aider-AI/aider`（最新 `v0.86.0`，2025-08-09）：主窗口内均无新发布。

---

## 日期未确认

本轮无新增“日期未确认”条目。先前收录且未发生实质变化的历史文档（如 Google Antigravity Jules 迁移文档）不作重复列示，详见 `2026-12-21` 专题页。

---

## 未证实传闻

- **DeepSeek 拟首次向网页/App 端普通用户按量计费（信源数：1 组原始爆料 + 媒体转引/核查，官方未证实）**：
  - [IT之家转引晚点 LatePost（2026-12-21）](https://www.ithome.com/1/045/360.htm)称，DeepSeek 计划默认免费，在额度用尽后允许用户自行开启按量付费（费率参考 API 定价：Flash 空闲/高峰输入未命中 1/2 元每百万 Token、输出 4/8 元）。
  - [MACCUS 核查（2026-12-21）](https://maccus.fr/en/deepseek-pay-as-you-go/)指出，截至 12 月 21 日 DeepSeek 定价页仍仅列开发者 API 费率，更新日志停留在 12 月 14 日，官方尚未回应。
  - **边界提示**：即便属实，该举措仍属消费级聊天产品 / MaaS 计费模式创新，不等同于已确认的托管执行 AaaS 产品上线。

---

## 邻近信号观察池

- **基础模型层（MaaS）—— Claude Opus 5.6 与 Sonnet 5.6**（[Anthropic 公告](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)，2026-12-21）：同价升级长程编程、视觉空间与计算机操控能力，12 月 21 日至 1 月 3 日合格付费方案额度提至 2x，作为上游底座支撑 Claude Duet 等托管 Agent。详见 Claude 专题页。
- **托管推理安全层（MaaS）—— OpenAI Daybreak Red: GPT-6.2 Cyber 上线 Amazon Bedrock**（[AWS 公告](https://aws.amazon.com/about-aws/whats-new/2026/12/openai-daybreak-red-cyber-6-2-amazon-bedrock/)，2026-12-21）：面向受邀安全防御客户，提供芯片级零运维访问（ZOA）与 Private Safety Processing（数据留存客户自有 S3/KMS）；虽体现企业级安全托管范式，但本体为模型 API 服务。详见 OpenAI 专题页。
- **持久执行平台（PaaS）—— `inngest/inngest v1.59.0`**（`2026-12-22T03:37:49+08:00`）：托管应用现可在 `inngest.toml` 声明 `secrets = [...]` 与控制台环境密钥映射，属于 Agent 下游编排基础设施信号。https://github.com/inngest/inngest/releases/tag/v1.59.0
- **OpenAI Codex 云端目录兼容**（`2026-12-22T10:25:15+08:00`）：[`openai/codex` PR `#69980`](https://github.com/openai/codex/commit/e1362fcdb613772c25e7404ed044436d3a9e70ff) 允许初始云端目录发现而不使资源密钥失效，配合同日多个 `rust-v0.180.0-alpha.*` 预发布，侧重终端/云目录衔接。详见 OpenAI 专题页。

---

## 趋势研判

1. **“数据闭环”成为 AaaS 并购核心逻辑**：micro1 收购 OpenHands 显示，单纯靠模型 API 或卖席位难以构建护城河；真实生产环境中的 Agent 执行轨迹正反哺 RL 环境与评估体系，“免费额度换数据 vs. 企业数据主权自托管”正形成双轨定价。
2. **从单人云沙箱走向“多人协作 + 跨用户 Agent 网络”**：Earendil 的 Pi Roam 将开源 Harness 拉进浏览器多人协作，Meta Muse Network 则开启跨信任圈的个人 Agent 后台协商。随之而来，独立的“读/审/发”权限隔离、端到端加密与沙箱安全成为刚需。
3. **移动端轻审批 + 桌面端安全债务倒逼云端隔离**：Antigravity 原生移动应用把异步长任务管控推向手机锁屏推送，而 `CVE-2026-70094` 暴露了 VS Code 分支 AI IDE 普遍存在补丁滞后，企业将更有动力将不信任仓库与高危命令迁移到托管远程沙箱中执行。
4. **底层运行时的生产化收敛**：无论字节跳动火山引擎 OpenViking 引入统一 SQL/HTTP 存储与异步全量备份，阿里 Qwen 解耦托管指标持久化与兼容旧构建，还是 OpenSandbox、E2B、Perplexity SPACE 聚焦冷启动、检查点恢复与密钥事件审计，均表明 AaaS 正从“能跑起来”迈入“高可用运维治理”阶段。

---

## 参考来源

1. https://www.micro1.ai/blog/micro1-acquires-openhands
2. https://www.openhands.dev/blog/openhands-joins-micro1
3. https://siliconangle.com/2026/12/21/micro1-acquires-ai-agent-startup-openhands-for-100m/
4. https://github.com/OpenHands/OpenHands/releases/tag/v1.58.0
5. https://github.com/OpenHands/automation/releases/tag/2.2.0
6. https://earendil.com/posts/announcing-roam-and-seed/
7. https://earendil.com/posts/pi-roam/
8. https://techcrunch.com/2026/12/21/earendil-releases-pi-roam-an-open-source-agentic-operating-system/
9. https://siliconangle.com/2026/12/21/agent-harness-developer-earendil-raises-25m-in-seed-funding/
10. https://earendil.com/posts/radius/（较旧背景）
11. https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/
12. https://siliconangle.com/2026/12/21/metas-muse-agents-can-now-talk-to-other-muse-agents-and-collaborate-on-shared-goals/
13. https://antigravity.google/blog/antigravity-mobile/
14. https://9to5google.com/2026/12/21/google-antigravity-android-iphone/
15. https://maccus.fr/en/google-antigravity-android-ios/
16. https://pluto.security/blog/ai-ides-zero-click-rce/
17. https://maccus.fr/en/cursor-antigravity-folder-rce/
18. https://platform.claude.com/docs/en/release-notes/overview
19. https://claude.com/changelog
20. https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.354
21. https://github.com/anthropics/claude-agent-sdk-python/releases/tag/v0.2.201
22. https://github.com/anthropics/claude-code/releases/tag/v2.1.354
23. https://github.com/openai/openai-agents-python/releases/tag/v0.29.0
24. https://github.com/github/gh-aw/releases/tag/v1.5.4
25. https://github.github.com/gh-aw/blog/2026-12-21-agent-of-the-day/
26. https://github.com/vercel/eve/releases/tag/eve%401.23.0
27. https://github.com/vercel/eve/releases/tag/eve%401.22.0
28. https://github.com/opensandbox-group/OpenSandbox/commit/c9f550c9ac19ae7d828ca8b0453e02cbe2e04869
29. https://github.com/opensandbox-group/OpenSandbox/commit/020362e517dfb2f6ba4d1e2499a70f4783435b6d
30. https://github.com/opensandbox-group/OpenSandbox/commit/24115dc06958711d4d2939d6e21a14473e4bcd1c
31. https://github.com/e2b-dev/runtime/commit/abcafafb8a5480d1459b7afb191a878fc443547d
32. https://github.com/e2b-dev/runtime/commit/44dac83de7b2838291d1673773090fbc1b68ddef
33. https://github.com/e2b-dev/runtime/commit/d584c917afbabadb719258f8ab31e4407fdd9665
34. https://github.com/perplexityai/SPACE/commit/0fe0e0bbd41a21fee184dabc773b29e0d3701169
35. https://github.com/perplexityai/SPACE/commit/5baa731d0af326689fa98bfcfcddb02bd3a79062
36. https://github.com/cloudflare/agents/commit/c2b6fb04f7fc6ed0c3394e728f64d249970af54a
37. https://github.com/google/adk-python/commit/60566084d3e4a5c0986db6168740709e6cdb8c9f
38. https://github.com/volcengine/OpenViking/releases/tag/v0.5.10
39. https://github.com/volcengine/OpenViking/commit/41a2347c37e92e70fe246529804f9985a298ccb2
40. https://github.com/bytedance/deer-flow/commit/02c707933b2713740dccc223509de36372b7b37f
41. https://github.com/bytedance/deer-flow/commit/f8fa22e2e23adef1ad27a17b9a006b7f39b56f8f
42. https://github.com/QwenLM/qwen-code/commit/4c9f71cc68b6a031149eca5aa6bd0ea5e69aaa56
43. https://github.com/QwenLM/qwen-code/commit/256590cbe3317b289458e71a8b48af26eb312aad
44. https://www.ithome.com/1/045/360.htm（未证实传闻 / 邻近信号）
45. https://maccus.fr/en/deepseek-pay-as-you-go/（未证实传闻 / 邻近信号）
46. https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6（邻近信号）
47. https://aws.amazon.com/about-aws/whats-new/2026/12/openai-daybreak-red-cyber-6-2-amazon-bedrock/（邻近信号）
48. https://github.com/inngest/inngest/releases/tag/v1.59.0（邻近信号）
49. https://github.com/openai/codex/commit/e1362fcdb613772c25e7404ed044436d3a9e70ff（邻近信号）
50. https://github.com/earendil-works/pi/releases/tag/v1.11.0（边界检查 / 邻近信号）
51. https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.7（边界检查 / 邻近信号）
52. https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.10.2（边界检查 / 邻近信号）
53. https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.7.2（边界检查 / 邻近信号）

---

## 采集状态

- **采集窗口**：`2026-12-21T11:00:00+08:00` 至 `2026-12-22T11:00:00+08:00`（`Asia/Shanghai`）；24–72 小时及开源边界复核同步完成。
- **已检查来源**：38 个（详见 JSON `scan.checkedSources`），包含必查项 **Cognition Devin**（无新增）与 **xAI / Grok**（无新增）、海外主流云/沙箱/Agent 平台官方渠道与 GitHub 仓库、中国厂商（字节跳动/火山引擎、阿里 Qwen、月之暗面 Kimi、DeepSeek 等）及 7 个开源 Harness 边界仓库。
- **失败 / 受限来源**：
  - `replit/agent`、`TriggerDev/trigger.dev`、`alibaba/Qoder`、`Tencent/Yuanbao`（`gh api` 返回 HTTP 404，仓库私有或路径不存在；`triggerdotdev/trigger.dev` 已补查且窗口内无新 release/commit）。
  - `docs.devin.ai/release-notes/overview` 与 `docs.devin.ai/desktop/changelog-next` 长更新日志页面 `google:browse` 尾部截断（顶部最新条目已完整核验）。
  - `micro1.ai`、`antigravity.google`、`earendil.com` 在 VM shell `curl` 无法直连返回空响应（正文已通过 `google:browse` 完整核验；配图改用可由 `github.com` HTML 直接提取的 `opengraph.githubassets.com` 官方 Release 预览图）。
- **初始候选数**：92（含 GitHub releases/commits 与多轮中英文检索结果）｜**保留来源数**：53｜**二次补搜（`secondPass`）**：`true`（已针对中国厂商、Earendil/Pi Roam、Meta Muse Network 官方博文及 DeepSeek 传闻执行第二轮定向补搜）。

今日扫描完成，共 53 条动态，重点：micro1 逾 1 亿美元收购 OpenHands（同日发布 v1.58.0 与 automation 2.2.0）、Earendil 融资 2,500 万美元并推 Pi Roam + Radius Roaming、Meta 发布 Muse Network 与共享 Spaces、Google Antigravity 上线原生 Android/iOS 应用、Pluto Security 披露 AI IDE 零点击 RCE（CVE-2026-70094）修复分化，以及字节跳动火山引擎 OpenViking v0.5.10 与阿里 Qwen managed-agent 持续迭代；必查项 Cognition Devin 与 xAI/Grok 官方更新日志在主窗口内均无新增。

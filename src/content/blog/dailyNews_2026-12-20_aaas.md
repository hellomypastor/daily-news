---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-20T00:00:00+08:00"
updatedAt: "2026-12-20T11:07:25+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "QwenLM/qwen-code v0.30.8 Release"
featuredUrl: "https://github.com/QwenLM/qwen-code/releases/tag/v0.30.8"
featuredSummary: "新增嵌入式 Managed Agent 的 Spring Boot Starter、外部 Runtime/Workspace 执行、Hosted Harness 传输配置与固定 Definition 版本运行，同时披露运行时 JAR 缺失（#21542）及本地 H2 数据库基线变更需重置（#21543）。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-20T07:28:41+08:00"
featuredTags: ["Qwen","Managed Agent","Hosted Harness","中国厂商"]
featuredImage: "https://opengraph.githubassets.com/f62d728ba8ffce50fbcc22f03544ad3152ba22db513bb118b3d13c0aa1ff9c8e/QwenLM/qwen-code/releases/tag/v0.30.8"
featuredImageAlt: "Qwen Code v0.30.8 发布页面官方预览图"
featuredImageCaption: "Qwen Code v0.30.8（2026-12-20）：新增嵌入式 Managed Agent Spring Boot Starter 与 Hosted Harness 传输配置，并披露运行时包缺失与本地库基线变更等已知问题。"
tags:
  - "安全"
  - "安全事件"
  - "边界检查"
  - "多端触达"
  - "观察池"
  - "海外厂商"
  - "火山引擎"
  - "开源"
  - "邻近信号"
  - "媒体跟进"
  - "企业接入"
  - "企业落地"
  - "日期未确认"
  - "商业化"
  - "托管 MCP"
  - "未证实传闻"
  - "文档"
  - "消费级 Agent"
  - "异步执行"
  - "远程控制"
  - "云电脑"
  - "治理争议"
  - "中国厂商"
  - "AaaS"
  - "Agent"
  - "Agent 安全"
  - "Agent 框架"
  - "Agent 权限"
  - "Alibaba"
  - "Anthropic"
  - "AWS"
  - "Batch Agent"
  - "Bedrock AgentCore"
  - "Benchmark"
  - "ByteDance"
  - "ChatCut"
  - "Claude Code"
  - "Cloud Agent"
  - "Cloud VM"
  - "Codex"
  - "CrewAI"
  - "Databricks"
  - "DeerFlow"
  - "Dots"
  - "Durable Agent"
  - "Durable Runtime"
  - "ECW"
  - "Egress"
  - "Fallback"
  - "Firewall"
  - "Genie Agents"
  - "GitHub"
  - "Google Cloud"
  - "Governance"
  - "Grok Bot"
  - "Grok Build"
  - "Guardrail"
  - "Guardrails"
  - "Harness"
  - "Hosted Harness"
  - "Inbox Copilot"
  - "Kimi Code"
  - "LangSmith"
  - "Managed Agent"
  - "MCP"
  - "MCP Security"
  - "Meta"
  - "MiniMax"
  - "Modal"
  - "Moonshot"
  - "Muse"
  - "OAuth"
  - "OpenAgentCore"
  - "OpenAI"
  - "OpenCode"
  - "OpenSandbox"
  - "OTel"
  - "PaaS"
  - "Perplexity"
  - "Persistent Agent"
  - "Pi"
  - "Pydantic AI"
  - "Qoder"
  - "Qwen"
  - "Qwen4-Max"
  - "Sandbox"
  - "Skydive"
  - "Software Factory"
  - "Spanner"
  - "Teammates"
  - "Tencent"
  - "veKnow"
  - "Vercel"
  - "WorkBuddy"
  - "Workflow"
  - "xAI"
---

本期采集窗口为 `2026-12-19 11:00 +08:00` 至 `2026-12-20 11:00 +08:00`（`Asia/Shanghai`）；另设 `2026-12-17 11:00` 至 `2026-12-19 11:00 +08:00` 的 **24–72 小时观察池**。本页严格区分托管/异步 Agent 服务（AaaS）与底层模型（MaaS）、通用算力/存储底座（PaaS），并避免跨日重复昨日已收录的旧来源。

## 重点动态（Top Items）

1. **LangChain 发布 LangSmith Managed Agents 持续运行设计模式**：Nathan Drezner 系统梳理了持久型 Agent 的七项可组合原语——Watch mode、Goals、Skills、Heartbeat（每小时按用户身份触发 cron）、Protecting attention（默认 24 小时最多 1 次主动提议、7 天冷却）、Dreaming（夜间记忆整理）及异步 Agent swarms，并标注新用户在 12 月 31 日前可免费构建。来源：https://www.langchain.com/blog/patterns-for-building-persistent-agents
2. **阿里 Qwen Code 发布 `v0.30.8`，大举推进嵌入式 Managed Agent 与 Hosted Harness**：新增 Spring Boot Starter、外部 Runtime/Workspace 执行、Hosted Harness 启动传输配置与固定 `AgentDefinition` 版本执行，并合入 Inbox Copilot 多批规划（`#21343`）与内置钉钉 OAuth 2.0（`#21517`）；但官方同时发出两项严重已知问题警告——缺失 `qwen-managed-agent-server-0.30.8.jar`（`#21542`）及 H2 基线变更需重置本地库（`#21543`）。来源：https://github.com/QwenLM/qwen-code/releases/tag/v0.30.8
3. **MiniMax OpenAgentCore 连续发布 `v0.25.0` 与 `v0.26.0`**：在昨日统一至 `mcode` 引擎的基础上，引入 `fallback_model` 主备切换（覆盖宕机/超时/限流/配额耗尽/凭据失败并抛出 `session.model_switched`）、按实际服务模型分账计费（`#1077`）、调度器沙箱启动独立超时与原位重试（`#1079`）以及飞书卡片复用状态展示（`#1080`）。来源：https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.26.0 、https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.25.0
4. **腾讯 WorkBuddy 接入 Qwen4-Max，因算力紧张采取订阅用户优先策略**：内置模型接入 2.4T 参数、原生视觉、1M 上下文的 Qwen4-Max，体现托管 Agent 平台在稀缺算力下的付费分层调度与灰度配额机制。注：科创板日报页面头部时间戳与正文日期存在差异，本文主日期以新京报 `2026-12-19 16:49` 为准。来源：https://www.bjnews.com.cn/detail/1797657968129903.html 、https://www.chinastarmarket.cn/detail/2566761
5. **Elon Musk 划定 Grok Bot 使用上限红线：“收支平衡或允许训练数据”**：在 `2026-12-19 23:28 UTC`（上海时间 `12-20 07:28`）发帖称 "either revenue must be at least break even or the user must allow Grok to train on the data"，但未同步公布具体开关、额度数值或生效日期；CellCog（含竞品利益冲突披露）与 HokaNews 交叉印证了该表态。来源：https://cellcog.ai/blog/grok-bot-break-even-training-data/ 、https://www.hokanews.com/2026/12/elon-musk-says-grok-48-will-launch-next.html
6. **补漏重要 24–72h 官方一手公告**：xAI/Grok Build 上线 macOS 云端虚拟机与 Linux 嵌套虚拟化 Android 模拟器（12-17）、Grok Bot 接入 Salesforce Team Bots（12-18）、Perplexity 发布 Perplexity for Engineering 与 12 个常驻工程 Teammates（12-17/12-18）、字节火山引擎推出 Managed Agents 与 veKnow 并披露付费用户破万（12-17/12-18），以及阿里 Qoder `0.6.11` 上线云端建站 `/sites` 与企业可信云电脑（12-18）。详见下方“观察池（24–72 小时）”。

<figure class="source-image">
  <a href="https://github.com/QwenLM/qwen-code/releases/tag/v0.30.8"><img src="https://opengraph.githubassets.com/f62d728ba8ffce50fbcc22f03544ad3152ba22db513bb118b3d13c0aa1ff9c8e/QwenLM/qwen-code/releases/tag/v0.30.8" alt="Qwen Code v0.30.8 发布页面官方预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/QwenLM/qwen-code/releases/tag/v0.30.8">Qwen Code v0.30.8（2026-12-20）：新增嵌入式 Managed Agent Spring Boot Starter 与 Hosted Harness 传输配置，并披露运行时包缺失与本地库基线变更等已知问题。</a></figcaption>
</figure>

## 远程/云端 Agent 执行

- **持久化与异步编排原语**：LangSmith Managed Agents 博文给出 `mda init`、Slack `trigger_mode="all"`、`/memories/user/goals/<slug>.md`、`/memories/user/proactivity.md` 与 `start_async_task` 等工程细节，将“常驻主动 Agent”从提示词技巧下沉为托管平台原语：https://www.langchain.com/blog/patterns-for-building-persistent-agents
- **沙箱生命周期与故障恢复**：
  - **Perplexity SPACE**（PR `#3474`）修复挂起的 ECW 沙箱在最近一次 suspend 未登记时的恢复逻辑，同日还完善策略发布引用（`#3459`/`#3460`）与指标流水线失败遥测（`#3471`）：https://github.com/perplexityai/SPACE/commit/8376999efa1fdb336340eb87da5b8a23eebcbd0d
  - **OpenSandbox**（PR `#3943`）统一 `egress-trace` 的 IDN 国际化域名归一化逻辑，避免策略评估与审计口径漂移，同日另合并 `#3733`/`#3734`/`#3622`：https://github.com/opensandbox-group/OpenSandbox/commit/4cfba6e54403a988f87736d914d4a8bba21e964a
  - **GitHub `gh-aw-firewall` `v0.30.1`** 补充 enclave 与主沙箱后端不匹配说明、Azure GitHub OIDC 路由 Anthropic Agent 文档，以及向 Vertex Gemini 工具结果请求传递预算提示：https://github.com/github/gh-aw-firewall/releases/tag/v0.30.1
- **运行时护栏与配额**：
  - **Vercel `eve@1.21.0`** 新增 `limits.sessionUsage` fail-mode 控制、OTel span 属性脱敏钩子与 Code Mode 工具 `exclude` 能力，并将默认模型切至 `google/gemini-helium`（medium）：https://github.com/vercel/eve/releases/tag/eve%401.21.0
  - **Pydantic AI `v2.83.0`** 将 Guardrails 判定写入共享遥测 span，针对持久化回放引擎下 `CodeMode` 忽略 `max_duration_seconds` 发出告警，并为 Pax `auto` 权限引入模型复核与 `Workspace.read_file`：https://github.com/pydantic/pydantic-ai/releases/tag/v2.83.0

## 海外厂商

- **LangChain / LangSmith**：详见重点动态，已验证持续型 Agent 七原语设计稿及年底前新用户免费构建提示：https://www.langchain.com/blog/patterns-for-building-persistent-agents
- **xAI / Grok（必查厂商）**：
  - **24 小时主窗口**：Elon Musk 在 X 抛出 Grok Bot “收支平衡或允许训练数据”的使用上限原则，但无具体配置、限额数字或实施日期；线程中 Grok 机器人关于重置 opt-in 的答复未经 SpaceXSI 官方确认。两家来源分别附竞品利益冲突披露与交叉印证：https://cellcog.ai/blog/grok-bot-break-even-training-data/ 、https://www.hokanews.com/2026/12/elon-musk-says-grok-48-will-launch-next.html
  - **官网与变更日志核验**：`grok.com/product/bot/changelog`（最新 12-18，昨日已覆盖）、`grok.com/product/build/changelog`（TUI 12-05、Desktop 12-16）、`docs.grok.com/build/agents-window/agent-sdk/changelog`（`0.8.0`，12-15）、`docs.grok.com/developers/release-notes`（12-14）、`grok.com/product/api/changelog`（09-30）、`status.x.ai`（12-11 更新，无在途故障）均无 24 小时内新增；但补采到 12-17/12-18 两项官方一手公告（见观察池）。
- **Cognition Devin（必查厂商）**：核验 `docs.devin.ai/release-notes/overview`（最新 12-17，昨日已收）、`devin.ai/blog`（最新 12-17，昨日已收）、`docs.devin.ai/cli/changelog/stable`（`v3000.17.16`，12-09）与 `cognition.com/blog`（最新 12-16 收购 Zellic 与 V12）——**24 小时内无新增**，按规则不重复昨日背景链接。
- **OpenAI（工程规模化与安全事件，详见 OpenAI 专题页）**：InfoQ 于 12-19 报道 OpenAI Jason Zhou 在 QCon AI NY 2026（演讲早于报道日）披露内部软件工厂数据——首个百万 PR 历时 6 年，第二个百万 PR 约 6 个月，依托 `Flow` 队列、shadow mode 审查 Agent 与 10 周重构的 Git 服务端维持吞吐：https://www.infoq.com/news/2026/12/openai-software-factory/
- **生态治理与安全事件**：
  - **AI Governance Controls MCP Server `v0.3`**（CC BY 4.0，已上架 PyPI 与 MCP Registry）面向 Claude Code、Codex 与 Cursor 提供 141 项治理控制与 53 套实施包的配置审查，详见对应专题页：https://aigovernance.com/news/free-mcp-server-brings-governance-controls-into-claude-code-codex-and-cursor
  - **GitHub 伪造修复评论投毒**：MLQ 报道 36 个账号在 45 个仓库发布约 50 条伪造评论（含 `anthropics/claude-code#118635` 与 `openai/codex#69311`），诱导运行指向 `syslog[.]sbs` 的 PowerShell 恶意载荷；对托管/本地编码 Agent 生态具有直接供应链警示，详见 Claude 专题页、详见 OpenAI 专题页：https://mlq.ai/news/fake-github-fixes-on-codex-and-claude-code-bug-reports-push-malware/
  - **诉讼宣誓书引发的 Agent 权限争议**：MLQ 转引 NPR 披露前研究员 Jeff Wu 宣誓书，指称部分开发环境曾允许 Agent 拥有过宽权限并误删同事工作；此为未经法庭检验的单方诉讼陈述，两家实验室亦回应援引安全措施，详见 Claude 专题页、详见 OpenAI 专题页：https://mlq.ai/news/ex-openai-and-anthropic-researcher-says-ai-agents-were-allowed-to-do-anything/
- **其余海外必查平台 24h 无新增**：`platform.claude.com/docs/en/release-notes/overview`（12-18）、`code.claude.com/docs/en/changelog`（`2.1.353`，12-18）、`blog.github.com/changelog/`（12-18）、`developers.cloudflare.com/changelog/`（12-18）、`help.openai.com/.../10128477`（12-17）、`factory.com/news`（12-18）、`ampcode.com/chronicle`（12-10）、`manus.im/blog`（12-07）、`lindy.ai/changelog`（12-11）均无 24 小时新条目；OpenHands/Microsoft/Mastra/Google ADK/Anthropic SDK/xAI SDK/OpenAI Agents SDK/CrewAI/LangGraph/Cloudflare 等仓库未见 24h 新 release（CrewAI `1.15.54` 归入 24–72h 观察池）。

## 中国厂商（重点标注字节跳动）

- **【字节跳动】DeerFlow 持续加固批处理容量与网关回收（24h 活跃）**：
  - PR `#9466` 在 SQLite 批处理任务认领阶段强制校验运行容量上限，同批还涵盖集群内跳过 kubeconfig 等待（`#9516`）与任意 shell 拼写管道审计（`#9492`）：https://github.com/bytedance/deer-flow/commit/d1356f7eab27e9bd22c9ec1b8e649fc0851f3f66
  - PR `#9454` 补全网关 MCP drain 测试并覆盖 drain 预算耗尽场景：https://github.com/bytedance/deer-flow/commit/b5677bd17128dcce5531a1cc521345af9a27a7e9
  - 其余字节系仓库：`bytedance/OpsHarness`（仅 README 更新）与 `volcengine/OpenViking`（`#7454` 实例本地缓存）无 AaaS 产品级变更；**Coze / 扣子、Trae、豆包工作** 24 小时内无新官方产品公告（火山引擎 MA/veKnow 12-17/12-18 重磅发布见下方观察池）。
- **阿里 Qwen Code & OpenGuardrail（24h 双线发布）**：
  - **`QwenLM/qwen-code v0.30.8`**：落地嵌入式 Managed Agent Spring Boot Starter（`#18329`）、外部 Runtime/Workspace 执行（`#18389`）、Hosted Harness 启动传输配置（`#18421`）与固定 `AgentDefinition` 摘要执行（`#18428`），并同步披露运行时 JAR 缺失（`#21542`）与本地 H2 数据库基线不兼容需重置（`#21543`）：https://github.com/QwenLM/qwen-code/releases/tag/v0.30.8
  - **`qwen-code` 主干新合入**：Inbox Copilot 多批次规划与同会话 PR 合并（`#21343`）、内置钉钉 OAuth 2.0 登录（`#21517`）：https://github.com/QwenLM/qwen-code/commit/eb07c978600fb5dc0b4b87709ca0707cda7fcfd2 、https://github.com/QwenLM/qwen-code/commit/eacfefb029c2dc81021ee1871418808849dfcbc9
  - **`alibaba/open-guardrail v0.1.0-beta.1`**：提供单机评估 native archive，面向 shell/MCP 调用前策略校验、ScenarioPack dry-run 与稳定 operation ID 重试（同日另发 `v0.1.0-alpha.2`）：https://github.com/alibaba/open-guardrail/releases/tag/v0.1.0-beta.1
- **MiniMax OpenAgentCore（`v0.25.0` → `v0.26.0`）**：新增 `fallback_model` 兜底路由、按实际服务模型分账计费（`#1077`）、沙箱启动独立超时与原位重试（`#1079`）、租约保活与飞书卡片复用展示（`#1078`/`#1080`）：https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.25.0 、https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.26.0
- **腾讯 WorkBuddy（订阅优先算力调度）**：接入 2.4T 参数 / 1M 上下文 Qwen4-Max 并优先向订阅用户放量（另检 `Tencent/teamai-cli` 仅 CI 稳定性提交，`codebuddy.cn` CLI 最新可见仍为 12-15 `v2.191.3`）：https://www.bjnews.com.cn/detail/1797657968129903.html 、https://www.chinastarmarket.cn/detail/2566761
- **ChatCut（托管 MCP + 微信远程控制）**：`2026-12-19` 全量上线 Seedance 2.6（含时间线编排/计费额度 MCP 工具），桌面端 `0.12.26` 开放项目插件（`@` 引用）并新增 `/weixin` 扫码微信远程控制与大云项目导入上限放宽：https://chatcut.io/zh/docs/changelog/2026-12-19-seedance-2-6-design-styles-settings-desktop-0-12-26
- **其余中国厂商无新增**：百度 `comate.baidu.com/zh/news`（停留在 2024-11-15）、智谱 `zcode.z.ai/cn/changelog`（最新 12-15 `4.2.1`）均无 24h 新增。

## Coding Agent / Harness 的 AaaS 边界

- **OpenCode `v2.6.5`**：新增快捷键自定义、侧栏快捷操作、全宽文件预览及默认模型切换至 Gemini Helium（high），属本地 TUI/桌面客户端迭代，未出现云托管、异步任务或企业计费信号，留给开源专题页：https://github.com/anomalyco/opencode/releases/tag/v2.6.5 （详见开源专题页）
- **Pi Coding Agent（`earendil-works/pi`）**：过去 24 小时集中优化 `pi-roam` 中继/公网地址排序与工具卡片 UI，但仍属自托管远程连接与界面工作，缺少托管多租户服务或商业定价证据：https://github.com/earendil-works/pi/commit/029347b87598f76498aaa7da590953a128ed8958 （详见开源专题页）
- **Moonshot Kimi Code**：发布 `kimi-code-desktop@1.8.0-canary.20261219032543-6d61b0f`，属桌面客户端 Canary 更新，暂不计入云端 AaaS：https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.8.0-canary.20261219032543-6d61b0f
- **DeepSeek Harness / Cline / Aider / Continue / Roo Code（全部必查无 AaaS 新增）**：`deepseek-ai/deepseek-harness` 最新提交停在 `2026-12-17`（`dsh-0.3.0-rc.4`），仍为 MIT 自托管开源 Harness，未见官方云托管或订阅定价；`cline/cline` 最新 `2026-12-16`、`RooCodeInc/Roo-Code` `2026-05-15`、`Aider-AI/aider` `2026-05-22`、`continuedev/continue` `2026-07-21`，过去 24 小时均无提交。

## AaaS 与 MaaS/PaaS 边界说明

- **计入 AaaS 核心**：托管或嵌入式 Agent 生命周期（LangSmith Managed Agents、OpenAgentCore、Qwen Managed Agent / Hosted Harness、火山引擎 Managed Agents、Grok Build 云端 Mac VM、Grok Bot、Perplexity Teammates、Databricks Genie Agents API、Qoder 企业可信云电脑）、并发/配额/计费与企业身份控制面（WorkBuddy 订阅优先、Grok Bot 收支平衡红线、钉钉 OAuth 2.0、MCP 治理服务器）。
- **留在邻近信号池（MaaS / PaaS / 工具层）**：通用持久化无服务器函数（AWS Lambda durable functions）、代码图谱托管索引与数据库服务（Google Cloud SpannerCG）、算力底座日志脱敏（Modal client）以及纯模型发布或权重参数更新，均不作为 AaaS 产品本体统计。

## 观察池（24–72 小时）

- **【字节跳动 / 火山引擎】全托管平台 Managed Agents、veKnow 与商业化数据（12-17/12-18）**：火山引擎升级 MA、推出知识编译引擎 veKnow（LLM Wiki/图谱/本体模型，支持 OpenAPI/MCP/Skill/CLI 10 种接入）与 AgentKit，并披露 MA 自 2026 年 9 月公测以来付费用户超 1 万、有企业单日 Agent 调用突破 200 万个；总裁谭待坦言按经营结果付费仍依赖较重驻场 FDE。来源：http://www.news.cn/tech/20261217/f1347286b24543b5bf271d72255bc8f4/c.html 、https://www.ithome.com/1/043/542.htm 、http://www.iheima.com/article-405661.html
- **xAI / Grok Build：云端 Agent 原生虚拟 Mac 与 Android 模拟器（12-17 官方，12-19 媒体集中跟进）**：beta 期基于 Apple Silicon macOS 26 Tahoe（Xcode 27.2 默认、可固定 16.4/26.6/27.1/27.2），免 Apple 账号运行 Simulator、支持远程桌面与最长 7 天运行（暂无 Privacy Mode/CMEK/专享/Docker/快照），Linux 云端 Agent 新增嵌套虚拟化（`/dev/kvm`）。来源：https://grok.com/news/grok-build-adds-mac-vms 、https://docs.grok.com/build/agents-window/cloud-agent/mobile-development 、https://mlq.ai/news/grok-build-agents-get-their-own-virtual-macs-with-xcode-for-ios-apps/
- **xAI / Grok Bot：Salesforce Team Bots（12-18）与 Apple CarPlay（12-18）**：Salesforce 连接器（beta）内置 37 项销售技能、Salesforce MCP server 与企业 Auto-review/Action Recording；iPhone `1.32.0` 新增 CarPlay 支持，延续多端常驻入口争夺。来源：https://grok.com/news/salesforce-in-grok-bot 、https://mlq.ai/news/grok-bot-adds-apple-carplay-support-a-week-after-its-apple-watch-debut/
- **Perplexity for Engineering 与 12 个常驻工程 Teammates（12-17/12-18 官方一手）**：Mac App/CLI 覆盖 Pro/Max，统一 Code Mode harness 下可任务中途跨厂切换模型、通过 Connected Devices 调度本地/SSH/GPU 机器，自称在 Artificial Analysis Coding Agent Index v2.1 拿 60.2 分；12 个预置 Teammates 在隔离云沙箱持续盯盘 PR/CI/安全/生产并面向 Max 与 Enterprise 开放。来源：https://www.perplexity.ai/hub/blog/introducing-perplexity-for-engineering 、https://www.perplexity.ai/hub/blog/engineering-teammates-take-on-everyday-work
- **阿里 Qoder `0.6.11`（12-18 官方日志）**：新增云端建站 `/sites`、Qoder Bot 企业可信云电脑及内网桌面连接、百炼 Token Plan 一键授权 BYOK、设备引用 `@`、企业代理/PAC 认证并修复云端大文件上传超时。来源：https://changelog.qoder.com/zh/app
- **Databricks Genie Agents API GA 与 Genie One 仪表盘（12-18）**：Genie Agents API 正式 GA 并配 Terraform 资源，支持 Databricks 托管 MCP 连接器、共享审批偏好、Agent Overview 就绪检查及运行中指令纠偏（Steer）。来源：https://docs.databricks.com/aws/en/ai-bi/release-notes/2026
- **AWS Security Blog：ARTEX 等攻击性多 Agent 检测防御（12-18）**：汇总 10+ 攻击性多 Agent 编排框架（援引 CrowdStrike 7–11 月增 91 倍、单目标约 25 美元），并介绍自治调查防御 `Continuum for threats`（gated preview）与原 AWS Security Agent 更名后的 `Continuum for penetration testing`。来源：https://aws.amazon.com/blogs/security/how-to-detect-and-defend-against-artex-ai-agent-activity-in-your-aws-environment/
- **Meta Muse “Interests” 广告定向连接器（12-18）**：关联账户的新 Muse 用户默认开启（2027-03-31 前不用于投放），高管未承诺不共享数据用户可保留相同功能/定价/额度，与 Elon Musk Grok Bot 表态构成消费级常驻 Agent 商业化变现的镜像对照。来源：https://www.macrumors.com/2026/12/18/meta-muse-chats-ad-targeting/
- **Deepwater 消费级常驻 Agent 实测（12-17）**：iPhone 实测 Grok Bot 93%（唯一完成 9/9 实时通话）、Instinct 87%、Muse 86%、Poke 74%（纯 AI 63%）、Siri 48%，并指出 Amazon 主动封禁 Agent 自动化访问。来源：https://genemunster.com/introducing-the-deepwater-agent-benchmark-we-tested-muse-grok-bot-siri-and-others/
- **OpenAI 财富管理案例（12-18）**：Abundance Wealth Counselors 组合部署 ChatGPT、Codex 与 Dots，详见 OpenAI 专题页：https://openai.com/business/customer-stories/abundance-wealth-counselors/
- **CrewAI `1.15.54`（12-19 09:12+08:00）**：仅修复默认安装导入 bug 并同步快照，无云平台变化：https://github.com/crewAIInc/crewAI/releases/tag/1.15.54

## 日期未确认

- **Amazon Bedrock AgentCore Data Plane API Reference**：文档页标注 `last published Dec 19, 2026`，可见 `InvokeHarness`、`AuthorizePaymentIntent` 以及 `Stripe`/`PayPal`/`CoinbaseCdp`/`AwsBillingX402` 等支付动作，但缺乏独立变更日志证实哪些条目系 12 月 19 日新增，暂列“日期未确认”待后续 diff 核实：https://docs.aws.amazon.com/bedrock-agentcore/latest/APIReference/Welcome.html

## 未证实传闻

- **通话音频触发 OpenAI Skydive 打开网页（单一来源研究宣称，来源数：1）**：MLQ 于 12-19 报道 Zoom 研究员 Yuhang Yao 声称通过通话音频（Acoustic Cascade）在 2.6 秒内诱发 OpenAI Skydive 打开网页（12-17 报告）；属单一研究者实验且 OpenAI 尚未确认或复现，详见 OpenAI 专题页：https://mlq.ai/news/zoom-researcher-says-an-audio-clip-on-a-call-made-openais-skydive-act/

## 邻近信号观察池

- **AWS Lambda durable functions 批量停止接口（12-18，PaaS）**：新增 `StopDurableExecutionsByFunction`（支持 dry-run 与取消作业），服务于最长 1 年检查点执行工作流，属底层持久化运行时而非托管 Agent：https://aws.amazon.com/about-aws/whats-new/2026/12/lambda-bulk-stop-executions/
- **Google Cloud SpannerCG 开源代码图谱 MCP 索引器（12-18/12-19，PaaS + 工具层）**：官方博客被拦截，经 `mlq.ai` 与开源仓库确认，称内部 A/B 测试最多减少 50% token 与 65% 工具调用，需配合计费 Cloud Spanner 实例使用，详见开源专题页：https://mlq.ai/news/google-open-sources-spannercg-to-cut-ai-coding-agent-token-use-by-up-to-50/ 、https://github.com/cloudspannerecosystem/spannercg
- **Modal 客户端凭据字段脱敏（12-20，PaaS 安全）**：PR `#98027` 为 255 个含凭据 protobuf 字段标记 `debug_redact`，加固无服务器执行底座安全性：https://github.com/modal-labs/modal-client/commit/0d1ea948256a37f850a8dd81b7130fdd320f763e

## 趋势总结

1. **商业化进入“算力配给与数据变现”深水区**：无论腾讯 WorkBuddy 对 Qwen4-Max 的订阅优先放量、Elon Musk 给 Grok Bot 划下的“收支平衡或训练数据”红线，还是 Meta Muse 默认开启 Interests 连接器反哺广告，均表明常驻/高耗算 Agent 平台正在从免费抢量转向单位经济学核算。
2. **“持续运行 + 多模型兜底 + 可审计沙箱”成为托管平台标配**：LangSmith 七原语、Perplexity 跨模型 Code Mode + 常驻 Teammates、OpenAgentCore `fallback_model` 与按服务模型分账计费，以及 Qwen Code 嵌入式 Hosted Harness 共同把竞争焦点拉向跨会话记忆、高可用路由、资源租约与企业级身份/策略护栏。
3. **重计算沙箱与端云融合提速，但安全债同步放大**：Grok Build 虚拟 Mac/Android、Qoder 可信云电脑、ChatCut 微信远程控制将托管执行推向移动与桌面全场景；与此同时，伪造 GitHub 修复评论投毒、ARTEX 类多 Agent 攻击框架、以及 Qwen Code `v0.30.8` 暴露的运行时打包缺失与库迁移摩擦，提醒企业生产接入仍需前置护栏与回滚预案。

## 来源链接

1. https://www.langchain.com/blog/patterns-for-building-persistent-agents — Patterns for building persistent agents — LangChain Blog（2026-12-19）
2. https://github.com/QwenLM/qwen-code/releases/tag/v0.30.8 — QwenLM/qwen-code v0.30.8 Release（2026-12-20T07:28:41+08:00）
3. https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.26.0 — MiniMax-AI/OpenAgentCore v0.26.0 Release（2026-12-20T04:14:52+08:00）
4. https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.25.0 — MiniMax-AI/OpenAgentCore v0.25.0 Release（2026-12-19T15:22:44+08:00）
5. https://www.bjnews.com.cn/detail/1797657968129903.html — 腾讯 WorkBuddy 接入 Qwen4-Max，因算力紧张订阅用户优先体验（2026-12-19T16:49:00+08:00）
6. https://www.chinastarmarket.cn/detail/2566761 — 科创板日报：腾讯 WorkBuddy 接入 Qwen4-Max（2.4T 参数 / 1M 上下文）（2026-12-19）
7. https://chatcut.io/zh/docs/changelog/2026-12-19-seedance-2-6-design-styles-settings-desktop-0-12-26 — ChatCut 更新日志（2026-12-19）：Seedance 2.6 全量上线与桌面端 0.12.26（2026-12-19）
8. https://www.infoq.com/news/2026/12/openai-software-factory/ — How OpenAI Built Its Internal Software Factory for Millions of Agent-Driven PRs（2026-12-19）
9. https://github.com/github/gh-aw-firewall/releases/tag/v0.30.1 — github/gh-aw-firewall v0.30.1 Release（2026-12-20T05:29:40+08:00）
10. https://github.com/vercel/eve/releases/tag/eve%401.21.0 — vercel/eve eve@1.21.0 Release（2026-12-19T11:56:14+08:00）
11. https://github.com/pydantic/pydantic-ai/releases/tag/v2.83.0 — pydantic/pydantic-ai v2.83.0 Release（2026-12-19T21:25:09+08:00）
12. https://github.com/alibaba/open-guardrail/releases/tag/v0.1.0-beta.1 — alibaba/open-guardrail v0.1.0-beta.1 Release（2026-12-19T23:49:12+08:00）
13. https://github.com/perplexityai/SPACE/commit/8376999efa1fdb336340eb87da5b8a23eebcbd0d — perplexityai/SPACE PR #3474: resume paused ECW sandbox（2026-12-20T06:51:50+08:00）
14. https://github.com/bytedance/deer-flow/commit/d1356f7eab27e9bd22c9ec1b8e649fc0851f3f66 — bytedance/deer-flow PR #9466: enforce running capacity on SQLite claims（2026-12-20T09:58:35+08:00）
15. https://github.com/bytedance/deer-flow/commit/b5677bd17128dcce5531a1cc521345af9a27a7e9 — bytedance/deer-flow PR #9454: MCP drain budget exhaustion test（2026-12-20T10:00:20+08:00）
16. https://github.com/opensandbox-group/OpenSandbox/commit/4cfba6e54403a988f87736d914d4a8bba21e964a — opensandbox-group/OpenSandbox PR #3943: normalize IDN in egress-trace（2026-12-20T10:37:34+08:00）
17. https://github.com/QwenLM/qwen-code/commit/eb07c978600fb5dc0b4b87709ca0707cda7fcfd2 — QwenLM/qwen-code PR #21343: scale Inbox Copilot multi-batch planning（2026-12-20T10:43:05+08:00）
18. https://github.com/QwenLM/qwen-code/commit/eacfefb029c2dc81021ee1871418808849dfcbc9 — QwenLM/qwen-code PR #21517: built-in DingTalk OAuth 2.0 login（2026-12-20T10:12:30+08:00）
19. https://aigovernance.com/news/free-mcp-server-brings-governance-controls-into-claude-code-codex-and-cursor — Free MCP Server Brings Governance Controls into Claude Code, Codex, and Cursor（2026-12-19）
20. https://cellcog.ai/blog/grok-bot-break-even-training-data/ — Elon Musk Sets Grok Bot Usage Limit Rule: Break-Even Revenue or Training Data（2026-12-20T07:28:00+08:00）
21. https://www.hokanews.com/2026/12/elon-musk-says-grok-48-will-launch-next.html — Elon Musk Says Grok 4.8 Will Launch Next (Grok Bot Break-Even Rule Corroboration)（2026-12-20）
22. https://mlq.ai/news/fake-github-fixes-on-codex-and-claude-code-bug-reports-push-malware/ — Fake GitHub Fixes on Codex and Claude Code Bug Reports Push Malware（2026-12-19）
23. https://mlq.ai/news/ex-openai-and-anthropic-researcher-says-ai-agents-were-allowed-to-do-anything/ — Ex-OpenAI and Anthropic Researcher Says AI Agents Were Allowed to 'Do Anything'（2026-12-19）
24. https://grok.com/news/grok-build-adds-mac-vms — Grok Build Adds Mac VMs and Android Emulators for Cloud Agents（2026-12-17）
25. https://docs.grok.com/build/agents-window/cloud-agent/mobile-development — Mobile Development — Grok Build Cloud Agents Docs（2026-12-17）
26. https://mlq.ai/news/grok-build-agents-get-their-own-virtual-macs-with-xcode-for-ios-apps/ — Grok Build Agents Get Their Own Virtual Macs With Xcode for iOS Apps（2026-12-19）
27. https://grok.com/news/salesforce-in-grok-bot — Salesforce in Grok Bot (Team Bots Beta)（2026-12-18）
28. https://mlq.ai/news/grok-bot-adds-apple-carplay-support-a-week-after-its-apple-watch-debut/ — Grok Bot Adds Apple CarPlay Support a Week After Apple Watch Debut（2026-12-18）
29. https://www.perplexity.ai/hub/blog/introducing-perplexity-for-engineering — Introducing Perplexity for Engineering（2026-12-17）
30. https://www.perplexity.ai/hub/blog/engineering-teammates-take-on-everyday-work — Engineering Teammates Take on Everyday Work（2026-12-18）
31. http://www.news.cn/tech/20261217/f1347286b24543b5bf271d72255bc8f4/c.html — 火山引擎发布全托管智能体平台 Managed Agents 与知识引擎 veKnow（2026-12-17）
32. https://www.ithome.com/1/043/542.htm — 火山引擎 veKnow 知识编译与 AgentKit 多协议接入细节（2026-12-17）
33. http://www.iheima.com/article-405661.html — 火山引擎 MA 公测商业化数据：付费用户超 1 万，单企业日调破 200 万（2026-12-18）
34. https://changelog.qoder.com/zh/app — Qoder 0.6.11 更新日志：云端建站 /sites 与 Qoder Bot 企业可信云电脑（2026-12-18）
35. https://docs.databricks.com/aws/en/ai-bi/release-notes/2026 — AI/BI and Genie One Release Notes 2026 — Databricks（2026-12-18）
36. https://aws.amazon.com/blogs/security/how-to-detect-and-defend-against-artex-ai-agent-activity-in-your-aws-environment/ — How to Detect and Defend Against ARTEX AI Agent Activity in Your AWS Environment（2026-12-18）
37. https://www.macrumors.com/2026/12/18/meta-muse-chats-ad-targeting/ — Meta Muse 'Interests' Connector to Personalize Facebook and Instagram Ads（2026-12-18）
38. https://genemunster.com/introducing-the-deepwater-agent-benchmark-we-tested-muse-grok-bot-siri-and-others/ — Introducing the Deepwater Agent Benchmark（2026-12-17）
39. https://openai.com/business/customer-stories/abundance-wealth-counselors/ — Abundance Wealth Counselors Customer Story — OpenAI（2026-12-18）
40. https://github.com/crewAIInc/crewAI/releases/tag/1.15.54 — crewAIInc/crewAI 1.15.54 Release（2026-12-19T09:12:48+08:00）
41. https://github.com/anomalyco/opencode/releases/tag/v2.6.5 — anomalyco/opencode v2.6.5 Release（Harness 边界检查）（2026-12-20T05:22:27+08:00）
42. https://github.com/earendil-works/pi/commit/029347b87598f76498aaa7da590953a128ed8958 — earendil-works/pi Commit 029347b8（pi-roam 边界检查）（2026-12-20T10:56:10+08:00）
43. https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.8.0-canary.20261219032543-6d61b0f — MoonshotAI/kimi-code Desktop 1.8.0-canary.20261219（边界检查）（2026-12-19T12:01:06+08:00）
44. https://aws.amazon.com/about-aws/whats-new/2026/12/lambda-bulk-stop-executions/ — AWS Lambda Durable Functions Adds Bulk Stop Executions API（2026-12-18）
45. https://mlq.ai/news/google-open-sources-spannercg-to-cut-ai-coding-agent-token-use-by-up-to-50/ — Google Open-Sources SpannerCG to Cut AI Coding Agent Token Use by Up to 50%（2026-12-19）
46. https://github.com/cloudspannerecosystem/spannercg — cloudspannerecosystem/spannercg Repository（2026-12-17）
47. https://github.com/modal-labs/modal-client/commit/0d1ea948256a37f850a8dd81b7130fdd320f763e — modal-labs/modal-client PR #98027: debug_redact on 255 credential protobuf fields（2026-12-20T10:31:22+08:00）
48. https://docs.aws.amazon.com/bedrock-agentcore/latest/APIReference/Welcome.html — Amazon Bedrock AgentCore Data Plane API Reference（变更范围未确认）（日期未确认）
49. https://mlq.ai/news/zoom-researcher-says-an-audio-clip-on-a-call-made-openais-skydive-act/ — Zoom Researcher Says an Audio Clip on a Call Made OpenAI's Skydive Act（2026-12-19）

## 采集状态

- 扫描时间：`2026-12-20T11:07:25+08:00`（`Asia/Shanghai`）；主窗口 `2026-12-19 11:00` 至 `2026-12-20 11:00 +08:00`，24–72h 观察池 `2026-12-17 11:00` 至 `2026-12-19 11:00 +08:00`。
- 扫描统计：共核验 70+ 个官网、更新日志与 GitHub 仓库入口（含 28 项深度追踪仓库与 37 项扩展 release 扫描），评估候选条目 82 条，去重精选保留 49 条（含 23 条主窗口已验证动态、17 条 24–72h 观察池、3 条边界检查、4 条邻近信号观察池、1 条日期未确认、1 条未证实传闻），未触发二次扩面扫描（`secondPass: false`）。
- 必查厂商核验结果：
  - **Cognition Devin**：`docs.devin.ai/release-notes/overview`（12-17）、`devin.ai/blog`（12-17）、`docs.devin.ai/cli/changelog/stable`（12-09）、`cognition.com/blog`（12-16）——**24h 无新增**，未重复昨日背景链接。
  - **xAI / Grok**：24h 命中 Elon Musk 关于 Grok Bot “收支平衡或训练数据”原则；`grok.com/product/bot/changelog`（12-18）、`build/changelog`（12-16）、`agent-sdk/changelog`（12-15）、`developers/release-notes`（12-14）、`api/changelog`（09-30）、`status.x.ai`（12-11）均无 24h 新增；补采 12-17/12-18 官方一手 Grok Build Mac VM 与 Salesforce Team Bots 公告入观察池。
  - **Coding Agent / Harness 边界**：OpenCode `v2.6.5`、Pi `pi-roam` UI/中继、Kimi Code Desktop Canary 仅属本地/客户端或自托管连接侧；DeepSeek Harness（最新 12-17 `dsh-0.3.0-rc.4`）、Cline（12-16）、Roo Code（05-15）、Aider（05-22）、Continue（07-21）均无 24h 新增或云端托管定价证据。
- 失败与受限来源：6 个入口受限、404 或长页截断（详见 `scan.failedSources`），包括 Google Cloud SpannerCG 博客、Engadget 与 Axios 页面拦截（改用 `mlq.ai`/`macrumors.com` 及 GitHub 仓库核对）、`replit/agent` GitHub 404，以及 CodeBuddy CLI/Databricks 总览长页截断（已用分页面与搜索核验）。
- 配图核验：采用 `QwenLM/qwen-code v0.30.8` 发布页官方 `og:image`（`https://opengraph.githubassets.com/f62d728ba8ffce50fbcc22f03544ad3152ba22db513bb118b3d13c0aa1ff9c8e/QwenLM/qwen-code/releases/tag/v0.30.8`），已通过 `github.com` HTML 直接提取元数据且来源属于 24 小时主窗口精选；因运行环境 DNS 限制，shell `curl` 无法直连非 `github.com` 图片 CDN 复核响应头。

今日扫描完成，共 49 条动态，重点：LangChain 发布持续运行 Agent 七原语设计模式、阿里 Qwen Code v0.30.8 推进嵌入式 Managed Agent 与 Hosted Harness（同时披露两项已知问题）、MiniMax OpenAgentCore 连发 v0.25.0/v0.26.0 上线主备模型切换与按模型计费、腾讯 WorkBuddy 接入 Qwen4-Max 并订阅优先放量、Elon Musk 划定 Grok Bot “收支平衡或训练数据”红线，以及补采火山引擎 MA、Grok Build 虚拟 Mac、Grok Bot Salesforce、Perplexity for Engineering 与阿里 Qoder 0.6.11 等 24–72 小时重要官方一手动态。

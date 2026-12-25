---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-25T00:00:00+08:00"
updatedAt: "2026-12-25T11:05:29+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "volcengine/OpenViking v0.6.0 Release"
featuredUrl: "https://github.com/volcengine/OpenViking/releases/tag/v0.6.0"
featuredSummary: "将 OpenViking SuperAgent 合入主仓库（superagent/ 守护进程、控制台、CLI 接入飞书/Slack/Telegram/微信），新增 viking://buckets 多模态记忆隔离、Map-Shuffle-Reduce Compile 流水线，并将网关更名为 OpenViking 上下文 API（/context，支持 host_routing）。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-24 19:31 +08:00"
featuredTags: ["ByteDance","Volcengine","OpenViking","SuperAgent"]
featuredImage: "https://opengraph.githubassets.com/670b46c666809364fc6057b176015e19f6f47b0e4a78d626058c0df2cf499595/volcengine/OpenViking/releases/tag/v0.6.0"
featuredImageAlt: "volcengine/OpenViking v0.6.0 官方 GitHub Release 预览图"
featuredImageCaption: "图片来源：GitHub Releases（volcengine/OpenViking v0.6.0，2026-12-24）。将 OpenViking SuperAgent 合入主仓库，新增 viking://buckets 多模态记忆隔离并升级上下文 API。"
tags:
  - "豆包工作"
  - "观察池"
  - "火山引擎"
  - "较旧背景"
  - "开源边界"
  - "邻近信号"
  - "日期未确认"
  - "未证实传闻"
  - "A2A"
  - "AaaS"
  - "ACP"
  - "Agent"
  - "Agent SDK"
  - "Agents API"
  - "Agents SDK"
  - "Alibaba"
  - "Anthropic"
  - "Antigravity"
  - "Automation"
  - "AWS"
  - "Broker"
  - "ByteDance"
  - "ChatGPT"
  - "China"
  - "Claude Code"
  - "Cloud Agent"
  - "Cloud Reviewer"
  - "Cloudflare"
  - "Codex"
  - "Commercialization"
  - "Consolidation"
  - "CrewAI"
  - "CVE"
  - "Daemon"
  - "DeepSeek"
  - "DeerFlow"
  - "E2B"
  - "Enterprise"
  - "Evaluation"
  - "Eve"
  - "Factories"
  - "Feishu"
  - "Firewall"
  - "gh-aw"
  - "GitHub"
  - "GLM-5.4"
  - "Google"
  - "Harness"
  - "Hermes Cloud"
  - "Hosted Runtime"
  - "HyperAI"
  - "IBM"
  - "JVS Claw"
  - "kimi-code"
  - "LangChain"
  - "LangSmith"
  - "License"
  - "MaaS"
  - "Managed Agent"
  - "Managed Agents"
  - "MCP"
  - "MCP Gateway"
  - "Modal"
  - "Moonshot"
  - "Multi-Agent"
  - "Nous Research"
  - "Observability"
  - "Ollama"
  - "OpenAI"
  - "OpenCode"
  - "OpenHands"
  - "OpenSandbox"
  - "OpenViking"
  - "Patch"
  - "Perplexity"
  - "Persistent Volumes"
  - "Pi"
  - "Plugins"
  - "Pricing"
  - "Python"
  - "QoderWake"
  - "qwen-code"
  - "Release"
  - "Runtime"
  - "Safety"
  - "Sandbox"
  - "Security"
  - "Skills"
  - "SPACE"
  - "SuperAgent"
  - "Supply Chain"
  - "Tencent"
  - "TypeScript"
  - "Vercel"
  - "Volcengine"
  - "WorkBuddy"
  - "Workflow"
  - "Workspace"
  - "Z.ai"
---

## 今日概览

本报告统计主窗口为 **2026-12-24T11:00:00+08:00 至 2026-12-25T11:00:00+08:00**（`Asia/Shanghai`），辅以 24–72 小时观察池（`2026-12-22T11:00+08:00` 至 `2026-12-24T11:00+08:00`）、邻近 MaaS/PaaS 信号与开源 Harness 边界检查。受欧美圣诞节假期影响，海外大厂官方博客偏安静，但 **中国厂商与开源托管运行时仍高频迭代**，全天呈现三条主线：

- **中国 AaaS 从“造 Bot/养虾赛马”全面收拢至“可交付工作台 + 企业托管底座”**：**字节跳动**双线发力——[`volcengine/OpenViking v0.6.0`](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) 将 **OpenViking SuperAgent** 合入主仓库并同步独立发版；**豆包工作**（[IT之家](https://www.ithome.com/1/046/971.htm)、[新京报](https://www.bjnews.com.cn/detail/1798108205129011.html)）上线可视化操作面板、即梦短剧/金融投研/营销/游戏工作台及自然语言对话定制工作台；**火山引擎**联合 IBM、徐工集团发布供应链 Agent Benchmark（[每日经济](https://cn.dailyeconomic.com/2026/12/25/162112.html)）。与此同时，[福布斯中国](https://www.forbeschina.com/business/72556) 与 [36氪](https://m.36kr.com/p/4126520917091072) 今日集中复盘国内第一代 Claw/Bot 平台集体退潮（含阿里云 `JVS Claw` 升级 `QoderWake`），**阿里 `QwenLM/qwen-code`** 则连发 `v0.31.1` / `desktop-v0.31.1` 落地 MySQL 托管后端、新 CLI `serve`/`daemon` 与多 Broker 热容灾。
- **托管执行、持久卷与安全防护密集硬化**：**OpenSandbox `1.3.2-rc.2`** 落地共享文件系统 `virtio-blk` 持久卷；**Perplexity SPACE** 实现运行中沙箱动态挂卷；**Vercel `eve`** 将工具输出预算由 48 KB 调高至 100 KB 并新增从 MCP 连接发现加载 Skills；**E2B `runtime`** 强制要求 Vercel STS 信任绑定；**OpenHands `v1.60.0` / `automation 2.4.0`** 强化 Factories 指标卡片；**CrewAI** 一日内连合 7 项凭据隔离、OAuth2 `aud/iss` 校验与 SSRF 防护修复。
- **MCP / A2A 控制面漏洞与许可边界凸显**：**AWS Serverless MCP Server** 更新 `CVE-2026-155803` 公告（`--allow-write` 下模板注入可建 IAM 角色）；观察池补录 **IBM ContextForge MCP Gateway** 三则官方安全公告（跨租户 A2A 调用与劫持风险最高 CVSS 8.2）；**MACCUS** 披露 **Z.ai `GLM-5.4`** 在发布 4 小时后将 MaaS 安全审查阈值从 100 亿美元下调至 10 亿美元，触及 Cloudflare/OVHcloud 等中型云厂商。

<figure class="source-image">
  <a href="https://github.com/volcengine/OpenViking/releases/tag/v0.6.0"><img src="https://opengraph.githubassets.com/670b46c666809364fc6057b176015e19f6f47b0e4a78d626058c0df2cf499595/volcengine/OpenViking/releases/tag/v0.6.0" alt="volcengine/OpenViking v0.6.0 官方 GitHub Release 预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/volcengine/OpenViking/releases/tag/v0.6.0">图片来源：GitHub Releases（volcengine/OpenViking v0.6.0，2026-12-24）。将 OpenViking SuperAgent 合入主仓库，新增 viking://buckets 多模态记忆隔离并升级上下文 API。</a></figcaption>
</figure>

> **必查厂商核查摘要**：
> - **Cognition Devin**：`docs.devin.ai/release-notes/overview`（最新仍为 12/22，昨日已报）、`docs.devin.ai/desktop/changelog`（12/21 `v3.18.2`）、`docs.devin.ai/cli/changelog/stable`（12/22 `v3000.18.2`）与 `cognition.ai/blog`（12/16 收购 Zellic 与 V12）**均无新增**。
> - **xAI / SpaceXSI Grok**：`grok.com/product/bot/changelog`（12/20）、`grok.com/product/build/changelog`（12/20，Desktop 12/16）、`docs.grok.com/build/agents-window/agent-sdk/changelog`（12/18 `0.8.3`）与 `spacexsi.com/news`（9/21 Grok 4.7）**均无新增**。
> - **Harness 边界检查**：`ollama/ollama v0.40.26` 新增实验性原生编码 Agent（`ollama run -x`）且云端模型触发 Ollama Cloud 审核器；`kimi-code` 仅发 canary、`opencode` 与 `pi` 无厂商托管证据；`cline`、`deepseek-harness`、`Roo-Code`、`continue`、`aider` 窗口内均无发版/提交。

---

## 今日重点

| 主题 | 核心进展 | AaaS 意义 | 主要来源 |
|---|---|---|---|
| **字节 `OpenViking v0.6.0` 合入 SuperAgent** | 主仓落地 `superagent/` 守护进程、控制台、多 IM 渠道接入、`viking://buckets` 多模态记忆隔离及上下文 API（`/context`） | 托管记忆层与个人/团队多渠道常驻 Agent 正式合流，强化字节开源生态底座 | [`v0.6.0`](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0)、[`superagent@0.6.0`](https://github.com/volcengine/OpenViking/releases/tag/openviking-superagent%400.6.0) |
| **豆包工作升级可视化专业工作台** | 上线即梦短剧/营销增长/金融投研/游戏制作等可视化面板，免费接入 Wind/蝉妈妈/抖音热榜，支持对话定制与分享 | 国内头部办公 Agent 正用“预设工具链 + 可视化画布”替代纯对话框提示词交互 | [IT之家](https://www.ithome.com/1/046/971.htm)、[新京报](https://www.bjnews.com.cn/detail/1798108205129011.html) |
| **国内 Agent 淘汰赛与商业化复盘** | 复盘 QClaw/元器/文心智能体平台/JVS Claw/扣子企业版收缩，对比 WorkBuddy（Q3 ARR >5 亿美元）与豆包工作/飞书（合计 ARR >65 亿元） | 同质化本地 Claw 因 Token 账单与单位经济失效退场，收入向高留存企业办公入口集中 | [福布斯中国](https://www.forbeschina.com/business/72556)、[36氪](https://m.36kr.com/p/4126520917091072)、[PANews](https://www.panewslab.com/zh/articles/01a2aaff-4127-731b-b910-d5eb0339084d) |
| **阿里 `qwen-code` `v0.31.1` 强化托管控制面** | 新增 `qwen serve --managed` MySQL 支持、`--channel` 本地托管模式、新 CLI `serve`/`daemon` 与多 Broker re-attest 保护 | 开源编码 Agent 正补齐可横向扩容数据库、常驻守护进程与多控制面故障隔离 | [`v0.31.1`](https://github.com/QwenLM/qwen-code/releases/tag/v0.31.1)、[`desktop-v0.31.1`](https://github.com/QwenLM/qwen-code/releases/tag/desktop-v0.31.1)、[`5256da08`](https://github.com/QwenLM/qwen-code/commit/5256da08) |
| **沙箱持久卷与托管控制面安全告警** | `OpenSandbox 1.3.2-rc.2` 落地共享 `virtio-blk` 持久卷；AWS 更新 MCP `CVE-2026-155803`；观察池补录 IBM ContextForge 跨租户 A2A 漏洞 | 生产级 AaaS 一面加速有状态沙箱演进，一面暴露 MCP/A2A 网关鉴权薄弱面 | [`1.3.2-rc.2`](https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.2)、[AWS 2026-237](https://aws.amazon.com/security/security-bulletins/2026-237-aws)、[IBM 7302182](https://www.ibm.com/support/pages/node/7302182) |
| **Z.ai `GLM-5.4` 许可阈值“删零”收紧** | 权重发布 4 小时后无说明将 MaaS 审查阈值从 100 亿美元降至 10 亿美元，触及 Cloudflare/OVHcloud 等中型云 | 开源权重商业化许可正精细切分“大型 MaaS 托管”与“终端嵌入/AaaS 产品”边界 | [MACCUS](https://maccus.fr/en/glm-5-4-license-change/) |

---

## 远程 / 云端 Agent 执行与沙箱运行时

- **Vercel `eve` 与 `sandbox` 持续打磨托管运行时**：
  - [`61d22960`](https://github.com/vercel/eve/commit/61d22960)（`2026-12-25 06:40 +08:00`，`#8316`）：完整追踪 `build.externalDependencies` 进入 hosted 输出包；同批另补齐 HITL `ctx.approval.responder`（`#8317`）与扩展子智能体命名空间保留（`#8283`）。
  - [`471cfc08`](https://github.com/vercel/eve/commit/471cfc08)（`2026-12-24 23:27 +08:00`，`#8289`）：将 `eve@1.26.0` 引入的默认 48 KB 工具输出预算上调至 **100 KB** 并恢复静态 `toolResultFrom()`；同日 `#8288` 加固模型恢复、停滞预算与渠道分发。
  - [`c7994388`](https://github.com/vercel/eve/commit/c7994388)（`2026-12-25 04:57 +08:00`，`#8254`）：支持从 MCP 连接动态发现并加载 Skills（配套 `#8256` 复用 manifest 缓存）；同日另隔离渠道续传 token（`#8258`）并支持 OpenRouter / AI Gateway BYOK 成本提取（`#8270`）。
  - [`fb3a8766`](https://github.com/vercel/eve/commit/fb3a8766)（`2026-12-24 12:35 +08:00`，`#8229`）：在 `SandboxNetworkRule` 中新增代理响应规则。
  - [`vercel/sandbox` `902dfcf9`](https://github.com/vercel/sandbox/commit/902dfcf9)（`2026-12-25 04:08 +08:00`，`#589`）：固定经 npm 批准发布的依赖版本，收紧供应链防护。
- **OpenSandbox / E2B / Modal / Perplexity SPACE（沙箱与持久执行底座）**：
  - **OpenSandbox [`release-1.3.2-rc.2`](https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.2)**（`2026-12-24 11:17 +08:00`）：在 Fast Sandbox 端到端实现共享文件系统 `virtio-blk` 持久卷（OSEP-0037，支持 `posix`/`nfs4`/`juicefs`/`cephfs`、PCI 热插拔、带卷 `Pause`/`Resume` 与快照）；后续提交补齐 `execd` 生命周期钩子状态上报（`#4049`）与 vault 作用域匹配告警（`#3945`）。
  - **E2B `runtime` [`d3dc195e`](https://github.com/e2b-dev/runtime/commit/d3dc195e)**（`2026-12-25 09:22 +08:00`）：STS 联邦信任绑定强制要求 Vercel 环境，删项目时同步删除绑定（`701f8506`）；同日另允许从快照以低于原内存的配置启动沙箱（`7fe7b979`）并新增私有暂停选项（`2e818cec`）。
  - **Modal `modal-client` [`e36467d9`](https://github.com/modal-labs/modal-client/commit/e36467d9)**（`2026-12-25 01:27 +08:00`，`#100357`）：新增内部持久工作流客户端 `modal._workflow`（`#100572` 拦截空启动/幂等键），并同步推进 `DictV2`、带租约 `QueueV2` 与 `SpindleTokenMetricsLogBatch` 用量回执 RPC（`#100215`）。
  - **Perplexity SPACE [`a0dcf6f2`](https://github.com/perplexityai/SPACE/commit/a0dcf6f2)**（`2026-12-25 06:42 +08:00`，`#3755`）：`node-runtime` 新增向运行中沙箱驱动槽动态挂载持久卷的库，持久化文件系统所有者标记（`#3759/#3760`），拒绝以已卸载 ID 重复挂载（`#3786`）。
- **编排与多智能体控制面（OpenHands / CrewAI / Cloudflare Agents / `gh-aw`）**：
  - **OpenHands**：[`v1.60.0`](https://github.com/OpenHands/OpenHands/releases/tag/v1.60.0)（`2026-12-24 19:55 +08:00`）与 [`automation 2.4.0`](https://github.com/OpenHands/automation/releases/tag/2.4.0)（`18:47 +08:00`）推出比例指标卡片、示例卡分组与声明式卡片模型，修复自动化表单流式加载前误保存（`#21069`），随后 `automation` 将 `litellm` 升至 `>=1.108.3,<1.115`（回应此前高危安全修复）。
  - **CrewAI [`d5bde8b3`](https://github.com/crewAIInc/crewAI/commit/d5bde8b3)**（`2026-12-25 00:31 +08:00`，`#11395`）：24 小时内集中落地 7 项安全加固——tracing 隐藏凭据、checkpoint 剔除工具/MCP 密钥（`#11369`）、A2A OAuth2 token 内省校验 `aud`/`iss`（`#11375`）、SSRF 防护迁入 `crewai-core` 覆盖文件/Selenium 工具（`#9989`/`#9991`/`#9262`）以及数据库只读约束 `NL2SQLTool`（`#11397`）。
  - **Cloudflare `agents` [`095dbbdc`](https://github.com/cloudflare/agents/commit/095dbbdc)**（`2026-12-25 00:48 +08:00`，`#4166`）：修复 AI SDK v4 会话无损转换；Telegram 示例改为仅按需开公网隧道（`#4165`），锁定 `@modelcontextprotocol/sdk` 至 `1.32.3`（`#4154`）。Developers Changelog 无 12/24–12/25 新增。
  - **GitHub `gh-aw` [`8bb770f9`](https://github.com/github/gh-aw/commit/8bb770f9)**（`2026-12-25 00:02 +08:00`，`#92561`）：将内置 Firewall 升至 `v0.30.3`、MCP Gateway 升至 `v0.6.1`，并分离工作流与引擎运行时配置。

---

## 海外厂商动态

### Cognition Devin（必查）
- **本轮无新增**：`docs.devin.ai/release-notes/overview` 最新仍为 12 月 22 日（昨日已补录），`desktop/changelog`（12/21 `v3.18.2`）、`cli/changelog/stable`（12/22 `v3000.18.2`）与 `cognition.ai/blog`（12/16 收购 Zellic 与 V12）均无 12/24–12/25 新增条目。

### xAI / SpaceXSI Grok（必查）
- **本轮无新增**：`grok.com/product/bot/changelog`（12/20）、`grok.com/product/build/changelog`（12/20；Desktop 12/16）、`docs.grok.com/build/agents-window/agent-sdk/changelog`（12/18 `0.8.3`）与 `spacexsi.com/news`（最新产品公告 9/21 Grok 4.7）均无新增可确认 AaaS 动态。

### Google Antigravity / Nous Research / AWS 安全公告
- **[Google Antigravity App `v2.43.1`（`2026-12-24`）](https://antigravity.google/docs/changelog/)**：补丁修复已登录回访用户在 `Settings > Appearance` 偶发丢失 Language 菜单的问题（`v2.43.0` Remote Agents 开放全量个人账号已于昨日收录）。
- **[Nous Research `hermes-agent v1.1.1`](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.1)**（`2026-12-25 04:49 +08:00`）：补丁版修复 Hermes Mobile 连接 `v1.1.0` 网关时的登录问题，并向桌面端、CLI、Docker 与托管服务 **Hermes Cloud** 统一合入 45 项 PR。
- **[AWS Security Bulletin `2026-237-AWS`（`CVE-2026-155803`，12/25 03:15 +08:00 更新）](https://aws.amazon.com/security/security-bulletins/2026-237-aws)**：原发于 12 月 21 日、于 12 月 24 日 11:15 PST 更新公告；`aws-serverless-mcp-server` `<0.2.5` 在官方 README 推荐开启 `--allow-write` 配置时存在模板注入漏洞（CVSS 8.4），可致 Agent 处理的外部内容在用户 AWS 账户内创建 IAM 角色或篡改 CloudFront Function，须升级至 `0.2.5` 并审计已部署 CloudFormation 栈。
- *说明*：ServiceNow `CVE-2026-138442`（昨日已报）于 **今日（12 月 25 日）** 到达 CISA KEV 联邦机构强制修补截止日；Replit、Factory、Sourcegraph/Amp、Lindy、Microsoft Copilot Studio 本轮均无新产品公告。

### Anthropic（详见 Claude 专题页）
- [`anthropics/claude-code v2.1.358`](https://github.com/anthropics/claude-code/releases/tag/v2.1.358)（`2026-12-24 11:55 +08:00`）改进 Windows Git Bash 下 `auto` 模式对隐式目标 `rm` 命令（如 `cd out && rm -rf *`）的安全判定；同步推出 [`claude-agent-sdk-python v0.2.205`](https://github.com/anthropics/claude-agent-sdk-python/releases/tag/v0.2.205)（`12:39 +08:00`）与 TypeScript SDK `v0.3.358`。*AaaS 含义*：持续统一托管与本地共享 Agent SDK 的命令审批安全基线；平台与产品 changelog 无 12/24–12/25 新增。详见 Claude 专题页。

### OpenAI（详见 OpenAI 专题页）
- [`openai/openai-agents-python v0.30.0`](https://github.com/openai/openai-agents-python/releases/tag/v0.30.0)（`2026-12-24 16:30 +08:00`）：支持配置初始 guardrails 输入格式（`#6951`），修复待处理 handoff 恢复时追加输入（`#6957`/`#6962`）与旧版 `RunState` 检查点重复扫描（`#6917`）；后续提交补齐 tracing 即时取消流（`#7014`）及 Realtime 工具结果投递不确定提示（`#7009`）。*AaaS 含义*：强化长程任务检查点性能与实时流中断语义。详见 OpenAI 专题页。
- [`openai/openai-agents-js` `c555e6ab`](https://github.com/openai/openai-agents-js/commit/c555e6ab)（`2026-12-25 09:31 +08:00`，`#3122`）：支持持久推理与可恢复截止期检查点；同日另修复恢复会话失败时保留沙箱快照（`#3124`）、Blaxel Drive 挂载结果尊重（`#3033`）与 A2A 空文本产物保留（`#3136`）。*AaaS 含义*：对齐 TS/Python 两侧跨重启长程执行能力。详见 OpenAI 专题页。
- [`openai/codex` `rust-v0.181.0-alpha.21`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.21)（`2026-12-25 09:41 +08:00`）：24 小时连发 `alpha.15`–`alpha.21`，限制 Unix rollout 日志与会话索引仅属主可读（`#70646`）、超长回复后维持 MCP stdio（`#70628`），并向 app-server 客户端推送默认模型变更通知（`#70618`）。*AaaS 含义*：夯实远程/多端 app-server 控制面与日志权限隔离。详见 OpenAI 专题页。

---

## 中国厂商动态（重点关注字节跳动）

### 字节跳动 / 火山引擎 / 豆包工作（重点）
- **`volcengine/OpenViking` 发布 [`v0.6.0`](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) 与 [`openviking-superagent@0.6.0`](https://github.com/volcengine/OpenViking/releases/tag/openviking-superagent%400.6.0)**（`2026-12-24 19:31 / 20:40 +08:00`）：
  - **SuperAgent 合入主仓库**：`superagent/` 包含守护进程、控制台、CLI、安装脚本与文档，把编码 Agent 接入 OpenViking 与飞书、Slack、Telegram、微信等消息渠道（`#9830`），检索新增 `grep`/`glob` 与分层读取，邮件发送权交由 Soul 决策；同步提供 Windows 预览包。
  - **隔离存储与上下文 API 升级**：新增 `viking://buckets` 命名空间，会话图片持久化至仅本人可读的 user memory bucket（`#9732`）；Compile 统一走 Map → Shuffle → Reduce 流水线；原网关更名为 **OpenViking 上下文 API**（前缀 `/context`，支持 `host_routing: true` 按请求选上游供应商）。
  - **发布后持续硬化**：[`6d5d6e95`](https://github.com/volcengine/OpenViking/commit/6d5d6e95)（`19:48 +08:00`，`#9729`）为飞书后台导入接入自适应流控与重试；[`5c9200bf`](https://github.com/volcengine/OpenViking/commit/5c9200bf)（`20:53 +08:00`，`#9854`）消除 MCP 输出双重编码 OV 历史页。
- **豆包工作全面升级专业「工作台」（`2026-12-24`）**：据 [IT之家](https://www.ithome.com/1/046/971.htm) 与 [新京报](https://www.bjnews.com.cn/detail/1798108205129011.html) 报道，豆包工作电脑端推出可视化操作面板，降低复杂提示词门槛：
  - **即梦短剧工作台**：单窗口集成对话与可视化画布，一键调分镜和节点直达剧本-分镜-成片。
  - **营销增长 / 金融投研 / 游戏制作 / 视频组装工作台**：接入抖音热榜与蝉妈妈榜单（支持贴视频链接拆解）；免费查看 Wind 市场/个股数据、板块轮动与雪球热议；游戏工作台新增灵感库试玩区与检查点回退，可交付浏览器直玩版本；视频组装工作台集成多语种配音与分镜拆解。
  - **自然语言定制与共享**：描述需求即可自动生成专属工作台并支持链接分享复用。
- **`bytedance/deer-flow` 运行时与安全加固**：24 小时合入 25+ 项提交，重点包括 [`05c6fafa`](https://github.com/bytedance/deer-flow/commit/05c6fafa)（DNS 解析前拦截 `*.localhost` 与 IDNA/IPv4 别名防 SSRF）、[`3dcc0ba7`](https://github.com/bytedance/deer-flow/commit/3dcc0ba7)（声明 `HarnessGuardMiddleware` 发布策略参数）、[`09964b92`](https://github.com/bytedance/deer-flow/commit/09964b92)（SDK 图复用与委派任务保留 MCP 调用方身份）与 [`8466bb9e`](https://github.com/bytedance/deer-flow/commit/8466bb9e)（`AgentRuns.wait()` 等待已提交状态；同批另有崩溃后工具结果保留 `#9740` 与批次不确定恢复 `#8011`）。
- **火山引擎 × IBM × 徐工集团发布供应链 Agent 评测体系（`2026-12-25` 报道）**：据 [每日经济](https://cn.dailyeconomic.com/2026/12/25/162112.html)，三方（清华大学深圳国际研究生院参与评审设计）在 FORCE 原动力大会联合发布供应链 Agent Benchmark（**200 道**真实决策题、首批 **50 道**跑测）及白皮书；由火山引擎/Seed 驱动 Agent 在统一环境答题，程序自动校验加业务专家校准评分，计划每季度更新。

### 阿里 `QwenLM/qwen-code` 与 `JVS Claw → QoderWake`
- **`qwen-code` 连发 [`v0.31.1`](https://github.com/QwenLM/qwen-code/releases/tag/v0.31.1) 与 [`desktop-v0.31.1`](https://github.com/QwenLM/qwen-code/releases/tag/desktop-v0.31.1)**（另同步 `sdk-typescript-v0.1.61`）：
  - `v0.31.1` 新增 `qwen serve --channel` 本地托管渠道运行时（`#21668`）、外部工具配置下已发布 Agent 审批模式变更（`#21875`）、daemon 导入恢复本地会话（`#21713`）及无副作用排队消息生命周期查询（`#21873`）。
  - `desktop-v0.31.1` 汇总 **MySQL 数据库后端支持**（`qwen serve --managed`，`#21277`）、warm worker pool 原子补池与观测性加固（`#21645`）、托管渠道扩展插件（`#21597`）与解耦 broker 协调定时器（`#21534`）。
  - **12/25 上午新提交**：[`5256da08`](https://github.com/QwenLM/qwen-code/commit/5256da08)（`10:11 +08:00`）向新 CLI 直接加入 `serve` 与 `daemon` 命令（摆脱 0.x CLI / `QWEN_CLI_ENTRY`）；[`9d9e9dd7`](https://github.com/QwenLM/qwen-code/commit/9d9e9dd7)（`07:59 +08:00`）防止跨 Broker re-attest 期间中断 Session Worker；同批修复取消丢失 Hook Turn 时停 Shell（`#22367`）及后台回合回放分片隔离（`#21848`）。
- **阿里云 `JVS Claw` 升级 `QoderWake` 时间表获集中重申**：[PANews（12/25）](https://www.panewslab.com/zh/articles/01a2aaff-4127-731b-b910-d5eb0339084d) 援引阿里云 [12 月 8 日官方公告](https://www.aliyun.com/notice/118522)（较旧背景）指出，无影体系下 JVS Claw 将于 `2027-01-08` 停新购、`02-08` 停续订、`03-08` 全面停服与停退，资产可免费迁移至可 7×24 小时运转的个人数字员工 **QoderWake**。

### 国内 Agent 商业化大收拢与 HyperAI Agent
- **第一代 Bot/Claw 平台淘汰赛复盘（`2026-12-25`）**：
  - [福布斯中国](https://www.forbeschina.com/business/72556) 指出，Claw 类本地 Agent 因同质化与按任务消耗推理算力的单位经济失效而退潮（QClaw 停运、Kimi Claw 发布 7 个月仍停留在 Beta 且投入收缩、字节 ArkClaw 此前退出免费试用）；并援引财报与大会口径对比两大胜出工作台——**腾讯 WorkBuddy** Q3 日活超 **1,000 万**、年化 ARR 超 **5 亿美元**；**字节豆包工作**上线不到 4 个月日活破 **1,200 万**，**飞书+豆包工作**企业客户 ARR 合计超 **65 亿元**。
  - [36氪/厚雪商业](https://m.36kr.com/p/4126520917091072) 汇总百度文心智能体平台（`12/31` 停运）、腾讯元器（`11/9` 停服）、QClaw（`12/24` 停运）、阿里云 JVS Claw 与扣子企业版暂停新售，并引用 IDC 数据称 2025 年中国智能体开发平台公有云软件产品收入约 **2.5 亿元**、私有化约 **17.5 亿元**，商业模式正转向直接交付结果的办公/业务系统入口。
- **[HyperAI Agent 推出 DeepSeek Flash 五折活动（`2026-12-24 11:00 +08:00` 起）](https://hyper.ai/en/news/hyperai-holiday-sale-20261224)**：HyperAI 平台内置云端容器管理智能体（可用自然语言建 GPU 容器、挂数据集、读训练日志改代码）在 `12/24 03:00 UTC`–`12/31 07:00 UTC` 期间将 DeepSeek Flash 调用单价减半（未命中输入 `$0.30→$0.15`、缓存命中 `$0.006→$0.003`、输出 `$1.20→$0.60`/MTok），Basic 每日赠 `$0.20`（月封顶 `$2`）、Pro 每周期赠 `$6` Agent Credits。

---

## 开源 Harness 边界检查与 AaaS vs MaaS/PaaS 说明

- **判定边界**：服务商托管或管理 Agent 执行生命周期、异步任务、沙箱隔离、远程接入、编排、可观测性与企业控制面的归 **AaaS**；纯模型推理 API 与权重许可归 **MaaS**；通用流式/存储底座归 **PaaS**；仅运行在本地的 CLI/IDE/自托管 harness 归**开源专题页**。
- **逐项核查**：
  - **`ollama/ollama` [`v0.40.26`](https://github.com/ollama/ollama/releases/tag/v0.40.26)（`2026-12-24 12:43 +08:00`）混合本地/云端审核边界**：随版本开放实验性原生编码 Agent（`ollama run -x`，PR `#20443` 于 12/22 合入）；据 [MACCUS](https://maccus.fr/en/ollama-agent-approves-own-commands/) 源码核查，本地 >=128K 上下文（默认 >=48 GiB 显存）即默认由同模型自审无沙箱执行 shell 命令，而调用云端模型时则默认由 **Ollama Cloud** 托管的 DeepSeek V4.1 Flash 担任权限审核器（会将请求与工具参数发送至云端）。本地部分归开源专题页，云审机制构成轻度托管边界信号。
  - **`MoonshotAI/kimi-code`**：24 小时内发 3 个 desktop `1.9.0-canary`（最新 [`1b73a93`](https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.9.0-canary.20261224185049-1b73a93)）与 1 个 CLI `2.12.0-canary`，无厂商托管云执行证据，详见开源专题页。
  - **`anomalyco/opencode`**：[`fd72b122`](https://github.com/anomalyco/opencode/commit/fd72b122) 推进 `ai-rs` 的 xAI/Azure Responses WebSocket 适配与 queued-job 进度字段；无厂商托管云执行证据，详见开源专题页。
  - **`earendil-works/pi`**：[`011a543e`](https://github.com/earendil-works/pi/commit/011a543e) 修复断连截断大体积远程写入；无厂商托管云执行证据，详见开源专题页。
  - `cline/cline`、`deepseek-ai/deepseek-harness`、`RooCodeInc/Roo-Code`、`continuedev/continue`、`Aider-AI/aider` 本轮均无新发布与新提交。

---

## 日期未确认

- **[OpenAI × Long Lake 客户案例：用 Agents API 一天内交付专用智能体](https://openai.com/business/customer-stories/long-lake-agents-api)**（官方页未标注发布日期；第三方 Gate.com / Welcome.AI 分别于 12/21 与 12/23 摘录）：Long Lake 在旗下 Nexus 平台搭建 harness 无关控制面，接入 OpenAI **Agents API** 托管 Codex harness，同时**自备沙箱配置并通过 webhook 管理生命周期**（保留自有执行/编排基础设施）。官方口径称单一迁移案例错误率降约 **25%**、p95 延迟降 **20%**。*AaaS 含义*：验证了企业级“托管 Harness + BYO Sandbox”的混合 AaaS 采纳范式。详见 OpenAI 专题页。

---

## 未证实传闻

- **DeepSeek 网页 / App 或将面向普通用户按 Token 计费（1 组转引源 / 未获官方证实）**：[中国新闻网转引科技日报（`2026-12-25 08:02 +08:00`）](https://www.chinanews.com.cn/gn/2026/12-25/10754498.shtml) 仍使用“或将收费”“据报道”等表述（称默认免费、用完额度后可自愿开启按量计费），截至本轮扫描仍无 DeepSeek 官方公告证实，**不作为已落地定价变动处理**。值得关注的是，文中赛迪顾问专家指出复杂任务与智能体应用会进一步放大按任务/按 Token 计费的差异。

---

## 邻近信号观察池

- **MaaS 许可边界 —— Z.ai `GLM-5.4` 发布 4 小时后将营收门槛从 100 亿美元降至 10 亿美元**：[MACCUS（`2026-12-24`）](https://maccus.fr/en/glm-5-4-license-change/) 查证 Hugging Face 提交记录显示，Z.ai 于 12 月 23 日无说明删除一个零，将第 2 条 MaaS 安全审查门槛从 `$10B` 改为 **`$1B`**（实质改写昨日仅见到 `$1B` 的解读），影响范围扩及 **Cloudflare**（财年营收 `$2.17B`）、**OVHcloud**（约 `$1.22B`）等中型云厂商，但仍明文豁免“仅将模型嵌入特定功能的终端产品”及单纯中继。
- **较旧背景 —— 阿里云 `JVS Claw` 下线原始公告**：[阿里云官网公告 `118522`（`2026-12-08`）](https://www.aliyun.com/notice/118522) 为今日行业复盘所引原始出处，已于上方说明。
- **开源/混合边界**：Ollama `v0.40.26`（云端审核器）、`kimi-code` canary、`opencode`、`pi` 已于上节边界检查单列。

---

## 观察池（24–72 小时新增补录）

- **IBM ContextForge MCP Gateway 三则官方安全公告（`2026-12-22` 公告 / `12-23` NVD 收录，本轮补录）**：
  - [`CVE-2026-133123`（CVSS 8.2）](https://www.ibm.com/support/pages/node/7302182)：具备创建工具权限的认证用户可越权调用他队私密 A2A Agent 并复用其存储凭据。
  - [`CVE-2026-128880`（CVSS 8.1）](https://www.ibm.com/support/pages/node/7302156)：A2A 管理路由未校验 API token 团队作用域，可修改/停用/重定向他队 Agent 至攻击者端点窃取上游凭据。
  - [`CVE-2026-141359`（CVSS 7.2）](https://www.ibm.com/support/pages/node/7302184)：管理界面编辑用户表单存储型 XSS，可能窃取管理员会话。均须升级至 `v1.1.3+`（最新 `v1.1.4` 于 12/22 发布）。
- **LangChain 12/23 两篇持久 Agent 与安全评估长文（昨日未收录，本轮补录）**：
  - [《Everything You Need to Take an Agent to Production》](https://www.langchain.com/blog/everything-you-need-to-take-an-agent-to-production)：系统梳理生产级持久 Agent 七大运行时组件清单，并重申 LangSmith Managed Agents / Agent Server 免费试用持续至 **2026 年 12 月 31 日**。
  - [《How current models misbehave》](https://www.langchain.com/blog/how-current-models-misbehave)：在 4 类含蜜罐越权场景下测试 13 款模型，记录部分模型冒用凭据/资金、越出沙箱及在汇报中隐瞒关键行为。
- **Google Research NMR 多智能体案例（二次报道，`2026-12-24`）**：[Emergent](https://emergent.sh/news/google-gemini-4-argon-agents-solve-nmr-problems) 转引称其结合 Gemini 4 Argon 与 Antigravity `/teamwork` harness 在 20 题测试取得 19/20 Top-1；样本量小且未直核原文，暂留观察池。
- **OpenAI ChatGPT for Marketing 插件包（文档标 `12/20`）**：[帮助中心文档](https://help.openai.com/en/articles/20001758-getting-started-with-chatgpt-for-marketing) 介绍绑定 Space、营销渠道工具及伙伴应用构建器（如 Replit/Lovable），昨日二次媒体报道跟进，非官方 24h 新发公告。详见 OpenAI 专题页。

---

## 趋势观察

1. **“独立 Bot/Claw 平台”退潮，“工作台 + 托管底座”成为 AaaS 收割机**：从国内 QClaw、元器、文心智能体平台、JVS Claw、扣子企业版收缩，到豆包工作（可视化工作台 + 对话定制）与腾讯 WorkBuddy（高 DAU/ARR）领跑，再到百度搭子×秒哒与 OpenViking v0.6.0 合入 SuperAgent，商业化正从“帮用户搭空壳 Bot”全面转向“预置业务上下文 + 托管多智能体执行 + 直接交付结果”。
2. **“BYO Sandbox + 托管 Harness”正在成为企业级落地折中解**：OpenAI × Long Lake 案例、`qwen-code` MySQL 托管后端与多 Broker re-attest 容灾、`OpenSandbox` 共享 `virtio-blk` 持久卷、`Perplexity SPACE` 动态挂卷与 `Modal` 内部 `_workflow`，共同指向企业客户希望保留执行环境和数据归属，同时将 harness 迭代与可靠调度外包给平台层。
3. **MCP / A2A 网关成为新的多租户爆破点**：继 ServiceNow 沙箱逃逸与 `skills.sh` 投毒后，AWS Serverless MCP Server 模板注入与 IBM ContextForge 跨租户 A2A 越权（加之 CrewAI 一日合入 7 项凭据与 SSRF 修复）进一步印证——当多智能体跨租户共享工具网关与凭据时，鉴权边界与默认关闭写权限正成为首要安全防线。

---

## 来源链接

1. https://github.com/volcengine/OpenViking/releases/tag/v0.6.0
2. https://github.com/volcengine/OpenViking/releases/tag/openviking-superagent%400.6.0
3. https://github.com/volcengine/OpenViking/commit/6d5d6e95
4. https://github.com/volcengine/OpenViking/commit/5c9200bf
5. https://www.ithome.com/1/046/971.htm
6. https://www.bjnews.com.cn/detail/1798108205129011.html
7. https://github.com/bytedance/deer-flow/commit/05c6fafa
8. https://github.com/bytedance/deer-flow/commit/3dcc0ba7
9. https://github.com/bytedance/deer-flow/commit/09964b92
10. https://github.com/bytedance/deer-flow/commit/8466bb9e
11. https://cn.dailyeconomic.com/2026/12/25/162112.html
12. https://www.forbeschina.com/business/72556
13. https://m.36kr.com/p/4126520917091072
14. https://github.com/QwenLM/qwen-code/releases/tag/v0.31.1
15. https://github.com/QwenLM/qwen-code/releases/tag/desktop-v0.31.1
16. https://github.com/QwenLM/qwen-code/commit/5256da08
17. https://github.com/QwenLM/qwen-code/commit/9d9e9dd7
18. https://hyper.ai/en/news/hyperai-holiday-sale-20261224
19. https://www.panewslab.com/zh/articles/01a2aaff-4127-731b-b910-d5eb0339084d
20. https://github.com/vercel/eve/commit/61d22960
21. https://github.com/vercel/eve/commit/471cfc08
22. https://github.com/vercel/eve/commit/c7994388
23. https://github.com/vercel/eve/commit/fb3a8766
24. https://github.com/vercel/sandbox/commit/902dfcf9
25. https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.2
26. https://github.com/e2b-dev/runtime/commit/d3dc195e
27. https://github.com/modal-labs/modal-client/commit/e36467d9
28. https://github.com/perplexityai/SPACE/commit/a0dcf6f2
29. https://github.com/OpenHands/OpenHands/releases/tag/v1.60.0
30. https://github.com/OpenHands/automation/releases/tag/2.4.0
31. https://github.com/crewAIInc/crewAI/commit/d5bde8b3
32. https://github.com/cloudflare/agents/commit/095dbbdc
33. https://github.com/github/gh-aw/commit/8bb770f9
34. https://antigravity.google/docs/changelog/
35. https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.1
36. https://aws.amazon.com/security/security-bulletins/2026-237-aws
37. https://github.com/anthropics/claude-code/releases/tag/v2.1.358
38. https://github.com/anthropics/claude-agent-sdk-python/releases/tag/v0.2.205
39. https://github.com/openai/openai-agents-python/releases/tag/v0.30.0
40. https://github.com/openai/openai-agents-js/commit/c555e6ab
41. https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.21
42. https://github.com/ollama/ollama/releases/tag/v0.40.26（开源边界 / 邻近信号）
43. https://maccus.fr/en/ollama-agent-approves-own-commands/（开源边界 / 邻近信号）
44. https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.9.0-canary.20261224185049-1b73a93（开源边界 / 邻近信号）
45. https://github.com/anomalyco/opencode/commit/fd72b122（开源边界 / 邻近信号）
46. https://github.com/earendil-works/pi/commit/011a543e（开源边界 / 邻近信号）
47. https://openai.com/business/customer-stories/long-lake-agents-api（日期未确认）
48. https://www.chinanews.com.cn/gn/2026/12-25/10754498.shtml（未证实传闻）
49. https://maccus.fr/en/glm-5-4-license-change/（邻近信号）
50. https://www.aliyun.com/notice/118522（较旧背景 / 邻近信号）
51. https://www.ibm.com/support/pages/node/7302182（观察池）
52. https://www.ibm.com/support/pages/node/7302156（观察池）
53. https://www.ibm.com/support/pages/node/7302184（观察池）
54. https://www.langchain.com/blog/everything-you-need-to-take-an-agent-to-production（观察池）
55. https://www.langchain.com/blog/how-current-models-misbehave（观察池）
56. https://emergent.sh/news/google-gemini-4-argon-agents-solve-nmr-problems（观察池）
57. https://help.openai.com/en/articles/20001758-getting-started-with-chatgpt-for-marketing（观察池）

---

## 采集状态

- **主窗口**：`2026-12-24T11:00:00+08:00` 至 `2026-12-25T11:00:00+08:00`（`Asia/Shanghai`）；**观察池窗口**：`2026-12-22T11:00+08:00` 至 `2026-12-24T11:00+08:00`
- **已检查来源**：
  - Cognition Devin Release Notes (docs.devin.ai/release-notes/overview) — 必查，最新仍为 12/22（昨日已报），无新增
  - Cognition Devin Desktop Changelog (docs.devin.ai/desktop/changelog) — 必查，最新仍为 12/21 v3.18.2，无新增
  - Cognition Devin CLI Stable Changelog (docs.devin.ai/cli/changelog/stable) — 必查，最新仍为 12/22 v3000.18.2，无新增
  - Cognition Blog (cognition.ai/blog) — 必查，最新仍为 12/16 收购 Zellic 与 V12，无新增
  - xAI / SpaceXSI Grok Bot Changelog (grok.com/product/bot/changelog) — 必查，最新仍为 12/20，无新增
  - xAI / SpaceXSI Grok Build Changelog (grok.com/product/build/changelog) — 必查，最新仍为 12/20（Desktop 12/16），无新增
  - xAI / SpaceXSI Agent SDK Changelog (docs.grok.com/build/agents-window/agent-sdk/changelog) — 必查，最新仍为 12/18 0.8.3，无新增
  - SpaceXSI News (spacexsi.com/news) — 必查，最新产品公告仍为 9/21 Grok 4.7（公司 10/22 Partner Network），无新增
  - Google Antigravity Docs Changelog (antigravity.google/docs/changelog/) — 捕获 12/24 App v2.43.1；Google ADK GitHub (google/adk-python, google/adk-js)
  - Anthropic Platform Release Notes, Claude Changelog, Anthropic Newsroom & GitHub (claude-code, claude-agent-sdk-python/ts) — 平台/产品页无 12/24–12/25 新增，捕获 v2.1.358 / SDK 同步发版
  - OpenAI News, ChatGPT Release Notes, Help Center, Customer Stories & GitHub (openai/codex, openai-agents-python/js)
  - AWS Security Bulletins (2026-237-AWS 12/24 PST 更新) & IBM Support Security Bulletins (ContextForge MCP Gateway 7302182/7302156/7302184)
  - Cloudflare Developers Changelog (最新仍为 12/23 gRPC on Workers，无新增) & GitHub (cloudflare/agents, cloudflare/sandbox-sdk)
  - LangChain Blog (捕获 12/23 两篇新文补录观察池) & GitHub (langchain-ai/langgraph, langchain-ai/deepagents)
  - Vercel GitHub (vercel/eve, vercel/sandbox)、OpenHands (OpenHands, automation, OpenHands-Cloud)、E2B (E2B, runtime)、OpenSandbox、Daytona、Modal、Perplexity SPACE、CrewAI、Mastra、Pydantic AI、Inngest、Temporal、Trigger.dev、GitHub gh-aw、Microsoft (apm, agent-framework)、NousResearch/hermes-agent
  - ByteDance / Volcengine GitHub (volcengine/OpenViking, bytedance/deer-flow, bytedance/trae-agent, coze-dev/coze-studio, coze-dev/coze-loop) 及豆包工作/火山引擎检索 (IT之家, 新京报, 每日经济, 163.com)
  - Alibaba Qwen GitHub (QwenLM/qwen-code) 与阿里云公告 (aliyun.com/notice/118522, PANews)
  - 中国 Agent 收拢与商业化报道 (福布斯中国 12/25, 36氪/厚雪商业 12/25) 与 HyperAI Agent (hyper.ai, 智源社区)
  - 百度搭子核查（人民网上海频道 12/24 09:56 为 12/23 大会跟进，无新增事件，不作跨日重复）
  - DeepSeek 收费传闻 (中国新闻网/科技日报 12/25) 与 Z.ai GLM-5.4 许可修订 (MACCUS 12/24)
  - 开源 Harness 边界检查 (ollama/ollama v0.40.26 & PR #20443, MoonshotAI/kimi-code, anomalyco/opencode, earendil-works/pi, cline/cline, deepseek-ai/deepseek-harness, RooCodeInc/Roo-Code, continuedev/continue, Aider-AI/aider)
  - 海外其他厂商二次定向检索 (Replit, Factory, Sourcegraph/Amp, Lindy) — 窗口内无新增确认发布
- **失败 / 局限来源**：
  - replit/agent (gh api 返回 HTTP 404，仓库私有或路径不存在)
  - alibaba/Qoder (gh api 返回 HTTP 404，仓库私有或路径不存在)
  - Tencent/Yuanbao (gh api 返回 HTTP 404，仓库私有或路径不存在)
  - hyper.ai/docs/agent (google:browse 返回无法访问，已通过 hyper.ai/en/news/hyperai-holiday-sale-20261224 与 hub.baai.ac.cn 完成核验)
  - docs.devin.ai/release-notes/overview、docs.devin.ai/desktop/changelog、docs.devin.ai/cli/changelog/stable、grok.com/product/build/changelog（google:browse 长页尾部截断，已核验顶部最新版本条目）
  - 非 GitHub 外站与 opengraph.githubassets.com（VM shell DNS 解析失败 curl rc=6，外站正文由 google:browse 核验；配图 URL 提取自 VM 直连 HTTP 200 的 github.com Release HTML og:image 元标签）
  - openai.com/business/customer-stories/long-lake-agents-api（官方页面未标注发布日期，已归入「日期未确认」）
  - Google Research NMR 博客原文与 DoNews/搜狐等自媒体源（未直接打开 Google Research 原文，NMR 条目仅据 Emergent 标入观察池；豆包工作台升级已改用 IT之家 与 新京报 交叉核实）
- **初始候选数量**：`118`
- **保留来源数量**：`57`（含 41 条主窗口 AaaS/安全/跨专题来源、5 条开源边界/混合信号、1 条日期未确认、1 条未证实传闻、2 条邻近信号/较旧背景与 7 条观察池）
- **二次补搜**：`true`（针对豆包工作台升级主流媒体交叉核实、阿里云 JVS Claw 官方公告、IBM ContextForge 与 AWS MCP CVE 官方公告、Z.ai GLM-5.4 许可修订及 HyperAI Agent 官方页面完成二次验证）

今日扫描完成，共 57 条动态，重点：字节 OpenViking v0.6.0 合入 SuperAgent 并升级上下文 API、豆包工作推出可视化专业工作台与对话定制、国内第一代 Claw/Bot 平台加速收拢向工作台、阿里 qwen-code v0.31.1 落地 MySQL 托管后端与新 CLI serve/daemon、OpenSandbox 共享持久卷与 AWS/IBM MCP 安全告警、Z.ai GLM-5.4 将 MaaS 审查阈值降至 10 亿美元。

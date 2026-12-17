---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-17T00:00:00+08:00"
updatedAt: "2026-12-17T11:24:03+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "MiniMax OpenAgentCore v0.14.0：推出无凭据可分享 Agent Templates"
featuredUrl: "https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.14.0"
featuredSummary: "支持将 Agent 配置、环境与技能打包为不含密钥与空间 ID 的 JSON 模板供跨团队导出导入复用；同日 v0.7.1 新增一键 oac 客户端。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-16T17:14:16Z"
featuredTags: ["AaaS","MiniMax","OpenAgentCore","Docker沙箱","中国厂商"]
featuredImage: "https://raw.githubusercontent.com/MiniMax-AI/OpenAgentCore/main/docs/assets/banner.jpg"
featuredImageAlt: "MiniMax OpenAgentCore 托管 Agent 与 Docker 沙盒架构横幅"
featuredImageCaption: "MiniMax OpenAgentCore 2026-12-16 密集更新至 v0.14.0，补齐 Docker 代理零明文密钥与无凭据模板分发"
tags:
  - "阿里"
  - "安全红队"
  - "百度"
  - "并发控制"
  - "并购"
  - "插件生态"
  - "成本治理"
  - "持久执行"
  - "存储基座"
  - "单租户"
  - "调度与沙盒"
  - "定价促销"
  - "定时任务"
  - "豆包工作"
  - "多Agent编排"
  - "多Agent治理"
  - "飞书"
  - "飞书集成"
  - "观察池"
  - "缓存优化"
  - "火山引擎"
  - "开源边界"
  - "可观测性"
  - "邻近信号"
  - "零信任Vault"
  - "企业计费"
  - "企业控制面"
  - "企业落地"
  - "企业治理"
  - "千问办公"
  - "日期未确认"
  - "融资并购"
  - "沙盒安全"
  - "商业化"
  - "商业化停服"
  - "算力策略"
  - "腾讯"
  - "托管会话"
  - "托管执行"
  - "托管状态"
  - "文心智能体平台"
  - "行业生态"
  - "行业整合"
  - "异步编码"
  - "异步修复"
  - "远程工作区"
  - "云浏览器"
  - "云沙盒"
  - "云沙盒稳定性"
  - "智谱"
  - "中国厂商"
  - "字节跳动"
  - "A2A"
  - "AaaS"
  - "AaaS评测"
  - "ACP"
  - "ADK"
  - "Agent"
  - "Agent安全"
  - "Agent记忆"
  - "Agent评测"
  - "AgentCore"
  - "Agentic Autofix"
  - "AI Scan"
  - "AI同事"
  - "AICC机密计算"
  - "Antigravity"
  - "AWS"
  - "Browserbase"
  - "BytePlus"
  - "Checkpoint"
  - "Cline"
  - "Cline Cloud"
  - "Cloud Agent"
  - "Cloud Agents"
  - "Cloudflare"
  - "cloudflare-os"
  - "Cloudroom"
  - "Cognition"
  - "Copilot Cowork"
  - "Copilot Studio"
  - "Coze"
  - "CrewAI"
  - "Cursor"
  - "Daemon"
  - "DeepAgents"
  - "DeepSeek"
  - "deer-flow"
  - "Devin"
  - "Docker沙箱"
  - "E2B"
  - "E2B兼容"
  - "eve"
  - "FORCE2026"
  - "Gemini for business"
  - "GitHub"
  - "GitHub Copilot"
  - "Google"
  - "Google Chat"
  - "Grok"
  - "Grok Bot"
  - "Grok Build"
  - "GUI"
  - "Harbor Hub"
  - "Harness"
  - "HarnessAgent"
  - "LangChain"
  - "LangGraph"
  - "LangGraph Platform"
  - "MaaS"
  - "MaaS路由"
  - "Managed Agent"
  - "Managed Agents"
  - "Manifest"
  - "Marketing Cloud"
  - "Mastra"
  - "MCP"
  - "MCP Apps"
  - "Microsoft"
  - "MiniMax"
  - "OIDC"
  - "Open-SWE"
  - "OpenAgentCore"
  - "OpenHands"
  - "OpenViking"
  - "OpsHarness"
  - "Postgres"
  - "Qoder"
  - "Qoder CN"
  - "Qwen Code"
  - "Replit"
  - "Salesforce"
  - "Sessions"
  - "SRE"
  - "Stagehand"
  - "Strands"
  - "Swarm"
  - "Titanium"
  - "TRAE"
  - "Vault"
  - "Vercel"
  - "WorkBuddy"
  - "xAI"
  - "Xcode"
  - "ZCode"
---

## 重点动态

过去 24 小时（北京时间 `2026-12-16 11:00` 至成稿时刻）全球 AaaS（Agent-as-a-Service）行业出现**基础设施洗牌与商业托管分水岭**：

- **Replit 收购 Cline 并立刻关停 Cline Cloud**：Replit 宣布完成迄今最大规模收购拿下 [Cline](https://replit.com/news/replit-acquires-cline)（估值约 [1.1 亿美元](https://dealroom.co/news/182535-replit-buys-cline-in-its-largest-deal-near-a-110m-valuation/)），同时官方自 `2026-12-16` 起[立即停止新注册并废弃 Cline Cloud 任务](https://docs.cline.bot/joining-replit)，2027 年 1 月 15 日关停 ClinePass 与 Desktop 托管连接器，开源客户端全面回归 BYOK 与本地模型（`详见开源专题页`）。
- **字节跳动 FORCE 2026 集中亮剑 AaaS**：火山引擎正式发布全托管 [Managed Agents](https://m.sohu.com/a/1115810730_129720)（公测已累计 1 万+付费客户、1000 万+ Session，单企日调超 200 万 Agent）；[豆包工作](https://www.guancha.cn/CaiJing/2026_12_16_912662.shtml) DAU 突破 1200 万并与飞书实现超 65 亿元企业 ARR。
- **Grok Build 企业控制面重磅升级**：SpaceXSI 推出 [Windows 云端代理 Beta、声明式环境与出站 HTTP secrets 代理隔离](https://grok.com/news/grok-build-enterprise-updates) 及 [单租户专有 AWS/VPC 部署](https://docs.grok.com/grok-bot/single-tenant)。
- **编码与办公云端治理全面深化**：[Cognition 宣布收购 Zellic 与自主漏洞代理 V12](https://cognition.com/blog) 加码代码红队修复闭环；Google Workspace 为存量企业版开启 [Gemini for business](https://workspaceupdates.googleblog.com/2026/12/bringing-gemini-agent-and-new-admin-controls-to-Google-Workspace-Business-plans.html) 并开放 [Antigravity /swarm 与 Orchestrator 企业配额管控](https://cloud.google.com/blog/topics/developers-practitioners/run-swarm-and-orchestrator-in-antigravity-as-a-team)；Cloudflare 推出沙盒零接触的 [federated_credentials 与 oidc_tokens 绑定](https://blog.cloudflare.com/oidc-workers-bindings/)；Vercel 发布支持 `World` 持久执行的 [HarnessAgent v2](https://vercel.com/changelog/harnessagent-v2-durable-execution)。
- **国内市场显性收敛与安全分层**：[百度文心智能体平台确认 12 月 31 日停服并入“百度一镜”](https://huacheng.gz-cmc.com/pages/2026/12/16/8324fb0362a34e37b5bb6244ac1e9a79.html)，第一代低代码 C 端智能体商店集体退场；[腾讯 WorkBuddy 企业版上线国内首个 AICC 机密计算模型](https://www.pingwest.com/w/320803)并入驻[微信小店送礼](https://www.geekpark.net/news/375499)；[MiniMax OpenAgentCore](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.14.0) 单日连发多版本补齐 Docker 代理注入密钥与可分享模板。

<figure class="source-image">
  <a href="https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.14.0"><img src="https://raw.githubusercontent.com/MiniMax-AI/OpenAgentCore/main/docs/assets/banner.jpg" alt="MiniMax OpenAgentCore 托管 Agent 与 Docker 沙盒架构横幅" loading="lazy" /></a>
  <figcaption><a href="https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.14.0">MiniMax OpenAgentCore 2026-12-16 密集更新至 v0.14.0，补齐 Docker 代理零明文密钥与无凭据模板分发</a></figcaption>
</figure>

---

## 远程/云端 Agent 执行（Devin 与 xAI/Grok 专项及沙盒）

### 1. Cognition Devin 专项核查

- **重点新增 — 收购安全研究机构 Zellic 与自主漏洞 Agent V12**：Cognition 于 12 月 16 日在[官方博客](https://cognition.com/blog)宣布收购知名漏洞审计机构 Zellic（客户含 Zcash、Solana Foundation、Polymarket）及其自研自主应用安全代理 **V12**。据 [TechCrunch](https://techcrunch.com/2026/12/16/cognition-acquires-zellic-its-second-cyber-acquisition-in-as-many-months/) 与 [Unite.AI](https://www.unite.ai/cognition-to-acquire-zellic-and-v12-to-expand-devin-security/) 报道，这是 Cognition 自 10 月 28 日收购 Corridor 以来不到两个月内的第二笔安全并购；源于 DARPA AIxCC 研究的 V12 过去半年已向超 100 家组织披露漏洞并曾独自赢得 250 万美元安全奖金。收购后双方将直接强化 `Devin Security` 与 12 月 7 日刚 GA 的 `Devin Red Teaming`——先由并行验证代理在授权线上环境复现漏洞，再由 Security Bot 自动提交修复 PR 并复测关闭，使云端编码平台向“自主生成 + 自主攻防验证 + 自动补丁”纵向一体化演进。
- **其余官网核查结果（无新增）**：核查 `devin.ai/blog`（最新仍为 12-14 *Outcomes and Budgets*）、`docs.devin.ai/release-notes/overview`（最新 12-14）、`docs.devin.ai/cli/changelog/stable`（最新 12-09 `v3000.17.16`）与 `devin.ai/pricing`（Free \$0 / Pro \$20 / Max \$200 / Teams \$80 含单人 150 并发上限），均**无新增**；`status.devin.ai/` 抓取受阻已记入失败源。

### 2. xAI / Grok / Cursor 专项核查

- **Grok Build 企业控制面大更新**：SpaceXSI 于 12 月 16 日发布《[Grok Build enterprise updates: Windows VMs, custom RBAC, and more](https://grok.com/news/grok-build-enterprise-updates)》，全部能力即日面向付费计划推送：
  1. **Cloud agents on Windows（Beta）**：支持为 `.NET Framework` 服务与 Windows 桌面软件拉起专属 Windows 云端虚拟机并配合计算机操控验证 UI（macOS VM 预告将至）；
  2. **声明式环境与 7× 增量构建**：使用 `.cursor/environment.json` 将依赖与启动脚本纳入代码 PR 审查（可通过 `/env-setup` 迁移旧磁盘快照），背景重建复用基线使内部环境重构提速最高 7 倍；
  3. **组织与团队 Base Config**：管理后台统一维护所有云端沙盒继承的基础安装脚本；
  4. **HTTP secrets 零暴露隔离**：沙盒内仅持占位符，真实凭证由出站代理在校验域名白名单后注入，防止泄露进日志或提交记录；
  5. **Agentic settings 聊天改配置**：管理员可在对话内要求 Agent 变更消费上限或关闭个人 API Key，变更卡片经行内审批后落入审计日志（Privacy Mode 与网络出站限制仍禁止 Agent 修改）；
  6. **Project API 与自定义 RBAC**：开放 `POST https://api.cursor.com/v1/projects` 从工单或 CI 编程式派发多代理协作任务，并支持组织/团队级细粒度自定义角色与 CSV/API 批量分配。
- **Grok Bot & Grok Build 单租户部署文档上线**：SpaceXSI 于 12 月 16 日更新《[Single tenant deployment](https://docs.grok.com/grok-bot/single-tenant)》文档，确认企业客户可租用独立 AWS 账号与 VPC 运行完整 Grok Bot / Grok Build 栈（含 Cloud Agents、Okta/Entra IdP、AWS PrivateLink、客户托管加密密钥及 JIT 审计运维接入，Build 工具调用亦可落回客户自托管机器；单租户暂不支持移动端连接）。
- **Grok Bot 产品、状态页与托管 MCP 生态**：
  - [TeslaNorth 12 月 16 日报道](https://teslanorth.com/2026/12/16/grok-bot-tickets-phone-calls/)称 Grok Bot 在 X（`@bot`）展示聊天结账一键购票并向加拿大、英国扩展电话拨号与实时转录，但官方 `grok.com/product/changelog`、`grok.com/product/bot/changelog`（停在 12-14 `1.11.3`）、`grok.com/product/build/changelog`（12-10）、`grok.com/product/api/changelog`（09-30）、`docs.grok.com/developers/release-notes`（12-14）及 `cursor.com/changelog`（12-07）均**无新增**。
  - GitHub 生态：`cursor/plugins` 连续合入 4 笔托管 MCP 插件 PR——[PR #1559](https://github.com/cursor/plugins/pull/1559)（10 个托管 MCP）、[PR #1560](https://github.com/cursor/plugins/pull/1560)（7 个托管 MCP）、[PR #1561](https://github.com/cursor/plugins/pull/1561)（Opendoor 托管 MCP）与 [PR #1562](https://github.com/cursor/plugins/pull/1562)（Expedia）；`xai-org/plugin-marketplace` 仅合并例行每日 Pin 更新（`#2754`），`xai-sdk-ts` / `xai-sdk-python` **无新增**。
  - 状态与稳定性：[`status.cursor.com/`](https://status.cursor.com/) 与 [`status.x.ai/`](https://status.x.ai/) 均显示全系统绿色 `No active incidents`；但论坛新增 [`#180870`](https://forum.cursor.com/t/grok-bot-computer-frozen-since-dec-14-disk-space-critically-low-ticket-t-m52919/180870)，一位香港用户的 Grok Bot 云电脑因 4 小时内写入近 95GB 未入快照的临时缓存导致磁盘爆满冻结，官方核实 17GB 快照完整后协助通过 Reset 恢复，暴露出共享盘持久云电脑的磁盘配额与告警机制仍待完善。

### 3. 通用托管沙盒与执行控制面进展

- **Vercel 持久执行与调度增强**：[HarnessAgent v2](https://vercel.com/changelog/harnessagent-v2-durable-execution) 基于轻量级 `World` 规范（支持 Vercel、Postgres 与本地）落地崩溃恢复、跨进程 `prompt()`/`steer()`/`cancel()`、多租户隔离、MCP 接入与 `sandboxConfig.trustPolicy` 工作区信任管控，并原生适配 Claude Code、Codex、`fx`、OpenCode 与 Pi；[`vercel/eve`](https://github.com/vercel/eve/releases/tag/eve%401.18.0) 连发 `eve@1.17.0`/`eve@1.18.0` 与 [`@eve/self-improvement@0.6.0`](https://github.com/vercel/eve/releases/tag/%40eve/self-improvement%400.6.0)，支持可读写的动态定时任务、每 75 秒刷新 Slack 活跃状态、工作流取消即刻释放沙盒租约（`#7973`）以及基于会话转录的交互摩擦归因。
- **Cloudflare 沙盒零接触凭证**：[Cloudflare Workers](https://blog.cloudflare.com/oidc-workers-bindings/) 开放测试 `federated_credentials`（内置 AWS、Google Cloud、Anthropic、OpenAI）与 `oidc_tokens`，将 OIDC 签名、令牌换取、域名白名单校验及 302 剥离全部放在 Worker Isolate 之外执行，即使沙盒内遭遇恶意依赖或提示词注入也无法读出任何静态密钥或短期 JWT（底层安全边界对比见 `详见开源专题页`）。
- **E2B、Browserbase 与框架级安全**：E2B 推出首个 [AWS Strands 官方沙盒包 `strands-e2b v0.1.0`](https://github.com/e2b-dev/strands-e2b/releases/tag/v0.1.0) 并更新 `@e2b/adk@0.1.4` 与核心 `runtime` 快照删除性能；Browserbase Stagehand 发布 [`browse@0.12.0`](https://github.com/browserbase/stagehand/releases/tag/browse%400.12.0) 开放 `--size regular|large|xlarge` 云端浏览器规格，并以 [PR #3705](https://github.com/browserbase/stagehand/pull/3705)/`#3696` 拆大决策请求；Mastra 合并 [PR #33395](https://github.com/mastra-ai/mastra/pull/33395)、[PR #33386](https://github.com/mastra-ai/mastra/pull/33386) 与 [PR #33726](https://github.com/mastra-ai/mastra/pull/33726)，实现转发凭据前校验签名 Vault 会话、Postgres 持久化及 `AcpAgent` 会话参数暴露；Cloudroom 在 [`core-v0.1.163`](https://github.com/davidondrej/cloudroom/releases/tag/core-v0.1.163) 与 [`gui-v206`](https://github.com/davidondrej/cloudroom/releases/tag/gui-v206) 修复长线程卡死、增加子 Agent 重启通知父节点与隐藏屏幕密钥的 Streamer 模式；LangChain 侧发布 [`langgraph 1.3.4`](https://github.com/langchain-ai/langgraph/releases/tag/1.3.4)、更新 [Helm #1486](https://github.com/langchain-ai/helm/pull/1486) 导出空闲 Agent Server 节点日计费，并在 [DeepAgents #8557](https://github.com/langchain-ai/deepagents/pull/8557) 明确多 Agent 结果归属、在 [Open-SWE](https://github.com/langchain-ai/open-swe/commit/31e8a4fa662efafb02a319725b3eaccf8d7bedae) 按线程固定共享记忆以防 Prompt Cache 抖动；[OpenHands #20774](https://github.com/OpenHands/OpenHands/pull/20774) 则支持新建项目时直接选择既有服务端目录。

---

## 海外厂商动态

- **Replit 收购 Cline 并全面关停 Cline Cloud（AaaS 商业化标志性收缩）**
  - **并购全貌**：[Replit 官方](https://replit.com/news/replit-acquires-cline)（估值据 [Dealroom](https://dealroom.co/news/182535-replit-buys-cline-in-its-largest-deal-near-a-110m-valuation/) 报道近 1.1 亿美元）于 12 月 16 日收购拥有超 1500 万下载量、10 万+ DAU、服务三星/SAP/Oracle 的 Cline 团队，以补齐 Replit 继 Chroma、Resonate、Atta 之后的本地/私有云企业侧 Agent Harness 拼图，与 10 月末上线的 **Replit Cloud Agents** 协同扩张。
  - **托管业务清退时间表**：据 [Cline 官方退场文档](https://docs.cline.bot/joining-replit)，**12 月 16 日**起关闭新账号注册与额度充值、暂停自动续费、**立即废弃 Cline Cloud 异步任务**（不可新建且旧云端会话从客户端隐藏）并对有效 Cline Teams 自动全额退款；**2027 年 1 月 15 日**起彻底停止 Cline Credits、ClinePass（赠送 1 个月 Replit Pro 体验券）及 Cline Desktop 内 Gmail 等托管连接器；**2027 年 2 月 12 日**前删除账户数据。客户端维持 Apache-2.0 开源并全面转向 OpenRouter / Vercel AI Gateway BYOK 与本地模型（`详见开源专题页`）。
- **GitHub Copilot & Security Agents 密集落地异步化与规模管控**
  - [Copilot app 公测 MCP Apps](https://blog.github.com/changelog/2026-12-16-mcp-apps-in-ghcp-app-public-preview/)（对话与侧栏直接交互 Datadog/Excalidraw 等组件）；
  - [REST API 批量指派 Agentic Autofix](https://blog.github.com/changelog/2026-12-16-assign-code-scanning-alerts-to-agentic-autofix-with-github-rest-api/) 允许向 `/code-scanning/agentic-autofixes` 单次提交最多 25 条告警（`202 Accepted` 异步排队）；
  - [仓库周度定时 AI Scan](https://blog.github.com/changelog/2026-12-16-code-scanning-automatic-triggers-for-full-repo-ai-scans-public-preview/) 公测，自动按周扫描默认分支并计入 Code Security AI Credits 与 Actions 时长；
  - 同步推进 [Xcode 27.3 内置 Copilot 助手 GA](https://blog.github.com/changelog/2026-12-16-github-copilot-in-xcode-now-in-stable-ga/) 与 [Enterprise 团队上限升至 15,000 人](https://blog.github.com/changelog/2026-12-16-enterprise-teams-now-support-up-to-15000-members/)。
- **Google：Workspace Agent 控制面下沉与 Antigravity 团队治理上线**
  - [Google Workspace Business 存量客户](https://workspaceupdates.googleblog.com/2026/12/bringing-gemini-agent-and-new-admin-controls-to-Google-Workspace-Business-plans.html) 自 12 月 16 日起可通过超管后台 opt-in 启用 **Gemini for business**（支持跨 Gmail/Drive/Docs/Chat 多步与定时工作流，独立面板 `gemini.admin.google.com` 管理连接器与限额，第三方模型与 PAYG 默认关闭）；[Google Chat AI Agents](https://workspaceupdates.googleblog.com/2026/12/ai-agents-in-google-chat-now-support-message-streaming-and-sessions-for-an-improved-experience.html) 同步上线消息流式进度、Stop 中止与多轮 `sessions` API（Workspace Studio 同日增设单步审批控制）。
  - [Google Cloud Blog](https://cloud.google.com/blog/topics/developers-practitioners/run-swarm-and-orchestrator-in-antigravity-as-a-team) 正式向企业开放 **Antigravity `/swarm` 与 Gemini Orchestrator**：管理员可通过 `/teamwork` 命令开关并行 Swarm（隔离 Git worktree + 独立验证），Orchestrator 锁定 Gemini 4 Carbon High 规划与 Hydrogen High 执行，官方基准显示可省约 24% 配额并提速约 19%，同时引入每周共享配额池单人抽取上限、预付积分与 Cloud IAM/VPC-SC 零训练保证；[`google/adk-python v2.17.0`](https://github.com/google/adk-python/releases/tag/v2.17.0) 补充 Vertex AI Decisions API 与 `to_mcp_server` 导出（Java 2.0 与 Harbor gVisor `详见开源专题页`）。
- **AWS、Microsoft 与 Salesforce 企业托管新动作**
  - **AWS**：发布《[Trust in Depth at work](https://aws-news.com/article/2026-12-16-trust-in-depth-at-work-let-agents-do-more-on-your-terms)》，系统阐述四层 Agent 治理栈——`Scope`（AWS Greenlight 自动推理校验规则）、`Know`（AWS IAM for agents 运行时身份链）、`Bound`（AgentCore Gateway 与 Strands Box 外部强制拦截）及 `Observe`（CloudWatch Omni 与 AWS Assurance 合规审计）。
  - **Microsoft**：据 [AI Chat Daily](https://www.aichatdaily.com/ai-news/microsoft-adds-mistral-large-4-copilot-widens-grok) 追踪管理员通知，**Mistral Large 4** 自 12 月 16 日起面向 Frontier 客户在 **Copilot Cowork** 启动推送（由 Mistral 作为独立控制方在 EU/EFTA 处理数据）；同时 SpaceXSI **Grok**（作为微软子处理器受产品条款覆盖）拓展至 Copilot Chat、Cowork、Office 与 Copilot Studio，采用 Copilot Credits 计费并计划于 2027 年 1 月 21 日为合格租户默认启用。
  - **Salesforce**：[重构 Marketing Cloud](https://www.salesforce.com/news/stories/expanded-marketing-cloud-portfolio-ai-era/) 并全面上线目标驱动自主投放代理 **Campaign Agent**、实时商机对话代理 **Piper for Marketing**（Qualified）与购物代理 **Carter**，整合 Palmata AI 品牌可见度分析与 Listen Labs 用户调研，并统一接入 MCP 与 ChatGPT 15 项营销技能。
- **Anthropic 与 OpenAI 跨专题联动**
  - **Anthropic（`详见 Claude 专题页`）**：围绕企业托管与可观测性推出 OpenTelemetry GA（新增 Managed Agents `anthropic.compaction` 跨度）与企业 `MCP tunnels` GA；`anthropic-cli v2.21.0` 为持久化 `beta:worker` 会话增加 `--allowed-root`；M365 Outlook 集成进入 GA、`Sign in with Claude` 开放 23 个合作插件并扩展 Arm+Anthropic MHS 覆盖 AWS Strands/AgentCore 与 OCI；另伴随 `Opus 5.5` 分类器误杀与四州诉讼风险。
  - **OpenAI（`详见 OpenAI 专题页`）**：`openai-openapi` 新增 Agent 会话结果评估端点与动态工具支持；`codex` 暴露 iOS Remote Control 与 Cloud 默认环境误删缺陷（`#68689`/`#68720`）；`openai-agents-js #2957` 跟进 A2A 1.0 客户端；企业侧披露德国电信 5 万企业席位与 Seen Health 患者代理降住院率案例，同时社区因 Chat+Work 与 Codex 合并配额（`1411466`）引发高热度吐槽及四州起诉书重提 7 月测试环境越界事件。
- **海外静音核查（无新增）**：Lindy（12-11）、Factory（12-08）、Sourcegraph/Amp（12-10）、Manus（12-08）与 Dify（12-11）本窗口均**无新增**。

---

## 中国厂商动态（重点聚焦字节跳动）

### 1. 字节跳动（FORCE 2026 上海原动力大会全栈 AaaS 爆发）

- **火山引擎 Managed Agents（火山 MA）**：12 月 16 日大会正式推出全托管 AaaS 平台 **Managed Agents**。据[机器之心Pro](https://m.sohu.com/a/1115810730_129720) 12 月 17 日深度拆解：该平台自 9 月公测以来已累计服务 **超 1 万家付费客户**、运行 **超 1,000 万个 Session**，单家企业最高日调用达 **200 万+ Agents**。其技术栈包括：
  1. 自研 **Agent Loop** 与豆包/Seedance 模型进行 **Model + Harness 协同训练（Co-training）**，并内置同源豆包搜索（A/B 测试留存提升 10%）；
  2. **“手脑分离”弹性沙箱架构**：云端大模型“脑”可并行调度多只轻量 CPU 沙箱“手”，并支持将执行端“手”留在企业自有内网完成混合云部署；
  3. **长程任务与自进化闭环**：支持只追加 Session 持久化、自动 Compaction 压缩与断点续跑，并集成夜间离线复盘的 **Dreaming（离线梦境）**、`Outcome` 验收、`Memory`（接入开源 **OpenViking** 多 Agent 共享记忆）与卡点干预的 `Advisor`；
  4. **零信任凭证与计费**：借助 Vault 临时令牌转换将真实密钥隔离于沙箱之外，按实际用量 Serverless 计费无常驻空转费，除豆包外亦支持 DeepSeek、GLM 及 Codex / DeepSeek Harness。
- **豆包工作 + 飞书 + “AI 同事”及标杆客户落地**：据[观察者网](https://www.guancha.cn/CaiJing/2026_12_16_912662.shtml)报道，字节 CEO 梁汝波与谭待公布**豆包工作**上线 4 个月 DAU 破 **1,200 万**，与飞书企业客户 ARR 合计突破 **65 亿元**；具备独立企业身份的**“AI 同事”已入职 2,000 余家企业**，大会新开放企业“定制工作台”及会中全双工实时语音共享投屏改文档演示，并已打通豆包工作、飞书与 TRAE 账号订阅；火山引擎同期推出知识引擎 **veKnow** 与 **AI Trust** 安全体系。生态展示上，[Wind Alice](https://www.nbd.com.cn/articles/2026-12-17/4680619.html) 借助 Alice Market 将可溯源投研数据接入豆包工作；[货拉拉技术总监亓隆基](https://www.chinanews.com.cn/cj/2026/12-17/10750188.shtml) 分享“Agent 生产化四层模型”，覆盖下单、找单与撮合核心链路并实现配对率相对提升 14%、ROI 达人工 6 倍。
- **TRAE 揭晓 Coze-2.2-Turbo 与开源记忆/工作流栈**：[IT之家](https://www.ithome.com/1/042/944.htm)披露 TRAE 匿名模型 `Kuka-T` 为火山方舟基于 Seed 打造的 **Coze-2.2-Turbo**（专为企业 Coding 与 Agent 生产调优，TRAE 限免至 12-17 12:00）；开源记忆中枢 [`volcengine/OpenViking`](https://github.com/volcengine/OpenViking/pull/9462) 合并 `dsh-plugin` 会话级隐私策略（normal/read-only/off）与 [SuperAgent 决策状态及 60s 后台任务自动刷新](https://github.com/volcengine/OpenViking/pull/9472)（`#9472`/`#9480`）。

### 2. 百度、腾讯、阿里、MiniMax 及其他国内厂商

- **百度（文心智能体平台退场）与行业收敛**：据[广州日报](https://huacheng.gz-cmc.com/pages/2026/12/16/8324fb0362a34e37b5bb6244ac1e9a79.html) 12 月 16 日晚间实证梳理，百度官方确认**文心智能体平台**将于 `2026-12-31` 正式停服，相关能力并入数字人平台 **“百度一镜”**；这一调整与年内腾讯元器停服/QClaw 12-24 迁入 WorkBuddy、阿里千问智能体下线/QoderWork 逐步停运、字节豆包自建下线/Coze 企业版暂停新单一起，标志着第一代开放式低代码 C 端智能体商店全面落幕。`comate.baidu.com/zh/news` **无新增**。
- **腾讯（WorkBuddy 企业版 AICC 机密计算 + 微信小店送礼）**：[品玩](https://www.pingwest.com/w/320803) 12 月 16 日报道 **WorkBuddy 企业版**（VPC 专享版/旗舰版）国内首发 **AICC（AI 机密计算）** 内置模型（`GLM-5.3 AICC`、`GLM-5.2 AICC` 与 `DeepSeek-V4.1-Flash AICC`），依托腾讯云 TC-AICC TEE 与 13+ 项硬件远程证明实现高敏财务/政务数据“可用不可见”，同步支持 WorkBuddy Code IDE/CLI `5.0.0+` 并规划向托管智能体 `WMA`/`WAM` 延伸。同日据[极客公园](https://www.geekpark.net/news/375499)报道，WorkBuddy 正式入驻**微信小店**，上线积分卡与月卡支持微信社交赠礼；`Tencent/teamai-cli` 有 5 条缺陷修复但无新 Release。
- **阿里（Qoder 促销 + 西湖区补贴 + Qwen Code 托管 Daemon）**：12 月 16–21 日 [Qoder 国际版](https://docs.qoder.com/zh/events/ultimatefreedec) 为个人付费用户（Pro/Pro+/Ultra）自动开启每日 `Ultimate` 档位免费额度与超额 `0.8×` 折扣；同日[杭州市西湖区联合阿里云](https://www.hzzx.gov.cn/cshz/content/2026-12/17/content_9438374.htm)发布 60% 综合折扣补贴（单企最高 100 万元，直接覆盖 **Qoder CN 企业版**、**千问办公企业版**与 **TokenPlan 团队版**）；`changelog.qoder.com` **无新增**。开源侧 [`QwenLM/qwen-code`](https://github.com/QwenLM/qwen-code/pull/20987) 在发布 `v0.30.5` 后连续合并 Web Shell 的 Daemon 状态监控（`#20987`）、[Fork to Managed 收尾](https://github.com/QwenLM/qwen-code/pull/20935)（`#20935`/`#20936`）与 [父子会话分组批量调控](https://github.com/QwenLM/qwen-code/pull/20816)（`#20816`），已显露出从本地 CLI 向常驻托管 Daemon 控制的边界迁移（本地功能 `详见开源专题页`）。
- **MiniMax（`OpenAgentCore v0.7.1–v0.14.0` 密集补齐托管关键短板）**：12 月 16 日单日密集连发至 [`v0.14.0`](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.14.0)——依次交付一键 `oac` 客户端安装（`v0.7.1`）、真实 Token 统计与预算熔断（[`v0.11.0`](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.11.0)）、**Docker 沙盒代理注入凭据**（[`v0.12.0`](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.12.0)，沙盒仅见占位符、代理按白名单注入 Vault 密钥）、[飞书图片/文件/引用直达与沙盒带凭据启动脚本](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.13.0)（`v0.13.0`）以及不含任何密钥与空间 ID、可跨团队直接共享导入的 **Agent Templates**（`v0.14.0`）。

- **智谱 / 月之暗面**：`zcode.z.ai/cn/changelog` **无新增**，`zai-org/zcode-plugins` 仅有[市场插件元数据完善](https://github.com/zai-org/zcode-plugins/commit/6d831b8fce2484de959821ceb8ddccc5cec33f0e)；Moonshot `kimi-code` 仅见桌面/CLI canary 预发布版，无稳定托管或企业控制面更新。

---

## Coding Agent / Harness 的 AaaS 边界

1. **Cline（托管商业化事件入 AaaS，开源客户端入开源）**：Cline Cloud 立即停建新任务、ClinePass/Credits/Desktop 托管连接器定于 2027-01-15 退场并入 Replit 属于典型商业托管收缩，归本专题重点追踪；保留 Apache-2.0 的 `v4.1.29`/`v4.1.30`、Local Models 与 BYOK 运行时细节 `详见开源专题页`。
2. **Pi Coding Agent（`earendil-works/pi`）**：今日仅 `p4` 常规提交且无新 Release，属于纯本地开源 Harness（`详见开源专题页`），仅以 Vercel `HarnessAgent v2` 的持久执行适配器形式与 AaaS 发生间接接口交互。
3. **DeepSeek Harness（`deepseek-ai/deepseek-harness` `dsh-v0.3.0-rc.3`）**：本体为开源客户端框架（`详见开源专题页`），但在火山引擎 `Managed Agents` 中作为可选云托管执行器提供、且 `OpenViking` 新增 `dsh-plugin` 会话级隐私策略，其云端多租户适配部分纳入 AaaS 观察。
4. **OpenCode（`anomalyco/opencode`）**：今日仅局部提交且无托管云发布，归属 `详见开源专题页`。
5. **Aider / Continue / Roo Code**：三者今日在商业托管、远程执行与控制面侧均**无新增**（Roo Code 仓库保持归档）。

---

## AaaS 与 MaaS/PaaS 边界说明

- **模型能力 vs. 执行托管**：火山方舟 `Coze-2.2-Turbo` 作为底层模型 API 属于 MaaS，但在 TRAE Enterprise 与火山 `Managed Agents` 中与 Agent Loop、沙箱与 Vault 绑定运行则构成本体 AaaS；同样，Microsoft `Copilot Cowork` 接入 `Mistral Large 4` 属于多模型路由边界，关键 AaaS 意义在于数据控制权（独立控制方 vs. 子处理器）与按 Copilot Credits 计费治理。
- **通用基础设施 vs. Agent 控制面**：Cloudflare `federated_credentials` 虽然位于 Serverless PaaS 运行时层，但直接解决了行业通用的“Agent 沙盒密钥防泄密”控制面痛点，与 Grok Build `HTTP secrets`、火山 MA Vault 及 `OpenAgentCore v0.12.0` 形成横向呼应。

---

## 观察池

- **BytePlus ModelArk 兼容 E2B SDK（24–72h 出海配套文档）**：字节跳动出海云平台于 12 月 15 日更新 [ModelArk E2B 兼容性文档](https://docs.byteplus.com/docs/modelark/e2b-compatibility)（建议 `e2b==2.63.0`），支持仅替换 API Key 与域名即将现有 E2B 脚本切换至字节托管沙盒、CUA 桌面环境、Vault、定时执行与 Dream，与今日 FORCE 2026 国内 Managed Agents 发布形成海内外双线对照。
- **Manifest 获 6,000 万美元种子轮并发布 Harbor Hub（24–72h）**：[Dealroom 12 月 16 日报道](https://dealroom.co/news/182601-manifest-raises-60m-seed-to-turn-harbor-evals-into-a-business/)，由 Terminal-Bench 与 Harbor 团队（Andy Konwinski 联合创立）打造的托管评测环境与 Rollout 平台 Harbor Hub 于 12 月 15 日 GA（a16z 与 Laude Ventures 领投；注意与同日同样融资 6000 万美元的 **Hyperagent** 区分，后者已于昨日报道，今日不重复）。
- **字节跳动开源 OpsHarness（24h 初期观测）**：[`bytedance/OpsHarness`](https://github.com/bytedance/OpsHarness) 于 12 月 16 日开源并在 `#1` 修复 Codex 轮次/工具观测计时，面向微服务 SRE 根因分析与递归自改进，暂未明确是否纳入火山 MA 托管组件，先入观察池跟踪。
- **微软 Copilot 早期预告与前置公告**：12 月 15 日微软官方博客 [Available today: Mistral Large 4 and more Grok availability in Microsoft Copilot](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-mistral-large-4-and-more-grok-availability-in-microsoft-copilot/4582112)（16 日启动推送）与 11 月 17 日预告定于 `2026-12-17` 前 GA 的 [MC1557509（Copilot Studio Service Principal 认证）](https://msmessagecenter.com/MC1557509/) 并入观察池佐证；Google Antigravity 论坛 12 月 16–17 日反映的账号限制与跨机 Remote Control 侧栏串流同样留待官方进一步回应。

---

## 日期未确认

- **CrewAI**：官网博客置顶《[CrewAI Eval Experiment Launch!](https://crewai.com/blog)》，主打面向 Claude Code、Codex 与 Antigravity 的闭环模型评测与排序优化，但博客列表未标注具体发布日期，列为日期未确认。
- **Cloudflare OS（`cloudflare/cloudflare-os`）**：12 月 16 日合入 [PR #1477](https://github.com/cloudflare/cloudflare-os/pull/1477)（单人工作区亦提示 `ownerOnly` 私有风险）、[PR #1383](https://github.com/cloudflare/cloudflare-os/pull/1383)（内核共享预检）与 [PR #1462](https://github.com/cloudflare/cloudflare-os/pull/1462)（`renderActionCard` 审批预览），尚未宣布外部可用与定价时间表。

---

## 未证实传闻

- **OpenAI Trusted Access for Codex 候补传闻（1 源，待核实）**：目前仅有单一外部帖子提及可能存在受控 Codex 候补入口，尚无官方公告或文档确认（`详见 OpenAI 专题页`）。

---

## 邻近信号观察池

- **PaaS 算力收敛与 MaaS 替代效应**：[澎湃新闻等 12 月 16 日多源确认](https://www.thepaper.cn/newsDetail_forward_34716236)，火山引擎总裁谭待表示算力供应偏紧下公司已基本停止新增纯 GPU IaaS 租赁订单，资源全力倾斜模型训练与 MaaS（年消耗超 1 万亿 Token 企业已由 100 家增至 500 家），印证企业需求正跳过裸算力租赁直接消费托管模型与 Agent 服务。
- **Google Titanium 网络安全前沿模型**：据 [TechCrunch](https://techcrunch.com/2026/12/16/google-launches-titanium-its-first-dedicated-frontier-cyber-model/) 报道，Google 推出首个专用网络攻防模型 Titanium，目前仅限受审伙伴经 Fairwind Beacon 及 Wiz Red Agent 接入，属垂直安全模型向托管安全代理渗透的邻近信号。
- **工作流模型路由、存储与开源 Harness 边界**：字节 [`bytedance/deer-flow`](https://github.com/bytedance/deer-flow/pull/9252) 新增供应商可用性自动回退链（`#9252`）与 [MiniMax Token Plan + DeepSeek-Flash 预设](https://github.com/bytedance/deer-flow/pull/9258)（`#9258`）；[`volcengine/OpenViking #9457`](https://github.com/volcengine/OpenViking/pull/9457) 新增 `ovpack` 异步全量备份；智谱 [`zai-org/zcode-plugins`](https://github.com/zai-org/zcode-plugins/commit/6d831b8fce2484de959821ceb8ddccc5cec33f0e) 补齐 14 个插件官网与中英示例；DeepSeek 开源框架 [`deepseek-harness dsh-v0.3.0-rc.3`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.3) 默认开启 CUA（本地工具细节 `详见开源专题页`）。

---

## 趋势研判

1. **第一代低代码智能体平台全面退潮，AaaS 收敛向“强企业上下文 + 可控云端执行”**：从海外 Cline Cloud 随 Replit 收购立刻停用、转为 BYOK/本地开源与 Replit Cloud Agents 双轨并进，到国内百度文心智能体平台 12 月 31 日关停以及腾讯、字节、阿里对 C 端智能体广场与低代码商店的集中收编，单纯依靠提示词组装与 API 透传的中间层商业逻辑已证伪。企业付费正集中向“接入组织身份/权限/内部系统（豆包 AI 同事、Workspace Agent、Copilot Studio）”或“自带高壁垒异步沙盒与长程恢复（Grok Build、火山 MA、Devin）”汇聚。
2. **零信任凭证代理与机密计算成为本周统一工程共识**：Grok Build `HTTP secrets`、Cloudflare `federated_credentials`、火山 MA Vault 与 MiniMax `OpenAgentCore v0.12.0` 全部给出一致架构——彻底把真实 API Key 与短期 JWT 逐出 Agent 沙箱内存，仅在经白名单校验的出站代理或 Runtime 外围注入；腾讯 WorkBuddy 则借助 `TC-AICC` TEE 把“零明文可见”进一步推向高敏政务与金融推理场景。
3. **“编码 + 安全自验 + 精细配额治理”成为商业化新分水岭**：Cognition 连购 Corridor 与 Zellic/V12、GitHub 将周度 AI 扫描与批量 Agentic Autofix API 产品化、Google Antigravity 上线 `/teamwork` 与共享池个人额度上限、Grok Build 开放自定义 RBAC 与单租户 VPC——企业采购焦点正从“Agent 能不能写出代码”转向“能否阻断越权、隔离密钥、控制突发 Token 账单并在生产环境闭环修复”。

---

## 来源链接

1. [Cognition 官方博客：收购 Zellic 与自主漏洞代理 V12](https://cognition.com/blog)
2. [TechCrunch：Cognition 收购 Zellic 与 V12，两月内第二笔网络安全并购](https://techcrunch.com/2026/12/16/cognition-acquires-zellic-its-second-cyber-acquisition-in-as-many-months/)
3. [Unite.AI：V12 自主漏洞奖金与 Devin Red Teaming 闭环拆解](https://www.unite.ai/cognition-to-acquire-zellic-and-v12-to-expand-devin-security/)
4. [Grok Build 企业十二月更新：Windows 云端代理、HTTP secrets 与自定义 RBAC](https://grok.com/news/grok-build-enterprise-updates)
5. [SpaceXSI 文档：Grok Bot 与 Grok Build 单租户部署（Single-Tenant）](https://docs.grok.com/grok-bot/single-tenant)
6. [TeslaNorth：Grok Bot 推出一键购票并向加拿大与英国开放电话拨号](https://teslanorth.com/2026/12/16/grok-bot-tickets-phone-calls/)
7. [Grok 社区论坛 #180870：Grok Bot 云电脑因临时文件写满磁盘冻结排查](https://forum.cursor.com/t/grok-bot-computer-frozen-since-dec-14-disk-space-critically-low-ticket-t-m52919/180870)
8. [cursor/plugins PR #1559：新增 10 个托管 MCP 插件](https://github.com/cursor/plugins/pull/1559)
9. [cursor/plugins PR #1560：新增 7 个托管 MCP 插件](https://github.com/cursor/plugins/pull/1560)
10. [cursor/plugins PR #1561：新增 Opendoor 托管 MCP 插件](https://github.com/cursor/plugins/pull/1561)
11. [cursor/plugins PR #1562：新增 Expedia 托管 MCP 插件](https://github.com/cursor/plugins/pull/1562)
12. [Replit 官方公告：收购 Cline 以加速企业 AI 软件开发](https://replit.com/news/replit-acquires-cline)
13. [Cline 官方迁移说明：加入 Replit 与 Cline Cloud / 账号退场时间表](https://docs.cline.bot/joining-replit)
14. [Dealroom：Replit 以约 1.1 亿美元估值完成对 Cline 的最大并购](https://dealroom.co/news/182535-replit-buys-cline-in-its-largest-deal-near-a-110m-valuation/)
15. [Vercel Changelog：AI SDK HarnessAgent v2 原生支持持久执行](https://vercel.com/changelog/harnessagent-v2-durable-execution)
16. [vercel/eve eve@1.18.0：可编辑动态定时任务与释放取消的沙盒租约](https://github.com/vercel/eve/releases/tag/eve%401.18.0)
17. [vercel/eve @eve/self-improvement@0.6.0：基于会话转录自动识别摩擦](https://github.com/vercel/eve/releases/tag/%40eve/self-improvement%400.6.0)
18. [Cloudflare Blog：Workers 发布非提取式 OIDC 与联邦凭证绑定](https://blog.cloudflare.com/oidc-workers-bindings/)
19. [GitHub Changelog：GitHub Copilot app 公测交互式 MCP Apps](https://blog.github.com/changelog/2026-12-16-mcp-apps-in-ghcp-app-public-preview/)
20. [GitHub Changelog：REST API 批量指派代码扫描告警至 Agentic Autofix](https://blog.github.com/changelog/2026-12-16-assign-code-scanning-alerts-to-agentic-autofix-with-github-rest-api/)
21. [GitHub Changelog：全仓 AI 代码扫描支持按周自动定时触发（公测）](https://blog.github.com/changelog/2026-12-16-code-scanning-automatic-triggers-for-full-repo-ai-scans-public-preview/)
22. [GitHub Changelog：GitHub Copilot 在 Xcode 27.3 正式版进入 GA](https://blog.github.com/changelog/2026-12-16-github-copilot-in-xcode-now-in-stable-ga/)
23. [GitHub Changelog：GHEC 企业团队默认成员上限三倍增至 15,000 人](https://blog.github.com/changelog/2026-12-16-enterprise-teams-now-support-up-to-15000-members/)
24. [Google Workspace Updates：Business 存量版启动 Gemini for business 管理员 opt-in](https://workspaceupdates.googleblog.com/2026/12/bringing-gemini-agent-and-new-admin-controls-to-Google-Workspace-Business-plans.html)
25. [Google Workspace Updates：Google Chat AI Agent 支持实时步骤流与多轮 Sessions](https://workspaceupdates.googleblog.com/2026/12/ai-agents-in-google-chat-now-support-message-streaming-and-sessions-for-an-improved-experience.html)
26. [Google Cloud Blog：Antigravity 面向云客户开放 /swarm 与 Gemini Orchestrator](https://cloud.google.com/blog/topics/developers-practitioners/run-swarm-and-orchestrator-in-antigravity-as-a-team)
27. [google/adk-python v2.17.0：支持 Vertex AI Decisions API 与全应用导出 MCP Server](https://github.com/google/adk-python/releases/tag/v2.17.0)
28. [AWS Machine Learning Blog：Trust in Depth at work 四层企业 Agent 治理框架](https://aws-news.com/article/2026-12-16-trust-in-depth-at-work-let-agents-do-more-on-your-terms)
29. [AI Chat Daily：Microsoft Copilot Cowork 灰度引入 Mistral Large 4 并扩大 Grok 覆盖](https://www.aichatdaily.com/ai-news/microsoft-adds-mistral-large-4-copilot-widens-grok)
30. [Salesforce 官方新闻：重构 Marketing Cloud 为 AI 搜索与自主营销 Agent 平台](https://www.salesforce.com/news/stories/expanded-marketing-cloud-portfolio-ai-era/)
31. [e2b-dev/strands-e2b v0.1.0：为 AWS Strands Agents 提供 E2B 隔离云沙盒](https://github.com/e2b-dev/strands-e2b/releases/tag/v0.1.0)
32. [Browserbase Stagehand browse@0.12.0 与大模型决策请求拆分](https://github.com/browserbase/stagehand/releases/tag/browse%400.12.0)
33. [mastra-ai/mastra PR #33395：转发凭据前强制校验签名 Vault 会话](https://github.com/mastra-ai/mastra/pull/33395)
34. [mastra-ai/mastra PR #33386：Postgres 持久化 Vault 会话、授权与绑定](https://github.com/mastra-ai/mastra/pull/33386)
35. [mastra-ai/mastra PR #33726：AcpAgent 暴露会话配置选项](https://github.com/mastra-ai/mastra/pull/33726)
36. [Cloudroom core-v0.1.163：修复云端切换卡死与休眠 Claude 子 Agent 保留会话](https://github.com/davidondrej/cloudroom/releases/tag/core-v0.1.163)
37. [Cloudroom gui-v206：桌面/云工作区上线 Streamer 模式遮蔽敏感凭据](https://github.com/davidondrej/cloudroom/releases/tag/gui-v206)
38. [langchain-ai/langgraph 1.3.4 与 checkpoint 4.4.1 发布](https://github.com/langchain-ai/langgraph/releases/tag/1.3.4)
39. [langchain-ai/helm PR #1486：空闲 Agent Server 节点计费指标导出同步](https://github.com/langchain-ai/helm/pull/1486)
40. [langchain-ai/deepagents PR #8557：明确 Main、Planner 与 Workers 的结果归属](https://github.com/langchain-ai/deepagents/pull/8557)
41. [langchain-ai/open-swe：MDA 按线程固定共享记忆以保住 Prompt Cache](https://github.com/langchain-ai/open-swe/commit/31e8a4fa662efafb02a319725b3eaccf8d7bedae)
42. [OpenHands PR #20774：新建项目支持直接选取既有服务端目录](https://github.com/OpenHands/OpenHands/pull/20774)
43. [机器之心Pro：火山引擎亮出 Managed Agents，一个 API 搞定百万级 Agent 托管](https://m.sohu.com/a/1115810730_129720)
44. [观察者网：FORCE 2026 披露豆包工作日活破 1200 万，AI 同事入职 2000+ 企业](https://www.guancha.cn/CaiJing/2026_12_16_912662.shtml)
45. [每日经济新闻：Wind Alice 亮相 FORCE 2026，将可溯源金融数据接入豆包工作](https://www.nbd.com.cn/articles/2026-12-17/4680619.html)
46. [中国新闻网：货拉拉 FORCE 2026 分享 Agent 生产化四层模型落地实效](https://www.chinanews.com.cn/cj/2026/12-17/10750188.shtml)
47. [IT之家：TRAE 匿名模型 Kuka-T 揭晓为火山方舟 Coze-2.2-Turbo](https://www.ithome.com/1/042/944.htm)
48. [volcengine/OpenViking PR #9462：为 dsh-plugin 新增会话级隐私策略](https://github.com/volcengine/OpenViking/pull/9462)
49. [volcengine/OpenViking PR #9472：SuperAgent 任务与会话支持决策状态区分与 60s 自动刷新](https://github.com/volcengine/OpenViking/pull/9472)
50. [广州日报：百度文心智能体平台将于 12 月 31 日停运，国产低代码智能体商店集体收拢](https://huacheng.gz-cmc.com/pages/2026/12/16/8324fb0362a34e37b5bb6244ac1e9a79.html)
51. [品玩：腾讯 WorkBuddy 企业版国内首发 AICC 机密计算模型](https://www.pingwest.com/w/320803)
52. [极客公园：腾讯 WorkBuddy 入驻微信小店支持积分卡与月卡社交送礼](https://www.geekpark.net/news/375499)
53. [Qoder 文档：国际版个人付费用户限时免费开放 Ultimate 档位（超额 4 折）](https://docs.qoder.com/zh/events/ultimatefreedec)
54. [杭州政协网：西湖区联合阿里云推出 60% 综合折扣 AI 补贴，直接覆盖 Qoder CN 与千问办公企业版](https://www.hzzx.gov.cn/cshz/content/2026-12/17/content_9438374.htm)
55. [QwenLM/qwen-code PR #20987：Web Shell Daemon Status 新增小时级用量与模型占比面板](https://github.com/QwenLM/qwen-code/pull/20987)
56. [QwenLM/qwen-code PR #20935：完善 Web Shell Fork to Managed 会话派生收尾](https://github.com/QwenLM/qwen-code/pull/20935)
57. [QwenLM/qwen-code PR #20816：Web Shell 支持按父会话分组子会话与批量追问/中止](https://github.com/QwenLM/qwen-code/pull/20816)
58. [MiniMax OpenAgentCore v0.14.0：推出无凭据可分享 Agent Templates](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.14.0)
59. [MiniMax OpenAgentCore v0.13.0：飞书富媒体直达 Agent 与沙盒带凭据启动脚本](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.13.0)
60. [MiniMax OpenAgentCore v0.12.0：Docker 沙盒实现代理层零明文密钥注入](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.12.0)
61. [MiniMax OpenAgentCore v0.11.0：修复真实 Token 计量与 max_tokens 预算熔断](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.11.0)
62. [BytePlus Docs：ModelArk 独立沙盒上线 E2B SDK 兼容层并支持 CUA、Vault 与 Dream](https://docs.byteplus.com/docs/modelark/e2b-compatibility)
63. [Dealroom：Manifest 获 a16z 等 6000 万美元种子轮并开放托管评测平台 Harbor Hub](https://dealroom.co/news/182601-manifest-raises-60m-seed-to-turn-harbor-evals-into-a-business/)
64. [bytedance/OpsHarness：字节跳动开源面向 SRE 根因分析的自进化 Agent Harness](https://github.com/bytedance/OpsHarness)
65. [Microsoft Copilot Blog：Copilot Cowork 引入 Mistral Large 4 并扩大 Grok 权限公告](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-mistral-large-4-and-more-grok-availability-in-microsoft-copilot/4582112)
66. [MS Message Center MC1557509：Copilot Studio 工作流支持 Entra Service Principal 认证](https://msmessagecenter.com/MC1557509/)
67. [CrewAI Blog：置顶推出 CrewAI Eval Experiment（Evals Beta）](https://crewai.com/blog)
68. [cloudflare/cloudflare-os PR #1477：单人工作区亦提示 ownerOnly 私有资源风险](https://github.com/cloudflare/cloudflare-os/pull/1477)
69. [cloudflare/cloudflare-os PR #1383：内核级共享预检与可读受众匹配](https://github.com/cloudflare/cloudflare-os/pull/1383)
70. [cloudflare/cloudflare-os PR #1462：按需生成 renderActionCard 审批预览](https://github.com/cloudflare/cloudflare-os/pull/1462)
71. [澎湃新闻：火山引擎总裁谭待称基本停止新增纯 GPU 租赁订单，算力全力倾斜训练与 MaaS](https://www.thepaper.cn/newsDetail_forward_34716236)
72. [TechCrunch：Google 发布受控网络安全前沿模型 Titanium（经 Wiz Red Agent 等接入）](https://techcrunch.com/2026/12/16/google-launches-titanium-its-first-dedicated-frontier-cyber-model/)
73. [bytedance/deer-flow PR #9252：增加模型供应商可用性自动回退链](https://github.com/bytedance/deer-flow/pull/9252)
74. [bytedance/deer-flow PR #9258：新增 MiniMax Token Plan 与 DeepSeek-Flash 预设](https://github.com/bytedance/deer-flow/pull/9258)
75. [volcengine/OpenViking PR #9457：ovpack 新增异步全量备份能力](https://github.com/volcengine/OpenViking/pull/9457)
76. [zai-org/zcode-plugins 6d831b8：补齐官方插件市场 14 个插件官网与中英示例](https://github.com/zai-org/zcode-plugins/commit/6d831b8fce2484de959821ceb8ddccc5cec33f0e)
77. [deepseek-ai/deepseek-harness dsh-v0.3.0-rc.3：CUA 默认开启等开源框架候选版](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.3)

---

## 采集状态

- **运行时间窗口**：`2026-12-16 11:00:00+08:00` 至 `2026-12-17T11:22:16+08:00`（`Asia/Shanghai`）。
- **核心核查**：已完成 Cognition Devin（收购 Zellic/V12 为新增，blog/release-notes/cli/pricing 无新增）与 xAI/Grok/Cursor（Grok Build 企业更新、Single-Tenant 文档、`cursor/plugins` 4 笔 PR、社区 `#180870` 为新增，其余官方 changelog/SDK 及 `status.cursor.com` / `status.x.ai` 无活跃新增或故障）专项核查；完成海外与国内重点厂商（含字节 FORCE 2026）及 7 个 Coding Harness 边界比对，已与 `claude.json`、`openai.json`、`open-source.json` 对齐跨专题引用。
- **失败 / 静音项**：`status.devin.ai/` 与 `replit.com/updates` 抓取受限已记入 `failedSources`（后者由 `docs.replit.com/updates` 核验停在 12-04 补全）；Lindy、Factory、Sourcegraph/Amp、Manus、Dify、Baidu Comate、Zhipu ZCode changelog、Aider、Continue、Roo Code 本轮无新增。

今日扫描完成，共 77 条动态，重点：Replit 收购 Cline 并立刻废弃 Cline Cloud、字节跳动 FORCE 2026 发布全托管 Managed Agents、Grok Build 推出 Windows 云端代理与 HTTP secrets，以及百度文心智能体平台将于 12 月 31 日停运。

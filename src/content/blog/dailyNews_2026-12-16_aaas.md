---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-16T00:00:00+08:00"
updatedAt: "2026-12-16T11:17:05+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "MiniMax-AI/OpenAgentCore v0.7.0（24 小时连发重构单框架控制台）"
featuredUrl: "https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.7.0"
featuredSummary: "继 v0.3.0 E2B 沙盒、v0.4.0 中文 Console、v0.5.0 RBAC/飞书、v0.6.0 全量 oac CLI 后完成单框架界面重构。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-15T20:43:27Z"
featuredTags: ["官方更新","MiniMax","OpenAgentCore","Managed Agents","AaaS"]
featuredImage: "https://raw.githubusercontent.com/MiniMax-AI/OpenAgentCore/main/docs/assets/console-session.png"
featuredImageAlt: "MiniMax OpenAgentCore 控制台会话界面：展示持久托管 Agent 会话执行与事件流"
featuredImageCaption: "配图来源：MiniMax-AI/OpenAgentCore 官方仓库（README 会话控制台界面，对应 v0.7.0 全新单框架控制台重构版本）"
tags:
  - "阿里"
  - "第三方核查"
  - "第三方实测"
  - "豆包工作"
  - "故障反馈"
  - "观察池"
  - "官方报告"
  - "官方发布"
  - "官方更新"
  - "官方核查"
  - "官方披露"
  - "官方状态"
  - "核查记录"
  - "火山引擎"
  - "开源边界"
  - "开源动态"
  - "开源更新"
  - "邻近信号"
  - "媒体报道"
  - "媒体分析"
  - "媒体实测"
  - "日期未确认"
  - "融资动态"
  - "社区反馈"
  - "生产案例"
  - "生态合作"
  - "腾讯"
  - "行业分析"
  - "远程沙盒"
  - "字节跳动"
  - "AaaS"
  - "Agent"
  - "AgentCore"
  - "Anthropic"
  - "Antigravity"
  - "AWS"
  - "Browserbase"
  - "Cloud Agent"
  - "Cloudflare"
  - "Codex"
  - "Cursor"
  - "DeepAgents"
  - "DeerFlow"
  - "Devin"
  - "E2B"
  - "Enterprise"
  - "GitHub"
  - "Google"
  - "Google Cloud"
  - "Grok Bot"
  - "Hyperagent"
  - "LangChain"
  - "LangGraph"
  - "MaaS"
  - "Managed Agent"
  - "Managed Agents"
  - "Mastra"
  - "MiniMax"
  - "Open-SWE"
  - "OpenAgentCore"
  - "OpenAI"
  - "OpenViking"
  - "OS"
  - "PaaS"
  - "Plugins"
  - "Qoder"
  - "Qwen Code"
  - "SDK"
  - "Security"
  - "Stagehand"
  - "TeamAI"
  - "TRAE"
  - "Vercel"
  - "Vertex AI"
  - "WorkBuddy"
  - "WorkBuddy Code"
  - "Workspace Studio"
  - "xAI"
---

过去 24 小时（北京时间 `2026-12-15 11:00` 至 `2026-12-16 11:17`）全球 AaaS（Agent-as-a-Service）领域迎来密集商业化与托管平台落地潮：海外以 GitHub Copilot 云端 Agent 七连发、xAI Grok Bot 1.11.3 官方确认 Web Apps 托管与 Code Mode 加速（同步暴露多起磁盘溢出与规则漂移故障）、AWS Bedrock AgentCore 策略网关与 FinTech 五智能体生产实践、Google Workspace 零 GCP 启用 Antigravity 及 Hyperagent 2.0 融资 6,000 万美元为代表；国内则聚焦字节跳动火山引擎 FORCE 2026 原动力大会今日启幕披露豆包工作与飞书合计 ARR 超 65 亿元并重点展示 Managed Agents，腾讯 CodeBuddy 正式更名 WorkBuddy Code 5.0 落地安全沙箱与开放平台，以及 MiniMax OpenAgentCore 24 小时连发至 `v0.7.0`。

## 重点动态

- **GitHub Copilot 云端 Agent 体系单日七连发（12-15）**：GitHub 为云端编程会话正式开放 [Computer Use 桌面交互](https://github.blog/changelog/2026-12-15-github-copilot-computer-use-available-on-linux-and-in-the-cloud-select-an-option/) 与 [云端工作台 GA](https://blog.github.com/changelog/2026-12-15-new-ways-to-build-and-test-with-copilot-in-the-cloud/)（文件管理、交互终端、私有端口转发及 Tailscale 内网接入），配套上线 [Cloud Agent Merge 自动修评审与告警](https://github.blog/changelog/2026-12-15-agent-merge-in-the-cloud-adds-review-fixes-and-easier-rollout-at-scale/)、[Copilot Automations 分享与分支工具](https://blog.github.com/changelog/2026-12-15-copilot-automations-easier-sharing-and-new-tools/)、[Code Review Adaptive/Max 分级计费](https://blog.github.com/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/)、[PR Artifacts 公测](https://blog.github.com/changelog/2026-12-15-pull-request-artifacts-public-preview/) 与 [GitHub Noodles 技术预览](https://github.blog/changelog/2026-12-15-github-noodles-in-technical-preview)，完成“规划白板 → 云端沙盒执行 → 交互式证据审查 → 自动合并”全闭环。

- **火山引擎 FORCE 2026 上海大会今日启幕，豆包工作与飞书 ARR 超 65 亿（12-16）**：字节跳动在 [2026 火山引擎 FORCE 原动力大会](https://www.volcengine.com/event/force-2612) 主舞台集中展示全托管服务平台 **Managed Agents**、**豆包工作** 与会场 **FORCE Skill**；CEO 梁汝波披露[飞书与豆包工作合计企业 ARR 突破 65 亿元](https://www.stcn.com/article/detail/4383107.html)，豆包工作上线不足 4 个月 DAU 破 1,200 万；火山引擎总裁谭待披露[豆包大模型日均 Tokens 突破 400 万亿、大模型业务 ARR 超 500 亿元](https://finance.ifeng.com/c/8ytkmoXQ4fL)。

- **xAI Grok Bot 1.11.3 官方坐实 Web Apps 托管并上线 Code Mode，同时大规模实例故障频发（12-15）**：[Grok Bot 1.11.3 更新日志](https://grok.com/product/bot/changelog)（美西时间 12-14 补录）正式确认支持对话内一键发布托管 Web 应用、自动配置 Postgres 与 4 项安全预检，推翻昨日传闻定性；12-15 又通过 `@bot` 推出宣称省 30% Token、提速 2 倍的 [Code Mode](https://teslanorth.com/2026/12/15/grok-bot-code-mode-fewer-tokens/)，但同日第三方审计与 Cursor 论坛集中爆发 423 GiB 磁盘溢出停摆与 58 Bot 车队规则漂移事故。

- **腾讯 CodeBuddy 正式更名 WorkBuddy Code 5.0 并同步开放近 50 款 AI 创作工具接入（12-15）**：腾讯云下午正式落地更名并推出 [WorkBuddy Code 5.0](https://www.ithome.com/1/042/121.htm)，引入策略化安全沙箱、`/Goal`、不中断干预（`Steer`/`/btw`/`Fork`）、Browser Use 与预置角色 Team 模式（[Pandaily 报道](https://pandaily.com/tencent-workbuddy-code-5-0-security-sandbox-goal-mode-browser-use)披露输入 Token 降 46.2%、WorkBuddy DAU 超 1,000 万），并与[近 50 家创作工具伙伴](https://www.ithome.com/1/041/979.htm)打通全链路。

- **MiniMax OpenAgentCore 24 小时连发至 `v0.7.0` 补齐开源 Managed Agents 版图（12-15~16）**：开源 Go 语言 Managed Agents 实现从昨日 `v0.2.0` 一路狂飙经 E2B 沙盒接入、中英双语、Admin/User 双角色与飞书插件、`oac` 全量 CLI 直至 [OpenAgentCore v0.7.0 单框架控制台重构](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.7.0)，成为对标 Anthropic 托管协议最活跃的自托管参考实现。

<figure class="source-image">
  <a href="https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.7.0"><img src="https://raw.githubusercontent.com/MiniMax-AI/OpenAgentCore/main/docs/assets/console-session.png" alt="MiniMax OpenAgentCore 控制台会话界面：展示持久托管 Agent 会话执行与事件流" loading="lazy" /></a>
  <figcaption><a href="https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.7.0">配图来源：MiniMax-AI/OpenAgentCore 官方仓库（README 会话控制台界面，对应 v0.7.0 全新单框架控制台重构版本）</a></figcaption>
</figure>

- **AWS Bedrock AgentCore 与 Google Workspace/Vertex 双线加码企业可控托管（12-15）**：AWS 为 [AgentCore Policy Authoring 新增 Guardrails 四重效果](https://aws.amazon.com/blogs/machine-learning/introducing-support-for-new-effects-with-amazon-bedrock-guardrails-in-amazon-bedrock-agentcore-policy-authoring/) 并公开 [Amazon FinTech 五智能体财资生产案例](https://aws.amazon.com/blogs/machine-learning/build-human-in-the-loop-multi-agent-workflows-with-amazon-bedrock-agentcore/)（开户周期减半）；Google 允许 Workspace 账号[免 GCP 项目直接启用 Antigravity](https://workspaceupdates.googleblog.com/2026/12/simplify-and-manage-google-antigravity-usage-for-Google-Workspace-accounts-and-explore-Google-AI-in-the-new-AI-discovery-hub.html)，并为 Vertex Agent Engine 加入 Access Transparency；此外 Airtable 联创拆出的多人协作企业 Agent 平台 **Hyperagent 2.0** 完成 6,000 万美元种子轮。

## 远程/云端 Agent 执行（Devin 与 xAI/Grok 专项）

### Cognition Devin 专项核查

- **常规渠道状态**：核查 `cognition.com/blog`（最新 12-03）、`devin.ai/blog`（最新 12-14 *Outcomes and Budgets*，昨日已报不再重复）、`docs.devin.ai/cli/changelog/stable`（最新 12-09 `v3000.17.16`）与 `devin.ai/pricing`（Free $0 / Pro $20 / Max $200 / Teams $80 每席位 / Enterprise 定制），以上四处均**无新增**；`status.devin.ai/` 抓取受限失败（已记入采集状态）。
- **12-14 晚间发布说明补录与媒体拆解**：[Devin Release Notes](https://docs.devin.ai/release-notes/overview) 在昨日扫描窗口后补录了 12-14 细节更新：Red Team 扫描新增 Secret 凭据引用、支持对未预建快照的任意 Git 仓库执行扫描、上线一次性登录链接与验证码、正式弃用组织用量上限并自动迁移至 Budgets、新增 Azure DevOps `Open PRs as` 及 Modern Web Guidance 插件。12-15 [The New Stack 深度文章](https://thenewstack.io/cognition-devin-outcomes-budgets/)则从按结果计费与预算护栏角度复盘了该体系对企业异步编程预算治理的意义。

### xAI / Grok / Cursor 专项核查

- **Grok Bot 1.11.3 官方确认 Web Apps 托管发布（推翻昨日传闻定性）**：[Grok Bot Changelog](https://grok.com/product/bot/changelog) 与 [Grok 产品更新总览](https://grok.com/product/changelog)（美西时间 12-14 晚间上线，晚于昨日 11:25 CST 扫描）正式披露 **1.11.3**：Bot 可在对话内直接构建并发布托管 Web 应用，提供 `Publish` 与 `App secrets` 交互卡片及 Library 内 `Apps` 管理页，平台自动配额 Postgres 数据库、为私密/团队应用提供 Grok Build 登录鉴权，并在发布前执行 4 项静态密钥/Source-map 检查及 AI 安全复审。同版还上线 Outlook 新邮件到达触发 Routines、OneNote 连接器、X Premium 每周 Bot Computer 额度、无团队绑定个人 Bot 保留自有技能、共享会议视图（`/bot list`/`help`/`kick`）与替换沙盒时自动扩容磁盘重试。
- **Code Mode 宣布脚本化提效**：12-15 `@bot` 官方账号在 X 公布新模式 **Code Mode**，据 [TeslaNorth 报道](https://teslanorth.com/2026/12/15/grok-bot-code-mode-fewer-tokens/)，该模式将重复任务与多步编排转化为可执行脚本复用，官方宣称复杂任务最高节省 **30%** Token 且执行速度提升 **2 倍**，但未公开基准拆分及对应订阅配额是否上调。
- **第三方实测审计与 Cursor 论坛故障集中爆发**：12-15 [Totalum 实测评测](https://www.totalum.app/blog/grok-bot-web-apps-2026) 与 [ExplainX 核查报告](https://explainx.ai/blog/grok-bot-publish-web-apps-hosting-postgres-sign-in-vercel-claimed-vs-verified-december-2026) 指出，当前 Grok Bot Web Apps 仍缺少数据库导出/备份能力、未明示单应用配额上限，且撤回或下线应用将直接删除关联 Postgres 数据库。同期 Cursor 社区单日新增 5 起高影响托管执行故障帖：
  - [Forum #180770](https://forum.cursor.com/t/urgent-grok-bot-computer-down-5-days-store-larger-than-disk-423-gib-all-bots-stopped-ticket-t-m87358/180770)：用户报告持久化存储膨胀至 `423.0 GiB` 超出 `119.2 GiB` 磁盘限额致全量 Bot 停摆 5 天，客服后续人工迁移至临时更大磁盘；
  - [Forum #180793](https://forum.cursor.com/t/grok-bot-computer-browser-screenshot-not-answering-since-dec-12-restore-failed-store-larger-than-disk-ticket-t-m83861/180793)：`147.4 GiB`（约 68 万文件）恢复失败导致 12-12 起浏览器截图无响应；
  - [Forum #180743](https://forum.cursor.com/t/grok-bot-down-for-more-than-100-hours/180743) 与 [Forum #180809](https://forum.cursor.com/t/grok-bot-stuck-in-loading-mode-computer-frozen/180809)：分别反馈 Bot 停服超 100 小时及长期卡在 Loading / Computer 冻结；
  - [Forum #180819](https://forum.cursor.com/t/grok-bot-rules-not-applied-across-bots-routines-ignoring-updated-rules-and-cards-lapsing-8-to-15-dec/180819)：一名运行 **58 个 Bot / ~73 条 Routines** 的重度用户在 12-08 至 12-15 期间记录到跨 Bot 规则漂移、Routines 无视更新后的规则与连接器，以及 96 张询问卡中 22 张、54 张审批卡中 17 张超时失效。
- **其余渠道状态与周边仓库**：`grok.com/news`（最新 12-14）、`grok.com/product/build/changelog`（最新 12-10）、`grok.com/product/api/changelog`（最新 09-30）、`docs.grok.com/developers/release-notes`（最新 11-19）及 `cursor.com/changelog`（最新 12-07）均**无新增**。[Cursor Status](https://status.cursor.com/)（与 `status.x.ai` 共享状态页）维持自 12-06 起的 `Origin` 组件 `Degraded` 提示，其余 Grok 服务标注为 `Operational`。GitHub 生态侧，[cursor/plugins #1550](https://github.com/cursor/plugins/pull/1550) 于 12-16 UTC 合并（同日另合入 `#1548`、`#1549` 第三方插件），[xai-org/plugin-marketplace](https://github.com/xai-org/plugin-marketplace/commit/54046360a5dfb1b67cac120ab9ea310cb9ff25da) 合入 `#2725`，而 `xai-org/xai-sdk-ts` 与 `xai-sdk-python` 均无新增。

### 其他远程沙盒与执行引擎

- **Cloudroom 沙盒原地弹性扩容与崩溃救援（12-15 深夜 UTC）**：[Cloudroom gui-v205](https://github.com/davidondrej/cloudroom/releases/tag/gui-v205) 与 [core-v0.1.162](https://github.com/davidondrej/cloudroom/releases/tag/core-v0.1.162) 上线，云端 Agent 遇到算力瓶颈时可向用户请求批准，获批后通过 `room-cli` 原地动态提升当前沙盒 CPU 与内存配额，且 Teleport 支持从崩溃会话中恢复工作区状态。
- **OpenHands 云端配置化启动（12-15 UTC）**：[OpenHands #20462](https://github.com/OpenHands/OpenHands/pull/20462) 合并支持在启动云端沙盒时直接注入 Cloud Agent Profiles 启动选项，简化多团队云端代理预设切换。

## 海外厂商动态

- **GitHub Copilot 云端 Agent 与人机协同生态全链路落地（12-15）**：
  - **云端 Computer Use 与 Workbench GA**：Copilot 云端会话支持在沙盒内操控桌面应用与预装浏览器并留存录屏截图（[Computer Use 更新](https://github.blog/changelog/2026-12-15-github-copilot-computer-use-available-on-linux-and-in-the-cloud-select-an-option/)）；同时[云端工作台正式 GA](https://blog.github.com/changelog/2026-12-15-new-ways-to-build-and-test-with-copilot-in-the-cloud/)，提供可视化文件树上传下载、交互式终端、私有端口转发及通过 `COPILOT_TAILSCALE_AUTH_KEY` 接入 Tailscale 私有内网服务的能力。
  - **Cloud Agent Merge、Automations 与分级代码评审**：[Cloud Agent Merge](https://github.blog/changelog/2026-12-15-agent-merge-in-the-cloud-adds-review-fixes-and-easier-rollout-at-scale/) 新增自动响应评审意见与 GHAS 扫描告警并支持仓库/组织 Ruleset 批量开启（额度计入 PR 作者）；[Copilot Automations](https://blog.github.com/changelog/2026-12-15-copilot-automations-easier-sharing-and-new-tools/) 开放链接一键复制分享、`Change branch` 及 Issue/PR Artifacts 工具；[Code Review 更新](https://blog.github.com/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/) 推出多模型交叉校验 `Max` 模式（单次均价约 $10，对比 `Balanced` $1.50 / `Lite` $0.25）并将于 2027-01-14 将 `Adaptive` 设为默认。
  - **GitHub Noodles 与 PR Artifacts 协同证据层**：GitHub 推出白名单技术预览产品 [GitHub Noodles](https://github.blog/changelog/2026-12-15-github-noodles-in-technical-preview)，把决策记录、可点击 HTML 原型、白板与 Checklist 放在仓库旁，并可通过 Noodles MCP 插件由 Copilot 或本地 Agent 接手执行；[PR Artifacts 公测](https://blog.github.com/changelog/2026-12-15-pull-request-artifacts-public-preview/) 则通过 REST API、`gh-pr-artifact` 及 GitHub MCP Server `v2.3.0+` 让 Agent 向 PR 提交截图与交互式报告作为交付证据。

- **Anthropic Managed Agents 与跨主题企业 AaaS 协同（12-15，详见 Claude 专题页）**：
  - **受限沙盒 API 收紧与 IaC 演进**：Anthropic 正式自 12-15 起分阶段拦截 Managed Agents 受限网络沙盒调用敏感平台 API（包括禁止跨组织 API Key、禁止创建/修改 Agent/Session/Environment/Deployment 及写入 Vault/Memory Store，见[安全约束文档](https://platform.claude.com/docs/en/managed-agents/limited-sandbox-api-calls)）；同时发布 [`terraform-provider-anthropic v0.2.0`](https://github.com/anthropics/terraform-provider-anthropic/releases/tag/v0.2.0)，以破坏性架构升级重写 Managed Agents 的 `effort` 与 `permission_policy` 对象并增强日志脱敏。
  - **远程访问、CRM 托管与内部 4.3 万 Agent 实证**：[Claude Desktop SSH 会话 GA](https://claude.com/changelog/ssh-sessions-in-claude-desktop-are-generally-available) 与 [Claude Code MCP 事件订阅 Beta](https://claude.com/changelog/mcp-event-subscriptions-in-claude-code)（加上语音对话 Beta）拓展了远程长周期工作入口；[Salesforce in Claude 正式 GA](https://claude.com/resources/articles/salesforce-in-claude)（37 项销售技能，支持后台日程简报、Slack 串摘要与审批写入 CRM，已落地 GitLab、Siemens 及 1.4 万名 Salesforce 销售）。Anthropic Institute 发布[《Evidence from scaling agents at Anthropic》](https://www.anthropic.com/institute/scaling-agents)，披露内部已有 **43,000** 个并发 Agent（8:1 员工比、占内部公开消息 99%），同时揭示了单任务触发 61,435 次重复权限请求的失控边缘案例。

- **OpenAI Codex 云会话、Agent Fleet 事件与企业实证（12-15~16，详见 OpenAI 专题页）**：
  - **Codex CLI 与 Fleet 编排原语**：[`codex rust-v0.178.0`](https://github.com/openai/codex/releases/tag/rust-v0.178.0) 新增 `/goal`、`/persistent` 与实验性 Windows `/agents` 云端会话切换；`openai-openapi` 连夜新增 [`agent.fleet.finished`](https://github.com/openai/openai-openapi/commit/f3810ac5531496e6b030c9f1d2bf1c5082dec3b8)、`fleet_id` 过滤与[会话预算消耗百分比 Webhook](https://github.com/openai/openai-openapi/commit/c94abed510e45e77d4625cd2ce2d446c368d0919) 等编排事件；[`openai-agents-python #6766`](https://github.com/openai/openai-agents-python/pull/6766) 推进 SQLite/Postgres 持久化后台任务队列（此前 `#6725` 已合入 Typed A2A 客户端）。
  - **Dot Email 通信入口与企业报告**：ChatGPT Agent 专属邮箱 [Dot Email 开启 Plus 灰度](https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email)（支持外部收发）；OpenAI [《Enterprise AI in 2027》](https://openai.com/index/enterprise-ai-in-2027/) 显示企业侧已有 **76%** 的 Token 消耗来自 Agent 工作流而非单轮问答。

- **Google Workspace、Vertex Agent Engine 与零售代理商业化（12-15）**：
  - Google Workspace 宣布组织可[免建 GCP 项目直接启用 Google Antigravity](https://workspaceupdates.googleblog.com/2026/12/simplify-and-manage-google-antigravity-usage-for-Google-Workspace-accounts-and-explore-Google-AI-in-the-new-AI-discovery-hub.html) 并上线 AI Discovery Hub，同时在 [Workspace Updates 主流](https://workspaceupdates.googleblog.com/) 披露 Workspace Studio 流程新增步骤级 `My approval required` 人工审批节点。
  - [Vertex AI Release Notes](https://docs.cloud.google.com/vertex-ai/docs/release-notes)（12-15）宣布 Vertex AI Agent Engine 正式支持 **Access Transparency** 访问透明审计日志，[Gemini Enterprise Agent Platform 文档](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes) 同步落档 Harbor 隔离沙盒评测机制；Google Cloud 同日联合 12 家全球零售商发布[假期代理购物案例](https://www.googlecloudpresscorner.com/2026-12-15-12-Days-of-Agentic-Shopping-How-Global-Retailers-Use-Google-Clouds-Gemini-for-Customer-Experience-to-Reinvent-the-Holiday-Customer-Journey)（涵盖 Albertsons 1,600 家药房、Macy's、Ulta 等，结合 UCP 协议完成引导式下单）。

- **AWS Bedrock AgentCore 策略网关扩展与 FinTech 生产标杆（12-15）**：
  - AWS 发布 [AgentCore Policy Authoring 联动 Bedrock Guardrails 新机制](https://aws.amazon.com/blogs/machine-learning/introducing-support-for-new-effects-with-amazon-bedrock-guardrails-in-amazon-bedrock-agentcore-policy-authoring/)，将 Dogwood 编译的自然语言策略扩展出 `redactInput`、`redactOutput`、`suppressOutput` 与 `interruptOutput` 四种运行时动作（同时官方明确指出：阻断工具输出并不会自动回滚已执行写入）。
  - AWS 博客详细拆解了 [Amazon FinTech 多智能体财资开户系统](https://aws.amazon.com/blogs/machine-learning/build-human-in-the-loop-multi-agent-workflows-with-amazon-bedrock-agentcore/)：以 5 个 Strands Agents 分别部署于独立每会话微虚拟机（AgentCore Runtime microVM），经 AgentCore Gateway MCP 接入内部系统与 Guardrails PII 脱敏，并由 DynamoDB/SQS 对账循环协调人工复核提交，使新实体开户周期由 5–7 周降至 2–3 周、表单有效准确率从约 30% 提至 **>90%**。

- **Hyperagent 2.0 融资 6,000 万美元切入“多人协作 AI 员工”（12-15）**：据 [Dealroom](https://dealroom.co/news/182166-airtable-s-howie-liu-spins-out-hyperagent-raises-60m-seed/) 与 [CellCog 解析](https://cellcog.ai/blog/hyperagent-2-0/)，Airtable 联合创始人 Howie Liu 已将 **Hyperagent** 独立拆分并完成 Benchmark、Thrive、Coatue、Greenoaks 与 YC 参与的 **6,000 万美元**种子轮融资，同步开放 **Hyperagent 2.0** 等候名单，主打“多人共享 AI 员工”、角色权限治理、群聊/群组语音会议、聚合审批收件箱及 Code Mode 自动化脚本执行（官方称内部日均处理超 500 亿 Tokens，公开定价与 GA 时间尚未公布）。

- **Vercel、Cloudflare、LangChain、Stagehand 与 Mastra**：
  - **Vercel**：[Security Review 上线定时深度扫描](https://vercel.com/changelog/security-review-now-supports-scheduled-deep-scans)（Pro/Enterprise 最多配置 20 条计划）；开源调度内核 [`vercel/eve@1.16.0`](https://github.com/vercel/eve/releases/tag/eve%401.16.0)（紧随 `v1.15.0`）新增 Slack 原生 Stop 停止按钮、Git 扩展自动生成 PR 审计证据以及决策追踪事件。
  - **Cloudflare**：[Cloudflare Changelog](https://developers.cloudflare.com/changelog/) 显示 12-15 为 **MCP Server Portal** 推出自动共享 OAuth 回调地址配置；托管运行时 [`cloudflare/agents@0.37.0`](https://github.com/cloudflare/agents/releases/tag/agents%400.37.0) 支持直接向 Cloudflare Agents 控制台导出 OTLP GenAI spans 追踪。
  - **LangChain**：[LangChain 博客](https://www.langchain.com/blog)于 12-15 发布以 Deep Agents + LangSmith + 开源权重模型推进科学发现的架构实践；[`open-swe`](https://github.com/langchain-ai/open-swe/commit/c8b10fed23166d59ad37e8c9e41d515df9b6cb60) 合入 Robin Slack 沙盒访问私有仓库，[`deepagents #8444`](https://github.com/langchain-ai/deepagents/pull/8444) 阻断 Talon 凭据写入记忆与回复（另 `#8521` 修复延迟 MCP 定义缓存稳定性），[`langgraph cli==0.5.2`](https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.2) 则强化 `langgraph up` 弃用及托管部署计费提示。
  - **Stagehand & Mastra**：Browserbase 发布 [`stagehand-python@4.5.0`](https://github.com/browserbase/stagehand/releases/tag/stagehand-python%404.5.0) 强化浏览器云端动作定位器链与控制台监听；[Mastra 主干](https://github.com/mastra-ai/mastra/commit/c403457f6bc2011145da4b6b5f7f3a58aea5094d) 修复持久 Agent 结构化输出及 MCP 代理生命周期管理。

- **海外静默核查（无新增）**：Microsoft Foundry（最新 12-11）、Copilot Studio（最新 11 月）、Amazon Q（最新 11-05）、Factory（最新 12-08）、CrewAI（最新 06-22）、Replit（最新 12-04）、Lindy（最新 12-11）、Amp（最新 12-10）、Manus（无新更新公告）、Dify（最新 12-11）本窗口均**无新增**。

## 中国厂商动态（重点聚焦字节跳动）

- **字节跳动 / 火山引擎 FORCE 2026 上海开幕：Managed Agents 亮相，豆包工作+飞书 ARR 破 65 亿（12-16）**：
  - [2026 火山引擎 FORCE 原动力大会](https://www.volcengine.com/event/force-2612)（12-16 至 12-18）今日在上海启幕，官网与主会场重点展示 **Managed Agents（全托管 Agent 服务平台）**（免自建运行时、自研 Harness 与豆包模型双向协同优化、红黄绿分级数据治理）、原生融合飞书与企业文档权限体系的 **豆包工作**，以及依托 [`volcengine-agent-toolkit v1.13.0`](https://github.com/volcengine/volcengine-agent-toolkit/releases/tag/v1.13.0) 驱动的大会专属 **FORCE Skill**。
  - 字节跳动 CEO 梁汝波在今日上午主论坛披露，[飞书与豆包工作合计企业客户 ARR 已超 65 亿元，豆包工作上线不足四个月日活突破 1,200 万](https://www.stcn.com/article/detail/4383107.html)；火山引擎总裁谭待披露[豆包大模型日均 Tokens 调用量突破 400 万亿、字节跳动大模型业务 ARR 超 500 亿元](https://finance.ifeng.com/c/8ytkmoXQ4fL)，火山引擎“万亿 Token 俱乐部”企业客户超 500 家、豆包工作+飞书“万亿俱乐部”超 100 家。同期 [嘉环科技与火山引擎签约](https://finance.ifeng.com/c/8ytgEZlVIaA) 联合打造企业智能体行业交付方案。
  - **字节 Agent 开源与交互协同栈同步演进**：智源社区/机器之心 12-15 发布 [TRAE Agent Team 深度实测](https://hub.baai.ac.cn/view/60687)，拆解其 Super Agent 调度、飞书机器人及 Agent Flow 多智能体白板编排；上下文引擎 [`volcengine/OpenViking #9430`](https://github.com/volcengine/OpenViking/pull/9430) 统一 SuperAgent 管理台一体化工作区外壳并修复飞书头像闪烁（同日合入 `#9426` 决策抽屉及 [`#9349` `context_quotas.json` 上下文配额](https://github.com/volcengine/OpenViking/pull/9349)）；[`bytedance/deer-flow`](https://github.com/bytedance/deer-flow/commit/e01ac221afee55d64d1d39d717a92964ac788a97) 则在 12-16 UTC 合并缓存命中统计上限、上下文预算修剪保护与 Discord 线程连续性修复。

- **腾讯 CodeBuddy 正式更名 WorkBuddy Code 5.0 并同步拓展创作工具开放平台（12-15）**：
  - 腾讯云于 12-15 下午正式完成品牌更名并开放 [WorkBuddy Code 5.0](https://www.ithome.com/1/042/121.htm) 体验：支持策略化安全沙箱（规则范围内自动备份与免逐一确认）、`/Goal` 目标自驱执行、`Steer` / `/btw` / `Fork` 非中断动态纠偏、Browser Use 浏览器实测、微信小程序编译真机预览、预置角色 Team 模式、Session Trace View 与跨设备对话导入导出。据 [Pandaily 报道](https://pandaily.com/tencent-workbuddy-code-5-0-security-sandbox-goal-mode-browser-use)，5.0 较 4.12 输入 Token 降低 **46.2%**、平均任务耗时降低 **45.7%**、解决率提升 **6%**，WorkBuddy 整体 DAU 已突破 **1,000 万**（需注意部分工具重命名可能影响旧版自定义 Hook 兼容）。
  - 同日 [WorkBuddy 开放平台](https://www.ithome.com/1/041/979.htm) 宣布接入近 **50 款** AI 创作工具（含 LibTV 超 700 万次调用、Flova 超 280 万次等，覆盖 55 个场景），提供统一 Buddy Apps 全链路交付；开源侧 [`Tencent/teamai-cli v0.32.0`](https://github.com/Tencent/teamai-cli/releases/tag/v0.32.0) 同步修复跨模型与 Grok 流式会话重组问题。

- **MiniMax OpenAgentCore 24 小时连发至 `v0.7.0`**：自昨日 `v0.2.0` 起在 24 小时内连续发布 `v0.3.0` 至 [`v0.7.0`](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.7.0)，火速补齐 E2B 云沙盒驱动、中英双语 Console、Admin/User 双角色 Spaces 隔离、飞书频道插件、`oac` 118 项全量 API 命令行工具及全站单框架 Console UI 重构，建立起可自托管的企业级 Managed Agents 参考标准。

- **阿里 / Qwen / Qoder**：[`QwenLM/qwen-code v0.30.3`](https://github.com/QwenLM/qwen-code/releases/tag/v0.30.3) 及 12-16 凌晨主干合并推进托管守护进程（daemon）与 Managed Web Shell 能力，涵盖 PR `#19964` 守护进程 Hook 管理 API 与热重载 UI、`#20811` Event Inbox 静默 Managed 进展摘要、以及 `#20724` Hosted 输出原子提交与 `#20604` H2 增量恢复；[Qoder 官方文档](https://docs.qoder.com/) 按期于 `2026-12-15 00:00` 下线普通账号 `Kimi-K2.8-Preview`，其余 `ide`（12-04）、`cloud-agents`（11-22）、`cli`（12-11）与 `qoderwake`（12-09 `1.2.31`）均**无新增**。

- **百度与智谱静默核查**：百度 `comate.baidu.com/zh/news`（长期停更）与智谱 `zcode.z.ai/cn/changelog`（最新 12-08 `4.2.0`）及 `zai-org/zcode-plugins` 本窗口均**无新增**。

## Coding Agent / Harness 的 AaaS 边界

| 工具 / 项目 | 本日状态 | 是否进入 AaaS 主体及判断依据 |
| --- | --- | --- |
| **WorkBuddy Code 5.0 + 开放平台** | 12-15 正式发布 | **是**：带安全沙箱策略、Team 模式、跨设备同步与近 50 款云端创作工具开放平台调度，详见上文。 |
| **OpenAgentCore v0.7.0** | 12-15~16 连发 | **是**：完整的控制面/Runner/E2B 与 MicroSandbox 调度及飞书频道托管实现，详见上文。 |
| **Codex CLI rust-v0.178.0** | 12-15 发布 | **部分进入**：本地 CLI 仅作参考，但新增 `/goal`、`/persistent` 及 Windows `/agents` 云会话接入（详见 OpenAI 专题页）。 |
| **Qwen Code v0.30.3** | 12-15~16 发布 | **部分进入**：仅取 daemon Hooks API、Managed Web Shell 与 Hosted 提交能力；纯本地 CLI 交互边界详见开源专题页。 |
| **OpenCode** | 12-16 主干合入 `session_tools`/`subagent_join` | **否（归入开源边界）**：[anomalyco/opencode](https://github.com/anomalyco/opencode) 主要强化本地/自托管多会话编排原语，详见开源专题页。 |
| **SakanaCode** | 12-15 官方发布 | **否（归入开源边界）**：[SakanaAI/SakanaCode](https://sakana.ai/sakana-code-release/) 为本地 Rust+Wasm 可扩展 Harness（付费 `Fugu Max v2` 为 MaaS），详见开源专题页。 |
| **Pi Coding Agent** | 12-16 `p4` 持续提交 | **否（归入开源边界）**：[earendil-works/pi](https://github.com/earendil-works/pi) 无新发行版与云托管服务，详见开源专题页。 |
| **DeepSeek Harness (DSH)** | 12-16 社区讨论 | **否（归入开源边界）**：[deepseek-harness #15790](https://github.com/deepseek-ai/deepseek-harness/discussions/15790) 等反馈聚焦 Windows 本地受限沙盒与自升级，无新发行版，详见开源专题页。 |
| **Moonshot kimi-code 2.10.1 / 1.7.1** | 12-15 发布 | **否（归入开源边界）**：[`kimi-code-desktop@1.7.1`](https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.7.1) 仅为本地 CLI/Desktop 补丁。 |
| **Cline / Aider / Continue / Roo Code** | 无新增 | **无新增**：各自仓库在过去 24 小时均无新托管版本或云服务发布。 |

## AaaS 与 MaaS/PaaS 边界说明

本专题严格执行“**托管执行、异步生命周期、环境与权限治理、企业多渠道编排**”四维准入线：
- **仅模型权重、推理 API 或模型路由新增**（如 GitHub Copilot 上线 Fireworks 托管 `Kimi K3.1 Pro`、Sakana `Fugu Max v2`、NVIDIA `Nemotron 3.5 Decision 8B`、Vercel AI Gateway 新增模型）归为 **MaaS**，下沉至下方《邻近信号观察池》；
- **仅裸沙盒、网关隧道或密文注入基础设施**（如 Fly.io `Sprites 2.0`、`datasette-secrets`、Cloudflare 后量子 TLS Workers）归为 **PaaS**，同样不挤占 AaaS 主条目；
- **本地 CLI / IDE 补丁或纯单机 Harness** 统一外链至开源专题页并标注边界，只有具备云端会话控制面、企业租户治理或后台托管运行时的更新才纳入今日主动态。

## 观察池

### 24–72 小时持续追踪

- **Google Antigravity Workspace 权限失同步集中报错**：[Google AI 开发者论坛 Antigravity 版块](https://discuss.ai.google.dev/c/antigravity/64) 12-15 至 12-16 密集出现 Workspace 账号报 `"No Gemini Enterprise license found"`、CLI `1.5.23`/`1.5.31` 状态不同步、`Opus 5.5` 极速耗尽额度及 `v2.40.0–v2.41.1` `ask_question` 弹窗异常反馈，需结合昨日零 GCP 启用放量同步追踪官方修复。
- **OpenAI Skydive 按秒扣点实测提前外泄与 Prism 早期中断（详见 OpenAI 专题页）**：[OpenAI Skydive macOS 指南](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac) 明确按秒消耗 `50–500 credits/min`；[ZDNet 实测长文](https://www.zdnet.com/innovation/openai-skydive-computer-use-agent-hands-on/) 12-15 提前上线后警示其速度极快但极易高耗额，同步观察 [OpenAI Status 私有插件技能故障](https://status.openai.com/incidents/f3w0chxa) 及 `Prism` 在 1-1 正式停服前的提前断连反馈。
- **火山引擎 FORCE 2026 次日/三日（12-17~18）细则待落地**：重点跟踪大会分论坛是否正式发布 **Managed Agents** 公开按量/套餐定价、SLA 指标与沙盒隔离架构白皮书。
- **E2B Python SDK 维护提交**：[`e2b-dev/E2B #2216`](https://github.com/e2b-dev/E2B/pull/2216) 仅移除 `packaging` 外部依赖改为内置 `envd` 版本解析，属轻量工程维护。

### 72 小时外较旧背景对照

- **DBTA 12-15 通讯重提 AWS Shared Kiro Crew 与 Datadog AI Control Plane**：经核对二者首发时间为 11-30 AWS re:Invent 期间，属通讯聚合回热，不作为 24h 新发重复计入。

## 日期未确认

- **`cloudflare/cloudflare-os` 共享工作区私有资源风险告警**：PR [`#1474`](https://github.com/cloudflare/cloudflare-os/pull/1474) 于 12-16 UTC 合入主干（同步推进 `#1409`、`#1466`），但对应控制台正式发布日期待定；另有 `AgnesAI-Labs/agnes-harness` 仍缺乏明确首版发布时间戳（详见开源专题页）。

## 未证实传闻

- **Grok Bot Web Apps 由 Vercel 托管传闻（1 个二级转述源，未获双方官方证实）**：ExplainX 等第三方评测称 Vercel CEO Guillermo Rauch 发文提及 Vercel 驱动 Grok Bot Web Apps 托管，但 `grok.com/product/bot/changelog` 与 Vercel Changelog 双方官方页面均未披露底层托管商细节，按“未证实传闻”保留观察。
- **Grok Bot 通用存储扩容配额政策猜想（1–2 个社区工单源，未获官方确认）**：Cursor 论坛 `#180770` 等个别工单显示客服曾人工把溢出用户迁至临时更大磁盘，但官方尚未宣布面向全体订阅者的默认存储上限上调政策。

## 邻近信号观察池（MaaS / PaaS / OS）

- **Fly.io Sprites 2.0 GA 与 `datasette-secrets 0.3a1`（PaaS 沙盒基建，详见开源专题页）**：[Fly.io Sprites 2.0](https://fly.io/blog/sprites-2/) 正式 GA 推出持久化微虚拟机沙盒网络与休眠/快照控制，Simon Willison 同步发布配合运行的 [datasette-secrets 0.3a1](https://simonwillison.net/2026/Dec/15/datasette-secrets/)（`datasette-agent-sandbox-sprites`）。
- **GitHub Copilot 接入 Fireworks AI 托管 `Kimi K3.1 Pro`（MaaS 供给侧）**：[GitHub Changelog](https://blog.github.com/changelog/2026-12-15-kimi-k3-1-pro-is-now-available-in-github-copilot/) 新增 `Kimi K3.1 Pro`（按 AI Credits 计费、企业与商业版默认关闭），属于模型路由扩展而非独立 Agent 托管能力。
- **阿里 OpenGuardrail 确定性动作门禁（OS/安全底座，详见开源专题页）**：[alibaba/open-guardrail](https://github.com/alibaba/open-guardrail) 于 12-15~16 推进本地守护进程、Scenario Pack 注册表与基于冻结证据的确定性放行/拦截校验，为企业 Agent 补齐执行前安全门禁底座。
- **Agent 专用决策小模型与网关底座（MaaS/PaaS，详见开源专题页）**：[NVIDIA 开源 Nemotron 3.5 Decision 8B](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/) 面向高并发工具选择与路由决策；SakanaAI 推出闭源付费 API 模型 `Fugu Max v2`；Vercel AI Gateway 上线 `Gemini Decision 2` / `QuiverAI Arrow 2.5`，Cloudflare 推出 AI Gateway 自定义域名 API 与后量子 TLS Workers。

## 趋势研判

1. **“权限网关 + 不可逆审批”成为企业级 AaaS 标配分水岭**：从 Anthropic 12-15 封禁受限沙盒跨租户及部署写操作、AWS AgentCore 将 Guardrails 四重阻断写入 Gateway 并由 Amazon FinTech 在财资系统中将不可逆动作严格留在人工审批圈内，到阿里 OpenGuardrail 引入确定性证据门禁，行业正在从“给 Agent 装上沙盒”迈向“在运行时旁路与工具层内置不可绕过策略”。
2. **商用 ARR 放量与长周期状态稳定性撕裂并存**：字节跳动今日披露飞书+豆包工作 ARR 超 65 亿且大模型业务超 500 亿，OpenAI 企业报告印证 76% 企业 Token 源于 Agent，但同日 xAI Grok Bot 在 `423 GiB` 磁盘溢出停摆 5 天与 58 Bot 规模下的规则漂移及 Anthropic 6.1 万次权限循环暴露出“长生命周期状态回收、上下文配额与规模化一致性”仍是托管平台最脆弱的环节。
3. **AaaS 计费正快速向多维算力与深度分层分化**：GitHub Code Review 推出按复杂度与多模型和解定价的 `Lite`/`Balanced`/`Max`（最高 $10/次）以及 OpenAI Skydive 按秒消耗 `50–500 credits/min`、Devin 用 Budgets 取代简单用量上限，标志着纯固定席位制已无法覆盖长周期异步工作负载。
4. **开源全托管实现与人机协同画布双向夹击传统聊天框**：MiniMax OpenAgentCore 24 小时推至 `v0.7.0`、Qwen Code 强化 Managed Web Shell，叠加 GitHub Noodles、Hyperagent 2.0 与 TRAE Agent Flow，Agent 交互主界面正迅速从“单线程对话流”迁往“带原型、决策记录、证据 Artifact 与后台队列状态的多人协同工作区”。

## 来源链接

### Devin 与 xAI / Grok / 远程执行专项
- [Cognition Devin Release Notes（12-14 补录）](https://docs.devin.ai/release-notes/overview)
- [The New Stack：Cognition Devin Outcomes & Budgets 剖析](https://thenewstack.io/cognition-devin-outcomes-budgets/)
- [Grok Bot 1.11.3 Changelog](https://grok.com/product/bot/changelog)
- [Grok Product Changelog](https://grok.com/product/changelog)
- [TeslaNorth：Grok Bot Code Mode 报道](https://teslanorth.com/2026/12/15/grok-bot-code-mode-fewer-tokens/)
- [Totalum：Grok Bot Web Apps 2026 实测评估](https://www.totalum.app/blog/grok-bot-web-apps-2026)
- [ExplainX：Grok Bot Web Apps 核实与 Vercel 传闻对比](https://explainx.ai/blog/grok-bot-publish-web-apps-hosting-postgres-sign-in-vercel-claimed-vs-verified-december-2026)
- [Cursor Forum #180770：423 GiB 存储溢出停摆 5 天](https://forum.cursor.com/t/urgent-grok-bot-computer-down-5-days-store-larger-than-disk-423-gib-all-bots-stopped-ticket-t-m87358/180770)
- [Cursor Forum #180793：147.4 GiB 恢复失败与截图失联](https://forum.cursor.com/t/grok-bot-computer-browser-screenshot-not-answering-since-dec-12-restore-failed-store-larger-than-disk-ticket-t-m83861/180793)
- [Cursor Forum #180743：Bot 停机超 100 小时](https://forum.cursor.com/t/grok-bot-down-for-more-than-100-hours/180743)
- [Cursor Forum #180809：Loading 卡死与 Computer 冻结](https://forum.cursor.com/t/grok-bot-stuck-in-loading-mode-computer-frozen/180809)
- [Cursor Forum #180819：58 Bot 规模规则漂移与交互卡失效](https://forum.cursor.com/t/grok-bot-rules-not-applied-across-bots-routines-ignoring-updated-rules-and-cards-lapsing-8-to-15-dec/180819)
- [Cursor Status 官方状态页](https://status.cursor.com/)
- [cursor/plugins PR #1550](https://github.com/cursor/plugins/pull/1550)
- [xai-org/plugin-marketplace 提交 5404636](https://github.com/xai-org/plugin-marketplace/commit/54046360a5dfb1b67cac120ab9ea310cb9ff25da)
- [Cloudroom gui-v205](https://github.com/davidondrej/cloudroom/releases/tag/gui-v205)
- [Cloudroom core-v0.1.162](https://github.com/davidondrej/cloudroom/releases/tag/core-v0.1.162)
- [OpenHands PR #20462：Cloud Agent Profiles](https://github.com/OpenHands/OpenHands/pull/20462)

### 海外厂商与跨主题 AaaS 联动
- [GitHub Copilot 云端 Computer Use](https://github.blog/changelog/2026-12-15-github-copilot-computer-use-available-on-linux-and-in-the-cloud-select-an-option/)
- [GitHub Copilot 云端工作台与 Tailscale 接入 GA](https://blog.github.com/changelog/2026-12-15-new-ways-to-build-and-test-with-copilot-in-the-cloud/)
- [GitHub Cloud Agent Merge 自动修复与规模启用](https://github.blog/changelog/2026-12-15-agent-merge-in-the-cloud-adds-review-fixes-and-easier-rollout-at-scale/)
- [GitHub Copilot Automations 分享与分支工具](https://blog.github.com/changelog/2026-12-15-copilot-automations-easier-sharing-and-new-tools/)
- [GitHub Copilot Code Review Adaptive/Max 与密钥 AI 扫描](https://blog.github.com/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/)
- [GitHub Noodles 技术预览](https://github.blog/changelog/2026-12-15-github-noodles-in-technical-preview)
- [GitHub Pull Request Artifacts 公测](https://blog.github.com/changelog/2026-12-15-pull-request-artifacts-public-preview/)
- [Anthropic Managed Agents 受限沙盒 API 限制文档](https://platform.claude.com/docs/en/managed-agents/limited-sandbox-api-calls)
- [terraform-provider-anthropic v0.2.0](https://github.com/anthropics/terraform-provider-anthropic/releases/tag/v0.2.0)
- [Salesforce in Claude 正式 GA 专题页](https://claude.com/resources/articles/salesforce-in-claude)
- [Claude Desktop SSH 会话 GA](https://claude.com/changelog/ssh-sessions-in-claude-desktop-are-generally-available)
- [Claude Code MCP 事件订阅 Beta](https://claude.com/changelog/mcp-event-subscriptions-in-claude-code)
- [Anthropic Institute《Evidence from scaling agents at Anthropic》](https://www.anthropic.com/institute/scaling-agents)
- [OpenAI Codex CLI rust-v0.178.0](https://github.com/openai/codex/releases/tag/rust-v0.178.0)
- [OpenAI OpenAPI `agent.fleet.finished`](https://github.com/openai/openai-openapi/commit/f3810ac5531496e6b030c9f1d2bf1c5082dec3b8)
- [OpenAI OpenAPI 会话预算百分比事件](https://github.com/openai/openai-openapi/commit/c94abed510e45e77d4625cd2ce2d446c368d0919)
- [openai-agents-python PR #6766：SQLite/Postgres 后台任务](https://github.com/openai/openai-agents-python/pull/6766)
- [OpenAI ChatGPT Dot Email 使用指南](https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email)
- [OpenAI《Enterprise AI in 2027》](https://openai.com/index/enterprise-ai-in-2027/)
- [Google Workspace 启用 Google Antigravity 与 AI Discovery Hub](https://workspaceupdates.googleblog.com/2026/12/simplify-and-manage-google-antigravity-usage-for-Google-Workspace-accounts-and-explore-Google-AI-in-the-new-AI-discovery-hub.html)
- [Google Workspace Updates（Workspace Studio 审批节点）](https://workspaceupdates.googleblog.com/)
- [Vertex AI Release Notes（Agent Engine Access Transparency）](https://docs.cloud.google.com/vertex-ai/docs/release-notes)
- [Gemini Enterprise Agent Platform Release Notes（Harbor 沙盒评测）](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes)
- [Google Cloud 12 家全球零售商代理购物案例发布](https://www.googlecloudpresscorner.com/2026-12-15-12-Days-of-Agentic-Shopping-How-Global-Retailers-Use-Google-Clouds-Gemini-for-Customer-Experience-to-Reinvent-the-Holiday-Customer-Journey)
- [AWS Bedrock AgentCore Policy Authoring 联动 Guardrails](https://aws.amazon.com/blogs/machine-learning/introducing-support-for-new-effects-with-amazon-bedrock-guardrails-in-amazon-bedrock-agentcore-policy-authoring/)
- [Amazon FinTech 多智能体人机协同财资系统案例](https://aws.amazon.com/blogs/machine-learning/build-human-in-the-loop-multi-agent-workflows-with-amazon-bedrock-agentcore/)
- [Hyperagent 2.0 产品拆解](https://cellcog.ai/blog/hyperagent-2-0/)
- [Dealroom：Airtable 联创分拆 Hyperagent 并获 6,000 万美元种子轮](https://dealroom.co/news/182166-airtable-s-howie-liu-spins-out-hyperagent-raises-60m-seed/)
- [Vercel Security Review 定时深度扫描](https://vercel.com/changelog/security-review-now-supports-scheduled-deep-scans)
- [vercel/eve@1.16.0](https://github.com/vercel/eve/releases/tag/eve%401.16.0)
- [Cloudflare Changelog（MCP Portals 共享 OAuth 回调）](https://developers.cloudflare.com/changelog/)
- [cloudflare/agents@0.37.0](https://github.com/cloudflare/agents/releases/tag/agents%400.37.0)
- [LangChain Blog（Deep Agents 科学发现专文）](https://www.langchain.com/blog)
- [langchain-ai/open-swe 提交 c8b10fe](https://github.com/langchain-ai/open-swe/commit/c8b10fed23166d59ad37e8c9e41d515df9b6cb60)
- [langchain-ai/deepagents PR #8444：Talon 凭据脱敏](https://github.com/langchain-ai/deepagents/pull/8444)
- [langchain-ai/langgraph cli==0.5.2](https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.2)
- [Browserbase stagehand-python@4.5.0](https://github.com/browserbase/stagehand/releases/tag/stagehand-python%404.5.0)
- [Mastra 主干提交 c403457](https://github.com/mastra-ai/mastra/commit/c403457f6bc2011145da4b6b5f7f3a58aea5094d)

### 中国厂商动态
- [火山引擎 FORCE 2026 上海原动力大会官网](https://www.volcengine.com/event/force-2612)
- [证券时报：梁汝波披露飞书与豆包工作 ARR 超 65 亿元](https://www.stcn.com/article/detail/4383107.html)
- [凤凰网财经：谭待披露豆包日均 Tokens 破 400 万亿与字节大模型 ARR 超 500 亿](https://finance.ifeng.com/c/8ytkmoXQ4fL)
- [凤凰网财经：嘉环科技与火山引擎签约联合打造企业智能体方案](https://finance.ifeng.com/c/8ytgEZlVIaA)
- [智源社区：TRAE Agent Team 深度实测](https://hub.baai.ac.cn/view/60687)
- [volcengine/volcengine-agent-toolkit v1.13.0](https://github.com/volcengine/volcengine-agent-toolkit/releases/tag/v1.13.0)
- [volcengine/OpenViking PR #9430](https://github.com/volcengine/OpenViking/pull/9430)
- [volcengine/OpenViking PR #9349](https://github.com/volcengine/OpenViking/pull/9349)
- [bytedance/deer-flow 提交 e01ac22](https://github.com/bytedance/deer-flow/commit/e01ac221afee55d64d1d39d717a92964ac788a97)
- [IT之家：腾讯 CodeBuddy 正式更名 WorkBuddy Code 5.0](https://www.ithome.com/1/042/121.htm)
- [Pandaily：WorkBuddy Code 5.0 评测基准与千万 DAU 数据](https://pandaily.com/tencent-workbuddy-code-5-0-security-sandbox-goal-mode-browser-use)
- [IT之家：腾讯 WorkBuddy 接入近 50 款 AI 创作工具](https://www.ithome.com/1/041/979.htm)
- [Tencent/teamai-cli v0.32.0](https://github.com/Tencent/teamai-cli/releases/tag/v0.32.0)
- [MiniMax-AI/OpenAgentCore v0.7.0](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.7.0)
- [QwenLM/qwen-code v0.30.3](https://github.com/QwenLM/qwen-code/releases/tag/v0.30.3)
- [Qoder 官方文档（模型下线通告核查）](https://docs.qoder.com/)

### 开源边界、观察池与邻近信号
- [anomalyco/opencode（本地跨会话工具与 subagent_join）](https://github.com/anomalyco/opencode)
- [SakanaCode 官方发布说明](https://sakana.ai/sakana-code-release/)
- [earendil-works/pi](https://github.com/earendil-works/pi)
- [DeepSeek Harness #15790 讨论帖](https://github.com/deepseek-ai/deepseek-harness/discussions/15790)
- [Moonshot kimi-code-desktop@1.7.1](https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.7.1)
- [Google AI 开发者论坛 Antigravity 版块](https://discuss.ai.google.dev/c/antigravity/64)
- [OpenAI Skydive macOS 指南](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac)
- [ZDNet：OpenAI Skydive 实测曝光](https://www.zdnet.com/innovation/openai-skydive-computer-use-agent-hands-on/)
- [OpenAI Status：私有插件技能加载故障](https://status.openai.com/incidents/f3w0chxa)
- [e2b-dev/E2B PR #2216](https://github.com/e2b-dev/E2B/pull/2216)
- [cloudflare/cloudflare-os PR #1474](https://github.com/cloudflare/cloudflare-os/pull/1474)
- [Fly.io Sprites 2.0 GA](https://fly.io/blog/sprites-2/)
- [Simon Willison：datasette-secrets 0.3a1](https://simonwillison.net/2026/Dec/15/datasette-secrets/)
- [GitHub Copilot 上线 Kimi K3.1 Pro](https://blog.github.com/changelog/2026-12-15-kimi-k3-1-pro-is-now-available-in-github-copilot/)
- [NVIDIA Nemotron 3.5 Decision 8B 官方博客](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/)
- [alibaba/open-guardrail](https://github.com/alibaba/open-guardrail)

## 采集状态

- **扫描窗口**：`2026-12-15 11:00:00+08:00` 至 `2026-12-16 11:17:05+08:00`（单日首轮全量扫描 + 跨专题核对，候选池共筛查 **118** 条线索，去重并严格过滤纯 MaaS/PaaS/本地 Harness 边界后收录 **88** 条有效信源，`secondPass = false`）。
- **核查覆盖**：Cognition Devin、xAI/Grok/Cursor、GitHub、Anthropic/OpenAI 跨专题联动、Google、AWS、Vercel、Cloudflare、LangChain、字节跳动（FORCE 2026/豆包工作/Managed Agents/TRAE/OpenViking/DeerFlow）、腾讯、MiniMax、阿里/Qoder/Qwen 等 **83** 处官方/社区与代码仓均已完成核验。
- **失败来源**：`status.devin.ai/` 因页面抓取受限失败；`workspaceupdates.googleblog.com` 单篇文章、`docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes`、`docs.cloud.google.com/vertex-ai/docs/release-notes` 及 `developers.cloudflare.com` 单篇帖子抓取受限，均已通过各自更新日志目录与搜索官方摘要完成交叉核验并如实记入 `failedSources`。
- **配图核验**：选用 `MiniMax-AI/OpenAgentCore` 官方仓库 `README` 所附产品控制台界面截图 `console-session.png`，对应今日新发非观察池核心托管平台更新 `OpenAgentCore v0.7.0`。

今日扫描完成，共 88 条动态，重点：GitHub Copilot 云端 Computer Use/工作台 GA/Noodles 七连发、字节跳动 FORCE 2026 披露飞书+豆包工作 ARR 破 65 亿并展示 Managed Agents、xAI Grok Bot 1.11.3 确认 Web Apps 托管与 Code Mode（伴随多起磁盘与规则漂移故障）、腾讯 WorkBuddy Code 5.0 正式落地、MiniMax OpenAgentCore 飙至 v0.7.0，以及 AWS AgentCore 与 Hyperagent 2.0 加速企业可控托管化。

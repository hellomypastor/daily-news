---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-08T00:00:00+08:00"
updatedAt: "2026-12-08T11:16:37+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "Introducing Devin Red Teaming: Attack Yourself First | Devin"
featuredUrl: "https://devin.ai/blog/red-teaming"
featuredSummary: "Cognition 发布托管多 Agent 安全红队产品 Devin Red Teaming，以 Agentic MapReduce 调度 Claude Mythos 与 SWE-2.1 Cyber 对获授权公网与内网系统实测渗透，输出视频取证、代码溯源及 Security Bot 修复 PR 并线上复测。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-07"
featuredTags: ["Cognition","Devin","Devin Security","Red Teaming"]
featuredImage: "https://devin.ai/images/blog/red-teaming/cover.png"
featuredImageAlt: "Cognition 发布 Devin Red Teaming 官方封面图：展示面向生产系统的自动化红队智能体集群"
featuredImageCaption: "图片来源：Cognition / Devin 官方博客"
tags:
  - "阿里云"
  - "豆包工作"
  - "多模型路由"
  - "工作台"
  - "观察池"
  - "剪映插件"
  - "较旧背景"
  - "开源边界"
  - "邻近信号"
  - "品牌整合"
  - "企业安全"
  - "企业案例"
  - "企业管控"
  - "企业治理"
  - "日期未确认"
  - "融资"
  - "商业化计费"
  - "腾讯"
  - "未证实传闻"
  - "详见 Claude 专题页"
  - "详见 OpenAI 专题页"
  - "详见开源专题页"
  - "医疗 Agent"
  - "运行可靠性"
  - "运行状态"
  - "字节跳动"
  - "A2UI"
  - "AaaS"
  - "ACP"
  - "Agent"
  - "Agent Harness"
  - "Agent Identity"
  - "Agent Memory"
  - "Agent Registry"
  - "Agent Server"
  - "Agent UI"
  - "AgentCore"
  - "Agentic Security"
  - "AgentLoop"
  - "Agents API"
  - "Agents SDK"
  - "Amazon Bedrock AgentCore"
  - "Anthropic"
  - "AWS"
  - "AWS Bedrock"
  - "Azure"
  - "Browser Agent"
  - "Bugbot"
  - "camelRun"
  - "ChatGPT Work"
  - "CI"
  - "Claude Code"
  - "Claude Cowork"
  - "Claude Platform"
  - "CLI"
  - "Cloud Agent"
  - "Cloud Sessions"
  - "CMEK"
  - "Codex"
  - "Codex Cloud"
  - "Cognition"
  - "Copilot Fusion"
  - "Copilot Studio"
  - "Cowork"
  - "Coze"
  - "DeepSeek"
  - "DeepSeek Harness"
  - "Devin"
  - "Devin Security"
  - "Enterprise"
  - "Epic"
  - "Foundry"
  - "Gemini Enterprise"
  - "GitHub Copilot"
  - "Google"
  - "Google Antigravity"
  - "Google Cloud"
  - "Graphon Labs"
  - "Grok Bot"
  - "Grok Build"
  - "Harness"
  - "Hosted MCP"
  - "Indices"
  - "Interoperable Context"
  - "LangChain"
  - "LangGraph"
  - "LangSmith Cloud"
  - "MaaS"
  - "Managed Agent"
  - "Managed Agents"
  - "Managed Harness"
  - "Managed Runtime"
  - "Marketplace"
  - "MCP"
  - "Microsoft"
  - "Netwrix"
  - "Notion"
  - "NVIDIA"
  - "Observability"
  - "OIDC"
  - "OpenAI"
  - "OpenCode"
  - "Orca"
  - "Plugins"
  - "Python SDK"
  - "QBot"
  - "Qoder"
  - "Qwen Code"
  - "Red Teaming"
  - "Remote Control"
  - "Remote Execution"
  - "Responses API"
  - "Sandbox"
  - "Sandboxes"
  - "Saviynt"
  - "SDK"
  - "Simular Box"
  - "ToS"
  - "TRAE轻量版"
  - "xAI"
---

# AaaS（Agent-as-a-Service）行业动态日报（2026-12-08）

过去 24 小时（2026-12-07 11:00 至 2026-12-08 11:08 +08:00），AaaS 行业在**托管安全红队、跨平台互操作协议与云沙盒精细化治理**三个维度同步加速：Cognition 正式上线基于多 Agent 集群的 **Devin Red Teaming**，将自动化攻击验证直接闭环到代码仓库修复 PR 与线上复测；OpenAI、微软、NVIDIA 与 Notion 联合发起 **Interoperable Context** 倡议，推动 Skills、Plugins 与知识库跨平台可迁移；AWS Bedrock AgentCore 披露客户以月均约 $117 运行态费用搭建自动化 ETL 工厂；LangSmith Cloud 为沙盒新增 KVM 嵌套虚拟化与 90 天保留期；Google Cloud 同步落地 Gemini Enterprise 监控面板 GA 与 Agent Registry 技能 CMEK 加密。国内方面，**字节跳动**披露“豆包工作”剪映官方插件一周调用超 1,000 万次，**扣子（Coze）**全面官宣将于 12 月 11 日正式更名“TRAE 轻量版”；阿里云 Qoder CLI `1.1.107` 缩短企业配置同步周期至 10 分钟，AgentLoop 记忆库与经验库亦于 12 月 7 日零点正式生效收费。

## Top items

- **Cognition 发布 Devin Red Teaming（托管多 Agent 安全红队）**：12 月 7 日宣布全面上线，在 Devin 平台内以 `Agentic MapReduce` 集群调度 `Claude Mythos` 与 `SWE-2.1 Cyber` 等模型，核验域名归属后对公网或内网落脚点系统开展并行攻防测试，输出复现视频、代码文件溯源、Security Bot 修复 PR 并线上复测确认 `403` 修复；截至 2027 年 1 月前向每家企业提供 1 次免费全攻击面测试（总计提供超 1 亿美元免费扫描额度）。（[Devin 官方博客](https://devin.ai/blog/red-teaming)）
- **OpenAI、微软、NVIDIA 与 Notion 联合发起 Interoperable Context**：12 月 7 日发布联合公开信并成立工作组，承诺扩展 `MCP`、`AGENTS.md`、Agent Skills 与 Agent Plugins 标准，使企业知识库、技能、插件与指令可在不同 Agent 间携带复用（同时允许会话历史、个人记忆与平台内部状态保留私有）。（[Interoperable Context 官网](https://interoperable-context.org/)，详见 OpenAI 专题页）
- **AWS Bedrock AgentCore 披露生产账本（Carbon Arc `MACARON` ETL 工厂）**：12 月 7 日 AWS 官方博客披露，Carbon Arc 基于 `AgentCore runtime`（单会话最长 8 小时隔离 microVM、按秒计费，2026 年 9 月运行态费用仅约 $117/月）、`AgentCore Gateway`、`AgentCore Identity` 令牌库与 CloudWatch 观测，结合 Claude Agent SDK 将数据管线代码人工编写占比压至不足 2%、单次自动构建中位耗时 152 分钟（模型费用中位 $23）、客户交付中位周期从 59 天缩短至 36 天（最快 4 天）。（[AWS ML 博客](https://aws.amazon.com/blogs/machine-learning/how-carbon-arc-builds-data-pipelines-in-hours-with-amazon-bedrock-agentcore/)）
- **字节跳动“豆包工作”剪映官方插件周调用破千万，扣子全端更名 TRAE 轻量版进入倒计时**：12 月 7 日豆包官方披露剪映插件上线一周调用超 1,000 万次，豆包工作已覆盖 21 个专业场景“工作台”并接入 Kimi、GLM、DeepSeek 等模型；同日晚间至 8 日，扣子（Coze）公开官宣 12 月 11 日起网页、客户端与 App 统一升级为“TRAE 轻量版”（`lite.trae.cn` / `code-lite.trae.cn`），已部署服务与 API 调用地址不变。（[科创板日报/东方财富](https://wap.eastmoney.com/a/202612073948825681.html) / [36氪快讯](https://36kr.com/newsflashes/4102959522743810) / [亿邦动力](https://www.ebrun.com/ebrungo/zb/728035.shtml)）
- **LangSmith Cloud 沙盒支持 KVM 嵌套虚拟化并收紧 Agent 身份令牌**：11 月 30 日–12 月 7 日周报新增 `nested_virtualization=true`（允许沙盒与快照内再启 VM/KVM）、已停止沙盒保留上限延至 90 天、抢占式沙盒挂载卷同步、受限出口直连 Google Workspace API，并将 Agent 访问令牌统一简化为 `agent:<agent_uuid>:env:<env>`（附带 `ls_workspace_id` 声明）以适配 AWS/Azure/GCP 工作负载身份联邦；`langgraph-cli==0.5.0` 于 12 月 7 日同步发布并放弃 Python 3.10 支持。（[LangSmith Cloud 更新日志](https://changelog.langchain.com) / [langgraph-cli 0.5.0](https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.0)，详见开源专题页）
- **Google Cloud 落地 Gemini Enterprise 监控面板与 Agent Registry 技能 CMEK**：12 月 7 日 Gemini Enterprise `Developer tools metrics` 面板正式 GA，提供采纳率、上下文缓存命中率、常规/超额配额成本归因及单用户明细（Preview）；同日 Google Cloud Agent Registry 为独立 Skills 新增客户自管密钥（CMEK，覆盖 `us` 与 `eu`）GA。（[Gemini Enterprise 日志](https://docs.cloud.google.com/gemini/enterprise/docs/release-notes) / [Google Cloud 发行说明](https://docs.cloud.google.com/release-notes)）

<figure class="source-image">
  <a href="https://devin.ai/blog/red-teaming"><img src="https://devin.ai/images/blog/red-teaming/cover.png" alt="Cognition 发布 Devin Red Teaming 官方封面图：展示面向生产系统的自动化红队智能体集群" loading="lazy" /></a>
  <figcaption><a href="https://devin.ai/blog/red-teaming">图片来源：Cognition / Devin 官方博客</a></figcaption>
</figure>

## 远程 / 云端 Agent 执行

- **Claude Code `v2.1.339` 集中修复云端会话、定时任务与自托管 Runner 可靠性**：12 月 8 日 `05:23 +08:00` 发布的 `v2.1.339` 重点强化 `Claude Code on the web` 与 `Remote Control` 远程执行：云会话与 Remote Control 菜单新增复制 Session ID；支持 SHA-256 Git 仓库；修复起始分支被删后无法重开云会话（改从已推送会话分支启动）、新 PR 触发的定时任务因 GitHub 拉取延迟失败（新增重试）、企业禁用 Anthropic 托管环境时表单仍错误展示“Add cloud environment”及无法在运行中云会话添加 `.github` 仓库等问题；明确提示 GitHub 克隆失败的 SSO/IP 白名单原因；`Remote Control` 在 `claude.ai/code` 新增子目录选择器，`Claude Tag` 管理员恢复定时任务管理权限，自托管 Runner 新增配置复制失败启动告警。（[Claude Code v2.1.339](https://github.com/anthropics/claude-code/releases/tag/v2.1.339)，详见 Claude 专题页）
- **主流托管 Agent 运行可靠性追踪（OpenAI / Anthropic / xAI）**：
  - **OpenAI Codex Cloud 间歇报错正式解决**：此前自 12 月 5 日凌晨起影响任务启动与恢复的故障已于 `2026-12-08 01:38 +08:00` 正式标记为 `Resolved`；同时 `help.openai.com` 于 12 月 7 日更新《ChatGPT Work and Codex》指南，明确 `Work` 在网页/移动端全云端运行并向启用 EKM 的 Enterprise/Edu 默认开放，桌面端支持 `Codex Cloud` 与移动端 `Remote` 标签页接管本地任务的隔离边界。（[OpenAI Status 事件](https://status.openai.com/incidents/01M917EE0Y1DMFPWYC5PNV4KP1) / [ChatGPT Work and Codex 指南](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex)，详见 OpenAI 专题页）
  - **Anthropic Managed Agents 生态加固与 FDE 落地方法论**：[`anthropic-sdk-python` `v2.18.0`](https://github.com/anthropics/anthropic-sdk-python/releases/tag/v2.18.0) 与 [`anthropic-cli` `v2.17.0`](https://github.com/anthropics/anthropic-cli/releases/tag/v2.17.0)（12 月 8 日 02:36–02:48 +08:00）修复 Managed Agents `environments` worker 在 `bash` 调用后最长 5 秒同步未保存记忆文件并列出失败原因，同步上线 `user_profiles` `policy_attestations` 与 `eligibility_lists` 企业合规接口；同日 Anthropic FDE 官方指南 [《How Anthropic's engineers turn ideas into AI agents》](https://claude.com/resources/articles/how-anthropics-engineers-turn-ideas-into-ai-agents) 正式将 Claude Managed Agents 作为云端沙盒运行时主路径；插件侧 [`claude-plugins-community` 宣布弃用](https://github.com/anthropics/claude-plugins-community/commit/0e5d6c4c598f7e2d8d8086874e07964b1c49fde8)并统一将托管与客户端插件目录收拢至 `claude.ai/plugins`（详见 Claude 专题页）。
  - **OpenAI Agents SDK / Python SDK / `codex-action` 推进沙盒隔离与 OIDC 代理**：[`openai-agents-python` `v1.0.0-alpha.5`](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.5)（12 月 8 日 03:05 +08:00）新增 `Sandbox(..., inherit_env="all")`（支持传入 `DOCKER_HOST` 等执行器环境变量）与含子代理的回合用量汇总；[`openai-python` `v3.66.0`](https://github.com/openai/openai-python/releases/tag/v3.66.0)（04:09 +08:00）正式发布 Agent Session `cyber access programs` 参数；[`codex-action` `v1.15`](https://github.com/openai/codex-action/tree/v1.15)（06:32 +08:00）新增 GitHub Actions OIDC 免长期密钥代理鉴权以服务 CI 远程 Codex 任务（详见 OpenAI 专题页）。
  - **Anthropic 发生波及全线 Agent 产品的严重故障**：`2026-12-07 15:16–16:09 +08:00`（`07:16–08:09 UTC`）期间因多模型错误率升高引发 `critical` 故障，同时影响 `claude.ai`、Claude API、`Claude Code` 与 `Claude Cowork`，至 `16:21 +08:00` 宣布恢复。（[Claude Status](https://status.claude.com/)，详见 Claude 专题页）
  - **xAI / Grok Build & Grok Bot 过去 24 小时出现三次运行异常**：关联状态页记录 `12-07 23:16`–`12-08 00:40 +08:00` 发生 `major` 级 `Bugbot reviews delayed or not completing`，`12-07 22:47`–`12-08 03:46 +08:00` 出现 `Grok Bot` Gmail 连接器报错，以及 `12-07 16:06–16:38 +08:00` Grok 模型性能降级（均已恢复）。（[SpaceXSI / Cursor 状态接口](https://status.cursor.com/api/v2/incidents.json)）
- **企业级 Agent 身份授权与影子发现赛道升温**：12 月 7 日安全厂商 **Netwrix** 为 `1Secure` SaaS 推出 Agentic AI Security（Beta），可在 30 分钟内跨 Copilot Studio、Azure AI Foundry、Agent 365、Vertex AI、Bedrock、ChatGPT Enterprise、Anthropic、Agentforce 与 NVIDIA OpenShell 等 30+ 平台盘点影子 Agent 与凭据暴露面；同日 **Saviynt** 正式 GA `Agent Identity Authority` 与 `Identity Trust Center`，将多 Agent 委托链授权与运行时意图策略接入 Amazon Bedrock AgentCore、Azure APIM、Kong、MuleSoft 与 Databricks Unity Catalog。（[Netwrix 新闻稿](https://www.prnewswire.com/news-releases/netwrix-delivers-agentic-ai-security-with-1secure-302958446.html) / [Help Net Security](https://www.helpnetsecurity.com/2026/12/07/saviynt-agent-identity-authority/)）

## 海外厂商

### Cognition Devin（强制检查）

- **重大产品发布（2026-12-07）：Devin Red Teaming 正式上线**：在 `cognition.ai/blog`、`docs.devin.ai/release-notes/overview`、`docs.devin.ai/cli/changelog/stable`、`devin.ai/pricing` 与 `status.devin.ai` 均无新增的背景下（已检查并确认无新增，不再重复旧文档或旧融资信息），Devin 官网与博客于 12 月 7 日发布 **Introducing Devin Red Teaming: Attack Yourself First**（[Devin Red Teaming 公告](https://devin.ai/blog/red-teaming)）。
- **AaaS 托管安全执行闭环**：客户登记并经人工核验域名归属后，Devin 借助网络层白名单约束范围，调用 `Agentic MapReduce` 并行集群与 `Claude Mythos` / `SWE-2.1 Cyber` 对公网端点或内网预设节点（IoT/笔记本/裸金属）展开无鉴权及多权限等级实测；每条漏洞附带攻击视频、复现步骤与源代码定位，并联动 `Security Bot` 自动开设修复 PR 及线上重放验证 `403 Forbidden`，支持按计划周期重测。

### xAI / Grok（强制检查）

- **官方主站与更新日志无新增，运维状态与托管 MCP 插件有 24 小时新动态**：已逐一检查 `x.ai/news`（跳转 `spacexsi.com/news`）、`grok.com/news`、`grok.com/product/bot/changelog`（最新仍为 12 月 3 日 `1.7.0`）、`grok.com/product/build/changelog`（最新仍为 12 月 5 日 `2.0.13`）、`grok.com/product/api/changelog`、`docs.x.ai/developers/release-notes`、`docs.x.ai/build/agents-window/cloud-agent`、`grok.com/pricing` 与 `cursor.com/changelog`（最新仍为 12 月 7 日 Multiplayer Agents），均无新版本发布。
- **24 小时新增状态与托管插件扩展**：`status.x.ai/api/v2/summary.json` 仍返回 HTTP 403，通过关联状态接口 `status.cursor.com/api/v2/incidents.json` 查得过去 24 小时内 `Bugbot reviews delayed or not completing`（major）、`Gmail connector errors in Grok Bot` 与 `Grok models` 性能降级三次已恢复事件（[SpaceXSI / Cursor 状态接口](https://status.cursor.com/api/v2/incidents.json)）。此外，`cursor/plugins` 于 `12-08 03:49–10:08 +08:00` 连续合并 Pylon（`#1463`）、Parloa（`#1464`）、Microsoft Dynamics 365 Sales（`#1465`）与 **Zendesk**（`#1466`，标注 `type: http`、`placement: server` 直连服务端托管 MCP）等企业插件，持续扩充 Grok Build 云端 Agent 的客服与 CRM 连接面（[cursor/plugins#1466](https://github.com/cursor/plugins/pull/1466)，详见开源专题页）。

### AWS / Google Cloud / LangChain / 其余海外厂商

- **AWS Bedrock AgentCore**：除了 Carbon Arc 披露每条管线仅需 $23 模型费用、$117/月 AgentCore 运行态成本（单会话支持长达 8 小时隔离 microVM）与自动化修复 1,006 个代码问题外（[AWS ML 博客](https://aws.amazon.com/blogs/machine-learning/how-carbon-arc-builds-data-pipelines-in-hours-with-amazon-bedrock-agentcore/)），Saviynt 亦在 12 月 7 日将运行时 Agent 权限网关原生集成至 AgentCore。
- **Google Cloud**：Gemini Enterprise 上线 `Developer tools metrics` 监控面板 GA（含缓存命中率与超额配额归因），Agent Registry 独立技能 CMEK 保护同步 GA（[Gemini Enterprise 日志](https://docs.cloud.google.com/gemini/enterprise/docs/release-notes) / [Google Cloud 发行说明](https://docs.cloud.google.com/release-notes)）。另注：Google Labs 异步编码 Agent `Jules` 按 10 月末已公布时间表处于只读导出期并将于 12 月 31 日关停，过去 24 小时无新变动。
- **LangChain / LangSmith Cloud**：本周更新将 Agent 沙盒向重型虚拟化与长周期运维推进（支持 KVM 嵌套虚拟化、停止后保留 90 天、抢占式卷同步与 `uvloop 0.23.0` Agent Server 升级），并通过 `agent:<agent_uuid>:env:<env>` 简化云工作负载联邦身份校验（[LangSmith Cloud 更新日志](https://changelog.langchain.com) / [langgraph-cli 0.5.0](https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.0)，详见开源专题页）。
- **其余海外重点厂商扫描结果（无新增）**：已逐一检查 `ampcode.com/news`、`factory.com/news`、`blog.replit.com`、`lindy.ai/changelog`、`blog.crewai.com` 与 `github.blog/changelog/`，过去 24 小时均无新的云端托管 Agent 产品发布（GitHub 新发布的 `Copilot Fusion` 定位见下文边界分析）。

## 中国市场（含字节跳动）

- **字节跳动：豆包工作工具调度放量，扣子全端更名“TRAE 轻量版”倒计时 3 天**：
  - **豆包工作剪映插件一周调用超 1,000 万次**：12 月 7 日豆包官方公布数据显示，独家上线“豆包工作”的剪映官方插件一周使用次数突破 1,000 万，支持一句话驱动多轨视频编辑；目前豆包工作已开放覆盖 21 个专业场景的“工作台”并接入 Kimi、GLM、DeepSeek 等第三方模型，正从文档生成向跨工具调度中枢演进（[科创板日报/东方财富](https://wap.eastmoney.com/a/202612073948825681.html) / [每日经济新闻](https://www.mrjjxw.com/articles/2026-12-07/4672050.html)）。
  - **扣子（Coze）正式公开官宣 12 月 11 日更名为“TRAE 轻量版”**：12 月 7 日晚至 8 日早间扣子官方推文及多家科技财经媒体密集确认，12 月 11 日起网页、客户端与 App 统一启用“TRAE 轻量版”标识，`coze.cn` 迁至 `lite.trae.cn`、`code.coze.cn` 迁至 `code-lite.trae.cn`（过渡期至 2027 年 1 月 7 日，现有已部署服务与 API 调用地址保持不变；TRAE 账号绑定后积分与会员权益双端通用）（[36氪快讯](https://36kr.com/newsflashes/4102959522743810) / [亿邦动力](https://www.ebrun.com/ebrungo/zb/728035.shtml)）。
- **阿里云 / Qoder：企业管控提速与 AgentLoop 商业化计费落地**：
  - **Qoder CLI `1.1.107` 缩短企业配置同步周期**：12 月 7 日发布，将企业下发的插件、技能与 MCP 连接器同步检查间隔从 30 分钟缩短至 10 分钟，并支持长任务达上限自动续写、修复 SDK/ACP 内存增长与 Headless JSON 压缩摘要帧问题；`Qoder CloudAgents`、`Agent SDK` 与 `QoderWake` 过去 24 小时无新版本（[Qoder CLI 日志](https://changelog.qoder.com/zh/cli)）。
  - **Qoder 丁宇与阿里云 AgentCore 托管 Harness 工程化披露**：钛媒体 12 月 7 日引用阿里云《2026 Agent 开发者调研报告》（1,906 名受访者）称 46% 企业处于 Agent 已开发或开发中、仅 18% 部署至生产；阿里部分团队 AI 代码生成率超九成但 21 天交付中编码本地验证耗时不足 1%。Qoder 总裁丁宇强调工具正向云端后台持续运行的“主动式”（QBot 多 Bot 协同）演进，阿里云则以 `AgentCore` 托管 Harness 与智能体纳管注册承接全链路追踪（[钛媒体报道](https://www.tmtpost.com/8231263.html)）。
  - **AgentLoop 12 月 7 日 00:00 正式生效收费**：按阿里云 11 月 23 日发布的正式公告，Agent 观测与优化平台 `AgentLoop` 的记忆库、经验库及优化任务三项功能自北京时间 12 月 7 日零点起正式启用 AI Credits 按量计费（属既定调价生效节点，详见[阿里云官网公告](https://www.aliyun.com/notice/118867)）。
- **腾讯、百度、MiniMax、智谱、Kimi、DeepSeek**：过去 24 小时均未见面向公有云 AaaS 的新产品发布；其中腾讯取消内部员工外部模型额度限制（12 月 7 日生效）及 DeepSeek 招聘“Agent Harness 开发”等动向，归入下文邻近信号观察池。

## Coding Agent / Harness 的 AaaS 边界

- **GitHub `Copilot Fusion` GA：属于多模型编排层，不直接等同托管云异步 Agent**：12 月 7 日 GitHub 宣布 `Copilot Fusion` 在 Copilot CLI、Copilot app 与 VS Code 全量开放，通过每轮决策在 Single / Cascade / Critique 三种工作流与多模型间路由并维持 95% 缓存命中率，在 Artificial Analysis Coding Agent Index v2.1 以 60 分、$4.13/任务居首，Terminal-Bench 4.1 达 71.2%，12 月底前付费计划享 7 折，支持企业管理员限定可用模型池。但官方概念文档明确其工作于模型选择与单步响应编排层（`Copilot Fusion works separately from subagents and doesn't start them`），且主要覆盖 Copilot CLI/App/IDE 而非 GitHub 异步 PR 云代理，故按 Coding Agent 编排边界纳入邻近信号。（[GitHub 官方博客](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/) / [GitHub 文档](https://docs.github.com/copilot/concepts/models/copilot-fusion)）
- **`QwenLM/qwen-code v0.29.6`：开源自托管 Hosted Harness 持续加固，仍非阿里云公有云 AaaS**：12 月 8 日 `00:11 +08:00` 发布 `v0.29.6`，为自托管 `managed-agent-server` 新增扩展子智能体 `maxTurns` 上限（`#19280`）、修复持有者失效时立即关闭排队 Prompt（`#19302` / `#19385` / `#19313`）及优化流式 Journal 提交。与昨日核实一致，其控制面归属用户自建 Spring Boot 服务与本地/自托管 Runtime Broker，未绑定阿里云公有云托管运行态。（[Qwen Code v0.29.6](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.6)，详见开源专题页）
- **`DeepSeek Harness (dsh)` + `Simular Box`（12-07 教程）：本地客户端拼接第三方云沙盒**：Simular 12 月 7 日指南演示本地桌面端 `dsh` 通过 `dsh plugin add` 安装第三方 `simular-ai/box-plugin` 并配置 `BOX_TOKEN` 来调用云端 Ubuntu 桌面；`dsh` 本身并未提供第一方云端托管生命周期，属于“本地 Harness + 第三方云桌面沙盒”组合边界。（[Simular 指南](https://www.simular.ai/articles/deepseek-harness-plugins)）
- **OpenCode `dev` 分支合入托管策略关闭远程访问控制（[#68919](https://github.com/anomalyco/opencode/pull/68919)）**：12 月 8 日 `08:21 +08:00` 合并的企业策略开关允许管理员强制禁用 OpenCode 远程访问能力，体现自托管/本地 Harness 向企业可控连接边界演进（详见开源专题页）。
- **主流开源/本地 Harness 零托管新增确认**：已逐一核查 GitHub Releases，Cline（最新 `v4.1.28`，`cline.bot/cloud` 无更新）、Pi Coding Agent / `pi-mono`（`v1.8.0`）、OpenCode（`v2.4.5`）、Aider（`v0.86.0`）、Continue（`v2.1.0-vscode`）、Roo Code（`v3.54.0`）、Kilo Code（`v7.8.44`）在过去 24 小时均无新的云端托管或 AaaS 发布。

## AaaS vs MaaS / PaaS

- **AaaS 落入项**：Cognition `Devin Red Teaming`（托管并发集群 + 网络白名单 + 代码修补闭环）、`Claude Code v2.1.339` Web/Remote Control/定时任务托管修复、`LangSmith Cloud` 托管沙盒 KVM 嵌套与生命周期控制、`AWS Bedrock AgentCore` 8 小时 microVM 运行态及 Token Vault、`Gemini Enterprise` 指标控制台与 `Agent Registry` 技能加密、`豆包工作` 跨插件调度与 `扣子 -> TRAE 轻量版` 托管应用平台。
- **MaaS / 路由层边界**：模型推理本身、企业内部模型调用额度规则（如腾讯取消员工外部模型比例限制），以及侧重单轮多模型路由而不负责托管沙盒生命周期的 `Copilot Fusion`，均停留在 MaaS 或端侧编排边界。
- **PaaS / 协议 / 安全观察层边界**：A2UI 1.0 双向 UI 协议、Interoperable Context 标准倡议（尚无落地规范/时间表）、持久化记忆组件（Graphon Labs）、网页加速层（Indices `Brownie`）、开源自托管 Harness（`Qwen Code v0.29.6`）以及第三方面向 AaaS 平台的安全盘点/IAM 网关（Netwrix、Saviynt）归入生态支撑或邻近信号观察池。

## 日期未确认

- **Anthropic 企业版统一 Chat & Cowork 12 月 8 日默认开启节点**：Help Center 指南（仅标“Updated this week”）明确自 2026 年 12 月 8 日起，未主动关闭开关的企业组织将为符合条件的自定义角色自动启用统一 Chat & Cowork 协同工作区（[Anthropic Help Center 企业统一体验指南](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization)，详见 Claude 专题页）。
- **扣子团队版与企业版更名 `TRAE 轻量版` 官网细则公告**：页面正文明确给出 2026 年 12 月 11 日域名切换（`coze.cn` → `lite.trae.cn`、`code.coze.cn` → `code-lite.trae.cn`）、2027 年 1 月 7 日过渡期结束及要求办公网白名单放行 `*.trae.*`，但该文档页未标注独立发布时间戳（发布窗口结合 12 月 7 日–8 日媒体报道交叉定位）。（[扣子企业版迁移公告](https://docs.coze.cn/coze-brand-upgrade-for-team-and-enterprise)）
- **GitHub `Copilot Fusion` 概念文档**：明确记录运行机制、30% 折扣期限（至 2026 年 12 月 31 日）及“不触发 Subagents”的能力边界，页面未标具体修改日期，结合 12 月 7 日官方博客交叉验证。（[GitHub 文档](https://docs.github.com/copilot/concepts/models/copilot-fusion)）

## 未证实传闻

- **Anthropic 私测 Claude Enterprise Auto 模型路由器（二手媒体源）**：CryptoBriefing 等 12 月 7 日援引消息称 Anthropic 正面向部分企业客户私测统一 Claude 下的 `Auto` 模型路由器，按首条提示自动在 Opus/Sonnet/Haiku 5.5 间路由且不覆盖 Claude Code；尚无 Anthropic 官方公告，暂列未证实传闻（[CryptoBriefing 报道](https://cryptobriefing.com/anthropic-auto-model-router-claude-enterprise/)，详见 Claude 专题页）。
- **ChatGPT Work Cloud 配额耗尽后锁定已编译 APK 下载（1 处社区个案贴）**：12 月 8 日 `r/ChatGPT` 用户反馈云端 Work 会话在耗尽周期配额后连带阻断下载先前已构建完成的 APK 产物，尚无 OpenAI 官方确认或修复说明（[Reddit r/ChatGPT 反馈](https://www.reddit.com/r/ChatGPT/comments/1yfioex/psa_chatgpt_work_is_holding_my_compiler_apks/)，详见 OpenAI 专题页）。
- **Cursor 升级 `Grok Build` macOS 客户端启动异常反馈（1 处社区源）**：12 月 7 日夜间 `forum.cursor.com` 出现单个用户帖反映安装 `Grok Build.app` 后仍误启动旧版 `Cursor.app` 或缺失 `daemon.cjs`，尚无 xAI/Cursor 官方确认是否属于普遍打包问题。（[Grok 社区论坛](https://forum.cursor.com/t/agents-window-missing-daemon-cjs-and-installing-grok-build-still-launches-cursor-app/180191)）
- **Google Antigravity 无头 CLI 与代理服务条款边界讨论及配额反馈（社区源，无官方答复）**：12 月 8 日开发者在 Google AI 论坛发帖请求官方澄清 `Section 6(b)` 下无头 `agy` CLI + Hooks 与被禁模型代理的合规边界（同板块 12 月 7–8 日亦有多起延迟升至 3–10 倍及 5 小时配额骤降反馈），目前均缺 Google 官方人员书面回复。（[Google AI 论坛边界问询](https://discuss.ai.google.dev/t/section-6-b-clarification-technical-boundary-between-permitted-headless-agy-cli-hooks-mcp-and-prohibited-raw-model-proxy/210790)）

## 邻近信号观察池

- **AWS Bedrock Runtime 为托管 OpenAI GPT 模型上线服务器端 `web_search`（GA，MaaS/托管工具边界）**：12 月 7 日 AWS 宣布在 `bedrock-runtime` 通过 Responses API 向所有 OpenAI GPT 前沿模型开放内置联网搜索，降低企业自建搜索网关成本但仍属于模型调用内托管工具边界（[AWS What's New](https://aws.amazon.com/about-aws/whats-new/2026/12/bedrock-web-search-runtime/)，详见 OpenAI 专题页）。
- **Orca `v1.4.297`（多代理桌面工作台 ACP 隔离，12-08）**：连续迭代实现 Pi 会话重启续跑、为 Antigravity 切换每会话独立 ACP 服务器隔离，并在 Claude 对话中直接触发 HTTP MCP `/` 技能（[Orca v1.4.297](https://github.com/stablyai/orca/releases/tag/v1.4.297)，详见开源专题页）。
- **GitHub `Copilot Fusion` GA（多模型路由编排 / Harness 边界）**：在 Copilot CLI/App/VS Code 自动切换 Single/Cascade/Critique 并保持 95% 缓存命中，12 月底前付费用户 7 折（[GitHub 官方博客](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)）。
- **OpenAI Codex `#66286`（控制面与远程执行代理分离，12-08）**：新增 `ExecutorOnly` 托管网络代理模式，控制器仅保留策略与审批状态而由远端 Executor 托管代理实例（`#66274` 同步支持只读打开已归档 Cloud 会话）（[Codex #66286](https://github.com/openai/codex/commit/46ce6355d19a2921ee1484a331ba6443f75136d7)，详见 OpenAI 专题页）。
- **camelRun 新增 `TEAMS_ENABLED` 多租户后端（12-08）**：`qaml-ai/run` 合入团队权限与控制台后端代码（默认以开关关闭），继续推进开源 Cloudflare Workers Agent 运行态的企业多租户能力（[camelRun commit bd40938e](https://github.com/qaml-ai/run/commit/bd40938e3da510e72eaf3b225b8e31355fdf1cd5)，详见 Claude 专题页）。
- **Qwen Code `v0.29.6`（开源自托管 Harness）**：加固 `managed-agent-server` 死租约回收与扩展子智能体 `maxTurns`（[Qwen Code v0.29.6](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.6)，详见开源专题页）。
- **DeepSeek Harness 插件生态与招聘动向**：Simular 发布 `dsh` + `Simular Box` 云桌面集成指南；新京报 12 月 7 日报道 DeepSeek 天使轮入股上海温宇瓦力并提及官网多模态岗位要求“Agent Harness 开发”经验（[Simular 指南](https://www.simular.ai/articles/deepseek-harness-plugins) / [新京报报道](https://www.bjnews.com.cn/detail/1796622083129692.html)）。
- **Google `A2UI 1.0` 生态报道与 Python SDK `0.14.0`**：InfoQ 于 12 月 7 日解析 A2UI 1.0 双向函数调用与 `allowedCallers` 权限边界；12 月 8 日仓库发布 `a2ui-core 0.9.0` 与 `a2ui-agent-sdk 0.14.0`（[InfoQ 报道](https://www.infoq.com/news/2026/12/google-a2ui-1/) / [A2UI 提交记录](https://github.com/a2ui-project/a2ui/commit/df7e20832daf122f6069c72e0ffd094c138f4951)）。
- **Agent 记忆与网页执行基建融资（12-07）**：`Graphon Labs` 完成 3,500 万美元 A 轮构建图论持久化记忆层（已落地日立与旧金山 49 人队）；爱丁堡大学孵化项目 `Indices` 获 230 万英镑 Pre-Seed 打造网页执行 Agent `Brownie`（[Graphon Labs 融资](https://dealroom.co/news/179549-graphon-labs-raises-35m-to-give-ai-agents-lasting-memory/) / [Indices 融资](https://dealroom.co/news/179268-edinburgh-s-indices-raises-2-3m-to-make-ai-agents-browse-faster/)）。
- **Epic 宣布 2027 年向第三方 AI Agent 开放 EHR 接口**：医疗工作流系统启动外部 Agent 准入与 MCP 对接，拓展垂直行业 AaaS 接入面（[Fierce Healthcare](https://www.fiercehealthcare.com/ai-and-machine-learning/epic-opens-door-third-party-ai-agents-competition-over-clinical-workflows)）。
- **腾讯内部取消外部模型额度比例限制（12 月 7 日生效）**：12 月 5 日媒体披露腾讯在乐问发帖宣布 12 月 7 日起取消员工外部模型额度比例限制，属内部 MaaS 路由政策，非 WorkBuddy 对外发布（[大河财立方](https://www.dahecube.com/live/904372.html)）。

## 趋势

1. **AaaS 从“编码交付”向“全生命周期安全攻防闭环”延伸**：继 Devin Security 2.0 之后，Devin Red Teaming 将多 Agent 并发与虚拟环境扩展至生产系统实网渗透、录像取证与补丁 PR 复测，云端沙盒正从“写代码容器”升级为“攻防与验证一体化基础设施”。
2. **“上下文与技能可携带、运行态身份与计费强绑定”成为标准博弈新重心**：一边是 OpenAI、微软、NVIDIA、Notion 推动 Skills/Plugins/知识库跨平台互操作；另一边是 LangSmith 拆分独立沙盒身份声明、Google Cloud 落地技能 CMEK 与超额配额追踪、Netwrix/Saviynt 切入 Agent 委托链 IAM 治理——底层控制权正收拢至身份、密钥与可观测账本。
3. **国内大厂加速“开发平台与办公入口并轨”并启动专项变现**：字节跳动将扣子并入 TRAE 轻量版、以剪映千万级插件调用反哺豆包工作生态；阿里云在以 Qoder 切入主动式后台协同的同时，正式对 AgentLoop 记忆库与经验库启用 AI Credits 计量，标志着 Agent 持久记忆与调优能力开始脱离免费附属品进入独立计费期。

## 来源链接

- [Introducing Devin Red Teaming: Attack Yourself First | Devin](https://devin.ai/blog/red-teaming)
- [Anthropic Claude Code v2.1.339 Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.339)
- [Claude Status: Critical Multi-Model Outage (Dec 7)](https://status.claude.com/)
- [Interoperable Context Working Group Open Letter](https://interoperable-context.org/)
- [OpenAI Status: Intermittent Errors Starting and Resuming Codex Cloud Tasks (Resolved)](https://status.openai.com/incidents/01M917EE0Y1DMFPWYC5PNV4KP1)
- [ChatGPT Work and Codex | OpenAI Help Center](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex)
- [SpaceXSI / Cursor Live Incidents API](https://status.cursor.com/api/v2/incidents.json)
- [cursor/plugins PR #1466: Hosted Zendesk MCP Plugin](https://github.com/cursor/plugins/pull/1466)
- [How Carbon Arc builds data pipelines in hours with Amazon Bedrock AgentCore | AWS](https://aws.amazon.com/blogs/machine-learning/how-carbon-arc-builds-data-pipelines-in-hours-with-amazon-bedrock-agentcore/)
- [Gemini Enterprise Release Notes (Dec 7 Developer Tools Metrics)](https://docs.cloud.google.com/gemini/enterprise/docs/release-notes)
- [Google Cloud Release Notes (Dec 7 Agent Registry CMEK)](https://docs.cloud.google.com/release-notes)
- [LangSmith Cloud Changelog (Nov 30–Dec 7, 2026)](https://changelog.langchain.com)
- [langchain-ai/langgraph cli==0.5.0 Release](https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.0)
- [Netwrix Delivers Agentic AI Security with 1Secure | PR Newswire](https://www.prnewswire.com/news-releases/netwrix-delivers-agentic-ai-security-with-1secure-302958446.html)
- [Saviynt brings AI agent authorization to existing enterprise gateways | Help Net Security](https://www.helpnetsecurity.com/2026/12/07/saviynt-agent-identity-authority/)
- [豆包：剪映官方插件上线豆包一周使用次数超1000万（科创板日报/东方财富）](https://wap.eastmoney.com/a/202612073948825681.html)
- [“豆包工作”剪映插件上线一周使用次数破千万（每日经济新闻）](https://www.mrjjxw.com/articles/2026-12-07/4672050.html)
- [扣子品牌即将升级为TRAE轻量版（36氪）](https://36kr.com/newsflashes/4102959522743810)
- [字节AI开发平台“扣子”官宣更名“TRAE轻量版”（亿邦动力）](https://www.ebrun.com/ebrungo/zb/728035.shtml)
- [扣子更名为 TRAE 轻量版及访问地址变更公告（企业版）](https://docs.coze.cn/coze-brand-upgrade-for-team-and-enterprise)
- [Qoder CLI 1.1.107 更新日志](https://changelog.qoder.com/zh/cli)
- [代码变快之后，交付仍在原地：阿里云 AgentCore 与 Qoder 解读（钛媒体）](https://www.tmtpost.com/8231263.html)
- [阿里云 AgentLoop 记忆库、经验库及优化任务将于 2026 年 12 月 7 日起收费公告](https://www.aliyun.com/notice/118867)
- [Copilot Fusion: #1 among coding agents, at one-third the cost | GitHub Blog](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)
- [Copilot Fusion | GitHub Docs](https://docs.github.com/copilot/concepts/models/copilot-fusion)
- [Qwen Code v0.29.6 Release](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.6)
- [DeepSeek Harness Plugins: Install + Computer Use (Simular)](https://www.simular.ai/articles/deepseek-harness-plugins)
- [DeepSeek 入股智能机器人公司并招聘 Agent Harness 开发（新京报）](https://www.bjnews.com.cn/detail/1796622083129692.html)
- [OpenAI Codex #66286: Executor-only hosting for managed network proxies](https://github.com/openai/codex/commit/46ce6355d19a2921ee1484a331ba6443f75136d7)
- [camelRun commit bd40938e: Teams backend behind TEAMS_ENABLED](https://github.com/qaml-ai/run/commit/bd40938e3da510e72eaf3b225b8e31355fdf1cd5)
- [Google Releases A2UI 1.0 with Bidirectional Function Calls | InfoQ](https://www.infoq.com/news/2026/12/google-a2ui-1/)
- [A2UI Python Core 0.9.0 & Agent SDK 0.14.0 Release Commit](https://github.com/a2ui-project/a2ui/commit/df7e20832daf122f6069c72e0ffd094c138f4951)
- [Graphon Labs raises $35M to give AI agents lasting memory | Dealroom](https://dealroom.co/news/179549-graphon-labs-raises-35m-to-give-ai-agents-lasting-memory/)
- [Edinburgh's Indices raises £2.3M to make AI agents browse faster | Dealroom](https://dealroom.co/news/179268-edinburgh-s-indices-raises-2-3m-to-make-ai-agents-browse-faster/)
- [Epic to open EHR to outside AI agents in 2027 | Fierce Healthcare](https://www.fiercehealthcare.com/ai-and-machine-learning/epic-opens-door-third-party-ai-agents-competition-over-clinical-workflows)
- [腾讯 12 月 7 日起取消对外部模型额度比例限制（大河财立方）](https://www.dahecube.com/live/904372.html)
- [Cursor Forum: Installing Grok Build still launches Cursor app / missing daemon.cjs](https://forum.cursor.com/t/agents-window-missing-daemon-cjs-and-installing-grok-build-still-launches-cursor-app/180191)
- [Google AI Forum: Antigravity Headless agy CLI & Proxy Terms Boundary Clarification](https://discuss.ai.google.dev/t/section-6-b-clarification-technical-boundary-between-permitted-headless-agy-cli-hooks-mcp-and-prohibited-raw-model-proxy/210790)
- [How Anthropic's engineers turn ideas into AI agents | Claude Resources](https://claude.com/resources/articles/how-anthropics-engineers-turn-ideas-into-ai-agents)
- [anthropic-sdk-python v2.18.0](https://github.com/anthropics/anthropic-sdk-python/releases/tag/v2.18.0)
- [anthropic-cli (ant) v2.17.0](https://github.com/anthropics/anthropic-cli/releases/tag/v2.17.0)
- [claude-plugins-community README: repository deprecated (#3133)](https://github.com/anthropics/claude-plugins-community/commit/0e5d6c4c598f7e2d8d8086874e07964b1c49fde8)
- [Set up and manage the new unified Claude experience for your Enterprise organization](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization)
- [Anthropic tests Auto model router for Claude Enterprise in private beta](https://cryptobriefing.com/anthropic-auto-model-router-claude-enterprise/)
- [OpenAI Agents SDK Python v1.0.0-alpha.5](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.5)
- [OpenAI Python SDK v3.66.0](https://github.com/openai/openai-python/releases/tag/v3.66.0)
- [openai/codex-action v1.15](https://github.com/openai/codex-action/tree/v1.15)
- [Web Search on Amazon Bedrock now available for OpenAI GPT models on the bedrock-runtime endpoint](https://aws.amazon.com/about-aws/whats-new/2026/12/bedrock-web-search-runtime/)
- [PSA: ChatGPT Work is holding my compiler APKs hostage](https://www.reddit.com/r/ChatGPT/comments/1yfioex/psa_chatgpt_work_is_holding_my_compiler_apks/)
- [anomalyco/opencode PR #68919: managed policy to turn off remote access](https://github.com/anomalyco/opencode/pull/68919)
- [Orca v1.4.297 Release](https://github.com/stablyai/orca/releases/tag/v1.4.297)

## 采集状态

- 扫描时间与窗口：Asia/Shanghai `2026-12-08 11:08 +08:00`；主窗口 `2026-12-07 11:00`–`2026-12-08 11:08 +08:00`，观察窗 `2026-12-05 11:00`–`2026-12-07 11:00 +08:00`。
- 强制与全面核查：已显式核查 Cognition Devin 全系官方入口（Devin Red Teaming 重大上线）与 xAI / Grok Build 全系官方入口（主 changelog 无新增，关联状态页及 `cursor/plugins` 有 24h 新动态）；已核查海外与国内云端 Agent 平台、企业治理及 Coding Agent / Harness 托管边界（严格剔除昨日已覆盖的背景旧链接，不作充数重复）。已完成与同日 `claude.json`、`openai.json`、`open-source.json`、`industry.json` 四份主题的跨专题对账，并在引用来源处标明 `详见 Claude 专题页` / `详见 OpenAI 专题页` / `详见开源专题页`。
- 抓取与退避：`checkedSources` 共 98 个，失败/受阻 2 个（`status.x.ai/api/v2/summary.json` 返回 HTTP 403，改查 `status.cursor.com/api/v2/incidents.json`；`docs.cloud.google.com` 受内置浏览限制，改由 IPv4 `curl` 直接抓取验证）。
- 筛选统计：原始候选 `candidateCount = 61`，去重并校验时间窗、AaaS 定义及原文真伪后保留 51 条来源，未触发二次检索（`secondPass = false`）。

今日扫描完成，共 51 条动态，重点：Cognition 上线多 Agent 实网攻防与自动修补闭环产品 Devin Red Teaming；OpenAI、微软、NVIDIA 与 Notion 联合发布 Interoperable Context 互操作倡议；AWS Bedrock AgentCore 披露低成本托管 ETL 工厂案例，LangSmith Cloud 沙盒支持 KVM 嵌套虚拟化；字节跳动豆包工作剪映插件周调用破千万且扣子全端 12 月 11 日更名 TRAE 轻量版，阿里云 Qoder CLI 提速企业同步且 AgentLoop 如期启动按量计费。

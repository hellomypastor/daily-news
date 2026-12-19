---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-19T00:00:00+08:00"
updatedAt: "2026-12-19T11:07:00+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "MiniMax: OpenAgentCore v0.24.0"
featuredUrl: "https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.24.0"
featuredSummary: "24 小时连发 7 版后正式移除 builtin 引擎，mcode 成为开源 Managed Agents 控制面唯一内置引擎，旧会话提示切换新会话。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-19"
featuredTags: ["MiniMax","OpenAgentCore","mcode","Managed Agents"]
featuredImage: "https://opengraph.githubassets.com/725f44040f48a8c19ddf4610f8516db1133636198056cf25c4bad5626372eb48/MiniMax-AI/OpenAgentCore/releases/tag/v0.24.0"
featuredImageAlt: "MiniMax OpenAgentCore v0.24.0 发布页面官方预览图"
featuredImageCaption: "MiniMax OpenAgentCore v0.24.0（2026-12-19）：24 小时内连发 7 版并正式移除 builtin 引擎，将开源 Managed Agents 运行时统一切换至 mcode。"
tags:
  - "阿里巴巴"
  - "百度"
  - "豆包工作"
  - "飞书"
  - "观察池"
  - "火山引擎"
  - "较旧背景"
  - "金融"
  - "金山办公"
  - "开源边界"
  - "邻近信号"
  - "日期未确认"
  - "商业化"
  - "腾讯"
  - "文心智能体平台"
  - "行业整合"
  - "桌面 Agent"
  - "字节跳动"
  - "A2A"
  - "AaaS"
  - "ADK"
  - "Agent"
  - "Agent Framework"
  - "Agent SDK"
  - "Agents SDK"
  - "AI Gateway"
  - "Anthropic"
  - "App Builder"
  - "Async Agent"
  - "ATIF v2.0"
  - "Audit Log"
  - "Auth"
  - "Automation"
  - "Automations"
  - "Autoresearch"
  - "AWS"
  - "Bedrock AgentCore"
  - "Billing"
  - "Browser Enclave"
  - "Budget"
  - "Channels"
  - "ChatCut"
  - "ChatGPT"
  - "Claude"
  - "Claude Code"
  - "Cloud Agent"
  - "Cloud Execution"
  - "Cloud Preview"
  - "Cloudflare"
  - "Codex"
  - "Cognition"
  - "Daybreak"
  - "DeerFlow"
  - "Deprecation"
  - "Desktop Automation"
  - "Devin"
  - "DPoP"
  - "E2B"
  - "EMA"
  - "Enclave"
  - "Enterprise"
  - "Evaluation"
  - "Eve"
  - "Factories"
  - "Factory"
  - "FinOps"
  - "Gemini Helium"
  - "gh-aw"
  - "gh-aw-firewall"
  - "GitHub"
  - "GitHub Copilot"
  - "GitLab"
  - "Google"
  - "Governance"
  - "GPT-Live-1.2"
  - "Grafana"
  - "Grok Bot"
  - "Harbor"
  - "Harness"
  - "Hermes Cloud"
  - "Hosted MCP"
  - "Hosted Runtime"
  - "Identity"
  - "Industry Map"
  - "JPMorgan"
  - "Kubernetes"
  - "Lovable"
  - "MaaS"
  - "macOS"
  - "Managed Agent"
  - "Managed Agents"
  - "Mastra"
  - "mcode"
  - "MCP"
  - "MCP Events"
  - "Metrics"
  - "Microsoft"
  - "MiniMax"
  - "Mobile"
  - "Model Routing"
  - "Multi-Agent"
  - "Multi-Tenant"
  - "Nous Research"
  - "OAuth"
  - "Observability"
  - "OIDC"
  - "Okta XAA"
  - "OpenAgentCore"
  - "OpenAI"
  - "OpenAPM"
  - "OpenCode"
  - "OpenHands"
  - "OpenHands-Cloud"
  - "OpenSandbox"
  - "OpenShell"
  - "Outposts"
  - "Oversight"
  - "PaaS"
  - "Perplexity"
  - "Policy"
  - "Pricing"
  - "Private Cloud"
  - "QoderWork CN"
  - "Qwen Code"
  - "RFC 8628"
  - "Runtime"
  - "Sandbox"
  - "SandboxComputer"
  - "SDK"
  - "SDLC"
  - "Security"
  - "Self-Hosted Runner"
  - "SPACE"
  - "Status"
  - "STS"
  - "Sub-Agents"
  - "Trajectory"
  - "Vercel"
  - "Vertical Agent"
  - "Voice"
  - "Windows"
  - "WorkBuddy"
  - "Workload Identity"
  - "Workstreams"
  - "WPS Comate"
  - "xAI"
  - "Zero Trust"
---

本期统计周期为 `2026-12-18 11:00` 至 `2026-12-19 11:00`（`Asia/Shanghai`），24–72 小时观察池回看至 `2026-12-16 11:00`。今日主窗口内 AaaS 托管运行时、企业身份授权、Agent 级成本核算与轨迹标准同步推进：**Factory** 公布云端安全修复 Workstream 实绩与多 Agent 自动研究引擎，**xAI Grok Bot** 扩展 Windows/macOS 云端 Agent，**Cognition Devin** 披露向 Gemini 4 Neon 迁移实测并上线身份追踪请求头，**MiniMax OpenAgentCore** 24 小时内连发 7 版并彻底移除 `builtin` 引擎。

## 重点动态（Top Items）

- **Factory 披露自治网络安全修复工厂实绩，云端 Agent 集群已核验 12,000+ 漏洞修复**（2026-12-18）：在 [Building an autonomous cyber defense factory for vulnerability remediation](https://factory.com/news/cve-remediation-workstream) 中，Factory 详述基于 Workstreams 的六阶段 CVE 修复闭环（Triage / Fix / Validate / Review / Merge / Verify），结合 Mythos、Daybreak Red 与 Snyk、Faultline 等扫描器，在隔离沙箱中验证可达性与组合利用链，再由独立红队模型复测补丁、人工审批方案并合并 PR。官方披露已评估超 32,000 条告警（约 46% 为误报或不可达），12,000+ 条在发布代码中完成验证修复；确认漏洞中位修复时长 32 小时（P90 为 7 天），高危及以上漏洞中位验证缓解 PR 不到 20 分钟。
- **xAI Grok Bot 12 月 18 日更新：云端 Agent 正式支持 Windows 与 macOS**（2026-12-18）：[Grok Bot changelog](https://grok.com/product/bot/changelog)（`Desktop 1.13.1+`）宣布由 Bot 启动的云端 Agent 现可运行在 Windows 或 macOS 环境；同时新增 Microsoft Teams 频道全量消息监听（经管理员批准用于例程触发）、Slack 工作区访问开关、管理员 `Send to bot` 唤醒循环修复提示、在不唤醒 Bot 虚拟机的情况下读取技能附带文件（`1.12.1+`/`1.2.0+`）、模型不可用/繁忙时自动回退其他模型，以及语音通话支持最长 8,000 字符口述任务。
- **Cognition Devin 公布生产流量路由 A/B 实测并上线 MCP 身份归因请求头**（2026-12-17）：在 [Neon vs Opus](https://devin.ai/blog/neon-vs-opus) 中，Cognition 将非企业 Devin 会话从 Opus 5.5 路由至 Gemini 4 Neon，称尽管编码基准相近，Neon 在工作风格上带来显式挫败感 `-9.4%`、用户纠正 `-7.5%`、越界抱怨 `-22.1%`、交付不足 `-17.3%`、完成率 `+4.8%`、外部阻塞 `-10.3%`、合并 PR 会话 `+4.4%`，在异步 Devin Bot 上重复指令 `-25.1%`、催促状态 `-12.3%`（但 Opus 本地测试频率高 28%，前端与仓库规范自检仍占优）。同日 [Devin Recent Updates](https://docs.devin.ai/release-notes/overview) 上线多组织角色绑定、GitLab 部署 Webhook 自动化触发器（UI/v3 API/Terraform）、MCP 失败时一键复制 OAuth 重定向 URI，以及可选的 `X-Devin-Session-Id` / `X-Devin-Bot-Id` / `X-Devin-Automation-Id` 请求头（默认关闭）。
- **AWS Bedrock AgentCore 发布 Agent 级成本可视化与成本效率评估器**（2026-12-18）：[AWS 机器学习博客](https://aws.amazon.com/blogs/machine-learning/understanding-ai-agent-costs-agent-level-cost-visibility-with-amazon-bedrock-agentcore/) 深入拆解 AgentCore Observability 的 span 级成本归因能力：记录 `aws.cost.total` 并导出 `EstimatedCostByAgent` CloudWatch 指标与告警，依托 CloudWatch Omni 支持跨账号/跨区域/跨云按 OTEL baggage（如 `tenant_id`）聚合，并提供基于 `baseline * goal / cost` 的自定义成本效率评估器，将执行划分为 Wasted spend、Costly success、Cheap failure 与 Efficient。
- **Cloudflare MCP 门户落地企业托管授权（EMA）与 Events over MCP 推送**（2026-12-18）：[MCP server portals EMA 更新](https://developers.cloudflare.com/changelog/post/2026-12-18-mcp-portals-ema/) 支持经 Cloudflare Access 与 Okta Cross App Access（XAA）免重复登录上游 MCP 服务；同日 [Cloudflare Changelog](https://developers.cloudflare.com/changelog/) 还新增基于 MCP `2026-07-28` 无状态协议的 Events over MCP（`events/list` 与 `events/stream` 推送订阅）、将 Access 服务令牌默认上限从 50 提至 1,000，并推出 Infrastructure SSH 操作限制（beta）。
- **Google 联合 Harbor 推出 ATIF v2.0 开放轨迹格式与 Agents CLI 2.0 Alpha**（2026-12-18）：[Google 开源博客](https://opensource.googleblog.com/2026/12/one-open-format-for-ai-agent-trajectories-why-were-building-atif-v2-0-with-harbor.html) 联合发布 ATIF v2.0（RFC 0004）以及 `google-agents-cli>=2.0.0a0` / Agent Command Center（统一查看本地、评测、BigQuery 与 Cloud Trace 轨迹），[Harbor v0.30.0](https://github.com/harbor-framework/harbor/releases/tag/v0.30.0) 同步上线 `--atif-version` 参数、ATIF v2 过渡方案与 Viewer 版本标识。
- **OpenAI 披露 Codex 研究设计决策 16 倍增长，研究员仅能答对 51% 关键决策**（2026-12-18，详见 OpenAI 专题页）：[Human oversight of agent-mediated AI research](https://openai.com/index/human-oversight-of-ai-research/) 指出，排除批量任务后 Codex 作出的研究设计决策从 4 月至 11 月增长 16 倍（流量仅增 8 倍）；在自评最重要的决策题上，研究员仅 51% 答对 Agent 实际做法（随机基线 33%），Codex 最终回复仅披露不到半数决策，且约 6% 异议中 35% 发生在 6 小时之后。对 AaaS 的启示是：异步委托越强，显式决策审计与轨迹回放越成为刚需。
- **字节跳动梁汝波现身火山引擎 FORCE 大会，公布“三线作战”与豆包工作 DAU 破 1,200 万**（2026-12-18，**字节跳动重点**）：据 [21 世纪商业评论报道](https://m.21jingji.com/article/20261218/herald/01525403a9bf161b102da0076b2aab04.html)，梁汝波围绕员工提效、组织提效、客户体验创新重构企业服务逻辑；豆包工作上线 4 个月 DAU 突破 1,200 万，与飞书企业客户 ARR 合计超 65 亿元；豆包大模型日均 Tokens 调用量达 400 万亿（同比增 6 倍），大模型业务 ARR 破 500 亿元。火山引擎总裁谭待称 AI 时代“不能沿用以前SaaS、PaaS、IaaS这样的分层方式”，须围绕 Agent 重构云、数据与模型服务。
- **MiniMax OpenAgentCore 24 小时连发 7 版，正式移除 builtin 引擎全面切换至 mcode**（2026-12-18 至 2026-12-19）：作为开源 Managed Agents 运行时，[OpenAgentCore v0.24.0](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.24.0) 宣布移除 `builtin` 引擎，`mcode` 成为唯一内置引擎（旧 `builtin` 会话返回 `harness_not_installed_error` 并在飞书提示 `/clear`），完成自 [v0.20.0](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.20.0)（E2B 环境一次性构建模板化）至 [v0.23.0](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.23.0)（`mcode` 支持 MCP 服务器与共享沙箱子 Agent threads）的架构收敛。

<figure class="source-image">
  <a href="https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.24.0"><img src="https://opengraph.githubassets.com/725f44040f48a8c19ddf4610f8516db1133636198056cf25c4bad5626372eb48/MiniMax-AI/OpenAgentCore/releases/tag/v0.24.0" alt="MiniMax OpenAgentCore v0.24.0 发布页面官方预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.24.0">MiniMax OpenAgentCore v0.24.0（2026-12-19）：24 小时内连发 7 版并正式移除 builtin 引擎，将开源 Managed Agents 运行时统一切换至 mcode。</a></figcaption>
</figure>

## 远程/云端 Agent 执行

- **Factory Workstreams 上线 Autoresearch 多 Agent 优化器**（2026-12-17）：[Introducing Autoresearch in Factory Workstreams](https://factory.com/news/autoresearch) 允许团队设定指标、护栏与预算，由编排 Agent 派发多机云端 Agent 并行验证假设。官方公布两个实测案例：在 Levine 帽子谜题上耗时 25 小时调动 161 个 Agent、66,039 次工具调用，将上界压至 35.15%（经两组 76 机复现、1,306 份证明证书核验，并自查出 7 个校验器的 64 位整数溢出缺陷）；对 Droid 自身生产遥测持续迭代后，最新版（`v1.23–v1.34`）回合错误率较基线周下降 69%，全版本下降 39%。
- **GitHub 自动工作流引入 Cloud Hypervisor 浏览器飞地与工作负载联邦**（2026-12-18）：[gh-aw v1.5.0](https://github.com/github/gh-aw/releases/tag/v1.5.0) 新增运行在 Cloud Hypervisor 上的隔离浏览器微虚拟机飞地，暴露 `enclave_browser_*` MCP 工具，并收紧分支通配符与版本范围校验；配套 [gh-aw-firewall v0.30.0](https://github.com/github/gh-aw-firewall/releases/tag/v0.30.0) 补齐 KVM 回归包缺失的浏览器模块并启用 Smoke Chroot Buildx 缓存。同日 [GitHub Apps 支持信任 Actions 工作流 OIDC 凭证](https://blog.github.com/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/)（公测，每 App 最多 10 条策略），降低长期密钥分发风险。
- **OpenHands 云端与企业托管矩阵同步升级**（2026-12-18）：[OpenHands v1.57.0](https://github.com/OpenHands/OpenHands/releases/tag/v1.57.0) 增加 Factories 总览页与已合并 PR 指标卡并集成 `automation 2.1.0`；[automation 2.1.0](https://github.com/OpenHands/automation/releases/tag/2.1.0) 暴露工厂指标卡能力读取（紧随支持企业审计日志与 UTC 聚合的 `2.0.0`）；[enterprise 1.116.0](https://github.com/OpenHands/enterprise/releases/tag/1.116.0) 将沙箱规格、配额、GitLab 中继与模型目录变更写入企业审计日志；托管端 [OpenHands-Cloud openhands/0.143.0](https://github.com/OpenHands/OpenHands-Cloud/releases/tag/openhands/0.143.0) 将镜像升级至 `1.116.2`。
- **Vercel、Perplexity 与 E2B 强化沙箱认证、生命周期与多租户隔离**（2026-12-18 至 2026-12-19）：[vercel/eve eve@1.20.0](https://github.com/vercel/eve/releases/tag/eve%401.20.0) 为频道新增 `preserveAuthAttributes`，在同主体 steering 与合并投递中安全透传 `action_token` 等临时鉴权属性；[vercel/sandbox sandbox@5.4.1](https://github.com/vercel/sandbox/releases/tag/sandbox%405.4.1) 升级 `@vercel/oidc` 至 `6.0.3` 支持 DPoP 刷新本地项目令牌；[Perplexity SPACE PR #3453](https://github.com/perplexityai/SPACE/pull/3453) 推进通过 SPACE API 创建、绑定、对账与删除 OpenShell 沙箱；[e2b-dev/runtime 提交 bf6650e](https://github.com/e2b-dev/runtime/commit/bf6650eb6f8138927003a31ff86c69be55220f8a)（原 `e2b-dev/infra` 仓库）支持按请求 Host 选择 STS 交换项目，同批 `aa1cba7` 允许 API key 路由接受项目级 Bearer 令牌。
- **Cloudflare 推出 OAuth 设备授权流（RFC 8628）**（2026-12-18）：[Access OAuth 2.0 Device Authorization Grant](https://developers.cloudflare.com/changelog/post/2026-12-18-access-oauth-device-flow/) 为 SSH 终端、容器与无浏览器环境中的 CLI/Agent 提供标准化扫码或短码授权流程，减少无头执行环境里静态 Token 硬编码。
- **Anthropic 更新自托管代理与 Web 沙箱网络密钥注入**（2026-12-18，详见 Claude 专题页）：[Claude Code changelog v2.1.353](https://code.claude.com/docs/en/changelog) 在自托管 runner 中推出面向 Linux 的 `claude self-hosted-agent-proxy` 公测并支持 `--hide-token-from-sandbox`；Web 端新增 `with-network-secrets`、定时任务失败通知、MCP 服务器提供的 Skills 正式 GA，以及云端/远程控制工作流重启后无需重跑已完成子 Agent。同日 [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview) 新增 MCP 工具返回图片 beta（`mcp-client-2026-11-21`）、TLS P-384 迁移及 git 同步组织插件需等待内容扫描完成后方切换上线版本。AaaS 含义在于托管控制面与企业内网执行面进一步解耦，凭证隔离下沉至代理层。
- **OpenAI 事件故障波及 Codex PR 审查与自动化 Webhook**（2026-12-18，详见 OpenAI 专题页）：[OpenAI Status 事件 ph9ajcx5](https://status.openai.com/incidents/ph9ajcx5) 记录了一次持续约 50 分钟的异常（于太平洋时间 12:47 PM 恢复），影响 Codex PR 审查、事件触发的 ChatGPT Automations、API Webhooks、Dots 与合规 API。这提示企业把关键异步研发链路托管于单一 AaaS 平台时需配置降级与重试观测。

## 海外厂商

- **xAI / Grok（必查项）**：除前述 [Grok Bot 12 月 18 日更新](https://grok.com/product/bot/changelog) 落地 Windows/macOS 云端 Agent 外，官方核查 `grok.com/product/build/changelog`（桌面版仍停留在 12 月 16 日 `3.35`、TUI 停留在 12 月 5 日 `2.0.13`）、`grok.com/product/api/changelog`（最近 9 月 30 日）、`docs.grok.com/developers/release-notes`（最近 12 月 14 日）及 `docs.grok.com/build/agents-window/agent-sdk/changelog`（最近 12 月 15 日 `0.8.0`）均无新增 AaaS 运行态条目；`status.x.ai` 显示无活跃故障。关联生态方面，`cursor/plugins` 已合并 PR `#1582` 以对齐 Grok Bot 的 `x-money` 支付护栏规范。
- **Cognition Devin（必查项）**：除前述 [Neon vs Opus](https://devin.ai/blog/neon-vs-opus) 与 [12 月 17 日更新日志](https://docs.devin.ai/release-notes/overview) 外，核查 `devin.ai/pricing` 确认现行商业化阶梯为 Free `$0`、Pro `$20/月`（含 Devin Cloud）、Max `$200/月`（含 Devin Bots）、Teams `$80/月`（最多 100 名成员共享按需积分、每人最多 150 个并发会话与 2 个 Free 模式并发）及 Enterprise 定制；`docs.devin.ai/cli/changelog/stable` 最新稳定版仍为 12 月 9 日 `v3000.17.16`，`cognition.com/blog` 最新仍为 12 月 16 日并购文章，本期无新增。
- **GitHub Copilot 云端 Agent 与移动端企业策略**（2026-12-18）：[Gemini Helium 上线 GitHub Copilot](https://blog.github.com/changelog/2026-12-18-gemini-helium-in-github-copilot/)（含 Copilot cloud agent，按用量计费）；[Copilot in GitHub Mobile 独立企业策略 GA](https://blog.github.com/changelog/2026-12-18-standalone-policy-for-copilot-in-github-mobile-ga/) 作为 Copilot in the cloud 的子策略供企业单独管控移动端云端会话。
- **OpenAI Daybreak Red Team 沙箱架构与 Intel Mac 退场时间表**（2026-12-18，详见 OpenAI 专题页）：[InfoQ 报道 QCon AI NY 演讲](https://www.infoq.com/news/2026/12/agent-identity-authorization/) 披露 OpenAI 安全团队 Daybreak Red Team 的生产隔离方案——每个 worker 运行独立 gVisor 沙箱、客户可控中继、按请求授权的可撤销短时凭据、避免密钥进入模型上下文的出站凭证监管器及签名提交回执。同日 [ChatGPT 发布说明](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) 宣布将于 2027 年 1 月 15 日终止对 Intel Mac 的支持（涵盖 Codex CLI `codex exec`）；[openai-agents-python v0.28.0](https://github.com/openai/openai-agents-python/releases/tag/v0.28.0) 新增可选强类型 A2A 客户端与 VoicePipeline 语音合成限额，强化多 Agent 互操作。
- **微软与 Google 强化预算控制、策略与 A2A 互操作**（2026-12-18）：[microsoft/agent-framework python-1.29.0](https://github.com/microsoft/agent-framework/releases/tag/python-1.29.0) 在 `AgentLoopMiddleware` 中引入 token、成本与时间三重预算及停止信号，并在遥测 span 中记录 MCP 服务器身份；[microsoft/apm v1.0.0](https://github.com/microsoft/apm/releases/tag/v1.0.0) 发布 OpenAPM 1.0.0 兼容承诺，区分团队与个人 harness、支持机器管理员策略与 `apm audit --ci`。[google/adk-js adk-v2.7.0](https://github.com/google/adk-js/releases/tag/adk-v2.7.0) 新增 A2A 自定义请求/事件转换器、`rewindBeforeInvocationId` 回滚与 `McpInstructionProvider`。
- **Mastra 与 Nous Research 拓展桌面控制与移动端云端托管客户端**（2026-12-18）：[Mastra @mastra/core@1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) 在 `SandboxComputer` 中引入基于无障碍控件树的 Linux 桌面操控，并提供实验性 `PlatformSandbox` 桌面模板与 noVNC 预览；据 [The Decoder 报道](https://the-decoder.com/nous-research-launches-hermes-mobile-for-iphone-and-android-but-app-store-subscribers-pay-about-50-percent-more/)，Nous Research 推出 Hermes Mobile（iOS 26+ / Android 9+ 免费客户端，Agent 仍运行于 Hermes Cloud 或用户自有服务器，支持锁屏审批与 Live 语音），但在 App Store 内购的云端订阅与积分较网页端溢价约 50%–60%（德国区月费 `€34.99–€349.99` 对标网页端 `$20–$200`）。
- **其他海外必查项静默核验**：`cursor.com/changelog`（最新 12 月 7 日）、`ampcode.com/chronicle`（最新博客 12 月 10 日、日志 12 月 3 日）、`manus.im/blog`（最新 12 月 7 日）、`lindy.ai/changelog`（最新 12 月 11 日）在本窗口均无新动态；`crewAIInc/crewAI 1.15.54` 与 `langchain-ai/langgraph 1.3.5` 为常规修补/发版。

## 中国厂商（重点标注字节跳动）

- **【字节跳动 / 火山引擎】CEO 梁汝波提出“三线作战”，豆包工作 DAU 破 1,200 万并推动重塑云服务分层**（2026-12-18）：[21 世纪商业评论](https://m.21jingji.com/article/20261218/herald/01525403a9bf161b102da0076b2aab04.html) 报道称，字节跳动 CEO 梁汝波 12 月 16 日现身火山引擎 FORCE 原动力大会，宣布围绕员工提效、组织提效、客户体验创新重构企业服务；豆包工作上线 4 个月 DAU 破 1,200 万，与飞书企业客户 ARR 合计超 65 亿元，豆包大模型日均 Tokens 调用量达 400 万亿（同比增 6 倍），业务 ARR 破 500 亿元。火山引擎总裁谭待直言面向 Agent 使用者必须打破旧有 SaaS/PaaS/IaaS 分层。开源侧，[bytedance/deer-flow PR #9447](https://github.com/bytedance/deer-flow/pull/9447) 已合并暂停 worker 取消测试修复（另有多项活跃 PR 推进沙箱 `download_file` 反向路径校验 `#9460`、重启后重放压缩前抽取 `#9484` 与 Redis 断线重连 `#9486`）；`volcengine/OpenViking` 亦在推进自动召回配额与飞书多维表格导入（PR `#9582`/`#9576`），`bytedance/OpsHarness` 与 `coze-dev/coze-studio`/`coze-loop` 本窗口 0 提交。
- **MiniMax OpenAgentCore 24 小时连发 7 版并彻底收口至 mcode 引擎**（2026-12-18 至 2026-12-19）：继 [v0.20.0](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.20.0) 实现 E2B 环境一次性构建模板缓存、`v0.20.1` 飞书运行中消息并入当前任务、`v0.21.0`/`v0.21.1` 补齐 `mcode` 技能/文件/长回合、`v0.22.0` 将 `mcode` 设为默认、[v0.23.0](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.23.0) 打通 MCP 服务器与共享沙箱子 Agent threads 后，[v0.24.0](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.24.0) 正式移除 `builtin` 引擎并在 Mode A microVM 中安装 `mcode`（`PR #1067`/`#1061`），成为国内进展最快的开源 Managed Agents 控制面之一。
- **阿里巴巴 Qwen Code 与 OpenSandbox 持续迭代托管与 K8s 沙箱能力**（2026-12-19）：[QwenLM/qwen-code PR #21258](https://github.com/QwenLM/qwen-code/pull/21258) 合并 Web Shell 草稿保留、ACP 排序与 Managed Agent 恢复稳定性修复，同分钟 `#21292` 合并直接 ACP 会话的 `tools.executionSandbox` 支持（另有 `#21316` 托管重启监管与 `#21277` MySQL 后端待审）。沙箱基础设施 [opensandbox-group/OpenSandbox PR #3747](https://github.com/opensandbox-group/OpenSandbox/pull/3747)（原 `alibaba/OpenSandbox` 重定向至此）合并 K8s BatchSandbox Pod 就绪前跳过端点 patch 修复，并正评审生命周期指标导出（`#3933`）与 gang allocation（`#3932`）；`alibaba/loongsuite-pilot` 与 `alibaba/open-guardrail` 分别合并日志恢复与轮询去重修复。
- **ChatCut 发布托管 MCP 与长耗时剪辑稳定性更新**（2026-12-18）：[ChatCut 更新日志](https://chatcut.io/zh/docs/changelog/2026-12-18-web-timeline-actions-agent-tools-voice-credits-mcp) 为托管 MCP 服务端开启 JSON gzip 压缩、将外部 MCP 批量媒体导入限频放宽至每分钟 3,000 次、修复千问（Qianwen）OAuth 授权续接与回调校验，并在网页端引入 60 秒长任务进度汇报、等待确认卡片时暂停 5 分钟超时计时、超过 15 分钟的云端转写持续轮询恢复及计费前失败即时释放预占积分。
- **金山办公 WPS Comate 接入 500+ 企业客户并推进出海私有化部署**（2026-12-19）：据 [文汇报报道](https://www.wenweipo.com/a/202612/19/AP6b25983be4b028ec0198a2da.html)，今年 7 月上线的 WPS Comate 已服务超 500 家企业客户、落地 1,000+ 办公与业务场景（含中集、保利置业、国药数科等），并向马来西亚 Advisirs 及中东主权/私有化部署市场延伸。
- **国内桌面 Agent 与平台格局大洗牌：IT之家盘点 12 款产品、36氪复盘“Agent 死亡名单”**（2026-12-18）：[IT之家桌面 Agent 谱系梳理](https://www.ithome.com/1/044/115.htm) 对比本地工作台、跨端云端接续、开发型桌面 Agent 与自托管网关四类架构，并指出阿里 `QoderWork CN` 下载页已公告将于 `2027年9月5日` 停止营运（建议长期部署评估向 Qoder Desktop 迁移）；[36氪 / 全天候科技《2026年，Agent的死亡名单》](https://www.36kr.com/p/4117292489740548) 汇总阿里云 `JVS Claw`（2027 年 3 月 8 日全面停服并迁往 `QoderWake`）、腾讯 `QClaw`（12 月 24 日停服并迁往 `WorkBuddy`）、腾讯元器（11 月 9 日已停）、百度文心智能体平台（12 月 31 日停运）及字节扣子（12 月 11 日更名为 `TRAE 轻量版`）的关停并转浪潮。
- **其他中国厂商静默核验**：`comate.baidu.com/zh/news`（未见新稿）、`zcode.z.ai/cn/changelog`（最新仍为 12 月 15 日 `v4.2.1`）、`deepseek-ai/deepseek-harness`（0 提交）本窗口无新增发布；`MoonshotAI/kimi-code` 持续推进 `kap-server` 与云端启动公告 PR（`#6596`/`#6588`）。

## Coding Agent / Harness 的 AaaS 边界

- **OpenCode v2.6.4**（2026-12-18，详见开源专题页）：[anomalyco/opencode v2.6.4](https://github.com/anomalyco/opencode/releases/tag/v2.6.4) 恢复并整合会话侧边栏、扩展 Web 端浏览器支持（Safari/iOS 17.4+、Firefox 112+ 等）。因其本质为本地/自托管开源 Harness，不直接承载厂商托管运行态，故仅作客户端体验与托管边界参考。
- **Claude Agent SDK TypeScript v0.3.353**（2026-12-18，详见 Claude 专题页）：[claude-agent-sdk-typescript v0.3.353](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.353) 新增任务阻塞 ID 字段 `openBlockers`、子 Agent `tool_use_result` 并修复 HTTP MCP 通知流中断导致工具失败等问题。SDK 自身属开发套件而非托管平台，但其可靠性增强直接支撑上游 Managed Agents。
- **其他开源/本地 Harness 静默核验**：过去 24 小时 `deepseek-ai/deepseek-harness`、`cline/cline`、`Aider-AI/aider`、`continuedev/continue`、`RooCodeInc/Roo-Code` 均为 0 提交；`mariozechner/pi-coding-agent`（已重定向）与 `deepseek-harness` PR 接口未返回开放 PR。

## AaaS 与 MaaS/PaaS 边界说明

本专题严格区分托管 Agent 执行层（AaaS）与相邻层级：凡托管异步执行生命周期、隔离环境、任务编排、权限审计与成本归因的能力（如 Factory Workstreams、Grok Bot Windows/macOS 云端 Agent、Devin 身份请求头、Bedrock AgentCore 成本归因、Cloudflare MCP EMA 与 OpenAgentCore）纳入主线；仅提供模型推理/路由、API SDK、纯网关令牌、本地 CLI/IDE 插件或通用云资源的更新归入「邻近信号观察池」或交叉引导至对应专题页（如 Claude 专题页、OpenAI 专题页与开源专题页）。

## 观察池

- **OpenAI ChatGPT Enterprise 插件托管授权进入 Beta**（2026-12-17，详见 OpenAI 专题页，标签：`观察池`）：[ChatGPT Enterprise and Edu release notes](https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes) 宣布 Managed Authorization for plugins 进入 beta，覆盖 21 款插件并支持 Okta XAA（即将支持 Microsoft Entra Agent ID），与 Cloudflare EMA 形成企业授权共振。
- **Lovable 上线原生 iOS / Android 应用构建与云端真机预览**（2026-12-17，标签：`观察池`）：[Native mobile apps in Lovable](https://lovable.dev/blog/native-mobile-apps-in-lovable) 支持基于 Expo/RN 与 Lovable Cloud 构建原生移动应用，提供每周 10 积分云端设备预览、指南检查与 TestFlight / App Store Connect 直传。
- **摩根大通向近 1.1 万名财富顾问推送 25+ AI Agent**（2026-12-17，标签：`观察池`，二手转述）：[MLQ.ai 转述 CNBC](https://mlq.ai/news/jpmorgan-rolls-out-25-plus-ai-agents-for-nearly-11000-wealth-management-advisors/) 称 10,893 名顾问（管理 5.01 万亿美元资产）通过统一协调器界面调用 25+ 专业 Agent 并动态路由前线/轻量模型；因未检索到 CNBC 或摩根大通直接官方原文，保留于观察池待核。
- **腾讯 WorkBuddy 入驻微信小店，Token 积分卡进入社交赠礼场景**（2026-12-16，标签：`观察池`）：据 [财联社 / 科创板日报](https://m.cls.cn/detail/2564001)，个人标准版月卡 `99元/月`（4,000 基础 + 2,000 赠送积分、15 个自动任务、10 个项目、5 人协作、10GB），加量包 `10元/200` 与 `50元/1,000`，支持微信礼物赠送好友。
- **百度文心智能体平台将于 12 月 31 日停运并入“百度一镜”**（2026-12-16，标签：`观察池`）：[36氪报道](https://m.36kr.com/p/4114877101545351) 指出该平台将于 2026 年 12 月 31 日 0 时停服，既有智能体、插件、工作流与知识库将无法访问，相关能力整合至数字人平台“百度一镜”。
- **日期冲突/回溯核查项（标签：`较旧背景`、`观察池`）**：
  - [InfoQ 报道 Grafana Agent Observability](https://www.infoq.com/news/2026/12/grafana-ai-agent-observability/)（12 月 18 日）称其“进入 GA”，但核查 Grafana 官方博客实际 GA 日期为 `2026-07-30`，不作今日新增发布。
  - [InfoQ 报道 GitLab Agentic Engineering SDLC](https://www.infoq.com/news/2026/12/gitlab-agentic-engineering-sdlc/)（12 月 18 日）明确转述 GitLab `2026-11-18` 发布的演练内容，属旧闻梳理。
  - [Emergent.sh 报道自托管 Claude Managed Agents](https://emergent.sh/news/self-hosted-claude-managed-agents-own-server)（12 月 19 日，详见 Claude 专题页）回顾的是 Anthropic `2026-11-12` 已上线能力，并非本周首发。

## 日期未确认

- **Devin Outposts 官方架构文档**（标签：`日期未确认`）：[docs.devin.ai/cloud/outposts/overview](https://docs.devin.ai/cloud/outposts/overview) 说明了自托管 worker、Kubernetes 以及 Namespace、Modal、OpenShell、Brev、Daytona、E2B、Cloudflare 等合作伙伴运行环境，但页面未标注可见发布或最后更新日期，仅作为 Devin 混合执行边界的参考文档记录。

## 未证实传闻

今日主窗口扫描未发现新增可信且需单独追踪的 AaaS 领域未证实传闻（涉及纯基础模型迭代节奏的传闻已按边界要求剔除或移交对应专题）。

## 邻近信号观察池

- **Cloudflare AI Gateway 按 `internal_id` 细化 API Token 权限**（2026-12-18，标签：`邻近信号`）：[Gateway scoped tokens](https://developers.cloudflare.com/changelog/post/2026-12-18-gateway-scoped-tokens/) 支持按 Run/Read/Write 分权，属 PaaS/网关安全层能力，可为上游 AaaS 隔离多应用调用预算。
- **GitHub Copilot 弃用 Kimi K3 与 MAI-Code-1.1-Flash**（2026-12-18，标签：`邻近信号`）：[Copilot 模型弃用公告](https://blog.github.com/changelog/2026-12-18-github-copilot-models-deprecated-on-december-18-2026/) 引导迁移至 Kimi K3.1 Pro 与 MAI Code 2 Flash，属底层模型供给变动。
- **xAI TypeScript SDK v0.2.17 默认指向 `api.grok.com`**（2026-12-18，标签：`邻近信号`）：[xai-sdk-ts v0.2.17](https://github.com/xai-org/xai-sdk-ts/releases/tag/v0.2.17) 属 MaaS API SDK 常规更新，不构成 AaaS 托管运行态突破。
- **OpenAI 发布 GPT-Live-1.2 全双工视频/语音模型**（2026-12-18，标签：`邻近信号`，详见 OpenAI 专题页）：[Introducing GPT-Live-1.2](https://openai.com/index/introducing-gpt-live-1-2/) 成为 ChatGPT、Codex 与 Dots 默认全双工交互引擎并提供 `speech_eagerness` 参数，本体属模型与实时 API 层，但其低延迟委派能力（如 HubSpot Breeze 案例）将降低远程 Agent 语音监管成本。

## 趋势总结

1. **企业 Agent 身份、授权与归因进入标准化收口期**：48 小时内，Devin `X-Devin-*` 归因请求头、ChatGPT Enterprise Managed Authorization（Okta XAA）、Cloudflare MCP 门户 EMA（Okta XAA）与 RFC 8628 设备流、GitHub Apps OIDC 工作负载联邦以及 OpenAI Daybreak Red Team 的可撤销短时凭据监管器密集落地，表明托管 Agent 正从“共享 API Key”全面转向可审计、短周期、按工作负载授权。
2. **评价重心从“Token 单价与静态基准”转向“任务经济学与人类监管成本”**：AWS Bedrock AgentCore 上线 `baseline * goal / cost` 评估器与 span 级美元核算，Cognition 基于异步交互挫败感而非代码榜单切换主路由至 Gemini 4 Neon，OpenAI 坦承研究员仅能掌握 51% 的关键 Codex 设计决策，Google 联合 Harbor 推出 ATIF v2.0 统一轨迹格式——整个行业正补齐长程异步执行的“可审计、可核价、可问责”三件套。
3. **国内平台大洗牌与开源托管运行时快速收敛**：伴随 JVS Claw、QClaw、元器、文心智能体平台关停并转以及 QoderWork CN 宣布 2027 年停运，字节（豆包工作 + 飞书 + 火山引擎三线作战）、腾讯（WorkBuddy）、金山（WPS Comate）加速向深度办公流与商业化闭环集中；与此同时，MiniMax OpenAgentCore 24 小时连发 7 版砍掉 `builtin` 聚焦 `mcode`，印证开源 Managed Agents 正告别双引擎包袱迈向单一可验证沙箱内核。

## 来源链接

- [Factory: Building an autonomous cyber defense factory for vulnerability remediation](https://factory.com/news/cve-remediation-workstream)
- [xAI: Grok Bot changelog](https://grok.com/product/bot/changelog)
- [Cognition Devin: Neon vs Opus](https://devin.ai/blog/neon-vs-opus)
- [Cognition Devin: Recent Updates](https://docs.devin.ai/release-notes/overview)
- [AWS: Agent-level cost visibility with Amazon Bedrock AgentCore](https://aws.amazon.com/blogs/machine-learning/understanding-ai-agent-costs-agent-level-cost-visibility-with-amazon-bedrock-agentcore/)
- [Cloudflare: MCP server portals EMA](https://developers.cloudflare.com/changelog/post/2026-12-18-mcp-portals-ema/)
- [Cloudflare: Developer Changelog (Events over MCP / Service tokens)](https://developers.cloudflare.com/changelog/)
- [Cloudflare: OAuth 2.0 Device Authorization Grant (RFC 8628)](https://developers.cloudflare.com/changelog/post/2026-12-18-access-oauth-device-flow/)
- [GitHub: GitHub Apps OIDC workload federation for Actions](https://blog.github.com/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/)
- [GitHub: Gemini Helium in GitHub Copilot](https://blog.github.com/changelog/2026-12-18-gemini-helium-in-github-copilot/)
- [GitHub: Standalone policy for Copilot in GitHub Mobile GA](https://blog.github.com/changelog/2026-12-18-standalone-policy-for-copilot-in-github-mobile-ga/)
- [GitHub: gh-aw v1.5.0](https://github.com/github/gh-aw/releases/tag/v1.5.0)
- [GitHub: gh-aw-firewall v0.30.0](https://github.com/github/gh-aw-firewall/releases/tag/v0.30.0)
- [Google Open Source: Building ATIF v2.0 with Harbor](https://opensource.googleblog.com/2026/12/one-open-format-for-ai-agent-trajectories-why-were-building-atif-v2-0-with-harbor.html)
- [Harbor: v0.30.0](https://github.com/harbor-framework/harbor/releases/tag/v0.30.0)
- [Anthropic: Claude Platform Release Notes](https://platform.claude.com/docs/en/release-notes/overview)
- [Anthropic: Claude Code Changelog v2.1.353](https://code.claude.com/docs/en/changelog)
- [OpenAI: Measuring human oversight of agent-mediated AI research](https://openai.com/index/human-oversight-of-ai-research/)
- [OpenAI Status: Incident ph9ajcx5](https://status.openai.com/incidents/ph9ajcx5)
- [InfoQ: Agent identity and authorization (OpenAI Daybreak Red Team)](https://www.infoq.com/news/2026/12/agent-identity-authorization/)
- [OpenAI: ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [Factory: Introducing Autoresearch in Factory Workstreams](https://factory.com/news/autoresearch)
- [OpenHands: v1.57.0](https://github.com/OpenHands/OpenHands/releases/tag/v1.57.0)
- [OpenHands: enterprise 1.116.0](https://github.com/OpenHands/enterprise/releases/tag/1.116.0)
- [OpenHands: OpenHands-Cloud openhands/0.143.0](https://github.com/OpenHands/OpenHands-Cloud/releases/tag/openhands/0.143.0)
- [OpenHands: automation 2.1.0](https://github.com/OpenHands/automation/releases/tag/2.1.0)
- [Vercel: eve@1.20.0](https://github.com/vercel/eve/releases/tag/eve%401.20.0)
- [Vercel: sandbox@5.4.1](https://github.com/vercel/sandbox/releases/tag/sandbox%405.4.1)
- [Perplexity: SPACE PR #3453](https://github.com/perplexityai/SPACE/pull/3453)
- [E2B: runtime commit bf6650e](https://github.com/e2b-dev/runtime/commit/bf6650eb6f8138927003a31ff86c69be55220f8a)
- [Microsoft: agent-framework python-1.29.0](https://github.com/microsoft/agent-framework/releases/tag/python-1.29.0)
- [Microsoft: apm v1.0.0](https://github.com/microsoft/apm/releases/tag/v1.0.0)
- [Mastra: @mastra/core@1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0)
- [OpenAI: openai-agents-python v0.28.0](https://github.com/openai/openai-agents-python/releases/tag/v0.28.0)
- [Google: adk-js adk-v2.7.0](https://github.com/google/adk-js/releases/tag/adk-v2.7.0)
- [The Decoder: Nous Research Hermes Mobile](https://the-decoder.com/nous-research-launches-hermes-mobile-for-iphone-and-android-but-app-store-subscribers-pay-about-50-percent-more/)
- [21世纪商业评论：梁汝波现身，字节展开三线作战](https://m.21jingji.com/article/20261218/herald/01525403a9bf161b102da0076b2aab04.html)
- [ByteDance: deer-flow PR #9447](https://github.com/bytedance/deer-flow/pull/9447)
- [MiniMax: OpenAgentCore v0.24.0](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.24.0)
- [MiniMax: OpenAgentCore v0.23.0](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.23.0)
- [MiniMax: OpenAgentCore v0.20.0](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.20.0)
- [Alibaba: Qwen Code PR #21258](https://github.com/QwenLM/qwen-code/pull/21258)
- [OpenSandbox: PR #3747](https://github.com/opensandbox-group/OpenSandbox/pull/3747)
- [ChatCut: 2026-12-18 更新日志](https://chatcut.io/zh/docs/changelog/2026-12-18-web-timeline-actions-agent-tools-voice-credits-mcp)
- [文汇报：金山办公 WPS Comate 企业客户与出海](https://www.wenweipo.com/a/202612/19/AP6b25983be4b028ec0198a2da.html)
- [IT之家：桌面 Agent 谱系全梳理 2026](https://www.ithome.com/1/044/115.htm)
- [36氪：2026 年，Agent 的死亡名单](https://www.36kr.com/p/4117292489740548)
- [OpenCode: v2.6.4](https://github.com/anomalyco/opencode/releases/tag/v2.6.4)
- [Anthropic: claude-agent-sdk-typescript v0.3.353](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.353)
- [OpenAI: ChatGPT Enterprise and Edu release notes](https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes)
- [Lovable: Native mobile apps in Lovable](https://lovable.dev/blog/native-mobile-apps-in-lovable)
- [MLQ.ai: JPMorgan 25+ AI agents (citing CNBC)](https://mlq.ai/news/jpmorgan-rolls-out-25-plus-ai-agents-for-nearly-11000-wealth-management-advisors/)
- [财联社：WorkBuddy 入驻微信小店](https://m.cls.cn/detail/2564001)
- [36氪：百度年底关停文心智能体平台](https://m.36kr.com/p/4114877101545351)
- [InfoQ: Grafana Agent Observability](https://www.infoq.com/news/2026/12/grafana-ai-agent-observability/)
- [InfoQ: GitLab agentic engineering SDLC](https://www.infoq.com/news/2026/12/gitlab-agentic-engineering-sdlc/)
- [Emergent.sh: Self-hosted Claude Managed Agents recap](https://emergent.sh/news/self-hosted-claude-managed-agents-own-server)
- [Devin Docs: Outposts overview](https://docs.devin.ai/cloud/outposts/overview)
- [Cloudflare: AI Gateway scoped tokens](https://developers.cloudflare.com/changelog/post/2026-12-18-gateway-scoped-tokens/)
- [GitHub: Copilot models deprecated Dec 18, 2026](https://blog.github.com/changelog/2026-12-18-github-copilot-models-deprecated-on-december-18-2026/)
- [xAI: xai-sdk-ts v0.2.17](https://github.com/xai-org/xai-sdk-ts/releases/tag/v0.2.17)
- [OpenAI: Introducing GPT-Live-1.2](https://openai.com/index/introducing-gpt-live-1-2/)

## 采集状态

- 扫描时间：`2026-12-19 11:07 +08:00`；主窗口：`2026-12-18 11:00` 至 `2026-12-19 11:00 +08:00`；观察池回看：`2026-12-16 11:00` 至 `2026-12-18 11:00 +08:00`。
- 已检查官方博客、更新日志、文档、状态页、权威报道与 GitHub 仓库共 105 个入口，发现候选信号 112 条，去重精选保留 62 条，未触发二次扩面扫描（`secondPass: false`）。
- 必查厂商核验结果：Cognition Devin（命中 12 月 17 日更新日志与 Gemini 4 Neon 实测博客；CLI 稳定版/公司博客无新更）；xAI / Grok（命中 12 月 18 日 Grok Bot Windows/macOS 云端 Agent 更新；Grok Build/API/Agent SDK/状态页无新更）；编码 Harness（OpenCode `v2.6.4`、Claude Agent SDK `v0.3.353` 活跃；DeepSeek Harness/Cline/Aider/Continue/Roo Code 均为 0 提交）。
- 失败与受限来源：6 个入口受限或返回 404（详见 `scan.failedSources`），包括 `aistudio.google.com/docs/changelog` 抓取受限、`status.devin.ai/` 访问受阻，以及 3 个 GitHub PR/Release 接口 404；另已剔除 2025-12-19 的旧闻干扰（`cls.cn/detail/2234337`）并对 InfoQ 两篇及 Emergent.sh 回溯稿标注 `较旧背景`。
- 配图核验：采用 `MiniMax OpenAgentCore v0.24.0` 发布页官方 `og:image`（`https://opengraph.githubassets.com/725f44040f48a8c19ddf4610f8516db1133636198056cf25c4bad5626372eb48/MiniMax-AI/OpenAgentCore/releases/tag/v0.24.0`），来源页面已通过 `github.com` HTTP 200 提取元数据；因运行环境 DNS 限制，shell `curl` 无法直连非 `github.com` 图片 CDN 复核响应头。

今日扫描完成，共 62 条动态，重点：Factory 披露 CVE 修复工厂 12,000+ 验证修复与 Autoresearch、xAI Grok Bot 扩展 Windows/macOS 云端 Agent、Devin 迁移 Gemini 4 Neon 并上线 MCP 身份请求头、AWS AgentCore 推出 Agent 级成本评估、Cloudflare MCP 门户支持 EMA 与 Events、OpenAI 揭示 Codex 设计决策监督缺口、字节跳动豆包工作 DAU 破 1,200 万并提出三线作战，以及 MiniMax OpenAgentCore 24 小时连发 7 版全面收口至 mcode。

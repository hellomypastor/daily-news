---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-14T00:00:00+08:00"
updatedAt: "2026-12-14T11:22:00+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "阿里 Qwen Code v0.30.0：单工作区守护进程并发上限升至 128 并新增 RocketMQ/OTLP 能力"
featuredUrl: "https://github.com/QwenLM/qwen-code/releases/tag/v0.30.0"
featuredSummary: "详见开源专题页：默认并发会话上限由 32 提至 128、qwen serve 按 ACP 子进程分片、Managed Agent 新增 RocketMQ 事件传输配置及独立 OTLP 指标导出（同步发布 desktop-v0.30.0 与 sdk-typescript-v0.1.52）。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-14T02:52:48+08:00"
featuredTags: ["中国厂商","阿里","Managed Agent","开源生态"]
featuredImage: "https://opengraph.githubassets.com/62835931f040b4bcfd8632bf0c104106c507dfd07391a7e0bf085c9d75b69fe0/QwenLM/qwen-code/releases/tag/v0.30.0"
featuredImageAlt: "QwenLM/qwen-code v0.30.0 发布页封面：单工作区守护进程并发上限提升至 128 并新增 Managed Agent 观测与事件传输能力"
featuredImageCaption: "Qwen Code v0.30.0（2026-12-14）强化托管 Agent 会话并发、RocketMQ 事件传输与 OTLP 指标导出"
tags:
  - "阿里"
  - "安全架构"
  - "办公Agent"
  - "产业智能体"
  - "成本优化"
  - "定价规则"
  - "多端协同"
  - "多智能体"
  - "反垄断"
  - "服务故障"
  - "个人助理"
  - "故障恢复"
  - "观察池"
  - "会话隔离"
  - "技能分发"
  - "较旧背景"
  - "金融连接器"
  - "旧文回热"
  - "开源生态"
  - "客户端更新"
  - "客户支持"
  - "邻近信号"
  - "流式重连"
  - "平台整合"
  - "凭据代理"
  - "凭据生命周期"
  - "凭据泄露"
  - "企业合规"
  - "企业审批"
  - "企业治理"
  - "权限治理"
  - "商业化"
  - "商业化争议"
  - "生态运维"
  - "守护进程"
  - "腾讯"
  - "托管执行"
  - "微软"
  - "未证实传闻"
  - "消费级Agent"
  - "行业落地"
  - "异步调度"
  - "异步执行"
  - "用户迁移"
  - "用户生态"
  - "远程控制"
  - "远程沙箱"
  - "远程执行"
  - "云电脑故障"
  - "云端安全"
  - "云端执行"
  - "运行时治理"
  - "中国厂商"
  - "字节跳动"
  - "组织架构"
  - "最低版本策略"
  - "AaaS"
  - "Agent"
  - "Agent SDK"
  - "Agent安全"
  - "Agents SDK"
  - "Anthropic"
  - "Azure"
  - "ChatGPT Work"
  - "Claude"
  - "Claude Cowork"
  - "Claude Design"
  - "Claude Duet"
  - "Cloud Agent"
  - "Cloud Threads"
  - "Cloudroom"
  - "Codex"
  - "Codex Cloud"
  - "Copilot Studio"
  - "CopilotKit"
  - "Cursor Plugins"
  - "DeepSeek"
  - "DeerFlow"
  - "Dify Cloud"
  - "Dots"
  - "Eve"
  - "Gemini Managed Agents"
  - "Google"
  - "Grok Bot"
  - "Grok Build"
  - "Harness"
  - "Harness边界"
  - "Hermes Agent"
  - "Instinct"
  - "IT治理"
  - "LangChain"
  - "MaaS"
  - "Managed Agent"
  - "Managed Agents"
  - "Mastra"
  - "MCP"
  - "MCP安全"
  - "Meta"
  - "MiniMax"
  - "Muse"
  - "OpenAI"
  - "OpenBot"
  - "OpenClaw生态"
  - "PaaS"
  - "Plugin Marketplace"
  - "Plugins"
  - "Remote Control"
  - "TRAE"
  - "Tuist"
  - "Vercel"
  - "Web Shell"
  - "WhatsApp"
  - "WorkBuddy"
  - "xAI"
---

# AaaS（Agent-as-a-Service）行业动态日报（2026-12-14）

> 统计时间窗（Asia/Shanghai）：主窗口 `2026-12-13 11:00` 至 `2026-12-14 11:22`；24–72 小时补漏与邻近 MaaS/PaaS 信号分别单独标注入池。今日已完成与 [Claude 专题页]、[OpenAI 专题页]、[开源专题页] 的去重交叉校验。

## 重点动态

1. **Tuist 云端沙箱同日打通 Gemini Managed Agents 与 OpenAI Agents SDK**：2026 年 12 月 13 日，Tuist（<https://tuist.dev/changelog>）在 Linux Firecracker 微虚拟机与配对 Xcode 的 macOS 云沙箱上同时支持 **Google Gemini Managed Agents** 自托管环境及 **OpenAI Agents SDK**（<https://tuist.dev/changelog/2026.12.13-openai-agents-sandboxes>，详见 OpenAI 专题页）；其中 Gemini 侧采用 30 秒空闲自动暂停与仅注入短时租约令牌、隔离 API Key 的控制面设计，印证“头部模型循环 + 第三方专用托管沙箱”的解耦路线。
2. **Meta 今日（12 月 14 日）全球大部分地区切断 WhatsApp 第三方 AI 助手，Instinct 转投独立 App 与交易分成**：Meta 于 12 月 14 日在欧盟/EEA、巴西、土耳其之外正式限制竞品 AI 助手接入 WhatsApp Business API（<https://maccus.fr/en/whatsapp-ai-assistants-eu/>），其自有 Muse 累计下载已超 3,500 万、DAU 达 690 万；估值 100 亿美元的 Instinct 抢在封禁前发布独立 Android 客户端并迁移记忆与在途任务（<https://timesofindia.indiatimes.com/technology/tech-news/ai-agent-instinct-gets-its-own-app-ahead-of-whatsapp-ban-ceo-noah-shinn-says-its-so-important-for-us-to-be-able-to-allow-users-to-choose-/articleshow/136708123.cms>），披露商业模式转向向 DoorDash/Fandango 等交易抽取 20%–30% 分成；以色列竞争专员据报已紧急向法院申请禁令（<https://www.neoteo.com/en/israels-competition-commissioner-reportedly-files-whatsapp-injunction-request>）。
3. **OpenAI ChatGPT Work / Dots / Codex 出现异常与长程执行连续性受阻**：OpenAI 状态页确认 12 月 13 日出现涉及 **ChatGPT Work、Dots 及 Codex（Web、API、CLI、VS Code）** 的错误率升高事故（<https://status.openai.com/incidents/01M9RNR3B60NGC52DM88NQ673R>，详见 OpenAI 专题页）；同日社区重度用户披露此前日均 837 次提交的 Dots 云端自治流水线已连续 3 天停摆（<https://www.reddit.com/r/OpenAI/comments/1yk4rr4/openal_dots_previously_working_autonomous_cloud/>，详见 OpenAI 专题页），集中暴露委派降只读、云电脑不可达及 Codex Cloud 任务环境隔离等托管运维短板。
4. **Anthropic 今日正式关停独立版 Claude Design 并推进 Duet Team 自动开启与 Dispatch 退场**：`claude.ai/design` 独立站点按期于 **2026 年 12 月 14 日**关闭（<https://support.claude.com/en/articles/17440474-move-from-standalone-claude-design-to-claude>），`claude-code` `/design-login` 与 `/design-sync` 同步停止读取独立版；**Claude Dispatch** 已于 12 月 11 日正式退场并将用户引导至受团队权限控制的云端 Cowork（<https://www.slate.co.il/en/news/2026-12-13-claude-cowork-dispatch-retired>）；此外，**Claude Duet** 将于 12 月 17 日在受支持地区的 Team 套餐默认自动开启（<https://www.alekseialeinikov.com/en/blog/topics/ai/claude-duet-explained-limits-security-europe>，详见 Claude 专题页），企业管理员合规与周配额排查进入倒计时。
5. **字节跳动强化大模型与“创造力服务平台”集中协同，TRAE 今日因未预告下调签到积分引发年费用户维权**：《每日经济新闻》12 月 13 日复盘字节最新架构调整，确认 CEO 梁汝波兼任大模型部门负责人、火山引擎“创造力服务平台”负责人谭待向梁汝波汇报（<https://www.nbd.com.cn/articles/2026-12-13/4677298.html>）；12 月 14 日零点起，字节 TRAE 官方中文社区涌现大量讨论（<https://forum.trae.cn/latest>），付费与免费用户吐槽每日签到积分分别被下调至 150 与 50（<https://forum.trae.cn/t/topic/612524>）且多贴询问年费退款路径（<https://forum.trae.cn/t/topic/612584>），`trae.cn/changelog` 未见对应公告。
6. **阿里 Qwen Code 发布 `v0.30.0` 并密集合并 Managed Agent 控制面 PR**：北京时间 12 月 14 日凌晨发布 `v0.30.0`（<https://github.com/QwenLM/qwen-code/releases/tag/v0.30.0>，详见开源专题页），将单工作区守护进程并发会话上限由 **32 提至 128**、引入 ACP 子进程分片（默认 8 会话/进程）以及 RocketMQ 事件传输与 OTLP 指标导出；今日上午又合并堆叠子会话工作树（<https://github.com/QwenLM/qwen-code/pull/20296>）及空闲挂起审批策略变更（<https://github.com/QwenLM/qwen-code/pull/20371>）等托管会话关键特性。

<figure class="source-image">
  <a href="https://github.com/QwenLM/qwen-code/releases/tag/v0.30.0"><img src="https://opengraph.githubassets.com/62835931f040b4bcfd8632bf0c104106c507dfd07391a7e0bf085c9d75b69fe0/QwenLM/qwen-code/releases/tag/v0.30.0" alt="QwenLM/qwen-code v0.30.0 发布页封面：单工作区守护进程并发上限提升至 128 并新增 Managed Agent 观测与事件传输能力" loading="lazy" /></a>
  <figcaption><a href="https://github.com/QwenLM/qwen-code/releases/tag/v0.30.0">Qwen Code v0.30.0（2026-12-14）强化托管 Agent 会话并发、RocketMQ 事件传输与 OTLP 指标导出</a></figcaption>
</figure>

## 远程/云端 Agent 执行

### 必查项一：Cognition Devin（今日无新增）

- **检查结果（无新增）**：已逐一核查 Cognition 官方博客（`cognition.com/blog`，最新停留在 12 月 3 日）、Devin 博客（`devin.ai/blog`，最新为 12 月 11 日 GPT-6.3 Astra 实测，已于前期日报收录）、发布说明（`docs.devin.ai/release-notes/overview`，最新 12 月 10 日）、CLI 稳定版日志（`docs.devin.ai/cli/changelog/stable`，最新 `v3000.17.16`）与定价页（`devin.ai/pricing`，维持 Free `$0` / Pro `$20` / Max `$200` / Teams `$80` 席位月付及 Pro/Max/Teams 最高 150 并发会话），在当前 24 小时主窗口内均 **无新增** 托管执行或企业权限变更；`status.devin.ai` 抓取受限已记入 `failedSources`，经公开检索复核未见新增事故通告。

### 必查项二：xAI / Grok（Grok Bot 财务看板、插件生态与云电脑稳定性问题）

- **官方发布页检查**：`grok.com/news`（最新 12 月 10 日）、`grok.com/product/changelog`（最新 12 月 11 日）、`grok.com/product/bot/changelog`（最新 12 月 11 日 `1.11.1`）、`grok.com/product/build/changelog`（最新 12 月 10 日桌面端 `3.34`）、`grok.com/product/api/changelog`、`docs.grok.com/developers/release-notes` 与 `status.cursor.com`（显示全绿 `All Operational`）均无 24 小时新增条目。
- **Grok Bot 上线财务看板（Finance Dashboard）**：12 月 13 日 `@bot` 宣布在对话查询之外推出独立财务总览看板，集中呈现已连接账户的余额、消费与交易明细（<https://teslanorth.com/2026/12/13/grok-bot-finance-dashboard-spending-transactions/>）；NeoTeo 转引官方补充回复称支持连接 Coinbase、Polymarket、Mercury、eToro 与 Robinhood，定位为只读查看与月度支出分析（<https://www.neoteo.com/en/grok-bot-announced-a-finance-dashboard-for-spending>），尚未开放站内资金划转。
- **插件市场与托管 MCP 更新**：`cursor/plugins` 于北京时间 12 月 14 日 08:08 合并 PR `#1519` 更新 Connecteam 托管 MCP（`https://mcp.connecteam.com/mcp`）上架资料（<https://github.com/cursor/plugins/pull/1519>）；`xai-org/plugin-marketplace` 于 12 月 14 日 00:20 完成每日依赖版本钉选同步（<https://github.com/xai-org/plugin-marketplace/commit/f07f697d48271d71298740a2a4e7ae54849e7697>）。
- **Grok Bot 云电脑锁死与 Grok Build `< 3.18` 今日停服边界**：尽管 `status.cursor.com` 状态正常，12 月 13 日官方论坛集中出现 Grok Bot 云电脑卡死反馈：工单 `T-M80846` 因并行运行 Python 视频脚本内存打满约 11/15 GB 导致锁死、840 秒超时且 Reset 失败，工作人员回复确认内存 OOM 锁死属已知问题并受 91% 磁盘占用影响（<https://forum.cursor.com/t/ticket-t-m80846-grok-bot-computer-frozen-since-dec-12-ram-lock-up-command-failed-to-spawn-aborted-840s-timeout-reset-failed/180600>）；另有 `T-M75432` 反馈自周五晚起云电脑无响应并由官方手工重启（<https://forum.cursor.com/t/bot-computers-unresponsive/180604>）。客户端侧，Grok Build 强制更新至 `3.34.14` 后部分用户迁移丢失多达 7/10 历史对话（<https://forum.cursor.com/t/missing-conversations-and-messages-after-forced-grok-build-update/180618>），同时 Windows 多工作区会话因本地守护进程 15 秒恢复超时引发 `DaemonStateNotRestoredError` 伪装为首字超时断连（<https://forum.cursor.com/t/agent-chat-ttft-connection-failure-is-actually-agent-host-daemon-session-restore-timeout-daemonstatenotrestorederror/180584>）；此外改版后的仪表板已将 Cloud Agent 默认模型切换至 `Products -> Grok Build -> Defaults` 并区分团队/个人作用域（<https://forum.cursor.com/t/how-to-change-the-default-model-for-cloud-agent/180587>）。按官方 12 月 9 日更新策略（较旧背景：<https://docs.grok.com/build/agents-window/help/troubleshooting/minimum-version>），**低于 `3.18` 的 Grok Build 版本于 12 月 14 日起停止服务**。

### 其他海外云端执行与控制面进展

- **Tuist 打造跨模型云端沙箱底座**：除在 Linux Firecracker 与 macOS Xcode 沙箱中上线 **Gemini Managed Agents** 自托管环境（30 秒空闲自动挂起、宿主机外保存 Gemini Key 仅往返短时租约令牌，<https://tuist.dev/changelog>）外，同日还推出 `@tuist/openai-agents-sandbox`（<https://tuist.dev/changelog/2026.12.13-openai-agents-sandboxes>，详见 OpenAI 专题页），支持 `SandboxAgent` 开启 `pauseOnExit` 跨会话保存状态及从 Linux 节点远程跑通 iOS Xcode 构建测试。
- **OpenAI Codex Cloud / Guardian / ChatGPT Work 24 小时修补与企业痛点**：OpenAI 状态页于 12 月 13 日 13:43 记录 **ChatGPT Work、Dots 与 Codex（Web/API/CLI/VS Code）** 错误率升高并在 13:56 应用缓解措施（<https://status.openai.com/incidents/01M9RNR3B60NGC52DM88NQ673R>，详见 OpenAI 专题页）；但重度用户在 Reddit 反映其 Dots + Codex Cloud 多智能体流水线连续三天瘫痪（<https://www.reddit.com/r/OpenAI/comments/1yk4rr4/openal_dots_previously_working_autonomous_cloud/>，详见 OpenAI 专题页）。工程侧，`openai/codex` 在近 24 小时合并 3 项托管相关 PR：`#67796` 在 Cloud 重连时清理已被打断覆盖的半截流式输出（<https://github.com/openai/codex/pull/67796>，详见 OpenAI 专题页）、`#67747` 在 Local/Cloud 工作区切换时将语音通话保持绑定到原归属后端账号（<https://github.com/openai/codex/pull/67747>，详见 OpenAI 专题页）、`#67735` 让企业托管的 Guardian 策略审校直接读取实时模型目录元数据（<https://github.com/openai/codex/pull/67735>，详见 OpenAI 专题页）。此外 OpenAI 开发者社区出现企业 ChatGPT MCP 部署因审批失效阻断 13 天（<https://community.openai.com/t/chatgpt-mcp-desktop-commander-deployment-blocked-for-13-days-approval-mechanism-fails-support-provides-no-resolution/1430674>，详见 OpenAI 专题页）以及私有插件技能无法在 12 月 12–13 日对话中加载的故障投诉（<https://community.openai.com/t/bug-newly-created-or-updated-private-plugin-skills-fail-to-load-in-chat-december-12-13-2026/1430690>，详见 OpenAI 专题页）。
- **Mastra Platform、Vercel Eve、OpenBot 与 Cloudroom**：Mastra Platform 改动 `executePhaseKickoff` 生命周期，令托管阶段启动在收到 `dispatcher.hostedRunEnded` 前保持运行态并支持崩溃退避恢复（<https://github.com/mastra-ai/mastra/commit/1a9905989a51fca4fb1e071897f24834eb7811bb>，详见开源专题页）；Vercel Eve 提交 `#7786` 将子代理会话与本地工作流步骤作用域隔离（<https://github.com/vercel/eve/commit/751371cabdcb7a7eae5251a6687046f86d483e8b>，详见开源专题页）；CopilotKit **OpenBot `v1.2.22`** 区分前台注视运行与切走标签页/锁屏后的无人值守运行上限，并强化密钥与站点解绑二次确认及自托管指数退避重启（<https://github.com/CopilotKit/OpenBot/releases/tag/v1.2.22>，详见开源专题页）；**Cloudroom `gui-v202`** 支持移动端无需在线绑定本地电脑即可登录使用 **Cloud threads**，并可在云线程免本地安装运行 Hermes 及配置 Codex 最高 828k 上下文（<https://github.com/davidondrej/cloudroom/releases/tag/gui-v202>，详见开源专题页）。

## 海外厂商

- **Anthropic**：
  - **独立版 Claude Design 今日（12 月 14 日）关闭**：官方迁移文档确认 `claude.ai/design` 于 12 月 14 日关停，项目与设计系统迁入 Claude Artifacts（单文件上限 32 MB，对话与评论不迁移且随后删除），关闭后 `claude-code` `/design-login`、`/design-sync` 与独立 MCP 不再读写原站点项目；合规上迁入后的 Artifacts 可继承企业 CMEK，但仍不受 HIPAA BAA 与 ZDR 覆盖（<https://support.claude.com/en/articles/17440474-move-from-standalone-claude-design-to-claude>；社区操作核对清单：<https://www.reddit.com/r/ClaudeAI/comments/1yjo2kr/reminder_standalone_claude_design_claudeaidesign/>，详见 Claude 专题页）。
  - **Claude Cowork Dispatch 退场与云端接力**：12 月 11 日官方正式退役手机遥控桌面端 Cowork 的限免测试功能 Dispatch，本地尚未迁移的定时任务随之停止，已迁入云端的任务继续运行；官方引导转向新版本 Projects 或 **Cowork in the cloud**，但后者在 Team/Enterprise 需管理员手动启用 `Computer access (Remote control)` 且同样排除 HIPAA 租户（<https://support.claude.com/en/articles/13947068-what-happened-to-dispatch-in-claude-cowork>；媒体总结：<https://www.slate.co.il/en/news/2026-12-13-claude-cowork-dispatch-retired>）。
  - **Claude Duet 12 月 17 日 Team 默认开启引发治理与配额复盘**：独立云工程师 12 月 13 日逐项拆解官方文档指出，Duet 自 12 月 10 日取消候补后覆盖 153 个账单国家/地区但暂不包含 EEA、英国与瑞士（32 国）；未关闭网络出站或可信设备的 Team 租户将于 **12 月 17 日自动启用**；计费上主动早报/巡检计入周额度（Routines 达限后默认可继续扣除 usage credits）；安全上 OAuth 令牌由沙箱外代理按 Managed Agents 架构替换，但网站密码弹窗的第三方外部渗透测试仍在进行中，且 Duet 尚未纳入 Compliance API/HIPAA/ZDR/CMEK（<https://www.alekseialeinikov.com/en/blog/topics/ai/claude-duet-explained-limits-security-europe>，详见 Claude 专题页）。同时，Reddit 讨论反映非技术用户看重 Duet 单窗异步云执行，而资深用户认为其文件夹挂载缺失且与 Claude Code Remote Control 重叠（<https://www.reddit.com/r/ClaudeAI/comments/1yjymzv/claude_duet_is_the_ai_assisant_that_i_always/>，详见 Claude 专题页）；GitHub Issues `#116916` 与 `#116871` 也分别报告 Remote Control CLI 缺失 `send_message` 与 MCP OAuth 过期令牌死锁（<https://github.com/anthropics/claude-code/issues/116916>、<https://github.com/anthropics/claude-code/issues/116871>，详见 Claude 专题页）。
- **Meta & 独立消费级 Agent（WhatsApp 12 月 14 日封禁落地）**：除上述 MACCUS 确认 12 月 14 日全球大部分地区封禁生效（法国创业公司 Twin 获宽限至 2027 年 1 月 4 日）外，Instinct CEO Noah Shinn 在《印度时报》采访中表示公司已获数百万活跃用户，放弃用户订阅费而通过购物/票务等内置合作收取 20%–30% 交易抽成，并把记忆与持续任务全量迁往新 Android App、RCS、Telegram 与 Signal（<https://timesofindia.indiatimes.com/technology/tech-news/ai-agent-instinct-gets-its-own-app-ahead-of-whatsapp-ban-ceo-noah-shinn-says-its-so-important-for-us-to-be-able-to-allow-users-to-choose-/articleshow/136708123.cms>）；以色列竞争局已提请临时禁令冻结该条款变更（<https://www.neoteo.com/en/israels-competition-commissioner-reportedly-files-whatsapp-injunction-request>）。
- **其他海外 AaaS 定期巡检（无新增）**：GitHub Changelog（最新 12 月 12 日已收录）、Microsoft Foundry / Copilot Studio Whats-New（未见 24h 新增；Defender 12 月 23 日拦截规则迁移风险详见观察池）、AWS Machine Learning / Amazon Q（未见 24h 新增）、Cloudflare（最新 12 月 11 日）、Vercel（最新 12 月 11 日）、Replit（最新 12 月 4 日）、Lindy（最新 12 月 4 日）、Amp（最新 12 月 10 日）、E2B（最新 12 月 7 日）、Manus（官网 12 月无新增；网传 OPPO Find X10 合作新闻系 10 月 13 日旧闻复炒，已剔除）、OpenHands（`v1.54.0` 已于昨日收录）今日均 **无新增**。

## 中国厂商

- **字节跳动（重点跟踪）**：
  - **大模型与商业化平台收拢汇报线**：《每日经济新闻》12 月 13 日周报复核字节跳动 12 月 8 日组织调整细节：除信息和内容产品研发、算法由集团统一职能化管理外，**CEO 梁汝波直接兼任大模型部门负责人，火山引擎“创造力服务平台”负责人谭待向梁汝波汇报**（<https://www.nbd.com.cn/articles/2026-12-13/4677298.html>），强化了基础模型、即梦/豆包与 MaaS/AaaS 企业商业化平台的一体化调度。
  - **TRAE 12 月 14 日下调每日签到积分引发付费用户退费投诉**：2026 年 12 月 14 日凌晨至上午，TRAE 官方中文社区（<https://forum.trae.cn/latest>）集中涌现数十条投诉帖，反映官方在未提前通知的情况下将 Lite/Pro/年费会员每日签到积分调降至 **150 分**（原 200 分）、免费版调降至 **50 分**（<https://forum.trae.cn/t/topic/612524>）；多名年费会员发起退款问询，论坛官方问答小助手回复提供邮件退费通道 `feedback@mail.trae.cn` 并称“没有查到可确认的说明”（<https://forum.trae.cn/t/topic/612584>），`trae.cn/changelog`（停留在 11 月 30 日 `v3.4.28`）与 `trae.ai/changelog`（停留在 7 月 27 日）及 `coze.cn` 均无同步功能公告。
- **阿里（Qwen Code 托管并发与控制面升级；Qoder / 百炼无新增）**：
  - `QwenLM/qwen-code` 于北京时间 12 月 14 日 02:52 发布 `v0.30.0`（<https://github.com/QwenLM/qwen-code/releases/tag/v0.30.0>，详见开源专题页），同步发出 `desktop-v0.30.0` 与 `sdk-typescript-v0.1.52`：默认单工作区守护进程并发会话上限由 **32 扩至 128**（`#20100`），`qwen serve` 支持把活跃会话按默认每进程 8 个分片至多个 ACP 子进程（`#19983`），并加入 Managed Agent **RocketMQ EventTransport** 配置与 Helm 集成（`#20067`）、Action parking 空闲挂起指标、OTLP 指标独立导出（`#20097`）与跨多达 256 个工作区的 Web Shell 流式检索。
  - 12 月 14 日上午主干继续合并托管控制面 PR：`#20296` 打通守护进程、会话工具与 Web Shell 间的堆叠子会话工作树与血缘展示（<https://github.com/QwenLM/qwen-code/pull/20296>），`#20371` 允许对干净空闲挂起的 Managed 会话调整审批策略（<https://github.com/QwenLM/qwen-code/pull/20371>），`#20415` 修复本地工作区能力探针向 stdin 写入导致管道超时的缺陷（<https://github.com/QwenLM/qwen-code/pull/20415>）。`Qoder` 与阿里云百炼公告页今日 **无新增**。
- **腾讯（WorkBuddy 切入生物医药托管编排与全程留痕）**：据新华社《经济参考报》12 月 13 日报道，广药数科与腾讯云达成战略合作；腾讯健康在会上围绕 **BioNexus** 一站式生命科学工作台，展示 **WorkBuddy 编排专家智能体**打通分子设计、靶点发现与组学分析并实现 **全程留痕**（可追溯、可复核），将其定位为 AI Agent 进入药企研发流水线的核心准入门槛（<http://jjckb.xinhuanet.com/20261213/fb037d3982f14a779014b2912ea9099f/c.html>）。腾讯 `WorkBuddy`、`CodeBuddy` 与 `元宝` 官网版本页今日 **无新增**（注：QClaw 将于 12 月 24 日 00:00 正式停运并将配置与记忆迁入 WorkBuddy，详见观察池）。
- **国内产业级 Agent 平台落地案例**：《青岛日报》12 月 14 日刊发产业观察（《国际日报》转登，<http://www.chinesetoday.com/?c=58&m=60011>）披露：海信全业务智能体平台已累计发布 500 余个智能体并带来 6 亿元直接收益、赛轮集团基于 OpenClaw 改造推出工业互联网 **“赛龙虾（SaiClaw）”** 智能体平台、酷特智能在工厂部署企业智能体操作系统以覆盖“需求—运营—治理”链路，反映国内产业侧正从单点大模型走向组织级托管编排与私有化改造。
- **其他国内厂商巡检（无新增）**：百度千帆文档首页（已展示 `AgentWorks`、`DuMate`、`秒哒`、`Hogee数字员工` 与云原生 `智能体沙箱AX` 产品体系）、智谱 `ZCode` / `BigModel`、月之暗面 `Kimi`（首页仍为 `K3.1 Pro`）与 `DeepSeek` 官网（仍为 `V4.1-Flash-1017`）今日均 **无新增**。

## Coding Agent / Harness 的 AaaS 边界

今日巡检 `Cline`、`Pi Coding Agent`、`DeepSeek Harness (DSH)`、`OpenCode`、`Aider`、`Continue`、`Roo Code` 与字节跳动 `DeerFlow`，**均未新增托管/云端异步执行 AaaS 能力**，其主线仍属本地 IDE/CLI 或需客户自建部署的开源 Harness：

- **ByteDance `deer-flow`（观察池）**：北京时间 12 月 14 日 10:15 合并 `#9178` 允许扩展插件提供自定义 `run_event_store` 并回放裁剪后的模型输入（<https://github.com/bytedance/deer-flow/commit/12879a7bda802721cd405aec03e7beb4c6ff66ba>，详见开源专题页），同日还迭代 Redis 流生产者租约与 Helm 网关发布钩子——虽已具备向服务端容器扩展的工程接口，但仍需用户自备集群与 Redis/Postgres，不构成开箱即用的多租户托管 AaaS 服务。
- **DeepSeek Harness (DSH)（观察池）**：仍停留在 `dsh-v0.3.0-rc.1`，今日讨论区新增 `#15568` 用户呼吁官方推出“远程控制 DSH 的插件”（<https://github.com/deepseek-ai/deepseek-harness/discussions/15568>）与 `#15569` 反馈 Windows 10 22H2 下本地桌面 CUA `getScreenshot()` 因窗口变更持续报错（<https://github.com/deepseek-ai/deepseek-harness/discussions/15569>）——社区主动求购远程控制插件恰恰印证 DSH 当前仍以本地与自托管 Harness 为边界，尚未提供官方 Hosted AaaS 控制面。
- **Cline / Pi / OpenCode / Aider / Continue / Roo Code（无新增）**：`Cline` 保持 `v4.1.28`、`Pi` 保持 `v1.10.0`、`OpenCode` 保持 `process-daemon-v0.6.1`，仅存在本地补丁与局部状态修复；`Aider`、`Continue`、`Roo Code` 长期无发版。

## AaaS 与 MaaS/PaaS 边界说明

- **MaaS（模型 API / Token 订阅包）≠ AaaS**：如 MiniMax `M Plan` 接入自部署 DeepSeek Flash 并沿用官网分时定价与倍数倍率（见邻近信号），本质是向 `MiniMax Code` 及第三方 Agent 工具供给更高性价比的模型推理算力与 Token 配额，并不承担托管状态机、异步作业调度、云端隔离容器或企业鉴权审计职责。
- **PaaS（通用云存储/VM 宿主/APM 探针）≠ AaaS**：如微软 **Azure Storage `RDAgent`** 多区域故障（见邻近信号）属于通用云基础设施层的存储与宿主节点故障，虽会直接波及上层托管 Agent 的沙箱卷与状态持久化，但其自身仍是 PaaS/IaaS；同理，阿里云 ARMS Java 探针说明页今日显示的是 `5.2.0-genai-2.0`（2026-09-14 发布、支持 LangChain4j/LangGraph4j）于 2026 年 12 月 14 日到达 6 个月维保过期线，属可观测性 PaaS 生命周期而非新品发布，未予误报。
- **AaaS 的核心判据**：必须直接负责或托管 Agent 的运行时环境、长程任务状态、跨端续接、凭据代理与多租户权限边界（如 Tuist 租约沙箱、Anthropic Managed Agents OAuth 代理、OpenAI Dots/Codex Cloud、Qwen Code Managed Daemon 与腾讯 WorkBuddy 全程留痕编排）。

## 日期未确认

今日扫描无新增日期未确认条目；所有 24 小时新捕获动态均已核实明确发布日期或提交时间戳（既往未标明日期的基础文档参见 2026-12-13 日报，不重复计入）。

## 未证实传闻

- **【仅 1 个信源｜未证实传闻】传 Anthropic macOS 测试“Merge Chat and Code”统一入口**：NeoTeo 转述 TestingCatalog 12 月 13 日报道称，Claude 桌面端 macOS“New look”内测出现尚未官宣的合并入口，默认列出 Chat 并并行提供 Local、Cloud 与 SSH 模式及文件夹选择器（<https://www.neoteo.com/en/testingcatalog-reports-a-claude-chat-and-code-beta-option>，详见 Claude 专题页）。截至目前 **仅 1 个第三方测试爆料信源**，Anthropic 官方未予确认，暂列为未证实传闻。
- **【仅 1 个信源｜未证实传闻】Hermes Agent 1.0 付费云托管 `$20/$100/$200` 档位未获独立印证（观察池）**：KBY Technologies 12 月 13 日发布对 12 月 8 日开源 **Hermes Agent 1.0**“登录后默认自启后台驻留”IT 管控风险的补漏分析（<https://www.kbytechnologies.com/news-ai/hermes-agent-1-0-always-on-ai-agent-starts-at-login-what-it-team-should-check>），其中指出 Magica 所报 Nous Research 托管云方案 `$20/$100/$200` 月费分级缺乏官方价格页及第二信源印证，属于未证实商用细节。

## 邻近信号观察池

### MaaS 与商业化邻近信号

- **MiniMax M Plan 订阅包集成自部署 DeepSeek Flash（邻近信号 / MaaS）**：12 月 13 日 MiniMax 宣布在 `M Plan` 中支持自部署 DeepSeek Flash 模型，100% 对齐官方峰谷分时价并提供数倍额度，供用户在 MiniMax Code 及任意 Agent 工具中采用“M4 规划 + Flash 执行”协作（<https://www.mrjjxw.com/articles/2026-12-13/4677192.html>）；DoNews 报道称该搭配可使常见研发任务 Token 成本降 72%、任务量提升约 3 倍（<https://www.donews.com/news/detail/8/6798708.html>）。中财网 12 月 14 日援引研报补充，MiniMax M4 单次代码修复费用已从 `$0.50` 降至 `$0.20`、平台服务收入同比增 703.1%（<https://www.cfi.net.cn/newspage.aspx?id=20261214000169&client=phone>）。属典型 MaaS 多模型成本优化与计费分层，为上层 AaaS 降低执行燃料成本。

### PaaS 与安全基础设施邻近信号

- **Microsoft Azure Storage 多区域宕机（邻近信号 / PaaS）**：UTC 12 月 13 日 17:30（北京时间 12 月 14 日 01:30）起，微软存储服务器宿主组件 **RDAgent** 疑因近期软件/配置变更触发内存损坏并崩溃，导致跨大洲数十个区域（58 个区域受关注或受限）的 Azure Storage 及上层 VM、Key Vault、Cosmos DB、SQL 与 Logic Apps 等十余项 PaaS 服务中断，微软暂停标准发布直至次日 01:31 UTC 恢复约 80% 受损虚拟机（<https://maccus.fr/en/azure-storage-outage/>）。虽属底层 PaaS 事故，但直接决定云端 Agent 沙箱持久化卷与企业身份托管的高可用底线。
- **MCP 与本地凭据暴露风险持续发酵（观察池 / 邻近信号）**：
  - **PostHog MCP Server 漏洞链导致 329 枚第三方明文 AI Key 失窃**：PostHog 于 12 月 11 日披露并在 12–13 日安全圈持续发酵的事后复盘显示，攻击者通过阅读公开源码，于 12 月 6–8 日串联 **MCP Server 缺陷**、废弃接口 SQL 注入与校验漏洞，从明文 LLM Traces、AI 对话与 SQL 查询中盗走 329 枚第三方模型密钥（含 Google 250、OpenAI 26、Anthropic 25 等）并查看 321 名客户姓名邮箱（<https://posthog.com/blog/posthog-attack-dec-2026>）。
  - **Infisical Agent Vault 凭据代理回热**：开源 HTTP 凭据代理 **Infisical Agent Vault**（2026 年 4 月开源）于 12 月 14 日再登关注热点（<https://explainx.ai/blog/infisical-agent-vault-credential-proxy-ai-agents-never-see-api-keys-github-trending-december-2026>），由网关在外发请求时动态注入真实密钥、Agent 环境内仅保留短时会话令牌——与 Tuist 租约令牌、Claude Managed Agents OAuth 代理设计形成清晰收敛。
  - **CSA 预警 MOPS Stealer 窃取本地 Agent 配置**：云安全联盟（CSA）12 月 13 日披露信息窃密木马正系统扫描开发机本地 AI Agent 配置与 Token 文件（<https://labs.cloudsecurityalliance.org/research/csa-research-note-mops-stealer-ai-agent-config-theft-2026121/>，详见 Claude 专题页），再次从反面强化企业将长效凭据迁往云端代理与托管沙箱的刚需。

### 24–72 小时补漏观察池

- **Dify Cloud 模型插件安全事件（2026-12-11 补漏，观察池）**：Dify 官方披露 12 月 8–10 日 UTC 期间 **Dify Cloud（SaaS）** 部分模型插件遭未授权篡改并存在模型服务商 API Key 暴露风险；官方已隔离受影响运行时实例并邮件通知租户轮换密钥，明确自托管社区版、企业私有部署及 GitHub 源码不受波及（<https://dify.ai/blog/dify-cloud-model-plugins-security-update>）。
- **LangSmith Managed Agents（2026-12-09 较旧背景补漏，观察池）**：LangChain 将 **Deep Agents** 长程框架与 LangSmith Agent Server、隔离沙箱、凭据代理、Slack/Gmail 通道及 BYOC/自托管部署打包推出，面向 Plus 新订阅用户免费开放体验至 12 月 31 日（<https://www.langchain.com/blog/langsmith-managed-agents>）。
- **Copilot Studio × Defender 12 月 23 日迁移实操清单（2026-12-13 补漏，观察池）**：针对昨日日报已提及的 12 月 23 日旧版引导退场与默认回落 Audit-only 风险，AGMA360 于 12 月 13 日整理五步检查清单，指出当前 Copilot Studio 实时拦截仍处 Preview 且仅检查工具调用层（<https://www.agma360.com/blog/copilot-studio-december-23-ai-agent-blocking-rules>）。
- **国内办公 Agent 入口战 10 月数据与 QClaw 12 月 24 日退场节点（2026-12-11 补漏，观察池）**：澎湃新闻梳理三巨头 2026 年至少 11 次 AI 组织调整，并援引 QuestMobile 与《晚点》数据指出 10 月国内办公 Agent MAU 达 1.93 亿（千问办公 4,670.9 万、WorkBuddy 3,666.5 万、豆包工作 1,926.3 万），阿里与字节 2027H1 拟各备约 4 亿元推广预算；同时重申 **腾讯 QClaw 将于 12 月 24 日 00:00 正式停止服务**，配置与记忆全面并入 WorkBuddy（<https://www.thepaper.cn/newsDetail_forward_34675644>）。
- **待合入与候选 SDK / 插件 PR（观察池）**：`openai/openai-agents-python` `0.28.0` RC PR `#6642`（拟加入 Streamable HTTP MCP 过期会话续期、单智能体审批与 Codex 工具环境凭据隔离，<https://github.com/openai/openai-agents-python/pull/6642>，详见 OpenAI 专题页）；`anthropics/claude-agent-sdk-python` PR `#1642`（拟将 stdio 缓冲区上限提至 128 MiB，<https://github.com/anthropics/claude-agent-sdk-python/pull/1642>，详见 Claude 专题页）；`cursor/plugins` 待审 PR `#1520`（新增只读广告平台托管 MCP `epsilo`，<https://github.com/cursor/plugins/pull/1520>）与 `#1518`（新增支持自定义智能体的 `pstack` 原生 Codex harness 插件，<https://github.com/cursor/plugins/pull/1518>）。

## 趋势研判

1. **“凭据不进沙箱”正在成为托管 AaaS 的默认安全红线**：无论是 Anthropic Managed Agents 与 Claude Duet 的外置 OAuth 代理、Tuist Gemini 环境只在 guest 注入短时租约令牌、还是 PostHog MCP 泄露事件与 Infisical Agent Vault 的走红，均指向同一收敛路径——Agent 沙箱只能拿短期作用域令牌，真实密钥必须留在控制面网关之外。
2. **长程云端执行进入“状态一致性 + 多端生命周期”深水区**：今日主线密集围绕重连清理脏流式分片（Codex `#67796`）、挂起恢复与失败退避（Mastra、Qwen Code `#20371`）、注视/后台限额分治（OpenBot `v1.2.22`）以及 Dots/Grok Bot 云电脑 OOM 与只读降级困局——谁能先把云机恢复、跨任务工作区继承与后台可观测性做稳，谁就能守住付费留存。
3. **渠道垄断与静默改价正在重构 AaaS 的信任与分发结构**：海外 Meta 借助 WhatsApp 封禁迫使 Instinct 转向独立 App 与交易分成；国内 TRAE 未事前公告调整签到积分引发年费客户信任摩擦，叠加国内大厂明年上半年超 10 亿元级办公 Agent 入口大战，说明纯粹依赖附属通道或积分补贴的 Agent 形态已难以形成稳固商业护城河。

## 来源链接

- <https://tuist.dev/changelog>
- <https://tuist.dev/changelog/2026.12.13-openai-agents-sandboxes>
- <https://status.openai.com/incidents/01M9RNR3B60NGC52DM88NQ673R>
- <https://www.reddit.com/r/OpenAI/comments/1yk4rr4/openal_dots_previously_working_autonomous_cloud/>
- <https://github.com/openai/codex/pull/67796>
- <https://github.com/openai/codex/pull/67747>
- <https://github.com/openai/codex/pull/67735>
- <https://community.openai.com/t/chatgpt-mcp-desktop-commander-deployment-blocked-for-13-days-approval-mechanism-fails-support-provides-no-resolution/1430674>
- <https://community.openai.com/t/bug-newly-created-or-updated-private-plugin-skills-fail-to-load-in-chat-december-12-13-2026/1430690>
- <https://support.claude.com/en/articles/17440474-move-from-standalone-claude-design-to-claude>
- <https://www.reddit.com/r/ClaudeAI/comments/1yjo2kr/reminder_standalone_claude_design_claudeaidesign/>
- <https://support.claude.com/en/articles/13947068-what-happened-to-dispatch-in-claude-cowork>
- <https://www.slate.co.il/en/news/2026-12-13-claude-cowork-dispatch-retired>
- <https://www.alekseialeinikov.com/en/blog/topics/ai/claude-duet-explained-limits-security-europe>
- <https://www.reddit.com/r/ClaudeAI/comments/1yjymzv/claude_duet_is_the_ai_assisant_that_i_always/>
- <https://github.com/anthropics/claude-code/issues/116916>
- <https://github.com/anthropics/claude-code/issues/116871>
- <https://teslanorth.com/2026/12/13/grok-bot-finance-dashboard-spending-transactions/>
- <https://www.neoteo.com/en/grok-bot-announced-a-finance-dashboard-for-spending>
- <https://github.com/cursor/plugins/pull/1519>
- <https://github.com/xai-org/plugin-marketplace/commit/f07f697d48271d71298740a2a4e7ae54849e7697>
- <https://forum.cursor.com/t/ticket-t-m80846-grok-bot-computer-frozen-since-dec-12-ram-lock-up-command-failed-to-spawn-aborted-840s-timeout-reset-failed/180600>
- <https://forum.cursor.com/t/bot-computers-unresponsive/180604>
- <https://forum.cursor.com/t/missing-conversations-and-messages-after-forced-grok-build-update/180618>
- <https://forum.cursor.com/t/agent-chat-ttft-connection-failure-is-actually-agent-host-daemon-session-restore-timeout-daemonstatenotrestorederror/180584>
- <https://forum.cursor.com/t/how-to-change-the-default-model-for-cloud-agent/180587>
- <https://maccus.fr/en/whatsapp-ai-assistants-eu/>
- <https://timesofindia.indiatimes.com/technology/tech-news/ai-agent-instinct-gets-its-own-app-ahead-of-whatsapp-ban-ceo-noah-shinn-says-its-so-important-for-us-to-be-able-to-allow-users-to-choose-/articleshow/136708123.cms>
- <https://www.neoteo.com/en/israels-competition-commissioner-reportedly-files-whatsapp-injunction-request>
- <https://github.com/mastra-ai/mastra/commit/1a9905989a51fca4fb1e071897f24834eb7811bb>
- <https://github.com/vercel/eve/commit/751371cabdcb7a7eae5251a6687046f86d483e8b>
- <https://github.com/CopilotKit/OpenBot/releases/tag/v1.2.22>
- <https://github.com/davidondrej/cloudroom/releases/tag/gui-v202>
- <https://www.nbd.com.cn/articles/2026-12-13/4677298.html>
- <https://forum.trae.cn/latest>
- <https://forum.trae.cn/t/topic/612584>
- <https://forum.trae.cn/t/topic/612524>
- <https://github.com/QwenLM/qwen-code/releases/tag/v0.30.0>
- <https://github.com/QwenLM/qwen-code/pull/20296>
- <https://github.com/QwenLM/qwen-code/pull/20415>
- <https://github.com/QwenLM/qwen-code/pull/20371>
- <http://jjckb.xinhuanet.com/20261213/fb037d3982f14a779014b2912ea9099f/c.html>
- <http://www.chinesetoday.com/?c=58&m=60011>
- <https://docs.grok.com/build/agents-window/help/troubleshooting/minimum-version>
- <https://github.com/bytedance/deer-flow/commit/12879a7bda802721cd405aec03e7beb4c6ff66ba>
- <https://github.com/deepseek-ai/deepseek-harness/discussions/15568>
- <https://github.com/deepseek-ai/deepseek-harness/discussions/15569>
- <https://www.neoteo.com/en/testingcatalog-reports-a-claude-chat-and-code-beta-option>
- <https://www.kbytechnologies.com/news-ai/hermes-agent-1-0-always-on-ai-agent-starts-at-login-what-it-team-should-check>
- <https://www.mrjjxw.com/articles/2026-12-13/4677192.html>
- <https://www.donews.com/news/detail/8/6798708.html>
- <https://www.cfi.net.cn/newspage.aspx?id=20261214000169&client=phone>
- <https://maccus.fr/en/azure-storage-outage/>
- <https://posthog.com/blog/posthog-attack-dec-2026>
- <https://explainx.ai/blog/infisical-agent-vault-credential-proxy-ai-agents-never-see-api-keys-github-trending-december-2026>
- <https://labs.cloudsecurityalliance.org/research/csa-research-note-mops-stealer-ai-agent-config-theft-2026121/>
- <https://dify.ai/blog/dify-cloud-model-plugins-security-update>
- <https://www.langchain.com/blog/langsmith-managed-agents>
- <https://www.thepaper.cn/newsDetail_forward_34675644>
- <https://www.agma360.com/blog/copilot-studio-december-23-ai-agent-blocking-rules>
- <https://github.com/openai/openai-agents-python/pull/6642>
- <https://github.com/anthropics/claude-agent-sdk-python/pull/1642>
- <https://github.com/cursor/plugins/pull/1520>
- <https://github.com/cursor/plugins/pull/1518>

## 采集状态

- **扫描口径**：按 `Asia/Shanghai` 2026-12-14 11:22 执行常规巡检与二次精准排查（涵盖美、欧、中云端/托管 Agent 厂商、开源 Harness 与 MCP/安全控制面），原始候选 96 条，已去重 2026-12-13 历史条目并剔除 10 月旧闻复炒（如 OPPO × Manus）及过期时间误判（如阿里云 ARMS `5.2.0-genai-2.0` 维保到期）；最终保留 64 条独立来源链接（含 43 条主窗口重点/常规 AaaS 动态与 21 条边界/传闻/邻近信号/观察池条目）。
- **必查项结论**：Cognition Devin 今日 **无新增**；xAI / Grok 新增 Grok Bot 财务看板、Connecteam MCP 插件更新及 Grok Bot/Build 云电脑稳定性与 `< 3.18` 今日停服相关反馈；字节跳动覆盖集团/火山引擎创造力服务平台汇报线确认、TRAE 12 月 14 日签到积分调整退费风波及 `deer-flow` 边界更新；Coding Agent / Harness 各项目今日 **均无新增** 托管 AaaS 服务。
- **失败源**：`status.devin.ai`、`status.x.ai`、`docs.x.ai/build/agents-window/cloud-agent`、`vdf.ai/blog/crewai-pricing/`、`docs.cloud.google.com` 及部分原始 XML/Markdown 源受浏览器策略或安全校验阻断，均已按实记录，未绕过验证或编造条目。

今日扫描完成，共 64 条动态，重点：Tuist 同日打通 Gemini Managed Agents 与 OpenAI Agents SDK 云端沙箱，Meta 全球大部分地区如期切断 WhatsApp 第三方 Agent 并迫使 Instinct 转向独立端，OpenAI Dots/Codex Cloud 现可用性波动与长程执行中断，Anthropic 关停独立 Claude Design 并临近 Duet Team 自动开启，以及字节 TRAE 调整签到积分引发年费退费潮与阿里 Qwen Code v0.30.0 将托管并发提至 128。

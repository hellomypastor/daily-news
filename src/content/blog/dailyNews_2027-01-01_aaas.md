---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2027-01-01T00:00:00+08:00"
updatedAt: "2027-01-01T11:10:00+08:00"
description: "腾讯云预告开源 Cube Sandbox 1.0，xAI 上线 Grok Bot 商家门户，补记 Cognition Devin 12-30 更新；vercel/eve、HarnessRouter 与 e2b-dev 持续演进，百度 AgentBuilder 与 Google Jules 12-31 关停。"
featuredTitle: "TencentCloud/CubeSandbox 官方开源仓库（Cube Sandbox 1.0 Preview）"
featuredUrl: "https://github.com/TencentCloud/CubeSandbox"
featuredSummary: "腾讯云开源微虚拟机沙箱平台主仓，支持 RustVMM/KVM 持久工作区、快照分支克隆、Cubestor 跨节点恢复与 E2B SDK 兼容；PR Newswire 称 Apache 2.0，GitHub API 许可文件返回 NOASSERTION。 腾讯云预告开源 Cube Sandbox 1.0，xAI 上线 Grok Bot 商家门户，补记 Cognition Devin 12-30 更新；vercel/eve、HarnessRouter 与 e2b-dev 持续演进，百度 AgentBuilder 与 Google Jules 12-31 关停。"
featuredPublishedAt: "2026-12-31"
featuredTags: ["AaaS","Tencent Cloud","Cube Sandbox","Sandbox","China"]
featuredImage: "https://opengraph.githubassets.com/19325bc53e72be209173581834e4a4757761aa713389fb5754a06bb36d7c6b45/TencentCloud/CubeSandbox"
featuredImageAlt: "TencentCloud/CubeSandbox GitHub 仓库社交预览图"
featuredImageCaption: "图片来源：GitHub（TencentCloud/CubeSandbox，2026-12-31）"
tags:
  - "观察池"
  - "日期未确认"
  - "AaaS"
  - "Agent"
  - "Alibaba"
  - "API"
  - "Benchmark"
  - "Billing"
  - "ByteDance"
  - "China"
  - "Cloud Agent"
  - "Cloudflare"
  - "Codex Cloud"
  - "Cognition"
  - "Commerce"
  - "Copilot"
  - "Cua"
  - "Cube Sandbox"
  - "Devin"
  - "Doubao"
  - "E2B"
  - "Education"
  - "Feishu"
  - "Finance"
  - "GitHub"
  - "Grok Bot"
  - "HarnessRouter"
  - "LobeHub"
  - "Managed Agent"
  - "MCP"
  - "Modal"
  - "OpenAI"
  - "OpenSandbox"
  - "OpenSource"
  - "Perplexity"
  - "Pricing"
  - "Qoder"
  - "Qwen"
  - "Release"
  - "Reliability"
  - "Report"
  - "Sandbox"
  - "Security"
  - "SPACE"
  - "Teams"
  - "Tencent"
  - "Tencent Cloud"
  - "Testing"
  - "Vercel"
  - "Volcengine"
  - "Webhook"
  - "WorkBuddy"
  - "Workflow"
  - "xAI"
  - "YC"
---

## 今日概览

主窗口：**2026-12-31 11:00 +08:00 至 2027-01-01 11:00 +08:00**（Asia/Shanghai；观察池 24–72h）。托管 Agent 与远程执行基础设施在跨年窗口迎来集中演进：**腾讯云预告开源 Cube Sandbox 1.0**（RustVMM/KVM microVM 持久工作区、兼容 E2B SDK、裸机冷启动 <60ms）；**xAI / Grok 上线 `grok.com/bot-shopping-partner` 商家门户**（Web Bot Auth 签名与目录接入）；**补记 Cognition Devin 12-30 发布日志**（解除 Red Teaming 1,000 仓上限）；**字节跳动**飞书 CEO 谢欣转岗宏观政策研究、`deer-flow` 合入 Redis ack-only 中断持久化；**`vercel/eve@1.33.0`**、**`HarnessRouter v0.49.0`** 与 **`e2b-dev/ai-sdk-sandbox v0.5.0`** 同日迭代；**百度文心 AgentBuilder 与 Google Jules 于 12-31 正式关停**（归入邻近里程碑）。

核心开源仓库：https://github.com/TencentCloud/CubeSandbox

<figure class="source-image">
  <a href="https://github.com/TencentCloud/CubeSandbox"><img src="https://opengraph.githubassets.com/19325bc53e72be209173581834e4a4757761aa713389fb5754a06bb36d7c6b45/TencentCloud/CubeSandbox" alt="TencentCloud/CubeSandbox GitHub 仓库社交预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/TencentCloud/CubeSandbox">图片来源：GitHub（TencentCloud/CubeSandbox，2026-12-31）</a></figcaption>
</figure>

## 必查厂商核验结论

- **Cognition Devin（必查）**：24h 内（12-31 / 01-01）无新增条目；但补查 `docs.devin.ai/release-notes` 确认存在 **12-30**（取消 Red Teaming 1,000 仓限制、最多 50 项批量重测、Review 行历史与统一通知）与 **12-28** 更新（纠正昨日“停于 12-23”的表述）。状态：有补录更新（24h 内无 2026-12-31/2027-01-01 新条；发现 2026-12-30 与 2026-12-28 官方 Release Notes 新条目，昨日报告误记停于 12-23）。
- **xAI / Grok（必查）**：新上线官方商家门户 `https://grok.com/bot-shopping-partner`（Web Bot Auth 签名 + 商品目录提交，费率未披露）；Grok Build CLI 仍为 `2.0.31`；`$8` Plus 方案见多方报道但官网价格页尚未列出（归入观察池/传闻）；`Grok 5 Beta` 普通模型/API 详见行业专题页。状态：有实质 AaaS 进展（官方商家门户页面上线 + $8 Plus 计划缓慢灰度获多源与 X 工程师回复证实 + 论坛确认 2 项托管云电脑/团队空间缺陷并修复恢复）。
- **开源 Harness 云托管边界检查**：Cline、Pi、DSH、OpenCode、Aider、Continue、Roo Code 均无新增厂商托管 SaaS 控制面发布（详见开源专题页）。

## 头条动态（Top Items）

- **腾讯云预览 Cube Sandbox 1.0：持久工作区、Cubestor 跨节点恢复与 E2B SDK 兼容**（2026-12-31 13:00 +08:00）：官方预告 1.0 GA 路线（v1.0.0-rc1 已发、v1.0.0-rc2 镜像标签已推进），以 RustVMM/KVM microVM 提供 <60ms 裸机冷启动与 Cubestor 本地/共享分层持久化，支持快照分支克隆、分批 K8s 升级与沙箱外凭据注入，直接对标 E2B/OpenSandbox。 — https://www.prnewswire.com/news-releases/tencent-cloud-previews-cube-sandbox-1-0--an-open-source-sandbox-platform-for-ai-agents-at-scale-302975794.html
- **xAI Grok Bot 开放官方商家门户：Web Bot Auth 签名放行与商品目录接入**（2026-12-30（@bot 官宣；多家媒体 2026-12-31 核验报道））：托管消费级 Agent 首次向外部电商/开发工具开放密码学身份验证（cursorusercontent.com 公钥目录）与目录提交入口，补齐浏览—推荐—站内结账闭环；但费率、排序透明度和欺诈争议机制尚未披露。 — https://grok.com/bot-shopping-partner
- **腾讯总办 2026-12-31 新年全员信：披露 WorkBuddy 居 ToB 办公行业第一、Hy 日调用超 100T**（2026-12-31 13:29 +08:00）：腾讯最高决策层正式定调核心业务全面 AI 化与联合作战，明确不再另造独立 AI 公司，以 WorkBuddy（ToB AaaS）、小微与元宝协同推进；属自报内部信口径。 — https://www.ithome.com/1/050/232.htm
- **字节跳动飞书 CEO 谢欣内部转岗宏观政策研究，兼任飞书首席顾问**（2026-12-31 20:26 +08:00）：继 2026-07 飞书产品并入豆包、GTM 并入火山引擎 CSP 后，协同办公与豆包工作 AaaS 整合进入新阶段；字节官方暂无回应，多家具权威财经媒体交叉确认。 — https://www.ifnews.com/article/2026/12/31/899381.html
- **Vercel eve@1.33.0 & @eve/board@0.8.0、HarnessRouter v0.49.0、e2b-dev/ai-sdk-sandbox v0.5.0 密集更新**（2027-01-01 09:26 +08:00）：跨 2027 元旦海外运行时与路由层持续演进：eve 支持 scheduleToolCalls 串行化与 cancel_task 幂等取消；HarnessRouter（YC S23）24h 连发 8 版接入 DeepTutor 与 TradingAgents；E2B 发布适配 @ai-sdk/harness 2.x 的网络沙箱与凭据规则。 — https://github.com/vercel/eve/releases/tag/eve%401.33.0

## 远程 / 云端 Agent 执行平台

- ** · **（2026-12-31 13:00 +08:00）：PR Newswire（2026-12-31 00:00 ET）预告 1.0 GA：裸机单沙箱冷启动 <60ms；Cubestor ublk 单并发快照 180.8ms、暂停 246.0ms、本地恢复 149.1ms；TMC Insight 引用 12-04 多节点基准显示跨节点恢复 767.7ms（本地 175.4ms 的约 4.4 倍），且明确说明冷重建不恢复进程内存。GitHub 主干于 2027-01-01 10:58 +08:00 合并 #3091 将默认镜像标签推进至 v1.0.0-rc2，同日合入暂停失败重试（#3088）、跨节点回滚（#3069）、镜像仓库白名单（#3010）、日志脱敏（#3085）与禁止符号链接挂载（#3086）。底层技术累计处理约 100 亿次生产调用（厂商自报）。 — https://www.prnewswire.com/news-releases/tencent-cloud-previews-cube-sandbox-1-0--an-open-source-sandbox-platform-for-ai-agents-at-scale-302975794.html
- ** · **（2027-01-01 09:26 +08:00）：defineHarness() 暴露 scheduleToolCalls 阶段用于串行化共享资源工具调用或延后至流结束（不改动审批策略）；@eve/board@0.8.0 新增 cancel_task 幂等取消工具；主干同步合入子 Agent web_fetch seenUrls 隔离与父级 URL 授权传递（#8470/#8471）。 — https://github.com/vercel/eve/releases/tag/eve%401.33.0
- ** · **（2026-12-31 18:36 +08:00）：ai-sdk-sandbox v0.5.0 破坏性升级至 @ai-sdk/harness 2.x，新增 createE2BNetworkSandboxSession / resumeE2BNetworkSandboxSession、适配器凭据规则透传及默认 30 分钟续期。e2b-dev/runtime（2027-01-01 08:43 +08:00）合入签名并发上限准入（e6500dc6b6）、拒绝捕获漏掉已确认写入的磁盘快照（7721b9f79d）、扩展出站拒绝列表（e2f6d3e821）与快照缓存清理（022a2f0b10）。另有官网对比页 e2b-vs-modal-for-ai-agents（12-31 更新）强调 E2B 暂停沙箱默认无过期而 Modal 内存快照 7 天过期。 — https://github.com/e2b-dev/ai-sdk-sandbox/releases/tag/v0.5.0
- ** · **（2027-01-01 09:37 +08:00）：24h 内连发 8 个正式版本：v0.48.0 接入可选后端 DeepTutor（HKUDS，Apache-2.0，经 OpenRouter 实测 82 款模型），v0.49.0 接入可选金融研究 Agent 后端 TradingAgents（Tauric Research）；v0.47.22 强化语音 Agent 超时与 Slack 指令过滤，v0.47.24 严格拒绝非法 base64 文件写入。 — https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.49.0
- ** · **（2027-01-01 09:05 +08:00）：24h 发布 7 个 cua-spacesd 版本及 lume-v0.11.25（修复孤儿 --vsock-unix 连接关闭）；2027-01-01 10:52 +08:00 合入 #11783 修复连接运行中 E2B 沙箱时保留原生命周期。 — https://github.com/trycua/cua/releases/tag/cua-spacesd-v0.28.18
- ** · **（2027-01-01 10:10 +08:00）：OpenSandbox 主干合入原生异步 UDS keep-alive 用于 active-vault 凭据查询（#4433）并归档 release-1.3.2 10 套件基准；fast-sandbox 合入大范围泄漏/热点与非 Linux 构建修复（#624）及 sandbox-proxy 凭据去重校验（#611）。 — https://github.com/opensandbox-group/OpenSandbox/commit/c71905c64d81491529daff17e6361181f97765e4
- ** · **（2027-01-01 05:54 +08:00）：SPACE 为 net-gateway 增加可选上游 HTTP 代理（#3970），并在 sessions 层绑定不可变启动且解耦撤回与准入（#3950）。OpenAI Agents SDK 双端同步防止沙箱 handoff 覆盖/冲突工作区快照（Python #7161 于 2026-12-31 21:46 +08:00、JS #3269 于 2026-12-31 19:16 +08:00，详见 OpenAI 专题页）。 — https://github.com/perplexityai/SPACE/commit/1a4c7e6cfd74319d1a3997b30336b43cd8d8757b
- ** · **（2027-01-01 10:29 +08:00）：OpenBot 2027-01-01 推进移动/Web 一致的 "Turn on a Bot's computer" 与组织迁移逐行核对（#4728/#4727）；OpenWork（24–72h 窗口内发布 v0.18.85）主干新增网关原生 Persistent effort 与访客共享记录预览（#8895/#8890）。 — https://github.com/CopilotKit/openbot
- **TestMu Embody 真机/桌面 MCP 沙箱（InfoQ 12-31 报道，观察池）**：单一 MCP 接口租赁 iOS/Android 真机、模拟器与 macOS/Linux 桌面，释放即擦除；官网主线 12-22 上线、Embody Runners 12-29 发稿 — https://www.infoq.com/news/2026/12/testmu-ai-embody/

## 海外厂商动态

- **xAI / Grok Bot · 开放官方商家门户并支持 Web Bot Auth 签名白名单与目录上传**（2026-12-30 / 12-31 报道）：详见 grokCheck；同时多家媒体（i10x.ai、GrokShelf、Tesla North）于 12-31 报道 Grok Bot 正在向 $8/月 Plus 套餐缓慢灰度，但官方定价文档尚未同步。Forter 数据（据 i10x.ai 引述）显示 12-24 至 12-30 Grok 占 AI Agent 电商订单 19%（Meta Muse 48%、ChatGPT 21%），90 天客单价 $284。 — https://grok.com/bot-shopping-partner
- **xAI / Grok Bot（可靠性与团队权限缺陷） · 论坛确认非 UTF-8 文件名引发云电脑恢复失败及团队空间置顶页不可见**（2026-12-31 22:24 +08:00）：两帖（#181624、#181625）均获员工 @Colin 确认处理，暴露持久化云电脑快照还原与个人→团队空间迁移的工程边界问题。 — https://forum.cursor.com/t/grok-bot-computer-screen-browser-not-answering-since-dec-29-restore-copy-in-failed-with-enotempty-on-non-utf-8-file-names-ticket-t-o52235/181624
- **OpenAI（交叉引用） · Help Center 更新《Agentic tools in ChatGPT》明确 Work Cloud 与 Codex Cloud 权限分离**（2027-01-01 10:14 +08:00）：页面于 12-31 深夜/1-1 上午更新（按抓取时刻约 48 分钟前推算）：重申 Chat 与 Work 合并、Codex Cloud 独立于 Work Cloud/Codex Local，并标注 Business Standard/Premium 的 Fast 模式按 Standard 费率计费优惠于 2026-12-31 到期（详见 OpenAI 专题页）。 — https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt
- **行业安全与金融准入 · TMC Insight 援引 CNBC 报道：主流银行限制未经审查的第三方个人 Agent 接入**（2026-12-31）：JPMorgan、Citi、BofA、Wells Fargo 与 Morgan Stanley 等限制未 vetted 的第三方个人 Agent；Ally Bank 自 2026-11-20 生效的存款协议将 Agent 发起操作风险归属客户。PYMNTS/Visa 调查称 56% 消费者愿让 Agent 比价，但仅 35% 愿开放保存的支付凭据。 — https://insight.tmcnet.com/insight/personal-ai-agents-face-a-trust-gap-over-money-and-data-myc57sq8
- **LobeHub · Go 引擎公共 API 运行追踪与 Webhook 首次调用唤醒实时会话**（2027-01-01 10:23 +08:00）：合入公共 API 在 Go 引擎上的运行跟踪与回复（#26453）及 webhook 首次调用唤醒并加入活跃 topic run（#26373），另发 v2.3.13-canary.10–14。 — https://github.com/lobehub/lobehub/commit/23e3230b720a1c8a3b1d345947b66aea5c43f278

## 中国厂商动态（重点关注字节跳动）

- **字节跳动（重点） · 飞书 CEO 谢欣内部转岗宏观政策研究，兼任飞书首席顾问**（2026-12-31 20:26 +08:00）：国际金融报、每日经济新闻、观察者网与 21 财经等多源证实谢欣转岗，继 2026-07 飞书产品并入豆包、GTM 与火山引擎合并为创造力服务平台后，豆包工作与飞书协同体系进入深度收口期（此前 12-16 梁汝波披露豆包工作 DAU 破 1200 万、与飞书合计 ARR 超 65 亿）。 — https://www.ifnews.com/article/2026/12/31/899381.html
- **字节跳动（重点） · bytedance/deer-flow 与 volcengine/OpenViking 运行时可靠性与交互修复**（2027-01-01 10:49 +08:00）：deer-flow 连续合入中断时仅持久化已确认 Redis 文本（#9986）、依赖取消后保持通知轮询存活（#10076）与启动时钟滞后时 cron 恢复保护（#10127）。OpenViking 于 2026-12-31 21:56–21:57 +08:00 调整 superagent 任务回复策略为默认跳过例行确认并支持人设表单独立编辑沟通策略（#9965/#10244）。 — https://github.com/bytedance/deer-flow/commit/22002b48aaf310916d6e4b1232eb8e8f350a6b55
- **腾讯云（Cube Sandbox 1.0 预览） · 开源弹性微虚拟机沙箱平台预览 1.0，直指长生命周期 Agent 工作区持久化**（2026-12-31 13:00 +08:00）：详见 remoteExecution；同时 TencentCloud/TencentDB-Agent-Memory 于 2027-01-01 10:10 +08:00 有主干推送（无新 release）。 — https://www.prnewswire.com/news-releases/tencent-cloud-previews-cube-sandbox-1-0--an-open-source-sandbox-platform-for-ai-agents-at-scale-302975794.html
- **腾讯（集团 AI 战略） · 总办新年全员信：WorkBuddy 成 ToB 办公行业第一、Hy 日调用超 100T**（2026-12-31 13:29 +08:00）：马化腾、刘炽平及总办联署明确三大方向：坚定发展 AI 新业务、所有核心业务开启新一轮创业、联合作战（不在内部再造独立 AI 公司），点名 WorkBuddy、小微、元宝与混元突破（自报口径）。 — https://www.ithome.com/1/050/232.htm
- **阿里巴巴（Qoder 高校落地 & qwen-code） · 向北京大学捐赠 Qoder 万亿级 Token 资源（12-30 仪式，12-31 报道）；qwen-code 推进 Personal Worker**（2026-12-31 11:57 +08:00）：央广网/快科技报道阿里于 12-30 向北大捐赠 Qoder 智能体万亿级 Token，试运营已覆盖 8,000 名师生（活跃率超 90%，4,000+ 学生上机）。开源端 QwenLM/qwen-code（2027-01-01 10:57–10:59 +08:00）合入 Personal Worker 工作区与远程 Git 状态（#23359）及 ACP bridge 私有子会话隔离（#23566），注：属开源代码更新，非百炼新增托管定价。 — https://news.mydrivers.com/1/1177/1177286.htm
- **行业深度复盘（三巨头办公 Agent） · 澎湃新闻：AI 办公从抢桌面入口转向 Token 毛利、企业权限与底层模型定价权**（2027-01-01 08:46 +08:00）：梳理 WorkBuddy（198 元/席位含 2,000 积分、加量包 9,200 元/20 万积分）、豆包工作与千问办公（BYOK 导致调用费旁路）三家的商业账本与组织收权，引述晚点称三家 2027 上半年 AI 办公营销预算合计超 10 亿元。 — https://www.thepaper.cn/newsDetail_forward_34818425

## AaaS vs MaaS / PaaS 边界说明

- **确认属于 AaaS**：Tencent Cloud Cube Sandbox 1.0 Preview（微虚拟机持久化执行、快照克隆、跨节点恢复、沙箱外凭据注入，直接承载 Agent 运行生命周期）；xAI Grok Bot 商家门户（Web Bot Auth 签名校验与目录提交，完善托管个人 Agent 外部任务闭环）；Vercel eve@1.33.0 & @eve/board@0.8.0、HarnessRouter v0.49.0、e2b-dev/ai-sdk-sandbox v0.5.0、trycua/cua、OpenSandbox、Perplexity SPACE（托管/可编排执行运行时与隔离层）；腾讯 WorkBuddy、字节豆包工作/飞书整合、阿里 Qoder 校园托管席位（企业/教育级托管 Agent 服务）
- **剥离至开源 / 行业或邻近观察池**：Grok 5 Beta 限量内测（docs.grok.com/developers/grok-5-beta）：属 MaaS 基础模型层，仅在影响 Grok Bot 推理性能时具间接意义；阿里云百炼下线月之暗面直供 kimi/kimi-k2.6 与部分 MiniMax 直供模型（2027-01-01 生效）：属 MaaS 模型目录调整；7 款开源 Harness（Cline、Pi、DSH、OpenCode、Aider、Continue、Roo Code）：本窗口均无厂商新增托管 SaaS 控制面证据；Pi 的 pi-roam 与 Grok 5 适配、OpenCode 的自动化竞态修复属开源代码/本地层，OpenCode Go/Zen 属 MaaS；阿里云 QwenLM/qwen-code 的 Personal Worker / ACP bridge 提交：属开源仓库代码演进，区别于百炼/Qoder 商业托管服务更新；百度文心智能体平台 2026-12-31 00:00 正式停运：为 2026-12-16 已公告事项的到期执行节点，非今日新公告；同理 Google Jules 关停、Zeabur 关停与扣子旧版火山引擎套餐下线亦属既有节点

## 近 24–72 小时补充

- ** · Devin Release Notes — December 28, 2026（24–72h 补录）**（2026-12-28）：重构 Devin Review 设置页（含 Custom reviewers / Autoapprover / Code owners 等）、红队测试前预览 threat model、新增 TOTP secret 时展示实时动态码与倒计时。 — https://docs.devin.ai/release-notes
- ** · GitHub Copilot Day December 2026：Cloud Sessions 支持 Computer Use**（2026-12-29）：24–72h 补录：官方回放页披露 GitHub Copilot 在云端会话支持 Computer Use（覆盖 app / VS Code / github.com / Mobile），并新增 PR Artifacts 页签与云沙箱直连交互。 — https://github.com/events/github-copilot-day/2026-12
- ** · CopilotKit/OpenBot v1.4.5**（2026-12-31 07:41 +08:00）：24–72h 边界（早于主窗口 3 小时）：移除白名单旧模型提示（GPT-5.5/5.6 Sol/Terra），并扩展 connectApp / authorizeConnectionAction 返回 browserTicket。 — https://github.com/CopilotKit/OpenBot/releases/tag/v1.4.5
- ** · different-ai/openwork v0.18.85**（2026-12-31 10:00 +08:00）：24–72h 边界（早于主窗口 1 小时）：同步发布 Public / Cloud / Enterprise 三类桌面构建产物。 — https://github.com/different-ai/openwork/releases/tag/v0.18.85
- ** · TencentCloud/CubeSandbox v1.0.0-rc1**（2026-12-31 01:03 +08:00）：Cube Sandbox 1.0 首个 RC 预发布标签（正文为空），与 12-31 13:00 +08:00 官方预览新闻稿及 01-01 rc2 镜像升级衔接。 — https://github.com/TencentCloud/CubeSandbox/releases/tag/v1.0.0-rc1

## 日期未确认

- **Devin Release Notes — December 30, 2026（未标具体时区与小时）**（日期未确认）：昨日未收录，今日补录：红队测试解除 1,000 仓库上限、支持最多 50 条漏洞批量复测、Devin Review 对话支持行级提交/作者追溯、Streamer mode 升级与企业通知设置集中化。 — https://docs.devin.ai/release-notes
- **xAI Grok Bot 商家门户（@bot 官宣精确 UTC 时间未直连核验）**（日期未确认）：X 原帖未能直连；i10x.ai、Tesla North 与 CellCog 均于 2026-12-31 核验报道，官方落地页已上线可访问。 — https://grok.com/bot-shopping-partner
- **E2B vs. Modal for AI Agents 官方对比页**（日期未确认）：无精确发布时分；定位为产品对比/文档页，明确列出 E2B 暂停沙箱默认不过期与 Modal 内存快照 7 天过期的差异。 — https://e2b.dev/resources/e2b-vs-modal-for-ai-agents
- **MiniMax 披露内部 AI 攻防实践并推出网络安全解决方案**（日期未确认）：仅见简讯转述，暂未找到 MiniMax 一手官方公告链接与独立托管边界细节。 — https://www.hkcna.hk/cn/content/s6b35b2f2e4b08868105dc7f6.html

## 未证实传闻

- ****（未证实传闻）：
- ****（未证实传闻）：
- ****（未证实传闻）：
- ****（未证实传闻）：

## 邻近信号观察池

- 既有历史关停/到期节点于 2026-12-31 落地（均非新公告）：百度文心智能体平台 12-31 00:00 正式停运并入百度一镜（HKCNA 12-31 简讯记录）；Google Jules 永久关停并入 Antigravity；Zeabur 服务停摆；Cloudflare 旧版 Container/Sandbox 类停更；扣子旧版火山引擎套餐下线；OpenAI Business Fast 模式限免结束；LangSmith Free Plus 席位促销结束；GitHub Copilot Fusion 假日七折优惠结束。
- MaaS 模型动态：docs.grok.com 出现 Grok 5 Beta 文档；阿里云百炼公告月之暗面直供 kimi/kimi-k2.6 等部分模型于 2027-01-01 下线（pi-mono 主干同步替换下架 Moonshot 默认模型）；Google Vertex AI 传出未发布 Gemini 4 Neon 2 模型 ID（officechai，二手线索，详见行业专题页）。
- Daytona 状态确认：daytonaio/daytona 公开仓库已于 2026-10 归档只读（2026-06 宣布闭源），不再作为开源沙箱跟踪，仅关注其商业闭源/CLI 发布。
- 腾讯生态开源记忆层：TencentCloud/TencentDB-Agent-Memory 持续活跃推送（无新 release），属 Agent 数据/记忆 PaaS 邻近层。

## 趋势洞察

- 沙箱赛道全面进入『持久工作区 + 分层恢复』阶段：继 OpenSandbox 1.3.2 后，腾讯云预览 Cube Sandbox 1.0 并公开本地恢复（175.4ms）与跨节点恢复（767.7ms）的 4.4 倍性能落差及冷重建不恢复内存的真实边界；E2B 亦强化磁盘写入完整性校验与无默认过期暂停。
- 消费级托管 Agent 打响『身份签名与商业准入』攻防战：一方面 Grok Bot 上线基于 Web Bot Auth 的官方商家门户吸引目录入驻，另一方面 JPMorgan/Citi 等主流银行与 Ally Bank 通过技术封锁与免责条款划定责任边界，Agent 身份密码学验真与令牌化限额支付成为必选项。
- 国内 AaaS 告别独立造 Bot 平台、全面向组织收权与企业盈利算账收缩：百度文心智能体平台 12-31 正式停运，腾讯全员信明确『不再另造独立 AI 公司』并强调 WorkBuddy 协同，字节飞书 CEO 转岗推进与豆包工作深度融合；同时 BYOK 模式对桌面入口 Token 收入的分流压力浮现。

## 采集状态

- **已检查来源**：Cognition Devin（必查）：docs.devin.ai/release-notes（发现 2026-12-30 与 2026-12-28 新条目，昨日误记停于 12-23，已补录至 catchup24_72/unverifiedDate）、devin.ai/blog（停于 2026-12-21，无新增）、docs.devin.ai/desktop/changelog 与 changelog-next（停于 v3.18.13 / v3.18.1013，2026-12-25，无新增）、docs.devin.ai/cli/changelog/stable（停于 v3000.18.13，2026-12-25，无新增）、orgs/CognitionAI（最近推送 2026-12-25，无新增）；xAI / Grok（必查）：grok.com/bot-shopping-partner（新发现官方商家门户页面，Web Bot Auth 签名与目录接入）、grok.com/product/build/changelog（仍停于 CLI 2.0.31 / 2026-12-29 与 Desktop 3.36 / 2026-12-23，无新增）、docs.grok.com/developers/release-notes（页脚 Last updated 2026-12-31，但最新功能条目仍为 2026-12-14 Ramp limits，另有 Grok 5 Beta 侧边栏，属 MaaS 邻近信号）、status.x.ai（Updated Dec 31, 6:08 AM PST，全部 90 天条均显示 Operational，无活跃故障）、orgs/xai-org（xai-org/plugin-marketplace 于 2026-12-31 23:08 +08:00 推送）、forum.cursor.com（新确认 #181624、#181625、#181619 三帖）、GrokShelf / i10x.ai / Tesla North / CellCog（报道 $8 Plus 计划灰度和商家门户）；海外 AaaS 与沙箱：TencentCloud/CubeSandbox（1.0 预览 PR Newswire 与 GitHub v1.0.0-rc1/rc2）、vercel/eve（eve@1.33.0、@eve/board@0.8.0）、vercel/sandbox（#597）、e2b-dev/ai-sdk-sandbox（v0.5.0）、e2b-dev/runtime（5+ 核心提交）、e2b.dev/resources/e2b-vs-modal-for-ai-agents、HarnessRouter/harnessrouter（v0.47.22–v0.49.0 共 8 版）、trycua/cua（cua-spacesd-v0.28.12–v0.28.18、lume-v0.11.25、cua-e2b #11783）、opensandbox-group/OpenSandbox 与 fast-sandbox、perplexityai/SPACE、openai/openai-agents-python 与 openai-agents-js、help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt、github.com/events/github-copilot-day/2026-12、cloudflare/agents（仅依赖升级）、cloudflare/sandbox-sdk（静默）、cloudflare/computer（静默）、daytonaio/daytona（已于 2026-10 归档转闭源，homebrew-cli 2026-12-31 01:02 推送）、modal-labs/modal-client（仅测试提交）、crewAIInc/crewAI、langchain-ai/langgraph、microsoft/agent-framework、aws/bedrock-agentcore-sdk-python、google/adk-python、google-gemini/gemini-cli、lobehub/lobehub、langgenius/dify、CopilotKit/openbot、different-ai/openwork、Factory-AI org（droid-action/droid-sdk-python 无 release）、ampcode org（homebrew-tap 自动更新）、Replit / Lindy / LangSmith Cloud / Google Jules（均无 24h 新增产品发布）；中国 AaaS（突出字节跳动）：字节跳动（飞书 CEO 谢欣内部转岗兼任首席顾问、bytedance/deer-flow #9986/#10076/#10127、volcengine/OpenViking #10244/#9965、coze-dev/coze-studio 静默、豆包工作/飞书 1200 万 DAU 与 65 亿 ARR 系 12-16 既有披露）、腾讯（总办 2026-12-31 年终全员信披露 WorkBuddy 与 Hy 100T+/日、Cube Sandbox 1.0 预览、TencentDB-Agent-Memory）、阿里巴巴（向北大捐赠 Qoder 万亿级 Token、QwenLM/qwen-code 主干提交）、百度（文心智能体平台按 12-16 公告于 2026-12-31 00:00 正式停运并入百度一镜）、MiniMax（HKCNA 简讯披露 12-30 安全方案）、澎湃新闻《2027 年大厂 AI 还有四场硬仗要打》、智谱/Moonshot/Kimi/DeepSeek（无新增托管 AaaS 发布；阿里云百炼公告 kimi/kimi-k2.6 等直供模型 2027-01-01 下线属 MaaS 邻近信号）；7 款开源 Harness 云托管边界核查：cline/cline（静默，latest 12-16，加入 Replit 后云任务退场）、badlogic/pi-mono（5 笔提交含 Grok 5 Beta 与 pi-roam，无官方托管 SaaS）、deepseek-ai/deepseek-harness（24h 静默；24–72h 有 dsh-v0.4.1-alpha.1 与 dsh-v0.4.0-rc.2，无托管 SaaS）、sst/opencode 与 anomalyco/opencode（15+ 提交，均属开源代码/本地，Go/Zen 属 MaaS）、Aider-AI/aider（静默）、continuedev/continue（静默）、RooCodeInc/Roo-Code（静默）；补充 InfoQ TestMu Embody 报道
- **失败来源及原因**：caixinglobal.com/2026-12-31/tencent-rallies-staff-for-ai-overhaul-102521029.html：付费墙/访问限制，google:browse 无法抓取全文（已通过 IT 之家、观察者网、东方财富等中文多源核实腾讯全员信）；bytedance/UI-TARS-desktop：GitHub API 返回 HTTP 404（仓库不存在或已迁移/私有）；x.com 原帖（@bot 商家门户公告、@antai200 与 Mridul Singhai 关于 $8 Plus 灰度回复、@elonmusk Grok 5 Beta 公告）：当前环境无 X 登录/直连访问权限，已通过官方落地页 grok.com/bot-shopping-partner 及 i10x.ai、GrokShelf、Tesla North、CellCog 等多源交叉核验；Google Search 噪声过滤：Lindy 与 Daytona 检索出现大量 NHL 教练 Lindy Ruff 及 NASCAR Daytona 500 赛事结果（已人工剔除）；Shell 外网限制：仅可达 github.com / api.github.com，未对非 GitHub 媒体图片或 grok.com/bot-shopping-partner OG 图片执行 curl HEAD 连通性探测（og:image URL 直接取自 search 元数据或 GitHub HTML）；task-6 首次脚本因 scratch 目录尚未创建未能落盘 JSON（已通过 task-6.log 全量读取全部 41 个仓库及 7 个 org 结果，无数据丢失）；TencentCloud/CubeSandbox GitHub API license 字段返回 NOASSERTION（LICENSE 文件 25,798 字节），而官方 PR Newswire 新闻稿声明 Apache 2.0 许可，待后续核对定制条款
- **候选数量 / 保留数量 / 二次补搜**：初始候选 185 条，去重保留 34 条；`secondPass=true`。

今日扫描完成，共 34 条动态，重点：腾讯云预告 Cube Sandbox 1.0、xAI 上线 Grok Bot 商家门户、补记 Devin 12-30 更新、字节飞书与 deer-flow 动态、vercel/eve 与 HarnessRouter 发版。

## 来源链接

1. https://github.com/TencentCloud/CubeSandbox
2. https://www.prnewswire.com/news-releases/tencent-cloud-previews-cube-sandbox-1-0--an-open-source-sandbox-platform-for-ai-agents-at-scale-302975794.html
3. https://insight.tmcnet.com/insight/ai-agents-get-persistent-workspaces-in-cube-sandbox-1-0-preview-myc2j9ng
4. https://github.com/TencentCloud/CubeSandbox/commit/cdee71679bf916b3722bcf2d7527f78e7b6987a2
5. https://github.com/TencentCloud/CubeSandbox/releases/tag/v1.0.0-rc1
6. https://grok.com/bot-shopping-partner
7. https://radar.cloudflare.com/bots/directory/grok-bot
8. https://i10x.ai/news/grok-bot-merchants-product-catalog-shopping-payment-settings
9. https://i10x.ai/news/grok-bot-pricing-plus-plan-8-dollar-rollout
10. https://grokshelf.com/news/grok-bot-plus-plan
11. https://forum.cursor.com/t/grok-bot-computer-screen-browser-not-answering-since-dec-29-restore-copy-in-failed-with-enotempty-on-non-utf-8-file-names-ticket-t-o52235/181624
12. https://forum.cursor.com/t/grok-bot-pinned-pages-and-page-filters-disappeared-from-the-ui/181625
13. https://docs.devin.ai/release-notes
14. https://www.ithome.com/1/050/232.htm
15. https://www.ifnews.com/article/2026/12/31/899381.html
16. https://github.com/bytedance/deer-flow/commit/22002b48aaf310916d6e4b1232eb8e8f350a6b55
17. https://github.com/volcengine/OpenViking/commit/93bbe66cc6a80d328bb11d4a1a65404cc177cfa4
18. https://news.mydrivers.com/1/1177/1177286.htm
19. https://www.thepaper.cn/newsDetail_forward_34818425
20. https://github.com/QwenLM/qwen-code/commit/5a38b1e9bc9a006e02eea94153ab2242ec7839a7
21. https://github.com/vercel/eve/releases/tag/eve%401.33.0
22. https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.49.0
23. https://github.com/e2b-dev/ai-sdk-sandbox/releases/tag/v0.5.0
24. https://github.com/e2b-dev/runtime/commit/e6500dc6b62c16878209c6b7bc4344f35dd33a85
25. https://e2b.dev/resources/e2b-vs-modal-for-ai-agents
26. https://github.com/trycua/cua/releases/tag/cua-spacesd-v0.28.18
27. https://github.com/opensandbox-group/OpenSandbox/commit/c71905c64d81491529daff17e6361181f97765e4
28. https://github.com/perplexityai/SPACE/commit/1a4c7e6cfd74319d1a3997b30336b43cd8d8757b
29. https://github.com/openai/openai-agents-python/commit/cbd64444f9a92c7b757eb0dd238295ffb19d6044
30. https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt
31. https://insight.tmcnet.com/insight/personal-ai-agents-face-a-trust-gap-over-money-and-data-myc57sq8
32. https://github.com/lobehub/lobehub/commit/23e3230b720a1c8a3b1d345947b66aea5c43f278
33. https://github.com/events/github-copilot-day/2026-12
34. https://www.infoq.com/news/2026/12/testmu-ai-embody/

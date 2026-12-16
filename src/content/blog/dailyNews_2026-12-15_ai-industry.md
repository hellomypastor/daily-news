---
title: "主流 AI / Agent 厂商技术动态日报"
date: "2026-12-15T00:00:00+08:00"
updatedAt: "2026-12-15T11:21:13+08:00"
description: "主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredTitle: "Reinventing the SDLC around superintelligence"
featuredUrl: "https://grok.com/news/reinvent-the-sdlc-around-superintelligence"
featuredSummary: "Grok Build 发布工程体系长文，系统阐述以代码库作为 Agent 记忆、工具链/产物验证、形式化验证（TLA+/Lean 等）、约束反金字塔与 Grok Bot+Cursor 云端闭环重构软件研发流程。 主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredPublishedAt: "2026-12-14"
featuredTags: ["xAI","Grok Build","SDLC","Agent Harness"]
featuredImage: "https://media.x.ai/v1/website/sdlc-og-image-c6b007f2.png"
featuredImageAlt: "Grok Build Reinventing the SDLC around superintelligence official graphic"
featuredImageCaption: "Grok Build 发布《Reinventing the SDLC around superintelligence》，系统重构超智能体时代的软件研发流程。（来源：xAI / Grok Build）"
tags:
  - "3D 生成"
  - "安全规范"
  - "安全合规"
  - "安全修复"
  - "安全治理"
  - "并行工具调用"
  - "插件商店"
  - "插件生态"
  - "豆包"
  - "端云协同"
  - "对齐"
  - "多模态端侧模型"
  - "多模型协作"
  - "服务稳定性"
  - "观察池"
  - "合规与诉讼"
  - "华为昇腾 950DT"
  - "混元"
  - "火山方舟"
  - "火山引擎"
  - "机密计算"
  - "基准评测"
  - "监管合规"
  - "较旧背景"
  - "近两日补充"
  - "近三日补充"
  - "具身智能"
  - "开源"
  - "开源导出"
  - "开源模型"
  - "科研 Agent"
  - "跨专题引用"
  - "欧盟政策"
  - "企业 Agent"
  - "企业落地"
  - "企业生态"
  - "融资"
  - "商业大单"
  - "视频生成"
  - "算力基础设施"
  - "通信内核"
  - "推理加速"
  - "推理优化"
  - "文档解析"
  - "形式化验证"
  - "研究组织"
  - "移动端生态"
  - "异构互联"
  - "异构训练"
  - "隐私推理"
  - "中国落地"
  - "字节跳动"
  - "Agent"
  - "Agent 部署"
  - "Agent 工具链"
  - "Agent 架构"
  - "Agent Harness"
  - "Agent Runtime"
  - "Agent Skill"
  - "AI"
  - "AI 安全"
  - "AI 治理"
  - "AI Gateway"
  - "AI Safety"
  - "Alibaba"
  - "AllenAI"
  - "Anthropic"
  - "APM"
  - "Apple"
  - "Apple Intelligence"
  - "Baidu"
  - "Benchmark"
  - "Changelog"
  - "Claude"
  - "Claude Code"
  - "CLI"
  - "Cloudflare"
  - "Coding Agent"
  - "Cohere"
  - "Computer Use"
  - "cuOpt"
  - "Cursor"
  - "deepagents"
  - "DeepEP"
  - "DeepSeek"
  - "DeepSeek Harness"
  - "DSH"
  - "EU"
  - "ExtractBench"
  - "FreeHand"
  - "Gemini 4 Live"
  - "Gemini Agent"
  - "GLM"
  - "Google"
  - "Google DeepMind"
  - "GPU"
  - "Grok Bot"
  - "Grok Build"
  - "GUI Agent"
  - "Hugging Face"
  - "IBM Research"
  - "Industry"
  - "IPO 解禁"
  - "Kimi"
  - "LangChain"
  - "LangGraph"
  - "LangSmith"
  - "Latent Space"
  - "Lean"
  - "LiteParse"
  - "LlamaIndex"
  - "MCP"
  - "Meta"
  - "Meta AI"
  - "Microsoft"
  - "MiniMax"
  - "Mistral AI"
  - "MLPerf"
  - "Moonshot"
  - "Muse"
  - "Muse Ember"
  - "Nemotron"
  - "NVIDIA"
  - "OpenAgentCore"
  - "OpenAI"
  - "OpenCode"
  - "OpenViking"
  - "PaddlePaddle"
  - "Perplexity"
  - "Pi Coding Agent"
  - "Podcast"
  - "Qwen"
  - "Qwen Code"
  - "REPL"
  - "Research"
  - "RL"
  - "RL 训练"
  - "Robotics"
  - "Sandbox"
  - "SDK"
  - "SDLC"
  - "Seed3D"
  - "Siri AI"
  - "SpaceXAI"
  - "Tencent"
  - "Tool Calling"
  - "TypeScript"
  - "Vera Rubin"
  - "Vercel"
  - "WhatsApp"
  - "Workers AI"
  - "xAI"
  - "Zhipu"
---

# 主流 AI / Agent 厂商技术动态日报（2026-12-15）

**今日核心脉络**：2026 年 12 月 14 日至 15 日（Asia/Shanghai 过去 24 小时窗口），全球 AI 行业正从“单纯堆叠模型参数”全面转向**可验证软件生命周期（SDLC + 形式化证明）**、**轻量协作代理架构**与**多端算力基础设施卡位**。今日精选官方配图来自 xAI / Grok Build 发布的工程方法论长文《Reinventing the SDLC around superintelligence》（见官方原文：[Grok Build 原文](https://grok.com/news/reinvent-the-sdlc-around-superintelligence)），该文明确提出将代码库结构本身设计为 Agent 长期记忆，并以 TLA+、Lean 等形式化工具与“约束反金字塔”替代冗长脆弱的静态 Prompt；同日 Meta FAIR 发布《Code Proof For Everybody》并开源 `code-proof`，Perplexity 完成 NVIDIA 重磅参投的 **350 亿美元** 估值融资并发布实证研究证明“前沿主模型拆解+轻量模型协作”显著优于单步路由，Cloudflare 斩获逾 **86 亿美元** 七年期 AI 专属 CPU 算力大单，Apple 随 iOS 27.3 将 Apple Intelligence（阿里 Qwen 驱动）正式落地中国并重塑健康与 Siri AI 限额体系。国内方面，DeepSeek 开源 `DeepSeek-V4.1-Flash-1214` 并首次公开披露 **NVIDIA + 华为昇腾 950DT 联合训练**，字节跳动推出 `Seed3D 3.0` 的同日宣布豆包手机助手因超级 App 生态壁垒下线系统级智能体服务，Moonshot / Kimi 与 MiniMax 则分别在本地代码客户端与 KVM MicroSandbox 微虚拟机沙盒两条基础设施战线上持续高频迭代。

<figure class="source-image">
  <a href="https://grok.com/news/reinvent-the-sdlc-around-superintelligence"><img src="https://media.x.ai/v1/website/sdlc-og-image-c6b007f2.png" alt="Grok Build Reinventing the SDLC around superintelligence official graphic" loading="lazy" /></a>
  <figcaption><a href="https://grok.com/news/reinvent-the-sdlc-around-superintelligence">Grok Build 发布《Reinventing the SDLC around superintelligence》，系统重构超智能体时代的软件研发流程。（来源：xAI / Grok Build）</a></figcaption>
</figure>

---

## 重点厂商

### 1. xAI / Grok / SpaceXSI / Cursor 必查专项

过去 24 小时 xAI 围绕 **Grok Build 研发范式** 与 **Grok Bot 企业协作交付** 同步推进，并伴随底层推荐算法安全更新与美国联邦诉讼合并进展。经显式核查，`x.ai/news`、`spacexsi.com/news`、`grok.com/product/changelog`、`grok.com/product/build/changelog`、`grok.com/product/api/changelog`、`docs.grok.com/developers/release-notes`、`cursor.com/changelog` 及 `status.x.ai` 在本窗口内均无新增发布。

| 厂商 | 标题 | 类型 | 日期/状态 | 摘要 | 为什么重要 | 来源链接 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| xAI / Grok Build | Reinventing the SDLC around superintelligence | 工程方法论 | 2026-12-14 已发布 | 提出五大支柱：以 CI lint 与 API 约束消除旧模式防“Agent 继承坏记忆”、赋予 CLI/截图“手眼”验证闭环、在关键流使用 TLA+/Alloy/P/Lean 等形式化验证、用反金字塔定期消融过期规则，并打通 Grok Bot + Cursor 云端修 BUG 闭环。 | 重新定义超智能体时代的软件工程基建标准：高质量代码约束与机器可验证比堆砌系统提示更决定自治上限。 | [grok.com](https://grok.com/news/reinvent-the-sdlc-around-superintelligence) |
| xAI / Grok Bot | Grok Bot Release 1.11.2 | 产品更新 | 2026-12-14 已发布 | 支持聊天框直接回复 `yes` 审批卡片、下载 Outlook 与 Greenhouse 附件、提示关联代码仓并恢复任务、团队消息表情唤醒 Bot 与跨团队通信、禁用邀请链接、语音共享屏幕，以及移除应用发布时的口令密钥。 | 进一步打通招聘/邮件等企业办公流并简化人机审批与 Web App 一键托管发布链路。 | [grok.com](https://grok.com/product/bot/changelog) |
| xAI | `xai-org/x-algorithm` 通用视频安全筛查提交 | 开源更新 | 2026-12-15 10:14 CST | 主分支合入 commit `613091db`，新增 `plan_safety_ptos_general_overlay_video`、`task_general_overlay_video_screen` 及 797 行 `general_overlay` 视频工具库，并升级特殊视频安全过滤。 | 显示 X 推荐系统持续将 PTOS 多模态内容安全审查深化至叠加视频层。 | [GitHub](https://github.com/xai-org/x-algorithm/commit/613091db2800fe843e3a3957eb3edf44e71215aa) |
| xAI | `xai-org/xai-sdk-ts` v0.2.15 与插件市场更新 | SDK / 生态 | 2026-12-15 02:02 CST | `xai-sdk-ts` 发布 `v0.2.15`，修复实时语音/流监听重复退订误清问题并暴露 `ptime_ms` 耗时指标，同时停发 `@xai-official/sdk` 镜像包；`plugin-marketplace` 完成 `2026-12-14` 每日插件版本锁定（#2697）。 | 收敛官方 TypeScript SDK 分发通道，避免第三方生态镜像混淆并提升实时语音会话可靠性。 | [SDK](https://github.com/xai-org/xai-sdk-ts/releases/tag/v0.2.15) · [Marketplace](https://github.com/xai-org/plugin-marketplace/commit/8408df2aed5792a1475c9f4b64a0a0d2acfb88c4) |
| Cursor | `cursor/plugins` 新增三款第三方企业插件 | 生态集成 | 2026-12-15 07:43 CST | 过去 24 小时连续合入 Microsoft OneNote（#1532）、Mailchimp（#1529）与巴西数字银行 Nubank（#1527）插件。 | 持续拓展非代码场景的知识库、营销与金融数据上下文接入，强化 IDE 与云端工作流绑定。 | [GitHub](https://github.com/cursor/plugins/commit/7ec19946f5c1ff5b82155f0b52f60f3c57781abe) |
| xAI / SpaceXAI | 美联邦司法专责小组将 Grok 涉性剥削诉讼并案至阿肯色 MDL 3205 | 法律与合规 | 2026-12-14 已裁定 | JPML 创建 MDL No. 3205 统一审理多起针对 Grok AI 生成内容的诉讼，涉案实体列明 SpaceXAI Corp.、SpaceX Super Intelligence LLC 与 SpaceXAI Holdings LLC。 | 标志着生成式多模态合规责任已直接延伸至 SpaceXAI 控股架构，可能引发更严格的图像/视频发布门禁。 | [MLQ.ai](https://mlq.ai/news/federal-judicial-panel-centralizes-grok-ai-sexual-exploitation-lawsuits-in-arkansas-under-mdl-no-3205/) |

---

### 2. 全球前沿实验室（Apple / Google / Meta AI / NVIDIA / OpenAI / Anthropic）

| 厂商 | 标题 | 类型 | 日期/状态 | 摘要 | 为什么重要 | 来源链接 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Apple | 27.3 系统扩展 Siri AI 并引入云端模型日限额 | 系统更新 | 2026-12-14 已发布 | iOS/iPadOS/macOS 27.3 扩大 Siri AI 在原生应用及 Safari 全网页读取操作能力，新增繁体中文等 4 种语言；同时正式对依赖服务端模型的 Siri AI、照片编辑与 Image Playground 启用设备日配额（部分地区可通过 iCloud+ 扩容）。 | 在亿级设备铺开跨应用 Agent 动作的同时首次公开云端推理计费与配额边界，端云混合经济模型正式成型。 | [Apple Newsroom](https://www.apple.com/ca/newsroom/2026/12/apple-expands-siri-ai-to-be-even-more-helpful-with-27-3-software-updates/) |
| Apple | 全新 Apple Health 引入 Apple Intelligence 与端侧体能评估 | 多模态应用 | 2026-12-14 已发布 | 重构 Health 应用并新增 Insights（For You 智能简报）与 Longevity（基于超 20 万人研究的 Health Age），并上线全端侧运行的 12 项体能视频基础模型评估（基于 15 亿图像与 100 万视频预训练），支持通过 Siri AI 安全查询健康数据。 | 展示了苹果在健康垂类将超大规模视觉基础模型“本地无上传推理”与私有云计算（PCC）结合的典型范式。 | [Apple Newsroom](https://www.apple.com/newsroom/2026/12/the-redesigned-apple-health-app-is-now-available/) |
| Apple / Alibaba | Apple Intelligence 随 iOS 27.3 正式登陆中国大陆（Qwen 驱动） | 本地化落地 | 2026-12-15 已上线 | 随着 iOS 27.3 推送，中国大陆用户正式获推 Apple Intelligence 写作工具、视觉智能及 PDF/图片问答能力，底层文本与多模态推理由阿里 Qwen 提供，当前暂不含新版 Siri AI。 | 全球最大消费硬件生态之一与中国头部开源基座完成正式合规绑定，确立了阿里 Qwen 在国内端侧旗舰机型的核心位置。 | [MacRumors](https://www.macrumors.com/2026/12/14/apple-intelligence-china-ios-27-3-2/) |
| Google | 面向美加澳韩免费推出全新 Gemini Agent 及全球版 Gemini 4 Live | 产品发布 | 2026-12-15 已上线 | 在 Gemini 左侧新增持续单一线程的“Agent”标签页（打通 Gmail/Calendar/Drive 并由 Google Cloud Agent Compute Engine 隔离虚拟机托管长任务），同时向全球 70 余种语言免费开放 Gemini 4 Live 屏幕共享多任务并行与挂断后继续后台执行。 | 以“零门槛免费个人助理+第一方账号零配置整合”直击高价订阅助手市场，拉高个人消费级 Agent 普及基线。 | [Google Blog](https://blog.google/intl/en-au/products/explore-get-answers/the-new-gemini-agent-australia/) |
| Google DeepMind | `robotics-antigravity-plugin 0.1.17` 与 `gbench`/`amplio` 更新 | 具身 / 工具链 | 2026-12-14/15 | `robotics-antigravity-plugin` 为 MuJoCo Studio 守护进程加入单实例控制令牌鉴权与沙盒校验（0.1.17）；`gbench` 增加 tokenizer 分类与 Pillar 9 音频基准；`amplio` 完成 Go 1.27.5/dompurify 安全导出与 Gemini 长输出续写。另有社区反馈 `antigravity-cli#1641` 日志暴涨至 287GB（详见开源专题页）。 | 具身仿真工具链开始强化本地控制面安全隔离，反映出桌面端仿真 Agent 向工程生产级迈进。 | [Robotics](https://github.com/google-deepmind/robotics-antigravity-plugin/commit/4d81f323b8373c7173f4e591e214aa310eb67ea4) · [gbench](https://github.com/google-deepmind/gbench/commit/dc5a1e2cfc4c38d7c8d8970608c4c393fc44ee4e) · [amplio](https://github.com/google-deepmind/amplio/commit/b845aff8b7c2c84324b3044bdb2779103249b17e) |
| Meta AI | FAIR 发布《Code Proof For Everybody》并开源三个形式化验证库 | 科研与开源 | 2026-12-14 已发布 | 提出嵌入 Lean 4 的精简霍尔逻辑 LHL，演示使用 Muse Code + Muse Wonder Full 对 Apache HTTP 路径穿越修复（CVE-2021-42013）及内部 C/C++ 核心库构造全输入覆盖证明，并开源 `code-proof`、`leanified-hoare-logic`、`proofcert`（详见开源专题页）。 | 将传统高门槛的形式化代码证明打包为 Agent 技能，并与 xAI 同日印证“AI 证明代码永无反例”成前沿工程主线。 | [Meta AI](https://research.meta.ai/blog/code-proof-for-everybody) |
| Meta | 英国 CMA 下达紧急临时命令阻止 WhatsApp 封杀第三方 AI Agent | 反垄断监管 | 2026-12-14 已生效 | 英国监管机构在针对 Meta Muse 潜在滥用市场支配地位调查期间，强制要求 Meta 维持 12 月 8 日条款下的竞争对手 AI Agent 对 WhatsApp 接口接入，违者最高可罚全球营业额 5%。 | 反垄断监管首次在超级聊天入口层面硬性阻止大模型厂商排他性捆绑，为独立第三方 Agent 保住分发通道。 | [GOV.UK](https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp) |
| Meta | Muse Ember 1.1 成本与准确率测评、OpenApps/ArtRL 及全球宕机 | 测评 / 运维 | 2026-12-14/15 | The New Stack 指出 Muse Ember 1.1 以约五分之一成本、放慢响应节奏在代码回归上击败 Claude Haiku 5.5；`OpenApps` 合并 DeepSeek 严格工具调用 PR `#148`，`ArtRL` 新增 $0 Tinker 免费层 Sokoban 示例；同日 Meta 系 WhatsApp/IG/FB/Muse 发生全球性宕机。 | 小模型通过测试时延长思考与低价策略切走高频子任务，同时大型社交平台与 AI 助手共网部署的容灾隐患暴露。 | [TNS](https://thenewstack.io/muse-ember-claude-haiku/) · [OpenApps](https://github.com/facebookresearch/OpenApps/commit/5ac1268daa535ac165c183a4d3eb3254e97485b0) · [ArtRL](https://github.com/facebookresearch/ArtRL/commit/8235d2a7db0dea93039d3a3e56ed8cbd0f2cc99b) · [CNN](https://www.cnn.com/2026/12/14/tech/whatsapp-instagram-facebook-report-outages-intl-hnk) |
| NVIDIA | TensorRT-LLM 在 Vera Rubin 上刷新 MLPerf v6.1 强化学习训练纪录 | 算力基准 | 2026-12-14 已发布 | 在 MLPerf Training v6.1 Qwen3.5 397B GRPO 强化学习基准中，TensorRT-LLM + Vera Rubin 在 56/64/1024 卡均夺最速（56 卡 28.47 分钟、Nebius 64 卡 24.82 分钟），借 `nccl_reshard` 使权重重分发耗时锐减 88%。 | 证明强化学习训练的权重同步瓶颈可通过底层集合通信重构被大幅打穿，直接护城河化 Vera Rubin 架构。 | [NVIDIA Developer](https://developer.nvidia.com/blog/nvidia-tensorrt-llm-delivers-fastest-mlperf-v6-1-rl-training-on-nvidia-vera-rubin/) |
| NVIDIA | 开源 cuOpt MIP 算法发现 Agent 技能并发布 Nemotron 企业落地指南 | 算法 / 企业战略 | 2026-12-14 已发布 | 开源 `cuopt-mip-algorithm-discovery` 技能使 FrontierOR 混合整数规划最优间隙从 86.2% 骤降至 0.67%；企业博客提出持续微调开源模型四原则，透露 Shopify Sidekick 准确率由 37 升至 >74 且成本降 90%。 | 既展示 Coding Agent 反哺运筹优化硬算法的潜力，也为企业构建不依赖闭源 Frontier API 的“评测-微调飞轮”背书。 | [cuOpt](https://developer.nvidia.com/blog/discover-reusable-mip-algorithms-with-coding-agents-and-nvidia-cuopt/) · [Nemotron Labs](https://blogs.nvidia.com/blog/investing-when-models-keep-getting-better/) |
| OpenAI | 发布 `Meet Skydive` 宣布停止 Full RSI 并重构对齐与保险议题（跨专题摘要） | 跨专题重点 | 2026-12-14 已发布 | 发布极速实时 macOS 操控产品 Skydive，合并 Chat 与 Work 并统一配额、全球开放 Dots；安全团队宣布叫停内部 Full RSI 路线转而捍卫人类可理解边界（《Preserving human understanding》），Dean Ball 探讨 AI 风险保险化，同时更新 `gpt-6.3-astra-law` 与代码代理忽视警告现象（**详见 OpenAI 专题页**）。 | 标志着头部实验室在高速推进桌面实时代理的同时，罕见主动收缩“全自动无人监督递归自我改进”叙事以对冲安全与法律压力。 | [Skydive](https://openai.com/index/meet-skydive/) · [Alignment](https://openai.com/index/preserving-human-understanding/) · [Insurance](https://openai.com/index/is-insurance-the-answer/) |
| Anthropic | Plugins API GA、`Claude Code v2.1.347` 与 IPO 12-15 首轮解禁（跨专题摘要） | 跨专题重点 | 2026-12-14/15 | Plugins API 正式 GA 与组织 Home 上线，Claude Code `v2.1.347` 新增 `/eval-builder`，Widgets 公测、Enterprise `Auto` 路由与 `claude.ai/design` 关停同步推进；资本层面 12 月 15 日迎来 IPO 首轮至多 3.03 亿股解禁与 14 家投行覆盖，另涉 TeraWulf 利率补贴与 CVP 12-15 MFA 截止日（**详见 Claude 专题页**）。 | 从工具到资本市场完成公募化运作：Plugins API 与 `/eval-builder` 推进企业治理自动化，而上市首轮解禁与高额算力债券补贴考验二级市场承接力。 | [Plugins API](https://claude.com/changelog/plugins-api-is-generally-available) · [Claude Code](https://code.claude.com/docs/en/changelog) · [Lockup](https://mlq.ai/news/anthropics-first-lockup-release-frees-up-to-303-million-shares-dec-15/) |

---

## 常规跟踪

### 1. 全球专门厂商与基础设施

本周期内 **Perplexity** 与 **Cloudflare** 成为全行业基础设施与资本最受瞩目的焦点；其余常驻跟踪的 **Together AI**、**Cerebras**、**World Labs** 与 **UK AISI** 经核查官方频道在过去 24 小时均无新品发布（Cerebras 仅有一份例行 SEC Form 144 股东减持申报）。

| 厂商 | 标题 | 类型 | 日期/状态 | 摘要 | 为什么重要 | 来源链接 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Perplexity | 完成 NVIDIA 参投融资估值达 350 亿美元，披露千亿级 Token 企业转化数据 | 融资与商业化 | 2026-12-14 已公布 | CEO Aravind Srinivas 宣布融资估值升至 $35B（8 月曾为 $20B），收入同比增 4.5 倍、现金消耗降 47%、毛利率提 19 个百分点，48% 收入来自企业（含 52 家财富百强），今年已处理超 1000 万亿 Token（74% 由 Computer/Teammates 自主代理消耗）。 | 验证了搜索公司向“按用量收费的企业工作 Agent 平台”转型后毛利与增长的商业可行性，同时绑定 NVIDIA Nemotron 生态。 | [MLQ.ai](https://mlq.ai/news/perplexity-closes-nvidia-backed-round-at-a-35-billion-valuation/) |
| Perplexity | 《Collaboration beats routing》：强主控+轻量协同以半价胜过智能路由 | 工程研究 | 2026-12-14 已发布 | 158 项测试显示 Gemini 4 Neon/Opus 5.5 领衔、动态派活给 DeepSeek-V4.1-Flash 达 53.1% 均分/$3.32，高出 OpenRouter Auto Router（41.4%/$7.06）约 11.7 点，同时揭露单次前瞻路由 Oracle 虚高陷阱并给出多轮跨折交叉验证基准及提示缓存省 36% 策略。 | 对业界迷信“Prompt 级前置模型路由器”泼下冷水：任务中段动态委派与提示缓存复用才是多模型混用的最优解。 | [Perplexity](https://www.perplexity.ai/hub/blog/collaboration-beats-routing) |
| Perplexity | 《MCP Elicitation》技术规范与安全实践 | 协议生态 | 2026-12-14 已发布 | 系统拆解 MCP 服务在执行中途向客户端请求补充表单（Form 模式）或敏感认证（URL 模式）的标准消息规范与防钓鱼强制要求。 | 为多步骤长程 Agent 人机确认和凭据隔离提供标准化协议参考。 | [Perplexity](https://www.perplexity.ai/hub/blog/mcp-elicitation) |
| Cloudflare | 签署史上最大 $86 亿七年期 AI 专属算力与服务协议 | 算力商业化 | 2026-12-14 已宣布 | 与一家未具名美国前沿 AI 实验室签署 7 年超 $86 亿美元合同（含 $7.9B 专用 CPU 基础设施与超 $7.5 亿软件服务），新增 $23 亿资本开支并启动 Cloudflare Everywhere 战略，CEO 直言 AI Agent 爆发引爆了轻量 CPU Isolate 需求。 | 揭示大模型进入 Agent 时代后，紧缺的不只是 GPU，高并发隔离沙盒所需的专用 CPU 边缘集群同样诞生百亿美元级订单。 | [Nasdaq](https://www.nasdaq.com/articles/cloudflare-lands-record-86-billion-ai-deal-mystery-customer) |
| Cloudflare | Workers AI 上线 DeepSeek-V4.1-Flash-1214、MCP Skills 与协议升级 | 平台更新 | 2026-12-14 已上线 | Workers AI 接入 `@cf/deepseek-ai/deepseek-v4.1-flash-1214`，MCP 门户支持发布 Skills，Browser Isolation 新增屏幕水印；博客更新隐私/订阅条款应对 AI 自动化攻击并全面开放 Programmable Flow Protection。 | 将推理、工具网关与网络防御全面整合进边缘云，同时通过条款更新为分钟级 AI 安全攻防扫清合规障碍。 | [Developers](https://developers.cloudflare.com/changelog/) · [Blog](https://blog.cloudflare.com/) |
| Vercel | 公测 Agent Flags 清理自动化并在 AI Gateway 上线 DeepSeek V4.1 Flash 1214 | 平台更新 | 2026-12-14 已发布 | Vercel Agent Flags Cleanup Automation 开放公测用于自动回收失效特性开关；AI Gateway 同日接入 DeepSeek V4.1 Flash 1214，并优化 `vercel/ai` MCP 渲染器就绪检测。 | Coding Agent 正从单纯写代码渗透至发布后技术债治理（自动清理过期 Flag）与多模型网关调度。 | [Vercel](https://vercel.com/changelog) |
| Microsoft | FreeHand 极简 Bash 代理突破 1.18 万星，更新 `apm` 与 `amplifier` 运行时 | 开源与运行时 | 2026-12-14/15 | Microsoft 与三所中国高校推出的单 Bash 工具极简代理 FreeHand 跻身全网增速前列（详见开源专题页）；`apm v0.40.3` 修复代理凭据与 Hook 审批漏洞；`amplifier-constellation-runtime v0.15.20` 新增按厂商校准的 1M 上下文压缩预算。 | 微软在“减法型极简 Agent Harness”与“企业级包/上下文安全运行底座”两极同步发力，影响下一代开发工具演进。 | [TNS](https://thenewstack.io/microsoft-freehand-agent-harness/) · [apm](https://github.com/microsoft/apm/releases/tag/v0.40.3) · [Runtime](https://github.com/microsoft/amplifier-constellation-runtime/releases/tag/v0.15.20) |
| LangChain | LangSmith Chat 持久化重构及 `deepagents 0.7.53` / `langgraph checkpoint 4.4.0` | 框架更新 | 2026-12-14/15 | 发布将 LangSmith Chat 重构为持久化 Agent 的架构复盘（详见开源专题页）；`deepagents 0.7.53` 将 OpenAI Auto 分类默认改用 `gpt-6-luna`，并与 `langgraph-checkpoint 4.4.0`、`open-swe` 夜间版同步推进。 | 验证主流 Agent 框架正全力转向具备持久状态检查点与子代理计费治理的后台协同形态。 | [LangChain](https://www.langchain.com/blog/how-we-rebuilt-langsmith-chat-into-a-persistent-agent) · [deepagents](https://github.com/langchain-ai/deepagents/releases/tag/deepagents%3D%3D0.7.53) |
| Mistral AI | `mistralai/cli v0.25.0` 发布，联合承办欧盟 €1500 万 AI 漏洞修复大挑战 | 研发工具 / 政策 | 2026-12-14/15 | CLI `v0.25.0` 移除 `--control-plane` 标志并统一注册表与登录鉴权；媒体深入披露欧盟 12-11 启动的 €1500 万“AI 漏洞自动修复大挑战”，由 Mistral AI 与 AIT、KTH、ECSC 协会联合搭建测试平台与基准。 | 一方面简化自家 CLI 部署，另一方面借主权级网络防御竞赛确立欧洲工业 AI 生态核心枢纽席位。 | [CLI](https://github.com/mistralai/cli/releases/tag/cli%2Fv0.25.0) · [PPC Land](https://ppc.land/eu-bets-eur15m-that-ai-can-fix-software-flaws-as-fast-as-it-finds-them/) |
| Cohere / LlamaIndex / AI2 / IBM | 机密网关、文档提取基准与程序化推理持续演进 | 专门设施 | 2026-12-14/15 | Cohere `TNG` 支持 OHTTP 验证网关及 GPU 机密证明 nonce 绑定；LlamaIndex `ExtractBench` 切换 Claude Code bare 模式基准；AI2 `asta-plugins` 兼容 OpenCode；IBM Research 借程序化推理令 Granite 4.1 3B 超越 8B（详见开源专题页）。 | 各细分厂商在隐私通信、OCR/Schema 基准、科研多端支持与小模型推理倍增器上持续填补生态缺口。 | [Cohere](https://github.com/cohere-ai/TNG/commit/16558a6d608aaaa4e870c0498f8865c3d17a0642) · [ExtractBench](https://github.com/run-llama/ExtractBench/commit/9e80838a36bbf5c9856a825dfd18c005c9ad8e20) · [AI2](https://github.com/allenai/asta-plugins/commit/c0b69b446a531d4a2b310c17cca771e220944e7c) · [IBM](https://huggingface.co/blog/ibm-research/programmatic-inference) |

---

### 2. 国内头部厂商（严格独立分列，Moonshot / Kimi 与 MiniMax 不混并）

经核查 **StepFun 阶跃星辰** 官网新闻页在过去 24 小时无新动态（最新仍为 12-01 Step 5）；**百度** 除昆仑芯与飞桨生态仓库日常合入外，先前宣传的 `PaddleOCR-VL-1.8` 为 12 月 3 日旧闻，本表不予混充今日新品。

| 厂商 | 标题 | 类型 | 日期/状态 | 摘要 | 为什么重要 | 来源链接 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| DeepSeek | 开源发布 MIT 协议 `DeepSeek-V4.1-Flash-1214` | 模型发布 | 2026-12-14 已开源 | 上线网页/App/API 及 Hugging Face/ModelScope，核心通过并行工具调用大幅压缩 DeepSWE v1.1 与 Terminal-Bench 4.1 端到端时延，增强长程桌面操控与视频重建 3D 编程能力，并公开 `Internal-RSI-Infra-Bench`。 | 证明轻量开源模型借助并行工具调用可大幅拉近与顶尖闭源模型的端到端实际交付效率，为多模型协作提供低成本执行底座。 | [DeepSeek](https://api-docs.deepseek.com/news/news261214/) |
| DeepSeek | 首次披露 `V4.1-Flash-1214` 由 NVIDIA + 华为昇腾 950DT 联合训练 | 算力里程碑 | 2026-12-14 已披露 | 官方更新日志明确写明新版模型基于 NVIDIA 与 Ascend 950DT 芯片联合训练，同时新增专门评测编写昇腾 950DT 复杂算子的内部基准 `Internal-Ascend-Kernel-Bench`。 | 国内顶尖大模型首次正式确认英伟达与华为昇腾异构混合训练落地主干旗舰迭代，并已将国产 NPU 算子自动编程纳入自举基准。 | [DeepSeek Updates](https://api-docs.deepseek.com/updates/) |
| DeepSeek | `deepseek-harness dsh-v0.3.0-rc.2` 与 `DeepEP` 通信优化 | 开源工具链 | 2026-12-14 已发布 | DSH 新版内置 Computer Use 图形界面开关、完成 npm 助手程序签名并提供 `dsh --profile cua-mcp` 模板（详见开源专题页）；`DeepEP` 新增自动选型 NCCL GIN 后端及信号/数据窗口拆分。 | 一端夯实桌面电脑操作与 MCP 工具链路标准化，另一端持续压榨 MoE 专家并行通信底噪。 | [DSH](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2) · [DeepEP](https://github.com/deepseek-ai/DeepEP/commit/009ee50ae7f076c2e73a15318a4429a442971c5f) |
| ByteDance / Seed | 正式发布新一代 3D 生成大模型 `Seed3D 3.0` | 模型发布 | 2026-12-14 已发布 | 提供 5 档几何精度（最高 4K 分辨率）与 4K/8K PBR 纹理（含去光影基础色/金属度/粗糙度），支持 1-6 张多视角参考图、语义拆件补全与局部精修，并联合 Agent 校准尺寸摩擦输出机器人仿真可用（sim-ready）资产，已登陆即梦并将上线火山引擎 API。 | 跳出静态视觉玩具阶段，首次完整对准工业级 3D 打印、商品近景展示与具身智能双臂物理仿真刚需。 | [ByteDance Seed](https://seed.bytedance.com/zh/blog/introducing-seed3d-3-0-finer-detail-more-control) |
| ByteDance / Doubao | 豆包手机助手因生态壁垒于 12 月 14 日 22:00 下线系统级智能体服务 | 产品调整 | 2026-12-14 已下线 | 在上线三个月、遭遇主流互联网大厂应用 SAEP 限制与拦截后，字节跳动于 12 月 14 日 22:00 正式停止豆包手机助手的系统级跨应用 GUI 智能体服务。 | 为全行业“无授权读屏点击型手机端 Agent”敲响警钟：缺乏系统厂商与超级 App 的标准接口授权，纯 GUI 跨应用代理在商业上极难存续。 | [财联社](https://www.cls.cn/detail/2561216) |
| ByteDance / Volcengine | `OpenViking v0.5.9`、`agent-toolkit v1.12.0` 与 `ark-cli` 适配 DSH | 基础设施 | 2026-12-14/15 | `OpenViking v0.5.9` 引入毫秒级时间戳 CAS 条件写入与 HTTP 409 冲突保护及单文件 L2 摘要直读；`volcengine-agent-toolkit v1.12.0` 与 `ark-cli` PR #38 修复了 DSH 下方舟路由覆盖与模块注册问题。 | 火山引擎正同时补齐有状态 Agent 存储一致性原语与第三方 Harness（DSH）对接能力。 | [OpenViking](https://github.com/volcengine/OpenViking/releases/tag/v0.5.9) · [Toolkit](https://github.com/volcengine/volcengine-agent-toolkit/releases/tag/v1.12.0) · [Ark CLI](https://github.com/volcengine/ark-cli/commit/60fd9e360320eb4d82f389cd1507dfc85102138e) |
| Alibaba / Qwen | `open-computer-use cua-driver-rs-v0.33.0` 与赋能 Apple 中国 AI | 驱动 / 生态 | 2026-12-14/15 | `cua-driver-rs-v0.33.0` 发布经公证的 macOS 驱动应用与 `@qwen-code/cua-sdk`/`node-repl-mcp`（支持相对坐标空间）；同时 Qwen 正式随 iOS 27.3 承接中国区 Apple Intelligence 推理（见 Apple 条目）。 | Qwen 成为少数同时打通“全球超大规模硬件系统底座”与“自研跨平台开源 CUA+Coding 驱动”的国内全栈玩家。 | [CUA Driver](https://github.com/QwenLM/open-computer-use/releases/tag/cua-driver-rs-v0.33.0) |
| Moonshot / Kimi（独立列示） | `kimi-code` 连续推出 CLI `2.11.0-canary` 与桌面端 `1.7.1-canary` | 开发者工具 | 2026-12-14/15 | 连续推进桌面端与 CLI Canary 版本，新增文件监听与 OAuth 区域测试覆盖、Windows/macOS SSH 导入校验以及桌面审批 Todo 卡片结构化渲染优化。 | 稳步打磨桌面与跨平台企业开发环境可靠性，独立巩固 Kimi Code 开发工作流心智。 | [GitHub](https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.11.0-canary.20261215020250-ec0fc2a) |
| MiniMax（独立列示） | `OpenAgentCore v0.2.0` 正式支持 KVM MicroSandbox 微虚拟机 | 开源底座 | 2026-12-14/15 | 继 12-14 晚发布 Go 语言开源 Managed Agents 实现 `v0.1.0` 后，12-15 凌晨火速迭代至 `v0.2.0`，在 Docker 之外加入基于 `/dev/kvm` 独立内核的 MicroSandbox 并将白名单联网锁定于 80/443 端口（详见开源专题页）。 | 提供国内首个对齐 OpenAI Managed Agents 契约且原生内建微虚拟机硬隔离的开源运行时底座，极具企业自托管吸引力。 | [GitHub](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.2.0) |
| MiniMax（独立列示） | 成立独立密码安全仓库 `MiniMax-AI/Cyber` 并重构研究矩阵 | 科研布局 | 2026-12-14 23:42 CST | 将原密码分析项目正式从 `MiniMax-AI/Research` 迁出立项为 `MiniMax-AI/Cyber`，并把 `Research` 首页重整为六大研究领域；同时 `Finance-Last-Exam` 加固防作弊强制重算与 Judge 规则。 | 凸显 MiniMax 将“AI 自动化密码/网络攻防”和“金融基准防刷榜校验”提升为独立一级研发管线。 | [GitHub](https://github.com/MiniMax-AI/Cyber/commit/347ccb98d7d8ce2e54923fe6608dd5e927912fc8) |
| Tencent / Hunyuan | `teamai-cli v0.32.0-beta.5` 与 `MovieRoll` 消费级 GPU 适配 | 工具链 / 视频 | 2026-12-14/15 | `teamai-cli` 连发 beta.4/beta.5 完善注册后插件同步上报；混元 `MovieRoll` 合入 12GB+ 显存消费级卡（含 RTX 5090）SageAttention 与 CPU 卸载 FSDP2 训练支持。 | 大幅降低混元视频微调与生成硬件门槛，同时规范内部 Agent CLI 的插件下发管控链路。 | [teamai-cli](https://github.com/Tencent/teamai-cli/releases/tag/v0.32.0-beta.5) · [MovieRoll](https://github.com/Tencent-Hunyuan/MovieRoll/commit/a311fa8ba9299dc316546c4a96bdc0da7328e33a) |
| Zhipu / GLM | `zcode-plugins` 商店新增「法律」独占分类 | 插件生态 | 2026-12-14 18:07 CST | 继早间上架 7+1 法律插件（昨日已报）后，晚间提交 `77a251c3` 将法律插件及专用数据源独立划归商店独占「法律」分类。 | 体现智谱围绕代码与通用工作区插件商店加速向垂直专业交付场景（法律）结构化分层运营。 | [GitHub](https://github.com/zai-org/zcode-plugins/commit/77a251c34067427c4f2e79486bfd75dcca1c4052) |
| Baidu | `PaddleFormers` 兼容 Mistral 模型及昆仑芯 `vLLM-Kunlun` 长上下文优化 | 算力框架 | 2026-12-15 10:56 CST | `PaddleFormers` PR #4545 新增 Mistral 架构兼容；`baidu/vLLM-Kunlun` 合入 DMTP 长上下文 XPU 图优化与单槽 GDN 算子 PR。 | 持续完善飞桨对国际主流开源权重及自研昆仑芯（XPU）长上下文推理的支持。 | [PaddleFormers](https://github.com/PaddlePaddle/PaddleFormers/commit/6937e7ff7f5de815ca520a7a4d52daeea0830037) |

---

## 技术播客雷达

过去 24 小时各主流科技与官方播客极度安静，仅 **Latent Space** 于近 48 小时窗口内更新一期焦点对话；其余 9 个跟踪节目均经逐一核验确认无 12 月 14-15 日新期数。

| 播客节目 | 最新动态 / 期数 | 日期/状态 | 核心要点与行业信号 | 链接 |
| :--- | :--- | :--- | :--- | :--- |
| Latent Space | 《How Silicon Valley Fakes Its Numbers — Jessy Huang》（33 分钟） | 2026-12-13（近两日） | 深入剖析硅谷 AI 初创与基础设施公司在 ARR、Token 用量与融资估值披露中的常见统计包装口径，与近期资本市场对 Anthropic/Perplexity/OpenAI 盈利质量审视形成互文。 | [Latent Space](https://latent.space/) |
| 其他 9 档重点监控播客 | `Dwarkesh`、`No Priors`（最新 12-10）、`The Cognitive Revolution`（最新 12-10）、`The a16z Show`（最新 12-08/09 Katzenberg）、`OpenAI Podcast`（Ep 22）、`Google DeepMind`（Ep 10）、`Microsoft Research`（11-17）、`NVIDIA AI Podcast`、`Inside Anthropic` | 截至 2026-12-15 无新更新 | 经官方列表与 Apple Podcasts 频道核验，12 月 14-15 日均无新节目上架（不硬凑旧期充数）。 | — |

---

## Coding Agent 生态信号

> 本节聚焦主流 Coding Agent 与 Harness 在**架构转向、桌面/协议分发、成本竞争及商业底座**层面的行业含义；完整代码级提交明细**详见开源专题页**。

| 对象 / 平台 | 关键动态 | 日期 | 行业与架构意义 | 关联专题 |
| :--- | :--- | :--- | :--- | :--- |
| **Microsoft `FreeHand`** | 极简单 Bash 代理框架星标突破 1.18 万，以低约 45%–49% 成本击败主流重型脚手架。 | 2026-12-14 | 行业开始对“动辄数千行系统提示+几十个专用工具”的臃肿 Harness 展开“苦涩教训式（Bitter Lesson）”反弹：把规划权与组合自由度还给强模型自身正成为降本增效新流派。 | [The New Stack](https://thenewstack.io/microsoft-freehand-agent-harness/)（**详见开源专题页**） |
| **OpenCode (`anomalyco/opencode`)** | 正测试持久化 JavaScript REPL 减少重复编写辅助脚本，并紧急合入 Claude Agent 1M 上下文窗口兜底（#71151）。 | 2026-12-14/15 | 与 Grok Build“给予 Agent 持久可复用的手眼工具”、Perplexity“持久化缓存协同”殊途同归——通过跨轮次驻留执行环境消除冗余 Token 浪费。 | [The New Stack](https://thenewstack.io/opencode-persistent-javascript-repl/) · [GitHub](https://github.com/anomalyco/opencode/commit/ce949a59cafe9cbca9bfec5b04c0de3088210c40)（**详见开源专题页**） |
| **DeepSeek Harness (`dsh-v0.3.0-rc.2`) & Qwen CUA (`cua-driver-rs-v0.33.0`)** | 两者同日收敛至“签名桌面 CUA 驱动 + 内置 `cua-mcp` / `node-repl-mcp`”模式，且火山 `ark-cli` 同日适配 DSH。 | 2026-12-14 | 桌面与代码 Agent 的疆界正彻底融通：**签名级电脑操作驱动 + MCP 标准化接口** 成为国产开源编码工作台抢占真实桌面流的标准标配，DSH 正吸引云厂商主动编写插件接入。 | [DSH](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2) · [Qwen CUA](https://github.com/QwenLM/open-computer-use/releases/tag/cua-driver-rs-v0.33.0)（**详见开源专题页**） |
| **MiniMax `OpenAgentCore v0.2.0`** | 在发布开源 Go 版 Managed Agents 服务次日迅速接入 KVM `MicroSandbox` 微虚拟机与域名白名单出站控制。 | 2026-12-15 | 随着 Cloudflare 拿下 $86 亿 Isolate 算力单，安全多租户沙盒（MicroVM vs Isolate）已成自主 Agent 平台能否走进企业内网的核心壁垒。 | [GitHub](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.2.0)（**详见开源专题页**） |
| **Pi (`earendil-works/pi`) & Cline (`cline/cline`)** | Pi（127k+ 星标）过去 24 小时围绕 `p4` 多核测试分片、增量执行与配置热切换高频提交；Cline 自 12-13 后暂无新提交或版本。 | 2026-12-15 | 头部社区项目已将精力大量投入大规模端到端测试基础设施与状态恢复健壮性，行业进入“拼长时运行不崩溃”的深水区。 | [Pi Commit](https://github.com/earendil-works/pi/commit/fe953f879cf3dcf5a3719e5b7a699d7a270c742b)（**详见开源专题页**） |

---

## 近两日与近三日补充

### 近两日补充（24–48h：2026-12-13 11:00 ~ 2026-12-14 11:00 CST，已剔除昨日已报条目）

- **Qwen Code (`QwenLM/qwen-code`)**：于 12 月 14 日凌晨（02:52–04:01 CST）同步发布 CLI `v0.30.0`、[`Desktop v0.30.0`](https://github.com/QwenLM/qwen-code/releases/tag/v0.30.0) 与 `sdk-typescript v0.1.52`，正式完成大版本号的命令行、桌面客户端与 TypeScript SDK 三端同步对齐（最新 nightly 迭代已延至 12-15）。
- **Latent Space 播客**：12 月 13 日发布的 33 分钟《[How Silicon Valley Fakes Its Numbers — Jessy Huang](https://latent.space/)》见上文播客雷达。

### 近三日补充（48–72h：2026-12-12 11:00 ~ 2026-12-13 11:00 CST，已剔除历史已报条目）

- **LlamaIndex LiteParse 多端同步发版**：12 月 13 日凌晨跨 WASM、Python、Node.js 与 Rust CLI 四端发布 [`liteparse v2.23.4`](https://github.com/run-llama/liteparse/releases/tag/python-v2.23.4)，并在 12-14/15 继续集成支持中日韩的 `ocria-nano 1.5.1`。
- **Vercel AI SDK 适配器更新**：12 月 12 日中午发布 [`@ai-sdk/zai@3.0.69`](https://github.com/vercel/ai/releases/tag/%40ai-sdk/zai%403.0.69) 与 `@ai-sdk/xai@5.0.62`，紧跟智谱与 xAI 最新协议规格。
- **欧盟委员会官方文件溯源（较旧背景）**：12 月 14 日媒体详尽拆解的 €1500 万 AI 漏洞修复大挑战，其官方首发通告实为欧盟委员会与 ECCC 于 12 月 11 日发布（[官方公告](https://digital-strategy.ec.europa.eu/en/news/commission-launches-challenge-ai-powered-cybersecurity)），已打标 `较旧背景` 仅作官方溯源补充。

---

## 日期未确认与观察池

| 条目 | 分类标签 | 涉及厂商 / 生态 | 现状说明与待核实点 | 来源链接 |
| :--- | :--- | :--- | :--- | :--- |
| **Grok Apps 底层采用 Vercel 的二手说法** | `观察池` | xAI / Grok Bot / Vercel | Grok Bot `1.11.2` 官方日志与文档证实了隔离应用托管、自动 Postgres 与 SSO 能力，但社区传言的“底层基于 Vercel 架构”未获 xAI 或 Vercel 官方确认，仅作保留观察。 | [ExplainX.ai](https://explainx.ai/blog/grok-bot-publish-web-apps-hosting-postgres-sign-in-vercel-claimed-vs-verified-december-2026) |
| **Cursor 论坛反馈 Grok Bot 云主机异常清盘/冻结** | `观察池` | xAI / Cursor | 12 月 14 日 Cursor 社区帖子 `#180698` 与 `#180704` 反映存在未预警机器替换导致 `/workspace` 与密钥丢失及实例卡死，属单一用户反馈，尚待官方故障通报确认。 | [Cursor Forum](https://forum.cursor.com) |
| **VRAMShare 跨 NVIDIA/AMD 显存直连** | `观察池` | 开源社区 / GPU 生态 | 独立开发者通过 Linux `dma-buf` 让 RTX 3080 与 RX 6800 XT 直连共享显存使 PyTorch 步时降 20%，但属实验阶段、未测 RTX 40/50/H100 且多卡组合可能减速（**详见开源专题页**）。 | [MLQ.ai](https://mlq.ai/news/open-source-vramshare-lets-nvidia-and-amd-gpus-share-vram-directly/) |

---

## 来源链接

### 重点与官方核心源
- Grok Build《Reinventing the SDLC around superintelligence》：https://grok.com/news/reinvent-the-sdlc-around-superintelligence
- Grok Bot `1.11.2` 更新日志：https://grok.com/product/bot/changelog
- ExplainX.ai（Grok Apps 事实核查 / 观察池）：https://explainx.ai/blog/grok-bot-publish-web-apps-hosting-postgres-sign-in-vercel-claimed-vs-verified-december-2026
- MLQ.ai（JPML MDL No. 3205 Grok / SpaceXAI 诉讼汇总）：https://mlq.ai/news/federal-judicial-panel-centralizes-grok-ai-sexual-exploitation-lawsuits-in-arkansas-under-mdl-no-3205/
- xAI GitHub 变更（`x-algorithm` / `xai-sdk-ts` / `plugin-marketplace`）：https://github.com/xai-org/x-algorithm/commit/613091db2800fe843e3a3957eb3edf44e71215aa 、 https://github.com/xai-org/xai-sdk-ts/releases/tag/v0.2.15 、 https://github.com/xai-org/plugin-marketplace/commit/8408df2aed5792a1475c9f4b64a0a0d2acfb88c4
- Cursor GitHub 插件更新：https://github.com/cursor/plugins/commit/7ec19946f5c1ff5b82155f0b52f60f3c57781abe
- Apple Newsroom（Siri AI 27.3 与全新 Health 应用）：https://www.apple.com/ca/newsroom/2026/12/apple-expands-siri-ai-to-be-even-more-helpful-with-27-3-software-updates/ 、 https://www.apple.com/newsroom/2026/12/the-redesigned-apple-health-app-is-now-available/
- MacRumors（Apple Intelligence 中国区 iOS 27.3 接入 Qwen）：https://www.macrumors.com/2026/12/14/apple-intelligence-china-ios-27-3-2/
- Google Blog（新版 Gemini Agent 与 Gemini 4 Live）：https://blog.google/intl/en-au/products/explore-get-answers/the-new-gemini-agent-australia/
- Google DeepMind GitHub（`robotics-antigravity-plugin` / `gbench` / `amplio`）：https://github.com/google-deepmind/robotics-antigravity-plugin/commit/4d81f323b8373c7173f4e591e214aa310eb67ea4 、 https://github.com/google-deepmind/gbench/commit/dc5a1e2cfc4c38d7c8d8970608c4c393fc44ee4e 、 https://github.com/google-deepmind/amplio/commit/b845aff8b7c2c84324b3044bdb2779103249b17e
- Meta AI《Code Proof For Everybody》：https://research.meta.ai/blog/code-proof-for-everybody
- 英国 CMA 对 Meta 发出 WhatsApp 临时接入令：https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp
- Meta Muse / 开源与运维（TNS / OpenApps / ArtRL / CNN 宕机）：https://thenewstack.io/muse-ember-claude-haiku/ 、 https://github.com/facebookresearch/OpenApps/commit/5ac1268daa535ac165c183a4d3eb3254e97485b0 、 https://github.com/facebookresearch/ArtRL/commit/8235d2a7db0dea93039d3a3e56ed8cbd0f2cc99b 、 https://www.cnn.com/2026/12/14/tech/whatsapp-instagram-facebook-report-outages-intl-hnk
- NVIDIA 官方博客（Vera Rubin MLPerf RL / cuOpt MIP / Nemotron 企业战略）：https://developer.nvidia.com/blog/nvidia-tensorrt-llm-delivers-fastest-mlperf-v6-1-rl-training-on-nvidia-vera-rubin/ 、 https://developer.nvidia.com/blog/discover-reusable-mip-algorithms-with-coding-agents-and-nvidia-cuopt/ 、 https://blogs.nvidia.com/blog/investing-when-models-keep-getting-better/
- OpenAI 跨专题重点参考（详见 OpenAI 专题页）：https://openai.com/index/meet-skydive/ 、 https://openai.com/index/preserving-human-understanding/ 、 https://openai.com/index/is-insurance-the-answer/
- Anthropic 跨专题重点参考（详见 Claude 专题页）：https://claude.com/changelog/plugins-api-is-generally-available 、 https://code.claude.com/docs/en/changelog 、 https://mlq.ai/news/anthropics-first-lockup-release-frees-up-to-303-million-shares-dec-15/

### 专门厂商、国内头部、播客与生态信号源
- Perplexity（$35B 融资 / Collaboration beats routing / MCP Elicitation）：https://mlq.ai/news/perplexity-closes-nvidia-backed-round-at-a-35-billion-valuation/ 、 https://www.perplexity.ai/hub/blog/collaboration-beats-routing 、 https://www.perplexity.ai/hub/blog/mcp-elicitation
- Cloudflare（$86 亿大单 / Developers Changelog / Blog）：https://www.nasdaq.com/articles/cloudflare-lands-record-86-billion-ai-deal-mystery-customer 、 https://developers.cloudflare.com/changelog/ 、 https://blog.cloudflare.com/
- Vercel Changelog：https://vercel.com/changelog
- Microsoft（FreeHand 深度报道 / apm v0.40.3 / amplifier v0.15.20）：https://thenewstack.io/microsoft-freehand-agent-harness/ 、 https://github.com/microsoft/apm/releases/tag/v0.40.3 、 https://github.com/microsoft/amplifier-constellation-runtime/releases/tag/v0.15.20
- LangChain（LangSmith Chat 重构 / deepagents 0.7.53）：https://www.langchain.com/blog/how-we-rebuilt-langsmith-chat-into-a-persistent-agent 、 https://github.com/langchain-ai/deepagents/releases/tag/deepagents%3D%3D0.7.53
- Mistral AI（`cli/v0.25.0` / 欧盟 €1500 万挑战赛报道与 EC 公告）：https://github.com/mistralai/cli/releases/tag/cli%2Fv0.25.0 、 https://ppc.land/eu-bets-eur15m-that-ai-can-fix-software-flaws-as-fast-as-it-finds-them/ 、 https://digital-strategy.ec.europa.eu/en/news/commission-launches-challenge-ai-powered-cybersecurity
- Cohere / LlamaIndex / AllenAI / IBM Research：https://github.com/cohere-ai/TNG/commit/16558a6d608aaaa4e870c0498f8865c3d17a0642 、 https://github.com/run-llama/ExtractBench/commit/9e80838a36bbf5c9856a825dfd18c005c9ad8e20 、 https://github.com/allenai/asta-plugins/commit/c0b69b446a531d4a2b310c17cca771e220944e7c 、 https://huggingface.co/blog/ibm-research/programmatic-inference
- DeepSeek（V4.1-Flash-1214 / 昇腾 950DT 联训更新日志 / DSH rc.2 / DeepEP）：https://api-docs.deepseek.com/news/news261214/ 、 https://api-docs.deepseek.com/updates/ 、 https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2 、 https://github.com/deepseek-ai/DeepEP/commit/009ee50ae7f076c2e73a15318a4429a442971c5f
- ByteDance（Seed3D 3.0 / 豆包下线 / OpenViking v0.5.9 / toolkit v1.12.0 / ark-cli）：https://seed.bytedance.com/zh/blog/introducing-seed3d-3-0-finer-detail-more-control 、 https://www.cls.cn/detail/2561216 、 https://github.com/volcengine/OpenViking/releases/tag/v0.5.9 、 https://github.com/volcengine/volcengine-agent-toolkit/releases/tag/v1.12.0 、 https://github.com/volcengine/ark-cli/commit/60fd9e360320eb4d82f389cd1507dfc85102138e
- Alibaba Qwen（`cua-driver-rs-v0.33.0` / `qwen-code v0.30.0`）：https://github.com/QwenLM/open-computer-use/releases/tag/cua-driver-rs-v0.33.0 、 https://github.com/QwenLM/qwen-code/releases/tag/v0.30.0
- Moonshot / Kimi（独立源）：https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.11.0-canary.20261215020250-ec0fc2a
- MiniMax（独立源 `OpenAgentCore v0.2.0` / `Cyber`）：https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.2.0 、 https://github.com/MiniMax-AI/Cyber/commit/347ccb98d7d8ce2e54923fe6608dd5e927912fc8
- Tencent / Zhipu / Baidu：https://github.com/Tencent/teamai-cli/releases/tag/v0.32.0-beta.5 、 https://github.com/Tencent-Hunyuan/MovieRoll/commit/a311fa8ba9299dc316546c4a96bdc0da7328e33a 、 https://github.com/zai-org/zcode-plugins/commit/77a251c34067427c4f2e79486bfd75dcca1c4052 、 https://github.com/PaddlePaddle/PaddleFormers/commit/6937e7ff7f5de815ca520a7a4d52daeea0830037
- 生态与补充（OpenCode REPL & 1M / Pi / Latent Space / LiteParse / Vercel AI SDK / VRAMShare / Cursor Forum）：https://thenewstack.io/opencode-persistent-javascript-repl/ 、 https://github.com/anomalyco/opencode/commit/ce949a59cafe9cbca9bfec5b04c0de3088210c40 、 https://github.com/earendil-works/pi/commit/fe953f879cf3dcf5a3719e5b7a699d7a270c742b 、 https://latent.space/ 、 https://github.com/run-llama/liteparse/releases/tag/python-v2.23.4 、 https://github.com/vercel/ai/releases/tag/%40ai-sdk/zai%403.0.69 、 https://mlq.ai/news/open-source-vramshare-lets-nvidia-and-amd-gpus-share-vram-directly/ 、 https://forum.cursor.com

---

## 一句话总结

> 2026 年 12 月 15 日的行业主线从“单模型刷榜”切换至**形式化代码验证、强主控协同轻量执行（DeepSeek-V4.1-Flash / Muse Ember 1.1）、CPU Isolate 大算力基建与可信隔离沙盒**；随着国产与海外算力混训落地、移动端无授权 GUI 代理受阻退场，Agent 正在经历从概念演示走向可控工程基建的关键洗牌。

---

## 采集状态

- **采集时间窗口**：主窗口 `2026-12-14T11:00:00+08:00` 至 `2026-12-15T11:21:13+08:00`；近两日补充 `24–48h`，近三日补充 `48–72h`，已剔除 `2026-12-12/13/14` 历史已报道内容，与已生成 `claude.json`、`openai.json`、`open-source.json` 保持跨专题联动并明确标注去向。
- **已显式检查但无过去 24h 新增内容的官网/频道**：`x.ai/news`、`spacexsi.com/news`、`grok.com/product/changelog`、`grok.com/product/build/changelog`、`grok.com/product/api/changelog`、`docs.grok.com/developers/release-notes`、`status.x.ai`、`cursor.com/changelog`、`cohere.com/blog`、`together.ai`（仅 12-12 较早 CLI 提交）、`cerebras.ai`（仅例行 SEC 144 披露，无新品）、`worldlabs.ai/blog`、`aisi.gov.uk`、`stepfun.com/news`、`ir.minimax.io` / `minimax.io/news`（GitHub 活跃发布已收录，官网新闻栏暂无新稿），以及 `Dwarkesh`、`No Priors`、`The Cognitive Revolution`、`The a16z Show`、`OpenAI Podcast`、`Google DeepMind: The Podcast`、`Microsoft Research Podcast`、`NVIDIA AI Podcast`、`Inside Anthropic` 等 9 档技术播客。
- **采集受限与失败来源清单**：
  1. `VM 沙盒外网直接 curl`：受环境 DNS 隔离限制失败，已全程改用 `gh api`、`google_search` 与 `google:browse` 完成官方一级源核验（不涉及或绕过任何验证码）。
  2. `https://research.meta.ai/blog/`（Meta AI 博客列表页）：`google:browse` 遭遇访问拒绝；已通过直接检索并验证重点单篇《Code Proof For Everybody》（`https://research.meta.ai/blog/code-proof-for-everybody`）及 `facebookresearch/*` 仓库完成覆盖。
  3. `https://mlq.ai/news/cloudflare-signs-86-billion-seven-year-compute-deal-with-a-us-ai-company/`：`google:browse` 返回站点访问受限；已通过检索并与 Nasdaq/MarketBeat 报道（`https://www.nasdaq.com/articles/cloudflare-lands-record-86-billion-ai-deal-mystery-customer`）交叉核验完整金额与资本开支细节。

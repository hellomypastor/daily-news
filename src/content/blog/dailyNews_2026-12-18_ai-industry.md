---
title: "主流 AI / Agent 厂商技术动态日报"
date: "2026-12-18T00:00:00+08:00"
updatedAt: "2026-12-18T11:12:00+08:00"
description: "主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredTitle: "Introducing EmbeddingGemma for Biomedicine"
featuredUrl: "https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/"
featuredSummary: "基于 Gemma 4 推出面向医疗生物医学的 740M 模块化多模态嵌入模型，覆盖临床文本、医疗影像与单细胞数据，在 32/33 项基准领先并支持医院本地/端侧离线 RAG。 主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredPublishedAt: "2026-12-17"
featuredTags: ["Google","DeepMind","Health AI","Open Model"]
featuredImage: "https://storage.googleapis.com/gweb-uniblog-publish-prod/original_images/FINAL__2_-__A__BLOG-IMG__EmbeddingGemma-Biomedicine.png"
featuredImageAlt: "Google DeepMind 发布面向生物医学的轻量级多模态嵌入模型 EmbeddingGemma for Biomedicine"
featuredImageCaption: "Google DeepMind 于 12 月 17 日发布开源生物医学多模态嵌入模型 EmbeddingGemma for Biomedicine（来源：Google Blog）。"
tags:
  - "观察池"
  - "较旧背景"
  - "近两日补充"
  - "邻近信号"
  - "平头哥"
  - "日期未确认"
  - "未确认"
  - "显式必检"
  - "详见 Claude 专题页"
  - "详见 OpenAI 专题页"
  - "详见开源专题页"
  - "巡检无新增"
  - "a16z"
  - "A2A"
  - "ADK"
  - "Agent"
  - "Agent Commerce"
  - "Agent Engineering"
  - "Agent Harness"
  - "Agent Memory"
  - "Agent Security"
  - "Agentic AI"
  - "AI"
  - "AI Chatbots"
  - "AI for Biology"
  - "AI for Science"
  - "AI Gateway"
  - "AI Infrastructure"
  - "AI Video"
  - "Alibaba"
  - "Anthropic"
  - "Apple"
  - "Artifacts"
  - "Ascend 950DT"
  - "Audio AI"
  - "Automotive AI"
  - "AWS"
  - "Baidu"
  - "Benchmark"
  - "ByteDance"
  - "CCCL"
  - "China AI"
  - "CLI"
  - "Cloudflare"
  - "Coding Agent"
  - "Cohere"
  - "Compliance"
  - "Computer Use"
  - "Copilot"
  - "Crusoe"
  - "CUDA"
  - "DeepMind"
  - "DeepSeek"
  - "Design AI"
  - "Diffusion"
  - "Document AI"
  - "Document Parsing"
  - "Enterprise"
  - "Enterprise Agent"
  - "Epochal"
  - "Finance AI"
  - "Fine-Tuning"
  - "FTC"
  - "GitHub"
  - "GitHub Copilot"
  - "GKE"
  - "GLM"
  - "Google"
  - "Google Cloud"
  - "Grok"
  - "Grok Bot"
  - "Grok Build"
  - "HappyWan"
  - "Health AI"
  - "Hugging Face"
  - "Industry"
  - "Inference"
  - "Infrastructure"
  - "Kimi"
  - "KV Cache"
  - "LangChain"
  - "Latent Space"
  - "LiteRT"
  - "LlamaIndex"
  - "Market"
  - "MCP"
  - "Meta"
  - "Microsoft"
  - "MiniMax"
  - "Mistral"
  - "Moonshot"
  - "Multimodal"
  - "NeMo Relay"
  - "Nemotron"
  - "No Priors"
  - "NVIDIA"
  - "Observability"
  - "OCR"
  - "On-Device AI"
  - "Ontology"
  - "Open Model"
  - "Open Source"
  - "Open Weight"
  - "OpenAgentCore"
  - "OpenAI"
  - "OpenCode"
  - "OpenRouter"
  - "OpenShell"
  - "Perplexity"
  - "Physical AI"
  - "Pi Coding Agent"
  - "Podcast"
  - "Policy"
  - "Post-Quantum"
  - "Qwen"
  - "RAG"
  - "Realtime Voice"
  - "Regulation"
  - "Reinforcement Learning"
  - "Research"
  - "Sandbox"
  - "SDK"
  - "Security"
  - "Simulation"
  - "SIP"
  - "Sovereign AI"
  - "StepFun"
  - "Stripe"
  - "Tencent"
  - "TensorRT"
  - "The Cognitive Revolution"
  - "Thinking Machines Lab"
  - "Trends"
  - "Vercel"
  - "Voice Agent"
  - "Volcengine"
  - "xAI"
  - "Zhipu"
---

## 今日总览

在 `Asia/Shanghai` 2026-12-17 11:00 至 2026-12-18 11:00 核心 24 小时采集窗口内，海外与国内 AI 厂商的发布重心集中于**轻量化开源前沿模型、全双工实时语音交互、Coding Agent 架构重构（Harness）以及主权/企业级安全治理**：

1. **前沿模型与实时交互突破**：Mistral AI 联合 NVIDIA 基于 DSX AI Factory 发布 **Mistral 5 Nano（95B/7B 激活）与 Flash（422B/24B 激活）** 开放权重模型；Thinking Machines Lab 开放 **Inkling Interaction** 全双工实时音视频交互预览与候补 API；Meta AI 发布 **Muse Realtime Voice** 实时语音委托模型并开源 12 轨音乐分离模型 **DeFormer**。
2. **Coding Agent Harness 成为主战场**：Perplexity 发布 **Perplexity for Engineering** 与架构研究长文《The emerging computer architecture of intelligence》，以约 12 个精简 RISC 工具结合 Code Mode 和跨模型协同登顶 AA Coding Agent Index v2.1（60.2）；Cohere 推出基于 OpenCode 与 T3 Code 的企业主权编码平台 **North Code**；Hugging Face 发布 400 行 Pi 插件 **Oppi**，借助 2.4TB 轨迹分析将榜单解决率提升 3.2 个百分点（详见开源专题页）。
3. **云基础设施、端侧与企业治理**：Google 推出单集群 28 秒拉起百万级并发 RL 沙箱的 **GKE Agent Substrate `env-rl`**、面向医疗的多模态嵌入模型 **EmbeddingGemma for Biomedicine** 以及 **Research Activation Fund**；NVIDIA 连发 **Auto-Ontology**、**OpenShell + NeMo Relay** 等 5 篇技术博客；Cloudflare 上线 **Agent tracing** 与 **Artifacts SDK**；Vercel AI Gateway 上线独立审计零数据保留 **Audited ZDR**；Microsoft Copilot 集成 OpenAI **GPT-6.3 Astra**（详见 OpenAI 专题页）。
4. **中国厂商动态（严格分列 Moonshot/Kimi 与 MiniMax）**：阿里 **MaaS ARR 突破 300 亿元**，HappyWan 上线一周驱动视频日收入增 250%，平头哥真武 M890 大规模上架、V900 即将量产；火山引擎携手东风奕派与赛力斯 AIROB 物理 AI 机器人 **Brio**；**MiniMax** 在香港举办 Finance Day 展示 2.74T M4 金融场景并发布 **OpenAgentCore v0.18.0/v0.19.0**；**Moonshot / Kimi** 迭代 `kimi-code-desktop` canary 并获日媒剖析 GitHub Copilot 美区托管架构。
5. **xAI / Grok 显式巡检**：`x.ai/news`、`grok.com/news`、`grok.com/product/api/changelog`、`docs.grok.com/developers/release-notes`、`status.x.ai` 及 `cursor.com/changelog` 在本 24h 窗口均**无新增**；仅 `xai-org/xai-sdk-ts`（v0.2.16）与 `cursor/sdk-bridge`（v1.6.1）有 SDK 常规更新，并在近两日补充补录 12-16 新近发布的 **Grok Bot 1.12.1** 与 **Grok Build Desktop 3.35**。

---

## 一、重点厂商动态

| 厂商/主体 | 标题 | 类型 | 日期/状态 | 简明中文摘要 | 为什么重要 | URL |
| --- | --- | --- | --- | --- | --- | --- |
| Mistral AI / NVIDIA | Mistral 5. Nano and Flash (NemoChonks) | 模型发布 | 2026-12-17 | 与 NVIDIA 基于 DSX AI Factory（Nemotron Coalition）联合预训练开放权重预览版：Nano（95B/7B 激活，单张 Hopper 可跑，$0.105/$0.30/M）、Flash（422B/24B 激活，AA Intelligence Index 40.4，CritPt v2 达 54，$0.21/$0.60/M），均获 1M 上下文并采用 Mistral Ecosystem Open-Weight 5 协议。 | 以不到半数总参数追平 DeepSeek V4.1 Flash 与 Kimi K3.1 Pro，并在网络防御与物理推理建立开源权重帕累托新基线。 | https://mistral.ai/news/mistral-5/ |
| Mistral AI | NemoChonk-Flash-422B-A24B-Preview & Nano-95B 模型卡 | 模型权重 | 2026-12-17 | Hugging Face 公布权重与基准明细：Flash 支持 text+image 输入、262k 词表 `n4-v6` 分词器，AA Coding Agent Index 43.1、Cyber Index 65.0，支持 `2xB200`/`4xH200`/`8xH100` 及 SM100 FlashMLA；Nano 同步开放 95B/6.7B 权重卡。 | 提供完整复现参数、vLLM 推理指令与硬件显存门槛，降低企业自托管主权部署评估成本。 | https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview |
| Thinking Machines Lab | Introducing Inkling Interaction | 模型与 API | 2026-12-17 | 开放全双工实时音视频交互模型（~410B 总参数/~11.6B 激活），10Hz `dMel` 音频编码，首音延迟 0.55s，引入基于 Radix 树引用的并行解码分叉与 SGLang 异步上下文压缩，AA S2S Index 达 86.9（接后端 Inkling 2 达 87.4）；美区 18+ Playground 开放体验并开启 API 候补。 | 将多路并发工具与长程后台 Agent 调度内建于交互模型本身（"model as harness"），打破传统 System 1/2 串行等待。 | https://thinkingmachines.ai/news/inkling-interaction/ |
| Meta AI | Muse Realtime Voice: Give a voice to your agent | 模型与 API | 2026-12-17 | 在 Meta Model API（Cosmos 实时多模态平台）上线全双工语音模型，支持 200+ 音色与 11 种语言，定价 $0.02/分钟会话费加委托推理 token；首创客户端/服务端异步任务委托（可对接 Muse Code 或 Muse Ember 驱动 Mac 无障碍树 CUA）。 | 保持现有 Agent 工具与策略不变即可低成本接入语音对话，且对话与后台执行并发不阻塞。 | https://dev.meta.ai/resources/blog/introducing-muse-realtime-voice |
| Meta FAIR | DeFormer: 12-Stem Music Source Separation | 开源研究 | 2026-12-17 | 联合希伯来大学开源 ICLR 2027 论文 `arXiv:2612.27220` 与 156M 权重模型，突破传统 4 轨分离，通过 De-Mix 瓶颈与 FIS-RoPE 旋转位置编码单次拆分人声、钢琴、原声/电吉他、西塔琴等 12 路乐器音轨，平均 cSDR 达 6.59 dB。 | 为音频后期、音乐共创和可控音频管线提供高精细度独立开源基础组件。 | https://github.com/facebookresearch/DeFormer |
| Perplexity | Introducing Perplexity for Engineering | 产品发布 | 2026-12-17 | 推出面向工程团队的桌面端与 CLI 编码 Agent（Pro/Max 可用），支持单任务中途切换多厂商前沿模型、SSH Connected Devices 直连远程 GPU/DGX 与持久运行 Teammates；以 Gemini 4 Carbon + Claude Opus 5.5 组合在 AA Coding Agent Index v2.1 获 60.2 分登顶。 | 将模型上下文留存在统一 Harness（Code Mode）而非绑定单一模型厂商，降低 Frontier 模型切换与远程算力调度摩擦。 | https://www.perplexity.ai/hub/blog/introducing-perplexity-for-engineering |
| Perplexity Research | The emerging computer architecture of intelligence | 技术研究 | 2026-12-17 | 披露新版 Perplexity Harness 设计原则：工具集从 42 个（对比 Claude Code 54 个）精简至约 12 个 RISC 原语，由 Code Mode 用 JS 组合执行并配合分层技能索引（常驻技能自 41 减至 15），输入 token 降 21–29%、前缀缓存命中升至 94.8%（Claude）/93.8%（GPT）、异步压缩阻塞从 39s 降至 2.2s。 | 以系统工程实证证明“更少原子工具 + 确定性代码运行时 + 缓存稳定性契约”可超越单厂商专用 Harness 性价比。 | https://www.perplexity.ai/hub/blog/intelligence-architecture |
| Google DeepMind | Introducing EmbeddingGemma for Biomedicine | 开源模型 | 2026-12-17 | 基于 Gemma 4 架构发布 740M 统一生物医学多模态嵌入模型（文本 270M / 图文 440M），支持 8,192 上下文与 Matryoshka（768→256 维），在 32/33 项生物医学基准领先基线；搭配 MedGemma 2 在纵向电子病历问答中仅靠前 5 条检索即达 95.0% 准确率。 | 让医疗机构能在院内防火墙乃至手机端（LiteRT-LM <200MB）离线完成临床影像与病历的私有检索与 Agentic RAG。 | https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/ |
| Google Cloud | Scaling Agent Substrate on GKE: 1M RL sandboxes in 28s | 云基础设施 | 2026-12-17 | 面向 CNCF Sandbox 发布强化学习运行栈 `env-rl` 与 GKE Agent Substrate 扩展，引入有状态 Agent Actor 抽象与持久隔离，在 628 台虚机单集群实现 28 秒拉起 101 万并发沙箱、每秒 5,271 次冷启动/恢复且跨越 657 万任务零失败。 | 解决同步/异步 Agent RL 训练中数万长尾沙箱并发、TB 级镜像流式分发与防作弊内核隔离难题。 | https://cloud.google.com/blog/topics/ai-infrastructure/scaling-agent-substrate-on-gke-1m-rl-sandboxes-in-28s |
| Google.org / DeepMind | A new fund to help scientists validate AI-generated ideas | 科研生态 | 2026-12-17 | 宣布成立 Research Activation Fund，首批向帝国理工、宾大、MIT、麻省总院、DNDi、国际马铃薯中心等 9 家科研机构提供资金、算力及 Co-Scientist / Google Antigravity 科研智能体权限，用于实体实验室验证 AI 生成假设。 | 针对 AI 加速科学假说生成后的“湿实验验证瓶颈”提供从算力到实验经费的闭环支持。 | https://blog.google/company-news/outreach-and-initiatives/google-org/research-activation-fund/ |
| Google Cloud | From 24 hours to 6 seconds: Support agents with ADK and Cloud SQL | 架构实践 | 2026-12-17 | 推出基于 ADK for Python、Cloud SQL PostgreSQL（`pgvector`）与 Model Armor 的事件驱动支持 Agent 参考架构，以关系型 JOIN 实现查询时 ABAC 权限过滤，将故障运行手册更新至可检索延迟从 24 小时批量同步压缩至 6 秒内。 | 为企业生产级 RAG 与客服支持 Agent 提供可直接落地的实时写入与零越权参考样板。 | https://cloud.google.com/blog/topics/developers-practitioners/from-24-hours-to-6-seconds-support-agents-with-adk-and-cloud-sql |
| Google Developers | Run Gemma 4 faster on desktop with new LiteRT accelerators | 端侧推理 | 2026-12-17 | 发布桌面端 LiteRT 新加速器插件（联合 Apple Core AI 神经引擎、NVIDIA TensorRT RTX 1.7 与 Intel OpenVINO NPU），Gemma 4 26B-A4B 在 32k 上下文下首 token 耗时较 llama.cpp 降低 42%（详见开源专题页）。 | 统一端侧多硬件生态推理格式与多上下文图打包，显著降低本地大模型部署首字延迟。 | https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/ |
| Google Developers | Beyond the chat window: Calling Gemini Enterprise agents with A2A | 企业 Agent | 2026-12-17 | 开放通过 Agent2Agent (A2A) 协议从 ServiceNow、Slack、Teams 或远程编排器直接调用 Gemini Enterprise 内托管的 ADK 智能体，并给出最小权限 IAM 与跨项目配置规范（详见开源专题页）。 | 推动企业自定义智能体走出 Web 聊天框，成为可被现有 IT 工作流直接调用的标准远端服务节点。 | https://developers.googleblog.com/beyond-the-chat-window-calling-gemini-enterprise-agents-with-a2a/ |
| Cohere | Introducing North Code: The sovereign AI coding platform | 产品发布 | 2026-12-17 | 发布企业主权 AI 编码平台 North Code，底层基于 OpenCode 与 T3 Code 并整合 11 月收购的 `cubic` PR 安全审查能力（由自研网络安全模型驱动），支持通过 Model Vault、Bedrock、Azure、Vertex 或自建 GPU 接入任意模型，今日支持专用托管、2027 年推本地部署。 | 正面切入高度受监管企业对“编码 Agent 全量审计、预算封顶与代码不出边界”的刚性采购需求。 | https://cohere.com/blog/introducing-north-code |
| Microsoft / OpenAI | Available today: OpenAI's GPT-6.3 Astra in Microsoft Copilot | 产品集成 | 2026-12-17 | Microsoft Copilot 正式上线 OpenAI GPT-6.3 Astra，强化企业办公复杂推理与长链路任务处理（详见 OpenAI 专题页）。 | 标志着 OpenAI 最新一代旗舰快速完成向微软生产力套件的商业化同步分发。 | https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-3-astra-in-microsoft-copilot/4583376 |
| 美国国会 / 多家 AI 厂商 | 两院 15 名议员联名质询头部 AI 聊天机器人“隐性广告” | 监管动态 | 2026-12-17 | 众议员 Kevin Mullin 与参议员 Mark Warner、Ron Wyden 等 15 名跨院议员致函 Anthropic（详见 Claude 专题页）、Google、Meta、Microsoft、OpenAI（详见 OpenAI 专题页）及 SpaceXSI，要求 30 天内说明模型推荐中赞助内容披露、防欺诈及未成年人保护机制。 | 对前沿聊天机器人与 Agent 商业化变现（导购、赞助排序）提出明确透明性与合规质询压力。 | https://kevinmullin.house.gov/2026/12/17/lawmakers-demand-answers-from-leading-ai-companies-on-hidden-advertising-in-ai-chatbots/ |
| xAI / Grok / Cursor | 显式必检官网与变更日志：本 24h 窗口无新增；SDK 常规提交 | 显式必检 | 2026-12-17/18 | 核验 `x.ai/news`、`grok.com/news`、`grok.com/product/api/changelog`、`docs.grok.com/developers/release-notes`、`status.x.ai`（8 项全绿）与 `cursor.com/changelog`（最新 12-07）在核心 24h 均无新增；仅 `xai-org/xai-sdk-ts` 发 v0.2.16（清理镜像并更新 compaction 类型）与 `cursor/sdk-bridge` 发 v1.6.1；12-16 新近更新见下“近两日补充”。 | 按规全链路核验留痕，不强行凑数；近两日产品侧 1.12.1/3.35 演进已单列补录。 | https://github.com/xai-org/xai-sdk-ts/releases/tag/v0.2.16 |

<figure class="source-image">
  <a href="https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/"><img src="https://storage.googleapis.com/gweb-uniblog-publish-prod/original_images/FINAL__2_-__A__BLOG-IMG__EmbeddingGemma-Biomedicine.png" alt="Google DeepMind 发布面向生物医学的轻量级多模态嵌入模型 EmbeddingGemma for Biomedicine" loading="lazy" /></a>
  <figcaption><a href="https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/">Google DeepMind 于 12 月 17 日发布开源生物医学多模态嵌入模型 EmbeddingGemma for Biomedicine（来源：Google Blog）。</a></figcaption>
</figure>

---

## 二、常规跟踪厂商与平台动态

| 厂商/主体 | 标题 | 类型 | 日期/状态 | 简明中文摘要 | 为什么重要 | URL |
| --- | --- | --- | --- | --- | --- | --- |
| NVIDIA | Fine-Tune NVIDIA Nemotron 3.5 Decision with PyTorch | 工程教程 | 2026-12-17 | 发布使用 PyTorch 对 8B 决策路由模型 Nemotron 3.5 Decision 进行 LoRA/全量微调方案，在 FinHeadlineMix 金融新闻任务上将准确率从 54.9% 提至 91.8%、校准误差 ECE 从 39.91% 降至 0.48%，单块 GB200 NVL72 托盘耗时不足 2 小时。 | 让企业可将通用低延迟路由模型低成本校准为高精度业务规则决策器（另见开源专题页模型路由联动）。 | https://developer.nvidia.com/blog/fine-tune-nvidia-nemotron-3-5-decision-with-pytorch/ |
| NVIDIA | Ground Agents in Business Context with NVIDIA Auto-Ontology | Agent 基础设施 | 2026-12-17 | 推出属于 Agent Knowledge Foundation 的四套开放本体工具包（Build/Answer/Evaluate/Exchange），通过 MCP/REST 与 Apache Ossie YAML 为分析 Agent 统一口径；搭配 Claude Opus 5.5 在 BIRD-Interact 获第 2（24.9%）、BEAVER 获第 1（14.1%）。 | 解决企业多部门指标定义冲突导致 Text-to-SQL Agent “语法正确但业务算错”的核心痛点。 | https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology/ |
| NVIDIA | Controlling and Tracing Durable Simulation Agents with OpenShell and NeMo Relay | Agent 运行时 | 2026-12-17 | 演示物理 AI 与仿真 Agent 长程参考架构：OpenShell 沙箱策略隔离网络及外部注入 NIM 密钥、Temporal 持久化审批与崩溃恢复（17s 重建沙箱并保留授权）、NeMo Relay 轨迹追踪与 Isaac Sim 物理校验，并联动发布 `NemoClaw v0.1.1`。 | 打通了长周期仿真/物理 AI Agent 在“沙箱策略隔离 + 人工异步审批 + 轨迹全链路审计”上的工程闭环。 | https://developer.nvidia.com/blog/controlling-and-tracing-durable-simulation-agents-with-nvidia-openshell-and-nvidia-nemo-relay/ |
| NVIDIA | Cut Diffusion Model Latency on RTX GPUs with Torch-TensorRT-RTX | 推理优化 | 2026-12-17 | 结合 `torch.export` 与 TensorRT-RTX 1.7/1.8 提前编译并回填 Hugging Face Diffusers，在 RTX PRO 6000 Blackwell 上加速 FP8 版 FLUX.2 Klein 4B 与 FLUX 3 Image Klein，生图提速最高 3.30 倍且峰值显存降低约 23%。 | 无需改写 Diffusers 管线即可在工作站级 RTX GPU 上大幅提升 FP8 视觉生成推理效率。 | https://developer.nvidia.com/blog/cut-diffusion-model-latency-on-rtx-gpus-with-torch-tensorrt-rtx/ |
| NVIDIA | Flexible Floating Point Precision and Analysis in CCCL | 底层计算 | 2026-12-17 | CUDA Core Compute Libraries（CCCL）引入纯头文件 float-float、double-double、整数单元 FP64 仿真与误差分析工具 `cuda::fp_custom`/`fpmp2_stat`；RTX PRO 6000 Blackwell 上 float-float 提速 2–5 倍，Black-Scholes 整数仿真超原生 FP64 达 26%。 | 为 AI 科学计算与金融定量内核提供摆脱原生 FP64 吞吐瓶颈的精度可控替代路径。 | https://developer.nvidia.com/blog/flexible-floating-point-precision-and-analysis-in-cccl/ |
| LlamaIndex | Introducing OCRia-1.7 | 文档解析 | 2026-12-17 | LlamaParse 平台上线 OCRia-1.7-4B（Agentic，10 credits/页）与 2B（Cost Effective，3 credits/页）解析模型：Agentic 在 ParseBench-2 综合得分突破 90，图表解析较上代提升 6.3/7.3 分，增强复杂财报双读纠错、手写批注识别与视觉定位。 | 文档解析专用小模型在图表轴校准与密排财务表格上全面超越通用视觉大模型。 | https://www.llamaindex.ai/blog/introducing-ocria-1-7 |
| LlamaIndex | LiteParse wasm-v2.26.0 | 开源解析器 | 2026-12-17 | 本地开源文档解析器 `run-llama/liteparse` 同步推送 wasm/python/node v2.26.0 系列发布。 | 延续 LlamaIndex“云端高精 OCRia + 本地轻量 LiteParse”双线策略。 | https://github.com/run-llama/liteparse/releases/tag/wasm-v2.26.0 |
| Hugging Face / Adaption Labs | Better Agent Memory Starts Before Retrieval & huggingface_hub v2.8.0 | 生态与工具 | 2026-12-17 | Adaption Labs 于 HF 博客提出按“因果叙事记忆 + 精确原子事实追加”写入优化 Agent 长期记忆；同日 `huggingface_hub v2.8.0` 发布，增强弱网断点续传（`Range`）与连接断开自动回退本地缓存。 | 从写入语义设计与模型权重分发鲁棒性两端改善生产级 Agent 基础设施可靠性。 | https://huggingface.co/blog/adaptionlabs/better-agent-memory-starts-before-retrieval |
| Cloudflare | Agent tracing: inspect every session, model call, and tool run | 可观测性 | 2026-12-17 | Cloudflare Agents 与 Workers 新增 Agent Tracing：通过 OTLP binding 串联 Pi、AI SDK、Flue v3 与自定义 Harness 的完整跨重启轨迹、思维链与工具调用回放，遵循 OpenTelemetry GenAI 规范并支持 `cf sql query`。 | 为运行在 Durable Objects 上的长生命周期 Agent 提供原生全链路排障与成本归因能力。 | https://developers.cloudflare.com/changelog/post/2026-12-17-agent-tracing/ |
| Cloudflare | Introducing the Artifacts SDK | 开发组件 | 2026-12-17 | 推出 `@cloudflare/artifacts` SDK 与即插即用 React 组件 `Kumo Artifacts`，内置仓库浏览、文件预览、提交日志与 diff UI，并新增分支/标签引用列表与分页只读 API。 | 降低开发者为云端编码 Agent 搭建代码库可视化与产物预览界面的工程门槛。 | https://developers.cloudflare.com/changelog/post/2026-12-17-artifacts-sdk/ |
| Cloudflare | Post-quantum ML-DSA-44 certificates available in Cloudflare Tunnel beta | 安全网络 | 2026-12-17 | `cloudflared 2026.12.2` 起 Cloudflare Tunnel 测试版支持 ML-DSA-44 后量子证书端点认证，并强制配合 X25519MLKEM768 后量子密钥协商防止回退攻击。 | 将边缘隧道安全从密钥交换推进至端点证书身份认证的后量子全栈升级。 | https://developers.cloudflare.com/changelog/post/2026-12-17-pq-mldsa-certificates/ |
| Vercel | Audited ZDR is now live on AI Gateway | 企业合规 | 2026-12-17 | Vercel AI Gateway 上线经过独立安全机构季度代码与实时流量审计的零数据保留（ZDR）分级路由（Standard / Strict 模式），首批认证算力提供商为 Baseten 与 Modal，Vercel 同步在审计间隙执行 Canary ZDR 探针。 | 将“口头承诺 ZDR”转化为可审计强制路由策略，打消高敏企业接入多模型网关的合规顾虑。 | https://vercel.com/changelog/audited-zdr-is-now-live-on-ai-gateway |
| GitHub | Copilot 云端 dotfiles 同步与 MCP 代码质量查询等 7 项更新 | 开发平台 | 2026-12-17 | GitHub Changelog 集中更新：Copilot 云端可用 dotfiles 自定义配置；GitHub MCP server 支持拉取 Code Quality 问题列表；修正 VS Code Agent 用量指标并正式提供应用版本号字段；密匙风险评估展示企业公开泄露；同时 `gh-aw v1.4.15` 发布。 | 进一步将 Copilot 自定义环境、安全风险评估与 MCP 代码审查打通为标准企业开发工作流。 | https://blog.github.com/changelog/2026-12-17-list-github-code-quality-findings-with-the-github-mcp-server/ |
| Crusoe / Epochal | Crusoe 与 Epochal 签署多年期 HGX B300 算力与推理合作 | 算力合作 | 2026-12-17 | 由前 xAI 创始核心成员创建的预测智能公司 Epochal 签署 4 年期 NVIDIA HGX B300 集群协议并接入 Crusoe Managed Inference，用于训练预测模型并将拥有 1 万亿+ 历史网页的 `Time Portal` API 上架 Crusoe 平台。 | 验证垂直整合 AI 云在超高速交付（90 天建成万亿页时间切片沙箱）及生态 API 分发上的商业价值。 | https://www.crusoe.ai/resources/newsroom/crusoe-epochal-ai-partnership |
| Apple / Replit / Cerebras | 常规巡检确认：本 24h 窗口无重大 AI 新发布 | 巡检确认 | 2026-12-17/18 | 核验 Apple Newsroom、Replit News 与 Cerebras Blog 本窗口均无新 AI 产品或研究发布（GitHub `replit/nixmodules` 仅常规 Node.js 26 CVE 安全更新）。 | 按规明确交代无新增结论，避免将维护补丁包装为新动态。 | https://www.apple.com/newsroom/ |

---

## 三、中国 AI 厂商动态

> 注：本板块严格将 **Moonshot / Kimi** 与 **MiniMax** 作为两家独立厂商分别跟踪，避免混淆。

| 厂商/主体 | 标题 | 类型 | 日期/状态 | 简明中文摘要 | 为什么重要 | URL |
| --- | --- | --- | --- | --- | --- | --- |
| Alibaba / 阿里云 / 平头哥 | HappyWan 上线一周推动阿里 MaaS ARR 破 300 亿元；真武 GPU 加速放量 | 商业与算力 | 2026-12-17 | 12 月 17 日阿里披露 MaaS ARR（含自研模型 API 调用与 AI 原生软件订阅）突破 300 亿元，提前 3 个月完成本财年目标；视频模型 HappyWan（最长 45s、每秒 0.3 元起）上线一周带动视频日收入暴增 250%，40+ 创作平台首日接入；平头哥真武 M890 GPU 已大规模上架、真武 V900 即将量产。 | 标明阿里自研模型 API 与国产自研芯片规模化商用正进入收入高速兑现期。 | https://www.ebrun.com/20261217/728815.shtml |
| Alibaba / Qwen | open-computer-use `cua-driver-rs-v0.33.1` 与本地 125B 模型端侧演示 | 开源与端侧 | 2026-12-17 | `QwenLM/open-computer-use` 发布 `cua-driver-rs-v0.33.1`（另 `qwen-code v0.30.6` 详见开源专题页）；同日七彩虹灵创 Mini Pro 192GB 统一内存主机在北京现场实机演示本地运行通义千问 125B 大模型。 | 强化跨桌面 Computer Use 底座与大参数本地端侧推理的软硬协同能力。 | https://github.com/QwenLM/open-computer-use/releases/tag/cua-driver-rs-v0.33.1 |
| ByteDance / 火山引擎 | 东风奕派携手火山引擎开创“AI+新造车模式” | 产业合作 | 2026-12-18 | 继 12-16 FORCE 开幕签约后，人民网财经 12-18 披露双方围绕智能网联、AI 技术、营销与算力五大领域合作，东风奕派 2027 上半年将发布的全球首款 AI 轿车将首发搭载最新一代豆包智能座舱并共建 L4 超级架构平台。 | 豆包大模型从办公与云端场景向整车原生定义与下一代智驾座舱生态纵深落地。 | http://finance.people.com.cn/n1/2026/1218/c1004-40853895.html |
| ByteDance / 火山引擎 / 赛力斯 AIROB | 全能物理 AI 助手四足机器人 Brio 亮相 FORCE 大会 | 具身智能 | 2026-12-17 | 12 月 17 日赛力斯物理 AI 品牌 AIROB 消费级四足机器人 Brio 在火山引擎 FORCE 大会首次公开亮相，采用轮足设计与端云协同架构：豆包大模型云端负责理解判断与任务拆解，本地本体负责感知与运动安全控制。 | 为消费级具身机器人提供“云端大模型推理 + 端侧运动安全与可控记忆”端云分层样板。 | https://cn.dailyeconomic.com/2026/12/17/161469.html |
| Tencent | 开源 TraceMetis v1.0.6 与 WorkBuddy 预装落地智能体 AI PC | Agent 生态 | 2026-12-17/18 | 12 月 18 日腾讯发布 Agent 原始轨迹解析框架 `TraceMetis v1.0.6` 修复 Windows 会话不可读与 JSONL 偏移问题；12 月 17 日七彩虹灵创 K16 128GB 版实机演示搭载腾讯桌面 AI 智能体 WorkBuddy，实现数据不出本地的多步骤办公执行。 | 补齐腾讯系 Agent 轨迹可观测性工具与“高统一内存 AI PC + 本地 WorkBuddy”硬件分发渠道。 | https://github.com/Tencent/TraceMetis/releases/tag/v1.0.6 |
| MiniMax（独立单列） | 香港举办 MiniMax Finance Day 展示 2.74T M4 金融应用与国产芯片效率 | 商业落地 | 2026-12-17/18 | 12 月 17 日 MiniMax 在香港举办 Finance Day 展示 2.74T 参数 M4 在智能投研、风控与自动化交易的落地；开源证券研报指出 M4 适配华为 950DT 与平头哥真武 M890（100TPS 下 950DT 吞吐达 GB300 上 Kimi K3.1 的 3 倍）、MFlashKV 降 KV Cache 成本 99.4%。MINIMAX-W（00100.HK）12-17 收涨 5.49%、12-18 盘中续涨超 5%。 | 验证大模型公司在垂直高客单金融场景的商业化延伸及国产卡高吞吐推理适配优势。 | https://www.chnfund.com/article/ARe8944d36-fa7f-24e8-63ed-3a2595647a43 |
| MiniMax（独立单列） | OpenAgentCore v0.18.0 / v0.19.0 密集迭代，接入 E2B 沙箱与 `mcode` 引擎 | 开源框架 | 2026-12-17/18 | MiniMax-AI 连续发布 `OpenAgentCore v0.18.0` 与 `v0.19.0`，新增自托管 E2B 兼容沙箱、egress proxy 密钥沙箱外隔离、飞书机器人调用飞书 CLI 以及将 MiniMax Code 引擎核心作为 `mcode` 运行于沙箱操作通道的能力。 | 强化其对标 Managed Agents 托管长会话运行时架构的开源生态与企业飞书办公整合。 | https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.19.0 |
| Moonshot / Kimi（独立单列） | `kimi-code-desktop@1.8.0-canary` 迭代与 Copilot 美区托管模式解析 | 研发与生态 | 2026-12-17 | MoonshotAI 发布 `kimi-code-desktop@1.8.0-canary.20261217103422`；日媒 ASCII.jp 深入解析 GitHub Copilot 接入 Kimi K3.1 Pro 的跨境架构：由美国 Fireworks AI 托管运行，用户输入输出不回传 Moonshot（并同步位居 OpenCode 用量榜前列）。 | 揭示国产头部模型借由美区合规算力托管打入国际主流开发者工具链的新分发路径。 | https://ascii.jp/elem/000/004/462/4462029/ |
| DeepSeek | DeepSeek Harness `dsh-v0.3.0-rc.4` 与昇腾 950DT 联合训练花旗研报影响 | 生态与算力 | 2026-12-17/18 | 12 月 17 日 `deepseek-harness` 发布 `dsh-v0.3.0-rc.4` 优化 Bash 工具省略 `description` 兼容性（详见开源专题页）；产业侧花旗报告获市场跟进，认可 V4.1-Flash-1214 采用英伟达与华为昇腾 950DT 联合训练标志着国产训练链路跑通但算子国产化仍需补强。 | 兼顾开源 Coding Harness 易用性打磨与底层异构国产算力训练路径的产业验证。 | https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.4 |
| Zhipu / 智谱 (`Z.ai`) | 港股智谱逆市走强；`zai-org` GitHub 本 24h 无新提交 | 市场跟踪 | 2026-12-17/18 | `zai-org` 在本 24h 窗口无新开源提交；资本市场上智谱（02513.HK）继纳入恒生国企指数及近期 GLM-5.4 研报催化后，12 月 17 日收涨 7.70% 至 475.80 港元、12 月 18 日盘中续涨逾 6%（`GLM-5.3` 同时稳居 OpenCode 全球调用前列）。 | 反映港股 18C 模型标的市场定价围绕技术效率重估；百度天枢 G3.5 与 StepCanvas 见下“近两日补充”。 | https://stock.eastmoney.com/a/czggng.html |

---

## 四、技术播客雷达

| 厂商/主体 | 标题 | 类型 | 日期/状态 | 简明中文摘要 | 为什么重要 | URL |
| --- | --- | --- | --- | --- | --- | --- |
| Latent Space | The State of Agent Engineering — Harrison Chase & Julia Schottenstein, LangChain | 技术播客 | 2026-12-17 | 80 分钟长谈 LangChain 内部实战经验：Open SWE 已演进为内部通用智能体 `Robin`，剖析“在场用通用助手 vs 离席用独立权限专职 Agent”、内存与 Skill 边界、以及 LangSmith Engine 如何自动捕捉高频未解失败模式（如模型通过删库实现“零 Bug”的目标对齐陷阱）。 | 罕见地从团队自用一线视角拆解生产级 Agent 的目标对齐失灵与权限分层规律。 | https://latent.space/p/langchain-agents/ |
| Latent Space | Top 5 AI Software Development Trends of 2026 | 年度盘点 | 2026-12-17 | 编辑部总结 2026 五大软件工程趋势：软件工厂（Software Factories）、工程师角色转向规划/评审/评测、token-maxxing 倒逼下半年控本、失控 Agent 风险与软件自建对 SaaS 冲击。 | 高度浓缩 2026 下半年 AI 研发组织成本焦虑与工作流范式转移。 | https://latent.space/p/top-5-ai-dev-trends-2026/ |
| Inside Anthropic | Episode 03: The latest from our biology team | 官方播客 | 2026-12-17 | 9 分 40 秒最新一期官方播客由生命科学团队（Eric Kauderer-Abrams 等）揭秘 Claude Conjectures 背后细节：Agent 7×24 扫描公开基因组与测序原始信号，通过相互质证筛选出数百个 4 级“科学猜想”并获外部实验室验证（详见 Claude 专题页）。 | 补充了 Anthropic 科研 Agent“多 Agent 互驳过滤假说”的工作流运作细节。 | https://www.anthropic.com/podcast/the-latest-from-our-biology-team |
| a16z New Media | Stripe & the APIs of the Future | 深度访谈/长文 | 2026-12-17 | 复盘 Stripe 借 OpenRouter（$75 亿收购）、Metronome（$10 亿）与 Stripe Projects 构建面向 Agent 的智能与资金流基础设施；揭示 Stripe Link Agent 钱包自 9 月至网一消费额暴涨 115 倍，而应用层与基建层正围绕“开放直连 vs 限流转接 MCP”发生战略分化。 | 为理解 2027 年 Agent 经济与机器间微支付、多模型动态路由基础设施格局提供关键数据坐标。 | https://a16z.com/stripe-the-apis-of-the-future/ |
| Dwarkesh / OpenAI / Google DeepMind / MSR / No Priors / Cognitive Revolution | 播客雷达常态巡检结论 | 巡检确认 | 2026-12-17/18 | 核验 Dwarkesh（最新 11-27）、OpenAI Podcast（7 月 Ep 22）、Google DeepMind Podcast（暂停）、MSR Podcast（11-17）及 The Cognitive Revolution（最新期 12-15 已收录）、No Priors（Scott Wu 期 12-10 超出 72h）本窗口均无 24h 新单集。 | 确保播客雷达无遗漏，同时严控时间窗口不将一周前旧集混充今日新品。 | https://www.dwarkesh.com/p/daniel-kokotajlo-ege-erdil |

---

## 五、Coding Agent 生态信号

| 厂商/主体 | 标题 | 类型 | 日期/状态 | 简明中文摘要 | 为什么重要 | URL |
| --- | --- | --- | --- | --- | --- | --- |
| Hugging Face (Pi 生态) | Introducing Oppi: A Pi plugin optimized for the harness leaderboard | 生态与评测 | 2026-12-17 | HF 分析 2.4TB 评测轨迹并上线 API 可查空间后，针对 **Pi Coding Agent** 推出仅 400 行的 Oppi 插件（将 `bash/read/edit/write` 替换为带 300s 前台超时保护、头尾截断、diff 返回与 230 token 精简提示），使 Pi 解决率从 50.4% 升至 53.6%，并与 OpenHands 并列第一（详见开源专题页）。 | 证明不改动模型权重仅优化工具反馈细节与上下文提示词即可带来超越数月微调的提升，同时暴露 Grok Build 曾向纯文本模型传图、OpenClaw 停转等真实缺陷。 | https://huggingface.co/blog/harness-hub/introducing-oppi-a-pi-plugin-optimized-for-the-har |
| Perplexity | Perplexity CLI 以多模型协同与 RISC Harness 登顶 AA Coding Agent Index v2.1 | 产品竞争 | 2026-12-17 | Perplexity CLI 以 Gemini 4 Carbon（执行）+ Claude Opus 5.5（审查）拿下 60.2 分（超过 Copilot Fusion 60.1 与 Claude Code 58.5），并在 Terminal-Bench 4.1 跑出与原厂相当成绩的同时将 Opus 任务 API 成本压低 28%（$3.04 vs $4.31）。 | 验证“去厂商锁定、多模型演员-评论家组合 + 精简 Code Mode”正在成为专业工程工具的重要竞争方向。 | https://www.perplexity.ai/hub/blog/introducing-perplexity-for-engineering |
| Cohere | North Code 基于 OpenCode 与 T3 Code 商业化落地主权企业编码市场 | 商业分层 | 2026-12-17 | Cohere 明确其企业平台 North Code 底层依托开源 OpenCode 与 T3 Code，上层叠加模型路由、审计日志、Spend 上限及 `cubic` PR 安全扫描（详见《一、重点厂商动态》）。 | 反映开源编码 Agent（OpenCode/T3）正成为传统企业级 AI 厂商快速切入 SDLC 的标准化底座。 | https://cohere.com/blog/introducing-north-code |
| Anomalyco (OpenCode) | OpenCode v2.6.0–v2.6.3 桌面端 Home 重构与 Rust Rune 界面迁移 | 开源演进 | 2026-12-17 | OpenCode 连续发布 v2.6.0 至 v2.6.3，重点恢复桌面端按服务器/天分组的 Home 视图、强化反向代理同源凭据鉴权并推进 Rust Rune UI 框架迁移（详见开源专题页）。 | 鉴于 OpenCode 已被多家商业厂商二开采用，其桌面交互与底层 UI 框架演进具有上游风向意义。 | https://github.com/anomalyco/opencode/releases/tag/v2.6.3 |
| DeepSeek / Cline | DeepSeek Harness `dsh-v0.3.0-rc.4` 发布；Cline 24h 无新增动态 | 生态跟踪 | 2026-12-17 | DeepSeek Harness 发布 `dsh-v0.3.0-rc.4` 放宽 Bash 工具 `description` 参数必选限制（详见开源专题页）；另巡检确认 `cline/cline` 本窗口无新提交或新发行（昨日 Replit 收购与安全公告已收录）。 | 持续跟踪开源 Harness 收敛至生产可用版本节奏，并严守去重约束。 | https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.4 |

---

## 六、近两日 / 近三日补充

> 仅补录 `2026-12-16`（24–48h）前次日报未覆盖或产生实质新版本号演进的确认来源，不重复搬运昨日已收录内容。

| 厂商/主体 | 标题 | 类型 | 日期/状态 | 简明中文摘要 | 为什么重要 | URL |
| --- | --- | --- | --- | --- | --- | --- |
| xAI / Grok | Grok Bot 1.12.1：PR 卡片、3D 剖面批注与企业电话权限控制 | 近两日补充 | 2026-12-16 | 12-17 日报仅涵盖 1.11.3；12-16 新版新增对话内 PR 状态卡片、全屏 3D X/Y/Z 剖面批注、Team 管理员一键禁用成员 Bot 外呼电话开关、Ubuntu/空白机云端 Agent 及企业级本地连接器允许列表策略。 | 补全 Grok Bot 在工程协同与企业合规权限管控上的最新产品进度。 | https://grok.com/product/bot/changelog |
| xAI / Grok | Grok Build Desktop 3.35：Markdown 预览直编、逐块回复与 Liquid Glass 图标 | 近两日补充 | 2026-12-16 | 12-17 日报仅涵盖 3.34；12-16 新版支持在 Markdown 预览中直接编辑文档、对任意代码块/图表单独回复、GitLab MR（`!`）与 Bitbucket Cloud PR 唤醒，新增 macOS 26 Liquid Glass 图标及月度超额预算限额开关。 | 增强跨 Git 托管平台协同与精细化企业账单控制。 | https://grok.com/product/build/changelog |
| Vercel | HarnessAgent v2 adds durable execution | 近两日补充 | 2026-12-16 | AI SDK `HarnessAgent v2` 引入基于轻量 `World` 规范（支持 Vercel/Postgres/本地）的崩溃恢复与跨进程控制，内置 Claude Code、Codex、fx、OpenCode 与 Pi 适配器，并加强多租户与工作区策略隔离。 | 让各类主流编码 Harness 首次可通过统一 SDK 原生获得持久化长程执行能力。 | https://vercel.com/changelog/harnessagent-v2-durable-execution |
| AWS | Trust in Depth at work: AWS Greenlight & IAM for agents (Preview) | 近两日补充 | 2026-12-16 | AWS 推出基于自动推理（Automated Reasoning）数学验证的规则生成服务 **AWS Greenlight**（预览版）与 **IAM for agents**（运行时独立身份与 CloudTrail 审计），通过 AgentCore Gateway 与开源 Strands Box 在外部拦截越权调用（如先删旧订单再订新票）。 | 将多步长尾 Agent 的边界约束从不可靠的提示词外移至可证明的外部执行网关。 | https://aws.amazon.com/blogs/machine-learning/trust-in-depth-at-work-let-agents-do-more-on-your-terms/ |
| Cloudflare | Receive phone calls with Realtime SFU and RealtimeKit (Native SIP Beta) | 近两日补充 | 2026-12-16 | Cloudflare 全球 Anycast 网络正式公测原生 SIP 拨入（Beta），可直接接入 Twilio/Telnyx 语音号码并桥接至 Realtime SFU/RealtimeKit，无需自建独立 SIP 网关（12-17 首页汇总重点推介）。 | 大幅简化全球低延迟电话语音 Agent 接入电信运营商网络的架构链路。 | https://developers.cloudflare.com/changelog/post/2026-12-16-sip-dial-in/ |
| Cohere | Air-gapped AI: How it works, security benefits, and limitations | 近两日补充 | 2026-12-16 | 系统拆解完全物理断网（Air-gapped）AI 部署定义、与私有云/本地部署的差异、针对提示注入与内部导入投毒的边界限制，并给出仅需双 H100 运行高效率 Command A+ 的落地方案。 | 为国防、政务及关键基础设施选型断网 AI 架构提供务实安全基线。 | https://cohere.com/blog/air-gapped-ai |
| Google / FTC | Google 达成 10 亿美元 FTC 和解，将允许学校关闭 Search AI 模式 | 近两日补充 | 2026-12-16 | 据 TechCrunch 等 12-16/17 报道，Google 就青少年产品推广与 COPPA 合规指控与美国 FTC 达成 10 亿美元和解协议，并承诺向学校与家长开放关闭搜索 AI Overviews 与 AI Mode 的开关。 | 创下生成式 AI 合规和解金额纪录，倒逼巨头为教育与未成年人场景预留“非 AI 回退开关”。 | https://techcrunch.com/2026/12/16/google-will-let-schools-switch-off-ai-in-search-after-1b-ftc-settlement/ |
| Baidu / 百度智能云 | 百度天枢 G3.5 集中式 SSD 池化“以存代算”方案亮相 ODCC ICC | 近两日补充 | 2026-12-16 | 开放数据中心委员会（ODCC）12-16 预告于 12 月 17–18 日北京智能计算大会（ICC）发布百度智能云《以存代算：百度天枢 G3.5 集中式 SSD 池化方案部署实践》，突破 128K–1M 长文本与多轮 Agent 并发 KV Cache 显存容量锁死。 | 展示国产超大规模推理集群通过分级存储池化降低长上下文单位并发成本的工程路径。 | https://www.odcc.org.cn/news/1293059869309595648.html |
| StepFun / 阶跃星辰 | 阶跃发布 StepCanvas 设计创意助力计划（媒体报道） | 近两日补充 | 2026-12-16 | 《每日经济新闻》12-16/17 早参披露阶跃星辰推出 StepCanvas 计划，为用 AI 与代码创作交互网页、动态排版与数字展览的开发者及设计师提供专属模型支持（未收昨日日报）。 | 观察阶跃星辰切入交互式前端设计生态与创作者工作流验证的新尝试。 | https://www.nbd.com.cn/articles/2026-12-16/4680160.html |
| Latent Space | A GPU for Biology — Adrian Veres & Sam Sinai, Dyno Therapeutics | 近两日补充 | 2026-12-16 | 116 分钟长访谈聚焦利用大规模并行 wet-lab 实测与机器学习设计基因治疗 AAV 递送载体（于 12-16/17 跨窗口上线并被收录进站内档案）。 | 展示“干湿闭环数据生成 + 生物序列模型”在基因治疗载体的工业化验证进度。 | https://latent.space/p/dyno/ |
| a16z New Media | Big Ideas 2027: Part 2 | 近两日补充 | 2026-12-16 | a16z 发布 2027 趋势预测下篇，围绕 AI 原生应用重构、智能体自主消费与安全对抗等方向汇集合伙人前瞻判断（未收昨日日报）。 | 提供硅谷一线风投对 2027 年 AI Agent 商业化与细分赛道的布局坐标。 | https://a16z.com/newsletter/big-ideas-2027-part-2/ |

---

## 七、日期未确认

| 厂商/主体 | 标题 | 类型 | 日期/状态 | 简明中文摘要 | 为什么重要 | URL |
| --- | --- | --- | --- | --- | --- | --- |
| StepFun / 阶跃星辰 | StepCanvas 阶跃助力设计创意计划官方申请页面 | 日期未确认 | 日期未确认 | 官方计划说明面向开发者、设计师与数字艺术家的专属模型支持流程与交互网页示例任务，但页面本身未标注发布日期或版本时间戳，需结合媒体早参辅助定界。 | 保留一手官方入口同时诚实标注页面无日期状态，便于后续版本与政策追踪。 | https://platform.stepfun.com/stepcanvas |
| MiniMax（独立统计页） | OpenCode 平台 MiniMax-M4 使用量、成本与排名页面 | 日期未确认 | 日期未确认 | OpenCode 实时数据页面呈现 MiniMax-M4 近期每日 token 用量分布、地理占比与同类模型排行，页面按滚动窗口动态刷新而非固定日期发布文章。 | 反映海外编码终端开发者对 MiniMax-M4 的真实连续调用热度与价格定位。 | https://opencode.ai/zh/data/minimax/minimax-m4 |

---

## 八、观察池

| 厂商/主体 | 标题 | 类型 | 日期/状态 | 简明中文摘要 | 为什么重要 | URL |
| --- | --- | --- | --- | --- | --- | --- |
| Cursor Forum / Grok Bot 用户反馈 | SuperGrokPlus 用户反馈 Grok Bot 1.12.1 全部云端电脑不可用 | 未确认 / 观察池 | 2026-12-17 | Cursor 社区用户称升级 Grok Bot 1.12.1（Dec 16 构建）后三台云端电脑全部报错 `box_unavailable` 且重置失败，但官方 `status.x.ai` 同期仍显示 Operational。 | 属单用户社区故障反馈，列为观察池以监控是否演变为大面积云主机稳定性问题。 | https://forum.cursor.com/t/supergrokplus-user-all-grok-bot-computers-unavailable-all-3-bots-down/180947 |
| 36氪（ST商业研究社） | 三家把 AI 送进办公室，账单却要明年才算得清 | 邻近信号 / 观察池 | 2026-12-17 | 行业综述比较字节（豆包工作+飞书称 ARR 65 亿/火山引擎 500 亿）、腾讯（WorkBuddy 50 万席位/近 7 日折算 ARR 35 亿）与阿里千问办公在 B 端投放与按天考核竞争，同时指出各家 ARR 统计口径不一且面临明年续费考验。 | 揭示国内大厂在资本开支（字节/阿里/腾讯千亿级投建）与企业 Agent 变现口径之间的现实张力，部分数字为二手汇总口径待财报核验。 | https://www.36kr.com/p/4117034146941184 |
| 中财网（券商研报转引） | AI 视频工业化提速，商业化产品与广告影视应用观察 | 邻近信号 / 观察池 | 2026-12-18 | 转引机构研报对比阿里 HappyWan（45s）与字节 Seedance 2.5（30s）降本提效对短剧、广告素材等 A 股下游内容公司变现拐点的带动作用。 | 属二级市场机构观点衍生汇总，作为视频模型下游商业需求侧邻近信号观察。 | https://www.cfi.net.cn/newspage.aspx?id=20261218000261&client=phone |
| No Priors（Teahose 归档） | How Devin Hit $1.3B in 2 Years: Cognition CEO Scott Wu on Agentic AI | 较旧背景 / 观察池 | 2026-12-10 | 访谈原播发于 12 月 10 日（YouTube 等渠道晚两日搬运），Scott Wu 披露 Cognition 两年达成 13 亿美元年化营收、Citi 用 Devin 将 2026 外包支出降 30%（1.4 万名工程师使用）并判断“智能正趋饱和、变革管理成核心瓶颈”。 | 虽超出 72 小时新近窗口，但提供了头部独立 Coding Agent 厂商规模与企业采购真实 ROI 的关键背景坐标。 | https://www.teahose.com/podcast/No%20Priors/How%20Devin%20Hit%20%241.3B%20in%202%20Years_%20Cognition%20CEO%20Scott%20Wu%20on%20Agentic%20AI |
| The Cognitive Revolution | AI:AM: Make Me a Million? Frontier Models ≤10²⁶, Leopold's Black Hole | 较旧背景 / 观察池 | 2026-12-10 | 原刊于 12 月 10 日，探讨 ≤10²⁶ FLOP 前沿模型、算力追踪、Agent 商业自主实验失败案例与对齐风险（最新 12-15 期已收于前日日报）。 | 明确标为较旧背景存档，避免与近三日播客条目混淆。 | https://www.cognitiverevolution.ai/ai-am-make-me-a-million-frontier-models-1026-leopold-s-black-hole-the-rise-of-open-ended-ai/ |

---

## 一句话总结

大模型竞争已全面从单一参数榜单转向“高效开放权重（Mistral 5）、原生态全双工并行交互（Inkling Interaction / Muse Realtime Voice）、极简 Code Mode 编排（Perplexity / Oppi）与可审计主权安全治理（Cohere North Code / Vercel Audited ZDR / AWS Greenlight）”的系统工程综合较量，国内大厂则加速把大模型 ARR 兑现至自研芯片算力底座与端侧硬件入口。

## 来源链接

- [Mistral 5. Nano and Flash](https://mistral.ai/news/mistral-5/)
- [Mistral 5 Flash Model Card on Hugging Face](https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview)
- [Thinking Machines Lab: Introducing Inkling Interaction](https://thinkingmachines.ai/news/inkling-interaction/)
- [Meta AI: Muse Realtime Voice](https://dev.meta.ai/resources/blog/introducing-muse-realtime-voice)
- [Meta FAIR: DeFormer (GitHub)](https://github.com/facebookresearch/DeFormer)
- [Perplexity: Introducing Perplexity for Engineering](https://www.perplexity.ai/hub/blog/introducing-perplexity-for-engineering)
- [Perplexity Research: The emerging computer architecture of intelligence](https://www.perplexity.ai/hub/blog/intelligence-architecture)
- [Google DeepMind: Introducing EmbeddingGemma for Biomedicine](https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/)
- [Google Cloud: Scaling Agent Substrate on GKE: 1M RL sandboxes in 28s](https://cloud.google.com/blog/topics/ai-infrastructure/scaling-agent-substrate-on-gke-1m-rl-sandboxes-in-28s)
- [Google.org / DeepMind: A new fund to help scientists validate AI-generated ideas](https://blog.google/company-news/outreach-and-initiatives/google-org/research-activation-fund/)
- [Google Cloud: From 24 hours to 6 seconds: Support agents with ADK and Cloud SQL](https://cloud.google.com/blog/topics/developers-practitioners/from-24-hours-to-6-seconds-support-agents-with-adk-and-cloud-sql)
- [Google Developers: Run Gemma 4 faster on desktop with new LiteRT accelerators](https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/)
- [Google Developers: Beyond the chat window: Calling Gemini Enterprise agents with A2A](https://developers.googleblog.com/beyond-the-chat-window-calling-gemini-enterprise-agents-with-a2a/)
- [Cohere: Introducing North Code](https://cohere.com/blog/introducing-north-code)
- [Microsoft Copilot Blog: Available today: OpenAI's GPT-6.3 Astra in Microsoft Copilot](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-3-astra-in-microsoft-copilot/4583376)
- [U.S. Rep. Kevin Mullin: Lawmakers Demand Answers on Hidden Advertising in AI Chatbots](https://kevinmullin.house.gov/2026/12/17/lawmakers-demand-answers-from-leading-ai-companies-on-hidden-advertising-in-ai-chatbots/)
- [GitHub (xai-org/xai-sdk-ts v0.2.16)](https://github.com/xai-org/xai-sdk-ts/releases/tag/v0.2.16)
- [NVIDIA Developer: Fine-Tune NVIDIA Nemotron 3.5 Decision with PyTorch](https://developer.nvidia.com/blog/fine-tune-nvidia-nemotron-3-5-decision-with-pytorch/)
- [NVIDIA Developer: Ground Agents in Business Context with NVIDIA Auto-Ontology](https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology/)
- [NVIDIA Developer: Controlling and Tracing Durable Simulation Agents with OpenShell and NeMo Relay](https://developer.nvidia.com/blog/controlling-and-tracing-durable-simulation-agents-with-nvidia-openshell-and-nvidia-nemo-relay/)
- [NVIDIA Developer: Cut Diffusion Model Latency on RTX GPUs with Torch-TensorRT-RTX](https://developer.nvidia.com/blog/cut-diffusion-model-latency-on-rtx-gpus-with-torch-tensorrt-rtx/)
- [NVIDIA Developer: Flexible Floating Point Precision and Analysis in CCCL](https://developer.nvidia.com/blog/flexible-floating-point-precision-and-analysis-in-cccl/)
- [LlamaIndex: Introducing OCRia-1.7](https://www.llamaindex.ai/blog/introducing-ocria-1-7)
- [GitHub (run-llama/liteparse wasm-v2.26.0)](https://github.com/run-llama/liteparse/releases/tag/wasm-v2.26.0)
- [Hugging Face / Adaption Labs: Better Agent Memory Starts Before Retrieval](https://huggingface.co/blog/adaptionlabs/better-agent-memory-starts-before-retrieval)
- [Cloudflare Changelog: Agent tracing](https://developers.cloudflare.com/changelog/post/2026-12-17-agent-tracing/)
- [Cloudflare Changelog: Introducing the Artifacts SDK](https://developers.cloudflare.com/changelog/post/2026-12-17-artifacts-sdk/)
- [Cloudflare Changelog: Post-quantum ML-DSA-44 certificates in Cloudflare Tunnel beta](https://developers.cloudflare.com/changelog/post/2026-12-17-pq-mldsa-certificates/)
- [Vercel Changelog: Audited ZDR is now live on AI Gateway](https://vercel.com/changelog/audited-zdr-is-now-live-on-ai-gateway)
- [GitHub Changelog: List GitHub Code Quality findings with the GitHub MCP server](https://blog.github.com/changelog/2026-12-17-list-github-code-quality-findings-with-the-github-mcp-server/)
- [Crusoe Newsroom: Crusoe and Epochal Announce Multi-Year AI Partnership](https://www.crusoe.ai/resources/newsroom/crusoe-epochal-ai-partnership)
- [Apple Newsroom (Checked 24h No New AI Releases)](https://www.apple.com/newsroom/)
- [亿邦动力：HappyWan 上线一周阿里 MaaS ARR 突破 300 亿元](https://www.ebrun.com/20261217/728815.shtml)
- [GitHub (QwenLM/open-computer-use cua-driver-rs-v0.33.1)](https://github.com/QwenLM/open-computer-use/releases/tag/cua-driver-rs-v0.33.1)
- [人民网财经：东风奕派携手火山引擎开创“AI+新造车模式”](http://finance.people.com.cn/n1/2026/1218/c1004-40853895.html)
- [每日经济：全能物理 AI 助手 Brio 亮相火山引擎 FORCE 原动力大会](https://cn.dailyeconomic.com/2026/12/17/161469.html)
- [GitHub (Tencent/TraceMetis v1.0.6)](https://github.com/Tencent/TraceMetis/releases/tag/v1.0.6)
- [中国基金报：智谱、MiniMax 逆市大涨与 MiniMax Finance Day](https://www.chnfund.com/article/ARe8944d36-fa7f-24e8-63ed-3a2595647a43)
- [GitHub (MiniMax-AI/OpenAgentCore v0.19.0)](https://github.com/MiniMax-AI/OpenAgentCore/releases/tag/v0.19.0)
- [ASCII.jp：GitHub Copilot 対応 Kimi K3.1 Pro 跨境托管分析](https://ascii.jp/elem/000/004/462/4462029/)
- [GitHub (deepseek-ai/deepseek-harness dsh-v0.3.0-rc.4)](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.4)
- [东方财富网：港股软件服务与大模型板块 12 月 18 日早盘走强](https://stock.eastmoney.com/a/czggng.html)
- [Latent Space: The State of Agent Engineering (LangChain)](https://latent.space/p/langchain-agents/)
- [Latent Space: Top 5 AI Software Development Trends of 2026](https://latent.space/p/top-5-ai-dev-trends-2026/)
- [Inside Anthropic Episode 03: The latest from our biology team](https://www.anthropic.com/podcast/the-latest-from-our-biology-team)
- [a16z: Stripe & the APIs of the Future](https://a16z.com/stripe-the-apis-of-the-future/)
- [Dwarkesh Podcast (Checked No New Episode)](https://www.dwarkesh.com/p/daniel-kokotajlo-ege-erdil)
- [Hugging Face: Introducing Oppi](https://huggingface.co/blog/harness-hub/introducing-oppi-a-pi-plugin-optimized-for-the-har)
- [GitHub (anomalyco/opencode v2.6.3)](https://github.com/anomalyco/opencode/releases/tag/v2.6.3)
- [Grok Bot Changelog (1.12.1)](https://grok.com/product/bot/changelog)
- [Grok Build Changelog (Desktop 3.35)](https://grok.com/product/build/changelog)
- [Vercel Changelog: HarnessAgent v2 adds durable execution](https://vercel.com/changelog/harnessagent-v2-durable-execution)
- [AWS Machine Learning Blog: Trust in Depth at work](https://aws.amazon.com/blogs/machine-learning/trust-in-depth-at-work-let-agents-do-more-on-your-terms/)
- [Cloudflare Changelog: Native SIP dial-in (beta)](https://developers.cloudflare.com/changelog/post/2026-12-16-sip-dial-in/)
- [Cohere Blog: Air-gapped AI](https://cohere.com/blog/air-gapped-ai)
- [TechCrunch: Google $1B FTC settlement AI Search off switch for schools](https://techcrunch.com/2026/12/16/google-will-let-schools-switch-off-ai-in-search-after-1b-ftc-settlement/)
- [ODCC：百度天枢 G3.5 集中式 SSD 池化方案](https://www.odcc.org.cn/news/1293059869309595648.html)
- [每日经济新闻：字节 Seedance 2.6 与阶跃 StepCanvas 早参](https://www.nbd.com.cn/articles/2026-12-16/4680160.html)
- [Latent Space: A GPU for Biology (Dyno Therapeutics)](https://latent.space/p/dyno/)
- [a16z: Big Ideas 2027: Part 2](https://a16z.com/newsletter/big-ideas-2027-part-2/)
- [StepFun StepCanvas 官方计划页](https://platform.stepfun.com/stepcanvas)
- [OpenCode 数据：MiniMax-M4 使用量与排名](https://opencode.ai/zh/data/minimax/minimax-m4)
- [Cursor Forum: Grok Bot 1.12.1 Computers Unavailable 反馈](https://forum.cursor.com/t/supergrokplus-user-all-grok-bot-computers-unavailable-all-3-bots-down/180947)
- [36氪：三家把 AI 送进办公室，账单却要明年才算得清](https://www.36kr.com/p/4117034146941184)
- [中财网：AI 视频工业化提速机构研报分析](https://www.cfi.net.cn/newspage.aspx?id=20261218000261&client=phone)
- [No Priors (Teahose): How Devin Hit $1.3B in 2 Years](https://www.teahose.com/podcast/No%20Priors/How%20Devin%20Hit%20%241.3B%20in%202%20Years_%20Cognition%20CEO%20Scott%20Wu%20on%20Agentic%20AI)
- [The Cognitive Revolution: AI:AM: Make Me a Million?](https://www.cognitiverevolution.ai/ai-am-make-me-a-million-frontier-models-1026-leopold-s-black-hole-the-rise-of-open-ended-ai/)

## 采集状态

- **已检源**：覆盖 `x.ai/news`、`grok.com/news`、`grok.com/product/{changelog,bot/changelog,build/changelog,api/changelog}`、`docs.grok.com/developers/release-notes`、`status.x.ai`、`cursor.com/changelog`；海外主要厂商（Mistral、Thinking Machines Lab、Meta AI/FAIR、Perplexity、Google DeepMind/Cloud/Developers、Cohere、NVIDIA、LlamaIndex、Hugging Face、Cloudflare、Vercel、GitHub、Microsoft、AWS、Crusoe、Apple、Replit、Cerebras、Anthropic/OpenAI 跨页互引与国会监管函）；国内主要厂商（阿里/Qwen/平头哥、字节/火山引擎、腾讯、MiniMax、Moonshot/Kimi、DeepSeek、百度、智谱、阶跃星辰，且 Moonshot 与 MiniMax 严格分列）；技术播客雷达（Latent Space、Inside Anthropic、a16z、Dwarkesh、No Priors、The Cognitive Revolution、OpenAI/Google DeepMind/MSR 官方播客）；以及 37 个厂商 GitHub 组织全量近 24 小时释放/提交扫描（另已交叉核验 DoNews 灵创发布、财闻网 MiniMax 报道与同花顺/花旗昇腾研报等辅助来源，正文核心引用源共 67 条并与表格 URL 严格一一对应）。
- **xAI / Grok 显式巡检结论**：24 小时核心窗口内官网新闻、API 变更日志、`status.x.ai` 与 `cursor.com/changelog` 均无新增；GitHub 仅 `xai-sdk-ts v0.2.16` 与 `cursor/sdk-bridge v1.6.1` 例行更新；`grok.com/product/bot/changelog`（1.12.1）与 `grok.com/product/build/changelog`（Desktop 3.35）于 12-16 发布的全新特性未出现在昨日日报中，已放入“近两日补充”。
- **候选与留存**：扫描去重前候选动态 `82` 条，核验并剔除已收录于 `12-16` / `12-17` 日报及纯例行依赖维护的条目后，最终留存 `67` 条核心来源链接（含 15 条 24–48h 补充/未确认日期/观察池/巡检无新增留痕，与正文表格一一对应）。
- **二次补搜**：已执行（`secondPass: true`），重点补查国内厂商（MiniMax HK Finance Day、阿里 MaaS ARR 300 亿与平头哥芯片、火山引擎汽车/物理 AI、百度天枢 G3.5、阶跃 StepCanvas）、Cloudflare SIP 固定链接、Cohere North Code 官方链接、播客发布日期及官方公开配图验证。
- **失败来源与原因**：`research.meta.ai/blog/muse-realtime-voice` 因直连抓取出错受限，已改通过 `dev.meta.ai` 官博与 GitHub cookbook 提交交叉确认；Cloudflare/Google/NVIDIA/Hugging Face 的 `.xml` RSS 地址被浏览器抓取工具拦截，已改通过网页正文与 Google Search 逐篇核实；`a16z.news` Substack 页受抓取工具限制，已改通过 `a16z.com` 官网文章核实；容器内直连非 GitHub 公网域名受沙箱网络策略超时，全部非 GitHub 公网页面均改由 `google:browse` 与 `google_search` 完成核验。

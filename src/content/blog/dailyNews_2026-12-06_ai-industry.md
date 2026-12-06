---
title: "主流 AI / Agent 厂商技术动态日报"
date: "2026-12-06T00:00:00+08:00"
updatedAt: "2026-12-06T11:18:16+08:00"
description: "主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredTitle: "MiniMax Research: Finance Last Exam — Can Frontier AI Survive an MD’s Final Sign-Off?"
featuredUrl: "https://www.minimax.io/blog/finance-last-exam"
featuredSummary: "FLE v1.0 以真实机构金融工作流、污染数据室和硬性红线评估八个前沿模型的长时程 Agent 交付能力。 主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredPublishedAt: "2026-12-05"
featuredTags: ["MiniMax","Agent","Evaluation","Finance"]
featuredImage: "https://file.cdn.minimax.io/public/fle-fig1_framework-1-1796443505053.png?x-oss-process=image/format,webp"
featuredImageAlt: "Finance Last Exam 评测流程与硬性红线门槛造成的得分变化图"
featuredImageCaption: "图片来源：MiniMax Finance Last Exam 官方研究文章"
tags:
  - "观察池"
  - "近两日补充"
  - "近三日补充"
  - "日期未确认"
  - "详见 Claude 专题页"
  - "详见 OpenAI 专题页"
  - "详见开源专题页"
  - "a16z"
  - "Agent"
  - "Agentic RL"
  - "AI"
  - "AI Detection"
  - "Alignment"
  - "AllenAI"
  - "Anthropic"
  - "API"
  - "Baidu"
  - "Benchmark"
  - "Coding Agent"
  - "Cohere"
  - "DeepSeek"
  - "Document Parsing"
  - "Economics"
  - "Edge"
  - "Enterprise"
  - "Evaluation"
  - "Finance"
  - "Gemini"
  - "Google"
  - "Google DeepMind"
  - "Grok"
  - "Grok Bot"
  - "Grok Build"
  - "Harness"
  - "Healthcare"
  - "Hosted Agent"
  - "Hugging Face"
  - "Industrial AI"
  - "Industry"
  - "Inference"
  - "Infrastructure"
  - "Kimi"
  - "Kimi Code"
  - "LangChain"
  - "LangSmith"
  - "LlamaIndex"
  - "MedGemma"
  - "MiniMax"
  - "Mistral"
  - "Mobile"
  - "Model"
  - "Moonshot"
  - "Multimodal"
  - "NIM"
  - "No Priors"
  - "NVIDIA"
  - "OCR"
  - "Open Science"
  - "Open Weight"
  - "OpenAI"
  - "Physical AI"
  - "Physics AI"
  - "Podcast"
  - "Qwen"
  - "RAG"
  - "Reasoning"
  - "Research"
  - "RLVR"
  - "Robotics"
  - "Safety"
  - "Security"
  - "Sovereign AI"
  - "StepFun"
  - "Telemetry"
  - "Tencent"
  - "Training"
  - "VLM"
  - "xAI"
---

## 今日概览

采集窗口：**2026-12-05 11:08 至 2026-12-06 11:08（Asia/Shanghai）**（近两日补充覆盖 `2026-12-04 11:08` 至 `2026-12-05 11:08`，近三日补充覆盖 `2026-12-03 11:08` 至 `2026-12-04 11:08`）。过去 24 小时最强的行业信号集中在三处：**MiniMax** 发布真实金融工作流长时程 Agent 评测 **Finance Last Exam v1.0**（揭示硬性红线后八个前沿模型均低于 40/100）；**Anthropic 与 OpenAI** 发布关于未发布模型发现既有密码学数学弱点并加速后量子迁移的联合声明；**DeepSeek Harness** 发布 `v0.2.3-alpha.4` 将受沙箱约束的远程 SSH 执行与后台 Computer Use 推入开放 harness 路线；播客侧 **a16z AI** 在 12 月 5 日晚推出 Arena 盲测评测专访。此外，本轮补扫在近两日/近三日窗口新确认 **Alibaba Qwen4-35B-A3B** 开源发布、**xAI Grok Bot 1.7.0 / iOS & Android 1.30.0 / Grok Build 2.0.9** 官方更新日志、**Google MedGemma 2** 与 Gemini API 持久缓存/对话中指令更新、**NVIDIA NIM Tuning 2x / Tensor Flop Utilization**、**Baidu PaddleOCR-VL-1.8**、**Mistral Crash Dynamics**、**LangSmith Engine**、**LlamaIndex ParseBench 2 分析**、**Moonshot KHA v0.6.0 / Kimi Code Desktop 1.6.0** 等重要行业动态。

## 优先动态（24 小时）

| 厂商/机构 | 标题 | 类型 | 日期/状态 | 摘要与意义 |
|---|---|---|---|---|
| MiniMax | [Finance Last Exam v1.0](https://www.minimax.io/blog/finance-last-exam) | Agent 评测/研究 | 12 月 5 日 | 约 40 名资深金融从业者共同设计 28 个长时程工作流、1,335 个原子检查与 89 条硬性红线，在离线沙箱中评估 8 个前沿模型。简略任务说明下，硬性门槛把八模型平均分从 49.8 降至 27.6，且没有模型达到 40/100，说明专业判断、数据权威性和跨文件工程仍是落地瓶颈。 |
| Anthropic & OpenAI | [Anthropic 密码学联合声明](https://www.anthropic.com/news/joint-statement-cryptography) / [OpenAI 联合声明](https://openai.com/index/joint-statement-recent-advances-cryptography/) | 安全披露/合作 | 12 月 5 日 | 两家实验室披露其未发布模型在测试中分别发现现有互联网密码学数学基础中的弱点，强调不影响 NIST 后量子标准、亦非迫在眉睫的公共威胁，并将自身后量子迁移提前至 2027 年上半年；体现前沿模型已实质影响互联网安全迁移时间表。**详见 Claude 专题页**与**详见 OpenAI 专题页**。 |
| DeepSeek | [DeepSeek Harness v0.2.3-alpha.4](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.4) | Coding Agent/Harness | 12 月 5 日 22:16 +08:00 | 新增实验性远程 SSH `Environment` 插件（在远端执行并受沙箱策略约束）、重启后会话续跑、子智能体失败原因回传，并打包后台输入 Computer Use 辅助程序；标志着开源 Coding Agent harness 正从本地文件编辑向远端隔离执行环境演化。**详见开源专题页**。 |

<figure class="source-image">
  <a href="https://www.minimax.io/blog/finance-last-exam"><img src="https://file.cdn.minimax.io/public/fle-fig1_framework-1-1796443505053.png?x-oss-process=image/format,webp" alt="Finance Last Exam 评测流程与硬性红线门槛造成的得分变化图" loading="lazy" /></a>
  <figcaption><a href="https://www.minimax.io/blog/finance-last-exam">图片来源：MiniMax Finance Last Exam 官方研究文章</a></figcaption>
</figure>

## 常规检查

| 厂商/机构 | 检查范围与结果 | 跨页/状态备注 |
|---|---|---|
| Anthropic | 官方 12 月 5 日联合声明已收入优先动态；12 月 4 日企业级 Inference hooks 文件检查 beta 与 12 月 3 日 Terraform provider beta 列入近两日/近三日补充；`claude-code-action` v1.0.296 等产品细节不在此页展开。 | **详见 Claude 专题页** |
| OpenAI | 官方 12 月 5 日联合声明已收入优先动态；12 月 4 日组织管理 Admin API（及 12 月 3 日 Health alerts）与 Apollo Research 独立评测访问争议列入近两日补充；Agents API `memory_stores`/`history_stores`、SDK `3.64.0`/`3.65.0`、Vie McCoy 离职与 `openai/math` PR #7 等不重复展开。 | **详见 OpenAI 专题页** |
| Cline / Pi Coding Agent | 已检查官方仓库、Releases 与行业检索：Pi 最新正式版 `v1.8.0` 发布于 12 月 3 日（新增无状态 MCP `2026-07-28` 协议支持），Cline 最新 release 为 11 月 26 日；两家未见达到合作、融资或公司级公告的新事件，常规版本更新**详见开源专题页**。 | **详见开源专题页** |
| 其余全球与中国厂商 | Meta AI、Microsoft Research/AI、Zhipu/GLM（最新官方条目为 12 月 2 日 `GLM-5.4` API 上线）、ByteDance Doubao/Seed（最新模型节点为 11 月 30 日 `Seed Audio 1.5` 与 12 月 2 日行业转述 `Seed TTS 3.0`）、Tencent Hunyuan（`UniRL` 为常规提交）均已完成检查，未见 24 小时窗口内可由官方发布时间确认的重大新品发布。 | 已核验无漏报 |

## xAI / Grok 专项检查

已逐项扫描 `x.ai/news`、`docs.x.ai`、`docs.grok.com`、`grok.com/product/bot/changelog`（含 RSS）、`grok.com/product/build/changelog`（含 RSS）、`grok.com/product/api/changelog`、`grok.com/builders`、`status.x.ai` 与 `github.com/xai-org`（覆盖 Grok 模型/API、DeepSearch、语音、编码、工具调用与 Agent 能力）：
- **主窗口（24 小时）**：`x.ai/news` 与 `docs.x.ai` API/model changelog 在本窗口内无新模型或 API 发布；`status.x.ai` 的 12 月 5 日云端 Agent 与 API 故障事件**详见 AaaS 专题页**。
- **近两日/近三日补充发现**：官方 `grok.com/product/bot/changelog` 与 `grok.com/product/build/changelog` 确认 **Grok Bot iOS/Android `1.30.0`**（12 月 4 日，Apple Health 读取与航班搜索卡片）、**Grok Bot `1.7.0`**（12 月 3 日，个人未共享 Bot 例程支持使用 Vault 已保存登录态与 Team Bot 访客统计）及 **Grok Build `2.0.9`**（12 月 3 日，新增 `grok about`/`grok generate-rule`/`--resume=-N`、`cursor-agent` 兼容别名及轻量化云端派发），均已分别归入下文近两日与近三日补充。
- **日期未确认**：官方开发者激励计划入口 `https://grok.com/builders`（Grok for Builders）已可公开访问，外部报道称其于 12 月 4 日开放申请，因官方页面本身未标明发布日期，纳入“日期未确认”。

## 播客

| 节目 | 日期（Asia/Shanghai） | 内容与行业意义 | 链接 |
|---|---|---|---|
| a16z AI（The a16z Show） | 12 月 5 日 19:00 | 与 Arena 联合创始人兼 CEO Anastasios Angelopoulos 对谈：为什么数百万次盲测对战能暴露静态 benchmark 忽略的真实偏好与模型差异，以及排行榜可信度边界。 | [收听页面](https://a16z.simplecast.com/episodes/who-decides-which-ai-model-is-best-arena-sTiYg57c) |
| Google DeepMind: The Podcast | 12 月 4 日 02:24 | Ep. 37 *Reading between the data: AI & economic growth*，探讨 Agentic AI 扩散、Solow 生产力悖论与劳动力市场结构影响。 | [Apple Podcasts](https://podcasts.apple.com/jp/podcast/reading-between-the-data-ai-economic-growth/id1476316441?i=1000805518683) |
| a16z AI（The a16z Show） | 12 月 3 日 23:00 | 对话 Pangram CEO Max Spero：当大模型能力提升，AI 生成内容检测为何仍重要以及信号特征的演化。 | [收听页面](https://a16z.simplecast.com/episodes/why-it-still-matters-to-know-whats-ai-pangrams-max-spero-HCxtfBPX) |
| No Priors | 12 月 3 日 19:00 | 对话 Lumaril 创始人 Ben Duffield 与 Mark Elliot：为何现有工业 AI 更依赖连接工厂传感器/ERP 并按产量付费，而非抽象的 AGI 替代论。 | [Apple Podcasts](https://podcasts.apple.com/us/podcast/why-agi-misses-the-real-manufacturing-problem-with/id1668002688?i=1000805454957) |
| The Cognitive Revolution | 12 月 3 日 17:27 | 联动 AI Alignment Podcast 专访 Zvi Mowshowitz：讨论 ASI 准备度框架与前沿实验室风险治理缺口。 | [节目页面](https://www.cognitiverevolution.ai/we-re-gonna-die-by-default-zvi-mowshowitz-on-asi-preparedness-from-the-ai-alignment-podcast/) |

Latent Space 的 12 月 4 日两期深度播客已于 12 月 5 日日报收录，本轮不跨日重复；Dwarkesh、NVIDIA AI Podcast 与 Microsoft Research Podcast 经检查在 72 小时窗口内无新节目。

## 近两日补充（24–48 小时）

| 厂商/机构 | 标题 | 类型 | 日期/状态 | 摘要与意义 |
|---|---|---|---|---|
| MiniMax | [MiniMax M4](https://www.minimax.io/blog/m4) | 模型发布 | 12 月 4 日 | 原生多模态 MoE，总参数 2.74T、每 token 激活 66B、上下文 100 万 token。参数与能力主张来自厂商原文，应与独立复测区分。 |
| MiniMax | [Forge V2.0](https://www.minimax.io/blog/forge-v2) | 训练系统 | 12 月 4 日 | 介绍 M4 背后的集群级 Agentic RL 系统与算法，覆盖大规模 rollout 调度与多专家蒸馏，作为模型发布的工程配套材料单列。 |
| Google Research | [Commitment tuning](https://research.google/blog/commitment-tuning-training-reasoning-models-without-annotated-rationales/) | 研究博客 | 12 月 4 日 | 提出在 RLVR 与对数似然之间连续插值的目标，并以 GARL 展示无需标注推理轨迹的冷启动训练路径；实验仍主要限于文本问答。 |
| Alibaba Qwen | [Qwen4-35B-A3B 开源发布](https://huggingface.co/blog/qwen4)（[QwenCloud 规格页](https://www.qwencloud.com/models/qwen4-35b-a3b)） | 开源多模态模型 | 12 月 4 日 | Apache-2.0 协议发布混合线性注意力（Gated DeltaNet）+ 稀疏注意力（QSA）多模态 MoE：主干约 35B（激活 ~3.8B）+ ~20.5B 分层 N-gram 嵌入表（PLE），原生支持 1M 上下文与音视频外文本/图像/视频输入，并同步上线 `transformers`、`llama.cpp`、`vLLM`、`SGLang`、`MLX` 与端侧 `LiteRT-LM`。 |
| Google / Gemini API | [Gemini 4 持久隐式缓存（SSD）](https://ai.google.dev/gemini-api/docs/changelog) | API 基础设施 | 12 月 4 日 | Gemini 4 模型现可将淘汰的隐式缓存前缀加密持久化到 SSD 最长 12 小时以提高命中率，且不额外收取存储费（ZDR 例外项目仍留在内存中）。 |
| NVIDIA | [NIM Tuning 2x 吞吐优化](https://developer.nvidia.com/blog/how-nvidia-nim-tuning-delivers-2x-throughput-for-open-models/) | 推理工程 | 12 月 5 日 01:49 +08:00 | 通过 Agentic 自动化调优 KV cache 精度、批处理、CUDA Graph 与投机解码，在 Blackwell 与 Hopper 37 个开源模型上实现几何平均 1.39x、最高 2x 的输出吞吐提升。 |
| NVIDIA | [Tensor Flop Utilization (TFU)](https://developer.nvidia.com/blog/measure-gpu-compute-efficiency-at-scale-with-nvidia-tensor-flop-utilization/) | 集群可观测性 | 12 月 5 日 00:00 +08:00 | 提出基于 GPU 遥测而非任务公式的 MFU 代理指标 TFU，在 6,144 张 GB200 上 174 项作业验证与真实 MFU 相关性达 0.98。 |
| Baidu / PaddlePaddle | [PaddleOCR-VL-1.8](https://huggingface.co/blog/PaddlePaddle/paddleocr-vl-18-higher-accuracy-faster-inference-b) | 文档解析 VLM | 12 月 4 日（博客） | 基于 `ERNIE-4.5-0.3B` 与新版 `PP-DocLayoutV4` 打造 0.9B 紧凑文档解析模型，引入四边形直接回归与自适应 2° 透视矫正，单张 A100 吞吐达 4.34 页/秒（OmniDocBench v1.6 厂商报告 97.44）。 |
| xAI / Grok | [Grok Bot 1.30.0 (iPhone/Android)](https://grok.com/product/bot/changelog#ios-v1.30.0) | 客户端/Agent 更新 | 12 月 4 日 | iPhone 1.30.0 新增只读 Apple Health 数据授权集成与航班搜索卡片；Android 1.30.0 同步上线航班搜索与全屏消息编辑器。 |
| Cohere | [Sovereign AI in Germany](https://cohere.com/blog/sovereign-ai-in-germany) / [The Cohere effect](https://cohere.com/blog/the-cohere-effect) | 行业策略/开源研究 | 12 月 4 日 | 分别阐述欧洲及德国监管下企业私有/主权 AI 部署要求，以及 Cohere 通过开放科学基金支持非营利一线工具的进展。 |
| OpenAI | [Apollo Research 独立评测争议（TechCrunch）](https://techcrunch.com/2026/12/04/openai-is-restricting-its-independent-evaluators-apollo-research-exec-says/) | 行业治理/评测 | 12 月 5 日 05:02 +08:00 | Apollo Research 研究负责人公开称 OpenAI 仅开放单一模型单阶段 RL 训练谱系供评估，双方围绕安全评测访问边界公开交锋。**详见 OpenAI 专题页**。 |
| OpenAI | [Admin API 组织与服务层级管控](https://developers.openai.com/api/docs/changelog) | API 治理 | 12 月 4 日 | 新增 `v1/organization`、`service_tier_settings` 与 `api_key_settings`，支持通过 CLI/SDK/Terraform 统一配置项目级密钥与服务层级权限。**详见 OpenAI 专题页**。 |
| Anthropic | [Claude Enterprise 推理钩子文件检查（Beta）](https://platform.claude.com/docs/en/release-notes/overview) | 企业安全 | 12 月 4 日 | 允许企业自有 AI 安全服务在 claude.ai 存储用户上传文件前按规则放行或拦截（同时含 12 月 3 日发布的官方 Terraform provider beta）。**详见 Claude 专题页**。 |
| Multiverse Computing | [Ash 端侧物理 AI 模型](https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model) | 具身智能 | 12 月 4 日 23:30 +08:00 | 在 Hugging Face 发布面向边缘端部署的紧凑机器人控制模型 Ash-Droid 与 Ash-Libero，强调延迟与内存减半。 |

## 近三日补充（48–72 小时）

| 厂商/机构 | 标题 | 类型 | 日期/状态 | 摘要与意义 |
|---|---|---|---|---|
| xAI / Grok | [Grok Bot 1.7.0](https://grok.com/product/bot/changelog#v1.7.0) | 个人/团队 Bot | 12 月 3 日 | 个人未共享 Bot 的自动化例程（Routines）支持自动填充 Vault 保存的站点登录凭据，Team Bot 新增独立用户与新增用户统计卡片，并取消强制更新全屏阻断。 |
| xAI / Grok | [Grok Build 2.0.9](https://grok.com/product/build/changelog#v2.0.9) | Coding Agent | 12 月 3 日 | 统一 CLI 线新增 `grok about`、`grok generate-rule`、`--resume=-N`、`cursor-agent` 兼容命令，大幅缩减 `&` 云端派发上传体积并支持基于 client metadata document 的 MCP 认证。 |
| Google Research | [MedGemma 2](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/) | 开源垂直模型 | 12 月 4 日 01:00 +08:00 | 基于 Gemma 4 推出 26B MoE（激活 4B）与 E4B 两款开源医疗健康模型，首次内置原生的 SQL/FHIR EHR 工具调用、Python 沙箱医学计算与引用溯源能力。 |
| Google / Gemini API | [Interactions API 对话中动态指令与工具](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/) | Agent API | 12 月 4 日 02:00 +08:00 | 在 Gemini 4 模型（Carbon/Neon/Hydrogen）上开放 `system_input` 公共预览，允许在多轮对话中途更新系统指令或增删工具而不使前缀缓存失效。 |
| LangChain | [LangSmith Engine Goals](https://www.langchain.com/blog/goal-oriented-agent-improvement-langsmith-engine) | Agent 运维平台 | 12 月 4 日 10:38 +08:00（RSS） | 推出面向业务目标的持续自改进 Agent 引擎 Engine Goals，通过自动分析生产 trace 提出提示词、工具与评测集修改建议。 |
| Mistral | [Mistral Crash Dynamics (Crashtral)](https://mistral.ai/news/mistral-crash-dynamics/) | 科学/物理基座模型 | 12 月 3 日 20:00 +08:00 | 发布面向汽车与工业工程的 Forged 系列首个物理基座模型 Crashtral，数秒内以毫米级精度预测整车正面碰撞形变，开放早期预览并计划 2027 年 1 月开源权重（前一日已录 Mistral 12 月 3 日文档 release notes，此处不重复）。 |
| LlamaIndex | [General VLMs vs. Specialized Parsers](https://www.llamaindex.ai/blog/the-frontier-of-document-parsing) | 评测分析 | 12 月 3 日 | 基于 56 个系统的 ParseBench 2 榜单对比显示，通用 VLM 在纯文本读取略优，但专用文档解析器在图表数据抽取（领先约 30 分）与视觉定位上仍具显著优势。 |
| Moonshot / Kimi | [KHA v0.6.0（Kimi Hosted Agents Go SDK/CLI）](https://github.com/MoonshotAI/kha/releases/tag/v0.6.0) | 托管 Agent SDK | 12 月 3 日 13:47 +08:00 | 新增带签名校验的项目级 Webhooks、内置 `agent_toolset_20261101`、自托管 worker Skill 协议协商与多语言 `X-Language` 支持。 |
| Moonshot / Kimi | [Kimi Code Desktop 1.6.0 & CLI 2.9.0](https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.6.0) | 桌面/CLI 生态 | 12 月 3 日 20:33 +08:00 | 桌面端增强草稿内 `/` 技能胶囊触发与中英文标点隔离，CLI 2.9.0 新增 `/workspace` 在个人与企业工作区之间切换。 |
| Alibaba Qwen | [Qwen Code v0.29.4](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.4) | Coding Agent 生态 | 12 月 4 日 09:10 +08:00 | Managed Agent 内部监听支持原生 TLS/mTLS 证书轮换，Web Shell 为受信任工作区增加任务推荐，定时持久化会话支持向多达 16 个渠道投递最终结果。 |
| AllenAI | [Molmo 3 开源 3D 视觉语言模型](https://huggingface.co/blog/allenai/molmo3) | 开源多模态 | 12 月 3 日 23:55 +08:00 | 全面开源权重、数据与代码，将 3D 空间定位、几何理解与具身推理整合进通用图像与视频 VLM 框架。 |

## 日期未确认

- **xAI `Grok for Builders`**（[grok.com/builders](https://grok.com/builders)）：官方申请页面已公开上线，向开发者与开源维护者提供早期功能测试、Ultra 订阅与团队直连渠道；多家媒体与社区称该计划于 12 月 4 日启动，但官方页面本身未标注发布日期，因此保留在“日期未确认”。
- **StepFun `Step 5 Pro` 预训练完成**（[stepfun.com/step-5](https://www.stepfun.com/step-5/)）：阶跃星辰官网 `step-5` 交互页面源码已明确披露下一代旗舰 `Step 5 Pro`（稀疏 MoE、1M 上下文、原生多模态、引入“稳定性 Scaling Law”）已完成预训练并进入后训练打磨阶段，多家外部报道称其于 12 月 3 日公布；因官网单页未输出独立时间戳且模型尚在后训练中、未公开 API 或权重，暂标“日期未确认”与“厂商自报基座评测”。

## 观察池

- **DeepSeek《AI 系统性风险管理政策摘要》**：12 月 3 日多家媒体与社区引用 DeepSeek 透明中心发布的 12 页 L1–L3 前沿模型风险分级与开源门槛文件；但本轮自动化核查中 [DeepSeek Transparency Center](https://www.deepseek.com/en/transparency/) 返回 HTTP 202、引用的 `fe-static.deepseek.com` PDF 链接返回 HTTP 403，尚未直接读取到完整 PDF 原文，故留待观察池并标注访问限制。
- **Tencent WeChat Vision `WeGen2`**（[arXiv:2612.01618](https://arxiv.org/abs/2612.01618)）：12 月 1 日/2 日提交、12 月 3 日受广泛讨论的 61B（激活 7B）原生像素空间统一多模态生成/编辑模型，超出 72 小时主窗口或属学术预印本，保留为观察背景。
- **SeaWolf-AI `ColdWeight`**（[Hugging Face 社区文章](https://huggingface.co/blog/SeaWolf-AI/stop-baking-facts-into-weights-coldweight-takes-a)）：12 月 5 日 16:03 +08:00 发布，宣称在不微调权重的条件下让 35B 模型事实问答从 20 提升至 56，但明确声明核心管线闭源且未公开细节，暂作观察池。
- **Microsoft `Sico` 项目页**：沿用本日早先记录，页面发布时间无法确认或缺少一手发布时间戳，暂留观察，不作为当日发布事实。

## 一句话总结

前沿实验室正把重心从单纯堆参数转向 **长时程真实业务红线评测（FLE v1.0）、安全/密码学底层迁移，以及开源多模态与端侧推理工程的全面落地**。

## 采集状态

已全面覆盖规范列出的全球与中国厂商、研究机构、Agent 框架（含 Cline / Pi / DSH 生态信号）及六类播客，并将 Moonshot/Kimi 与 MiniMax 独立核查；显式完成 xAI/Grok 全量官方入口（News、Docs、Bot/Build/API Changelog、Builders、Status 与 `xai-org` GitHub）专项扫描。受限来源包括 X 未登录时间线、DeepSeek 透明中心自动化返回 202/403、部分客户端渲染中文官网（已由官方 GitHub/Hugging Face/文档补充交叉核验）、Baidu Research 维护页、`grok.com/builders` 无明确时间戳，以及 Microsoft AI / LlamaIndex RSS 不可用。初始候选 **46** 条，保留 **41** 个唯一来源；最终来源不为 0，未触发第二轮扩展搜索。

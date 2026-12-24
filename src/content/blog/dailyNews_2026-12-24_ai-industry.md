---
title: "主流 AI / Agent 厂商技术动态日报"
date: "2026-12-24T00:00:00+08:00"
updatedAt: "2026-12-24T11:10:40+08:00"
description: "主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredTitle: "Beyond prefill-decode: scaling open-weight multimodal LLMs with TEPD disaggregation"
featuredUrl: "https://blog.cloudflare.com/tepd-disaggregation/"
featuredSummary: "Cloudflare 发布 TEPD（Tokenize-Encode-Prefill-Decode）四阶段分离推理架构，在 Workers AI 的 DeepSeek-V4.1-Flash-1214 生产环境中将 p95 TTFT 降低 51.9%、Prompt 吞吐提升 24.2%，并计划推广至全平台开源权重模型。 主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredPublishedAt: "2026-12-23"
featuredTags: ["Cloudflare","Workers AI","TEPD","Inference","DeepSeek"]
featuredImage: "https://blog.cloudflare.com/_image?href=https%3A%2F%2Fblog.cloudflare.com%2F_emdash%2Fapi%2Fmedia%2Ffile%2F01MAJ6HRKC25689X276V1CN1VY.png&w=1200&h=675&f=webp&fit=cover&position=center"
featuredImageAlt: "Cloudflare 官方博客配图：面向多模态开源大模型的 TEPD 四阶段分离推理架构（Beyond prefill-decode）"
featuredImageCaption: "图片来源：Cloudflare Blog — Beyond prefill-decode: scaling open-weight multimodal LLMs with TEPD disaggregation（2026-12-23）"
tags:
  - "3D"
  - "观察池"
  - "日期未确认"
  - "未证实传闻"
  - "Agent"
  - "Agent Architecture"
  - "AI"
  - "AI Cloud"
  - "AI for Science"
  - "AI Hardware"
  - "AI Safety"
  - "Aleph Alpha"
  - "Alibaba"
  - "Animation"
  - "Anthropic"
  - "Antigravity"
  - "AOF"
  - "Ascend"
  - "Automotive"
  - "AWS"
  - "AWS Quick"
  - "B300"
  - "Baidu"
  - "Benchmark"
  - "Blackwell"
  - "ByteDance"
  - "ChatGPT"
  - "Chemistry"
  - "Chip Design"
  - "Claude Code"
  - "Cloudflare"
  - "Codex"
  - "Coding Agent"
  - "Cohere"
  - "Compliance"
  - "Compute"
  - "Computer Use"
  - "Consumer Agent"
  - "Cryptography"
  - "Cybersecurity"
  - "D270"
  - "DeepSeek"
  - "DeepSeek Harness"
  - "Differential Privacy"
  - "Dory2.0"
  - "Doubao"
  - "DSH"
  - "EDA"
  - "Embodied AI"
  - "Enterprise"
  - "Enterprise Agent"
  - "Epoch AI"
  - "Export Control"
  - "Fairwind"
  - "Figure AI"
  - "FinOps"
  - "Formal Verification"
  - "Full-Duplex"
  - "Gemini 4 Argon"
  - "Gemini Helium"
  - "GLM-5.4"
  - "Google"
  - "Google DeepMind"
  - "Google Research"
  - "Governance"
  - "GPT-Ada"
  - "Grok"
  - "Hardware"
  - "HBM"
  - "HPE"
  - "Hunyuan"
  - "Hy World 3"
  - "Industry"
  - "Inference"
  - "Intel"
  - "Investment"
  - "IPO"
  - "Kimi"
  - "Kimi Code"
  - "Kimi K3.2 Flash"
  - "LangChain"
  - "LangSmith"
  - "Lean"
  - "License"
  - "LiveKit"
  - "LLM"
  - "Loop Transformer"
  - "M&A"
  - "macOS"
  - "Math"
  - "MCP"
  - "Meta"
  - "METR"
  - "Microsoft"
  - "MiniMax"
  - "Mistral"
  - "Mistral Vibe"
  - "ModelScope"
  - "Moonshot"
  - "Multi-Agent"
  - "Multimodal"
  - "NVIDIA"
  - "Open Source"
  - "Open Weights"
  - "OpenAI"
  - "OpenCode"
  - "Organization"
  - "Pipecat"
  - "Policy"
  - "Pricing"
  - "Production"
  - "Qianfan"
  - "Quantum"
  - "Regulation"
  - "Reinforcement Learning"
  - "Release"
  - "Research"
  - "Robotics"
  - "Rumor Debunk"
  - "Rust"
  - "Safety"
  - "Sandbox"
  - "SDK"
  - "SEC"
  - "Security"
  - "Security Audit"
  - "Semiconductor"
  - "SGLang"
  - "Shopping"
  - "SK hynix"
  - "Small Model"
  - "Sovereign AI"
  - "SpaceXSI"
  - "Supply Chain"
  - "Tencent"
  - "TEPD"
  - "Threat Intelligence"
  - "Vera Rubin"
  - "vLLM"
  - "Voice Agent"
  - "Voyager"
  - "Whistleblower"
  - "Workers AI"
  - "World Model"
  - "xAI"
  - "Zhenwu"
  - "Zhipu"
---

# 主流 AI / Agent 厂商技术动态日报（2026-12-24）

> 采集时间：`2026-12-24T11:06:00+08:00`（Asia/Shanghai）  
> 基准时间：`2026-12-24T11:00:37+08:00`  
> 主窗口：近 24 小时（`2026-12-23 11:00 +08:00` 至 `2026-12-24 11:00 +08:00`）  
> 补充窗口：`近两日补充`（24–48h：`2026-12-22 11:00` – `2026-12-23 11:00`）、`近三日补充`（48–72h：`2026-12-21 11:00` – `2026-12-22 11:00`）  
> 去重说明：已对照 `2026-12-23` 日报全面去重，不将昨日已收录的 12-22 项（Mistral Discovery、MiniMax EDA、Grok Forrester Wave/Android、Meta Muse Network、Devin iOS、SAP/Pigment 等）重复列为今日新增。跨专题内容已分别注明 `详见 Claude 专题页`、`详见 OpenAI 专题页`、`详见开源专题页`。**Moonshot / Kimi 与 MiniMax 严格分列。**

## 今日概览

- **开源权重与循环架构双线爆发**：智谱/Z.ai 开源 754B Loop Transformer 旗舰 **GLM-5.4** 权重（同步获 **vLLM Day-0** 跨英伟达/AMD/昇腾支持，GB300 单会话 465 tok/s/user），但上线 4 小时后无说明将 MaaS 安全审查门槛由 $10B 下调至 $1B，引发中型云托管合规关注；同窗口补录 NVIDIA 循环层 4B 小模型 **Dory2.0-4B**。
- **并购整合、前沿监管与安全交锋**：**Cohere 与 Aleph Alpha** 完成跨大西洋主权 AI 合并；**Sam Altman** 呼吁美政府设立专责联邦监管机构并限制前沿智能上限，同日**美参议员 Blumenthal** 发函警告 OpenAI、Google、Meta 与 **SpaceXSI** 不得报复吹哨人；**微软安全博客**首度曝光包含 **DeepSeek Harness** 在内的真实攻击者多 Agent 会话（$30 耗 16 亿 Token 扫 25 家金融机构）；**Symbolic Software** 审计 Anthropic 222 份密码学笔记质疑“验证门面”。
- **科学/3D/算力落地与国内动态**：Google Research 用 Antigravity `/teamwork` 多 Agent 在 NMR 分子解析达 95% Top-1，OpenAI 展示 **GPT-Ada** 可编辑 3D 物理动画，腾讯混元发布 **Hy World 3** 并辟谣 40% 裁员传闻；百度智能云披露千帆调用年增 30 倍、沙箱增超 130 倍；**Intel GPU D270**、**Cloudflare TEPD**、**SK hynix 100 亿美元基金** 与 **Figure AI 400 台人形集群** 同步推进基础设施演进。**xAI / SpaceXSI / Grok 官网与开发者文档无新增模型或产品发布**（仅上述参议院外部监管函点名 SpaceXSI）。

## 重点动态（近 24 小时）

| 厂商 / 机构 | 标题 | 类型 | 日期 / 状态 | 中文摘要 | 为何重要 | 原文链接 |
|---|---|---|---|---|---|---|
| Zhipu / Z.ai | GLM-5.4 754B Loop Transformer 权重正式开源 | 模型开源 | 2026-12-23 / 官方已确认 | Z.ai 在 Hugging Face 与 ModelScope 开放 GLM-5.4 权重（总参 754B、约 32B 激活、1M 上下文，原生支持图文视频）；采用 Loop Transformer 架构（中间 28 层循环计算两次），官方称智能水平比肩 2–3T 级模型。 | 国产头部旗舰将循环层稀疏 MoE 推向 750B+ 规模开源，拓展“泛 Coding”与多模态 Agent 底座选择。 | https://huggingface.co/zai-org/GLM-5.4 |
| Zhipu / Z.ai / vLLM | GLM-5.4 on vLLM: Day-0 Support for Large Looped Model | 推理支持 / 基准 | 2026-12-23 / 官方技术博客 | vLLM 与 Inferact 实现 GLM-5.4 Day-0 支持（覆盖 GB300/B300、AMD MI350X 与华为昇腾 950/Atlas A3）：GB300 AgentX 单会话 P90 达 465 tok/s/user（TTFT 1.19s），512 并发达 65.6K tok/s/GPU，且前 41 步 RL 1,860 万 Token 零误差对齐。 | 首次在开源推理栈中完整工程化循环层双库稀疏注意力与跨英伟达/AMD/昇腾适配，加速大模型低延迟私有部署。 | https://vllm.ai/blog/2026-12-23-glm54-day0 |
| Zhipu / Z.ai | GLM-5.4 许可证发布 4 小时后下调 MaaS 安全审查门槛（$10B → $1B） | 开源治理 / 许可 | 2026-12-23 / 官方提交记录 | 权重上线约 4 小时后，Z.ai 通过无说明提交 `Update LICENSE`（commit `e123c58`）中英文同步将 MaaS 商业服务强制安全审查门槛从 12 个月总收入 100 亿美元降至 10 亿美元（普通企业自用与转发免审）。 | 开源权重许可的营收门槛正扩散至中型云厂商，直接影响 Cloudflare 等 API 托管方的合规接入。 | https://huggingface.co/zai-org/GLM-5.4/commit/e123c583d8cea643b7fec941d9b4b925a4ca4c2b |
| Cohere / Aleph Alpha | Cohere and Aleph Alpha complete business combination | 并购完成 | 2026-12-23 / 官方已确认 | 通过全部监管审批完成合并，统一以 Cohere 品牌运营，成为首个横跨加拿大与德国的主权 AI 厂商；Ilhan Scheer 任 COO、Samuel Weinbach 任 CRO，并深化与 Schwarz Digits 及 STACKIT 合作。 | 跨大西洋主权 AI 阵营实质整合，强化针对政府、金融、能源等受监管行业的本地/气隙部署竞争格局。 | https://cohere.com/blog/cohere-and-aleph-alpha-complete-business-combination |
| Microsoft Security | Behind the prompts: What agentic attackers' own conversations reveal | 威胁情报 / 安全 | 2026-12-23 / 官方已确认 | 分析数百台暴露的 AOF 服务器真实会话（含 CyberStrikeAI、ARTEX 与 DeepSeek Harness）：一例 DSH 协调者指挥 14 个 worker 自主中止弱口令爆破以防损伤 Cloudflare 信誉；另例 5 天耗近 16 亿 Token（95% 缓存）仅约 $30 攻击 25 家金融机构。 | 首次以一手攻击者对话揭示多 Agent 进攻框架已具备低成本、高自治协调能力，同时暴露“人机目标误解”。 | https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/ |
| US Senate / 四大实验室 | 参议员 Blumenthal 发函警告 OpenAI、Google、Meta 与 SpaceXSI 不得报复吹哨人 | 监管动向 | 2026-12-23 / 官方PDF（未直抓，经多源核实） | 美参议院常设调查小组委员会资深成员 Blumenthal 向马斯克（SpaceXSI）、扎克伯格、奥特曼与皮查伊致函（抄送主席 Ron Johnson），分别点名前 xAI 工程师 Devin Kim 诉讼、Meta 仲裁禁言令及 OpenAI/Google 过往解雇争议。 | 在 2027 年 1 月第 120 届国会履新前，将前沿 AI 实验室内部治理与员工保护推上联邦调查议程。 | https://www.hsgac.senate.gov/wp-content/uploads/2026.12.23-Letters-from-Senator-Blumenthal-to-AI-Companies-on-Whistleblower-Retaliation.pdf |
| OpenAI / Sam Altman | Sam Altman 提议成立美国联邦 AI 监管机构（详见 OpenAI 专题页） | 政策倡议 | 2026-12-23 / TechCrunch 核实 | 奥特曼在 X 发文呼吁设立专责联邦机构，仅监管可能引发灾难性风险的最前沿 AI 实验室，要求满足共同能力上限与安全案例审查，并称未来或需限制模型相对人类的智能上限；初创、开源与下游开发者豁免。 | 头部实验室 CEO 罕见主动呼吁联邦级能力封顶，预示前沿安全立法与“是否限制开源/大厂”博弈升温。 | https://techcrunch.com/2026/12/23/sam-altman-proposes-a-new-federal-agency-says-ai-safety-requires-the-attention-of-the-federal-government/ |
| Anthropic Research | Tools for building a golden library for all of mathematics（详见 Claude 专题页） | 科研 / 形式化验证 | 2026-12-23 / 官方已确认 | 数学家 David Jordan 与 Anthropic 协作，用 Opus 5.5/5.6 与 Fable 5.2 构建量子拓扑 Lean 形式化库：含 421 个顶峰定理/猜想、1,819 条支撑定理、24,957 个定义及 356,248 个 Lean 文件（约 7,700 万行代码）。 | 将 AI 形式化数学从单点难题（如 FLT/RH）推向成体系的现代前沿数学定义底座与工具链。 | https://www.anthropic.com/research/tools-for-a-golden-library |
| Symbolic Software / Anthropic | Making sense of Anthropic's crypto dump（详见 Claude 专题页） | 独立安全审计 | 2026-12-23 / 专业机构核查 | 巴黎密码学审计机构审阅 anthropics/crypto-notes 全部 222 份笔记，指出 10 个“验证门面”案例：如 ML-DSA 归约代价（2^165）反高于直接攻破（2^112）、Sylvanite 界限约 80,700 登录即失效、常时代码在 Apple M2 出现 25–26% 缓存预取泄漏。 | 提醒业界“Lean 通过编译”不等同真实安全性，批量释放 AI 生成论文易制造超出人类审阅能力的噪声。 | https://symbolic.software/blog/2026-12-23-anthropic-crypto-dump/ |
| OpenAI Research | Animating worlds（详见 OpenAI 专题页） | 研究预览 / 3D | 2026-12-23 / 官方已确认 | 深入展示 Voyager 计划下 GPT-Ada 编写代码调用专业 3D 与物理仿真工具制作全可编辑动画（如 900 万网格水下气泡、0.14mm 雨滴表面张力、1,200 万条光路），支持对话迭代、手工修改与音效同步，并可转换为可玩游戏。 | 以“代码驱动可编辑 3D 管线”替代不可控像素视频抽卡，重塑专业动画与游戏资产生产流。 | https://openai.com/index/animating-worlds/ |
| Google Research | Transforming raw NMR spectra into precise molecular structures | 科学研究 / Agent | 2026-12-23 / 官方已确认 | 融合化学规则、3D 神经网络模拟器（NMRNet）与 Antigravity `/teamwork` 多 Agent 框架（Gemini 4 Argon），在 20 题无联网实验 NMR 基准获 95.0% Top-1（19/20）与 100% Top-3 精确匹配，均值 Morgan Tanimoto 0.98。 | 实证“确定性物理验证器 + 对抗批评多 Agent”在实验化学结构解析中接近基准饱和，较单 Agent 提升近一倍。 | https://research.google/blog/transforming-raw-nmr-spectra-into-precise-molecular-structures/ |
| Google DeepMind | Gemini Helium for cyber 正式向 Fairwind 获批账户开放 | 模型更新 / 安全 | 2026-12-23 更新（原发 12-18） / 官方已确认 | 12 月 23 日编辑注更新宣布上线防御型 Helium for cyber：Collinear CWE-bench v2 漏洞修复 Pass@1 达 70.5%（逼近 Neon 70.7% 而成本减半），WebExploitBench v1.2 漏洞召回率 47.2%（Hydrogen 为 35.6%）。 | 防御型轻量高速模型加入 Fairwind 阵营，压低企业级高频并行渗透测试与补丁验证成本。 | https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/ |
| Cloudflare | Beyond prefill-decode: scaling open-weight multimodal LLMs with TEPD disaggregation | 推理架构 | 2026-12-23 / 官方已确认 | Workers AI 推出四阶段分离架构 TEPD，将 CPU 分词（T）与 GPU 视觉编码（E）从 Prefill/Decode 剥离独立扩缩容；率先在 DeepSeek-V4.1-Flash-1214 上线，仅 4 张单卡编码器撑起全量流量，p95 TTFT 降 51.9%、Prompt 吞吐增 24.2%。 | 指明多模态开源模型规模化服务的新瓶颈已前移至分词与视觉编码，并正向上游 SGLang 贡献补丁。 | https://blog.cloudflare.com/tepd-disaggregation/ |
| Baidu AI Cloud | 百度智能云超级智能体大会发布“小搭”及五级能力模型 | 产品 / 企业落地 | 2026-12-23 / 央媒现场报道 | 发布国内首个企业级主动服务助理“小搭”、百度搭子×秒哒联合版与企业智能体五级模型（L1–L5，L3 流程闭环为拐点）；披露过去一年千帆外部模型调用量增 30 倍、沙箱服务总量增超 130 倍，百度搭子服务 7,000+ 企业。 | 量化国内公有云企业级 Agent 沙箱与调用爆发式增长，云平台正从托管应用转为 Agent 的“直接用户”。 | https://www.stdaily.com/web/gdxw/2026-12/23/content_635027.html |
| Tencent Hunyuan | Tencent launches Hy World 3 to turn images into editable 3D worlds | 世界模型 / 3D | 2026-12-23 报道（12-22 发布） / 媒体核实 | 支持文字/单图/多图/全景图生成可漫游且可编辑的 3D 环境：先生成 8K 全景并结合单次前向 3D 高斯重建与视角一致性记忆，借助 Hy3D 与编程 Agent 拆分、在 Blender 中直接移动或替换单个物体。 | 打通“3D 世界生成 → 组件级 Mesh 拆分 → 编程 Agent 编排交互”，显著降低游戏原型与场景制作门槛。 | https://technode.com/2026/12/23/tencent-launches-hy-world-3-to-turn-images-into-editable-3d-worlds/ |
| Intel | Intel GPU D270: Software Ready for Evolving AI Models | 算力硬件 / 生态 | 2026-12-23 / 官方新闻稿 | 公布 Xe3P 推理卡 D270（最高 480GB LPDDR5X、350W 风冷 PCIe）软件就绪与跑分：单卡运行 Qwen4-35B-A3B MXFP4（vLLM/SGLang）交互近 1,000 tok/s（TPOT <8ms）、高吞吐超 2,000 tok/s（TPOT <30ms），并完成 DeepSeek V4.1 Flash 1214 与 Muse Glimmer 1.5 验证。 | 以大容量 LPDDR5X 避开 HBM 封装瓶颈，展示非英伟达推理卡借开源生态（vLLM/SGLang）快速适配前沿架构的进展。 | https://www.intel.com/content/www/us/en/newsroom/news/artificial-intelligence/gpu-d270-frontier-ai-models.html |

<figure class="source-image">
  <a href="https://blog.cloudflare.com/tepd-disaggregation/"><img src="https://blog.cloudflare.com/_image?href=https%3A%2F%2Fblog.cloudflare.com%2F_emdash%2Fapi%2Fmedia%2Ffile%2F01MAJ6HRKC25689X276V1CN1VY.png&amp;w=1200&amp;h=675&amp;f=webp&amp;fit=cover&amp;position=center" alt="Cloudflare 官方博客配图：面向多模态开源大模型的 TEPD 四阶段分离推理架构（Beyond prefill-decode）" loading="lazy" /></a>
  <figcaption><a href="https://blog.cloudflare.com/tepd-disaggregation/">图片来源：Cloudflare Blog — Beyond prefill-decode: scaling open-weight multimodal LLMs with TEPD disaggregation（2026-12-23）</a></figcaption>
</figure>

## 常规与生态动态（近 24 小时）

| 厂商 / 机构 | 标题 | 类型 | 日期 / 状态 | 中文摘要 | 为何重要 | 原文链接 |
|---|---|---|---|---|---|---|
| SK hynix | SK hynix commits $10 billion in cash to external AI and semiconductor fund | 产业资本 | 2026-12-23 / 监管披露转引 | 韩国存储巨头披露将通过设立外部基金在一年投资期内分期投入 100 亿美元现金，布局 AI 与半导体长期生态。 | HBM 龙头利用盈利红利加码外部资本池，巩固全球 AI 供应链与上游投资主导权。 | https://mlq.ai/news/sk-hynix-commits-10-billion-in-cash-to-external-ai-and-semiconductor-fund/ |
| ByteDance / Doubao | ByteDance's Doubao takes control of in-car features in AIVA's $36,000 electric SUV | 端侧落地 / 汽车 | 2026-12-23 / 媒体核实 | AIVA ME7 纯电 SUV（预售 25–35 万元）开启预订，深度集成豆包大模型并打通空调、氛围灯及 17.3 英寸娱乐屏感知，月底覆盖 17 城展车、1 月扩至 46 城。 | 国内消费级大模型正从车机语音问答升级为可感知乘客状态并控制车控硬件的系统级智能体。 | https://technode.com/2026/12/23/bytedances-doubao-takes-control-of-in-car-features-in-aivas-36000-electric-suv/ |
| Tencent Hunyuan | 知情人士否认“腾讯混元团队大裁员 40%”，确认正常调整并持续招人 | 组织动态 / 辟谣 | 2026-12-23 22:41 +08:00 / 媒体核实 | 回应社交平台“裁员超 40%”传言称系谣言，涉岗仍属少数且多模态团队仍在招聘；回顾 3 月撤销 AI Lab 并入混元、7 月合并基础模型部由姚顺雨统筹。 | 澄清国内大厂 AI 团队变动噪音，折射腾讯高资本开支下资源集中化而非收缩的信号。 | https://www.guancha.cn/CaiJing/2026_12_23_913721.shtml |
| Moonshot / Kimi | Artificial Analysis：Kimi K3.2 Flash 追平旗舰 K3.1 Pro，输出 Token 激增至 3.4 倍 | 第三方评测 | 2026-12-23 / 媒体核实 | AA 智能指数获 43 分（持平 K3.1 Pro 与 MiniMax M4，领先 DeepSeek V4.1 Flash 5 分），AA-Briefcase 达 1,747 Elo（接近 GPT-6.3 Astra 的 1,750），但单任务平均输出达 27.7 万 Token。 | 提示 Flash 级轻量模型靠“更长思考”换取旗舰分数，实际总账单须结合单价与输出长度评估。 | https://technode.com/2026/12/23/kimi-k3-2-flash-matches-moonshots-flagship-model-and-beats-deepseek-in-ai-benchmark/ |
| Moonshot / Kimi | MoonshotAI/kimi-code kimi-code-desktop@1.8.0（详见开源专题页） | 产品发版 | 2026-12-23 18:18 +08:00 / GitHub Release | 桌面端支持将粘贴网页链接自动渲染为带标题和图标的胶囊、从 Git/GitLab monorepo 子目录安装自定义插件，并为供应商新增单模型参数配置。 | 体现 Kimi Code 桌面端在插件生态分发与多模型自定义配置上的持续打磨。 | https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.8.0 |
| DeepSeek Harness / DSH | deepseek-ai/deepseek-harness dsh-v0.4.0-alpha.1（详见开源专题页） | 开源发版 | 2026-12-23 21:50 +08:00 / GitHub Release | 0.4 首版 alpha：新增辅助模型按任务配置、工作区多本地目录支持、CUA 相对鼠标位移与暂停胶囊，并新增导入 Kimi Code、ZCode 与 Antigravity 来源 MCP 服务器。 | 开源编码 Harness 开始打通竞品 MCP 配置迁移并细化多模型成本分工。 | https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.1 |
| Mistral AI | mistralai/mistral-vibe v3.2.9 | 开源发版 | 2026-12-23 19:35 +08:00 / GitHub Release | 新增设备码登录流程、Unix 下无头运行结束后默认保留后台进程、修复会话包含 GIF 动图导致后续轮次失败以及 `/goal` 长任务提前误判阻塞。 | 改善 SSH/无头 CI 环境下的登录与长程自治任务稳定性。 | https://github.com/mistralai/mistral-vibe/releases/tag/v3.2.9 |
| Epoch AI / NVIDIA | What does Nvidia's Rubin mean for AI compute growth? | 研究分析 / 算力 | 2026-12-23 / 独立研究报告 | 基于近 200 亿美元 Vera Rubin 系统营收测算首季售出约 20 万颗 Rubin GPU（中位数 21 万，置信区间 17–24 万，合 ~180 万 H100e FP8 算力）；但因内存容量/带宽增幅弱于算力，IPI 实测相对 Blackwell 性价比仅约 +20%。 | 泼冷“纸面 FP8 3.5× 跃升”预期，为云厂与实验室规划 2027 推理集群 ROI 提供客观基准。 | https://epoch.ai/latest/nvidia-rubin-ai-compute-buildout |
| Alibaba / WSJ | AI agent spots banned Nvidia chips in Alibaba's code, researcher says | 合规 / 出口管制 | 2026-12-23 / 媒体转引 WSJ | 研究者 Andrew Gritsevskiy 用万余 Agent 扫库时发现阿里公开代码将受限 B300 伪装命名为“L20D”（显存 287.4GB 接近 B300 的 288GB），并指向乌兰察布/上海机房代号；阿里已删除多份文件且未置评，另一报告称记录不能证明物理位置。 | 发生在美国国会芯片追踪法案待总统签署节点，进一步加剧中国云厂高端算力合规压力。 | https://thenextweb.com/news/banned-nvidia-chips-alibaba-code-l20d-b300-wsj |
| Zhipu / MACCUS | 独立分析：GLM-5.4 将审查门槛降至 $1B 将波及 Cloudflare 与 OVHcloud | 许可分析 | 2026-12-24 / 独立技术媒体 | 对比指出 GLM-5.3 门槛仍为 $10B，而 GLM-5.4 降至 $1B 后 Cloudflare（年营收 $2.17B）与 OVHcloud（€1.145B）等中型云厂被纳入审查范围；并横评 Kimi K3.1 Pro（$20M）、Mistral 5（全员/十亿商业授权）与 DeepSeek V4.1 Flash（MIT）。 | 系统厘清主流开源权重模型日益分化的商业托管许可门槛图谱。 | https://maccus.fr/en/glm-5-4-license-change/ |
| LangChain | Everything You Need to Take an Agent to Production | 工程架构博客 | 2026-12-23 / 官方已确认 | 给出持续运行 Agent 上线前七问清单，涵盖多入口适配器、后台任务队列与断点续跑、多用户并发/打断策略、分层长期记忆与“Dreaming”清理、凭据代理与审批护栏、追踪评测。 | 凝练生产级 Persistent Agent 从原型走向 SLA 可靠服务的基础设施标准件。 | https://www.langchain.com/blog/everything-you-need-to-take-an-agent-to-production |
| AWS / HPE | How Hewlett Packard Enterprise (HPE) built multicloud financial management with AWS Quick | 企业实践 | 2026-12-23 / 官方博客 | HPE 基于 Amazon Redshift 与 AWS Quick 搭建跨云账单字段标准化与主题语义层，让高管与工程师直接以自然语言自助查询多云成本。 | 展示大型 IT 巨头将 Agentic BI 落地至多云 FinOps 内部运营的典型架构。 | https://aws.amazon.com/blogs/machine-learning/how-hewlett-packard-enterprise-hpe-built-multicloud-financial-management-with-aws-quick/ |
| OpenAI | OpenAI 将于 2027-01-15 停止 Intel Mac 版 ChatGPT 与 Codex 官方支持（详见 OpenAI 专题页） | 平台兼容变更 | 2026-12-23 报道（源自 12-18 更新日志） / 媒体核实 | 受影响范围包括 ChatGPT 桌面端、Codex CLI（含 `codex exec`）及 Codex IDE 扩展；既有安装不会被禁用但不再保证兼容或修复，旧版 ChatGPT Classic 将于 1 月 30 日退役。 | 提醒仍用 Intel Mac 运行自动化 CI/CD `codex exec` 的研发团队及时迁移至 Apple Silicon 或 Linux。 | https://mlq.ai/news/openai-will-end-chatgpt-and-codex-support-on-intel-macs-on-jan-15/ |
| OpenAI | openai/openai-python v3.76.1（详见 OpenAI 专题页） | SDK 发版 | 2026-12-23 11:12 +08:00 / GitHub Release | 紧急修复移除项目速率限制对象中的 `source` 字段；同期 `openai/codex` 发布预览版 `rust-v0.181.0-alpha.14`。 | 紧跟前一日 v3.76.0 的接口字段修正，避免企业项目配额集成报错。 | https://github.com/openai/openai-python/releases/tag/v3.76.1 |
| Anthropic | anthropics/claude-code v2.1.357（详见 Claude 专题页） | 工具发版 | 2026-12-23 11:05 +08:00 / GitHub Release | 常规维护版本，包含错误修复与稳定性改进。 | 保持每日高频迭代节奏。 | https://github.com/anthropics/claude-code/releases/tag/v2.1.357 |
| Anthropic | TechCrunch 跟进 METR 驻场报告：人类正艰难追赶十倍规模 Agent 影子组织（详见 Claude 专题页） | 深度报道 | 2026-12-23 / 媒体核实 | 梳理 METR 消耗约 1 亿美元等值 API Token 后的核心分歧：10 月下旬仅 3% 指令直接来自人类、45% 来自其他 Agent，引发前研究员与监管圈对独立评估与财务审计透明度的讨论。 | 将前日技术审计转化为公众、资本市场与审计机构关注的公司治理议题。 | https://techcrunch.com/2026/12/23/inside-anthropic-ai-agents-run-the-show-and-humans-try-to-catch-up/ |
| SEC / Anthropic | SEC 问询函曾施压 Anthropic 在 IPO S-1 文件采用 “super intelligence” 术语（详见 Claude 专题页） | 资本 / 监管档案 | 2026-12-24 公开报道 / EDGAR 档案 | 新近公开的 11 月 6 日 SEC 问询函援引行政令 EO 14434，指出招股书使用 AI/SI 未纳入“超级智能”易生混淆；Anthropic 11 月 10 日复函确认在 Amendment No. 2 中全文修订。 | 揭示美国联邦行政术语正通过证券信披审查传导至前沿实验室资本市场文本。 | https://mlq.ai/news/sec-pressed-anthropic-to-adopt-super-intelligence-term-in-ipo-filing-letter-shows/ |
| Anomalyco / OpenCode | opencode-native cli-rs-v0.1.0-preview.9（详见开源专题页） | 开源预览 | 2026-12-24 01:54 +08:00 / GitHub Release | Rust 原生终端客户端扩展至 8 平台，新增静态 Linux musl 构建与签名 Windows ARM64 安装包，并改进媒体图库按需加载。 | 加速轻量跨平台（含 Alpine 容器与 ARM 桌面）原生编码客户端普及。 | https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.9 |
| Zhipu / ModelScope | 国内核验：GLM-5.4 754B 权重同步上线 ModelScope 与 Hugging Face | 渠道核实 | 2026-12-23 22:53 +08:00 / 科技媒体 | 确认 GLM-5.4 权重国内镜像已同步开放至魔搭社区 ModelScope（`ZhipuAI/GLM-5.4`），方便国内开发团队与国产算力集群拉取。 | 补齐国内开发者访问与合规下载链路确认。 | https://www.ithome.com/1/046/592.htm |

## 播客（近 24 小时新集数）

过去 24 小时（`2026-12-23 11:00` – `2026-12-24 11:00 +08:00`）经核查 **Latent Space、Dwarkesh Podcast、No Priors、The Cognitive Revolution、a16z AI、Google DeepMind: The Podcast、NVIDIA AI Podcast** 均无新发布正片单集（Dwarkesh Sergey Levine 集与 No Priors 黄仁勋集已于 `2026-12-23` 日报收录，按去重规则不重复填充）。

## 近两日补充（24–48h：`2026-12-22 11:00` – `2026-12-23 11:00`，仅补昨日漏收）

| 厂商 / 机构 | 标题 | 类型 | 日期 / 状态 | 中文摘要 | 为何重要 | 原文链接 |
|---|---|---|---|---|---|---|
| Figure AI | Introducing The Loop: Real-World Reinforcement Learning at Fleet Scale | 具身智能 / 基础设施 | 2026-12-22 / 官方已确认（昨日漏收补录） | 揭幕规模化真实世界强化学习实验基地 The Loop：400 台 Figure 03 人形机器人 24 小时连续洗碗装机，每 5 分钟上传成败经验并由共享大模型 OTA 下发更新策略，支持分组对照实验。 | 将具身智能“数据飞轮与在线 RL”从单机演示推向百台同构集群工业化试验。 | https://www.figure.ai/news/introducing-the-loop-real-world-reinforcement-learning-at-fleet-scale |
| NVIDIA | NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16（动态循环 4B 模型） | 小模型开源 | 2026-12-22 / Hugging Face 模型卡（昨日漏收补录） | 开源 4B 参数混合 GDP+Attention 循环语言模型（OpenMDW-1.1 许可，256K 上下文）：中间 24 层共享块推理时可动态循环 1–4 次；4 次循环在 AIME25/26 达 94.6/93.4（超 Qwen3.6 35B-A3B），且输出 Token 减少 44%。 | 与 GLM-5.4 同日验证“循环层权重复用”在极小（4B）与超大（754B）双端均可显著提升推理能效。 | https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16 |
| Google Research | Embedding-free topic discovery in Google Shopping | 研究 / 生产落地 | 2026-12-22 / 官方已确认（昨日漏收补录） | 放弃传统向量聚类“有损绕路”，改用 LLM 在离散文本域执行抽象—合成—分类并结合离散高斯差分隐私阈值，现已上线 Google Merchant Center 覆盖上百类目、数百万查询。 | 解决差分隐私下向量质心噪声崩塌问题，为商业隐私意图挖掘提供可解释非嵌入范式。 | https://research.google/blog/embedding-free-topic-discovery-in-google-shopping/ |
| MiniMax / Alibaba / Tencent | Bloomberg：中国三大 AI 厂商据报将 2027 资本开支转向华为昇腾与阿里镇武 | 算力供应链 | 2026-12-22 / 权威媒体转引（昨日漏收补录） | 报道 MiniMax、阿里与腾讯正重编 2027 年 AI 资本预算，由英伟达转向华为 Ascend 950DT 与平头哥镇武 M890；MiniMax M4 已针对上述国产芯片与 SSD 卸载优化（注意与 Moonshot/Kimi 分列）。 | 反映美出口管制收紧背景下，国产算力正从“备份选项”变为一线厂商主训练/推理规划底座。 | https://www.zaobao.com.sg/en/news/china/chinese-ai-firms-speed-switch-homegrown-chips-us-tightens-curbs-nvidia-bloomberg |

## 近三日补充（48–72h：`2026-12-21 11:00` – `2026-12-22 11:00`，仅补昨日漏收）

| 厂商 / 机构 | 标题 | 类型 | 日期 / 状态 | 中文摘要 | 为何重要 | 原文链接 |
|---|---|---|---|---|---|---|
| arXiv / 学术研究 | RealQ-Bench: Evaluating AI Agents on Core Tasks for Autonomous Quantum Laboratories | 基准论文 | 2026-12-21 / 搜索摘要核实（arXiv 未直开全文） | 发布 20 项量子实验工作流可执行验证基准（测 14 套配置、308 次运行）：总体均分仅 0.3109，GPT-6.3 Astra + Codex 居首（0.5869，编译全过），但在实验推断任务最高仅 0.2393。 | 量化前沿编码 Agent 在“真实物理实验反馈闭环”上的明显短板。 | https://arxiv.org/abs/2612.34082 |
| arXiv / 学术研究 | MiniSkydive: Exploring Open-Source Full-Duplex Agents（详见开源专题页） | 开源论文 | 2026-12-21 / 搜索摘要核实（arXiv 未直开全文） | 提出免训练全双工桌面 Agent（统一 System 1/2 共享上下文与按需回溯），OSWorld-Verified 达 47.5%（步数少 18.4%），OmniInteract 865ms 延迟得 0.494，仍明显落后闭源 Skydive。 | 为实时语音-屏幕协同开源桌面 Agent 提供免额外全双工后训练的参考框架。 | https://arxiv.org/abs/2612.35593 |

## 日期未确认

| 厂商 / 机构 | 标题 | 类型 | 日期 / 状态 | 中文摘要 | 为何重要 | 原文链接 |
|---|---|---|---|---|---|---|
| Tencent Hunyuan | Hy World 3 官方交互体验与技术说明页 | 官方产品页 | 日期未确认（页内无发布日；TechNode 确认 12-22 发布） | 详列 Generator（8K 全景）、Reconstructor（单次前向 3DGS）与 Composer（Agent 辅助编辑）三模块；人工评测总均分 3.07（领先 Hy World 2.1 的 2.71、Marble 1.1-Plus 的 2.67），并展示与 Hy4 协同构建的 5 款可玩游戏 Demo（射击小游戏制作成本低于 20 元）。 | 补齐 Hy World 3 的一手架构细节、白盒规划能力及多模型对比评测数字。 | https://3d-models.hunyuan.tencent.com/world/ |

## 观察池（第三方评测 / 二手综合 / 社区信号 / 传闻核查）

| 厂商 / 机构 | 标题 | 类型 | 日期 / 状态 | 中文摘要 | 为何重要 | 原文链接 |
|---|---|---|---|---|---|---|
| 学术评测（BeyondDRC） | BeyondDRC：94.5% 过关的 AI 模拟芯片版图在物理压力测试落后人类 | 观察池 / 二手论文解读 | 2026-12-23 报道（arXiv:2612.35410 未直开全文） | 在 30 个 SKY130A 模拟电路上，GPT-6.2-Astra/Sol 与 Gemini-4-Neon 基本 DRC/LVS 通过率 86.7–100%（其余 6 款非前沿模型在 >60 器件大电路全部挂零），但 94.5% 过关版图在通孔冗余等 5 项可靠性测试中负于人类专家（人类 91.5% vs Astra 76.5%）。 | 与昨日 MiniMax EDA 合作形成互补校验：提醒行业 AI 芯片设计距流片级可靠性仍有显著鸿沟。 | https://mlq.ai/news/beyonddrc-945-of-passing-ai-analog-chip-layouts-trail-humans-on-stress/ |
| Friend（硬件创业公司） | Friend AI 吊坠转型代购代办 Agent，捆绑订阅涨至 $999/月 | 观察池 / 二手综合 | 2026-12-23 综合报道（原发 12-22） | 据二手转引 TechCrunch/The Verge，Friend 将硬件+软件月费由 $249 大涨至 $999（约 $12,000/年），纯网页档由 $9.99 提至 $199/月，转向网页浏览与代下单 Agent；相关用户与成本数据未经独立核验。 | 反映消费级个人硬件 Agent 在高推理成本与低留存压力下的极端商业模式试水。 | https://emergent.sh/news/friend-prices-ai-agent-pendant-bundle-999-month |
| AIHubMix（聚合商） | Kimi K3.2 Flash vs DeepSeek V4.1 Flash 同题成本与可靠性实测 | 观察池 / 第三方自测 | 2026-12-23 / 小样本聚合商测试 | 在 20 道合成题上，两者通过率接近；但降低思考档位时 Kimi 稳定性骤降（文档抽取 18 题 High 过 7、Low 过 4，而 DeepSeek High 全过 18 题）；且截至 12-23 Moonshot 自助 API 尚未开放 K3.2 Flash。 | 提供第三方真实网关对比样本，但因样本小且属商业聚合商博文，仅作观察参考。 | https://aihubmix.com/blog/kimi-k3-2-flash-vs-deepseek-v4-1-flash-which-costs-less |
| Hugging Face 社区 | Oathbreaker AI：GLM-5.4 开源当天即上线去拒绝化（Abliterated）托管 API | 观察池 / 生态安全信号 | 2026-12-23 / 社区商业博文 | 第三方服务商称在 Z.ai 开源 GLM-5.4 当日即发布去拒绝化版本 API（$3/$4 per 1M Token，兼容 Claude Code/Codex/OpenCode）；属商业推广帖，但佐证开源大权重安全护栏面临零日剥离。 | 与微软安全博客披露攻击者调用去审查版 DeepSeek 呼应，折射开源模型双用途风险。 | https://huggingface.co/blog/Oathbreaker-AI/uncensored-glm-5-4-api |
| Hugging Face 社区 | 四大开源语音 Agent 框架双核 CPU 压测对比 | 观察池 / 第三方测试 | 2026-12-23 / 独立实测（未获全员背书） | 横向测试 LiveKit、Pipecat、Voice Pipes 与 HF Speech-to-Speech：LiveKit 将 VAD 模型改为进程共享后，64 并发完成率从 107/256 升至 256/256；Pipecat 与 HF 团队尚未回复评测复核。 | 揭示语音 Agent 框架基准受单处部署配置（每会话 vs 共享 VAD）影响极大。 | https://huggingface.co/blog/myned-ai/voice-frameworks-cpu-benchmark |
| xAI / Grok（传闻核查） | Grok 4.8 / 4.9 / 5 发布进度追踪：截至 12-23 官方仍停留在 Grok 4.7 | 观察池 / 二手追踪 | 2026-12-23 / 二手核实（无官宣） | 跟进马斯克此前“下周 Grok 4.8、3–4 周后 4.9”表述，确认截至 12-23 xAI/SpaceXSI 并未发布 Grok 4.8 或 4.9，Grok 4.9 预计窗口仅系马斯克口头估计指向 2027 年 1 月。 | 避免将社媒预期误判为已发布模型，保持 xAI/Grok 跟踪口径严谨。 | https://cellcog.ai/blog/grok-4-9-release-date/ |

## 总结

**一句话总结**：2026-12-23 至 12-24 的 AI 产业从模型能力竞赛迈入“开源许可收紧、攻击经济化、监管正面介入与多维基础设施分化”并行阶段——GLM-5.4 754B 开源与许可收紧、Cohere-Aleph Alpha 合并、微软揭露 DSH 多 Agent 攻击实录，以及 Altman 呼吁联邦机构叠加参议院吹哨人警告函，共同划出年末技术与治理新边界。

## 采集状态

- **扫描窗口**：`2026-12-23T11:00:00+08:00` 至 `2026-12-24T11:00:00+08:00`（另含 24–72h 漏收补录与播客核查）
- **初始候选数量**：`86` 条；**最终保留来源**：`48` 条（`重点` 16 + `常规` 19 + `播客` 0 + `近两日补充` 4 + `近三日补充` 2 + `日期未确认` 1 + `观察池` 6，合计 48 条，单页 URL 100% 唯一）；**二次补搜（`secondPass`）**：`false`（主窗口命中充沛）。
- **已检查核心渠道（含强制 xAI / Grok 与全量厂商清单）**：
  - **xAI / SpaceXSI / Grok（每轮必查）**：`grok.com/news`（最新仍为 12-22 Forrester Wave 与 6,806 PRs Android，无新增）、`spacexsi.com/news`（最新 09-21 Grok 4.7，无新增）、`docs.grok.com/developers/release-notes`（最新 12-14 Ramp limits，无新增）、`docs.grok.com/developers/models`（仍为 Grok 4.7，无新模型）、`grok.com/product/bot/changelog`（最新 12-20，无新增）、`github.com/xai-org`（`x-algorithm` 12-23T01:34Z 常规提交，`plugin-marketplace` 12-22，`xai-sdk-python v1.21.0` / `xai-sdk-ts v0.2.17` / `grok-build` 无新发版）。Grok 4.8/4.9 仍无官方发布（二手核实入观察池）；外部监管仅见参议院 12-23 警告函点名 SpaceXSI。
  - **海外主流厂商与研究机构**：Anthropic（`anthropic.com/news` 无 12-23 新公告；`/research` 新增 Golden Library、`claude-code v2.1.357`、Symbolic Software 审计、TechCrunch 报道、SEC 问询函）、OpenAI（`openai.com/news` 新增 Animating worlds、Sam Altman 提议联邦监管机构、`openai-python v3.76.1`、Intel Mac 停更；`codex` 仅见 `rust-v0.181.0-alpha.14` 预览）、Google DeepMind / Research（Gemini Helium for cyber 12-23 更新、NMR 12-23、Shopping 12-22 补漏）、Meta AI（`ai.meta.com/blog/` 最新 07-27 无新增，仅外部监管函提及）、Microsoft Research / Security（Research 博客最新 12-14 无新增；Security 博客 12-23 重大新增 AOF/DSH 调查）、Mistral（`mistral.ai/news` 无 12-23 新文，`mistral-vibe v3.2.9` 12-23 新增）、Cohere（12-23 重大新增 Aleph Alpha 合并完成；首页亦见 12-22《four trends to watch in 2027》但未取得独立 URL）、NVIDIA（`developer.nvidia.com/blog/` 最新 12-18 无新增，补录 12-22 `Dory2.0-4B`、Epoch AI Rubin 测算；`TensorRT-LLM`/`Megatron-LM` 无新发版）、Hugging Face（官方博客无新主贴，社区博文筛选入观察池）、LangChain（12-23 新增生产级 Agent 清单；SDK 无较昨日更新稳定版）、LlamaIndex（`llamaindex.ai/blog` 最新 12-20 工程文 / 12-17 OCRia-1.7，无新增）、Intel（D270 12-23）、Cloudflare（TEPD 12-23）、AWS（HPE Quick 12-23）、Figure AI（The Loop 12-22 补录）、SK hynix（$10B 基金 12-23）。
  - **国内厂商（Moonshot/Kimi 与 MiniMax 严格分列）**：Zhipu / GLM（`docs.bigmodel.cn` 仍止于 12-02，但 12-23 在 HF/ModelScope 开源 754B GLM-5.4 并修改 LICENSE 门槛，获 vLLM Day-0 支持）、Baidu（12-23 超级智能体大会发布“小搭”与五级模型；`assayer`/`vLLM-Kunlun` 无新发版）、Tencent Hunyuan（Hy World 3 发布与 40% 裁员传闻辟谣；`SODA`/`AuK`/`Hunyuan3D-2.1` 常规提交）、ByteDance Doubao / Seed（豆包接入 AIVA ME7 车控；未发现 Seed 12-23 新模型官宣）、DeepSeek（`api-docs.deepseek.com` 仍止于 12-14 V4.1-Flash-1214；`deepseek-harness dsh-v0.4.0-alpha.1` 12-23 发版，另见微软安全博客 DSH 案例）、Moonshot / Kimi（AA 评测报道、`kimi-code-desktop@1.8.0` 12-23 新增）、MiniMax（独立核查：`MiniMax-Code-MiniApps` 12-23 刷新，Bloomberg 12-22 报道 M4 国产芯片优化补录）、Qwen / Alibaba（`qwen-code` 最新仍 12-22 v0.31.0，WSJ/TNW 报道 L20D/B300 合规争议与 Bloomberg 国产芯片替代）、StepFun（`stepfun.com/news` 最新仍 12-01 Step 5，无新增）。
  - **Coding Agent 生态公司级信号**：DeepSeek Harness / DSH（`dsh-v0.4.0-alpha.1` + 微软安全博客滥用实录）、Cline（最新 12-16 `v4.1.30`，无新增）、Pi / Earendil（最新 12-21 `v1.11.0`，无新增；第三方 `oh-my-pi` v19.8.12 属社区开源归开源专题）、OpenCode（`cli-rs-v0.1.0-preview.9`）。
  - **播客核查**：Latent Space、Dwarkesh Podcast、No Priors、The Cognitive Revolution、a16z AI、Google DeepMind: The Podcast、NVIDIA AI Podcast 过去 24 小时均无新正片单集。
- **失败 / 受限来源（简表）**：
  - VM 沙箱无非 GitHub 域名 DNS/直连权限（`curl` 无法解析 `blog.cloudflare.com`、`vllm.ai` 等外部域名）：网页内容改经 `google_search` / `google:browse` 核验，GitHub 经 `gh api` 读取；主配图 URL 源自 `google_search` 返回的官方 `image_url` 字段，无法在 VM 内直接 `curl -I` 复测 HTTP 200。
  - `https://cohere.com/blog` 首页列出 12-22 新文《From AI agents to human agency: four trends to watch in 2027》，但搜索与索引均未返回独立文章 URL，按严禁猜测 URL 原则暂不入表。
  - `https://www.hsgac.senate.gov/wp-content/uploads/2026.12.23-...pdf` 与 `arXiv:2612.34082` / `2612.35593` / `2612.35410`：未直接抓取 PDF/全文页，关键事实经搜索摘要与多源交叉（MLQ.ai / Reuters 转引）核实并已注明局限。
  - `https://www.scmp.com`、`bloomberg.com`（付费墙）与 `wsj.com`（付费墙）：未直抓原页，改引用 `zaobao.com.sg` 与 `thenextweb.com` 公开转引。
  - `org:bytedance`、`org:stepfun-ai`、`org:MiniMax-AI`、`org:MoonshotAI`、`org:QwenLM`、`org:Tencent-Hunyuan` 部分 `gh api users/.../repos` 调用因字段 `description` 为 `null` 触发切片异常，已改为针对已知核心仓逐个拉取并核验（其余 `gh api` 正常）。

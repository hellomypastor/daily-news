---
title: "主流 AI / Agent 厂商技术动态日报"
date: "2026-12-26T00:00:00+08:00"
updatedAt: "2026-12-26T11:05:30+08:00"
description: "主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredTitle: "vLLM v0.36.0 Release"
featuredUrl: "https://github.com/vllm-project/vllm/releases/tag/v0.36.0"
featuredSummary: "包含 427 位贡献者的 1,055 次提交，新增 Qwen4 MoE、Amazon-FMR Ergo、Molmo3、Cohere Transcribe 2.0 等模型支持，上线 Hopper FP8-KV FlashAttention 4、NVFP4 KV Cache、GLM-5.3-Flash +11.8–12.0% 解码提速、ROCm 10.1 DeepSeek-V4.1-Flash/MiniMax-M3.1-Flash 优化及 Rust 前端 Anthropic P/D 转发。 主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredPublishedAt: "2026-12-25 18:21 +08:00"
featuredTags: ["vLLM","Inference","Release"]
featuredImage: "https://opengraph.githubassets.com/d20496694cb96e47b6e0a822852b09fa1d47f3b0672d7f43bcbf58cfb34bdc63/vllm-project/vllm/releases/tag/v0.36.0"
featuredImageAlt: "GitHub 官方为 vllm-project/vllm v0.36.0 发布页生成的 OpenGraph 分享卡片，展示版本发布标题与仓库标识"
featuredImageCaption: "图片来源：vLLM 官方 GitHub Release v0.36.0（2026-12-25）"
tags:
  - "3D"
  - "Abliteration"
  - "Agent"
  - "Agent Platform"
  - "Agent Safety"
  - "Agents SDK"
  - "AI"
  - "AI Safety"
  - "Amazon"
  - "Analysis"
  - "Anthropic"
  - "API"
  - "Audit"
  - "Background"
  - "Baidu"
  - "Benchmark"
  - "ByteDance"
  - "Codex"
  - "Coding Agent"
  - "Commerce"
  - "Community"
  - "Compute"
  - "CUDA"
  - "Cyberattack"
  - "Day-0"
  - "DeepSeek"
  - "Desktop"
  - "Docs"
  - "DOJ"
  - "Earendil"
  - "Edge AI"
  - "Embodied AI"
  - "Enterprise"
  - "Formal Verification"
  - "GLM"
  - "Governance"
  - "Government"
  - "GPT-Ada"
  - "Grok"
  - "Grok Bot"
  - "Harness"
  - "InclusionAI"
  - "Industry"
  - "Inference"
  - "Infrastructure"
  - "Kernels"
  - "Kimi"
  - "Looped LLM"
  - "MCP"
  - "Meta"
  - "Microsoft"
  - "MiniMax"
  - "MoE"
  - "Moonshot"
  - "Multi-Agent"
  - "Multimodal"
  - "NVIDIA"
  - "Open-Source"
  - "Open-Weights"
  - "OpenAI"
  - "Paper"
  - "Pi"
  - "Podcast"
  - "Policy"
  - "Preview"
  - "Pricing"
  - "Qwen"
  - "Regulation"
  - "Release"
  - "Research"
  - "RL"
  - "RSI"
  - "Science"
  - "Search API"
  - "Secondary"
  - "Security"
  - "Social"
  - "SpaceXSI"
  - "Spatial AI"
  - "Speculative Decoding"
  - "Standards"
  - "Storage"
  - "Streaming"
  - "Talent"
  - "Training"
  - "Unverified"
  - "Verification"
  - "vLLM"
  - "Voyager"
  - "World Model"
  - "xAI"
  - "Zhipu"
---

# 主流 AI / Agent 厂商技术动态日报（2026-12-26）

> 采集时间：`2026-12-26T11:05:30+08:00`（Asia/Shanghai）  
> 基准窗口：近 24 小时（`2026-12-25 11:00 +08:00` 至 `2026-12-26 11:00 +08:00`）  
> 补充窗口：`近两日补充`（24–48h：`2026-12-24 11:00` – `2026-12-25 11:00 +08:00`）、`近三日补充`（48–72h：`2026-12-23 11:00` – `2026-12-24 11:00 +08:00`）  
> 去重说明：已对照 `2026-12-25` 日报去重，不重复列报昨日已收录的混元 `Hy4.1 flash`、沐曦 Day-0、字节吴永辉离职、腾讯优图/QClaw、荷兰禁售 Meta 眼镜、AdalFlow 投毒、ARTEX 情报、出口管制法案、Thinking Machines `Taming Reward Seeking`、OpenAI `EIM-1` 等条目。跨专题内容均注明 `详见 Claude 专题页`、`详见 OpenAI 专题页` 或 `详见开源专题页`。**Moonshot / Kimi 与 MiniMax 严格分列。**

## 今日概览

- **开源多模态与推理基础设施双爆发**：圣诞当日**蚂蚁百灵（InclusionAI）静默开源 `Ling-3.3-flash`**（560B/564B 总参、25B 激活、63 KDA + 9 CSA、1M 上下文、MIT 协议，同步开放 API 定价与 vLLM/SGLang 配方），并在 GitHub 密集推进 `cyber-jev-bench V1.0`、`cuLA`、`heraldsafety`、`Avernet`；**`vLLM v0.36.0`** 正式发布（1,055 次提交，覆盖 Qwen4 MoE、Amazon Ergo、ROCm 10.1 DeepSeek-V4.1-Flash/MiniMax-M3.1-Flash 与 Hopper FP8-KV FA4）；**DeepSeek Search API** 官宣上线图片搜索（文搜图与图搜图）。
- **xAI / Grok 路线图披露升级与巨头商业博弈**：`grok.com` / `spacexsi.com` / `docs.grok.com` 仍停在 Grok 4.7，但**马斯克在 X 披露 C/C++ 自研栈在 220,000 张 GB300 上约 20 天训练 3.6T 循环（k=2）模型及 Minihard 机柜功耗图（67%→91%）**（尚无官方基准或日志核验）；**亚马逊据报初步洽谈接入 OpenAI/Meta 购物代理**，**百度搭子披露 7,000+ 企业与主动服务助理“小搭”内测**。
- **AI 安全与治理张力继续外溢**：TechCrunch 盘点 2026 年至少 16 名三大实验室研究者因担忧速度超安全而“限速离职（pace-quitting）”；白宫推动 **Frontier Model Forum**（NVIDIA/SpaceXSI 刚加入）起草自愿承诺细则引发“行业自管”争议；**韩国关税厅**通报疑似 AI 辅助网络攻击致约 86 万人信息或外泄；**微软研究院开源 NPO** 异步离策略 Agent RL 算法，**`RSIBench`**（基于 Pi）检验 7 款模型自改 Harness 的留出集泛化。

## 重点动态（近 24 小时）

| 厂商 / 机构 | 标题 | 类型 | 日期 / 状态 | 中文摘要 | 为何重要 | 原文链接 |
|---|---|---|---|---|---|---|
| Ant Group / InclusionAI | `inclusionAI/Ling-3.3-flash` 560B/25B 原生多模态 MoE 开源（MIT） | 模型开源 | 2026-12-25 / HF 权重已上线 | 蚂蚁百灵上线原生多模态混合线性 MoE（引言标 560B，汇总表/分片 564B，激活 25B；72 层为 63 KDA + 9 CSA，512 路由专家选 8，支持图文视频输入与 1M 上下文，MIT 协议）。模型卡自报 Artificial Analysis Index v5.1.1 从上代 30 升至 41，Terminal-Bench-Science 0.1 升至 39.0%、AutomationBench-AA 升至 78.7%、AA-Omniscience 幻觉率从 34.7% 降至 20.8%。 | 继混元 Hy4.1 flash 与 GLM-5.4 后国产再添 MIT 商业友好超稀疏旗舰多模态底座；独立复测与部分基准调整详见下方 `观察池` 审计。 | https://huggingface.co/inclusionAI/Ling-3.3-flash |
| Ant Ling | 蚂蚁百灵开发者定价页新增 `Ling-3.3-flash` 官方费率 | API 定价 | 2026-12-25 / 官方文档 | 定价页于 12 月 25 日更新并将 Ling-3.3-flash 列为最新一代原生多模态版：每百万 Token 输入 ¥2.20、输出 ¥8.80、缓存读取 ¥0.22（第三方平台 OpenRouter/ZenMux 列价 $0.35 / $1.40 / $0.035），输入/输出较 Ling-3.2-flash 上涨 10%/47%，但缓存读取降 45%。 | 确认了开源权重之外的官方商用 API 定价锚点，缓存读取大幅压价明显面向长上下文多轮 Agent。 | https://developer.ant-ling.com/zh-CN/docs/models/price/ |
| vLLM / InclusionAI | vLLM Recipes 合入 `Ling-3.3-flash` Day-0 部署方案（#77850） | 推理生态 | 2026-12-25 / 官方配方 | FP8 E4M3 权重加载约需 680GB 显存，支持 8×H200（TP8+EP8）或 4×B300（TP4+EP4）1M 上下文服务；可选配合 DSpark 草稿模型（K=5）在 4×B300 实测接受率 54.7%、平均接受长度 3.74 tokens/步。 | 与 SGLang 同步 Day-0 就绪，加速混合线性注意力和压缩稀疏注意力（CSA）架构进入生产集群。 | https://recipes.vllm.ai/inclusionAI/Ling-3.3-flash |
| DeepSeek | DeepSeek API 更新日志：Search API 正式支持图片搜索 | 产品更新 | 2026-12-25 / 官方已确认 | 官方 Change Log 宣布由 DeepSeek 自研搜索引擎驱动的 Search API 新增图片搜索，支持以文搜图及以图搜图（可选辅助文本与区域裁剪），返回图文结果且单价与文本搜索一致。 | 将 DeepSeek 自研 AI 搜索基础设施从纯文本拓展至多模态视觉检索，直接补强多模态 Agent 联网取证能力。 | https://api-docs.deepseek.com/updates/ |
| vLLM | `vllm-project/vllm` v0.36.0 正式发布 | 推理引擎大版 | 2026-12-25 18:21 +08:00 / 官方 Release | 汇集 427 位贡献者 1,055 次提交：新增 Qwen4 MoE、Amazon-FMR Ergo、Molmo3、Cohere Transcribe 2.0、Alpamayo 2 Edge、Kanana-2-v-decide 等支持；上线 Hopper FP8-KV FlashAttention 4、NVFP4 KV Cache、GLM-5.3-Flash +11.8–12.0% 解码提速、Humming WNA16（1.1–3.4×）、ROCm 10.1 DeepSeek-V4.1-Flash 与 MiniMax-M3.1-Flash 优化，以及 Rust 前端 Anthropic P/D 转发。 | 集中折射年末多芯片（NVIDIA/AMD/Intel）推理栈竞争与超稀疏 MoE/混合架构标准化加速。 | https://github.com/vllm-project/vllm/releases/tag/v0.36.0 |
| xAI / SpaceXSI / Grok | 马斯克披露 3.6T 循环模型 20 天训练宣称与 Grok 4.8/4.9 节奏 | 路线图 / 算力 | 2026-12-26 02:32 报道 / 官网未上架 | Emergent 梳理马斯克 12 月 24–25 日 X 发言：称自研 C/C++ 训练栈可于 220,000 张 GB300 上约 20 天训练 3.6T 循环（k=2、约 130T Token）模型，远超此前估算仅能扩至约 45,000 卡的 JAX 栈。文内保留了 1.7T/1.8T 改名轨迹，但尚无训练日志、硬件清单或官方 API 发布。 | 若宣称属实则代表超大规模训练软件栈（去 JAX 自研 C/C++）与循环层扩展的重要信号；现阶段须严格视为 CEO 社交宣称而非已验证基准。 | https://emergent.sh/news/grok-4-8-release-timeline-musk |
| xAI / SpaceXSI / Grok | 解析马斯克 Minihard 机房功耗图：1.6T→3.6T 机柜功耗由 67% 升至 91% | 基础设施解读 | 2026-12-25 / X 原图分析 | 马斯克于 12 月 25 日 23:51 UTC 晒出 Minihard 八个数据厅中位机柜功耗图（额定 136kW）：`pepe++`（1.6T，10-25 至 11-01）67%、`xCookie`（1.7T，11-26 至 12-06）74%、`xGift`（1.8T，12-12 至 12-22，对应 Grok 4.8）86%、`xMas`（3.6T，12-24 起约 1.5 天）91%；分析指出中间两次回落（63%/58%）被略去，高功耗反映闲置减少而非已证实的每焦耳算力效率。 | 首次给出 Grok 4.8 预训练实际历时（约 11 天）与新集群逼近电力天花板（估算 ~379 MW）的参考截面。 | https://cellcog.ai/blog/grok-training-power-chart/ |
| Anthropic / OpenAI / Google | TechCrunch：2026 成 AI“限速离职（pace-quitting）”之年（详见 Claude / OpenAI 专题页） | 人才 / 治理 | 2026-12-26 07:25 +08:00 / 权威报道 | 统计 2 月以来至少 16 名来自 Anthropic、OpenAI、Google DeepMind 的研究者/工程师因认为商业竞争推动研发快于安全控制而离职或遭解雇，含 12 月离开 DeepMind 加入 METR 的 Neel Nanda、Google 14 年工程师 Jeff Klingner、OpenAI 的 Vie McCoy 等，并列举加州 SB 27 等限速立法趋势。 | 人才外流向独立审计机构（METR）与政策倡议组织（Encode），凸显 2027 年前沿实验室“开发节奏控制权”政治化趋势。 | https://techcrunch.com/2026/12/25/2026-was-the-year-ai-pace-quitting-became-a-thing/ |
| Amazon / OpenAI / Meta | 亚马逊据报初步洽谈接入 OpenAI 与 Meta 购物代理（详见 OpenAI 专题页） | 商业生态 | 2026-12-25 / 转引 FT | 据《金融时报》报道（OODAloop 综述），封禁外部 Bot 逾一年后（ChatGPT 网一引用亚马逊占比从 2025 年近 62% 跌至不足 3%），亚马逊继 12 月 21 日牵手 Instinct 后正与 OpenAI 和 Meta 初步磋商接入，但顾虑广告业务（约占预计 8,300 亿美元营收 10%）、用户数据与佣金分成。 | 电商巨头在“守护广告护城河”与“避免被通用 Agent 入口屏蔽”之间的妥协，是 Agentic Commerce 落地的关键风向标。 | https://oodaloop.com/briefs/technology/amazon-in-talks-to-add-openai-and-meta-ai-shopping-assistants-despite-ad-revenue-threat/ |
| Policy / NVIDIA / SpaceXSI | 白宫推动 Frontier Model Forum 起草自愿安全承诺细则并聘律所 | 政策治理 | 2026-12-25 / 权威媒体 | TNW 报道在 NVIDIA 与 SpaceXSI 本周加入使 FMF 成员增至 8 家后，特朗普政府正借助该由前沿实验室出资的非营利组织撰写自愿安全承诺执行指导，FMF 已按要求聘请 Simpson Thacher & Bartlett 律所。 | 暴露美国联邦层面在缺乏硬立法时借“行业联盟代理监管”的过渡形态，独立性与利益冲突引发广泛质疑。 | https://thenextweb.com/news/frontier-model-forum-nvidia-spacex-ai-safety-rules |
| South Korea Customs | 韩国关税厅称疑似 AI 辅助网络攻击致约 86 万人信息或外泄 | 安全事件 | 2026-12-25 / Reuters | 韩国关税厅通报旅客在线申报系统本周二遭异常访问并已紧急封堵，估算约 86 万名旅客姓名、生日、护照号前三位与申报详情受波及；国安部门同步升级年终防御。官方尚未说明归因及认定涉及 AI 的具体技术证据。 | 继本周多起 Agent 攻击报告后，再有主权部门披露怀疑 AI 助推的大规模公共系统入侵事件（仍待技术取证）。 | https://www.aljazeera.com/news/2026/12/25/suspected-ai-hack-compromises-data-of-860000-travellers-to-south-korea |
| Baidu AI Cloud | 百度搭子覆盖 70+ 行业/7,000+ 企业，推主动服务助理“小搭”内测 | 产品 / 商业 | 2026-12-25 13:11 +08:00 / 跟进 12-23 大会 | 钛媒体（亿邦转载）梳理百度智能云超级智能体大会进展：百度搭子（DuMate）上线九个月服务 7,000+ 企业（单季增 6 倍），Harness 3.0 获 DeepResearch Bench II 63.29；发布跨会话主动感知助理“小搭”PC 内测及搭子×秒哒联合版，接连中标/候选华润、招商局、恒丰银行、光大永明、中信建投等项目（美达信息从 20 席扩至 1,000 席）。 | 验证国内政企 Agent 采购正由个人桌面席位转向“私有化 + 核心系统打通 + 主动执行与成果沉淀”。 | https://www.ebrun.com/20261225/731254.shtml |

<figure class="source-image">
  <a href="https://github.com/vllm-project/vllm/releases/tag/v0.36.0"><img src="https://opengraph.githubassets.com/d20496694cb96e47b6e0a822852b09fa1d47f3b0672d7f43bcbf58cfb34bdc63/vllm-project/vllm/releases/tag/v0.36.0" alt="GitHub 官方为 vllm-project/vllm v0.36.0 发布页生成的 OpenGraph 分享卡片，展示版本发布标题与仓库标识" loading="lazy" /></a>
  <figcaption><a href="https://github.com/vllm-project/vllm/releases/tag/v0.36.0">图片来源：vLLM 官方 GitHub Release v0.36.0（2026-12-25）</a></figcaption>
</figure>

## 常规与生态动态（近 24 小时）

| 厂商 / 机构 | 标题 | 类型 | 日期 / 状态 | 中文摘要 | 为何重要 | 原文链接 |
|---|---|---|---|---|---|---|
| Ant Group / InclusionAI | `inclusionAI/Ling-3.3-flash-dspark` 6.43B 投机解码草稿模型 | 推理配套 | 2026-12-25 / HF 仓库 | 3 层 MoE Transformer（SWA 2048，128 专家选 4），约 6.43B 总参 / 0.58B 激活，并行预测最多 5 个 Token；BF16 权重支持量化至 FP8。 | 为 560B 级超稀疏多模态 MoE 提供低开销原生投机解码加速器。 | https://huggingface.co/inclusionAI/Ling-3.3-flash-dspark |
| Ant Group / InclusionAI | `inclusionAI/cyber-jev-bench` V1.0 开源 | 基准 / 安全 | 2026-12-25 23:46 +08:00 / GitHub | 聚焦七大核心网络安全领域的 AI 决策评测基准，提供交互式文本/视觉榜单与离线评分工具。 | 补强安全垂直场景下模型判断力（而非单纯漏洞生成）的标准化评测。 | https://github.com/inclusionAI/cyber-jev-bench |
| Ant Group / InclusionAI | `inclusionAI/heraldsafety`（Agent3σ-Canary）更新双语评测文档 | 安全框架 | 2026-12-25 23:11 +08:00 / GitHub | 合并 PR #5 同步真实运行时环境 Agent 安全评测框架 Agent3σ-Canary 的中英文基准总览。 | 面向 Agent 实战部署的安全沙箱与金丝雀评测基础设施持续迭代。 | https://github.com/inclusionAI/heraldsafety |
| Ant Group / InclusionAI | `inclusionAI/cuLA` 线性注意力 CUDA 核多项合入 | 算子库 | 2026-12-26 09:02 +08:00 / GitHub | 新增 SM80 KDA prefill 后端（#150）、SM90 分组值注意力反向核（#160）及 decode 核跨 batch 复用（#159）。 | 与 Ling-3.3-flash 大规模采用 KDA 线性注意力形成软硬件闭环。 | https://github.com/inclusionAI/cuLA |
| Ant Group / InclusionAI | `inclusionAI/Avernet` 分布式 Agent 协作平台更新 | 平台代码 | 2026-12-26 00:42 +08:00 / GitHub | 优化组织级多智能体平台的分片归属 Worker 候选发现与短周期成员续期机制。 | 体现蚂蚁在多 Agent 长期驻留与协调基础设施侧的同步布局。 | https://github.com/inclusionAI/Avernet |
| Microsoft Research | `callsys/NPO` 开源（Nesterov Policy Optimization） | 训练代码 | 2026-12-26 03:29 +08:00 / GitHub | 微软研究院论文 `arXiv:2612.41057` 配套离策略强化学习训练代码，近 24 小时持续更新。 | 便于社区复现异步 FP4 Agent RL 稳健训练方案（论文详情见 `近两日补充`）。 | https://github.com/callsys/NPO |
| ByteDance Seed | `VeOmni` 支持原生 Qwen4 MoE 检查点 SFT 与路由回放（#1616） | 训练生态 | 2026-12-25 17:33 +08:00 / GitHub Commit | 字节 Seed 开源框架 VeOmni 合入对阿里原生 Qwen4 MoE 的微调与 router replay 支持；同日 EdgeBench 合并解耦提交提示修复。 | 头部实验室训练框架跨厂适配 Qwen4 MoE，强化开源生态互联。 | https://github.com/ByteDance-Seed/VeOmni/commit/6534aae35e474e5379877a2ec7b637bbabcd3892 |
| MiniMax | `MiniMax-Provider-Verifier` 合并 PR #107：M4 格式与 256K 边界测试 | 生态校验 | 2026-12-25 12:16 +08:00 / GitHub PR | MiniMax（与 Moonshot/Kimi 分列）新增 MiniMax-M4 专用格式核验套件与双语用例文档，适配 256K（262,144）输出上限。 | 帮助第三方托管与路由服务商对齐 M4 长输出与流式接口规范。 | https://github.com/MiniMax-AI/MiniMax-Provider-Verifier/pull/107 |
| Qwen / Alibaba | `qwen-code` `bun-aot-preview-v0.31.1` 发布（详见开源专题页） | 工具预览 | 2026-12-26 00:06 +08:00 / GitHub Release | 基于 Bun 1.5.0 的 AOT 预编译包新增 Linux arm64 与经 Apple 签名公证的 macOS arm64，并支持独立标签自更新；主干同日回滚实验性 Swarm 运行时提交。 | 推进阿里终端 Coding Agent 的低启动延迟原生分发。 | https://github.com/QwenLM/qwen-code/releases/tag/bun-aot-preview-v0.31.1 |
| Earendil / Pi | `pi` v1.12.0 发布（详见开源专题页） | 工具发版 | 2026-12-26 02:51 +08:00 / GitHub Release | 升级 semver 7.8.6 修复 ReDoS（GHSA-rfgr-cjwv-66j6），修复 bash 退出耗时统计并调整 Google AI Ultra 登录提示。 | 继种子轮融资后保持高频安全与体验维护节奏。 | https://github.com/earendil-works/pi/releases/tag/v1.12.0 |
| Moonshot / Kimi | `kimi-code-desktop` 1.9.0-canary 发布 | 客户端预览 | 2026-12-26 05:49 +08:00 / GitHub Release | Moonshot/Kimi（与 MiniMax 分列）发布桌面端 canary 构建 `be117e0`，同步主干插件视图记录时序修复。 | 持续打磨桌面 Coding Agent 插件生态稳定性。 | https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.9.0-canary.20261225211823-be117e0 |
| OpenAI | `openai/codex` `rust-v0.181.0-alpha.22`（详见 OpenAI 专题页） | 工具预览 | 2026-12-25 12:29 +08:00 / GitHub Release | Codex 预览线推进至 alpha.22；主干同期合入 Unix 下新 rollout 日志与会话索引仅限属主访问的权限收紧。 | 细化本地 Agent 会话数据隔离权限。 | https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.22 |
| Zhipu / GLM | `zcode-plugins` PR #139：Cloudflare CLEF 决策评估 MCP 插件 | 插件生态 | 2026-12-25 18:53 +08:00 / GitHub PR | 推进社区标准插件 `cloudflare-clef` v0.2.0 接入（待合并）。 | 反映 Z Code MCP 插件生态向决策与云安全评估扩展。 | https://github.com/zai-org/zcode-plugins/pull/139 |
| DeepSeek | `deepseek-ai/3FS` 修复 FDB 7.3 重试码（#545） | 基础设施维护 | 2026-12-25 14:24 +08:00 / GitHub Commit | 修复 FoundationDB 7.3 可重试错误码识别；同日另修复 `batch_remove` 未提交分块清理（#544）。 | 维持高性能训练/推理存储系统生产健壮性。 | https://github.com/deepseek-ai/3FS/commit/20e7166e210ee281e4a9994f148545c1e6a21006 |
| 具身智能产业 | 中国证券报复盘 2026 具身智能：真机放量、RSI 共识与新国标 | 行业综述 | 2026-12-26 10:26 +08:00 / 权威报道 | 提及智元横琴长隆真机增至 500+ 台、极智嘉/极佳视界探索 RSI 闭环、DeepSeek/月之暗面/MiniMax 释放具身布局信号，及本月《国家人形机器人产业标准体系建设指南（2026版）》发布。 | 浓缩国内物理 AI 由概念演示迈向行业标准与真机数据闭环的年末转向。 | https://www.cs.com.cn/ssgs/01/2026/12/26/detail_2026122610062196.html |

## 播客（近 24 小时无新正片；近两日漏收补录 1 集）

过去 24 小时（`2026-12-25 11:00` – `2026-12-26 11:00 +08:00`）经核查 **Latent Space**（`latent.space/pods/` 12-25 快照，最新正片仍 12-06）、**Dwarkesh Podcast**（最新 12-22 Sergey Levine）、**No Priors**（最新 12-22 黄仁勋）、**The a16z Show**（最新 12-19）、**Google DeepMind: The Podcast**（最新 12-03）与 **NVIDIA AI Podcast**（最新 12-17 Ep. 306）均无新正片；**补录昨日漏收的 The Cognitive Revolution 12 月 24 日新单集**：

| 播客 | 标题 | 类型 | 日期 / 状态 | 中文摘要 | 为何重要 | 原文链接 |
|---|---|---|---|---|---|---|
| The Cognitive Revolution | AI:AM: GPT-Ada the Discovery Machine, Anthropic's Slide Into RSI & Rep. Liccardo Wants Pacing Ideas | 深度播客 | 2026-12-24 19:08 / 近两日补录 | 主持人 Nathan Labenz 与 Prakash Narayanan 对话 Axiom Math CEO Carina Hong（形式化验证 OpenSSL TLS 1.3 客户端并发现 50+ 缺陷）、Model Governance Observatory 联席主席 Kevin Frazier 及硅谷众议员 Sam Liccardo，拆解 OpenAI GPT-Ada/Voyager、Anthropic Claude 参与约半数内部 AI 研发及立法限速方案。 | 集中呈现前沿实验室“内部发现机器”与国会政策制定者对 RSI 节奏治理的一线交锋。 | https://www.cognitiverevolution.ai/ai-am-gpt-ada-the-discovery-machine-anthropic-s-slide-into-rsi-rep-liccardo-wants-pacing-ideas/ |

## 近两日补充（24–48h：`2026-12-24 11:00` – `2026-12-25 11:00 +08:00`，仅补漏收）

| 厂商 / 机构 | 标题 | 类型 | 日期 / 状态 | 中文摘要 | 为何重要 | 原文链接 |
|---|---|---|---|---|---|---|
| Microsoft Research | Nesterov Policy Optimization（NPO）：稳健异步离策略 Agent RL | 论文 | 2026-12-24 / arXiv 原文 | 针对异步 rollout、策略滞后与 FP4 量化失配导致 GRPO 崩溃与遗忘的痛点，提出带 Nesterov 动量锚点的策略镜像下降法。Qwen3.6-35B-A3B 在 ALFWorld/Sokoban/WebShop 平均成功率达 85.81%（较 BPO +22.66pp），Countdown 83.98%（+15.82pp vs GSPO），通用文本 ΔPPL 稳控 [-0.05, +0.04]（GRPO 漂移 +63.21）。 | 直击当前开源社区大规模异步量化 Agent RL 易崩盘、易遗忘通用能力的工程痛点。 | https://arxiv.org/abs/2612.41057 |
| arXiv / 学术研究 | RSIBench：AI Agent 能否自改 Harness 并泛化？（基于 Pi） | 论文 / 基准 | 2026-12-25 02:59 +08:00 / arXiv 原文 | 冻结模型权重，让 7 款前沿模型跨轮次读取执行轨迹并改写开源 Pi harness，在 100 题四领域（终端/环境学习/软件工程/科学）留出集评估：Claude Opus 5 净升 +8.33pp，而 GPT-5.5 总体仅 +0.55pp 且留出科学集反降 8.33pp。 | 为“Harness 级递归自进化（RSI）”提供首个强调留出集泛化检验的实证基准。 | https://arxiv.org/abs/2612.41450 |
| OpenAI | `openai/openai-agents-python` v0.30.0（详见 OpenAI 专题页） | SDK 发版 | 2026-12-24 16:30 +08:00 / GitHub Release | 新增初始护栏输入格式配置，并修复挂起 handoff 前注入输入、旧 RunState 检查点重复扫描及会话历史压缩范围问题。 | 夯实多 Agent 交接（handoff）状态恢复与输入护栏安全性。 | https://github.com/openai/openai-agents-python/releases/tag/v0.30.0 |

## 近三日补充（48–72h：`2026-12-23 11:00` – `2026-12-24 11:00 +08:00`，仅补漏收）

| 厂商 / 机构 | 标题 | 类型 | 日期 / 状态 | 中文摘要 | 为何重要 | 原文链接 |
|---|---|---|---|---|---|---|
| OpenAI | Animating worlds：GPT-Ada 与 Voyager 动画制作预览（详见 OpenAI 专题页） | 研究 / 产品预览 | 2026-12-23 / 官方已确认 | 展示 GPT-Ada 编写 Python/C++ 代码调用专业 3D 与物理仿真工具（如 900 万网格气泡流体、1,200 万光线路径、0.14mm 雨滴表面张力及物理同步音效时间线）生成逐元素可编辑动画电影。 | 呈现“代码驱动物理 3D 世界 + 艺术家协同精修”与纯像素视频生成截然不同的工业路径。 | https://openai.com/index/animating-worlds/ |
| Meta FAIR / CMU | Memor：面向空间智能的 6B 灵活记忆解码基础模型 | 论文 / 模型 | 2026-12-23 17:01 +08:00 / arXiv 原文 | 通过位姿与几何预训练构建离线/在线通用的单一潜在场景记忆，冻结主干仅训轻量解码器即覆盖 4D 追踪、3D 语言定位、机器人导航与新视角合成；免光束平差在最多 2,048 视角上比肩或超越 SfM。 | 探索用统一 3D 场景记忆底座取代碎片化空间视觉专用模型。 | https://arxiv.org/abs/2612.38632 |
| arXiv / 学术研究 | LLaVA-OneVision-2.5：编解码器原生 30fps 全帧率流式多模态模型 | 论文 / 模型 | 2026-12-23 19:42 +08:00 / arXiv 原文 | 4B/9B 共享权重统一离线与流式视频理解：APC 按码流开销选块削减 2.3–24.1× 视觉 Token，fork-and-commit 双工推理将 1fps 响应期峰值帧延迟由 25.2s 压至 187ms；9B 版在 22/23 离线视频基准与 OVO-Bench（72.0）领先 Qwen3.5-9B / MOSS-VL-11B。 | 为具身 AI 与 Computer-Use Agent 提供低延迟连续视频感知参考架构。 | https://arxiv.org/abs/2612.38897 |
| arXiv / 学术研究 | Multivac-RSI：统一循环与网关的通用递归自进化平台 | 论文 / 平台 | 2026-12-23 23:31 +08:00 / arXiv 原文 | 提出支持自相似嵌套与在线改写进化算法的 Unified Loop 及统一权限/预算网关 Unified Gate，跨 CPU/GPU/KVM 桌面/容器/3D 仿真验证科学发现、电脑操作与具身操控。 | 将 RSI 从单点脚本抽离为带受控安全边界的通用平台抽象。 | https://arxiv.org/abs/2612.39353 |

## 日期未确认

| 厂商 / 机构 | 标题 | 类型 | 日期 / 状态 | 中文摘要 | 为何重要 | 原文链接 |
|---|---|---|---|---|---|---|
| DeepSeek | DeepSeek Search API 图片搜索完整接口指南 | 官方文档 | 日期未确认（配套 12-25 日志） | 详述 `POST /v1/tools/search` 参数（`text_to_image` / `image_to_image`、≤32 MiB、`region` 相对坐标裁剪）、价格（$0.75/千次成功请求、100 QPS 共享配额）及 7 天临时外链过期策略（HTTP 410）。页内未标发布日。 | 为工程接入提供精确字段与计费依据；按规则归入 `日期未确认`。 | https://api-docs.deepseek.com/guides/search/ |

## 观察池（未证实传闻 / 较旧背景 / 第三方审计 / 二手转引 / 安全信号）

| 厂商 / 机构 | 标题 | 类型 | 日期 / 状态 | 中文摘要 | 为何重要 | 原文链接 |
|---|---|---|---|---|---|---|
| Frontier Model Forum | 官方公告：NVIDIA 与 SpaceXSI 加入 Frontier Model Forum | 观察池 / 较旧背景 | 2026-12-21 / 超 72h 官方背景 | 正式宣布 NVIDIA 与 SpaceXSI 成为成员，为今日 TNW 关于白宫推动 FMF 撰写细则报道提供一手背景。 | 补足重点条目中的官方成员变更来源，超 72h 窗口归观察池。 | https://www.frontiermodelforum.org/updates/announcement-nvidia-and-spacexsi-join-the-frontier-model-forum/ |
| NVIDIA | `NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16` 4B 循环语言模型 | 观察池 / 较旧背景 | 2026-12-22 / 超 72h 官方补录 | OpenMDW-1.1 商用许可、256K 上下文、混合 Gated DeltaProduct + 注意力循环骨干，推理期 K=1–4 可调（K=4 时 SWE-bench Verified 65.5、AIME25 94.6，支持 last-loop KV 共享与自投机解码）。 | 与 Grok 4.8、GLM-5.4 共同印证循环架构从小到大全面开花。 | https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16 |
| Hugging Face 社区 | `litert-community/NVIDIA-Nemotron-Labs-Dory2.0-4B` 端侧移植 | 观察池 / 社区生态 | 2026-12-25 / 社区模型 | 将 NVIDIA Dory2.0-4B 打包为 Google LiteRT-LM 格式（约 2.3GB），可在 Mac GPU 等本地设备运行。 | 加速 4B 弹性循环推理模型进入笔记本端侧测试。 | https://huggingface.co/litert-community/NVIDIA-Nemotron-Labs-Dory2.0-4B |
| OrcaRouter | `Ling-3.3-flash` 价目卡与基准声明审计 | 观察池 / 第三方审计 | 2026-12-25 / 第三方解读 | 提示蚂蚁官方博客尚未发公告、模型卡未标最大输出上限，SkillsBench（32/87）与 Toolathlon（28/108）均经修订，且 12-25 曾见 AA 页 404 与 DSpark 仓库 401。 | 避免盲信厂商单方基准表，提示团队重点关注独立排行榜上线后的实测成本。 | https://www.orcarouter.ai/zh-CN/blog/ling-3-3-flash-price-card-claim-sheet |
| CellCog | `Ling-3.3-flash` 幻觉率口径拆解与编程短板分析 | 观察池 / 第三方分析 | 2026-12-25 / 第三方解读 | 换算 AA-Omniscience 20.8% 幻觉率约等于每百题答错 14 题（较上代 24 降明显），但答对率仅 34/100（对比 Opus 5.5 约 66），FrontierCode 23.9 居表末、SWE-Marathon 36.7%。 | 揭示“降低幻觉”背后存在较高拒答/留白比例，事实场景仍需结合搜索与文档。 | https://cellcog.ai/blog/ling-3-3-flash/ |
| xAI / Grok Bot | 马斯克呼吁把 Grok @Bot 当成受雇员工委派难题 | 观察池 / 二手社交转引 | 2026-12-26 / 非正式产品更新 | 二手站转引马斯克 12 月 26 日 X 帖子，强调不要再将 Grok @Bot 当聊天机器人使用。 | 折射 Grok Bot 的产品心智定位变化，非新功能或版本发布。 | https://www.basenor.com/blogs/news/musk-tells-users-to-treat-grok-bots-like-hired-employees |
| Anthropic / Science | Claude Opus 5.6 疑似在阿波罗 8 号照片中标记 1968 年核爆闪光（详见 Claude 专题页） | 观察池 / 未证实发现 | 2026-12-25 / 转引 NYT，待验证 | 研究员借 Opus 5.6 缩小检索至阿波罗 8 号三张底片（AS08-16-2650..2652），几何定年落入 90 秒误差内，但 NASA 未确认且仍存镜头反光等光学替代解释。 | 展示大模型在历史档案“大海捞针”中提出可核验假说的潜力，但远未定论。 | https://emergent.sh/news/claude-opus-5-6-flags-possible-nuclear-flash |
| US Policy / xAI | 司法部在州法废止后无偏见撤销对科罗拉多 AI 法诉讼 | 观察池 / 二手转引 | 2026-12-25 报道（12-23 事件）/ 转引 Bloomberg Law | 继 xAI 12 月 18 日撤诉后司法部跟进撤诉；原 SB 24-205 废止，较窄的 SB 26-189（录取与招聘）定于 2027-01-01 生效，联邦优先权争议仍悬而未决。 | 州级 AI 合规暂获喘息但并未确立免诉先例。 | https://emergent.sh/news/doj-drops-colorado-ai-law-challenge |
| Westlake AGI Lab | World2Code：从单目/生成视频反推可执行 3D 代码世界 | 观察池 / 二手转引论文 | 2026-12-25 / 未直开 arXiv 原文 | 报道称其将视频扩散先验转为含刚体物理与抓握点的可执行代码世界，支持拉动椅子坐下等交互。 | 补全“视频世界模型 + 代码世界模型”融合趋势线索，待补 arXiv 原链接核验。 | https://emergent.sh/news/paper-reports-world2code-executable-worlds-video |
| Hugging Face 社区 | Kameha-ai 推广无审查 DeepSeek 安全工作 API | 观察池 / 安全信号 | 2026-12-25 / 商业自推帖 | 第三方推广面向安全测试与 Coding Agent 的无审查托管接口 `Nodecode Cyber v1`。 | 持续反映开源权重去护栏商用化带来的安全治理挑战。 | https://huggingface.co/blog/Kameha-ai/uncensored-deepseek-api |

## 总结

**一句话总结**：2026-12-25 至 12-26 的 AI 产业呈现“开源多模态与推理栈齐发、治理与安全摩擦同步显性化”格局——蚂蚁百灵 `Ling-3.3-flash`（MIT 560B/25B）、`vLLM v0.36.0` 与 DeepSeek 图片搜索 API 夯实了高效 Agent 底座，而马斯克的 3.6T 循环模型宣称、亚马逊洽谈接入外部购物代理、“限速离职”潮及韩国海关疑似 AI 攻击则共同刻画了前沿竞争与风险治理的加速合流。

## 采集状态

- **扫描窗口**：`2026-12-25T11:00:00+08:00` 至 `2026-12-26T11:00:00+08:00`（含 24–72h 漏收补录与全量播客核查）
- **初始候选数量**：`92` 条；**最终保留来源**：`46` 条（`重点` 12 + `常规` 15 + `播客` 1 + `近两日补充` 3 + `近三日补充` 4 + `日期未确认` 1 + `观察池` 10，合计 46 条，单页 URL 100% 唯一）；**二次补搜（`secondPass`）**：`false`（主窗口命中充沛，无须空窗补搜）。
- **已检查核心渠道（含强制 xAI / Grok 与全量厂商清单）**：
  - xAI / SpaceXSI / Grok（必查）: https://grok.com/news（最新 2026-12-22，无新增）
  - xAI / SpaceXSI / Grok（必查）: https://spacexsi.com/news（最新 2026-09-21 Grok 4.7，无新增）
  - xAI / SpaceXSI / Grok（必查）: https://docs.grok.com/developers/release-notes（最新 2026-12-14 Ramp limits，无新增）
  - xAI / SpaceXSI / Grok（必查）: https://docs.grok.com/developers/models（仍为 Grok 4.7，无新模型）
  - xAI / SpaceXSI / Grok（必查）: https://grok.com/product/bot/changelog（最新 2026-12-20，无新增）
  - xAI / SpaceXSI / Grok GitHub: `xai-org` 全组织近期推送（`plugin-marketplace` 12-25 例行 pin bump `#2973`；`x-algorithm` 12-24；SDK/cookbook/grok-build 无新发版）+ 外部检索获马斯克 12-24/25/26 关于 3.6T 循环模型 20 天训练、Minihard 机柜功耗图及 Grok @Bot 定位发文
  - Ant Group / InclusionAI: HF（`Ling-3.3-flash`、`Ling-3.3-flash-dspark`）、ModelScope、Ant Ling 官方定价页、`recipes.vllm.ai` 与 GitHub（`cyber-jev-bench`、`heraldsafety`、`cuLA`、`Avernet`）
  - DeepSeek: `api-docs.deepseek.com/updates/`（12-25 新增 Search API 图片搜索）+ `guides/search/` + GitHub `3FS`（12-25 `#544/#545`）/`deepseek-harness`（无较 12-23 新发版）
  - Tencent Hunyuan: `hunyuan.tencent.com/model/hy-model/update-log`（最新仍 12-24 Hy4.1 flash，无新增）+ GitHub `Tencent-Hunyuan`（12-25/26 无新推送）
  - Anthropic / Claude: `anthropic.com/news`（最新 12-21，无新增）+ GitHub `claude-code`（无较 12-24 新发版，仅 12-25 `chore: Update mods/`）+ TechCrunch 12-25 + NYT/Emergent 阿波罗 8 号线索
  - OpenAI: `openai.com/news/`（补录 12-23 `Animating worlds`）+ GitHub `codex`（12-25 `alpha.22`）+ `openai-agents-python`（12-24 `v0.30.0`）+ FT/OODAloop 12-25 + TechCrunch 12-25
  - Google DeepMind / Research: `deepmind.google/blog/`（最新 Gemini Helium，无新增）+ `research.google/blog/`（最新 12-23 NMR，昨日已收）+ `gemini-cli`/`python-genai` 无新发版
  - Meta AI: `ai.meta.com/blog/`（无新模型文）+ `meta-llama/llama-models`（12-25 文档提交）+ 补录 12-23 Meta/CMU `Memor` 6B + FT/OODAloop 亚马逊洽谈
  - Microsoft Research / AI / Security: `research/blog`（最新 12-14）+ `security/blog`（最新 12-23）+ 补录 12-24 论文 `NPO` 及 12-26 更新的开源仓库 `callsys/NPO` + `microsoft/FreeHand`（12-25 `#1059`）
  - Mistral AI: `mistral.ai/news/`（最新 12-22 Mistral Discovery，无新增）+ `mistral-vibe`/`client-python` 无新发版
  - Cohere: `cohere.com/blog`（最新 12-23 Aleph Alpha 合并，12-24 已收）+ `cohere-python` 无新发版（vLLM v0.36.0 覆盖 Transcribe 2.0 与独立 DSpark）
  - Qwen / Alibaba / DAMO: `QwenLM/qwen-code`（12-26 `bun-aot-preview-v0.31.1` 及回滚 Swarm 提交）；`QwenLM/Qwen3` 无新发版
  - ByteDance Doubao / Seed: `ByteDance-Seed/VeOmni`（12-25 `#1616` 原生 Qwen4 MoE 支持）+ `EdgeBench`（12-25 PR #82）；未见新模型官宣
  - Baidu: 亿邦/钛媒体 12-25 与上观 12-24 报道百度搭子/小搭 PC 内测与秒哒联合版（12-23 大会）
  - Zhipu / GLM: `zai-org/zcode-plugins`（12-25 PR #139 Cloudflare CLEF）；`GLM-5` 无 12-25 提交
  - Moonshot / Kimi（与 MiniMax 分列）: `MoonshotAI/kimi-code`（12-26 `1.9.0-canary`）；中国证券报 12-26 具身布局信号提及
  - MiniMax（独立核查）: `MiniMax-AI/MiniMax-Provider-Verifier`（12-25 PR #107 M4 格式与 256K 边界）；`MiniMax-Code-MiniApps` 例行刷新；vLLM v0.36.0 覆盖 M3/M3.1-Flash
  - StepFun: `stepfun.com/news`（最新 12-01 Step 5，无新增）+ `stepfun-ai`（最新 12-22，无新推送）
  - NVIDIA Developer / Research: `developer.nvidia.com/blog/`（最新 12-18）+ `Megatron-LM`/`TensorRT-LLM` 例行提交 + FMF 成员官宣（12-21）+ Dory2.0-4B（12-22）及 LiteRT-LM 移植（12-25）
  - Hugging Face: `huggingface.co/blog`（主区最新 12-21；社区筛出 12-25 Kameha-ai）+ `transformers`/`huggingface_hub` 无新发版
  - LangChain / LlamaIndex: `langchain.com/blog`（最新 12-23）/`deepagents`（12-25 wcmatch 依赖调整）；`llamaindex.ai/blog`（最新 12-20）/`llama_index` 无新发版
  - 生态与 Coding Agent 公司级信号: `vllm-project/vllm`（`v0.36.0`）、`sgl-project/sglang`（无新发版）、`cline/cline`（最新 12-16 v4.1.30）、`earendil-works/pi`（`v1.12.0`）、`NousResearch/hermes-agent`（12-25 canary）、`FlagOpen/FlagRelease`（无新提交）
  - 播客全量核查: Latent Space（最新 12-06）、Dwarkesh（最新 12-22）、No Priors（最新 12-22）、The Cognitive Revolution（**补录 12-24 新集**）、a16z Podcast Network（最新 12-19）、Google DeepMind: The Podcast（最新 12-03）、NVIDIA AI Podcast（最新 12-17 Ep. 306）
- **失败 / 受限来源及原因**：
  - `https://www.ft.com/content/6489947b-c3c4-41b2-a175-f8d1b5427191`：付费墙受限，亚马逊洽谈接入 OpenAI/Meta 代理改引已全文核阅的 OODAloop 综述并注明来源。
  - `https://www.nopriors.com/episodes`、`https://docs.sglang.io/cookbook/autoregressive/InclusionAI/Ling-3.3-flash`、`https://arxiv.org/abs/2612.40340`、`https://arxiv.org/abs/2612.40565`、`https://senrama.com/articles/news/world2code-video-diffusion-executable-code-world/`：browse 工具返回不可访问（访问限制/非可直抓页），No Priors 改由搜索核实最新集数为 12-22，World2Code 留观察池并注明未直开 arXiv。
  - `https://siliconangle.com`：12 月 25–26 日未检索到新发布文章（圣诞假期）。
  - VM 沙箱无法直解析非 `github.com` / `api.github.com` 域名（`curl -I` 访问 `opengraph.githubassets.com` 与 `repository-images.githubusercontent.com` 均返回 exit 6）；`image` URL 经 `curl -sL` 读取 `github.com/vllm-project/vllm/releases/tag/v0.36.0` HTML `<meta property="og:image">` 原样提取，未在 VM 内二次拉取像素预览。
  - `https://grok.com/product/bot/changelog`、`https://www.microsoft.com/en-us/security/blog/`、`https://huggingface.co/blog`、`https://arxiv.org/abs/2612.41057` 与 `https://artificialanalysis.ai/models/ling-3-3-flash` 经 browse 返回时正文较长产生尾部截断，核心标题/日期/参数均已交叉核实。

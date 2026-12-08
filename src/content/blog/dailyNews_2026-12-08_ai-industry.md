---
title: "主流 AI / Agent 厂商技术动态日报"
date: "2026-12-08T00:00:00+08:00"
updatedAt: "2026-12-08T11:16:37+08:00"
description: "2026 年 12 月 8 日主流 AI 厂商、研究机构、Agent 平台与技术播客动态：Cohere 发布 Transcribe 2 开源语音模型，OpenAI / NVIDIA / Microsoft / Notion 发起 Interoperable Context，Meta Muse 登陆欧洲，Hugging Face 开源 Harness Adapters，NVIDIA NeurIPS 2026 斩获最佳论文，AMD 收购 Robotec.ai，阿里发布 HappyWan。"
featuredTitle: "Cohere Transcribe 2 & Transcribe 2 Nano 官方发布博客"
featuredUrl: "https://cohere.com/blog/transcribe-2"
featuredSummary: "Cohere 发布 Apache 2.0 开源语音识别模型 Transcribe 2（2B）与 Nano（450M），支持 14 种语言及词级时间戳，7 项英文评测 WER 分别达 4.39% 与 5.22%，单 H100 吞吐达 4,310× / 8,120× 实时。 2026 年 12 月 8 日主流 AI 厂商、研究机构、Agent 平台与技术播客动态：Cohere 发布 Transcribe 2 开源语音模型，OpenAI / NVIDIA / Microsoft / Notion 发起 Interoperable Context，Meta Muse 登陆欧洲，Hugging Face 开源 Harness Adapters，NVIDIA NeurIPS 2026 斩获最佳论文，AMD 收购 Robotec.ai，阿里发布 HappyWan。"
featuredPublishedAt: "2026-12-07"
featuredTags: ["Cohere","ASR","开源","多模态"]
featuredImage: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/37b39b4dbc602a7cf4db2d5034439fec63629787-3840x2160.png?rect=0,72,3840,2016&w=1200&h=630&q=80&fit=crop&auto=format"
featuredImageAlt: "Cohere 开源语音识别模型 Transcribe 2 与 Transcribe 2 Nano 官方发布配图"
featuredImageCaption: "图片来源：Cohere 官方博客"
tags:
  - "安全"
  - "版权"
  - "并购"
  - "播客"
  - "常规更新"
  - "多模态"
  - "观察池"
  - "合规"
  - "基础设施"
  - "监管"
  - "阶跃星辰"
  - "近两日补充"
  - "近三日补充"
  - "具身智能"
  - "开源"
  - "摩尔线程"
  - "欧洲"
  - "评测"
  - "企业应用"
  - "融资"
  - "视频生成"
  - "数据"
  - "投资"
  - "文档解析"
  - "详见 Claude 专题页"
  - "详见 OpenAI 专题页"
  - "详见开源专题页"
  - "芯片"
  - "长上下文"
  - "智谱"
  - "资本市场"
  - "字节跳动"
  - "Agent"
  - "AI"
  - "Alibaba"
  - "Amazon"
  - "Amazon Ergo"
  - "AMD"
  - "Anthropic"
  - "ASR"
  - "AWS Bedrock"
  - "Benchmarks"
  - "Claude"
  - "CLI"
  - "Cline"
  - "Code Completion"
  - "Codemode"
  - "Codex"
  - "Coding Agent"
  - "Cognition"
  - "Cohere"
  - "Cursor"
  - "Databricks"
  - "DatologyAI"
  - "DeepSeek"
  - "Devin"
  - "ESG"
  - "Gemini"
  - "Goodfire"
  - "Google"
  - "Google DeepMind"
  - "Governance"
  - "GPU"
  - "Grok"
  - "Harness"
  - "Hugging Face"
  - "Industry"
  - "Inference"
  - "Kaggle"
  - "Kimi"
  - "LangChain"
  - "LangGraph"
  - "LangSmith"
  - "Legal"
  - "LlamaIndex"
  - "MCP"
  - "Meta"
  - "Microsoft"
  - "MiniMax"
  - "Moonshot"
  - "Multi-Agent"
  - "NeurIPS"
  - "Notion"
  - "NVIDIA"
  - "Open Weights"
  - "OpenAI"
  - "OpenRouter"
  - "Physical AI"
  - "Pi"
  - "Policy"
  - "Qwen"
  - "RAG"
  - "Research"
  - "Responses API"
  - "Robotics"
  - "Safety"
  - "SDK"
  - "Skills"
  - "Vidu"
  - "xAI"
---

# 主流 AI / Agent 厂商技术动态日报（2026-12-08）

> 统计主窗口：2026-12-07 11:00 至 2026-12-08 11:09（Asia/Shanghai）。本页聚焦主流大模型与 Agent 厂商发布、多模态与基础设施进展及技术播客更新。

## 今日概览

过去 24 小时，**开放式多模态模型、Agent 互操作与微调工程**成为核心主线：
- **OpenAI、NVIDIA、Microsoft 与 Notion** 联合发布 [`Interoperable Context`](https://interoperable-context.org/) 公开倡议，承诺采用并扩展 MCP、`AGENTS.md`、Agent Skills 与 Agent Plugins 等既有开放规范（`详见 OpenAI 专题页`）。
- **Cohere** 推出 Apache 2.0 开源语音识别模型 [`Transcribe 2` 与 `Transcribe 2 Nano`](https://cohere.com/blog/transcribe-2)，支持 14 种语言并在单张 H100 上实现最高 8,120× 实时吞吐；**生数科技（GensPI）**同步开源支持实时 1080p 视频生成的 [`Vidu S3`](https://github.com/shengshu-ai/Vidu-S3)，**阿里云**面向百炼发布单次最高生成 45 秒视频的 [`HappyWan`](https://www.alibabacloud.com/help/en/model-studio/happywan)。
- **Hugging Face** 发布 [`Harness Adapters for All, Now!`](https://huggingface.co/blog/harness-adapters-for-all)，公开跨 **Pi、DeepSeek Harness、Codex CLI、OpenCode、Hermes Agent** 的异步 GRPO LoRA 微调与评测工具链（`详见开源专题页`）。
- **Meta** 将个人 AI Agent [`Muse`](https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/)（由 `Muse Spark` 驱动）推向欧洲市场，FAIR 同期开源确定性 WASM Agent 压缩评测基准 [`compression_bench`](https://github.com/facebookresearch/compression_bench) 并交付 [`GazeWAM`](https://github.com/facebookresearch/GazeWAM) 冻结数据集与运动编码器。
- **硬件与产业侧**：**NVIDIA** 披露 NeurIPS 2026 逾 150 项研究，其中 `Nemotron-Cascade` 斩获最佳论文奖（`Blogs`），同时美国众议院委员会公开对 NVIDIA 总法律顾问及过往对华协议的审查记录；**AMD** 宣布收购物理 AI 与机器人仿真公司 [`Robotec.ai`](https://newsroom.amd.com/news/amd-deal-advances-physical-ai-robotics-simulation/)；**DatologyAI** 以 10 亿美元估值完成 1 亿美元 B 轮融资。
- **xAI / Grok 专项检查**：过去 24 小时在模型、DeepSearch、语音、编码与 API 通道**无新增发布**。

<figure class="source-image">
  <a href="https://cohere.com/blog/transcribe-2"><img src="https://cdn.sanity.io/images/rjtqmwfu/web3-prod/37b39b4dbc602a7cf4db2d5034439fec63629787-3840x2160.png?rect=0,72,3840,2016&amp;w=1200&amp;h=630&amp;q=80&amp;fit=crop&amp;auto=format" alt="Cohere 开源语音识别模型 Transcribe 2 与 Transcribe 2 Nano 官方发布配图" loading="lazy" /></a>
  <figcaption><a href="https://cohere.com/blog/transcribe-2">图片来源：Cohere 官方博客</a></figcaption>
</figure>

---

## 优先动态（24 小时）

| 时间（+08:00） | 厂商 / 机构 | 动态与核心数据 | 说明与跨专题标记 | 来源 |
| :--- | :--- | :--- | :--- | :--- |
| 2026-12-07 22:20 | **Cohere** | 开源 Apache 2.0 语音识别模型 **Transcribe 2**（2B）与 **Transcribe 2 Nano**（450M），采用 FastConformer（RoPE/RMSNorm/SwiGLU）+ GQA 解码器，覆盖含中文在内的 14 种语言并原生支持词级时间戳与自动语种检测；厂商公布的 Open ASR 榜单显示 2B 版 7 项英文评测均值 4.39% WER，单 H100 vLLM 推理吞吐分别达 4,310× 与 8,120× 实时（H200 离线批处理超 8,700× / 20,000×）。 | 已同步在 Hugging Face 上架模型权重。 | [官方博客](https://cohere.com/blog/transcribe-2) · [2.0 权重](https://huggingface.co/CohereLabs/cohere-transcribe-2.0) · [Nano 权重](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano) |
| 2026-12-07 | **Cohere** | 发布一线工作支持助手 **Lemy**（多伦多非营利机构 nuAmple）案例，基于 Cohere Embed 与 Rerank 构建多语种检索问答，在 49 句内部测试集上生产版 Rerank 将 Top-3 准确率从 84% 提至 96%、Top-1 从 69% 提至 92%。 | 企业检索落地案例，指标为案例披露值。 | [Cohere 案例](https://cohere.com/blog/how-coheres-ai-helps-lemy-support-frontline-workers) |
| 2026-12-07 | **OpenAI / NVIDIA / Microsoft / Notion** | 联合发布 **`Interoperable Context`** 公开倡议，承诺采用并扩展 **MCP、`AGENTS.md`、Agent Skills、Agent Plugins** 等开放标准并共建新规范，让用户在保留对话历史、长期记忆、个性化及模型系统私有性的前提下，跨 Agent 共享知识库、技能插件与工作流产物，并开放 `join@interoperable-context.org` 邀请行业加入。 | 尚未公布具体协议版本或落地时间表。`详见 OpenAI 专题页` | [倡议官网](https://interoperable-context.org/) |
| 2026-12-07 22:00 | **Meta** | 宣布个人 AI Agent **Muse** 正式向欧盟 18 岁以上用户开放，底层由 Meta Superintelligence Labs 研发的 **`Muse Spark`** 驱动，上线 iOS、Android、`muse.ai` 及 WhatsApp（AI 眼镜端将后续跟进），提供免费及可选付费方案；每个 Muse 实例运行在隔离云端虚拟机中，操作邮件或下单前需人工确认，并屏蔽密码/银行卡信息且不将虚拟机与对话用于广告系统。 | 支持全球及欧盟本地服务连接器。 | [Meta Newsroom](https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/) |
| 2026-12-07 | **Hugging Face** | 发布 **`Harness Adapters for All, Now!`**，开源面向 **Pi、Oh My Pi、OpenCode、DeepSeek Harness、Hermes Agent、Codex CLI** 的异步 GRPO LoRA 微调配方、`UltraTerminal`（约 5k Harbor 任务 + 约 2.3k Hard 子集）及 `safeagents` 安全审计数据（943 条标记 / 166 次拦截）。其中 `Inkling 2 Mini` 的 Pi 适配器将 Terminal-Bench 2.1 `pass@3` 从 56.2% 提至 70.8%（输出 token 降 38%、工具调用降 22%）；文章同时公开多项真实 Harness Bug（如 DeepSeek Harness 的 65k headroom 截断与 19 次测试触发 452 次压缩）。 | Hub 已汇集约 200 次社区适配器训练记录。`详见开源专题页` | [HF 官方博客](https://huggingface.co/blog/harness-adapters-for-all) |
| 2026-12-08 06:09 | **NVIDIA** | 总结 **NeurIPS 2026** 逾 150 项研究成果：14B 分阶段领域 RL 模型 **`Nemotron-Cascade`** 获本届 **最佳论文奖**（编程超越 `DeepSeek-R1-0528`，获 IOI 2025 银牌）；8B 块扩散模型 **`Nemotron-Labs-Sigma`**（两周下载超 4 万次）实现单次传递生成超 16 token；联合 LBNL 与 PNNL 的大气模拟模型 **`STRATA`** 以约 50× 更低能耗实现约 5 公里分辨率 24 小时全球仿真，并披露 `Alpamayo 2 Edge`（2B VLA）、`WorldTrace` 及即将开源的 `GR00T 2`。 | 部分模型与代码已于 Hugging Face/GitHub 同步开放。 | [NVIDIA 博客](https://blogs.nvidia.com/blog/neurips-open-models-research/) |
| 2026-12-08 07:05 | **NVIDIA** | 发布 GTC DC 供应链专题：NVIDIA 与 Amkor、Corning、Micron、Rockwell Automation 指出晶圆厂建设需 2–3 年，而电力输配并网长达 8–10 年，且引述 SIA 预测 2030 年美国半导体人才缺口将达 6.7 万。 | 美国本土制造业与算力基础设施约束讨论。 | [NVIDIA 博客](https://blogs.nvidia.com/blog/reindustrializing-america-advanced-semiconductors-supply-chains/) |
| 2026-12-07 – 12-08 | **NVIDIA（国会合规问询披露）** | 美国众议院委员会公布 NVIDIA 总法律顾问 Tim Teter 183 页闭门问询记录：其证词称 2023 年对新加坡公司 Megaspeed 尽调时“未现红旗”，但在 2025 年 10 月马来西亚场地核查遭拒后即将其列入 `"no-sell"` 清单并“立即”（`"right away"`）向黄仁勋汇报；问询亦披露 2020 年收购 Mellanox 时与中方监管机构签署的不将部分技术迁回美国的保密条款细节。 | 属国会调查取证披露，非司法最终裁决。 | [BusinessWorld / Reuters](https://bworldonline.com/world/2026/12/08/799442/nvidia-lawyer-says-megaspeed-raised-no-red-flags-during-customer-review/) · [CBS News](https://www.cbsnews.com/news/nvidia-secret-agreement-china-jensen-huang/) |
| 2026-12-08 05:04 | **AMD** | 宣布收购总部位于华沙的物理 AI 与机器人仿真软件公司 **Robotec.ai**，补全数字孪生、物理仿真与硬件在环测试能力并整合至 AMD 算力平台，交易金额未披露。 | 强化具身智能与机器人仿真软件栈。 | [AMD Newsroom](https://newsroom.amd.com/news/amd-deal-advances-physical-ai-robotics-simulation/) |
| 2026-12-08 | **阿里云 / 通义实验室** | 阿里云百炼上线多模态生成实验室（ATH）新视频模型 **`HappyWan`**（含 `happywan` 与 `happywan-prime`），支持**单次最高 45 秒** 480p/720p/1080p 视频生成、参考生视频、按时间戳编辑及视频续写；据 TechNode 报道最多支持 70 项参考输入（50 图、10 视频、10 音频）。北京区定价 RMB 0.3/0.6/1.2 元/秒，国际版为 $0.041/$0.083/$0.165 /秒（输入与输出同价计费）。 | 文档标注更新时间 Dec 08, 2026。 | [百炼官方帮助文档](https://www.alibabacloud.com/help/en/model-studio/happywan) · [TechNode](https://technode.com/2026/12/08/alibaba-unveils-happywan-ai-video-model-with-up-to-45-seconds-of-video-generation-in-a-single-run/) |
| 2026-12-07 20:41 | **生数科技 / GensPI** | 开源实时 1080p 视频生成与数字人模型 **`Vidu S3`** 代码与权重，涵盖 **Avatar**（Pro 133B MoE/24B 激活 W4A8；Mini 19B INT8）与 **Editing**（Pro 125B MoE/16B 激活；Mini 12.8B）两类变体；多卡部署可实现 1080p 实时流式生成，定制社区协议限制欧盟、英国、美国及韩国商业使用。 | 模型权重托管于 GensPI HF 仓库。 | [GitHub 仓库](https://github.com/shengshu-ai/Vidu-S3) · [HF 模型卡](https://huggingface.co/GensPI/Vidu-S3) |
| 2026-12-07 | **Cognition（Devin）** | 发布自主渗透与红队智能体 **`Devin Red Teaming`**，由 **`Claude Mythos`** 与 **`SWE-2.1 Cyber`** 驱动，可从单一立足点探测内外网面、验证可利用漏洞、映射至代码仓库并自动发起修复 PR。 | 跨安全评估与自动修复闭环。`详见 AaaS 专题页`、`详见 Claude 专题页` | [Cognition 博客](https://devin.ai/blog/red-teaming) |
| 2026-12-07 | **Anthropic** | 发布经济与社会科学随机对照试验 **`Can coding agents accelerate social science?`**：对 960 名非用户量化社科学者中的 400 人提供 2 个月免费 Claude Max / Claude Code，干预组新开启的实证项目**多 14%**、后续自费订阅比例达 **31%**（对照组 14%），但 6 个月后在论文产出数量或同行盲审评分上**未见显著提升**（数据获取与写作仍是主要瓶颈）。 | 样本另含 248 名早期采用者对照跟踪。`详见 Claude 专题页` | [Anthropic Research](https://www.anthropic.com/research/social-science-rct) |
| 2026-12-07 | **Anthropic / Amazon** | ITV News 披露 Anthropic 已退出英国 Redcar 原钢铁厂 220 英亩大型数据中心地块（规划 2029 年 1.4 GW、2032 年 3.2 GW）独家谈判，预计由 Amazon 接手建设并可能向 Anthropic 回租部分算力。 | 超大规模算力基础设施布局调整。`详见 Claude 专题页` | [ITV News](https://www.itv.com/news/2026-12-07/amazon-expected-to-build-uks-biggest-datacentre-on-old-redcar-steel-site) |
| 2026-12-08 02:00 | **Google / Kaggle** | 宣布将于 2027 年 1 月 25–29 日举办免费 5 天线上课程 **`AI Evaluation Intensive`**，以平台中立方式面向一线工程团队系统讲授已部署 AI Agent 的评测体系与方法论。 | 已开放注册入口。 | [Google 官方博客](https://blog.google/innovation-and-ai/technology/developers-tools/kaggle-ai-evaluation-intensive-course-january-2027/) |
| 2026-12-07 | **Goodfire / Moonshot Kimi** | 可解释性公司 Goodfire 为 **`Kimi K3.1 Pro`** 开源激活探针与裁判模型级联安全监控器，仅以 **1.2% 额外计算开销**标记超 95% 滥用违规，并将 FAR.AI 通用越狱攻击成功率从 138 例降至 **0**（在 1,500 种变体、237,648 次尝试、89,348 次成功攻击样本中仅漏报 33 例），配套探针权重与推理代码同步公开。 | 验证激活探针在大参数模型防越狱的实用性。 | [Goodfire 研究博客](https://www.goodfire.ai/research/kimi-k3-1-monitors) |
| 2026-12-07 20:00 | **DatologyAI** | 宣布完成由 BCV 与 NEA 联合领投的 **1 亿美元 B 轮融资**，投后估值 **10 亿美元**；公司披露营收同比增长 10 倍至数千万美元中段水平，并公布与汤森路透合作训练 `Thomson-1` 的数据优化案例（厂商自述 45 万美元算力成本、推理成本降 100×、盲测相对 GPT-5.6 Sol 胜率达 2:1）。 | 聚焦企业自有数据的预/后训练数据策展。 | [PR Newswire](https://www.prnewswire.com/news-releases/datologyai-raises-100m-series-b-at-a-1b-valuation-to-help-every-business-build-and-own-intelligence-powered-by-its-own-data-302958381.html) |
| 2026-12-08 03:55 – 10:56 | **Meta FAIR** | 新建并开源 **`compression_bench v0.1.0`**，要求 Agent 编写确定性 `/workspace/submission.wasm`（10 GB 内存限制）无损字节级复现 10 个语料并与 `xz -9e` 对比；此外 **`GazeWAM`** 正式推送 `gazewam_frozen_data_v1.zip`、运动编码器权重（`model.safetensors`）与采样脚本（较 12 月 7 日仅放文档升级为可运行资产）。 | Agent 长程系统工程新基准与多模态资产落地。`详见开源专题页` | [compression_bench](https://github.com/facebookresearch/compression_bench) · [GazeWAM](https://github.com/facebookresearch/GazeWAM) |
| 2026-12-08 06:30 | **字节跳动 / 阶跃星辰** | 每日经济新闻报道，字节跳动**豆包工作**联合剪映推出的智能剪辑插件上线一周调用量突破 **1,000 万次**，同时在宁夏成立`中卫火山引擎科技有限公司`；**阶跃星辰**官方招聘页面确认启动具身智能招募，开放 `Embodied Brain`、`RLVR` 及 `Robotics Code Agent` 等高薪岗位。 | 国内多模态 Agent 落地与具身基础模型人才争夺升温。 | [每日经济新闻](https://www.nbd.com.cn/articles/2026-12-07/4672050.html) |
| 2026-12-07 20:09 | **DeepSeek** | 证券时报据天眼查信息披露，杭州深度求索关联主体入股成立仅 4 个月的具身机器人初创公司`上海温宇瓦力科技有限公司`，持股比例 **1.2512%**。 | 工商股权变更披露，无具体合作产品发布。 | [证券时报](https://www.stcn.com/article/detail/4370387.html) |
| 2026-12-07 – 12-08 | **MiniMax / 智谱** | 12 月 7 日 **MINIMAX-W（00100.HK）** 与**智谱**正式纳入恒生中国企业指数（HSCEI）生效，MiniMax 股价受纳入指数催化大涨逾 11%。 | 两家大模型厂商同步进入核心港股基准指数。 | [金融资讯](https://www.capitalfutures.com.tw/zh-tw/Financial/GlobalArticle?ContentId=C26120800168) |
| 2026-12-07 – 12-08 | **Anthropic（版权与治理动态）** | 英国出版商 Bloomsbury 公告收到 Anthropic 首笔 **720 万英镑（930 万美元）** *Bartz v. Anthropic* 版权和解款；CEO Dario Amodei 12 月 7 日在 X 反对单方面 AI 停摆（称须包含中国且可核查）并承认泄露联邦法案草案优先权过宽且未亲自审阅；Sustainalytics 在其 IPO 前给予 **32.1（High）** ESG 风险评级。 | 商业合规、监管立场与上市前治理焦点。`详见 Claude 专题页` | [Bloomsbury](https://www.bloomsbury-ir.co.uk/media/press_releases/2026/071226.asp) · [MLQ.ai](https://mlq.ai/news/amodei-says-anthropics-leaked-ai-bill-went-too-far-on-preemption/) · [Indian Express](https://indianexpress.com/article/technology/artificial-intelligence/anthropic-dario-amodei-global-ai-pause-us-china-10996048/) · [Corporate Knights](https://corporateknights.com/artificial-intelligence/anthropic-gets-a-bruising-esg-rating/) |
| 2026-12-07 | **OpenAI（安全、诉讼与 AWS 集成）** | 首席科学家 Jakub Pachocki 在 MIT Tech Review 专访呼吁以预训练 `perplexity` 划定全行业能力停止点并警示递归自改进或数月内出现；AWS Bedrock Runtime 正式面向托管 OpenAI GPT 前沿模型上线服务器端 `web_search`（GA）；Tumbler Ridge 案法庭解封动议披露 OpenAI 曾对该用户触发逾 1,800 次拒答。 | 模型托管生态扩展与安全/诉讼透明度考验。`详见 OpenAI 专题页` | [MIT Tech Review](https://www.technologyreview.com/2026/12/07/1151253/openais-chief-scientist-we-must-establish-a-stopping-point/) · [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2026/12/bedrock-web-search-runtime/) · [MLQ.ai](https://mlq.ai/news/openai-says-chatgpt-refused-tumbler-ridge-shooter-over-1800-times/) |
| 2026-12-07 – 12-08 | **Kodus / Magnitude / Coline（编码评测与本地模型）** | Kodus 实测 30 个真实 PR 显示单价低 75% 的 Amazon Ergo 1.0 因全时推理吞吐 7–9 倍 token 反使单 PR 成本贵近 3 倍（$2.116 vs Opus $0.715）；Rust 引擎 Magnitude `0.3.20` 落地 Amazon Ergo 1.1T 与 9 大编码 Harness 自动同步；Coline 以 Apache 2.0 开源 4B/9B 代码补全模型 `Hence-mini`。 | 揭示推理模型单价与 Agent 实际账单错位及端侧编码生态演进。`详见开源专题页` | [Kodus 基准](https://kodus.io/en/amazon-ergo-vs-claude/) · [Magnitude 0.3.20](https://github.com/magnitudedev/magnitude/releases/tag/%40magnitudedev%2Fcli%400.3.20) · [Hence-mini](https://coline.app/updates/hence-mini) |

---

## 常规检查

| 时间（+08:00） | 厂商 / 平台 | 更新内容 | 跨专题标记 | 来源 |
| :--- | :--- | :--- | :--- | :--- |
| 2026-12-07 22:14 | **Cohere** | `integritee` 发布 `v0.0.37`，更新机密计算远程证明（attestation）策略。 | — | [integritee v0.0.37](https://github.com/cohere-ai/integritee/releases/tag/v0.0.37) |
| 2026-12-08 08:46 – 10:53 | **Google Gemini** | `gemini-api-cli` 新增 `gemini-api decide`（`POST /v1beta/decisions`）及 Interactions API 图像配置/引文元数据字段；`python-genai` 与 `js-genai` 同步发布 `v3.8.0` 支持 `ImageConfig.background`/`task` 与 `Part.image_metadata`；`gemini-cli` 发布补丁版 `v0.72.1`。 | — | [gemini-api-cli](https://github.com/google-gemini/gemini-api-cli) · [python-genai v3.8.0](https://github.com/googleapis/python-genai/releases/tag/v3.8.0) · [js-genai v3.8.0](https://github.com/googleapis/js-genai/releases/tag/v3.8.0) · [gemini-cli v0.72.1](https://github.com/google-gemini/gemini-cli/releases/tag/v0.72.1) |
| 2026-12-08 00:11 | **Alibaba / Qwen** | `Qwen Code` 发布 `v0.29.6`，为扩展子 Agent 增加编译期 `maxTurns` 限制，并优化托管 Harness 的失效会话处理与日志批处理。 | `详见开源专题页` | [qwen-code v0.29.6](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.6) |
| 2026-12-07 20:45 – 21:01 | **Moonshot / Kimi** | `kimi-code CLI 2.9.1` 与 `Desktop 1.6.1` 发布，将无效工具调用参数显式作为失败工具结果回传给模型以提升自纠错能力。 | `详见开源专题页` | [kimi-code 2.9.1](https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai%2Fkimi-code%402.9.1) · [Desktop 1.6.1](https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.6.1) |
| 2026-12-07 21:24 – 12-08 01:36 | **MiniMax** | `MiniMax-AI/MSA` 仓库补充 MSA2 架构图并拆分文档；`minimax-code` 发布 `v0.8.5`。 | `详见开源专题页` | [MSA 仓库](https://github.com/MiniMax-AI/MSA) · [minimax-code v0.8.5](https://github.com/MiniMax-AI/minimax-code/releases/tag/v0.8.5) |
| 2026-12-07 19:13 | **Zhipu / GLM** | `zai-org/ZCode` 仓库同步推送 `ZCode v4.2.0` 更新。 | `详见开源专题页` | [ZCode 仓库](https://github.com/zai-org/ZCode) |
| 2026-12-07 – 12-08 02:27 | **LangChain / LangSmith** | LangSmith 周报（11.30–12.07）披露简化 Agent Token 身份（`agent:<uuid>:env:<env>`）、Chat 加载 LangSmith MCP 工具、拆分 Sandbox Remote MCP 工具、新增 `langsmith mcp proxy` 与 `langsmith replay`、捕获 Claude Agent SDK Hook 输出并将 Chat Auto 默认切换为 `Kimi K3`；开源包同步发布 `deepagents-code 0.2.18`、`langchain-openai 1.8.8`、`langgraph cli 0.5.0`。 | — | [LangSmith Changelog](https://docs.langchain.com/langsmith/changelog) · [deepagents-code 0.2.18](https://github.com/langchain-ai/deepagents/releases/tag/deepagents-code%3D%3D0.2.18) · [langchain-openai 1.8.8](https://github.com/langchain-ai/langchain/releases/tag/langchain-openai%3D%3D1.8.8) · [langgraph cli 0.5.0](https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.0) |
| 2026-12-08 06:21 – 06:28 | **LlamaIndex** | `liteparse` 发布 `python-v2.23.0` 与 `llama-parse-cli v1.12.0`，新增 PDF 大纲 JSON 输出、修复堆叠表格标签对齐并加入 `ocria-agentic` 兜底解析路径。 | — | [liteparse v2.23.0](https://github.com/run-llama/liteparse/releases/tag/python-v2.23.0) · [llama-parse-cli v1.12.0](https://github.com/run-llama/llama-parse-cli/releases/tag/v1.12.0) |
| 2026-12-08 02:36 – 05:23 | **Anthropic（常规 SDK/CLI）** | `claude-code` 发布 `v2.1.339`，`anthropic-sdk-python` 发布 `v2.18.0`。 | `详见 Claude 专题页` | [claude-code v2.1.339](https://github.com/anthropics/claude-code/releases/tag/v2.1.339) · [anthropic-sdk-python v2.18.0](https://github.com/anthropics/anthropic-sdk-python/releases/tag/v2.18.0) |
| 2026-12-08 03:05 – 09:13 | **OpenAI（常规 SDK/CLI）** | `openai-agents-python` 发布 `v1.0.0-alpha.5`，`openai-python` 发布 `v3.66.0`，`codex` 连续推送 `rust-v0.176.0-alpha.36` 至 `alpha.38`。 | `详见 OpenAI 专题页` | [openai-agents-python](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.5) · [openai-python v3.66.0](https://github.com/openai/openai-python/releases/tag/v3.66.0) · [codex alpha.38](https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.38) |
| 2026-12-08 04:56 – 10:34 | **Orca / Cline / Pi（Harness 生态分发）** | 多代理工作台 `Orca` 连发至 `v1.4.297`（Pi 会话重启续跑、独立 Antigravity ACP 隔离与限流自动切号）；`Cline` 主干合并 `#16014` 暴露启用技能描述；`Pi` 向 `coding-agent` 合入 6 笔核心提交（含 `llama.cpp` 无凭据目录刷新与 `codemode` `api()`）。 | `详见开源专题页` | [Orca v1.4.297](https://github.com/stablyai/orca/releases/tag/v1.4.297) · [Cline #16014](https://github.com/cline/cline/pull/16014) · [Pi b010ca7](https://github.com/earendil-works/pi/commit/b010ca7) |

其余例行核查厂商（Mistral、Together AI、Microsoft Research 博客、百度、腾讯混元、DeepSeek 主模型与 API 文档）在过去 24 小时窗口内**无新模型或平台发布**。

---

## xAI / Grok 专项检查

本次对 xAI / Grok 全量公开技术通道完成逐项核验：
- 已查通道：`x.ai/news`（最新停留在 9 月 21 日 Grok 4.7）、`docs.grok.com/developers/release-notes`（`docs.x.ai` 跳转后最新停留在 11 月 19 日）、`grok.com/product/changelog`、`grok.com/product/grok/changelog`（最新 10 月 3 日）、`grok.com/product/bot/changelog`（最新 12 月 4 日 `1.30.0`）、`grok.com/product/build/changelog`（最新 12 月 5 日 `2.0.13`）、`grok.com/product/api/changelog`（最新 9 月 30 日）、`grok.com/builders`（仍无发布日期，同昨日无新增，不重复收录旧链接）、`status.cursor.com/api/v2/summary.json`（`status.x.ai` 兼容接口，11 项组件于 11:02 +08:00 全正常；过去 24 小时 3 起已恢复运维事件详见 AaaS 专题页）、`cursor.com/changelog`（仍停留在昨日已报的 12 月 7 日 Multiplayer Agents，无新增）、`github.com/xai-org`。
- **过去 24 小时结论（2026-12-07 11:00 至 2026-12-08 11:09 +08:00）**：**无新增**（Grok 模型、API、DeepSearch、语音、编码与 Agent 能力均无新版本或公告；`xai-org/plugin-marketplace` 仅在 00:18 +08:00 自动合并常规依赖 pin PR `#2507`，`x-algorithm` 最近同步停留在 12 月 6 日）。
- 另将昨日遗漏的 12 月 5 日 `Build v2.0.13` 补录至`近三日补充`，未标日期的 `grok.com/builders` 列入`日期未确认`，macOS 更名引发 CLI 失效的社区反馈列入`观察池`。

---

## 播客

| 发布时间（+08:00） | 节目 | 期数与主题 | 核心看点 | 来源 |
| :--- | :--- | :--- | :--- | :--- |
| 2026-12-08 06:44 | **Latent Space** | *Robotics for Personal Cell Therapy with batch size = 1 — Fred Parietti, Multiply Labs*（91 分钟） | 聚焦个体化 CAR-T 细胞治疗的机器人自动化制药产线、`batch size = 1` 工艺控制与物理 AI 在生物制造中的落地约束。 | [Latent Space](https://latent.space/p/multiply/) |
| 2026-12-07 19:15 | **The a16z Show** | *Databricks CEO Ali Ghodsi: “AI Kind of Manages Me”* | Ali Ghodsi 谈企业数据底座向多 Agent 编排演进、内部 AI 工作流对管理方式的反塑及软件工程组织变化。 | [a16z Podcast](https://a16z.simplecast.com/episodes/databricks-ceo-ali-ghodsi-ai-kind-of-manages-me-o5W5mP0W) |

其余核查节目（Dwarkesh 12 月 2 日、No Priors 12 月 3 日、The Cognitive Revolution 12 月 6 日 Jev 转播且昨日已收、Google DeepMind Podcast 12 月 3 日、NVIDIA AI Podcast 11 月 24 日、Microsoft Research Podcast 11 月 17 日）过去 24 小时均**无新增单集**。

---

## 近两日补充（24–48 小时）

> 统计窗口：2026-12-06 11:00 至 2026-12-07 11:00（Asia/Shanghai）。昨日（2026-12-07）日报已完整报道的头版事项（MiniMax MFlashKV/MSA v2、Cursor Multiplayer Agents、Google NeurIPS Sydney、LangChain deepagents/ticketing、Qwen4-35B-A3B 等）今日不再重复刷屏，仅补录未覆盖的重要增量：

- **摩尔线程完成两万卡国产全功能 GPU 集群点亮与交付**（2026-12-06 晚 / 12-07）：证券时报报道摩尔线程正式交付并点亮基于 `MTT S5000` 的单集群两万卡智算集群，面向大模型与多模态训练集群扩容。[证券时报](https://www.stcn.com/article/detail/4369193.html)
- **OpenRouter 周调用量 235T tokens，中国模型连续 32 周居首**（2026-12-06 – 12-07）：OpenRouter 平台统计显示周总调用量达 235 万亿 tokens，中国模型连续 32 周位居全球第一、在 Top 10 中占比 57.6%，其中 DeepSeek 在 tokens 与请求数上双双位列第一。[证券时报](https://www.stcn.com/article/detail/4369226.html)

---

## 近三日补充（48–72 小时）

> 统计窗口：2026-12-05 11:00 至 2026-12-06 11:00（Asia/Shanghai），含周末提交、周一 arXiv 分发且昨日日报未录入的新论文/版本补录：

- **xAI / Grok Build v2.0.13 补录**（2026-12-05 08:00 +08:00）：`grok.com/product/build/changelog` 公布 `2.0.13` 更新，补齐昨日日报仅追踪至 `2.0.9` 的版本缺口。[Grok Build Changelog](https://grok.com/product/build/changelog#v2.0.13)
- **Google DeepMind：`AI Agents Can Self-Govern`**（2026-12-05 02:11 提交，12-07 arXiv 分发）：研究多个 AI Agent 在无中心强制裁决下的自组织协作、规范形成与治理机制。[arXiv:2612.07908](https://arxiv.org/abs/2612.07908)
- **阿里 / 复旦：`MobileWorld-Safety`**（2026-12-04 18:52 提交，12-07 分发收录）：提出面向移动端 GUI Agent 安全的 180 项手机实机任务基准，评估越权操作与隐私泄露防护，测试模型最高仅获 69.1% 得分。[arXiv:2612.07271](https://arxiv.org/abs/2612.07271)

---

## 日期未确认

- **既有未标日期页面巡检（无新增变更，按规范不跨日重复入库）**：已复核 `grok.com/builders`（xAI / Grok Builders 专页）与 `stepfun.com/step-5/`（阶跃星辰 Step 5 预训练预览页），页面正文与元数据仍未补充发布日期且过去 24 小时无内容变化，沿用前一日记录状态，不在本轮重复计入来源。

---

## 观察池

- **DeepSeek V4.2 / V5 发布传闻澄清与 API 日志线索**：媒体转引 DSH 负责人 Cui Tianyi 群聊表态否认近期发布 V4.2/V5，第三方观察亦指出 DeepSeek API 官方变更日志自 11 月 13 日后未更新；属二手聊天转述及外部推断，持续观察。[快科技报道](https://news.mydrivers.com/1/1171/1171543.htm) · [AIHubMix 分析](https://aihubmix.com/blog/deepseek-v5-or-v4-2-what-the-release-date-clues-actually-show)
- **macOS 客户端自动更新更名为 `Grok Build.app` 致 CLI 失效**：Cursor 官方论坛用户于 12 月 7 日集中反馈自动更新后 `/Applications/Cursor.app` 更名为 `Grok Build.app`，导致终端 `cursor` 命令找不到路径，尚待官方发布说明或修复补丁。[Cursor 论坛](https://forum.cursor.com/t/auto-update-renamed-applications-cursor-app-to-grok-build-app-breaking-the-cursor-shell-command/180183)
- **传 Meta Muse 日均下载量约 51 万次**：二手财经新闻摘引 Morgan Stanley 研报称 Meta Muse 当前日下载量约 51 万次，因未获取原始投行研报全文，暂列观察池。[BigGo Finance](https://finance.biggo.com/news/0870a112-5d86-440b-8c1f-1e5eda96d19d)
- **Microsoft AI Mustafa Suleyman 演讲观感传闻**：Fortune 报道其在 Brainstorm AI 谈及 Claude/ChatGPT 的意识表象与 2028 年人类级表现预期，受付费墙限制无法核验完整原话。[Fortune](https://fortune.com/2026/12/07/microsoft-ai-mustafa-suleyman-claude-chatgpt-suffer-consciousness-human-level-performance-2028-brainstorm-ai/)
- **Google DeepMind `formal-papers` 说明更新**：2026-12-08 01:15 +08:00 更新仓库 README，明确 `"Expect Mistakes"` 提示仅针对自动化形式化证明代码而非原始论文结论。[formal-papers](https://github.com/google-deepmind/formal-papers)

---

## 一句话总结

2026 年 12 月 8 日 AI 与 Agent 产业呈现“**标准互通、开源加速、合规收紧**”三重特征：OpenAI/NVIDIA/Microsoft/Notion 共推 `Interoperable Context`，Cohere、Hugging Face、阿里与生数科技同日密集交付可落地的语音、实时视频及编码代理微调基础设施，而 xAI/Grok 在过去 24 小时保持静默。

---

## 来源链接

- https://cohere.com/blog/transcribe-2
- https://huggingface.co/CohereLabs/cohere-transcribe-2.0
- https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano
- https://cohere.com/blog/how-coheres-ai-helps-lemy-support-frontline-workers
- https://interoperable-context.org/
- https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/
- https://huggingface.co/blog/harness-adapters-for-all
- https://blogs.nvidia.com/blog/neurips-open-models-research/
- https://blogs.nvidia.com/blog/reindustrializing-america-advanced-semiconductors-supply-chains/
- https://bworldonline.com/world/2026/12/08/799442/nvidia-lawyer-says-megaspeed-raised-no-red-flags-during-customer-review/
- https://www.cbsnews.com/news/nvidia-secret-agreement-china-jensen-huang/
- https://newsroom.amd.com/news/amd-deal-advances-physical-ai-robotics-simulation/
- https://www.alibabacloud.com/help/en/model-studio/happywan
- https://technode.com/2026/12/08/alibaba-unveils-happywan-ai-video-model-with-up-to-45-seconds-of-video-generation-in-a-single-run/
- https://github.com/shengshu-ai/Vidu-S3
- https://huggingface.co/GensPI/Vidu-S3
- https://devin.ai/blog/red-teaming
- https://www.anthropic.com/research/social-science-rct
- https://www.itv.com/news/2026-12-07/amazon-expected-to-build-uks-biggest-datacentre-on-old-redcar-steel-site
- https://blog.google/innovation-and-ai/technology/developers-tools/kaggle-ai-evaluation-intensive-course-january-2027/
- https://www.goodfire.ai/research/kimi-k3-1-monitors
- https://www.prnewswire.com/news-releases/datologyai-raises-100m-series-b-at-a-1b-valuation-to-help-every-business-build-and-own-intelligence-powered-by-its-own-data-302958381.html
- https://github.com/facebookresearch/compression_bench
- https://github.com/facebookresearch/GazeWAM
- https://www.nbd.com.cn/articles/2026-12-07/4672050.html
- https://www.stcn.com/article/detail/4370387.html
- https://www.capitalfutures.com.tw/zh-tw/Financial/GlobalArticle?ContentId=C26120800168
- https://github.com/cohere-ai/integritee/releases/tag/v0.0.37
- https://github.com/google-gemini/gemini-api-cli
- https://github.com/googleapis/python-genai/releases/tag/v3.8.0
- https://github.com/googleapis/js-genai/releases/tag/v3.8.0
- https://github.com/google-gemini/gemini-cli/releases/tag/v0.72.1
- https://github.com/QwenLM/qwen-code/releases/tag/v0.29.6
- https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai%2Fkimi-code%402.9.1
- https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.6.1
- https://github.com/MiniMax-AI/MSA
- https://github.com/MiniMax-AI/minimax-code/releases/tag/v0.8.5
- https://github.com/zai-org/ZCode
- https://docs.langchain.com/langsmith/changelog
- https://github.com/langchain-ai/deepagents/releases/tag/deepagents-code%3D%3D0.2.18
- https://github.com/langchain-ai/langchain/releases/tag/langchain-openai%3D%3D1.8.8
- https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.0
- https://github.com/run-llama/liteparse/releases/tag/python-v2.23.0
- https://github.com/run-llama/llama-parse-cli/releases/tag/v1.12.0
- https://github.com/anthropics/claude-code/releases/tag/v2.1.339
- https://github.com/anthropics/anthropic-sdk-python/releases/tag/v2.18.0
- https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.5
- https://github.com/openai/openai-python/releases/tag/v3.66.0
- https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.38
- https://latent.space/p/multiply/
- https://a16z.simplecast.com/episodes/databricks-ceo-ali-ghodsi-ai-kind-of-manages-me-o5W5mP0W
- https://www.stcn.com/article/detail/4369193.html
- https://www.stcn.com/article/detail/4369226.html
- https://grok.com/product/build/changelog#v2.0.13
- https://arxiv.org/abs/2612.07908
- https://arxiv.org/abs/2612.07271
- https://news.mydrivers.com/1/1171/1171543.htm
- https://aihubmix.com/blog/deepseek-v5-or-v4-2-what-the-release-date-clues-actually-show
- https://forum.cursor.com/t/auto-update-renamed-applications-cursor-app-to-grok-build-app-breaking-the-cursor-shell-command/180183
- https://finance.biggo.com/news/0870a112-5d86-440b-8c1f-1e5eda96d19d
- https://fortune.com/2026/12/07/microsoft-ai-mustafa-suleyman-claude-chatgpt-suffer-consciousness-human-level-performance-2028-brainstorm-ai/
- https://github.com/google-deepmind/formal-papers
- https://www.bloomsbury-ir.co.uk/media/press_releases/2026/071226.asp
- https://mlq.ai/news/amodei-says-anthropics-leaked-ai-bill-went-too-far-on-preemption/
- https://indianexpress.com/article/technology/artificial-intelligence/anthropic-dario-amodei-global-ai-pause-us-china-10996048/
- https://corporateknights.com/artificial-intelligence/anthropic-gets-a-bruising-esg-rating/
- https://www.technologyreview.com/2026/12/07/1151253/openais-chief-scientist-we-must-establish-a-stopping-point/
- https://aws.amazon.com/about-aws/whats-new/2026/12/bedrock-web-search-runtime/
- https://mlq.ai/news/openai-says-chatgpt-refused-tumbler-ridge-shooter-over-1800-times/
- https://kodus.io/en/amazon-ergo-vs-claude/
- https://github.com/magnitudedev/magnitude/releases/tag/%40magnitudedev%2Fcli%400.3.20
- https://coline.app/updates/hence-mini
- https://github.com/stablyai/orca/releases/tag/v1.4.297
- https://github.com/cline/cline/pull/16014
- https://github.com/earendil-works/pi/commit/b010ca7

---

## 采集状态

- **统计时间**：截至 `2026-12-08T11:16:37+08:00`（Asia/Shanghai）。
- **已巡检渠道**：共覆盖 60 个官方博客、模型卡、变更日志、GitHub 组织、新闻源与播客源，并与同日 Claude / OpenAI / 开源专题页完成跨专题对齐；累计评估候选条目 84 条（严格剔除昨日已报背景且无新增变化的旧链接，最终收录 75 条唯一来源），`secondPass: false`。
- **访问受限 / 失败源列表**：
  - `X (twitter.com)`：未登录时间线不可访问。
  - `status.x.ai/api/v2/summary.json`：返回 HTTP 403 Forbidden，已通过 `status.cursor.com/api/v2/summary.json` 跳转核验 11 项服务状态。
  - `aistudio.google.com/docs/changelog`：网页端抓取受限，已由 `ai.google.dev/gemini-api/docs/changelog` 与 GitHub SDK/CLI 仓库补充核验。
  - `together.ai/blog`：浏览工具受限，已改用 `docs.together.ai/docs/changelog` 核验。
  - `grok.com/builders`：`google:browse` 抓取失败，已通过直接 HTTP GET 解析确认无发布日期且无新增变更。
  - `research.baidu.com/`：页面处于维护或不可达状态。
  - `fortune.com`（Mustafa Suleyman Brainstorm AI 报道）：付费墙拦截，未能核验演讲全文，仅列入观察池。
  - 旧播客 RSS（`feeds.megaphone.fm/cognitive-revolution`、`feeds.simplecast.com/JT625525`、`feeds.simplecast.com/q4A_J7s7`）：返回 404，已切换有效替代 RSS/官网页面完成核验。

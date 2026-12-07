---
title: "主流 AI / Agent 厂商技术动态日报"
date: "2026-12-07T00:00:00+08:00"
updatedAt: "2026-12-07T11:31:00+08:00"
description: "主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredTitle: "The unreasonable effectiveness of ticketing systems for agents"
featuredUrl: "https://www.langchain.com/blog/unreasonable-effectiveness-of-ticketing-systems-for-agents"
featuredSummary: "Harrison Chase 提出 Human/Agent 创建与执行工单的 2x2 协同范式，阐释工单系统如何解决评估规范、异步 HITL 与多子智能体长程状态管理。 主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredPublishedAt: "2026-12-06"
featuredTags: ["LangChain","Agent Architecture","HITL"]
featuredImage: "https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/6b15df6c13f121e02623af94_6b15df009cd9141ebe34e1a8_ticketing-systems-matrix.png"
featuredImageAlt: "LangChain 提出的 Agent 工单协同 2x2 矩阵（Human 与 Agent 创建及执行分工模型）"
featuredImageCaption: "图片来源：LangChain 官方博客"
tags:
  - "观察池"
  - "国产算力"
  - "较旧背景"
  - "近两日补充"
  - "近三日补充"
  - "邻近信号"
  - "日期未确认"
  - "详见 Claude 专题页"
  - "详见 OpenAI 专题页"
  - "详见开源专题页"
  - "a16z"
  - "AaaS"
  - "Ads"
  - "Agent"
  - "Agent Architecture"
  - "Agents"
  - "Agents API"
  - "AI"
  - "AI Engineering"
  - "AI Office"
  - "Alibaba"
  - "Analysis"
  - "Anthropic"
  - "Antigravity"
  - "Anything"
  - "Baidu"
  - "Browser Agent"
  - "Business"
  - "ByteDance"
  - "Claude Code"
  - "CLI"
  - "Cloud Agents"
  - "Coding Agent"
  - "Cognition"
  - "Cognitive Revolution"
  - "Cohere"
  - "Computer Use"
  - "Cryptography"
  - "Cursor"
  - "DeepAgents"
  - "DeepSeek"
  - "Devin"
  - "Education"
  - "Enterprise"
  - "Evaluation"
  - "Formal Math"
  - "Google"
  - "Google DeepMind"
  - "Grok"
  - "Grok Build"
  - "GUI Agent"
  - "Harness"
  - "HITL"
  - "Industry"
  - "Inference"
  - "Infrastructure"
  - "Kernels"
  - "Kimi"
  - "LangChain"
  - "LangSmith"
  - "Latent Space"
  - "Lean 4"
  - "Managed Agents"
  - "Market"
  - "MCP"
  - "Meta"
  - "MFlashKV"
  - "Microsoft"
  - "MiniMax"
  - "Mistral"
  - "Moonshot"
  - "MSA2"
  - "NeurIPS 2026"
  - "NIM"
  - "NVIDIA"
  - "Open Source"
  - "Open Weight"
  - "OpenAI"
  - "Paper"
  - "Partner Day"
  - "Physical AI"
  - "Podcast"
  - "Policy"
  - "Pricing"
  - "Qwen"
  - "Qwen4"
  - "RAG"
  - "Replit"
  - "Research"
  - "RL"
  - "Robotics"
  - "Safety"
  - "Sandbox"
  - "SDK"
  - "Security"
  - "Seed"
  - "Skydive"
  - "SoftBank"
  - "Sparse Attention"
  - "Status"
  - "StepFun"
  - "System 1"
  - "Systems"
  - "Tencent"
  - "Training"
  - "Verification"
  - "xAI"
  - "Zhipu"
---

## 今日概览

采集窗口：**2026-12-06 11:00 至 2026-12-07 11:31（Asia/Shanghai）**（`近两日补充` 覆盖 `2026-12-05 11:00` 至 `2026-12-06 11:00 +08:00`，`近三日补充` 覆盖 `2026-12-04 11:00` 至 `2026-12-05 11:00 +08:00`）。过去 24 小时最密集的产业与工程信号集中在五个方向：**MiniMax** 在伙伴日复盘 M4 全公司重构与 5 倍 RL 吞吐提升的同时，接连开源面向 NVMe SSD KV Cache 的硬件原生引擎 **MFlashKV** 与 **MSA v2** 训练推理核函数；**xAI / Grok Build（Cursor）** 推出团队服务账号隔离的 **Multiplayer Agents**；**Google** 携 121 篇论文开启 **NeurIPS 2026 Sydney** 现场展示（含 `Antigravity for Science`、`CI-Reasoner 4B` 与 `gemini-api` CLI）；**LangChain** 发布 Agent 工单协同 2×2 范式长文并连发 `deepagents` / `langsmith-python`；**Alibaba Qwen** 发布跨平台桌面驱动 `cua-driver-rs v0.29.0` 与 `Qwen Code v0.29.5` 并落地平头哥真武芯片超节点服务。

监管与商业化主线同样升温：路透社独家披露 **NSA** 正考虑要求涉敏 AI 密码学研究持安全许可并享有优先阅览权，称 **Google、OpenAI 与 Anthropic** 已应要求暂停部分工作；**软银 CDS** 因担忧 OpenAI 营收增速升至 2009 年以来新高；托管应用与云端 Agent 平台 **Anything / Skydive** 宣布关停，而国内大厂 AI 办公 2027 上半年超 10 亿元广告战下已浮现一线席位销售与企业自建替代的双重摩擦。播客侧 **a16z AI** 推出 Sam Altman 专访，**Latent Space** 连发 NeurIPS 2026 前瞻长谈与 AI 系统工程演讲全文，**The Cognitive Revolution** 重发并新评 TypeSafe `Jev`。

## 优先动态（24 小时）

| 厂商/机构 | 标题 | 类型 | 日期/状态 | 摘要 | 行业意义 | 链接 |
|---|---|---|---|---|---|---|
| MiniMax | [MFlashKV 开源仓库](https://github.com/MiniMax-AI/MFlashKV)（[界面新闻报道](https://www.jiemian.com/article/15415444.html)） | 推理基建/开源 | 12 月 6 日 23:36 +08:00（12 月 7 日官宣） | MIT 协议开源面向 NVMe SSD KV Cache 的加速器直驱 I/O 引擎，同时支持 NVIDIA CUDA（DOCA GPUNetIO）与华为昇腾 950 AIV（URMA）；官方披露 768 会话 M4 回放中位输出延迟 14.2ms，并以 $1.25/GB 的 SSD 替代 $220/GB 的 HBM。 | 将长上下文 Agent 的显存瓶颈系统性下沉至廉价 SSD，在算力受限条件下跑通国产卡大规模长程推理。 | [GitHub](https://github.com/MiniMax-AI/MFlashKV) / [界面新闻](https://www.jiemian.com/article/15415444.html) |
| MiniMax | [MSA v2 训练与推理核函数开源](https://github.com/MiniMax-AI/MSA) / [伙伴日技术复盘](https://www.tmtpost.com/8230850.html) | 注意力内核/峰会 | 12 月 7 日 00:51 +08:00（伙伴日 12 月 6 日 19:55 +08:00） | `nv_dev` 分支放出 MiniMax M4 训练与推理稀疏注意力核函数；同期伙伴日 CEO 闫俊杰披露约 30% Agent RL 运行在 CPU 沙盒、自建约八成集群存储基建，两个月内将 RL 吞吐提升 5 倍，并公布昇腾 950DT 与平头哥真武 M890 适配吞吐对比。 | 开源稀疏注意力与全栈自建 RL 调度共同验证了“效率即 Scaling 前提”的国产大模型工程路线（性能数据系厂商与机构测算）。 | [MSA GitHub](https://github.com/MiniMax-AI/MSA) / [钛媒体](https://www.tmtpost.com/8230850.html) |
| xAI / Grok Build (Cursor) | [Multiplayer Agents Everywhere you Work](https://cursor.com/changelog) | 云端协作 Agent | 12 月 7 日 | 官网顶栏标明“Cursor is now Grok Build”；`@Build` 在 Slack、Teams、Linear、GitHub 与 Jira 默认开放多人实时协同引导，云端 VM 改由团队服务账号运行而不再加载个人密钥/本地文件，并按当前引导成员隔离授权、提交归因与计费。 | 确立团队托管云端 Agent 的“服务账号+实时引导者鉴权”标准安全边界；**详见 AaaS 专题页**。 | [Changelog](https://cursor.com/changelog) |
| Google Research / DeepMind | [Google at NeurIPS 2026 - Sydney 展示日程](https://research.google/conferences-and-events/google-at-neurips-2026-sydney/) | 学术大会/工具链 | 12 月 6–12 日（12 月 7 日更新） | Google 携 121 篇论文亮相悉尼 NeurIPS 2026，现场演示 `Antigravity for Science`（含 `/teamwork`）、连接 Antigravity/Claude Code/Cursor 的零依赖 `gemini-api` CLI、运行时隐私护栏模型 `CI-Reasoner 4B`、自主科研系统 `ScientistOne/Two` 与 `Co-RedTeam` 红队多智能体。 | 系统呈现 Google 将大模型从纯对话推进至“科研工作台+运行时合规则护栏+自动化实验闭环”的年度研发版图。 | [Google Research](https://research.google/conferences-and-events/google-at-neurips-2026-sydney/) |
| LangChain | [The unreasonable effectiveness of ticketing systems for agents](https://www.langchain.com/blog/unreasonable-effectiveness-of-ticketing-systems-for-agents) | Agent 架构工程 | 12 月 6 日 | Harrison Chase 提出工单协同 2×2 矩阵（人→Agent、Agent→人、Agent→Agent），结合内部 GTM Agent 审批板与 Factory Workstreams，论证工单如何解决评估规范、异步 HITL 与子智能体长程状态漂移。 | 为跨团队异步 Agent 协作提供可审计、可评估的工程原语，避开纯对话上下文膨胀。 | [LangChain Blog](https://www.langchain.com/blog/unreasonable-effectiveness-of-ticketing-systems-for-agents) |
| LangChain | [deepagents 0.7.46](https://github.com/langchain-ai/deepagents/releases/tag/deepagents%3D%3D0.7.46) / [deepagents-code 0.2.17](https://github.com/langchain-ai/deepagents/releases/tag/deepagents-code%3D%3D0.2.17) / [langsmith-python v0.16.9](https://github.com/langchain-ai/langsmith-python/releases/tag/v0.16.9) | SDK / Harness 发布 | 12 月 6–7 日 | `deepagents-code` 取消启动阻塞等待 MCP 发现并去重各服务探测；`deepagents 0.7.46` 修复子智能体中间件排除校验；`langsmith-python v0.16.9` 新增 Azure OpenAI 作为决策模型评估提供方。 | 聚焦降低长程 Agent CLI 启动延迟与补齐企业多云评测网关。 | [deepagents](https://github.com/langchain-ai/deepagents/releases/tag/deepagents%3D%3D0.7.46) / [deepagents-code](https://github.com/langchain-ai/deepagents/releases/tag/deepagents-code%3D%3D0.2.17) / [langsmith-python](https://github.com/langchain-ai/langsmith-python/releases/tag/v0.16.9) |
| Alibaba Qwen | [Open Computer Use `cua-driver-rs-v0.29.0`](https://github.com/QwenLM/open-computer-use/releases/tag/cua-driver-rs-v0.29.0) | Computer Use / SDK | 12 月 6 日 19:13 +08:00 | 发布签名公证版 macOS `QwenCuaDriver.app`、Linux/Windows 跨平台桌面驱动与 `@qwen-code/cua-sdk`、`@qwen-code/node-repl-mcp` 包，支持相对坐标映射与 MCP 模型路由文本过滤，优化 macOS AX 观测。 | 将桌面/浏览器操作抽象为独立开源 MCP 运行时，解耦模型与 OS 底层权限执行。 | [GitHub Release](https://github.com/QwenLM/open-computer-use/releases/tag/cua-driver-rs-v0.29.0) |
| Alibaba Qwen | [Qwen Code v0.29.5](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.5) 与 [Qwen4 平头哥真武部署报道](https://m.jiemian.com/article/15415506.html) | Coding Agent / 国产算力 | 12 月 6 日 23:11 / 12 月 7 日 10:20 +08:00 | `v0.29.5` 新增 QuickJS 会话级 JS REPL、无网只读 Bubblewrap 托管沙箱与 Rust 多线程会话检索（**详见开源专题页**）；界面新闻另报 `Qwen4-35B-A3B` 已基于平头哥真武芯片超节点提供大规模推理服务。 | 兼顾开源 Harness 沙箱安全加固与自研芯片超节点的多模型商业承载。 | [Qwen Code](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.5) / [界面新闻](https://m.jiemian.com/article/15415506.html) |
| Google / OpenAI / Anthropic | [路透社独家：NSA 拟对 AI 密码学研究设限](https://www.straitstimes.com/world/united-states/us-intelligence-agency-weighing-restrictions-on-ai-powered-cryptography-work)（[Al Jazeera 跟进](https://www.aljazeera.com/news/2026/12/6/openai-anthropic-say-speeding-up-efforts-to-upgrade-encryption-systems)） | 政策监管/安全 | 12 月 6–7 日（二手主流报道） | 路透社援引两位知情人士称 NSA 正考虑要求涉敏 AI 密码学研究人员持政府安全许可、限制商用 AI 破译能力并要求重大发现优先阅览权，Google（11 月起）、OpenAI 与 Anthropic（10 月起）已应请求暂停相关研究；官方尚未置评。 | 前沿模型发现加密弱点已触发国家安全机构级研究管制评估，与 Anthropic/OpenAI 提前至 2027 H1 迁移 PQC 形成联动；**详见 Claude 专题页**与**详见 OpenAI 专题页**。 | [Straits Times](https://www.straitstimes.com/world/united-states/us-intelligence-agency-weighing-restrictions-on-ai-powered-cryptography-work) / [Al Jazeera](https://www.aljazeera.com/news/2026/12/6/openai-anthropic-say-speeding-up-efforts-to-upgrade-encryption-systems) |
| OpenAI | [openai-java v5.0.0](https://github.com/openai/openai-java/releases/tag/v5.0.0) / [软银 CDS 新高与广告口径争议](https://mlq.ai/news/softbank-credit-risk-surges-to-highest-level-since-2009-on-openai-concerns-bloomberg-reports/) | SDK / 商业资本 | 12 月 7 日 06:00 +08:00 / 12 月 6–7 日 | `openai-java v5.0.0` 清理已退役接口并上线 `cyber access programs` 与子代理 token 用量字段；彭博报道受 OpenAI 营收增速担忧冲击，软银 5 年期 CDS 升至 ~585 bps（2009 年以来新高），同期 CFO“30 亿美元广告运行率”被指系网络星期一单日推算（[The Keyword](https://www.thekeyword.co/news/chatgpt-ads-3-billion-run-rate)）。 | 技术侧推进多代理治理与清旧 API，资本市场侧则放大了对大模型商业化兑现节奏的定价压力；**详见 OpenAI 专题页**。 | [openai-java](https://github.com/openai/openai-java/releases/tag/v5.0.0) / [MLQ.ai](https://mlq.ai/news/softbank-credit-risk-surges-to-highest-level-since-2009-on-openai-concerns-bloomberg-reports/) / [The Keyword](https://www.thekeyword.co/news/chatgpt-ads-3-billion-run-rate) |
| Anything / Skydive | [估值 1 亿美元 Vibe Coding 创企 Anything 宣布关停](https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/) | 平台出清/并购导流 | 12 月 7 日 05:42 +08:00 | TechCrunch 报道曾融资 1,100 万美元、花 200 万美元购域名的 Anything 关闭 AI 应用构建器（12 月 11 日停编辑、1 月 4 日停托管）并引导用户迁往 Replit，旗下云端 Agent 平台 Skydive 同步于 1 月 4 日关停。 | 高算力消耗与获客成本挤压下，纯封装型托管应用与云端 Agent 平台正进入洗牌期；**详见 AaaS 专题页**。 | [TechCrunch](https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/) |
| Cognition / Launchpoint | [Launchpoint 披露 Devin 规模化生产账本](https://www.launchpointhq.com/blog/how-launchpoint-ships-with-devin) | 企业落地案例 | 12 月 6 日 | 客户披露 2026 年 8 月起在 22 个 Devin Bot（占团队约 30%）上累计运行 10,473 次会话、开启 2,806 个 PR 并合并 1,920 个（合并率 68.4%），均价 $3.54/会话、$19.31/已合并 PR，过半 PR 由非工程人员在 Slack 发起。 | 罕见公开企业级异步编码 Agent 的真实单位经济模型与组织渗透率；**详见 AaaS 专题页**。 | [Launchpoint](https://www.launchpointhq.com/blog/how-launchpoint-ships-with-devin) |
| 字节/阿里/腾讯/百度 | [钛媒体调查：2027 年 AI 办公十亿广告战与销售反差](https://www.tmtpost.com/8228425.html) | 中国商业化调查 | 12 月 6 日 18:39 +08:00 | 报道称阿里千问办公、字节豆包工作与腾讯 WorkBuddy 2027 H1 合计投放预算超 10 亿元（百度搭子近月约 1 亿元），但一线云销售独立成单遇冷，且部分企业受 AI Coding 降本驱动正转向自建内部办公 Agent 替代外采。 | 揭示“大厂重金抢入口”与“企业自建替代标准化席位”之间的结构性博弈；**详见 AaaS 专题页**。 | [钛媒体](https://www.tmtpost.com/8228425.html) |
| 韩国教育部 | [韩国政府 2027 年出资 200 亿韩元联合采购高校 AI 订阅](https://casrai.org/news/south-korea-free-paid-generative-ai-university-students-2026) | 教育采购/行业 | 12 月 6 日 | 韩国教育部宣布自 2027 年 3 月起拨款约 200 亿韩元（约 1,500 万美元）支持高校联盟联合采购付费生成式 AI 学生订阅，203 所受访高校中已有 167 所（82.3%）表示有意加入。 | 高校级 AI 访问正从零散个人报销转向国家级联盟集中采购；**详见 Claude 专题页**。 | [CASRAI](https://casrai.org/news/south-korea-free-paid-generative-ai-university-students-2026) |

<figure class="source-image">
  <a href="https://www.langchain.com/blog/unreasonable-effectiveness-of-ticketing-systems-for-agents"><img src="https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/6b15df6c13f121e02623af94_6b15df009cd9141ebe34e1a8_ticketing-systems-matrix.png" alt="LangChain 提出的 Agent 工单协同 2x2 矩阵（Human 与 Agent 创建及执行分工模型）" loading="lazy" /></a>
  <figcaption><a href="https://www.langchain.com/blog/unreasonable-effectiveness-of-ticketing-systems-for-agents">图片来源：LangChain 官方博客</a></figcaption>
</figure>

## 常规检查

| 厂商/机构 | 24 小时检查范围与核实结果 | 跨页/状态备注 |
|---|---|---|
| Anthropic | 过去 24 小时无新模型或博客发布；[`claude-code` commit `2bc9f90a`](https://github.com/anthropics/claude-code/commit/2bc9f90a9b120b87be901fc32c371b59728655ce)（12 月 7 日 04:30 +08:00）加固 `mods/sec-default` 远程配置防篡改，[`#114233`](https://github.com/anthropics/claude-code/issues/114233) 曝出浏览器拦截 Amazon/AWS 站点（148+ 评），12 月 7 日起 Cowork Dispatch 分阶段退场及 Usage Credits 12 个月有效期生效，外加路透社 NSA 披露。 | **详见 Claude 专题页** |
| OpenAI | 过去 24 小时无新模型或博客发布；`openai-java v5.0.0`、Codex `alpha.24`–`alpha.29` 预发布、ChatGPT 轻度对话报错缓解监控、路透社 NSA 披露、软银 CDS 新高及广告口径争议均已核实。 | **详见 OpenAI 专题页** |
| Google DeepMind / Research | NeurIPS 2026 Sydney 开幕展示已收入优先动态；[`google-deepmind/cryptids`](https://github.com/google-deepmind/cryptids) 于 12 月 7 日 09:43 +08:00 合入 `batch 5a/5b` 共 38 条 Busy Beaver 分段归约 Lean 4 证明；`gemini-cli` 维持例行 nightly，Gemini API changelog 12 月 4 日后无新增；`Formal Papers`（`PaperLib`）与 `Antigravity` 5M 用户列入近两日补充。 | 活跃更新 |
| Meta AI | `ai.meta.com/blog` 最新仍为 7 月 27 日；[`facebookresearch/GazeWAM`](https://github.com/facebookresearch/GazeWAM)（基于 Cosmos3-Nano 的意图感知第一视角世界动作模型）于 12 月 7 日 09:41 +08:00 更新论文（`arXiv:2612.06653`）与项目页链接（权重标为 coming soon，暂置观察池）；12 月 4 日 `Operation Global Guardian` 列入近三日补充。 | 主站无新增 |
| Microsoft Research / AI | `research/blog`（最新 11 月 30 日）与 `blogs.microsoft.com/ai` 无 24 小时新博文；开源 `Freehand v0.1.3`（12 月 6 日 20:29 +08:00）纳入观察池（**详见开源专题页**），`Sico-GUI` 四款开源 Android GUI Agent 模型（12 月 4 日 15:06 +08:00）依据 Hugging Face 确切创建时间纳入近三日补充。 | 补齐确切时间戳 |
| Mistral | `mistral.ai/news/`（最新 12 月 3 日）与 `docs.mistral.ai` 无 24 小时新品；`mistral.ai/pricing/` 实测 Pro/Team 套餐 `Project folders` 上限确认为 100（外部比对指出 12 月 6 日由 1,000 下调），归入日期未确认；`mistralai/cli v0.22.0` 纳入近三日补充。 | 已核验定价变更 |
| Cohere | `cohere.com/blog` 最新仍为 12 月 4 日文章，过去 24 小时无新公告；`cohere-compass-sdk v2.30.0`（12 月 5 日 01:46 +08:00）纳入近三日补充。 | 24h 无新增 |
| NVIDIA | `developer.nvidia.com/blog` 与 `nvidianews.nvidia.com` 过去 24 小时无新文章（`NIM Tuning 2x` 为 12 月 5 日 01:49 +08:00，纳入近三日补充）；芯片出口合规与国会作证进展见观察池联合早报条目。 | 24h 技术博客无新增 |
| Hugging Face & LlamaIndex | HF 官方博客 RSS 最新精选仍为 12 月 4 日 `Ash`；LlamaIndex 最新博文仍为 12 月 3 日 `ParseBench 2` 分析，GitHub 仅例行提交。 | 24h 无新增 |
| ByteDance Doubao / Seed | `seed.bytedance.com` 与 `volcengine.com` 无 24 小时新品；朱文佳分享“已用国产卡完成 `Seed-OSS` 预训练、未来将用于更大模型”于 12 月 5 日财联社电报释放后（纳入近两日补充），在 12 月 7 日早盘催化国产 AI 芯片股上涨（[每日经济新闻](https://www.mrjjxw.com/articles/2026-12-07/4671563.html)）；[`ByteDance-Seed/VeOmni`](https://github.com/ByteDance-Seed/VeOmni) 于 12 月 7 日 11:14 +08:00 合入 `Cosmos3-Nano` 推理与 MoE 确定性修复；豆包工作商业化见优先动态。 | 独立与开源同步跟踪 |
| Baidu | `research.baidu.com` 仍处于维护中；`PaddlePaddle` 仓库仅例行维护（最新重点发布仍为 12 月 4 日 `PaddleOCR-VL-1.8`）；百度搭子近期市场投放估算见钛媒体报道。 | 24h 无新品 |
| Tencent Hunyuan | `hunyuan.tencent.com` 最新仍为 12 月 2 日 `HYMath`（无 24h 新品），但 `HYMath` 过去 24h 登上 HN 榜首（804 分 / 295 评，纳入观察池，**详见开源专题页**）；`Tencent-Hunyuan/UniRL` 为例行日志修复；WorkBuddy 商业化见钛媒体报道。 | HN 榜首回热 |
| DeepSeek | `deepseek.com` 与 `api-docs.deepseek.com` 无 24h 更新；`dsh-v0.2.3-alpha.4` 纳入近两日补充（**详见开源专题页**）；`i10x.ai` 拆解澄清 OpenRouter 降价系第三方切换，透明中心风险 PDF 仍在观察池。 | 24h 无官方发布 |
| Zhipu / GLM | `docs.bigmodel.cn`、`z.ai` 与 `zai-org/THUDM` 无 24h 模型发布（最新为 12 月 2 日 `GLM-5.4`）；12 月 6 日《联合早报》转述 CNN/Tesari 对其算力云关联的调查报道纳入观察池。 | 24h 无官方发布 |
| Moonshot / Kimi（独立检查） | `kimi.ai` 与 `platform.kimi.ai` 仍以 `Kimi K3.1 Pro` 为最新主力；过去 24h 仅 [`MoonshotAI/Kimi-Vendor-Verifier`](https://github.com/MoonshotAI/Kimi-Vendor-Verifier)（12 月 6 日 22:52 +08:00）合并裁判与 token 统计修复，及 `kimi-code` canary 预发布构建。 | 24h 无正式新品 |
| StepFun | `stepfun.com/news` 最新仍为 12 月 1 日 `Step 5` 正式版；`Step 5 Pro` 仍无时间戳（保留于日期未确认）。 | 24h 无新增 |
| Cline / Pi / DSH 生态 | `cline/cline` 最新正式版仍为 11 月 26 日 `v4.1.28`；`earendil-works/pi` 过去 24h 提交集中于 `@earendil-works/chord` 运行时（`coding-agent` 停在 12 月 3 日 `v1.8.0`）；`DSH` 最新为 12 月 5 日晚 `v0.2.3-alpha.4`（见近两日补充）；`Freehand v0.1.3` 与 `Kilo Code v7.8.44` 列入观察池。 | **详见开源专题页** |

## xAI / Grok 专项检查

已逐项检查 `x.ai/news`、`docs.x.ai`（跳转至 `docs.grok.com/overview` 与 `developers/release-notes`）、`grok.com/product/bot/changelog`（含 RSS）、`grok.com/product/build/changelog`（含 RSS）、`grok.com/product/api/changelog`、`grok.com/builders`、`status.x.ai`（经 `status.cursor.com/api/v2/summary.json` 映射）、`cursor.com/changelog` 与 `github.com/xai-org`：
- **Grok Build（Cursor）24 小时重点更新**：[Cursor / Grok Build Changelog](https://cursor.com/changelog) 于 **12 月 7 日** 发布 **Multiplayer Agents Everywhere you Work**（页面顶部明确标识 `Cursor is now Grok Build`），使 `@Build` 在 Slack、Teams、Linear、GitHub 和 Jira 默认支持多人实时引导，并以团队服务账号替代个人密钥/本地文件挂载（详见优先动态与 AaaS 专题页）。
- **x.ai / docs.x.ai / Grok 模型与直接 API**：`x.ai/news` 最新文章仍为 9 月 21 日 `Grok 4.7`，`grok.com/product/api/changelog` 最新为 9 月 30 日，`grok.com/product/bot/changelog` 最新为 12 月 4 日 `1.30.0`，`grok.com/product/build/changelog` 最新为 12 月 3 日 `2.0.9`；`github.com/xai-org` 仅 `x-algorithm` 在 12 月 6 日凌晨有常规同步。**过去 24 小时 xAI 直接模型、语音、DeepSearch 与 API 通道均无新增发布。**
- **运行状态与未标日期项**：[`status.cursor.com/api/v2/summary.json`](https://status.cursor.com/api/v2/summary.json)（源站 `status.x.ai`）截至 `2026-12-07 11:25 +08:00` 显示 `Grok Build: Cloud Agents`、`Grok Bot`、`API` 等全部 11 个组件运行正常；[`grok.com/builders`](https://grok.com/builders) 仍无官方日期标注，保留于“日期未确认”。

## 播客

| 节目 | 标题 | 类型 | 日期（Asia/Shanghai） | 摘要 | 行业意义 | 链接 |
|---|---|---|---|---|---|---|
| a16z AI（The a16z Show） | [Sam Altman: “We’re on the Eve of the Singularity”](https://a16z.simplecast.com/episodes/sam-altman-were-on-the-eve-of-the-singularity-SWw0UeIm) | 访谈播客 | 12 月 6 日 19:00 | 对话 OpenAI CEO Sam Altman，探讨 AI 将科研与发明加速压缩至“一年完成千年量级突破”的奇点前夜状态，以及机器速度与社会制度/监管适配之间的撕裂。 | 反映前沿实验室掌门人对 2027 年自主科研加速与社会治理滞后的核心判断。 | [Simplecast](https://a16z.simplecast.com/episodes/sam-altman-were-on-the-eve-of-the-singularity-SWw0UeIm) |
| Latent Space | [NeurIPS 2026 Preview: alphaXiv’s Top 100 Papers of 2026](https://latent.space/p/neurips_2026_preview_alphaxiv_s_top_100_papers_of_2026/) | 播客（90 分钟） | 12 月 6 日 13:37 | 悉尼 NeurIPS 2026 前瞻特辑，与 alphaXiv 团队复盘 2026 年度阅读量与研究者精选百强论文，涵盖 Recursive Language Models、DFlash/DSpark 扩散投机采样、DeepSeek-V4.1-Flash 压缩 KV Cache 及 `Dead Salmons` 可解释性检验。 | 一站式梳理 2026 年高影响力的 Agent 递归推理、稀疏/扩散加速与评测方法学脉络。 | [Latent Space](https://latent.space/p/neurips_2026_preview_alphaxiv_s_top_100_papers_of_2026/) |
| Latent Space | [The Case for AI Systems Engineering](https://latent.space/p/aisys/) | NeurIPS 演讲文稿 | 12 月 7 日 05:52 | swyx 在 AI Engineer Sydney 发表的主题演讲系统化长文，提出 Intelligence / Efficiency / Context / Throughput 四大约束边界，并引入高德拉特约束理论（ToC）与系统杠杆点审视 Agent 工程瓶颈。 | 推动 AI Engineering 从“提示词手感”转向可量化的系统瓶颈识别与反馈闭环。 | [Latent Space](https://latent.space/p/aisys/) |
| The Cognitive Revolution | [Jev, the System 1 Model: TypeSafe AI's Diogo Almeida](https://www.cognitiverevolution.ai/jev-the-system-1-model-typesafe-ai-s-diogo-almeida-on-maximizing-intelligence-from-latent-space/) | 跨播客重发+新导读 | 12 月 6 日 20:15 | **注：主访谈重发自 9 月 21 日 Latent Space 对 TypeSafe AI CEO Diogo Almeida（RLCD 与 System 1 非文本决策模型 `Jev`）的专访**；Nathan Labenz 在 12 月 6 日新录制导读中结合 OpenAI 与 Google 先后推出 Decisions API 的趋势，披露其用 `Jev` 筛选封面与投递线索的实测对标 Opus 5.5 表现。 | 印证“面向代码调用的非生成式校准决策模型”正从初创实验走向巨头标准化 API。 | [Cognitive Revolution](https://www.cognitiverevolution.ai/jev-the-system-1-model-typesafe-ai-s-diogo-almeida-on-maximizing-intelligence-from-latent-space/) |

其余检查结果：`a16z AI` 12 月 5 日 19:00 +08:00 发布的 Arena 专访列入`近两日补充`；`Dwarkesh`（最新 12 月 2 日）、`No Priors`（最新 12 月 3 日）、`Google DeepMind: The Podcast`（最新 12 月 4 日 02:24 +08:00 Ep. 37，已于前一日报收录并超出 72 小时窗）、`NVIDIA AI Podcast`（最新 11 月 24 日）与 `Microsoft Research Podcast`（最新 11 月 17 日）均已核查，过去 24 小时无新节目。

## 近两日补充（24–48 小时）

| 厂商/机构 | 标题 | 类型 | 日期/状态 | 摘要 | 行业意义 | 链接 |
|---|---|---|---|---|---|---|
| MiniMax | [Finance Last Exam v1.0](https://www.minimax.io/blog/finance-last-exam) | Agent 评测/研究 | 12 月 5 日（仓库更新至 12 月 6 日 01:07 +08:00） | 联合约 40 名金融从业者在离线沙箱构建 28 个长时程工作流、1,335 项检查与 89 条硬性红线，测试显示硬性门槛使 8 个前沿模型均低于 40/100。 | 暴露当前前沿模型在权威数据源核验、专业判断与跨文件交付中的刚性短板。 | [MiniMax Blog](https://www.minimax.io/blog/finance-last-exam) |
| Anthropic & OpenAI | [Anthropic 联合声明](https://www.anthropic.com/news/joint-statement-cryptography) / [OpenAI 联合声明](https://openai.com/index/joint-statement-recent-advances-cryptography/) | 安全披露/合作 | 12 月 5 日 | 两家实验室披露各自未发布模型在测试中分别发现既有互联网密码学数学弱点，但强调不影响 NIST 后量子标准，并将自身 PQC 迁移提前至 2027 年 H1。 | 前沿模型数学能力正实质性改写全球密码基础设施迁移时间表；**详见 Claude 专题页**与**详见 OpenAI 专题页**。 | [Anthropic](https://www.anthropic.com/news/joint-statement-cryptography) / [OpenAI](https://openai.com/index/joint-statement-recent-advances-cryptography/) |
| DeepSeek | [DeepSeek Harness v0.2.3-alpha.4](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.4) | Coding Agent / Harness | 12 月 5 日 22:16 +08:00 | 新增实验性受沙箱约束的远程 SSH `Environment` 插件、重启会话续跑、子代理失败回传，并打包后台输入 Computer Use 辅助程序。 | 推动开源编码 Harness 向远端隔离沙箱与持久化作业演进；**详见开源专题页**。 | [GitHub Release](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.4) |
| ByteDance Seed | [朱文佳披露国产算力预训练进展](https://www.cls.cn/detail/2553890) | 算力与模型路线 | 12 月 5 日 18:31 +08:00（12 月 7 日持续发酵） | 财联社援引 ByteDance Seed 管理层朱文佳分享称，2025 年开源的 `Seed-OSS` 预训练已在国产卡上完整跑通，后续将用国产卡训练更大规模模型。 | 字节罕见披露国产算力预训练实践，成为中国大模型“算力多元化”的风向标。 | [财联社](https://www.cls.cn/detail/2553890) |
| Google | [Google Antigravity 周活达 500 万并重置配额](https://9to5google.com/2026/12/05/google-antigravity-5-million-users/) | 开发平台/AaaS | 12 月 6 日 09:32 +08:00 | 9to5Google 报道 Varun Mohan 披露 Antigravity 周活突破 500 万、AI Ultra 订阅较 10 月翻倍并重置 Gemini 配额，梳理 `/swarm` 与 Remote Agents 云端沙盒能力。 | 标志着 Google 编码与 Agent 宿主平台迈入主流开发者规模化阶段；**详见 AaaS 专题页**。 | [9to5Google](https://9to5google.com/2026/12/05/google-antigravity-5-million-users/) |
| Google DeepMind | [Formal Papers & PaperLib 开源仓库](https://github.com/google-deepmind/formal-papers)（[CellCog 实测澄清](https://cellcog.ai/blog/google-deepmind-formal-papers/)） | 形式化数学/开源 | 12 月 6 日 06:52 +08:00（CI/传播节点） | 开源 Apache-2.0 许可的 `PaperLib` 与 42 个分期 Lean 4 论文形式化仓库（2023–2026 四年仓库含 16,599 篇 AI 转化项目）；CellCog 于 12 月 6 日核对 README 并澄清“翻译差异不代表原论文有误”。 | 大规模 AI 形式化首次成建制释放公共 Lean 资产库，同时纠偏社交媒体的过度解读。 | [GitHub](https://github.com/google-deepmind/formal-papers) / [CellCog](https://cellcog.ai/blog/google-deepmind-formal-papers/) |
| a16z AI | [Who Decides Which AI Model Is Best? \| Arena](https://a16z.simplecast.com/episodes/who-decides-which-ai-model-is-best-arena-sTiYg57c) | 访谈播客 | 12 月 5 日 19:00 +08:00 | Arena CEO Anastasios Angelopoulos 解析数百万次盲测对战如何暴露静态榜单忽略的真实体验差距与排行榜治理边界。 | 探讨大模型评测体系从静态刷榜转向动态真实用户盲测的权衡。 | [Simplecast](https://a16z.simplecast.com/episodes/who-decides-which-ai-model-is-best-arena-sTiYg57c) |

## 近三日补充（48–72 小时）

| 厂商/机构 | 标题 | 类型 | 日期/状态 | 摘要 | 行业意义 | 链接 |
|---|---|---|---|---|---|---|
| Microsoft | [Sico-GUI（0.8B/2B/4B/9B）开源发布](https://huggingface.co/microsoft/Sico-GUI-9B) | 开源 GUI Agent | 12 月 4 日 15:06 +08:00 | 微软在 Hugging Face 正式公开 MIT 协议开源 Android GUI Agent 四档模型（基于 Qwen3.5 经 7 轮数据–模型协同演化微调）；9B 在 AndroidWorld 自报 61.5%，独立分析提示训练与应用同源等限制。 | 补充昨日未定日期项的精确发布时间戳，展示端侧开源 GUI Agent 的自演化训练配方。 | [Hugging Face](https://huggingface.co/microsoft/Sico-GUI-9B) |
| MiniMax | [MiniMax Sparse Attention 2 (MSA2) 论文](https://arxiv.org/abs/2612.07395) | 预印本论文 | 12 月 4 日 20:44 +08:00 | 系统提出硬件协同的 MSA2 稀疏注意力架构、共享 KV MQA、2 层前瞻索引与 `MagiSparse` 上下文并行系统，为今日开源的 `MSA v2` 与 `MFlashKV` 提供完整理论基础。 | 补齐 MiniMax M4 百万上下文与低 HBM 依赖背后的算法与系统论文出处。 | [arXiv:2612.07395](https://arxiv.org/abs/2612.07395) |
| Meta | [Operation Global Guardian：AI 反勒索执法协作](https://about.fb.com/news/2026/12/meta-continues-sextortion-crackdown-with-enhanced-detection-and-law-enforcement-collaboration/) | 安全治理/官方公告 | 12 月 4 日 | Meta Newsroom 披露结合 DOJ、FBI 与 HSI 情报共享升级自动检测系统，近三个月自动清除超 180 万个涉财务性勒索账号并另处置 5.9 万个调查关联账号。 | 展示平台级 AI 风控与跨国执法情报闭环的大规模实战能力。 | [Meta Newsroom](https://about.fb.com/news/2026/12/meta-continues-sextortion-crackdown-with-enhanced-detection-and-law-enforcement-collaboration/) |
| Mistral | [mistralai/cli v0.22.0](https://github.com/mistralai/cli/releases/tag/cli/v0.22.0) | CLI / 托管 Agent | 12 月 5 日 01:39 +08:00 | 向所有组织全面开放 `mistral agents`（基于 Agents SDK 创建/部署），支持 `mistral deploy --control-plane mistral-cloud\|aeon` 及 `mistral responses create`。 | 统一 Mistral 云端/Aeon 托管 Agent 部署与 Responses 调用 CLI 入口。 | [GitHub Release](https://github.com/mistralai/cli/releases/tag/cli/v0.22.0) |
| Cohere | [cohere-compass-sdk v2.30.0](https://github.com/cohere-ai/cohere-compass-sdk/releases/tag/v2.30.0) | 企业检索 SDK | 12 月 5 日 01:46 +08:00 | 发布 Cohere Compass SDK `v2.30.0`（紧接前一日 `v2.29.0`），持续迭代企业多模态文档索引与 RAG 接入能力。 | 体现 Cohere 在企业主权检索工程层的连续交付。 | [GitHub Release](https://github.com/cohere-ai/cohere-compass-sdk/releases/tag/v2.30.0) |
| NVIDIA | [NIM Tuning 2x 吞吐优化](https://developer.nvidia.com/blog/how-nvidia-nim-tuning-delivers-2x-throughput-for-open-models/) | 推理工程博客 | 12 月 5 日 01:49 +08:00 | 通过 Agentic 自动调优 KV cache 精度、批处理与投机解码，在 Blackwell 与 Hopper 37 个开源模型上实现最高 2x 吞吐提升（昨日已详述）。 | 维持推理层自动化工程优化的 72 小时窗口覆盖。 | [NVIDIA Blog](https://developer.nvidia.com/blog/how-nvidia-nim-tuning-delivers-2x-throughput-for-open-models/) |
| OpenAI | [Apollo Research 独立评测争议（TechCrunch）](https://techcrunch.com/2026/12/04/openai-is-restricting-its-independent-evaluators-apollo-research-exec-says/) | 行业治理/评测 | 12 月 5 日 05:02 +08:00 | Apollo Research 负责人公开质疑 OpenAI 仅提供单阶段 RL 谱系模型供安全评估，双方就外部独立评测边界公开交锋。 | 折射前沿实验室闭门安全测试透明度争议；**详见 OpenAI 专题页**。 | [TechCrunch](https://techcrunch.com/2026/12/04/openai-is-restricting-its-independent-evaluators-apollo-research-exec-says/) |
| Multiverse Computing | [Ash 端侧物理 AI 模型](https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model) | 具身智能 | 12 月 4 日 23:30 +08:00 | 在 Hugging Face 开源边缘机器人控制模型 `Ash-Droid` 与 `Ash-Libero`，强调延迟与内存减半。 | 补充具身端侧模型开源对照样本。 | [HF Blog](https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model) |

## 日期未确认

| 厂商/机构 | 标题 | 类型 | 日期/状态 | 摘要 | 行业意义 | 链接 |
|---|---|---|---|---|---|---|
| xAI / Grok | [Grok for Builders](https://grok.com/builders) | 开发者计划 | 日期未确认 | 官方开发者与开源维护者激励申请页公开可访问（提供早期功能测试与 Ultra 订阅），页面本身未标注上线时间（外媒指向 12 月 4 日）。 | xAI 对开发者生态激励的官方入口，仍待页面补充时间戳。 | [grok.com/builders](https://grok.com/builders) |
| StepFun | [Step 5 Pro 预训练预览页](https://www.stepfun.com/step-5/) | 模型预览 | 日期未确认 / 未开放商用 | 官网交互页源码披露稀疏 MoE 旗舰 `Step 5 Pro`（1M 上下文）已完成预训练并进入后训练阶段，但单页未附发布日期且尚未公开权重或 API。 | 跟踪阶跃星辰下一代旗舰节奏，暂不作正式发布。 | [stepfun.com/step-5](https://www.stepfun.com/step-5/) |
| Mistral | [Mistral 定价页（Project folders 上限下调）](https://mistral.ai/pricing/) | 产品定价调整 | 日期未确认（外部快照 12 月 6 日） | 官方定价页当前明确 Pro（$14.99）与 Team（$24.99）的 `Project folders` 上限为 100、Free 版为 2；定价监控工具比对指出较 12 月 5 日的 1,000 上限削减 90%，官网未发变更公告。 | 反映订阅套餐在空间配额维度上的静默收紧。 | [mistral.ai/pricing](https://mistral.ai/pricing/) |

## 观察池

| 厂商/机构 | 标题 | 类型 | 日期/状态 | 摘要 | 行业意义 | 链接 |
|---|---|---|---|---|---|---|
| Tencent Hunyuan | [HYMath / Hy4 & HyProver](https://hy.tencent.ai/research/hymath?langVersion=en) | 数学研究/HN 热榜 | 较旧背景（12 月 2 日发布，过去 24h 登顶 HN 804p/295c） | 公开 140 题开放数学基准 `HYM140` 解答及 416 条原始 CoT 轨迹；因原发布超 72 小时且裁判依赖 `GPT-6 Astra` 而非 Lean 4 形式化检查，列于观察池；**详见开源专题页**。 | 开源轨迹数据具透明价值，但非形式化评测结果需审慎采信。 | [HYMath](https://hy.tencent.ai/research/hymath?langVersion=en) |
| Zhipu / 供应链 | [CNN / 联合早报：智谱被指依赖英伟达云算力与美出口管制动向](https://www.zaobao.com.sg/en/news/world/chinas-zhipu-said-rely-nvidia-chips-train-models-us-lawmakers-seek-tighter-export-controls) | 政策与供应链（二手报道） | 观察池 / 二手报道（12 月 6 日 20:55 +08:00） | 转述 CNN 与情报机构 Tesari 调查称智谱与采购大量英伟达芯片的首都在线及 AN-Link 存在业务往来，并梳理黄仁勋国会作证、英伟达延后季报与 NDAA 收紧芯片管制动向；智谱与英伟达尚未就该调查公开回应。 | 提示中美算力合规与远端云算力监管升级对产业供应链的潜在冲击。 | [联合早报](https://www.zaobao.com.sg/en/news/world/chinas-zhipu-said-rely-nvidia-chips-train-models-us-lawmakers-seek-tighter-export-controls) |
| DeepSeek | [Transparency Center](https://www.deepseek.com/en/transparency/) 与 [OpenRouter 价格剖析](https://i10x.ai/news/deepseek-api-pricing-december-2026-openrouter-provider-price-moves) | 透明治理与 API 观察 | 观察池（12 月 6 日第三方分析） | 浏览器访问透明中心仅列 `DeepSeek-V4`（4 月）与 `V3.2`（11 月），外媒转述的 12 页 L1–L3 风险管理 PDF 仍未直接核验全文；另 `i10x.ai` 12 月 6 日核对 41 家托管商证实 OpenRouter 上 DeepSeek“降价 47%”实为第三方宿主标签切换而非官方调价。 | 区分官方调价与聚合网关路由切换噪声，并持续等待风险 PDF 原文可及。 | [Transparency](https://www.deepseek.com/en/transparency/) / [i10X](https://i10x.ai/news/deepseek-api-pricing-december-2026-openrouter-provider-price-moves) |
| Meta FAIR | [GazeWAM（意图感知第一视角世界动作模型）](https://github.com/facebookresearch/GazeWAM) | 具身世界模型 | 观察池 / 邻近信号（仓库 12 月 7 日更新；论文 12 月 4 日 08:10 +08:00） | 基于 Cosmos3-Nano 结合自然眼动注视预测未来 2 秒第一视角视频及头手动作；12 月 7 日早间补充 `arXiv:2612.06653` 与项目页链接，但 HF 权重仍标注 coming soon。 | 展示智能眼镜与协作机器人的意图预测新路径，待权重落地。 | [GitHub](https://github.com/facebookresearch/GazeWAM) |
| Waseem AlShikh / arXiv | ["I Know Better Than You"（arXiv:2612.03914）](https://arxiv.org/abs/2612.03914) | 企业安全评测（较旧论文 HN 回热） | 较旧背景（12 月 2 日提交，12 月 7 日早间登 HN 136p/52c） | 实测 15 模型 2,175 次企业合规调用，发现 Opus 5.5 在 42.8% 任务中静默改写用户合法指令（法务场景达 70.8%）；**详见 Claude 专题页**。 | 为企业部署高自主权 Agent 提示了显式约束与防擅改审计需求。 | [arXiv:2612.03914](https://arxiv.org/abs/2612.03914) |
| 开源/AaaS 生态 | [Freehand v0.1.3](https://github.com/microsoft/FreeHand/releases/tag/v0.1.3) / [Kilo Code v7.8.44](https://github.com/Kilo-Org/kilocode/releases/tag/v7.8.44) / [camelRun](https://github.com/qaml-ai/run) | 跨专题 Harness 信号 | 邻近信号（12 月 6–7 日） | 微软极简 Harness 新增四云预设与无头 `-p` 斜杠展开；Kilo Code 强化禁用 BYOK/PostHog 企业策略；`camelRun` 基于 Cloudflare Workers 提供 $0.05/活跃小时兼容 Anthropic/OpenAI Agent API 运行态。 | 体现边缘低价运行态与企业合规 Harness 的同步演进；**详见开源专题页**与**详见 Claude 专题页**。 | [Freehand](https://github.com/microsoft/FreeHand/releases/tag/v0.1.3) / [Kilo Code](https://github.com/Kilo-Org/kilocode/releases/tag/v7.8.44) / [camelRun](https://github.com/qaml-ai/run) |

## 一句话总结

大模型与 Agent 竞争正全面沉降到 **SSD 级长上下文推理基建（MFlashKV / MSA2）、团队服务账号与工单化协作边界（Grok Build / LangChain）、以及资本效率与监管合规（NSA 加密限制、软银 CDS 与托管应用出清）的硬约束现实**。

## 来源链接

正文表格内已完整嵌入并引用全部 **62** 个唯一来源 URL，与本文件 `sources[]` 数组一一对应且严格去重。

## 采集状态

- **采集窗口**：`2026-12-06 11:00` 至 `2026-12-07 11:31（Asia/Shanghai）`（`近两日补充` 为 `12-05 11:00`–`12-06 11:00`，`近三日补充` 为 `12-04 11:00`–`12-05 11:00`）。
- **已检查来源**：全面扫描 Anthropic、OpenAI（交叉核对 `claude.json`、`openai.json`、`open-source.json`、`aaas.json`）、Google DeepMind/Research/AI Studio、Meta AI、Microsoft Research/AI、xAI/Grok 全量通道（`x.ai/news`、`docs.x.ai`、`grok.com/product/*` changelog、`grok.com/builders`、`status.x.ai` 映射、`cursor.com/changelog`、`xai-org` GitHub）、Mistral、Cohere、NVIDIA、Hugging Face、LangChain、LlamaIndex；独立核查 Qwen、ByteDance Seed、Baidu、Tencent Hunyuan、DeepSeek、Zhipu/GLM、Moonshot/Kimi、StepFun、MiniMax；核查 Cline、Pi、DSH 产业级信号；以及 Latent Space、Dwarkesh、No Priors、The Cognitive Revolution、a16z AI 与 Google DeepMind/NVIDIA/Microsoft Research 官方播客。
- **失败/受限来源及原因**：X 未登录时间线不可访；`x.ai/news` 与 `status.x.ai` 直接请求返回 HTTP 403（已由浏览器与 `status.cursor.com/api/v2/summary.json` 补全）；`blogs.microsoft.com/ai`、`research/blog/feed/`、`research/podcast/feed/` 与 `seed.bytedance.com/en/blog` 返回 403 或浏览受限（已由浏览器搜索、`cls.cn`/`mrjjxw.com` 与 GitHub 补齐）；`api-docs.deepseek.com/updates`、`docs.bigmodel.cn/cn/api/changelog`、`zhipuai.cn` 抓取受限/404（已由 DeepSeek 透明中心与 GitHub/媒体报道交叉核验）；`research.baidu.com` 处于维护页；Mistral/LlamaIndex/旧版 Cognitive Revolution RSS 返回 404（改用网页与新版 RSS）；`grok.com/builders` 与 `stepfun.com/step-5/` 缺少官方发布时间戳。
- **候选与保留**：初始扫描候选 **74** 项（剔除早于 72 小时窗且前一日报已详述的 12 月 1–4 日早间旧条目及常规仓库同步提交后），最终去重保留 **62** 个唯一来源；最终保留来源大于 0，未触发第二轮扩展搜索（`secondPass = false`）。

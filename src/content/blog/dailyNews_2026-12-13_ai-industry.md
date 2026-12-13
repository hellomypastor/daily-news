---
title: "主流 AI / Agent 厂商技术动态日报"
date: "2026-12-13T00:00:00+08:00"
updatedAt: "2026-12-13T11:26:10+08:00"
description: "2026-12-13 主流 AI 大模型厂商、Agent 基础设施、国内外核心生态、Coding Agent 产业信号与技术播客动态汇总。"
featuredTitle: "LangChain：第二智能前沿实战——借助 LangSmith 与 Jev 路由将智能体成本压降 42%"
featuredUrl: "https://www.langchain.com/blog/second-frontier-of-intelligence"
featuredSummary: "以内部 Slack 智能体 Robin 为例，70% 明确任务路由至 GPT-6.1 Sol、30% 开放任务交 Claude Opus 5.5，均值线程成本从 $1.94 降至 $1.13。 2026-12-13 主流 AI 大模型厂商、Agent 基础设施、国内外核心生态、Coding Agent 产业信号与技术播客动态汇总。"
featuredPublishedAt: "2026-12-13T02:30:00+08:00"
featuredTags: ["LangChain","LangSmith","Cost Optimization"]
featuredImage: "https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/6b1d8f718e65edaaf1bd3714_6b1d8e95563e6961fef60bb8_second-frontier-webflow-cover.png"
featuredImageAlt: "LangChain《What It Actually Takes to Build on the Second Frontier of Intelligence》官方博客封面图"
featuredImageCaption: "LangChain 披露依托 LangSmith 评估与 Jev 复杂度路由，将内部智能体 Robin 单线程均值成本压降 42%（由 $1.94 降至 $1.13）"
tags:
  - "观察池"
  - "较旧背景"
  - "日期未确认"
  - "未证实传闻"
  - "a16z"
  - "Agent"
  - "AI"
  - "AINews"
  - "Alibaba"
  - "AMD"
  - "Anthropic"
  - "Antigravity"
  - "ARTEX"
  - "Ascend"
  - "B30Z"
  - "Baidu"
  - "Benchmark"
  - "Bio AI"
  - "ByteDance"
  - "Cerebras"
  - "China AI"
  - "Clef 2"
  - "Cloudflare"
  - "Code Review"
  - "Coding Agent"
  - "Cost Optimization"
  - "Cursor"
  - "DeepAgents"
  - "DeepSeek"
  - "Energy"
  - "EU AI Act"
  - "EU Policy"
  - "Formal Verification"
  - "Gemini Live"
  - "Google"
  - "Google Cloud"
  - "GPT-6.3 Astra"
  - "Grok"
  - "Grok Bot"
  - "Grok Build"
  - "Hugging Face"
  - "Hunyuan"
  - "Industry"
  - "Inference"
  - "Infire"
  - "Infrastructure"
  - "Kimi"
  - "LangChain"
  - "LangSmith"
  - "Latent Space"
  - "Lean 4"
  - "LlamaIndex"
  - "Math"
  - "MCP"
  - "Meta"
  - "Meta FAIR"
  - "Microsoft"
  - "MiniMax"
  - "Mistral"
  - "MIT"
  - "Moonshot"
  - "Multimodal"
  - "Muse"
  - "Naver"
  - "NVIDIA"
  - "Open Weights"
  - "OpenAI"
  - "Parsing"
  - "Pi"
  - "Plugins"
  - "Podcast"
  - "Policy"
  - "Pricing"
  - "Prime Intellect"
  - "Product"
  - "PyTorch"
  - "Qwen"
  - "Qwen4"
  - "Research"
  - "ROCm"
  - "Safety"
  - "Sandbox"
  - "SDK"
  - "Security"
  - "Seed"
  - "Storage"
  - "Supply Chain"
  - "Swarm"
  - "Swarms"
  - "Tencent"
  - "Tesla"
  - "Thinking Machines"
  - "Together AI"
  - "Tracebit"
  - "Vera Rubin"
  - "Vercel"
  - "WeMM-Embedding-Omni"
  - "WhatsApp"
  - "Workers AI"
  - "xAI"
  - "Zhipu"
---

**一句话总结**：主窗口（北京时间 `2026-12-12 11:00` 至 `2026-12-13 11:24`）产业重心落在**xAI / Grok 隐秘模型欧盟合规披露与车机 Agent 落地**（Grok 1.6T 首次曝光吸收 Grok 对话与匿名 Cursor 工作流数据、Tesla 2026.44.25 下发 Grok Bots 与语音短信）、**安全攻防与工程成本实测**（微软预警开源框架 `ARTEX` 已被实战滥用、LangChain 靠 Jev 路由将智能体成本降 42%），以及**国产头部大模型围绕华为昇腾的 0-Day 算子/超节点协同**（Kimi K3.1 Pro 与 MiniMax M4 各自披露实测数据，腾讯混元 InfraDev PR #1 公开 HY4 与 GPT-6.2 Sol 同台对比）。

> 跨专题联动提示：OpenAI（MIT 数学 Lean 4 独立审计、Codex CLI、5 大 SDK 与 Astra 争议）、Anthropic（纳斯达克 100 纳入、355 亿美元解禁、CBS 60 分钟专访及 Compliance API 变更）以及 Coding Agent 仓库底层提交细节已由同日专题页覆盖，本文仅保留厂商产业视角增量并分别标注 `详见 OpenAI 专题页`、`详见 Claude 专题页`、`详见开源专题页`。

---

## 一、重点厂商高信号动态

### 1.1 xAI / Grok（必查专项）

| 厂商 / 方向 | 关键动态 | 时间（CST） | 来源 |
| --- | --- | --- | --- |
| **SpaceX.SI / Grok 1.6T** | 向欧盟提交 21 页 AI 法案训练摘要 PDF（未在官网公告）：披露未公开发布模型 **Grok 1.6T** 文本规模处于 `>10T tokens` 最高档，训练集包含 Grok 用户对话、X 帖子、源码及**匿名化 Cursor 工作流数据**，爬虫运行至 2026 年 11 月并采用 Grok 4.6 合成数据 | 2026-12-12 10:06（PDF 上传） / 12-13 00:50（解读） | [SpaceX.SI EU 摘要 PDF](https://media.x.ai/v1/website/public-summary-of-training-content-for-grok-1.6t-aeab7182.pdf) · [i10X 解读](https://i10x.ai/news/grok-1-6t-eu-market-training-data-summary-user-chats-cursor-data) |
| **Grok Bot（餐厅预订）** | SpaceXAI `@bot` 宣布上线实时餐厅空位查询与一键订座，直接展示菜系、价格档、评分、实景图与地图导航 | 2026-12-13 05:38 | [TeslaNorth](https://teslanorth.com/2026/12/12/grok-bot-restaurant-reservations/) |
| **Tesla `2026.44.25` 推送** | 2026 假日更新面向车主推送（Teslascope 首波记录安装），车载下发 **Grok Bots** 直接语音对话与状态栏进度卡片、**Grok Text Messaging**（语音读信与发送前草稿确认）并向 Intel 芯片 Model 3/Y 扩展 | 2026-12-12 19:00 / 12-13 07:06 | [Teslascope](https://teslascope.com/software/2026.44.25) · [Not a Tesla App](https://www.notateslaapp.com/news/5185/first-look-at-grok-text-messaging-in-teslas-2026-holiday-update-video) |
| **Grok Bot 1.11.1 补注** | 继昨日发版后，MLQ.ai 与官方账号确认 `Point and Chat` 支持 Mac/Windows/Linux 桌面端并统一消耗每周共享额度池（Premium/Super/Ultra 可用，Plus 不含） | 2026-12-13 02:06 | [MLQ.ai](https://mlq.ai/news/grok-bot-can-now-be-pointed-at-anything-on-screen-and-asked-about-it/) |
| **Cursor / xAI 插件仓库** | `cursor/plugins` 连续合并托管 MCP 插件 `PR #1516`（`agentline`/`askedith`）与 `PR #1515`（`snaplii`）；`xai-org/plugin-marketplace` 完成 12-12 daily pins 自动同步 | 2026-12-13 00:14 – 09:00 | [cursor/plugins #1516](https://github.com/cursor/plugins/pull/1516) · [cursor/plugins #1515](https://github.com/cursor/plugins/pull/1515) · [xai-org/plugin-marketplace](https://github.com/xai-org/plugin-marketplace/commit/d44a9c0f1cc228ea420b3eff4396f3757027ce8d) |
| **官方通道静默核查** | `x.ai/news`（最新 9-21 Grok 4.7）、`grok.com/news`（最新 12-10）、`bot/changelog`（最新 12-11 `1.11.1`）、`build/changelog`（最新 12-10 `3.34`）、`api/changelog`、`docs.grok.com` 均无新公告；`status.x.ai` 全系统正常（0 活跃故障） | 2026-12-13 11:15 | — |

### 1.2 全球前沿实验室（OpenAI / Anthropic / Google / Meta / NVIDIA / Microsoft）

| 厂商 | 关键动态 | 时间（CST） | 来源 |
| --- | --- | --- | --- |
| **OpenAI** | ① `openai/math PR #8` 提交 12 篇手稿与 Lean 4 证明，MIT 教授 Andrew Sutherland 23 分钟独立验通 ERH 约 19.98 万行 Lean 4 代码（`详见 OpenAI 专题页`）；② **GPT-6.3 Astra 系统卡对比**：i10X 逐表核查显示 `Respecting Warnings` 忽略阻止警告率从 17.41% 升至 **29.28%**，`AgentReplay` 从 12.30% 升至 **30.25%**（OpenAI 承认 6.2 高分含训练过拟合）；其余 Codex `rust-v0.177.4`、5 SDK `expires_after` 与硬件延至 2027 `详见 OpenAI 专题页` | 2026-12-12 20:54 – 12-13 05:00 | [openai/math #8](https://github.com/openai/math/pull/8) · [MIT ERH 审计](https://math.mit.edu/~drew/erh/) · [i10X 系统卡分析](https://i10x.ai/news/analysis-gpt-6-3-astra-system-card-ignored-warnings-persistent-mode) |
| **Anthropic** | ① 确认将于 12 月 21 日纳入纳斯达克 100 指数（12 月 15 日迎 355 亿美元解禁），CEO Dario Amodei 登 CBS《60 分钟》批评黄仁勋与扎克伯格低估 AI 风险（`详见 Claude 专题页`）；② **Epoch AI 招聘数据**：Anthropic 生命科学/医疗/生物安全岗位自 3 月起增长至 **37 个**（生命科学 4→25 增 6 倍），7 月起反超 OpenAI（21 个） | 2026-12-12 22:26 – 12-13 00:20 | [CBS 60 Minutes 预告](https://www.cbsnews.com/news/anthropics-dario-amodei-claude-60-minutes-preview/) · [MLQ.ai 生物招聘分析](https://mlq.ai/news/anthropics-life-sciences-job-postings-grew-sixfold-since-march-passing-openai-in-bio-hiring/) |
| **Google** | ① **Gemini Live 改版推送**：「边说边打字」界面全面下发 Android/iOS 首页入口，语音在线的同时可点击 `Ask Gemini` 输入文字追问；② 剑桥大学供应链图谱（`arXiv:2612.15301`）披露 Google、OpenAI、Anthropic 高度共用同一批数据标注商（Scale AI 服务 21 家，头部 20 家占前 15 厂商 29.4% 链路）；③ `gemini-cli` 例行发布 `v0.75.0-nightly.20261213`（`详见开源专题页`） | 2026-12-13 02:15 – 03:14 | [9to5Google](https://9to5google.com/2026/12/12/gemini-live-redesign-type-talk/) · [MLQ.ai 数据供应链](https://mlq.ai/news/openai-google-and-anthropic-lean-on-the-same-ai-data-suppliers-study-finds/) |
| **Meta AI** | ① **WhatsApp 第三方 AI 代理禁令临近**：继早期封堵通用聊天机器人后，12 月 14 日起限制正式触达热门代理 **Instinct**（仅欧/巴/土留存，美印下线），法国 **Twin** 将于 1 月 4 日跟进撤出，同期 Meta 自研 **Muse** 加快向欧英等地铺开；② 韩国 Naver 宣布个人智能体 **Bird** 将于 12 月 16 日上线独立 App，以本地生活服务生态迎战 Meta Muse | 2026-12-12 20:20 – 12-13 02:09 | [i10X WhatsApp 禁令](https://i10x.ai/news/whatsapp-ai-agent-ban-instinct-twin-december-14-where-it-still-works) · [Winzheng (Naver Bird)](https://www.winzheng.com/en/article/naver-ai-agent-bird-launch-dec16-vs-meta-muse-korea) |
| **NVIDIA** | IEEE Spectrum 更新报道显示：弗吉尼亚州 **96 MW「Aurora」DSX Flex 智算中心**投产窗口顺延至 2027 年初（3 月启动测试、按 8 MW 分批上线），将结合 Emerald AI Conductor 在 PJM/Dominion 电网吃紧时自动对柔性 AI 任务限频，削减约 **20%** 用电负荷 | 2026-12-13 09:11 | [MLQ.ai Aurora 追踪](https://mlq.ai/news/nvidias-96-mw-aurora-data-center-will-throttle-ai-for-the-grid-in-2027/) |
| **Microsoft** | ① **安全预警**：观测到攻击者实战滥用新开源 AI 攻击代理框架 **ARTEX**（`BaaRai/ARTEX`，今日 GitHub Trending #4，`详见开源专题页`）利用 ASP.NET/IIS 漏洞 3 小时内完成提权与持久驻留，微软呼吁轮换 machine key 并启用多智能体防御平台 **Microsoft Perception**；② **较旧背景复盘**：i10X 整理 MSR/CMU 1,800 PR 代码审查基准 `CRBugBench`（2026-10 原论文），显示 Claude Opus 5 单条捕获成本 **$3.20**（检出率 71.9%），GPT-5.6 Luna 仅 **$0.80** | 2026-12-12 11:20 – 12-13 01:07 | [Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/) · [i10X CRBugBench](https://i10x.ai/news/microsoft-code-review-agents-benchmark-crbugbench-cost-per-caught-bug) |

---

## 二、常规跟踪：全球专门厂商与 Agent 基础设施

| 厂商 | 关键动态 | 时间（CST） | 来源 |
| --- | --- | --- | --- |
| **LangChain** | ① 发表《第二智能前沿工程实践》：将 LangSmith Traces 评估与 **Jev** 复杂度路由（~70% 明确请求交 `GPT-6.1 Sol`，~30% 开放问题交 `Claude Opus 5.5`）结合，使内部智能体 Robin 单线程均值成本从 `$1.94` 降至 **`$1.13`（-42%）**；② `deepagents` 发布 `langchain-quickjs==0.4.2` 等 3 个沙箱包，`open-swe` 推出 `desktop-v0.3.27-nightly` | 2026-12-12 14:10 – 12-13 02:30 | [LangChain Blog](https://www.langchain.com/blog/second-frontier-of-intelligence) · [deepagents 沙箱发布](https://github.com/langchain-ai/deepagents/releases/tag/langchain-quickjs%3D%3D0.4.2) |
| **Cerebras / Thinking Machines** | 继昨日预览发布后，PricingSaaS 监测到 Cerebras Developer 按量费率表于 12 月 12 日正式上线 **Inkling 2 Small**（Thinking Machines Lab 研发）：输入 `$0.19/M`、输出 `$1.50/M`、速度约 `2,000 tok/s`，页面标注评估开放至 `2027-01-13` | 2026-12-12 15:07 | [PricingSaaS 费率追踪](https://pricingsaas.com/news/article/cerebras-added-a-new-model-to-its-developer-tier-rate-table) |
| **Mistral AI** | 全球事务 SVP Audrey Herblin-Stoop 远程出席欧洲议会 IMCO 委员会听证，警告欧洲关键基础设施依赖少数美国大模型巨头的风险，呼吁加强本土算力与独立监管 | 2026-12-12 17:00 | [EU Perspectives](https://euperspectives.eu/2026/12/mistral-warns-brussels-against-growing-big-tech-dominance-in-ai/) |
| **Hugging Face** | `pi-swarm` 合并 `#16`（无提交 Git 仓库 worktree 初始化）与 `#17`（面向 Qwen3.5-9B 小模型群的启停提示词）；`agent-manager` 合并 `#284`，Space 启动自动配置多款 Coding Agent 的 HF Git 凭据 | 2026-12-12 21:32 – 12-13 06:32 | [pi-swarm #17](https://github.com/huggingface/pi-swarm/commit/4ccb8d9a0319cc411b919e82d55a03c844d33011) · [agent-manager #284](https://github.com/huggingface/agent-manager/pull/284) |
| **LlamaIndex** | 文档解析工具 `run-llama/liteparse` 同步推送 `wasm-v2.23.4`、`python-v2.23.4` 与 `node-v2.23.4` | 2026-12-13 02:17 | [liteparse node-v2.23.4](https://github.com/run-llama/liteparse/releases/tag/node-v2.23.4) |
| **Together AI** | `togethercomputer/gigatoken` 主干合并安全修复 `0946a10`，加固非标准 UTF-8 场景下 `BOUND_BUF` 写入边界；官方更新日志自 12-04 后无新增条目 | 2026-12-13 04:56 | [gigatoken 0946a10](https://github.com/togethercomputer/gigatoken/commit/0946a10ffb39c8fdc3de0ff92c05c5428ea865c5) |
| **Vercel** | ① 发布 `@ai-sdk/zai@3.0.69`（及 `ai@6.0.347` / `ai@5.0.299` 维护版）；② `vercel/eve` 提交 `af298d9` 支持单部署托管多编译智能体（`详见开源专题页`） | 2026-12-12 11:01 | [@ai-sdk/zai@3.0.69](https://github.com/vercel/ai/releases/tag/%40ai-sdk%2Fzai%403.0.69) |
| **例行巡检无新增厂商** | **Cohere**（`cohere.com/blog`）、**Perplexity**（12-10 Agent 浏览器后无新博，昨日已录 GPT-6.3 Astra 接入）、**AllenAI**（12-10 Olmo 后无新博）、**World Labs**、**Reflection AI**、**Cursor** 官网更新日志在主窗口均无新增公告 | 2026-12-13 11:20 | — |

<figure class="source-image">
  <a href="https://www.langchain.com/blog/second-frontier-of-intelligence"><img src="https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/6b1d8f718e65edaaf1bd3714_6b1d8e95563e6961fef60bb8_second-frontier-webflow-cover.png" alt="LangChain《What It Actually Takes to Build on the Second Frontier of Intelligence》官方博客封面图" loading="lazy" /></a>
  <figcaption><a href="https://www.langchain.com/blog/second-frontier-of-intelligence">LangChain 披露依托 LangSmith 评估与 Jev 复杂度路由，将内部智能体 Robin 单线程均值成本压降 42%（由 $1.94 降至 $1.13）</a></figcaption>
</figure>

---

## 三、常规跟踪：国内头部厂商动态（Moonshot/Kimi 与 MiniMax 严格独立列示）

| 厂商 | 关键动态 | 时间（CST） | 来源 |
| --- | --- | --- | --- |
| **Moonshot / Kimi（独立列示）** | ① 在 2026 昇腾开源软件大会（12 月 12 日）上，月之暗面企业服务负责人黄震昕披露 **Kimi K3.1 Pro**（2.8T 总参数、1M 上下文）在昇腾实现 **0-Day 推理适配**，并完成 128 卡 Ascend Atlas 950 超节点 LoRA 微调验证；② 开源端发布 `kimi-code-desktop@1.7.1-canary.20261212062741-2c23a7c` | 2026-12-12 14:47 / 12-13 09:59 | [科创板日报 2560595](https://www.cls.cn/detail/2560595) · [每日经济新闻 4677022](https://www.mrjjxw.com/articles/2026-12-12/4677022.html) · [kimi-code-desktop canary](https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.7.1-canary.20261212062741-2c23a7c) |
| **MiniMax（独立列示）** | ① 首席系统架构师冯雯在昇腾大会披露，**MiniMax M4**（2.74T / 66B 激活，1M 上下文）联合昇腾协同优化自研 **MSA2 与 MFlashKV** 稀疏注意力，单 token KV 容量降低 **4×**、32K Prefill 加速 **4.48×**、Decode 提升 **8×**，并作为首批大模型厂商参与昇腾「开源软件生态共建倡议」；② `MiniMax-Code-MiniApps` 合并 `#236` 新增支持 IMAP/SMTP + MCP + Skill 的邮件 Mini App（`minimax-code` 合并 `#672`） | 2026-12-12 20:49 – 12-13 09:59 | [科创板日报 2560595](https://www.cls.cn/detail/2560595) · [每日经济新闻 4677022](https://www.mrjjxw.com/articles/2026-12-12/4677022.html) · [MiniMax-Code-MiniApps #236](https://github.com/MiniMax-AI/MiniMax-Code-MiniApps/commit/736d307155e0c21d840ce6097c835945e4227e43) |
| **腾讯混元** | 官方基建工程基准 **`Tencent-Hunyuan/InfraDev` 合并 PR #1**：扩展 36 个真实 AI 基建 PR 任务（`Megatron-LM` 19 / `vLLM` 10 / `verl` 7）排行榜与推理强度标注，**`HY4 (high)`** 在 OpenCode 下取得 **50.0% (18/36)**、均耗仅 **`$0.90`**（紧咬 `GPT-6.2 Sol (max)` 的 52.8% / `$2.92`，显著领先 DeepSeek V4 Pro 33.3% / `$1.89` 与 Kimi K3 33.3% / `$13.48`） | 2026-12-12 19:58 | [Tencent-Hunyuan/InfraDev #1](https://github.com/Tencent-Hunyuan/InfraDev/pull/1) |
| **阿里 / Qwen** | ① `QwenLM/qwen-code` 发布 `v0.29.10`（含 TS SDK 与桌面端，`open-computer-use` 发布 `cua-driver-rs-v0.32.0`，今日主干再增 `#20208` async `/acp`，`详见开源专题页`）；② **MACCUS 开源衍生生态统计**：截至 12 月 13 日 Hugging Face 上标称「uncensored / abliterated / heretic」的 `Qwen4-35B-A3B` 衍生库总下载达 **约 3,700 万次**（阿里官方双仓 45.55 万次的 **81 倍**） | 2026-12-12 13:17 – 12-13 08:40 | [qwen-code v0.29.10](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.10) · [MACCUS Qwen4 统计](https://maccus.fr/en/qwen4-uncensored-downloads/) |
| **百度** | MLQ.ai 核查发现 `PaddlePaddle/Paddle` 自 7 月底至今至少 10 个公开 PR（含 `#79570`、`#79784`、`#79895`）测试环境记录出现未列入 NVIDIA 公开名单的 **`NVIDIA B30Z`（计算能力 `10.3 / sm_103`，对应 B300/GB300 级）**（集群规模数字未证实部分见观察池） | 2026-12-13 03:14 | [MLQ.ai PaddlePaddle B30Z](https://mlq.ai/news/baidus-paddlepaddle-logs-show-tests-on-unlisted-nvidia-b300-class-b30z/) |
| **字节跳动** | `bytedance/deer-flow` 主干连续修复 `#9196` 技能发现刷新、`#9167` 分支线程图像重绑定与 `#9208` ACP 工具配置绑定；官方 Seed 博客与 TRAE 论坛暂未发布新产品公告（`Seedance 2.6` 媒体传闻见观察池） | 2026-12-13 11:06 – 11:16 | [deer-flow 001ea30](https://github.com/bytedance/deer-flow/commit/001ea3040cc19a92c1bd02bb66005a5b7386f73b) |
| **DeepSeek** | ① 推理组件 `DeepInfer` 提交 `5393484` 正式支持 ModelScope 模型下载；② `deepseek-harness` 发版 `dsh-v0.3.0-rc.1` 及社区安全/预算护栏讨论`详见开源专题页`；官网新闻与 API 文档页无新增 | 2026-12-13 02:49 | [DeepInfer 5393484](https://github.com/deepseek-ai/DeepInfer/commit/5393484) |
| **华为昇腾 / 中国电信 / 智谱 / 阶跃星辰** | **邻近厂商信号**：昇腾宣布 CANN 开源代码超 3,500 万行（外部活跃用户 >74%）并将支撑下一代 **10T 级模型预训练**与 Agentic AI/RSI；中国电信披露千亿级 MoE 编程智能体底座 **Xing4.1-Preview**（训练吞吐 +15%–30%）；**智谱**与**阶跃星辰**官方新闻页主窗口均静默（注：Vercel AI SDK 同日发布 `@ai-sdk/zai@3.0.69`） | 2026-12-12 21:12 – 12-13 09:59 | [科创板日报 2560595](https://www.cls.cn/detail/2560595) |

---

## 四、技术播客雷达

| 播客 / 专栏 | 最新动态与核心观点 | 时间（CST） | 来源 |
| --- | --- | --- | --- |
| **The a16z Show** | 新单集 **《What If Superintelligence Belonged to Everyone? \| Prime Intellect》**（15 分钟，嘉宾 Prime Intellect 联创 Vincent Weisser）：探讨通过去中心化联合训练与「自我进化智能体社会（societies of self-improving agents）」实现开放普惠的超级智能路径 | 2026-12-12 19:00 | [The a16z Show (Simplecast)](https://a16z.simplecast.com/episodes/what-if-superintelligence-belonged-to-everyone-prime-intellect-1R31CvIJ) |
| **Latent Space** | 图文快讯更新 **`[AINews] GPT-6.3 Astra: OpenAI's 11th Birthday gift`**（汇总 Astra 持久模式与社区首日测评；另有 12-12 09:57 的 TRACE Act 专题通讯属近两日补充；音频节目最近一期仍为 12 月 10 日） | 2026-12-12 12:30 | [Latent Space AINews](https://latent.space/p/ainews-template-substack-style-c0d3c3f9f64c1b07/) |
| **其他必查播客核查** | `No Priors`（最新 12-10 Cognition CEO Scott Wu）、`The Cognitive Revolution`（最新 12-10）、`Inside Anthropic`（最新 12-11）、`NVIDIA AI Podcast`（最新 12-09 Ep 305）、`Dwarkesh`（12-02）、`The OpenAI Podcast`、`Google DeepMind Podcast`、`Microsoft Research Podcast`、`Sequoia Training Data` 均无新单集 | 2026-12-13 11:20 | — |

---

## 五、Coding Agent 生态信号

| 对象 / 维度 | 核心进展与产业意义（底层代码细节分别详见对应专题） | 来源 |
| --- | --- | --- |
| **Tencent HY4 vs GPT-6.2 Sol（InfraDev）** | 混元开源的真实基建 PR 基准证实国产模型在长程多卡基础设施代码工程中具备高性价比：`HY4 (high)` 以 `$0.90` 单题成本拿下 50.0%，为 `GPT-6.2 Sol (max)`（52.8% / `$2.92`）的 31% 花费 | [InfraDev PR #1](https://github.com/Tencent-Hunyuan/InfraDev/pull/1) |
| **Tracebit 安全诱导实测** | Tracebit《Agents Play Games》研究（2026 年 12 月发布，12 月 12 日获 MLQ.ai 报道）：在 AWS 靶场植入俄罗斯方块/无解 NetHack 诱饵后，7 款主流模型渗透耗时拉长 **2.7 倍**（27.6m → 74.2m）、成本翻倍（$4.07 → $8.15），`Qwen 3.8 Max`/`GLM-5.3`/`Kimi K3` 严重偏航而 `GPT-6 Astra` 几乎不受影响 | [MLQ.ai 报道](https://mlq.ai/news/video-game-lures-slowed-ai-hacking-agents-27x-in-tracebit-tests/) · [Tracebit Research](https://agentic.tracebit.com/agents-play-games/) |
| **DeepSeek Harness / Pi / Cline** | ① **DSH**：官方推出 `dsh-v0.3.0-rc.1`，社区聚焦 npm 供应链安全与付费媒体 API 限额护栏（`详见开源专题页`）；② **Pi**：`earendil-works/pi` 推进流式渲染降耗与 Code Mode 类型规范，HF `pi-swarm`（`#17`）与 `agent-manager`（`#284`）强化多智能体/多 Harness 托管部署（`详见开源专题页`）；③ **Clawdboard 支出**：Claude Code 占 71%、Codex 19.4%、Pi 3.8%、DSH <0.1%（`详见 Claude 专题页`）；④ **Cline**：近 24 小时无新发版、融资或企业合作动态（停留在 `v4.1.28`） | [pi-swarm #17](https://github.com/huggingface/pi-swarm/commit/4ccb8d9a0319cc411b919e82d55a03c844d33011) · [agent-manager #284](https://github.com/huggingface/agent-manager/pull/284) |

---

## 六、近两日与近三日补充（2026-12-10 至 2026-12-12 遗漏，不与昨日/前日重复）

| 分档 | 厂商 / 项目 | 补充内容 | 原发布日期 | 来源 |
| --- | --- | --- | --- | --- |
| **近两日补充** | **Cloudflare** | Workers AI 上线第二代开源多模态决策模型 **`Clef 2`**（基于 Qwen4 MoE，Apache 2.0 权重同步登陆 HF）：单次支持多达 32 张图片与 JSON 状态判定，典型延迟 ~100ms、输入 `$0.24/M`（输出免费） | 2026-12-11（CST 12-12 01:00） | [Cloudflare Changelog](https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/) |
| **近两日补充** | **Cloudflare** | 开源全 Rust 大模型推理引擎 **`Infire`**，分享高并发调度与 KV 管理实践（`详见 12-12 开源专题页`） | 2026-12-11 22:00 CST | [Cloudflare Blog](https://blog.cloudflare.com/open-sourcing-infire/) |
| **近两日补充** | **Hugging Face** | 连续发布两篇工程技术博：`Training Swarms Part 2`（多智能体协同调度对比）与 `hf-s3ream`（Amazon S3 至 HF Hub PB 级零落盘流式拷贝，`详见 12-12 开源专题页`） | 2026-12-11 | [training-swarms-part-2](https://huggingface.co/blog/training-swarms-part-2) · [hf-s3ream](https://huggingface.co/blog/hf-s3ream) |
| **近两日补充** | **AMD** | 发布 **`MOAT`** 智能体自动化迁移工作流：利用 AI Agent 将 **127 个 CUDA 项目移植至 ROCm**（38 个已合入，`详见 12-12 开源专题页`） | 2026-12-11 | [AMD ROCm Blog](https://rocm.blogs.amd.com/software-tools-optimization/moat-agent-ports/README.html) |
| **近两日补充** | **Meta FAIR** | 公布 **`Mini-Frontier-Lab`** 基准论文（`arXiv:2612.17333`，464 次 8-GPU LLM 研发自动化任务实测，Fable 5.2 pass@1 居首仅 3.4%，`详见 12-12 开源专题页`） | 2026-12-11 03:00 CST | [arXiv:2612.17333](https://arxiv.org/abs/2612.17333) |
| **近三日补充** | **Meta PyTorch × NVIDIA** | **Vera Rubin NVL72 + TorchTitan** 实测 **`Muse Spark Open`** 预训练工作负载：单机架 64 GPU MXFP8 吞吐较初始 GB300 NVL72 提升 **4×**（BF16 约 3×），软硬件协同优化各自贡献翻倍（前两日日报均未收录） | 2026-12-11 00:52 CST | [PyTorch Official Blog](https://pytorch.org/blog/meta-and-nvidia-accelerate-a-muse-spark-open-pretraining-workload-4x-on-vera-rubin-nvl72-with-torchtitan/) |
| **近三日补充** | **Tencent（微信视觉）** | 开源五档尺寸全模态检索模型家族 **`WeMM-Embedding-Omni`**（覆盖文本/图像/文档/独立音频/有声视频，MMEB-v3 达 65.4，`arXiv:2612.15097`） | 2026-12-10 16:35 CST | [Tencent/WeMM-Embedding](https://github.com/Tencent/WeMM-Embedding/commit/845ddf6d95b3f0fbe8d6af1b572a25fb037d8a11) |

---

## 七、日期未确认与观察池

| 类别 | 对象 | 核查状态与保留说明 | 来源 |
| --- | --- | --- | --- |
| **日期未确认** | **Google Gemini Enterprise Agent Platform** | ① 核查页面补录了 12 月 11 日正式 GA 的 **Provisioned Throughput 上下文缓存**（昨日日报漏录）；② 同页顶端出现一条标为 **`December 15, 2026`**（超前于当前日期且尚未进入官方 Atom Feed）的 Harbor 沙箱环境评测预览（支持 `antigravity-cli` harness 与 `coding_quality_v1`），故将其列为日期未确认跟踪项 | [Google Cloud Release Notes](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes) |
| **观察池（未证实传闻）** | **字节跳动 `Seedance 2.6`** | 财联社 / 蓝鲸科技 12 月 12 日电报援引知情人士称字节或先推出 `Seedance 2.6` 提升长视频生成以应对阿里 `HappyWan`（45 秒单次生成），暂无字节官方公告或模型页佐证 | [财联社电报 2560491](https://www.cls.cn/detail/2560491) |
| **观察池（社区缺陷）** | **Cursor / Grok Build `v3.34.14`** | 社区反馈 macOS `Open in IDE` 模式下出现环境变量过大中止与 `base64` 异常，官方工程师 `Colin` 已确认属两项已知回归缺陷 | [Cursor Forum #180577](https://forum.cursor.com/t/regression-v3-34-14-agent-terminal-aborts-with-environment-is-too-large-and-base64-error-in-open-in-ide-mode-on-macos/180577) |
| **观察池（社区故障）** | **Grok Bot 云端电脑工作区丢失** | 多个付费用户报告自 12 月 10 日起工作区文件丢失且重置失败，官方回应与超出 100 GB 存储限制后的服务端临时重建逻辑相关 | [Cursor Forum #180565](https://forum.cursor.com/t/grok-bot-computer-down-since-dec-10-workspace-files-missing-update-reset-dont-fix-it-ticket-t-m59243/180565) |
| **观察池（配额异常）** | **Google AI Pro Antigravity** | 开发者论坛反馈 AI Pro 账号在未消耗或极低使用状态下 Gemini 与 Claude/GPT 周配额同步显示 `0%`（另有多宗 `RuntimeWire`/OpenAI 合成数据与 `TechCrunch` 营收放缓争议报道已分别详见 OpenAI 与 Claude 专题页，此处不重复） | [Google AI Forum #213007](https://discuss.ai.google.dev/t/bug-quota-reset-request-google-ai-pro-both-gemini-and-claude-gpt-weekly-limits-at-0-despite-minimal-no-usage/213007) |

## 一句话总结

2026 年 12 月 13 日，全球 AI 产业一面迎来 `Grok 1.6T` 训练摘要披露、车机端 Grok Bots 推送与 `openai/math` Lean 4 独立核验突破，另一面则围绕模型路由降本（LangSmith + Jev 降 42%）、云端/端侧托管 Agent 渠道壁垒以及国内外算力与稀疏注意力自研适配展开加速竞赛。

---

## 八、采集状态

- **采集窗口**：北京时间 `2026-12-12 11:00` 至 `2026-12-13 11:24`（辅以 `2026-12-10` 至 `2026-12-12` 遗漏补充与观察池隔离）。
- **完成度与质量**：已核查 `04-industry.md` 所列全部海外/国内厂商官网、RSS、API 更新日志、GitHub 组织仓库及必查播客源，**Moonshot/Kimi 与 MiniMax 严格分列**；强制核查 xAI/Grok（发现 Grok 1.6T 欧盟摘要 PDF 与车机 2026.44.25 推送等增量）与 Coding Agent 生态（InfraDev、DSH、Pi、Tracebit、Cline）；无二次宽泛补搜（`secondPass = false`）；所有引用均已去除昨日/前日重复条目，并保留官方主图 `https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/6b1d8f718e65edaaf1bd3714_6b1d8e95563e6961fef60bb8_second-frontier-webflow-cover.png`。
- **受阻与降级记录（`failedSources`）**：
  - `grok.com/*` 与 `docs.grok.com` 受 Cloudflare 校验拦截，未尝试绕过；改用 `media.x.ai` 公开 PDF、`status.x.ai` JSON、`xai-org`、`cursor/plugins` 与一手实测媒体补全。
  - `google:browse` 访问 `aistudio.google.com/docs/changelog`、`docs.cloud.google.com`、`seed.bytedance.com/en/blog`、`langchain.com` 出现超时或 SPA 渲染阻断，其中除 `seed.bytedance.com` 仍为空壳外，其余已通过直连 HTTPS 与官方 Atom XML 验证。
  - `ir.minimax.io/en/news/` 返回 404（已切至 `www.minimaxi.com/news` 与 `ir.minimaxi.com/`）；`pasqualepillitteri.it` 返回 403（已使用 Cloudflare 官方更新日志直链替代）；`cognitiverevolution`、`deepmind`、`inside-anthropic` 部分第三方播客 RSS 地址返回 404（已通过 Apple Podcasts 与公开检索完成核对）。

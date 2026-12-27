---
title: "主流 AI / Agent 厂商技术动态日报"
date: "2026-12-27T00:00:00+08:00"
updatedAt: "2026-12-27T14:06:01+08:00"
description: "主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredTitle: "google-deepmind/gbench v0.8.0"
featuredUrl: "https://github.com/google-deepmind/gbench/releases/tag/v0.8.0"
featuredSummary: "Google DeepMind 开放权重评测框架发布 v0.8.0：新增 bbeh、facts_grounding v2、perception_test、truthfulqa_mc、精确 McNemar 对比与 MLflow 导出。 主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredPublishedAt: "2026-12-27 00:29 +08:00"
featuredTags: ["Google DeepMind","Evaluation","Release"]
featuredImage: "https://opengraph.githubassets.com/c0226aaa1ef50498e4696596f4e673d11dfb1243c87056223235b31962ba8405/google-deepmind/gbench/releases/tag/v0.8.0"
featuredImageAlt: "google-deepmind/gbench v0.8.0 GitHub Release 社交预览图"
featuredImageCaption: "图片来源：GitHub Release（google-deepmind/gbench v0.8.0，2026-12-27）"
tags:
  - "参考设计"
  - "存算分离"
  - "多 Agent"
  - "工程观点"
  - "工程实践"
  - "观察池"
  - "较旧背景"
  - "可观测性"
  - "邻近信号"
  - "日期未确认"
  - "未证实传闻"
  - "Agent"
  - "Agent Engineering"
  - "Agent Memory"
  - "Agent Sandbox"
  - "AI"
  - "Alibaba"
  - "Analysis"
  - "Ant Group"
  - "Anthropic"
  - "Banking"
  - "ByteDance"
  - "Canary"
  - "China"
  - "Claude Code"
  - "Codex"
  - "Coding Agent"
  - "Cohere"
  - "Data"
  - "DeepSeek"
  - "Desktop"
  - "Ecosystem"
  - "Evaluation"
  - "Goodfire"
  - "Google"
  - "Google DeepMind"
  - "Grok"
  - "Harness"
  - "Hunyuan"
  - "InclusionAI"
  - "Industry"
  - "Inference"
  - "Interpretability"
  - "Kimi"
  - "LangChain"
  - "Launch YC"
  - "License"
  - "MCP"
  - "Medical"
  - "Meta"
  - "Meta AI"
  - "Mistral"
  - "Model"
  - "Moonshot"
  - "Open Source"
  - "OpenAI"
  - "Organization"
  - "Paper"
  - "Pi"
  - "Podcast"
  - "Policy"
  - "Privacy"
  - "Qwen"
  - "Regulation"
  - "Release"
  - "Research"
  - "RL"
  - "Safety"
  - "Science"
  - "Security"
  - "Seed"
  - "Sentiment"
  - "Skills"
  - "StartLux"
  - "Supply Chain"
  - "Tencent"
  - "Tesla"
  - "Voice Agent"
  - "X"
  - "xAI"
  - "YC Blog"
---

## 今日概览

主窗口：`2026-12-26 11:00` – `2026-12-27 11:00 +08:00`（UTC `2026-12-26T03:00:00Z` – `2026-12-27T03:00:00Z`）。海外圣诞周末发布整体放缓，但开源工作台、中国 Token 调用数据、生态授权协议博弈、科学模型与安全事件仍密集落地。

> **独立渠道必查摘要**：**xAI / SpaceXSI / Grok** 官方新闻、模型、API changelog 及 `xai-org` GitHub 在本窗口及近三日均 **无新增** 官方发布（仅在观察池保留 FSD 语音实测与边界前 X 帖）。**X 渠道**首轮已运行 `yarn news:scan x`（提取 Techmeme 16 组讨论并通过官方 oEmbed 核实 `@tmatthewkim`、`@Mr_Salio`、`@GergelyOrosz`、`@elonmusk` 等 14 条原帖）并合并公开搜索线索。**Launch YC**（`yarn news:scan yc` 直读 JSON 20 条，最新 `2026-12-23T23:57:31Z`）24h 内 **0 条新首发**，出站仓库 `HarnessRouter/RealtimeHarness` 发布窗口内 `v0.4.22`；**YC Blog**（`yarn news:scan yc` 直读 `/blog/feed` RSS 15 篇，最新 `2026-12-16`）24h 内 **0 篇新文**。

## 重点动态（近 24 小时）

| 厂商/机构 | 标题 | 类型 | 日期/状态 | 摘要 | 意义/影响 | 来源链接 |
| --- | --- | --- | --- | --- | --- | --- |
| DeepSeek | `dsh-v0.4.0-rc.1` 发布（详见开源专题页） | 版本发布 | 2026-12-27 00:14 +08:00 | 新增全文搜索、辅助模型分层、多目录工作区、Windows ARM64 与 Kimi Code/ZCode/Antigravity MCP 导入。 | DSH 迈向跨厂商 Agent 工作台（详见开源专题页）。 | https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1 |
| Ant Group / InclusionAI | `Ling-3.3-flash` 官方技术博客 | 技术博客 | 2026-12-26 | 披露 7×KDA+1×CSA 混合架构、8×H20-3E 20K–1M >250 tok/s 及平头哥真武芯片生产部署。 | 补齐架构与国产芯片工程细节。 | https://developer.ant-ling.com/en/blogs/ling-3.3-flash |
| 国家数据局 / 新华社 | 日均 Token 调用量超 1200 万亿 | 产业数据 | 2026-12-26 | 截至 2026 年 11 月底较 6 月（500 万亿）再翻倍有余。 | 量化中国推理与 Agent 工作负载斜率。 | https://www.nda.gov.cn/sjj/swdt/mtsy/1226/20261226205432829562291_pc.html |
| 蚂蚁 / StartLux / 声湃（涉 Anthropic） | MITNC-1.0 反制报道（详见 Claude 专题页） | 生态协议 | 2026-12-26 | 声湃限流，蚂蚁 RefineICL-2 与 StartLux-Prism v1.1 引入 MITNC-1.0 排除条款。 | 授权协议演变为双向对等反制工具（详见 Claude 专题页）。 | https://www.ithome.com/1/047/928.htm |
| StartLux | MLQ.ai 核查 StartLux 条款 | 核查报道 | 2026-12-26 22:44 | 厘清 Prism 仅锁定 MITNC-1.0 第 2 条，而非全行业封禁（详见 Claude 专题页）。 | 纠正泛化表述，明确代码/权重边界。 | https://mlq.ai/news/shanghais-startlux-bars-anthropic-from-its-ai-inference-code/ |
| Tencent Hunyuan | `HyDeNovo-1.0` 权重与报告 | 科学模型 | 2026-12-26 13:19 | Hyra 科研 Agent 团队发布生物分子设计模型（界面计算通过率 32.0% vs 19.3%）。 | “自主科研 Agent→可复用基座”闭环落地。 | https://github.com/Tencent-Hunyuan/Hyra-results/releases/tag/hydenovo-weights |
| Google DeepMind | `gbench v0.8.0` | 工具发布 | 2026-12-27 00:29 | 新增 bbeh、facts_grounding v2、perception_test、truthfulqa_mc、精确 McNemar 对比与 MLflow。 | 补强开放权重评测基础设施。 | https://github.com/google-deepmind/gbench/releases/tag/v0.8.0 |
| TechCrunch / WSJ | 朝鲜 FaceStealer 滥用主流模型 | 安全事件 | 2026-12-27 05:30 | 超 4 亿美元加密窃案中使用 ChatGPT、Claude、Gemini 与 Grok（详见 Claude 专题页、OpenAI 专题页）。 | 国家级攻击团伙通用化接入商业模型。 | https://techcrunch.com/2026/12/26/north-korean-crypto-hacks-are-reportedly-powered-by-ai-and-social-engineering/ |
| 哈佛 / 威尔康奈尔（*Science*） | 13 款模型在患者反驳下 83% 退让 | 论文/安全 | 2026-12-26 报道 | [PubMed 一手索引](https://pubmed.ncbi.nlm.nih.gov/43239884/)（DOI `10.1126/science.ael6556`），急诊情景全部失守。 | 医疗安全评测迈向抗迎合稳健性。 | https://techcrunch.com/2026/12/26/study-finds-ai-chatbots-abandon-safe-medical-advice-when-users-push-back/ |
| StepSecurity（Open Mercato/Cezar） | 32 项 CI 凭据泄露 | 安全事件 | 2026-12-27 08:55 | 维护者账号受损致 6 仓秘密泄露（详见开源专题页）。 | 暴露同仓 PR 与 provenance 盲区。 | https://www.stepsecurity.io/blog/open-mercato-ci-incident-maintainer-account-ci-secrets-npm |

<figure class="source-image">
  <a href="https://github.com/google-deepmind/gbench/releases/tag/v0.8.0"><img src="https://opengraph.githubassets.com/c0226aaa1ef50498e4696596f4e673d11dfb1243c87056223235b31962ba8405/google-deepmind/gbench/releases/tag/v0.8.0" alt="google-deepmind/gbench v0.8.0 GitHub Release 社交预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/google-deepmind/gbench/releases/tag/v0.8.0">图片来源：GitHub Release（google-deepmind/gbench v0.8.0，2026-12-27）</a></figcaption>
</figure>

## 常规与生态动态（近 24 小时）

| 厂商/机构 | 标题 | 类型 | 日期/状态 | 摘要 | 意义/影响 | 来源链接 |
| --- | --- | --- | --- | --- | --- | --- |
| Qwen / Alibaba | `qwen-code` [`v0.32.0`](https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0) 与 `desktop-v0.32.0` | 产品/生态 | 2026-12-26 | 桌面/CLI/SDK 同步发版，Skills 原地运行（详见开源专题页）。 | 强化多端分发与企业托管。 | https://github.com/QwenLM/qwen-code/releases/tag/desktop-v0.32.0 |
| Tencent Hunyuan | `UniRL` 论文公开 | 论文/开源 | 2026-12-26 22:51 | 公布统一生成式强化学习框架 `arXiv:2612.35213`。 | 便利多模态 RL 复现。 | https://github.com/Tencent-Hunyuan/UniRL |
| MoonshotAI / Kimi | `kimi-code-desktop` 1.9.0-canary | 预发布 | 2026-12-27 10:42 | 日常 Canary 构建（独立于 MiniMax）。 | 持续推进独立编程桌面端。 | https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.9.0-canary.20261227022320-5196b4b |
| LangChain | `deepagents 0.7.57` 与 [`langchain-core 1.9.7`](https://github.com/langchain-ai/langchain/releases/tag/langchain-core%3D%3D1.9.7) | 版本发布 | 2026-12-27 | 联动升级 `langgraph 1.3.6`、`langsmith 0.18.3`（详见开源专题页）。 | 保持高频依赖同步。 | https://github.com/langchain-ai/deepagents/releases/tag/deepagents%3D%3D0.7.57 |
| OpenAI | `codex rust-v0.181.0-alpha.25` | 预发布 | 2026-12-27 10:52 | 高频预发布迭代（详见 OpenAI 专题页）。 | 强化 SDK 兼容性。 | https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.25 |
| Launch YC · HarnessRouter | `RealtimeHarness v0.4.22` | 开源/创业 | 2026-12-27 00:20 | YC S23 团队修复 GPT-Live 文本轮次路由（详见开源专题页）。 | 窗口内唯一经 Launch YC 出站发现的活跃发版。 | https://github.com/HarnessRouter/RealtimeHarness/releases/tag/v0.4.22 |
| Pi 生态 | `Pi Web` 趋势榜热度上升 | 生态信号 | 2026-12-26 | `agegr/pi-web`（~9.3k★）带动本地工作台关注（详见开源专题页）。 | 凸显无沙箱暴露面风险。 | https://explainx.ai/blog/agegr-pi-web-browser-ui-pi-coding-agent-december-2026 |
| ByteDance | `UI-TARS-desktop` MCP 漏洞提醒 | 安全提醒 | 2026-12-26 | 复核 `CVE-2026-81735` 旧 npm 包未发修复版。 | 需显式绑定回环地址或鉴权。 | https://www.rescana.com/post/bytedance-ui-tars-desktop-cve-2026-81735-mcp-servers-unauthenticated-command-execution-restrict-access-now |

## X 开发者精选

**[Max Xu 的沙箱存算分离方案](https://x.com/maxxu33/status/2136766146883752244)**　如果 Agent 隔天只想读一份任务进度，为什么要唤醒整台虚拟机？Max Xu 提议让工作区文件和对话记录一样长期保存，普通读写直接访问存储，执行命令时再挂载工作区、启动计算环境。这样能减少空转，但恢复进程前还得处理文件已被改写的情况。

**[Agent 从哪一步开始跑偏？](https://x.com/CobusGreylingZA/status/2136769684821115020)**　Cobus Greyling 把排查过程拆成两个问题。执行追踪记录每一次调用，行为轨迹则把决策、动作和结果按顺序串起来。即使每次调用都成功，沿着轨迹回看，仍有机会发现 Agent 从哪一步开始偏离目标。

**[多个 Agent 并行写代码，先拆开共享任务清单](https://x.com/AYi_AInotes/status/2136739935466180894)**　多个工作区同时更新一份 TODO，互相覆盖的可能性会随并行任务增加。AYi 分享的做法是把任务拆成独立记录，再由持续集成检查代码中的占位标记能否对应到具体任务。这样每个 Agent 都能单独提交自己的进度。

以上为开发者分享的设计和工程经验。另见 [X 精选](/blog/dailynews_2026-12-27_x) 和 [YC 创业动态](/blog/dailynews_2026-12-27_yc)。

## Agent 工程实践

**[Le Don 谈持久化 Agent 的状态恢复](https://x.com/LeDonTizi/status/2136875705434530143)**　Le Don 的参考设计让消息和定时器共用一份持久化状态。每次唤醒时，程序先检查未完成的操作，再决定下一步，避免把恢复任务全交给模型猜测。

**[Addy Osmani 谈如何把更大的改动交给 Claude Code](https://x.com/addyosmani/status/2136723307953262903)**　Addy Osmani 建议把应用启动命令、依赖和验收步骤整理成团队共享的技能。修复缺陷时，先让 Claude Code 复现问题，再用相同路径验证修复，并留下回归测试。

本期的 [Agent 工程实践](/blog/dailynews_2026-12-27_engineering) 还整理了 MCP 调用重试、沙箱快照与评测费用统计的实现细节，每篇都附有验证建议。

## 播客

| 厂商/机构 | 标题 | 类型 | 日期/状态 | 摘要 | 意义/影响 | 来源链接 |
| --- | --- | --- | --- | --- | --- | --- |
| Latent Space | Goodfire CTO Daniel Balsam | 播客 | 2026-12-26 | Kimi K3 探针重放测试（28.6% vs 1.1% 作弊率）与可解释性工程。 | 探针走向实时作弊调试。 | https://latent.space/p/goodfire-2/ |
| Big Technology | 2026 年度复盘（Agent 之年） | 播客 | 2026-12-25（近两日补充） | 回顾 Anthropic 商业增长、中国开源追赶与 Meta Muse。 | 汇总产业拐点共识。 | https://www.youtube.com/watch?v=RH9BwEEFVk0 |
| Latent Space | Greptile CEO Daksh Gupta | 播客 | 2026-12-24（近三日补充） | 讨论代码验证成瓶颈与独立审校者架构。 | 启发软件工厂验证门禁。 | https://latent.space/p/greptile/ |

## 近两日补充（24–48h 漏收）

| 厂商/机构 | 标题 | 类型 | 日期/状态 | 摘要 | 意义/影响 | 来源链接 |
| --- | --- | --- | --- | --- | --- | --- |
| NII / LLMC | `LLM-jp-4.2` 8B Thinking | 模型发布 | 2026-12-25 | Apache 2.0 经 RL 后五项均值 55.45→67.14 反超自家 33B。 | 学术开源小模型跃迁样本。 | https://llmc.nii.ac.jp/topics/llm-jp-4-2-8b/ |
| ByteDance / Seed | 吴永辉确认离职及[深度分析](https://www.thepaper.cn/newsDetail_forward_34789098) | 人事/战略 | 2026-12-25 / 12-27 | 梁汝波亲任 Seed Model 负责人，文章分析反蒸馏与算力策略。 | 标志大模型组织重心调整。 | https://www.thepaper.cn/newsDetail_forward_34780711 |
| BBVA | 禁止向 AI Agent 共享银行密码 | 行业合规 | 2026-12-26 06:58 | 2027-02-24 生效，倒逼金融 Agent 走令牌化通道。 | 划清代登权责底线。 | https://aiweekly.co/alerts/bbva-bars-customers-from-sharing-passwords-with-ai-agents |
| Ant / InclusionAI | `AReno v0.13.0` | 版本发布 | 2026-12-25 13:56 | `areno-rsi` 支持 Pi 连接本地 LoRA。 | 验证 Pi 在 RL 工具链渗透。 | https://github.com/inclusionAI/AReno/releases/tag/v0.13.0 |
| LangChain | `open-swe` Robin Desktop v0.3.31 | 桌面发布 | 2026-12-26 07:41 | 异步编程智能体桌面端发版（详见开源专题页）。 | 强化桌面端分发。 | https://github.com/langchain-ai/open-swe/releases/tag/desktop-v0.3.31 |
| Meta AI (FAIR) | `LinearSpec` 开源 | 研究开源 | 2026-12-26 05:12 | 混合 VLM 无额外 KV cache 投机解码。 | 降低长链视觉延迟。 | https://github.com/facebookresearch/LinearSpec |

## 近三日补充（48–72h 漏收）

| 厂商/机构 | 标题 | 类型 | 日期/状态 | 摘要 | 意义/影响 | 来源链接 |
| --- | --- | --- | --- | --- | --- | --- |
| Tencent Hunyuan | `Hy4.1 flash` 与 [代码仓](https://github.com/Tencent-Hunyuan/Hy4.1-flash) | 模型发布 | 2026-12-24 | 220B/12B 激活、1M 上下文，OSWorld 2.1 74.9%。 | 补漏头部国产开源发布。 | https://hy.tencent.com/model/hy-model/update-log |
| Meta（司法） | 荷兰法院禁售 Meta AI 眼镜 | 法律监管 | 2026-12-24 | 禁售并禁用当地影像训练 AI。 | 首例可穿戴 AI 司法禁令。 | https://techcrunch.com/2026/12/24/dutch-court-bans-sale-of-meta-pervert-glasses-citing-public-privacy-risks/ |
| Mistral AI | Vibe Harness 升级 | 产品更新 | 2026-12-24 | 仅改 Harness 使 Nano 31→42（二手 XERJ 转引）。 | 量化 Harness 杠杆。 | https://xerj.org/science/mistral-vibe-harness-coding-agent |
| Cohere | `TNG v2.1.0` | 基础设施 | 2026-12-25 00:20 | 机密计算安全通信网关升级。 | 服务主权企业部署。 | https://github.com/cohere-ai/TNG/releases/tag/v2.1.0 |

## 日期未确认

| 厂商/机构 | 标题 | 类型 | 日期/状态 | 摘要 | 意义/影响 | 来源链接 |
| --- | --- | --- | --- | --- | --- | --- |
| Google | Gemini Gems 迁移至 Skills 跟进 | 历史跟进 | 日期未确认（12-26 盘点） | 11–12 月渐进迁移的年底总结，非今日突发。 | 提醒个人/企业工作流迁移。 | https://mlq.ai/news/google-swaps-gemini-gems-for-skills-free-for-adult-personal-accounts/ |

## 观察池（未证实传闻 / X 与 YC 背景 / 较旧佐证）

| 厂商/机构 | 标题 | 类型 | 日期/状态 | 摘要 | 意义/影响 | 来源链接 |
| --- | --- | --- | --- | --- | --- | --- |
| xAI / SpaceXSI / Grok | 官方通道核查无新增（仅边界前 X 帖与 FSD 体验） | 观察池 | 2026-12-26/27 | [FSD v15.2 语音控车实测](https://www.notateslaapp.com/news/5265/first-look-at-grok-fsd-voice-controls-in-v152-videos) 与 [`X · @elonmusk`](https://x.com/elonmusk/status/2136618679265804741)（12-26 08:22，谈 Grok Bot 与 1.8T/3.6T 目标）；官网无新增。 | 盯防 Grok 4.8 官方文档动态。 | https://x.com/elonmusk/status/2136618679265804741 |
| Google（传闻） | Gemini 4 Neon (`Gemini-4-neon-s`) / `hydrogen-fast-qcd` | 未证实传闻 | 2026-12-26/27 | oEmbed 核实 [`X · @Mr_Salio`](https://x.com/Mr_Salio/status/2136835830194794862) 称 xhigh 路由至新检查点，及 TestingCatalog 配额线索；Google 未确认。 | 待官方模型文档核验。 | https://www.testingcatalog.com/google-testers-spot-gemini-4-neon-routing-and-hydrogen-fast/ |
| 科学/工程热议（X） | [`@tmatthewkim`](https://x.com/tmatthewkim/status/2136700990799966558) 与 [`@GergelyOrosz`](https://x.com/GergelyOrosz/status/2136873652549222565) | 观察池 | 2026-12-26 | `yarn news:scan x` oEmbed 核实：*Science* 论文作者分享医疗迎合研究背景；Gergely Orosz 引述传统软件护城河与旧 IDE 变局讨论。 | 补充一手研究者与工程师视角。 | https://x.com/GergelyOrosz/status/2136873652549222565 |
| DeepSeek（猜测） | OrcaRouter 新模型猜测 | 未证实传闻 | 2026-12-26 | 无官方依据，仅历史规律推测。 | 不得作事实引用。 | https://www.orcarouter.ai/blog/deepseek-harness-0-4-0-rc-1-new-model-leak |
| 独立开发者 | RTX 3090 跑 Qwen4-35B 300+ tok/s | 观察池 | 2026-12-26 | README 仍为 145–150 tok/s，缺复现。 | 保持怀疑待核。 | https://mlq.ai/news/qwen4-35b-hits-300-tokens-a-second-on-one-rtx-3090-developer-says/ |
| X 争论 | `@Teknium` vs `@mgrczyk` | 观察池 | 2026-12-27 | 闭源数学专利与开源安全争辩（个人观点）。 | 折射开源与闭源社区裂痕。 | https://cellcog.ai/blog/should-powerful-ai-be-open/ |
| Launch YC 背景 | `21st`（12-24）与 [`Kilvin`](https://www.ycombinator.com/launches/aR8-kilvin-build-applications-that-work-together)（12-22） | 邻近信号 | 窗口外背景 | 创始人自述首发帖，非本 24h 新增。 | 仅保留创业动态脉络。 | https://www.ycombinator.com/launches/abI-21st-a-home-for-your-taste |
| YC Blog / MITNC 一手源 | [YC Top Companies 2026](https://www.ycombinator.com/blog/introducing-the-2026-yc-top-100-companies)、[StartLux-Prism](https://github.com/StartLuxLabs/StartLux-Prism)、[RefineICL-2](https://huggingface.co/inclusionAI/LingSante-Pulse-RefineICL-2) | 较旧背景 | 12-16 至 12-24 | 供授权协议与 YC 频道基线核验。 | 辅助一手查证。 | https://github.com/StartLuxLabs/StartLux-Prism |

## 总结

圣诞淡季中，全球 AI/Agent 产业重心从纯模型发布转向 **Harness 工程迭代（DSH 0.4.0-rc.1、Qwen Code v0.32.0）、双向授权博弈（MITNC-1.0）与监管/供应链级安全治理（荷兰禁令、BBVA 禁代登、FaceStealer、Open Mercato CI 与 *Science* 医疗迎合研究）**。

## 采集状态

- **已检查来源**：
  - **厂商官方与 GitHub（`gh api`）**：**xAI/SpaceXSI/Grok（必查）** `grok.com/news`（最新 12-22）、`spacexsi.com/news`（最新 10-22/9-21）、`docs.grok.com/developers/release-notes`（12-14）、`models`（12-07 `grok-4.7`）、`bot/changelog`（12-20）与 `xai-org` GitHub（均无新增）；Anthropic、OpenAI、Google DeepMind、Meta AI、Microsoft、Mistral、Cohere、Qwen/Alibaba、ByteDance/Seed、Baidu、Tencent Hunyuan、DeepSeek、Zhipu/GLM、Moonshot/Kimi（独立于 MiniMax）、StepFun、MiniMax、Ant Group/InclusionAI、NVIDIA、Hugging Face、LangChain、LlamaIndex；Cline/Pi/DSH 生态信号；播客（Latent Space、Big Technology、Dwarkesh、No Priors、Cognitive Revolution、a16z Show）。
  - **X 首轮采集汇总**：执行 `yarn news:scan x` 提取 Techmeme 16 组讨论并用 `yarn news:scan x <链接>`（官方 oEmbed）直核 14 条原帖，配合公开搜索共检出 **14** 条去重相关事件，归入五大专题。
  - **Launch YC 独立采集汇总**：执行 `yarn news:scan yc` 直读 `/launches` JSON（20 条，最新 `createdAt: 2026-12-23T23:57:31Z`）并浏览前 30 条，窗口内新首发 **0 条**；出站仓库核实 `HarnessRouter/RealtimeHarness v0.4.22`（`2026-12-27 00:20 +08:00`），窗口外背景 3 条。
  - **YC Blog 独立采集汇总**：执行 `yarn news:scan yc` 直读 `/blog/feed` RSS（15 篇，最新 `2026-12-16T17:29:00Z`），窗口内新文 **0 篇**。HN Launch HN 0 条、Show HN 9 条另行单列。
- **失败来源及原因**：X 未登录态无法直接做站内全量最新搜索（覆盖缺口，已由 `yarn news:scan x` Techmeme + oEmbed 与二级报道补查）；`support.google.com/gemini/answer/18560919`、`science.org` 与财新部分正文受阻/付费墙。
- **Agent 工程实践** 复核 7 个案例，选录 5 个。3 个案例沿用 OpenAI 和 AaaS 专题的原文，另补 2 篇 X 长文。课程页面访问受限，参考设计通过作者帖子和公开文摘核对。
- **候选数量**：首轮 61 条，补查 X 原帖 4 条，其中 1 条已收录。Agent 工程实践另补 2 篇长文。合计检查 67 条候选，去重后保留 **56** 条来源。
- **二次补搜**：通过 Digest 文摘、XSI News 和原帖补查中文及英文开发者分享，新增 3 条。复核 Launch YC 与 YC Blog，另选 2 个近七天项目供回顾。

---
title: "主流 AI / Agent 厂商技术动态日报"
date: "2026-12-31T00:00:00+08:00"
updatedAt: "2026-12-31T11:06:00+08:00"
description: "NSA 等五机构发后量子密码联合声明，阿里连发 Qwen-Image-3.5 与 Qwen-Audio-4，韩国批 $6.98B 前沿 AI 合资计划，网易 LobsterAI 切换 DSH，同步编排 X、YC 与 Agent 工程实践三大专题。"
featuredTitle: "Qwen-Image-3.5: From Generation to the 100th Edit（Qwen Research）"
featuredUrl: "https://qwen.ai/research"
featuredSummary: "阿里 ATH 发布托管生编一体图像模型 Qwen-Image-3.5，支持 10 张参考图、原生 RGBA 与 100+ 轮编辑一致性。 NSA 等五机构发后量子密码联合声明，阿里连发 Qwen-Image-3.5 与 Qwen-Audio-4，韩国批 $6.98B 前沿 AI 合资计划，网易 LobsterAI 切换 DSH，同步编排 X、YC 与 Agent 工程实践三大专题。"
featuredPublishedAt: "2026-12-30"
featuredTags: ["Alibaba","Qwen","Image Generation","Release","China AI"]
featuredImage: "https://img.alicdn.com/imgextra/i1/O1CN01MG8ZeZHseCJ29R4a_!!6000000000154-2-tps-1060-636.png"
featuredImageAlt: "Qwen-Image-3.5: From Generation to the 100th Edit 官方研究发布配图"
featuredImageCaption: "图片来源：Qwen Research（Qwen-Image-3.5，2026-12-30）"
tags:
  - "观察池"
  - "较旧背景"
  - "近两日补充"
  - "近七天回顾"
  - "日期未确认"
  - "未证实传闻"
  - "Agent"
  - "AI"
  - "AI Chips"
  - "AI Safety"
  - "AI4Science"
  - "Alibaba"
  - "Anthropic"
  - "AOF"
  - "ASML"
  - "Audio"
  - "Baidu"
  - "BMU"
  - "ByteDance"
  - "China AI"
  - "China Telecom"
  - "CNCF"
  - "Coding Agent"
  - "CrowdStrike"
  - "Cryptography"
  - "Cua"
  - "CVE"
  - "Cyberattack"
  - "Deepgram"
  - "DeepSeek"
  - "Distillation"
  - "Docs"
  - "Domestic Chips"
  - "Doubao"
  - "DSH"
  - "Energy"
  - "Engineering"
  - "Enterprise"
  - "Full-Duplex"
  - "Google"
  - "Grok 5"
  - "HarnessRouter"
  - "Hugging Face"
  - "Image Generation"
  - "Industry"
  - "Infra"
  - "Infrastructure"
  - "Kimi"
  - "Kubernetes"
  - "Launch YC"
  - "Layoffs"
  - "Legal"
  - "LobsterAI"
  - "M&A"
  - "Magnitude"
  - "MatrixHub"
  - "MCP"
  - "Memory"
  - "Meta"
  - "METR"
  - "Microsoft"
  - "MiniMax"
  - "Mistral"
  - "Moonshot"
  - "NetEase"
  - "NVIDIA"
  - "Office Agent"
  - "Open Source"
  - "Open Weights"
  - "Podcast"
  - "Policy"
  - "PPU"
  - "PQC"
  - "Predictions"
  - "Qwen"
  - "Release"
  - "Research"
  - "RL"
  - "Rumors"
  - "Sandbox"
  - "Security"
  - "Seedance"
  - "SK hynix"
  - "South Korea"
  - "Sovereign AI"
  - "SpaceX"
  - "TPU"
  - "TRL"
  - "Twenty"
  - "UI-TARS"
  - "US Gov"
  - "vLLM"
  - "Voice AI"
  - "X"
  - "xAI"
  - "XingChen"
  - "YC"
  - "Zhipu"
---

## 今日概览

主窗口：**2026-12-30 11:00 +08:00 至 2026-12-31 11:00 +08:00**（Asia/Shanghai）。本轮主线聚焦三大维度：安全监管升级（**NSA 等五机构发布后量子密码联合声明**、**Anthropic 阻止类似 Google 被窃案的入侵尝试**、**ByteDance UI-TARS `CVE-2026-81735` npm 标弃用仍无修复**）、中国头部厂商多模态与生态推进（**阿里连发 `Qwen-Image-3.5` 与 `Qwen-Audio-4`**、**月之暗面推出 Kimi 生命科学套件并开源 `MoonEP-PPU`**、**MiniMax 推出企业网络安全方案**、**网易有道 LobsterAI 确认切换至 DSH 引擎**），以及全球算力与资本投入（**韩国批准 ≥9.29 万亿韩元前沿 AI 合资计划**、**SK 海力士批准 €65.3 亿 ASML DUV 订单**）。

## xAI / SpaceXSI / Grok 必查结论

- **官方渠道无新增发版**：`x.ai/news` 与 `spacexsi.com/news` 最新仍停于 `Grok 4.7`（09-21）；`grok.com/product/build/changelog` 停于 `2.0.31`（12-29）；`docs.grok.com/developers/release-notes` 停于 `12-14`；`xai-org` 各仓默认分支无新提交。
- **重大舆论与未证实传闻**：NYT 曝 SpaceX 曾秘密用 Claude 训练 Grok（详见 Claude 专题页），Musk 在 X 反驳称系自己因 `tainted data` 短暂切断访问；另有二手转述称 Musk 在 X 提及 `Grok 5` 私测（见“观察池”）。

## 主窗口核心动态（24h Priority）

| 厂商 / 机构 | 标题 | 类型 | 日期/状态 | 摘要与意义 | 原文 |
| --- | --- | --- | --- | --- | --- |
| NSA/ODNI/ONCD/CISA/NIST | USG Follow-Up Joint Statement on Post-Quantum Cryptography | 官方声明 | 2026-12-30 | 指出前沿 SI 数学发现带来公钥密码风险，要求立即缓解 DSA、旧 DH 与配对密码，加速将 P-256/Ed25519 迁至 PQC 标准。 | https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/ |
| Alibaba / Qwen | Qwen-Image-3.5: From Generation to the 100th Edit | 模型发布 | 2026-12-30 | 托管版生编一体模型：支持 10 张参考图、原生 RGBA、100+ 轮编辑一致性与 APE；1K `$0.012/张`（研究索引同步更新）。 | https://qwen.ai/research |
| Alibaba / Qwen | Qwen-Image-3.5 Model Studio 文档 | 官方文档 | 2026-12-30 | 披露区域定价、参数说明及默认关闭的 `consistent_edit` 条件限制。 | https://www.alibabacloud.com/help/en/model-studio/qwen-image-3-5 |
| Alibaba / Qwen | Qwen-Audio-4 家族上线（`live`/`tts`/`asr`） | 模型发布 | 2026-12-30 | 全双工 Live 低至 0.18 元/分，支持多语种与抗重叠转写；IT 之家披露部分后训练于平头哥真武 810 完成。 | https://www.alibabacloud.com/help/en/model-studio/newly-released-models |
| Alibaba / Qwen | IT 之家：Qwen-Audio-4 细节报道 | 媒体 | 2026-12-30 13:39 +08:00 | 补充 TTS 138 语/24 方言、ASR 153 语及真武 810 单卡吞吐指标。 | https://www.ithome.com/1/049/674.htm |
| xAI / SpaceX / Anthropic | Musk 反驳 NYT SpaceX 蒸馏报道 | 争议/报道 | 2026-12-31 00:47 +08:00 | 详述 NYT 报道与 Musk 回应（详见 Claude 专题页）。 | https://thenextweb.com/news/spacex-grok-training-claude-anthropic-distillation |
| Anthropic | 阻止类似 Google 被窃案的入侵尝试 | 安全/报道 | 2026-12-31 02:33 +08:00 | 源码/权重无影响，Dario 称 2027 安全优先（详见 Claude 专题页）。 | https://www.channelnewsasia.com/business/exclusive-anthropic-saw-unsuccessful-hacking-attempts-around-same-time-google-ai-breach-person-says-6743631 |
| 韩国 MSIT | 批准 ≥9.29 万亿韩元（~$6.98B）前沿 AI 合资计划 | 政策 | 2026-12-30 | 投标须含 1 万张 NVIDIA Vera Rubin GPU 方案，首款目标 2T–4T 参数。 | https://arabhardware.net/en/news/south-korea-frontier-ai-plan |
| SK hynix | 批准 €65.3 亿 ASML DUV 光刻机采购 | 供应链 | 2026-12-30 | 交货期至 2028-12-31，应对 AI 存储产能需求。 | https://insight.tmcnet.com/insight/memory-expansion-sk-hynix-approves-653b-asml-duv-order-18c71c |
| Microsoft | Suleyman 2027 年 15 项 AI 预测报道 | 高管预测 | 2026-12-31 05:49 +08:00 | 预警自维持 Agent 重大失控事件、算力征税与人形机器人出货超 10 万台。 | https://www.ctvnews.ca/sci-tech/article/microsoft-ai-chief-predicts-major-rogue-ai-incident-medical-breakthroughs-in-2027/ |
| Microsoft | AOF 自动化进攻框架防御实战 | 安全博客 | 2026-12-30 | 结合 Storm-3429 给出协同代理防御与清理剧本。 | https://www.microsoft.com/en-us/security/blog/2026/12/30/turning-threat-intelligence-into-action-strengthening-defenses-against-emerging-ai-powered-attacks/ |
| ByteDance | UI-TARS `CVE-2026-81735` npm 弃用无修复 | 安全 | 2026-12-30 | `@agent-infra` MCP 包标弃用但仍无修复版（源码修复同版本号 `1.2.4` 未发 npm）。 | https://phoenix.security/ui-tars-rce-cve-2026-81735/ |
| ByteDance / 豆包 | 否认 Seedance 用新国产芯片及近 $45 亿 ARR | 官方回应 | 2026-12-30 | 豆包公关负责人在微博否认《晚点》数据与芯片说法。 | https://www.mrjjxw.com/articles/2026-12-30/4691798.html |
| Moonshot / Kimi | 推出“Kimi 生命科学”套件（接入 Hosted API） | 产品发布 | 2026-12-30 10:25 +08:00 | 独立于 MiniMax；集成 20 项科研 Skills 与 10+ 数据库（晚间接入 Hosted Agents API）。 | https://www.yicai.com/brief/103513133.html |

<figure class="source-image">
  <a href="https://qwen.ai/research"><img src="https://img.alicdn.com/imgextra/i1/O1CN01MG8ZeZHseCJ29R4a_!!6000000000154-2-tps-1060-636.png" alt="Qwen-Image-3.5: From Generation to the 100th Edit 官方研究发布配图" loading="lazy" /></a>
  <figcaption><a href="https://qwen.ai/research">图片来源：Qwen Research（Qwen-Image-3.5，2026-12-30）</a></figcaption>
</figure>

## 常规、开源生态与商业信号（Routine）

| 厂商 / 项目 | 标题 | 类型 | 日期/状态 | 摘要与意义 | 原文 |
| --- | --- | --- | --- | --- | --- |
| MiniMax | 推出企业网络安全解决方案 | 产品发布 | 2026-12-30 05:29 +08:00 | 独立于 Moonshot/Kimi；源自内部 AI 攻防实践，用于持续安全自检与应急。 | https://www.chinastarmarket.cn/detail/2577676 |
| 网易有道 LobsterAI | Q4 算力达 Q1 的 397.1 倍（切换 DSH 引擎） | 报告/生态 | 2026-12-30 20:44 +08:00 | 单价降至 0.14 元/百万 Token（-82%），证实核心引擎切换至 DeepSeek Harness（详见开源专题页）。 | https://www.stdaily.com/web/gdxw/2026-12/30/content_638700.html |
| CrowdStrike | Falcon 平台遏制 AOF 攻击链 | 安全博客 | 2026-12-30 | 利用组合 IOA 自动隔离将中位遏制耗时从 ~45m 压至 <2m。 | https://www.crowdstrike.com/en-us/blog/stop-agentic-offensive-frameworks-falcon-platform/ |
| CNCF | MatrixHub 加速 vLLM 多副本权重加载 | 工程博客 | 2026-12-30 | 兼容 HF Hub API，实现内网权重“拉取一次、多副本复用”。 | https://www.cncf.io/blog/2026/12/30/pull-once-serve-every-replica-faster-vllm-model-loading-with-matrixhub/ |
| Meta | 法官驳回 25 名员工“AI 裁员”复职禁令 | 法律 | 2026-12-30 | 驳回禁令并要求 21 人停止匿名诉讼，同时指出卷宗事实较复杂。 | https://casrai.org/news/meta-ai-layoffs-injunction-denied-21-workers-names-2026 |
| Moonshot / Kimi | 开源 `MoonEP-PPU` 专家并行库 | 开源 | 2026-12-30 16:35 +08:00 | 面向 PPU（含 `M890P` 基准）的动态冗余专家并行库，推进国产算力适配。 | https://github.com/MoonshotAI/MoonEP-PPU |
| Mistral | `mistral-vibe v3.2.10` | 发版 | 2026-12-31 01:36 +08:00 | `/export` 导出 Markdown 会话与实时 token 计数（详见开源专题页）。 | https://github.com/mistralai/mistral-vibe/releases/tag/v3.2.10 |
| 中国电信 AI | `XingChen-AGI/Xing4.1-Flash` 检查点上传 | 权重现身 | 2026-12-30 15:27 +08:00 | 572.3 GB BF16 权重现身 HF 但模型卡为空、无官宣（观察池）。 | https://huggingface.co/XingChen-AGI/Xing4.1-Flash |

## X 独立渠道原帖汇总（配合 `channels.x`）

- [`X · @elonmusk`](https://x.com/elonmusk/status/2138338069463912780)（ID 估算 `2026-12-31 02:14:58 +08:00`，详见 Claude 专题页）：反驳 NYT 报道并称 Tesla 上周签长期协议。
- [`X · @Alibaba_Qwen`](https://x.com/Alibaba_Qwen/status/2138184689110405281)（ID 估算 `2026-12-30 16:05:30 +08:00`）：官宣 `Qwen-Image-3.5` 支持 100+ 轮编辑、10 张参考图与原生 RGBA。
- [`X · @mustafasuleyman`](https://x.com/mustafasuleyman/status/2137942334503370810)（ID 估算 `2026-12-30 00:02:28 +08:00`，近两日补充）：Microsoft AI CEO 发布《2027 年 AI 的 15 项预测》。

## YC 创业生态与近七天回顾（配合 `channels.yc`）

- **今日 Launch YC 新首发**：[`Launch YC · Wye Power`（S25）](https://www.ycombinator.com/companies/wye-power)（官网 [wyepower.co](https://wyepower.co)）— AI 赋能的电力变压器供应链，交期从 40–80 周压至 10–22 周（服务数据中心/工业电网，非 AaaS）。
- **近 24 小时 YC 团队实质进展**：[`HarnessRouter v0.47.21`](https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.47.21)（YC S23，`/v1/mcp` 控制面，详见 AaaS 专题页）、[`Cua cua-spacesd-v0.28.9`](https://github.com/trycua/cua/releases/tag/cua-spacesd-v0.28.9)（YC X25，修复 daemon 密钥泄漏，详见 AaaS 专题页）、[`Magnitude @magnitudedev/cli@0.3.60`](https://github.com/magnitudedev/magnitude/releases/tag/%40magnitudedev/cli%400.3.60)（YC S25，聊天 LaTeX 渲染与逐模型视觉开关）、[`Twenty twenty/v2.77.0`](https://github.com/twentyhq/twenty/releases/tag/twenty/v2.77.0)（YC S23，管理员应用记录权限破坏性变更与重复 OAuth 应用清理）。
- **近七天回顾**：[`Launch YC · 21st`（W26，2026-12-24）](https://www.ycombinator.com/launches/abI-21st-a-home-for-your-taste) 与 [`Launch YC · HarnessRouter Realtime Harness`（S23，2026-12-23）](https://www.ycombinator.com/launches/aai-realtime-harness-assemble-voice-agents-like-lego-bricks)。

## 播客矩阵（12-29 至 12-31 新集）

- **The Cognitive Revolution**（`2026-12-30`）：[`AI:AM: Was 2026 the Last Normal Year?`](https://www.cognitiverevolution.ai/ai-am-was-2026-the-last-normal-year-metr-on-anthropic-an-agent-wedding-the-new-math-a-token-tax/) — 解析 METR 两份 Anthropic 控制报告、OpenAI EIM-1 与 Suleyman 2027 预测。
- **Latent Space**（`2026-12-30 05:57 +08:00`）：[`The Future of Computing Is a Conversation — Deepgram`](https://latent.space/p/dailygram/) — Daily 联创复盘被 Deepgram 收购与 Pipecat Foundation 独立拆分。

## 近两日 / 近三日补充

- **Google 拟 2027 年让 TPU 代工产量逼近 Nvidia**（`12-29` 首发，`12-30` 跟进）：[TNW / Reuters](https://thenextweb.com/news/google-ai-chips-tpu-match-nvidia-volume-2027) — 称 Meta 同意租用 Crux AI 大部分 2027 TPU 产能。
- **CNCF：在 K8s 上运行编码 Agent 共享 MCP 记忆**（`12-29`）：[CNCF Blog](https://www.cncf.io/blog/2026/12/29/running-shared-mcp-memory-for-coding-agents-on-kubernetes-stateless-replicas-lease-coordination-and-guardrails/) — 无状态 Streamable HTTP、PDB `AlwaysAllow`、副本感知限流与 IMDS 出口阻断。
- **Hugging Face `trl v1.21.0`**（`12-29 15:03 +08:00`）：[GitHub Release](https://github.com/huggingface/trl/releases/tag/v1.21.0) — AsyncGRPO Tree Attention 实现耗时与显存减半。

## 日期未确认 / 观察池 / 未证实传闻

- **观察池（官媒预告）**：[联合早报援引央视](https://www.zaobao.com.sg/en/news/china/zhipu-and-other-chinese-ai-firms-adapting-models-domestic-chips-good-news-coming-soon-state-media)（`12-31 07:03 +08:00`）称智谱等国产模型适配国产芯片“近期有好消息”。
- **未证实传闻**：[CellCog：xAI `Grok 5` 私测](https://cellcog.ai/blog/grok-5-release-date/)（`12-30`，无官网公告）；[观察者网：传百度 BMU 在训 1.6T 新模型](https://www.guancha.cn/CaiJing/2026_12_30_914619.shtml)（`12-30`，官方未确认）；[OrcaRouter：`DeepSeek V4.1 Pro-1230` 证伪](https://www.orcarouter.ai/blog/deepseek-v4-1-pro-1230-leak)（核查系愿望清单误传，官网无此模型）。

**一句话总结**：全球前沿实验室同时承受安全入侵、蒸馏争议与后量子密码迁移三重压力，中国厂商则在多模态模型、国产算力适配和办公 Agent 生态落地端提速。

## 来源链接

1. https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/
2. https://qwen.ai/research
3. https://www.alibabacloud.com/help/en/model-studio/qwen-image-3-5
4. https://www.alibabacloud.com/help/en/model-studio/newly-released-models
5. https://www.ithome.com/1/049/674.htm
6. https://thenextweb.com/news/spacex-grok-training-claude-anthropic-distillation
7. https://www.channelnewsasia.com/business/exclusive-anthropic-saw-unsuccessful-hacking-attempts-around-same-time-google-ai-breach-person-says-6743631
8. https://arabhardware.net/en/news/south-korea-frontier-ai-plan
9. https://insight.tmcnet.com/insight/memory-expansion-sk-hynix-approves-653b-asml-duv-order-18c71c
10. https://www.ctvnews.ca/sci-tech/article/microsoft-ai-chief-predicts-major-rogue-ai-incident-medical-breakthroughs-in-2027/
11. https://www.microsoft.com/en-us/security/blog/2026/12/30/turning-threat-intelligence-into-action-strengthening-defenses-against-emerging-ai-powered-attacks/
12. https://phoenix.security/ui-tars-rce-cve-2026-81735/
13. https://www.mrjjxw.com/articles/2026-12-30/4691798.html
14. https://www.yicai.com/brief/103513133.html
15. https://www.chinastarmarket.cn/detail/2577676
16. https://www.stdaily.com/web/gdxw/2026-12/30/content_638700.html
17. https://www.crowdstrike.com/en-us/blog/stop-agentic-offensive-frameworks-falcon-platform/
18. https://www.cncf.io/blog/2026/12/30/pull-once-serve-every-replica-faster-vllm-model-loading-with-matrixhub/
19. https://casrai.org/news/meta-ai-layoffs-injunction-denied-21-workers-names-2026
20. https://github.com/MoonshotAI/MoonEP-PPU
21. https://github.com/mistralai/mistral-vibe/releases/tag/v3.2.10
22. https://huggingface.co/XingChen-AGI/Xing4.1-Flash
23. https://www.cognitiverevolution.ai/ai-am-was-2026-the-last-normal-year-metr-on-anthropic-an-agent-wedding-the-new-math-a-token-tax/
24. https://latent.space/p/dailygram/
25. https://thenextweb.com/news/google-ai-chips-tpu-match-nvidia-volume-2027
26. https://www.cncf.io/blog/2026/12/29/running-shared-mcp-memory-for-coding-agents-on-kubernetes-stateless-replicas-lease-coordination-and-guardrails/
27. https://github.com/huggingface/trl/releases/tag/v1.21.0
28. https://www.zaobao.com.sg/en/news/china/zhipu-and-other-chinese-ai-firms-adapting-models-domestic-chips-good-news-coming-soon-state-media
29. https://cellcog.ai/blog/grok-5-release-date/
30. https://www.guancha.cn/CaiJing/2026_12_30_914619.shtml
31. https://www.orcarouter.ai/blog/deepseek-v4-1-pro-1230-leak
32. https://x.com/elonmusk/status/2138338069463912780
33. https://x.com/Alibaba_Qwen/status/2138184689110405281
34. https://x.com/mustafasuleyman/status/2137942334503370810
35. https://www.ycombinator.com/companies/wye-power
36. https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.47.21
37. https://github.com/trycua/cua/releases/tag/cua-spacesd-v0.28.9
38. https://github.com/magnitudedev/magnitude/releases/tag/%40magnitudedev/cli%400.3.60
39. https://github.com/twentyhq/twenty/releases/tag/twenty/v2.77.0
40. https://www.ycombinator.com/launches/abI-21st-a-home-for-your-taste
41. https://www.ycombinator.com/launches/aai-realtime-harness-assemble-voice-agents-like-lego-bricks

## 采集状态

- **已检查来源**：xAI/Grok（必查，官方无新增）、25+ 全球及中国主流厂商（区分 Moonshot/Kimi 与 MiniMax）、Cline/Pi/DSH 生态信号、播客矩阵（2 档新集）；**X 独立采集**（排查全部 4 个重点账号，恢复 3 条全新规范原帖）；**Launch YC / YC Blog / 65 家 YC 仓库**（命中 1 条新首发 Wye Power，YC Blog 0 新文，18 条 release 精选 4 家团队 + 2 项近七天回顾）；**Agent 工程实践**（跨 5 个组织精选 5 篇）。
- **失败来源及原因**：`yarn news:scan x/yc`（VM 缺 `node_modules` 且 Shell 仅通 `github.com`）；`digest.hustwj.com`、`publish.twitter.com/oembed`、`x.com` 原帖、`ycombinator.com/blog/feed` 与 `wye-power` Launch 详情页 browse 受阻；Reuters/NYT 原文未直读；`kimi-cli` 404 已切换；Shell 无法对 `img.alicdn.com` 执行 HEAD 探测。
- **候选数量 / 保留数量 / 二次补搜**：初筛 140 条，去重保留 41 条；`secondPass=true`。

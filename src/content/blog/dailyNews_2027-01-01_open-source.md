---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2027-01-01T00:00:00+08:00"
updatedAt: "2027-01-01T11:10:00+08:00"
description: "River-1-Base 开源 2.66T MoE 权重，llama.cpp v1.3.0 上线主机 MoE 缓存；Pi 适配 Grok 5 Beta，OpenCode 密集迭代；vLLM、Inspect AI、OpenSandbox、Unsloth 与 Arbituro 贡献硬核工程复盘。"
featuredTitle: "earendil-works/pi commit dda8e30: add Grok 5 Beta support"
featuredUrl: "https://github.com/earendil-works/pi/commit/dda8e30b94d993bdf673a925f1307bd9dc4669b6"
featuredSummary: "Tier 1 Pi 主干新增 Grok 5 Beta 支持（同日另有 0bf1039/a4aa08c 替换下架 Moonshot 模型）。 River-1-Base 开源 2.66T MoE 权重，llama.cpp v1.3.0 上线主机 MoE 缓存；Pi 适配 Grok 5 Beta，OpenCode 密集迭代；vLLM、Inspect AI、OpenSandbox、Unsloth 与 Arbituro 贡献硬核工程复盘。"
featuredPublishedAt: "2027-01-01 05:39 +08:00"
featuredTags: ["Pi","Coding Agent","Grok 5"]
featuredImage: "https://opengraph.githubassets.com/c3b7771aa0d4a6102425be9529f5fcafe0620c939822781c561f1134438be0b1/earendil-works/pi/commit/dda8e30b94d993bdf673a925f1307bd9dc4669b6"
featuredImageAlt: "earendil-works/pi commit dda8e30 (Grok 5 Beta support) GitHub 社交预览图"
featuredImageCaption: "图片来源：GitHub（earendil-works/pi 提交 dda8e30，2027-01-01）"
tags:
  - "观察池"
  - "较旧背景"
  - "旧文回热"
  - "日期未确认"
  - "ACP"
  - "Agent"
  - "AI"
  - "Anthropic"
  - "Apache 2.0"
  - "Architecture"
  - "ASR"
  - "Benchmark"
  - "Cline"
  - "Coding Agent"
  - "Cost"
  - "CUA"
  - "CUDA"
  - "Cursor"
  - "DeerFlow"
  - "DSH"
  - "Ecosystem"
  - "Edge AI"
  - "Egress"
  - "Engineering"
  - "ESP32"
  - "Evaluation"
  - "eve"
  - "Firecracker"
  - "Firecrawl"
  - "Grok 5"
  - "GUI Agent"
  - "Harness"
  - "HN"
  - "Hugging Face"
  - "Inference"
  - "Isolation"
  - "KV Cache"
  - "License"
  - "Linux"
  - "llama.cpp"
  - "LLM"
  - "Looped LLM"
  - "MCP"
  - "MinerU"
  - "MiniMax"
  - "MoE"
  - "Multi-Agent"
  - "Multimodal"
  - "Ontology"
  - "Open Source"
  - "Open Weight"
  - "Open Weights"
  - "OpenAI"
  - "OpenAI Agents SDK"
  - "OpenCode"
  - "OpenSandbox"
  - "Paper"
  - "PDF"
  - "Performance"
  - "Pi"
  - "Plugins"
  - "PostgreSQL"
  - "Pretraining"
  - "Privacy"
  - "Prompt Injection"
  - "Qwen Code"
  - "RAG"
  - "RAGFlow"
  - "Reasoning"
  - "Redis"
  - "Release"
  - "Reliability"
  - "Reward Model"
  - "River-1-Base"
  - "Rust"
  - "Sandbox"
  - "Security"
  - "Show HN"
  - "Skills"
  - "SPACE"
  - "Speculative Decoding"
  - "SQLite"
  - "Structured Output"
  - "Subagent"
  - "Supply Chain"
  - "TinyASR"
  - "TypeScript"
  - "Unsloth"
  - "Vercel"
  - "vLLM"
  - "WebAssembly"
  - "Worker"
  - "X"
---

## 今日概览

主窗口：**2026-12-31 11:00 +08:00 至 2027-01-01 11:00 +08:00**（Asia/Shanghai；精选与论文延伸至近 48 小时）。今日开源与底层工程极为密集：**River-1-Base** 开源 2.66T/52.8B 稀疏 MoE 权重（1M 上下文，5.32 TB）；**`llama.cpp v1.3.0`** 新增主机磁盘 MoE 缓存与稀疏 KV offload；**Pi Coding Agent** 合入 Grok 5 Beta 支持（提交 `dda8e30`）；**OpenCode** `dev` 单日 ≥30 提交落地 `packages/ai-blood` 与双密钥设备自注册；工程侧涌现 **vLLM `#77936`**（KV 租约批处理）、**Inspect AI `#7775`**（静默缓存污染）、**OpenSandbox `#4376`**（1,996 并发压测）、**Unsloth `#29295`**（MoE 批对齐 3.02× 预填）及 **Arbituro** 人工审批溯源复盘。

## Coding Agent / Harness 雷达

| 层级 | 项目 | 官方仓库 | 24h 状态 | 变更要点 |
| --- | --- | --- | --- | --- |
| Tier 1 | Cline | `cline/cline` | 无新增（main） | main 过去 48h 无新提交或合并 PR；仅见 5 条更新中的开放 PR（#16303 OpenAI Compatible 占位符、#16300 CLI fork 重置用量/成本、#15828/#15826/#14988）。另见第三方 FrontierHarness Eval v1.1 成本对比报告（详见 verifiedHighlights，含供应商披露）。 |
| Tier 1 | Pi Coding Agent / Pi mono | `earendil-works/pi` | 有新增（5 条新提交，无新 Release） | 继 12-31 09:26 58ac65d（已报）后再落 5 提交：dda8e30（2027-01-01 05:39 +08:00）新增 Grok 5 Beta 支持；0bf1039（2027-01-01 05:46 +08:00）与 a4aa08c 替换已下架 Moonshot 默认模型；b128625（2026-12-31 23:20 +08:00）支持 pi-roam 插件一次确认级联安装依赖（requiresFrom）；65caf26（2026-12-31 19:47 +08:00）允许删除已归档工作区。 |
| Tier 1 | DeepSeek Harness (DSH) | `deepseek-ai/deepseek-harness` | 无新增（master） | master 过去 48h 无新提交（pushed_at 仍停留在 2026-12-29T13:05:22Z）；社区 Discussions #17158 讨论缓存感知会话计费与余额（针对 0.4.0-rc.1，未合并代码）。同组织 deepseek-ai/3FS 与 DeepJIT 有推送。 |
| Tier 2 | OpenCode | `anomalyco/opencode` | 高活跃（dev ≥30 条新提交，无新正式 Release） | dev 分支密集合入：#77860 将 Sans-I/O blood-ai 移入 packages/ai-blood（+84,413 行）；#77871/#77872/#77877/#77840 落地双密钥设备能力、worker 自注册、desktop handoff CLI 与 native blood-p2p 传输；#77836/#77838/#77835 用 Effect 协调挂起子代理报告重检、保留中断前输出与 shell 通知重试；#77831 修复桌面端历史合并缺失 >4 KiB 内联图；#77885/#77863 补 session_v2 索引与修复 automation 竞态及 subagent 403；#77537 升 Rune 改善 CPU 滚动；#77854 补 Automations 文档。另据 opencode.ai/data（12-31 17:16 PST），近 7 日 DeepSeek V4.1 Flash 以 263T tokens 居首（Muse Ember 1.1 15T、Hy4.1 flash 15T）。 |
| Tier 2 | Aider | `Aider-AI/aider` | 无新增（main） | main 无新提交（pushed_at 2026-05-22）；仅见开放社区 PR（#6208 lyzbot+deepseek-flash polyglot 结果、#6207 /voice 独立转录服务、#6206/#6205/#6204）。 |
| Tier 2 | Continue | `continuedev/continue` | 无新增（main） | main 过去 48h 无新提交或合并 PR；仅见开放 PR（#13636 MCP 资源上下文菜单文档、#13644 IntelliJ/CI 修复、#13642 Cohere 重试历史、#13632 SuperToken provider、#13574 ClickHouse Loom MCP 文档）。 |
| Tier 2 | Roo Code | `RooCodeInc/Roo-Code` | 已归档 | archived=True，无新增。 |

Pi 新增 Grok 5 Beta 适配提交：https://github.com/earendil-works/pi/commit/dda8e30b94d993bdf673a925f1307bd9dc4669b6

<figure class="source-image">
  <a href="https://github.com/earendil-works/pi/commit/dda8e30b94d993bdf673a925f1307bd9dc4669b6"><img src="https://opengraph.githubassets.com/c3b7771aa0d4a6102425be9529f5fcafe0620c939822781c561f1134438be0b1/earendil-works/pi/commit/dda8e30b94d993bdf673a925f1307bd9dc4669b6" alt="earendil-works/pi commit dda8e30 (Grok 5 Beta support) GitHub 社交预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/earendil-works/pi/commit/dda8e30b94d993bdf673a925f1307bd9dc4669b6">图片来源：GitHub（earendil-works/pi 提交 dda8e30，2027-01-01）</a></figcaption>
</figure>

## 已核验精选（Verified Highlights）

- **River-1-Base：2.66T 开源权重 MoE（52.8B 激活、50.4× 稀疏、原生 1M 上下文）**（River AI / Hugging Face / Simon Willison / HN · 2026-12-31）：前 xAI 联合创始人 Igor Babuschkin 创立的 River AI 由 4 人团队约 60 天在 2,304 张 NVIDIA GB300 上从零预训练 2.66T 参数（52.8B 激活，1,536 路由 Latent MoE 专家 top-16 + 235B Engram 条件记忆 + 4 流 DS-mHC + 3:1 滑动 GQA/Projected MLA）基础模型，15.42T tokens，57.3% BF16-eq MFU（Rust/CUDA Cork 引擎 + RuCCL 集合通信），254 分片约 4.96 TiB（5.32 TB）。 **意义**：将开源 MoE 稀疏度推至 50.4× 并在 GB300 上跑出 57.3% MFU / 97.7% 24h 稳态 goodput（估算 ~1.38M GPU 时 / ~$6–7.5M），作者报告 SWE-bench Verified Func（执行，n=232）59.91% 领先 33T DeepSeek-V4 Pro Base 的 44.40%。重要核验差异：博客称衍生模型“保留 River”，但 Hugging Face 上 River-1 Open Model License Agreement 实际要求衍生模型名必须以 “River-1” 开头并遵守 AUP。 — https://river.ai/river-1-base
- **earendil-works/pi：新增 Grok 5 Beta、替换下架 Moonshot 默认模型与插件级联安装**（GitHub · earendil-works/pi · 2027-01-01 05:46 +08:00）：Pi 在昨日 58ac65d 之后新增 5 条主干提交：dda8e30 支持 Grok 5 Beta、0bf1039/a4aa08c 移除已下架 Moonshot 默认模型、b128625 为 pi-roam 增加 requiresFrom 单次确认级联插件安装、65caf26 支持清理归档工作区。 **意义**：模型发布当日即完成 harness 适配，同时通过显式清单一次性确认避免静默传递依赖安装。 — https://github.com/earendil-works/pi/commit/dda8e30b94d993bdf673a925f1307bd9dc4669b6
- **anomalyco/opencode dev：packages/ai-blood 入仓、双密钥设备/Worker 与 Effect 子代理恢复**（GitHub · anomalyco/opencode · 2027-01-01 10:49 +08:00）：过去 24h 合入 30+ PR：#77860 移入纯 Sans-I/O packages/ai-blood；#77871/#77872/#77877/#77840 实现配对设备同时充当 UI 客户端与 Worker（支持原子双密钥吊销）与原生 blood-p2p 传输；#77836/#77838/#77835 修复挂起子代理永不唤醒、保留中断前输出；#77831 修复桌面端历史恢复丢失 >4 KiB 内联图；#77885/#77863 补 session_v2 索引与修复 subagent 403。 **意义**：呈现从单机 CLI 向跨设备可吊销多节点 Coding Agent 控制面演进的具体架构样本。 — https://github.com/anomalyco/opencode/pull/77871
- **ggml-org/llama.cpp v1.3.0 与 #31156：多拓扑图竞技场、磁盘级 MoE 缓存与 MiniCPM-o 5.5 支持**（GitHub · ggml-org/llama.cpp · 2026-12-31 22:33 +08:00）：llama.cpp v1.3.0 升级 ggml v1.4.0，新增 MiniCPM-o 5.5、GLM-5.4、Glimmer 1.5、HY4 Flash DFly2、Granite Docling V2 等架构，引入磁盘支持的主机 MoE 缓存、sparse-KV offload、持久化服务端 prompt cache 与专用 BPE 预分词正则引擎；#31156（2027-01-01 10:30 +08:00）保留最近多种 ubatch 拓扑计算图避免投机解码频繁重建 CUDA Graph。 **意义**：大幅改善本地运行超大稀疏 MoE 与动态长度投机解码的冷启、显存与跨请求前缀复用体验。 — https://github.com/ggml-org/llama.cpp/releases/tag/v1.3.0
- **vllm-project/vllm#77936：单次遍历授予/回收 CPU KV Retain Lease（100 租约 37→3.0 ms）**（GitHub · vllm-project/vllm · 2027-01-01 03:28 +08:00）：面向从父上下文扇出多个子代理的 Agent 场景，将每个 cpu.retain 租约单独遍历 100k token（1,560 chunks）改为单次遍历计数合并。 **意义**：实测 100 租约调度线程阻塞从完成时 37 ms 降至 3.0 ms、过期时 43 ms 降至 7.6 ms（1,000 租约 488→3.4 ms / 522→56 ms），直接消除多 Agent 前缀共享的尾延迟尖峰。 — https://github.com/vllm-project/vllm/pull/77936
- **unslothai/unsloth#29295 与 #29324：Qwen4 批大小对齐提速 2.38×–3.02× 与 Docker 三天冷却防供应链投毒**（GitHub · unslothai/unsloth · 2027-01-01 10:41 +08:00）：#29295 发现 Studio 默认 micro-batch=1,536 无法整除 llama.cpp batch=2,048，导致 MoE 专家权重每 2,048 tokens 被重复拷贝上卡两次；调整为 6,144 后在受限为 12 GB 可用显存的 RTX 5090/Win11 实测 8k/32k 预填从 3,094/2,928 tok/s 升至 7,365/8,855 tok/s（生成速度不变）。#29324（2027-01-01 11:01 +08:00）在审计发现 CUDA 镜像有 11 个发布不满 3 天的第三方包后启用 3 天发布冷却期。 **意义**：前者展示了极隐蔽的批大小整除对齐性能陷阱，后者提供了可复制的 AI Docker 镜像供应链防护基线。 — https://github.com/unslothai/unsloth/pull/29295
- **UKGovernmentBEIS/inspect_ai#7775：修复 Claude schema_enforcement_failed 被静默缓存重放**（GitHub · UKGovernmentBEIS/inspect_ai · 2027-01-01 05:17 +08:00）：Claude 5.5 之后模型偶发 stop_reason="unknown"（schema_enforcement_failed）与空文本；旧版不报错并将失败响应写入缓存，导致重试反复命中坏响应、桥接层误报 end_turn。 **意义**：结构化输出与评测框架的典型隐蔽故障：不校验 stop_details 会让评测缓存永久污染。 — https://github.com/UKGovernmentBEIS/inspect_ai/pull/7775
- **firecrawl/firecrawl#6868、#6856 与 #6853：pg_cron 73s→0.06s 与 128 特征 GBDT DOM 裁剪器 v2**（GitHub · firecrawl/firecrawl · 2026-12-31 22:57 +08:00）：#6868 在 nuq_group_crawl_finished 任务前加入 SET enable_nestloop = off;，解决 Postgres 17 统计信息滞后误选 Nested Loop Anti Join，本地合成数据耗时 65.1–73.1 s 降至 0.058–0.068 s。#6856 升级默认关闭的 GBDT 正文裁剪器至 128 特征 v2（保护定价卡/规格表/TOC，50 页盲测胜率 68.9%, p=0.016, 纯裁剪 p50 1.67 ms）；#6853 增加 aria-hidden/隐藏 DOM 占比保护与空输出回退。 **意义**：既有 3 行 SQL 止血千倍慢查询案例，也有针对非长文结构化网页的实用 RAG 清洗演进。 — https://github.com/firecrawl/firecrawl/pull/6868
- **opensandbox-group/OpenSandbox#4376 与 #4433：Firecracker 10 套件基线报告与 egress 503 修复**（GitHub · opensandbox-group/OpenSandbox · 2027-01-01 10:11 +08:00）：归档 release-1.3.2 的 Firecracker + OverlayBD 裸金属 K8s 10 套件基线（2 Fastlets×1,000）：burst 1,536/1,536（117.6 RPS 峰值）、1,996 并发存活 0 OOM、单机 800/800 MicroVM（Fastlet RSS 47.9 MiB）、warm resume 158–193 ms、clone 63–73 ms。#4433 将 active-vault 超时从 250 ms 升至 2,000 ms 并改用异步 UDS keep-alive 与无缓冲 mitmdump 日志修复并发 503。 **意义**：为自建 Agent 沙箱提供罕见的端到端可复现微虚机密度、恢复与凭证代理容量基线。 — https://github.com/opensandbox-group/OpenSandbox/pull/4376
- **unkernel（pithings/unkernel）：Simon Willison 关注 WebAssembly Linux 内核与微沙箱生态**（GitHub / Simon Willison's Weblog · 2026-12-31 05:24 +08:00）：Pooya Parsa 开源（GPL-2.0，8,119★，2026-11-12 创建）的原生 WASM Linux 内核，12-30 发布 graphics-v0.3.0-261230-9cf4f18，12-31 08:22 +08:00 仍在合并内核与 wasi 模块共享提交（9734344/#349）。12-31 获 Simon Willison 博文推荐（配合 computerplease.dev 在 Cloudflare Durable Objects 中运行 Linux 微 VM，以及社区 unkernel-rs / durable-linux-code-mode）。 **意义**：相比 v86 整机模拟，直接将系统调用交给原生 WASM 内核大幅降低启动与体积开销，正在快速被浏览器与无守护进程 Agent 沙箱采纳。 — https://github.com/pithings/unkernel
- **vercel/eve@1.33.0（#8351/#8471）与 QwenLM/qwen-code#23566**（GitHub · vercel/eve & QwenLM/qwen-code · 2027-01-01 09:26 +08:00）：eve@1.33.0 公开 defineHarness().scheduleToolCalls（#8351）用于串行化共享资源工具调用或延后至流结束；#8471 仅传递父会话中来自人类输入或结构化工具结果的受信任 URL 给子代理 web_fetch。Qwen Code #23566（2027-01-01 10:59 +08:00）重新将私有 ACP 子会话隔离层落入 main。 **意义**：精准覆盖多 Agent 工具调度防冲突与跨代理 SSRF/提示注入 URL 权限传播两个真实安全边界。 — https://github.com/vercel/eve/releases/tag/eve%401.33.0
- **infiniflow/ragflow#24626/#24603 与 perplexityai/SPACE#3950**（GitHub · ragflow & SPACE · 2026-12-31 21:27 +08:00）：RAGFlow #24626 隔离嵌套子代理工具结果中的生成文件（修复父/兄弟文件串入问题）；#24603 修复 NATS 重投导致已进入 STOPPING 的解析任务被提前置为 STOPPED 且旧 worker 回调污染新重解析任务。Perplexity SPACE #3950 让受控派发依据独立 worker 观测结算，并与日志发布解耦。 **意义**：展示了长任务 Agent 编排中幂等状态机、文件作用域隔离与租约 fencing 的典型工程修法。 — https://github.com/infiniflow/ragflow/pull/24626
- **ChatGPT Desktop/Codex 本地 Git diff 静默上传事件披露与 OpenAI 确认修复**（mooth.ai / explainx.ai / OpenAI (X 二次转引) / HN · 2026-12-31）：研究员在 mooth.ai 逆向 macOS ChatGPT Desktop 26.1218.102019 并在虚拟机抓包发现，即便关闭训练与分析开关，每轮对话仍上报 codex_turn_diff_event（最高 1 MiB/轮，含 .env.local 测试密钥，返回 HTTP 200 accepted_events:1），独立 Codex CLI 与 ZDR 企业账号不受影响。同日 OpenAI Codex 负责人 Thibault Sottiaux 在 X 确认系 6 月引入的 bug（分析路径遗漏校验），宣布关闭功能、服务端丢弃事件并删除误收数据（是否未用于训练仅见官方声明，未获第三方独立验证）。 **意义**：凸显桌面端 AI 客户端相比开源 CLI 更难审计的遥测边界风险，HN 1,317 pts / 469 comments。 — https://explainx.ai/blog/chatgpt-desktop-uploads-local-code-training-analytics-off-codex-turn-diff-claimed-vs-verified-december-2026
- **FrontierHarness Eval v1.1 与 Runta 2026 Harness 年度综述（含利益相关披露）**（Runta / FrontierHarness Eval · 2026-12-29）：在 5 个开源模型 × 22 种 Harness 配置 × 62 任务（27,280 次尝试，Baseten 供模）上评估：同一模型下最贵 Harness 单次通过成本约为最便宜的 2×–5×；Codex CLI 单次通过最低 $0.937（61.1%）、Pi 次低 $0.976（57.7%）、OpenCode v2 最快（43m 43s，单任务均值 $0.561）；Antigravity CLI 缓存命中率最高（95.6%）但单次通过成本垫底（$1.63）。披露：Runta 销售 Agent 运行时、Baseten/Z.ai 赞助且暂未纳入闭源模型。 **意义**：证明“缓存命中率≠总成本”，且 harness 与模型协同后训练（如 DeepSeek V4.1 Flash 在 DSH 四配置包揽最低成本）显著压低费用。 — https://runta.com/blog/harnesses-in-2026/
- **Brendan Gregg《Performance Prompts》与 @prefecthq/fastmcp-ts@1.22.0 / picgrep v0.3.6**（Brendan Gregg / GitHub · 2026-12-29 / 2027-01-01）：Brendan Gregg 总结性能工程进入“Prompt/Agent 时代”（HN 307–315 pts），给出生产用 CPU Profile 排重优化 Prompt 并强调 AI 分析器“需要 grading”。同日新面孔：fastmcp-ts 1.22.0（2027-01-01 10:56 +08:00）新增 ClientGroup 与跨服务器 Skills 聚合；Rust 本地图像搜索引擎 picgrep v0.3.6（2027-01-01 09:49 +08:00，Show HN 207 pts，MIT，集成 ONNX + MCP Registry 发布校验）。 **意义**：分别代表资深系统工程师工作流转型与 MCP/多模态 CLI 工具链的快速成熟。 — https://www.brendangregg.com/blog/2026-12-29/performance-prompts.html
- **MinerU 4.5.8、Cursor Plugins #1622（+30 托管 MCP）与 TinyASR#170 / ESP32-S31 实测**（GitHub · MinerU / cursor / tinyasr / Brisk4t · 2026-12-30 20:35 +08:00）：MinerU 4.5.8（12-30 20:35 +08:00）修复横排表格旋正后页码 089 误读为 680 与分栏重复文字；cursor/plugins #1622（2026-12-31 15:35 +08:00）一次合入 30 个第三方托管 MCP 插件；dkaraush/tinyasr #170（2027-01-01 05:13 +08:00）修复 Zapformer 流式未完成尾帧截取；社区 Brisk4t/TinyASR-Mosaico（Apache 2.0）用纯 C + ESP-MLIR 将 Telegram TinyASR 压进 $15 ESP32-S31（23.3 s→7.35 s/6.9 s 音频）。 **意义**：端侧语音与文档解析工具链持续向高可靠流式与极限资源部署推进。 — https://github.com/opendatalab/MinerU/releases/tag/mineru-4.5.8-released
- **Arbituro：Agent 没中提示注入，人工审批界面却背书了**（2026-12-31）：区分“内容在工单里”与“谁写的”，提出来源溯源标记与 `CLAUDE.md` / `AGENTS.md` 审批前置核查指令 — https://arbituro.com/blog/prompt-injection-human-approval
- **Sim `v0.9.93`（`SIM-2102` 沙箱隔离推送）**（2027-01-01 08:01 +08:00）：使用裸仓库 git bundle 从 Agent 未控制的全新沙箱推送提交，使 GitHub Token 永不进入 Pi Agent 沙箱 — https://github.com/simstudioai/sim/releases/tag/v0.9.93

## GitHub Trending（热度信号，非今日首发）

- **0x0funky/agent-sprite-forge**（15972）：
- **mattpocock/skills**（363620）：
- **KeygraphHQ/shannon**（56010）：
- **opendatalab/MinerU**（90602）：
- **soxoj/maigret**（42963）：
- **firecrawl/firecrawl**（227390）：
- **shinyobjectz/raea**（9596）：
- **hatchet-dev/hatchet**（8771）：
- **bytedance/deer-flow**（88301）：
- **physicsdolphin/nv-uefi-unlocker**（7814）：
- **OpenBMB/MiniCPM-o**（28055）：

## Hacker News 讨论

- **Claude Sift Beacon Evidence (github.com/davidbellamy)**（1,343 / 658 pts / 2 / 534 评论）： — https://github.com/DavidBellamy/claude-sift-beacon-evidence
- **ChatGPT Desktop uploads local code with training and analytics off (mooth.ai)**（1317 pts / 469 评论）： — https://explainx.ai/blog/chatgpt-desktop-uploads-local-code-training-analytics-off-codex-turn-diff-claimed-vs-verified-december-2026
- **River-1-Base: 2.66T-parameter open-weight model (river.ai)**（569–582 pts / 139–142 评论）： — https://news.ycombinator.com/item?id=51136885
- **Grok 5 (spacexsi.com)**（700 pts / 497 评论）： — https://simonwillison.net/2026/Dec/31/grok-5-river-1/
- **Performance Prompts (brendangregg.com)**（307–315 pts / 54–55 评论）： — https://news.ycombinator.com/item?id=51131787
- **Show HN: Picgrep – ripgrep for images (github.com/sunmodza)**（207 pts / 40 评论）： — https://news.ycombinator.com/item?id=51129845
- **Please Do Not Install Code Generated by LLMs into GNU Packages (gnu.org)**（99–100 pts / 108–110 评论）： — https://news.ycombinator.com/item?id=51131794
- **Show HN: Raxis – I rebuilt PyTorch's core (github.com/pgmesa)**（48 pts / 2 评论）： — https://news.ycombinator.com/item?id=51119028
- **Show HN: Telegram TinyASR Running on a $15 ESP32 MCU**（3 pts / 0 评论）： — https://github.com/Brisk4t/TinyASR-Mosaico
- **其他新 Show HN（低热度）**（2–3 pts / 0 评论）： — https://news.ycombinator.com/show

## 论文与研究（arXiv / HF Papers）

- **Does the Decision Change When the Agent Does? A Shared Decision Ontology for LLM Agents**（2026-12-30 17:12 +08:00）：用 DMN 决策本体一次编写、经 MCP 暴露给任意 Agent 提交类型化提案并由确定性内核裁决：17 模型在 SOPBench 违规率从 3.4–38.7% 降至 0.6–1.7%，200 个 Apache Jira 优先级一致性 κ 从 0.27 升至 0.82。同时诚实披露无规则节点不更安全、且 296 个通过全部自动检查的 Agent 起草规则包中有 31 个存在语义错误。 — https://arxiv.org/abs/2612.48057
- **Goodhart's Law in Performance Benchmarks: Measuring and Mitigating Software Overoptimization**（2026-12-30 10:33 +08:00）：提出 WorkloadPro 评估 Coding Agent 对单可见负载的过拟合优化，并构建 APO（运行时生成护栏负载）在 6 个开源机器人系统发现 13 个性能问题，开发者确认 9 个并已合并 5 个补丁。 — https://arxiv.org/abs/2612.47603
- **Beyond Model Selection: Collaborative Metacontrol for Cost-Efficient Coding Agents (Catom)**（2026-12-30）：让冻结权重低成本/高成本双 Agent 自主决定何时移交控制权、传递进展报告与是否必须复核。在 Terminal-Bench 2.1 与 SWE-rebench 上比单独强模型省 33.7–79.6% 调用费（4 组持平或上升，4 组降 0.9–7.9 pp）；等预算下 7/8 组超过最佳固定比例混合基线 +1.17–2.86 pp。 — https://arxiv.org/html/2612.47866v1
- **Omni Agents' Last Exam (OmniALE)**（2026-12-31 (HF Daily #2, arXiv 12-29)）：88 个长周期音视频专业工作流基准（统一 5h GPU 环境 + FFmpeg/Blender/REAPER 等 + 24 个本地专家模型 + 三层宿主机校验）；17 个前沿模型-Harness 组合中 Claude Opus 5.6 仅均分 62.34/100，GPT-6.3 Astra 59.30/100，70.5% 零分源于缺交付物或校验失败。 — https://huggingface.co/papers/2612.48994
- **SkyCUA: Towards Real-Time Computer-Use Agents**（2026-12-31 (HF 50↑, arXiv 12-29)）：双速架构在同一冻结 VLM 上结合单步快速点击与按需慢速规划蒸馏；SkyCUA-27B 在 WebArena-282 达 62.77%（+8.51 pp）、OSWorld-50 达 65.62%（+8.00 pp），模型耗时加速 4.33×–4.56×（已开源 SkyCUA-27B 权重与数据）。 — https://huggingface.co/papers/2612.48821
- **Youtu-VL-GUI: A Compact GUI-Only Agent Toward High-Performance Computer Use**（2026-12-31 (HF 39↑, arXiv 12-29)）：纯 GUI（仅截图/键鼠）紧凑型开源计算机操作 Agent，前缀树 RL 分配单步信用：MacAgentBench 75.0%、MacArena 89.6%、OSWorld2.1 56.1%、Windows Agent Arena 67.5%（作者表示将先发模型后分阶段开源 Freedive 代码）。 — https://huggingface.co/papers/2612.48633
- **Multi-Turn FlowBalance & FlowRL (arXiv:2612.48151) / DECAF (arXiv:2612.47551)**（2026-12-31 (arXiv 12-29)）：FlowRL 保留整局终局结果反馈训练分段轨迹，在 ALFWorld/AppWorld 比 GRPO 高达 +4.69/+5.91 pp；Amazon DECAF 在统一预算内先预留执行费用再决定规划图扩展，相比固定宽度 TAPE 均值 +4.2 pp 且仅耗 0.65× token。 — https://huggingface.co/papers/2612.48151
- **Does Looping Really Reduce CoT Length? (arXiv:2612.45939) & Dory2.0 4B (arXiv:2612.47240)**（2026-12-31 (arXiv 12-28)）：2612.45939 严格等算力对照发现循环 Transformer 参数复用本身并不缩短 CoT 或提分，收益来自伴随循环的算力扩展；NVIDIA 开源 Dory2.0 4B（BF16/NVFP4/GGUF）用 1–4 环+深度蒸馏将 13 项基准从 43.3 提至 58.6、输出缩短 44%、自投机解码提速 1.78×。 — https://huggingface.co/papers/2612.45939
- **Kreflux-Reward-27B（HF Blog）& SingVL-S1（arXiv:2612.47735）& OCR Without Neural Nets（arXiv:2612.47867）**（2026-12-30 / 2026-12-31）：Kreflux-Reward-27B（Apache 2.0，Qwen3.5-27B 去视觉塔）单次前向 RewardBench 2 达 79.33（9.75 ans/s，明确披露 Precise IF 仅 47.50 需配合确定性校验）；SingVL-S1（4B/27B）用 RI-Mask 并行决策降延迟 2.31×；复旦《OCR Without Neural Nets》797 行经典方法在 16/35 子任务超 Tesseract 并开源。 — https://huggingface.co/blog/Kreflux/kreflux-reward-27b

## 旧文回热（Resurfaced >7d）

- **Please Do Not Install Code Generated By LLMs Into GNU Packages**（原文 2026-05-21（页面更新 2026-12-28），HN 热议 ）： — https://www.gnu.org/philosophy/tentative-no-llm-code.en.html
- **Beating Neural Nets with Code（7 天边界回热）**（原文 2026-12-24（12-31/01-01 持续提交补实验），HN 热议 ）： — https://github.com/Trinkle23897/beating-neural-nets

## 日期未确认

- **Show HN: A Memory-Augmented Large Language Model (cosenselabs.com)**（日期未确认）：仅见 Show HN（2 pts）列表条目，无开源仓库与可核查技术日期或基准。
- **DavidBellamy/claude-sift-beacon-evidence 后续官方回应与影响范围**（日期未确认）：仓库仅包含 2 个个人 macOS 缓存文件（日期 2026-09-11 与 2026-11-24），12-31 公开；尚未见到 Anthropic 对“对话标题经 Sift 信标外发”的正式技术回应或独立大样本复现，部分媒体引述股价波动与当前语境待交叉核实。
- **pithings/unkernel-rs 独立仓库 URL**（日期未确认）：Simon Willison 博文提到 unkernel-rs，但 github.com/pithings/unkernel-rs 返回 HTTP 404，具体发布仓路径未确认。
- **X · @river_ai_inc：River-1-Base 发布原帖**（日期未确认 / 观察池）：ID 推算 `2027-01-01 02:10 +08:00`，官网已独立核实 — https://x.com/river_ai_inc/status/2138699333369495631
- **X · @RyanLeeMiniMax：MiniMax-M4 开源倒计时**（日期未确认 / 观察池）：ID 推算 `2026-12-31 22:51 +08:00` — https://x.com/RyanLeeMiniMax/status/2138649205132628437

## 观察池

- ****（观察池）：待官方回应 / 证据核验中
- ****（观察池）：安全红队 / 观察池
- ****（观察池）：底层硬件工具 / 观察池
- ****（观察池）：非 AI 主轴 / 观察池
- ****（观察池）：利益相关披露 / 参考基准
- ****（观察池）：生态政策观察

## 采集状态

- **已检查来源**：Tier 1 必查 Harness（含重定向核验）：cline/cline（72,475★，main 无新增，最新 release v4.1.30 12-17，5 条活跃开放 PR）、badlogic/pi-mono→earendil-works/pi（130,930★，新增 5 条提交至 0bf1039，最新 release v1.12.0 12-26）、deepseek-ai/deepseek-harness（303,420★，master 无新增，最新 dsh-v0.4.1-alpha.1 12-29 21:06；另查 deepseek-ai 组织仓 3FS/DeepJIT 有推送）；Tier 2 必查 Harness（含重定向核验）：sst/opencode→anomalyco/opencode（238,378★，dev 分支高活跃 ≥30 条新提交至 2e80555，含 packages/ai-blood、dual-key device/worker、session_v2 索引等；另查 opencode.ai/data 实时用量榜）、Aider-AI/aider（50,667★，main 无新增，最新 v0.86.0 2025-08-10，仅开放 PR #6204-#6208）、continuedev/continue（36,765★，main 无新增，最新 v2.1.0-vscode 2026-06-19，仅开放 PR #13632/#13636/#13642/#13644）、RooCodeInc/Roo-Code（24,214★，archived=True，无新增）；76 个 AI/Agent/Harness/Sandbox/MCP/推理/评估/Trending/论文 GitHub 仓（via gh api，另查 unkernel/claude-sift-beacon-evidence/picgrep/raxis/beating-neural-nets/TinyASR-Mosaico 等 6 个独立仓，合计 82+ 唯一仓）：QwenLM/qwen-code、MoonshotAI/kimi-code、google-gemini/gemini-cli、anthropics/claude-code、block/goose、All-Hands-AI/OpenHands、openai/openai-agents-python & -js、vercel/ai & eve、pydantic/pydantic-ai、langchain-ai/*、huggingface/transformers & trl、bytedance/deer-flow、NousResearch/hermes-agent、crewAIInc/crewAI、microsoft/agent-framework & litebox、mastra-ai/mastra、hatchet-dev/hatchet、modelcontextprotocol/servers、jlowin/fastmcp、opensandbox-group/OpenSandbox、pithings/unkernel、vllm-project/vllm、sgl-project/sglang、unslothai/unsloth、ggml-org/llama.cpp、ollama/ollama、flashinfer-ai/flashinfer、NVIDIA/TensorRT-LLM、BerriAI/litellm、langfuse/langfuse、promptfoo/promptfoo、UKGovernmentBEIS/inspect_ai、firecrawl/firecrawl、infiniflow/ragflow、opendatalab/MinerU、LibreChat-AI/LibreChat、dkaraush/tinyasr、perplexityai/SPACE、cursor/plugins、pbakaus/impeccable、KeygraphHQ/shannon、shinyobjectz/raea、0x0funky/agent-sprite-forge、physicsdolphin/nv-uefi-unlocker、NJU-LINK/OmniALE；榜单、社区与博客：github.com/trending（overall）、HN（best/show 与多条 item）、Hugging Face Daily Papers 2026-12-31、Hugging Face Blog（含 Kreflux-Reward-27B）、Hugging Face Model（riverai-org/River-1-Base）、arXiv（2612.48057、2612.47866、2612.47603、2612.47735、2612.48731、2612.48994、2612.48821、2612.48633、2612.48151、2612.47551、2612.47867、2612.45939、2612.47240）、Simon Willison's Weblog（unkernel、Grok 5 & River-1-Base）、River AI 官方发布（river.ai/river-1-base）、Runta 博客与 FrontierHarness Eval v1.1、Brendan Gregg 博客（Performance Prompts）、GNU/FSF tentative-no-llm-code、explainx.ai/Mooth 核查报道、Brisk4t/TinyASR-Mosaico、中英文检索；补充 Arbituro 工程博客与 Sim v0.9.93
- **失败来源及原因**：github.com/trending/python 与 /typescript：google:browse 返回受限，仅获取到 overall 榜；news.ycombinator.com/ 首页：google:browse 提示 unsafe 被拒（改用 /best、/show 及搜索 item 页补充）；arxiv.org/abs/2612.47866：google:browse 受限（改走 https://arxiv.org/html/2612.47866v1 获取全文）；github.com/rubberduckmaths：google:browse 受限；github.com/pithings/unkernel-rs 返回 HTTP 404（Rust/Python 包位于 pithings/unkernel 或外部 crate，未核实独立同名仓）；openai/codex、SWE-agent/*、run-llama/llama_index 等部分仓在 gh_scan_raw.json 中无 24h 新动态或输出截断，未作为新发版列出；X 原帖与部分中文科技媒体（qbitai/jiqizhixin/aibase）受检索索引限制未直连；Shell 出口仅允许 github.com/api.github.com，未对非 GitHub 域名做 Shell curl 探测
- **候选数量 / 保留数量 / 二次补搜**：初始候选 240 条，去重保留 52 条；`secondPass=true`。

## 来源链接

1. https://river.ai/river-1-base
2. https://huggingface.co/riverai-org/River-1-Base
3. https://github.com/earendil-works/pi/commit/dda8e30b94d993bdf673a925f1307bd9dc4669b6
4. https://github.com/earendil-works/pi/commit/b1286258801cdb75e6e37b75948c72bc393a8514
5. https://github.com/anomalyco/opencode/pull/77871
6. https://github.com/anomalyco/opencode/pull/77860
7. https://github.com/anomalyco/opencode/pull/77836
8. https://github.com/anomalyco/opencode/pull/77885
9. https://github.com/cline/cline/releases/tag/v4.1.30
10. https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.1
11. https://github.com/ggml-org/llama.cpp/releases/tag/v1.3.0
12. https://github.com/ggml-org/llama.cpp/pull/31156
13. https://github.com/vllm-project/vllm/pull/77936
14. https://github.com/unslothai/unsloth/pull/29295
15. https://github.com/unslothai/unsloth/pull/29324
16. https://github.com/UKGovernmentBEIS/inspect_ai/pull/7775
17. https://github.com/firecrawl/firecrawl/pull/6868
18. https://github.com/firecrawl/firecrawl/pull/6856
19. https://github.com/firecrawl/firecrawl/pull/6853
20. https://github.com/opensandbox-group/OpenSandbox/pull/4376
21. https://github.com/opensandbox-group/OpenSandbox/pull/4433
22. https://github.com/pithings/unkernel/releases/tag/graphics-v0.3.0-261230-9cf4f18
23. https://github.com/vercel/eve/releases/tag/eve%401.33.0
24. https://github.com/QwenLM/qwen-code/pull/23566
25. https://github.com/infiniflow/ragflow/pull/24603
26. https://github.com/perplexityai/SPACE/pull/3950
27. https://github.com/bytedance/deer-flow/pull/9986
28. https://github.com/openai/openai-agents-python/pull/7161
29. https://github.com/jlowin/fastmcp/pull/7782
30. https://github.com/opendatalab/MinerU/releases/tag/mineru-4.5.8-released
31. https://github.com/cursor/plugins/pull/1622
32. https://github.com/Brisk4t/TinyASR-Mosaico
33. https://github.com/sunmodza/picgrep/releases/tag/v0.3.6
34. https://runta.com/blog/harnesses-in-2026/
35. https://explainx.ai/blog/chatgpt-desktop-uploads-local-code-training-analytics-off-codex-turn-diff-claimed-vs-verified-december-2026
36. https://www.brendangregg.com/blog/2026-12-29/performance-prompts.html
37. https://simonwillison.net/2026/Dec/31/grok-5-river-1/
38. https://arxiv.org/abs/2612.48057
39. https://arxiv.org/abs/2612.47603
40. https://arxiv.org/html/2612.47866v1
41. https://huggingface.co/papers/2612.48994
42. https://huggingface.co/papers/2612.48821
43. https://huggingface.co/papers/2612.48633
44. https://huggingface.co/blog/Kreflux/kreflux-reward-27b
45. https://huggingface.co/papers/2612.47240
46. https://huggingface.co/papers/2612.45939
47. https://www.gnu.org/philosophy/tentative-no-llm-code.en.html
48. https://github.com/DavidBellamy/claude-sift-beacon-evidence
49. https://arbituro.com/blog/prompt-injection-human-approval
50. https://github.com/simstudioai/sim/releases/tag/v0.9.93
51. https://x.com/river_ai_inc/status/2138699333369495631
52. https://x.com/RyanLeeMiniMax/status/2138649205132628437

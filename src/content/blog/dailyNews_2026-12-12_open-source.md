---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-12T00:00:00+08:00"
updatedAt: "2026-12-12T11:15:54+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "Open-sourcing Infire: Lessons from building an inference engine in Rust"
featuredUrl: "https://blog.cloudflare.com/open-sourcing-infire/"
featuredSummary: "Cloudflare 开源 Rust + CUDA 推理引擎 Infire（Apache-2.0），复盘基于 Mooncake RDMA 的 Prefill/Decode 分离实测（p90 TPOT 降约 3 倍，Kimi K2.7 Code 高并发对比 SGLang 0.5.18 预填充快约 44%、解码快约 14%），并坦陈因模型迭代速度与 Agent 工具循环瓶颈转向押注 vLLM/SGLang 开源生态。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-11 22:00 +08:00"
featuredTags: ["Inference","Rust","CUDA","Open Source","HN"]
featuredImage: "https://blog.cloudflare.com/_emdash/api/media/file/01M9EA2KRJAMD7JVSNAS3FBEEX.png"
featuredImageAlt: "Cloudflare 技术博客《Open-sourcing Infire: Lessons from building an inference engine in Rust》配图，展示围绕 GPU 加速卡、算力节点与网络互联构建的 Rust 推理引擎架构插画"
featuredImageCaption: "图片来源：Cloudflare Engineering Blog（blog.cloudflare.com/open-sourcing-infire）"
tags:
  - "观察池"
  - "较旧背景"
  - "旧文回热"
  - "邻近信号"
  - "日期未确认"
  - "Agent"
  - "Agentic Web"
  - "AI"
  - "Alignment"
  - "Anthropic"
  - "Benchmark"
  - "BitTorrent"
  - "Changelog"
  - "Claude Code"
  - "Cline"
  - "Code Generation"
  - "Codex"
  - "Coding Agent"
  - "Computer Use"
  - "Context Management"
  - "Crush"
  - "CUDA"
  - "Dafny"
  - "Datasets"
  - "Datasette"
  - "Decision Model"
  - "DeepSeek Harness"
  - "Dependencies"
  - "Developer Experience"
  - "Developer Tools"
  - "Ecosystem"
  - "Evaluation"
  - "Fine-Tuning"
  - "Formal Verification"
  - "Gemini CLI"
  - "Generative UI"
  - "GitHub Trending"
  - "Goose"
  - "Governance"
  - "Harness"
  - "Hermes"
  - "HN"
  - "Hugging Face"
  - "Inference"
  - "Infrastructure"
  - "JEPA"
  - "Kubernetes"
  - "KV Cache"
  - "LangGraph"
  - "Lean 4"
  - "llama.cpp"
  - "LLM"
  - "Looped Transformer"
  - "Managed Agent"
  - "Markdown"
  - "MCP"
  - "Memory"
  - "ML Frameworks"
  - "MLX"
  - "Model Routing"
  - "MoE"
  - "Multi-Agent"
  - "Multimodal"
  - "NVFP4"
  - "Open Data"
  - "Open Source"
  - "Open Weights"
  - "OpenAI"
  - "OpenCode"
  - "Papers"
  - "Performance"
  - "Pi"
  - "Plugins"
  - "Policy"
  - "Post-Training"
  - "Privacy"
  - "PTY"
  - "PyTorch"
  - "Quantization"
  - "Qwen Code"
  - "Qwen4"
  - "Radius"
  - "Reasoning"
  - "RL"
  - "ROCm"
  - "Rust"
  - "Sandbox"
  - "Security"
  - "Self-Improvement"
  - "SGLang"
  - "Skills"
  - "Software Engineering"
  - "Sparse Attention"
  - "Speculative Decoding"
  - "SQLite"
  - "Transformers"
  - "TUI"
  - "vLLM"
  - "Vulkan"
  - "Web Agent"
---

## 今日概览

本轮技术扫描窗口为 **2026-12-10 11:00 至 2026-12-12 11:15（Asia/Shanghai，48 小时亮点窗口）**；在昨日（2026-12-11）已收录基线之上，本轮聚焦 **2026-12-11 11:00 之后的新增版本、开源工程复盘、技术论文与社区焦点**，不重复搬运昨日已覆盖条目。Hacker News 讨论与旧文回热按过去 24 小时全量核对，GitHub Trending 采自 **2026-12-12 11:02 +08:00** 实时日榜。

过去 24 小时，开源 AI 与编码 Agent 生态呈现三条清晰脉络：

1. **Tier 1 / Tier 2 编码 Harness 集体迎来实质工程演进**：**DeepSeek Harness (DSH)** 发布 [`dsh-v0.3.0-alpha.1`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-alpha.1)，落地原生 Swift/Windows Computer Use 窗口高亮边框与虚拟指针叠加（`#9808`）、PTC `disableNodeApi` 沙盒开关及 Codex/Claude MCP 导入；**Pi** 发布 [`v1.10.0`](https://github.com/earendil-works/pi/releases/tag/v1.10.0)，将 50K 行抄录渲染耗时从 57 ms 压到 8 ms、新增 `codemode` 延迟命名空间注册并率先接入 `GPT-6.3 Astra`，其原生推理方案 [Radius](https://earendil.com/posts/radius/) 同步在 HN 获 251 分热议；**OpenCode** Rust 客户端发布 [`cli-rs-v0.1.0-preview.6`](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.6)，以四标签浮窗重构子智能体与后台进程调度；**Proton** 开源隐私终端编码 Agent [`Lumo Code`](https://github.com/ProtonLumo/lumo-code)（附 `lumo verify` 哈希链审计与本地 PII 脱敏）。
2. **推理基础设施反思“自研 vs 生态复用”与开源权重分发韧性**：**Cloudflare** 开源 Rust + CUDA 推理引擎 [`Infire`](https://blog.cloudflare.com/open-sourcing-infire/)（Apache-2.0），在展示 Kimi K2.7 Code 对比 SGLang 0.5.18 最高 +44% 预填充与 RDMA 分离降低约 3× p90 延迟的同时，坦率阐明因新模型架构演进太快与 Agent 工具等待占主导而不再强推自研引擎上新模型；**Thinking Machines** 开源循环 MoE 预训练基座 [`Inkling 2 Mini Base`](https://thinkingmachines.ai/news/inkling-2-mini-base/)，**Cloudflare** 同步开源 Qwen4 MoE 多模态决策模型 [`Clef 2`](https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/)；在围绕《TRACE Act》开源 KYC 提案的 HN 千赞大讨论下，去中心化 BitTorrent v2 开源模型永久归档方案 [`OpenFace`](https://github.com/openface-ai/openface/releases/tag/v0.3.0) 冲至 HN 911 分。
3. **验证、门控可靠性与系统自演进成为一线研究焦点**：**AMD** 公布 127 个由编码 Agent 驱动的 CUDA→ROCm 移植战果（[`MOAT`](https://rocm.blogs.amd.com/software-tools-optimization/moat-agent-ports/README.html)）；[`Dafny vs Lean`](https://gavinray97.github.io/blog/lean-is-cool-but-have-you-heard-of-dafny)（HN 177p）、[`MDBench v2`](https://expand.ai/blog/can-agents-see-the-web-mdbench-v2) 与 [`SkillUnit`](https://skillunit.dev/benchmarks/) 分别直击可验证代码规格、网页转 Markdown 失真与技能文档漂移；arXiv 新批次更出现跨 6 款主流 Harness 实测 pre-tool 门控 100% 失败放行隐患的 [`arXiv:2612.16477`](https://arxiv.org/abs/2612.16477) 与对 `nano-vLLM` MoE 推理做 Verus 形式化认证的 [`arXiv:2612.16993`](https://arxiv.org/abs/2612.16993)。

<figure class="source-image">
  <a href="https://blog.cloudflare.com/open-sourcing-infire/"><img src="https://blog.cloudflare.com/_emdash/api/media/file/01M9EA2KRJAMD7JVSNAS3FBEEX.png" alt="Cloudflare 技术博客《Open-sourcing Infire: Lessons from building an inference engine in Rust》配图，展示围绕 GPU 加速卡、算力节点与网络互联构建的 Rust 推理引擎架构插画" loading="lazy" /></a>
  <figcaption><a href="https://blog.cloudflare.com/open-sourcing-infire/">图片来源：Cloudflare Engineering Blog（blog.cloudflare.com/open-sourcing-infire）</a></figcaption>
</figure>

## Coding Agent / Harness 雷达

| 项目 | 状态 | 本轮核实结论（2026-12-11 11:00 后） |
|---|---|---|
| Cline (`cline/cline`) | **无新增功能发版（仅依赖清理）** | 正式版维持 `v4.1.28`（2026-11-26），npm `cline@3.0.76`。`main` 仅合入 [`e75f316`](https://github.com/cline/cline/commit/e75f316da78292d15add2865b89eec8503f24b55)（`#16034`，将 `unzipper` 覆盖至 0.12 以剔除无许可证传递依赖并补齐 xlsx 解析测试），无 Agent 循环或功能更新。 |
| Pi Coding Agent (`earendil-works/pi`) | **发布 `v1.10.0` + Radius HN 热议** | `badlogic/pi-mono` 确认重定向至 `earendil-works/pi`。今晨发布 [v1.10.0](https://github.com/earendil-works/pi/releases/tag/v1.10.0)（`06:48 +08:00`，[pi.dev/changelog](https://pi.dev/changelog) 与 npm `1.10.0` 同步）：接入 `GPT-6.3 Astra`；支持读取 `llama.cpp` 聊天模板推理档位并在服务设为 `reasoning=off` 时强制开启；常规模式 50K 行抄录渲染降至 **8 ms**（原 57 ms，省 ~40 MB）；新增 `pi.registerPendingNamespace()` 让 `codemode` 按需等待慢启动 MCP；修复 `before_agent_start` 旧模型名残留与符号链接 `AGENTS.md` 重复注入。今上午 [`6fd9725`](https://github.com/earendil-works/pi/commit/6fd97258a1e93386126b742789b054228ad45000) 将 Radius 插件服务改为稳定键控 ID；[Radius](https://earendil.com/posts/radius/) 在 HN 获 **251p/185c**。 |
| DeepSeek Harness / DSH (`deepseek-ai/deepseek-harness`) | **发布 `dsh-v0.3.0-alpha.1` + CUA 动效** | 昨晚发布 [dsh-v0.3.0-alpha.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-alpha.1)（`21:42 +08:00`，npm `@deepseek-ai/dsh` `alpha` `0.3.0-alpha.1`；核对 [dsh.works](https://dsh.works)）：[`#9808`](https://github.com/deepseek-ai/deepseek-harness/commit/630c5a48127302ceaa1b58fad7b3bbaf09cefbaa) 上线 macOS Swift/Windows 原生 Computer Use 窗口高亮边框、入场动画、10s 淡出虚拟指针与桌面浮窗预览，并持久化单次应用授权；PTC 新增 `disableNodeApi` 关闭 Node API 并修复超时中断传播；支持导入 Codex/Claude Code MCP 与已登录 DeepSeek 对话；移除 `agent-loop` 工厂方法统一由 `ctx.agents` 创建，升级 `pi-ai` 至 1.9.0 并提供 Linux x64 AppImage。 |
| OpenCode (`anomalyco/opencode`) | **Rust 客户端 `preview.6` + `pty 0.6.1`** | `sst/opencode` 确认重定向至 `anomalyco/opencode`。今晨发布 [cli-rs-v0.1.0-preview.6](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.6)（`03:49 +08:00`）与 [process-daemon-v0.6.1](https://github.com/anomalyco/opencode/releases/tag/process-daemon-v0.6.1)（`@opencode/pty@0.6.1`）：Rust 原生终端用四标签浮窗（Subagents/Shell/Scripts/Terminals）替换底部抽屉、为嵌套子会话提供 `Parent › Title` 面包屑与权限请求提升、迁移脚本插件至上游 `psychoscript 0.6.0` 且 10s 自动关停闲置 Bun 宿主；主版本维持 `v2.5.1`。 |
| Aider (`Aider-AI/aider`) | **无新增** | `paul-gauthier/aider` 重定向至 `Aider-AI/aider`，维持 `v0.86.0` / PyPI `0.86.2`（最后提交 `2026-05-22`），窗口内无变动。 |
| Continue (`continuedev/continue`) | **停止维护（只读，无新增）** | 维持只读状态（`v2.1.0-vscode`，最后提交 `2026-07-21`），窗口内无变动。 |
| Roo Code (`RooCodeInc/Roo-Code`) | **已归档（无新增）** | 维持 `archived: true` 与终版 `v3.54.0`（`2026-05-15`），窗口内无变动。 |
| *生态：Oh My Pi* (`can1357/oh-my-pi`) | **连发 `v19.5.0` 与 `v19.5.1`** | 发布 [v19.5.1](https://github.com/can1357/oh-my-pi/releases/tag/v19.5.1)（`02:01 +08:00`）：`onTurnEnd` 钩子暴露 `continuesTurn`、看门狗空错超时保留已流式输出并丢弃未完成工具调用、修复压缩占位符与 Shake 参数重写；TS Trending #11。 |
| *生态：Proton Lumo Code* (`ProtonLumo/lumo-code`) | **新开源终端/ACP 编码 Agent** | Proton 公布 [Lumo Code](https://proton.me/blog/lumo-code-api) 与 [GPL-3.0 仓库](https://github.com/ProtonLumo/lumo-code)（详见亮点 6；当前依赖内部未公开 Rust crates，外部暂无法直接源码编译）。 |
| *生态：Domyn Agents* (`DomynAI/domyn-agents`) | **发布 `v0.5.6a3`** | 发布 [v0.5.6a3](https://github.com/DomynAI/domyn-agents/releases/tag/v0.5.6a3)（`09:39 +08:00`）：将 `agentic` 设为默认上下文压缩策略（`#129`）、新增 agent resources（`#29`）并修复 MCP 工具结果序列化（`#114`）。 |
| *生态：Qwen Code & CUA* (`QwenLM/qwen-code`) | **推进 `managed-agent` / `CUA v0.31.0`** | 主干 [`f197fee`](https://github.com/QwenLM/qwen-code/commit/f197feea1c40acbfe6f4cceb2c209478de707f11) 为 `managed-agent` 增加 Broker 不可达时的 `EventTransport` 软降级（`#20052`）并对齐 `acp-bridge` 关闭重试；[open-computer-use](https://github.com/QwenLM/open-computer-use/releases/tag/cua-driver-rs-v0.31.0) 正式放出 `cua-driver-rs-v0.31.0`。 |
| *生态：Ruflo & DeepAgents / LangGraph* | **MCP 防投毒与快速去 `orjson`** | [Ruflo `v3.87.0`](https://github.com/ruvnet/ruflo/releases/tag/v3.87.0) 支持任意多语种嵌入并合入 `#5358` 检测 MCP 工具定义漂移（rug-pull 防护）；[DeepAgents `2e3a115`](https://github.com/langchain-ai/deepagents/commit/2e3a1150df05ce9de1908432bcb53e966ef903b7) 响应昨日漏洞披露，在 `deepagents-acp==0.1.1` / `deepagents-code==0.2.21` 剔除 `orjson`；[LangGraph `1.3.3`](https://github.com/langchain-ai/langgraph/releases/tag/1.3.3) 弃用 v3 事件流。 |
| *生态：Crush / Orca / Hermes / Goose / Eve / gstack / Gemini CLI* | **多端与模型适配跟进** | [Crush v1.0.0](https://github.com/charmbracelet/crush/releases/tag/v1.0.0) 登 HN 187p（nightly 增 `--sysadmin`）；[Vercel Eve `e749f96`](https://github.com/vercel/eve/commit/e749f96833c09a73ed5428e7003ef7c398519705) 自动压缩后预留余量并新增 Software Factory 模式文档；[Goose `b87aff2`](https://github.com/aaif-goose/goose/commit/b87aff279222ebf269f228651120043023c749bf) 与 [gstack `735065b`](https://github.com/garrytan/gstack/commit/735065bcd832f862d73feb5e9f8bbc9199a572eb) 率先适配 `GPT-6.3 Astra`（gstack 另加 BM25F 技能路由）；[Orca `v1.4.306`](https://github.com/stablyai/orca/releases/tag/v1.4.306)（TS #16 / +3,266★）、[Hermes `v1.0.2`](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.2)、[Gemini CLI `nightly.20261212`](https://github.com/google-gemini/gemini-cli/releases/tag/v0.75.0-nightly.20261212.g2ecf9dce4) 持续迭代；另有 [Claude Code v2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346)（详见 Claude 专题页）与 [Codex rust-v0.177.3](https://github.com/openai/codex/releases/tag/rust-v0.177.3)（详见 OpenAI 专题页）。 |

## 已验证亮点

### 1. Cloudflare 开源 Rust 推理引擎 `Infire`（Apache-2.0），并坦陈为何不用于新模型生产

- **是什么**：Cloudflare 于 **2026-12-11 22:00 +08:00** 正式发表工程长文 [《Open-sourcing Infire: Lessons from building an inference engine in Rust》](https://blog.cloudflare.com/open-sourcing-infire/)（HN `4p/0c`），并在 GitHub 以 **Apache-2.0** 协议开源完整仓库 [cloudflareresearch/infire](https://github.com/cloudflareresearch/infire)（Rust + CUDA 13.0+，支持 Llama 3.1、实验性 Llama 4 与 Kimi K2.5 / K2.7 Code）。
- **核心架构与实测数据**：
  1. **Rust 绑定 Mooncake 实现 RDMA PD 分离**：`Infire` 拆分为 `infire-server-router`、Prefill 节点（8×H200 TP4/PP2）与 Decode 节点（8×H200 TP8/PP1），通过自研 Rust FFI 封装 `Mooncake Transfer Engine` 在校验 token 摘要与 FP8 KV 布局后直接经 RDMA 零 CPU 暂存迁移 KV 页。Workers AI 将生产流量切往分离推理后，**p90 每 token 耗时下降约 3×**。
  2. **AI 辅助调优与 SGLang 对照**：团队让 AI Agent 交替改写 CUDA 内核与跑基准测试并优化流水线并行交错，在 8×H200 上跑 Kimi K2.7 Code 高并发内部基准时，预填充吞吐较 `SGLang 0.5.18` **高约 44%**，解码 **高约 14%**。
- **为什么重要（少见的工程反思）**：尽管跑赢内部基准，Cloudflare 明确表示**不再用 Infire 部署新模型**，而仅作参考实现开源——一方面新模型迭代极快（如文章撰写期间 Kimi K3.1 Pro 从 1T 跳至 2.8T 并改了注意力与量化格式，即便 Agent 能做常规移植，人类仍须提示、审校与运维，消耗太大），另一方面对于多轮工具调用的 Agent 负载，瓶颈常落在工具往返而非极致 tok/s，不如直接复用并回馈 `vLLM` 与 `SGLang` 社区。

### 2. DeepSeek Harness 发布 `dsh-v0.3.0-alpha.1`：原生 Computer Use 视觉引导与 `disableNodeApi` 沙盒

- **是什么**：DeepSeek Harness 于 **2026-12-11 21:42 +08:00** 发布 [dsh-v0.3.0-alpha.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-alpha.1)（同步推送 npm `@deepseek-ai/dsh@0.3.0-alpha.1` 并在 [dsh.works](https://dsh.works) 索引生态外延），并合入重磅桌面动画提交 [`630c5a4` (`#9808`)](https://github.com/deepseek-ai/deepseek-harness/commit/630c5a48127302ceaa1b58fad7b3bbaf09cefbaa)。
- **核心工程更新**：
  1. **跨平台原生 CUA 视觉反馈与异步排队**：新增 `dsh-cua-animations` 插件及 macOS Swift / Windows 原生着色器进程，在操作窗口前渲染入场高亮边框与 10 秒淡出虚拟指针，并在桌面端以浮窗实时预览最近操作的系统窗口；同时重构桌面请求队列，在等待宿主确认 `prepare` 帧时释放队列锁，避免多连接互相阻塞，并新增持久化单次应用授权。
  2. **PTC 沙盒收紧与生态迁移**：程序化工具调用（`run_code`）运行时新增 `disableNodeApi` 开关，可禁用 Node API 仅保留标准 JS 与显式绑定模块，并修复超时/中断未及时取消在途工具调用的问题；支持一键从 Codex 与 Claude Code 导入 MCP 服务器、导入已登录 DeepSeek 对话并启用 Chat 模式、正式移除旧 `agent-loop` 工厂方法统一由 `ctx.agents` 编排，同时提供 Linux x64 AppImage。
- **为什么重要**：Computer Use 最难跨过的关口是“用户看不清后台 Agent 正在点哪儿、并发一卡全卡死”与“JS 代码沙盒逃逸风险”，DSH 此版直接给出了原生 OS 级可观测动画与可关闭 Node API 的工程示范。

### 3. Pi 发布 `v1.10.0`（50K 行抄录渲染提速 7×、`codemode` 延迟命名空间）与 Radius 热议

- **是什么**：[Pi Coding Agent v1.10.0](https://github.com/earendil-works/pi/releases/tag/v1.10.0) 于 **2026-12-12 06:48 +08:00** 发布（同步 [pi.dev/changelog](https://pi.dev/changelog) 与 npm `@earendil-works/pi-coding-agent@1.10.0`）；与此同时，其会员推理层 [Radius](https://earendil.com/posts/radius/) 在 HN 获 **251 points / 185 comments** 广泛讨论，主干 [`6fd9725`](https://github.com/earendil-works/pi/commit/6fd97258a1e93386126b742789b054228ad45000) 今晨继续强化 Radius 插件键控 ID 持久化。
- **核心改进**：
  1. **长对话渲染与非拉丁文本提速**：常规 TUI 模式复用视口上方未变化行缓存，使 **50,000 行长抄录单帧渲染从 ~57 ms 降至 ~8 ms**（同时省下 ~40 MB 内存），并跳过孤立字符的 `Intl.Segmenter` 调用使西里尔/希腊等非 ASCII 换行加速约 8×。
  2. **`codemode` 异步命名空间解耦**：新增 `pi.registerPendingNamespace(namespace, ready)` 并移除旧 `reachesTools` 依赖——正在连接或需拉起桌面应用的慢速 MCP 服务不再阻塞整个 `codemode` 会话启动，仅实际调用该命名空间的脚本才会按需等待。
  3. **多模型推理控制对齐**：接入 `GPT-6.3 Astra`，识别 `llama.cpp` `chat_template_caps.reasoning_effort_levels`（如 Qwen3.8 的 `low`/`medium`/`xhigh`）并在服务端默认关闭时仍可强制开启思考，同时修复 `before_agent_start` 扩展钩子中系统提示词仍显示切换前旧模型名的隐患。
- **为什么重要**：在长程编码会话动辄上万行的现状下，TUI 渲染卡顿与慢 MCP 启动阻塞是高频痛点，Pi 给出了可直接落地的工程解法。

### 4. `OpenFace`（MIT，HN 911p）与 `TRACE Act` 争议引爆开源权重抗审查讨论

- **是什么**：面对美国国会两党近期提出的《TRACE Act》（拟要求 GitHub 与 Hugging Face 对特定开源模型下载实施 KYC 身份登记）在 HN 引发 **1,846 points / 897 comments** 讨论（`邻近信号`，详见 [Substack 争议分析](https://impidev.substack.com/p/anthropic-ceo-dario-amodei-wants)），匿名开发者发起的去中心化模型永久归档项目 [OpenFace (`openface-ai/openface v0.3.0`)](https://github.com/openface-ai/openface/releases/tag/v0.3.0)（MIT 协议，★204）在 HN 获得 **911 points / 179 comments**。
- **技术实现与边界**：
  1. **零中心存储的混合分发协议**：网关不存放多 TB 模型文件，而是基于确定性混合 BitTorrent v1+v2（BEP-52）与 HTTP WebSeeds（BEP-19）打包仓库提交——任何两人在同一提交运行 `openface pack` 都会推导出相同 `infohash_v2` 并汇入同一 DHT 群，辅以按文件的 SHA-256 Merkle 树和 Ed25519 见证签名。
  2. **无缝接管 HF 生态**：支持通过 `HF_ENDPOINT` 代理在不改代码下让 `transformers`、`vllm` 与 `diffusers` 拉取权重，提供 `--include-prefix`/`STORAGE_BUDGET` 按预算领养“濒危 Tier-0 权重”的 Docker 做种节点，以及单命令复刻完整静态索引镜像。
- **审慎提示**：虽然 MIT 代码库与 `v0.3.0` 发版均已核实，但官网 [openface.co](https://openface.co/) 本身未公布运营者实名与发布日期（详见“日期未确认”），属于早期社区基础设施实验，生产采用前需自行核验镜像签名与合规边界。

### 5. Thinking Machines 开源循环 MoE 基座 `Inkling 2 Mini Base` 与 Cloudflare 开源 `Clef 2`（Apache-2.0）

- **Thinking Machines [`Inkling 2 Mini Base`](https://thinkingmachines.ai/news/inkling-2-mini-base/)**（**2026-12-11**，Apache-2.0 模型卡 [Inkling-2-Mini-Base](https://huggingface.co/thinkingmachines/Inkling-2-Mini-Base)，HN `4p/0c`）：
  - 罕见公开未经 SFT/RL 对齐的**纯预训练多模态循环 MoE 基座检查点**（`Inkling2LoopForConditionalGeneration`）：24 层权重中第 6–18 层共享循环 3 轮（等效 48 层深度），每 token 激活 128 个专家中的 8 个，原生支持 524K 上下文与视觉编码，并以混合 NVFP4/MXFP8 打包为约 20 GB 单检查点，可在单台 NVIDIA DGX Spark 或 >=32 GB 显存 GPU 上经 `vLLM`、`SGLang` 或 `Tinker` 微调采样，专门服务“性格塑造与对齐机制可解释性”研究。
- **Cloudflare [`Clef 2`](https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/)**（**2026-12-11**，Apache-2.0 权重 [Cloudflare/clef-2](https://huggingface.co/Cloudflare/clef-2)，HN `7p/0c`）：
  - 基于 `Qwen4-35B-A3B` 底座与联合 Schema Transformer 头构建的**单前向结构化决策模型**，不生成自由文本而直接对强类型 Schema 所有问题同步输出选项概率；单次请求可摄入文本、JSON 与最多 **32 张图像**，典型延迟约 **100 ms**（长输入较上代快 2.7×），官方基准在 `BFCL case exact` 达 **99.4**、`When2Call` **96.7**、`MMLU-Pro` **91.0**。

### 6. Proton 开源隐私编码 Agent `Lumo Code` 与 OpenAI 兼容 API（含无法源码自编译说明）

- **是什么**：Proton 发布 [《Lumo Code and API: Private AI for coding and building》](https://proton.me/blog/lumo-code-api)（**2026-12-10**，HN `4p/4c`）并公开 Rust 仓库 [ProtonLumo/lumo-code](https://github.com/ProtonLumo/lumo-code)（GPL-3.0，★151）。
- **核心能力**：定位瑞士/欧盟基础设施下的隐私优先终端与 ACP（兼容 Zed）编码 Agent，支持 `AGENTS.md`/`CLAUDE.md`、MCP（Slack/Jira/GitHub/Sentry/Proton Mail）、Skills/Hooks、`Ctrl+R` 内联 Diff 审校、捕获报错自动生成补丁与 GitLab 草案 MR 的 Hunting 模式，以及**每轮哈希链签名审计指令 `lumo verify`** 和请求离开本机前替换邮箱/密钥的 `/privacy on` 脱敏模式（可接入 Lumo 2.0 Max、Anthropic、OpenAI 或 Ollama/LM Studio）。
- **客观边界**：核查仓库 README 明确标注，该项目当前依赖 Proton 内部未公开的 Rust crates（`spedri`、`proton-foundation-search` 与内部加密库），因此**外部开发者暂无法从 GitHub 源码直接编译**，现阶段需使用官方签名二进制安装（团队称后续将开源依赖 crates）。

### 7. 编码 Agent 验证、网页失真与技能漂移基准：`Dafny vs Lean`、`MDBench v2` 与 `SkillUnit`

- **[`Lean is cool, but have you heard of Dafny?`](https://gavinray97.github.io/blog/lean-is-cool-but-have-you-heard-of-dafny)**（**2026-12-11**，HN **177p/56c**）：指出当编码 Agent 负责写实现时，业界盲目把所有“AI + 形式化验证”等同于偏重高阶数学定理证明的 Lean 4；而以 `requires`/`ensures`/循环不变量 + Z3 SMT 驱动、并可编译为 Java/Go/C#/Python/JS 的 **Dafny**（曾用于重写并验证每秒 10 亿次请求的 AWS IAM 引擎）让普通工程师看得懂契约、Agent 报错定位精确——引用 *vericoding* 基准（12,000+ 任务、9 款前沿模型）显示通过率分别为 **Dafny 82% vs Verus 44% vs Lean 27%**；同时诚实梳理了如何用 `dafny audit` 拦截 Agent 偷写 `{:axiom}` 作弊、警惕削弱 `ensures` 契约，以及 AWS Cedar 为元理论稳定性从 Dafny 迁往 Lean 的真实反例。
- **[`MDBench v2`](https://expand.ai/blog/can-agents-see-the-web-mdbench-v2)**（**2026-12-11**，开源仓库 [expandai/mdbench](https://github.com/expandai/mdbench)，HN `3p/2c`）：覆盖 1,000 个真实域名的网页解析基准实测揭示，将 HTML 粗暴压扁成 Markdown 会抹掉价格表灰色禁用叉号、无标签图标、JS 状态与图表数值，导致 14 个主流方案中有 9 个（含 ChatGPT、Codex、Firecrawl v2、Playwright）把 TradingView 低价套餐“不支持的数据导出”当成“已包含”。
- **[`SkillUnit`](https://skillunit.dev/benchmarks/)**（**2026-12-10**，MIT 工具 [Elecash/skillunit v0.5.5](https://github.com/Elecash/skillunit)，HN `3p/1c`）：在 6 个 2026 年活跃开源 TS/JS 仓库实测（`gpt-4.1` 各 144 次），手写 `SKILL.md` 全部存在与 `main` 分支 API 漂移的问题（无 Skill 通过率 3.5%、手写 `SKILL.md` 49.3%、基于可运行单测自动生成的 SkillUnit 达 70.1%；注：为作者自建基准，含 4 个独立盲测套件）。

### 8. AMD `MOAT` 用 Agent 完成 127 个 CUDA→ROCm 移植，vLLM 在 Vera Rubin 跑出 Kimi K3.1 Pro 8× 吞吐

- **AMD [`MOAT`](https://rocm.blogs.amd.com/software-tools-optimization/moat-agent-ports/README.html)**（**2026-12-11**，开源控制面与 `cuda-to-rocm` Skill [AMD-Ecosystem/moat](https://github.com/AMD-Ecosystem/moat)，MIT，HN `7p/0c`）：公开近半年以 Claude Code / Codex 多智能体流水线（筛选→规划→移植→审校→AMD 真机跑单测→人工把关提交）规模化迁移 CUDA 开源生态的账本：截至 11 月底筛选 587 仓、已完成 **127 个**通过测试套件的 CUDA→HIP 移植（105 个同时过 wave64/wave32/Windows），发起 119 个上游 PR 并已合并 **38 个**（含 **COLMAP、k2、TornadoVM、FAISS、PyTorch3D 与 NVIDIA barney/cuBQL**），累计消耗 ~1.11 亿 token，顺带暴露并推动修复 70+ ROCm/LLVM 移植性缺陷。
- **vLLM [`Optimizing Kimi K3.1 Pro on NVIDIA Vera Rubin`](https://vllm.ai/blog/2026-12-10-kimi-k31-pro-vera-rubin)**（**2026-12-10**）：详解在 Vera Rubin NVL72 上结合 Dynamo 路由、分阶段切换并行拓扑（预填充 DEP+DWDP 释放每卡 58 GiB HBM、解码 DP8×(TP4+DCP4)）、Mooncake 2,752 GiB 全局 HBM KV 池（高吞吐下保持 95.5% 前缀缓存命中）及 Rubin MegaMoE/KDA 持久化内核，使 238 tok/s/user 互动档每 GPU 吞吐达 **103.5K tok/s（较 GB300 提升 8.08×）**、峰值 **175.8K tok/s/GPU**；同日 [SGLang `dd93fc6`](https://github.com/sgl-project/sglang/commit/dd93fc66f723949afb5fb2c8b06446f200a14568) 合入 MiniMax M3.1 NVFP4 MoE DeepEP 低延迟分发，[vLLM `f3a9732`](https://github.com/vllm-project/vllm/commit/f3a973288b280d5aedb49e4c64b99362139015ba) 合入 Qwen3.5/3.6 投机解码 ReplaySSM。
- **Hugging Face [`hf-s3ream`](https://huggingface.co/blog/hf-s3ream)**（**2026-12-11**，Apache-2.0 代码 [glutamatt/hf-s3ream v0.3.20](https://github.com/glutamatt/hf-s3ream)）：推出无本地磁盘暂存的 PB 级 Amazon S3→HF Buckets 流式搬运 CLI 与 Job 镜像。

### 9. 多智能体通信实验、轨迹记忆与本地推理工具链更新

- **Hugging Face [`Swarms Part 2`](https://huggingface.co/blog/training-swarms-part-2)**（**2026-12-11**）：在严格的 **4,096 总生成 token 等预算**（60 题 HiddenBench、`Qwen3-4B-Instruct-2507`）下实证检验“让多智能体开口交流到底值不值”：当证据分散时，允许发言的共享事实留言板较独立 `maj@4` 投票高出 **+16.7 个百分点**；即便所有 Agent 初始掌握完全相同证据，共享留言板仍以 **29 题 vs 18 题（+18.3 pp）**显著跑赢独立投票并高于串行单兵的 24 题——证明跨智能体复述能把模型遗漏的已有关键线索重新拉回上下文焦点。
- **本地记忆、Datasette Agent 与 AI 检测开源代码**：
  - **[`A79-ai/ampup-memory`](https://github.com/A79-ai/ampup-memory)**（Apache-2.0，Rust，HN `11p/4c`）：基于 Apache Iceberg 的轨迹学习记忆 MCP / Claude Code 插件，把带引用的经验建议在下次任务前注入上下文（作者基准称在 ORCA-bench 经 454 次练习将根因定位率由 6.3% 提至 35.2%）。
  - **[`datasette-graphql 3.2a0`](https://simonwillison.net/2026/Dec/11/adding-graphql-support-to-datasette/)**（Simon Willison Advent 第 11 日 **2026-12-12 07:52 +08:00**，仓库 [simonw/datasette-graphql](https://github.com/simonw/datasette-graphql)）：把 Datasette Agent 直接嵌入 GraphQL 端点辅助针对本地 SQLite 数据构造查询。
  - **[`wizard-boxer v0.3.1`](https://github.com/benjamin-recht/wizard-boxer)**（MIT，配套文章 [The Five Boxing Wizards Jump Quickly](https://www.argmin.net/p/the-five-boxing-wizards-jump-quickly) **2026-12-10**）：Ben Recht 开源全开放数据集与权重的 Pangram 式 AI 文本检测极简复现，借此反衬封闭检测器时代开放科研透明度的意义。
- **本地推理内核持续加速**：[`Unsloth v0.1.933-beta`](https://github.com/unslothai/unsloth/releases/tag/v0.1.933-beta)（`2026-12-11 21:51 +08:00`）打通 Kaggle T4×2 训练 Qwen4 GGUF 并将 Mac MLX DFlash2 提速至多 72%（96→165 tok/s）同时上线实时监控页；[`llama.cpp b13171`](https://github.com/ggml-org/llama.cpp/releases/tag/b13171) 推进 Hexagon 算子优化并将 `mtmd` 图像解码迁至内存安全库 Wuffs；[`Transformers v5.27.1`](https://github.com/huggingface/transformers/releases/tag/v5.27.1) 修复 MoE 词表计分；[`Magnitude @0.3.28`](https://github.com/magnitudedev/magnitude/releases/tag/%40magnitudedev%2Fcli%400.3.28) 修复 Windows WDDM 大显存虚拟提交崩塌；[`Google Anneal alpha.18`](https://github.com/google/anneal/releases/tag/anneal-v0.2.0-alpha.18) 合入声明式 RC11 验证模型。

## GitHub Trending

已于 **2026-12-12 11:02 +08:00** 抓取 `github.com/trending?since=daily`、`.../python` 与 `.../typescript` 日榜。**Trending 榜单仅反映当前星标增速热度，不代表项目于今日首发**；下表仅记录页面实显总星标与今日新增，优先呈现今日新入榜或有新版本发布的 AI/Agent/开源项目（未重复展开昨日已详述仓库）：

| 仓库 | 语言 | 页面总星标 | 今日新增 | 定位与近期核实状态 |
|---|---|---:|---:|---|
| `mksglu/context-mode` | JavaScript | 36,920 | +468 | 编码 Agent 本地省流沙盒与 FTS5 索引（总榜第 1；今日连发 `v2.2.13`–`v2.2.14`，入观察池）。 |
| `cloudflare/security-audit-skill` | JavaScript | 85,340 | +462 | Cloudflare 多阶段代码安全审计 Skill（总榜第 2；MIT，最近提交 `12-10`，入观察池）。 |
| `langbot-app/LangBot` | Python | 23,130 | +1,556 | 多平台 IM Agent 与工作流平台（总榜第 3 / Python 第 1；今晨合入 Desktop beta 与 JuiceFS 存储 PR）。 |
| `KKKKhazix/khazix-skills` | Python | 23,491 | +178 | 面向 Claude Code/Codex 的多模型协作 AI Skills 合集（总榜第 5 / Python 第 2；最近推送 `12-10`，入观察池）。 |
| `hindsightai/hindsight` | Python | 70,879 | +1,279 | 可学习 Agent 记忆引擎（总榜第 6 / Python 第 3；今夜集成 OpenMausBot 技能包）。 |
| `forcedotcom/sf-skills` | Python | 1,528 | +213 | Salesforce 官方 Agent 技能合集（总榜第 7 / Python 第 4；昨傍晚发 `1.75.0`，入观察池）。 |
| `MiniMax-AI/minimax-code` | TypeScript | 3,358 | +413 | MiniMax MIT 开源编码 Agent Harness（总榜第 8 / TS 第 2；延续昨日技术报告热度）。 |
| `MervinPraison/PraisonAI` | Python | 10,061 | +24 | 可完全离线运行的 Python Agent 框架（总榜第 9 / Python 第 5；今晨修复网关审批合并，入观察池）。 |
| `DietrichGebert/ponytail` | JavaScript | 209,505 | +643 | 抑制编码 Agent 过度编码的规则/技能集（总榜第 10；今晨新增 `/ponytail-task-to-pr`，入观察池）。 |
| `weave-os/router` | Go | 6,049 | +33 | 面向 Agent 的 `<50 ms` 模型路由器（总榜第 11；今晨新增 `devin-desktop` 识别与零 LLM 路由命令，入观察池）。 |
| `zed-industries/gpui` | Rust | 5,462 | +1,080 | Zed GPU 加速 Rust UI 框架（总榜第 14；今晨合入 macOS 窗口最大化优化）。 |
| `google-research/harness2` | Python | 28,090 | +187 | Google Research 仓库（Python 第 9；最后推送 `2026-11-02`，纯榜单热度回流，入观察池）。 |
| `vllm-project/vllm-omni` | Python | 8,307 | +32 | vLLM 全模态推理框架（Python 第 11；今晨合入 ROCm MiniMax-H3 DiT 与图捕获修复）。 |
| `usemoss/moss` | Python | 4,574 | +547 | 带内置检索的低延迟语音/Web/Agent 推理库（Python 第 12；昨晨发 `v0.18.0`）。 |
| `langchain-ai/langgraph` | Python | 46,208 | +81 | LangChain 有状态 Agent 编排框架（Python 第 17；今晨发 `1.3.3`，见雷达）。 |
| `garrytan/gstack` | TypeScript | 143,646 | +265 | 带 QA 与破坏性指令护栏的编码 Agent 技能套件（TS 第 3；今晨切至 GPT-6.3 Astra 并加 BM25F 路由，见雷达）。 |
| `anthropics/claude-code` | TypeScript | 159,015 | +202 | Anthropic 官方终端编码 Agent（TS 第 6；今晨发 `v2.1.346`，见雷达）。 |
| `vercel-labs/json-render` | TypeScript | 20,093 | +49 | 生成式 UI 框架（TS 第 9；今晨新增 `@json-render/chat/mcp` 诱导桥接，入观察池）。 |
| `can1357/oh-my-pi` | TypeScript | 41,010 | +86 | IDE 深度集成 Pi 衍生编码 Agent（TS 第 11；今晨连发 `v19.5.0`–`v19.5.1`，见雷达）。 |
| `netease-youdao/LobsterAI` | TypeScript | 6,562 | +112 | 基于 DeepSeek Harness (DSH) 的本地全端桌面 Agent（TS 第 14；昨晚发 `2026.12.11`，入观察池）。 |
| `stablyai/orca` | TypeScript | 175,983 | +3,266 | 多订阅/多机编码 Agent 编排器（TS 第 16；今晨发 `v1.4.306`，见雷达）。 |
| `pingdotgg/t3code` | TypeScript | 97,183 | +1,222 | 跨端远程控制 Claude Code / Codex 客户端（TS 第 17；今晨发 nightly `6081`，入观察池）。 |

（注：今日另见 `koala73/worldmonitor`、`BitterSecurity/Decepticon` 等延续昨日热度且无新增重大发版，而 `jamiepine/voicebox`、`genspark-ai/genoffice`、`THU-MAIC/OpenMAIC`、`PurpleDoubleD/locally-uncensored`、`ahmedkhaleel2004/gitdiagram`、`majidmanzarpour/threejs-game-skills`、`browser-use/video-use`、`ComposioHQ/awesome-claude-skills` 与昨日定位一致且无重要功能发版，不予重复展开。）

## HN 讨论

过去 24 小时（**2026-12-11 11:00 至 2026-12-12 11:15 +08:00**）Hacker News 社区焦点集中在开源权重监管与去中心化归档、新一轮前沿闭源模型发布及其对开源 Harness 的拉动，以及形式化验证与 Rust 推理工具：

- **[《TRACE Act》与 Dario Amodei 开源监管争议](https://impidev.substack.com/p/anthropic-ceo-dario-amodei-wants)**（**1,846 points / 897 comments**，`2026-12-11 20:28 +08:00`，`邻近信号`）：全天榜首长文直指要求 GitHub/Hugging Face 对部分开源模型下载实施 KYC 的《TRACE Act》提案可能重创 Qwen、DeepSeek 等开源生态，评论区就安全合规与开源自由展开激烈交锋。
- **[OpenAI 发布 GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)**（**1,170 points / 667 comments**，`2026-12-12 02:57 +08:00`，`邻近信号`，详见 OpenAI 专题页）：OpenAI 新旗舰在开源编码 Harness 社区同步触发当天适配潮（Pi `v1.10.0`、Goose 与 gstack 均已第一时间跟进）。
- **`OpenFace`：去中心化开源 AI 模型永久归档**（**911 points / 179 comments**，`2026-12-11 16:57 +08:00`）：详见亮点 4（网站日期未确认，GitHub 仓库 `v0.3.0` 已核实）。
- **`Radius`：Pi 原生推理会员订阅**（**251 points / 185 comments**，`2026-12-11 22:57 +08:00`）：详见雷达与亮点 3。
- **`Crush v1.0.0` 正式版**（**187 points / 121 comments**，`2026-12-12 02:05 +08:00`）：详见雷达。
- **`Dafny vs Lean`：编码 Agent 验证语言选型**（**177 points / 56 comments**，`2026-12-12 01:42 +08:00`）：详见亮点 7。
- **[Anthropic 风险报告更新](https://www.anthropic.com/news/risk-report-updates)**（**120 points / 106 comments**，`2026-12-11 17:13 +08:00`，`邻近信号`，详见 Claude 专题页）。
- **其余高技术密度开源与 AI 工程条目**：
  - `US federal and state law, in Lean 4`（`24p/5c`，入观察池）；[TensorFlow 2.22 进入维护模式](https://developers.googleblog.com/whats-new-in-tensorflow-222/)（`12p/1c`，`邻近信号`）；`AmpUp Memory`（`11p/4c`，见亮点 9）；`AMD MOAT`（`7p/0c`）与 `Cloudflare Clef 2`（`7p/0c`，见亮点 5/8）；`Kagi Orion Linux` 存档开源（`7p/1c`，`邻近信号`）；`Software factories should have a low output volume`（`6p/1c`，[文章链接](https://www.seangoedecke.com/software-factories-should-have-a-low-output-volume/)）；`Why Agentic Coding Feels More Draining`（`5p/1c`，入日期未确认）；`Cloudflare Infire`（`4p/0c`，见亮点 1）；`Inkling 2 Mini Base`（`4p/0c`，见亮点 5）；`Proton Lumo Code`（`4p/4c`，见亮点 6）；`MDBench v2`（`3p/2c`）、`SkillUnit`（`3p/1c`，见亮点 7）与 `wizard-boxer`（`3p/0c`，见亮点 9）；以及 `pioupiou-jepa-1.8`（`6p/0c`）、`vk-evolve`（`6p/1c`）、`pandra`（`5p/0c`）、`openbotpolice`（`4p/0c`）、`worktree-compose`（`3p/1c`）、`dossier`（`3p/0c`）、`kuriko`（`6p/0c`）收录于观察池。

## 论文与研究

arXiv 于 **Fri, 11 Dec 2026 00:00 EST（2026-12-11 13:00 +08:00）** 发布最新批次（`cs.AI` 403 篇、`cs.LG` 363 篇、`cs.CL` 155 篇、`cs.SE` 21 篇），全部核对 `export.arxiv.org` 原始提交时间戳并剔除旧文重投：

- **[When the Gate Fails: Failure Semantics and the Limits of Pre-Tool Mediation in AI Agents (`arXiv:2612.16477`)](https://arxiv.org/abs/2612.16477)**（`cs.AI`，`2026-12-10 18:08 +08:00` 提交）：横跨 **Claude Code、CodeBuddy、Codex CLI、Qwen Code、Pi、OpenCode** 及 Kilo/Factory Droid CLI 实测 1,498 次运行中 pre-tool 门控钩子崩溃、超时与畸形输出语义，发现 4 类故障模式在各 Harness **100% 失败放行（fail-open）**，同一安全护栏在不同宿主间因退出码/超时语义差异可带来 **50–62.5 pp** 攻击成功率差距。
- **[From Vibe-Coding to Verified-Coding: MoE-Inference Support in nano-vLLM (`arXiv:2612.16993`)](https://arxiv.org/abs/2612.16993)**（`cs.SE`，`2026-12-11 00:03 +08:00` 提交）：提出“人定架构契约→AI 起草 Verus 证明→人审组合定理→Agent 端到端集成”范式，为 `nano-vLLM` 实现并形式化认证 `Qwen3-30B-A3B` MoE 推理（含 GQA/TP/EP/DP 与融合 Triton 内核），证明两个等价块替换带来 1.43× 加速并匹配 vLLM GSM8K 精度。
- **[StackEvolve: Autonomous Optimization of AI Systems with Coding Agents (`arXiv:2612.16914`)](https://arxiv.org/abs/2612.16914)**（`cs.AI`，`2026-12-10 23:18 +08:00` 提交）：以文件租约隔离并行 worktree 编码 Agent，并用静态检查、交错 AB/BA 序贯检验、仅凭证据审校与整步回滚四道冻结门控拦截虚假提速，在 8-GPU `verl` 编码 Agent RL 上自主挖掘出 2.32× 全步加速（跨快照 3.09×）并平滑迁移至 Slime 与 vLLM。
- **[Harness/Model Co-Design at the Architectural Level via Programmable Latent Context (`arXiv:2612.15697`)](https://arxiv.org/abs/2612.15697)**（`cs.AI`，`2026-12-10 03:14 +08:00` 提交）：由 Harness 动态编程子模型将长上下文与子 Agent 轨迹写入冻结模型的 Activation Contexts，使检索少用 9–19× token、轨迹压缩快 5.6×，并将多智能体综合答题准确率由 76.5–77.2% 推至 86.6%。
- **[ASSAY: Testing Harness Edits Where the Agent Fails (`arXiv:2612.17171`)](https://arxiv.org/abs/2612.17171)**（`cs.LG`，`2026-12-11 01:37 +08:00` 提交）：把自动演进 Harness 改动变成在轨迹前缀树分叉点发起的成对反事实测试，在 WebShop/ScienceWorld/AppWorld/GAIA2 八组设定中全面胜出，平均领先最强基线 +5.6 分。
- **[HarnessWeaver: Continual Self-Improvement through Task-Conditioned Harness Composition and Model Routing (`arXiv:2612.16328`)](https://arxiv.org/abs/2612.16328)**（`cs.AI`，`2026-12-10 16:21 +08:00` 提交）：不训练模型权重，在线按证据池动态拼装 Harness 模块与路由模型并在回合间经验证迭代，首次遭遇宏平均成功率由 31.5% 升至 56.8%（+25.3 pp）并节省 Omni-MATH 65.5% 在线 token。
- **[Tree-MSA: Eliminating Prefix Recomputation in Production-Scale Agent RL (`arXiv:2612.16864`)](https://arxiv.org/abs/2612.16864)**（`cs.LG`，`2026-12-10 22:50 +08:00` 提交）：以 MiniMax 稀疏注意力对齐打包树状分叉多轮 Agent RL 轨迹，削减 25%–83% 训练 token，将 1M 上下文 MiniMax-M4 后训练单步加速 1.4×–2.5×。
- **[KVCC: Compiling KV Cache Optimizations into Production Inference Engines (`arXiv:2612.16243`)](https://arxiv.org/abs/2612.16243)**（`cs.LG`，`2026-12-10 15:06 +08:00` 提交）：提出面向未修改源码的 vLLM/SGLang 的 KV 缓存优化 DSL 与编译器，用少 22–631× 代码量追平 14 种手写优化并为新算法提速最高 3.3×。
- **[FM-Pochi-32B: Fully Open IMO-Medalist LLM (`arXiv:2612.17241`)](https://arxiv.org/abs/2612.17241)**（`cs.AI`，`2026-12-11 02:21 +08:00` 提交）：基于 `Olmo-3.1-32B-Think` 完整开源权重、中间检查点、训练数据、代码与推理 Harness（并在 IMO 2026 开考前锁仓发布），获人类专家评定 IMO26 21/42（超铜牌线）与 IMO25 28/42（银牌水平）。
- **[UNAGI: Operational Framework for Measuring Developer Performance in Agentic Coding (`arXiv:2612.16094`)](https://arxiv.org/abs/2612.16094)**（`cs.SE`，`2026-12-10 12:27 +08:00` 提交）：提出度量并行编码 Agent 会话表现与开发者认知疲劳的实证工具，24 人实验显示大多数人得分峰值超过了其自感“可持续”并行会话上限。
- **其余本批次高相关研究**：
  - [Revision-Ready Memory (`arXiv:2612.16362`)](https://arxiv.org/abs/2612.16362)（`cs.CL`，`12-10 16:47`）：揭示高召回摘要记忆在前提变动重算时崩溃（98% 召回→57% 重算）。
  - [Controlling Collateral Regressions in RSI (`arXiv:2612.16674`)](https://arxiv.org/abs/2612.16674)（`cs.CL`，`12-10 20:46`）：用 Error Books 防止自改写代码 Agent 破坏自身元改进能力。
  - [When the Gain Is in the Ruler (`arXiv:2612.16742`)](https://arxiv.org/abs/2612.16742)（`cs.CL`，`12-10 21:19`）：量化多文档审计 Agent 评测标准漂移导致的结论反转。
  - [Reliability Protocol for Agentic Web (`arXiv:2612.16953`)](https://arxiv.org/abs/2612.16953)（`cs.SE`，`12-10 23:40`）：论证 MCP/A2A 亟需协议级防语义损坏承诺机制。
  - [OPQSpec (`arXiv:2612.16478`)](https://arxiv.org/abs/2612.16478)（`cs.CL`，`12-10 18:08`）：面向投机解码接收率优化的离群值保留量化。
  - [LeanNTBench (`arXiv:2612.16713`)](https://arxiv.org/abs/2612.16713)（`cs.CL`，`12-10 21:07`）：474 题教材数论 Lean 4 基准；[Rubric Reward (`arXiv:2612.16829`)](https://arxiv.org/abs/2612.16829)（`cs.LG`，`12-10 22:27`）；[Beyond Speedups / Auto-KForge (`arXiv:2612.15895`)](https://arxiv.org/abs/2612.15895)（`cs.LG`，`12-10 07:27`）；[EvidenceQuest (`arXiv:2612.16826`)](https://arxiv.org/abs/2612.16826)（`cs.AI`，`12-10 22:25`）；[LingSante-3.1-flash (`arXiv:2612.16318`)](https://arxiv.org/abs/2612.16318)（`cs.CL`，`12-10 16:12`，560B-A25B 开源医疗 MoE）；[Mini-Frontier-Lab (`arXiv:2612.17333`)](https://arxiv.org/abs/2612.17333)（`cs.AI`，`12-11 02:59`）；以及今日 HF Daily Papers 榜首 [3D Coding (`arXiv:2612.17181`)](https://arxiv.org/abs/2612.17181)（119 upvotes，`12-11 01:42`）。

## 旧文回热

过去 24 小时（**2026-12-11 11:00 至 2026-12-12 11:15 +08:00**）Hacker News 重新热议 6 篇发表于 7 天前的 AI/Agent/开源技术文章或论文：

- **[Evolution strategies at scale: LLM fine-tuning beyond reinforcement learning](https://arxiv.org/abs/2509.24372)**（原文提交于 **2025-09-29**，距今逾 14 个月）：过去 24 小时在 HN 获 **183 points / 39 comments**（`2026-12-12 01:12 +08:00`），围绕演化策略无需反向传播、低显存扰动探索用于大模型后训练的适用边界展开讨论。
- **[I asked my agent for a Kubernetes cluster. It built me Buubernetes](https://blog.nginx.org/blog/i-asked-my-agent-for-a-kubernetes-cluster-it-built-me-buubernetes-complete-with-nginx-gateway-fabric-your-agent-can-do-it-to)**（原文发表于 **2026-11-03**，距今 39 天）：过去 24 小时在 HN 获 **52 points / 49 comments**（`2026-12-12 01:03 +08:00`），实录让自主编码 Agent 配置生产网络与 NGINX Gateway Fabric 集群时的幻觉与“看似可用实则隐患重重”的运维教训。
- **[Recursive Self-Improvement and the Pace of AI Progress](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf)**（原文发表于 **2026-04**，距今 8 个月）：今昨之交在 HN 重提（**4 points / 0 comments**，`2026-12-11 16:54 +08:00`）。
- **[ESLint Ends Paid Contributor Program as AI Upends Open Source Collaboration](https://socket.dev/blog/eslint-ends-paid-contributor-program)**（原文发表于 **2026-11-14**，距今 28 天）：昨晚在 HN 重提（**3 points / 1 comment**，`2026-12-11 20:06 +08:00`），折射 AI 生成 PR 洪水对传统开源赏金与维护者精力的冲击。
- **[Finish engineering -- the half AI doesn't make cheap](https://roderick.dev/writing/2026-11-28-finish-engineering/)**（原文发表于 **2026-11-28**，距今 14 天）：昨晚在 HN 重提（**3 points / 1 comment**，`2026-12-11 20:53 +08:00`），强调可观测、回滚与发布收口工程并未随 AI 写代码而廉价。
- **[PyTorch Internals](https://blog.ezyang.com/2019/05/pytorch-internals/)**（原文发表于 **2019-05**，距今逾 7 年）：今晨在 HN 重提（**3 points / 0 comments**，`2026-12-12 04:27 +08:00`）。

## 日期未确认

以下条目在过去 24 小时进入 HN 或 GitHub 发现视野，但目标页面本身缺少可核实的完整发布日期（`publishedAt` 留空并注明原因与发现渠道）：

- **[OpenFace 官网（openface.co）](https://openface.co/)**（`日期未确认`）：官网静态页面未提供明确上线日期；但关联 MIT 开源仓库 [`openface-ai/openface`](https://github.com/openface-ai/openface/releases/tag/v0.3.0) 创建于 `2026-12-10` 并在今晨发布 `v0.3.0`，HN 讨论于 `2026-12-11 16:57 +08:00` 获 **911 points / 179 comments**（技术事实见亮点 4）。
- **[Google Research《Why Agentic Coding Feels More Draining Than Manual Coding》](https://research.google/pubs/why-agentic-coding-feels-more-draining-than-manual-coding/)**（`日期未确认`）：页面仅标注年份 `(2026)` 而缺具体月日；HN 于 `2026-12-12 00:09 +08:00` 收录（`5p/1c`）。作者指出手写代码容易进入稳定中等唤醒的心流状态，而编排多个编码 Agent 使人处于高频上下文切换、奖励回报高度不确定的“持续监督模式”，从而带来更强精力耗竭。
- **[Fardesk — Fast iPhone & Mac App for Local Claude Code Sessions](https://fardesk.franzai.com/)**（`日期未确认`）：Show HN 于 `2026-12-11 20:43 +08:00` 收录（`6p/3c`），官网无发布日期，对应 Apache-2.0 仓库 `4.44.0` 提交停在 `2026-12-08`；定位通过个人 Tailscale 组网在手机端监控与回复各台电脑本地 Claude Code 会话。
- **[Krummholz AI《Atlantic 27B 1.0 & Atlantic Lite 4B 1.0》](https://krummholz.ai/field-notes/atlantic-1-0/)**（`日期未确认`）：HN 于 `2026-12-11 18:56 +08:00` 收录（`2p/0c`），发布文未标日期（关联 Hugging Face 权重建于 `12-06`）；介绍两款“优先检索并引用出处、无记录时坦承不知”的 Apache-2.0 开源权重模型。

## 观察池

- **较旧背景与 HN 新热（`较旧背景` / `观察池`）**：
  - [`lexifina/lean-us-law`](https://github.com/lexifina/lean-us-law)（CC0-1.0，★358，HN **24p/5c** `2026-12-12 01:16 +08:00`，配套博客发表于 `12-05`）：用 Lean 4 形式化现行美国联邦法典与法规（75 万+条 USC 与 210 万+条 CFR 条款）自动检测条文自相矛盾与失效引用。
  - [`SakanaAI/AutoSim`](https://github.com/SakanaAI/AutoSim)（Apache-2.0，★135，博客 `12-09`、论文 `arXiv:2612.11280` 提交 `12-07`、昨日更新 README，HN `2p/0c`）：让编码 Agent 根据观测轨迹自动编写可读物理数值仿真代码并迭代拟合的程序化回归框架。
- **Show HN 早期工具与非商用实验（`观察池`）**：
  - [`Ricuicui/pioupiou-jepa-1.8`](https://huggingface.co/Ricuicui/pioupiou-jepa-1.8)（Show HN `6p/0c`，`非商用`：权重 CC BY-NC 4.0 / 代码 PolyForm Noncommercial）：无注意力机制的纯 CPU JEPA 语言模型及 Rust 推理引擎（不支持 `llama.cpp`/vLLM）。
  - [`accursedgalaxy.github.io/vk-evolve/`](https://accursedgalaxy.github.io/vk-evolve/)（Show HN `6p/1c`，MIT `v0.2.0` 12-10）：AMD/Intel/掌机 GPU 上 `ggml-vulkan` 剖析与调优补丁工具。
  - [`stoyan-stoyanov/openbotpolice`](https://github.com/stoyan-stoyanov/openbotpolice)（MIT，★7，Show HN `4p/0c`，Claude Code/Codex 本地后台对齐护栏）、[`mostafasudo/worktree-compose`](https://github.com/mostafasudo/worktree-compose)（MIT，★54，Show HN `3p/1c`，为并行编码 Agent 按 git worktree 隔离 Docker Compose 端口与数据库）、[`pandra-io/pandra`](https://github.com/pandra-io/pandra/)（Apache-2.0，★16，Show HN `5p/0c`）、[`ohseeeye/dossier`](https://github.com/ohseeeye/dossier)（Apache-2.0，★2，Show HN `3p/0c`）、[`UseKuriko/kuriko`](https://github.com/UseKuriko/kuriko)（Apache-2.0，★91，HN `6p/0c`，企业内部 AI 工具策略即代码治理）与 [`kagisearch/orion-linux`](https://github.com/kagisearch/orion-linux)（Apache-2.0，★110，HN `7p/1c`，`邻近信号`）。
- **GitHub Trending 常规迭代与榜单回流（`观察池`）**：
  - [`mksglu/context-mode v2.2.14`](https://github.com/mksglu/context-mode/releases/tag/v2.2.14)（Trending #1）、[`cloudflare/security-audit-skill`](https://github.com/cloudflare/security-audit-skill)（Trending #2）、[`KKKKhazix/khazix-skills`](https://github.com/KKKKhazix/khazix-skills)（Trending #5 / Python #2）、[`forcedotcom/sf-skills 1.75.0`](https://github.com/forcedotcom/sf-skills/releases/tag/1.75.0)（Trending #7）、[`MervinPraison/PraisonAI`](https://github.com/MervinPraison/PraisonAI)（Trending #9）、[`DietrichGebert/ponytail`](https://github.com/DietrichGebert/ponytail)（Trending #10）、[`weave-os/router`](https://github.com/weave-os/router)（Trending #11）、[`google-research/harness2`](https://github.com/google-research/harness2)（Python #9，较旧榜单回流）、[`vercel-labs/json-render`](https://github.com/vercel-labs/json-render)（TS #9）、[`netease-youdao/LobsterAI 2026.12.11`](https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.11)（TS #14，基于 DSH 构建）、[`pingdotgg/t3code v0.1.16-nightly.20261211.6081`](https://github.com/pingdotgg/t3code/releases/tag/v0.1.16-nightly.20261211.6081)（TS #17）、[`BytePioneer-AI/codex-host v0.43.1`](https://github.com/BytePioneer-AI/codex-host/releases/tag/v0.43.1)、[`gug007/lpm v0.7.87`](https://github.com/gug007/lpm/releases/tag/v0.7.87)、[`opsh-dev/opsh v0.2.1`](https://github.com/opsh-dev/opsh/releases/tag/v0.2.1) 与 [`thesysdev/openui @openuidev/dashboard-library@1.2.0`](https://github.com/thesysdev/openui/releases/tag/%40openuidev%2Fdashboard-library%401.2.0)。
- **政策与闭源生态邻近信号（`观察池` / `邻近信号`）**：
  - [《TRACE Act》开源 KYC 争论](https://impidev.substack.com/p/anthropic-ceo-dario-amodei-wants)（HN 1,846p/897c）、[OpenAI GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)（HN 1,170p/667c，详见 OpenAI 专题页）、[Anthropic 风险报告更新](https://www.anthropic.com/news/risk-report-updates)（HN 120p/106c，详见 Claude 专题页），以及 [TensorFlow 2.22 进入维护模式](https://developers.googleblog.com/whats-new-in-tensorflow-222/)（HN 12p/1c）。

## 来源链接

正文已完整嵌入并逐一去重核对全部独立来源 URL，与 `sources[]` 完全一一对应。

## 采集状态

- **检查窗口**：2026-12-10 11:00 至 2026-12-12 11:15（Asia/Shanghai，48 小时亮点窗口；重点聚焦 2026-12-11 11:00 之后的新增版本、开源工程复盘、论文与社区讨论；HN 讨论与旧文回热为 2026-12-11 11:00 至 2026-12-12 11:15 过去 24 小时，GitHub Trending 为 2026-12-12 11:02 快照）。
- **已检查来源**：Cline（`cline/cline` commits/releases/site）、Pi（`earendil-works/pi` releases/commits/`CHANGELOG.md`、`pi.dev/changelog`、`earendil.com/posts/radius/`、npm `@earendil-works/pi-coding-agent` 并确认 `badlogic/pi-mono` 重定向）、DeepSeek Harness（`deepseek-ai/deepseek-harness` `master` commits/releases/tags、npm `@deepseek-ai/dsh`、`dsh.works`、`deepseek-ai` 组织仓库）三个 Tier 1 渠道；OpenCode（`anomalyco/opencode` `dev` commits/releases/`opencode.ai/changelog`、npm `opencode-ai` 并确认 `sst/opencode` 重定向）、Aider（`Aider-AI/aider` / `paul-gauthier/aider`、PyPI `aider-chat`）、Continue（`continuedev/continue` 只读状态）、Roo Code（`RooCodeInc/Roo-Code` 归档状态）四个 Tier 2 渠道；扩展编码 Agent 与 Harness 生态（`can1357/oh-my-pi`、`ProtonLumo/lumo-code`、`DomynAI/domyn-agents`、`QwenLM/qwen-code`、`QwenLM/open-computer-use`、`charmbracelet/crush`、`ruvnet/ruflo`、`langchain-ai/deepagents`、`langchain-ai/langgraph`、`vercel/eve`、`aaif-goose/goose`、`stablyai/orca`、`NousResearch/hermes-agent`、`google-gemini/gemini-cli`、`garrytan/gstack`、`Kilo-Org/kilocode`、`OpenHands/OpenHands`、`microsoft/FreeHand`、`MiniMax-AI/minimax-code`、`cuga-project/cuga-agent`、`openai/openai-agents-python`、`anthropics/claude-code`、`openai/codex`、`netease-youdao/LobsterAI`、`opsh-dev/opsh`、`gug007/lpm`、`githubnext/projections`、`Dicklesworthstone/pi_agent_rust`、`nightly-labs/openbot`、`pingdotgg/t3code`、`BytePioneer-AI/codex-host`、`agentvivekkumar/dontbemichael`、`mksglu/context-mode`、`langbot-app/LangBot`、`forcedotcom/sf-skills`、`tirioncode/tirion`、`cloudflare/security-audit-skill`、`DietrichGebert/ponytail`、`weave-os/router`、`MervinPraison/PraisonAI`、`vercel-labs/json-render`、`KKKKhazix/khazix-skills`、`google-research/harness2`）；GitHub Trending overall / Python / TypeScript（2026-12-12）；Hacker News `front_page` 与 Algolia 48h 分页检索；arXiv `cs.AI`/`cs.LG`/`cs.CL`/`cs.SE` RSS（`Fri, 11 Dec 2026` 批次共 942 篇）与 `export.arxiv.org` API；Hugging Face Daily Papers API、HF Blog RSS 与模型 API；Simon Willison Atom；以及 Cloudflare Engineering/Changelog、Thinking Machines Lab、Proton Blog、AMD ROCm Blog、vLLM Blog RSS、Gavin Ray Blog、Expand Blog、SkillUnit、Argmin、Sean Goedecke、Google Research、Google Developers Blog、`openface-ai/openface`、`A79-ai/ampup-memory`、`SakanaAI/AutoSim`、`lexifina/lean-us-law`、`vllm-project/vllm`、`sgl-project/sglang`、`ggml-org/llama.cpp`、`unslothai/unsloth`、`ollama/ollama`、`huggingface/transformers`、`magnitudedev/magnitude`、`google/anneal`、`thesysdev/openui`、`jesdga95/basalt`、`hindsightai/hindsight`。
- **失败/受限来源**：匿名 `api.github.com` 存在速率限制（已改用已认证 `gh` CLI 全部核实）；`blog.vllm.ai/feed.xml` 旧路径已迁移至 `vllm.ai/blog/rss.xml`（已改用新 RSS 完成核实）；`proton.me/blog/lumo-code-api` 静态抓取为客户端渲染空壳（已改用 `google:browse` 与 `ProtonLumo/lumo-code` 核实，且 README 披露外部暂无法自源码编译）；`openface.co`、`research.google/pubs/why-agentic-coding-feels-more-draining-than-manual-coding/`、`fardesk.franzai.com/` 与 `krummholz.ai/field-notes/atlantic-1-0/` 未公布精确月日发布时间（已按规则标为空并归入“日期未确认”）。
- **候选与保留**：初始筛选候选 **178** 项，剔除昨日已报道且无实质更新的条目及非 AI/开源噪声后最终保留 **120** 个唯一来源；最终保留来源大于 0，未触发二次补搜（`secondPass=false`）。

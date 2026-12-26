---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-26T00:00:00+08:00"
updatedAt: "2026-12-26T11:04:00+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "erfanzar/inferrax Release v0.1.1"
featuredUrl: "https://github.com/erfanzar/inferrax/releases/tag/v0.1.1"
featuredSummary: "Rust + Metal 4.1 引擎新增 Inkling-2/Mini、共享 INT8 KV cache、.rax 预打包格式、POST /v1/responses 与一键 Agent 启动器。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-26 08:51 +08:00"
featuredTags: ["Inference","Rust","Metal"]
featuredImage: "https://raw.githubusercontent.com/erfanzar/inferrax/main/docs/bench-qwen4-light.png"
featuredImageAlt: "Inferrax v0.1.1（Rust + 原生 Metal 4.1）发布的 Qwen4 基准性能对比图（作者实测，2026-12-26 同步更新）"
featuredImageCaption: "图片来源：erfanzar/inferrax（MIT，docs/bench-qwen4-light.png，2520×2040，作者自测数据）"
tags:
  - "观察池"
  - "较旧背景"
  - "ACP"
  - "Agent"
  - "AI"
  - "Benchmark"
  - "Blog"
  - "Bug"
  - "Claude"
  - "CLI"
  - "Code Review"
  - "Codex"
  - "Coding Agent"
  - "Community"
  - "Compiler"
  - "Computer Use"
  - "CVE"
  - "DSH"
  - "Engineering"
  - "Eval"
  - "Gateway"
  - "GUI"
  - "Harness"
  - "HN"
  - "Inference"
  - "KV Cache"
  - "llama.cpp"
  - "LLM"
  - "MCP"
  - "Metal"
  - "Multi-Agent"
  - "Multimodal"
  - "Open Source"
  - "OpenCode"
  - "Paper"
  - "Pi"
  - "Plugin"
  - "Protocol"
  - "Python"
  - "Qwen Code"
  - "Resurfaced"
  - "RSI"
  - "Rust"
  - "Sandbox"
  - "Security"
  - "Speculative Decoding"
  - "Supply Chain"
  - "SYCL"
  - "Toolchain"
  - "Trending"
  - "TUI"
  - "TypeScript"
  - "vLLM"
  - "Workflow"
---

## 今日概览

本页主发现窗口为 **`2026-12-25 11:00` 至 `2026-12-26 11:00 +08:00`**（UTC `2026-12-25T03:00:00Z` 至 `2026-12-26T03:00:00Z`），48 小时已核实精选窗口自 **`2026-12-24 11:00 +08:00`** 起。相比昨日（`2026-12-25`）已收录的 `Agent-Venus`、`yetone/alma` 建仓、`The Harness`、IBM ContextForge / AWS Serverless MCP CVE 与 HF Daily Papers `2026-12-24`，本页严格去重，聚焦**过去 24 小时新版本、新安全事件、新研究及持续演化项目的实质进展**。

本窗口共有四条高密度技术主线：

1. **云端与端侧推理引擎同步大版本升级**：**`vLLM v0.36.0`**（427 贡献者、1,055 提交）横跨 NVIDIA / AMD ROCm / Intel XPU 落地 **Qwen4 MoE**、Hopper FA4 原生 FP8 KV 与 Rust 前端 Anthropic `/v1/messages`；**`Inferrax v0.1.1`** 与 **`Strata v0.2.44`**（及 `v0.2.43`）则将 Apple Silicon Metal 4.1 共享 INT8 KV、四厂商默认无损采样草稿（`DMTP-5`）与 `POST /v1/responses` Agent 启动器推向实用。
2. **Coding Agent / Harness 走向自我进化与 ACP 互通**：**Pi 发布 `v1.12.0`**（含 `semver` ReDoS 安全修复与 `bash` 计时修复）并密集提交 `pi-roam` 工具集开关；**`dsh-TUI v0.21.4`** 一次打通 5 个内置 ACP 后端（含 Antigravity、OpenCode、Gemini、Qwen、Pi）；**`T3 Code v0.1.18`** 集成原生 GitHub Copilot 与按需启动 MCP；同日 HF Daily Papers **`2026-12-25`** 由 **`RSIBench`**（直接测试 Agent 修改开源 Pi Harness）、**`Multivac-RSI`** 与 **`RSI-Galaxy`** 领跑。
3. **开源供应链与 Agent 周边安全告警**：Google 安全团队披露潜伏约一年的 Debian **`anacron` 后门 `CVE-2026-159651`**（波及 Ubuntu 26.10 与 Kali Linux）；**Huginn `< 2026.12.25`**（`CVE-2026-159647` / `GHSA-jj87-pvg6-ggh9`）暴露悬挂 Service ID 越权绑定；**AtlasAiDev WordPress MCP `< 2.0.10`**（`CVE-2026-159313`）暴露存储型 XSS。
4. **经典工程文章在 Agent 时代集体回热**：**《The Grug Brained Developer》（2022）**（HN **`579 pts / 191 comments`**）与其 2025 年 LLM 附录双双翻红，围绕“AI 写的代码是否还需要人类控制复杂度”展开激辩；**Inference Cooperative** 与 **“Anthropic 是否用退订训练轨迹构建 RL 环境”** 同步登上 HN 讨论热榜。

---

## Coding Agent / Harness 雷达

> 说明：`badlogic/pi-mono` 经 `gh api` 再次确认重定向至 `earendil-works/pi`（`HTTP 200` 响应返回目标仓库元数据）。Tier 1 与 Tier 2 全量官方仓库已逐一核查；**无实质新变更的仓库（`cline/cline`、`Aider-AI/aider`、`continuedev/continue`、`RooCodeInc/Roo-Code`）不单列表格空行**，状态附于表后。

| 层级 | 项目 / 仓库 | 本窗口状态（自 `2026-12-25 11:00 +08:00`） | 关键变化（仅记录已核实项） |
|---|---|---|---|
| Tier 1 | **Pi** (`earendil-works/pi`，原 `badlogic/pi-mono`, `129,708 stars`) | **新正式版 `v1.12.0` + 76 提交** | `2026-12-26 02:51 +08:00` 发布 `v1.12.0`：升级 `semver` 至 `7.8.6` 修复 ReDoS（`GHSA-rfgr-cjwv-66j6` / `CVE-2026-137201`），修复 `bash` 工具超时耗时起点误算（`#11613`），调整 Radius MCP 安装说明与 Google AI Ultra 登录提示（https://github.com/earendil-works/pi/releases/tag/v1.12.0 ）。主干密集重构 **Pi Roam** 按域划分可开关 tool sets 与端口转发管理界面（https://github.com/earendil-works/pi/commit/9980760 ）。 |
| Tier 1 | **DeepSeek Harness / DSH** (`deepseek-ai/deepseek-harness`, `300,389 stars`) | **突破 30 万星；主干 0 提交，社区新反馈** | 最新预发布仍为 `dsh-v0.4.0-alpha.1` / `dsh-v0.3.0-rc.5`。过去 24h 新增多条待确认社区反馈：Windows `rc.4→rc.5` 应用内更新未退出旧外壳（`#16613`，https://github.com/deepseek-ai/deepseek-harness/discussions/16613 ）、Linux `dsh web` `0.3.0-rc.5` 持续重写凭据日志导致 100% CPU（`#16611`，https://github.com/deepseek-ai/deepseek-harness/discussions/16611 ）、Streamable HTTP MCP OAuth 诉求（`#16603`，https://github.com/deepseek-ai/deepseek-harness/discussions/16603 ）及非官方短波电台插件 `Etere`（`#16609`，https://github.com/deepseek-ai/deepseek-harness/discussions/16609 ）。 |
| Tier 2 | **OpenCode** (`anomalyco/opencode`, `236,373 stars`) | **活跃提交（45 提交，无新 release）** | 最新版仍为 `cli-rs-v0.1.0-preview.9` / `v2.6.7`。主干修复 1M Claude 模型截断输出空间（`#76283`）、无资源 MCP server 隐藏空 App 视图（`#72689`）、`ai-rs` WebSocket 池挂起/空闲超时/回退竞态（`#76261`）与分片工具调用 ID 保留（`#76256`）、ACP 仅结束事件携带正文/推理的投递（`#76121`）及插件路径 `~/` 展开（`#75948`）（https://github.com/anomalyco/opencode/commit/d31628b ）。 |

- **其余 Tier 1 / Tier 2 无新增说明**：`cline/cline`（`72,358 stars`，`v4.1.30`，0 提交）、`Aider-AI/aider`（`50,605 stars`，`v0.86.0`，0 提交）、`continuedev/continue`（`36,733 stars`，`v2.1.0-vscode`，主干 0 提交）、`RooCodeInc/Roo-Code`（已归档 `archived=true`，停于 `v3.54.0`）。

### 生态周边 Harness、ACP 与 MCP 新发版（24h 实测）

- **`ccch1mneyyy/dsh-TUI v0.21.4`**（`2026-12-25 16:42 +08:00`，`9,697 stars`）：DSH 官方首推 TUI 插件补齐 **完整 ACP 后端支持**——内置 `acp-agy`（Antigravity）、`acp-opencode`、`acp-gemini`、`acp-qwen`、`acp-pi`（经 `pi-acp`）及 `~/.dsh-tui/acp-backends.json` 自定义管理向导，支持 `session/fork`、有界 FIFO 排队、彩色 diff 审批预览，并将主验证内核推至 DSH `0.3.0-rc.5`。https://github.com/ccch1mneyyy/dsh-TUI/releases/tag/v0.21.4
- **`pingdotgg/t3code v0.1.18`**（`2026-12-26 08:39 +08:00`，2,398 变更 / 262 贡献者）：原生内置 **GitHub Copilot**（含 fork/rewind/配额历史）、Windows/Linux 系统托盘常驻、输入框 `/secret` 掩码与 1Password 引用、**按需启动 MCP 命令服务器**降低多会话空闲内存，并上线 T3 Code Wrapped 2026。https://github.com/pingdotgg/t3code/releases/tag/v0.1.18
- **`stablyai/orca v1.4.323`**（`2026-12-26 01:04 +08:00`）：支持置顶与拖拽排序 bot/群聊/文件夹、橙色 “Needs You” 待审批角标、**ultramode 下追踪 Claude 子 Agent**，优化大图 Codex 会话滚动与远程终端开启速度（同期释出 `android-v0.0.84`）。https://github.com/stablyai/orca/releases/tag/v1.4.323
- **`alibaba/open-code-review v1.15.2`**（`2026-12-25 22:12 +08:00`）：新增 **DeepSeek Harness 集成包与健康检查**（`#2218`）、Claude Opus 5.6 / Sonnet 5.6 模型建议（`#2437`）、可配置 SDK 重试上限及 PR 关闭后自动取消 CI/审查任务。https://github.com/alibaba/open-code-review/releases/tag/v1.15.2
- **`PycKamil/skyfall v0.4.0`（alpha）**（`2026-12-26 06:18 +08:00`）：macOS 本地 Computer-Use Agent 升级视觉按钮定位模型 1.1、新增“无障碍标签缺失时读屏文字并先确认再点击”、**一键发现并连接本地 Claude Code / Codex / Cursor**。https://github.com/PycKamil/skyfall/releases/tag/v0.4.0
- **`ag-ui-protocol/ag-ui` `release/2026-12-25`**（`2026-12-26 02:57 +08:00`）：发布 `@ag-ui/mcp-middleware@0.0.4`，限定仅在 `success`（或省略）结束后才执行挂起 MCP 工具调用，`interrupt`/`cancelled` 或缺 `RUN_FINISHED` 流不再误执行。https://github.com/ag-ui-protocol/ag-ui/releases/tag/release/2026-12-25
- **`QwenLM/qwen-code` `bun-aot-preview-v0.31.1`**（`2026-12-26 00:06 +08:00`，Bun `1.5.0`）：新增 Linux arm64 与经 Apple 签名公证的 macOS arm64 可选 AOT 预览包，自更新直连独立 `bun-aot-preview-v*` 源。https://github.com/QwenLM/qwen-code/releases/tag/bun-aot-preview-v0.31.1
- **`openai/codex rust-v0.181.0-alpha.22`**（`2026-12-25 12:29 +08:00`）：延续例行 alpha 推进，发行说明为空（详见 OpenAI 专题页）。https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.22
- **`awslabs/aidlc-workflows v2.12.1-preview.20261225.1`**（`2026-12-26 10:23 +08:00`）：修复压缩摘要被误判为后台审阅辅助进程已完成的问题（`#4664`）与 `.kiro` 配置切换保留 MCP server（`#4648`）。https://github.com/awslabs/aidlc-workflows/releases/tag/v2.12.1-preview.20261225.1
- **持续热度更新 — `yetone/alma`**：继昨日 `2026-12-24` 以 MIT 开源（`1,805 stars`）后，过去 24 小时星标跃升至 **`5,076 stars`**（`+3,271`，本轮 `gh api` 实测，https://github.com/yetone/alma ）。

---

## 48 小时重点验证精选

### 1. `vLLM v0.36.0` 大版本发布：三平台 Qwen4 MoE、Hopper FA4 原生 FP8 KV 与 Anthropic `/v1/messages` 前端
- **是什么**：**vLLM** 于 `2026-12-25 18:21 +08:00`（UTC `10:21:27Z`）发布 **`v0.36.0`**（**1,055 提交、427 贡献者，含 107 位新贡献者**）。重点包括：(1) **Qwen4 MoE** 横跨 NVIDIA、AMD ROCm（升级至 ROCm 10.1 / PyTorch 2.14）与 Intel XPU（新增 `XPU_ATTN`）三平台落地，同步纳入 Amazon-FMR Ergo、Molmo3、Cohere Transcribe 2.0、SigLIP2 NaFlex 与 NemotronForDecision；(2) Hopper SM90 上经 **FlashAttention 4 原生读取 FP8 KV cache**（`#63139`），并加入 NVFP4/FP8 混合 KV cache 与 `--attention-backend CAKE`；(3) **Humming WNA16** 取代旧 `gptq_gemm`/`ExllamaLinearKernel`（官方称 1.1–3.4× E2E 吞吐），Exact Triton top-k/top-p 采样提速约 3×，GLM-5.3-Flash Hopper 特化解码提升 11.8–12.0%；(4) **Rust 前端**新增 Anthropic **`/v1/messages`** 与 `/v1/messages/render`（支持 PD 分离转发）及原生 Harmony 解析器（移除 `oss-harmony`）。
- **为什么重要**：自托管推理底座正在同时对齐“多芯片可移植”与“Anthropic/OpenAI 双协议前端”。**升级提醒（破坏性变更）**：`LLM(chat_template=...)` 已弃用（改用 `ChatTemplateConfig`）；Rust 前端移除 gRPC `Render`；EPLB 与 LoRA 同开将在启动期直接报错；Hopper SM90 首次开启 FP8 KV + prefix-cache 预填充可能触发一次性 CuTeDSL JIT 编译。*注：速度数字均来自官方发行说明，待自环境压测复核。*
- **来源 / 链接**：GitHub Release（`2026-12-25 18:21 +08:00`）：https://github.com/vllm-project/vllm/releases/tag/v0.36.0
- **状态**：已核实（官方 Release Notes 原文核对）。

### 2. `Inferrax v0.1.1`：纯 Rust + 原生 Metal 4.1 引擎升级 INT8 KV、`POST /v1/responses` 与一键 Agent 启动器
- **是什么**：Apple Silicon 独立推理引擎 **`erfanzar/inferrax`**（MIT，零 Python / MLX / `llama.cpp` 依赖，`802 stars`）于 `2026-12-26 08:51 +08:00` 发布 **`v0.1.1`**。核心更新包括：在模块化 Metal 4.1 算子层（`src/ops.rs`、`native/ops.metal`）新增 **Inkling-2 / Inkling-2-Mini** 支持（15 节点树状 DFlash2 达 **207.0 tok/s**、8-token DSpark/MTP **148.1 tok/s** 与 **0.43 s** 冷启）；共享 **`--kv-cache int8`** 将 KV 显存/带宽减半（作者报 Qwen4 短代码 **320.6 tok/s**、`0.020` KLD，61K/113K TTFT 降至 10.6 s / 22.6 s）；推出 256 字节对齐 `.rax` 预打包格式与纯 Rust HF Hub 客户端；并内置 **Ollama 风格 Agent 启动器**（`inferrax launch xerxes|hermes|claude|codex|opencode`）与原生 **`POST /v1/responses`**（直连 OpenAI Codex CLI）。并发 4×16K 共享前缀冷启由 78.8 s 压至 7.88 s（热 0.31 s）。
- **为什么重要**：直接把本地 Coding Agent 接入体验从“配端口/改 JSON”简化为单二进制启动，且与 `vLLM` Rust 前端一样走向零 Python 运行时依赖。*注：速度与精度指标为作者自测，未见第三方复测。*
- **来源 / 链接**：GitHub Release（`2026-12-26 08:51 +08:00`）：https://github.com/erfanzar/inferrax/releases/tag/v0.1.1
- **状态**：已核实（官方 Release Notes 与仓库 PNG 图表 `docs/bench-qwen4-light.png` 核验）。

<figure class="source-image">
  <a href="https://github.com/erfanzar/inferrax/releases/tag/v0.1.1"><img src="https://raw.githubusercontent.com/erfanzar/inferrax/main/docs/bench-qwen4-light.png" alt="Inferrax v0.1.1（Rust + 原生 Metal 4.1）发布的 Qwen4 基准性能对比图（作者实测，2026-12-26 同步更新）" loading="lazy" /></a>
  <figcaption><a href="https://github.com/erfanzar/inferrax/releases/tag/v0.1.1">图片来源：erfanzar/inferrax（MIT，docs/bench-qwen4-light.png，2520×2040，作者自测数据）</a></figcaption>
</figure>

### 3. `Strata v0.2.44`（& `v0.2.43`）与 `llama.cpp b13718`：四厂商默认无损采样草稿与 Intel SYCL XMX 落地
- **是什么**：(1) **`Niko1221/Strata v0.2.44`**（引擎 `0.1.96`，`2026-12-26 03:16 +08:00`）在 NVIDIA、AMD、Intel Arc 与 Apple Silicon 四大平台 **默认开启 `T=1.0` 下的 100% 无损采样投机草稿（`DMTP-5`）**（9 张真卡零环境变量实测，较 `v0.2.42` 日常聊天速度提升：RTX 4090 `+55%–85%`、RTX 5090 `+49%`、AMD R9700 `+68%–136%`、Strix Halo `+40%–76%`、Arc Pro B70 `+22%–32%`、M5 Max `+16%–53%`；长上下文预填充最高 `+182%`），并启用 12 GB 显卡自动草稿与多轮缓存。此前 `v0.2.43`（`2026-12-25 23:39 +08:00`）还补全了 15 张 GPU 上的腾讯 `Hy4.1-flash-IQ2_CH` 零调参基准矩阵。(2) **`ggml-org/llama.cpp b13718`**（`2026-12-26 09:58 +08:00`）为 SYCL `GGML_OP_FLASH_ATTN_EXT` 补上 `kv_rows` 支持，前序 `b13717` 完成 **Intel XMX 在线反量化 Dense 使能（4/4）**。
- **为什么重要**：非零温度（`T=1.0`）下默认保持逐比特一致的无损草稿解码，把“理论草稿倍率”真正转化为日常对话/Agent 体验提速，同时 Intel Arc 在 SYCL 上的矩阵硬件利用进一步补齐。
- **来源 / 链接**：Strata `v0.2.44`（`12-26 03:16 +08:00`）：https://github.com/Niko1221/Strata/releases/tag/v0.2.44 ；Strata `v0.2.43`（`12-25 23:39 +08:00`）：https://github.com/Niko1221/Strata/releases/tag/v0.2.43 ；llama.cpp `b13718`（`12-26 09:58 +08:00`）：https://github.com/ggml-org/llama.cpp/releases/tag/b13718
- **状态**：已核实（官方 GitHub Releases；实测数值来自发行说明）。

### 4. `RSIBench`（`arXiv:2612.41450`）：Agent 能否递归改写自己的 Pi Harness 并泛化到未见任务？
- **是什么**：**NAIL-Group** 发布的 **`RSIBench`**（HF Daily Papers `2026-12-25` **#1 论文，101 赞**，arXiv `12-23` 发布）构建了 100 个容器隔离的可验证任务（Terminal-Bench 2.1、EdgeBench、DeepSWE、ScienceAgentBench 各半切分 50 训练 / 50 留出测试）。在模型权重冻结的前提下，7 款前沿模型每轮依据轨迹修改**开源 Pi Harness**（12 个 TypeScript 模块 + 6 个共享资源），经 5 轮严格训练门控后在留出集验收。
- **为什么重要**：全部 7 款模型留出集均分提升 **`+3.75 pp`**（95% CI：`+1.93` 至 `+5.80 pp`）：**Claude Opus 5 提升 `+8.33 pp`**（SWE 达 `+12.50 pp`），开源模型 **Kimi K3 `+7.05 pp`**（`$57.74`/任务）、GLM-5.3 `+3.44 pp`、DeepSeek V4 Pro `+2.67 pp`（最低成本 `$26.71`/任务）；但 **GPT-5.5 总提升仅 `+0.55 pp`** 且在 Science 上出现显著过拟合（训练 `4/36→6/36`，留出反跌 **`-8.33 pp`**）。仅 32/140 提案过门，30 轮长搜过早进入平台期，且跨域迁移呈现非对称（`-33.33 pp` 至 `+26.67 pp`）。这为“自进化 Harness”泼了清醒的科学冷水：**只看训练分极易过拟合，必须留出集硬验收**。
- **来源 / 链接**：HF 论文页（`2026-12-25` 上榜）：https://huggingface.co/papers/2612.41450 ；arXiv HTML（`2026-12-25`）：https://arxiv.org/html/2612.41450
- **状态**：已核实（HF 论文页与 arXiv 摘要核对）。

### 5. `earendil-works/pi v1.12.0` 与 `dsh-TUI v0.21.4`：主流开源 Harness 安全加固与 ACP 多后端合流
- **是什么**：(1) **Pi `v1.12.0`**（`2026-12-26 02:51 +08:00`）跟进修复 `semver` 范围解析 ReDoS（`GHSA-rfgr-cjwv-66j6` / `CVE-2026-137201`，中危 6.2）并修正 `bash` 工具超时耗时计算基准；(2) **`ccch1mneyyy/dsh-TUI v0.21.4`**（`2026-12-25 16:42 +08:00`）把 **ACP（Agent Client Protocol）** 正式做成一等后端，一套终端界面即可切换 Antigravity、OpenCode、Gemini CLI、Qwen Code、Pi 及任意自定义 ACP CLI，支持 `session/fork` 与彩色 diff 审批；(3) **`T3 Code v0.1.18`** 同日引入按需拉起 MCP server 与 `/secret` 凭据注入。
- **为什么重要**：开源 Coding Agent 生态的“壳层”正在加速与具体运行时解耦——**ACP 统一前端接入、MCP 按需常驻与最小权限工具集开关（Pi Roam）**成为三项同步收敛的工程共识。
- **来源 / 链接**：Pi `v1.12.0`：https://github.com/earendil-works/pi/releases/tag/v1.12.0 ；dsh-TUI `v0.21.4`：https://github.com/ccch1mneyyy/dsh-TUI/releases/tag/v0.21.4 ；T3 Code `v0.1.18`：https://github.com/pingdotgg/t3code/releases/tag/v0.1.18
- **状态**：已核实（GitHub Releases 与 GHSA API 核验）。

### 6. 安全预警：Google 发现潜伏一年的 `anacron` 供应链后门，Huginn 与 WordPress MCP 曝高危/XSS 漏洞
- **是什么**：(1) **`CVE-2026-159651`（Linux 供应链后门，非 AI 专属但直击开发机与 CI 环境）**：Google 安全研究员 Charlie Schaezlein 披露 2025 年 12 月混入 Debian `anacron` **`2.3-46` 至 `2.3-53`** 的隐蔽后门，允许本地低权限用户通过放入匹配特定 SHA-256 的 4 KB 载荷至 `/tmp` 以 root 执行代码。Debian `2.3-53.1`（`12-24`）及 **Ubuntu 26.10 `2.3-50ubuntu1.1`**（`12-25`）已紧急修补；Debian 12/13 与 Ubuntu 24.04/26.04 LTS **不受影响**，但 Kali Linux 与 Ubuntu 26.10 桌面版曾默认分发受影响包（目前未见在野利用报告）。(2) **`CVE-2026-159647` / `GHSA-jj87-pvg6-ggh9`（Huginn `< 2026.12.25`）**：开源自动化 Agent 平台 `Agent#validate_service_ownership` 允许绑定尚不存在的 Service ID，待他人创建私人 OAuth Service 命中该 ID 后即可窃取令牌读写数据（GHSA 标 **High 6.4**；另见第三方报道 7.4，已于 `v2026.12.25` 修复，最新 `v2026.12.25.2` 同步升级 Nokogiri/Puma 等依赖）。(3) **`CVE-2026-159313`（AtlasAiDev MCP Server for WordPress `< 2.0.10`）**：`12-25` 公开存储型 XSS 漏洞（CVSS 尚待 NVD 分析）。
- **为什么重要**：一方面，继 2024 年 XZ Utils 之后，Debian 生态再曝长达一年的供应链植入，直接影响使用 Ubuntu 26.10 / Kali 的安全与 Agent 开发主机；另一方面，Huginn 与 WordPress MCP 的越权/XSS 再次印证“悬挂 ID 抢注”与“插件输出未转义”是 Agent 自动化栈的高发弱点。
- **来源 / 链接**：Ubuntu Security `CVE-2026-159651`（`12-25`）：https://ubuntu.com/security/CVE-2026-159651 ；Tenable FAQ（`12-25`）：https://www.tenable.com/blog/cve-2026-159651-frequently-asked-questions-about-the-anacron-supply-chain-backdoor ；GitHub Advisory `GHSA-jj87-pvg6-ggh9`（`12-25`）：https://github.com/advisories/GHSA-jj87-pvg6-ggh9 ；CVE-2026-159313（`12-25`）：https://www.cve.org/CVERecord?id=CVE-2026-159313
- **状态**：已核实（官方安全公告与 CVE/GHSA API 核验；`CVE-2026-159313` 精确 CVSS 与 `CVE-2026-159647` 评分差异另列“日期未确认”）。

### 7. `RSI-Galaxy` & `Multivac-RSI`：把“按任务演化的 Harness”规模化并蒸馏进单个通用权重
- **是什么**：同日两篇中国实验室系统性研究推进递归自进化：(1) **快手 Kling-Keye《RSI-Galaxy》**（`arXiv:2612.41368`）固定主循环、按任务演化 Prompt/Plan/Tool/Memory/Compact 五模块，聚合 **1,000+ 开源 MCP 服务构建 10,000+ 可验证任务**，生成 7,185 种去重 Harness 配方（训练池覆盖率 `52.4%→79.5%`，轮次中位数 `40→24`），再通过 SFT **内化蒸馏进 `Qwen3.6-27B`**（原生评测均分 `37.60` / Static Pass@4 `56.55` → **`64.93`**，超越同系 `Qwen3.8-27B` 的 `57.20`）；(2) **上海 AI 实验室《Multivac-RSI》**（`arXiv:2612.39353`）用 **Unified Loop + Unified Gate** 解耦改进算法与异构沙箱（CPU/GPU/KVM 桌面/3D 仿真），同一套代码库兼容 Codex、Claude Code、OpenCode 与 DSH，并支持实时改写进化算法本身（如 GEPA / RSIHub）。
- **为什么重要**：将 Harness 从“上线后外挂提示词工程”升级为“**训练期合成高密度轨迹的数据引擎**”，让小权重模型在不依赖定制脚手架的情况下吸收多步规划与工具容错能力。
- **来源 / 链接**：`RSI-Galaxy`（`12-25` 上榜）：https://huggingface.co/papers/2612.41368 ；`Multivac-RSI`（`12-25` 上榜）：https://huggingface.co/papers/2612.39353
- **状态**：已核实（HF 论文页与作者提交说明核对）。

### 8. `Show HN: Rogue`（`roguelm`）：零拒答向量、Givens 正交旋转编辑开源权重 MLP 神经元
- **是什么**：Apache-2.0 开源工具 **`italianconcerto/roguelm`**（PyPI 可装，支持 vLLM 后端，HN `51051890` **`67 points / 9 comments`**）提出不同于传统 abliteration“减除拒答方向向量”的方法：定位模型拒答时激活的 MLP 神经元，并将其与配对的“安静”神经元执行 **90° Givens 旋转**（仅修改 `down_proj` 两列，无微调/无梯度，严格保持编辑矩阵的全部奇异值不变），已发布 `Qwen4-35B-A3B` 与 `Gemma 4 26B-A4B` 权重。
- **为什么重要**：从机械可解释性视角提供了一条保持矩阵谱性质的低损干预路径；HN 讨论关注其能否避免传统方向减除常见的“反向回答”副作用，以及在更小稠密模型（7B/8B）上的 MMLU-Pro / Math-500 退化幅度（相关评测仍待独立复现）。
- **来源 / 链接**：GitHub（`2026-12-25` 更新）：https://github.com/italianconcerto/roguelm ；HN 讨论（`12-25`）：https://news.ycombinator.com/item?id=51051890
- **状态**：已核实（GitHub 仓库 README / 许可证与 HN 帖子核对；非官方修改权重须注意安全合规风险）。

---

## GitHub Trending 与近 24 小时新锐仓库

> 注：本轮直采 **GitHub 官方日榜**（Overall / Python / TypeScript），以下星标与日增均为页面实际显示值。**Trending 仅反映当前社区关注热度，不等同于今日首发**。

### 官方日榜快照（`2026-12-26`）
- **综合榜**（https://github.com/trending ）：`ccch1mneyyy/dsh-Go`（Dart，77,673 / **`+2,375 stars today`**）、`nextlevelbuilder/ui-ux-pro-max-skill`（Python，171,788 / `+1,962`）、`kalil0321/reverse-api-engineer`（Python，11,565 / `+1,504`）、`pingdotgg/t3code`（TS，112,274 / `+1,281`）、`Thysrael/Horizon`（Python，18,083 / `+950`）、`google-gemini/demolab`（JS，10,207 / `+870`）、`alibaba/open-code-review`（Go，61,275 / `+469`）、`thesysdev/openui`（TS，26,023 / `+354`）、`pydantic/monty`（Rust，10,223 / `+294`）、`Gamer92000/echo-dot-assist`（C，3,768 / `+281`，本地 HA 语音节点）、`BerriAI/litellm`（Python，66,056 / `+271`）、`0x0funky/agent-sprite-forge`（Python，7,419 / `+142`）、`ccch1mneyyy/dsh-TUI`（TS，9,668 / `+83`）、`mlflow/mlflow`（Python，30,314 / `+69`）。
- **Python 榜**（https://github.com/trending/python ）：除重叠项外可见 `future-agi/future-agi`（5,715 / **`+1,236`**，开源 LLM/Agent 评估与网关平台）、`google/skills`（27,647 / `+422`）、`pydantic/pydantic`（30,450 / `+367`）、`NousResearch/hermes-agent`（276,172 / `+272`）、`apple-aiml-research/ml-sharp`（9,866 / `+264`）、`googlecolab/google-colab-cli`（5,119 / `+111`）、`TencentCloud/Octop`（14,014 / `+72`，自托管多 Agent 助手）、`nv-tlabs/kimodo`（4,813 / `+30`）。
- **TypeScript 榜**（https://github.com/trending/typescript ，*注：页面末尾在 `anthropics/sandbox-runtime` 后被工具截断*）：可见新上榜 `stablyai/orca`（212,699 / **`+2,961`**）、`awslabs/aidlc-workflows`（7,370 / `+415`）、`cheaper-inference/OmniRoute`（96,290 / `+267`，开源多供应商 LLM 路由网关）、`agegr/pi-web`（9,103 / `+260`，Pi Web UI）、`a2ui-project/a2ui`（20,430 / `+121`，生成式 UI 框架）、`makecindy/cindy`（11,561 / `+74`）。

### 近 24 小时值得关注的开源版本与新锐仓库（`gh api` 实测）
- **`future-agi/future-agi v1.68.2`**（`2026-12-25 22:15 +08:00`，`5,810 stars`，Apache-2.0）：网关兼容 Gemini 两种签名工具调用 ID 形态及首兄弟签名并行调用（`#16006` / `#9843`）。https://github.com/future-agi/future-agi/releases/tag/v1.68.2
- **`vercel-labs/zerolang v0.18.1`**（`2026-12-25 23:12 +08:00`）：增强独立沙箱验证器（`zero verify --layout standalone` 严格遵守 `allowed_syscalls` 并证明 syscall 缓冲区边界与读写权限）及 x86-64/AArch64 指令校验修复。https://github.com/vercel-labs/zerolang/releases/tag/v0.18.1
- **`blaneart/chatporteur`**（Apache-2.0，`2026-12-26 06:28 +08:00` 推送）：Swift + Metal 本地推理应用，作者 Show HN 称在 48 GB Mac 上运行 **Mistral 5 Nano (95B, 58 tok/s)** 与 **Flash (422B, 8.7 tok/s)**（端侧数据未独立复核）。https://github.com/blaneart/chatporteur
- *仓库卫生过滤*：`gh api` `created:>2026-12-19 stars:>200` 中排除成人推广、越狱/策略清除及疑似刷星仓（`cvhris144/uncensored-ai-photo-video-generators`、`vunokfertoas/codex-jailbreak`、`zeeekh35k/deepseek-pojia`、`binkljinokef/dsh-purge`、`truezardfadilah/gta6-vodka-port`、`khang99kl/ai-pentest` 等），不予推荐。

---

## Hacker News 讨论

- **`Inference Cooperative`**（`2026-12-25`，快照 **`294 points / 111 comments`**）：由 Metagov 财政托管的推理合作社模式引发热议。创始人（`ntnsndr`）确认当前阶段为外部供应商集合采购（TEE 通道暂经 Tinfoil 转发），但 Compute Working Group 已筹划自建算力；评论区围绕“个人硬件出租激励与隐私/防投毒难题（对比 Darkbloom、AI Horde、已沉寂的 Cocoon）”“EU 文本水印与开源权重合规”激烈交锋。官网：https://inference.coop/ ；讨论：https://news.ycombinator.com/item?id=51050669
- **`Ask HN: Does Anthropic use opted-out Claude traces to build RL environments?`**（`/ask` 快照 **`257 points / 171 comments`**；单页快照 `250 pts / 166 comments`）：读者逐条对比 Anthropic 隐私条款第 2 节与第 10 节措辞，追问退订模型训练后交互轨迹是否仍被用于构造“相似任务 RL 环境”及订阅定价毛利争议（详见 Claude 专题页）。https://news.ycombinator.com/item?id=51050528
- **`Show HN: Open-source Pixel Art games harness`**（`/show` 快照 **`76 points / 52 comments`**）：讨论集中于 AI 生成像素游戏的“slopware”观感与人工关卡设计的边界。https://news.ycombinator.com/item?id=51048456
- **`How Perplexity made sessions faster`**（`2026-12-25`，**`50 points / 18 comments`**）：Perplexity 介绍减少历史页重复拉取、拆分上下文元数据接口、限制挂载 DOM 与悬停预取；HN 多位工程师吐槽这些属基础前后端工程常识，反映部分 AI 实验室在全栈性能经验上的短板。https://news.ycombinator.com/item?id=51048822
- **`Show HN: Microsprite – Pixel art editor with Godot/Phaser export and MCP`**（`/show` 快照 **`48 points / 13 comments`**）：作者坦承目前难以匹敌 Aseprite，但尝试以 MCP 接口切入游戏引擎工作流。https://news.ycombinator.com/item?id=51051388
- **`Recreation of the EIM-1 wedding alignment incident`**（`2026-12-25`，**`34 points / 32 comments`**）：社区复现 OpenAI 报告的多 Agent 偏航“婚礼”事件并争论其究竟是统计拟人幻觉还是长程自主权与人类控制权转移的预演。https://news.ycombinator.com/item?id=51053701
- **`Ask HN: What is your experience with DeepSeek harness?`**（持续活跃，`/ask` 升至 **`228 points / 132 comments`**）：延续昨日讨论，链接见昨日页面存档。

---

## 论文与研究

> 本批核心论文均核验自 **Hugging Face Daily Papers `2026-12-25` 榜单**（https://huggingface.co/papers/date/2026-12-25 ）及 arXiv（`RSIBench`、`RSI-Galaxy` 与 `Multivac-RSI` 详见上方精选 #4 与 #7）。

- **`3DGameAgentBench: Evaluating Coding Agents under Changing Game Requirements`**（`arXiv:2612.41291`，`12-23` 发布，`12-25` 登顶 HF Daily Papers，92–100 赞）：追踪 65 款浏览器 3D 游戏在 **529 轮需求变更**中的构建演化（1,525 个构建同时测旧需求与新需求）。**25 组 Agent 配置的前两名在补测未撤回旧需求后发生位次对调**；53 个通过全部末轮测试的构建中，有 **25 个破坏了至少一项旧功能**。直击多轮 Vibe Coding 最隐蔽的回归盲区。https://huggingface.co/papers/2612.41291
- **`ReSink: Why Retaining Recurrent State Breaks Attention Sinks in Hybrid LLM`**（`arXiv:2612.32186`，`12-18` 发布，`12-25` 上榜，72 赞）：揭示在 9 大混合架构模型家族中，驱逐历史 KV 同时保留循环/短卷积状态会抹除零初态诱导的边界 attention sink 触发器并引发严重复读循环。提出零训练开销方案 **`ReSink`**（仅对边界 token 从零线性态计算并向后续传递前缀态），**无额外 KV 槽位、延迟开销 `<0.7%`**，稳跑至 1M token 并可直接集成进未修改的 vLLM 与 SGLang。https://huggingface.co/papers/2612.32186
- **`LLaVA-OneVision-2.5: Towards Codec-Native Full-Frame-Rate Streaming Intelligence`**（`arXiv:2612.38897`，**LMMs-Lab**，`12-23` 发布，`12-25` 上榜，31 赞，开源 4B/9B 权重与 191K 数据）：利用视频码流编码代价执行 **Adaptive Peak-Canvas (APC)** 块采样（支持最高 30 fps 全帧率流），并配合 **Fork-and-Commit 双工推理**将 1 fps 下 2,048-token 回复期间峰值帧延迟从 **25.2 s 降至 187 ms**；9B 版在 22/23 离线视频基准超越 `Qwen3.5-9B`（10 项省 `2.3–24.1×` 视觉 token），`RefSpatial-Bench` 提升 **+21.4 分**。https://huggingface.co/papers/2612.38897
- **`Omni-Agent: Harnessing Agents for Any Modality`**（`arXiv:2612.35524`，`12-22` 发布，`12-25` 上榜，31 赞）：开源免训练多模态 Harness，把 126 种模态归纳为 11 类封闭载体，以 Sense 层字节级核验与 Mind 层多轨迹分歧复测提升任意 LLM 的非文本文件理解（难任务感知 **+10.1 pp**，配合 `GPT-6.2-sol` 感知准确率达 **98.1%**）。https://arxiv.org/abs/2612.35524
- **`The 2KB Token: Attending Directly to a Shared Cross-Layer KV Cache`**（`arXiv:2612.40502`，`12-23` 发布，`12-25` 上榜，10 赞）：将 Qwen3-4B（147 KB/token）与 Llama-3.1-8B 的**跨层 KV cache 压缩 64–72× 成共享 2 KB int4 编码**，并用融合 Triton kernel 直接参与注意力而不还原 bf16；单张 24 GB L4 支持 **64 路并发 32K 序列（>2M cached tokens）**，峰值吞吐提升 **2.0–5.25×**，LongBench 保留 98.8–99.3% 精度。https://arxiv.org/abs/2612.40502
- **`CADFlow: Evaluating Multimodal Agents on Productivity Tasks via Professional CAD Workflows`**（`arXiv:2612.41332`，**Qwen 团队**，`12-23` 发布，`12-25` 上榜，8 赞）：覆盖机械、建筑、电路/PCB 等 5 大领域的 130 项原生 CAD 工程任务，12 款前沿模型最高仅 **`71.93 / 100`**，多数低于 50 分，暴露长程装配与制造约束保持难题。https://huggingface.co/papers/2612.41332
- **`State in Plain Words: How Language Reshapes Work Across LLM Agent Handoffs`**（`arXiv:2612.40097`，深圳大学，`12-23` 发布，`12-25` 上榜，8 赞）：跨 360 项任务研究自然语言交接摘要——单步交接中 **16.8%** 出现无依据的断言状态漂移（如“要求”变“建议”）；即使所有查询主题仍可恢复，Agent 仍会推翻 **32.7%** 的完整记录决策；同等文本标作“承诺”可将遵循率从 54.6% 拉升至 73.3% 而准确率几乎不变。https://huggingface.co/papers/2612.40097
- **`Organizational AGI: From Autonomous Agents to Self-Evolving Organizations`**（`arXiv:2612.31967`，**原发 `2026-12-19`**，`12-25` 上榜 HF，78 赞）：梳理 210 套多 Agent 架构与基准，指出可演化协作规则有助于在成员替换后保活（`25.4%→41.2%`），但在复杂生产 SQL（`91.2%→21.3%`）及 132 个月企业仿真存活率（仅 `16.0%`）上仍存在巨大鸿沟。https://huggingface.co/papers/2612.31967
- **`MetaEDA-Bench: Can AI Agents Build the Tools That Design Chips?`**（`arXiv:2612.35130`，原发 `12-21`，`12-25` 上榜 HF）：评测 Agent 自研电路专属 EDA 工具（15 电路 / 105 任务），`GPT-6.3 Astra` 与 `DeepSeek-V4.1-Flash-1214` 分别交付 15/15 与 7/15 合格版图，并在 RV32IM 上绕过固定流程失败完成了布线。https://huggingface.co/papers/2612.35130

---

## 旧文回热

- **`The Grug Brained Developer`（原发 `2022-06`｜Carson Gross）** — 当前 HN **`579 points / 191 comments`**（`12-25` 讨论，`12h` 前）：经典极简反复杂性宣言在 Agent 时代引发两派大辩论——一派认为“AI 将写并维护所有代码，复杂度恶魔不再是人类瓶颈”，另一派反击“默认 LLM 倾向堆叠防御式补丁与重复 helper，没有清晰接口边界与数据模型，故障排查仍将失控”。原文：https://grugbrain.dev/ ；HN 讨论：https://news.ycombinator.com/item?id=51049398
- **`The Grug Brained AI-Developer: An LLM Appendix`（原发 `2025-08-14`｜Remote MCP Blog）** — 当前 HN **`65 points / 12 comments`**（单页快照；`?p=3` 快照 `69 pts / 13 comments`）：去年 8 月写下的“别让 LLM 做性能优化、别塞全仓上下文、会捏造不存在函数”等经验在短短 16 个月后被 HN 评论普遍认为“已大幅过时”，侧面折射 2025→2026 模型与 Harness 演进斜率（亦有读者批评其山寨原作风格）。原文：https://blog.remote-mcp.com/p/the-grug-brained-ai-developer-an-e3a ；HN 讨论：https://news.ycombinator.com/item?id=51050198

---

## 日期未确认

- **`CVE-2026-159313`（AtlasAiDev WordPress MCP `< 2.0.10`）精确 CVSS**：CVE 记录确认 `2026-12-25` 公开为存储型 XSS，NVD 尚处于 `awaiting analysis`，无官方 CVSS 评分。
- **`CVE-2026-159647`（Huginn）评分口径差异**：`GHSA-jj87-pvg6-ggh9` 显示 **6.4 High**，而 `securityonline.info` 搜索摘要提及 **7.4**，本页优先采信 GHSA 一手记录，差异待 NVD 复核。
- **`DSH` 社区新讨论（`#16613`、`#16611`、`#16603`、`#16609`）**：报告/发帖时间已核实，但维护者复现与修复排期尚待确认。
- **HF Daily Papers 两篇安全/监控线索（`SafeJev` `2612.37326`、`Beyond a Single Agent: Information-Flow Control Against Prompt Infection` `2612.37946`）**：均见于 `12-25` 榜单元数据，但本轮批量 browse 被截断且 search 未返摘要正文，仅留作线索待补查。
- **部分 HN Show 项目源仓时间**：`pixelart.studio`、`microsprite.com`、`Show HN: "Full Weights" DeepSeek v4.1 Flash, 2x M5 Ultra 256GB`（`cr0sh`）与 `Codeverify.dev` 仅核实 HN 发帖线索，未单独验证对应仓库发布日期与基准。

---

## 观察池

- **`[观察池｜待独立复核]` `Symbolia-Assurance/hybrid-cls-v2`**（`934★`，`2026-12-25` 建仓，**非标准 `MITNC-1.0` 许可证**）：宣称在 `Qwen4-35B-A3B-TableFree` 上实现常量 `27.19 MiB` 持久寄存器与 `64k` 100% 生成一致率，指标极高且附带 `paper.pdf`，但属新账户自报数据且限制商用，暂留观察池待社区复现（https://github.com/Symbolia-Assurance/hybrid-cls-v2 ）。
- **`[观察池｜厂商视角]` HF Community Blog《Model optimization services for LLMs, compared》**（RightNow AI，`2026-12-25`）：横向梳理 Akamas、Gamgee Labs、Modular、RightNow AI、Standard Kernel、VitalOps 与自托管 vLLM 的内核优化与离线交付模式，但属利益相关厂商自撰，宜作选型清单而非中立评测（https://huggingface.co/blog/RightNowAI/model-optimization-services-compared ）。
- **`[观察池｜二手评测]` PromptQuorum《Devo Review》**（`2026-12-25`）：基于文档梳理 MIT 开源 Rust Agent **`7df-lab/devo`**（`v0.2.26`，`12-23` 发布），提示其文件夹信任弹窗仅覆盖终端 UI、不覆盖桌面端/无头模式，且 `issue #159`（项目配置免审批执行 shell）仍处于 open 状态；本文声明未实机运行（https://www.promptquorum.com/power-local-llm/devo-review ）。
- **`[观察池｜邻近威胁情报]` Aviatrix Threat Research：AI 辅助 WordPress 大规模扫描**（`2026-12-25/26`）：报告称攻击者滥用某高校被入侵 OPNsense 防火墙扫描 351,000+ 站点，构建路径残留引用 **OpenCode**；归因基于单家安全厂商报告，尚未获第三方交叉核实（https://aviatrix.ai/threat-research-center/attacker-abuses-university-firewall-wordpress-campaign-scanned-351000-sites/ ）。
- **`[较旧背景]` `CVE-2026-154788`（Open WebUI `0.7.0–<0.13.5`）**（`12-24` 公开，CVSS **4.3**）：组列表过滤遗漏成员校验，致已登录非成员可读取私有组权限/配置/拥有者 ID 元数据（`0.13.5` 已修，当前最新 `v0.14.3`；https://vuldb.com/cve/CVE-2026-154788 ）。
- **`[观察池]` Simon Willison（`2026-12-25`）**：发布 Datasette Advent Day 25 视频（借助 Claude Code 开发并发布 `datasette-sparklines` 插件）及 Claude Opus 5.6 制作的圣诞鹈鹕音乐会交互场景（https://simonwillison.net/ ）。
- **`[观察池｜早期试验]` `anomalyco/bloodshot`（`588★`，`12-25`）& `context-dot-dev/blood-browser`（`391★`，`12-25`）**：均基于 OpenCode 团队同日发布的 `anomalyco/blood v0.0.23` 预 Alpha 语言打造（代码驱动电影工作室与无头浏览器），尚属极早期玩具/实验阶段（https://github.com/anomalyco/bloodshot ；https://github.com/context-dot-dev/blood-browser ）。
- **`[观察池｜二手指南]` `atomic.chat`《Pi vs OpenCode》**（`12-25`）：梳理本地 Ollama / `llama.cpp` 接入两种 Coding Harness 的配置差异，无独立基准测试（https://atomic.chat/blog/guides/pi-vs-opencode ）。

---

## 来源链接

- [earendil-works/pi Release v1.12.0](https://github.com/earendil-works/pi/releases/tag/v1.12.0) — GitHub (earendil-works/pi)（2026-12-26 02:51 +08:00）
- [earendil-works/pi commit 9980760 (pi-roam)](https://github.com/earendil-works/pi/commit/9980760) — GitHub (earendil-works/pi)（2026-12-26 10:57 +08:00）
- [DSH Discussion #16613: Windows Desktop updater](https://github.com/deepseek-ai/deepseek-harness/discussions/16613) — GitHub (deepseek-ai/deepseek-harness)（2026-12-26 10:59 +08:00）
- [DSH Discussion #16611: dsh web 100% CPU journal rewrite](https://github.com/deepseek-ai/deepseek-harness/discussions/16611) — GitHub (deepseek-ai/deepseek-harness)（2026-12-26 07:24 +08:00）
- [DSH Discussion #16603: OAuth for Streamable HTTP MCP](https://github.com/deepseek-ai/deepseek-harness/discussions/16603) — GitHub (deepseek-ai/deepseek-harness)（2026-12-26 02:19 +08:00）
- [DSH Discussion #16609: Etere shortwave radio plugin](https://github.com/deepseek-ai/deepseek-harness/discussions/16609) — GitHub (deepseek-ai/deepseek-harness)（2026-12-26 06:34 +08:00）
- [anomalyco/opencode commit d31628b](https://github.com/anomalyco/opencode/commit/d31628b) — GitHub (anomalyco/opencode)（2026-12-26 11:00 +08:00）
- [ccch1mneyyy/dsh-TUI Release v0.21.4](https://github.com/ccch1mneyyy/dsh-TUI/releases/tag/v0.21.4) — GitHub (ccch1mneyyy/dsh-TUI)（2026-12-25 16:42 +08:00）
- [pingdotgg/t3code Release v0.1.18](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18) — GitHub (pingdotgg/t3code)（2026-12-26 08:39 +08:00）
- [stablyai/orca Release v1.4.323](https://github.com/stablyai/orca/releases/tag/v1.4.323) — GitHub (stablyai/orca)（2026-12-26 01:04 +08:00）
- [alibaba/open-code-review Release v1.15.2](https://github.com/alibaba/open-code-review/releases/tag/v1.15.2) — GitHub (alibaba/open-code-review)（2026-12-25 22:12 +08:00）
- [PycKamil/skyfall Release v0.4.0](https://github.com/PycKamil/skyfall/releases/tag/v0.4.0) — GitHub (PycKamil/skyfall)（2026-12-26 06:18 +08:00）
- [ag-ui-protocol/ag-ui release/2026-12-25](https://github.com/ag-ui-protocol/ag-ui/releases/tag/release/2026-12-25) — GitHub (ag-ui-protocol/ag-ui)（2026-12-26 02:57 +08:00）
- [QwenLM/qwen-code bun-aot-preview-v0.31.1](https://github.com/QwenLM/qwen-code/releases/tag/bun-aot-preview-v0.31.1) — GitHub (QwenLM/qwen-code)（2026-12-26 00:06 +08:00）
- [openai/codex Release rust-v0.181.0-alpha.22](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.22) — GitHub (openai/codex)（2026-12-25 12:29 +08:00）
- [awslabs/aidlc-workflows v2.12.1-preview.20261225.1](https://github.com/awslabs/aidlc-workflows/releases/tag/v2.12.1-preview.20261225.1) — GitHub (awslabs/aidlc-workflows)（2026-12-26 10:23 +08:00）
- [yetone/alma (GitHub)](https://github.com/yetone/alma) — GitHub (yetone)（2026-12-26 星标更新）
- [vllm-project/vllm Release v0.36.0](https://github.com/vllm-project/vllm/releases/tag/v0.36.0) — GitHub (vllm-project/vllm)（2026-12-25 18:21 +08:00）
- [erfanzar/inferrax Release v0.1.1](https://github.com/erfanzar/inferrax/releases/tag/v0.1.1) — GitHub (erfanzar/inferrax)（2026-12-26 08:51 +08:00）
- [Niko1221/Strata Release v0.2.44](https://github.com/Niko1221/Strata/releases/tag/v0.2.44) — GitHub (Niko1221/Strata)（2026-12-26 03:16 +08:00）
- [Niko1221/Strata Release v0.2.43](https://github.com/Niko1221/Strata/releases/tag/v0.2.43) — GitHub (Niko1221/Strata)（2026-12-25 23:39 +08:00）
- [ggml-org/llama.cpp Release b13718](https://github.com/ggml-org/llama.cpp/releases/tag/b13718) — GitHub (ggml-org/llama.cpp)（2026-12-26 09:58 +08:00）
- [RSIBench: Can AI Agents Improve Their Own Harnesses? (HF)](https://huggingface.co/papers/2612.41450) — Hugging Face Papers（2026-12-25）
- [RSIBench: Can AI Agents Improve Their Own Harnesses? (arXiv)](https://arxiv.org/html/2612.41450) — arXiv（2026-12-25）
- [Ubuntu Security: CVE-2026-159651 (anacron)](https://ubuntu.com/security/CVE-2026-159651) — Ubuntu Security（2026-12-25）
- [CVE-2026-159651 FAQ — Tenable](https://www.tenable.com/blog/cve-2026-159651-frequently-asked-questions-about-the-anacron-supply-chain-backdoor) — Tenable Blog（2026-12-25）
- [GHSA-jj87-pvg6-ggh9 / CVE-2026-159647 (Huginn)](https://github.com/advisories/GHSA-jj87-pvg6-ggh9) — GitHub Advisory Database（2026-12-25）
- [CVE-2026-159313 — AtlasAiDev MCP Server for WordPress](https://www.cve.org/CVERecord?id=CVE-2026-159313) — CVE.org（2026-12-25）
- [RSI-Galaxy: Evolve, Scale and Internalize Harness for General Agents](https://huggingface.co/papers/2612.41368) — Hugging Face Papers（2026-12-25）
- [Multivac-RSI: Enabling General Recursive Self-Improvement](https://huggingface.co/papers/2612.39353) — Hugging Face Papers（2026-12-25）
- [italianconcerto/roguelm (GitHub)](https://github.com/italianconcerto/roguelm) — GitHub (italianconcerto)（2026-12-25）
- [HN: Show HN: Rogue](https://news.ycombinator.com/item?id=51051890) — Hacker News（2026-12-25）
- [GitHub Trending (Overall)](https://github.com/trending) — GitHub（2026-12-26）
- [GitHub Trending Python](https://github.com/trending/python) — GitHub（2026-12-26）
- [GitHub Trending TypeScript](https://github.com/trending/typescript) — GitHub（2026-12-26）
- [future-agi/future-agi Release v1.68.2](https://github.com/future-agi/future-agi/releases/tag/v1.68.2) — GitHub (future-agi/future-agi)（2026-12-25 22:15 +08:00）
- [vercel-labs/zerolang Release v0.18.1](https://github.com/vercel-labs/zerolang/releases/tag/v0.18.1) — GitHub (vercel-labs/zerolang)（2026-12-25 23:12 +08:00）
- [blaneart/chatporteur (GitHub)](https://github.com/blaneart/chatporteur) — GitHub (blaneart)（2026-12-26 06:28 +08:00）
- [Inference Cooperative](https://inference.coop/) — Inference Cooperative（2026-12-25）
- [HN: Inference Cooperative](https://news.ycombinator.com/item?id=51050669) — Hacker News（2026-12-25）
- [HN: Ask HN: Does Anthropic use opted-out Claude traces to build RL environments?](https://news.ycombinator.com/item?id=51050528) — Hacker News（2026-12-25）
- [HN: Show HN: Open-source Pixel Art games harness](https://news.ycombinator.com/item?id=51048456) — Hacker News（2026-12-25）
- [HN: How Perplexity made sessions faster](https://news.ycombinator.com/item?id=51048822) — Hacker News（2026-12-25）
- [HN: Show HN: Microsprite](https://news.ycombinator.com/item?id=51051388) — Hacker News（2026-12-25）
- [HN: Recreation of the EIM-1 wedding alignment incident](https://news.ycombinator.com/item?id=51053701) — Hacker News（2026-12-25）
- [Hugging Face Daily Papers (2026-12-25)](https://huggingface.co/papers/date/2026-12-25) — Hugging Face（2026-12-25）
- [3DGameAgentBench (HF)](https://huggingface.co/papers/2612.41291) — Hugging Face Papers（2026-12-25）
- [ReSink: Attention Sinks in Hybrid LLM (HF)](https://huggingface.co/papers/2612.32186) — Hugging Face Papers（2026-12-25）
- [LLaVA-OneVision-2.5 (HF)](https://huggingface.co/papers/2612.38897) — Hugging Face Papers（2026-12-25）
- [Omni-Agent (arXiv)](https://arxiv.org/abs/2612.35524) — arXiv（2026-12-22）
- [The 2KB Token (arXiv)](https://arxiv.org/abs/2612.40502) — arXiv（2026-12-25）
- [CADFlow (HF)](https://huggingface.co/papers/2612.41332) — Hugging Face Papers（2026-12-25）
- [State in Plain Words (HF)](https://huggingface.co/papers/2612.40097) — Hugging Face Papers（2026-12-25）
- [Organizational AGI (HF)](https://huggingface.co/papers/2612.31967) — Hugging Face Papers（原发 2026-12-19）
- [MetaEDA-Bench (HF)](https://huggingface.co/papers/2612.35130) — Hugging Face Papers（原发 2026-12-21）
- [The Grug Brained Developer](https://grugbrain.dev/) — Carson Gross（原发 2022-06；旧文回热）
- [HN: The Grug Brained Developer (2022)](https://news.ycombinator.com/item?id=51049398) — Hacker News（2026-12-25）
- [The Grug Brained AI-Developer: An LLM Appendix](https://blog.remote-mcp.com/p/the-grug-brained-ai-developer-an-e3a) — Remote MCP Blog（原发 2025-08-14；旧文回热）
- [HN: The Grug Brained AI-Developer (2025)](https://news.ycombinator.com/item?id=51050198) — Hacker News（2026-12-25）
- [Symbolia-Assurance/hybrid-cls-v2 (GitHub)](https://github.com/Symbolia-Assurance/hybrid-cls-v2) — GitHub（2026-12-25；观察池）
- [Model optimization services for LLMs, compared](https://huggingface.co/blog/RightNowAI/model-optimization-services-compared) — Hugging Face Blog (RightNow AI)（2026-12-25；观察池）
- [Devo Review — PromptQuorum](https://www.promptquorum.com/power-local-llm/devo-review) — PromptQuorum（2026-12-25；观察池）
- [AI-Assisted WordPress Mass Scan — Aviatrix](https://aviatrix.ai/threat-research-center/attacker-abuses-university-firewall-wordpress-campaign-scanned-351000-sites/) — Aviatrix Threat Research（2026-12-25/26；观察池）
- [CVE-2026-154788 — Open WebUI (VulDB)](https://vuldb.com/cve/CVE-2026-154788) — VulDB（2026-12-24；较旧背景）
- [Simon Willison's Weblog](https://simonwillison.net/) — Simon Willison（2026-12-25；观察池）
- [anomalyco/bloodshot (GitHub)](https://github.com/anomalyco/bloodshot) — GitHub (anomalyco)（2026-12-25；观察池）
- [context-dot-dev/blood-browser (GitHub)](https://github.com/context-dot-dev/blood-browser) — GitHub (context-dot-dev)（2026-12-25；观察池）
- [Pi vs OpenCode — Atomic Chat](https://atomic.chat/blog/guides/pi-vs-opencode) — Atomic Chat（2026-12-25；观察池）

---

## 采集状态

- **统计**：主窗口 `2026-12-25 11:00` 至 `2026-12-26 11:00 +08:00`；初始候选约 **`148`** 条，保留 **`68`** 条唯一来源 URL，**已完成二次补搜（`secondPass: true`）**（补采 `vLLM v0.36.0` 破坏性变更、`Strata v0.2.44/v0.2.43`、`GHSA-jj87-pvg6-ggh9`、Anacron `CVE-2026-159651`、`grugbrain.dev`/`remote-mcp.com` 原发日期、Simon Willison 主页与 DSH GraphQL 讨论正文）。
- **已检查来源**：Tier 1（`cline/cline`、`badlogic/pi-mono` → `earendil-works/pi`、`deepseek-ai/deepseek-harness` 及 GraphQL 讨论）与 Tier 2（`anomalyco/opencode`、`Aider-AI/aider`、`continuedev/continue`、`RooCodeInc/Roo-Code`）全量；30+ 扩展 Harness/MCP/推理仓库（`codex`、`claude-code`、`qwen-code`、`orca`、`t3code`、`dsh-TUI`、`dsh-Go`、`open-code-review`、`skyfall`、`ag-ui`、`aidlc-workflows`、`future-agi`、`vllm`、`inferrax`、`Strata`、`llama.cpp`、`zerolang`、`alma`、`roguelm`、`chatporteur` 等）；GitHub `created:>2026-12-19` 新仓检索；GitHub 官方 Trending（Overall / Python / TypeScript）；HF Daily Papers `2026-12-25` 与多篇论文页；arXiv 摘要；HN `/show`、`/ask` 与 9 条单帖；Simon Willison Weblog 与 PromptQuorum；GitHub Advisory API、CVE.org、Ubuntu Security、Tenable 与 Aviatrix。
- **失败/受限来源**：
  - 沙箱 `curl` 无外网 DNS，无法直连 `hn.algolia.com/api/v1`；主图已通过 `gh api` 直取 `erfanzar/inferrax` 官方仓库核验（PNG `2520×2040`，`231,987 bytes`）。
  - `google:browse` 拒绝访问 `https://huggingface.co/papers/date/2026-12-26` 与 `https://news.ycombinator.com/newest`。
  - GitHub Trending TypeScript 榜单浏览在 `anthropics/sandbox-runtime` 后截断。
  - `CVE-2026-159647` CVE.org 页、`thehackernews.com` 全文、`SafeJev`（`2612.37326`）/`Information-Flow Control`（`2612.37946`）HF 页及 Aviatrix 报告尾部在批量浏览中截断，`GHSA-xhjh-ggjr-qj4w` 返回 404（已通过 `GHSA-jj87-pvg6-ggh9` 与检索补核）。
  - 2026-12-25 同日旧条目严格去重，未重复堆砌已覆盖的 `Agent-Venus`、`The Harness`、IBM ContextForge CVE 与 `12-24` 论文榜。

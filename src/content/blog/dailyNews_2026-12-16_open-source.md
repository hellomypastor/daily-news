---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-16T00:00:00+08:00"
updatedAt: "2026-12-16T11:09:20+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "alibaba/open-guardrail（确定性证据动作门禁）"
featuredUrl: "https://github.com/alibaba/open-guardrail"
featuredSummary: "Apache-2.0 Go 项目（206★），12-15/16 连续合入 #65/#67/#68，为破坏性 MCP 与发布操作提供有时效的独立 ALLOW/DENY 门禁校验。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-16"
featuredTags: ["Agent","Guardrail","MCP","Open Source"]
featuredImage: "https://raw.githubusercontent.com/alibaba/open-guardrail/main/docs/images/readme-hero.png"
featuredImageAlt: "OpenGuardrail 证据门禁机制示意图：Agent 提交执行证据，系统生成有时效的 ALLOW/DENY 决策供执行工具放行前校验"
featuredImageCaption: "OpenGuardrail 证据驱动动作门禁流程示意（来源：alibaba/open-guardrail）。"
tags:
  - "观察池"
  - "较旧背景"
  - "旧文回热"
  - "日期未确认"
  - "Agent"
  - "Agent Infra"
  - "Agent Loop"
  - "Agent Memory"
  - "AI"
  - "AI for Science"
  - "Autonomous Driving"
  - "Benchmark"
  - "Browser Agent"
  - "Coding Agent"
  - "Compiler"
  - "Datasette"
  - "DeepSeek"
  - "DevTools"
  - "Diffusion"
  - "Edge AI"
  - "Engineering"
  - "Evaluation"
  - "Fine-tuning"
  - "FinTech"
  - "GitHub Trending"
  - "Go"
  - "Governance"
  - "GPU Kernel"
  - "Guardrail"
  - "Harness"
  - "HN"
  - "Inference"
  - "Interpretability"
  - "JavaScript"
  - "llama.cpp"
  - "LLM"
  - "Looped LM"
  - "MCP"
  - "Multi-Agent"
  - "NVIDIA"
  - "OCR"
  - "Open Source"
  - "Open Weights"
  - "Paper"
  - "Pretraining"
  - "Prompt Cache"
  - "Proxy"
  - "Quantization"
  - "Research"
  - "Reward Model"
  - "RL"
  - "RLHF"
  - "Robustness"
  - "Rust"
  - "Sandbox"
  - "SDK"
  - "Security"
  - "Skills"
  - "Software Engineering"
  - "Tabular"
  - "Test-Time Compute"
  - "Tier 1"
  - "Tier 2"
  - "Training Infra"
  - "TTS"
  - "vLLM"
  - "WebAssembly"
  - "WebGPU"
---

## 今日概览

过去 24–48 小时（Asia/Shanghai 2026-12-15 11:00 至 2026-12-16 11:00）的开源与工程动态集中在四条主线：**可扩展与安全受控的 Coding Agent Harness**、**对象存储可分叉沙盒与浏览器端推理**、**专项非自回归决策/奖励/表格小模型**，以及**高吞吐 Agent 工程复盘**。Sakana AI 正式开源基于 Rust 与 WebAssembly 中间件的编码 Agent 框架 `SakanaCode`；Fly.io 发布对象存储驱动、原生可 fork 与密文网关隔离的 `Sprites 2.0` GA，Simon Willison 同日给出 Datasette 沙盒适配器；`codex`、`opencode`、`oh-my-pi`、`qwen-code` 与 `gemini-cli` 在过去 24 小时密集围绕多智能体会签、提示缓存前缀锁定与代理隧道审计迭代；而 Hugging Face 的 `Diffusers.js`、NVIDIA `Nemotron 3.5 Decision 8B` / `Kumo-Labs TLP` 与阿里 `alibaba/open-guardrail` 则把端侧推理、结构化单步判断和确定性执行门禁推向可验证落地。

---

## Coding Agent / Harness 雷达

### Tier 1 核心开源项目

| 项目 | 仓库 / 官方入口 | 最新版本 / 状态（UTC / 截至 12-16） | 24–48h 实质动态与观察要点 |
| --- | --- | --- | --- |
| **Pi（原 `pi-mono`）** | [`earendil-works/pi`](https://github.com/earendil-works/pi) · [Changelog](https://pi.dev/changelog) | `127,299★` · 正式版仍为 `v1.10.0`（12-11）· `pushed_at: 2026-12-16T02:50:55Z` | 过去 24 小时 `main` 落地 15+ 提交，聚焦桌面与测试基础设施：`p4-mac`（ERNDL-1901，`6ec3caa`/`ac0c0d1`/`4724d57`）新增 `View -> Reload` / `⌘R` 并统一菜单快捷键与按键监听；`212eb1e` 修复 `p4` 加密 Secrets 通过表句柄而非事务读取；`75c07c4` 在 `/v1/web` 导出 `call_split`/`open_in_full` 子智能体图标；`59a0b0d`/`49c8950`/`692e4df`/`8155620` 为 `p4` 测试运行器补全 `--name`/`--node-arg`、每轮隔离临时目录并禁用 `node --test`；`1692b4b` 补充审查文档。 |
| **DeepSeek Harness（DSH）** | [`deepseek-ai/deepseek-harness`](https://github.com/deepseek-ai/deepseek-harness) · [DeepSeek Updates](https://api-docs.deepseek.com/updates/) | `295,644★` · `dsh-v0.3.0-rc.2`（12-14 prerelease）· `pushed_at: 2026-12-14T08:37:38Z` | 仓库与组织旗下其他仓库在过去 48 小时无新提交或新版本，`api-docs.deepseek.com/updates/` 仍停在 12-14。但 12-16 GitHub Discussions 集中暴露沙盒与路由需求：[#15790](https://github.com/deepseek-ai/deepseek-harness/discussions/15790) 报告 Windows 受限沙盒下 Agent 终端无法启动（仅 `danger-full-access` 可用）；[#15788](https://github.com/deepseek-ai/deepseek-harness/discussions/15788) 反馈 Windows 自动升级 `0.2.2-rc.5 -> 0.3.0-rc.2` 因工作目录文件锁触发 `MoveFileExW error 32`；[#15408](https://github.com/deepseek-ai/deepseek-harness/discussions/15408) 与 [#15789](https://github.com/deepseek-ai/deepseek-harness/discussions/15789) 聚焦按任务通过率/成本做 ModelOps 路由及浏览器会话实时接管。 |
| **Cline** | [`cline/cline`](https://github.com/cline/cline) · [Cline Blog](https://cline.bot/blog) | `72,196★` · 正式版 `v4.1.28`（11-26）· `main` 最新 `df56020`（12-13） | `main` 主干与官方博客近 48 小时无新发布（`pushed_at: 2026-12-15T22:33:13Z` 为开放 PR 分支更新），按规则不编造版本更新。活跃 PR 包括 `#16031`（调试端口失败时清理独立 Chrome 进程）、`#16024`（ACP 本地 Provider 启动）、`#16110`（切换模型保留待审批工具调用）及 `#16105`（SinoGate Provider）。 |

### Tier 2 与生态快检

- **OpenCode（[`anomalyco/opencode`](https://github.com/anomalyco/opencode)）**：`233,377★`，`pushed_at: 2026-12-16T03:01:51Z`（最新标签仍为 `process-daemon-v0.6.1`）。过去 24 小时 `dev` 分支落地 15+ 提交，核心推进多会话与子智能体会签：`#71503`（`4948144`，12-16 02:45Z）将 `session_tools` 转正为默认本地会话功能（启用 `opencode.session.create` / `opencode.session.prompt`，规避 `#71402` 的 CLI 死锁，工作区沙盒中仍默认关闭）；`#71464`、`#71470`、`#71501` 上线 `subagent_join`（本地/开发构建默认开启），在非持久子任务树结算前暂存子智能体终稿并会签 Code Mode 所属任务；桌面端同步合入 `#71534`（压缩分隔线排序）、`#71497`（查找预览）、`#71498`（Markdown 预览直接引用）与 `#71552`（Toast 长路径换行）。
- **Aider（[`Aider-AI/aider`](https://github.com/Aider-AI/aider)）**：`50,480★`，停留在 `v0.86.0`（`pushed_at: 2026-05-22`），过去 48 小时无新提交。
- **Continue（[`continuedev/continue`](https://github.com/continuedev/continue)）**：`36,691★`，停留在 `v2.1.0-vscode`（`pushed_at: 2026-12-09`），过去 48 小时无新提交。
- **Roo Code（[`RooCodeInc/Roo-Code`](https://github.com/RooCodeInc/Roo-Code)）**：`24,216★`，已于 2026-05-15 归档（`archived: true`，`v3.54.0`），原域名重定向至 `roomote.dev`，README 明确引导迁移至 ZooCode 或 Cline，不作分叉替代。
- **Codex（[`openai/codex`](https://github.com/openai/codex)）**：`138,680★`，12-15/16 发布 [`rust-v0.178.0`](https://github.com/openai/codex/releases/tag/rust-v0.178.0) 与 [`rust-v0.179.0-alpha.5`](https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5)。`0.178.0` 将合格账号未配置模型的新会话默认切至 GPT-6.3 Astra，上线独立 `/goal` 与 `/persistent` 持久模式（支持任务休眠期间用 `Tab` 纠偏）、Windows 实验性 `/agents` 云会话 `$skills` 选择、`/statusline` 自定义 MCP 页脚、`/status` 月度预算 70%/85% 预警，以及 `codex exec --json` 补全工具调用/钩子提示/子智能体与告警标记；`alpha.5` 期间合并 `#68392`（直连 MCP 混合输出）与 `#68384`（按单次 HTTPS 请求审查被拦截的 CONNECT 隧道）。
- **oh-my-pi（[`can1357/oh-my-pi`](https://github.com/can1357/oh-my-pi)）**：`41,216★`，12-15 发布 [`v19.7.0`](https://github.com/can1357/oh-my-pi/releases/tag/v19.7.0)，引入 `WireTools`（`commitWireTools`/`carryWireTools` 冻结初始工具定义，将延迟激活工具改以工具结果追加），在 GPT-5.4+ 与 OpenCode Go 上实现对话中途开启工具而不击穿 KV Prefix Cache，并新增 Gemini 3+ `streamFunctionCallArguments` 流式参数解析；12-16 追加 `/refresh tree` 与子智能体 `/refresh`。
- **Qwen Code（[`QwenLM/qwen-code`](https://github.com/QwenLM/qwen-code)）**：`31,403★`，12-15 发布 [`v0.30.3`](https://github.com/QwenLM/qwen-code/releases/tag/v0.30.3)，含 `#20686`（连续被拒工具调用未达阈值前自动压缩上下文并重试）、`#20698`（分离 ACP 钩子通知）、`#19844`（守护进程 artifact/worktree GC）与 `#20433`（Web Shell 注意力队列与 PR 分诊）；12-16 主干合入 `#20716`（模糊改动主动切入 Plan 模式）、`#20417`（MCP `nextCursor` 分页）与 `#19964`（守护进程钩子热重载 API）。
- **Gemini CLI（[`google-gemini/gemini-cli`](https://github.com/google-gemini/gemini-cli)）**：`110,013★`，12-15 发布 [`v0.75.0-preview.0`](https://github.com/google-gemini/gemini-cli/releases/tag/v0.75.0-preview.0)（`#30737` 强化封装 Git 策略、`#30711` 强制 HTTPS 凭据端点且禁止工作区 `.env` 注入代理/TLS 环境变量、`#30748` 修复 Bash 注释与续行解析）及 `v0.76.0-nightly.20261216.g92fd5619b`。
- **其他 Agent 与推理训练生态快检**：
  - `NousResearch/hermes-agent`（`273,078★`）：`canary.20261215T065603Z-v1.0.4`，插件 LintLang 修改指令校验逻辑。
  - `langchain-ai/deepagents`（`32,024★`）：12-15 合入 `#8444`（记忆写入与回复前凭据脱敏）、`#8521`（缓存稳定的延迟 MCP 定义）与 `#8520`（只追加 Planner 目标）。
  - `pydantic/pydantic-ai`（`21,720★`）：12-15/16 合入 `#18265`（Pax 校验项目 hook 脚本字节）、`a75bdb7`（按能力延迟开放工具集）与 `#18298`（截断超 1 MiB 工具参数）。
  - `aaif-goose/goose`（`57,725★`）：版本升至 `1.64.0`（`#14242`），`#14258` 修复关闭思考时 DeepSeek 仍开启 reasoning，`#13712` 记录单次 MCP 启动器日志。
  - `microsoft/FreeHand`（`12,317★`）：`#588` 禁止 MCP 服务器跟随 HTTP 重定向，`#679` 上报当前 Prompt 窗口与上下文大小；`OpenHands/OpenHands`（`95,626★`）推进 Cloud Agent Profiles 启动选项（`#20462`）；`paperclipai/paperclip`（`122,211★`）继 `v2026.1214.0` 后于 12-16 提交 `38db806` 为全部 5 套 harness 增加预热会话。
  - 推理/训练底座：`unslothai/unsloth`（`84,239★`）发布 [`v0.1.935-beta`](https://github.com/unslothai/unsloth/releases/tag/v0.1.935-beta) 支持 DeepSeek-V4.1-Flash SSD Engram 卸载；`ggml-org/llama.cpp`（`139,330★`）发布 [`b13358`](https://github.com/ggml-org/llama.cpp/releases/tag/b13358)（`#33473` MoE 缓存复用、`#33664` 量化/非对称 KV Flash Attention、`#34805` CUDA `MUL_MAT_ID`）；`vllm-project/vllm`（`98,910★`）合入 `#74551`（GLM-5.3 视频 token 预算）；`sgl-project/sglang`（`39,886★`）合入 `#54255`（持久化 CUDA Graph FlashInfer 策略）与 `#52095`（向量化 CuTe DSL GDN 解码）；`ollama/ollama`（`190,309★`）补齐 DeepSeek V4.1 上下文长度（`#20559`）与 Cloudflare Clef 2 MLX 支持（`#20436`）；`huggingface/trl`（`20,024★`）修复 DeltaNet dim=256 下 AsyncGRPO 每进程 3 GB 内存泄漏（`#8923`）；`huggingface/transformers`（`169,885★`）合入工具调用参数类型重铸（`#51683`）。

---

## 已验证亮点

### 1. Sakana AI 开源可扩展编码 Harness `SakanaCode`（Rust + WebAssembly）与 `Fugu Max v2`
- **简介**：Sakana AI 于 12-15 发布并开源通用编码 Agent 框架 [`SakanaCode`](https://github.com/SakanaAI/SakanaCode)（Apache-2.0，`164★`，12-16 持续推进 `#6`、`#29` 等修复），包含 Rust 核心 `sakanacode-core`、CLI `sakanacode` 与 SDK `sakanacode-sdk`，并配套发布闭源 API 编排模型 `Fugu Max v2`（[官方发布说明](https://sakana.ai/sakana-code-release/)）。
- **关键细节与意义**：Harness 将主循环、工具集、Prompt 模板与 UI 解耦，支持在 WebAssembly 沙盒内运行自定义中间件（例如安全拦截、上下文压缩或评估钩子），当前提供 macOS 桌面应用及 macOS/Linux CLI（Windows 尚在开发）。`Fugu Max v2` API 定价为每百万输入/输出/缓存 token $1 / $4.5 / $0.1，支持生成中途自适应模型故障切换；官方自测 5 项基准平均在 `xhigh` 下达 75.4%（单任务平均 $0.57），对比同模型下 Codex 72.5% 与 Pi 73.4%。值得注意的是，Sakana 明确声明在评估中排除了 `SWE-PolyBench Verified`，原因是其在非隔离网络环境下从 GitHub 下载了参考修复补丁，属于罕见且透明的评测披露。
- **来源与验证状态**：[Sakana AI 官方博客](https://sakana.ai/sakana-code-release/) · [GitHub 仓库](https://github.com/SakanaAI/SakanaCode)（已验证，2026-12-15 发布、12-16 持续提交；5 项基准与性价比对比为官方自报结果）。

### 2. Fly.io `Sprites 2.0` GA 落地可分叉对象存储沙盒，Simon Willison 同日发布 Datasette 沙盒后端
- **简介**：Fly.io 于 12-15 宣布 [`Sprites 2.0`](https://fly.io/blog/sprites-2/) 正式版（GA），全面重写编排器并采用自研基于对象存储的可分叉磁盘层；同日 Simon Willison 在其 Advent 系列发布 [`datasette-agent-sandbox-sprites`](https://simonwillison.net/) 与 [`datasette-secrets 0.3a1`](https://simonwillison.net/2026/Dec/15/datasette-secrets/)，将 Sprites 作为 Datasette Agent 沙盒的首个官方运行后端。
- **关键细节与意义**：Sprites 不再绑定单一 Fly Machine 宿主机：支持从基础/自定义容器镜像直接启动并秒级创建 Checkpoint 或 Fork 黄金镜像；同时引入临时 Scratch 盘、SSH/Cron/systemd 托管与 WireGuard Fly Connectors。最关键的安全边界在于**宿主机强制的网络策略与 Secret Gateway**：Slack、GitHub 或数据库密钥不再注入容器环境变量或文件，而是由宿主机网关按命名 TCP 服务授权代理注入，防止 Prompt 注入后直接外泄明文凭据。
- **来源与验证状态**：[Fly.io Sprites 2 博客](https://fly.io/blog/sprites-2/) · [Simon Willison 日志](https://simonwillison.net/) · [Datasette Secrets 文章](https://simonwillison.net/2026/Dec/15/datasette-secrets/)（已验证，2026-12-15 发布，HN 讨论 112 points）。

### 3. 编码 Agent 工具链密集迭代：提示缓存稳定化、多智能体会签与代理隧道审计
- **简介**：过去 24 小时多个主流 CLI/IDE Harness 集中发布了直接决定长程任务成本与安全性的核心更新：`codex` [`rust-v0.178.0`](https://github.com/openai/codex/releases/tag/rust-v0.178.0) / [`rust-v0.179.0-alpha.5`](https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5)、`oh-my-pi` [`v19.7.0`](https://github.com/can1357/oh-my-pi/releases/tag/v19.7.0)、`opencode` `#71503`/`#71464`、`qwen-code` [`v0.30.3`](https://github.com/QwenLM/qwen-code/releases/tag/v0.30.3) 与 `gemini-cli` [`v0.75.0-preview.0`](https://github.com/google-gemini/gemini-cli/releases/tag/v0.75.0-preview.0)。
- **关键细节与意义**：工程共识正迅速收敛到三件事：(1) **KV Prefix Cache 保护**——`oh-my-pi v19.7.0` 通过 `WireTools` 冻结初始工具 schema 并将延迟激活的工具以 tool result 追加，避免中途增删工具导致整段前缀缓存失效；(2) **跨会话与子智能体会签**——`opencode` 启用 `session_tools` 与 `subagent_join` 防止子任务未收尾即提前吐出终稿，而 `codex` 增加 `/goal`、`/persistent` 持久循环以及 `codex exec --json` 完整子智能体事件流；(3) **工具与网络纵深防御**——`codex alpha.5` 对拦截后的 HTTPS CONNECT 隧道逐请求审查，`gemini-cli` 禁止工作区 `.env` 覆写代理与 TLS 变量，防止仓库级投毒。
- **来源与验证状态**：见上述各 GitHub Release 与主干提交（已验证，2026-12-15 至 2026-12-16）。

### 4. Hugging Face 开源 `Diffusers.js`：257 个 WebGPU 核零转换运行 8 大生成模型家族
- **简介**：Hugging Face 与 Xenova 于 12-15 正式发布开源浏览器端多模态扩散推理库 [`Diffusers.js`](https://github.com/huggingface/diffusers.js)（`@huggingface/diffusers@preview`，Apache-2.0，[官方博客](https://huggingface.co/blog/diffusersjs)）。
- **关键细节与意义**：底层封装 257 个 `@huggingface/kernels` WebGPU 计算核，无需离线格式转换即可直接从 Hub 读取 `safetensors`、`GGUF`、`MLX` 与 `bitsandbytes NF4` 权重，开箱覆盖 `Qwen-Image 2.1`、`FLUX.3 Klein`、`Ideogram 4.6`、`DreamLite`、`Bonsai Image`、`Kandinsky ImageSR 2.0`、`Wan 2.1` 与 `ACE-Step 1.5`。同种子噪声与 PyTorch/MPS 数值对齐；在 Apple M4 Max 上单步推理速度达 PyTorch MPS 的 `1.00x–1.18x`（需 Chrome 开启 `--enable-unsafe-webgpu` 子组矩阵特性以获得峰值性能，默认回退至 WebGPU float32），仓库亦随附 `AGENTS.md`。
- **来源与验证状态**：[Hugging Face Blog](https://huggingface.co/blog/diffusersjs) · [GitHub 仓库](https://github.com/huggingface/diffusers.js)（已验证，2026-12-15 发布）。

### 5. 结构化决策与表格底座：NVIDIA `Nemotron 3.5 Decision 8B`、`Kumo-Labs TLP` 与 IBM `RAD-TFM` 对照
- **简介**：12-15 NVIDIA 一口气开源两项非通用自回归方向的实用基础模型与工具集——快速结构化决策模型 [`NVIDIA Nemotron 3.5 Decision 8B`](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/)（OpenMDW-1.1，BF16/NVFP4）与表格语言预测模型 [`Kumo-Labs TLP`](https://huggingface.co/blog/nvidia/nvidia-kumo-labs-tabular-language-prediction-model)（代码 [`NVIDIA/structured-data-models`](https://github.com/NVIDIA/structured-data-models)，Apache-2.0，`573★`，12-16 仍在更新）；同日 IBM Research 在 HF 公开分布式鲁棒表格生成 [`RAD-TFM`](https://huggingface.co/blog/ibm-research/rad-tfm)（NeurIPS 2026 接收）。
- **关键细节与意义**：`Nemotron 3.5 Decision 8B` 基于 `Nemotron-Labs-Diffusion-8B`（8.49B 双向密集网络）蒸馏，不做逐 token 自回归生成，而是单次前向直接输出合规 JSON 概率分布与评分（RTX PRO 6000 中位延迟约 18ms，支持 vLLM/SGLang/Transformers），适合用作路由、策略判定或工具排序器。`Kumo-Labs TLP` 则通过 TFM 编码器 + Nemotron 3 Nano 投影器将 7.1 万行关系表（约等价 2100 万文本 token）压缩为固定软 token，最大上下文下加速约 15x。IBM `RAD-TFM` 提供了重要制衡视角：其对抗式分布鲁棒合成生成器显式暴露了包括 NVIDIA Kumo-large 在内表格基础模型在缺失值结构上的盲区。
- **来源与验证状态**：[NVIDIA Decision 博客](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/) · [NVIDIA Kumo-Labs TLP](https://huggingface.co/blog/nvidia/nvidia-kumo-labs-tabular-language-prediction-model) · [structured-data-models](https://github.com/NVIDIA/structured-data-models) · [IBM RAD-TFM](https://huggingface.co/blog/ibm-research/rad-tfm)（已验证，2026-12-15 至 2026-12-16）。

### 6. 确定性门禁与低延迟评估基础设施：`alibaba/open-guardrail`、`Kreflux-Reward-9B` 与 `Gradium Phonon`
- **简介**：面向生产 Agent 的外部校验与轻量模型在 12-15/16 密集补位：阿里巴巴于 [`alibaba/open-guardrail`](https://github.com/alibaba/open-guardrail)（Apache-2.0，Go 1.27+，`206★`）连落 `#65`、`#67`、`#68`；[`Kreflux-Reward-9B`](https://huggingface.co/blog/Kreflux/kreflux-reward-9b)（Apache-2.0）发布单次前向混合线性注意力奖励模型；[`Gradium Phonon 4.5M/6.8M/13M`](https://gradium.ai/blog/phonon-gets-smaller-dec-2026) 发布超轻量开放权重语音合成模型。
- **关键细节与意义**：`open-guardrail` 提出把“过滤文本”与“放行动作”分开：Agent 执行破坏性 MCP 调用或上线变更前，由外部独立校验器根据冻结输入与场景包产出带时效的确定性 `ALLOW` / `DENY` 门禁票据（12-16 提交 `48da869` 已接入本地 Run API）。`Kreflux-Reward-9B` 剥离 `Qwen3.5-9B` 视觉塔得到 7.94B 混合架构（24 层 GatedDeltaNet + 8 层全注意力，262K 上下文），A100 上单卡达 26.66 answers/s、RewardBench 2 获 `75.21`，作者同时坦诚指出 Precise IF 仅 `45.63` 并受流畅度/冗长度偏置影响。`Gradium Phonon 13M` 含 2.7M 编解码器仅 22.1 MB（q8），难句 WER 1.83%、Elo 1563，优于上代 31M 与 Kokoro 82M。
- **来源与验证状态**：[alibaba/open-guardrail](https://github.com/alibaba/open-guardrail) · [Kreflux-Reward-9B 博客](https://huggingface.co/blog/Kreflux/kreflux-reward-9b) · [Gradium Phonon 博客](https://gradium.ai/blog/phonon-gets-smaller-dec-2026)（已验证，2026-12-15 至 2026-12-16）。

<figure class="source-image">
  <a href="https://github.com/alibaba/open-guardrail"><img src="https://raw.githubusercontent.com/alibaba/open-guardrail/main/docs/images/readme-hero.png" alt="OpenGuardrail 证据门禁机制示意图：Agent 提交执行证据，系统生成有时效的 ALLOW/DENY 决策供执行工具放行前校验" loading="lazy" /></a>
  <figcaption><a href="https://github.com/alibaba/open-guardrail">OpenGuardrail 证据驱动动作门禁流程示意（来源：alibaba/open-guardrail）。</a></figcaption>
</figure>

### 7. 高吞吐 Agent 工程复盘：Loop Engineering、Go 团队治理与 SDK 体积陷阱、Google `Oneiromancy`、Unsloth 64GB 推理
- **简介**：12-14 至 12-15 多篇硬核一线工程复盘集中刷屏：[`Principles of Loop Engineering`](https://jonathannen.com/principles-of-loop-engineering/)、Go 官方 [`Go Contributions in the LLM Era`](https://go.dev/blog/llm-era)、[`jo3-l.dev` Go AI SDK 75 MB 体积解剖](https://jo3-l.dev/posts/chonky-sdk/)、Google 开源博客 [`Oneiromancy` 自主流水线](https://opensource.googleblog.com/2026/12/building-an-autonomous-agent-pipeline-for-an-open-source-fantasy-football-app.html) 与 [`Unsloth DeepSeek-V4.1-Flash`](https://unsloth.ai/docs/models/deepseek-v4.1-flash) 本地运行方案。
- **关键细节与意义**：
  - **Loop Engineering（HN 535 pts / 352 评论）**：提出日产 100–200 PR 下的 9 条闭环原则（`T = C/(1-A)` 修复乘数、DAG 分片所有权、git trailers 把 CI 从 10 分钟压到 90 秒、冷读 diff 评分把 C 级以下 PR 从 33% 降至 8% 等）。
  - **Go 治理与链接器踩坑**：Go 官方显示近 3 个月外部 CL 总量翻倍、低频作者 CL 增至 3 倍但合入率腰斩至 30%，官方重申禁止 AI co-author 并要求提交者逐行理解代码；另一篇实测揭示 Anthropic（25 MB）与 OpenAI（51 MB）Go SDK 合计让二进制暴涨 75 MB，根因是 `html/template` 触发 `reflect.Value.MethodByName` 全局禁用链接器死代码消除（额外保留 ~500 个方法），且 `init()` 联合类型注册保留了所有未使用分支。
  - **Google `Oneiromancy` 与 Unsloth**：Google 用“需求/审查 vs 编码”双层子智能体池 + 遥测自省循环构建 Apache-2.0 应用，将人工审查耗时压缩 89%（12.0 分钟降至约 1.3 分钟）；Unsloth 结合 [`v0.1.935-beta`](https://github.com/unslothai/unsloth/releases/tag/v0.1.935-beta) 借 MoE LRU 缓存与 SSD `mmap` 流式读取 110.6 GB Engram 表，使 233 GB 的 `DeepSeek-V4.1-Flash` `UD-IQ1_S` 量化版可在 ~64 GB 内存环境运行（同时给出配对置换检验反例，未复现 ISTA-DASLab GSQ-RCO 的精度恢复声明）。
- **来源与验证状态**：[Principles of Loop Engineering](https://jonathannen.com/principles-of-loop-engineering/) · [Go Blog](https://go.dev/blog/llm-era) · [chonky-sdk](https://jo3-l.dev/posts/chonky-sdk/) · [Google Open Source Blog](https://opensource.googleblog.com/2026/12/building-an-autonomous-agent-pipeline-for-an-open-source-fantasy-football-app.html) · [Unsloth Docs](https://unsloth.ai/docs/models/deepseek-v4.1-flash) · [Unsloth v0.1.935-beta](https://github.com/unslothai/unsloth/releases/tag/v0.1.935-beta)（已验证，2026-12-14 至 2026-12-15）。

### 8. `commaai/openpilot v1.0` 正式发布（MIT，统一端到端驾驶策略 + 世界模型 RL）
- **简介**：comma.ai 于 12-15 发布 [`openpilot v1.0`](https://github.com/commaai/openpilot/releases/tag/v1.0)（MIT，`64,556★`，[发布博客](https://blog.comma.ai/openpilot1.0/)），距离首个 alpha 已整整十年。
- **关键细节与意义**：将转向、加速与制动全面统一为单个端到端策略模型，基于 1000 万分钟人类驾驶录像预训练并接入自研可学习世界模型进行 RL 后训练，同时开启常驻驾驶员困倦检测。需谨慎标注：博客声称在 NVIDIA 驾驶基准超越 Alpamayo 与 Qwen-Drive 的结论尚属官方自测，尚待独立复现；HN 讨论区（596+ pts / 229+ 评论）亦重点探讨了高温环境与不同车型兼容稳定性问题。
- **来源与验证状态**：[comma.ai 博客](https://blog.comma.ai/openpilot1.0/) · [openpilot v1.0 Release](https://github.com/commaai/openpilot/releases/tag/v1.0)（已验证，2026-12-15 发布，HN 讨论最热科技条目之一）。

---

## GitHub Trending（2026-12-16 日榜）

仅记录 [`github.com/trending`](https://github.com/trending) 及 Python / TypeScript / Rust 分榜页面实际展示的 star 与日增数据（已过滤与 AI/DevTools 无关的娱乐仓库；老仓回潮与高风险代理另见下文标注）：

| 榜单 | 仓库 | 主语言 | 页面展示 Stars / 日增 | 核验摘要与归类说明 |
| --- | --- | --- | --- | --- |
| Overall | `heygen-com/hyperframes` | TypeScript | `106,724★` / `+3,193 today` | HeyGen 视频/帧编排开源框架，12-15 发布 `v0.10.46`。 |
| Overall | `BitterSecurity/Decepticon` | Python | `16,031★` / `+1,685 today` | 开源渗透测试 Agent 平台（Apache-2.0），12-15/16 连续推进 Rust 重写与 MCP 发现摘要修复。 |
| Overall | `mksglu/context-mode` | JavaScript | `41,176★` / `+968 today` | 面向编程助手的上下文裁剪/会话优化工具，12-16 连续合入 `#1504`/`#1536`。 |
| Overall | `mattpocock/skills` | Shell | `348,278★` / `+953 today` | Agent Skills 工程化提示与工作流集合（MIT），12-15 连续更新 `#1612`/`#1609`/`#1608`。 |
| Overall | `NousResearch/hermes-agent` | Python | `273,019★` / `+672 today` | Nous 开源多端 Agent 框架，参见 Tier 2 快检。 |
| Overall | `obra/superpowers` | Shell | `338,508★` / `+588 today` | 编码 Agent 规范化技能集（MIT，`v7.1.0` 12-12，12-15 仍有推送）。 |
| Overall | `openai/plugins` | JavaScript | `9,194★` / `+106 today` | OpenAI 官方插件集合，12-14 合入 `#450` Daybreak 安全技能集。 |
| Overall | `shiyu-coder/Kronos` | Python | `49,448★` / `+76 today` | 金融 K 线序列基础模型。 |
| Python | `debpalash/VoiceStudio` | Python | `128,444★` / `+826 today` | 开源本地语音工作室（AGPL-3.0，12-13 更新）。 |
| Python | `Alishahryar1/free-claude-code` | Python | `80,437★` / `+761 today` | 多后端免费额度代理封装（12-16 `v6.19.81`，列入`观察池`）。 |
| Python | `openai/skills` | Python | `30,198★` / `+509 today` | 自 2026-06-22 `#496` 起已标明弃用，仅旧仓库回潮（列入`观察池`）。 |
| Python | `microsoft/markitdown` | Python | `202,101★` / `+299 today` | 微软文档转 Markdown 预处理工具。 |
| Python | `google-research/harness2` | Python | `28,997★` / `+246 today` | Google Research 开源评测框架（`arXiv:2610.14224`，`pushed_at: 2026-11-02`，列入`观察池`）。 |
| Python | `beenuar/AiSOC` | Python | `9,005★` / `+175 today` | 开源 AI 安全运营中心（AGPL-3.0），12-16 持续提交。 |
| Python | `VectifyAI/PageIndex` | Python | `41,332★` / `+43 today` | 无向量树状文档索引 RAG 工具（MIT，`v0.8.13` 12-15）。 |
| Python | `oraios/serena` | Python | `32,272★` / `+40 today` | LSP 语义代码检索 MCP 工具包（12-14 有更新）。 |
| TypeScript | `cursor/plugins` | TypeScript | `25,191★` / `+780 today` | Cursor 插件生态仓库，12-16 合入 `#1550`/`#1548`。 |
| TypeScript | `KeygraphHQ/shannon` | TypeScript | `54,385★` / `+608 today` | 自主安全渗透测试 Agent 框架。 |
| TypeScript | `paperclipai/paperclip` | TypeScript | `122,084★` / `+283 today` | 多 Harness 编排控制面，参见 Tier 2 快检。 |
| TypeScript | `AgnesAI-Labs/agnes-harness` | TypeScript | `4,562★` / `+182 today` | `pushed_at: 2026-12-16T02:31Z` 但 `main` 可见提交止于 12-10 `#876`，列入`日期未确认`。 |
| TypeScript | `openclaw/openclaw` | TypeScript | `396,226★` / `+128 today` | 长周期桌面/终端 Agent 热门项目。 |
| Rust | `AlexsJones/llmfit` | Rust | `41,143★` / `+486 today` | 硬件显存/内存算力与本地模型匹配工具（昨日已报道 `v1.1.26`）。 |
| Rust | `longbridge/gpui-kit` | Rust | `22,981★` / `+467 today` | Rust GPUI 组件库（昨日已报道 `v1.0.0`）。 |
| Rust | `openai/codex` | Rust | `138,665★` / `+193 today` | 见 Tier 2 与亮点 3。 |
| Rust | `cjpais/Handy` | Rust | `42,737★` / `+159 today` | 本地离线语音转写输入工具。 |
| Rust | `NextAgentX/qoder-trae-workbuddy-switch` | Rust | `627★` / `+31 today` | 多 IDE 账号切换 Tauri 工具（列入`观察池`）。 |

---

## HN 讨论

- **OpenPilot 1.0（`#50909348`，596–622 pts / 229–234 评论）**：围绕十年端到端演进、消费级硬件可靠性与车内散热展开热议（[原文](https://blog.comma.ai/openpilot1.0/)）。
- **Principles of Loop Engineering（`#50903585`，530–535 pts / 349–352 评论）**：聚焦高吞吐 Agent 团队如何防止架构熵增与代码库腐化（[原文](https://jonathannen.com/principles-of-loop-engineering/)）。
- **Go Contributions in the LLM Era（`#50905666`，329–341 pts / 113–117 评论）**：围绕开源维护者审查带宽被低质 AI PR 消耗的治理难题展开辩论（[原文](https://go.dev/blog/llm-era)）。
- **Anthropic 与 OpenAI Go SDK 让二进制暴涨 75 MB（`#50906767`，170 pts / 104 评论）**：对 `html/template` + `reflect.Value.MethodByName` 关闭 Go 死代码消除机制进行了深入技术拆解（[原文](https://jo3-l.dev/posts/chonky-sdk/)）。
- **Brazil's Nubank 推出面向 AI Agent 的 MCP 服务器（126 pts / 61 评论）**：支持 OAuth 鉴权下的余额查询与 Pix 转账发起，关键交易强制经过手机 App 人工确认并受单笔与日限额约束（[Nubank MCP](https://nu-mcp.nubank.com.br/)）。
- **Sprites 2（`#50906969`，112 pts / 75 评论）**：讨论持久可分叉沙盒相对于短生命周期无状态容器在长程编码 Agent 上的差异（[原文](https://fly.io/blog/sprites-2/)）。
- **Perplexity《Browser in the Agent API》（`#50905922`，91 pts / 55 评论 · `较旧背景`）**：原文发布于 **2026-12-10**，介绍基于 Chromium 无障碍树的 23 个 Code Mode 浏览器函数（`bu bench v2.1` 数据为厂商自测，此处仅作 HN 讨论索引与较旧背景对照：[原文](https://www.perplexity.ai/hub/blog/introducing-the-browser-in-the-agent-api)）。
- **社区工程文化讨论**：`Ask HN: How do I stop getting dumber`（572–578 pts / 422–424 评论）与 `Ask HN: Are you using your co-workers vibecoded tools?`（232–241 pts / 218–220 评论），集中反映开发者对过度依赖生成式工具导致的技能退化与内部脚本可维护性焦虑；另有 `ZRuby`（Zig 实现 Ruby，209 pts）与 `Fibmalloc`（146 pts）。

---

## 论文与研究

### Hugging Face Daily Papers（2026-12-15 榜单）
1. **[OpenPhysics-Bench](https://huggingface.co/papers/2612.18501)**（12-15 HF 榜首，101 赞；arXiv 12-10）：覆盖 50 个理论物理任务（含 41 道未解决开放问题），跨越 20 种智能体配置运行 1,200 次 6 小时长程实验，在 30/41 开放问题上取得实质推进并产出 35 项可验证结果。
2. **[Thanks for Failing: Better Test-Time Search from Wrong Attempts (`FLEx`)](https://huggingface.co/papers/2612.21487)**（Meta Superintelligence Labs + UC Berkeley，46 赞；已开源 [`facebookresearch/FLEx`](https://github.com/facebookresearch/FLEx) 集成 vLLM）：提出“失败对数差外推（Failure Logit Extrapolation）”，在独立采样与错题反思条件概率之间做对比外推，跨 8 款模型（4B–235B）与 6 项基准相比独立/串行采样 `solve@8` 分别提升 `+3.3pp` / `+11.5pp`，样本效率最高提升 `2.46x`。
3. **[NexTron: Next-Generation Training Engine for Frontier Models](https://huggingface.co/papers/2612.20313)**（PhysionLabs，34–55 赞；arXiv 12-11）：提出以主机 RAM 为持久化状态中心、HBM 仅驻留当前计算工作集的训练引擎，称在 H100 上达 54.9% BF16 MFU、224 GPU 达 97.5% 线性扩展，并在 1M 上下文训练 2.8T 模型；因尚未开源公共代码仓库，其性能数据列为待第三方核验。
4. **[OpenOCRv2 Technical Report](https://arxiv.org/html/2612.19433)**（复旦大学，38 赞；arXiv 12-11）：开源不到 50M 参数的通用 OCR 模型（9.4M 检测器 + 36.7M 自回归 / 22M CTC 识别器），基于三标注器共识数据引擎训练，35 项任务中有 29 项进入前三。
5. **[LoopServe](https://huggingface.co/papers/2612.20507)**（11–13 赞；arXiv 12-12）：针对循环 Transformer（Looped LM）设计 token 内 Step Layer 调度，实现 77%–90% 活跃 GPU 利用率，请求吞吐达 `loop-sglang` 的 2.0 倍、魔改 vLLM 的 2.7 倍。
6. **[PreMortem](https://huggingface.co/papers/2612.21234)**（Salesforce AI Research，8–10 赞；arXiv 12-12）：基于 448 次编码 Agent 代码修改验证“事前预判分支收益”——12 个裁判模型中 11 个在给出计划后超越随机预测（AUROC 0.602–0.728），但全部 12 个均表现出偏向后期版本的近因偏置，且在不具备廉价替代策略时直接用前 5 排序并不能缩短墙钟总耗时。
7. **[Dragstrip](https://huggingface.co/papers/2612.21036)**（NTU，3–5 赞；arXiv 12-12）：构建 258 道 OpenMP 转 H100 CUDA 任务基准；前四名 Agent 配置功能通过率均达 95%–97%，但实现 10 倍以上真实加速的比例却在 29%–59% 间剧烈分化。
8. **[SWE-Quant](https://huggingface.co/papers/2612.21946)**（6–9 赞；arXiv 12-13）：收集 12 个量化研究开源仓 200 个真实 2026 任务（26,847 个测试）；19 个前沿模型最高 Pass@1 仅 53.5%，虽然定位正确文件召回率达 87%–98%，72.0% 的失败仍源于静默的数学、金融与经济不变量违背。
9. **[Agent Memory Scaling Laws for Verified Trainium Kernel Generation](https://huggingface.co/papers/2612.04978)**（AWS；arXiv 12-02，12-15/16 HF 收录）：基于 Rust 形式化验证器研究持久记忆缩放规律，任务相关上下文课程使对数加速比呈幂律增长，在包含 Prefill 在内的总成本上仍降低 52%。

### arXiv 每日新列表（`cs.CL/new` 2026-12-15 批次）
- **[The Correlation Mirage (`arXiv:2612.19047`, EMNLP 2026)](https://arxiv.org/abs/2612.19047)**：统计 4,497 个模型发现，全量榜单 Spearman 相关性 `> 0.73` 的基准对在头部模型区间普遍崩溃甚至反转（条件相关暴跌最高 97%，47% 尾部依赖系数为零），说明不能拿全量相关替代顶尖模型的真实能力区分度。
- **[Source Inversion (`arXiv:2612.19088`)](https://arxiv.org/abs/2612.19088)**：利用 Transformer 内部块激活均值反演预训练文档归属，在 OLMo-2 7B 上对 100 万文档库取得 88.70% 的 Top-10 源文档召回率。
- **[Plural Homogeneity / HomoGap (`arXiv:2612.19300`, AAAI 2027)](https://arxiv.org/abs/2612.19300)**：揭示“做得出却判不对”的同构鸿沟——DeepSeek-V4-Flash 与 Qwen3.5-35B-A3B 在同一轮对话中正确陈述事实或句式构造后，对其合理性显式裁决的误判率仍分别高达 40.0% 与 73.1%，而内部探针高达 99.8%（显式原生判断仅 3.1%）。
- **[SoK: Evaluation of Jailbreak Attacks on LLMs is Flawed (`arXiv:2612.19281`)](https://arxiv.org/abs/2612.19281)**：系统审计当前大模型越狱攻击评测在威胁模型与判定标准上的系统性缺陷。
- **其余 arXiv Feed 情况**：截至本次采集，`cs.AI/new` 仍停留在 12-14 批次（昨日已收录）、`cs.SE/new` 停留在 12-09、`cs.LG/new` 停留在 12-11（含 [`arXiv:2612.15967`](https://arxiv.org/abs/2612.15967) 等较旧条目归入`观察池`）。

---

## 旧文回热

- **`This weight does not spark joy`**（原文发布：**2026-11-18**，距今 28 天 · [原文链接](https://ianbarber.blog/2026/11/18/this-weight-does-not-spark-joy/) · [HN 讨论 `#50905672`](https://news.ycombinator.com/item?id=50905672)，117 points / 16 comments）：作者在 Liquid `LFM3-1.7B` 上复现 Lu 等人提出的 *Deletion Tuning*（通过只将部分 SwiGLU 门控权重置零进行微调），在 Wordle SFT 任务上取得 81% 准确率，高于全量微调（69%）与 LoRA（68%）；同时发现不同随机种子下被置零的权重重合度仅约 6%，提示模型中存在大量高冗余可删剪功能子路。

---

## 日期未确认

- **`AgnesAI-Labs/agnes-harness`**（[GitHub 仓库](https://github.com/AgnesAI-Labs/agnes-harness)）：12-16 位列 TypeScript Trending（`4,562★ / +182 today`），API 显示 `pushed_at: 2026-12-16T02:31:23Z`，但 `main` 分支可见最新提交仍停在 12-10 的 `#876`，近 48 小时是否存在真实新变更尚未确认。
- **`litert-community` 笔记本端 `Qwen4-35B-A3B` 博文**（[机构主页](https://huggingface.co/litert-community)）：Hugging Face Blog 与作者页面显示近期条目《Qwen4-35B-A3B on 16 GB and 24 GB Laptops: Up to 10K tok/s on RTX, Full Context, One File》，但本次未能解析出该篇文章的独立精确 URL 与发布时间，暂列此处避免误归档旧文。
- **`NexTron`（PhysionLabs，[`arXiv:2612.20313`](https://huggingface.co/papers/2612.20313)）**：12-15 登上 HF Daily Papers（arXiv 12-11），但其 54.9% MFU 及对比 Megatron Bridge 的 1.13–6.6x 倍数均属厂商预印本自述，且论文页面尚未关联公开 GitHub 代码库。

---

## 观察池

- **`Alishahryar1/free-claude-code`**（[GitHub 仓库](https://github.com/Alishahryar1/free-claude-code)，12-16 发布 `v6.19.81`，Python Trending `+761 today`）：聚合多免费推理后端适配多种 Harness 的代理包装工具；存在上游服务条款冲突与接口随时失效风险，仅作生态流量观察。
- **`NextAgentX/qoder-trae-workbuddy-switch`**（[GitHub 仓库](https://github.com/NextAgentX/qoder-trae-workbuddy-switch)，Rust Trending `627★ / +31 today`）：多 AI IDE 账号与配额切换 Tauri 桌面工具；涉及客户端账号切换，保持条款与安全观察。
- **`Infisical/agent-vault`**（[GitHub 仓库](https://github.com/Infisical/agent-vault)）：近两日安全讨论中仍被提及，但该独立开源二进制仓库 README 已明示弃用，功能并入 Infisical 主平台。
- **`google-research/harness2`**（[GitHub 仓库](https://github.com/google-research/harness2)，Python Trending `+246 today`）与 **`openai/skills`**（[GitHub 仓库](https://github.com/openai/skills)，Python Trending `+509 today`）：前者最后推送为 2026-11-02，后者自 2026-06-22 `#496` 起已标明弃用，属于老仓/弃用仓榜单回潮。
- **较旧背景提醒 — [`arXiv:2612.15967`](https://arxiv.org/abs/2612.15967)（*Your Research Loop Is Measuring Noise*，2026-12-11 `cs.LG`）**：对类似 Karpathy autoresearch 的单次择优循环开展 480 次实验，发现仅在 4-bit 量化噪声抖动下，best-of-one 规则就会以 45.8% 的概率把中性噪声误判为有效改进，提醒全自动调参 Loop 必须内置统计显著性门限。

---

## 来源链接

- [Sakana Code 发布博客](https://sakana.ai/sakana-code-release/)
- [SakanaAI/SakanaCode（GitHub）](https://github.com/SakanaAI/SakanaCode)
- [Fly.io Sprites 2.0 正式发布](https://fly.io/blog/sprites-2/)
- [Simon Willison：datasette-secrets 0.3a1](https://simonwillison.net/2026/Dec/15/datasette-secrets/)
- [Simon Willison 主页（datasette-agent-sandbox-sprites 日志）](https://simonwillison.net/)
- [earendil-works/pi（GitHub）](https://github.com/earendil-works/pi)
- [Pi 官方 Changelog](https://pi.dev/changelog)
- [DeepSeek Harness（GitHub）](https://github.com/deepseek-ai/deepseek-harness)
- [DeepSeek Harness #15790（win32 受限沙盒终端故障）](https://github.com/deepseek-ai/deepseek-harness/discussions/15790)
- [DeepSeek Harness #15788（Windows 升级 MoveFileExW error 32）](https://github.com/deepseek-ai/deepseek-harness/discussions/15788)
- [DeepSeek Harness #15408（ModelOps 路由建议）](https://github.com/deepseek-ai/deepseek-harness/discussions/15408)
- [DeepSeek Harness #15789（浏览器接管建议）](https://github.com/deepseek-ai/deepseek-harness/discussions/15789)
- [DeepSeek API Updates](https://api-docs.deepseek.com/updates/)
- [cline/cline（GitHub）](https://github.com/cline/cline)
- [Cline 官方博客](https://cline.bot/blog)
- [anomalyco/opencode（GitHub）](https://github.com/anomalyco/opencode)
- [Aider-AI/aider（GitHub）](https://github.com/Aider-AI/aider)
- [continuedev/continue（GitHub）](https://github.com/continuedev/continue)
- [RooCodeInc/Roo-Code（GitHub，已归档）](https://github.com/RooCodeInc/Roo-Code)
- [openai/codex rust-v0.178.0](https://github.com/openai/codex/releases/tag/rust-v0.178.0)
- [openai/codex rust-v0.179.0-alpha.5](https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5)
- [openai/codex（GitHub）](https://github.com/openai/codex)
- [can1357/oh-my-pi v19.7.0](https://github.com/can1357/oh-my-pi/releases/tag/v19.7.0)
- [QwenLM/qwen-code v0.30.3](https://github.com/QwenLM/qwen-code/releases/tag/v0.30.3)
- [google-gemini/gemini-cli v0.75.0-preview.0](https://github.com/google-gemini/gemini-cli/releases/tag/v0.75.0-preview.0)
- [Hugging Face Diffusers.js 博客](https://huggingface.co/blog/diffusersjs)
- [huggingface/diffusers.js（GitHub）](https://github.com/huggingface/diffusers.js)
- [NVIDIA Nemotron 3.5 Decision 官方博客](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/)
- [NVIDIA Kumo-Labs TLP 博客](https://huggingface.co/blog/nvidia/nvidia-kumo-labs-tabular-language-prediction-model)
- [NVIDIA/structured-data-models（GitHub）](https://github.com/NVIDIA/structured-data-models)
- [IBM Research RAD-TFM 博客](https://huggingface.co/blog/ibm-research/rad-tfm)
- [alibaba/open-guardrail（GitHub）](https://github.com/alibaba/open-guardrail)
- [Kreflux-Reward-9B 官方博客](https://huggingface.co/blog/Kreflux/kreflux-reward-9b)
- [Gradium Phonon 轻量版本博客](https://gradium.ai/blog/phonon-gets-smaller-dec-2026)
- [Principles of Loop Engineering](https://jonathannen.com/principles-of-loop-engineering/)
- [Go Contributions in the LLM Era](https://go.dev/blog/llm-era)
- [The Anthropic and OpenAI SDKs blew up my Go binary size by 75 MB](https://jo3-l.dev/posts/chonky-sdk/)
- [Google Open Source Blog：Oneiromancy 自主智能体流水线](https://opensource.googleblog.com/2026/12/building-an-autonomous-agent-pipeline-for-an-open-source-fantasy-football-app.html)
- [Unsloth DeepSeek-V4.1-Flash 文档](https://unsloth.ai/docs/models/deepseek-v4.1-flash)
- [unslothai/unsloth v0.1.935-beta](https://github.com/unslothai/unsloth/releases/tag/v0.1.935-beta)
- [ggml-org/llama.cpp b13358](https://github.com/ggml-org/llama.cpp/releases/tag/b13358)
- [comma.ai：openpilot 1.0](https://blog.comma.ai/openpilot1.0/)
- [commaai/openpilot v1.0](https://github.com/commaai/openpilot/releases/tag/v1.0)
- [Nubank MCP Server](https://nu-mcp.nubank.com.br/)
- [Perplexity：Introducing the Browser in the Agent API](https://www.perplexity.ai/hub/blog/introducing-the-browser-in-the-agent-api)
- [GitHub Trending（2026-12-16）](https://github.com/trending)
- [HF Paper：OpenPhysics-Bench（2612.18501）](https://huggingface.co/papers/2612.18501)
- [HF Paper：FLEx（2612.21487）](https://huggingface.co/papers/2612.21487)
- [facebookresearch/FLEx（GitHub）](https://github.com/facebookresearch/FLEx)
- [OpenOCRv2 Technical Report（2612.19433）](https://arxiv.org/html/2612.19433)
- [HF Paper：LoopServe（2612.20507）](https://huggingface.co/papers/2612.20507)
- [HF Paper：PreMortem（2612.21234）](https://huggingface.co/papers/2612.21234)
- [HF Paper：Dragstrip（2612.21036）](https://huggingface.co/papers/2612.21036)
- [HF Paper：SWE-Quant（2612.21946）](https://huggingface.co/papers/2612.21946)
- [HF Paper：Agent Memory Scaling Laws for Verified Trainium Kernel Generation（2612.04978）](https://huggingface.co/papers/2612.04978)
- [arXiv:2612.19047 The Correlation Mirage](https://arxiv.org/abs/2612.19047)
- [arXiv:2612.19088 Source Inversion](https://arxiv.org/abs/2612.19088)
- [arXiv:2612.19300 Plural Homogeneity / HomoGap](https://arxiv.org/abs/2612.19300)
- [arXiv:2612.19281 SoK: Jailbreak Attack Evaluation](https://arxiv.org/abs/2612.19281)
- [This weight does not spark joy（旧文回热，2026-11-18）](https://ianbarber.blog/2026/11/18/this-weight-does-not-spark-joy/)
- [HN 讨论 #50905672](https://news.ycombinator.com/item?id=50905672)
- [AgnesAI-Labs/agnes-harness（日期未确认）](https://github.com/AgnesAI-Labs/agnes-harness)
- [litert-community Hugging Face 主页（日期未确认）](https://huggingface.co/litert-community)
- [HF Paper：NexTron（2612.20313）](https://huggingface.co/papers/2612.20313)
- [Alishahryar1/free-claude-code（观察池）](https://github.com/Alishahryar1/free-claude-code)
- [NextAgentX/qoder-trae-workbuddy-switch（观察池）](https://github.com/NextAgentX/qoder-trae-workbuddy-switch)
- [Infisical/agent-vault（观察池）](https://github.com/Infisical/agent-vault)
- [google-research/harness2（观察池）](https://github.com/google-research/harness2)
- [openai/skills（观察池，已弃用）](https://github.com/openai/skills)
- [arXiv:2612.15967 Your Research Loop Is Measuring Noise（观察池）](https://arxiv.org/abs/2612.15967)

---

## 采集状态

- **时间窗口与时区**：按 `Asia/Shanghai` `2026-12-16` 采集（`updatedAt` 实测时间 `2026-12-16T11:09:20+08:00`），重点覆盖 `2026-12-15 11:00` 至 `2026-12-16 11:00`（CST）及 48 小时内未在前日收录的开源与研究更新。
- **交叉核验情况**：`secondPass = true`。VM 出站 `curl` 受限于沙盒 DNS 隔离，全部 GitHub 仓库/提交/Release/Discussions 均通过 `gh api` 实查核验，外部网站与论文页通过 `google_search` 与 `google:browse` 完成一手源交叉验证。
- **候选与保留规模**：共审核 68 项候选信号，保留 59 条可溯源记录至 `sources`。
- **失败或受限来源**：
  - `https://news.ycombinator.com/newest`、`https://news.ycombinator.com/front?day=2026-12-16`、`https://news.ycombinator.com/front?p=2`：`google:browse` 访问受限，已由 `front`、`best` 与搜索引擎补足；
  - `https://api-docs.deepseek.com/news/`：`google:browse` 不可用，已通过 `/updates/` 与 `deepseek-ai` GitHub API 完整覆盖；
  - `https://huggingface.co/Kreflux-AI/Kreflux-Reward-9B`、`OpenPhysics-Bench/OpenPhysics-Bench`、`simonw/datasette-agent-sandbox-sprites`：直抓/仓库 404，均由对应官方博客或 HF Papers 页面覆盖；
  - `https://arxiv.org/list/cs.AI/new`（12-14）、`https://arxiv.org/list/cs.LG/new`（12-11）、`https://arxiv.org/list/cs.SE/new`（12-09）：暂无 12-15/16 新批次列表。

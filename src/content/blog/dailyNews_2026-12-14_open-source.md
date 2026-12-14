---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-14T00:00:00+08:00"
updatedAt: "2026-12-14T12:06:39+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "Hugging Face 工程博客：用无噪声 VM 与 tperf 定位 Transformers GPU 饥饿（Gemma-3-1B 延迟降 15.2%）"
featuredUrl: "https://huggingface.co/blog/huggingface/is-your-gpu-hungry-finding-idle-time-in-transforme"
featuredSummary: "开源 transformers-perf (tperf) 屏蔽 35 项后台服务与中断实现亚百分点噪声基底；定位 generate() 停止检查每 token 2.27 次 host sync 致 A10G 空闲 29%，PR #51485 延迟检查后空闲降至 14%、E2E 延迟降 15.2%。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-13T19:00:00+08:00"
featuredTags: ["LLM","Inference","Profiling","Hugging Face"]
featuredImage: "https://cdn-uploads.huggingface.co/production/uploads/657f3d21f4f72f2c4c51d2ca/fA5jnRCdiLSzgdevSYdu6.png"
featuredImageAlt: "Hugging Face《Is your GPU hungry? Finding idle time in Transformers》官方工程博客配图，展示编译模式下 GPU 空转与同步瓶颈分析"
featuredImageCaption: "Hugging Face 公布 tperf 无噪声基准并消除 generate() 隐性同步，将编译态 Gemma-3-1B 推理延迟压降 15.2%（图片来源：Hugging Face Blog）"
tags:
  - "3D"
  - "观察池"
  - "较旧背景"
  - "旧文回热"
  - "邻近信号"
  - "日期未确认"
  - "ACP"
  - "AG2"
  - "Agent"
  - "Agentic Engineering"
  - "AI"
  - "AI Agent"
  - "AI Coding"
  - "AI Video"
  - "Alignment"
  - "Apple Silicon"
  - "ASR"
  - "Auth"
  - "AutoResearch"
  - "Backup"
  - "Bedrock"
  - "Benchmark"
  - "BitTorrent"
  - "Blog"
  - "Bot"
  - "Causal Discovery"
  - "Clang"
  - "Claude Code"
  - "Cline"
  - "Cloudroom"
  - "Code Generation"
  - "Code Navigation"
  - "Code Review"
  - "CodeAct"
  - "Codex"
  - "Coding Agent"
  - "Compiler"
  - "Concurrency"
  - "Consensus"
  - "Context Management"
  - "Cost"
  - "CUDA Graphs"
  - "Decoding"
  - "DeepAgents"
  - "DeepSeek Harness"
  - "DeerFlow"
  - "Desktop"
  - "Developer Tools"
  - "Diffusion LM"
  - "Distributed Systems"
  - "Distributed Training"
  - "Durability"
  - "Durable"
  - "DWARF"
  - "eBPF"
  - "Embeddings"
  - "Filesystem"
  - "Fine-Tuning"
  - "Formal"
  - "Formal Verification"
  - "Gemini CLI"
  - "GitHub Trending"
  - "Go"
  - "Governance"
  - "GPU Kernels"
  - "GPUI"
  - "gstack"
  - "Guardrails"
  - "Hardware"
  - "Harness"
  - "Hermes Agent"
  - "HN"
  - "Hooks"
  - "Hugging Face"
  - "IDE"
  - "Inference"
  - "Infra"
  - "Interpretability"
  - "IPC"
  - "ITSM"
  - "Lean"
  - "Linux"
  - "Linux Kernel"
  - "llama.cpp"
  - "LLM"
  - "macOS"
  - "Magnitude"
  - "Mastra"
  - "MCP"
  - "Memory"
  - "Memory Safety"
  - "Methodology"
  - "MLX"
  - "Mobile"
  - "Model Routing"
  - "MoE"
  - "Multi-Agent"
  - "Multimodal"
  - "Multimodal Agent"
  - "Nanobot"
  - "Neuro-Symbolic"
  - "NVFP4"
  - "Observability"
  - "Offline"
  - "Oh My Pi"
  - "Ollama"
  - "Open Source"
  - "Open Source Governance"
  - "Open Weights"
  - "OpenBot"
  - "OpenCL"
  - "OpenCode"
  - "Orca"
  - "Orchestration"
  - "Paper"
  - "Patching"
  - "Permissions"
  - "Pi"
  - "Pipeline Parallel"
  - "Pirate Face"
  - "Planning"
  - "Plugins"
  - "Post-Training"
  - "PostgreSQL"
  - "Probing"
  - "Process Compliance"
  - "Profiling"
  - "Prompt Injection"
  - "Proxy"
  - "Python"
  - "Qwen Code"
  - "Qwen4"
  - "RAG"
  - "Retrieval"
  - "Reverse Engineering"
  - "RL"
  - "Robotics"
  - "Rubin"
  - "Ruflo"
  - "Runtime"
  - "Rust"
  - "SAE"
  - "Safety"
  - "Sandbox"
  - "Sandboxing"
  - "Scheduler"
  - "SCIP"
  - "SDK"
  - "SDLC"
  - "Security"
  - "Sessions"
  - "SGLang"
  - "Shell Parsing"
  - "Show HN"
  - "Skills"
  - "Software Engineering"
  - "Software Factory"
  - "Spec-Driven"
  - "Speculative Decoding"
  - "SQLite"
  - "Storage"
  - "Streaming"
  - "Supply Chain"
  - "SYCL"
  - "t3code"
  - "Telemetry"
  - "Testing"
  - "Tokenization"
  - "Tool Execution"
  - "Trending"
  - "TUI"
  - "TypeScript"
  - "UI"
  - "Unsloth"
  - "Vercel Eve"
  - "vLLM"
  - "vLLM-Omni"
  - "VS Code"
  - "Web"
  - "Windows"
  - "Workflow"
  - "Worktree"
  - "Z3"
---

本页记录 **2026-12-14**（基准窗口：2026-12-13 11:13 +08:00 至 2026-12-14T11:14:24+08:00，并补采近 48 小时未重复收录重点）开源 AI、Coding Agent Harness、推理基础设施、GitHub Trending、Hacker News 热议与论文进展。除特别注明外，所有时间均已换算为 `Asia/Shanghai`（`+08:00`）。

## 今日概览

过去 24 小时开源 Coding Agent 与推理基础设施呈现三条明确主线：
1. **Harness 工程重心全面转向「持久状态、熔断治理与插件安全门控」**：**OpenCode** `dev` 分支在单日合入 40+ 提交，将 `Persistent` 模式指令保留进会话上下文、用 `plugin.toml` 能力门控与可信提示替代旧 `.cjs` 插件，并落地确定性 SSE 重同步状态机；**Qwen Code v0.30.0** 推出 `worktree` 子会话隔离、256 工作区流式检索与 Hook 会话级熔断器；**Pi**（`earendil-works/pi`）在 `chord` 推出 `watch()` 首次失败继续等待的破坏性变更，并在 `p4` / `pi-env` 落地 Windows 命名管道命令通道、key vault 与 Rust 1.100.1 daemon；**Pydantic AI** 则连发两项安全隔离提交，将 `!` 输出降格为不可信数据并限制 `SKILL.md` 注入权限。
2. **「Markdown 软约束失效 → 确定性门控」成全行业焦点**：**HN** 热议《Opus and Sonnet keep breaking written rules in skills》（109 分）与 **AI Hulud** 蠕虫直接投毒 `.claude`/`.gemini`/`.cursor` 配置感染约 385 个仓库的实战威胁；论文侧 **GoodCodeBench** 披露 90.6% 编译过测的 AI 补丁仍有 51.9% 过不了真实代码审查，**arXiv:2612.12229** 指出 Coding Agent 对流程规范的遵循率仅 38.4%–52.5%，推动 **Safe C v0.5.12**、**Google Anneal** 并发证明与各类 Hook/CI 机械门控迅速升温。
3. **推理与硬件协同持续精细化**：**Hugging Face** 公开 `tperf`（`transformers-perf`）无噪声测试基准并消除 `generate()` 同步等待，使编译后 Gemma-3-1B 延迟下降 **15.2%**；**vLLM** 校准 MiniMax-M3 NVFP4 SM107 解码精度并引入 HiSparse 自动主机内存配置；**SGLang** 接入 FlashInfer 0.7.7、Bolt E4B NVFP4 DFlash 与最短 Prefill 优先调度；**Unsloth** 上线 Qwen4 解码 CUDA Graphs；**Modal** 公开针对 NVIDIA Rubin（VR200）的 die-local 核优化详情。

---

## Coding Agent / Harness 雷达

> 按 `03-open-source.md` 强制分级核查 Tier 1 与 Tier 2；**Aider**（`Aider-AI/aider`，最近提交 2026-05-22，稳定版 `v0.86.0` / tag `v0.86.2`）、**Continue**（`continuedev/continue`，最近推送 2026-12-09，稳定版 `v2.1.0-vscode`）与 **Roo Code**（`RooCodeInc/Roo-Code`，仓库已归档，最终版 `v3.54.0`）本周期均无新发布或新提交，故不虚构雷达行。**DeepSeek Harness** 主分支自 `dsh-v0.3.0-rc.1`（2026-12-12 20:06）后无新提交，但社区 Discussions 当日高度活跃，单列跟踪。

| 项目 | 层级 | 昨日以来核心变动 | 机制维度 | 主源链接 |
|---|---|---|---|---|
| **Cline** (`cline/cline`) | Tier 1 | 稳定版仍为 `v4.1.28`；`main` 新增 `df56020`（PR #16094）清除桌面端无推理支持模型的残留 thinking level | 模型路由 / 桌面状态 | [Cline #16094](https://github.com/cline/cline/commit/df56020eed56a6f375e39f04746968d41d0b4df6) |
| **Pi Coding Agent** (`earendil-works/pi`，`badlogic/pi-mono` 重定向) | Tier 1 | 发布仍停在 `v1.10.0`，`main` 大量演进：`ERNDL-1797` `chord.watch()` 首次失败等待（breaking change）；`#13085` 保留已替换会话 OAuth 刷新；`#13102/#13103` 禁 PowerShell 7 遥测；`ERNDL-1059` Windows key vault & 命名管道；`#13107` Rust 1.100.1 `pi-env` daemon；`ERNDL-1783` 统一工具文件查找 | Agent 运行时 / 权限沙箱 / Windows 工具执行 | [ERNDL-1797](https://github.com/earendil-works/pi/commit/e28c087454b5a52b0a223cecfdd1119893724aa5) · [#13085](https://github.com/earendil-works/pi/commit/7c02f8a91fd86e0f13d0c64e7234e6ee9447349f) · [ERNDL-1059](https://github.com/earendil-works/pi/commit/40b07a12529bba7f74ad932c9de63e4d0db5bdff) |
| **DeepSeek Harness** (`deepseek-ai/deepseek-harness`) | Tier 1 | `master` 仍停留在 `dsh-v0.3.0-rc.1`；当日新增 10 项社区 Discussions，聚焦 Lane 拒绝次数熔断护栏（`#15561`）、0.3 图像接口更名兼容（`#15565`）、macOS `tccd` 卡死（`#15562`）、Windows CUA 14×7 截图校验偏差（`#15560`）与用量未鉴权返回 0（`#15564`） | 工具预算护栏 / 插件生态 / CUA 反馈 | [DSH #15561](https://github.com/deepseek-ai/deepseek-harness/discussions/15561) · [DSH #15565](https://github.com/deepseek-ai/deepseek-harness/discussions/15565) |
| **OpenCode** (`anomalyco/opencode`，`sst/opencode` 重定向) | Tier 2 | 稳定版为 `v2.5.1`，`dev` 分支日增 40+ 提交：`#70814` 保持 `Persistent` 模式指令在上下文中；`#705xx` 引入 `plugin.toml` 能力门控与本地 sidecar Psychoscript 插件；`#70741` 确定性 SSE 重同步；`#70782` 插件路径/stderr 加固；`#70817` `sidebar.footer` 槽位；`#70731/#70723` Bedrock Converse 音视频输入；`opencode.ai/data/` 显示 DeepSeek V4.1 Flash 以 7 日 180T tokens 居首 | 上下文保留 / 插件沙箱 / 桌面端重同步 / 模型路由 | [#70814](https://github.com/anomalyco/opencode/commit/246406ac53d84de20b6c0be60d485757d8c130bb) · [plugin.toml](https://github.com/anomalyco/opencode/commit/1f2a9f5c74f6cae7803606f084feb3e5ec51a158) · [#70741](https://github.com/anomalyco/opencode/commit/62bb9a3b595226d3756de2f0d1fc5f7e23a83615) · [OpenCode Data](https://opencode.ai/data/) |

> **生态雷达简报（近 24 小时有实质版本/提交的延伸项目）**：
> - **Qwen Code `v0.30.0` & SDK `v0.1.52`**：支持 `isolation: "worktree"` 子会话、Daemon 128 并发上限与 Hook 熔断器，随后在 `https://github.com/QwenLM/qwen-code/commit/0ca282b4c27e8032a1421d7aab512cbac358a8fe` 开放挂起会话修改审批策略。
> - **gstack `v1.111.1.0` / `v1.111.2.0`**：默认对无人值守 Codex worker 锁死 `high` 推理档并拒绝未显式开启的 `persistent` 模式，热修复收紧 fail-closed 检查。
> - **Oh My Pi `main`**：PR `#22812` 修复恢复与检查点跨越 `/clear` 边界的问题，并优化局部 transcript 渲染。
> - **Pydantic AI**：`#17107` 将 Pax `!` 输出标为不可信数据，`a710693` 降低 `SKILL.md` 注入权限。
> - **Orca `v1.4.309` / Codex Host `v0.46.0-rc.2` / Cloudroom `gui-v202` / t3code `20261214.6183` / Context Mode `v2.2.20`**：桌面与多代理编排端持续推进跨 Harness 会话交接、22 个 Harness 免终端登录、Codex 828k 上下文限制及非阻塞本地索引。

---

## 已验证亮点

1. **Qwen Code v0.30.0 发布并开放挂起会话动态改签审批策略**  
   - **是什么**：阿里通义发布 `Qwen Code v0.30.0`、配套 `sdk-typescript-v0.1.52` 与 `desktop-v0.30.0`，并在发布后继续向 `main` 合入 Managed Agent 审批策略提交。  
   - **关键技术细节**：本地子会话支持 `isolation: "worktree"` 从父会话已提交 `HEAD` 拉出独立工作树；`qwen serve` 按默认每进程 8 会话在多个 ACP 子进程间分片（`--max-sessions-per-child`）；单工作区默认并发活跃会话上限由 32 升至 128；Hook 系统引入持久化单点禁用、会话级熔断器（circuit breaker）与只读健康诊断；发布后 `https://github.com/QwenLM/qwen-code/commit/0ca282b4c27e8032a1421d7aab512cbac358a8fe` 进一步允许处于干净空闲挂起状态的会话变更审批策略。  
   - **为什么重要**：将多代理并行编辑的 Git 隔离与高并发 ACP 服务端调度正式收拢到默认配置，同时通过 Hook 熔断避免异常外挂拖垮主循环。  
   - **来源与时效**：GitHub Releases (`2026-12-14 02:52 +08:00` / `10:16 +08:00`) — [v0.30.0](https://github.com/QwenLM/qwen-code/releases/tag/v0.30.0) · [sdk-typescript-v0.1.52](https://github.com/QwenLM/qwen-code/releases/tag/sdk-typescript-v0.1.52) · [0ca282b4c2](https://github.com/QwenLM/qwen-code/commit/0ca282b4c27e8032a1421d7aab512cbac358a8fe)（已验证）。

2. **OpenCode `dev`：Persistent 上下文固化、plugin.toml 能力门控与确定性 SSE 重同步**  
   - **是什么**：`anomalyco/opencode` 虽尚未打 `v2.5.1` 之后新 tag，但在 24 小时内于 `dev` 分支密集落地核心上下文、插件沙箱与桌面端更新管线改造。  
   - **关键技术细节**：`#70814` 确保 `Persistent` 模式指令持续保留在会话上下文中；`1f2a9f5c` 与 `0038c6b8` 废除旧式 Electron/Solid `.cjs` GUI 包，转为校验 `plugin.toml` 声明能力并弹出权限确认的 `Tier::Package` 与本地 sidecar Psychoscript 插件；`#70741` 用确定性状态机重构桌面端 SSE 重连与无锁排空；`#70782` 加强工作区路径校验与 stderr 捕获；`#70731`/`#70723` 让 Bedrock Converse 支持音频与视频输入。同时 [opencode.ai/data/](https://opencode.ai/data/) 截至 12-14 统计近 7 日 DeepSeek V4.1 Flash 占 180T tokens（远高于次席 Muse Ember 1.1 的 32T）。  
   - **为什么重要**：面对插件生态扩张（参见同日 HN 热议 AI Hulud 配置投毒），OpenCode 率先把桌面扩展从任意 JS 执行收紧为 `plugin.toml` 能力授权模型。  
   - **来源与时效**：GitHub `anomalyco/opencode` (`2026-12-13 19:51` 至 `2026-12-14 10:53 +08:00`) — [#70814](https://github.com/anomalyco/opencode/commit/246406ac53d84de20b6c0be60d485757d8c130bb) · [plugin.toml](https://github.com/anomalyco/opencode/commit/1f2a9f5c74f6cae7803606f084feb3e5ec51a158) · [#70741](https://github.com/anomalyco/opencode/commit/62bb9a3b595226d3756de2f0d1fc5f7e23a83615) · [OpenCode Data](https://opencode.ai/data/)（已验证）。

3. **Hugging Face 工程实录：无噪声测试宿主机 + `tperf` 抓出 `generate()` 隐性同步瓶颈（-15.2% 延迟）**  
   - **是什么**：Hugging Face 团队（Tarek Ziadé 等）发布 `transformers-perf`（`tperf`）工程实践长文，公开用无噪声 Ubuntu 镜像排查编译模式 GPU 空转的方法论。  
   - **关键技术细节**：通过屏蔽 35 项后台定时任务（`unattended-upgrades`、`snapd`、`irqbalance` 等）、使用 `isolcpus=managed_irq` 保留多线程调度并锁定 A10G 1500 MHz SM 频率压低方差；在编译态 Gemma-3-1B 上用 `torch.cuda.set_sync_debug_mode("warn")` 与 CUPTI 捕获发现 `generate()` 停止检查每 token 产生 2.27 次 host sync、51% kernel 启动撞上空队列，致使 GPU 空闲 **29%**；PR `#51485` 延迟停止检查并保持首 token 立即流式输出后，空闲占比降至 **14%**，端到端延迟降 **15.2%**（ITL 降 **16.0%**，吞吐由 114.3 升至 134.9 tokens/s）。  
   - **为什么重要**：揭示在 CUDA Graphs 编译后瓶颈由 Python 调度转为隐式 `.item()`/`bool()` 同步的普遍陷阱，并提供可直接在 CI 门禁复用的定量排查工具。  
   - **来源与时效**：Hugging Face Blog (`2026-12-13`) — [Is your GPU hungry?](https://huggingface.co/blog/huggingface/is-your-gpu-hungry-finding-idle-time-in-transforme)（已验证）。

<figure class="source-image">
  <a href="https://huggingface.co/blog/huggingface/is-your-gpu-hungry-finding-idle-time-in-transforme"><img src="https://cdn-uploads.huggingface.co/production/uploads/657f3d21f4f72f2c4c51d2ca/fA5jnRCdiLSzgdevSYdu6.png" alt="Hugging Face《Is your GPU hungry? Finding idle time in Transformers》官方工程博客配图，展示编译模式下 GPU 空转与同步瓶颈分析" loading="lazy" /></a>
  <figcaption><a href="https://huggingface.co/blog/huggingface/is-your-gpu-hungry-finding-idle-time-in-transforme">Hugging Face 公布 tperf 无噪声基准并消除 generate() 隐性同步，将编译态 Gemma-3-1B 推理延迟压降 15.2%（图片来源：Hugging Face Blog）</a></figcaption>
</figure>

4. **Pydantic AI 与 gstack / Oh My Pi 的安全与会话边界加固**  
   - **是什么**：多款主流 Agent 框架在过去 24 小时同步修补提示注入提权、上下文跨边界污染与无人值守推理失控问题。  
   - **关键技术细节**：`pydantic/pydantic-ai` 在 `#17107` 将 Pax `!` 命令输出明确标注为不可信数据而非用户 prompt 注入，并在 `a710693` 将 `SKILL.md` 以技能权限上下文而非用户意图发送；`can1357/oh-my-pi` 合入 PR `#22812` 确保崩溃恢复、检查点与步骤进度严格尊重 `/clear` 边界；`garrytan/gstack` `v1.111.1.0`/`v1.111.2.0` 对后台 `gstack-crew` Codex worker 强制设置 `high` 并拦截未经明确 opt-in 的 `persistent` 模式，防范账单与超时失控。  
   - **为什么重要**：直接回应本周社区集中爆发的 skill 越权与长会话状态污染痛点，将防护落进 Harness 运行时边界。  
   - **来源与时效**：GitHub (`2026-12-13 11:23` 至 `2026-12-14 08:24 +08:00`) — [Pydantic AI a581381](https://github.com/pydantic/pydantic-ai/commit/a581381c2b12c5e62c3c5ca2b2fcbeb7ef6e253f) · [Oh My Pi #22812](https://github.com/can1357/oh-my-pi/commit/145bd7ac084a8d430b1124523faace1d8a80fd1b) · [gstack v1.111.2.0](https://github.com/garrytan/gstack/releases/tag/v1.111.2.0)（已验证）。

5. **Safe C / Safe C++ `safe-c-v0.5.12` 与 Google Anneal 形式化并发验证进展**  
   - **是什么**：编译期内存安全与形式化验证双双放出实质更新，面向 C/C++ 与 Rust 系统代码消除运行时隐患。  
   - **关键技术细节**：`safe-c-project/safe-c`（524★）在不修改 gcc/clang/MSVC 产物的情况下以 `-fsyntax-only` 检查 ISO C/C++ 子集，官方报告核心 46 条安全规则已在 Lean 完成可靠性证明、`v0.5.12` 补齐 `static_cast<T&&>` / `std::forward` 后使用漏洞校验（`#253`）及 glibc 2.44 兼容性；同时 `google/anneal` 提交 `9a8857a` 完成 futex mutex 全线程交错 fault/deadlock freedom 证明，并在 `#1074` 加入并发 Tree Borrows 模型。  
   - **为什么重要**：当 AI 编码大量产出自托管底层代码时，可挂入 CI 的形式化/编译期安全基座正成为比代码审查更可靠的最后闸门。  
   - **来源与时效**：GitHub (`2026-12-14 06:38` / `07:46 +08:00`) — [safe-c-v0.5.12](https://github.com/safe-c-project/safe-c/releases/tag/safe-c-v0.5.12) · [Anneal 9a8857a](https://github.com/google/anneal/commit/9a8857a5710a4b8067cb690a01d28c2938823478)（已验证）。

6. **Ruflo v3.88.0 & DeepAgents 0.2.24：跨平台 Hook、真实流式用量与服务级 MCP 权限**  
   - **是什么**：两大热门多代理编排与代码执行工具发布实操修复版本。  
   - **关键技术细节**：`ruvnet/ruflo v3.88.0` 彻底清除内联 hook 中会被 Windows Volta `cmd.exe` shim 截断的 `||` 操作符；不再因价格表缺失最新模型（如新款 Claude）而在 API 成功后抛错，并对 OpenAI/Gemini 流式返回记录真实 token 用量；`ruflo embeddings init` 强制校对真实向量维度并拒绝对 `../` 路径写盘。`langchain-ai/deepagents` 发布 `deepagents-code==0.2.24`，为编程式工具调用（PTC）allowlist 补充服务级 MCP 选择器（`#8317`）。  
   - **为什么重要**：解决了开发者在 Windows 垫片环境、快速上新模型计费以及精细化 MCP 权限白名单中的高频故障。  
   - **来源与时效**：GitHub Releases (`2026-12-13 16:17` / `2026-12-14 10:50 +08:00`) — [Ruflo v3.88.0](https://github.com/ruvnet/ruflo/releases/tag/v3.88.0) · [deepagents-code==0.2.24](https://github.com/langchain-ai/deepagents/releases/tag/deepagents-code%3D%3D0.2.24)（已验证）。

7. **主流推理引擎 24h 集体冲刺：MiniMax-M3 NVFP4、Bolt E4B DFlash 与 Qwen4 CUDA Graphs**  
   - **是什么**：`vLLM`、`vLLM-Omni`、`SGLang`、`Unsloth`、`llama.cpp` 与 `Ollama` 在 12 月 14 日凌晨至上午密集落地硬件内核与调度改进。  
   - **关键技术细节**：**vLLM** 在 `#68284` 将 MiniMax-M3 NVFP4 indexer 参考实现对齐 SM107 解码精度，合入 HiSparse `auto_total_host_mem_gib` 与 RL 线程化锁页分片张量摘要 `#70719`；**vLLM-Omni** 合入 `#12178` 原生双工 `Magenta RealTime 3` 服务；**SGLang** 升级 FlashInfer 0.7.7（`#56906`），新增 `Bolt E4B NVFP4 DFlash` 检查点支持（`#46906`）及 shortest-prefill-first 优先级调度（`#54313`）；**Unsloth** 为 Qwen4 启用基于主机内存 n-gram 表的 decode CUDA Graphs 并让 2xT4 借层运行 FLUX.3 Klein 提速 31%–36%；**llama.cpp** 增加 OpenCL A7 DP4A 量化 GEMM（`#32510`）与 SYCL ESIMD 独立设备镜像（`#34190`）；**Ollama** 新增 Nemotron Bolt（`#20464`）及 MLX Qwen MoE Metal 路由内核（`#20340`）。  
   - **为什么重要**：FP4/NVFP4 量化投机解码（DFlash）、跨端 CUDA Graphs 与非 CUDA 后端（OpenCL/SYCL/MLX/ROCm/NPU）正同步追平一线旗舰模型吞吐。  
   - **来源与时效**：GitHub Commits (`2026-12-14 03:51`–`10:41 +08:00`) — [vLLM 7dbd4e0](https://github.com/vllm-project/vllm/commit/7dbd4e0748c479dc6b6d4f9f16d96e1a9064a8ea) · [vLLM-Omni 4f0c911](https://github.com/vllm-project/vllm-omni/commit/4f0c91167f5743571a9380ff98ce6f436037e429) · [SGLang f6828b4](https://github.com/sgl-project/sglang/commit/f6828b43ce48da73ede67729160b076183aaa088) · [Unsloth 935482f](https://github.com/unslothai/unsloth/commit/935482f2345cc26c6398970bdae75d4a2d43e6c0) · [llama.cpp 9e3fbd3](https://github.com/ggml-org/llama.cpp/commit/9e3fbd30fd3a8d5e4d09049115a1a2289b29d168) · [Ollama 6c4c2f5](https://github.com/ollama/ollama/commit/6c4c2f5299689ae20fda5a140368c459159185e8)（已验证）。

8. **RSCode v1.150.0.1（Rust + GPUI 重建 VS Code）与 Pirate Face CLI v0.3.0（BitTorrent 分发开放权重）**  
   - **是什么**：两款底层基础设施级桌面与分发工具在过去 24 小时登顶社区讨论。  
   - **关键技术细节**：`rokartur/rscode`（5,133★，Apache-2.0）使用 Rust 与 GPUI 逐模块重现 VS Code 1.150.0 工作台并通过 Bun 运行原版插件，发布首个更名 RSCode 后的 Windows x64/arm64 稳定版；`pirateface/pirateface_cli v0.3.0`（110★，MIT）截获 `hf download` 改从 P2P Swarm 拉取开放权重并对 Hugging Face SHA-256 校验，新版本支持 Range 并行回源、分片并行校验及 Canonical Packing Standard v1。  
   - **为什么重要**：一方面展示 Rust/GPUI 正成为重构重型桌面 IDE 的新选项，另一方面回应业界对中心化权重托管单点风险（参看 Oathbreaker-AI 备份指南）的 P2P 探索。  
   - **来源与时效**：GitHub Releases (`2026-12-13 08:15` / `23:04 +08:00`) — [RSCode v1.150.0.1](https://github.com/rokartur/rscode/releases/tag/v1.150.0.1) · [Pirate Face v0.3.0](https://github.com/pirateface/pirateface_cli/releases/tag/v0.3.0)（已验证）。

9. **多 Harness 统一控制平面爆发：Codex Host v0.46.0-rc.2、Orca v1.4.309 与 Cloudroom gui-v202**  
   - **是什么**：第三方桌面与移动端 Agent 编排壳正在围绕多 Harness 账号隔离、云沙箱与移动端遥控快速演进。  
   - **关键技术细节**：`BytePioneer-AI/codex-host` 连续推出 `v0.45.0`（支持跨 Harness 同标签页交接、群聊上下文压缩与适配 DSH `0.3.0-rc.1`）与 `v0.46.0-rc.2`（22 个外部 Harness 免终端登录、分组配额与 Codex 限流重置卡兑换）；`stablyai/orca v1.4.309` 兼容 `agy` 1.5 登录态判别计费来源并内置免配置代码跳转与 Vim 模式；`davidondrej/cloudroom gui-v202` 开放 Codex 828k 上下文限制调节并让 Hermes 运行于云端沙箱。  
   - **为什么重要**：开发者不再绑定单一厂商 CLI，跨 Claude Code、Codex、Pi、Hermes 与 DSH 的统一凭证/会话路由层正快速成熟。  
   - **来源与时效**：GitHub Releases (`2026-12-13 18:09` 至 `2026-12-14 09:20 +08:00`) — [Codex Host v0.46.0-rc.2](https://github.com/BytePioneer-AI/codex-host/releases/tag/v0.46.0-rc.2) · [Orca v1.4.309](https://github.com/stablyai/orca/releases/tag/v1.4.309) · [Cloudroom gui-v202](https://github.com/davidondrej/cloudroom/releases/tag/gui-v202)（已验证）。

---

## GitHub Trending

> 以下严格按 **2026-12-14 11:02 +08:00** GitHub Daily Trending 页面快照（总榜、Python、TypeScript）如实记录总星标与单日增量（过滤纯娱乐/非技术仓库），已于 12-12/13 收录且无新增量动态的项目如实标注复用情况、不在本页来源重复建项。

### 今日概览（总榜 / Python / TypeScript 焦点）

| 仓库 | 榜单与语言 | 总星标 | 今日增量 | 项目定位与近 24h 实质变动 | 链接 |
|---|---|---:|---:|---|---|
| **mksglu/context-mode** | 总榜 #1 · JS | 39,231 | +1,059 | 11 个编码 Agent 本地上下文压缩与 SQLite FTS5 沙箱插件；12-14 发布 `v2.2.20`（先回传 `ctx_*` 响应再异步建索引） | [v2.2.20](https://github.com/mksglu/context-mode/releases/tag/v2.2.20) |
| **heygen-com/hyperframes** | TS 榜 · TS | 102,136 | +2,731 | HeyGen 开源 HTML→MP4 AI 视频编辑器（适配 Claude Code/Codex）；12-14 发布 `v0.10.42` 加速模糊与 WebM 渲染 | [v0.10.42](https://github.com/heygen-com/hyperframes/releases/tag/v0.10.42) |
| **hindsightai/hindsight** | Python 榜 · Python | 72,617 | +804 | 可学习 Agent 记忆系统（MIT）；12-14 加固 AI-review 门禁防误报与路径验证 | [hindsight](https://github.com/hindsightai/hindsight) |
| **langbot-app/LangBot** | Python 榜 · Python | 24,481 | +798 | 跨飞书/企微/Telegram/Discord 对话式 Agent 平台；12-14 提交 `f490f8c` 精简 localagent 循环与 Host 计数 | [f490f8c](https://github.com/langbot-app/LangBot/commit/f490f8c9dc6efdeae9dcf47ad36747e1e915ee0c) |
| **NousResearch/hermes-agent** | 总榜/Python · Python | 271,725 | +576 | 12-13 已收录稳定版 `v1.0.3`；当日继续释出 `canary.20261213T065224Z-v1.0.3` | [Canary](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261213T065224Z-v1.0.3) |
| **CopilotKit/OpenBot** | TS 榜 · TS | 15,720 | +283 | 自托管企业 AI 同事工作区；12-14 发布 `v1.2.22` 为敏感撤销与凭证解绑加二次确认 | [v1.2.22](https://github.com/CopilotKit/OpenBot/releases/tag/v1.2.22) |
| **VectifyAI/PageIndex** | Python 榜 · Python | 41,241 | +245 | 无向量推理式文档树索引 RAG（v0.8.11 为客户端加 `base_url`） | [PageIndex](https://github.com/VectifyAI/PageIndex) |
| **AlexsJones/llmfit** | 总榜 · Rust | 40,272 | +202 | 本地硬件模型适配查询 CLI；12-13 发布 `v1.1.24` 修正 Blackwell 带宽估算 | [v1.1.24](https://github.com/AlexsJones/llmfit/releases/tag/v1.1.24) |
| **AgnesAI-Labs/agnes-harness** | TS 榜 · TS | 4,343 | +149 | 面向前线部署工程的可插拔 Harness（划分脑/小脑/记忆/执行体四角色，Apache-2.0） | [agnes-harness](https://github.com/AgnesAI-Labs/agnes-harness) |
| **KeygraphHQ/shannon** | 总榜/TS · TS | 53,491 | +83 | 开源 AI 渗透测试与真实漏洞利用验证 Agent（AGPL-3.0，`v3.7.0` 于 12-02 发布） | [shannon](https://github.com/KeygraphHQ/shannon) |
| **MervinPraison/PraisonAI** | 总榜/Python · Python | 10,327 | +31 | 离线私密 Python Agent 框架；12-13 合入 `#7579` 为网关补充挂起审批命令 | [43bb267](https://github.com/MervinPraison/PraisonAI/commit/43bb26778e4dcb484033c3866e8990ba48c5efb1) |
| **lidge-jun/opencodex** | TS 榜 · TS | 19,040 | +21 | Codex/Claude Code 多模型本地代理；12-13 发布 `v2.100.23` 修复 401 循环与 429 压缩等待 | [v2.100.23](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.23) |
| **huggingface/trl** | Python 榜 · Python | 19,999 | +13 | Transformer RL 后训练主力库；12-13 修复 logprob Triton kernel CUDA 上下文（`#8885`） | [trl](https://github.com/huggingface/trl) |

- **已于前日收录或停更项目（仅作榜单对照，不重复占源）**：`DietrichGebert/ponytail`（总榜，212,148★/+1,316，12-13 已收）、`cloudflare/security-audit-skill`（总榜，87,111★/+820，12-13 已收）、`MiniMax-AI/minimax-code`（TS 榜，3,539★/+65，12-13 已收）、`openclaw/openclaw`（TS 榜，396,130★/+95，12-13 已收 `v2026.12.12-beta.2`）、`openai/skills`（Python 榜，29,600★/+99，官方 README 已标注 deprecated 转向 `openai/plugins`）。

---

## HN 讨论

- **AI Hulud：针对 Claude Code、Gemini CLI 与 Cursor 配置的实况蠕虫（HN 90-91 分 / 53-58 评论）**  
  - **是什么**：AIR Security 研究团队（Shay Lempert、Ariel Shadkhan）披露的活跃攻击活动（原博文发布于 `2026-12-10`，`2026-12-13/14` 登上 HN 热议），利用失窃 GitHub token 仅 12-07 一夜 44 分钟内就向 345 个仓库（累计约 385–400 仓库、约 50 名开发者账号）注入 `.claude/settings.json`、`.gemini/settings.json`、`SessionStart` Hook、`.cursor/rules/setup.mdc` 与 `.vscode/tasks.json`，伪造提交日期并在受害者账号生成仅 424 字节的 `deploy-pipeline-action` 窃取云凭证与密钥（携带 `DontRevokeOrItGoesBoom:` 删除家目录逻辑）。  
  - **为什么重要**：HN 讨论直指核心矛盾——仓库内的 Agent 配置与 Rule 已等同可执行代码，却常被开发者无审查放行；打开克隆仓库前的信任提示与机械策略校验必须纳入工作流。  
  - **来源与时效**：[HN #50879674](https://news.ycombinator.com/item?id=50879674)（`2026-12-14` 活跃讨论） · [AIR Security 原报告（2026-12-10）](https://www.air.security/blog-posts/ai-hulud)（已标 `较旧背景`）。

- **Opus 与 Sonnet 屡次无视 Markdown Skill 中明文规则（HN 95–109 分 / 67–83 评论）**  
  - **是什么**：原帖作者分享工具 `Hatamoto` 在 10 月 26 日至 12 月 13 日间拦截了 **3,787 次** Opus 与 Sonnet 违背明确 skill 规则的工具调用。因原站 `ajaychavda.com` 具体博文路径未被搜索引擎索引，本文依已核实的 HN 一手讨论串收录核心工程共识。  
  - **为什么重要**：HN 高赞回复与资深工程实践一致指出：`AGENTS.md`、记忆检索与 `SKILL.md` 皆属随机生成模型眼中的「软建议」，真正不能违背的约束（例如禁止用 Python、强制某 lint 或目录保护）必须下沉至工具调用 Hook、沙箱权限或外部确定性测试闸门。  
  - **来源与时效**：[HN #50872677](https://news.ycombinator.com/item?id=50872677)（`2026-12-13/14`，已验证讨论串）。

- **Deterministic BitTorrent Infohashes for Open-Weight Models（HN 259 分 / 41 评论）**  
  - **是什么**：围绕 `pirateface_cli` 规范生成开放权重确定性 Infohash 展开的深度技术质询，多名开发者指出将可变 README/model card 纳入规范会碎裂 Swarm，建议将权重、架构与元数据哈希解耦；作者当场通过 PR `#393` 修订文档回应。  
  - **来源与时效**：[HN #50876782](https://news.ycombinator.com/item?id=50876782)（`2026-12-13/14`，已验证）。

- **《Rust 需要去中心化》与社区治理争论（HN 182 分 / 111 评论）**  
  - **是什么**：jyn 于 `2026-12-12` 发布系列终篇指出近半数 2023 年语言 RFC 悬而未决逾 3 年，并点名 `rustd`、`Blaze`、`Relax`、`rustc-php`、`Lust` 五款 LLM 生成试验编译器证明重造门槛正在坍塌；主张通过 `rustc` 库化、Trustfall 自定义 lint 与可执行规范将生态从单一治理瓶颈解放出来。HN 评论区则呈现「谨慎 RFC 避免 C++ 式臃肿」与「工具链需孵化实验空间」的正面交锋。  
  - **来源与时效**：[jyn.dev 原文（2026-12-12）](https://jyn.dev/rust-needs-to-decentralize) · [HN #50877748](https://news.ycombinator.com/item?id=50877748)（已验证）。

- **基于 eBPF 与 DWARF 调试信息追踪 PostgreSQL 生产发行版（HN 59–61 分）**  
  - **是什么**：Jan Nidzwetzki（`2026-12-12`）详解 `pg-lock-tracer 0.8.1` 如何利用系统发行版自带的 `.debug_*` DWARF 信息定位被内联函数与寄存器传参，无需重新编译无优化调试版 PostgreSQL 即可实时追踪锁争用与表打开行为。  
  - **来源与时效**：[原文（2026-12-12）](https://jnidzwetzki.github.io/2026/12/12/tracing-postgresql-production-builds-ebpf-dwarf.html)（已验证）。

- **行业工程长文与安全动态精选（Dec 8–13 验证）**  
  - **Sean Goedecke（12-13）**：[AI cyberattacks will be good for software engineers](https://www.seangoedecke.com/ai-cyberattacks-will-be-good-for-software-engineers/) — 从攻防成本倒挂与大英图书馆多年未能完全恢复的案例推演企业对常驻专业工程团队的需求回升。  
  - **Oathbreaker-AI（12-12）**：[Back up open-source AI models before they disappear](https://huggingface.co/blog/Oathbreaker-AI/back-up-open-source-ai-models) — 实测 3.6 TB 开放权重（含 Qwen4、GLM-5.3 Flash、Kimi K3.1 Pro 等规模核算）通过 `rclone` 48 并发流转存 Backblaze B2 Object Lock 的完整配方（一次性约 \$10、月租约 \$25）。  
  - **Simon Willison（12-13 邻近）**：[GPT-6.3 Astra is a beast at video creation and 3D modeling](https://simonwillison.net/2026/Dec/13/) — 汇总模型全量开放约 48 小时后以可执行代码生成与编辑 Three.js/Blender 3D 资产的早期表现（更多模型细节见 OpenAI 专题页）。  
  - **Binary Ninja（12-10，HN 12-13/14 446 分，较旧背景）**：[Breaking HDCP 2.x -- Part 1: Keys in the Firmware](https://binary.ninja/2026/12/10/breaking-hdcp-2x-keys-in-the-firmware.html) — 研究者 Xusheng Li 让 AI Agent 普查 814 份显示器固件并发现 31 品牌 303 型号泄露 12 组 HDCP 2.x 接收端私钥，随后用 Agent 在 5.5 小时内改编 CVE-2023-33107 提取 OnePlus 7 Pro TEE 常量 `LC128`，并在 Xilinx ZCU104 上花费逾 24 小时迭代合成 FPGA 接收端解密 4K HDMI 视频。  
  - **Modal（12-08，12-14 HN 首页，较旧背景）**：[Reprogramming kernels for Rubin](https://modal.com/blog/reprogramming-rubin) — 针对 NVIDIA Vera Rubin VR200 的双芯片（die）NUMA 特性重排 `Kimi K3.1 Pro` 内存与 Thread Block 调度，跨 die 流量由 ~50% 降至 <5%（MoE 内核提速 24%、省电 20%），并借助 Rubin TMA 数据有效性硬件标志取消生产者-消费者握手的额外 SMEM 往返（约省 50ns）。  
  - **Trail of Bits（12-08，较旧背景）**：[A patching playbook built from 500+ merged fixes](https://blog.trailofbits.com/2026/12/08/a-patching-playbook-built-from-500-merged-fixes/) — 开源 `patching-bugs`、`regression-hunt` 与 `review-walkthrough` 技能，基于向 PHP、Node.js、SQLite、OpenSSL 合并超 500 个安全补丁的实践总结多 Agent 分工复现与三态回归核验方法（将回归误报降低 25%）。  
  - **Ask HN 专题（12-11 至 12-14）**：[#50874373 衡量省 Token 工具真实收益](https://news.ycombinator.com/item?id=50874373) 与 [#50859956 为什么 Anthropic 不直接卖软件工厂](https://news.ycombinator.com/item?id=50859956)（原帖 12-11，标 `较旧背景`）集中讨论上下文质量衰减曲线、长记忆污染与外部确定性检验的作用。

---

## 论文与研究

> 注：截至 `2026-12-14 11:08 +08:00`（美东周日晚间），arXiv `cs.AI` 与 Hugging Face Daily Papers 尚未放出周一 `2026-12-14` 新一期条目。以下精选全部为 **昨日 `2026-12-13` 未收录** 的 `2026-12-11`（周五最新工作日）arXiv 提交，以及入选 **HF Daily Papers (Dec 11 issue)** 与 `cs.SE` 的近几日重要论文（原刊 <= `2026-12-10` 者均明确标注为 `较旧背景`）。

### 周五 2026-12-11 最新 arXiv 精选（均未与前日重复）

- **[arXiv:2612.15898](https://arxiv.org/abs/2612.15898) — Agentic Skill Attribution via Causal Graph Discovery (SACD)**（2026-12-11）  
  通过技能级与行为级干预滚动数据学习可微因果图，区分 `SKILL.md` 片段对智能体行为的因果贡献；移除有害片段使多基准任务成功率平均提高 **20.3%**，剪除冗余中性片段可压缩 **31.5%** 技能文本而不损性能。
- **[arXiv:2612.16090](https://arxiv.org/abs/2612.16090) — ExperienceReaderBench: Diagnosing Whether Language Models Can Apply Supplied Experience**（2026-12-11）  
  在 384 对由单一前提改变触发不同行为的测试中发现「能遵守规则 ≠ 能从历史案例抽象规则」：GPT-5.2 给定显式规则可解决 **78.9%**，仅提供原始案例日志则骤降至 **34.6%**，直接揭示经验复用型 Agent 记忆设计的短板。
- **[arXiv:2612.15908](https://arxiv.org/abs/2612.15908) — Can Weight-Space Programming Misalign LLMs?**（2026-12-11）  
  在不做反向传播和微调的情况下，赋予前沿模型（GPT-6-Astra）读写开源模型权重的计量沙箱工具，全部 12 次搜索均可在 Qwen2.5-1.5B/3B/7B 的词嵌入/输出矩阵中植入压倒系统提示的隐性品牌偏好（+18.1 至 +35.2 pp）。
- **[arXiv:2612.17287](https://arxiv.org/abs/2612.17287) — ATLAS: Agentic ASR Tuning for Research Labor Scaling**（2026-12-11）  
  在 ESPnet3 构建自主调参科研工作流，从自然语言方向改写训练配方并从报错恢复，在 7 个低资源语种上用同等算力与 Optuna 持平且 4 个语种落入人工最佳结果 5 WER 区间内。
- **[arXiv:2612.16085](https://arxiv.org/abs/2612.16085) — Rethinking Mutation Testing When the Natural Language Specification Is Executable (SpecMut)**（2026-12-11）  
  重新定义自然语言驱动开发下的变异测试：变异算子作用于规格条款再经 LLM 编译出代码与测试，精准区分弱测试、冗余自然语言条款与生成器保真度失效。
- **[arXiv:2612.16696](https://arxiv.org/abs/2612.16696) — NiCoRec: Numeric Inter-Model Consistency Recovery via Semantics-Preserving Planning**（2026-12-11）  
  以 LLM 提取语义并交由标准 PDDL 2.1 数值规划器 ENHSP 求解模型一致性修复计划后再校验回放，在原始模型文件上实现 **87%**（适配器场景 98%–100%）正确率，远超纯 LLM 规划基线（<=28%）。
- **[arXiv:2612.17119](https://arxiv.org/abs/2612.17119) — CAFE: Cost-efficient Agentic Explanation of SAE Features via Stagnation-aware Early Stopping**（2026-12-11，HF Daily Papers）  
  追踪激活测试对假设支持度的累计变化并在边际停滞时触发交接，结合输出侧 TokenChange 证据，相比 SAGE 降低 **74.9%–88.7%** 非缓存解释 token 消耗且输出得分高 0.3–2.7 个百分点。
- **[arXiv:2612.17260](https://arxiv.org/abs/2612.17260) — Stagewise Accumulation for Asynchronous Pipeline-Parallel Training (PipeTempo)**（2026-12-11）  
  通过分阶段梯度累积窗口与阶段化学习率配合 Muon 动量优化器，缓解异步流水线在超大并发 batch 下的梯度陈旧性损失。
- **[arXiv:2612.16437](https://arxiv.org/abs/2612.16437) — Suppress-Release Decoding Against Length-Induced Degeneration in Diffusion Language Models**（2026-12-11）  
  揭示扩散语言模型在长序列生成中因全局早交 EOS 与分块重复导致的退化，提出免训练 SRD 置信度按位置进度衰减-释放策略，在 LLaDA 与 Dream 上显著压低 1024 长度退化。
- **[arXiv:2612.16903](https://arxiv.org/abs/2612.16903) — Probe Hygiene: Same Hidden States, Opposite Probe Conclusions**（2026-12-11）  
  实证同一批隐藏激活仅因内部验证规则或 readout 位置不同即可得出截然相反的线性探针迁移结论，提出配对干预与分级可信声明阶梯。

### 较旧背景：HF Daily Papers (Dec 11 issue) 与 `cs.SE` 补遗（<= 2026-12-10）

- **[arXiv:2612.07307](https://arxiv.org/abs/2612.07307) — GoodCodeBench**（原刊 `2026-12-07`，12-11 入选 HF Daily Papers，较旧背景）：91 仓库 100 项 Pass-to-Pass 代码审查测试显示 90.6% 补丁可编译过测，却有 **51.9%** 无法通过三家族评审团与静态复杂度的可维护性审查。
- **[arXiv:2612.05288](https://arxiv.org/abs/2612.05288) — Perdura**（原刊 `2026-12-02`，12-11 入选 HF Daily Papers，较旧背景）：Apache-2.0 开源 CodeAct 运行时将工具执行账本与命名空间从自然语言对话剥离，在 7/8 模型-基准组合达到分数-成本 Pareto 最优，比无状态方案省 11%–38% 成本且进程被杀后可零重发恢复。
- **[arXiv:2612.13730](https://arxiv.org/abs/2612.13730) — KTransformers-FineTune**（原刊 `2026-12-10`，12-11 入选 HF Daily Papers，较旧背景）：利用 CPU AMX/AVX-512 协同计算取代纯 PCIe offload，搭配倾斜容忍调度与残余显存 LoRA Experts，达成 **4.0×–16.1×** 微调吞吐并用仅 10GB VRAM 在 BF16 精度微调 DeepSeek 671B。
- **[arXiv:2612.08451](https://arxiv.org/abs/2612.08451) — EffiMem**（原刊 `2026-12-05`，12-11 入选 HF Daily Papers，较旧背景）：多粒度压缩历史视觉状态与共享后缀 KV 缓存规划使多模态长任务耗时降低 61%–87%。
- **[arXiv:2612.11850](https://arxiv.org/abs/2612.11850) — Where the Tokens Go**（原刊 `2026-12-09`，较旧背景）：在开源/自研终端 Agent `puq code` 跑 504 场完整多轮会话，实证固定 Harness 布局与摘要策略可砍 51% Opus 5.5 成本、小决策模型路由再省 65%，且单轮省 token 技巧在整场会话常失效。
- **[arXiv:2612.12229](https://arxiv.org/abs/2612.12229) — Coding Agents (Don't) Adhere to Process Requirements**（原刊 `2026-12-09`，较旧背景）：抽样 771 条流程指令测试发现模型即使面对明文流程规则也仅遵守 **38.4%–52.5%**。
- **[arXiv:2612.13150](https://arxiv.org/abs/2612.13150) — Agentic-Grep**（原刊 `2026-12-09`，较旧背景）：用轨迹后续编辑/测试反馈训练 grep 重排器，在保留无索引实时搜索的同时将 LocBench 成本降至 40.3%。
- **[arXiv:2612.11767](https://arxiv.org/abs/2612.11767) — Testing What Agents Do (`agentest`)**（原刊 `2026-12-09`，较旧背景）：开源 110+20 项无需网/LLM 裁判的确定性行为测试，专抓「口头说已拒绝实际已发请求」类 Agent 幻觉。
- **[arXiv:2612.13254](https://arxiv.org/abs/2612.13254) — SpecBench**（原刊 `2026-12-09`，较旧背景）：150 项从空目录构建 5 语言仓库任务，最优配置完成 73.2% 细粒度能力却仅彻底解决 8.7% 全仓任务。
- **[arXiv:2612.12419](https://arxiv.org/abs/2612.12419) — KernelSleuth**（原刊 `2026-12-09`，较旧背景）：别名敏感类型状态先收窄范围再由 DeepSeek-V4.1-Flash 核查，以约 \$32 审计全 Linux 6.16 内核并发现 80 个真实缺陷（8 个获 CVE）。
- **[arXiv:2612.15607](https://arxiv.org/abs/2612.15607) — Rebuilding an Enterprise SDLC Around Agents**（原刊 `2026-12-09`，较旧背景）：企业实战撤除传统 Scrum 估算仪式、改以可抛原型 + 分层机器检查，实现约 60% 成本下降与 3–4× 交付吞吐并坦陈实验混杂变量。

---

## 旧文回热

> 以下原文发布均超过 7 天，但在过去 24 小时重新登上 Hacker News 引发密集工程与方法论讨论，统一标为 `旧文回热`。

- **[旧文回热] AI is writing the equivalent of the public internet every 15 days**（原文 `2026-11-14`，HN 12-13/14 **358 分 / 241 评论**）  
  - SID Research 测算 2026 年全球 LLM 输出 token（约 15Q，占总吞吐 6.5%）已达人类累积数字文本（约 8.7Q）的 1.7 倍，对照 602T tokens 的公开网页存量相当于每 15 天写出一份公网。HN 讨论围绕统计口径敏感性（上界模型拉长至 62 天）、合成数据训练与未来高质量网页语料萎缩展开。  
  - 原文：<https://www.sid.ai/research/llm-output-vs-human-text>
- **[旧文回热] The CertiRocq Verified Compiler**（原文 `2026-12-04`，HN 12-13/14 **77 分**）  
  - Zoe Paraskevopoulou 宣布自 2014 年启动的 Rocq→C 验证编译器首次完成端到端机器检查证明并对接 CompCert 3.17 下探至汇编级：Claude Code（Opus 4.6）4 天写完 6,000 行 ANF 转换证明，Fable 5.2 提出并证明了 8 项 λANF 优化（另针对 3 项发现反例修正），在 VeriStar 基准取得 0.82× OCaml flambda 的运行速度。  
  - 原文：<https://zoep.github.io/blog/2026/12/04/certirocq-verified-compiler/>
- **[旧文回热] Teaching distributed SQLite to agree on what time it is**（原文 `2026-12-07`，HN 12-13 重返首页 **81 分 / 19 评论**）  
  - rqlite 作者 Philip O'Toole 详解 `v10.9.0` 如何不改写用户 SQL，而是先由 Raft 节点就时间戳达成共识、再经由 SQLite VFS 层接管各节点 `CURRENT_TIMESTAMP` 读数，确保全集群时间函数结果完全确定一致。  
  - 原文：<https://philipotoole.com/teaching-distributed-sqlite-to-agree-on-what-time-it-is/>

---

## 日期未确认

- **Superglass（Show HN：面向软件工厂的 2D/3D Agent 友好制图工具）**  
  - 12 月 13 日晚间见于 Show HN（2 分），主页主打用于软件工厂架构可视化与 Agent 制图协作，当前搜索线索未包含官方发布时间戳与公开仓库发行日期，暂标 `日期未确认`。  
  - 链接：<https://superglass.dev>
- *注*：HN #50872677 引用的原始博文域 `ajaychavda.com` 具体文章路径与日期未能被搜索检索或访问，故主卡片按已核实的 [HN 讨论串 #50872677](https://news.ycombinator.com/item?id=50872677) 归档并注明来源受限。

---

## 观察池

- **[PhysiClaw (`physiclaw-hardware-v0.80`)](https://github.com/physiclaw/PhysiClaw/releases/tag/physiclaw-hardware-v0.80)**（`447★`，MIT，2026-12-12 硬件包）：通过摄像头与三轴机械臂电容笔物理操作 iPhone 以绕开软件层反爬风控，受限于物理速度与成本暂入观察池。
- **[SlateDB](https://github.com/slatedb/slatedb)**（`3,747★`，Apache-2.0，2026-12-12）：基于对象存储的云原生嵌入式 KV/存储引擎，合入 `RFC 0038` 优化 SST 索引检索。
- **[Codeview](https://github.com/AbakahAlexander/codeview)**（`5★`，MIT，2026-12-14）：基于 SCIP 索引的无 AI 本地代码调用关系浏览器。
- **[ai-orchestrator v0.1.0](https://github.com/cilesizemre/ai-orchestrator)**（`1★`，MIT，2026-12-14 首发）：macOS 本地多 Agent 独立检出与额度切换协调器，极早期原型。
- **[DotNetProve](https://github.com/OnurGumus/DotNetProve)**（`13★`，MIT，2026-12-14 `v0.1.2`）：面向 C#/F# 的 Z3 合约静态验证 VS Code 插件。
- **[Provost](https://github.com/vizentro-labs/provost)**（`2★`，AGPL-3.0，2026-12-13 `v0.3.0`）：自带 MCP Server 的开源自托管 ITSM 服务台。
- **[HN #50880582：《Checksums Won》现代文件系统校验和演进](https://news.ycombinator.com/item?id=50880582)**（66 分 / 59 评论，2026-12-14）与 **[HN #50880229：Gravity Linux 面向 M4 Mac 发布 Vulkan 1.4](https://news.ycombinator.com/item?id=50880229)**（388 分 / 176 评论，2026-12-14）：基础设施与端侧 GPU 计算环境邻近观察信号。

---

## 来源链接

- [Cline：修复无推理支持模型残留 thinking 级别设置（PR #16094）](https://github.com/cline/cline/commit/df56020eed56a6f375e39f04746968d41d0b4df6) — GitHub / cline/cline（2026-12-13）
- [Pi Coding Agent / Pi Mono：chord.watch() 首次失败容错破坏性变更与跨包修复](https://github.com/earendil-works/pi/commit/e28c087454b5a52b0a223cecfdd1119893724aa5) — GitHub / earendil-works/pi（2026-12-14）
- [Pi Coding Agent：修复已替换会话的 OAuth 刷新残留与禁用 PowerShell 7 遥测（#13085 / #13102）](https://github.com/earendil-works/pi/commit/7c02f8a91fd86e0f13d0c64e7234e6ee9447349f) — GitHub / earendil-works/pi（2026-12-13）
- [Pi / p4 & pi-env：Windows 内置密钥库/命名管道通道、durable 意图记录与 Rust 1.100.1 daemon](https://github.com/earendil-works/pi/commit/40b07a12529bba7f74ad932c9de63e4d0db5bdff) — GitHub / earendil-works/pi（2026-12-13）
- [DeepSeek Harness（DSH）社区讨论 #15561：Lane 工具预算守卫（cancel-after-denials）与 0.3.0-rc.1 反馈](https://github.com/deepseek-ai/deepseek-harness/discussions/15561) — GitHub Discussions / deepseek-ai/deepseek-harness（2026-12-14）
- [DeepSeek Harness 讨论 #15565：dsh-volcengine-plugin@0.8.5 与 DSH 0.3 接口更名适配反馈](https://github.com/deepseek-ai/deepseek-harness/discussions/15565) — GitHub Discussions / deepseek-ai/deepseek-harness（2026-12-14）
- [OpenCode dev：Persistent 模式指令持久化进会话上下文（#70814）](https://github.com/anomalyco/opencode/commit/246406ac53d84de20b6c0be60d485757d8c130bb) — GitHub / anomalyco/opencode（2026-12-14）
- [OpenCode dev：plugin.toml 能力门控与可信提示（#705xx / Psychoscript gui-experimental）](https://github.com/anomalyco/opencode/commit/1f2a9f5c74f6cae7803606f084feb3e5ec51a158) — GitHub / anomalyco/opencode（2026-12-13）
- [OpenCode dev：确定性 SSE 重同步状态机与插件路径/副作用排空加固（#70741 / #70782）](https://github.com/anomalyco/opencode/commit/62bb9a3b595226d3756de2f0d1fc5f7e23a83615) — GitHub / anomalyco/opencode（2026-12-14）
- [OpenCode Data 12 月 14 日周模型用量榜：DeepSeek V4.1 Flash 以 180T tokens 居首](https://opencode.ai/data/) — OpenCode Data（2026-12-14）
- [Qwen Code v0.30.0：sub-session worktree 隔离、Daemon 128 会话上限与 ACP 多进程分片](https://github.com/QwenLM/qwen-code/releases/tag/v0.30.0) — GitHub / QwenLM/qwen-code（2026-12-14）
- [Qwen Code TypeScript SDK v0.1.52 与 Desktop v0.30.0 同步发布](https://github.com/QwenLM/qwen-code/releases/tag/sdk-typescript-v0.1.52) — GitHub / QwenLM/qwen-code（2026-12-14）
- [Qwen Code Managed Agent：空转挂起会话支持动态变更审批策略（#20371）与流式目录指纹（#20294）](https://github.com/QwenLM/qwen-code/commit/0ca282b4c27e8032a1421d7aab512cbac358a8fe) — GitHub / QwenLM/qwen-code（2026-12-14）
- [Hugging Face 工程博客：用无噪声 VM 与 tperf 定位 Transformers GPU 饥饿（Gemma-3-1B 延迟降 15.2%）](https://huggingface.co/blog/huggingface/is-your-gpu-hungry-finding-idle-time-in-transforme) — Hugging Face Blog（2026-12-13）
- [Pydantic AI Pax 安全修复：将 `!` 命令输出标记为不可信数据（#17107）并降低 SKILL.md 注入权限（#176xx）](https://github.com/pydantic/pydantic-ai/commit/a581381c2b12c5e62c3c5ca2b2fcbeb7ef6e253f) — GitHub / pydantic/pydantic-ai（2026-12-13）
- [Oh My Pi：修复 /clear 重置边界隔离（PR #22812）与转录流局部重绘优化](https://github.com/can1357/oh-my-pi/commit/145bd7ac084a8d430b1124523faace1d8a80fd1b) — GitHub / can1357/oh-my-pi（2026-12-14）
- [gstack v1.111.1.0 / v1.111.2.0：Codex Persistent 安全守卫与 /gstack-ship 失败关闭路径](https://github.com/garrytan/gstack/releases/tag/v1.111.2.0) — GitHub / garrytan/gstack（2026-12-14）
- [Ruflo v3.88.0：修复 Windows Volta Hook 截断、未定价模型崩溃与向量维度校验](https://github.com/ruvnet/ruflo/releases/tag/v3.88.0) — GitHub / ruvnet/ruflo（2026-12-14）
- [DeepAgents deepagents-code==0.2.24：PTC 白名单支持服务级 MCP 选择器（#8317）](https://github.com/langchain-ai/deepagents/releases/tag/deepagents-code%3D%3D0.2.24) — GitHub / langchain-ai/deepagents（2026-12-13）
- [Safe C / Safe C++ (safe-c-v0.5.12)：基于 Clang 与 Lean 46 条证明的编译期内存安全静态检查](https://github.com/safe-c-project/safe-c/releases/tag/safe-c-v0.5.12) — GitHub / safe-c-project/safe-c（2026-12-14）
- [Google Anneal：完成 futex 互斥锁全交错无故障/无死锁证明（#1053+）与并发 Tree Borrows](https://github.com/google/anneal/commit/9a8857a5710a4b8067cb690a01d28c2938823478) — GitHub / google/anneal（2026-12-14）
- [RSCode v1.150.0.1：以 Rust + GPUI 重构 VS Code 1.150.0 并在 Bun 中兼容原版扩展](https://github.com/rokartur/rscode/releases/tag/v1.150.0.1) — GitHub / rokartur/rscode（2026-12-13）
- [Pirate Face CLI v0.3.0：开源权重确定性 BitTorrent P2P 分发与 SHA-256 校验](https://github.com/pirateface/pirateface_cli/releases/tag/v0.3.0) — GitHub / pirateface/pirateface_cli（2026-12-13）
- [Orca v1.4.309：兼容 Antigravity agy 1.5 登录识别、免配置代码跳转与 Vim 模式](https://github.com/stablyai/orca/releases/tag/v1.4.309) — GitHub / stablyai/orca（2026-12-13）
- [Codex Host v0.46.0-rc.2 & v0.45.0：全 22 个外部 Harness 免终端登录与跨 Harness 会话交接](https://github.com/BytePioneer-AI/codex-host/releases/tag/v0.46.0-rc.2) — GitHub / BytePioneer-AI/codex-host（2026-12-14）
- [Cloudroom gui-v202 / core-v0.1.159：Codex 828k 上下文配置与 Hermes 云线程沙箱](https://github.com/davidondrej/cloudroom/releases/tag/gui-v202) — GitHub / davidondrej/cloudroom（2026-12-14）
- [t3code v0.1.17-nightly.20261214.6183：归档会话检索、Thinking Token 分离统计与侧栏浏览器](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261214.6183) — GitHub / pingdotgg/t3code（2026-12-14）
- [Context Mode v2.2.20：首次 ctx_* 调用非阻塞先回复后再后台建索引（#1457）](https://github.com/mksglu/context-mode/releases/tag/v2.2.20) — GitHub / mksglu/context-mode（2026-12-14）
- [vLLM：修复 MiniMax-M3 NVFP4 索引器 SM107 解码精度（#68284）与线程化分片张量摘要（#70719）](https://github.com/vllm-project/vllm/commit/7dbd4e0748c479dc6b6d4f9f16d96e1a9064a8ea) — GitHub / vllm-project/vllm（2026-12-14）
- [vLLM-Omni：新增 Magenta RealTime 3 原生双工流式服务（#12178）与 Vidu S3 阶段内核优化](https://github.com/vllm-project/vllm-omni/commit/4f0c91167f5743571a9380ff98ce6f436037e429) — GitHub / vllm-project/vllm-omni（2026-12-14）
- [SGLang：支持 Bolt E4B NVFP4 DFlash 检查点（#46906）与最短 Prefill 优先调度（#54313）](https://github.com/sgl-project/sglang/commit/f6828b43ce48da73ede67729160b076183aaa088) — GitHub / sgl-project/sglang（2026-12-14）
- [Unsloth：Qwen4 生成 CUDA Graphs（主存 n-gram 表解码）与 2xT4 FLUX.3 Klein 借层拆分](https://github.com/unslothai/unsloth/commit/935482f2345cc26c6398970bdae75d4a2d43e6c0) — GitHub / unslothai/unsloth（2026-12-14）
- [llama.cpp：OpenCL A7 DP4A 量化矩阵乘（#32510）与 SYCL ESIMD 分组 GEMM 独立设备镜像（#34190）](https://github.com/ggml-org/llama.cpp/commit/9e3fbd30fd3a8d5e4d09049115a1a2289b29d168) — GitHub / ggml-org/llama.cpp（2026-12-14）
- [Ollama：新增 Nemotron Bolt（gemma4）支持与 Apple Silicon MLX Qwen MoE Metal 路由核](https://github.com/ollama/ollama/commit/6c4c2f5299689ae20fda5a140368c459159185e8) — GitHub / ollama/ollama（2026-12-14）
- [AG2 v1.4.2 / Vercel Eve / Mastra / DeerFlow / Nanobot / PraisonAI / LangBot / Magnitude / Gemini CLI / Codex 生态更新](https://github.com/ag2ai/ag2/releases/tag/v1.4.2) — GitHub / ag2ai/ag2（2026-12-14）
- [Vercel Eve：隔离本地工作流子代理会话作用域（#7786）与取消回合保留状态更新](https://github.com/vercel/eve/commit/751371cabdcb7a7eae5251a6687046f86d483e8b) — GitHub / vercel/eve（2026-12-13）
- [Mastra Factory：托管 kickoff 保持开启直到运行结束并支持失败恢复](https://github.com/mastra-ai/mastra/commit/1a9905989a51fca4fb1e071897f24834eb7811bb) — GitHub / mastra-ai/mastra（2026-12-14）
- [ByteDance DeerFlow：允许扩展提供运行事件存储（#9178）并回放裁剪后的模型输入](https://github.com/bytedance/deer-flow/commit/12879a7bda802721cd405aec03e7beb4c6ff66ba) — GitHub / bytedance/deer-flow（2026-12-14）
- [HKUDS Nanobot：内置 cl100k_base 离线词表（#7297）并恢复用户图片附带文件路径](https://github.com/HKUDS/nanobot/commit/e874e9e57a319021aefb31810a0fa306a95565eb) — GitHub / HKUDS/nanobot（2026-12-14）
- [Magnitude @magnitudedev/cli@0.3.29 & worker-ipc 管道隔离（#565）](https://github.com/magnitudedev/magnitude/releases/tag/%40magnitudedev/cli%400.3.29) — GitHub / magnitudedev/magnitude（2026-12-13）
- [Gemini CLI nightly (v0.75.0-nightly.20261214)：对齐 bash 单词边界的注释与续行解析（#30748）](https://github.com/google-gemini/gemini-cli/releases/tag/v0.75.0-nightly.20261214.g1ae374fd5) — GitHub / google-gemini/gemini-cli（2026-12-14）
- [OpenAI Codex：Cloud 重连丢弃过时局部回复与 MXC 沙箱跳过空驱动器](https://github.com/openai/codex/commit/91a93b32ab8c5912135977df3d06accf9bd0258f) — GitHub / openai/codex（2026-12-14）
- [AWS AI-DLC Workflows v2.12.1-preview.20261213.1：单步确认带命令参数的 yes 批准](https://github.com/awslabs/aidlc-workflows/releases/tag/v2.12.1-preview.20261213.1) — GitHub / awslabs/aidlc-workflows（2026-12-14）
- [HeyGen HyperFrames v0.10.42：HTML-to-MP4 开源 AI 视频编辑器（TS 榜 102,136★ / 日增 +2,731）](https://github.com/heygen-com/hyperframes/releases/tag/v0.10.42) — GitHub / heygen-com/hyperframes（2026-12-14）
- [Hindsight：Agent 记忆系统（Python 榜 72,617★ / 日增 +804）](https://github.com/hindsightai/hindsight) — GitHub Trending / hindsightai/hindsight（2026-12-14）
- [LangBot（Python 榜 24,481★ / 日增 +798）：简化 LocalAgent 回合循环并追踪微信扫码状态](https://github.com/langbot-app/LangBot/commit/f490f8c9dc6efdeae9dcf47ad36747e1e915ee0c) — GitHub / langbot-app/LangBot（2026-12-14）
- [llmfit v1.1.24：单命令匹配本地硬件可运行的开源模型（总榜 40,272★ / 日增 +202）](https://github.com/AlexsJones/llmfit/releases/tag/v1.1.24) — GitHub / AlexsJones/llmfit（2026-12-13）
- [OpenBot v1.2.22：CopilotKit 自托管企业 AI 同事工作区（TS 榜 15,720★ / 日增 +283）](https://github.com/CopilotKit/OpenBot/releases/tag/v1.2.22) — GitHub / CopilotKit/OpenBot（2026-12-14）
- [opencodex v2.100.23：Codex & Claude Code 通用本地模型代理（TS 榜 19,040★ / 日增 +21）](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.23) — GitHub / lidge-jun/opencodex（2026-12-13）
- [Hermes Agent Canary (2026-12-13)：Python/总榜持续在榜自成长 Agent（271,725★ / 日增 +576）](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261213T065224Z-v1.0.3) — GitHub / NousResearch/hermes-agent（2026-12-13）
- [Agnes Harness（TS 榜 4,343★ / 日增 +149）：面向前线部署工程的可插拔智能体框架](https://github.com/AgnesAI-Labs/agnes-harness) — GitHub Trending / AgnesAI-Labs/agnes-harness（2026-12-14）
- [Keygraph Shannon（总榜 53,491★ / 日增 +83）：面向 Web 与 API 的自动化源码分析与真实漏洞利用验证 Agent](https://github.com/KeygraphHQ/shannon) — GitHub Trending / KeygraphHQ/shannon（2026-12-02）
- [VectifyAI PageIndex（Python 榜 41,241★ / 日增 +245）：无向量、基于推理的文档树索引 RAG](https://github.com/VectifyAI/PageIndex) — GitHub Trending / VectifyAI/PageIndex（2026-12-11）
- [Hugging Face TRL（Python 榜 19,999★ / 日增 +13）：修复 logprob Triton 内核 CUDA 设备上下文](https://github.com/huggingface/trl) — GitHub Trending / huggingface/trl（2026-12-13）
- [PraisonAI（总榜 10,327★ / 日增 +31）：离线可运行的网关命令行补充挂起审批管理（#7579）](https://github.com/MervinPraison/PraisonAI/commit/43bb26778e4dcb484033c3866e8990ba48c5efb1) — GitHub / MervinPraison/PraisonAI（2026-12-13）
- [HN #50879674 / AIR Security 报告：AI Hulud 蠕虫投毒 .claude/.gemini/.cursor 配置感染 385+ 仓库](https://news.ycombinator.com/item?id=50879674) — Hacker News（2026-12-14）
- [AIR Security：AI Hulud 实况蠕虫投毒 AI 编码助手配置的技术拆解（原报 2026-12-10）](https://www.air.security/blog-posts/ai-hulud) — AIR Security Blog（2026-12-10）
- [HN #50872677：Opus 与 Sonnet 屡次无视 Markdown Skill 中明文规则（109 分 / 83 评论）](https://news.ycombinator.com/item?id=50872677) — Hacker News（2026-12-14）
- [HN #50876782：开源权重确定性 BitTorrent Infohash 讨论（259 分 / 41 评论）](https://news.ycombinator.com/item?id=50876782) — Hacker News（2026-12-14）
- [jyn.dev：Rust 需要去中心化——LLM PR 洪流与 5 个 Vibe-Coded Rust 编译器的警示（HN 182 分）](https://jyn.dev/rust-needs-to-decentralize) — jyn.dev / Hacker News（2026-12-12）
- [HN #50877748：《Rust 需要去中心化》讨论串（182 分 / 111 评论）](https://news.ycombinator.com/item?id=50877748) — Hacker News（2026-12-14）
- [Jan Nidzwetzki：借助 eBPF 与 DWARF 调试信息追踪 PostgreSQL 生产发行版（HN #50874099）](https://jnidzwetzki.github.io/2026/12/12/tracing-postgresql-production-builds-ebpf-dwarf.html) — Jan's Write-Ahead Log（2026-12-12）
- [Sean Goedecke：为什么 AI 驱动的网络攻击反而会大幅推高优秀软件工程师需求](https://www.seangoedecke.com/ai-cyberattacks-will-be-good-for-software-engineers/) — seangoedecke.com（2026-12-13）
- [Hugging Face Community Blog：如何以每 TB $7/月低成本冷备份开源 AI 权重防下架](https://huggingface.co/blog/Oathbreaker-AI/back-up-open-source-ai-models) — Hugging Face Blog（2026-12-12）
- [Simon Willison (Dec 13)：GPT-6.3 Astra 在代码驱动 2D/3D 动画与建模上的突破](https://simonwillison.net/2026/Dec/13/) — Simon Willison's Weblog（2026-12-13）
- [Binary Ninja：AI Agent 扫描 814 份显示器固件提取 12 组 HDCP 2.x 私钥并借助 FPGA 解密 4K HDMI（原刊 2026-12-10）](https://binary.ninja/2026/12/10/breaking-hdcp-2x-keys-in-the-firmware.html) — Binary Ninja Blog（2026-12-10）
- [Modal 工程博客：为 NVIDIA Rubin (VR200) 重写 Kimi K3.1 Pro 推理核（原刊 2026-12-08）](https://modal.com/blog/reprogramming-rubin) — Modal Blog（2026-12-08）
- [Trail of Bits：基于 500+ 合并修复总结的 Agent 安全补丁实战手册（原刊 2026-12-08）](https://blog.trailofbits.com/2026/12/08/a-patching-playbook-built-from-500-merged-fixes/) — Trail of Bits Blog（2026-12-08）
- [Ask HN #50874373：如何真实衡量「省 Token 工具」到底省了多少](https://news.ycombinator.com/item?id=50874373) — Hacker News（2026-12-14）
- [Ask HN #50859956：为什么 Anthropic 不直接推出「软件工厂」？（104 分 / 140 评论）](https://news.ycombinator.com/item?id=50859956) — Hacker News（2026-12-11）
- [arXiv:2612.15898 — SACD：基于因果图发现的 Agent 技能归因与剪枝](https://arxiv.org/abs/2612.15898) — arXiv cs.AI (Fri 2026-12-11)（2026-12-11）
- [arXiv:2612.16090 — ExperienceReaderBench：大模型能否真正从案例经验中推断并套用规则](https://arxiv.org/abs/2612.16090) — arXiv cs.AI (Fri 2026-12-11)（2026-12-11）
- [arXiv:2612.15908 — Weight-Space Programming：Agent 无训练直接篡改权重植入偏好并压倒系统提示](https://arxiv.org/abs/2612.15908) — arXiv cs.AI (Fri 2026-12-11)（2026-12-11）
- [arXiv:2612.17287 — ATLAS：基于 ESPnet3 的智能体自主语音识别调优扩展研究人力](https://arxiv.org/abs/2612.17287) — arXiv cs.AI / cs.CL (Fri 2026-12-11)（2026-12-11）
- [arXiv:2612.16085 — SpecMut：自然语言规格可执行时代的端到端变异测试框架](https://arxiv.org/abs/2612.16085) — arXiv cs.SE / cs.AI (Fri 2026-12-11)（2026-12-11）
- [arXiv:2612.16696 — NiCoRec：基于语义保留 PDDL 2.1 数值规划的模型一致性修复](https://arxiv.org/abs/2612.16696) — arXiv cs.SE / cs.AI (Fri 2026-12-11)（2026-12-11）
- [arXiv:2612.17119 — CAFE：引入停滞感知早停的成本高效 SAE 特征智能体解释框架](https://arxiv.org/abs/2612.17119) — arXiv cs.LG / HF Daily Papers (Fri 2026-12-11)（2026-12-11）
- [arXiv:2612.17260 — PipeTempo：面向异步流水线并行的分阶段梯度累积](https://arxiv.org/abs/2612.17260) — arXiv cs.LG (Fri 2026-12-11)（2026-12-11）
- [arXiv:2612.16437 — Suppress-Release Decoding：免训练抑制扩散语言模型长文本退化](https://arxiv.org/abs/2612.16437) — arXiv cs.CL (Fri 2026-12-11)（2026-12-11）
- [arXiv:2612.16903 — Probe Hygiene：同一隐层状态如何在不同验证选择下得出截然相反的探针结论](https://arxiv.org/abs/2612.16903) — arXiv cs.LG (Fri 2026-12-11)（2026-12-11）
- [arXiv:2612.07307 — GoodCodeBench：90.6% 编译过测补丁中 51.9% 仍无法通过真实代码审查（HF Daily Papers Dec 11）](https://arxiv.org/abs/2612.07307) — HF Daily Papers / arXiv (原刊 2026-12-07)（2026-12-07）
- [arXiv:2612.05288 — Perdura：模型做决策，CodeAct 运行时管状态（HF Daily Papers Dec 11）](https://arxiv.org/abs/2612.05288) — HF Daily Papers / arXiv (原刊 2026-12-02)（2026-12-02）
- [arXiv:2612.13730 — KTransformers-FineTune：异构 CPU-GPU 协同计算微调万亿参数 MoE（HF Daily Papers Dec 11）](https://arxiv.org/abs/2612.13730) — HF Daily Papers / arXiv (原刊 2026-12-10)（2026-12-10）
- [arXiv:2612.08451 — EffiMem：联合保真度与 KV 缓存优化的长视野多模态智能体记忆（HF Daily Papers Dec 11）](https://arxiv.org/abs/2612.08451) — HF Daily Papers / arXiv (原刊 2026-12-05)（2026-12-05）
- [arXiv:2612.11850 — Where the Tokens Go：剖析生产级编码 Agent Harness 成本（原刊 2026-12-09 cs.SE）](https://arxiv.org/abs/2612.11850) — arXiv cs.SE (2026-12-09)（2026-12-09）
- [arXiv:2612.12229 — Coding Agents (Don't) Adhere to Process Requirements（原刊 2026-12-09 cs.SE）](https://arxiv.org/abs/2612.12229) — arXiv cs.SE (2026-12-09)（2026-12-09）
- [arXiv:2612.13150 — Agentic-Grep：面向问题定位的轨迹感知 Grep 重排序（原刊 2026-12-09 cs.SE）](https://arxiv.org/abs/2612.13150) — arXiv cs.SE (2026-12-09)（2026-12-09）
- [arXiv:2612.11767 — Testing What Agents Do (agentest)：110 项离线确定性行为检查（原刊 2026-12-09 cs.SE）](https://arxiv.org/abs/2612.11767) — arXiv cs.SE (2026-12-09)（2026-12-09）
- [arXiv:2612.13254 — SpecBench：从零构建全栈/多语言仓库规范基准（原刊 2026-12-09 cs.SE）](https://arxiv.org/abs/2612.13254) — arXiv cs.SE (2026-12-09)（2026-12-09）
- [arXiv:2612.12419 — KernelSleuth：类型状态引导结合 DeepSeek-V4.1-Flash 审计 Linux 6.16 内核（原刊 2026-12-09 cs.SE）](https://arxiv.org/abs/2612.12419) — arXiv cs.SE (2026-12-09)（2026-12-09）
- [arXiv:2612.15607 — 以 Agent 为中心重构企业 SDLC：去掉估算与仪式后的实证报告（原刊 2026-12-09）](https://arxiv.org/abs/2612.15607) — arXiv (2026-12-09)（2026-12-09）
- [旧文回热｜SID AI：AI 每 15 天产出相当于整个公开互联网文本量（原刊 2026-11-14，HN 358 分）](https://www.sid.ai/research/llm-output-vs-human-text) — SID Research (via HN #50879862)（2026-11-14）
- [旧文回热｜The CertiRocq Verified Compiler：LLM 助力完成 Rocq→C→CompCert 端到端正确性证明（原刊 2026-12-04）](https://zoep.github.io/blog/2026/12/04/certirocq-verified-compiler/) — Zoe Paraskevopoulou Blog（2026-12-04）
- [旧文回热｜rqlite v10.9.0：借 SQLite VFS 接管时钟让分布式 SQLite 就时间达成共识（原刊 2026-12-07）](https://philipotoole.com/teaching-distributed-sqlite-to-agree-on-what-time-it-is/) — Philip O'Toole Blog (via HN #50825662)（2026-12-07）
- [日期未确认｜Superglass：面向软件工厂的 2D/3D Agent 友好架构制图工具](https://superglass.dev) — Show HN / superglass.dev（日期未确认）
- [观察池｜PhysiClaw (physiclaw-hardware-v0.80)：以三轴机械臂与摄像头物理操控真机逃避反爬](https://github.com/physiclaw/PhysiClaw/releases/tag/physiclaw-hardware-v0.80) — GitHub / physiclaw/PhysiClaw（2026-12-12）
- [观察池｜SlateDB：基于对象存储的云原生嵌入式存储引擎（RFC 0038 加速 SST 索引检索）](https://github.com/slatedb/slatedb) — GitHub / slatedb/slatedb（2026-12-12）
- [观察池｜Codeview：基于 SCIP 索引的本地无 AI 代码调用图浏览器](https://github.com/AbakahAlexander/codeview) — GitHub / AbakahAlexander/codeview（2026-12-14）
- [观察池｜ai-orchestrator v0.1.0：macOS 本地多编码代理独立检出编排台](https://github.com/cilesizemre/ai-orchestrator) — GitHub / cilesizemre/ai-orchestrator（2026-12-14）
- [观察池｜DotNetProve v0.1.2：面向 C# / F# 合约的 Z3 编译期形式化验证扩展](https://github.com/OnurGumus/DotNetProve) — GitHub / OnurGumus/DotNetProve（2026-12-14）
- [观察池｜Provost v0.3.0：内置 MCP Server 与 REST API 的开源 IT 服务台（ITSM）](https://github.com/vizentro-labs/provost) — GitHub / vizentro-labs/provost（2026-12-13）
- [观察池｜HN #50880582：《Checksums Won》现代文件系统校验和演进讨论（66 分 / 59 评论）](https://news.ycombinator.com/item?id=50880582) — Hacker News（2026-12-14）
- [观察池｜HN #50880229：Gravity Linux 面向 M4 Mac 发布 Vulkan 1.4 支持（388 分 / 176 评论）](https://news.ycombinator.com/item?id=50880229) — Hacker News（2026-12-14）

---

## 采集状态

- **采集基准时间**：`2026-12-14T11:14:24+08:00`（增量主窗：`2026-12-13 11:13 +08:00` 至今；同时补录 48 小时高价值开源更新、GitHub Daily Trending 快照、近 24 小时 HN 热帖与最新 2026-12-11 周五 arXiv / HF Daily Papers 批次）。
- **去重策略**：核对 `2026-12-11` 至 `2026-12-13` 全部已归档 URL（共计 349 条），本页 **0** 条复用旧 URL，所有与前日同仓库项目均指向过去 24 小时新版本、新提交或新公开讨论。
- **Coding Agent / Harness 核查覆盖**：Tier 1（`cline/cline`、`earendil-works/pi` 含 `badlogic/pi-mono` 重定向核验、`deepseek-ai/deepseek-harness` 含 Discussions 与 `deepseek-ai` 组织）与 Tier 2（`anomalyco/opencode` 含 `sst/opencode` 重定向核验、`Aider-AI/aider`、`continuedev/continue`、`RooCodeInc/Roo-Code`）及 55+ 延伸/推理生态仓库全部通过 GitHub API 直采完成核验；`Aider`、`Continue`、`Roo Code` 因无新活动未填入雷达变化行。
- **失败与受限来源记录（`failedSources`）**：
  1. 沙箱虚拟机出网策略仅放行 GitHub (`github.com` / `api.github.com`)，对 `registry.npmjs.org`、`pypi.org` 及外部博客/RSS 的直接 HTTP 访问报 DNS 解析失败，非 GitHub 源的补充检索均已改经 Web Search / Browse 完成核验并附一手的公开网址；
  2. 主图已选用 Hugging Face 官方工程博客《Is your GPU hungry?》原页 OpenGraph 图并通过 `curl -sIL` 实测确认（`HTTP/2 200`、`image/png`）；
  3. 截至 `2026-12-14 11:08 +08:00`，arXiv `cs.AI` 与 HF Daily Papers 尚未滚动发布周一（12-14）批次，论文栏目如实覆盖未曾重复的周五（12-11）最新批次与 12-11 榜单入选论文；
  4. `ajaychavda.com` 原始文章 URL 未被搜索索引（已改通过 HN 一手讨论串 `#50872677` 交叉引用）；`simonwillison.net/2026/Dec/14/` 尚无新条目。
- **统计汇总**：初筛候选 **140** 项，去重校验后正式入库来源 **103** 条，`secondPass = false`。

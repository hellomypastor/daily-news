---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-18T00:00:00+08:00"
updatedAt: "2026-12-18T11:05:00+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "Run Gemma 4 faster on desktop with new LiteRT accelerators"
featuredUrl: "https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/"
featuredSummary: "LiteRT 联合 TensorRT RTX 1.7、Apple Core AI 与 Intel OpenVINO 加速桌面端 Gemma 4：RTX 5080 上 64k 预填充 1.6x/解码 1.4x 快于 llama.cpp 并扩展至 256k，Apple NPU 能耗降 13.2x，Antigravity SDK 已支持。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-17"
featuredTags: ["Inference","Local LLM","LiteRT","Agent SDK"]
featuredImage: "https://storage.googleapis.com/gweb-developer-goog-blog-assets/images/Desktop_blog_banner_updated.original.jpg"
featuredImageAlt: "Google LiteRT 桌面端 Gemma 4 硬件加速器发布横幅"
featuredImageCaption: "Google AI Edge LiteRT 联合 NVIDIA TensorRT RTX、Apple Core AI 与 Intel OpenVINO 加速桌面端 Gemma 4 推理（2026-12-17）"
tags:
  - "观察池"
  - "较旧背景"
  - "旧文回热"
  - "日期未确认"
  - "A2A"
  - "Agent"
  - "Agent Framework"
  - "Agent SDK"
  - "Agentic Search"
  - "AI"
  - "AMD MI355X"
  - "Architecture"
  - "ATIF"
  - "Benchmark"
  - "Boolean LM"
  - "Browser Agent"
  - "Claude Code"
  - "Code Analysis"
  - "Codex"
  - "Coding Agent"
  - "Compaction"
  - "Compression"
  - "Context Distillation"
  - "Context Engineering"
  - "Context Management"
  - "Dataset"
  - "Datasette"
  - "Decision Model"
  - "DeepSeek"
  - "DevTools"
  - "Embodied AI"
  - "Engineering Blog"
  - "Enterprise Agent"
  - "Evaluation"
  - "Gemini"
  - "Gemini CLI"
  - "GitHub Trending"
  - "Google Cloud"
  - "Goose"
  - "GPU"
  - "Granite"
  - "Hacker News"
  - "Harbor"
  - "Harness"
  - "Hermes"
  - "Hugging Face"
  - "IDE"
  - "Inference"
  - "LangChain"
  - "LiteRT"
  - "llama.cpp"
  - "LLM"
  - "Local LLM"
  - "MCP"
  - "Memory"
  - "MicroVM"
  - "Model Routing"
  - "Mojo"
  - "Multi-Agent"
  - "Neuro-Symbolic"
  - "Oh-My-Pi"
  - "Olmo"
  - "Open Source"
  - "OpenClaw"
  - "OpenCode"
  - "OpenHands"
  - "Paper"
  - "Pi"
  - "Planning"
  - "Plugins"
  - "Post-Training"
  - "Production"
  - "Profiling"
  - "Programming Language"
  - "Prompt Cache"
  - "Pydantic AI"
  - "Qwen"
  - "RAG"
  - "Release"
  - "Reverse Engineering"
  - "Rust"
  - "Sandbox"
  - "Science Agent"
  - "Security"
  - "Self-Improvement"
  - "Self-Improving"
  - "SGLang"
  - "Show HN"
  - "SIMD"
  - "Simon Willison"
  - "Skills"
  - "Speculative Decoding"
  - "TypeScript"
  - "Video"
  - "vLLM"
  - "VLM"
  - "WebAssembly"
  - "Windows"
  - "World Model"
  - "Zed"
---

## 概览

过去 24 小时（截至 Asia/Shanghai `2026-12-18 11:00`，重点增量覆盖 `2026-12-17T03:00:00Z` 之后的新发布与讨论），AI / Agent 开源生态在 **Coding Agent 客户端重构、轨迹驱动 Harness 调优、本地推理硬件后端** 与 **Prompt Cache 成本治理** 四个方向出现集中突破：

1. **Harness 客户端与沙箱大步重构**：OpenCode 在 `v2.6.0`–`v2.6.3` 正式移除 Electron，以 Rust + **Rune** 与原生 Ghostty-VT 交付桌面端及 Wasm JSPI Web UI，并默认开启两级子代理嵌套；Hugging Face 基于 2.4 TB 榜单个案轨迹开源 400 行 Pi 插件 **Oppi**，仅微调四项工具输出与精简提示词便将 Pi 的综合解决率从 `50.4%` 拉升至 `53.6%`；Codex `rust-v0.179.0`、Qwen Code `v0.30.6`、OpenHands `v1.55.0`、Harbor `v0.29.0` 与 Goose `v1.64.0` 亦密集补齐脱沙箱二次确认、上下文压缩阈值与 ATIF v2 演进。
2. **推理栈与路由实战数据密集公开**：Google AI Edge 为 LiteRT 引入 NVIDIA TensorRT RTX 1.7、Apple Core AI 与 Intel OpenVINO 桌面加速后端（RTX 5080 上 Gemma 4 26B-A4B 预填充 `1.6x`、解码 `1.4x` 快于 llama.cpp）；NVIDIA Nemotron 3.5 Decision 单向交接与 IBM Granite Switch 4.1.2 分别给出生产级模型路由降本数字；Cloudflare 与 Adaption 借助 AutoScientist 对 SGLang 调参，2 次试验即在 8×B200 上实现单用户推理最高 `73%` 提速；vLLM 团队与 Ai2 则分别披露了 TikTok OneTrans 服务架构、MI355X Roofline 排障及 Molmo 3 适配 vLLM-Omni 的工程代价。
3. **学术界聚焦缓存账单与自演进 Harness**：`arXiv:2612.25352`（Frames）对 20.6 万次模型调用的审计表明，即便缓存命中率高达 `89.9%`，`9.3%` 的缓存写入仍吞噬 `54%–68%` 的输入开销；`Online Context Distillation`、`JevAgent`、`NavRSI`、`RoVeRSI` 与 `AuraWorld` 也进一步将“单步决策头”“推理期在线微调”与“防噪自改进 Harness”推进至可验证阶段。

---

## Coding Agent / Harness 雷达

### Tier 1 必检（逐一核实仓库、Release 与官网日志）

- **Cline (`cline/cline`)**：截至 `2026-12-18T03:00Z` **无新增**。最新 Release 仍为 `v4.1.30`（`2026-12-16T20:55:44Z`），最近提交停留在 `2026-12-16T19:26Z`；`cline.bot` 与 `cline.bot/blog`、`docs.cline.bot/joining-replit` 均未发布新文章或新版本（不重复收录昨日基线条目）。
- **Pi Coding Agent (`earendil-works/pi`，原 `badlogic/pi-mono`)**：`pi.dev/changelog` 与正式 Release 仍停留在 `v1.10.0`（`2026-12-11`），但 `main` 分支持续落地 `p4` 架构提交——截至 `2026-12-18T03:00:05Z`，提交 [`d7fdb6f`] 为 Changes 面板增加隐藏后保活状态（`keepMounted`），[`2f5b9b2`](https://github.com/earendil-works/pi/commit/2f5b9b232ba0e1fc7d0669979dd67c27c81acd02)（`2026-12-18T02:50:36Z`）将 docs、terminal、review 工具收归 `pi__docs__tools__list` 等 kind 命名空间并与 MCP server、`ownNamespace` 隔离。外部生态出现重大进展：Hugging Face 围绕 Pi `1.2.0` 发布 400 行扩展 **Oppi**（详见亮点）。
- **DeepSeek Harness / DSH (`deepseek-ai/deepseek-harness`)**：`2026-12-17T11:51:53Z` 发布预发行版 **`dsh-v0.3.0-rc.4`**（https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.4 ），优化 Bash 工具在省略 `description` 参数时的调用兼容性；`api-docs.deepseek.com/updates/` 最新动态仍为 `2026-12-14` 的 DeepSeek-V4.1-Flash。社区方面，Show HN 推出 MIT 开源套件 [`lukstei/dsh-plugins`](https://github.com/lukstei/dsh-plugins/releases/tag/v0.3.0-rc.2.2)（`v0.3.0-rc.2.2`，`2026-12-17T22:26:39Z`），提供看板、Sidecar 工作区、Git 评审与 YAML 定时工作流。

### Tier 2 必检

- **OpenCode (`anomalyco/opencode`)**：**重大发布**。`2026-12-17` 连续推送 [`v2.6.0`](https://opencode.ai/changelog/v2.6.0)（`08:44:52Z`）、`v2.6.1`（`12:59:06Z`）与 [`v2.6.3`](https://github.com/anomalyco/opencode/releases/tag/v2.6.3)（`20:43:56Z`），以 Rust 原生 Rune + Ghostty-VT 替换 Electron，并引入 Psychoscript GUI 插件与两级子代理默认嵌套；`dev` 分支在 `2026-12-18T02:35Z` 已进一步将 GUI Plugin SDK 推进到 `1.22`。
- **Aider (`Aider-AI/aider`)**：**无新增**。最新 Release 仍为 `v0.86.0`（`2025-08-09`），最后提交时间为 `2026-05-22`。
- **Continue (`continuedev/continue`)**：**无新增**。最新 Release 仍为 `v2.1.0-vscode`（`2026-06-19`），最后主分支提交为 `2026-07-21`。
- **Roo Code (`RooCodeInc/Roo-Code`)**：仓库自 `2026-05-15`（`v3.54.0`）起处于官方只读归档停更状态，**无新增**（未采用任何非官方 fork 替代）。

### 外围活跃 Harness 实质更新矩阵

| 项目 | 最新版本 / 提交（UTC） | 核心技术变化（Agent Loop / 权限沙箱 / 上下文 / MCP 与多代理） | 来源链接 |
| --- | --- | --- | --- |
| **OpenAI Codex** | `rust-v0.179.0` (`2026-12-17T22:51Z`) | 脱沙箱重试强制二次审批（`#67933`）、保护穿透软链接的只读沙箱边界（`#68036`）、`/mcp login` 自动补全；`main` 新增 `harness_v1` 托管历史/笔记与远程插件两阶段对账 | https://github.com/openai/codex/releases/tag/rust-v0.179.0 |
| **Qwen Code** | `v0.30.6` (`2026-12-17T17:30Z`) | 上下文环形面板新增快照/详情与百分比化 `context.autoCompactThreshold`（默认 `85%`）、结构化 `!` Shell 卡片、`SubSessions` 批量跟进视图与 24h Daemon 图表 | https://github.com/QwenLM/qwen-code/releases/tag/v0.30.6 |
| **Gemini CLI** | `v0.76.0-nightly.20261218` (`2026-12-18T01:11Z`) | MCP 发现失败快速熔断与独立超时（`#30835`）、按 JSON 转义 UTF-8 字节实施工具输出上限（`#30893`）、Browser Agent 支持 `settings.json` 覆盖、修复带端口镜像仓名推导容器名（`#30909`） | https://github.com/google-gemini/gemini-cli/releases/tag/v0.76.0-nightly.20261218.gd2cc59adf |
| **OpenHands** | `v1.55.0` (`2026-12-18T02:51Z`) | 支持通过 session key 驱动 DigitalOcean 会话（`#18707`）、一次性链接/二维码设备配对（`#18711`）、组织内分享与复现不可复用沙箱的新建提示 | https://github.com/OpenHands/OpenHands/releases/tag/v1.55.0 |
| **Harbor** | `v0.29.0` (`2026-12-17T19:19Z`) | 新增 `harbor hub collection` CLI、托管推理计费选项、匹配 OpenHands SDK 观察与工具调用；发布后主干已上线 **ATIF v2 过渡计划**（`#4896`/`#4903`） | https://github.com/harbor-framework/harbor/releases/tag/v0.29.0 |
| **Goose** | `v1.64.0` (`2026-12-17T17:58Z`) | 向 `PostToolUse` hook 透传工具结果与报错（`#13624`）、基于 `models.dev` 统一供应商目录（`#14122`）、修复 DeepSeek 关闭思考模式标记（`#14258`） | https://github.com/aaif-goose/goose/releases/tag/v1.64.0 |
| **Oh-My-Pi** | `v19.8.1` (`2026-12-18T02:39Z`) | `v19.8.0` 新增 `/v1/systemone` 决策端点、WAV/MP3 音频附件与 WebSocket 增量隧道；`v19.8.1` 隔离 xAI 根级 `anyOf`/`oneOf` 工具 schema 以防整轮 HTTP 400（`#23308`）并修复 Antigravity steering 超时 | https://github.com/can1357/oh-my-pi/releases/tag/v19.8.1 |
| **OpenClaw** | `v2026.12.14` (`2026-12-17T07:45Z`) | 包含 177 次提交、104 个 PR 的稳定版发布，提供标准说明与面向 AI Agent 的纯 Markdown 变更日志，主干最新加入群组电话工具权限边界与 llama-cpp HF URI 识别 | https://github.com/openclaw/openclaw/releases/tag/v2026.12.14 |
| **Hermes Agent** | `canary.20261217T064500Z-v1.0.6` | 修复本地模型空闲卸载后建议重读问题与管理配置下的定时任务边界（`#172225`） | https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261217T064500Z-v1.0.6 |
| **Pydantic AI** | `main` `d4f7fcf` (`2026-12-17T21:32Z`) | 在 `NativeCompaction` 发送历史前先渲染 instruction state（`#18548`），并将 `SubAgentWorker` 权限范围下沉至 `WrapperCapability` | https://github.com/pydantic/pydantic-ai/commit/d4f7fcfd35a3fedc9d68b24e07f790359f564747 |
| **LangChain DeepAgents** | `langchain-quickjs==0.4.3` (`2026-12-17T23:44Z`) | 发布 `deepagents-code==0.2.27` 与 QuickJS 沙箱 `0.4.3`，主干默认停止截短 `write_file`/`edit_file` 参数并拒绝含 NUL 字符的路径（`#8122`） | https://github.com/langchain-ai/deepagents/releases/tag/langchain-quickjs%3D%3D0.4.3 |
| **Zed** | `main` `729ff57` (`2026-12-17T11:49Z`) | 防止协作模式中项目自定 MCP Server 在访客端执行（`#68319`），并补充 `sandbox_linux` 文档与测试（`#68344`） | https://github.com/zed-industries/zed/commit/729ff577c89b4a54253cd8cde5fa253e7a0c6c88 |
| **SakanaCode** | `main` `a11bcdf` (`2026-12-17T12:42Z`) | 支持在 Windows 下将受限 PowerShell 命令放入微软 MXC 沙箱运行（`#43`） | https://github.com/SakanaAI/SakanaCode/commit/a11bcdf87d91d5454ab460d6e5e61127fdc0dabd |
| **TrueForge** | `@truefoundry/trueforge@0.190.0` (`2026-12-17T14:08Z`) | 为 Code Mode 脚本内嵌工具调用引入人工审批卡片（`CODE_MODE_APPROVALS_ENABLED`），新增 `update_artifact` 与共享产物角色权限，默认清空 SRT 沙箱危险环境变量（`LD_*`/`BASH_ENV`） | https://github.com/truefoundry/trueforge/releases/tag/%40truefoundry/trueforge%400.190.0 |

---

## 已验证亮点

### 1. OpenCode v2.6.0–v2.6.3 正式告别 Electron：Rust 原生 Rune 客户端与两级子代理
- **是什么**：OpenCode 在 `2026-12-17` 推出重大架构版本 `v2.6.0`（同日快速跟进 `v2.6.1` 与 `v2.6.3` 修复导航与代理凭据问题），全面放弃 Electron + SolidJS，将桌面端与内嵌 Web UI 迁移至自研 Rust UI 运行时 **Rune** 与原生 Ghostty-VT 终端；官方称桌面端可低至 Windows 任务管理器 `40 MB CPU / 90 MB GPU` 内存占用，安装包体积缩减最多 `40%`，交互速度提升最高 `100×`（Embedded Web UI 需 Chrome 137+ 等支持 Wasm JSPI 的现代浏览器）。
- **核心技术细节**：新增基于零构建 `.js` + `plugin.toml` 的实验性 **Psychoscript** GUI 插件及 `--plugin-hot` 热重载；上下文压缩策略对齐上游模型商默认值（1M 上下文 Claude 模型统一在 `432k` 封顶并在约 `367.2k` 触发自动压缩，OpenAI API 直连 GPT-6.1+ Sol/Terra 按 Codex 封顶 `500k`）；默认开放 **2 级子代理嵌套**、`<server>:<skill>` MCP 技能发现、无 Cookie 的 `/#pair=<code>` 配对鉴权，以及跨域媒体重定向剥离自定义请求头安全修复（`#70088`）。
- **为什么重要**：作为开源 Coding Agent 客户端代表，OpenCode 的原生 Rust + Wasm JSPI 重写迅速点燃了 HN 关于“AI 降本 Rust 前端开发以对抗内存膨胀”的大规模讨论。
- **来源与状态**：OpenCode 官方 Changelog（`2026-12-17`）｜https://opencode.ai/changelog/v2.6.0 ｜ https://github.com/anomalyco/opencode/releases/tag/v2.6.3

### 2. Hugging Face 发布 Oppi：基于 2.4 TB 轨迹挖掘的 400 行 Pi 插件跻身榜首
- **是什么**：Hugging Face `harness-hub` 团队于 `2026-12-17` 公开了约 2.4 TB（超过 15 万条运行轨迹）的评测轨迹库与可编程 API 空间 `Trajectory Analyser`，并据此打造了面向 Pi `1.2.0` 的 400 行单文件插件 **Oppi**（MIT 级扩展，`pi -e git:github.com/huggingface/oppi`）。
- **量化证据与方法**：在完全不改模型与底座权重的前提下，Oppi 仅替换 Pi 的系统提示词（由 ~1,480 tokens 压缩至 ~820 tokens 总固定开销）及 `bash`/`read`/`edit`/`write` 四项工具返回格式——默认 `300s` 超时且超时仅杀前台保留后台服务、长输出保留 `1/3` 头部与 `2/3` 尾部并落盘供 grep、折叠进度条、为图片附加文件名、`edit` 返回带行号 diff 替代空洞 `"success"`、兼容常见参数别名——便让 Pi 在 Terminal-Bench 2.1 + DeepSWE v1.1 五款基准模型平均解决率从 **`50.4%` 跃升至 `53.6%`（`+3.2` 个百分点）**，在官方默认榜单排名从并列第 5 升至与 OpenHands SDK 并列第 1（作者也诚实提示 Oppi 基于同套任务失败轨迹设计，存在一定非盲测先验）。
- **为什么重要**：实证量化了工具报错、退出机制与 Diff 反馈等“纯粹 Harness 工程”对模型最终得分的决定性杠杆，并开放 SQL/Grep API 供其他 Harness 排查诸如“会话结束意外杀掉持久化服务”等隐蔽失分项。
- **来源与状态**：Hugging Face 博客 & GitHub（`2026-12-17`）｜https://huggingface.co/blog/harness-hub/introducing-oppi-a-pi-plugin-optimized-for-the-har ｜ https://github.com/huggingface/oppi

### 3. Google LiteRT 桌面加速后端实测：RTX 5080 上 Gemma 4 预填充 1.6×、解码 1.4× 超越 llama.cpp
- **是什么**：Google AI Edge 于 `2026-12-17` 为跨平台推理运行时 **LiteRT** 新增三款桌面硬件原生加速后端：NVIDIA **TensorRT RTX 1.7**、Apple **Core AI**（Apple Neural Engine）与 Intel **OpenVINO™**（Core Ultra Series 3 NPU），开发者无需修改上层调用即可运行离线桌面与编程助手模型。
- **关键指标**：在 16 GB 显存的 NVIDIA GeForce RTX 5080（Windows 11，FP16 KV cache）上运行 Gemma 4 26B-A4B（64k 上下文，对比 `llama.cpp v1.1.1`），TensorRT RTX 1.7 将预填充吞吐推至 `7,157 tokens/s`（首字延迟从 `15.1s` 降至 `9.0s`，`1.6x` 加速），解码由 `108.2` 提升至 `159.8 tokens/s`（`1.4x`），并通过 CUDA host-mapped 溢出支持单卡 `256k` 上下文，现已作为可选项集成至 **Antigravity SDK**；在 MacBook Pro M4 Pro 上运行 Gemma 4 E2B（16k 长文摘要），Apple Neural Engine 较默认 Metal GPU 后端提速 `1.5x` 且能耗降低 `13.2x`；在 Intel Core Ultra 9 386H 上跑 Gemma 4 12B（32,640 tokens），OpenVINO NPU 解码较核显 WebGPU 快约 `1.30x` 且单 token SoC 能耗减半。
- **来源与状态**：Google Developers Blog（`2026-12-17`）｜https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/

<figure class="source-image">
  <a href="https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/"><img src="https://storage.googleapis.com/gweb-developer-goog-blog-assets/images/Desktop_blog_banner_updated.original.jpg" alt="Google LiteRT 桌面端 Gemma 4 硬件加速器发布横幅" loading="lazy" /></a>
  <figcaption><a href="https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/">Google AI Edge LiteRT 联合 NVIDIA TensorRT RTX、Apple Core AI 与 Intel OpenVINO 加速桌面端 Gemma 4 推理（2026-12-17）</a></figcaption>
</figure>

### 4. 单向交接与模块路由双路线：NVIDIA Nemotron 3.5 Decision 与 IBM Granite Switch 4.1.2
- **是什么**：同日两家大厂不约而同发布面向 Agent 运行时的轻量决策路由适配器更新——NVIDIA 公布在 Switchyard 中微调 `NVIDIA-Nemotron-3.5-Decision-8B-BF16` 做 **单向模型交接（Model Handoff）** 的实战结果；IBM 发布 **Granite Switch 4.1.2**（8B/30B），同时开放作为 MCP Server 给闭源前沿模型调用。
- **关键数字**：NVIDIA 用老师模型在 1,727 条编码轨迹上标注最早安全交接轮次（`READY` / `NOT_READY`），LoRA 微调后验证准确率从 `76.00%` 升至 `86.95%`；在 Terminal-Bench 2.1（89 题）上以相同解题率水平（平均 70 题 vs 强模型独跑 69 题）将执行侧 API 开销压低 **`44.2%`**（每遍 `$51.58` 降至 `$28.79`），在 DeepSWE 1.1（阈值 `0.9`）上将 `72.9%` 编码请求转交高效模型、成本节省 `39.0%`（解题率 `66.08%` vs `69.03%`）。IBM Granite Switch 4.1.2 则重训 Decision 适配器（Jev Decision Index：30B LoRA 由 `53.8` 升至 `67.6`，8B 由 `48.2` 升至 `64.4`），对接 vLLM `/v1/systemone` 端点并在 AskIBM（日均 2 万会话）中用共享 prompt cache 的三适配器 8B 模型把路由中位延迟从 Claude Sonnet 5 的 `8.5s` 压到 **`3.65s`**（对 1,000 条未见真实对话一致率 `85%`），通过 MCP 暴露的澄清/幻觉检测适配器还让 Claude Opus 在 MT-RAG-UN 歧义题上的澄清率从 `31/78` 提升至 `67/78`。
- **来源与状态**：NVIDIA / IBM on Hugging Face Blog（`2026-12-17`）｜https://huggingface.co/blog/nvidia/nemotron-decide-handoff ｜ https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2

### 5. Cloudflare × Adaption AutoScientist 实战 SGLang 调优：2 次试验达标、提速最高 73%
- **是什么**：Cloudflare 联合 Adaption Labs 于 `2026-12-16` 公布 **AutoScientist** 在单台 8×NVIDIA B200 服务器上自动化调优开源 **SGLang** 推理引擎配置的实验报告。
- **可验证结果**：跨四款开源权重模型（8K 输入 / 1K 输出、并发最高 64 用户、严格约束 `p95 TTFT <= 8s` 与 `p95 端到端 <= 35s`），AutoScientist 相比默认 SGLang 参数将单用户生成速率提升 `33%–73%`（`DeepSeek-V3.2 +73%`、`GLM-5.3-Flash +62%`、`GLM-5.2 +50%`、`GLM-5.3 +33%`），且在未见过专家调优参数的情况下超越已公开专家配置 `5%–9%`（GLM-5.2 `59.5` vs `56.7 tok/s/user`；GLM-5.3 `66.2` vs `60.5 tok/s/user`）。在同模型、同工具与 10 次试验上限对照中，AutoScientist 仅用 **2 次试验**即满足全部 SLA 指标，而 OpenAI Codex CLI 需用满 10 次，OpenCode 与 Prime Agent 未能在 10 次内达标。
- **来源与状态**：Adaption Labs × Cloudflare（`2026-12-16`）｜https://huggingface.co/blog/adaptionlabs/cloudflare-adaption-self-improving-intelligence

### 6. vLLM 团队工程深水区复盘：TikTok OneTrans 生产服务架构与 AMD MI355X Roofline 排障
- **是什么**：vLLM 官方博客连发两篇重磅一线系统复盘——TikTok 电商团队披露生成式推荐检索模型 **OneTrans** 基于 `vLLM-GR` 的在线部署实践（`2026-12-16`），vLLM 性能团队则详细剖析了在 8×AMD Instinct MI355X 上用 Roofline 模型戳穿“Profiler 假性归因 All-Reduce”的全过程（`2026-12-15`）。
- **关键工程经验**：TikTok OneTrans 每次请求输入数千 token 并在 3 个语义 ID（SID）位置进行大束宽搜索返回约 1,000 个候选。团队通过 gRPC + Protobuf 二进制数组 + 零拷贝 NumPy 视图与同进程 EngineCore 调用将 H20 端到端延迟从 HTTP/JSON 的 `152 ms` 降至 `114 ms`；引入 LIFO 排队与截止期淘汰防雪崩；依托带边界的一致性哈希与**跨 GPU 共享主机内存逐层异步还原 KV**，4K 历史 batch=4 全命中延迟由 `103.83 ms` 降到 `37.75 ms`（结果缓存 + 前缀缓存合计省去 `55%–80%` Prefill）。另一篇在 `gpt-oss-120b`（W4A8 MoE）上的 `rocprof` 分析则证明：`7.81 ms` 的跨 rank 停顿并非网络带宽受限（实际通信时间仅数十微秒），真凶是相邻宿主负载扰动与不完整 HIP Graph 捕获及 AITER 内核调度错位；全部优化上游合入后，相对此前 MI355X 公开基线在 decode 密集负载最高提速 **`63%`**、prefill 最高 **`48%`**。
- **来源与状态**：vLLM Blog（`2026-12-15`–`16`）｜https://vllm.ai/blog/2026-12-16-vllm-gr-onetrans-production-serving ｜ https://vllm.ai/blog/2026-12-15-when-the-trace-blamed-all-reduce

### 7. Ai2 详解 Molmo 3 接入 vLLM-Omni：文本无关定位头的 Side-Channel 工程与“基建锁定”警告
- **是什么**：Ai2 工程师 Christopher Clark 于 `2026-12-17` 撰文复盘将具备注意力指向（Pointing）和分割头的多模态模型 **Molmo 3** 移植到 `vLLM-Omni` 插件体系的完整链路（代码使用 Claude Opus 5.1–5.4 协同开发，并在此过程中定位了一个 vLLM 核心切分图像 token 破坏双向注意力的 Bug）。
- **技术看点**：Molmo 3 并非用文本吐出坐标，而是由 `<|PATCH|>`/`<|SUBPATCH|>`/`<|LOCATION|>`/`<|MASK|>` 与图像块键做点积注意力和 RoPE 相对定位。为绕过 vLLM 严格分段的流水线限制而不 fork 主仓，插件在分词器层插入伪占位符编码位置 ID，在 `embed_multimodal` 中利用 bf16 base-256 拼接加宽张量夹带 ViT 特征与映射信息（从而兼容 vLLM 的多模态缓存），再借助 `vLLM-Omni` 的逐请求 `OmniOutput` 状态字典管理跨步推理和抢占重算。作者在文末尖锐指出**“基础设施锁定（Infrastructure lock-in）”**风险：当推理引擎围绕标准模型高度特化时，哪怕性能只加少量参数的新架构也会因适配成本过高而被迫退回主流形态的局部最优。
- **来源与状态**：Ai2 on Hugging Face Blog（`2026-12-17`）｜https://huggingface.co/blog/allenai/molmo3-vllm

### 8. Google Cloud 托管 Harbor 沙箱评测开放公开预览，同步对接 Harbor v0.29.0 与 ATIF v2
- **是什么**：Google Developers Blog 于 `2026-12-16` 宣布在 Gemini 平台评测服务中正式开放 **托管 Harbor 沙箱评测**（Public Preview）；开源项目 **Harbor**（`harbor-framework/harbor`）亦在 `2026-12-17T19:19Z` 发布 **`v0.29.0`**，主干随即上线 **ATIF v2 过渡方案**（`#4896`/`#4903`）。
- **关键实践**：Google 在博客中用 6 题多币种差旅报销任务演示了基于 Harbor 不可变数据集修订版（Revision 1 无 `SKILL.md` vs Revision 2 注入 `SKILL.md`）在 gVisor 隔离沙箱对 `antigravity-cli` 进行严格消融：不带 skill 时 36 次试验 0/6 全部失败且输入 token 暴增 `30×` 以上（30 次死磕搜规则直到 600s 超时）；挂载 `SKILL.md` 后两款模型全部跑出 `6/6`，且轨迹证明模型自主发现了技能文件。开源端 `Harbor v0.29.0` 则落地了 `harbor hub collection` 命令、内置支持 DeepSeek Harness 与 GitHub Copilot SDK 等 40+ Harness、以及对齐 OpenHands SDK 工具调用轨迹。
- **来源与状态**：Google Developers Blog（`2026-12-16`）& GitHub（`2026-12-17`）｜https://developers.googleblog.com/evaluating-sandbox-agents-with-harbor-on-gemini-platform/ ｜ https://github.com/harbor-framework/harbor/releases/tag/v0.29.0

### 9. Coding Agent 安全与执行协议集体迭代：Codex、Qwen Code、Gemini CLI、Goose 与 Prison v1.0.0
- **是什么**：过去 24 小时多个终端与云端编码框架密集更新执行边界与隔离机制，包括 **OpenAI Codex `rust-v0.179.0`**、**Qwen Code `v0.30.6`**、**Gemini CLI `v0.76.0-nightly.20261218`**、**Goose `v1.64.0`** 以及主打轻量级 per-project micro-VM 隔离的开源沙箱 **Prison `v1.0.0`**（`2026-12-17T15:15:45Z`，Apache-2.0）。
- **技术要点**：Codex 强制“脱沙箱重试必须独立人工审批”（`#67933`）并封堵通过软链接逃逸只读目录限制的漏洞（`#68036`）；Qwen Code 在 UI 与核心层同步量化上下文压力（`85%` 压缩阈值设置）和无锁事件批处理；Gemini CLI 针对 JSON 转义后的真实 UTF-8 字节数限制工具输出体积（`#30893`），同时解决带端口私有镜像仓库的容器命名冲突；Goose 打通 `PostToolUse` 错误透传与 `models.dev` 统一清单；Prison `v1.0.0` 则把 Claude Code/Codex 等交互式编码工具直接关进支持 CIDR/端口出口过滤的每项目微虚拟机中。
- **来源与状态**：各项目官方 Release（`2026-12-17`–`18`）｜https://github.com/gjazali/prison/releases/tag/v1.0.0

### 10. 开发者生态与基础设施速递：Mojo v1.3.0、Datasette Paper、A2A 0.3.0 托管代理与 llama.cpp 前缀共享
- **Mojo v1.3.0（`2026-12-17`）**：新增 `enum`、可携带数据的代数 `union` 与 `match/case` 解构、`guard` 提前返回语句、编译期检查的多类型 `except` 分支、Lambda 类型推导，以及标准库全面支持防止容器扩容悬垂引用的 **Interior Origin**（HN 讨论达 `104` 分）。｜https://mojolang.org/releases/v1.3.0/
- **Simon Willison 开源生态（`2026-12-17`）**：Datasette Advent 第 17 天展示由 Alex Garcia 构建的插件 **Datasette Paper**（多人协同 Markdown 编辑并内嵌 SQLite 查询与 Leaflet 地图组件），同步发布面向 Datasette Agent 与 WebAssembly/Pyodide 的 `datasette-enrichments-re2 0.2a0` 与自打包轮子 `re2-pyodide`（让浏览器端 Datasette Lite 也可安全执行 RE2 正则清洗）。｜https://simonwillison.net/2026/Dec/17/
- **Gemini Enterprise A2A 0.3.0 托管代理（`2026-12-17`）**：Google 发布指南说明外部系统（Slack/ServiceNow/其他 ADK 编排器）如何绕开 `v1 streamAssist` 交互确认阻塞，经由零改造的受控 **A2A 0.3.0 HTTP+JSON 代理**（`/v1/message:send`、`:stream`）在保留单 Agent IAM 权限边界的前提下实现无头远程调用。｜https://developers.googleblog.com/beyond-the-chat-window-calling-gemini-enterprise-agents-with-a2a/
- **`llama.cpp` 前缀槽位复用与服务模式（`2026-12-17`–`18`）**：合并 `#32358` 支持在 `llama-server` 跨槽位共享相同前缀 prompt（[`7de71dc`](https://github.com/ggml-org/llama.cpp/commit/7de71dc21235e82cec08abff967df6b1eec3c755)），并让 `llama serve` 进入 service mode（`#34350`）、新增 Mistral NemoChonk Nano/Flash 支持；同期 `vllm-project/vllm`（[`9c57e68`](https://github.com/vllm-project/vllm/commit/9c57e68c97abd6e5432533c9e3b5a623fd5d74c2)）继续完善 Rust Frontend 统计日志对齐，`sgl-project/sglang`（[`02f1f80`](https://github.com/sgl-project/sglang/commit/02f1f80b6a85f2b7f58dbaa91d488eaae3182bc5)）修复分离式部署下 retract 重连边界。

---

## GitHub Trending

以下严格区分“榜单展示（仅按页面实时数据记录总星数与今日增量）”与“近期实质更新/发布”，并已核对许可证与最新推送时间：

### 今日上榜且近期有实质发布或活跃维护（AI / Agent / 开发工具）
- **`heygen-com/hyperframes`**（TypeScript，`109,433★` / 今日 `+1,633★`，Apache-2.0，最近推送 `2026-12-18T02:38Z`）：面向 Claude Code 与 Codex 的开源 HTML 转 MP4 视频编辑代理工具。
- **`BitterSecurity/Decepticon`**（Python，`19,167★` Overall / `19,181★` Python 页，今日 `+1,419★`，Apache-2.0，最近推送 `2026-12-17T20:45Z`）：自主红队渗透 Agent，今日主干合并原生本地工作流接管提交（`#1641`）。
- **`mattpocock/skills`**（Shell，`350,837★` / 今日 `+1,347★`，MIT，最近推送 `2026-12-17`）与 **`shanraisshan/claude-code-best-practice`**（HTML，`72,497★` / 今日 `+1,265★`，MIT，最近推送 `2026-12-18`）与 **`openai/plugins`**（JS，`11,227★` / 今日 `+1,248★`，`pushed 2026-12-18`）与 **`obra/superpowers`**（Shell，`339,777★` / 今日 `+571★`，MIT，最近推送 `2026-12-18`）：四大 Agent Skills / 插件与工程实践仓继续霸榜 Overall。
- **`morluto/rea`**（TypeScript，`502,535★` / 今日 `+1,245★`，MIT，**近期发布**：[`rea-agents-7.2.0`](https://github.com/morluto/rea/releases/tag/rea-agents-7.2.0) 于 `2026-12-17T01:59Z`）：让 Coding Agent 结合 Ghidra 分析任意二进制应用行为，新版补全 ARMv7-A hard-float 与 MIPS32 o32 解码。
- **`Leonxlnx/cinetic`**（TypeScript，`2,707★` / 今日 `+670★`，MIT，**近期发布** `v3.0.0` `2026-12-16T15:27Z`）：由 Coding Agent 编排的动效与发布会视频工作流（含 Codex / Claude Code 插件与 Remotion 技能）。｜https://github.com/Leonxlnx/cinetic
- **`truefoundry/trueforge`**（TypeScript，`7,228★` / 今日 `+263★`，MIT，**今日发布** `@0.190.0` `2026-12-17T14:08Z`）：企业级开源 Agent Harness（详见上方雷达表）。
- **`google-gemini/gemini-skills`**（Python，`5,943★` Overall / 今日 `+265★`，Apache-2.0，最近推送 `2026-12-17T10:10Z`）：`12-17` 合并 `gemini-embeddings-rag` 技能提交（`#109`/`#119`）。｜https://github.com/google-gemini/gemini-skills
- **`t8y2/dbx`**（Rust，`33,774★` / 今日 `+226★`，Apache-2.0，最近推送 `2026-12-18T01:40Z`）：跨平台百余种数据库客户端，内置 AI 助手、MCP Server 与 CLI。｜https://github.com/t8y2/dbx
- **`vllm-project/vllm-ascend`**（Python，`3,450★` / 今日 `+136★`，Apache-2.0，最近推送 `2026-12-18`）与 **`anthropics/knowledge-work-plugins`**（Python，`38,384★` / 今日 `+78★`，Apache-2.0，最近推送 `2026-12-17`）与 **`cloudflare/cloudflare-os`**（TS，`12,075★` / 今日 `+58★`，Apache-2.0，最近推送 `2026-12-18`）与 **`sun168567/cc-desk-tunnel`**（TS，`1,784★` / 今日 `+32★`，Apache-2.0，最近推送 `2026-12-17`：集中运行服务器端 Claude Code 并无公网穿透直连本地机，https://github.com/sun168567/cc-desk-tunnel ）。
- 其他语种高星边界项目：`ardia-browser/ardia`（Rust 浏览器带 Agent CLI，`4,640★` / `+146★`，GPL-3.0，主干活跃至 `12-18`）、`Zaneris/passenger`（C# IDE 带 Agent 工具，`2,152★` / `+386★`）。其中老仓库或弱相关项目均按规列入下方 `观察池`。

---

## HN 讨论

- **OpenCode 原生 Rust 重写引发“内存经济学与 Rust 前端”大讨论**：[`Goodbye Electron: Native desktop and web on Rune`](https://news.ycombinator.com/item?id=50936753) 在 `2026-12-17` HN `front` 拿下 **`833` 分、`486` 条评论**（`best?h=24` 第 5 名 `731` 分 / `412` 评）。高赞讨论指出硬件内存涨价正倒逼开发者淘汰 Electron、加上 AI 辅助编程显著降低了手写 Rust GUI 的工程门槛；反方则提醒需审视编译时长、Tauri 共享 WebView 内存统计口径与跨平台稳定性。
- **Mojo v1.3.0 语言演化争论**：[`Mojo v1.3.0`](https://news.ycombinator.com/item?id=50940786) 收获 **`104` 分、`35` 条评论**。社区对 `enum`/`union` 与所有权“Interior Origin”的安全性表示认可，但也热议语言心智模型愈发复杂、“Python 超集”定位让位于 GPU 内核编程、以及与代理直接生成 CUDA/Triton 代码的定位重叠。
- **Show HN: Kitten Red（C99 字节对齐 SIMD 压缩库）**：[`Show HN: Kitten Red`](https://news.ycombinator.com/item?id=50944081)（`FedNazar/KittenRed`，BSD-2-Clause）。以极慢离线压缩（level 9 仅 `0.29 MB/s`）换取接近 `zlib -9` 体积（`31.45%` vs `31.92%`）与超越 LZ4 的解压速度（Silesia 语料 AVX2 单核达 `5.15 GB/s`），引发“静态资源/模型资产一次压缩无限分发”讨论。
- **HarnessKG 记忆图谱讨论**：[`HarnessKG: Evolving Hypergraph Memory for LLM Context Engineering`](https://news.ycombinator.com/item?id=50906326)（`best?h=24&p=2` **`54` 分、`3` 评**）。开发者肯定其用验证集实证提升闭环筛选记忆结构（医疗/化学/法律评测跨模型有效），并追问在高频变更代码库场景下的适用边界。
- **其他高关注 AI 社区信号**：`I don't want your Claude output` 在 HN `front` 获 `1,806` 分 / `802` 评（折射工程师对未校验 AI 输出刷屏的反感）；Google LiteRT Gemma 4 博客在 HN 刚进入视野（`#50944031`，4 分）。

---

## 论文与研究

- **`arXiv:2612.25352` — Frames: The Prompt Cache as a Third Category of Agent Context, Beside Memory and Skills**（`cs.AI`，`2026-12-15` 投递 / `12-17` 公告）：审计单个开发者生产 Harness 7–11 月间 **206,753 次调用与 14,022 个会话**，揭示惊人事实——尽管 `89.9%` 的 prompt token 命中缓存，仅占 `9.3%` 词元的缓存写入却占据 **`54%–68%` 的输入账单**，说明传统“命中率看板”会严重误报健康度。作者提议把 **Frames** 列为与 Memory、Skills 并列的第三类声明式版本化上下文，显式管理共享策略、生命周期与重放成本台账。｜https://arxiv.org/abs/2612.25352
- **`arXiv:2612.26372` — Online Context Distillation: Learning from a Single Forward Pass**（`cs.LG`，`2026-12-16` / HF Papers `12-17`）：通过融合 vLLM kernel 在单次前向推理同时完成文档上下文生成与 LoRA 适配器更新（仅比纯推理多 ~4% 计算，LoRA 仅占 `80 MiB` 显存对标 8K 文档 `1 GiB` KV cache）；Mistral-7B 约 50 次请求后即可脱掉长文档改走纯 LoRA，切换 3 次请求即回本并较静态 KV 节省 `26.6%–46.9%`（真实生产缓存命中下省 `75.5%–90%`）。｜https://huggingface.co/papers/2612.26372
- **`arXiv:2612.25636` — Apriel Agent Preview: Efficient Post-Training for Enterprise Agents**（ServiceNow-AI，`2026-12-15` / HF Papers `12-17`，16↑）：以约 12,500 GPU-小时预算通过 `AutoSynthData` 生成可控难度的可验证企业工作流与电子表格诊断任务，开源 MIT 权重，在多应用协同与客服场景显著提升并保留基座通用能力。｜https://arxiv.org/abs/2612.25636
- **`arXiv:2612.26255` — JevAgent: Bringing Decision Models into Agent Systems**（`2026-12-16` / HF Papers `12-17`，7↑）：将预训练 VLM 词表头替换为无偏置线性决策头，经通用决策 SFT、专家单步动作 SFT 与重要性采样回合级 RL，使 Agent 用单次前向完成“直觉式 System 1 选动作”——在 BALROG 6 款交互游戏中 4 款排名第一，在 AndroidControl（步准 `+0.25`）与 AndroidWorld（任务成功率 `+2.56`）超越 MobileRL。｜https://huggingface.co/papers/2612.26255
- **`arXiv:2612.25663` — NavRSI: Navigating Multi-Objective Recursive Self-Improvement of Agent Harnesses**（UCSB，`2026-12-16` / HF Papers `12-17`）：利用动态帕累托前沿引导多目标（效用、安全、Token 与工具调用成本）Agent RSI 搜索，并通过持续蒸馏成功/失败经验的 `NavSkill` 指导 Hook 定向修改。｜https://huggingface.co/papers/2612.25663
- **`arXiv:2612.26709` — AuraWorld: An Agent Harness for Self-Evolving Code to World**（NoizAI，`2026-12-17` / HF Papers `12-17`，34↑）：让代码 Agent 构建可执行代理世界、审核渲染视频并反过来迭代训练专属 LoRA 视频渲染器，闭合“编码-视觉审校-适配器进化”环路。｜https://arxiv.org/abs/2612.26709
- **`arXiv:2612.25282` — RoVeRSI: Rolling-Verified Recursive Self-Improvement from Noisy Feedback**（Microsoft，`2026-12-15` / HF Papers `12-17`，13↑）：针对带噪反馈流，用后续未参与生成/筛选的任务做滚动验证，决定 Harness 改动的合入、修订或回滚。｜https://arxiv.org/abs/2612.25282
- **`arXiv:2612.26861` — WebSearchActions: Harnessing Site Search Endpoints for Agentic and Federated Search**（AAIRE，`2026-12-16` / HF Papers `12-17`）：基于 `schema.org` `SearchAction` 梳理 `794 万` 站点搜索模板并验证 `130,484` 个核心可用站点，实测通用搜索引擎（Brave `site:`）会漏掉站内前 10 结果中的平均 **`64%`**，并发布 586 题评测基准及 MCP Server / REST API / Agent Skill（LLM 重排 nDCG@10 达 `0.669` vs BM25 `0.276`）。｜https://arxiv.org/html/2612.26861v1
- **`arXiv:2612.25444` — BoolGPT: Towards Pretraining and Scaling Pure Boolean Language Models**（`cs.AI`，`2026-12-15` / `12-17` 公告）：Transformer 主干全部替换为 4 输入布尔逻辑门（LUT-4），主干零浮点参数并以纯整数/位运算运行，在 FineWeb 预训练至 1.55 亿逻辑门规模时峰值训练显存骤降 **`72.5%`** 至 `4.18 GiB`。｜https://arxiv.org/abs/2612.25444
- **`arXiv:2612.25449` — Learning Latent Specifications from Structural Peers (IntentMiner)**（`cs.AI`，`2026-12-15` / `12-17` 公告）：用符号分析先聚合“结构同侪”代码片段，再让 LLM 归纳隐式规约与豁免条件，在 wolfSSH 历史检出中召回全部 `5/5` CVE 与 `72.8%` 上游修复缺陷（非结构化 LLM 基线仅 `4/5` 与 `47.2%`）。｜https://arxiv.org/abs/2612.25449
- **`arXiv:2612.25471` — Can LLMs Plan Without PDDL Post-Training?**（`cs.AI`，`2026-12-15` / `12-17` 公告）：完整审计 Olmo 3 预训练与后训练公开语料，确认 IPC 评测任务零泄露、且全语料仅 2 条含 PDDL 偏好提示，而 7B/32B 推理模型在 977 道规划题上仍从 `0.0%`/`0.6%` 跃升至 **`21.9%`/`49.4%`**。｜https://arxiv.org/abs/2612.25471
- **`arXiv:2612.25628` — FEAL: The First Exam for Agentic Laboratories**（`cs.AI`，`2026-12-15` / `12-17` 公告）：覆盖 9 个学科 90 组实测仪器实验（2,317 实例），最强模型 GPT-6 Astra 仅在 15/90 任务族通过全实例；`50.1%` 失败源自误读测量或样本过少断言，2,800 次审计中出现 `6.4%` 安全违规。｜https://arxiv.org/abs/2612.25628
- **`arXiv:2612.23239` — SoloSpec: Turning Any LLM into Its Own Diffusion Drafter**（NVIDIA Research，HF Papers `12-13` / `cs.LG` `12-16` / `12-17` CyberQ 在两台 DGX Spark 独立实测复核）：在目标模型注意力层加挂约 1 亿参数 LoRA 与 LiteTree 头，打开 LoRA 双向起草、关闭 LoRA 因果验证并复用同一 KV cache；独立实测指出公开 two-pass 版在代码任务可从 `11.8` 拉至 `90.7 tok/s`（写作约 `2×`），但社群热传 `3.65×` 实为未放出的 one-pass 指标，且公开代码目前限单请求与 Blackwell/DGX 内核微调。｜https://huggingface.co/papers/2612.23239
- **`arXiv:2612.21142` — Evaluating AI Agents on Open-Ended Computer Architecture Design (ArchEval-Bench)**（`2026-12-13`，`12-17` 登上 HF Papers）：横跨 10 个体系结构领域的 15 项设计基准（含 152 处漏洞检查防作弊），发现 6 款主流编码 Agent “会写代码不会做架构”——最高可在 2/3 运行击败已发表基线，但面对作者未见强化基线胜率跌破一半。｜https://arxiv.org/html/2612.21142
- **`arXiv:2612.10899` — Mathes: Multi-Agent Tool Harness Framework with Evolving Strategies**（HF Papers `2026-12-16`–`17`，代码 `adamcwan/mathes`）：用专用 3D 子代理将工具模块化为积木并用演化顾问沉淀修复经验，解决单图 Blender 3D 重建时的感知幻觉与无效微调死循环。｜https://huggingface.co/papers/2612.10899

---

## 旧文回热

- **Perplexity：Introducing the browser in the Agent API**（原发表时间：**2026-12-10**，距今 8 天；过去 24 小时在 Hacker News 重新发酵进入 `best?h=24` 榜单前 40，[#50905922](https://news.ycombinator.com/item?id=50905922) 当前 `91` 分、`57` 条评论）：为沙箱中运行的 Agent 配备 Chromium 与 23 个控制函数，采用 Code Mode 编写脚本并以结构化 Accessibility Tree 优先（按需截图），在 BU Bench V2.1（200 题）对比各家原生浏览器工具记录了 `8.6–24.0` 个百分点差异（单位任务成本略高于模型直呼工具）。HN 二次讨论聚焦于“文本树对比截图的交互优势、GitHub Trending 演示场景的效率争议，以及面对反爬 CAPTCHA 墙时浏览器代理的长期上限”。｜原文：https://www.perplexity.ai/hub/blog/introducing-the-browser-in-the-agent-api

---

## 日期未确认

- **`AgnesAI-Labs/agnes-harness` 主干释放提交（`4,757★`）**：仓库于 `2026-12-17T14:11:23Z` 合并标题为 `Agnes Harness Release | Workspace Knowledge Bases, Better Conversation Search, and an Interactive Windows Terminal (#924)` 的提交（https://github.com/AgnesAI-Labs/agnes-harness/commit/a42dd5204ce1638648a409def06bf4f66dabbb77 ），但 GitHub `releases` 页面完全为空（`[]`），缺少正式 Release Tag 与可核验的发行包时间线，暂列入 `日期未确认`（`publishedAt` 留空）。
- **`sdkyuanpanda/FWEM`（`arXiv:2612.27029` Fast Weight External Memory 关联仓库）**：`2026-12-17` 登上 HF Daily Papers 的论文宣称通过快速权重编程让 LLM 无需测试期反传即在恒定显存下召回 100 万+ token 上下文，但论文所指开源仓库 https://github.com/sdkyuanpanda/FWEM 截至采集时仅有 `Coming soon / TODO` 占位 `README.md`（最近提交为 `2026-12-08`，`releases: []`），代码与权重实际发布日期未确认，标注为 `日期未确认` 并并入下方 `观察池` 追踪。

---

## 观察池

- **BOXBOX: Recursive Harness Self-Improvement for Long-Running Performance Optimization（`arXiv:2611.09218`）**：微软研究院在长时软件性能优化基准 PerfRace（100 题）上让 Agent 在任务执行中途实时改写自身 Harness 并保留工作区，4 小时预算下取得 `1.702×` Speedup@4h（高于 Harness Scaling 的 `1.539×` 与冻结 Harness 的 `1.442×`）。虽于 `2026-12-17` 被提交登上 HF Daily Papers（28↑），但论文 `v3` 原发表时间为 `2026-11-14`，属**较旧背景**（`"观察池"`, `"较旧背景"`）。｜https://huggingface.co/papers/2611.09218
- **`jamwithai/production-agentic-rag-course`**：登上 Python Trending（`11,147★` / 今日 `+374★`，MIT），但代码仓最近推送停留在 `2026-06-05`，属老教程榜单回潮（`"观察池"`, `"较旧背景"`）。｜https://github.com/jamwithai/production-agentic-rag-course
- **`elder-plinius/T3MP3ST`**：登上 TypeScript Trending（`7,356★` / 今日 `+84★`，AGPL-3.0），自主多代理红队元框架，但最新代码推送为 `2026-09-08`（`"观察池"`, `"较旧背景"`）。｜https://github.com/elder-plinius/T3MP3ST
- **`yikart/AiToEarn`**：登上 TypeScript Trending（`29,801★` / 今日 `+215★`，MIT），最新推送 `2026-12-14`，整体偏项目宣发与营销应用叙事，暂入观察池。｜https://github.com/yikart/AiToEarn
- **Show HN: Turf（MCP 原生 OpenTofu 新引擎）**：在 Restate 与 RocksDB 上重构计划/执行引擎并引入资源 `deferral` 与 Agent `actions` 交互点，讨论中出现但属有免费限额的商业自托管软件（闭源商用优先），置入观察池。｜https://news.ycombinator.com/item?id=50942296
- **宇树科技 `UnifoLM-WBT-Dataset V3.0`**：`2026-12-17` 在 Hugging Face 公布超过 300 小时全身遥操作/交互数据集合集，价值高但主属具身机器人数据集而非软件与通用 Agent 工程，保留作跨界跟踪。｜https://huggingface.co/collections/unitreerobotics/unifolm-wbt-dataset-v30

---

## 来源链接

1. https://opencode.ai/changelog/v2.6.0
2. https://github.com/anomalyco/opencode/releases/tag/v2.6.3
3. https://github.com/earendil-works/pi/commit/2f5b9b232ba0e1fc7d0669979dd67c27c81acd02
4. https://huggingface.co/blog/harness-hub/introducing-oppi-a-pi-plugin-optimized-for-the-har
5. https://github.com/huggingface/oppi
6. https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.4
7. https://github.com/lukstei/dsh-plugins/releases/tag/v0.3.0-rc.2.2
8. https://github.com/openai/codex/releases/tag/rust-v0.179.0
9. https://github.com/QwenLM/qwen-code/releases/tag/v0.30.6
10. https://github.com/google-gemini/gemini-cli/releases/tag/v0.76.0-nightly.20261218.gd2cc59adf
11. https://github.com/OpenHands/OpenHands/releases/tag/v1.55.0
12. https://github.com/harbor-framework/harbor/releases/tag/v0.29.0
13. https://developers.googleblog.com/evaluating-sandbox-agents-with-harbor-on-gemini-platform/
14. https://github.com/aaif-goose/goose/releases/tag/v1.64.0
15. https://github.com/can1357/oh-my-pi/releases/tag/v19.8.1
16. https://github.com/openclaw/openclaw/releases/tag/v2026.12.14
17. https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261217T064500Z-v1.0.6
18. https://github.com/pydantic/pydantic-ai/commit/d4f7fcfd35a3fedc9d68b24e07f790359f564747
19. https://github.com/langchain-ai/deepagents/releases/tag/langchain-quickjs%3D%3D0.4.3
20. https://github.com/zed-industries/zed/commit/729ff577c89b4a54253cd8cde5fa253e7a0c6c88
21. https://github.com/SakanaAI/SakanaCode/commit/a11bcdf87d91d5454ab460d6e5e61127fdc0dabd
22. https://github.com/truefoundry/trueforge/releases/tag/%40truefoundry/trueforge%400.190.0
23. https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/
24. https://developers.googleblog.com/beyond-the-chat-window-calling-gemini-enterprise-agents-with-a2a/
25. https://huggingface.co/blog/nvidia/nemotron-decide-handoff
26. https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2
27. https://huggingface.co/blog/adaptionlabs/cloudflare-adaption-self-improving-intelligence
28. https://vllm.ai/blog/2026-12-16-vllm-gr-onetrans-production-serving
29. https://vllm.ai/blog/2026-12-15-when-the-trace-blamed-all-reduce
30. https://huggingface.co/blog/allenai/molmo3-vllm
31. https://github.com/ggml-org/llama.cpp/commit/7de71dc21235e82cec08abff967df6b1eec3c755
32. https://mojolang.org/releases/v1.3.0/
33. https://simonwillison.net/2026/Dec/17/
34. https://github.com/google-gemini/gemini-skills
35. https://github.com/Leonxlnx/cinetic
36. https://github.com/gjazali/prison/releases/tag/v1.0.0
37. https://github.com/sun168567/cc-desk-tunnel
38. https://github.com/morluto/rea/releases/tag/rea-agents-7.2.0
39. https://github.com/t8y2/dbx
40. https://news.ycombinator.com/item?id=50936753
41. https://news.ycombinator.com/item?id=50940786
42. https://news.ycombinator.com/item?id=50944081
43. https://news.ycombinator.com/item?id=50906326
44. https://arxiv.org/abs/2612.25352
45. https://huggingface.co/papers/2612.26372
46. https://arxiv.org/abs/2612.25636
47. https://huggingface.co/papers/2612.26255
48. https://huggingface.co/papers/2612.25663
49. https://arxiv.org/abs/2612.26709
50. https://arxiv.org/abs/2612.25282
51. https://arxiv.org/html/2612.26861v1
52. https://arxiv.org/abs/2612.25444
53. https://arxiv.org/abs/2612.25449
54. https://arxiv.org/abs/2612.25471
55. https://arxiv.org/abs/2612.25628
56. https://huggingface.co/papers/2612.23239
57. https://arxiv.org/html/2612.21142
58. https://huggingface.co/papers/2612.10899
59. https://www.perplexity.ai/hub/blog/introducing-the-browser-in-the-agent-api
60. https://github.com/AgnesAI-Labs/agnes-harness/commit/a42dd5204ce1638648a409def06bf4f66dabbb77
61. https://github.com/sdkyuanpanda/FWEM
62. https://huggingface.co/papers/2611.09218
63. https://github.com/jamwithai/production-agentic-rag-course
64. https://github.com/elder-plinius/T3MP3ST
65. https://github.com/yikart/AiToEarn
66. https://news.ycombinator.com/item?id=50942296
67. https://huggingface.co/collections/unitreerobotics/unifolm-wbt-dataset-v30

---

## 采集状态

- **采集基准时间**：Asia/Shanghai `2026-12-18 11:05:00+08:00`（`2026-12-18T03:05:00Z`），重点核查 `2026-12-17T03:00:00Z` 之后的新增版本、提交、博文、HN 讨论及论文。
- **基线去重策略**：已对照 `2026-12-17` 基线去重；对当日无新增的 Tier 1/2 必查渠道（`cline/cline`、`Aider-AI/aider`、`continuedev/continue`、`RooCodeInc/Roo-Code`）仅在雷达中如实标记“无新增”或“已归档”，未重复搬运昨日基线旧条目。
- **渠道覆盖**：已完成 Coding Agent / Harness Tier 1（3 项）+ Tier 2（4 项）+ 15 个外围活跃仓库 `gh api` 全量核查，GitHub Trending（overall/python/typescript/rust）、HN（front/best/show/讨论帖）、arXiv（`cs.AI`/`cs.LG`/`cs.CL`/`cs.SE`）、HF Daily Papers（`2026-12-17`）、HF Blog、Google Developers Blog、vLLM Blog、Simon Willison 及 Mojo 官网。
- **失败/受限来源**：`news.ycombinator.com/newest`、`hn.algolia.com`、`roocode.com` 与 `huggingface.co/papers/date/2026-12-18`（未生成或受沙箱/工具限制），均已通过替代入口完成二次补扫（`secondPass: true`）。
- **候选与入选统计**：共筛查 `82` 个候选条目，去重与时效分类后正式收录 `67` 条唯一信源（包含 `1` 条旧文回热、`2` 条日期未确认、`7` 条观察池），并完成 Google LiteRT 横幅配图字段与 URL 全量引用校验。

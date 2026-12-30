---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-30T00:00:00+08:00"
updatedAt: "2026-12-30T11:06:26+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "anomalyco/opencode v2.7.0"
featuredUrl: "https://github.com/anomalyco/opencode/releases/tag/v2.7.0"
featuredSummary: "删除独立 webfetch 统一并入 Code Mode fetch()，默认开启 opencode_api 权限与 subagent_join/compaction_jobs。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-29 16:51 +08:00"
featuredTags: ["OpenCode","Coding Agent","Code Mode","Release"]
featuredImage: "https://opengraph.githubassets.com/ab27d02a7363513ac536eccffc05479380416f1046d1a6f3e6618b09dfc67c1e/anomalyco/opencode/releases/tag/v2.7.0"
featuredImageAlt: "anomalyco/opencode v2.7.0 GitHub Release 社交预览图"
featuredImageCaption: "图片来源：GitHub Release（anomalyco/opencode v2.7.0，2026-12-29）"
tags:
  - "观察池"
  - "较旧背景"
  - "A2A"
  - "Agent"
  - "AGENTS.md"
  - "AI"
  - "Ant Group"
  - "Ascend"
  - "Benchmark"
  - "Checkpointing"
  - "Cline"
  - "Code Mode"
  - "Coding Agent"
  - "Commit"
  - "Compiler"
  - "Composio"
  - "Context"
  - "Cua"
  - "CVE"
  - "DeerFlow"
  - "DSH"
  - "Durable Execution"
  - "Embedded"
  - "Empirical"
  - "Engine"
  - "Engineering"
  - "Evaluation"
  - "eve"
  - "Fact Check"
  - "Git"
  - "GPU"
  - "Guardrails"
  - "Harness"
  - "Hatchet"
  - "HN"
  - "Inference"
  - "Kimi Code"
  - "Langfuse"
  - "LangGraph"
  - "LiteLLM"
  - "LLM"
  - "LoRA"
  - "Magnitude"
  - "MCP"
  - "Memory"
  - "MoE"
  - "Multi-Agent"
  - "Observability"
  - "On-Device"
  - "Open Source"
  - "OpenCode"
  - "Paper"
  - "Performance"
  - "Pi"
  - "Plugins"
  - "Policy"
  - "Prerelease"
  - "Privacy"
  - "Pydantic AI"
  - "Quantization"
  - "Qwen Code"
  - "Reasoning"
  - "Release"
  - "Reliability"
  - "Sandbox"
  - "Security"
  - "Self-Evolution"
  - "Show HN"
  - "SKILL.md"
  - "Skills"
  - "Streaming"
  - "Supply Chain"
  - "TTS"
  - "Unsloth"
  - "Vercel"
  - "vLLM"
  - "VM"
  - "Voice"
  - "Workflow"
  - "YC"
---

## 今日概览

主窗口：`2026-12-29 11:00` – `2026-12-30 11:00 +08:00`（兼顾近 48h 未重复验证项）。开源 Agent 与 Coding Harness 迎来密集迭代与重大安全警讯：**`OpenCode v2.7.0` 正式发版并随后合入 `#77297` 撤除桌面端 SHA-256 信任门禁与 14 项能力位掩码**；**`DeepSeek Harness` 连发 `dsh-v0.4.0-rc.2` 与 `dsh-v0.4.1-alpha.1`**；**`Pi`（`earendil-works/pi`）合入 4 条新提交**；**字节已归档的 `UI-TARS-desktop` 曝 CVSS 10.0 漏洞 `CVE-2026-81735` 遭在野利用且 npm 从未发修复版**；**`Vercel Eve 1.31.0`、`OpenSandbox 1.3.2-rc.4`、`DeerFlow #9930/#9400`、`Hatchet py/2.3.2`、`Qwen Code v0.34.1-preview.0`、`Kimi Code canary` 与 `Unsloth #28302`** 同步推进。学术侧 `LLaDA3.0-Live`、`C2A-Kernel-Bench`、`TriggerDSL`、`PolicyClosureBench` 等高信号论文扎堆登场；HN 热议 **`Marlin-4B` 经仓库实测日志核验存在精度与样本量混用问题**。

## Coding Agent / Harness 雷达

| 分级 / 工具 | 仓库 | 主窗口状态 | 最新动态与时间（+08:00） | 核心技术变化 | 链接 |
| --- | --- | --- | --- | --- | --- |
| **Tier 1** Cline | `cline/cline` | 无新增 | `v4.1.30`（`12-17`） | `pushed=12-24`，近 48h 0 新提交 | https://github.com/cline/cline/releases/tag/v4.1.30 |
| **Tier 1** Pi | `earendil-works/pi` | **有新增** | `main` 至 `12-30 09:00`（仍 `v1.12.0`） | 4 新提交：`6549fef`/`ed3cf65` 拉长 `pi-roam` 退避至 5 分钟并尊重 409 `Retry-After`；`c5896f3` Copilot 切 `grok-4.7` | https://github.com/earendil-works/pi/commit/6549fef836a13f6e9e8a073761c809616e5dd19a |
| **Tier 1** DSH | `deepseek-ai/deepseek-harness` | **有新增** | `dsh-v0.4.1-alpha.1`（`12-29 21:06`） / `rc.2`（`19:27`） | `rc.2` 新文件权限 `0600→0644`；`alpha.1` 升级 Auto Review、模式收拢至 Agent、修 Linux AppImage 沙箱与 Python SDK Landlock | https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.1 |
| **Tier 2** OpenCode | `anomalyco/opencode` | **有新增** | **`v2.7.0`**（`12-29 16:51`）+ `dev` 至 `12-30 10:56` | `webfetch` 并入 Code Mode `fetch()`、默认开 `opencode_api` / `subagent_join` / `compaction_jobs`；`#77297` 简化插件权限；`#77282` MCP 去无效 reload | https://github.com/anomalyco/opencode/releases/tag/v2.7.0 |
| **Tier 2** Aider | `Aider-AI/aider` | 无新增 | `v0.86.0`（`2025-08`） | 0 新提交 | https://github.com/Aider-AI/aider |
| **Tier 2** Continue | `continuedev/continue` | 无新增 | `v2.1.0-vscode`（`2026-06`） | `main` 0 新提交 | https://github.com/continuedev/continue |
| **Tier 2** Roo Code | `RooCodeInc/Roo-Code` | 无新增（已归档） | `v3.54.0`（`2026-05`） | `archived=True` | https://github.com/RooCodeInc/Roo-Code |

<figure class="source-image">
  <a href="https://github.com/anomalyco/opencode/releases/tag/v2.7.0"><img src="https://opengraph.githubassets.com/ab27d02a7363513ac536eccffc05479380416f1046d1a6f3e6618b09dfc67c1e/anomalyco/opencode/releases/tag/v2.7.0" alt="anomalyco/opencode v2.7.0 GitHub Release 社交预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/anomalyco/opencode/releases/tag/v2.7.0">图片来源：GitHub Release（anomalyco/opencode v2.7.0，2026-12-29）</a></figcaption>
</figure>

## 已核验精选（24–48h）

1. **`OpenCode v2.7.0` + [`#77297`](https://github.com/anomalyco/opencode/pull/77297) / [`#77282`](https://github.com/anomalyco/opencode/pull/77282)**（`12-29 16:51` – `12-30 10:56 +08:00`）：删除独立 `webfetch`（净减 1,714 行）统一并入 Code Mode；`#77297`（`+1074/-2694`）撤除桌面端 SHA-256 插件信任门禁与 14 项能力位掩码，本地热重载（`1.37–1.75 ms`），远程统一受默认关闭的 `Allow remote plugins` 控制；`#77282` 以 `isDeepStrictEqual` 跳过无效 MCP tool reload。
2. **`DeepSeek Harness dsh-v0.4.1-alpha.1` & [`rc.2`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.2)**（`12-29 19:27` / `21:06 +08:00`）：升级 Auto Review、收拢 5 种会话模式至 Agent Mode、修复 Linux AppImage `workspace-write` 沙箱与 Python SDK Landlock，并同步 Cordis `ctx.use()`/`fiber.signal` 与 `pi-ai 1.12.0`。
3. **CVE-2026-81735（CVSS 10.0）在野利用：`UI-TARS-desktop` MCP 弃维与包管理滞后**（[`Pluto Security`](https://pluto.security/blog/cvss-10-in-bytedance/) `12-28` / 媒体 `12-29`）：HTTP 模式默认无认证绑定全网卡，虽 GitHub 7 月合入修复但从未发布至 npm，且仓库已于 11-09 归档（`archived=True`），另有 `GHSA-h392-jwjc-v348` 未修。
4. **`Vercel Eve eve@1.31.0`**（[`eve@1.31.0`](https://github.com/vercel/eve/releases/tag/eve%401.31.0)，`12-30 09:50 +08:00`）：统一迁移 `agent()`/`agent({ models })`/`agentRouter()` 至 `defineResumableTool()`，保留 pre-1.28 活跃会话并上线 `@eve/self-improvement@0.10.0` Top-10 分诊。
5. **`OpenSandbox release-1.3.2-rc.4`**（[`rc.4`](https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.4)，`12-29 19:04 +08:00`）：新增可选 Credential Vault `AES-256-GCM` 信封加密（三路 AAD 隔离、K8s Secret 热轮换），修复 Docker 符号链接逃逸与 `VAULT_IMPORT` 失败回滚（详见 AaaS 专题页）。
6. **`DeerFlow` 4 连修**：[`#9930`](https://github.com/bytedance/deer-flow/pull/9930)（`12-30 10:55 +08:00`）修复深嵌套 JSON `RecursionError` 在 `fail_closed=False` 下绕过 `TypeSafeGuardrailProvider` 门禁与无锁 `OrderedDict` 竞态 `KeyError`；[`#9400`](https://github.com/bytedance/deer-flow/pull/9400) 将 durable 产物更新切为 `by_handle_v1` 增量下发。
7. **`Hatchet`（YC W24）[`py/2.3.2`](https://github.com/hatchet-dev/hatchet/releases/tag/py/2.3.2) & [`#5922`](https://github.com/hatchet-dev/hatchet/pull/5922) / [`#5917`](https://github.com/hatchet-dev/hatchet/pull/5917)**（`12-30 01:52` – `08:59 +08:00`）：解决丢失引擎 ack 后裸 `except Exception` 触发后续 durable 操作导致的重放死锁，以及 dispatcher 5 分钟误删等待中任务计数器（详见 YC / AaaS 专题页）。
8. **`Qwen Code v0.34.1-preview.0` & [`#23159`](https://github.com/QwenLM/qwen-code/pull/23159)**（`12-29 15:47` – `12-30 09:51 +08:00`）：`#23159` 默认关闭接入受控 LOCAL Git provider（Linux `local-process` + 独立 cgroup + 只读 rootfs）；`#23162` 允许带后台 Shell 的 Session 关闭并续跑。
9. **`Kimi Code 2.12.0-canary`**（[`canary`](https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.12.0-canary.20261230020442-cae91a2)，`12-30 10:21 +08:00`）：prompt prediction 转 GA，修 `/reload` 误杀 `&`/`nohup` 服务与重复媒体落盘。
10. **`Pydantic AI #20574` & `#20860`**（[`#20574`](https://github.com/pydantic/pydantic-ai/pull/20574)，`12-30 03:44` / `09:00 +08:00`）：durable 重校验异常脱敏敏感输入为 `'[not shown]'`；修 `.broadcast()` 前置步骤每分支重复执行。
11. **`LangGraph checkpointpostgres==3.3.1`**（[`3.3.1`](https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1)，`12-29 13:17 +08:00`）：`prune`/`aprune` 支持清理 `DeltaChannel` 线程。
12. **推理引擎：`vLLM #78500` & `SGLang #61054`**（[`vLLM#78500`](https://github.com/vllm-project/vllm/pull/78500)，`12-29 21:09` – `12-30 10:49 +08:00`）：DeepStack 8K prefill 省 ~180 MiB 峰值显存；SGLang 移除 6 处投机解码写死的 `max_running_requests=48` 上限。
13. **YC 开源团队更新**：**Unsloth** [`#28302`](https://github.com/unslothai/unsloth/pull/28302) 修复 MoE LoRA 负向排除正则因含 `"experts"` 子串误训全专家（Qwen3-MoE 从 `110,592` 降至 `28,672` 参数）；**Cua** [`#11334`](https://github.com/trycua/cua/pull/11334) 改 `MSG_NOSIGNAL` 防 `SIGPIPE` 杀 Lume VM；**Magnitude** [`@0.3.59`](https://github.com/magnitudedev/magnitude/releases/tag/%40magnitudedev/cli%400.3.59) 上线 `Muse-Glimmer-1.5-30B-Magnitude` EQ2/EQ3/EQ4；**LiteLLM** [`v1.116.0`](https://github.com/BerriAI/litellm/releases/tag/v1.116.0) 保留流式 refusal chunk；**Langfuse** [`v4.107.0`](https://github.com/langfuse/langfuse/releases/tag/v4.107.0) 换自研 span 中间件；**Composio** [`@0.6.10`](https://github.com/ComposioHQ/composio/releases/tag/%40composio/cli%400.6.10) 强制安装校验和。
14. **工程实证与博客**：[`Developers Digest: AI Agent Channels, Explained`](https://www.developersdigest.tech/blog/ai-agent-channels-explained)（`12-29`）对比 Door/Mailbox/Shelf 与小模型消息实验；[`GitHub Pulse 2026`](https://www.developersdigest.tech/github-pulse) 审计 388 个 Trending 仓称 **68.6%** 含 Agent 文件（`AGENTS.md 53.1% > SKILL.md 45.1% > CLAUDE.md 34.3%`）、**48.5%** 含 AI `Co-Authored-By`；[`Simon Willison`](https://simonwillison.net/2026/Dec/29/advent-calendar-retrospective/)（`12-29`）复盘用 GPT-6.3 Astra / Opus 5.6 + ffmpeg 剪辑 25 期视频。

## GitHub Trending 亮点（页面实时星标与日增）

- `BitterSecurity/Decepticon`（Python）：`30,575★`（`+2,508 today`）— 红队自主渗透 Agent（仅观察趋势）
- `0x0funky/agent-sprite-forge`（Python）：`13,311★`（`+2,086 today`）— Agent 2D 游戏生成 Skills
- `thisnick/agent-wechat`（Rust）：`5,266★`（`+1,877 today`）— 开源微信桌面/CLI/Agent 客户端
- `Panniantong/Agent-Reach`（Python）：`130,435★`（`+1,676 today`）— 多平台搜索 CLI
- `pingdotgg/t3code`（TS）：`117,270★`（`+1,526 today`）— 远程操控 Claude Code/Codex
- `Thysrael/Horizon`（Python）：`23,929★`（`+1,197 today`）— 个人 AI 新闻雷达
- `mattpocock/skills`（Shell）：`361,000★`（`+1,134 today`）— `.agents` 工程 Skills 集
- `opendatalab/MinerU`（Python）：`89,092★`（`+1,025 today`）— PDF/Office 转 Markdown/JSON
- `OpenBMB/VoxCPM`（Python）：`46,208★`（`+864 today`）— 无分词器 TTS VoxCPM2
- `lusor-ai/lusor`（TS）：`3,097★`（`+662 today`）— 云端真机移动 Agent 基础设施

## HN 讨论与核验纠偏（含 Show HN）

- **`Marlin-4B`（[`simeronAI/marlin`](https://github.com/simeronAI/marlin)，HN `449 pts / 115 评论`）**：**关键核验纠偏**——标题称“2.6 GB 击败 Mistral 24B @ 115 tok/s”，查仓库 `eval_results/bench_4b_m4max_consumer.json` 证实速度确为 `114.9 tok/s`（Q4_K_M 2.74 GB），但 `66.0%` 均分实为 **7.9 GB BF16** 成绩；量化版仅公布 3 科各 `n=30` 题日志（GPQA Diamond `43.3%` vs BF16 全集 `54.0%`）。
- **Show HN: [`Kanti TTS`](https://github.com/kantiai/kanti-tts)**（`215 pts / 77 评论`）：254 KB 纯 C99 CPU 神经 TTS（ESP32-C3 单句 9.96s）。
- **Show HN: [`gpucc`](https://github.com/kklemon/gpucc)**（`114 pts / 64 评论`）：实验性全 GPU 运行 C 编译器。
- **Show HN: [`Trapman`](https://github.com/colombo-77/Trapman)**（`72 pts / 6 评论`）：针对 AI 攻击 Agent 的无限蜜罐迷宫。
- **Show HN: [`AmaFloat`](https://github.com/AmaLS367/AmaFloat)**（`22 pts / 10 评论`）：4GB 笔记本 GPU 无量化跑 Qwen4-35B-A3B（Rust BF16 无损压缩，早期项目）。
- **旧文回热（>7 天）**：本期 HN `best`/`show` 未见 >7 天 AI/Agent 强相关开源旧文回热。

## 论文与研究（HF Daily Papers & arXiv `2026-12-29`）

- **[`LLaDA3.0-Live`（arXiv:2612.44721）](https://huggingface.co/inclusionAI/LLaDA3.0-Live)**（蚂蚁 InclusionAI，HF 榜首 `63↑`）：7.9B 中英全双工语音对话与异步委派模型（Block Diffusion 自投机 `2.63 tok/forward`，Talker 首帧 ~10 ms）。
- **[`C2A-Kernel-Bench`（arXiv:2612.44332）](https://huggingface.co/papers/2612.44332)**（HF `15↑`）：115 个真实 CUDA/Triton→昇腾 910B3 迁移持续演化基准（Top 4 通过率 91–97%，但前 4 在首通后靠持续剖析再提速 `2.41×–4.05×`，成本跨度 `65×`）。
- **[`TriggerDSL`（arXiv:2612.45175）](https://arxiv.org/html/2612.45175v1)**（Microsoft）：声明式长周期事件续跑契约与事务 outbox（9/9 强杀共 96 次 kill 全恢复，`54k–86k events/s`，未开源）。
- **[`PolicyClosureBench`（arXiv:2612.44307）](https://arxiv.org/html/2612.44307v1)**：128 轮跨系统工作流测量发现义务聚焦组 `4/32`（`12.5%`）各层全报 SUCCESS 但全局策略静默漏报。
- **[`SEAMS`（arXiv:2612.44407）](https://arxiv.org/html/2612.44407v1)** & **[`TETHER`（arXiv:2612.44278）](https://arxiv.org/html/2612.44278v1)** & **[`HAREES`（arXiv:2612.45020）](https://arxiv.org/html/2612.45020v1)**：分别聚焦自适应作用域 Harness 演化、可逆原文指针防有损摘要失真、以及端侧推理停机优化（提速 `2.8×`）。

## 日期未确认
- 无新增日期无法确认的核心主条目。

## 观察池
- `Alishahryar1/free-claude-code`（`82,790★`）/ `tashfeenahmed/freellmapi`（`70,510★`）：免费额度聚合声称未核验且涉 ToS 风险。
- `BitterSecurity/Decepticon` / `0x4m4/hexstrike-ai` / `Trapman` / `AmaFloat`：红队工具或极早期个人原型，仅作生态观察。

## 来源链接
- [OpenCode v2.7.0](https://github.com/anomalyco/opencode/releases/tag/v2.7.0)
- [OpenCode PR #77297](https://github.com/anomalyco/opencode/pull/77297)
- [OpenCode PR #77282](https://github.com/anomalyco/opencode/pull/77282)
- [Pi commit 6549fef](https://github.com/earendil-works/pi/commit/6549fef836a13f6e9e8a073761c809616e5dd19a)
- [Cline v4.1.30](https://github.com/cline/cline/releases/tag/v4.1.30)
- [DSH dsh-v0.4.1-alpha.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.1)
- [DSH dsh-v0.4.0-rc.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.2)
- [Pluto Security: CVE-2026-81735](https://pluto.security/blog/cvss-10-in-bytedance/)
- [Vercel Eve eve@1.31.0](https://github.com/vercel/eve/releases/tag/eve%401.31.0)
- [OpenSandbox release-1.3.2-rc.4](https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.4)
- [DeerFlow PR #9930](https://github.com/bytedance/deer-flow/pull/9930)
- [DeerFlow PR #9400](https://github.com/bytedance/deer-flow/pull/9400)
- [Hatchet py/2.3.2](https://github.com/hatchet-dev/hatchet/releases/tag/py/2.3.2)
- [Hatchet PR #5922](https://github.com/hatchet-dev/hatchet/pull/5922)
- [Hatchet PR #5917](https://github.com/hatchet-dev/hatchet/pull/5917)
- [Qwen Code PR #23159](https://github.com/QwenLM/qwen-code/pull/23159)
- [Kimi Code 2.12.0-canary](https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.12.0-canary.20261230020442-cae91a2)
- [Pydantic AI PR #20574](https://github.com/pydantic/pydantic-ai/pull/20574)
- [LangGraph checkpointpostgres==3.3.1](https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1)
- [vLLM PR #78500](https://github.com/vllm-project/vllm/pull/78500)
- [Unsloth PR #28302](https://github.com/unslothai/unsloth/pull/28302)
- [Cua PR #11334](https://github.com/trycua/cua/pull/11334)
- [Magnitude @0.3.59](https://github.com/magnitudedev/magnitude/releases/tag/%40magnitudedev/cli%400.3.59)
- [LiteLLM v1.116.0](https://github.com/BerriAI/litellm/releases/tag/v1.116.0)
- [Langfuse v4.107.0](https://github.com/langfuse/langfuse/releases/tag/v4.107.0)
- [Composio @0.6.10](https://github.com/ComposioHQ/composio/releases/tag/%40composio/cli%400.6.10)
- [Developers Digest: AI Agent Channels, Explained](https://www.developersdigest.tech/blog/ai-agent-channels-explained)
- [Developers Digest: GitHub Pulse 2026](https://www.developersdigest.tech/github-pulse)
- [Simon Willison: Advent calendar retrospective](https://simonwillison.net/2026/Dec/29/advent-calendar-retrospective/)
- [simeronAI/marlin](https://github.com/simeronAI/marlin)
- [kantiai/kanti-tts](https://github.com/kantiai/kanti-tts)
- [kklemon/gpucc](https://github.com/kklemon/gpucc)
- [colombo-77/Trapman](https://github.com/colombo-77/Trapman)
- [AmaLS367/AmaFloat](https://github.com/AmaLS367/AmaFloat)
- [LLaDA3.0-Live (HF)](https://huggingface.co/inclusionAI/LLaDA3.0-Live)
- [C2A-Kernel-Bench (HF)](https://huggingface.co/papers/2612.44332)
- [TriggerDSL (arXiv:2612.45175)](https://arxiv.org/html/2612.45175v1)
- [PolicyClosureBench (arXiv:2612.44307)](https://arxiv.org/html/2612.44307v1)
- [SEAMS (arXiv:2612.44407)](https://arxiv.org/html/2612.44407v1)
- [TETHER (arXiv:2612.44278)](https://arxiv.org/html/2612.44278v1)
- [HAREES (arXiv:2612.45020)](https://arxiv.org/html/2612.45020v1)

## 采集状态

- **已检查来源**：Tier 1/2 全部 7 款必查 Coding Agent/Harness 仓、38+ 高信号 AI/Agent/MCP/Sandbox/推理仓、6 个 Show HN 仓、`github.com/trending`（overall/python/typescript）、HN（best/show）、HF Daily Papers `2026-12-29`、arXiv `cs.AI`/`cs.CL`/`cs.LG`/`cs.SE`、Developers Digest、Simon Willison 与 Pluto Security。
- **失败来源及原因**：`huggingface.co/papers/date/2026-12-30` 未上线/受拒；HN 根页与 arXiv abs 页 browse 受阻（改走 `/show` 与 HTML v1 搜索）；`hn.algolia.com` API 与 `opengraph.githubassets.com` 受 Shell 外网限制。
- **候选与保留**：初筛候选 **84** 条，去重保留 **41** 条来源。
- **二次补搜**：已执行（`secondPass: true`），完成 `Marlin-4B` 仓库实测 JSON 核验纠偏、`UI-TARS-desktop` 归档状态验证及全部核心 PR 正文核实。

---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-28T00:00:00+08:00"
updatedAt: "2026-12-28T11:06:46+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "Hermes Agent v1.1.2"
featuredUrl: "https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.2"
featuredSummary: "打包 1,128 次提交与 343 个 PR，新增桌面端文件版本历史、待审记忆差异弹窗、受保护写入审批卡片 diff、Windows SSH 保存与实验性重复任务卡片。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-28 10:40 +08:00"
featuredTags: ["Agent","Open Source","Hermes Agent","Release"]
featuredImage: "https://opengraph.githubassets.com/3f7657ac2eb9ee5df8d74b27da20d1ac9b552f5580419a124e7b31176e247c59/NousResearch/hermes-agent/releases/tag/v1.1.2"
featuredImageAlt: "NousResearch/hermes-agent v1.1.2 GitHub Release 预览图"
featuredImageCaption: "图片来源：GitHub Release（NousResearch/hermes-agent v1.1.2，2026-12-28）"
tags:
  - "观察池"
  - "较旧背景"
  - "日期未确认"
  - "Agent"
  - "AI"
  - "Benchmark"
  - "Browser Agent"
  - "CI"
  - "Coding Agent"
  - "DeepAgents"
  - "DeepSeek Harness"
  - "Engineering"
  - "Essay"
  - "Evaluation"
  - "Hacker News"
  - "Harness"
  - "Hermes Agent"
  - "Kimi Code"
  - "LangChain"
  - "Launch YC"
  - "LLM"
  - "MCP"
  - "Mistral"
  - "Open Source"
  - "Open Weights"
  - "OpenCode"
  - "Paper"
  - "Performance"
  - "Pi"
  - "Programming Language"
  - "Prompt Caching"
  - "Qwen Code"
  - "Recovery"
  - "Release"
  - "Robotics"
  - "Sandbox"
  - "Security"
  - "Skills"
  - "T3 Code"
  - "Testing"
  - "Tool Use"
  - "TUI"
  - "Vercel"
  - "Vercel AI SDK"
  - "Voice"
  - "Web"
  - "X"
---

## 今日概览

统计窗口：主窗口 `2026-12-27 11:00` – `2026-12-28 11:00 +08:00`（近 48 小时核验窗口 `2026-12-26 11:00` – `2026-12-28 11:00 +08:00`）。过去 24 小时开源 Agent 与 Harness 生态的焦点从“抢发大版本”转向**可靠性、安全与本地化执行**：`NousResearch/hermes-agent v1.1.2` 打包 1,128 次提交落地审批差异与记忆审查；`pi`、`vercel/ai`、`deepagents`、`Qwen Code`、`RealtimeHarness` 与 `OpenSandbox` 在同一窗口密集修复取消写入截断、steering 越权 fail-open、冷启动 SDK 膨胀、Broker 重启回填与无状态 HMAC 令牌问题。

## Coding Agent / Harness 雷达

*(无报告级新增：`cline/cline` 停于 `v4.1.30`、`Aider-AI/aider` 停于 `v0.86.0`、`continuedev/continue` 主干停于 `2026-07`、`RooCodeInc/Roo-Code` 已归档。)*

| 工具/伴生仓 | 时效 | 变化 | 核心技术细节 | 原文链接 |
| --- | --- | --- | --- | --- |
| Hermes Agent (`NousResearch/hermes-agent`) | 近 24h | `v1.1.2` | 打包 1,128 次提交：桌面端文件版本历史、待审记忆差异弹窗、受保护写入审批卡片 diff、Windows SSH 保存与重复任务试点。 | https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.2 |
| Pi (`earendil-works/pi`，原 `badlogic/pi-mono`) | 近 24h | 提交 `7b169fb9` 等 | `NodeExecutionEnv.writeFile` 停止向 Node `writeFile` 直传 `AbortSignal`，消除取消写入时先 truncate 留下的空/截断文件；另有 Windows socket 取消修复。 | https://github.com/earendil-works/pi/commit/7b169fb99184f0e89157807742ed3c215f0daa44 |
| Pi Web (`agegr/pi-web`) | 近 24h | `v0.26.1` | 紧随 `v0.26.0`（移动远程访问 beta），修复只读 Docker/NAS 安装目录拒启问题（`#2381`）并增加 Markdown 目录预览。 | https://github.com/agegr/pi-web/releases/tag/v0.26.1 |
| dsh-TUI (`ccch1mneyyy/dsh-TUI`) | 近 24h | `v0.22.1` | 对齐 DSH 0.4.0：工作区级全文会话搜索、辅助/回顾模型路由、有序多目录工作区与 `/team` 默认持久化。 | https://github.com/ccch1mneyyy/dsh-TUI/releases/tag/v0.22.1 |
| DeepSeek Harness (`deepseek-ai/deepseek-harness`) | 近 48h（24h 0 提交） | `dsh-v0.4.0-rc.1` | 首个 0.4.0 RC：全文会话搜索、辅助模型分层、多目录工作区、相对移动 CUA 与跨仓 MCP 导入。 | https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1 |
| OpenSandbox (`opensandbox-group/OpenSandbox`) | 近 24h | `release-1.3.2-rc.3` | Fast Sandbox 端到端 `secureAccess`、`f2.` 过期签名端点、无状态 HMAC-SHA256 派生令牌与 `ROX` `virtio-blk` 并行恢复。 | https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.3 |
| DeepAgents (`langchain-ai/deepagents`) | 近 24h | `0.7.58` / PR `#8979` | 升级 `wcmatch>=13.0` 修复 `CVE-2026-141598`（[Release](https://github.com/langchain-ai/deepagents/releases/tag/deepagents%3D%3D0.7.58)），并延迟加载 OpenAI/Bedrock/Fireworks 缓存中间件消除约 5.5s 冷启动（PR `#8979`）。 | https://github.com/langchain-ai/deepagents/pull/8979 |
| Vercel AI SDK (`vercel/ai`) | 近 24h | PR `#26848` | 修复纯 steering 轮次丢弃前置 prompt 上下文致内置工具门禁 fail-open（`undefined`）并跳过 `prepareCall` 的缺陷，默认收紧为 `[]`。 | https://github.com/vercel/ai/pull/26848 |
| Vercel Eve (`vercel/eve`) | 近 24h | `eve@1.29.0` | 在调度根轮次 `turn.settled` 补入 `scheduleOccurrenceId`，修复 AI Gateway 重复前缀与非拉丁字符搜索。 | https://github.com/vercel/eve/releases/tag/eve%401.29.0 |
| OpenCode (`anomalyco/opencode`) | 近 24h | PR `#76688` | 移除特性开关，默认启用 Code Mode `fetch("opencode:///api/...")`（紧随 12-26 Rust 预览版 `preview.10`）。 | https://github.com/anomalyco/opencode/pull/76688 |
| Kimi Code (`MoonshotAI/kimi-code`) | 近 24h | `cli 2.11.1` | 推送提示词优化补丁（`#7334`），同步桌面端 `1.8.1` 并简化 `agent-core-v2` 循环映射。 | https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai%2Fkimi-code%402.11.1 |
| Qwen Code (`QwenLM/qwen-code`) | 近 48h / 近 24h | `v0.32.0` / PR `#22801` | 稳定版 `v0.32.0`（[Release](https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0)）原地执行 Skills；24h 合入 PR `#22801` 真实 MySQL 故障门禁，覆盖 Runtime Broker 空内存重启回填。 | https://github.com/QwenLM/qwen-code/pull/22801 |
| HarnessRouter（Launch YC S23） | 近 24h | `v0.46.17` / `v0.46.16` / `RealtimeHarness v0.4.23` | [`v0.46.17`](https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.46.17) 修记忆时区与续租竞态，[`v0.46.16`](https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.46.16) 强化断线续流与无网转换；[`RealtimeHarness v0.4.23`](https://github.com/HarnessRouter/RealtimeHarness/releases/tag/v0.4.23) 对超时/502/504 写工具引入“不确定是否执行”语义。 | https://github.com/HarnessRouter/RealtimeHarness/releases/tag/v0.4.23 |

<figure class="source-image">
  <a href="https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.2"><img src="https://opengraph.githubassets.com/3f7657ac2eb9ee5df8d74b27da20d1ac9b552f5580419a124e7b31176e247c59/NousResearch/hermes-agent/releases/tag/v1.1.2" alt="NousResearch/hermes-agent v1.1.2 GitHub Release 预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.2">图片来源：GitHub Release（NousResearch/hermes-agent v1.1.2，2026-12-28）</a></figcaption>
</figure>

## 已核验精选（24–48h 核心技术动态）

1. **Hermes Agent `v1.1.2`（2026-12-28 10:40 +08:00）**：面向桌面/CLI Agent 的大型累积版，将记忆写入、受保护文件修改与重复定时调度全面转向可视化审校卡片（详见上表链接）。
2. **Blood Browser `v0.1.10`（2026-12-28 01:25 +08:00）与 Blood `v0.0.25`（2026-12-27 14:47 +08:00）**：免 Chromium 的 26 MB MIT 无头浏览器，支持 CDP/WebDriver/MCP；`v0.1.10` 拦截混合内容与加强 CSP。*注：作者内存对比基准未独立复现，且 [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) 明确警示加密/TLS 未审计，仅宜隔离测试。* 链接：https://github.com/context-dot-dev/blood-browser/releases/tag/v0.1.10
3. **OpenSandbox `release-1.3.2-rc.3`（2026-12-27 12:22 +08:00）**：消除 K8s CR/Pod 明文令牌注解，为多租户快启沙箱提供过期签名入站路由。
4. **Harness 可靠性四重奏（`pi@7b169fb9`、`vercel/ai#26848`、`deepagents#8979`、`qwen-code#22801`）**：分别覆盖取消写入原子性、steering fail-closed 权限门禁、SDK 延迟导入冷启动优化（-5.5s）及 Broker 重启对账。
5. **Pi Roam 本地三件套（[X · @badlogicgames](https://x.com/badlogicgames/status/2137266977248878616)，按 ID 推算 `2026-12-28 03:18 +08:00`；仓库核验）**：Mario Zechner 开源免 GPU 本地语音 `badlogic/pi-roam-voice`（Parakeet STT + Supertonic TTS，支持 barge-in）及 `pi-roam-computer-use` / `pi-roam-browser`（仓库：https://github.com/badlogic/pi-roam-voice）。
6. **`blood-web` 实测与迁移（[X · @thdxr](https://x.com/thdxr/status/2137189531661344925)，按 ID 推算 `2026-12-27 22:11 +08:00`；仓库核验）**：Dax Raad 用手机语音将 blood 官网迁至 `anomalyco/blood-web`（实验性 0 B JS 静态层 + ~25 KB WASM 岛屿）。
7. **Armin Ronacher 长文《Endings and Beginnings》（2026-12-27）**：反思 Agent 时代开源规范演变与验证瓶颈，呼吁资深维护者积极参与而非退出。https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/
8. **Secure.com 工具链安全综述（2026-12-27）**：汇总 12 月四起 Agent 供应链事件（`skills.sh` 虚假技能、`zotero-mcp-server`、`postmark-mcp` 后门与 Gemini CLI fork-PR 测试密钥泄露；系较早事件汇总）。https://www.secure.com/blog/cybersecurity/securing-your-ai-coding-agents-toolchain

## GitHub Trending（页面实时展示星标）

- **综合榜**：`Panniantong/Agent-Reach`（126,768★，+1,913 today）、`Thysrael/Horizon`（21,079★，+1,579 today）、`opendatalab/MinerU`（87,208★，+963 today）、`0x0funky/agent-sprite-forge`（9,041★，+770 today）、`sergebulaev/linkedin-skills`（8,089★，+675 today）、`agegr/pi-web`（9,532★，+200 today）。
- **Python / TypeScript**：`kalil0321/reverse-api-engineer`（13,763★，+1,396 today）、`nextlevelbuilder/ui-ux-pro-max-skill`（173,737★，+1,274 today）、`future-agi/future-agi`（6,996★，+674 today）、`thesysdev/openui`（27,267★，+791 today）、`cheaper-inference/OmniRoute`（96,955★，+321 today）、`ccch1mneyyy/dsh-TUI`（9,818★，+38 today）。

## Hacker News 讨论

- **Josh Strange — 《Pulling Up the Ladder, Locking Down the Future》**（2026-12-27，1,069 points / 489 评论）：讨论前沿厂商安全限制与开源权重模型的重要性。https://joshstrange.com/2026/12/27/pulling-up-the-ladder-locking-down-the-future/
- 其他前排讨论：`Tell HN: Everyone is building something and no one is using anything`（1,830+ pts / 1,317 评论）、`JSON Huang` GPU JSON 解析（466 pts）、`Nvidia EUV capacity 6–9%`（355 pts）、`Dedicated Cryptanalysis Safeguards for Gemini`（167 pts，详见行业专题页）。

## 论文与研究（arXiv 最新 12-25 批）

*(周末无 12-26–28 新批次，以下为最新 `Fri, 25 Dec 2026` 批高价值 Harness 论文，明确标注为较旧背景。)*

- **`RSIBench: Can AI Agents Improve Their Own Harnesses?`**（`2026-12-25 02:59 +08:00`）：固定权重下迭代改进 Pi Harness；Opus 5 留出集 `+8.33 pp`，GPT-5.5 仅 `+0.55 pp` 且 Science 留出集倒退。https://arxiv.org/abs/2612.41450
- **`RSI-Galaxy`**（KlingAI Research，`2026-12-24 UTC`）：在 1,000+ MCP / 10,000+ 任务上联合演化 5 模块并 SFT 内化至 `Qwen3.6-27B`。https://arxiv.org/html/2612.41368v1
- **`What You Don't See Is What You Run`**（`2026-12-25 00:31 +08:00`）：发现约 40% 的 12,646 次 GitHub Agentic Workflows 运行执行了未提交的临时程序，建议容器外记录流量。https://arxiv.org/abs/2612.41217

## 旧文回热

- **Epoch AI：《Frontier AI performance arrives in laptop-sized open models ~11 months later》**（原文 **`2026-12-22`**，近 2 日登 HN `1,171 points / 465 评论`）：`<40B` 开源模型平均落后前沿 11.2 个月（编码/STEM 5–7 个月，离线事实约 28 个月）。https://epoch.ai/data-insights/laptop-open-models-eci-gap
- **GB10 单机推理 DeepSeek-V4.1-Flash-1214**（原文 `2026-12-18/19`，HN `51079145` 回热）：因网页浏览受阻，仅作线索提示未列为正源。

## 日期未确认

- **`OpenMOSS-Team/ETA-RL-27B`**（Apache-2.0，27B 多模态具身 RLVR 智能体，经 Clean MCP 驱动 `pi`/`codex`/`dsh` 等 harness）：HF 精确创建时间戳未在接口核验（伴生仓 `OpenETA-RL` 于 12-27 14:23 +08:00 合入安全提交），指标为自报。https://huggingface.co/OpenMOSS-Team/ETA-RL-27B

## 观察池

- **X 二手观点**：[X · @antirez](https://x.com/antirez/status/2137111277562478987)（按 ID 推算 `2026-12-27 17:00 +08:00`，仅二手摘录）个人评价 Mistral 5 Nano preview 为测过最强 `<100B` 模型。
- **较早背景发版**：[T3 Code `v0.1.18`](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18)（`2026-12-26 08:39 +08:00`，原生 GitHub Copilot 与按需 MCP，24h 持续有 nightly 修复）。

## 来源链接

- https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.2
- https://github.com/context-dot-dev/blood-browser/releases/tag/v0.1.10
- https://github.com/anomalyco/blood/releases/tag/v0.0.25
- https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.3
- https://github.com/agegr/pi-web/releases/tag/v0.26.1
- https://github.com/ccch1mneyyy/dsh-TUI/releases/tag/v0.22.1
- https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1
- https://github.com/earendil-works/pi/commit/7b169fb99184f0e89157807742ed3c215f0daa44
- https://github.com/vercel/ai/pull/26848
- https://github.com/HarnessRouter/RealtimeHarness/releases/tag/v0.4.23
- https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.46.17
- https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.46.16
- https://github.com/langchain-ai/deepagents/releases/tag/deepagents%3D%3D0.7.58
- https://github.com/langchain-ai/deepagents/pull/8979
- https://github.com/vercel/eve/releases/tag/eve%401.29.0
- https://github.com/anomalyco/opencode/pull/76688
- https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai%2Fkimi-code%402.11.1
- https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0
- https://github.com/QwenLM/qwen-code/pull/22801
- https://github.com/pingdotgg/t3code/releases/tag/v0.1.18
- https://huggingface.co/OpenMOSS-Team/ETA-RL-27B
- https://github.com/badlogic/pi-roam-voice
- https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/
- https://joshstrange.com/2026/12/27/pulling-up-the-ladder-locking-down-the-future/
- https://www.secure.com/blog/cybersecurity/securing-your-ai-coding-agents-toolchain
- https://arxiv.org/abs/2612.41450
- https://arxiv.org/html/2612.41368v1
- https://arxiv.org/abs/2612.41217
- https://epoch.ai/data-insights/laptop-open-models-eci-gap
- https://x.com/badlogicgames/status/2137266977248878616
- https://x.com/thdxr/status/2137189531661344925
- https://x.com/antirez/status/2137111277562478987

## 采集状态

- **已检查来源**：Tier 1 必查（Cline、Pi、`dsh`）、Tier 2 必查（OpenCode、Aider、Continue、Roo Code）、20+ 活跃开源 Agent/Sandbox/Runtime 仓库、GitHub Trending（综合/Python/TypeScript）、HN `/front`、arXiv 12-25 最新批、HF Papers/Models、工程博客及 X/YC 关联线索。
- **失败来源及原因**：HN 根页被拦截（改用 `/front`）；部分外站（`runtimenotes.com`、`kerrick.blog`、HF API）无法直连；`trending/typescript` 在第 16 项后截断；X 原帖未直连 oEmbed（关键仓库均经 `gh api` 一手核验）；Shell 无法直连 `opengraph.githubassets.com`（图片 URL 提取自 `github.com` HTML）。
- **候选与保留**：初筛候选 **52** 条，去重后保留 **32** 条来源。
- **二次补搜**：未触发（主搜索已获充分一手来源）。

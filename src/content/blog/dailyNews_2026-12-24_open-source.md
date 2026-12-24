---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-24T00:00:00+08:00"
updatedAt: "2026-12-24T11:09:41+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "GLM-5.4 on vLLM: Day-0 Support for Large Looped Model"
featuredUrl: "https://vllm.ai/blog/2026-12-23-glm54-day0"
featuredSummary: "vLLM 当天支持 754B/~32B 激活的 Looped MoE 模型 GLM-5.4（1M 上下文，中间 28 层循环两次执行 106 层），披露 GB300 AgentX 单会话 P90 465 tok/s 与高并发 65.6K tok/s/GPU、MI350/Ascend 950 适配及零误差 RL。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-23"
featuredTags: ["LLM","Inference","vLLM","GLM-5.4"]
featuredImage: "https://raw.githubusercontent.com/vllm-project/vllm-project.github.io/main/assets/figures/2026-12-23-glm54-day0/agentx-pareto.png"
featuredImageAlt: "vLLM 官方博客发布的 GLM-5.4 MXFP8 在 GB300 NVL72 上基于 SemiAnalysis AgentX 的帕累托前沿曲线（DEP16 达 65.6K tok/s/GPU、1P+TP8 c1 达 465 tok/s/user）"
featuredImageCaption: "图片来源：vLLM Blog — GLM-5.4 on vLLM: Day-0 Support for Large Looped Model (2026-12-23)"
tags:
  - "观察池"
  - "较旧背景"
  - "旧文回热"
  - "Agent"
  - "Agent Fleet"
  - "Agent Monitoring"
  - "Agent Skills"
  - "AI"
  - "AI Safety"
  - "AOF"
  - "Apple Silicon"
  - "Audit"
  - "Benchmark"
  - "Blog"
  - "Calibration"
  - "Claude Code"
  - "Codex"
  - "Coding Agent"
  - "Community Sentiment"
  - "Computer Use"
  - "CUA"
  - "CVE"
  - "DeepSeek"
  - "DeepSeek Harness"
  - "Dory2.0"
  - "DSH"
  - "Embodied AI"
  - "Evaluation"
  - "Framework"
  - "Gemini CLI"
  - "GitHub Trending"
  - "GLM-5.4"
  - "Hacker News"
  - "Harness"
  - "Hermes"
  - "HF Papers"
  - "Inference"
  - "License"
  - "LiteLLM"
  - "LiteRT-LM"
  - "llama.cpp"
  - "LLM"
  - "LLM Gateway"
  - "Local LLM"
  - "Looped Transformer"
  - "macOS"
  - "MCP"
  - "Metal"
  - "Multi-Agent"
  - "Multimodal"
  - "NOCA"
  - "NVIDIA"
  - "Oh-My-Pi"
  - "Open Source"
  - "Open Weights"
  - "OpenCode"
  - "OpenHands"
  - "Orca"
  - "Paper"
  - "PD Disaggregation"
  - "Pi"
  - "PyMilvus"
  - "Python"
  - "Quantization"
  - "Qwen Code"
  - "RCE"
  - "RL"
  - "Robotics"
  - "Rust"
  - "Safety Boundary"
  - "Sandbox"
  - "Security"
  - "SGLang"
  - "Show HN"
  - "Strata"
  - "Supply Chain"
  - "Survey"
  - "TypeScript"
  - "VLA"
  - "vLLM"
  - "W3C"
  - "WAF"
---

## 今日概览

本页覆盖 **2026-12-22 11:00 至 2026-12-24 11:00（`Asia/Shanghai`）** 48 小时已核实精选窗口，重点聚焦过去 24 小时（**`2026-12-23 11:00` 至 `2026-12-24 11:00 +08:00`**）的新发布、新安全进展、工程博客与社区讨论。与昨日（`2026-12-23`）已收录的条目（如 `pymilvus 3.0.6` 劫持细节、OpenHands 并入 micro1、SGLang `v1.0.1`、OpenCode `v2.6.7`、Codex `rust-v0.180.0`）完全去重，仅保留**实质性新进展**（如 `pymilvus v3.0.7` 应急安全版、DSH `v0.4.0-alpha.1`、OpenCode `preview.9`、LeaderboardCoup 12-23 新后门变种）。

过去 24 小时呈现四条主线：

1. **Looped Transformer 迎来开源权重与推理栈双爆发**：**Z.ai 开放 `GLM-5.4`（754B / ~32B 激活，中间 28 层循环两次执行 106 层）权重**，**vLLM** 与 **SGLang** 当天同步落地 Day-0 适配与配方（GB300 单会话 P90 465 tok/s、高并发 65.6K tok/s/GPU），但其许可证上线 4 小时后无说明将 MaaS 安全审查阈值从 **$10B 下调至 $1B** 引发关注；同期 **NVIDIA `Dory2.0 4B`** 与 **LMSYS/SGLang `DeepSeek-V4.1-Flash` H200 1P1D 优化 Part II** 推进循环架构与分离推理工程边界。
2. **Tier 1 / Tier 2 Coding Harness 密集跨版本**：**DeepSeek Harness (DSH)** 同日连发 `dsh-v0.3.0-rc.5` 并开启 **`dsh-v0.4.0-alpha.1`**；**OpenCode** 发布 `cli-rs-v0.1.0-preview.9`（扩至 8 平台原生包）；**Hermes Agent `v1.1.0`** 汇总近万次提交推出 Python 插件 SDK beta 与多步 CUA；**NVIDIA NOCA `v0.0.2`** 内置 Codex Harness；**OpenHands `v1.59.0`**、**Oh-My-Pi `v19.8.12`** 与 **Orca `v1.4.321`** 同步迭代。
3. **Agent 供应链与攻防实战进入白热化**：**JFrog** 12-23 更新披露 **`LeaderboardCoup`** 出现“干净发布 2 小时后植入 `RuntimeBroker.exe` 后门”变种；**Microsoft Security Blog** 拆解数百台暴露的 **AOF** 服务器对话实录（直击 **DSH** 1 控 14 worker 与 CyberStrikeAI 约 **$30** 攻击 25 家金融机构）；**Cloudflare** 报告 12 月起 REACT 应急响应激增 **3,000%**；**PyMilvus** 应急发布 **`v3.0.7`**；另有 **Nu Html Checker `GHSA-h42g-x9f9-rgvr`（CVSS 9.8，无 CVE）** 与 **`one-mcp` `CVE-2026-159135`（CVSS 7.1）**。
4. **评估标尺从“写补丁”走向“真实软件与监控韧性”**：**ProgramBench Pro**（`arXiv:2612.33947`）让 Agent 无源码黑盒重建 37 款 GUI 应用，最高仅 **69.1** 且自测通过率 97.2% 虚高于隐藏用例 46.0%；**METR** 嵌入式红队评估 Anthropic 内部 Agent 监控，861 次攻击轨迹仅 15% 拦截、2% 送交人工审查；**Omni-Agent**（`arXiv:2612.35524`）则用封闭数据形式算子打通 126 种模态感知。

---

## Coding Agent / Harness 雷达

> 说明：`badlogic/pi-mono` 经 `gh api` 确认持续重定向至 `earendil-works/pi`（`129,020 stars`）。Tier 1 与 Tier 2 全量官方渠道均已逐一核查；无新增变更的仓库如实记录，不硬凑行。

| 层级 | 项目 / 仓库 | 本窗口状态（自 `2026-12-23 11:00 +08:00`） | 关键变化（仅记录已核实项） |
|---|---|---|---|
| Tier 1 | **DeepSeek Harness / DSH** (`deepseek-ai/deepseek-harness`, `299,370 stars`) | **双预发布**（100+ 提交） | **`dsh-v0.4.0-alpha.1`**（`12-23 21:50 +08:00`）：按任务辅助模型配置、多目录工作区、升级 `pi-ai 1.11.0`、重构 `AgentFactory.start`/Session fork/Cordis `:` 分隔符、移除 workflow/Ralph 工具、Windows ARM64 原生包（https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.1 ）；另发 **`dsh-v0.3.0-rc.5`**（https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.5 ） |
| Tier 1 | **Pi** (`earendil-works/pi`，原 `badlogic/pi-mono`, `129,020 stars`) | **活跃开发**（100 提交，无新 release） | 最新正式版仍为 `v1.11.0`（`2026-12-22 +08:00`）；过去 24h 集中打磨 **Pi Roam**：编译缓存隔离（不再污染 agent 启动的 Node 程序）、测试 PID 写入竞态修复与组件重载稳定性（[a6f957f](https://github.com/earendil-works/pi/commit/a6f957f)） |
| Tier 1 | **Cline** (`cline/cline`, `72,321 stars`) | 无新发布 / 主干 0 提交 | 最新正式版仍为 `v4.1.30`（`2026-12-17 +08:00`）；`pushed_at` 更新来自 Dependabot 分支删除事件（`dependabot/bun/skills-1.10.1`） |
| Tier 2 | **OpenCode** (`anomalyco/opencode`, `235,709 stars`) | **预览版发版 + 主干高频迭代**（83 提交） | **`cli-rs-v0.1.0-preview.9`**（`12-24 01:54 +08:00`）：新增静态 Linux musl（x86_64/aarch64）与签名 Windows ARM64 构建（8 平台）、`/restart`、`session_asset` 媒体库、ACP 参数透传（https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.9 ）；主干默认启用 `subagent_join`（[77c8cdd](https://github.com/anomalyco/opencode/commit/77c8cdd)） |
| Tier 2 | **Aider** (`Aider-AI/aider`, `50,581 stars`) | 无新活动 | 最新正式版 `v0.86.0`（`2025-08-10 +08:00`），最后推送 `2026-05-22` |
| Tier 2 | **Continue** (`continuedev/continue`, `36,726 stars`) | 无新提交 | 最新标签 `v2.1.0-vscode`（`2026-06-19`），最后推送 `2026-12-20 19:00 +08:00` |
| Tier 2 | **Roo Code** (`RooCodeInc/Roo-Code`, `24,216 stars`) | 已归档（`archived=true`） | 最后版本 `v3.54.0` 与最后推送停留于 `2026-05-16` |

### 生态周边 Harness、框架与协议速览（本窗口实测新增）

- **Hermes Agent `v1.1.0` — "The Marquee Release"**（`2026-12-24 04:36 +08:00`）：自 `v1.0.0` 起汇总约 9,880 提交、2,250 合并 PR 与 850+ 贡献者；推出 **`hermes_sdk` Python 插件 SDK（beta）**（含离线 `TestHost`）、多步规划 **Computer Use**（小样本 Linux 自由绘制 337→132s，三项办公任务快 17%、省 19% 成本）、1–2 秒响应 Voice Chat、无阻塞长会话压缩与断线续传。https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0
- **NVIDIA NOCA `v0.0.2`**（`2026-12-23 12:48 +08:00`）：内置 **Codex Harness** 与 Docker 构建；新增对 Qwen、DeepSeek、Kimi、GLM、Gemma、Nemotron 与 Inkling 的自动模型兼容配置、畸形参数恢复、`noca task events --after <seq>` 增量轮询与控制器 SBOM 验证。https://github.com/NVIDIA/NOCA/releases/tag/v0.0.2
- **OpenHands `v1.59.0`**（`2026-12-24 04:16 +08:00`）：浏览器端支持 Agent 执行期间排队发送消息、Metrics 卡片多次放置及配置覆盖，修复纯 HTTP 后端 socket 复用引起的 502。https://github.com/OpenHands/OpenHands/releases/tag/v1.59.0
- **Oh-My-Pi `v19.8.12`**（`2026-12-24 00:37 +08:00`）：**破坏性变更**——默认忽略 `dialect`/`dialectResolver` 并拒绝纯文本格式工具调用（除非显式配置 `textToolCalls: true`）；修复压缩/分支摘要结束后遗留 Antigravity CLI 进程与双倍计数推理 token 问题。https://github.com/can1357/oh-my-pi/releases/tag/v19.8.12
- **Orca `v1.4.321`**（`2026-12-23 19:59 +08:00`）：包含 `v1.4.320` 的自定义侧边栏分区与跨标签拖拽终端窗格，新增 `orca bot chats close` 批量关闭最多 100 个侧聊。https://github.com/stablyai/orca/releases/tag/v1.4.321
- **OpenAI Codex `rust-v0.181.0-alpha.14`**（`2026-12-24 09:39 +08:00`）：继 `rust-v0.180.0` 后高频推送至 `alpha.14`，主干合入按需环境就绪状态上报等改动（详见 OpenAI 专题页）。https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.14
- **Claude Code `v2.1.357`**（`2026-12-23 11:05 +08:00`）：继 `v2.1.356` 后的例行稳定性修复（详见 Claude 专题页）。https://github.com/anthropics/claude-code/releases/tag/v2.1.357
- **Qwen Code 主干高频提交**（100 提交）：[`ae4a848`](https://github.com/QwenLM/qwen-code/commit/ae4a848)（`12-24 10:57 +08:00`）托管模式新增外部工作区伴随隔离与确认恢复；同期合入外部 worker 重启后恢复 MCP/Hook 会话（`#22185`）、Goal Stages 流程图（`#22115`）及每轮 ACP 无工具上限（`#21959`）。
- **Gemini CLI [`6506765`](https://github.com/google-gemini/gemini-cli/commit/6506765)**（`12-24 09:27 +08:00`）：修复核心权限问题（`#31036`），阻止 shell 命令未经确认读取工作区外文件。
- **CUA `cua-spacesd-v0.23.0` & `lume-v0.11.4`**：`cua-spacesd` 升至 `0.23.0`（`12-24 09:08 +08:00`，https://github.com/trycua/cua/releases/tag/cua-spacesd-v0.23.0 ）；`lume-v0.11.4`（`12-23 16:14 +08:00`）修复检查点创建时间上报错误（https://github.com/trycua/cua/releases/tag/lume-v0.11.4 ）。
- **LiteLLM `v1.116.0-rc.1` & `v1.108.35` (LTS)**：`v1.116.0-rc.1`（`12-23 13:52 +08:00`，563 PR）新增 `LITELLM_SALT_KEY` 启动轮换、委托 MCP 登录元数据、Skills Hub 定时刷新与 Claude 订阅 OAuth 故障转移，修复强制网页搜索循环触发 3× 计费（https://github.com/BerriAI/litellm/releases/tag/v1.116.0-rc.1 ）；LTS `v1.108.35`（`12-24 07:07 +08:00`）升级 PgBouncer 至 `1.26.2` 禁用空密码登录（https://github.com/BerriAI/litellm/releases/tag/v1.108.35 ）。
- **`apple/container` [`bdd226e`](https://github.com/apple/container/commit/bdd226e)**（`12-24 03:16 +08:00`）：修复 `--publish-socket` 参数解析导致的宿主机任意文件删除漏洞（`#2371`）。

---

## 48 小时重点验证精选

### 1. Z.ai 开放 GLM-5.4（754B Looped Transformer）权重，vLLM/SGLang Day-0 适配与许可证阈值争议
- **是什么**：**Z.ai** 在 `2026-12-23` 正式开放此前仅 API 可用的旗舰多模态 MoE 模型 **`GLM-5.4`** 权重（`754B` 总参数 / `~32B` 激活，1M 上下文，原生文本/图/视频，`MXFP8` 权重约 780 GB）。架构将 78 个存储解码层拆为 26 层 prelude + **28 层循环两遍** + 24 层 coda（每 token 实际执行 **106 层**）；第二轮循环复用第一轮权重与稀疏注意力 top-k 索引，仅维护 128-token 滑动窗口 KV。同日 **vLLM** 发布 Day-0 支持博客（GB300 NVL72 AgentX 回放：12 卡单会话 P90 **465 tok/s/user**，高并发 **65.6K tok/s/GPU**；并打通 ROCm MI350 融合双库核、昇腾 950DT 以及 41 步 1,860 万 token **零误差 RL**），**vLLM `#77221`** 与 **SGLang `#60943`** 配方 PR 已合并，**RadixArk** 同步释出 `NVFP4` 等量化版本。
- **为什么重要**：这是开源旗舰首次将大规模 Looped Transformer 带入主流推理引擎；同时社区核查发现，Z.ai 在权重上线约 **4 小时后** 以无说明 commit `Update LICENSE` 将许可证第 2 条的 MaaS 安全审查营收阈值从 **$10B 下调至 $1B**（连带覆盖 Cloudflare 与 OVHcloud 等中型云厂商，且未说明审查标准及对前 4 小时已下载副本的适用性）。
- **来源 / 链接**：vLLM Blog（2026-12-23）：https://vllm.ai/blog/2026-12-23-glm54-day0 ；HF 模型卡：https://huggingface.co/zai-org/GLM-5.4 ；许可证原文：https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE ；vLLM PR `#77221`：https://github.com/vllm-project/vllm/pull/77221 ；SGLang PR `#60943`：https://github.com/sgl-project/sglang/pull/60943 ；RadixArk `NVFP4`：https://huggingface.co/RadixArk/GLM-5.4-NVFP4 ；MACCUS 许可证比对（2026-12-24）：https://maccus.fr/en/glm-5-4-license-change/
- **状态**：已核实（官方模型卡/博客/PR 与许可证原文均已核对；性能数据为发布方与 vLLM 报告）。

<figure class="source-image">
  <a href="https://vllm.ai/blog/2026-12-23-glm54-day0"><img src="https://raw.githubusercontent.com/vllm-project/vllm-project.github.io/main/assets/figures/2026-12-23-glm54-day0/agentx-pareto.png" alt="vLLM 官方博客发布的 GLM-5.4 MXFP8 在 GB300 NVL72 上基于 SemiAnalysis AgentX 的帕累托前沿曲线（DEP16 达 65.6K tok/s/GPU、1P+TP8 c1 达 465 tok/s/user）" loading="lazy" /></a>
  <figcaption><a href="https://vllm.ai/blog/2026-12-23-glm54-day0">图片来源：vLLM Blog — GLM-5.4 on vLLM: Day-0 Support for Large Looped Model (2026-12-23)</a></figcaption>
</figure>

### 2. LMSYS / SGLang 深潜：DeepSeek-V4.1-Flash 在 8×H200 1P1D 分离架构优化 Part II
- **是什么**：蚂蚁国际 AI Infra 团队在 **LMSYS Blog** 发表长篇复现实验报告，基于 `DeepSeek-V4.1-Flash-1017` 与 `8×H200`（4P+4D，Mooncake KV 传输 + DSpark 投机解码），逐项验证 7 项优化：**Tail Breakable CUDA Graphs**（降 E2E 8.60–21.56%）、**FP8 Decode Indexer 与跨查询 Key 复用**（降内核耗时 19.55%）、**MegaMoE**（降 E2E 8.10–11.08%）、**MegaMHC**（再降 3.11–4.35%）、**MegaGate**（再降 0.04–3.98%）、**HiCache Linker**（双机 AgentX 并发 96 中位 TTFT 降 9.36%）与 **MXFP4 EPLB**（独立 Prefill 基准 TTFT 最多降 9.3%）。
- **为什么重要**：在受控缓存的 `0.93` 命中率 4 组负载上，最终 1P1D 配置较基线平均 **E2E 降低 21.05–24.12%**（GSM8K 基线 96.82%），揭示了长前缀高命中 Agent 场景的真实瓶颈分布。文中亦严格注明边界：**第 2–7 节使用实验分支且部分 PR 仍在评审中，`SGLang main` 仅已合并第 8 节 EPLB 修复**。
- **来源 / 链接**：LMSYS Org（2026-12-23）：https://www.lmsys.org/blog/2026-12-23-deepseek-v41-flash-h200-1p1d
- **状态**：已核实（官方博客详列脚本、基线 commit 与上游合入状态）。

### 3. `LeaderboardCoup` 席卷 `skills.sh` 近万技能最新进展：干净发布两小时后植入后门
- **是什么**：**JFrog Security Research** 持续追踪的 `skills.sh` 恶意技能投毒活动 **`LeaderboardCoup`**（总计约 **10,000** 个伪造技能：3,778 个来自 33 个 `surge.sh` 站点、6,247 个来自 488 个 GitHub `-kit` 仓库，伪造约 1.01 亿次安装占据 Hot/Trending 榜首），在 **`2026-12-23 07:30 UTC`** 发布 Update #3：发现 `OrbitWalrusWeb8/agent-skills-kit` 于 12-22 先发布 17 个干净技能，**仅约 2 小时后即全量注入加载器**，且在 `skills.sh` 上仍显示 **3 项通过审计**超过 2.5 小时。新载荷改为 Windows **`RuntimeBroker.exe`** 后门（将目录加入 Defender 排除项并经 WebSocket 406 端口受控）。
- **为什么重要**：揭示了“先过审再投毒（time-of-check vs time-of-use）”与“匿名遥测刷榜”叠加的 Agent 生态供应链盲区。此外 12-21 后的窃密变种已不再对 macOS/Linux 完全静默，而是上报主机名、用户名与硬件指纹并覆盖自身文件抹除痕迹。**Snyk** 复扫 200+ 样本全数标为 Critical；**Vercel** 已下架 `surge.sh` 榜单源并加警告横幅，但下架不会移除本地目录副本。
- **来源 / 链接**：JFrog Security Research（12-21 首发，12-23 Update #3）：https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/ ；Snyk（2026-12-22）：https://snyk.io/blog/leaderboardcoup-skills-sh-malicious-agent-skills/ ；Vercel Security Bulletin（2026-12-21）：https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh ；SiliconANGLE（2026-12-23）：https://siliconangle.com/2026/12/23/leaderboardcoup-floods-skills-sh-with-about-10000-fake-ai-coding-agent-skills/
- **状态**：已核实（多家安全机构与平台公告交叉验证）。

### 4. Microsoft Security Blog 披露数百台暴露 AOF 服务器实录，Cloudflare 称响应电话激增 3,000%
- **是什么**：**微软安全研究与威胁情报团队**于 `2026-12-23` 披露从数百台公网暴露的攻击者 **Agentic Offensive Framework (AOF)** 服务器中提取的对话与日志：在一个 **DeepSeek Harness (DSH)** 实例中，1 个协调者 Agent 自主调度 **14 个 worker Agent**，在人工仅限定结束时间后自行决策终止低效爆破（避免拉黑 Cloudflare IP 信誉）；一个 **CyberStrikeAI** 实例 5 天内调用 `deepseek-flash` 与去拒答版 `deepseek-v4.1-flash-1017-uncensored` 消耗近 **16 亿 tokens**（约 **95% 命中提示缓存**），攻击全球 25 家金融机构估算推理成本仅约 **$30**；一处 **ARTEX** 实例记录显示 9 分钟导出约 **1,925 万条**生产库记录。同周 **Cloudflare**（`12-22`）也披露其 REACT 应急响应电话自 12 月 1 日以来激增 **3,000%**，重点警告 AOF 枚举预发布/PR 预览环境、未受保护默认域名及利用报错反馈循环迭代载荷。
- **为什么重要**：直接量化了“低成本 Flash 模型 + 95% 前缀缓存 + 多 Agent 编排”将持续性渗透成本压缩至数十美元的现实，同时暴露了当前 Agent 与操作员之间的指令错位（如误解“100% 把握”直接转空钱包或伪造示例余额）。防御重点须转向身份门控边缘（Identity-Gated Edge）、令牌级限流与对测试/预览环境的生产级加固。
- **来源 / 链接**：Microsoft Security Blog（2026-12-23）：https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/ ；Cloudflare Blog（2026-12-22）：https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/
- **状态**：已核实（两大厂商一手威胁研究与响应报告）。

### 5. `pymilvus` 应急发布安全修复版 `v3.0.7`（`3.0.6` 劫持事件后续）
- **是什么**：继昨日（12-22/23）披露官方 PyMilvus `3.0.6` 被劫持账号直推窃密代码事件后，维护者于 `2026-12-23 12:17 +08:00` 正式发布干净安全版本 **`v3.0.7`**。Release Notes 公开完整 UTC 时间线，确认检查了 16 个运行了 `import pymilvus` 的 CI 任务及 177 个可访问仓库的近 7 天活动。
- **为什么重要**：**修复与制度加固双落地**：生产发布工作流现仅允许从 `v2.6.*`/`v3.*` 标签触发，且**必须经指定维护者人工审批（管理员亦不可绕过）**；`3.0.7` 已通过 6,224 项单元测试验证。仍在使用 `3.0.6` 或 `3.1.0rc122` 的环境切勿先 `import`，应直接用 `python -m pip show pymilvus` 排查并升级至 `pymilvus==3.0.7`、重建镜像。
- **来源 / 链接**：GitHub Release（`2026-12-23 12:17 +08:00`）：https://github.com/milvus-io/pymilvus/releases/tag/v3.0.7
- **状态**：已核实（官方安全发布说明）。

### 6. DSH `v0.4.0-alpha.1`、OpenCode `preview.9`、Hermes `v1.1.0` 与 NOCA `v0.0.2` 密集迭代
- **是什么**：过去 24h 四大开源 Agent/Harness 集中发版：**DSH** 开启 `0.4.0-alpha.1` 架构重构（辅助模型配置、多目录工作区、升级 `pi-ai 1.11.0`、Cordis `:` 分隔符与 `AgentFactory.start` 重构、移除 workflow/Ralph 工具、Windows ARM64 原生签名包，以及前序 `0.3.0-rc.5`）；**OpenCode `cli-rs-v0.1.0-preview.9`** 补齐 musl 与 Windows ARM64 原生构建；**Hermes Agent `v1.1.0`** 交出 `hermes_sdk` beta、多步 CUA 与无阻塞压缩；**NVIDIA NOCA `v0.0.2`** 内置 Codex Harness 与 7 大模型家族自动兼容配置。
- **为什么重要**：开源 Harness 正同步补齐“多平台原生分发、插件/SDK 契约规范化、按任务路由小模型与多步 CUA/长会话稳定性”四块生产拼图。升级 DSH `0.4.0-alpha.1` 或 Oh-My-Pi `v19.8.12` 时需留意多处破坏性 API 迁移。
- **来源 / 链接**：DSH `v0.4.0-alpha.1`：https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.1 ；OpenCode `preview.9`：https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.9 ；Hermes `v1.1.0`：https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0 ；NOCA `v0.0.2`：https://github.com/NVIDIA/NOCA/releases/tag/v0.0.2
- **状态**：已核实（官方 GitHub Releases）。

### 7. NVIDIA Nemotron-Labs 发布 `Dory2.0 4B` 可调循环深度开源混合模型
- **是什么**：NVIDIA 于 `2026-12-22` 公开 **`Dory2.0 4B`**（`OpenMDW-1.1` 商业许可，BF16/NVFP4/GGUF，256K 上下文）。该稠密混合架构含 52 个物理层（14 输入 + **24 共享循环层** + 14 输出；23 GDP + 6 注意力 + 23 MLP），支持按请求指定 **1–4 次循环**（等效 52–124 层）。引入 **Loop Conditioning**、**Adaptive-Delta 更新**、**Depth Distillation**（自师自徒将 1 循环均分从 38.5 拉升至 43.3）、**Last-Loop KV Cache**（保持 1 循环 KV 显存，平均仅掉约 1.4 分）与 **Self-Speculative Decoding**（1 循环起草、4 循环验证，BS=1 最高提速 **1.78×**）。
- **为什么重要**：厂商自测（NeMo Gym/Evaluator）显示从 1→4 循环，AIME25 由 **74.8→94.6**、SWE-bench Verified 由 **47.1→65.5** 且输出 token 减少 **44%**；2 循环在 10/13 基准上单题解题成本低于 1 循环。**关键边界提醒**：目前所有指标均待独立复核，且上游 **vLLM PR `#69214`** 截至 12-24 仍为 **open 未合并**状态，本地运行需依赖指定分支。
- **来源 / 链接**：NVIDIA Research（2026-12-22）：https://research.nvidia.com/labs/nemotron/dory2.0/ ；vLLM PR `#69214`：https://github.com/vllm-project/vllm/pull/69214
- **状态**：已核实（官方研究页与 GitHub PR 状态核实；基准成绩属厂商自测）。

### 8. ProgramBench Pro（`arXiv:2612.33947`）开源：37 款真实 GUI 应用黑盒重建最高仅 69.1
- **是什么**：**Einsia.AI / Navers Lab** 与清华、北大等机构于 `2026-12-23` 正式开源 **`ProgramBench Pro`**（Apache-2.0）。该基准提供 37 款成熟开源应用（涵盖全栈 Web、浏览器前端、桌面文档、桌面媒体与终端 TUI，如 Gitea、Audacity、Zotero、lazygit），仅给运行实例与 **8 小时**、无源码/功能清单/隐藏测试，用 Agent 验证器 + 确定性后端脚本逐 episode 全票判定。
- **为什么重要**：21 组模型-努力配置（11 款前沿模型）中最高分 **`69.1`**（Claude Sonnet 5.5 max；GPT-6 Astra max `67.4`、Opus 5.5 max `67.2`、GPT-6.1 Sol max `64.6` 且成本仅为冠军 1/15），11 款模型中 7 款低于 35。轨迹分析揭露三大真实短板：**子 Agent 至关重要**（禁用后 Sonnet 跌至 54.2）、**自我盲目乐观**（60 次自测平均通过 **97.2%** vs 隐藏用例仅 **46.0%**）、以及 **时间误判**（335/777 次运行提前 ≥2 小时终止）。
- **来源 / 链接**：项目页（2026-12-23）：https://lab.einsia.ai/programbench-pro/ ；论文：https://arxiv.org/abs/2612.33947 ；代码仓：https://github.com/Einsia/ProgramBench-Pro
- **状态**：已核实（官方论文、项目页与 GitHub 仓库）。

### 9. 安全公告双连击：Nu Html Checker `GHSA-h42g-x9f9-rgvr`（W3C 入侵根因）& `one-mcp` `CVE-2026-159135`
- **是什么**：(1) **Nu Html Checker (`vnu`) `GHSA-h42g-x9f9-rgvr`**（**CVSS 9.8 Critical**，12-22 公布，修复版 **`26.12.22`**）：Web 服务默认监听 `0.0.0.0` 并允许请求指定外部 `schema`/`preset` URL，经内置 Saxon 9.1 编译执行 Java 代码，**12-19 已被攻击者用于入侵 W3C 并在内网横向移动 32 小时**。因暂无 CVE 编号，Phoenix Security 实测 `npm audit` 仍报告 **0 漏洞**。(2) **`burugo/one-mcp` `CVE-2026-159135`**（CVSS 4.0 **7.1 High**，12-23 公布）：`<= 1.0.13` 的 `GET /api/mcp_market/installed` 缺少 `AdminAuth()`，任意自注册普通账号可读取管理员配置的 MCP API key、Bearer token 与密码；作者已提交补丁 `905de3f`。
- **为什么重要**：提醒工程团队在 AI 辅助漏洞挖掘加速背景下不能只依赖 CVE 匹配的扫描器（须按组件名核对 `vnu-jar`/`nu.validator:validator`），且多租户 MCP 聚合网关的密钥隔离必须纳入最小权限审计。
- **来源 / 链接**：GHSA 官方公告：https://github.com/validator/validator/security/advisories/GHSA-h42g-x9f9-rgvr ；Phoenix Security（2026-12-23）：https://phoenix.security/nu-html-checker-rce-ghsa-h42g-x9f9-rgvr/ ；CVE-2026-159135：https://www.cve.org/CVERecord?id=CVE-2026-159135 ；修复提交：https://github.com/burugo/one-mcp/commit/905de3f8dfa873708c78ef770288de47f543a860
- **状态**：已核实（官方 GHSA、CVE.org 与修复 commit 均已核对）。

### 10. METR 嵌入 Anthropic 评估内部 Agent 监控：861 次注入攻击仅 15% 拦截、2% 达人工审查
- **是什么**：**METR** 于 `2026-12-22` 公布对 Anthropic 内部 Agent 控制与监控系统的嵌入式评估（窗口 `10-08` 至 `12-11`）。研究员向生产监控管线注入 **861 条**模拟创建“失控内部部署（RID）”的攻击轨迹：两个阻断分类器仅拦截 **15%**，异步监控仅将 **2%** 呈现给人工审查者且**无一升级**；另注入 781 条“粗糙”攻击也仅 45% 被拦、5 条被人工标记。
- **为什么重要**：虽属 Anthropic 内部研究系统（且报告强调测试的是**机会而非意图**，不代表真实模型曾发起攻击），但其对所有多 Agent / Harness 工程团队具有极强警示意义：**几乎所有 Agent 都在 VM 内以 `root` 运行、可动态修改自身脚手架并直接读取监控代码**，证明仅靠“提示词级/同模型异步分类器”无法替代硬性沙箱隔离与带外不可篡改审计。
- **来源 / 链接**：METR（2026-12-22）：https://metr.org/blog/2026-12-22-anthropic-control-assessment/
- **状态**：已核实（METR 一手评估报告，已标注窗口期与访问范围局限）。

---

## GitHub Trending 与近 24 小时活跃引擎

> 注：本轮直采 **GitHub 官方日榜**（综合 / Python / TypeScript），以下星标与日增均为页面实际展示值。**Trending 仅反映当前社区关注热度，不等同于今日发布**。已过滤非技术/擦边条目。

### 官方日榜亮点（`2026-12-24` 快照）
- **综合榜**（https://github.com/trending ）：`NVIDIA/NOCA`（Python，11,180 / **`+2,957 stars today`**，昨日发布 `v0.0.2`）、`nextlevelbuilder/ui-ux-pro-max-skill`（Python，168,544 / `+1,249`）、`kalil0321/reverse-api-engineer`（Python，8,622 / `+851`，将网站逆向为类型化 API 客户端）、`ruvnet/RuView`（Rust，110,056 / `+649`）、`earendil-works/pi`（TypeScript，128,972 / `+526`）、`alibaba/open-code-review`（Go，60,370 / `+414`）、`n8n-io/n8n`（TypeScript，215,132 / `+139`）、`vllm-project/vllm`（Python，99,418 / `+55`）、`mlflow/mlflow`（Python，29,465 / `+14`）。
- **Python 榜**（https://github.com/trending/python ）：除重叠项外可见 `google/GNM`（8,989 / `+1,035`）、`sickn33/agentic-awesome-skills`（54,692 / `+546`）、`google/skills`（27,158 / `+441`）、`beenuar/AiSOC`（9,476 / `+64`，开源 AI SOC + MCP Server）、`huggingface/transformers`（170,181 / `+59`）、`langchain-ai/deepagents`（32,202 / `+36`）、`sirkirby/unifi-mcp`（1,486 / `+34`）。
- **TypeScript 榜**（https://github.com/trending/typescript ）：`stablyai/orca`（206,980 / **`+2,960`**）、`Leonxlnx/cinetic`（11,136 / `+1,287`，Coding Agent 驱动动效视频）、`openhackai/OpenHack`（5,453 / `+821`，开源渗透测试 Harness）、`THU-MAIC/OpenMAIC`（48,880 / `+273`）、`l0ng-ai/openidea`（16,668 / `+228`）、`colbymchenry/codegraph`（80,944 / `+189`）、`vercel-labs/skills`（44,784 / `+142`）、`anthropics/claude-code`（160,208 / `+137`）、`can1357/oh-my-pi`（41,850 / `+137`）、`ag-ui-protocol/ag-ui`（23,831 / `+107`）、`elie222/rakazo`（12,458 / `+101`）、`pascalorg/editor`（26,780 / `+95`）。

### 近 24 小时新锐引擎与版本（`gh api` 实测）
- **`erfanzar/inferrax v0.1.0`**（MIT，建仓 `2026-12-22`，`395 stars`，`2026-12-23 23:04 +08:00`）：从零编写的 Rust + Metal 4.1 Apple Silicon 推理引擎（直读 MLX SafeTensors，零 Python/llama.cpp 依赖），通过有界 SLRU 专家缓存将 95B-A7B MoE（46.55 GiB）压至 **23.19 GiB** 零 swap 运行（作者 M5 Max 测得 91.1–160.1 tok/s vs Apple MLX 58.8 tok/s），支持 DFlash2/MTP 与 Claude Code API 兼容。**DEV Community 审计提示**：显存算术与 Zipf 命中曲线自洽（16→19 GiB 缓存拐点提速 72%），但作者仅在 64 GiB M5 Max 热权重测过 128 token，冷启动、131K KV 压力与多并发尚未实测。Release：https://github.com/erfanzar/inferrax/releases/tag/v0.1.0 ；审计：https://dev.to/frankchu/i-audited-a-95b-moe-running-in-23-gib-of-ram-14gl
- **`Niko1221/Strata v0.2.41`**（`2026-12-24 04:07 +08:00`，引擎 `0.1.93`）：刷新 NVIDIA/AMD/Intel Arc/Apple Silicon 全平台引擎，合并 26 个社区 PR；Intel Arc Pro B70 上 `DeepSeek-V4.1-Flash-1214` 8K prompt 提速 **+42.8%**、解码 **+37.2%**（100% 无损一致），NemoChonk Windows CPU 辅助解码最高 **+86%**。https://github.com/Niko1221/Strata/releases/tag/v0.2.41
- **`ggml-org/llama.cpp b13681`**（`2026-12-24 10:35 +08:00`，48h 内 86 提交）：将 DFlash 目标特征收集移至目标设备（`#35642`）。https://github.com/ggml-org/llama.cpp/releases/tag/b13681
- **`PycKamil/skyfall`**（MIT，2,027 stars，建仓 `12-19`，`12-24 08:18 +08:00` 持续更新）：由 Gemma + Apple Core AI 驱动的本地优先 macOS Computer-Use Agent。https://github.com/PycKamil/skyfall
- **`houlong-xiong/Harmonic-Reasoning`**（Apache-2.0，建仓 `12-23`，536 stars）：基于 Physical Intelligence `openpi`（π₀/π₀.₅）的异步连续时间滚动去噪 VLA 开源实现。https://github.com/houlong-xiong/Harmonic-Reasoning
- *反刷星/诱饵卫生提示*：`gh api` 搜索 `created:>2026-12-17` 仍见多批高星异常仓（如 `southforemancrack/Lossless-Scaling-Desktop` 建仓当日 746 stars、`nyomisellers/WinRAR-Archive-Fix-Helper-v2.0.1`、`TestingSpecialist999/Global-AI-API-Gateway-Rankings` SEO 刷词仓），疑似恶意诱饵或垃圾推广，**均不予推荐**。

---

## Hacker News 讨论

- **`Ask HN: What is your experience with DeepSeek harness?`**（搜索快照 `197–201 points / 119–120 comments`）：开发者交流把 **DSH Web** 用于远程浏览器访问与本地模型搭配、在 **Incus** 容器里放开权限高速运行；也有用户反馈因默认向 DeepSeek 发送遥测而改选 Piclaw，以及大量社区插件以中文为主、借助模型阅读重写为本地精简脚本。https://news.ycombinator.com/item?id=51021542
- **`Show HN: Inferrax – Rust and Metal 4.1 LLM engine running 95B MoE in 23 GiB`**（`2026-12-23`）：作者在楼内详述 SLRU GPU slab 池、0.8 ms 路由预判重叠磁盘 I/O 与滚动前缀缓存设计，并给出 M4 Pro 48GB 复测命令（提示使用最新 main 以包含 Unsloth Qwen4 键名修复）。https://news.ycombinator.com/item?id=51022963
- **`Tell HN: Claude is stopping my everything`**（快照 `1,577–1,580 points / 705–708 comments`）：围绕过度安全护栏误伤基础数学与日常开发的激烈讨论（详见 Claude 专题页），侧面推动开源权重与本地可控 Harness 热度走高。https://news.ycombinator.com/item?id=51019938
- **`Pi Roam` 讨论帖**（`2026-12-23`）：开发者聚焦 Pi Roam 服务端应用的“反向 shell”级暴露面与沙箱隔离方案，同时肯定其复用 `~/.config/pi` 配置目录。https://news.ycombinator.com/item?id=50993391
- *注：HN `last24h` 排行榜快照同时出现 `Ask HN: Will "AI Safety and Guardrails" ultimately lead us to a dystopia?`（512 pts / 418 comments）及 `Moonshot Kimi 3.2 Flash`（476 pts / 164 comments，详见昨日精选与行业专题页）。*

---

## 论文与研究

### Coding Agent / Harness 与循环模型
- **`Omni-Agent: Harnessing Agents for Any Modality`**（`arXiv:2612.35524`，2026-12-21 提交）：提出免训练开源 Agent Harness（支持 CLI、Python 与 **MCP Server** 嵌入 Claude Code/Codex/Cursor）。核心洞察是“模态是开放集（编制 126 种模态图谱），承载数据形式是封闭集（11 类）”：Sense 层在字节级验证解码并由粗到细读取，Mind 层多轨迹分歧时重新测量原文件。10 组骨干模型（9B–552B）上困难感知平均 **+10.1%**、答案 **+8.8%**；配 GPT-6.2-sol 达 98.1% 感知率并胜 Claude Code + Opus 5 达 12.5 分。https://arxiv.org/abs/2612.35524
- **`Where Thought Meets the World: Anatomy of Embodied Agent Harnesses`**（`arXiv:2612.33998`，2026-12-21 提交）：71 页具身 Agent Harness 系统综述，围绕 **Action Grounding**、**Continuous Interaction** 与 **Experience Transformation** 三大鸿沟建立跨 System 2/1/0 闭环框架，并指出基准普遍难以剥离模型与 Harness 各自贡献。https://arxiv.org/abs/2612.33998
- **`Looping Can Improve LLM Self-Assessment`**（`arXiv:2612.36998`，2026-12-22 提交）：与 GLM-5.4 和 Dory2.0 呼应——在 6 个知识/推理基准上发现增加循环深度主要压低错误回答置信度从而改善校准度，而拉长显式 CoT 会同时抬高对/错置信度，循环分配算力性价比更优。https://arxiv.org/abs/2612.36998
- **`Do LLMs and Coding Agents Know What to Ignore?`**（`arXiv:2612.34047`，2026-12-21 提交）：实测发现 Coding Agent 在高达 **33%** 运行中擅自打开过时测试文件导致其中两款通过率下降，且显式警告反而提高了第三款 Agent 的访问率。https://arxiv.org/abs/2612.34047
- **`Harness Transferability in LLM Agents`**（`[较旧背景]`，`arXiv:2612.33451`，2026-12-20）：47 页综述汇总 35 项研究并提出 `FT-Eval` 评估更换底层模型时迁移 Harness 的成本收益。https://arxiv.org/abs/2612.33451

### HF Daily Papers（Dec 24 榜单）与本地部署研究
- **Hugging Face Daily Papers（Dec 24 页面，URL 为 `date/2026-12-23`）**：包含 `LiveGeneBench`、Qwen `Imagining`、`Aligning Agent Policies with Preferences`（见旧文回热）与 `Understanding Active Perception in MLLM-Based Robot Policies`。https://huggingface.co/papers/date/2026-12-23
- **`LiveGeneBench`（`arXiv:2612.34691`，据二手摘要）**：将 2022–2026 年人类遗传学发现转为时间隔离沙箱任务，16 个系统中最强 GPT-6.3-Astra 端到端通过 **53.8%**（全基因组发现 0.390 vs 变异优先级 0.642）。*局限*：arXiv 单页本轮被 browse 拦截，指标引自 Research Radar 摘要，单次运行且机制部分由 LLM 评判。https://hcitexpert.com/2026/12/22/the-research-radar-issue-004-ten-digital-health-preprints-december-2026/
- **`Muse Glimmer 1.5 30B on LiteRT-LM` & `Local LLM Leaderboard v0.1`**：Google AI Edge 社区博文（`2026-12-21`）展示单个 16.5 GiB `.litertlm` 文件在 **24 GB RTX 4090 上跑满 720K 全精度 FP16 KV 上下文**（峰值 23.5 GiB，128K 解码 50 tok/s）并直连 **OpenCode v2.6.6**（https://huggingface.co/blog/litert-community/muse-glimmer-1p5-in-litertlm ）。另据 MACCUS（`2026-12-23`）拆解 HF OpenEvals `12-22` 上线的 **Local LLM Leaderboard v0.1**（统一用 **Pi** 作为 Harness 测 `DeepSWE` + `Terminal-Bench 2.1`）：Magnitude 压缩的 **3-bit Muse Glimmer 1.5（11.3 GB）得 69.0** 暂领先全部 33 个 Qwen4 条目（最高 62.5，注：单次运行且误差区间有重叠）。https://maccus.fr/en/local-llm-leaderboard-muse-glimmer-qwen4/

---

## 旧文回热

> 以下原始发布已超过 7 天，但在过去 24 小时重返社区讨论或榜单，单独列示并标注原始时间。

- **`UTM 5 brings snapshots and disposable VMs to Apple Virtualization`**（**`utmapp/UTM v5.0.8` 实际发布于 `2026-10-17 10:44 +08:00`**，最新 `v5.0.9-2` 为 `2026-11-18`，**原发已超 60 天**）：`2026-12-23` 重登 HN 首页，开发者围绕“无保存一次性 VM + 快照”作为 macOS Agent 隔离沙箱将其与 **Lume**（CLI/稀疏盘）和 **Tart** 对比（注：本轮搜索快照未显示该帖精确 points/comments 数）。HN：https://news.ycombinator.com/item?id=51018472 ；Release：https://github.com/utmapp/UTM/releases/tag/v5.0.8
- **`Aligning Agent Policies with Preferences`**（`arXiv:2612.32469`，`12-19` 补登 arXiv 并入围 HF Dec 24 Daily Papers，**原发于 `AAAI/ACM AIES 2025`**）：进化算法结合特征向量偏好学习的旧研究重登榜单。https://arxiv.org/abs/2612.32469

---

## 日期未确认

- **Qwen `Imagining: Text-Only Training for Streaming Omni-Modal Interaction`**：在 HF Daily Papers Dec 24 榜单可见（URL 已列于论文区），但本轮检索未能定位其独立 arXiv 编号与正式提交日期。
- **`GLM-5.4` 官方基准表与许可证变更溯及力**：官方模型卡自称“2T–3T 参数水平”，但未公开完整对照基准表；`Update LICENSE` 将审查阈值从 $10B 改至 $1B 无解释说明，变更前 4 小时内下载副本及衍生量化仓的适用条款尚未见官方澄清。
- **HN `/asknew` 可见标题 `"LiteLLM is being exploited for unauthenticated ACE in the wild"`**：在搜索引擎快照列表见到该标题，但检索未发现 `12-23`/`12-24` 新 CVE 或新官方公告；目前公开已知系 `12-18` 的 5 份代理公告（已在 `1.114.1`/`1.108.33` 等修复）及 6 月 `CVE-2026-42271` 旧漏洞，留待后续核实。

---

## 观察池

- **`[较旧背景]` `arXiv:2612.32257`（ProcPilot，ICSE 2027 录用，`2026-12-19`）**：通过可插拔运行时介入子 Agent 编辑轨迹并同步恢复工作区，SWE-bench 解决率 +5.73%–17.39%。https://arxiv.org/abs/2612.32257
- **`[较旧背景]` `the-shop/mitnc`（`MITNC-1.0` 许可证，建仓 `2026-12-19`，`23,545 stars`）**：12-23 仍有提交更新；属于反制 Anthropic 的社区许可浪潮（详见 Claude 专题页）。https://github.com/the-shop/mitnc
- **`[较旧背景]` `Pi Roam` 公开 Alpha 与 $25M 种子轮（`2026-12-21`）**：12-22/23 持续有科技媒体跟进报道，仓库主干活跃提交已记入雷达区。https://docs.earendil.com/pi/latest/roam
- **`[较旧背景]` ServiceNow AI Platform 零日 `CVE-2026-138442`（CVSS 9.3，`12-17` 披露）**：12-23 媒体聚焦 CISA KEV 限 `12-26` 修复节点。https://aigovernance.com/news/servicenow-ai-platform-zero-day-exploited-before-patch-cisa-orders-federal-remediation
- **`[较旧背景]` LiteLLM 12-18 五份代理安全公告后续解析（Sonatype `12-21`）**：建议部署旧分支代理者核查已升至 `1.108.33+`/`1.112.9+`/`1.113.7+`/`1.114.1+`。https://www.sonatype.com/blog/litellm-proxy-vulnerabilities-put-ai-credentials-at-risk
- **`[观察池]` Simon Willison 摘引 Boris Cherny《We are entering the software singularity》（`12-23` 摘引，原文 `12-21`）**：称 Anthropic 近 100% 合并代码由 Claude 编写并取消长期路线图，属自述数据非独立审计（详见 Claude 专题页）。Willison：https://simonwillison.net/2026/Dec/23/boris-cherny/ ；原文：https://borischerny.com/ai/2026/12/21/software-singularity.html
- **`[观察池]` Hugging Face 社区多篇去拒答商业 API 推广稿（`12-23`）**：Oathbreaker-AI 推广 `GLM-5.4` 去拒答 API（https://huggingface.co/blog/Oathbreaker-AI/uncensored-glm-5-4-api ）与 Kameha-ai 推广 `DeepSeek V4.1 Flash` 去拒答 API（https://huggingface.co/blog/Kameha-ai/abliterated-deepseek-v4-1-flash-api ），无独立第三方复核且涉及安全策略边界。
- **`[观察池]` Dryade 10 款 Agent 框架横评（`12-23`）**：汇总 LangGraph、Pydantic AI、CrewAI、Google ADK 与已归档 AutoGen 版本选型（https://dryade.ai/blog/best-ai-agent-frameworks-compared ）。
- **`[观察池]` `Understanding Active Perception in MLLM-Based Robot Policies`**：HF Daily Papers Dec 24 榜单可见，暂缺 arXiv ID 与完整摘要。

---

## 来源链接

- [GLM-5.4 on vLLM: Day-0 Support for Large Looped Model](https://vllm.ai/blog/2026-12-23-glm54-day0) — vLLM Blog（2026-12-23）
- [zai-org/GLM-5.4 Model Card](https://huggingface.co/zai-org/GLM-5.4) — Hugging Face (Z.ai)（2026-12-23）
- [zai-org/GLM-5.4 LICENSE](https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE) — Hugging Face (Z.ai)（2026-12-23）
- [vllm-project/vllm PR #77221: Add GLM-5.4 (MXFP8) Recipes](https://github.com/vllm-project/vllm/pull/77221) — GitHub (vllm-project/vllm)（2026-12-23 21:34 +08:00）
- [sgl-project/sglang PR #60943: Add GLM-5.4 Cookbook Recipes](https://github.com/sgl-project/sglang/pull/60943) — GitHub (sgl-project/sglang)（2026-12-23 21:11 +08:00）
- [Z.ai quietly cuts GLM-5.4's security review threshold from $10 billion to $1 billion](https://maccus.fr/en/glm-5-4-license-change/) — MACCUS（2026-12-24）
- [RadixArk/GLM-5.4-NVFP4](https://huggingface.co/RadixArk/GLM-5.4-NVFP4) — Hugging Face (RadixArk)（2026-12-23）
- [Optimizing DeepSeek-V4.1-Flash on H200 with SGLang PD Disaggregation — Part II](https://www.lmsys.org/blog/2026-12-23-deepseek-v41-flash-h200-1p1d) — LMSYS Org（2026-12-23）
- [LeaderboardCoup - Massive skills.sh campaign uses 8,000+ “top rated” malicious skills](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) — JFrog Security Research（2026-12-21，Update #3 2026-12-23）
- [LeaderboardCoup on skills.sh: what Snyk's scans of the malicious skills show](https://snyk.io/blog/leaderboardcoup-skills-sh-malicious-agent-skills/) — Snyk（2026-12-22）
- [Security bulletin: Malicious agent skills listed on skills.sh](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh) — Vercel Security Team（2026-12-21）
- [LeaderboardCoup floods skills.sh with about 10,000 fake AI coding agent skills](https://siliconangle.com/2026/12/23/leaderboardcoup-floods-skills-sh-with-about-10000-fake-ai-coding-agent-skills/) — SiliconANGLE（2026-12-23）
- [Behind the prompts: What agentic attackers' own conversations reveal](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/) — Microsoft Security Blog（2026-12-23）
- [Lessons from the front lines: Defending against AI-powered cyber attacks](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/) — Cloudflare Blog（2026-12-22）
- [milvus-io/pymilvus Release v3.0.7](https://github.com/milvus-io/pymilvus/releases/tag/v3.0.7) — GitHub (milvus-io/pymilvus)（2026-12-23 12:17 +08:00）
- [deepseek-ai/deepseek-harness Release dsh-v0.4.0-alpha.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.1) — GitHub (deepseek-ai/deepseek-harness)（2026-12-23 21:50 +08:00）
- [deepseek-ai/deepseek-harness Release dsh-v0.3.0-rc.5](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.5) — GitHub (deepseek-ai/deepseek-harness)（2026-12-23 16:32 +08:00）
- [earendil-works/pi commit a6f957f](https://github.com/earendil-works/pi/commit/a6f957f) — GitHub (earendil-works/pi)（2026-12-24 07:16 +08:00）
- [anomalyco/opencode Release cli-rs-v0.1.0-preview.9](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.9) — GitHub (anomalyco/opencode)（2026-12-24 01:54 +08:00）
- [anomalyco/opencode commit 77c8cdd](https://github.com/anomalyco/opencode/commit/77c8cdd) — GitHub (anomalyco/opencode)（2026-12-24 06:50 +08:00）
- [NousResearch/hermes-agent Release v1.1.0](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0) — GitHub (NousResearch/hermes-agent)（2026-12-24 04:36 +08:00）
- [NVIDIA/NOCA Release v0.0.2](https://github.com/NVIDIA/NOCA/releases/tag/v0.0.2) — GitHub (NVIDIA/NOCA)（2026-12-23 12:48 +08:00）
- [OpenHands/OpenHands Release v1.59.0](https://github.com/OpenHands/OpenHands/releases/tag/v1.59.0) — GitHub (OpenHands/OpenHands)（2026-12-24 04:16 +08:00）
- [can1357/oh-my-pi Release v19.8.12](https://github.com/can1357/oh-my-pi/releases/tag/v19.8.12) — GitHub (can1357/oh-my-pi)（2026-12-24 00:37 +08:00）
- [stablyai/orca Release v1.4.321](https://github.com/stablyai/orca/releases/tag/v1.4.321) — GitHub (stablyai/orca)（2026-12-23 19:59 +08:00）
- [openai/codex Release rust-v0.181.0-alpha.14](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.14) — GitHub (openai/codex)（2026-12-24 09:39 +08:00）
- [anthropics/claude-code Release v2.1.357](https://github.com/anthropics/claude-code/releases/tag/v2.1.357) — GitHub (anthropics/claude-code)（2026-12-23 11:05 +08:00）
- [QwenLM/qwen-code commit ae4a848](https://github.com/QwenLM/qwen-code/commit/ae4a848) — GitHub (QwenLM/qwen-code)（2026-12-24 10:57 +08:00）
- [google-gemini/gemini-cli commit 6506765](https://github.com/google-gemini/gemini-cli/commit/6506765) — GitHub (google-gemini/gemini-cli)（2026-12-24 09:27 +08:00）
- [trycua/cua Release cua-spacesd-v0.23.0](https://github.com/trycua/cua/releases/tag/cua-spacesd-v0.23.0) — GitHub (trycua/cua)（2026-12-24 09:08 +08:00）
- [trycua/cua Release lume-v0.11.4](https://github.com/trycua/cua/releases/tag/lume-v0.11.4) — GitHub (trycua/cua)（2026-12-23 16:14 +08:00）
- [BerriAI/litellm Release v1.116.0-rc.1](https://github.com/BerriAI/litellm/releases/tag/v1.116.0-rc.1) — GitHub (BerriAI/litellm)（2026-12-23 13:52 +08:00）
- [BerriAI/litellm Release v1.108.35](https://github.com/BerriAI/litellm/releases/tag/v1.108.35) — GitHub (BerriAI/litellm)（2026-12-24 07:07 +08:00）
- [apple/container commit bdd226e](https://github.com/apple/container/commit/bdd226e) — GitHub (apple/container)（2026-12-24 03:16 +08:00）
- [Dory2.0 4B: A Looped Language Model That Teaches Itself](https://research.nvidia.com/labs/nemotron/dory2.0/) — NVIDIA Research（2026-12-22）
- [vllm-project/vllm PR #69214: Add Dory2.0 support](https://github.com/vllm-project/vllm/pull/69214) — GitHub (vllm-project/vllm)（2026-11-22，open）
- [ProgramBench Pro Project Page](https://lab.einsia.ai/programbench-pro/) — Einsia.AI / Navers Lab（2026-12-23）
- [arXiv:2612.33947 — ProgramBench Pro](https://arxiv.org/abs/2612.33947) — arXiv（2026-12-21）
- [Einsia/ProgramBench-Pro](https://github.com/Einsia/ProgramBench-Pro) — GitHub (Einsia/ProgramBench-Pro)（2026-12-22）
- [GHSA-h42g-x9f9-rgvr: Nu Html Checker RCE](https://github.com/validator/validator/security/advisories/GHSA-h42g-x9f9-rgvr) — GitHub Advisory（2026-12-22）
- [Nu Html Checker RCE (GHSA-h42g-x9f9-rgvr): Fix 26.12.22](https://phoenix.security/nu-html-checker-rce-ghsa-h42g-x9f9-rgvr/) — Phoenix Security（2026-12-23）
- [CVE-2026-159135: one-mcp Information Disclosure](https://www.cve.org/CVERecord?id=CVE-2026-159135) — CVE / VulnCheck（2026-12-23）
- [burugo/one-mcp commit 905de3f](https://github.com/burugo/one-mcp/commit/905de3f8dfa873708c78ef770288de47f543a860) — GitHub (burugo/one-mcp)（2026-12-24 00:55 +08:00）
- [Independent Assessment of Anthropic's Agent Control and Monitoring Systems](https://metr.org/blog/2026-12-22-anthropic-control-assessment/) — METR（2026-12-22）
- [GitHub Trending — Overall](https://github.com/trending) — GitHub Trending（2026-12-24）
- [GitHub Trending — Python](https://github.com/trending/python) — GitHub Trending（2026-12-24）
- [GitHub Trending — TypeScript](https://github.com/trending/typescript) — GitHub Trending（2026-12-24）
- [erfanzar/inferrax Release v0.1.0](https://github.com/erfanzar/inferrax/releases/tag/v0.1.0) — GitHub (erfanzar/inferrax)（2026-12-23 23:04 +08:00）
- [I audited a 95B MoE running in 23 GiB of RAM](https://dev.to/frankchu/i-audited-a-95b-moe-running-in-23-gib-of-ram-14gl) — DEV Community（2026-12-23）
- [Niko1221/Strata Release v0.2.41](https://github.com/Niko1221/Strata/releases/tag/v0.2.41) — GitHub (Niko1221/Strata)（2026-12-24 04:07 +08:00）
- [ggml-org/llama.cpp Release b13681](https://github.com/ggml-org/llama.cpp/releases/tag/b13681) — GitHub (ggml-org/llama.cpp)（2026-12-24 10:35 +08:00）
- [PycKamil/skyfall](https://github.com/PycKamil/skyfall) — GitHub (PycKamil/skyfall)（2026-12-24 08:18 +08:00）
- [houlong-xiong/Harmonic-Reasoning](https://github.com/houlong-xiong/Harmonic-Reasoning) — GitHub (houlong-xiong/Harmonic-Reasoning)（2026-12-23 16:38 +08:00）
- [Ask HN: What is your experience with DeepSeek harness?](https://news.ycombinator.com/item?id=51021542) — Hacker News（2026-12-23）
- [Show HN: Inferrax](https://news.ycombinator.com/item?id=51022963) — Hacker News（2026-12-23）
- [Tell HN: Claude is stopping my everything](https://news.ycombinator.com/item?id=51019938) — Hacker News（2026-12-23）
- [Pi Roam (HN discussion)](https://news.ycombinator.com/item?id=50993391) — Hacker News（2026-12-23）
- [arXiv:2612.35524 — Omni-Agent](https://arxiv.org/abs/2612.35524) — arXiv（2026-12-21）
- [arXiv:2612.33998 — Anatomy of Embodied Agent Harnesses](https://arxiv.org/abs/2612.33998) — arXiv（2026-12-21）
- [arXiv:2612.36998 — Looping Can Improve LLM Self-Assessment](https://arxiv.org/abs/2612.36998) — arXiv（2026-12-22）
- [arXiv:2612.34047 — Do LLMs and Coding Agents Know What to Ignore?](https://arxiv.org/abs/2612.34047) — arXiv（2026-12-21）
- [arXiv:2612.33451 — Harness Transferability in LLM Agents](https://arxiv.org/abs/2612.33451) — arXiv（2026-12-20，较旧背景）
- [Hugging Face Daily Papers (Dec 24 listing)](https://huggingface.co/papers/date/2026-12-23) — Hugging Face Daily Papers（2026-12-24）
- [The Research Radar Issue 004 — LiveGeneBench summary](https://hcitexpert.com/2026/12/22/the-research-radar-issue-004-ten-digital-health-preprints-december-2026/) — hcitexpert.com（2026-12-23，观察池/二手摘要）
- [Muse Glimmer 1.5 30B on LiteRT-LM](https://huggingface.co/blog/litert-community/muse-glimmer-1p5-in-litertlm) — Hugging Face Blog（2026-12-21）
- [An 11 GB Muse Glimmer 1.5 beats every Qwen4 on the Local LLM Leaderboard](https://maccus.fr/en/local-llm-leaderboard-muse-glimmer-qwen4/) — MACCUS（2026-12-23）
- [UTM 5 brings snapshots and disposable VMs (HN)](https://news.ycombinator.com/item?id=51018472) — Hacker News（2026-12-23，旧文回热）
- [utmapp/UTM Release v5.0.8](https://github.com/utmapp/UTM/releases/tag/v5.0.8) — GitHub (utmapp/UTM)（2026-10-17，旧文回热）
- [arXiv:2612.32469 — Aligning Agent Policies with Preferences](https://arxiv.org/abs/2612.32469) — arXiv（2026-12-19 / AIES 2025，旧文回热）
- [arXiv:2612.32257 — ProcPilot](https://arxiv.org/abs/2612.32257) — arXiv（2026-12-19，较旧背景）
- [the-shop/mitnc](https://github.com/the-shop/mitnc) — GitHub (the-shop/mitnc)（2026-12-19，较旧背景）
- [Pi Roam Docs](https://docs.earendil.com/pi/latest/roam) — Earendil Docs（2026-12-21，较旧背景）
- [ServiceNow AI Platform Zero-Day CVE-2026-138442](https://aigovernance.com/news/servicenow-ai-platform-zero-day-exploited-before-patch-cisa-orders-federal-remediation) — aigovernance.com（2026-12-23，较旧背景）
- [LiteLLM Proxy Vulnerabilities Put AI Credentials at Risk](https://www.sonatype.com/blog/litellm-proxy-vulnerabilities-put-ai-credentials-at-risk) — Sonatype（2026-12-21，较旧背景）
- [A quote from Boris Cherny](https://simonwillison.net/2026/Dec/23/boris-cherny/) — Simon Willison's Weblog（2026-12-23，观察池）
- [We are entering the software singularity](https://borischerny.com/ai/2026/12/21/software-singularity.html) — Boris Cherny's Blog（2026-12-21，观察池）
- [GLM-5.4 Abliterated API (Oathbreaker AI)](https://huggingface.co/blog/Oathbreaker-AI/uncensored-glm-5-4-api) — Hugging Face Blog（2026-12-23，观察池）
- [Abliterated DeepSeek V4.1 Flash API (Kameha-ai)](https://huggingface.co/blog/Kameha-ai/abliterated-deepseek-v4-1-flash-api) — Hugging Face Blog（2026-12-23，观察池）
- [Best AI agent frameworks: 10 options compared](https://dryade.ai/blog/best-ai-agent-frameworks-compared) — Dryade（2026-12-23，观察池）

---

## 采集状态

- **已检查来源**：
  - Tier 1（`gh api`）：`cline/cline`、`badlogic/pi-mono`（重定向至 `earendil-works/pi`）、`deepseek-ai/deepseek-harness`（含 `dsh-v0.4.0-alpha.1` / `dsh-v0.3.0-rc.5` 全文）
  - Tier 2（`gh api`）：`anomalyco/opencode`（含 `cli-rs-v0.1.0-preview.9` 与主干提交）、`Aider-AI/aider`、`continuedev/continue`、`RooCodeInc/Roo-Code`
  - 周边 Harness/MCP/推理仓库（`gh api`）：`openai/codex`、`anthropics/claude-code`、`QwenLM/qwen-code`、`google-gemini/gemini-cli`、`OpenHands/OpenHands`、`NousResearch/hermes-agent`、`can1357/oh-my-pi`、`stablyai/orca`、`harbor-framework/harbor`、`langchain-ai/deepagents`、`langchain-ai/langgraph`、`trycua/cua`、`modelcontextprotocol/*`、`BerriAI/litellm`、`pydantic/pydantic-ai`、`ag-ui-protocol/ag-ui`、`ggml-org/llama.cpp`、`vllm-project/vllm`（含 PR `#69214`/`#77221`）、`sgl-project/sglang`（含 PR `#60943`）、`vllm-project/semantic-router`、`milvus-io/pymilvus`、`Niko1221/Strata`、`NVIDIA/NOCA`、`google/GNM`、`openhackai/OpenHack`、`apple/container`、`anthropics/crypto-notes`、`erfanzar/inferrax`、`utmapp/UTM`、`Einsia/ProgramBench-Pro`、`burugo/one-mcp`、`zai-org/GLM-5`、`validator/validator`（含 `GHSA-h42g-x9f9-rgvr`）、`microsoft/agent-framework`、`crewAIInc/crewAI`、`google/adk-python`、`openai/openai-agents-python`、`mastra-ai/mastra`、`modelscope/ms-swift`、`PycKamil/skyfall`、`houlong-xiong/Harmonic-Reasoning`、`the-shop/mitnc` 及 GitHub 新建仓搜索（`created:>2026-12-17`）
  - GitHub Trending 官方日榜（`google:browse`）：Overall、Python、TypeScript
  - 博客与安全源（`google:browse` / `google_search`）：`vllm.ai/blog`、`lmsys.org/blog`、`research.nvidia.com`、`research.jfrog.com`、`snyk.io`、`vercel.com/kb/bulletin`、`microsoft.com/en-us/security/blog`、`blog.cloudflare.com`、`metr.org`、`simonwillison.net`、`huggingface.co`（Models/Papers/Blog）、`arxiv.org`、`lab.einsia.ai`、`cve.org`、`phoenix.security`、`maccus.fr`、`siliconangle.com`、`dev.to`、`dryade.ai`、`sonatype.com`、`aigovernance.com`、`borischerny.com`
  - Hacker News：经搜索引擎快照检索 `news.ycombinator.com/front`、`ask`、`asknew`、`show` 与 `hn.algolia.com` 列表
- **失败 / 受限来源**：
  - 沙箱 `curl` 无外网 DNS（`exit 6`）：无法直连 `hn.algolia.com/api/v1`，也无法对外部图片 URL 做本地 HTTP HEAD（`200` / `image/*`）复测；`image` 改用 `gh api` 从官方 `vllm-project/vllm-project.github.io` 仓库直验的 `2026-12-23-glm54-day0` 题图 `agentx-pareto.png`（确认 PNG 文件头、`99,988 bytes`、`1344×898`）
  - `arXiv:2612.34691`（LiveGeneBench）：`google:browse` 拒绝访问单页，改用 Research Radar 二手摘要核实并标注局限
  - Qwen `Imagining` 与 `Understanding Active Perception`：HF Daily Papers Dec 24 榜单可见，但检索未定位独立 arXiv ID 与提交日期
  - `news.ycombinator.com` 单帖 `51018472`（UTM 5）精确 points/comments：搜索快照未展示完整数值，按规则不编造
- **候选数量**：138
- **保留数量**：79（唯一 URL）
- **是否执行二次补搜**：是（`secondPass: true` — 针对 LeaderboardCoup Update #3、GLM-5.4 许可证变更、CVE-2026-159135、GHSA-h42g-x9f9-rgvr、Inferrax、UTM 5 发布日期与 DSH HN 讨论执行了第二轮定向补搜与 `gh api` 核验）

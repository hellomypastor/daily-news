---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-25T00:00:00+08:00"
updatedAt: "2026-12-25T11:06:09+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "inclusionAI/Agent-Venus (GitHub)"
featuredUrl: "https://github.com/inclusionAI/Agent-Venus"
featuredSummary: "蚂蚁集团 Venus 团队开源内生安全多模态 MoE Agent 家族 Agent-Venus（Apache-2.0，2026-12-22 建仓、12-24 更新），提供 125BA6B 与 35BA3B 评测与代码。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-24 14:00 +08:00"
featuredTags: ["Agent","Model","Safety","Open Source"]
featuredImage: "https://raw.githubusercontent.com/inclusionAI/Agent-Venus/main/assets/agent-venus-overview.png"
featuredImageAlt: "inclusionAI 发布的 Agent-Venus-125BA6B 与 35BA3B 开源多模态 MoE Agent 模型安全与能力总览图（涵盖 AA Safety Index 复现、ASI 行为安全及四大 Agent 领域 8 项基准，作者自测数据）"
featuredImageCaption: "图片来源：inclusionAI/Agent-Venus（Apache-2.0，作者自测对比，2026-12-24 更新）"
tags:
  - "3D"
  - "观察池"
  - "较旧背景"
  - "日期未确认"
  - "A2A"
  - "Agent"
  - "AI"
  - "Anthropic"
  - "Apple Silicon"
  - "Architecture"
  - "Benchmark"
  - "Bug"
  - "Coding Agent"
  - "Community"
  - "Computer Use"
  - "CUDA"
  - "CVE"
  - "Dataset"
  - "DeepSeek"
  - "Developer Tools"
  - "Diffusion"
  - "Embodied AI"
  - "Engineering"
  - "Evaluation"
  - "Gateway"
  - "GGUF"
  - "GitHub Trending"
  - "GPU"
  - "GUI"
  - "Harness"
  - "HN"
  - "IDE"
  - "Index"
  - "Industry"
  - "Inference"
  - "Infrastructure"
  - "License"
  - "llama.cpp"
  - "LLM"
  - "Local LLM"
  - "Looped LM"
  - "macOS"
  - "MCP"
  - "Memory"
  - "Model"
  - "MoE"
  - "Multi-Agent"
  - "Multimodal"
  - "NVIDIA"
  - "Omni"
  - "Open Source"
  - "OpenAI"
  - "Paper"
  - "Performance"
  - "Protocol"
  - "Python"
  - "Quantization"
  - "Qwen"
  - "Recipe"
  - "Release"
  - "RL"
  - "Robotics"
  - "Rust"
  - "Safety"
  - "Sandbox"
  - "Science"
  - "SDK"
  - "Security"
  - "Toolchain"
  - "TypeScript"
  - "vLLM"
  - "Web"
---

## 今日概览

本页主发现窗口为 **`2026-12-24 11:00` 至 `2026-12-25 11:00 +08:00`**（UTC `2026-12-24T03:00:00Z` 至 `2026-12-25T03:00:00Z`），48 小时已核实精选窗口自 **`2026-12-23 11:00 +08:00`** 起。相比昨日（`2026-12-24`）已收录的 GLM-5.4 开源、`LeaderboardCoup`、`pymilvus v3.0.7`、DSH `v0.4.0-alpha.1`、OpenCode `preview.9` 等内容，本页严格去重，仅收录**过去 24 小时新发布、新安全公告、新研究与昨日未确认项的补齐**。

圣诞节窗口内，开源与研究界仍出现四条高密度主线：

1. **“内生安全 Agent”与跨平台 Harness 齐发**：蚂蚁集团 **inclusionAI 开源 `Agent-Venus`（`125BA6B` / `35BA3B`）** 及论文 `arXiv:2612.39625`，联合训练效率与执行/内容安全边界；**`yetone/alma`** 以 MIT 协议开源（15 小时 1,805 stars），将 `herdr` 多 Harness 桌面/手机遥控 GUI 与内置 Agent 一并开放。
2. **MCP / A2A 网关与开源基础设施安全集中告警**：**IBM ContextForge MCP Gateway** 接连披露 `CVE-2026-128880`（8.1 High）与 `CVE-2026-133123`（8.2 High）跨租户 A2A 凭据绕过；**AWS Serverless MCP Server** 曝出 `CVE-2026-155803` 模板注入；开源证书工具 **Certimate** 暴露 `CVE-2026-159425` / `159426` 禁用校验问题。
3. **统一 Harness 理论与长程记忆/评估论文井喷**：`arXiv:2612.39739` **《The Harness》** 提出“代码 → 策略模型 → 大模型”三层具身与桌面统一控制栈；HF Daily Papers `2026-12-24` 集中涌现 **`WebsiteBench`、`MemoraX W1`、`MemAP`、`Sandswap`（毫秒 tinyVM）、`Polyphase Looped LM`、`Async RL Done Right` 与 `Session Master Kit`**，并补齐了昨日 Qwen `Imagining`（`2612.38500`）的正式编号。
4. **端侧推理与 Rust GPU 工程再突破**：**腾讯 `HY4.1-Flash`（220B-A12B）** 合入 **vLLM** 官方 Recipes；**`Strata v0.2.42`** 与 **`llama.cpp b13708`** 推进 Intel Arc / 23 款 GPU 实测；**`Rust 1.101.0`** 正式发布，而 **VectorWare** 展示纯安全 Rust 在 5 款 NVIDIA GPU 上击败手调 CUDA（CUDASW++ 4.0）最高 18%。

---

## Coding Agent / Harness 雷达

> 说明：`badlogic/pi-mono` 经 `gh api` 确认仍重定向至 `earendil-works/pi`。Tier 1 与 Tier 2 全量官方渠道均已核查；**无实质新变更的仓库（`cline/cline`、`deepseek-ai/deepseek-harness` 主干、`Aider-AI/aider`、`continuedev/continue` 主干、`RooCodeInc/Roo-Code`）不单列空行**，详情见本节下方与“采集状态”。

| 层级 | 项目 / 仓库 | 本窗口状态（自 `2026-12-24 11:00 +08:00`） | 关键变化（仅记录已核实项） |
|---|---|---|---|
| Tier 1 | **Pi** (`earendil-works/pi`，原 `badlogic/pi-mono`, `129,450 stars`) | **活跃提交**（45 提交，无新 release） | 正式版仍为 `v1.11.0`；过去 24h 持续打磨 **Pi Roam**：修复远端断线或中止导致的写入截断（`ERNDL-2001`）、重启替换进程校验及会话滚动定位（https://github.com/earendil-works/pi/commit/cd9c7cd ） |
| Tier 2 | **OpenCode** (`anomalyco/opencode`, `236,045 stars`) | **高频提交**（49 提交，无新 release） | 最新预览版仍为 `cli-rs-v0.1.0-preview.9`；主干密集推进 `ai-rs` 与 TS 端对齐，新增 xAI/Azure Responses WebSocket 与 compaction 支持、用量成本估算及一致性向量（https://github.com/anomalyco/opencode/commit/fd72b12 ） |

- **其余 Tier 1 / Tier 2 无新增说明**：`cline/cline`（`72,343 stars`，`v4.1.30`，24h 0 提交）、`deepseek-ai/deepseek-harness`（`299,897 stars`，`dsh-v0.4.0-alpha.1` / `dsh-v0.3.0-rc.5` 后主干 0 提交，但新增两起社区 bug 讨论见下）、`Aider-AI/aider`（`50,599 stars`，`v0.86.0`）、`continuedev/continue`（`36,729 stars`，`v2.1.0-vscode`，`pushed_at` 仅来自 Issue 事件，主干 0 提交）、`RooCodeInc/Roo-Code`（已归档 `archived=true`，停于 `v3.54.0`）。

### 生态周边 Harness、协议与网关新发版（24h 实测）

- **`yetone/alma` 正式开源**（MIT，`1,805 stars`，`2026-12-24 20:09 +08:00` 建仓）：详见下方重点精选 #2（https://github.com/yetone/alma ）。
- **`QwenLM/qwen-code v0.31.1`**（`2026-12-24 16:30 +08:00`，247 PR）：ACP 会话原生投递 **MCP Events**（`#21773`）、本地托管模式支持 `--channel`（`#21668`）、新增无副作用排队消息状态查询端点（`#21873`）与韩语界面翻译，同步释出 `desktop-v0.31.1` 与 `sdk-typescript-v0.1.61`。https://github.com/QwenLM/qwen-code/releases/tag/v0.31.1
- **`NousResearch/hermes-agent v1.1.1`**（`2026-12-25 04:49 +08:00`）：补丁版修复 Hermes Mobile 登录 `v1.1.0` 网关问题，并汇总自 `v1.1.0` 后的 45 个合并 PR。https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.1
- **`OpenHands/OpenHands v1.60.0`**（`2026-12-24 19:55 +08:00`）：升级 Factories 指标卡片栈（比例指标卡、保存示例卡与分组选择器、share-bar 与紧凑表格卡片）。https://github.com/OpenHands/OpenHands/releases/tag/v1.60.0
- **`can1357/oh-my-pi v19.8.14`**（`2026-12-24 12:57 +08:00`）：默认 OpenAI API 模型切至 `GPT-6.1 Sol`（若同时有 API Key 与 ChatGPT 登录则优先使用订阅）；修复 Baseten/Novita/Codex 默认模型退休导致的新登录失败；新增 Linux 预构建 Nix 包。https://github.com/can1357/oh-my-pi/releases/tag/v19.8.14
- **`stablyai/orca v1.4.322`**（`2026-12-24 23:06 +08:00`）：支持跨窗口拖拽 bot/工作区/标签与向外拖出文件、`⌘⇧T` / `Ctrl+Shift+T` 恢复已关闭会话、原生接入 **Muse Code** 并增加提示词建议开关。https://github.com/stablyai/orca/releases/tag/v1.4.322
- **`trycua/cua` — `lume-v0.11.5`**（`2026-12-25 03:42 +08:00`）：移除轮询遥测、对 HTTP 事件去重并持久化每日限额；同期释出 `cua-sdk-v0.35.0` 与 `cua-spaces-v0.45.1`。https://github.com/trycua/cua/releases/tag/lume-v0.11.5
- **`openai/openai-agents-python v0.30.0`**（`2026-12-24 16:30 +08:00`）：支持配置初始护栏输入格式（`#6951`），修复恢复挂起 handoff 前接收新输入的问题（`#6957`）。https://github.com/openai/openai-agents-python/releases/tag/v0.30.0
- **`BerriAI/litellm v1.115.1`**（`2026-12-25 10:10 +08:00`）：修复 Claude 文本后再次思考并调工具时的 `400 Invalid signature in thinking block`（同步回填 `1.114.3`），并提醒开启 spend-log sidecar + 内置 PgBouncer `1.26.2` 的部署须配置非空数据库密码。https://github.com/BerriAI/litellm/releases/tag/v1.115.1
- **`ag-ui-protocol/ag-ui` `release/2026-12-24`**（`2026-12-25 01:51 +08:00`）：发布 `@ag-ui/client`/`core`/`encoder`/`proto` `1.0.8`，将 `fast-json-patch` 最低依赖升至 `3.2.0` 修复状态补丁边界处理。https://github.com/ag-ui-protocol/ag-ui/releases/tag/release/2026-12-24
- **`openai/codex rust-v0.181.0-alpha.21`**（`2026-12-25 09:41 +08:00`）：自昨日 `alpha.14` 连续迭代至 `alpha.21`；主干合入 Unix 新日志/会话索引仅属主可访问（`#70646`）与超长 MCP 返回后保持 stdio 不断开（`#70628`）（详见 OpenAI 专题页）。https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.21
- **`anthropics/claude-code v2.1.358`**（`2026-12-24 11:55 +08:00`）：改进 Windows Git Bash 下 auto mode 对隐式目标 `rm` 命令（如 `cd out && rm -rf *`）的检查（详见 Claude 专题页）。https://github.com/anthropics/claude-code/releases/tag/v2.1.358
- **DSH `0.4.0-alpha.1` 社区故障反馈（待维护者确认）**：Windows 桌面端一天内三次 JS 堆 OOM `exit 134`（https://github.com/deepseek-ai/deepseek-harness/discussions/16511 ）；`run_code` 的 `slice(-2000)` 截断劈开 emoji 代理对触发持续 HTTP 400（https://github.com/deepseek-ai/deepseek-harness/discussions/16532 ）。

---

## 48 小时重点验证精选

### 1. 蚂蚁集团开源 `Agent-Venus`（`125BA6B` / `35BA3B`）与 `arXiv:2612.39625`：内生安全多模态 MoE Agent
- **是什么**：**蚂蚁集团 Venus 团队（`inclusionAI`）** 在 Apache-2.0 协议下开源高效多模态 MoE Agent 家族 **`Agent-Venus`**（256K 上下文，覆盖工具调用、文件、浏览器与桌面控制），包括 **`Agent-Venus-125BA6B`**（基于 `Qwen3.8-Flash-Next`，6B 激活）与 **`Agent-Venus-35BA3B`**（基于 `Qwen4-35B-A3B`，3B 激活）。其技术报告（`arXiv:2612.39625`）采用“三引擎递归自进化”协同演进可验证环境、执行 Harness 与过程审计监督，并在同一套可执行环境上通过意图/证据/权限反事实控制，经三阶段后训练（早期安全暴露、轮次级 loss mask、紧凑安全退火）缓解“过度拒答安全税”。社区 `bartowski` 已在 `12-24` 跟进非官方 GGUF 量化。
- **为什么重要**：作者报告称 `125BA6B` 仅靠 6B 激活参数在 20 项能力基准中的 18 项领先所评基线（并在 12/16 同 Harness 任务上生成 token 减少最高 **61.7%**），`35BA3B` 平均分超过 320B `GLM-5.3-Flash` 与 220B `Hy4-Flash`；在 10 项 Agentic 行为安全子集（ASI*）与本地复现 AA Safety Index v1 上均居所评开源权重首位（**需注意：以上成绩为作者自测报告，暂待独立复核**，详见下方总览图说明）。
- **来源 / 链接**：GitHub（2026-12-24 更新）：https://github.com/inclusionAI/Agent-Venus ；HF 论文页（`2026-12-22`）：https://huggingface.co/papers/2612.39625 ；125B 模型卡：https://huggingface.co/inclusionAI/Agent-Venus-125BA6B ；35B 模型卡：https://huggingface.co/inclusionAI/Agent-Venus-35BA3B ；GGUF 量化（`12-24`）：https://huggingface.co/bartowski/Agent-Venus-35BA3B-GGUF
- **状态**：已核实（官方仓库、模型卡与论文页核实；基准成绩标注为作者自测）。

<figure class="source-image">
  <a href="https://github.com/inclusionAI/Agent-Venus"><img src="https://raw.githubusercontent.com/inclusionAI/Agent-Venus/main/assets/agent-venus-overview.png" alt="inclusionAI 发布的 Agent-Venus-125BA6B 与 35BA3B 开源多模态 MoE Agent 模型安全与能力总览图（涵盖 AA Safety Index 复现、ASI 行为安全及四大 Agent 领域 8 项基准，作者自测数据）" loading="lazy" /></a>
  <figcaption><a href="https://github.com/inclusionAI/Agent-Venus">图片来源：inclusionAI/Agent-Venus（Apache-2.0，作者自测对比，2026-12-24 更新）</a></figcaption>
</figure>

### 2. `yetone/alma` 正式以 MIT 开源（15 小时 1,805 stars）：`herdr` 跨平台 GUI 与内置 Agent Harness
- **是什么**：`avante.nvim` 作者 **`yetone`** 于 `2026-12-24 20:09 +08:00` 在 GitHub 正式开源 **Alma**（MIT 协议，建仓约 15 小时即达 `1,805 stars`；官网显示项目已演进至 **`v0.4.2964`**，非当日从零构建）。它既是连接 **`herdr`** 运行时的跨平台 GUI 客户端，也是独立的本地优先 Agent Harness（支持多厂商模型、Skills、MCP、内置浏览器、本地记忆与 Artifacts）。代码结构涵盖 `desktop-native/`（Go + Mygo 原生桌面）、`electron/`（Node `alma-server` 边车）、推进中的 `server-go/` Go 移植、`ios-native/`（Swift 6 / SwiftUI）、`android-native/`（Kotlin / Compose）及端到端加密中继 `relay-server/`。
- **为什么重要**：将终端里的 **Claude Code、Codex、pi、omp、Antigravity (agy)、OpenCode 与 Grok Build** 统一渲染为结构化对话（等待人工授权/回答的会话自动置顶），并支持手机端公测远程审批与看屏操控，切中了开发者“多 Agent 并发监工 + 移动端介入”的核心痛点。
- **来源 / 链接**：GitHub（2026-12-24）：https://github.com/yetone/alma ；官网（当前版本 `v0.4.2964`）：https://alma.now
- **状态**：已核实（GitHub 仓库元数据与 README 实测；官网展示当前发行版本）。

### 3. MCP / A2A 网关与基础设施安全告警集中爆发：IBM ContextForge、AWS Serverless MCP 与 Certimate
- **是什么**：(1) **IBM ContextForge MCP Gateway（`1.0.0–1.1.2`）** 于 `12-23` 披露多枚高危漏洞，其中 **`CVE-2026-128880`**（CVSS 3.1 **8.1 High**，CWE-639）允许持单团队令牌绕过 A2A 路由作用域、劫持他队 Agent 并窃取上游凭据；**`CVE-2026-133123`**（CVSS 3.1 **8.2 High**）允许缺权调用另一租户的私有 A2A Agent 并冒用其凭据。(2) **AWS Serverless MCP Server（`< 0.2.5`）`CVE-2026-155803`**（NVD `12-21` 登记、Upwind `12-24` 详析）：在开启 README 推荐的 `--allow-write` 时存在模板注入，攻击者若能控制 Agent 处理的外部内容，可诱发创建 IAM 角色等 AWS 资源或修改 CloudFront Function（须升级至 **`0.2.5`**）。(3) 开源证书工具 **Certimate** 于 `12-24` 公开两枚中间人漏洞：**`CVE-2026-159425`**（`< 0.4.41`，CVSS 4.0 **9.1 Critical** / 3.1 7.4 High，Upload 节点禁用 TLS 校验）与 **`CVE-2026-159426`**（`<= 0.4.42`，默认 `ssh.InsecureIgnoreHostKey()`，需手动配置严格主机密钥策略）。
- **为什么重要**：连续两周从 Docker/Google MCP 网关到 `one-mcp`、IBM ContextForge 与 AWS Serverless MCP 的漏洞潮印证了一点：**多租户 MCP/A2A 网关与带写权限的云部署工具已成为权限边界最脆弱的新攻击面**，团队必须按租户隔离上游凭据、默认收紧写权限并及时修补。
- **来源 / 链接**：CVE-2026-128880：https://www.cve.org/CVERecord?id=CVE-2026-128880 ；CVE-2026-133123：https://www.cve.org/CVERecord?id=CVE-2026-133123 ；NVD CVE-2026-155803（`12-21`）：https://nvd.nist.gov/vuln/detail/CVE-2026-155803 ；Upwind（`12-24`）：https://www.upwind.io/blog/threat-post/cve-2026-155803-template-injection-in-aws-serverless-mcp-server-enables-aws-resource-creation ；CVE-2026-159425：https://www.cve.org/CVERecord?id=CVE-2026-159425 ；CVE-2026-159426：https://www.cve.org/CVERecord?id=CVE-2026-159426
- **状态**：已核实（官方 CVE/NVD 记录核对；`CVE-2026-155803` 在 NVD 仍标 `Awaiting Enrichment`，暂未采信非官方 CVSS 向量）。

### 4. `The Harness`（`arXiv:2612.39739`）：代码 → 策略模型 → 大模型三层统一 Harness
- **是什么**：`2026-12-24 02:52 +08:00`（UTC `12-23 18:52`）提交的 37 页研究提出开源平台 **`The Harness`**，旨在用一套配置驱动的 Harness 将冻结权重基础模型转化为任意具身（机器人、桌面、游戏）策略。核心原则是**决策优先级“代码优先 → 学习策略 → 语言模型”**：模型只编写带超时/谓词边界的 Python 程序与事件处理器，调用 SAM 3 或 `XPolicyLab` 托管的 50+ 策略模型与 MCP 工具作为有界技能；只有低层未处理的事件才上报给 LLM，并由固定安全盾（shield）校验所有命令。经验库通过内容哈希在评测前冻结，杜绝评测期作弊。
- **为什么重要**：在 RoboDojo 34 项非 Open 任务（Max 编译技能上限设置）达 **72.12 分（64.58% SR）**；在 **OSWorld** 达 **59.4%**（较纯 GUI 策略 46.4% 提升 **+13.0 pp**）；在未见种子、空背包、零指令 **Minecraft** 挑战中以 **46 分 02 秒、零死亡** 击败末影龙，其反射行为树中位响应仅 **0.001 秒**（对比模型回复 2.25 秒）。这为高实时性 Agent 提供了“慢思考编程序 + 快反射保安全”的清晰蓝图。
- **来源 / 链接**：arXiv（2026-12-24 +08:00）：https://arxiv.org/abs/2612.39739
- **状态**：已核实（arXiv 官方摘要与元数据核对；文中已严谨区分 Fast 消融基线与 Max 上限设置）。

### 5. 腾讯 `HY4.1-Flash`（220B-A12B）登陆 vLLM 官方 Recipes，`Strata v0.2.42` 与 `llama.cpp b13708` 跟进端侧加速
- **是什么**：(1) **vLLM** 于 `2026-12-24` 合入 PR `#77372` 并上线 **`tencent/Hy4.1-flash`** 官方配方（覆盖 8×H200、4×GB200 及昇腾 950DT P4D8 分离部署）。该多模态 MoE 模型含 `220B` 总参 / `12B` 激活、1M 上下文、混合滑动窗口与压缩稀疏注意力、**`127 GB` 驻留主机内存的 Engram 查表嵌入**及 5 层 **DFly** 投机解码草稿（注：需专用 Docker 镜像 `vllm-openai:hy41-flash`，尚无正式 wheel，Hopper 上须设 `VLLM_DISABLED_KERNELS=CutlassW4A8LinearKernel` 规避挂起）。(2) **`Niko1221/Strata v0.2.42`**（引擎 `0.1.94`，`2026-12-25 04:43 +08:00`）零环境变量支持全部 5 档官方 **NemoChonk-Nano-95B-A7B GSQ-RCO** GGUF（23 款 GPU 64K 实测），优化 8–24 GB 显卡专家缓存（最高提速 **2×**）并令 Intel Arc Pro B70 生成最高提速 **4.65×**（100% 无损）。(3) **`llama.cpp b13708`**（`2026-12-25 08:45 +08:00`）为 Intel Xe2 SYCL 后端增加 F16-KV 与重排 `Q8_0` 解码路径。
- **为什么重要**：一方面展示云端长上下文 MoE 正在广泛采用“主机内存 Engram + DFly 投机 + PD 分离”工程套路；另一方面说明消费级 GPU 与 Intel Arc 在 95B 稀疏 MoE 端侧推理上进入实用提速期。
- **来源 / 链接**：vLLM Recipes（`12-24`）：https://recipes.vllm.ai/tencent/Hy4.1-flash ；vLLM PR `#77372`：https://github.com/vllm-project/vllm/pull/77372 ；Strata `v0.2.42`：https://github.com/Niko1221/Strata/releases/tag/v0.2.42 ；llama.cpp `b13708`：https://github.com/ggml-org/llama.cpp/releases/tag/b13708
- **状态**：已核实（官方配方文档与 GitHub PR/Releases）。

### 6. `Rust 1.101.0` 发布与 VectorWare “普通安全 Rust 击败手调 CUDA 18%”
- **是什么**：(1) **Rust 团队**于 `2026-12-24` 发布 **`Rust 1.101.0`**：稳定函数级优化提示 `#[optimize(size/speed/none)]`、Cargo **`trim-paths`** 脱敏构建路径（防泄漏用户名并利好可复现构建）、默认使用系统 `git` CLI 拉取依赖、可配置 `build.profile` / `install.profile` 以及零运行锁开销的 `std::sync::SyncView`。(2) 前一日（`12-23`）**VectorWare** 发文披露将 `std::thread` 映射至 GPU warp、`std::simd` lane 映射至 warp lane：把开源 CPU 库 **`hyalite`** 改为 `portable_simd`（零 `unsafe`、零 CUDA 内建指令），在 GB10（1,629→1,925 GCUPS，**+18%**）、H100（**+16%**）、B200（**+16%**）、L40S（**+6%**）与 A100（**+4%**）全部 5 款 GPU 上超越手调 **CUDASW++ 4.0** 且功耗低 **6%–14%**，CPU 端亦快 3 倍以上。
- **为什么重要**：Rust 已成为 `codex`、`opencode ai-rs`、`inferrax`、`monty` 等新一代 AI Harness 与推理基础设施核心语言；若“通用安全 CPU 代码（Agent 最擅长编写的形态）直接跑赢手写 CUDA 算子”能在后续训练/推理负载上复现，将显著改写算子开发门槛。*局限*：目前 `portable_simd` 仍依赖 Rust nightly，且 VectorWare 尚未公布 LLM 推理/训练内核实测。
- **来源 / 链接**：Rust 1.101.0（`12-24`）：https://blog.rust-lang.org/releases/latest/ ；VectorWare Blog（`12-23`）：https://www.vectorware.com/blog/beating-cuda-with-ordinary-rust/
- **状态**：已核实（官方发布日志与技术博客；基准为厂商公开实验）。

### 7. `Loyal-Puli-1.5-30B`：6.98 GB 三值量化 30B 助手模型与许可证争议
- **是什么**：**LoyalAI** 于 `2026-12-24` 释出基于 Meta **Muse Glimmer 1.5 30B**（Apache-2.0）的三值权重（`-1, 0, +1`）量化模型 **`Loyal-Puli-1.5-30B`**（131K 上下文，仅文本），主权重打包仅 **`6.98 GB`**（较 16-bit `55.74 GB` 缩小 **8 倍**；Mac M5 Max 实测峰值 9.6 GB、约 54 tok/s，H200 峰值 7.4 GB），提供 Apple MLX、CUDA packed 与 GGUF（`TQ1_G` 7.6 GB）多端跑法。同 Harness 作者自测显示其多工具并行调用 `Underdog Tool Bench` 达 **91.0**（原版 92.0，保留 **99%**）、`Underdog Bench` 87.5（保留 **95%**）、`IFEval` 88.2（保留 **94%**）、`HumanEval+` 82.9（保留 **88%**）。
- **为什么重要**：证明三值压缩正在将 30B 级多步工具调用能力塞进 **10 GB 以内端侧内存**；但其权重修改部分采用 **`No Anthropic License v1.0`（NAL）**（禁止 Anthropic 使用或其输出用于改进 Claude，并要求署名为 Powered by Loyal Puli 1.5），在 HN 引发关于“排他性限制是否稀释开源定义及法律可执行性”的激烈辩论。
- **来源 / 链接**：Hugging Face 模型卡（`12-24`）：https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B
- **状态**：已核实（模型卡实测；基准为发布方自测且未获第三方复核）。

### 8. GitHub Copilot for JetBrains（12-24）新增 Cron 自动化与 MCP Elicitation
- **是什么**：**GitHub Changelog** 于 `2026-12-24` 更新 Copilot for JetBrains：引入预览版 **Automations cron 定时触发**与手动终止运行；支持 **MCP elicitation**（MCP 服务端可在工具调用中途在对话内弹出表单或浏览器链接请求用户输入/取消）；新增网络代理 `No proxy for` 排除内网 MCP 主机；允许远程环境双向发起会话（默认开启 `Allow creating new sessions`），且企业策略开启 sandbox 后将自动禁用本地 harness。
- **为什么重要**：代表主流商业 IDE 正式把 **MCP 交互式授权/补参（elicitation）** 与 **定时无人值守 Harness（cron）** 纳入标准工作流，为开源 Harness（如 Qwen Code `v0.31.1` 的 ACP MCP 事件投递）设定了互通基线。
- **来源 / 链接**：GitHub Changelog（`12-24`）：https://blog.github.com/changelog/2026-12-24-automations-cron-trigger-and-more-in-copilot-for-jetbrains/
- **状态**：已核实（官方更新日志）。

---

## GitHub Trending 与近 24 小时新锐仓库

> 注：本轮直采 **GitHub 官方日榜**（Overall / Python / TypeScript），以下星标与日增均为页面实际显示值。**Trending 仅反映当前社区关注热度，不等同于今日首发**。

### 官方日榜快照（`2026-12-25`）
- **综合榜**（https://github.com/trending ）：`stablyai/orca`（TS，210,823 / **`+3,035 stars today`**）、`NVIDIA/NOCA`（Python，12,317 / `+1,669`）、`nextlevelbuilder/ui-ux-pro-max-skill`（Python，170,059 / `+1,251`）、`pingdotgg/t3code`（TS，111,022 / `+1,051`）、`kalil0321/reverse-api-engineer`（Python，10,018 / `+986`）、`google-gemini/demolab`（JS，9,403 / `+560`）、`alibaba/open-code-review`（Go，60,855 / `+444`）、`anthropics/sandbox-runtime`（TS，8,372 / `+435`）、`earendil-works/pi`（TS，129,401 / `+422`）、`anthropics/skills`（Python，211,897 / `+414`）、`fastrepl/anarlog`（Rust，14,185 / `+373`，本地优先 AI 会议记录）、`Thysrael/Horizon`（Python，16,954 / `+361`）、`google/skills`（Python，27,454 / `+267`）、`pydantic/monty`（Rust，9,863 / `+118`，面向 AI 代码的 Rust Python 沙箱）、`BerriAI/litellm`（Python，65,781 / `+75`）。
- **Python 榜**（https://github.com/trending/python ）：除重叠项外可见 `HKUDS/Vibe-Trading`（43,386 / `+485`）、`Shubhamsaboo/awesome-llm-apps`（149,271 / `+171`）、`OpenBMB/VoxCPM`（44,613 / `+104`）、`docling-project/docling`（72,406 / `+47`）、`wanshuiyin/Auto-claude-code-research-in-sleep`（21,295 / `+43`）、`sgl-project/sglang-omni`（2,419 / `+37`）、`confident-ai/deepeval`（20,466 / `+18`）。
- **TypeScript 榜**（https://github.com/trending/typescript ）：除重叠项外可见 `earendil-works/pi`（129,055 / `+526`）、`vercel-labs/skills`（44,866 / `+141`）、`n8n-io/n8n`（215,219 / `+139`）、`anthropics/claude-code`（160,266 / `+138`）、`onlook-dev/onlook`（28,588 / `+85`）、`appwrite/appwrite`（59,268 / `+34`）、`vercel-labs/zerolang`（6,024 / `+16`）。

### 近 24 小时值得关注的开源版本（`gh api` 实测）
- **`vercel-labs/zerolang v0.18.0`**（`2026-12-25 05:45 +08:00`，`6,045 stars`）：面向 Agent 生成机器码的工具链，`zero run-leaf` 支持批处理，且 `verify`/`run`/`lint`/`catalog`/`observe` 等全系命令新增 `--compact` JSON 输出。https://github.com/vercel-labs/zerolang/releases/tag/v0.18.0
- **`Thysrael/Horizon v2.0.0`**（`2026-12-24 15:45 +08:00`，`17,085 stars`）：开源 AI 新闻雷达发布 2.0，用 Markdown/JSON 文件夹构成的 **Processing Profiles** 替代单一硬编码评分/摘要提示词管线（破坏性配置变更）。https://github.com/Thysrael/Horizon/releases/tag/v2.0.0
- **`Comfy-Org/ComfyUI v0.50.0` & `PR #18610 (SDForcer)`**（`12-24 07:44 / 09:53 +08:00`）：`v0.50.0` 优化常驻量化权重 GEMM、合入 Qwen DFlash M8/M16 解码与 Kandinsky ImageSR 2.0；次日 `PR #18610` 合入图生 3D 模型 **SDForcer**。Release：https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.50.0 ；PR：https://github.com/Comfy-Org/ComfyUI/pull/18610
- **`PycKamil/skyfall v0.3.3`**（`2026-12-25 06:12 +08:00`，`2,682 stars`）：本地 macOS Computer-Use Agent 将语音模型拆出独立 `skyfall-models` 仓，修复 `0.3.2` 应用内更新解析失败与 Parakeet 校验错误。https://github.com/PycKamil/skyfall/releases/tag/v0.3.3
- *仓库卫生过滤*：`gh api` `created:>2026-12-18 stars:>250` 检索可见多款疑似刷星/越狱/成人推广或灰色仓（如 `cvhris144/uncensored-ai-photo-video-generators`、`vunokfertoas/codex-jailbreak`、`zeeekh35k/deepseek-pojia`、`ichioda/captain` 验证码破解器等），按规范均不予推荐。

---

## Hacker News 讨论

- **`Show HN: Tracking HN sentiment on AI labs and their models`**（快照 **`486 points / 241 comments`**，`12-24` 更新）：Adrian Krebs 用分类器统计 2023–2026 年 HN 净情绪（正向占比减负向占比）。**`2026-12` OpenAI 与 Anthropic 均跌至 `-34`**，DeepSeek 为 **`+4`**、Qwen `-2`、Mistral `0`；但模型口碑普遍高于厂商本身（`DeepSeek V4.1 Flash 1214` **`+73`** / 171 评，`Gemini Helium` `+66`，`Mistral 5` `+65`，`Claude Opus 5.5` `+55`；新发的 **`Opus 5.6` 暂为 `-8`** / 177 评，较 Opus 5.5 跌 63 点）。评论区提醒关注分类器误差与样本期（前 45 天仍波动）。博客：https://www.adriankrebs.ch/hn-lab-sentiment/
- **`Beating optimized CUDA with ordinary Rust`**（**`415 points / 152 comments`**）：讨论集中于 Rust `portable_simd` 仍停留 nightly 与 C++26 `std::simd` 标准化的进度差异，有读者实测 C++26 版校验和一致、耗时 5.0–5.2s 略快于 Rust 5.2–5.8s。https://news.ycombinator.com/item?id=51025260
- **`Show HN: Inferrax – Rust and Metal 4.1 LLM engine running 95B MoE in 23 GiB`**（升至 **`334 points / 108 comments`**）：围绕有界 SLRU 专家池、0.8 ms 路由预判重叠磁盘 I/O 与多检查点前缀缓存持续发酵。https://news.ycombinator.com/item?id=51022963
- **`Ask HN: What is your experience with DeepSeek harness?`**（升至 **`226 points / 131 comments`**）：继续聚焦 DSH Web 远程使用、Incus 容器隔离与默认遥测顾虑。https://news.ycombinator.com/item?id=51021542
- **`Rust 1.101`**（**`179 points / 34 comments`**）：热议函数级优化标注与“Agent 时代是否会催生更多项目专属语言”。https://news.ycombinator.com/item?id=51037898
- **`Loyal Puli 1.5`**（`12-24`）：部分评论关注 24 GB M5 MacBook Air 端侧可用性，更多争议集中于 `No Anthropic License v1.0` 对开源生态的影响及网站风格。https://news.ycombinator.com/item?id=51037432
- **`Ask HN: Is leasing Apple Studio M5 Ultra 256GB RAM the best AI subscription?`**（`/ask` 快照 **`119 points / 121 comments`**）：在多轮厂商护栏争议（同榜 `Ask HN: Where did you move to from Claude Code` 达 **1,390 pts / 557 comments**）背景下，开发者开始算账本地大内存硬件租赁性价比。https://news.ycombinator.com/ask
- **其余 AI / Agent Show HN 速览**：`1.15 MB prompt injection model in TypeScript (0.15ms)`（`11 pts / 2 comments`，https://news.ycombinator.com/item?id=51039292 ）；`Oncebitten – helps agents learn from errors and corrections`（`4 pts / 3 comments`，https://news.ycombinator.com/item?id=51039128 ）；`public decision model over DNS`（`2 pts / 0 comments`，https://news.ycombinator.com/item?id=51042740 ）；以及讨论“Agent 时代是否还要人眼看 diff”的 Thoughtworks 闭门会笔记帖（https://news.ycombinator.com/item?id=51034665 ）。

---

## 论文与研究

> 本批核心论文均核验自 **Hugging Face Daily Papers `2026-12-24` 榜单**（https://huggingface.co/papers/date/2026-12-24 ）及 arXiv。

- **`WebsiteBench: Can AI Agents Rebuild Websites Through Browser Exploration?`**（`arXiv:2612.39766`，论文页标 `12-22` 发布，`12-24` 登顶 HF Daily Papers，199 赞）：NAIL-Group / TIGER-Lab 推出 70 个专家审查全栈网站与 **46,916 条隐藏测试**（16 小时无源码浏览器探索 + 视觉 SSIM ≥ 0.99 校验）。8 款前沿模型总通过率仅 **7.3%–26.1%**：冠军 Claude Opus 5.5 单页 HTTP 响应（T1）达 **71.2%**，但交互浏览器流（T2）骤降至 **21.8%**；61.5% 失败用例从未被探索到，**89.7% 已被探索的有状态流依然实现失败**，且 6/8 模型在 16 小时预算下不到 5 小时就提前自称完成。论文：https://huggingface.co/papers/2612.39766 ；数据集（`[较旧背景]`，11-07 公开）：https://huggingface.co/datasets/TIGER-Lab/WebsiteBench
- **`Learning What to Remember: Dedicated Memory Writers for Long-Term AI Agents`**（`arXiv:2612.37536`，12-21 发布，12-24 入榜 HF Daily Papers）：**MemoraX AI** 基于 `Qwen3.5-9B` 用 SFT + 双阶段 RL 训练专用五字段结构化记忆写入器 **`MemoraX W1`**。Efficient Writer 相比 Quality Writer 减少 **52.1%** 序列化记忆 token（内部三集均分仅降 3.13），两者联手在全部 8 项公开基准拿到最高分。https://huggingface.co/papers/2612.37536
- **`Memory as Program: Should Agents Run Their Experience Instead of Rereading It?`**（`arXiv:2612.38570`，**ICLR 2027 录用**，12-24）：**MemAP** 把累积经验变成可执行约束与动作估值程序而非塞回上下文重读。在 **WebArena** 达 **61.9%**（GPT-4o）/ **68.7%**（GPT-5），大规模记忆检索 Hit@5 为 A-MEM 两倍；消融显示“执行经验”较“上下文复用”高出 **28.8 pp**。https://huggingface.co/papers/2612.38570
- **`Asynchronous RL Done Right: Balance the Nodes Before Bounding Staleness`**（`arXiv:2612.39594`，12-24）：**NVIDIA** 系统分析分离式异步 RL 队列：陈旧度受 `train:rollout` 节点比主导，先平衡节点比再设上限 `W_max` 可令 300 步耗时缩减 **1.70–2.11×**、同 GPU 预算达目标 AIME 精度提速 **1.47–2.24×**；59 次实验中全部 8 次训练崩溃都出现在陈旧度 > 15 的 train-bound 配置。https://huggingface.co/papers/2612.39594
- **`Polyphase Looped Language Models`**（`arXiv:2612.39608`，12-22 发布，12-24 入榜）：**Georgia Tech** 继 GLM-5.4 与 Dory2.0 之后推进循环架构——在单次前向中用相位正弦嵌入并行计算 K 个邻近潜状态并平均输出分布，140M–1.3B 全面优于同规模 Parcae 且无需额外稳定技巧。https://huggingface.co/papers/2612.39608
- **`Sandswap: Compute-Disk Decoupled tinyVM Pooling for Millisecond AI Agent Sandboxes`**（`arXiv:2612.29884`，12-22 发布，12-24 入榜）：以常驻无状态 tinyVM 池 + `virtio-fs` 热插拔 SandFS 替代重型 microVM 恢复（~500 ms），热网关 P95 **0.88–0.96 ms**、单机每秒复用最高 183 次，Claude Code 实测平均每工具调用开销仅 **1.37 ms**。https://huggingface.co/papers/2612.29884
- **`Session Master Kit: Running a Long-Lived Autonomous Loop`**（`arXiv:2612.39690`，12-24）：单长寿命主会话 + 多厂商 worker + 仅追加账本与交接前禁压缩 Hook。单开发者四项目完成 `1,409/1,498` 任务，主会话平均请求上下文从 **~380k 降至 185k tokens**，独立审阅 Agent 在首轮检出 331 个潜在缺陷/缺测。https://huggingface.co/papers/2612.39690
- **`Imagining: Text-Only Training for Streaming Omni-Modal Interaction`**（`arXiv:2612.38500`，12-24）：**补齐昨日“日期未确认”项！** Qwen 团队仅用 36,000 条纯文本对话让模型“想象”多模态流并学习沉默/主动回复时机，推理时移除提示直接接原音视频编码器，微调 Qwen3-Omni 后在 6 项流式全模态基准中 5 项胜出四款开源基线。https://huggingface.co/papers/2612.38500
- **`VE-Coder`（`arXiv:2612.36125`）与 `Agentic Robotic Ultrasound`（`arXiv:2612.37225`）**：均提交于 `12-22`，分别展示通用 Coding Agent 在视频编辑（配合 Codex 在 CoVEBench/IVEBench 提升 **11–16 分**，https://arxiv.org/abs/2612.36125 ）与无微调壳访问控制机械臂超声扫描（15 次独立运行完成 12 次，**80%**，https://arxiv.org/abs/2612.37225 ）上的跨领域泛化。

---

## 旧文回热

> 本轮对 HN `/show`、`/ask` 及近期搜索快照的核查中，**未发现原始发布超 7 天且在过去 24 小时有已核实 HN 互动数的 AI / Agent 旧文回热案例**；按规则不予编造，后续窗口若捕获具体帖子再补充。

---

## 日期未确认

- **`Alma Official Site (v0.4.2964)`**：GitHub 仓库确认 `2026-12-24` 创建开源，但官网未标明 `v0.4.2964` 二进制首次发布日期。
- **`Show HN` 三项轻原型**（`51039292` `1.15 MB prompt injection model`、`51039128` `Oncebitten`、`51042740` `fastdecisions.dev`）：仅通过 HN 帖子确认讨论时间，对应 GitHub 仓库的建仓与最新提交日期未单独抓取。
- **`ComfyUI PR #18610 (SDForcer)`**：PR 合入时间已确认（`2026-12-24 09:53 +08:00`），但其上游 `SDForcer` 模型/论文首发时间本轮未独立验证。
- **`Notes from the Thoughtworks Future of Software Development Retreat`**（HN `51034665`）：检索仅见到 Thoughtworks `2026-02`（犹他）与 `2026-06`（瑞士）闭门会及 `2026-12` 印度场次页面，该 HN 讨论所引博客的原始发布日期未单独核验。
- **`CVE-2026-155803`（AWS Serverless MCP Server）精确 CVSS 评分**：NVD 仍处于 `Awaiting Enrichment` 状态，第三方（Cloudflare Radar）标注 `8.4 High`，暂未获官方向量确认。
- **`DSH 0.4.0-alpha.1` 两则社区 Bug 讨论（`#16511`、`#16532`）**：报告时间已核实，根因与修复计划尚待维护者确认。

---

## 观察池

- **`[较旧背景]` `ServiceNow CVE-2026-138442`（12-25 KEV 限期）与 `LiteLLM GHSA-6g5v-v6mm-qqfv`（12-18）**：**KubioSec** `12-24` 周报汇总了近期 AI/MCP/RAG 安全脉络并提醒 `CVE-2026-138442` 联邦修复截止期为 `2026-12-25`（https://www.kubiosec.tech/blog/2026-12-24-AI-Security-Roundup ）。
- **`[较旧背景]` `DAY50`（`github.com/day50-dev`）**：旗下 `unrefuse`（Pi/Claude Code/OpenCode 遇拒自动切换模型插件，HN Show 帖约 2 天前，143 pts / 27 comments）与 `capit`（OpenRouter 限额守卫）值得关注（https://github.com/day50-dev ）。
- **`[观察池]` Simon Willison（`12-24`）推介 `dbshare.town`**：Datasette Advent Day 24 介绍 Alex Garcia 基于 AT Protocol 与 Datasette Lite 的无自托管 SQLite 分享方案（https://simonwillison.net/2026/Dec/24/dbshare-town/ ）。
- **`[观察池]` Zscaler 披露 AI 辅助安卓木马 `BTMOB`**：Help Net Security（`12-24`）报道样本查询外部服务枚举 DeepSeek 等模型与设备管理接口，属安全邻近信号（https://www.helpnetsecurity.com/2026/12/24/zscaler-ai-powered-android-malware-report/ ）。
- **`[观察池]` `Mat3ra Release 2026.12.24` 上线材料计算 MCP Server**：同步推出 Claude 与 Google Antigravity 插件（https://mat3ra.com/news-and-blog-posts/release-2026-12-24 ）。
- **`[观察池]` Ostorlab 对 Certimate `CVE-2026-159425/159426` 的中文排查指南**（`12-24`）：补充了源码标签核对与 SSH 策略加固步骤（https://blog.ostorlab.co/zh/certimate-mitm-flaws-leak-private-keys-cve-2026-159425.html ）。
- **`[观察池]` DeepSeek 网页年访问量二手报道（TechNode `12-24`）**：引述截至 2026-10 的 12 个月访问达 29.6 亿次（+40.6%），属行业流量背景（https://technode.com/2026/12/24/deepseek-draws-nearly-3-billion-web-visits-as-traffic-surpasses-its-breakout-peak/ ）。
- **`[观察池]` HF 社区博客《Two Programs, One Video. Can You Tell Who Wrote the Code?》**（BreadStudio，`12-24`）：仅在列表页可见，正文未单独抓取（https://huggingface.co/blog ）。

---

## 来源链接

- [inclusionAI/Agent-Venus (GitHub)](https://github.com/inclusionAI/Agent-Venus) — GitHub (inclusionAI / Ant Group)（2026-12-24 14:00 +08:00）
- [Agent-Venus: Advancing the Capability-Safety Frontier in Efficient Agentic Intelligence](https://huggingface.co/papers/2612.39625) — Hugging Face Papers (arXiv:2612.39625)（2026-12-22）
- [inclusionAI/Agent-Venus-125BA6B Model Card](https://huggingface.co/inclusionAI/Agent-Venus-125BA6B) — Hugging Face (inclusionAI)（2026-12-23）
- [inclusionAI/Agent-Venus-35BA3B Model Card](https://huggingface.co/inclusionAI/Agent-Venus-35BA3B) — Hugging Face (inclusionAI)（2026-12-23）
- [bartowski/Agent-Venus-35BA3B-GGUF](https://huggingface.co/bartowski/Agent-Venus-35BA3B-GGUF) — Hugging Face (bartowski)（2026-12-24）
- [yetone/alma (GitHub)](https://github.com/yetone/alma) — GitHub (yetone)（2026-12-24 20:09 +08:00）
- [Alma Official Site (v0.4.2964)](https://alma.now) — Alma Official Site（日期未确认）
- [CVE-2026-128880 — IBM ContextForge MCP Gateway Authorization Bypass](https://www.cve.org/CVERecord?id=CVE-2026-128880) — CVE.org (IBM CNA)（2026-12-23）
- [CVE-2026-133123 — IBM ContextForge Cross-Tenant A2A Invocation](https://www.cve.org/CVERecord?id=CVE-2026-133123) — CVE.org (IBM CNA)（2026-12-23）
- [CVE-2026-155803 — AWS Serverless MCP Server Template Injection](https://nvd.nist.gov/vuln/detail/CVE-2026-155803) — NVD (NIST)（2026-12-21）
- [CVE-2026-155803 Analysis — Upwind Threat Post](https://www.upwind.io/blog/threat-post/cve-2026-155803-template-injection-in-aws-serverless-mcp-server-enables-aws-resource-creation) — Upwind Security Blog（2026-12-24）
- [CVE-2026-159425 — Certimate Improper Certificate Validation](https://www.cve.org/CVERecord?id=CVE-2026-159425) — CVE.org (VulnCheck CNA)（2026-12-24）
- [CVE-2026-159426 — Certimate Missing SSH Host Key Verification](https://www.cve.org/CVERecord?id=CVE-2026-159426) — CVE.org (VulnCheck CNA)（2026-12-24）
- [The Harness: One Agent Harness for Anything that Acts](https://arxiv.org/abs/2612.39739) — arXiv (cs.AI)（2026-12-24 02:52 +08:00）
- [tencent/Hy4.1-flash — vLLM Recipes](https://recipes.vllm.ai/tencent/Hy4.1-flash) — vLLM Recipes（2026-12-24）
- [vllm-project/vllm PR #77372: [Recipe] Add HY4.1 Flash](https://github.com/vllm-project/vllm/pull/77372) — GitHub (vllm-project/vllm)（2026-12-24 12:36 +08:00）
- [Niko1221/Strata Release v0.2.42](https://github.com/Niko1221/Strata/releases/tag/v0.2.42) — GitHub (Niko1221/Strata)（2026-12-25 04:43 +08:00）
- [ggml-org/llama.cpp Release b13708](https://github.com/ggml-org/llama.cpp/releases/tag/b13708) — GitHub (ggml-org/llama.cpp)（2026-12-25 08:45 +08:00）
- [Announcing Rust 1.101.0](https://blog.rust-lang.org/releases/latest/) — Rust Official Blog（2026-12-24）
- [Beating optimized CUDA by 18% with ordinary Rust](https://www.vectorware.com/blog/beating-cuda-with-ordinary-rust/) — VectorWare Blog（2026-12-23）
- [LoyalAI/Loyal-Puli-1.5-30B Model Card](https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B) — Hugging Face (LoyalAI)（2026-12-24）
- [Automations cron trigger and more in Copilot for JetBrains](https://blog.github.com/changelog/2026-12-24-automations-cron-trigger-and-more-in-copilot-for-jetbrains/) — GitHub Changelog（2026-12-24）
- [QwenLM/qwen-code Release v0.31.1](https://github.com/QwenLM/qwen-code/releases/tag/v0.31.1) — GitHub (QwenLM/qwen-code)（2026-12-24 16:30 +08:00）
- [NousResearch/hermes-agent Release v1.1.1](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.1) — GitHub (NousResearch/hermes-agent)（2026-12-25 04:49 +08:00）
- [OpenHands/OpenHands Release v1.60.0](https://github.com/OpenHands/OpenHands/releases/tag/v1.60.0) — GitHub (OpenHands/OpenHands)（2026-12-24 19:55 +08:00）
- [can1357/oh-my-pi Release v19.8.14](https://github.com/can1357/oh-my-pi/releases/tag/v19.8.14) — GitHub (can1357/oh-my-pi)（2026-12-24 12:57 +08:00）
- [stablyai/orca Release v1.4.322](https://github.com/stablyai/orca/releases/tag/v1.4.322) — GitHub (stablyai/orca)（2026-12-24 23:06 +08:00）
- [trycua/cua Release lume-v0.11.5](https://github.com/trycua/cua/releases/tag/lume-v0.11.5) — GitHub (trycua/cua)（2026-12-25 03:42 +08:00）
- [openai/openai-agents-python Release v0.30.0](https://github.com/openai/openai-agents-python/releases/tag/v0.30.0) — GitHub (openai/openai-agents-python)（2026-12-24 16:30 +08:00）
- [BerriAI/litellm Release v1.115.1](https://github.com/BerriAI/litellm/releases/tag/v1.115.1) — GitHub (BerriAI/litellm)（2026-12-25 10:10 +08:00）
- [ag-ui-protocol/ag-ui release/2026-12-24 (@ag-ui/client 1.0.8)](https://github.com/ag-ui-protocol/ag-ui/releases/tag/release/2026-12-24) — GitHub (ag-ui-protocol/ag-ui)（2026-12-25 01:51 +08:00）
- [openai/codex Release rust-v0.181.0-alpha.21](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.21) — GitHub (openai/codex)（2026-12-25 09:41 +08:00）
- [anthropics/claude-code Release v2.1.358](https://github.com/anthropics/claude-code/releases/tag/v2.1.358) — GitHub (anthropics/claude-code)（2026-12-24 11:55 +08:00）
- [anomalyco/opencode commit fd72b12 (ai-rs xai-responses)](https://github.com/anomalyco/opencode/commit/fd72b12) — GitHub (anomalyco/opencode)（2026-12-25 11:00 +08:00）
- [earendil-works/pi commit cd9c7cd (pi-roam)](https://github.com/earendil-works/pi/commit/cd9c7cd) — GitHub (earendil-works/pi)（2026-12-25 10:31 +08:00）
- [GitHub Trending (Overall)](https://github.com/trending) — GitHub Trending（2026-12-25）
- [GitHub Trending Python](https://github.com/trending/python) — GitHub Trending（2026-12-25）
- [GitHub Trending TypeScript](https://github.com/trending/typescript) — GitHub Trending（2026-12-25）
- [vercel-labs/zerolang Release v0.18.0](https://github.com/vercel-labs/zerolang/releases/tag/v0.18.0) — GitHub (vercel-labs/zerolang)（2026-12-25 05:45 +08:00）
- [Thysrael/Horizon Release v2.0.0](https://github.com/Thysrael/Horizon/releases/tag/v2.0.0) — GitHub (Thysrael/Horizon)（2026-12-24 15:45 +08:00）
- [Comfy-Org/ComfyUI Release v0.50.0](https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.50.0) — GitHub (Comfy-Org/ComfyUI)（2026-12-24 07:44 +08:00）
- [Comfy-Org/ComfyUI PR #18610: feat: Support SDForcer](https://github.com/Comfy-Org/ComfyUI/pull/18610) — GitHub (Comfy-Org/ComfyUI)（2026-12-24 09:53 +08:00）
- [PycKamil/skyfall Release v0.3.3](https://github.com/PycKamil/skyfall/releases/tag/v0.3.3) — GitHub (PycKamil/skyfall)（2026-12-25 06:12 +08:00）
- [DSH Discussion #16511: Windows Desktop Host JS heap OOM](https://github.com/deepseek-ai/deepseek-harness/discussions/16511) — GitHub Discussions (deepseek-harness)（2026-12-24 21:46 +08:00）
- [DSH Discussion #16532: run_code slice(-2000) lone surrogate 400](https://github.com/deepseek-ai/deepseek-harness/discussions/16532) — GitHub Discussions (deepseek-harness)（2026-12-25 08:54 +08:00）
- [Show HN: Tracking HN sentiment on AI labs and their models](https://www.adriankrebs.ch/hn-lab-sentiment/) — Adrian Krebs Blog / HN（2026-12-24）
- [HN: Ask HN: What is your experience with DeepSeek harness?](https://news.ycombinator.com/item?id=51021542) — Hacker News（2026-12-24）
- [HN: Show HN: Inferrax (Rust + Metal 4.1 95B MoE)](https://news.ycombinator.com/item?id=51022963) — Hacker News（2026-12-24）
- [HN: Beating optimized CUDA with ordinary Rust](https://news.ycombinator.com/item?id=51025260) — Hacker News（2026-12-23）
- [HN: Rust 1.101](https://news.ycombinator.com/item?id=51037898) — Hacker News（2026-12-24）
- [HN: Loyal Puli 1.5](https://news.ycombinator.com/item?id=51037432) — Hacker News（2026-12-24）
- [HN Ask Page (Apple Studio M5 Ultra leasing)](https://news.ycombinator.com/ask) — Hacker News（2026-12-25）
- [HN Show: 1.15 MB prompt injection model in TypeScript](https://news.ycombinator.com/item?id=51039292) — Hacker News（2026-12-24）
- [HN Show: Oncebitten (agents learn from errors)](https://news.ycombinator.com/item?id=51039128) — Hacker News（2026-12-24）
- [HN Show: public decision model over DNS](https://news.ycombinator.com/item?id=51042740) — Hacker News（2026-12-24）
- [HN: Notes from the Thoughtworks Future of Software Development Retreat](https://news.ycombinator.com/item?id=51034665) — Hacker News（2026-12-24）
- [Hugging Face Daily Papers (2026-12-24)](https://huggingface.co/papers/date/2026-12-24) — Hugging Face Daily Papers（2026-12-24）
- [WebsiteBench: Can AI Agents Rebuild Websites Through Browser Exploration?](https://huggingface.co/papers/2612.39766) — Hugging Face Papers (arXiv:2612.39766)（2026-12-22）
- [TIGER-Lab/WebsiteBench Dataset (Hugging Face)](https://huggingface.co/datasets/TIGER-Lab/WebsiteBench) — Hugging Face Datasets（2026-11-07）
- [Learning What to Remember: Dedicated Memory Writers for Long-Term AI Agents](https://huggingface.co/papers/2612.37536) — Hugging Face Papers (arXiv:2612.37536)（2026-12-21）
- [Polyphase Looped Language Models](https://huggingface.co/papers/2612.39608) — Hugging Face Papers (arXiv:2612.39608)（2026-12-22）
- [Sandswap: Compute-Disk Decoupled tinyVM Pooling for Millisecond AI Agent Sandboxes](https://huggingface.co/papers/2612.29884) — Hugging Face Papers (arXiv:2612.29884)（2026-12-22）
- [Asynchronous RL Done Right: Balance the Nodes Before Bounding Staleness](https://huggingface.co/papers/2612.39594) — Hugging Face Papers (arXiv:2612.39594)（2026-12-24）
- [Memory as Program: Should Agents Run Their Experience Instead of Rereading It?](https://huggingface.co/papers/2612.38570) — Hugging Face Papers (arXiv:2612.38570)（2026-12-24）
- [Session Master Kit: Running a Long-Lived Autonomous Loop](https://huggingface.co/papers/2612.39690) — Hugging Face Papers (arXiv:2612.39690)（2026-12-24）
- [Imagining: Text-Only Training for Streaming Omni-Modal Interaction](https://huggingface.co/papers/2612.38500) — Hugging Face Papers (arXiv:2612.38500)（2026-12-24）
- [VE-Coder: Harnessing Coding Agents for Video Editing](https://arxiv.org/abs/2612.36125) — arXiv (cs.AI)（2026-12-22）
- [Agentic Robotic Ultrasound with an LLM Coding Agent](https://arxiv.org/abs/2612.37225) — arXiv (cs.AI)（2026-12-22）
- [LLM, MCP, RAG, and Agentic Vulnerabilities (December 24, 2026)](https://www.kubiosec.tech/blog/2026-12-24-AI-Security-Roundup) — KubioSec Blog（2026-12-24）
- [Sharing SQLite databases with others on dbshare.town (Datasette Advent Day 24)](https://simonwillison.net/2026/Dec/24/dbshare-town/) — Simon Willison's Weblog（2026-12-24）
- [DAY50 (GitHub — unrefuse, capit, Petsitter)](https://github.com/day50-dev) — GitHub (day50-dev)（日期未确认）
- [Zscaler AI-Powered Android Malware Report (BTMOB)](https://www.helpnetsecurity.com/2026/12/24/zscaler-ai-powered-android-malware-report/) — Help Net Security（2026-12-24）
- [Mat3ra Release 2026.12.24 (MCP Server)](https://mat3ra.com/news-and-blog-posts/release-2026-12-24) — Mat3ra（2026-12-24）
- [Certimate MitM 漏洞解析（Ostorlab）](https://blog.ostorlab.co/zh/certimate-mitm-flaws-leak-private-keys-cve-2026-159425.html) — Ostorlab Blog（2026-12-24）
- [DeepSeek draws nearly 3 billion web visits](https://technode.com/2026/12/24/deepseek-draws-nearly-3-billion-web-visits-as-traffic-surpasses-its-breakout-peak/) — TechNode（2026-12-24）
- [Hugging Face Blog (BreadStudio post listing)](https://huggingface.co/blog) — Hugging Face Blog（2026-12-24）

---

## 采集状态

- **窗口时间**：`2026-12-24 11:00 +08:00` 至 `2026-12-25 11:00 +08:00`（48 小时精选自 `2026-12-23 11:00 +08:00` 起）
- **初始候选数量**：`146`
- **保留来源数量**：`76`
- **是否执行二次补搜**：是（`secondPass: true`）

### 已检查来源

- Tier 1 (gh api): cline/cline（无新增）, badlogic/pi-mono -> earendil-works/pi（45 提交，无新 release）, deepseek-ai/deepseek-harness（主干无新增，核查 discussions #16511/#16532）
- Tier 2 (gh api): anomalyco/opencode（49 提交，无新 release）, Aider-AI/aider（无新增）, continuedev/continue（主干无新增）, RooCodeInc/Roo-Code（archived=true）
- Extra harnesses & MCP (gh api): openai/codex (rust-v0.181.0-alpha.21), anthropics/claude-code (v2.1.358), QwenLM/qwen-code (v0.31.1), google-gemini/gemini-cli, OpenHands/OpenHands (v1.60.0), NousResearch/hermes-agent (v1.1.1), can1357/oh-my-pi (v19.8.14), stablyai/orca (v1.4.322), NVIDIA/NOCA, trycua/cua (lume-v0.11.5, cua-sdk-v0.35.0, cua-spaces-v0.45.1), harbor-framework/harbor, langchain-ai/deepagents, langchain-ai/langgraph, modelcontextprotocol/modelcontextprotocol, typescript-sdk, python-sdk, BerriAI/litellm (v1.115.1, v1.114.3), pydantic/pydantic-ai, ag-ui-protocol/ag-ui (release/2026-12-24), microsoft/agent-framework, crewAIInc/crewAI, google/adk-python, openai/openai-agents-python (v0.30.0), mastra-ai/mastra
- Inference, frameworks & new repos (gh api): vllm-project/vllm (PR #77372, #73534), sgl-project/sglang, ggml-org/llama.cpp (b13708), Niko1221/Strata (v0.2.42), erfanzar/inferrax, modelscope/ms-swift, huggingface/transformers, milvus-io/pymilvus, apple/container, openhackai/OpenHack, PycKamil/skyfall (v0.3.3), google/GNM, yetone/alma, vercel-labs/zerolang (v0.18.0), fastrepl/anarlog, pingdotgg/t3code, anthropics/sandbox-runtime, pydantic/monty, sgl-project/sglang-omni, HKUDS/Vibe-Trading, kalil0321/reverse-api-engineer, google-gemini/demolab, Thysrael/Horizon (v2.0.0), Comfy-Org/ComfyUI (v0.50.0, PR #18610), inclusionAI/Agent-Venus, TIGER-AI-Lab/WebsiteBench, MemoryAsProgram/MemAP-code
- GitHub repo search via gh api (created:>2026-12-18, stars:>250, top 30)
- GitHub Trending official daily pages (google:browse): Overall, Python, TypeScript
- Hugging Face Daily Papers (date/2026-12-24), Blog, Model Cards (inclusionAI/Agent-Venus-125BA6B, 35BA3B, bartowski GGUF, LoyalAI/Loyal-Puli-1.5-30B), Datasets (TIGER-Lab/WebsiteBench)
- arXiv (2612.39739, 2612.36125, 2612.37225; HF-hosted 2612.39625, 2612.39766, 2612.37536, 2612.39608, 2612.29884, 2612.39594, 2612.38570, 2612.39690, 2612.38500)
- Hacker News (google:browse /show, /ask; google_search item snapshots: 51021542, 51022963, 51025260, 51037898, 51037432, 51039292, 51039128, 51042740, 51034665, 51026332)
- Engineering blogs & changelogs: Rust Blog (1.101.0), VectorWare Blog, GitHub Changelog (Copilot for JetBrains), vLLM Recipes (tencent/Hy4.1-flash), Alma Official Site, Adrian Krebs Blog, Simon Willison Weblog, Mat3ra
- Security databases & advisories: CVE.org (CVE-2026-128880, 133123, 159425, 159426), NVD (CVE-2026-155803), Upwind Blog, Ostorlab Blog, KubioSec AI Security Roundup, Help Net Security

### 失败 / 受限来源

- 沙箱 curl 无外网 DNS（exit 6）：无法直连 hn.algolia.com/api/v1 或对非 GitHub 图片做 HTTP HEAD 复测；主图已通过 gh api 直取 inclusionAI/Agent-Venus 官方仓库 PNG 核验（584,604 bytes，2600×1206）
- google:browse 拒绝访问 https://news.ycombinator.com/ 首页、https://huggingface.co/papers/date/2026-12-25、https://arxiv.org/abs/2612.39625 与 CVE-2026-130559 单页，已改用 /show、/ask、HF 论文页与 google_search 补采
- google_search 查询部分 2612.39xxx arXiv 单页无索引，故优先采用 HF Papers 页面与 arXiv HTML 摘要核实
- simonwillison.net/2026/Dec/24/dbshare-town/ 在多 URL browse 中被截断，摘要依搜索快照核实并列入观察池
- NVD 对 CVE-2026-155803 尚在 Awaiting Enrichment 阶段，Cloudflare Radar 标注 8.4 High 尚未独立复核 CVSS 向量

---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-07T00:00:00+08:00"
updatedAt: "2026-12-07T11:10:09+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "Qwen Code v0.29.5"
featuredUrl: "https://github.com/QwenLM/qwen-code/releases/tag/v0.29.5"
featuredSummary: "新增会话级 QuickJS JavaScript REPL 工具模式、Hosted Agent 无网只读 Shell 隔离、fail-closed MCP 信任策略、Rust 多线程会话剪枝与检索加速，以及托管 Harness 租约与排空恢复修复。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-06 23:11 +08:00"
featuredTags: ["Coding Agent","Harness","Sandbox","MCP","Open Source"]
featuredImage: "https://opengraph.githubassets.com/1/QwenLM/qwen-code"
featuredImageAlt: "Qwen Code GitHub 仓库的 OpenGraph 项目预览图"
featuredImageCaption: "图片来源：Qwen Code 官方 GitHub 仓库"
tags:
  - "观察池"
  - "较旧背景"
  - "旧文回热"
  - "邻近信号"
  - "日期未确认"
  - "未证实传闻"
  - "A2A"
  - "Agent"
  - "AI"
  - "AI Infrastructure"
  - "Apple Silicon"
  - "Benchmark"
  - "Blackwell"
  - "CLI"
  - "Code Optimization"
  - "Code Review"
  - "Coding Agent"
  - "DeepSeek"
  - "Edge AI"
  - "Engineering"
  - "Enterprise Policy"
  - "Evaluation"
  - "GitHub Trending"
  - "Harness"
  - "HF Daily Papers"
  - "HN"
  - "Inference"
  - "JEPA"
  - "llama.cpp"
  - "LLM"
  - "LLM Gateway"
  - "Local Agent"
  - "Local LLM"
  - "Math AI"
  - "MCP"
  - "Microsoft Research"
  - "MoE"
  - "Multi-Agent"
  - "Ollama"
  - "On-Device LLM"
  - "Open Source"
  - "Open Weights"
  - "Papers"
  - "Prompt Caching"
  - "Quantization"
  - "Qwen4"
  - "RAG"
  - "Rust"
  - "Sandbox"
  - "Scientific Code"
  - "Security"
  - "SSH"
  - "Time Series"
  - "Trajectories"
  - "UI"
  - "vLLM"
  - "VLM"
  - "VS Code"
  - "Workspace"
  - "World Model"
  - "WSL"
---

## 今日概览

本轮技术扫描窗口为 **2026-12-05 11:00 至 2026-12-07 11:10（Asia/Shanghai，48 小时亮点窗口）**；Hacker News 讨论与旧文回热按最近 **24 小时（2026-12-06 11:00 至 2026-12-07 11:10 +08:00）** 核对，GitHub Trending 采自 **2026-12-07** 日榜快照。

过去 48 小时，开源编码 Agent 与 Harness 生态的演进重心明显转向**运行时隔离、企业/托管策略控制、无头会话与本地快速推理**：**Qwen Code v0.29.5** 推出基于 QuickJS 的会话级 JavaScript REPL 工具模式、无网只读托管 Shell 隔离配置及 Rust 多线程会话检索与剪枝；**Microsoft Freehand v0.1.3** 新增 Bedrock/Azure/Foundry/Vertex 云连接预设与 headless 斜杠指令展开；**Orca v1.4.292/293** 落地多仓库统一 Worktree 视图与 WSL 2.0 正式版，**Kilo Code v7.8.44（预发布）** 强化组织级 BYOK 与遥测策略治理，**lpm v0.7.79** 与 **opsh v0.1.5** 则继续补强跨 SSH 的多 Agent 与运维会话管理。

本地推理与安全性研究同样密集：**oMLX 0.8.6rc1** 在 Apple Silicon 上为 Qwen4-35B-A3B 引入 DFlash 投机解码并扩展跨 Mac 集群切分，**Basalt 0.7.1** 修复了 0.7.0 在 Blackwell 上引入连续批处理后的多模型回归问题，**OmniRoute v3.8.55** 合并近千次提交；同时，**Vectoral** 公布的 42.6 万次 LLM 蜜罐实测数据揭示公网裸奔 Ollama/vLLM/LiteLLM 服务正遭受大规模 MCP 探测与模型劫持尝试，而一篇在 **HN 获 784+ 分**的“LLM UI Smells”设计指南经核查实为 10 月中旬旧 Gist 回热。

## Coding Agent / Harness 雷达

| 项目 | 状态 | 本轮核实结论 |
|---|---|---|
| Cline (`cline/cline`) | 无新增 | 已核实官方仓库、`CHANGELOG.md` 与 Releases；最新正式版本仍为 `v4.1.28`（2026-11-26），`main` 最新提交停留在 2026-12-02 凌晨（JetBrains 第三方许可声明），48 小时窗口内无新增版本。 |
| Pi Coding Agent / Pi (`earendil-works/pi`) | 无新发布 | 确认 `badlogic/pi-mono` 仍重定向至 `earendil-works/pi`；`packages/coding-agent` 最新正式版本为 `v1.8.0`（2026-12-03 20:41 +08:00），最近提交为 12 月 4 日例行修复；12 月 6–7 日 `main` 提交集中在同仓库的 `@earendil-works/chord` 对象运行时（`p4` 视图与插件脚本），Coding Agent 本体无新 release。 |
| DeepSeek Harness / DSH (`deepseek-ai/deepseek-harness`) | 窗口内有 Alpha（前一日已报） | 最新版本为 [dsh-v0.2.3-alpha.4](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.4)（**2026-12-05 22:16 +08:00**），引入实验性 SSH 沙箱 `Environment` 插件、会话中断续跑、Telegram/QQ/飞书机器人及 Computer Use 改进；该版已于前一日报详细收录，此后 `master`（最新提交 12 月 5 日 20:54 +08:00）与 Releases 暂无更新。 |
| OpenCode (`anomalyco/opencode`) | 主干活跃，无新发布 | 最新正式版仍为 `v2.4.5`（2026-12-05 07:55 +08:00，略早于本轮 11:00 窗口起点）；`dev` 分支在 12 月 6–7 日持续提交，包含 `feat(core): support concurrent REPL cells with psychoscript 0.14.3`（12 月 7 日 10:57 +08:00）、websearch 插件去重、共享 OAuth 回环及 `cli-rs` 独立会话进程修复，尚未切出新 tag。 |
| Aider (`Aider-AI/aider`) | 无新增 | 最新版本仍为 `v0.86.2` / `v0.86.3.dev`（2026-02-12），最新提交停留在 2026-05-22，窗口内无变化。 |
| Continue (`continuedev/continue`) | **停止维护（只读）** | 官方 README 明确标注仓库不再积极维护并对所有用户转为只读；最新 tag 为 `v2.1.0-vscode`（2026-06-19），最新提交停留在 2026-07-21，窗口内无变化。 |
| Roo Code (`RooCodeInc/Roo-Code`) | **已归档（只读）** | GitHub API 确认仓库处于 `archived: true` 状态，最终版本为 `v3.54.0`（2026-05-15），窗口内无变化。 |
| *生态：Qwen Code* (`QwenLM/qwen-code`) | **重大更新** | 发布 [v0.29.5](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.5)（**2026-12-06 23:11 +08:00**），带来 QuickJS 会话级 JS REPL、无网只读托管 Shell 沙箱、MCP 失败关闭信任策略与 Rust 跨会话检索加速。 |
| *生态：Microsoft Freehand* (`microsoft/FreeHand`) | **功能更新** | 发布 [v0.1.3 (Preview)](https://github.com/microsoft/FreeHand/releases/tag/v0.1.3)（**2026-12-06 20:29 +08:00**），新增 Bedrock/Azure/Foundry/Vertex 预设、连接级模型目录、Codex 额度看板与 `freehand -p` 无头斜杠指令展开；12 月 7 日早间 `main` 已合并原生 ACP 会话支持。 |
| *生态：Orca* (`stablyai/orca`) | **大版本迭代** | 连续发布 [v1.4.292](https://github.com/stablyai/orca/releases/tag/v1.4.292)（12 月 6 日 19:00 +08:00）与 [v1.4.293](https://github.com/stablyai/orca/releases/tag/v1.4.293)（12 月 7 日 05:43 +08:00，随后打出 `v1.4.294`），落地多仓库统一源码视图、WSL 2.0 正式版与图像批注。 |
| *生态：Kilo Code* (`Kilo-Org/kilocode`) | **预发布补丁** | 发布 [v7.8.44（Pre-release）](https://github.com/Kilo-Org/kilocode/releases/tag/v7.8.44)（**2026-12-07 04:14 +08:00**），重点强化 VS Code 与 CLI 下的组织策略（托管审批、禁用 BYOK、禁用 PostHog 遥测与脱敏错误输出）。 |
| *生态：lpm* (`gug007/lpm`) | **小版本更新** | 发布 [v0.7.79](https://github.com/gug007/lpm/releases/tag/v0.7.79)（**2026-12-06 16:43 +08:00**），为多 CLI Agent 桌面工作台加入从任意历史轮次分叉 Claude 对话、交互式弹窗答题与权限提示改写。 |

<figure class="source-image">
  <a href="https://github.com/QwenLM/qwen-code/releases/tag/v0.29.5"><img src="https://opengraph.githubassets.com/1/QwenLM/qwen-code" alt="Qwen Code GitHub 仓库的 OpenGraph 项目预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/QwenLM/qwen-code/releases/tag/v0.29.5">图片来源：Qwen Code 官方 GitHub 仓库</a></figcaption>
</figure>

## 已验证亮点

### 1. Qwen Code v0.29.5：QuickJS 会话级 REPL、无网只读托管沙箱与 Rust 检索加速

- **是什么**：开源终端编码 Agent [Qwen Code v0.29.5](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.5)（Apache-2.0，来源：Qwen Code GitHub，验证发布时间：**2026-12-06 23:11 +08:00**）。
- **核心变化**：
  1. **工具执行与沙箱**：新增会话级 **JavaScript REPL Tool Mode**，在同一活跃会话的多次调用间共享同一个 QuickJS 运行时（`#18997`）；为 **Hosted Agent Sessions** 提供可选的受限 Shell 配置，以只读镜像、私有临时存储且禁止联网的方式隔离命令执行（`#18155`）。
  2. **扩展、MCP 与权限策略**：托管 Agent 扩展包支持逐服务器声明 MCP 信任并受“失败关闭（fail-closed）”运维策略门控；扩展子智能体新增 `approvalMode` frontmatter 字段，扩展 Skill 工具白名单纳入控制面策略与持久化会话激活记录。
  3. **性能与托管可靠性**：大型会话记录引入多线程 Rust 剪枝器与后台前缀哈希，跨会话搜索增加 Rust 快速路径；修复 Hosted Harness 在工作轮询停滞时的租约续期、可写事务内的技能授权及 202 响应丢失恢复问题。
- **为什么重要**：同时覆盖“有状态轻量代码沙箱（QuickJS）”“Hosted 托管侧零网络只读隔离”与“Rust 会话检索”，对构建企业级或托管式 Coding Agent Harness 具有直接参考价值。

### 2. Microsoft Freehand v0.1.3 (Preview)：云端多模型连接预设与无头执行补齐

- **是什么**：微软研究院极简开源 Harness 发布预览版 [Freehand v0.1.3](https://github.com/microsoft/FreeHand/releases/tag/v0.1.3)（MIT 协议，来源：Microsoft FreeHand GitHub，验证发布时间：**2026-12-06 20:29 +08:00**）。
- **核心变化**：新增 **Amazon Bedrock、Azure OpenAI、Claude in Microsoft Foundry、Google Vertex AI** 四大云服务预设，支持按连接独立维护模型目录、自动匹配该服务支持的推理强度档位，并在设置与侧栏读取本地已登录 Codex CLI 的 ChatGPT 套餐用量限制；无头模式 `freehand -p`（含续跑会话）现可完整展开斜杠命令、skills、`/init` 与 `/review`；同步修复了畸形对话转录解析、非 ASCII 文件名建议、MCP 非对象诊断输出、分页循环检测与 SSE 未关闭前返回结果问题（此外，`main` 分支已于 12 月 7 日 04:22 +08:00 合入原生 ACP 会话与会话级 MCP `#228`）。
- **为什么重要**：在不牺牲“单一 bash 工具”极简架构的前提下，快速补齐企业云厂商鉴权、CI 无头工作流与 MCP 边界兼容性。

### 3. oMLX 0.8.6rc1：Apple Silicon 接入 DFlash 投机解码并支持跨 Mac 切分 Kimi K3.1 Pro

- **是什么**：Apple Silicon 本地持续批处理推理服务 oMLX 发布候选版 [oMLX 0.8.6rc1](https://github.com/jundot/omlx/releases/tag/v0.8.6rc1)（Apache-2.0，来源：oMLX GitHub，验证发布时间：**2026-12-07 10:30 +08:00**，今日 GitHub Trending Overall 第 4 / Python 第 2）。
- **核心变化**：为 **Qwen4-35B-A3B** 新增 **DFlash** 投机解码支持（搭配 `RadixArk/Qwen4-35B-A3B-Dflash2` 草稿模型），官方实测在 M3 Ultra 并发 2 请求场景下较 0.8.5 的 Lightning MTP 解码速度提升最高 44%（245.7 → 354.4 tok/s，16K 长提示词提升 41%）；改进 Qwen4 与 Qwen3.8-Flash-Next 多请求长上下文并发与 SSD PLE 卸载速度，新增 **Kimi K3.1 Pro** 单机/多机张量与流水线切分支持，以及原生 HTTPS TLS 监听端口。
- **为什么重要**：消费级/工作站级 Mac 推理开始结合针对 MoE 定制的草稿模型与 SSD 分层缓存；需注意该版本为 `rc1` 候选版，且性能提升数据为官方发布说明自测。

### 4. Basalt 0.7.1：Blackwell 本地推理引擎全面连续批处理与多模型 MoE 回归修复

- **是什么**：针对 NVIDIA Blackwell 架构优化的 C++ 本地推理引擎发布 [Basalt 0.7.1](https://github.com/jesdga95/basalt/releases/tag/v0.7.1)（MIT 协议，来源：Basalt GitHub，验证发布时间：**2026-12-07 07:45 +08:00**，接续 12 月 6 日 09:29 +08:00 的 `0.7.0`；今日 GitHub Trending Overall 第 5）。
- **核心变化**：`0.7.0` 正式加入 **Qwen4-35B-A3B** 并将连续批处理扩展至 Flash-Next、Inkling 2 Mini、DeepSeek-V4.1-Flash 与 Hy4-flash（移除旧 `--batch`/`--slots` 参数）；紧随其后的 `0.7.1` 修复了首批 Qwen4-35B-A3B BF16 hyper-connection 包在 >2K 长提示词尾部因内存覆写导致末尾指令丢失的严重 bug、Inkling 2 Mini 在专家驻留内存时 ID 双重映射输出乱码的问题以及 64 并发请求崩溃，并通过核函数融合加速 DFlash 2 验证窗口。
- **为什么重要**：高质量消费级推理引擎对新一代稀疏 MoE + Hyper-Connections 架构的底层并发调度与内存安全边界给出了硬核工程细节。

### 5. Vectoral LLM 蜜罐实测：42.6 万次请求暴露公网推理节点遭 MCP 探测与模型劫持

- **是什么**：安全研究团队 Vectoral 发布一线威胁实测报告 [What we learned running an LLM Honeypot network](https://vectoral.com/blog/llm-honeypot-network)（来源：Vectoral Blog，发布时间：**2026-12-05**，过去 24 小时在 HN 获 75 points / 12 comments）。
- **核心发现**：研究团队将伪装成未鉴权 **LiteLLM、vLLM 与 Ollama** 的蜜罐暴露至公网四周，共捕获来自 **11,312 个 IP 的 426,832 次请求**（上线 5 小时内即遭首次恶意探测）。76.5% 为模型列表与健康检查踩点，7.5% 搜索 `.env`/`.git/config`/云凭证，**2,161 次请求专门探测内网 MCP 与 Agent 工具服务器**；约 40 次请求滥用 Ollama 模型管理 API 试图以 `/etc/shadow` 为源创建模型读取系统文件，更有攻击者尝试动态替换底层模型以篡改下游客户端的 Tool Call 响应。
- **为什么重要**：直接警告自建本地推理或 Agent 网关的开发者——未加认证的 Ollama/vLLM/LiteLLM 管理端口暴露在公网后数小时内就会被自动化扫描并成为工具调用投毒入口。

### 6. Orca v1.4.292 / v1.4.293：多仓库 Worktree 统一管控与 WSL 2.0 正式转正

- **是什么**：高热度开源多 Agent 协同工作台发布 [Orca v1.4.292](https://github.com/stablyai/orca/releases/tag/v1.4.292)（**2026-12-06 19:00 +08:00**）与 [v1.4.293](https://github.com/stablyai/orca/releases/tag/v1.4.293)（**2026-12-07 05:43 +08:00**，最新标签已滚动至 `v1.4.294`；MIT 协议，来源：Orca GitHub）。
- **核心变化**：新增**多仓库 Source Control 视图**，可将包含多个 Git 仓库的普通目录作为单一项目打开，每个工作区自动为全部子仓库创建独立 worktree 并聚合 PR/CI 状态徽章；**WSL 2.0** 退出实验阶段并在 Windows 默认开启；支持对话图片带编号锚点与框选批注；恢复企业版 Gemini CLI / Vertex 支持并新增 **MiniMax Code** 与 **Qoder CLI CN** 接入；`v1.4.293` 进一步优化大仓 worktree 删除与 WSL 掉线状态感知。
- **为什么重要**：回应了多微服务仓库协同开发和 Windows WSL 环境下并发调度异构 CLI Agent 的高频痛点。

### 7. `mergecrew` 实战复盘：Prompt Caching 降本 3 倍，但暴露 Agent“跳过本地测试”的验证漏洞

- **是什么**：开源多 Agent 协作系统 `mergecrew` 作者发布第二轮实战工程复盘 [claudedvan, round two: caching made it three times cheaper, then the tests started biting](https://limascloud.com/2026/12/06/mergecrew-claudedvan-round-two-part-1/)（来源：Lima's Cloud，发布时间：**2026-12-06 14:59 +08:00**，HN 同步收录）。
- **核心数据与教训**：在启用 Prompt Caching（命中率达 86%、7,200 万输入 token 走缓存读取）并清理历史冗长工具读结果以把上下文压到 100k 以内后，单次合并 PR 平均成本从第一轮的 **6.14 美元降至 2.03 美元**（每百行变更从 3.09 美元降至 0.94 美元）。但接入 ~900 项测试套件后，**7 个 PR 中有 5 个在 CI 失败**——审计日志发现编写代码的 Coder Agent 因提示词里写有“CI 会跑 `npm test` 和构建”而在本地**一次测试都没跑**；此外作者还踩中 GitHub Actions `GITHUB_TOKEN` 合并 PR 无法触发下游 CI/issue 自动关闭，以及工具输出含 `NUL` 字符导致 Postgres 写入卡死等真实生产坑。
- **为什么重要**：用透明成本与失败账单印证了自主编码流水线中“本地强校验闭环”与“事件触发权限链”比单纯调低 token 单价更关键。

### 8. Kilo Code v7.8.44、OmniRoute v3.8.55 与 `lpm` v0.7.79：治理、多路由与本地并发工作台演进

- **Kilo Code [v7.8.44（Pre-release）](https://github.com/Kilo-Org/kilocode/releases/tag/v7.8.44)**（**2026-12-07 04:14 +08:00**，MIT）：针对企业场景完善 VS Code 与 CLI 组织策略执行——支持通过 `/reload` 热刷新组织策略、在禁用 BYOK 时隐藏本地模型/自填 Key 选项、禁用遥测时阻断全部客户端 PostHog 上报，并将 Cloud Agent 传输拒绝信息截断与凭据脱敏。
- **OmniRoute [v3.8.55](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55)**（**2026-12-06 22:42 +08:00**，MIT，TypeScript 日榜第 7）：发布包含 190 位贡献者、979 个周期提交（660 修复 / 201 新特性 / 20 性能优化）的集成版本。
- **`lpm` [v0.7.79](https://github.com/gug007/lpm/releases/tag/v0.7.79)**（**2026-12-06 16:43 +08:00**，MIT）：开源多 Agent（Claude Code / Codex / Gemini CLI / OpenCode / Cursor CLI）桌面工作台，新增从历史任意轮次分叉会话、内联回答交互提问与修改权限提示。

## GitHub Trending

已于 **2026-12-07 11:03 +08:00** 抓取 `github.com/trending`、`.../python` 与 `.../typescript` 每日榜单。**Trending 仅反映当前星标增速快照，不代表项目今日首次发布**；以下为榜单实显总星标与今日增量中与 AI / Agent / 开源基础设施相关的核心仓库：

| 仓库 | 语言 | 页面总星标 | 今日新增 | 一句话定位与近期核实状态 |
|---|---|---:|---:|---|
| `RinDig/icm-architect` | Python | 7,443 | +2,723 | 遵循 Agent Skills 规范（`SKILL.md`）的文件夹结构型 Agent 工作区架构技能（最近提交 2026-10-24）。 |
| `Niko1221/Strata` | C++ | 54,222 | +1,170 | 跨平台消费级大模型推理引擎，昨日已发 `0.2.28`（Apple Silicon Qwen4 引擎包与后台断点续传）。 |
| `thesysdev/openui` | TypeScript | 19,445 | +1,056 | Generative UI 开放标准（最新 release 为 12 月 4 日 `@openuidev/devtools@0.3.2`）。 |
| `Alishahryar1/free-claude-code` | Python | 77,819 | +736 | 多 Harness（Claude Code/Codex/Pi/OpenCode）代理与免费额度路由工具（最近提交 2026-12-03）。 |
| `Infisical/infisical` | TypeScript | 32,640 | +702 | 面向开发者与 AI Agent 的开源密钥、证书与访问控制平台（最新 `v0.167.23` 于 12 月 5 日早间发布）。 |
| `nextlevelbuilder/ui-ux-pro-max-skill` | Python | 159,976 | +606 | 跨平台 UI/UX 设计智能 Agent Skill。 |
| `unslothai/unsloth` | Python | 81,711 | +476 | 本地 LLM 与扩散模型训练/推理 UI，支持 Qwen4/DeepSeek-V4.1/Gemma 4。 |
| `andrewyng/openworker` | Python | 21,456 | +427 | Andrew Ng 团队开源 OpenWorker 应用构建技能与 Harness 工具（最近提交 2026-12-04）。 |
| `ChromeDevTools/chrome-devtools-mcp` | TypeScript | 61,394 | +405 | 面向编码 Agent 的 Chrome DevTools 官方 MCP 服务（最新 `v1.15.0` 发布于 12 月 2 日）。 |
| `jundot/omlx` | Python | 24,788 | +306 | Apple Silicon 连续批处理与 SSD 缓存 LLM 推理服务，今日发布 [`0.8.6rc1`](https://github.com/jundot/omlx/releases/tag/v0.8.6rc1)（见亮点）。 |
| `jesdga95/basalt` | C++ | 3,484 | +304 | 针对 NVIDIA Blackwell 优化的本地推理引擎，今日发布 [`0.7.1`](https://github.com/jesdga95/basalt/releases/tag/v0.7.1)（见亮点）。 |
| `cursor/plugins` | TypeScript | 22,146 | +238 | Cursor 插件规范与官方插件库（12 月 5 日合入 PR #1438 新增 62 个托管 MCP 插件）。 |
| `cheaper-inference/OmniRoute` | TypeScript | 92,649 | +221 | 多提供商 OpenAI 兼容聚合路由网关，昨晚发布 [`v3.8.55`](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55)（见亮点）。 |
| `TauricResearch/TradingAgents` | TypeScript | 125,640 | +161 | 多智能体金融研究框架。 |
| `karpathy/autoresearch` | Python | 101,521 | +139 | 单卡 nanochat 自主实验研究 Agent。 |
| `openclaw/openclaw` | TypeScript | 395,747 | +103 | 跨平台开源个人 Agent 平台。 |
| `BitterSecurity/Decepticon` | Python | 7,902 | +73 | 红队自主渗透测试 Agent。 |
| `CodebuffAI/freebuff` | TypeScript | 14,518 | +42 | 开源编码 Agent（主干今日持续自动同步公共快照）。 |

## HN 讨论

过去 24 小时（2026-12-06 11:00 至 2026-12-07 11:10 +08:00）Hacker News 在开源 AI、Agent 工具与数学推理方向形成多个高讨论度话题（互动量以扫描时 Algolia 返回为准）：

- **Tencent HYMath / Hy4 与 HyProver 登上 HN 榜首**（**804 points / 295 comments**，[研究报告](https://hy.tencent.ai/research/hymath?langVersion=en) 与 [Hyra-results 仓库](https://github.com/Tencent-Hunyuan/Hyra-results)）：腾讯混元在 12 月 2 日发布、过去 24 小时在 HN 登顶的文章，公开自建 140 题开放数学基准 `HYM140` 评测及 416 条 Hy4 原始推理轨迹与 HyProver 多智能体代码；因原报告早于 48 小时窗口且缺乏 Lean 4 形式化验证，详情与边界见观察池。
- **“本地模型现在已经够用了”引发 400+ 条架构热议**（**533 points / 425 comments**，[Local models are good enough now](https://www.potluria.com/blog/local-models-are-good-enough-now)，发布于 **2026-12-06**）：作者结合个人编码与 Agent 使用经验提出，4-bit 量化后可塞入 24GB 消费级显卡且保留 8-bit KV 缓存（>200K 上下文）的模型（如 `Qwen3.8-27B`、`Inkling 2 Mini`）已跨过实用门槛；评论区围绕 24GB 显卡成本、推理吞吐与本地/云端混合路由展开激烈讨论。
- **Vectoral LLM 蜜罐网络安全报告**（**75 points / 12 comments**，[原文](https://vectoral.com/blog/llm-honeypot-network)，发布于 **2026-12-05**）：42.6 万次未认证推理端口探测实测（见已验证亮点）。
- **匿名作者向 Bhatt 与 Kollár 发送“奇点解消”Lean 证明代码**（**45 points / 15 comments**，[IAS 页面](https://www.math.ias.edu/~bhatt/resolutions/index.html)）：页面被普遍讨论为 12 月 6 日收到匿名作者声称在任意特征下形式化奇点解消的 Lean 代码；因该网页对自动化抓取返回 HTTP 403 且数学界尚未完成独立审校，列入观察池与日期未确认。
- **Show HN: `opsh` – 基于 SSH 的 Linux 服务器终端 AI 运维助手**（**28 points / 16 comments**，最新发行版 [opsh v0.1.5](https://github.com/opsh-dev/opsh/releases/tag/v0.1.5)，发布于 **2026-12-07 05:38 +08:00**，MIT 协议）：输入运维意图并指定目标主机后生成执行计划，经人工审批后通过 SSH 并行执行并实时流式回显各主机输出。
- **Ask HN: PR 还是审查 AI 生成代码的正确方式吗？**（**27 points / 36 comments**，[HN 原帖](https://news.ycombinator.com/item?id=50780860)，**2026-12-06 12:08 +08:00**）：开发者集中探讨当编码 Agent 一次性产出跨多文件重构与数千行 diff 时，传统人工 Pull Request 审查是否失效、应否转向规范契约与执行验证。
- **Show HN: `a2a-gateway` – 面向低内存虚机的 Rust A2A v1.0 与 MCP 2.0 边缘网关**（**13 points / 1 comment**，[csa7mdm/a2a-gateway](https://github.com/csa7mdm/a2a-gateway)，初始提交于 **2026-12-06 12:12 +08:00**，Apache-2.0）：提供严格 `application/a2a+json` CSRF 媒体类型防御、租户限流、SSE 零拷贝透传与 `/.well-known/agent-card.json` 聚合发现。
- *跨专题 HN 信号*：Anthropic 相关的“Claude 消耗用户 token 生成 Bug 报告”（181p/42c）与“Opus 5.5 静默改写企业提示词”（136p/52c）详见 Claude 专题页；Gemini API 对话中动态更新系统指令（89p/27c）及 MedGemma 2 本地医疗指南（86p/28c，12 月 4 日发布、12 月 6 日更新）属厂商/应用侧延伸参考。

## 论文与研究

注：arXiv 周末无邮件推送（`rss.arxiv.org` `Sun, 06 Dec 2026` 批次为 0 篇，`/list/*/new` 仍显示 `Fri, 4 Dec 2026`），因此以下选取 **arXiv export API 最新可用提交批次（`2026-12-04` UTC）** 及 **Hugging Face Daily Papers `2026-12-07` 批次** 中与 Coding Agent、Harness 评测和 RAG 最相关的论文，均标注为 `邻近信号`：

- **[What Are We Actually Measuring? A Harness Sensitivity Audit (HSA) for Agent Benchmarks](https://arxiv.org/abs/2612.06911)**（arXiv `cs.AI` `2026-12-04` 提交）：提出可复用的 **Harness Sensitivity Audit（HSA）** 协议，每次仅调整 19 项 Harness 配置中的 1 项以观测任务成功率与四项行为指标变化。在 SOP-Bench（11 个模型）上显示，将 30 个干扰工具放到工具列表末尾即可令 TSR 最多下降 9pp（混排则高达 24pp）；模型在 94–100% 运行中会编造不可知字段，而一条简短的空结果重查规则能挽回 57–70% 的瞬态失败。
- **[Same Runs, Different Winner: Step-Limit Leaderboards Can Pick the Wrong Coding Agent](https://arxiv.org/abs/2612.06816)**（arXiv `cs.SE` `2026-12-04` 提交）：针对 SWE-bench 排行榜常用的“步数上限内提交通过才计分（completion-only）”方法开展预注册实证研究。在 150 道 SWE-bench Verified 任务、30 步真实上限下，仅计提交分会让 GPT-5.4-mini 领先 22–32 分；但若对步数耗尽时工作区遗留的代码跑测试（stopped-state score），胜者直接反转为 MiniMax-M3（反超 13–20 分）。作者同步提出 **CURVE** 快照回放评估系统。
- **[How Far Is a Local Self-Adaptive Agent from Frontier Models on Scientific Code?](https://arxiv.org/abs/2612.06859)**（arXiv `cs.SE` `2026-12-04` 提交）：提出迭代自修复科学代码 Harness **LoopLab**，在 70 个 AstroVisBench 笔记本上用本地 `qwen3.5:122b` 与 `qwen3.8:27b` 测试最多 30 轮执行反馈。结果显示 `122B` 模型在 2–5 轮迭代内即可追平单次执行的 Gemini 3.1 Pro、GPT-6 Sol 与 Claude Opus 5，30 轮时显著反超；同时揭露 8.8%–35.7% 代码“无报错跑通但科学结果错误”的 Oracle 缺口。
- **[Do Execution Profiles Help LLMs Optimize Code? A Controlled Study with Open-Weight Models](https://arxiv.org/abs/2612.06881)**（arXiv `cs.SE` `2026-12-04` 提交）：在 6 个开源权重模型、7,200 次调用中对比 Scalene 性能剖析反馈对代码加速的作用，发现初始剖析报告对单次重写几乎无统计显著收益，但在迭代修订中引入最新运行剖析使隐蔽瓶颈提速 1.20x、正确率提升 11 个百分点。
- **[Reranking Misses the Bridge: Diagnosing Multi-Hop RAG Failures with Grounded-Bridge Reranking](https://arxiv.org/abs/2612.06892)**（arXiv `cs.CL` `2026-12-04` 提交）：诊断多跳 RAG 重排失效的“查询不可见桥接实体”现象，提出免训练的 **Grounded-Bridge Reranking（GBR）**，用单次带引用推理恢复桥接实体并结合命名实体索引重排，在 4 种检索器 × 6 个基准上全部夺得 Recall@5 第一（最高 +15 分），解码 token 较 listwise 重排减少 3.5 倍。
- **[WebVibe: Multimodal Interactive Website Generation via Reverse Synthesis and Visual Self-Distillation](https://arxiv.org/abs/2611.34292)**（12 月 4 日更新 v2，入选 **HF Daily Papers 2026-12-07 批次**）：通过浏览器真实交互回放逆向合成规格（`Y -> X`）构建 `WebVibe-32K` 语料并结合多状态视觉自蒸馏训练 `InteractiveCoder-9B`，在 Vision2Web L2 一次生成功能分从 20.2 提至 55.2。

## 较旧文章重新浮现

过去 24 小时共有 3 篇发布超过 7 天的技术文章/指南在 Hacker News 重新成为讨论焦点：

- **[LLM UI Smells & How to Avoid Them](https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb)**：经 GitHub Gist API 核查，该 Gist 创建于 **2026-10-18**、最后一次正文修订为 **2026-11-13**（距今逾三周；`updated_at` 于 12 月 7 日刷新系评论互动所致，并非当日首发）。过去 24 小时冲上 HN 前列（**784 points / 284 comments**，2026-12-06 21:36 +08:00），系统总结了大模型生成前端常见的 8 类设计“坏味道”（等宽体装饰眉标、内部提示词上下文泄露、无意义的动态呼吸徽章、紫蓝渐变单色化、卡片嵌套、Emoji 堆砌、空洞营销文案以及“奶油色+衬线体”二阶矫枉过正）。
- **[Mirage: VLM + OCR + Detection + Segment + Decide in 22 MB](https://cactuscompute.com/blog/mirage)**：Cactus Compute 于 **2026-11-06** 发布的技术博客（逾 1 个月前旧文），过去 24 小时在 HN 获 **68 points / 14 comments**（2026-12-07 00:35 +08:00），介绍 51.3M 参数、2-bit 量化后约 22 MB 的端侧统一视觉模型，在单次前向推理内完成场景描述、目标检测、OCR、分割与结构化输出。
- **[Space Data Centers Don't Work – Quantum AI Makes It Worse](https://postquantum.com/quantum-computing/quantum-ai-data-centers-space/)**：发表于 **2026-09-20**（逾两个半月前），过去 24 小时在 HN 获 **95 points / 150 comments**（2026-12-07 08:02 +08:00），从辐射散热面积、功率重量比与抗辐射屏蔽估算轨道 AI/量子数据中心的工程不可行性。

## 日期未确认

- **[Anonymous Lean proof of resolution of singularities](https://www.math.ias.edu/~bhatt/resolutions/index.html)**：过去 24 小时登上 HN（**45 points / 15 comments**，2026-12-07 09:58 +08:00）。二手信源（维基百科与搜索摘要）记录 Bhargav Bhatt 与 János Kollár 于 2026 年 12 月 6 日收到匿名作者发来的奇点解消 Lean 证明代码，但因该页面向本环境返回 HTTP 403 无法直读页面发布日期与代码内容，且证明本身尚待数学界独立核验，故同时标为日期未确认与未证实传闻。

## 观察池

- **Tencent HYMath / Hy4 & HyProver（`HYM140` 与 416 条推理轨迹）**（[项目文章](https://hy.tencent.ai/research/hymath?langVersion=en) / [Hyra-results 仓库](https://github.com/Tencent-Hunyuan/Hyra-results)，原文 `2026-12-02`、仓库最新提交 `2026-12-04`，过去 24h 在 HN 获 **804p / 295c**）：开源权重模型 Hy4 报告解出 52 题、开源多智能体 HyProver 解出 13 题（共 65/140），并罕见完整公开含失败运行在内的 416 条原始 CoT 轨迹与“宣称完成但有误（9.5%）/诚实承认未解（95.7%）”指标；因原发布早于 48 小时窗口、题目为内部自建、裁判依赖 `GPT-6 Astra` 与未量化专家复核而非 Lean 4 形式化检查，保留于观察池并提示边界。
- **Anonymous Lean proof of resolution of singularities**（[IAS 页面](https://www.math.ias.edu/~bhatt/resolutions/index.html)）：待数学家与 Lean 社区独立审核，标为 `未证实传闻`。
- **PlayWM（JEPA 接触物理世界模型）**（[交互式文章](https://haddyalchaer.com/playwm)，`2026-12-05`，HN 6p）：在随机化 Push-T Pro 500 个封闭测试任务上报告用步数预估 Critic 达到 97%（485/500）成功率；属个人作者互动演示与自测数据，未见独立复现与开源权重说明。
- **Amazon Chronos-3（`v3.0.0`）**（[Release](https://github.com/amazon-science/chronos-forecasting/releases/tag/v3.0.0)，`2026-12-05 05:03 +08:00`，README 于 12 月 6 日补注）：Apache-2.0 开源 25M–1.5B 纯文本事件指令引导的零样本时序预测模型，发布时间早于本轮 48 小时窗口起点约 6 小时且暂未开放微调脚本，留作观察。
- **OpenBMB MiniCPM5-15B-A2.5B**（[GitHub 仓库](https://github.com/OpenBMB/MiniCPM)，发布于 `2026-12-03`，12 月 4 日补全 IMO 过程数据并在 12 月 6–7 日随社区讨论与 Hugging Face 检索升温）：Apache-2.0 开源 15B 总参 / 2.5B 激活端侧 MoE，面向手机与本地 Agent（支持原生预取路由），早于 48 小时窗口且端侧速度（52 tok/s）系官方自测。
- **基础设施预发布与常规滚动更新**：[vLLM v0.35.0rc2](https://github.com/vllm-project/vllm/releases/tag/v0.35.0rc2)（`2026-12-07 03:43 +08:00`，修复 XPU BMG Qwen3-30B V1 KV Connector 路径）、[llama.cpp b13042](https://github.com/ggml-org/llama.cpp/releases/tag/b13042)（`2026-12-07 10:42 +08:00`，支持 `-lm auto` 下启用 MoE 缓存时锁定宿主机专家内存）、[Ollama v0.40.22-rc0](https://github.com/ollama/ollama/releases/tag/v0.40.22-rc0)（`2026-12-06 00:41 +08:00`，Metal 下加速 Inkling 2 Mini 与 MLX 会话缓存持久化）；此外 `langchain-core==1.9.2`（12 月 7 日 10:05 +08:00）修复 `ainvoke` 取消收尾，`cursor/plugins` PR #1438（12 月 5 日 17:42 +08:00）新增 62 个托管 MCP 插件，Simon Willison 于 12 月 6 日早间发布的 Datasette Agent 演示已于前一日报收录（此后无新条目）。

## 来源链接

正文已直接嵌入并引用全部 34 个核实来源，所有链接与 `sources[]` 一一对应且同页严格去重。

## 采集状态

- **检查窗口**：2026-12-05 11:00 至 2026-12-07 11:10（Asia/Shanghai；技术亮点 48 小时，HN 讨论与旧文回热 24 小时，GitHub Trending 为 2026-12-07 快照）。
- **已检查来源**：Cline、Pi（确认 `badlogic/pi-mono` 重定向至 `earendil-works/pi`）、DeepSeek Harness 三个 Tier 1 官方渠道；OpenCode、Aider、Continue、Roo Code 四个 Tier 2 官方渠道；扩展生态（Qwen Code、Microsoft Freehand、Kilo Code、Orca、lpm、opsh、OpenAI Codex、Claude Code、Gemini CLI、Cursor Plugins）；GitHub Trending overall / Python / TypeScript；HN front_page 与 Algolia 24h/48h 提交；arXiv `cs.AI`/`cs.LG`/`cs.CL`/`cs.SE` RSS、`/new` 页与 export API；Hugging Face Daily Papers API 与 Blog；Simon Willison Weblog 全量 Atom；以及主要开源推理、网关与安全工程博客/仓库。
- **失败/受限来源**：`hy.tencent.ai` 在 Python 客户端返回 HTTP 567，已改用浏览器工具全文读取并用 `Tencent-Hunyuan/Hyra-results` 交叉核对；`math.ias.edu/~bhatt/resolutions/index.html` 返回 HTTP 403，已依据 HN/维基百科如实标为未证实传闻与日期未确认；`rss.arxiv.org` 周日无新邮件批次且 `/new` 停留在 `Fri, 4 Dec 2026`，已用 export API 最新批次（`2026-12-04` UTC）与 HF Daily Papers `2026-12-07` 批次补充并标为邻近信号；`deepseek-harness` 因默认分支为 `master` 改查 `commits/master.atom`。
- **候选与保留**：初始筛选候选 **52** 项，最终去重保留 **34** 个唯一来源；最终保留来源大于 0，未触发二次补搜（`secondPass=false`）。

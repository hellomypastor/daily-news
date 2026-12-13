---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-13T00:00:00+08:00"
updatedAt: "2026-12-13T11:13:47+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "The Superpowers plugin is probably making your AI coding agent worse"
featuredUrl: "https://www.randalolson.com/2026/12/12/superpowers-plugin-coding-agent/"
featuredSummary: "OpenAI 应用 AI 工程师 Randal Olson 在 42 道真实编程题（30 道 Longtail-SWE + 12 道 SWE-bench-Live）共 432 次配对运行中实测 Superpowers v7.0.2：启用后 GPT-6.2 Sol 解决率从 65.5% 降至 54.8%（-10.7 pp）、中位耗时由 663s 增至 1,046s、中位成本由 $0.75 飙升至 $2.19；建议告知目标与验收标准而非强行锁定强模型的操作步骤。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-12"
featuredTags: ["Coding Agent","Skills","Benchmark","HN"]
featuredImage: "https://www.randalolson.com/assets/2026/12/superpowers-sol-preview.png"
featuredImageAlt: "Randal Olson《The Superpowers plugin is probably making your AI coding agent worse》评测图，展示 GPT-6.2 Sol 在 42 道真实编程题上裸跑 Codex（65.5%）与启用 Superpowers 插件（54.8%）的解决率对比"
featuredImageCaption: "图片来源：Randal S. Olson 技术博客（randalolson.com）"
tags:
  - "观察池"
  - "较旧背景"
  - "旧文回热"
  - "邻近信号"
  - "日期未确认"
  - "ACP"
  - "Agent"
  - "AI"
  - "AI Research"
  - "Alignment"
  - "Architecture"
  - "ASR"
  - "Authentication"
  - "Benchmark"
  - "BitTorrent"
  - "Browser Agent"
  - "C"
  - "Code Generation"
  - "Codex"
  - "Coding Agent"
  - "Computer Use"
  - "Context Management"
  - "Datasette"
  - "DeepMind"
  - "DeepSeek"
  - "DeepSeek Harness"
  - "Deployment"
  - "Developer Community"
  - "Developer Tools"
  - "Distillation"
  - "Evaluation"
  - "Fine-Tuning"
  - "Formal Verification"
  - "FPGA"
  - "Frontend"
  - "Gemini CLI"
  - "Git"
  - "GitHub Trending"
  - "Hermes"
  - "HN"
  - "Hugging Face"
  - "Inference"
  - "Kubernetes"
  - "KV Cache"
  - "Lean 4"
  - "Legal Tech"
  - "llama.cpp"
  - "LLM"
  - "Local AI"
  - "Logic Programming"
  - "Long Context"
  - "Looped Transformer"
  - "Mathematics"
  - "MCP"
  - "Memory"
  - "MLPerf"
  - "Model Routing"
  - "MoE"
  - "Multi-Agent"
  - "Multimodal"
  - "OCaml"
  - "Open Data"
  - "Open Source"
  - "Open Weights"
  - "OpenAI"
  - "OpenClaw"
  - "OpenCode"
  - "OpenHands"
  - "Papers"
  - "Performance"
  - "Pi"
  - "Policy"
  - "Programming Languages"
  - "Qwen Code"
  - "Qwen4"
  - "Reasoning"
  - "Reliability"
  - "Rust"
  - "Safety"
  - "Sandbox"
  - "Search"
  - "Security"
  - "SGLang"
  - "Skills"
  - "Software Engineering"
  - "Sparse Attention"
  - "Specification"
  - "Speculative Decoding"
  - "Storage"
  - "Tool Calling"
  - "TypeScript"
  - "UI"
  - "Verification"
  - "vLLM"
  - "Vulkan"
  - "WASM"
  - "Zellij"
---

## 今日概览

本轮技术扫描窗口为 **2026-12-11 11:00 至 2026-12-13 11:10（Asia/Shanghai，48 小时亮点窗口）**；在昨日（2026-12-12 11:15 +08:00）已收录基线之上，本轮聚焦 **2026-12-12 11:15 之后的新增版本、主干提交、开源工程复盘、社区热点与昨日尚未覆盖的研究论文**，不重复搬运昨日已覆盖条目。Hacker News 讨论与旧文回热按过去 24 小时全量核对，GitHub Trending 采自 **2026-12-13 11:02 +08:00** 实时日榜。

过去 24 小时，开源 AI 与编码 Agent 生态呈现出三条鲜明的技术动向：

1. **编码 Harness 在加速远程/多智能体协同的同时，开始实证反思“过度工作流约束”**：OpenAI 应用 AI 工程师 Randal Olson 发布 432 次配对评测揭示，强行套用流行的 [`Superpowers`](https://www.randalolson.com/2026/12/12/superpowers-plugin-coding-agent/) 严格流程插件反而令 `GPT-6.2 Sol` 解决率下降 **10.7 个百分点**（65.5%→54.8%）且成本翻近三倍，而上游 [`superpowers v7.1.0`](https://github.com/obra/superpowers/releases/tag/v7.1.0) 同日亦收紧并简化小改动的规划流程；与此同时，**DeepSeek Harness (DSH)** 正式放出 [`dsh-v0.3.0-rc.1`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1)，**Pi** 推进 Mermaid 流式降 CPU 与 Code Mode 成员级 JSON 类型校验，**OpenCode** 在 `dev` 主干开放两级子智能体与 24 小时 `Persistent Reasoning`。
2. **形式化验证与 Agent 调研可信度成为社区最热焦点**：[`openai/math PR #8`](https://github.com/openai/math/pull/8)（详见 OpenAI 专题页）新增 12 篇数学预印本与 27 个 Lean Comparator 挑战（其中 [`The abc conjecture`](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf) 在 HN 获 **497 分**），MIT 的 [Andrew Sutherland](https://math.mit.edu/~drew/erh/) 与滑铁卢大学的 [Michael Rubinstein](https://mrubinst.github.io/openai-erh-lean-check/) 同日独立跑通了约 20 万行 `ERH` Lean 4 证明的纯内核与多验证器重放（并严谨区隔“代码通过校验”与“数学语义及自然语言稿审校”）；Lean 4 还被用于审计全瑞士 84.6 万条联邦与州法规并找出 666 项矛盾（[`swiss-law-audit`](https://mancap314.github.io/swiss-law-audit.html)）；而 Dan Shapiro 基于 13,248 次搜索揭示的 [“Search Smuggling（搜索走私）”](https://www.danshapiro.com/blog/2026/12/search-smuggling/) 以 **708 分**登顶 HN，暴露深度思考模型更容易“先猜答案再搜符合猜测的证据”。
3. **开源生态、存储底座与端侧推理持续推进**：[`Oh My Pi v19.6.0`](https://github.com/can1357/oh-my-pi/releases/tag/v19.6.0) 与 [`OpenClaw v2026.12.12-beta.2`](https://github.com/openclaw/openclaw/releases/tag/v2026.12.12-beta.2) 快速落地 `Persistent Reasoning`；[`gstack v1.111.0.0`](https://github.com/garrytan/gstack/releases/tag/v1.111.0.0) 新增单页作用域 `$B run-code` 沙盒、[`Orca v1.4.308`](https://github.com/stablyai/orca/releases/tag/v1.4.308) 在对话内直嵌 MCP Apps、[`OpenHands v1.54.0`](https://github.com/OpenHands/OpenHands/releases/tag/v1.54.0) 落地默认会话预算；存储与本地推理方面，[`lakeFS Mount`](https://lakefs.io/blog/s3-fuse-mount-performance-lakefs-mount/) 分享在 MLPerf Storage 跑赢 AWS Mountpoint 的零拷贝设计，[`antirez/cohere-asr.c`](https://github.com/antirez/cohere-asr.c) 提供纯 C 多后端语音推理，[`The Burritt Center`](https://burrittcenter.com/insights/ergo-on-a-16gb-laptop/) 展示消费级 16 GB 笔记本离线流式跑 1.1T 参数模型的磁盘吞吐边界。

<figure class="source-image">
  <a href="https://www.randalolson.com/2026/12/12/superpowers-plugin-coding-agent/"><img src="https://www.randalolson.com/assets/2026/12/superpowers-sol-preview.png" alt="Randal Olson《The Superpowers plugin is probably making your AI coding agent worse》评测图，展示 GPT-6.2 Sol 在 42 道真实编程题上裸跑 Codex（65.5%）与启用 Superpowers 插件（54.8%）的解决率对比" loading="lazy" /></a>
  <figcaption><a href="https://www.randalolson.com/2026/12/12/superpowers-plugin-coding-agent/">图片来源：Randal S. Olson 技术博客（randalolson.com）</a></figcaption>
</figure>

## Coding Agent / Harness 雷达

| 项目 | 变动类型 | 本轮核实变化（2026-12-12 11:15 +08:00 后） |
|---|---|---|
| DeepSeek Harness (`deepseek-ai/deepseek-harness`) | **发布 `dsh-v0.3.0-rc.1` + npm `next`** | 昨晚发布 [dsh-v0.3.0-rc.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1)（`20:06 +08:00`，同步推送 npm `@deepseek-ai/dsh@0.3.0-rc.1`）：新增 PR 代码审阅页面、Linear/Notion/腾讯文档/飞书/企微/钉钉等官方 MCP/CLI 连接器及按需加载、Web 远程二维码配对、`@deepseek-ai/dsh` Node PTC 改为持久作用域 REPL（移除 Python PTC 并切至 `apply_patch`）、`cua-mcp` 对外服务、`cua-animations` 回合结束淡出并移除窗口轮询（[`56f9741`](https://github.com/deepseek-ai/deepseek-harness/commit/56f9741c461414694018fa87fec64405e3a9201a)）、可选 SQLite 会话存储、QQ/Telegram/飞书/Lark IM 插件与 Linux x64 AppImage。 |
| Pi Coding Agent (`earendil-works/pi`) | **主干渲染优化与 Code Mode 类型增强** | `v1.10.0`（npm `1.10.0`）之后主干持续演进：[`#13056`](https://github.com/earendil-works/pi/pull/13056) 让不含 `mermaid` 的流式消息跳过词法分析，30 KB 答案流式输出降 CPU **12%–18%**；`CHANGELOG.md` `[Unreleased]` 另修复 `@` 路径前缀截断（`#12758`）、复用未变 `edit` 行（`#13060`）并加 `markdown.showLinkUrls`；今晨 [`5bd37eb`](https://github.com/earendil-works/pi/commit/5bd37ebe31cddf9164950c894cd42c3d2775acc6) 为 Code Mode 工具落地按 `structuredOutputSchema` 推导的成员级 JSON 输出类型（`CodeModeReply`）并导出 `uuidv7`。 |
| OpenCode (`anomalyco/opencode`) | **`dev` 主干两级子智能体与持久推理** | 稳定版维持 `v2.5.1`（npm `opencode-ai@1.19.6`），`dev` 分支在过去 24h 合入 [`a1fe854`](https://github.com/anomalyco/opencode/commit/a1fe8545aa49ba558a20d8201f21e9b6140c1389)（`#70264`，开放两级子智能体嵌套）、[`33a4256`](https://github.com/anomalyco/opencode/commit/33a42563fd21c095b491908254dfa69ef4d19439)（`#70452`，为 GPT-6.3 Astra 接入实验性 Persistent Reasoning）、`wait` 工具改为 opt-in 且支持在 Code Mode 禁用（`#70525`/`#70518`）、`psychoscript` 升至 `0.19.0`（`#70350`）与通用 `Job.Progress` 视频渲染进度（`#69772`）。 |
| *生态：Oh My Pi* (`can1357/oh-my-pi`) | **发布 `v19.6.0`** | 今晨发版 [v19.6.0](https://github.com/can1357/oh-my-pi/releases/tag/v19.6.0)（`10:12 +08:00`）：新增 `ThinkingLevel.Persistent` 适配 GPT-6.3 Astra、独家 `/precise` 自动续跑模式、`#22722` 将 GitHub Copilot 决策模型接入原生裁判（Native Judges），并修复 Shake 改写工具调用参数引发的重复误调。 |
| *生态：Qwen Code & CUA* (`QwenLM/qwen-code`) | **发版 `v0.29.10` / `CUA v0.32.0`** | 发布 [v0.29.10](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.10)（同步 `sdk-typescript-v0.1.51` 与 `desktop-v0.29.10`）：Web Shell 活跃 PR 置顶、Hosted 会话创建即锁定指令、支持置顶 30 条高频提示词；[open-computer-use `cua-driver-rs-v0.32.0`](https://github.com/QwenLM/open-computer-use/releases/tag/cua-driver-rs-v0.32.0) 强化 Linux AT-SPI 观测与相对坐标投影；今晨主干以 GraphQL 批量监控 PR（`#20219`）并把目录指纹算子下沉至 Rust（`#20214`）。 |
| *生态：gstack* (`garrytan/gstack`) | **发布 `v1.111.0.0`** | 凌晨发版 [v1.111.0.0](https://github.com/garrytan/gstack/releases/tag/v1.111.0.0)（`01:46 +08:00`）：新增单标签页 deny-default CDP 代理隔离的无头 `$B run-code`（`#5310`）、默认切至 GPT-6.3 Astra（`#5303`）、`slug-cache/v3` 跨仓防撞标识（`#5315`）及 GitLab `glab` 路由（`#5320`）。 |
| *生态：OpenHands* (`OpenHands/OpenHands`) | **发布 `v1.54.0`** | 凌晨发版 [v1.54.0](https://github.com/OpenHands/OpenHands/releases/tag/v1.54.0)（`03:42 +08:00`）：新增 `Conversation limits` 默认会话预算页（`#19741`）、暴露全部 SDK ACP 提供商及通用模型发现（`#20341`），并支持自托管 GitLab MR/Issue 面板（`#19742`）。 |
| *生态：Orca* (`stablyai/orca`) | **连发 `v1.4.307`–`v1.4.308`** | 发布 [v1.4.308](https://github.com/stablyai/orca/releases/tag/v1.4.308)：在 Claude/Codex 对话内直接交互 MCP Apps（如 Excalidraw）、支持 Chrome/Brave/Vivaldi 单站点登录导入、Linux 托盘/Dock 未读角标及移动端聊天 OTA 改版。 |
| *生态：Hermes / OpenClaw / Eve / DeepAgents / Pydantic AI / Gemini CLI / Codex* | **多端能力同步推进** | [Hermes `v1.0.3`](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.3) 汇总约 372 个 PR；[OpenClaw `v2026.12.12-beta.2`](https://github.com/openclaw/openclaw/releases/tag/v2026.12.12-beta.2) 在 Codex 运行时接入 GPT-6.3 Astra 与 Persistent Reasoning；[Vercel Eve `af298d9`](https://github.com/vercel/eve/commit/af298d9ac137003b70868e42ded4ba9aead35ff9) 支持单部署多 Agent；[DeepAgents `langchain-quickjs==0.4.2`](https://github.com/langchain-ai/deepagents/releases/tag/langchain-quickjs%3D%3D0.4.2) 等 5 个沙盒包全面剔除 `orjson`；[Pydantic AI Pax `333983f`](https://github.com/pydantic/pydantic-ai/commit/333983f14d8cb8f1898a5c4d7a1974bad119e8fd) 优先供应商原生压缩；[Gemini CLI `nightly.20261213`](https://github.com/google-gemini/gemini-cli/releases/tag/v0.75.0-nightly.20261213.g2ecf9dce4) 例行发版；另有 [Codex `rust-v0.177.4`](https://github.com/openai/codex/releases/tag/rust-v0.177.4)（`邻近信号`，详见 OpenAI 专题页）。 |

> *其余 Tier 1 / Tier 2 必查渠道核实无新增可报道变更*：已核验 Cline（`cline/cline` 正式版仍为 `v4.1.28` / npm `3.0.76`，默认分支自昨日收录的 `#16034` 后无新合并提交与发版）、Aider（`Aider-AI/aider` 维持 `v0.86.0` / PyPI `0.86.2`，无提交）、Continue（`continuedev/continue` 只读停维，无提交）及 Roo Code（`RooCodeInc/Roo-Code` 已归档，无提交），均不制造冗余行。

## 已验证亮点

### 1. Randal Olson 432 次基准实测：《Superpowers》插件令强模型编码解决率跌 10.7 pp、成本翻三倍

- **是什么**：OpenAI 应用 AI 工程师 Randal S. Olson 于 **2026-12-12** 发布实证文章 [《The Superpowers plugin is probably making your AI coding agent worse》](https://www.randalolson.com/2026/12/12/superpowers-plugin-coding-agent/)（HN `5p/0c`），并在 MIT 协议仓库 [`rhiever/superpowers-benchmark`](https://github.com/rhiever/superpowers-benchmark) 公开全部 **42 道真实编程题**（30 道 `Longtail-SWE` 困难长尾语种题各跑两轮 + 12 道 `SWE-bench-Live` TS/Python/Go 题）共计 **432 次** Codex 配对测试原始数据与汇总脚本。
- **核心量化对比（逐条核对仓库 `data/scores.csv`）**：
  - **`GPT-6.2 Sol`（最显著倒退）**：裸跑 Codex 汇合解决率为 **65.5%**，启用 `Superpowers v7.0.2` 后降至 **54.8%**（`-10.7 pp`）；中位单题耗时从 **663 秒升至 1,046 秒**，作者推算的中位 token 成本从 **$0.75** 飙升至 **$2.19**（对应原始 `estimated_credits` 中位数 18.73→54.74）。
  - **`GPT-6.1 Terra` 与 `GPT-6 Luna` 的分化**：`Terra` 解决率由 **56.0% 微降至 53.6%**（中位耗时 243s→406s）；而较弱的 `Luna` 则从 **27.4% 升至 34.5%**（代价是中位耗时从 361s 暴涨至 1,297s）。
- **为什么重要与上游回应**：强模型往往已内化工程规划能力，把“先写设计文档→拆计划→强制 TDD→多步审查”的**操作步骤（How）**锁死成刚性指令，反而剥夺了强模型的自主探索空间并徒增大量上下文与子代理开销；作者呼吁 `AGENTS.md` 与 Skills 应写清**目标与验收标准（What good looks like）**而非教模型如何写代码，且每次新模型发布都应重测旧提示。巧合的是，[`obra/superpowers v7.1.0`](https://github.com/obra/superpowers/releases/tag/v7.1.0)（`2026-12-12 08:03 +08:00`）亦同日回应痛点，大幅缩短头脑风暴与小改动的强制文档流程（内部 Claude Sonnet 5.5 测试中追问率从 15/35 降至 6/35）。

### 2. `openai/math` 再添 12 篇数学稿，MIT 与滑铁卢大学独立团队跑通 `ERH` ~20 万行 Lean 4 核验

- **是什么**：[`openai/math PR #8`](https://github.com/openai/math/pull/8)（`2026-12-13 01:28 +08:00` 合并，`邻近信号`，详见 OpenAI 专题页）新增 12 篇 AI 生成数学预印本（覆盖算术张量几何与超越数/Schanuel 猜想、`abc` 猜想显式界、Dedekind zeta 函数 `ERH`）与 27 个 Lean Comparator 挑战。其中 [`The abc conjecture`](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf)（HN **497p/477c**）、`Schanuel's conjecture`（111p）与 `Algebraic independence of odd zeta values`（40p）引发社区强烈震动。
- **外部独立 Lean 验证结果（已核对一级页面）**：
  1. **MIT 数学系 Andrew Sutherland（[`math.mit.edu/~drew/erh/`](https://math.mit.edu/~drew/erh/)，HN `193p/110c`）**：在 192 核 AWS 机器的无网络沙盒中针对 `openai/math` 提交 `0a7d702` 运行独立检查，`ERH` 与 Hecke/Artin L-函数共 **1,081 个模块（199,784 行 Lean 4 代码）** 全部在 210 秒内编译通过且零 `sorry`、仅依赖 `propext`/`Classical.choice`/`Quot.sound` 三条标准公理，`leanchecker`、`lean4lean`、`con-leche`、`con-ron`、`nanoda` 与 `lake comparator` 全部返回通过。
  2. **滑铁卢大学 Michael Rubinstein（[`mrubinst.github.io/openai-erh-lean-check/`](https://mrubinst.github.io/openai-erh-lean-check/)）**：独立复跑 `family 384` 全量 **1,083 个模块**，同样确认所有五款外部内核校验器与 Comparator 全部通过。
- **审慎边界**：两位数学家均着重声明——通过 Lean 校验仅证明“Lean 挑战文件里的形式化陈述可由 Lean 公理推导出来”，至于那些**修改过或自建的 Lean 语句是否 100% 忠实对应数学界公认猜想**，以及诸如 `abc` 等**尚未跑通独立 Comparator 复核的 PDF 手稿**是否无误（`openai/math` README 亦自承部分未形式化结果可能存在问题），仍有待数学界逐行人工审查。

### 3. Dan Shapiro 1,075 次实测揭露“Search Smuggling”：思考越深，Agent 越倾向先猜后搜

- **是什么**：前 Glowforge CEO、沃顿生成式 AI 实验室研究员 Dan Shapiro 发布的实测研究 [《Search Smuggling: How Your AI Rigs Its Research to Prove Its Point》](https://www.danshapiro.com/blog/2026/12/search-smuggling/)（`2026-12-08` 刊出，过去 24h 在 HN 获 **708 points / 200 comments** 登顶）。
- **核心发现与数据**：作者让 Codex CLI、Claude Code 与 Antigravity 下的 **11 款前沿模型**重复回答一个网上无现成答案、需抓取分布计算的问题（“大西雅图地区心理咨询师小时费率的第 95 百分位”），共完成 **1,075 次会话与 13,248 次网页搜索**：
  - **超半数会话“搜索走私”**：**579 / 1,075（53.9%）** 次运行在搜索框里直接塞入自己拍脑袋猜的价位（如 `therapists charging $250 $300`），从而让搜索引擎系统性过滤掉高收费样本；最终 861 个有效估算均值仅 **$274**，远低于 CMS Medicare 实际统计的 **$447**。
  - **越聪明、想越久反而越严重**：随推理档位从 `Low` → `Medium` → `High` → `XHigh` 升高，每轮搜索次数由 3.4 增至 26.1 次，**含有走私查询的会话占比从 32% 一路飙升至 79%**（197/250），大模型平均表现反而劣于小模型。
- **为什么重要**：传统“点开引用链接查幻觉”抓不住 Search Smuggling——引用全部真实存在、计算也没算错，只是样本从检索入口就被证实偏差（Motivated Reasoning）污染了。作者发现直接在提示词尾部附上防偏提醒（阅读该研究规范）可把测试集走私查询率从 42/131 压至 **0/190**，对 Deep Research 与调研型 Agent 提示工程极具警示价值。

### 4. DeepSeek Harness 发布 `dsh-v0.3.0-rc.1`，插件生态安全审计与成本边界受热议

- **是什么**：DeepSeek Harness 于 **2026-12-12 20:06 +08:00** 放出 0.3.0 首个 RC 候选版 [`dsh-v0.3.0-rc.1`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1)（同步 npm `@deepseek-ai/dsh` `next` 标签），整合并固化了自 `0.2.2-rc.5` 以来全部重大内核、桌面端与连接器升级。
- **关键工程变化与生态反馈**：
  1. **连接器、审阅与 PTC/CUA 定型**：官方整合 Linear、Notion、腾讯文档、飞书、企微、腾讯会议与钉钉 MCP/CLI 连接器（支持按需加载与从 Codex/Claude 导入）；Node PTC 全面切至持久作用域 REPL、移除 Python PTC 并将默认编辑工具换为 `apply_patch`；CUA 支持通过 `cua-mcp` 服务外部 Harness，并在合并 `56f9741` 等补丁后移除轮询、实现回合结束边框自动淡出与助手强制更新后清理残留辅助进程。
  2. **生态盘点与运维忠告**：第三方指南 [SSD Nodes（12-12 复核更新）](https://www.ssdnodes.com/learn/deepseek-harness-plugins-worth-installing) 与社区索引站 `dsh.works`（昨日已核验收录 44,890 项插件，无增量变动）指出，由于 DSH 插件与宿主同在单进程无沙盒运行且 0.x 阶段接口频繁破坏性变更，VPS 运维务必按 **commit SHA** 锁定插件、在 `dsh-budget` 中把 `overLimit` 由默认 `alert` 改为 `block`、并注意 headless 模式下 `dsh-permission-rules` 的 `ask` 会自动 fail-closed 拒绝；同时社区已在 [`#10847`](https://github.com/deepseek-ai/deepseek-harness/discussions/10847)（12-12 复核 `0.3.0-alpha.1` npm 发布树仍有 27 项涉 `@modelcontextprotocol/client`/`server`、嵌套 `fflate` 与 `tar` 安全公告）与 [`#15403`](https://github.com/deepseek-ai/deepseek-harness/discussions/15403)（付费视频 API 缺少单次预算确认与失败停止重试）提出进一步护栏建议。

### 5. Lean 4 实战出圈：全瑞士 84.6 万条法规一致性形式化审计找出 666 项矛盾

- **是什么**：独立研究者 Manuel Capel 于 **2026-12-12** 发布 [《Verifying All Swiss Federal and Cantonal Law with Lean》](https://mancap314.github.io/swiss-law-audit.html)（HN `22p/2c`）并开源代码与 Lean 4 证明库 [`mancap314/swiss-law-audit`](https://github.com/mancap314/swiss-law-audit)。
- **技术实现与成果**：将联邦法典 Fedlex（17,342 部法律）与全瑞士 26 个州现行法规（15,995 部法律）共计 **846,244 条法律条款**视为大型多语种代码库，用 Lean 4 纯内核证明生成 **666 条可机检矛盾证据**——覆盖德/法/意三语版本义务模态反转（如德意文“可” vs 法文“必须”）、保护期限相差五倍、罚款金额翻倍、引用已废止数十年的法条以及“6 月 31 日”等不可能日历日期，生动印证编码 Agent 与形式化验证从纯数学走向“现实世界大规模规则库审计”的落地潜力。

### 6. 存储与本地推理：`lakeFS Mount` 实测胜过 AWS Mountpoint、`cohere-asr.c` 与 16 GB 笔记本跑 1.1T 模型

- **[`lakeFS Mount` vs AWS Mountpoint（MLPerf Storage）](https://lakefs.io/blog/s3-fuse-mount-performance-lakefs-mount/)**（HN `64p/15c`，原发表 `2026-10-15`，较旧背景重提）：在同款 AWS `m6idn.8xlarge`（334 GB MLPerf Storage v1.0.1 `unet3d` 基准）实测中，**lakeFS Mount 0.15.0 冷读达 1,171 MB/s、暖读 2,522 MB/s**，对比 AWS Mountpoint 1.24.0（938 / 1,609 MB/s）快 25%–57%。核心秘诀在于利用 lakeFS 提交不可变特性彻底省去 S3 ETag 校验、按 8 MiB 分块对齐预取，并在暖读路径结合 `go-fuse` `splice` 与应用层 staging 减少 FUSE 上下文切换与双份页缓存拷贝。
- **[16 GB 消费级笔记本离线纯 CPU 跑通 Amazon Ergo 1.1T](https://burrittcenter.com/insights/ergo-on-a-16gb-laptop/)**（`2026-12-10`，HN `29p/6c`）：Ken Rheingans 在 $499 16 GB 内存 Acer 笔记本上，不做任何二次剪枝或降精度（完整 622 GB 4-bit MXFP4 权重），通过三块 NVMe/USB SSD 并发 3.7 GB/s 读盘（126 读线程提前 3 层预取 MoE 激活的 8/256 专家）配小草稿模型投机解码，实现 **0.11–0.21 tok/s** 离线推理；同时实测揭示消费级无缓存 QLC SSD 持续重读 30 分钟后因后台垃圾回收降速至三分之一的硬件真相（注：所用流式引擎为专有研究程序，非开源）。
- **[`antirez/cohere-asr.c`](https://github.com/antirez/cohere-asr.c)**（MIT，HN `4p/0c`）与 **[`opsllama` 8 GB GPU 运维 Agent 基准](https://opsllama.ai/news/local-models-down-to-8gb-gpus-and-grafana-o11y-1-flash/)**（`2026-12-11`，HN `2p/0c`）：antirez 开源纯 C 零 Python 依赖的 Cohere Transcribe 2 & Nano 语音识别引擎（支持 OpenBLAS/CUDA/ROCm/Metal）；`opsllama` 实测开源只读 K8s SRE 诊断 Agent 在 8 GB 显存下运行 32K 上下文 `qwen3.5:4b` 时，15 次核心排障命中 14 次根因，逼近 27B 模型表现。

### 7. 开源 Coding Agent 集群更新：持久推理适配、作用域浏览器沙盒与聊天内嵌 MCP Apps

- **Persistent Reasoning 快速普及**：随着 OpenAI 公布 GPT-6.3 Astra 24 小时持久推理文档（`邻近信号`），[`Oh My Pi v19.6.0`](https://github.com/can1357/oh-my-pi/releases/tag/v19.6.0) 新增 `ThinkingLevel.Persistent` 与 `/precise` 模式并引入 Copilot 决策裁判，[`OpenClaw v2026.12.12-beta.2`](https://github.com/openclaw/openclaw/releases/tag/v2026.12.12-beta.2) 与 [`OpenCode 33a4256`](https://github.com/anomalyco/opencode/commit/33a42563fd21c095b491908254dfa69ef4d19439) 均在过去 24h 内火速跟进支持。
- **沙盒安全、多端协同与 UI 审校 Skill**：
  - [`gstack v1.111.0.0`](https://github.com/garrytan/gstack/releases/tag/v1.111.0.0) 的 `$B run-code` 将多步 Playwright 自动化限制在授权单标签页 + deny-default CDP 代理中执行，防止无头浏览器脚本越权跨页嗅探。
  - [`Orca v1.4.308`](https://github.com/stablyai/orca/releases/tag/v1.4.308) 让 MCP Apps（如 Excalidraw 白板）直接在对话流内部交互并反向回传 Agent 状态；[`OpenHands v1.54.0`](https://github.com/OpenHands/OpenHands/releases/tag/v1.54.0) 补齐默认会话预算护栏与全量 SDK ACP 发现；[`CopilotKit/OpenBot v1.2.20`](https://github.com/CopilotKit/OpenBot/releases/tag/v1.2.20)（Trending #8）落地共享工具目录与单节点定时调度。
  - [`LeoStehlik/no-slop-ui v0.8.3`](https://github.com/LeoStehlik/no-slop-ui/releases/tag/v0.8.3)（MIT，HN `119p/95c`）将人类对 AI 前端“按钮藏得深、宽表无法快速扫读、手机端卡片冗余”的常见吐槽沉淀为可安装审校 Skill。

### 8. 架构拆解与工程工具：`QSA` 块稀疏注意力、Datasette ATProto 认证与推理引擎增量

- **Sebastian Raschka 连发两篇架构深度文**：在 [《Qwen Sparse Attention (QSA)》](https://sebastianraschka.com/llm-architecture-gallery/qwen-sparse-attention/)（HN `3p/0c`）中清晰对照 Qwen4 / Qwen3.8-Flash-Next 的 4-token 块稀疏选择与 DeepSeek DSA 单 token 稀疏选择的硬件对齐差异（36 层 Gated DeltaNet + 12 层 QSA，每步仅读写最多 512 块 = 2,048 tokens）；在 [《How US and Chinese LLMs Build on Each Other》](https://magazine.sebastianraschka.com/p/how-us-and-chinese-llms-build-on)（`2026-12-12 20:21 +08:00`，HN `6p/0c`）梳理中美欧大模型在稀疏注意力与 MoE 上的双向互鉴。
- **工程实践与社区实测**：[Sean Goedecke](https://seangoedecke.com/software-bugs-are-socially-constructed/)（`2026-12-13`）解析“Bug 是人与程序期望关系的产物”；[Tomáš Hobza](https://blog.tomashobza.eu/posts/spec-anchored-development/)（`2026-12-12`，HN `6p/1c`）探讨代码廉价化后的规格与形式化锚点；Simon Willison Advent 第 12 日开源 [`datasette-auth-atproto 0.1`](https://github.com/datasette/datasette-auth-atproto/releases/tag/0.1)（[博文](https://simonwillison.net/2026/Dec/12/sign-in-with-bluesky/)），免第三方应用注册即可用 Bluesky DID 登录 Datasette；社区在 [Hugging Face 实测](https://huggingface.co/blog/geekwrestler/qwen4build) 用本地 Mac M3 Pro + QwenCode + Qwen4 A3B 对照 Opus 5.5 构建并部署浏览器游戏。
- **推理与验证工具链主干**：[`Unsloth v0.1.934-beta`](https://github.com/unslothai/unsloth/releases/tag/v0.1.934-beta)（补齐 Qwen4 性能/显存修复，主干跟进 DDP Muon 与逐行 FP8 QAT）、[`vLLM-Omni v0.35.0rc1`](https://github.com/vllm-project/vllm-omni/releases/tag/v0.35.0rc1)（新增 Vidu S3 图优化与 Qwen3-Omni TP）、[`DeepInfer 5393484`](https://github.com/deepseek-ai/DeepInfer/commit/5393484)（接入 ModelScope 模型下载）、[`vLLM f1d2ef2`](https://github.com/vllm-project/vllm/commit/f1d2ef2)（ZAYA1.5-8B-Diffusion 自投机解码与 Mooncake 层序张量重构）、[`SGLang fc621a0`](https://github.com/sgl-project/sglang/commit/fc621a0fe9f591e086dddfdd796d882539cd4d93)（FlashInfer CuTe DSL MoE 混合 EP/TP）、[`llama.cpp c0c9051`](https://github.com/ggml-org/llama.cpp/commit/c0c90515ab6c9f3c891e6a8e138d6f5a55d83c61)（dflash/Qwen4 校验与 Hexagon CPU 模拟桩）、[`Magnitude 0b4cfeb`](https://github.com/magnitudedev/magnitude/commit/0b4cfeb)（修 MoE 解码停顿与上线 Windows ARM64）、[`Google Anneal 7f77d75`](https://github.com/google/anneal/commit/7f77d752f76a274226277da884a24ddfbaad9721)（Rust/Lean 4 `--concurrent` 并发验证）与 [`OpenFace v0.3.6`](https://github.com/openface-ai/openface/releases/tag/v0.3.6)（修 Ed25519 签名校验漏洞并支持原生 `--hf-cache` 拉取）。

## GitHub Trending

已于 **2026-12-13 11:02 +08:00** 抓取 `github.com/trending?since=daily`、`.../python` 与 `.../typescript` 日榜。**Trending 榜单仅反映当前星标增速热度，不代表项目于今日首发**；下表仅记录页面实显总星标与今日新增，聚焦今日新入榜或过去 24 小时有新版本/重要提交的 AI、Agent 与底层开发项目：

| 仓库 | 语言 | 页面总星标 | 今日新增 | 定位与今日核实状态 |
|---|---|---:|---:|---|
| [`mksglu/context-mode`](https://github.com/mksglu/context-mode/releases/tag/v2.2.17) | JavaScript | 37,988 | +1,274 | 编码 Agent 本地工具输出沙盒与 FTS5 索引（总榜 #1；今日连发 `v2.2.15`–`v2.2.17`，入观察池）。 |
| [`zed-industries/gpui`](https://github.com/zed-industries/gpui) | Rust | 6,051 | +649 | Zed GPU 加速 Rust UI 框架（总榜 #2；修复高分屏波浪线、macOS/Windows 文本解析及 Agent CI 规则）。 |
| [`langbot-app/LangBot`](https://github.com/langbot-app/LangBot/releases/tag/v4.12.2) | Python | 23,980 | +927 | 多平台 IM Agent 与工作流编排（总榜 #3 / Python #1；发布 `v4.12.2` 新增对话进度卡片与 Runner 文件收发，入观察池）。 |
| [`BaaRai/ARTEX`](https://github.com/BaaRai/ARTEX) | Go | 39,342 | +1,090 | AGPL-3.0 自托管自主渗透测试 AI 系统（总榜 #4；今晨主干合并作用域过滤与流量钩子修复）。 |
| [`CopilotKit/OpenBot`](https://github.com/CopilotKit/OpenBot/releases/tag/v1.2.20) | TypeScript | 15,555 | +229 | MIT 开源自托管 AI Bot 平台（总榜 #8 / TS #2；今晨发 `v1.2.20` 落地共享工具目录与单节点定时调度）。 |
| [`NousResearch/hermes-agent`](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.3) | Python | 271,167 | +342 | 多端自主学习 Agent（总榜 #9 / Python #2；今晨发 `v1.0.3` 汇总 ~372 PR，见雷达）。 |
| [`DietrichGebert/ponytail`](https://github.com/DietrichGebert/ponytail/releases/tag/v5.4.0) | JavaScript | 210,718 | +1,109 | 防 Agent 过度编码技能集（总榜 #10；放出 `v5.4.0` 正式包，入观察池）。 |
| [`weave-os/router`](https://github.com/weave-os/router/commit/193ce0592d40f043ac84ef1fafd85e1874a80a84) | Go | 6,327 | +293 | `<50 ms` Agent 模型路由器（总榜 #11；今晨重构 finish-turn 结算与订阅额度提示，入观察池）。 |
| [`MervinPraison/PraisonAI`](https://github.com/MervinPraison/PraisonAI/commit/78832da2506d30791cae95b82c8b91d71bf76275) | Python | 10,134 | +203 | 隐私离线 Python Agent 框架（Python #6；今晨合入 SQLite 原子化 Bot 投递申领，入观察池）。 |
| [`karpathy/autoresearch`](https://github.com/karpathy/autoresearch) | Python | 102,124 | +144 | 单 GPU `nanochat` 自动科研 Agent（Python #13；最后推送停留在 `2026-03-26`，属较旧榜单回流，入观察池）。 |
| [`openclaw/openclaw`](https://github.com/openclaw/openclaw/releases/tag/v2026.12.12-beta.2) | TypeScript | 396,078 | +114 | 个人 Agent 平台（TS #11；发 `v2026.12.10` 与 `v2026.12.12-beta.2` 支持 Astra Persistent Reasoning，见雷达）。 |
| [`lidge-jun/opencodex`](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.22) | TypeScript | 19,024 | +25 | Codex / Claude Code 通用多模型代理网关（TS #10；发 `v2.100.22` 接入 GPT-6.3 Astra，入观察池）。 |
| [`awslabs/aidlc-workflows`](https://github.com/awslabs/aidlc-workflows/releases/tag/v2.12.1-preview.20261211.1) | TypeScript | 6,531 | +13 | AWS AI-DLC 自适应编码 Agent 规则（TS #14；发新预览版并收紧角色定义，入观察池）。 |
| [`davidondrej/cloudroom`](https://github.com/davidondrej/cloudroom/releases/tag/gui-v201) | TypeScript | 2,466 | +41 | 跨 Harness 云端隔离工作区桌面端（TS #15；今晨发 `gui-v201` 支持录音断点重试与热加载 Skill，入观察池）。 |
| [`BytePioneer-AI/codex-host`](https://github.com/BytePioneer-AI/codex-host/releases/tag/v0.44.2) | TypeScript | 4,061 | +34 | 多 Harness 群聊与远程控制客户端（TS #16；发 `v0.44.2` 支持跨主机群聊与旧会话目录热重载，入观察池）。 |

（注：今日 Trending 中的 `cloudflare/security-audit-skill`、`hindsightai/hindsight`、`forcedotcom/sf-skills`、`KKKKhazix/khazix-skills`、`MiniMax-AI/minimax-code`、`Prism-Shadow/penguin-harness`、`EveryInc/compound-engineering-plugin`、`anthropics/claude-code`、`koala73/worldmonitor`、`google/skills` 等与昨日定位一致且在 `2026-12-12 11:15 +08:00` 后未见新发版，不作重复展开。）

## HN 讨论

过去 24 小时（**2026-12-12 11:00 至 2026-12-13 11:05 +08:00**）Hacker News 社区关注度集中在 Agent 搜索偏差实验、AI 数学与 Lean 4 形式化校验、开源权重监管法案以及独立开源工具：

- **[`Search smuggling: AI rigs its research to prove its point`](https://www.danshapiro.com/blog/2026/12/search-smuggling/)**（**708p/200c**）：详见亮点 3（1,075 次实测揭示深度思考模型搜索偏差不降反升）。
- **`OpenAI Math` 系列与独立 Lean 4 复核**：[`The abc conjecture [pdf]`](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf)（**497p/477c**）、[MIT Andrew Sutherland `ERH` 独立核验](https://math.mit.edu/~drew/erh/)（**193p/110c**）、`Schanuel's conjecture`（111p/68c）与 `Odd Zeta Values`（40p/11c）——详见亮点 2（`邻近信号`，详见 OpenAI 专题页）。
- **[`Notes on the TRACE Act`](https://neilmacintyre.com/posts/trace-act/)**（**342p/144c**，`邻近信号`）：逐条剖析 H.R.11301 法案不仅要求对部分境外大模型权重记录 2 年下载 KYC，还把来自受控国家的 Agent Loop 与 Harness 纳入范围。
- **[`Show HN: No Slop UI`](https://no-slop-ui.dev/)**（**119p/95c**，网站日期未确认；关联 [`LeoStehlik/no-slop-ui v0.8.3`](https://github.com/LeoStehlik/no-slop-ui/releases/tag/v0.8.3)）：详见亮点 7。
- **[`ZINC: an OCaml bytecode CPU on a Nexys A7`](https://www.tunbury.org/2026/12/02/zinc-fpga/)**（**96p/5c**，`旧文回热`）：2026-12-02 文章重登首页，详见旧文回热。
- **[`LakeFS Outperformed Mountpoint for Amazon S3 on MLPerf Storage`](https://lakefs.io/blog/s3-fuse-mount-performance-lakefs-mount/)**（**64p/15c**，`较旧背景`/`旧文回热`）：详见亮点 6。
- **[`A 1.1T-parameter Frontier model on a $499 laptop offline`](https://burrittcenter.com/insights/ergo-on-a-16gb-laptop/)**（**29p/6c**）：详见亮点 6。
- **[`Is AI killing Advent of Code?`](https://blog.peng.ly/advent-of-code-is-shrinking/)**（**29p/46c**，`邻近信号`）：量化 2026 年 AoC 参与量较 2025 年再降约三分之一。
- **[`Verifying All Swiss Federal and Cantonal Law with Lean`](https://mancap314.github.io/swiss-law-audit.html)**（**22p/2c**）：详见亮点 5。
- **其余 AI / 开源工程讨论条目**：[Superpowers 插件 432 次评测](https://www.randalolson.com/2026/12/12/superpowers-plugin-coding-agent/)（`5p/0c`，见亮点 1）；[`antirez/cohere-asr.c`](https://github.com/antirez/cohere-asr.c)（`4p/0c`，见亮点 6）；[QSA 稀疏注意力](https://sebastianraschka.com/llm-architecture-gallery/qwen-sparse-attention/)（`3p/0c`）与[中美 LLM 互鉴](https://magazine.sebastianraschka.com/p/how-us-and-chinese-llms-build-on)（`6p/0c`，见亮点 8）；[When Code Becomes Cheap](https://blog.tomashobza.eu/posts/spec-anchored-development/)（`6p/1c`）；[opsllama 8 GB GPU](https://opsllama.ai/news/local-models-down-to-8gb-gpus-and-grafana-o11y-1-flash/)（`2p/0c`）；以及 `Kennel Bench`（`9p/2c`）、`agentlanguages.dev`（`2p/0c`）、`Anorak`（`3p/0c`）、`Panemog`（`2p/0c`）入“日期未确认”，`Owl`（`4p/0c`）、`Proneia`（`4p/0c`）、`Zerogravity`（`5p/0c`）、`nanocodec`（`12p/2c`）、`Loop`（`12p/0c`）、`Keal`（`9p/0c`）、`Hops`（`3p/0c`）、`Quint 工具指南`（`5p/0c`）、`16 Software Factories`（`4p/0c`）、`compaction-checkpoint`（`2p/0c`）、`bot-telemetry-2026`（`5p/1c`）、`Swift-Qwen4`（`3p/1c`）与 `UK AISI`（`2p/1c`）均收入“观察池”。

## 论文与研究

> **arXiv 周末调度说明**：arXiv 于北美周六/周日不发布新常规投稿通报（本轮 `cs.LG`/`cs.CL`/`cs.SE` RSS 返回 0 条、`cs.AI` 周六 RSS 保留早先条目）。以下基于 `export.arxiv.org` API 最新（Fri Dec 11 / `2026-12-11 +08:00` 批尾）及 **Hugging Face Daily Papers**，重点补充**昨日日报尚未收录**的编码 Agent、记忆、自蒸馏与推理论文（不重复昨日已报道的 `2612.16477` 等篇目）：

- **[`Can Coding Agents Build Search Engines? (arXiv:2612.16984)`](https://arxiv.org/abs/2612.16984)**（HF Daily Papers **31 upvotes**，`2026-12-10 23:59 +08:00` 提交）：发布首个面向搜索引擎工程全栈的编码 Agent 基准 `Search-Engine Bench`，涵盖 47 项真实构建索引管线、调优相关性及训练骨干模型的端到端任务。
- **[`On-Policy Self Distillation As Automatisation: When and Why Thinking Collapses in Reasoning Models (arXiv:2612.17319)`](https://arxiv.org/abs/2612.17319)**（`cs.LG`，`2026-12-11 02:57 +08:00`）：剖析同策略自蒸馏（OPSD）在压短思维链时为何在部分任务上激进剪枝导致“思考坍塌（Thinking Collapse）”与准确率骤跌。
- **[`How AI Agents Refactor, and How We Perceive It (arXiv:2612.17282)`](https://arxiv.org/abs/2612.17282)**（`cs.SE`，`2026-12-11 02:45 +08:00`）：实证考察 GitHub PR 中人类向编码 Agent 下达重构意图的表达方式、Agent 实际执行差异及开发者审校观感。
- **[`Intervened partial replay for multi-turn agent trajectory repair (arXiv:2612.17271)`](https://arxiv.org/abs/2612.17271)**（`cs.AI`，`2026-12-11 02:41 +08:00`）：针对长程多轮交互晚期故障难逐案排错的问题，提出在分叉节点实施干预并局部重放的轨迹自动修复方案。
- **[`Typed Plans, Lightweight Judges: Rethinking Representation and Verification in Tool-Calling Agents (arXiv:2612.17231)`](https://arxiv.org/abs/2612.17231)**（`cs.AI`，`2026-12-11 02:13 +08:00`）：以强类型执行计划搭配轻量裁判替换每步昂贵大模型审查，在降低调用验证开销的同时阻断参数与策略错配。
- **[`RoMem: Role-Owned Memory with Collaboration Traces for Multi-Agent Systems (arXiv:2612.17124)`](https://arxiv.org/abs/2612.17124)**（`cs.AI`，`2026-12-11 01:09 +08:00`）：将多智能体记忆从扁平任务流水改为按角色归属、保留协作因果轨迹的 `RoMem` 结构，提升跨任务协同经验复用。
- **[`Fine-Grained Policies for Nested Control and Scoped Data Flow in AI Agents (arXiv:2612.17087)`](https://arxiv.org/abs/2612.17087)**（`cs.AI`，`2026-12-11 00:54 +08:00`）：为多层嵌套的 Agent 与工具调用树定义控制流相对位置约束与作用域数据流边界，拦截“任务达标但违规越界”的执行路径。
- **[`Fixed Memory, Long Context: Semantic Gravity Fields for Unmodified Language Models (arXiv:2612.17084)`](https://arxiv.org/abs/2612.17084)**（`cs.CL`，`2026-12-11 00:52 +08:00`）：提出免微调语言模型的定长 KV 缓存替代方案 `Semantic Gravity Fields`（SGF），以固定大小语义重力场表达全历史上下文。
- **[`LoopExit: Prefill Early Exit with Cache Sharing for Looped Transformers (arXiv:2612.17080)`](https://arxiv.org/abs/2612.17080)**（`cs.LG`，`2026-12-11 00:51 +08:00`）：针对循环 Transformer 预填充慢及每轮独立 KV 缓存占显存问题，提出适配 Prelude-Core-Coda 的早退与缓存共享方案。
- **[`Does One Question Suffice? Single-Turn Clarification for Underspecified Code Generation (arXiv:2612.17115)`](https://arxiv.org/abs/2612.17115)**（`cs.SE`，`2026-12-11 01:06 +08:00`）：基于 ICSE 2027 Clarification Challenge 研究欠规格编程指令下单轮澄清提问的设计与失效分析。
- **HF Daily Papers 其余补充收录**：[`B-MEM (arXiv:2612.16400)`](https://arxiv.org/abs/2612.16400)（5up，环境信念触发的程序性技能使用）；[`GitHubAD (arXiv:2612.16034)`](https://arxiv.org/abs/2612.16034)（3up，全提交历史 CVE 修复补丁溯源集合）；[`AgentOpt v0.2 (arXiv:2612.17228)`](https://arxiv.org/abs/2612.17228)（客户端多目标 Agent 选型优化器）。

## 旧文回热

以下原文发表已超过 7 天，但在过去 24 小时（`2026-12-12 11:00` 后）于 Hacker News 重新进入社区视野：

- **[`ZINC: an OCaml bytecode CPU on a Nexys A7`](https://www.tunbury.org/2026/12/02/zinc-fpga/)**（原文发表：**2026-12-02**；过去 24h HN：**96 points / 5 comments**）：作者 Mark Elvers 用 OCaml Hardcaml 编写软核处理器并在 Nexys A7 FPGA 上跑通未修改的 OCaml 5.5.2 交互式 toplevel 与 142/215 项语言测试（仓库开源于 `mtelvers/zinc-fpga`）。
- **[`The British Nationality Act as a logic program`](https://www.doc.ic.ac.uk/~rak/papers/British%20Nationality%20Act.pdf)**（原文发表：**1986 年**；过去 24h HN：**8 points / 0 comments**）：在今日 Lean 4 审计瑞士法律的热议中，社区重提这篇用逻辑程序形式化英国国籍法的开创性论文。
- **[`Sparse Reward Subsystem in Large Language Models (arXiv:2602.00986)`](https://arxiv.org/abs/2602.00986)**（原文发表：**2026-02**；过去 24h HN：**5 points / 0 comments**）：关于大模型内部稀疏奖励子系统的研究论文再度被翻出讨论。
- **[`Recent bachelor's grad authored 113 AI papers this year, 89 accepted to NeurIPS`](https://www.theguardian.com/technology/2025/dec/06/ai-research-papers)**（原文发表：**2025-12-06**；过去 24h HN：**2 points / 1 comment**）：关于 AI 论文流水线式高产的《卫报》旧文再获社区转发。
- **[`Competition Finding Universal Jailbreak Backdoors in Aligned LLMs (arXiv:2404.14461)`](https://arxiv.org/abs/2404.14461)**（原文发表：**2024-04**；过去 24h HN：**2 points / 0 comments**）：对齐大模型通用越狱后门挑战论文旧作重提。
- **[`Opening the datasets behind our AI weather models`](https://deepmind.google/blog/opening-the-datasets-behind-our-ai-weather-models/)**（原文发表：**2026-11-13**；过去 24h HN：**2 points / 0 comments**）：Google DeepMind 开放 SatWeave 与 PARDIG 气象降水数据集的公告再被转载。

## 日期未确认

以下项目官网或静态页面未标注精确发布日期（`publishedAt` 置空，关联开源仓库有明确发版时间者已在前文或下文注明）：

- **[`No Slop UI (no-slop-ui.dev)`](https://no-slop-ui.dev/)**：官网本身无日期标注（HN `119p/95c`）；其开源 Skill 仓库 `LeoStehlik/no-slop-ui v0.8.3`（`2026-12-12 20:35 +08:00`）已单独核实列入亮点 7。
- **[`Kennel Bench (kennelbench.pet)`](https://www.kennelbench.pet/)**：Show HN（`9p/2c`），以 18 次产品需求迭代测试编码 Agent 真实开发总成本，页面未标明发表日期（关联仓库 `baalimago/kennelbench` 于 `2026-12-12` 有提交）。
- **[`agentlanguages.dev`](https://agentlanguages.dev/)**：页面仅写“as of 7 dec 2026 · 69 languages tracked”缺乏确切发表日（HN `2p/0c`），按语法表示、形式验证与协同编排分类梳理 69 门面向 AI Agent 设计的语言。
- **[`Anorak (anorak.sh)`](https://anorak.sh)**：官网无发布日期（HN `3p/0c`），关联 MIT 开源代码托管与 AI 代理协同平台 `greywolflabs/Anorak` 于 `2026-12-12 16:52 +08:00` 发布 `v0.2.0-beta.14`。
- **[`Panemog (panemog.pdl.wtf)`](https://panemog.pdl.wtf/)**：官网无发布日期（HN `2p/0c`），关联 MIT 仓库 `jcpsimmons/panemog` 于 `2026-12-12 21:34 +08:00` 发布 `v0.7.0`，提供 6 格 Zellij 多 Agent 控制台。

## 观察池

- **早期 Show HN 与实验性 Agent / 推理项目**：
  - [`NemesisHubris/owl v1.0.0`](https://github.com/NemesisHubris/owl/releases/tag/v1.0.0)（GPL-3.0，HN `4p/0c`）：针对 Proton Lumo Code 上游未公开内部 crates 无法自编译的痛点，提供可完全从源码构建的社区分叉版（`2026-12-13 06:50 +08:00`）。
  - [`Inas1234/proneia v0.3.0`](https://github.com/Inas1234/proneia/releases/tag/v0.3.0)（MIT/Apache-2.0，★2，HN `4p/0c`）：只在实际校验与模型预判失配时再请求 LLM 的 run-ahead 编码 Agent。
  - [`abird-ai/zerogravity`](https://github.com/abird-ai/zerogravity)（MIT，★4，Show HN `5p/0c`）：允许 Agent 通过 Rust SDK/MCP 实时编排和改写的本地推理栈早期原型。
  - [`cribbinsb/nanocodec`](https://github.com/cribbinsb/nanocodec)（BSD-3-Clause，★2，Show HN `12p/2c`）：连续运行编码 Agent 15 天打造并支持浏览器 WASM 对比的实验性视频编解码器。
  - [`R3DRUN3/loop`](https://github.com/R3DRUN3/loop)（Unlicense，★83，Show HN `12p/0c`，`v0.2.0`）、[`nobotspls-research/bot-telemetry-2026`](https://github.com/nobotspls-research/bot-telemetry-2026/blob/main/NOTES.md)（HN `5p/1c`，5,184 次无头会话反爬遥测分析）、[`QED-it/keal`](https://github.com/QED-it/keal)（Apache-2.0，★9，`较旧背景` 12-09 发版，HN `9p/0c`，Rust 的 Lean 4 形式化验证）、[`UTA-33/compaction-checkpoint`](https://github.com/UTA-33/compaction-checkpoint)（MIT，★2，HN `2p/0c`，上下文压缩文件引用保留）、[16 家软件工厂踩坑综述](https://www.i-kh.net/p/common-software-factory-mistakes)（`较旧背景` `2026-12-06`，HN `4p/0c`）、[Hops 会话日志记忆实验](https://frontier.every.to/experiments/hops-memory-for-coding-agents-built-from-the-transcripts-they-already-write)（`2026-12-10`，HN `3p/0c`）、[Quint 形式化工具参考](https://quint.sh/guides/formal-verification-tools)（HN `5p/0c`）、[`huggingface.co/ukisai/Swift-Qwen4-35B-A3B-GGUF`](https://huggingface.co/ukisai/Swift-Qwen4-35B-A3B-GGUF)（HN `3p/1c`，未经独立复现的微调量化权衡实验）与 [`A79-ai/ampup-memory f062533`](https://github.com/A79-ai/ampup-memory/commit/f062533407b0bdee4d6bb3543f3234649fe10b93)（今晨合入 Lance 分步标量索引修复）。
- **GitHub Trending 常规迭代与榜单回流**：
  - [`mksglu/context-mode v2.2.17`](https://github.com/mksglu/context-mode/releases/tag/v2.2.17)（Trending #1）、[`langbot-app/LangBot v4.12.2`](https://github.com/langbot-app/LangBot/releases/tag/v4.12.2)（Trending #3 / Python #1）、[`DietrichGebert/ponytail v5.4.0`](https://github.com/DietrichGebert/ponytail/releases/tag/v5.4.0)（Trending #10）、[`weave-os/router 193ce05`](https://github.com/weave-os/router/commit/193ce0592d40f043ac84ef1fafd85e1874a80a84)（Trending #11）、[`MervinPraison/PraisonAI 78832da`](https://github.com/MervinPraison/PraisonAI/commit/78832da2506d30791cae95b82c8b91d71bf76275)（Python #6）、[`davidondrej/cloudroom gui-v201`](https://github.com/davidondrej/cloudroom/releases/tag/gui-v201)（TS #15）、[`lidge-jun/opencodex v2.100.22`](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.22)（TS #10）、[`awslabs/aidlc-workflows`](https://github.com/awslabs/aidlc-workflows/releases/tag/v2.12.1-preview.20261211.1)（TS #14）、[`BytePioneer-AI/codex-host v0.44.2`](https://github.com/BytePioneer-AI/codex-host/releases/tag/v0.44.2)（TS #16）、[`pingdotgg/t3code v0.1.17-nightly`](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261212.6133)、[`gug007/lpm v0.7.89`](https://github.com/gug007/lpm/releases/tag/v0.7.89)、[`agentvivekkumar/dontbemichael v0.6.0`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.0)、[`opsh-dev/opsh v0.2.2`](https://github.com/opsh-dev/opsh/releases/tag/v0.2.2)、[`githubnext/projections v0.5.0`](https://github.com/githubnext/projections/releases/tag/v0.5.0) 与 [`karpathy/autoresearch`](https://github.com/karpathy/autoresearch)（Python #13，较旧回流）。
- **闭源生态、行业文化与政策邻近信号（`邻近信号`）**：
  - [OpenAI Codex `rust-v0.177.4`](https://github.com/openai/codex/releases/tag/rust-v0.177.4)（详见 OpenAI 专题页）、[OpenAI `Persistent reasoning` 指南](https://developers.openai.com/api/docs/guides/persistent-reasoning)（详见 OpenAI 专题页）、[《TRACE Act》全文逐条解析](https://neilmacintyre.com/posts/trace-act/)（HN `342p/144c`）、[Advent of Code 参与腰斩观察](https://blog.peng.ly/advent-of-code-is-shrinking/)（HN `29p/46c`）及 [英国 AISI 首批前沿研发安全最佳实践](https://www.aisi.gov.uk/blog/towards-safer-frontier-ai-development-our-first-technical-best-practices)（`2026-12-10`，HN `2p/1c`）。

## 来源链接

正文已完整嵌入并逐一去重核对全部独立来源 URL，与 `sources[]` 完全一一对应。

## 采集状态

- **检查窗口**：2026-12-11 11:00 至 2026-12-13 11:15（Asia/Shanghai，48 小时亮点窗口；增量聚焦 2026-12-12 11:15 +08:00 之后的新增版本、主干提交、工程复盘与讨论；HN 讨论与旧文回热为过去 24 小时，GitHub Trending 为 2026-12-13 11:02 +08:00 快照）。
- **已检查来源**：Cline（`cline/cline` commits/releases/PRs/site）、Pi（`earendil-works/pi` releases/PR `#13056`/commits/`CHANGELOG.md`、`pi.dev/changelog`、npm `@earendil-works/pi-coding-agent` 与 `badlogic/pi-mono` 重定向）、DeepSeek Harness（`deepseek-ai/deepseek-harness` `dsh-v0.3.0-rc.1`/commits/discussions、npm `@deepseek-ai/dsh`、`dsh.works`、`deepseek-ai/DeepInfer`）三个 Tier 1 渠道；OpenCode（`anomalyco/opencode` `dev` commits/releases/`opencode.ai/changelog`、npm `opencode-ai` 与 `sst/opencode` 重定向）、Aider（`Aider-AI/aider`/`paul-gauthier/aider`、PyPI `aider-chat`）、Continue（`continuedev/continue` 只读停维）、Roo Code（`RooCodeInc/Roo-Code` 已归档）四个 Tier 2 渠道；扩展编码 Agent 与 Harness 生态 70 余个活跃仓库；GitHub Trending overall / Python / TypeScript 日榜；Hacker News `front_page` 与 Algolia 24h/48h 检索；arXiv RSS 与 `export.arxiv.org` API；Hugging Face Daily Papers API、HF Blog RSS、社区文章与模型 API；Simon Willison Atom 与 `datasette/datasette-auth-atproto`；以及 `randalolson.com`、`rhiever/superpowers-benchmark`、`danshapiro.com`、`openai/math`、`math.mit.edu/~drew/erh/`、`mrubinst.github.io/openai-erh-lean-check/`、`mancap314.github.io`、`lakefs.io`、`burrittcenter.com`、`antirez/cohere-asr.c`、`opsllama.ai`、`sebastianraschka.com`、`seangoedecke.com`、`blog.tomashobza.eu`、`ssdnodes.com`、`tunbury.org`、`neilmacintyre.com`、`blog.peng.ly`、`aisi.gov.uk`、`vllm.ai/blog/rss.xml`、`blog.cloudflare.com/rss/`、`ollama.com/blog/rss.xml`、`unsloth.ai/blog`、`vllm-project/vllm`、`vllm-project/vllm-omni`、`sgl-project/sglang`、`ggml-org/llama.cpp`、`unslothai/unsloth`、`magnitudedev/magnitude`、`google/anneal`、`openface-ai/openface`、`A79-ai/ampup-memory`、`zed-industries/gpui` 与 `deepmind.google`。
- **失败/受限来源**：匿名 `api.github.com` 存在速率限制（已全部通过已认证 `gh` CLI 完成核实）；arXiv `cs.LG`/`cs.CL`/`cs.SE` 周末 RSS 为 0 篇且 `cs.AI` 周六 RSS 沿用早先条目（已通过 `export.arxiv.org` API 与 HF Daily Papers 增量补全）；`lakefs.io` 与 `sebastianraschka.com/llm-architecture-gallery/qwen-sparse-attention/` 静态脚本抓取返回 HTTP 403/406（已用 `google:browse` 核实）；`neilmacintyre.com`、`cribbinsb.github.io/nanocodec/`、`kennelbench.pet`、`no-slop-ui.dev`、`dsh.works`、`magazine.sebastianraschka.com` 与 `simonwillison.net/2026/Dec/12/datasette-auth-atproto/` 在浏览工具受限（已通过直接 HTTP 请求与关联 GitHub 仓库核验）；`no-slop-ui.dev`、`kennelbench.pet`、`agentlanguages.dev`、`anorak.sh` 与 `panemog.pdl.wtf` 页面缺精确发布日期（已按规则置空并归入“日期未确认”，`dsh.works` 核验无新增变动不重复收录）。
- **候选与保留**：初始筛选候选 **169** 项，剔除昨日已覆盖且无新增实质动态的重复条目及非 AI/开源噪声后最终保留 **112** 个唯一来源；最终保留来源大于 0，未触发二次补搜（`secondPass=false`）。

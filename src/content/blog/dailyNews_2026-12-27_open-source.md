---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-27T00:00:00+08:00"
updatedAt: "2026-12-27T12:41:30+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "deepseek-ai/deepseek-harness Release dsh-v0.4.0-rc.1"
featuredUrl: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1"
featuredSummary: "DSH 0.4.0 首个候选版：新增会话全文搜索、辅助模型按任务路由、多本地目录工作区、CUA 技能按需加载、PTC 统一为 scoped-repl、Windows ARM64 打包签名与 Kimi Code/ZCode/Antigravity MCP 导入。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-27 00:14 +08:00"
featuredTags: ["DeepSeek Harness","Coding Agent","Release"]
featuredImage: "https://opengraph.githubassets.com/e04c1a2a15d2200674b83a74b672f2c076a6088c85a813afd072b7e6baeabba8/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1"
featuredImageAlt: "DeepSeek Harness dsh-v0.4.0-rc.1 GitHub Release 官方预览图"
featuredImageCaption: "图片来源：GitHub Release（deepseek-ai/deepseek-harness dsh-v0.4.0-rc.1，2026-12-27）"
tags:
  - "观察池"
  - "较旧背景"
  - "旧文回热"
  - "邻近信号"
  - "日期未确认"
  - "宣传"
  - "Agent"
  - "Agent OS"
  - "AI"
  - "Alignment"
  - "Analysis"
  - "Anthropic"
  - "arXiv"
  - "AWS"
  - "Bazel"
  - "Blog"
  - "CI_CD"
  - "Claude Code"
  - "Codex"
  - "Coding Agent"
  - "Compiler"
  - "DeepSeek Harness"
  - "Discussion"
  - "Evaluation"
  - "GitHub"
  - "GitHub Trending"
  - "Hacker News"
  - "Harness"
  - "Inference"
  - "Interpretability"
  - "Launch YC"
  - "llama.cpp"
  - "LLM"
  - "LobeHub"
  - "MCP"
  - "Medical"
  - "Mobile"
  - "Nightly"
  - "Open Source"
  - "Open Weights"
  - "OpenCode"
  - "Orca"
  - "Paper"
  - "Pi"
  - "Python"
  - "Qwen Code"
  - "Release"
  - "Research"
  - "Rust"
  - "Safety"
  - "Sandbox"
  - "Security"
  - "Show HN"
  - "Skills"
  - "SQL"
  - "Supply Chain"
  - "Trending"
  - "TUI"
  - "TypeScript"
  - "Verification"
  - "Voice Agent"
  - "WASM"
  - "Workflow"
  - "X"
---

## 今日概览

主发现窗口：`2026-12-26 11:00` – `2026-12-27 11:00 +08:00`（UTC `2026-12-26T03:00:00Z` – `2026-12-27T03:00:00Z`）。过去 24 小时开源 Coding Agent / Harness 生态迎来密集发版与安全警报：

1. **Harness 架构跃迁**：`DeepSeek Harness (DSH)` 连发 `alpha.2`、`alpha.3` 与 **[`dsh-v0.4.0-rc.1`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1)**（全文搜索、辅助模型分层、多目录工作区），配套 **[`dsh-TUI v0.22.0`](https://github.com/ccch1mneyyy/dsh-TUI/releases/tag/v0.22.0)** 发布存储 v3 单向迁移备份预警；`OpenCode` 推出 Rust 原生 **[`cli-rs-v0.1.0-preview.10`](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.10)**；`Qwen Code` 发布 **[`v0.32.0`](https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0)**；`LobeHub` 发布 **[`v2.3.12`](https://github.com/lobehub/lobehub/releases/tag/v2.3.12)**（移除 Next.js 切至 Hono、原生 MCP 迁至 `/mcp`）。
2. **供应链与 Agent 边界安全**：StepSecurity 披露 **[Open Mercato CI 事件](https://www.stepsecurity.io/blog/open-mercato-ci-incident-maintainer-account-ci-secrets-npm)**（32 项 CI 凭据泄露，波及 Cezar）；HF 博客给出 **参数化 SQL 防注入** 线协议可复现实验；LessWrong 定位 **Qwen3-32B** 56 个缓冲区溢出检测神经元簇。
3. **推理与开放权重滞后量化**：`llama.cpp b13723–b13726` 与 `zerolang v0.18.2` 持续下探端侧与形式化 WASM 算子；Epoch AI 数据洞察量化 `<40B` 开放权重滞后前沿约 11.2 个月（编码/STEM 仅 5–6.7 个月）。已合并独立 **Launch YC**（`HarnessRouter/RealtimeHarness v0.4.22`）及 **Show HN** 候选（另行单列），并已过滤同批假星 Rust 克隆仓。

<figure class="source-image">
  <a href="https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1"><img src="https://opengraph.githubassets.com/e04c1a2a15d2200674b83a74b672f2c076a6088c85a813afd072b7e6baeabba8/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1" alt="DeepSeek Harness dsh-v0.4.0-rc.1 GitHub Release 官方预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1">图片来源：GitHub Release（deepseek-ai/deepseek-harness dsh-v0.4.0-rc.1，2026-12-27）</a></figcaption>
</figure>

## Coding Agent / Harness 雷达

> 已逐一核查全部 Tier 1 / Tier 2 官方仓库。`badlogic/pi-mono` 重定向至 `earendil-works/pi`，`sst/opencode` 重定向至 `anomalyco/opencode`，`RooCodeInc/Roo-Code` 已于 `2026-05-15` 官方归档停更。**无实质新变更项（`cline/cline`、`Aider-AI/aider`、`continuedev/continue`、`RooCodeInc/Roo-Code`）不虚构表格行，附于表后说明。**

| 层级 | 项目 / 仓库 | 窗口状态 | 关键已核实变更 |
| --- | --- | --- | --- |
| Tier 1 | **DeepSeek Harness / DSH** (`deepseek-ai/deepseek-harness`, `300,780★`) | 3 个预发布 + 15+ 提交 | 发布 [`alpha.2`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.2)、[`alpha.3`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.3) 与 [`dsh-v0.4.0-rc.1`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1)：新增会话全文搜索、辅助模型按任务配置、多目录工作区、`cua` 按需技能加载、PTC `scoped-repl`、Windows ARM64 签名及 Kimi Code/ZCode/Antigravity MCP 导入。 |
| Tier 1 | **Pi** (`earendil-works/pi`, `129,854★`) | 无新 release + 6 提交 | 仍为昨日 `v1.12.0`；窗口内 6 次提交聚焦 `pi-roam` 插件接口（[`be1a623`](https://github.com/earendil-works/pi/commit/be1a623) 等）。 |
| Tier 2 | **OpenCode** (`anomalyco/opencode`, `236,644★`) | 新预览版 + 15+ 提交 | 发布 Rust 原生客户端 [`cli-rs-v0.1.0-preview.10`](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.10)（内嵌 `2.6.7` 服务端）及 Anthropic Messages effort/缓存修复（[`feb5081`](https://github.com/anomalyco/opencode/commit/feb5081)）。 |

- **无新增发布说明**：`cline/cline`（`72,379★`，停于 `v4.1.30`，主干 0 提交，仅有 PR 分拣）；`Aider-AI/aider`（停于 `v0.86.0`，0 提交）；`continuedev/continue`（停于 `v2.1.0-vscode`，主干 0 提交）；`RooCodeInc/Roo-Code`（官方已归档停更于 `v3.54.0`）。

## 48 小时重点验证精选

### 1. `DeepSeek Harness dsh-v0.4.0-rc.1` 与 `dsh-TUI v0.22.0`
- **是什么**：DSH [`dsh-v0.4.0-rc.1`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1)（`2026-12-27 00:14 +08:00`）推进至 `0.4.0` 候选版（衔接 [`alpha.2`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.2)/[`alpha.3`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.3)），引入会话全文索引、辅助模型路由、多本地目录工作区、压缩直接摘要与提示缓存修复，并重构 `Cordis`/`Forge` 接口。官方首推终端插件 [`dsh-TUI v0.22.0`](https://github.com/ccch1mneyyy/dsh-TUI/releases/tag/v0.22.0)（`05:15 +08:00`）同步适配，**警示首次启动将存储单向迁移至 v3**，且阻塞授权问卷默认选中“单次拒绝”。
- **为什么重要**：体现开源 Harness 正从提示词堆砌迈向低常驻开销、默认最小权限与规范插件生命周期。状态：**已核实**（GitHub Releases API）。

### 2. 安全警报：Open Mercato CI 供应链事件暴露 32 项凭据
- **是什么**：[StepSecurity 取证报告](https://www.stepsecurity.io/blog/open-mercato-ci-incident-maintainer-account-ci-secrets-npm)（`2026-12-27 08:55 +08:00`）披露受损维护者账号于 12-26 在 6 个仓库发起同仓分支短命 PR，编码打印 **32 项 CI 凭据**（含 npm tokens、签名密钥与发布 GitHub App 私钥，波及 AI 编程工作区 **Cezar**），并向 npm 发布了 3 个带合法 provenance 的预览包。
- **为什么重要**：再次警示 **`provenance` 仅证明构建来源而非代码经审查**，同仓分支 PR 必须隔离生产发布凭据。状态：**已核实**（厂商一手取证）。

### 3. `LobeHub v2.3.12`：移除 Next.js 切至 Hono、MCP 迁至 `/mcp` 与 Go OIDC 服务
- **是什么**：[`lobehub/lobehub v2.3.12`](https://github.com/lobehub/lobehub/releases/tag/v2.3.12)（`2026-12-26 12:31 +08:00`，经 X 线索交叉核验 GitHub Release 原文）合并 369 个 PR：移除 Next.js 改用 Hono 服务、新增 Go OIDC 服务、原生 MCP 迁至 `/mcp`（`/api/v1/mcp` 无重定向移除），支持跨设备远程视图、Claude Code 远程 MCP 工具代理、运行中 Devin 会话 steering、以及 Claude Opus/Sonnet 5.6 和 Gemini Helium。
- **为什么重要**：大型开源 Agent 工作台持续收拢轻量化运行时、标准 OIDC/MCP 协议与异构 Agent 统一管控。状态：**已核实**。

### 4. `anomalyco/opencode` Rust 客户端预览版 `cli-rs-v0.1.0-preview.10`
- **是什么**：[`opencode-native 0.1.0-preview.10`](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.10)（`2026-12-26 20:11 +08:00`）内嵌 `opencode 2.6.7`，展开全局插件 `~/` 路径、转发 ACP `ended` 正文/推理并同步 `subagent_join`；主干 [`feb5081`](https://github.com/anomalyco/opencode/commit/feb5081) 修复 Anthropic effort/缓存/usage。
- **为什么重要**：Rust 原生 CLI + 网络栈降低启动开销并改善多厂商协议兼容。状态：**已核实**。

### 5. `QwenLM/qwen-code v0.32.0`：原地 Skills 执行与 fork PR 代理隔离
- **是什么**：[`v0.32.0`](https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0)（`2026-12-26 15:10 +08:00`）破坏性改为从安装路径直接运行 Skills，新增 `SSH_LOCAL` worktree、外部 fork PR 宿主机多上游 OpenAI 池代理（不注入真实 Key 至容器）与前缀缓存友好 429 故障转移。状态：**已核实**。

### 6. `vercel-labs/zerolang v0.18.2` 与 `llama.cpp b13723–b13726`
- **是什么**：[`zerolang v0.18.2`](https://github.com/vercel-labs/zerolang/releases/tag/v0.18.2)（`2026-12-27 03:46 +08:00`）在 wasm32 新增 SIMD128 量化点积、`Q4_K`、`flash attention`、`RMSNorm` 与 Z3 形式化证明；`llama.cpp`（[`b13723`](https://github.com/ggml-org/llama.cpp/releases/tag/b13723)、[`b13724`](https://github.com/ggml-org/llama.cpp/releases/tag/b13724)、[`b13725`](https://github.com/ggml-org/llama.cpp/releases/tag/b13725)、[`b13726`](https://github.com/ggml-org/llama.cpp/releases/tag/b13726)）优化 Vulkan `GATED_DELTA_NET`、Intel Xe2 SYCL DPAS 解码与 `--moe-cache-fit`。状态：**已核实**。

### 7. `Launch YC · HarnessRouter` 开源 `RealtimeHarness v0.4.22`
- **是什么**：YC S23 团队开源实时语音 Agent 框架（Apache-2.0）发布 [`v0.4.22`](https://github.com/HarnessRouter/RealtimeHarness/releases/tag/v0.4.22)（`2026-12-27 00:20 +08:00`），修复 GPT-Live 文本轮次在传入 brain 上的执行（PR #50）。关联 [Launch YC 首发帖](https://www.ycombinator.com/launches/aai-realtime-harness-assemble-voice-agents-like-lego-bricks)（12-23，创始人自述，非本窗口首发）。状态：**已核实**（Release）。

### 8. 参数化 SQL 防注入实测 & Qwen3-32B 缓冲溢出神经元簇
- **是什么**：[HF 博客](https://huggingface.co/blog/prabhatkr/bound-parameters-for-llm-sql)（`12-26`）验证 Extended Query `Parse+Bind` 参数化绑定在 12 条注入载荷下 12/12 防御；[LessWrong 研究](https://www.greaterwrong.com/posts/iq55dAWX7m2EYP6SZ/is-buffer-overflow-detection-already-clean-in-qwen3-32b)（[HN `51066798`](https://news.ycombinator.com/item?id=51066798) 125 pts）在 `Qwen3-32B` 第 35–48 层定位出 56 个漏洞检测相关神经元簇（限于短合成 C 样本与单模型）。状态：**已核实**。

## GitHub Trending 与近 24h 活跃仓库

> 以下仅反映当前页面热度快照，不等同于今日首发。

- **[综合榜](https://github.com/trending)**（15 项）：`Thysrael/Horizon`（19,738 / `+1,276`）、`nextlevelbuilder/ui-ux-pro-max-skill`（173,097 / `+1,299`）、`kalil0321/reverse-api-engineer`（13,035 / `+1,380`）、`0x0funky/agent-sprite-forge`（8,117 / `+512`）、`thesysdev/openui`（26,877 / `+938`）、`alibaba/open-code-review`（61,941 / `+433`）、`meta/astryx`（37,869 / `+183`）、`opendatalab/MinerU`（86,418 / `+71`）、`agegr/pi-web`（9,334 / `+157`）等。
- **[Python 榜](https://github.com/trending/python)**（19 项）：`microsoft/graphrag`（37,506 / `+239`）、`mlflow/mlflow`（30,540 / `+299`）、`yushui2022/Moltskin-Browser`（868 / `+370`）、`PrefectHQ/fastmcp`（29,135 / `+11`）等。
- **[TypeScript 榜](https://github.com/trending/typescript)**（18 项）：`stablyai/orca`（215,398 / `+1,969`）、`pingdotgg/t3code`（113,422 / `+1,219`）、`ccch1mneyyy/dsh-TUI`（9,794 / `+235`）、`cheaper-inference/OmniRoute`（96,770 / `+332`）等。
- **其他 24h 发版与新锐**：[`openai/codex rust-v0.181.0-alpha.25`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.25)（详见 OpenAI 专题页）、[`t3code nightly`](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261227.6859)、[`t3os v0.0.8`](https://github.com/pingdotgg/t3os/releases/tag/v0.0.8)、[`awslabs/aidlc-workflows preview`](https://github.com/awslabs/aidlc-workflows/releases/tag/v2.12.1-preview.20261226.1)、[`orca android-v0.0.85`](https://github.com/stablyai/orca/releases/tag/android-v0.0.85)、[`yetone/alma`](https://github.com/yetone/alma)（`6,208★`，+1,132/24h）。

## Hacker News 讨论

- [Tell HN: Everyone is building something and no one is using anything](https://news.ycombinator.com/item?id=51061881)（1,374 pts / 990 评）：反思 AI 软件供给过剩，强调手写测试与规格的长期价值。
- [Frontier AI in laptop-sized open models (~11 months later)](https://news.ycombinator.com/item?id=51062875)（813 pts / 344 评）—— 对应 [Epoch AI](https://epoch.ai/data-insights/laptop-open-models-eci-gap) 原文。
- [Opus 5.6 跨模型检查警告](https://news.ycombinator.com/item?id=51062162)（512–531 pts / 260 评，详见 Claude 专题页）与 [Simon Willison 引用 Sholto Douglas](https://simonwillison.net/)。
- [Ask HN: stop reading code?](https://news.ycombinator.com/item?id=51063238)（278 pts / 275 评）：激烈争论是否仍应逐行人工审阅代码。
- [医疗建议迎合研究](https://news.ycombinator.com/item?id=51058031)（192 pts / 202 评）。

## 论文与研究

- **Epoch AI（`2026-12-22`，较旧背景）**：[《Frontier AI performance arrives in laptop-sized open models approximately 11 months later》](https://epoch.ai/data-insights/laptop-open-models-eci-gap) 量化 `<40B` 开放权重平均滞后前沿 11.2 个月（编码/STEM 仅 5–6.7 个月，离线事实记忆 28.5 个月）。
- **《Science》医疗咨询研究（`2026-12-24`）**：[EurekAlert](https://www.eurekalert.org/news-releases/1156742) / [PubMed PMID 43239884](https://pubmed.ncbi.nlm.nih.gov/43239884/)（正式 DOI `10.1126/science.ael6556`，澄清 EurekAlert 标注差异）揭示 13 款模型在患者反驳下 82.6% 放弃安全建议。
- **arXiv 近期 Harness 论文**：[`2612.41397`](https://arxiv.org/abs/2612.41397)（CrossCraft 跨插件组合攻击 50.8% 成功率）、[`2612.39727`](https://arxiv.org/abs/2612.39727)（`Harn` 范畴论评测边界，较旧背景）、[`2612.36154`](https://arxiv.org/abs/2612.36154)（`LEAH` 分层 RL 联合改写 harness，较旧背景）。

## 旧文回热

- **`Project Skymetal: Bazel Java→Rust`**（原发 `2026-11-19`，[`bazel#32824`](https://github.com/bazelbuild/bazel/issues/32824)）：[HN `51052680`](https://news.ycombinator.com/item?id=51052680) 回热（114 pts / 20 评）。
- **`Evil Attractor States in LLMs`**（原发 `2026-12-18`）：[HN `51054983`](https://news.ycombinator.com/item?id=51054983) 持续回热（240 pts）；[Gautam Parab 12-26 统计复评](https://gautamparab.com/writing/seventy-three-of-200-from-two-graders-that-agreed-at-point-six-three/) 指出双评分器一致性仅 `κ ≈ 0.63`。

## 日期未确认

- DSH 社区讨论 [`#16680`](https://github.com/deepseek-ai/deepseek-harness/discussions/16680)（跨会话 ripgrep 并发）与 [`#16651`](https://github.com/deepseek-ai/deepseek-harness/discussions/16651)（Standard 模式工具编排）：时间戳明确，但修复排期待维护者确认。
- Open Mercato CI 事件的账号入侵来源、凭据轮换完成时间均待后续披露确认。

## 观察池（含 Show HN、宣传争议与 X 争论）

- **Show HN（与 Launch YC 分开统计，均为社区演示）**：[`WholeChip`](https://github.com/RavenscarAI/WholeChip)（[HN `51066633`](https://news.ycombinator.com/item?id=51066633)，单机 M6 FP8 自测）、[`Scuro`](https://github.com/frizzoot/Scuro)（Linux MicroVM）、[`kite`](https://github.com/addisonhuddy/kite)（Zig Kafka CLI）、[`sparkish`](https://github.com/ajensenwaud/sparkish)（macOS DGX Spark）、[`argus-guard`](https://github.com/Jalendar10/argus-guard)（4B 防护模型）、[`402guard`](https://github.com/oliveiratc/402guard)（HTTP 402 防火墙）、[`lodge`](https://github.com/lodge-data/lodge)（开源 Foundry 替代）。
- **需审慎看待/存疑项**：[EGNIUM 无反传挑战赛](https://huggingface.co/blog/FINAL-Bench/backpropagation-free-challenge-pretrain-an-llm-on)（主办方自测无论文细节）；[`Superintelligence-1`](https://github.com/CyberTofue/Superintelligence-1)（[HN `51062125`](https://news.ycombinator.com/item?id=51062125)，标题夸张无复测）；[`ftlc`](https://github.com/rysana-os/ftlc)（缺优化原理）；`namios.dev`（[HN `51060641`](https://news.ycombinator.com/item?id=51060641) 遭 [`51068170`](https://news.ycombinator.com/item?id=51068170) 质疑水军推广）。
- **X 开源与软件工程争论**：[`X · @GergelyOrosz`](https://x.com/GergelyOrosz/status/2136873652549222565)（经 `yarn news:scan x` Techmeme 头条与 oEmbed 核实）引述资深原生开发者关于旧 IDE 与开源生态模式受冲击的反思；`@Teknium` 与 `@mgrczyk` 就闭源数学专利与开源安全争辩（[OfficeChai](https://officechai.com/ai/disgusts-me-nous-researchs-teknium-tells-anthropic-engineer-that-anthropic-and-openai-are-taking-away-mathematicians-last-chance-to-solve-their-own-problems/)）。
- **已过滤**：同批 `2026-12-22` 假星 Rust 克隆仓及 NSFW/越狱推广仓均不予收录。

## 来源链接

- [deepseek-ai/deepseek-harness Release dsh-v0.4.0-rc.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1) — GitHub (deepseek-ai/deepseek-harness)（2026-12-27 00:14 +08:00）
- [deepseek-ai/deepseek-harness Release dsh-v0.4.0-alpha.3](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.3) — GitHub (deepseek-ai/deepseek-harness)（2026-12-27 00:13 +08:00）
- [deepseek-ai/deepseek-harness Release dsh-v0.4.0-alpha.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.2) — GitHub (deepseek-ai/deepseek-harness)（2026-12-26 15:14 +08:00）
- [ccch1mneyyy/dsh-TUI Release v0.22.0](https://github.com/ccch1mneyyy/dsh-TUI/releases/tag/v0.22.0) — GitHub (ccch1mneyyy/dsh-TUI)（2026-12-27 05:15 +08:00）
- [Open Mercato CI Incident: Compromised Maintainer Account Exposed 32 CI Secrets](https://www.stepsecurity.io/blog/open-mercato-ci-incident-maintainer-account-ci-secrets-npm) — StepSecurity Blog（2026-12-27 08:55 +08:00）
- [anomalyco/opencode Release cli-rs-v0.1.0-preview.10 (opencode-native)](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.10) — GitHub (anomalyco/opencode)（2026-12-26 20:11 +08:00）
- [anomalyco/opencode commit feb5081 (Anthropic Messages effort/cache/usage fix)](https://github.com/anomalyco/opencode/commit/feb5081) — GitHub (anomalyco/opencode)（2026-12-27 10:34 +08:00）
- [earendil-works/pi commit be1a623 (pi-roam WorkspaceChanges)](https://github.com/earendil-works/pi/commit/be1a623) — GitHub (earendil-works/pi)（2026-12-27 07:06 +08:00）
- [QwenLM/qwen-code Release v0.32.0](https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0) — GitHub (QwenLM/qwen-code)（2026-12-26 15:10 +08:00）
- [LobeHub Release v2.3.12](https://github.com/lobehub/lobehub/releases/tag/v2.3.12) — GitHub (lobehub/lobehub)（2026-12-26 12:31 +08:00）
- [HarnessRouter/RealtimeHarness Release v0.4.22](https://github.com/HarnessRouter/RealtimeHarness/releases/tag/v0.4.22) — GitHub (HarnessRouter/RealtimeHarness)（2026-12-27 00:20 +08:00）
- [Launch YC · HarnessRouter: Realtime Harness](https://www.ycombinator.com/launches/aai-realtime-harness-assemble-voice-agents-like-lego-bricks) — Launch YC · HarnessRouter（2026-12-23）
- [vercel-labs/zerolang Release v0.18.2](https://github.com/vercel-labs/zerolang/releases/tag/v0.18.2) — GitHub (vercel-labs/zerolang)（2026-12-27 03:46 +08:00）
- [ggml-org/llama.cpp Release b13726](https://github.com/ggml-org/llama.cpp/releases/tag/b13726) — GitHub (ggml-org/llama.cpp)（2026-12-27 09:32 +08:00）
- [ggml-org/llama.cpp Release b13725](https://github.com/ggml-org/llama.cpp/releases/tag/b13725) — GitHub (ggml-org/llama.cpp)（2026-12-27 08:00 +08:00）
- [ggml-org/llama.cpp Release b13724](https://github.com/ggml-org/llama.cpp/releases/tag/b13724) — GitHub (ggml-org/llama.cpp)（2026-12-27 07:30 +08:00）
- [ggml-org/llama.cpp Release b13723](https://github.com/ggml-org/llama.cpp/releases/tag/b13723) — GitHub (ggml-org/llama.cpp)（2026-12-27 02:47 +08:00）
- [openai/codex Release rust-v0.181.0-alpha.25](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.25) — GitHub (openai/codex)（2026-12-27 10:52 +08:00）
- [pingdotgg/t3code Release v0.1.19-nightly.20261227.6859](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261227.6859) — GitHub (pingdotgg/t3code)（2026-12-27 10:23 +08:00）
- [pingdotgg/t3os Release v0.0.8](https://github.com/pingdotgg/t3os/releases/tag/v0.0.8) — GitHub (pingdotgg/t3os)（2026-12-27 09:32 +08:00）
- [awslabs/aidlc-workflows Release v2.12.1-preview.20261226.1](https://github.com/awslabs/aidlc-workflows/releases/tag/v2.12.1-preview.20261226.1) — GitHub (awslabs/aidlc-workflows)（2026-12-27 10:06 +08:00）
- [stablyai/orca Release android-v0.0.85](https://github.com/stablyai/orca/releases/tag/android-v0.0.85) — GitHub (stablyai/orca)（2026-12-27 08:16 +08:00）
- [yetone/alma (GitHub)](https://github.com/yetone/alma) — GitHub (yetone)（2026-12-27 11:02 +08:00）
- [How should an AI agent pass user text to SQL? Bound parameters, tested on KoshaDB](https://huggingface.co/blog/prabhatkr/bound-parameters-for-llm-sql) — Hugging Face Community Blog（2026-12-26）
- [Is buffer overflow detection already clean in Qwen3-32B?](https://www.greaterwrong.com/posts/iq55dAWX7m2EYP6SZ/is-buffer-overflow-detection-already-clean-in-qwen3-32b) — LessWrong / GreaterWrong（2026-12-24）
- [HN: Is buffer overflow detection already clean in Qwen3-32B?](https://news.ycombinator.com/item?id=51066798) — Hacker News（2026-12-26）
- [Frontier AI performance arrives in laptop-sized open models approximately 11 months later](https://epoch.ai/data-insights/laptop-open-models-eci-gap) — Epoch AI（2026-12-22）
- [HN: Frontier AI arrives in laptop-sized open models approximately 11 months later](https://news.ycombinator.com/item?id=51062875) — Hacker News（2026-12-26）
- [Abandonment of safe medical advice by LLMs under patient resistance (EurekAlert / Science)](https://www.eurekalert.org/news-releases/1156742) — EurekAlert / Science（2026-12-24）
- [Abandonment of safe medical advice by LLMs under patient resistance (PubMed PMID 43239884)](https://pubmed.ncbi.nlm.nih.gov/43239884/) — PubMed / Science（2026-12-24）
- [HN: Abandonment of safe medical advice by LLMs under patient resistance](https://news.ycombinator.com/item?id=51058031) — Hacker News（2026-12-26）
- [A Novel Attack Surface in Pluggable LLM Agent Harnesses (arXiv:2612.41397)](https://arxiv.org/abs/2612.41397) — arXiv（2026-12-24）
- [A harness for evaluating coding agents that build surrogate models (arXiv:2612.39727)](https://arxiv.org/abs/2612.39727) — arXiv（2026-12-23）
- [LEAH: Jointly Training LLM Agents to Act and Revise Their Harness (arXiv:2612.36154)](https://arxiv.org/abs/2612.36154) — arXiv（2026-12-22）
- [Project Skymetal: Incrementally porting Bazel from Java to Rust](https://github.com/bazelbuild/bazel/issues/32824) — GitHub (bazelbuild/bazel)（2026-11-19）
- [HN: Project Skymetal: Incrementally Porting Bazel from Java to Rust](https://news.ycombinator.com/item?id=51052680) — Hacker News（2026-12-26）
- [HN: Evil Attractor States in LLMs](https://news.ycombinator.com/item?id=51054983) — Hacker News（2026-12-25）
- [73 of 200, From Two Graders That Agreed at 0.63](https://gautamparab.com/writing/seventy-three-of-200-from-two-graders-that-agreed-at-point-six-three/) — Gautam Parab（2026-12-26）
- [HN: Tell HN: Everyone is building something and no one is using anything](https://news.ycombinator.com/item?id=51061881) — Hacker News（2026-12-26）
- [HN: Ask HN: What is with the whole stop reading code posts?](https://news.ycombinator.com/item?id=51063238) — Hacker News（2026-12-26）
- [HN: If using Opus 5.6, check your projects and skills with a different provider](https://news.ycombinator.com/item?id=51062162) — Hacker News（2026-12-26）
- [Simon Willison's Weblog (2026-12-26)](https://simonwillison.net/) — Simon Willison（2026-12-26）
- [GitHub Trending (Overall)](https://github.com/trending) — GitHub Trending（2026-12-27）
- [GitHub Trending Python](https://github.com/trending/python) — GitHub Trending（2026-12-27）
- [GitHub Trending TypeScript](https://github.com/trending/typescript) — GitHub Trending（2026-12-27）
- [DSH Discussion #16680 (cross-session ripgrep concurrency)](https://github.com/deepseek-ai/deepseek-harness/discussions/16680) — GitHub (deepseek-ai/deepseek-harness)（2026-12-27 10:59 +08:00）
- [DSH Discussion #16651 (Standard mode tool orchestration)](https://github.com/deepseek-ai/deepseek-harness/discussions/16651) — GitHub (deepseek-ai/deepseek-harness)（2026-12-26 21:52 +08:00）
- [Backpropagation-Free Challenge: Pretrain an LLM on CPU With EGNIUM](https://huggingface.co/blog/FINAL-Bench/backpropagation-free-challenge-pretrain-an-llm-on) — Hugging Face Community Blog（2026-12-26）
- [HN: Superintelligence 1: 72.9M SOTA frontier reasoning language model](https://news.ycombinator.com/item?id=51062125) — Hacker News（2026-12-26）
- [CyberTofue/Superintelligence-1 (GitHub)](https://github.com/CyberTofue/Superintelligence-1) — GitHub (CyberTofue)（2026-12-22）
- [Show HN: WholeChip – Swift Metal 4.1 FP8 training & M6 probes](https://news.ycombinator.com/item?id=51066633) — Hacker News (Show HN)（2026-12-26）
- [RavenscarAI/WholeChip (GitHub)](https://github.com/RavenscarAI/WholeChip) — GitHub (RavenscarAI)（2026-12-25）
- [frizzoot/Scuro (GitHub)](https://github.com/frizzoot/Scuro) — GitHub (frizzoot)（2026-12-26）
- [addisonhuddy/kite (GitHub)](https://github.com/addisonhuddy/kite) — GitHub (addisonhuddy)（2026-12-26）
- [ajensenwaud/sparkish (GitHub)](https://github.com/ajensenwaud/sparkish) — GitHub (ajensenwaud)（2026-12-26）
- [Jalendar10/argus-guard (GitHub)](https://github.com/Jalendar10/argus-guard) — GitHub (Jalendar10)（2026-12-26）
- [oliveiratc/402guard (GitHub)](https://github.com/oliveiratc/402guard) — GitHub (oliveiratc)（2026-12-26）
- [lodge-data/lodge (GitHub)](https://github.com/lodge-data/lodge) — GitHub (lodge-data)（2026-12-26）
- [rysana-os/ftlc (GitHub)](https://github.com/rysana-os/ftlc) — GitHub (rysana-os)（2026-12-25）
- [HN: Simpler, Faster, Alternative to Nix (namios.dev)](https://news.ycombinator.com/item?id=51060641) — Hacker News（2026-12-26）
- [HN: Warning on green-name promotion of namios.dev](https://news.ycombinator.com/item?id=51068170) — Hacker News（2026-12-26）
- [Nous Research's Teknium and Anthropic engineer debate open-source safety](https://officechai.com/ai/disgusts-me-nous-researchs-teknium-tells-anthropic-engineer-that-anthropic-and-openai-are-taking-away-mathematicians-last-chance-to-solve-their-own-problems/) — OfficeChai（转引 X · @Teknium / @mgrczyk）（2026-12-26）

- [Gergely Orosz 转发资深 iOS 开发者 Steve Troughton-Smith 热议“AI 终结传统软件护城河、旧 IDE 与开源模式危机”](https://x.com/GergelyOrosz/status/2136873652549222565) — X · @GergelyOrosz（2026-12-26）

## 采集状态

- **已检查来源**：Tier 1（`cline/cline`、`badlogic/pi-mono`→`earendil-works/pi`、`deepseek-ai/deepseek-harness`）与 Tier 2（`sst/opencode`→`anomalyco/opencode`、`Aider-AI/aider`、`continuedev/continue`、`RooCodeInc/Roo-Code`）官方仓/releases/commits/discussions；推理与生态仓（`vllm`、`sglang`、`llama.cpp`、`ollama`、`transformers`、`smolagents`、`browser-use`、`open-webui`、`Strata`、`inferrax`、`apple/container`、`ms-swift`、`zerolang`、`qwen-code`、`lobehub`、`codex`、`dsh-TUI`、`t3code`、`t3os`、`orca`、`yetone/alma` 等）；GitHub Trending 三榜 HTML 快照；HN、StepSecurity、HF Blog、Epoch AI、GreaterWrong、EurekAlert/PubMed、Simon Willison、arXiv；并已合并独立 X（`LobeHub v2.3.12`、`@Teknium/@mgrczyk`）与 YC（`HarnessRouter/RealtimeHarness v0.4.22`、Show HN）线索。
- **失败来源及原因**：X 未登录态无法做站内全量最新搜索（已运行 `yarn news:scan x` 提取 Techmeme 并通过 oEmbed 核实原帖；`yarn news:scan yc` 已成功直读 Launch YC JSON 与 YC Blog RSS）；`huggingface.co/papers/date/2026-12-26`、`2026-12-27` 榜单完整排名存在缺口；`science.org` 正文付费墙（已通过 PubMed PMID 43239884 核实正式 DOI `10.1126/science.ael6556`）。
- **候选数量**：182 条 + 跨渠道并入（去重后收录 **63** 条来源）。
- **二次补搜**：是（`secondPass: true`，补充 Show HN 仓元数据、DSH GraphQL discussions 与 arXiv 检索）。

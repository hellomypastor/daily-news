---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-15T00:00:00+08:00"
updatedAt: "2026-12-15T11:11:59+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "deepseek-ai/DeepSeek-V4.1-Flash-1214 (Hugging Face Model Card)"
featuredUrl: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214"
featuredSummary: "MIT 开源 763B 参数模型权重、并行工具调用、1M 上下文、Claude Code harness 自测与 OSWorld 82 题离线基准。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-14"
featuredTags: ["DeepSeek","Open Source","Computer Use","Coding Agent"]
featuredImage: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/resolve/main/assets/dsv41_pareto.png"
featuredImageAlt: "DeepSeek-V4.1-Flash-1214 在 DeepSWE v1.1 与 Terminal-Bench 4.1 上的性能与墙钟时间帕累托前沿对比图"
featuredImageCaption: "DeepSeek-V4.1-Flash-1214 通过并行工具调用压缩端到端任务耗时后的性能—墙钟时间帕累托前沿（来源：deepseek-ai/DeepSeek-V4.1-Flash-1214）。"
tags:
  - "观察池"
  - "较旧背景"
  - "旧文回热"
  - "日期未确认"
  - "Abliterated"
  - "Adoption"
  - "Agent"
  - "AI"
  - "API"
  - "Architecture"
  - "arXiv"
  - "Ascend 950DT"
  - "Bug"
  - "C"
  - "Changelog"
  - "Cline"
  - "CodeMode"
  - "Coding Agent"
  - "Computer Use"
  - "Context"
  - "DeepSeek"
  - "Distillation"
  - "Edge AI"
  - "Embodied Agent"
  - "Evaluation"
  - "Formal Verification"
  - "GitHub Trending"
  - "GRPO"
  - "GUI"
  - "Hardware"
  - "Harness"
  - "HN"
  - "IBM Research"
  - "Inference"
  - "LangChain"
  - "Lean 4"
  - "llama.cpp"
  - "LLM"
  - "Local LLM"
  - "LoRA"
  - "MCP"
  - "Mellea"
  - "Memory"
  - "Meta"
  - "Microsoft"
  - "MLX"
  - "Multi-Agent"
  - "Multimodal"
  - "Mutation Testing"
  - "Ollama"
  - "Open Source"
  - "OpenCode"
  - "Papers"
  - "Persistent Agent"
  - "Pi"
  - "Policy"
  - "Post-Training"
  - "Programmatic Inference"
  - "Prompt Cache"
  - "Python"
  - "Qwen"
  - "Release"
  - "REPL"
  - "Robotics"
  - "Rust"
  - "Sandbox"
  - "Security"
  - "Self-Improvement"
  - "Simon Willison"
  - "SLM"
  - "SQLite"
  - "Storage"
  - "Tool"
  - "Transformers"
  - "Trending"
  - "TRL"
  - "TypeScript"
  - "Verification"
  - "Video"
  - "Vision"
  - "vLLM"
  - "Vulkan"
  - "WeatherNext 2"
  - "WebAssembly"
  - "Weights Diff"
---

> 覆盖窗口（Asia/Shanghai）：过去 48 小时（`2026-12-13 11:00` 起），重点聚焦 `2026-12-14 11:00` 至 `2026-12-15 11:09` 的新增开源发布、Coding Agent / Harness 演进、工程博客、GitHub 日榜、HN 讨论与 arXiv/HF 最新论文；旧文回热、日期未确认与观察池候选单独标注。

## 今日概览

过去 24 小时最核心的技术主线集中在三条交汇处：**高并发执行与桌面级自主接管**、**代码与行为的形式化/确定性验证门禁**，以及 **AI 应用从“单轮对话”重构为“有权限隔离的持久后台智能体”**。

1. **DeepSeek-V4.1-Flash-1214（MIT 开源权重）与 DSH `0.3.0-rc.2` 同步落地**：763B 参数模型保留同一架构并全量更新权重，主攻并行工具调用降耗时、长程 Computer Use 桌面接管与集群/昇腾 950DT 算子生成；社区同日完成张量级 diff，确认 `encoding.py` 修补了伪造特殊 token 注入路径，同时也暴露了长程推理耗尽输出额度与工具集变更导致全段 prompt cache 失效的工程细节。
2. **Coding Agent 从“多写代码”走向“可控持久态”**：`earendil-works/pi` 一天内密集推进 40 余次提交，精细化子代理/顶层会话的 prompt cache 保温边界并上线可执行 HTML widgets；`anomalyco/opencode` 将 TypeScript 类型擦除引入 CodeMode 并试验基于 `psychoscript` 状态快照的持久化 JS REPL；LangChain 与 Harness.io 分别公开了持久后台重构实践与 StrykerJS 变异测试 CI 门禁实测。
3. **验证与沙箱化成为基础设施焦点**：Meta AI Research 开源 Leanified Hoare Logic（LHL）、`ProofCert` 与 `code-proof` 技能，把形式化不变量证明封装为编码 Agent 可调用的流程；IBM Research 发布基于 Mellea 与 GRPO 的 `Programmatic Inference`，让小模型通过生成自检与局部修复代码在多约束指令上追平更大模型。

## Coding Agent / Harness 雷达

### Tier 1 核心开源项目

- **DeepSeek Harness (`deepseek-ai/deepseek-harness`) — `dsh-v0.3.0-rc.2` 引入内置 Computer Use 与 `cua-mcp` 模板**
  - **发生了什么**：北京时间 12 月 14 日 16:36 发布预发行版 [`dsh-v0.3.0-rc.2`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2)，在插件页新增“自动电脑操作（Computer Use）”配置开关，为经 npm 分发的 Computer Use 辅助程序完成签名，提供官方 `dsh --profile cua-mcp` 启动模板（供 Claude Code、Cursor 等外部 MCP 客户端接入），合并 `#10399` 将底层运行时升级至 `pi-ai 1.10.0`，并修复旧版 profile 中 `agents` 字段启动报错与会话面板展开异常。
  - **社区一线实测信号**：过去 12 小时内 Discussions 密集反馈实际瓶颈——[#15678](https://github.com/deepseek-ai/deepseek-harness/discussions/15678) 指出工具集变更会导致整段 prompt cache 失效（单轮重算 42 万至 57 万 token）；`#15676` 报告 Flash 模型在推理阶段耗尽 256K 输出预算却无正文输出并导致桌面端重连卡死；`#15681` 指出大体积 `write` 载荷可能顶穿 V8 字符串长度上限。
  - **时间/状态**：2026-12-14T08:36:36Z（16:36 CST）发布；仓库 295,167★。

- **Pi Coding Agent (`earendil-works/pi`) — `p4` 缓存保温生命周期精修与可执行 HTML Widgets**
  - **发生了什么**：原 `badlogic/pi-mono` 已重定向至 [earendil-works/pi](https://github.com/earendil-works/pi)，官网 [Pi Changelog](https://pi.dev/changelog) 最新正式版仍为 12 月 11 日的 `v1.10.0`（支持 GPT-6.3 Astra 与延迟命名空间 `registerPendingNamespace`）。但 12 月 14 日 11:00 至 15 日 10:50 CST 之间 `main` 分支新增超 40 次提交：包括细化 `p4` prompt cache warming 生命周期（`891f6c5` 使子代理缓存保温随其运行结束而停止、顶层会话进入空闲；`de8a6b0` 禁止过期后发送付费重放请求并杜绝并发重叠；`21e8043` 改为按模型 `pi-ai` 层级追踪缓存行）、将 Pi 服务配置与插件迁入 `~/.config/pi/server/<name>` 与 `~/.config/pi/plugins`（`69804c8` / `#13160`），以及把 HTML 页面升级为支持代码执行与 `pi.send` 回传消息的交互式 HTML widgets（`55e70af` / `f7f1f3a`）。
  - **为什么重要**：直接命中长会话下后台缓存刷新失控产生额外账单、以及多会话/子代理前端状态隔离的工程痛点。
  - **时间/状态**：`main` 最新推送 `2026-12-15T02:50:10Z`（10:50 CST）；仓库 127,173★。

- **Cline (`cline/cline`) — 本周期无新增工程更新**
  - **状态核实**：[cline/cline](https://github.com/cline/cline) 最新正式版为 `v4.1.28`（2026-11-26），`pushed_at` 为 `2026-12-13T10:31:22Z`（最新提交 `df56020` 修复桌面端切换无推理能力模型时清除遗留 thinking level），12 月 14 日至今新增提交数为 0，`cline.bot/blog` 亦无 12 月新工程文章。

### Tier 2 与生态快检

- **OpenCode (`anomalyco/opencode`) — CodeMode 支持 TypeScript 擦除、实验性持久 JS REPL 与日活新高**
  - **代码进展**：[anomalyco/opencode](https://github.com/anomalyco/opencode) 最新标签仍为 `process-daemon-v0.6.1`（12-11），但 `dev` 分支在 12 月 14—15 日高频合入：`#70955` 为基于 `psychoscript` 的 CodeMode 启用 `typescript: true`（在执行、REPL 会话、`compile` 与 `scanTools` 中擦除类型注解，解决模型常写 TS 语法导致语法报错的问题，已用 10,032 条本地程序验证）；`#71151` 为未知 Claude Agent 上下文窗口设置 1M 回退；`#71140` 补充 `DeepSeek V4.1 Flash Fast` 控制台文档；`#71144`–`#71147` 持续推进桌面端零 DOM 分配流式渲染与行级 memoize。
  - **深度工程报道**：*The New Stack* 于 12 月 14 日报道（[OpenCode persistent JavaScript REPL](https://thenewstack.io/opencode-persistent-javascript-repl/)），Anomaly 团队正基于上月独立开源的字节码虚拟机 `psychoscript`（`0.19.0`）与 `#70294` 恢复的 `globalThis` 测试持久化 JavaScript REPL，允许 Agent 写一次辅助函数并通过状态序列化在跨轮次/跨进程恢复复用，避免重复造轮子。另据 [OpenCode DeepSeek 数据页](https://opencode.ai/data/deepseek)，过去两月 DeepSeek 系列在 OpenCode 累计处理 1,425T tokens（占总用量 72%），其中 12 月 14 日单日达 31T tokens、25.8 万独立用户。
- **Aider / Continue / Roo Code**：`Aider-AI/aider`（`50,474★`，`v0.86.0`，`pushed_at: 2026-05-22`）、`continuedev/continue`（`36,680★`，`v2.1.0-vscode`，最新 commit `2026-07-21`）与已于 `2026-05-15` 归档的 `RooCodeInc/Roo-Code`（`24,216★`）在过去 48 小时内均无新增代码提交或版本。
- **生态重点仓库动态**：
  - `QwenLM/qwen-code`（`31,387★`）：`v0.29.10-nightly.20261215` 落地，`#20586` 为独立会话列表接口增加 ETag/304 条件请求优化。
  - `openai/codex`（`138,520★`）：发布 `rust-v0.179.0-alpha.2`（12-14），12 月 15 日合入 `#68094` 为上下文文本增加按环境变量作用域隔离的凭证脱敏。
  - `google-gemini/gemini-cli`（`109,977★`）：发布 `v0.75.0-nightly.20261215`，`#30738` 修复命令安全校验对 `base64` 选项与路径的验证，`#30736` 在 `/bug` 报告中加入脱敏后的有界子代理上下文。
  - `pydantic/pydantic-ai`（`21,701★`）：12 月 15 日合入 `#17733`，允许本地其他进程通过 `pax sessions send` 向运行中的 Pax 会话以对等体身份发送消息，并修复多处任务与流渲染内存泄露。
  - `NousResearch/hermes-agent`（`272,370★`，`v1.0.4` 12-14）、`can1357/oh-my-pi`（`41,158★`，`v19.6.1` 12-14）、`langchain-ai/deepagents`（`32,009★`，`0.7.53` 12-14）、`aaif-goose/goose`（`57,682★`，`#13920` 修复压缩阶段奇数 tool response 截断异常）、`microsoft/FreeHand`（`11,854★`，[GitHub](https://github.com/microsoft/FreeHand)，极简单 Bash 工具 + ~200 词提示词基准模型于 12-14 修复图片预览复制保存、分支名校验与本地大图优化，同日获 *The New Stack* 专题剖析；注意其论文自测显示该极简架构在 11 项前沿模型设置上领先，但在较弱模型上仍弱于带预设工作流的专用 Harness）。

## 已验证亮点

### 1. DeepSeek-V4.1-Flash-1214 开源（MIT）：并行工具调用降耗时 + 长程 Computer Use + 昇腾 950DT 联合训练

DeepSeek 于 12 月 14 日全面更新网页、App 与 API（`model='deepseek-flash'`，价格与调用方式不变），并在 Hugging Face 开源 MIT 协议权重 https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214 。

<figure class="source-image">
  <a href="https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214"><img src="https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/resolve/main/assets/dsv41_pareto.png" alt="DeepSeek-V4.1-Flash-1214 在 DeepSWE v1.1 与 Terminal-Bench 4.1 上的性能与墙钟时间帕累托前沿对比图" loading="lazy" /></a>
  <figcaption><a href="https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214">DeepSeek-V4.1-Flash-1214 通过并行工具调用压缩端到端任务耗时后的性能—墙钟时间帕累托前沿（来源：deepseek-ai/DeepSeek-V4.1-Flash-1214）。</a></figcaption>
</figure>

- **核心技术更新**：官方更新日志（[English News](https://api-docs.deepseek.com/news/news261214/) / [中文公告](https://api-docs.deepseek.com/zh-cn/news/news261214/) / [Change Log](https://api-docs.deepseek.com/updates/)）披露该版本由**英伟达 GPU 与华为昇腾 950DT 联合训练**，总参数规模 763B（主干约 552B + Engram 196B + MTP 与视觉编码器），原生支持 1M 上下文窗口。能力上重点提升两项指标：（1）在相似总输出长度下通过**并行工具调用**减少阻塞等待，官方图表显示在 DeepSWE v1.1 与 Terminal-Bench 4.1 上的性能—墙钟时间帕累托前沿大幅左移；（2）系统性强化长程桌面接管（[Computer Use 指南](https://api-docs.deepseek.com/guides/computer_use/)），已适配 DeepSeek Harness `0.3.0-rc.2`、Codex（`@computer`）、Trycua，以及经 `dsh --profile cua-mcp` 接入的 Claude Code / Cursor / OpenCode（支持 macOS 14+ 与 Windows 11 x64，默认开启 `DSH_CUA_CONSENT=elicit` 逐应用授权）。
- **独立权重与编码安全 Diff**：第三方团队 Zharf 于 12 月 14 日完成 1017 与 1214 版本的逐张量检查（[Weights Diff](https://zharf.ai/blog/deepseek-v4-1-flash-1214-weights-diff)），确认两者 `config.json`、`model.py`/`kernel.py`/`engram.py` 及 `tokenizer.json` 逐字节一致（同为 96,085 个张量、约 510.3 GB 权重载荷），路由负载均衡偏置（`gate.bias` / `gate.bias_vl`）保持不变而采样层注意力与专家权重全面更新；尤为关键的是 `encoding.py` 中 `tokenize_prompt` 修补了在用户消息或工具输出中伪造 `<think>`、`｜DSML｜`、`<｜ref｜>` 等特殊标记被误切分为真实控制 token ID 的注入风险（Zharf 提醒纯 Jinja 模板无法阻止此路径，自部署 vLLM / SGLang 引擎需核查分词链路）。另配套推荐工具链 [`deepseek-ai/deepseek-recipe`](https://github.com/deepseek-ai/deepseek-recipe)（Rust+Python 协议编码库）提供三协议转换，该仓库最新代码停留在 10 月 19 日，本次被纳入官方生产推荐流程。
- **自测基准与证据边界**：Hugging Face 模型卡公布（全部编码类基准由 DeepSeek 在 Claude Code harness 中自测，OSWorld V2.1 带 `*` 为 82 题断网子集，THU-ResearchMath 为 65 题私有集，均尚缺独立第三方完整复现）：Terminal-Bench 4.1 达 `61.1`（1017 为 `39.2`）、Terminal-Bench Science 0.1 `46.5`（vs `11.3`）、SWE-sweep `13.1`（vs `4.9`）、OSWorld V2.1 `83.3*`（vs `74.9*`）、THU-ResearchMath `65.7`（vs `42.7`）；另官方新设两个闭源内部评测集 `Internal-RSI-Infra-Bench`（集群容错/分布式/Harness 开发）与 `Internal-Ascend-Kernel-Bench`（昇腾 950DT 算子编写），媒体引述图表数据称其在昇腾算子速度指标上较 1017 提升约 3.57 倍（非公开可复现集）。

### 2. Meta AI Research 开源《Code Proof For Everybody》：Leanified Hoare Logic、`ProofCert` 与 `code-proof` 技能

- **是什么**：Meta AI Research 于 12 月 14 日发布长文 [Code Proof For Everybody](https://research.meta.ai/blog/code-proof-for-everybody)，并同步开源三个核心仓库：Agent 技能包 [`facebookresearch/code-proof`](https://github.com/facebookresearch/code-proof)、Hoare 逻辑最小形式化内核 [`facebookresearch/leanified-hoare-logic`](https://github.com/facebookresearch/leanified-hoare-logic)（Apache-2.0），以及基于 CompCert 3.17 C 语义的 Lean 4 验证器 [`facebookresearch/proofcert`](https://github.com/facebookresearch/proofcert)。
- **为什么重要**：将“用 LLM 搜索证明、用 Lean 4 内核确定性裁决”拆解为三条可渐进落地的工程路径——**Cert**（CompCert 认证语义用于关键 C 模块与 CVE 补丁，如完整证明 Apache HTTP 2.4.51 对 CVE-2021-41773/42013 的路径字符串不含 `.`/`..` 逃逸）、**Flight**（LLM 即时生成目标语言局部操作语义并经编译器一致性测试+差分变异测试 `muta-assist` 校验，已在 Meta 内部 ~6.2 万行 C++ 服务转为 ~25.2 万行 Lean 发现高危 Bug，现扩展至 14 种语言）与 **Breeze**（将代码直接映射为 LHL 中间表示做快速 Bug 挖掘）。
- **客观边界**：Meta 明确提示“证明只在被建模的语义与规范世界内成立”（例如证明路径字符串合规不等于防范符号链接逃逸），且实验显示 VCGen 相比纯语义推理仅节省适度 token（`quicksort()` 证明消耗 108 万 vs 138 万 tokens，基于 Muse Code + Muse Wonder Full），人工审查语义与前置假设仍耗时且不可省略。

### 3. IBM Research 发布《Programmatic Inference》：把提示编译为带校验与局部修复的 Mellea 程序

- **是什么**：IBM Research 于 12 月 14 日在 Hugging Face 发布技术文章 [Programmatic Inference: Compiling Requests into Self-Verifying Programs](https://huggingface.co/blog/ibm-research/programmatic-inference)（配套预印本 `arXiv:2612.08326` 及开源运行时 [`generative-computing/mellea`](https://github.com/generative-computing/mellea)，Mellea 于 12-14 更新 `1de2b33` 修复 budget forcing 下的修复记录）。
- **怎么做的**：同一 vLLM 托管 Granite 4.1 基座同时服务两个角色——带轻量 LoRA 适配器的 Program Generator 先将用户请求编译成 Mellea Python 程序（决定哪些规则用 Python 函数确定性检查、哪些用模型裁判、如何分解并配置 `RepairTemplateStrategy` 局部重试预算），随后在受限沙箱中调用无适配器的基座模型执行；若局部检查失败，仅带反馈重试对应调用点并保留其余步骤成果。生成器经 3.4 万（3B）/2.4 万（8B）条成功样本 SFT + 双信号成对奖励 GRPO 训练。
- **为什么重要**：在 7 项指令遵循基准上，Granite 4.1 3B 与 8B 分别比直接推理提升 `+4.7` 与 `+5.3` 分，使 3B（`42.1`）反超直接推理 8B（`41.0`）；消融显示局部修复仅额外消耗约 175–188 tokens/任务，即取得接近消耗 495–631 extra tokens 的 Best-of-N 的收益。

### 4. LangChain 实战复盘：如何将 LangSmith Chat 重构为多端持久化后台 Agent

- **是什么**：LangChain 工程团队于 12 月 14 日发表长文 [How we rebuilt LangSmith Chat into a persistent agent](https://www.langchain.com/blog/how-we-rebuilt-langsmith-chat-into-a-persistent-agent)，详细拆解将原有问答型 LangSmith Chat 与 LangSmith Engine 合并、并从 TypeScript 用一个 5 万行初始 PR 整体迁移至 Python 持久架构的一线经验。
- **核心架构模式**：（1）**基于真实轨迹的 Harbor 快照回归评测**：构建 61 项源自真实点击、生产故障与高风险轨迹（含结果与过程双重判分）的版本化评测集，在 1 个月内完成大重写而未导致线上退化；（2）**MCP Deferred Tool Loading**：约 100 个工具 schema 会吞掉 ~20k tokens，改用按需检索加载并接入 LangSmith MCP Server 后，删去约 **24,700 行**手写工具代码；（3）**多人 Slack 线程下的权限零泄露（Agent Auth）**：机器人不持有全局超级密钥，每条消息按 `Slack Workspace + User` 映射短寿命 OAuth 令牌（长流程超时自动挂起刷新），且同一 Slack 线程下为不同权限员工维护独立隔离会话 ID，搭配显式 `slack_reply` 与 `stay_silent` 工具抑制噪音、以及由 `Managed Agents` 驱动的周期巡检与自适应降级（阈值告警转普通 alert rule 而非每次唤醒 LLM）。

### 5. Harness.io 实测：用 Mutation Gate（StrykerJS 75% 门禁）检验 OpenCode 生成测试的真实检错力

- **是什么**：Harness DevRel 团队于 12 月 14 日发布实验报告 [I evaluated OpenCode AI tests for Hono with a mutation gate](https://www.harness.io/blog/opencode-hono-tests-harness-mutation-gate)，在 Hono（`src/utils/buffer.ts`）的 113 个 StrykerJS 变异体上横向对比四套测试集。
- **硬核发现**：Hono 原生测试杀死 74/113 变异体（`65.49%`）；OpenCode 基于 4 条 RFC/类型契约生成并自修复出 54 条通过测试，单独运行杀死 84/113（`74.34%`），且覆盖了原生测试 74 个中的 73 个；两者合并后为 `75.22%`，再由人工针对 `hashFunction` hook、null 防御与 multipart 边界补写 3 条测试后升至 `78.76%`（89/113）并通过 CI 的 75% 确定性门禁。阶段二的 `claude-sonnet-5-5` 审查 Worker Agent 对存活变异体做语义分诊（单次约 `$0.27`），两轮累计与人工标签一致率为 `40/52`（77%），证明 **AI 适合辅助解释存活变异体，但 CI 通过门禁必须由确定性脚本而非大模型掌握**（作者明确指出仅测试单文件且由单人标注，结论不可泛化）。

### 6. 推理、微调与跨领域开源底座 12-14/15 密集落地

- **推理引擎与通讯层**：`sgl-project/sglang` 持续打磨昇腾 NPU 对 `deepseek-v4.1` 的 CANN MhcPost 支持（`#53273`）并在 GPU OOM 时回退 CPU 重试视频解码（`#54445`）；`vllm-project/vllm` 合并支持数据并行下的 MoE LoRA（`#73030`）与海光 BW1100 DCU 适配 GLM-5.3（`#74011`）；[`ggml-org/llama.cpp`](https://github.com/ggml-org/llama.cpp/releases/tag/b13304) 于 12 月 15 日发布 `b13304`（合并 `#34197` Vulkan n-first 量化矩阵乘优化 AMD GCN prompt 处理）；`ollama/ollama` 发布 [`v0.40.23-rc0`](https://github.com/ollama/ollama/releases/tag/v0.40.23-rc0)（优化 MLX Qwen4 排序专家批处理 `#20494` 与 D3.1 nano 双向评分 `#19729`）；[`huggingface/trl`](https://github.com/huggingface/trl) 修复在线 DPO 评估损失计算并合入 `#7429` 在单次 rollout 生成间隙保持同驻 vLLM 唤醒；`deepseek-ai/DeepEP` 于 12 月 14 日合并 `#863`/`#862` 拆分信号与数据 NCCL 窗口并自动选择 NCCL GIN 后端。
- **Transformers 首个全球天气集合模型 WeatherNext 2**：Hugging Face 官方团队于 12 月 14 日发布 [Forecasting weather with Transformers](https://huggingface.co/blog/huggingface/forecasting-weather-with-transformers)（依赖 `transformers>=5.26.0`），将 Google DeepMind 开源 JAX 权重转换为 0.25°/1° PyTorch 检查点接入原生接口，并演示用约 4% 参数的 PEFT/LoRA（2 年 ERA5 数据）扩展海浪高度预测通道，将 72 小时预测误差相比持续性基线降低约 70%。

### 7. Rust 桌面与本地模型工具链更新：`GPUI Kit 1.0`、`Grad v0.4.2` 与 `llmfit v1.1.26`

- **Longbridge `gpui-kit` 发布 [`v1.0.0`](https://github.com/longbridge/gpui-kit/releases/tag/v1.0.0)**（2026-12-14T09:42:34Z，22,775★）：Rust 跨平台桌面 UI 框架首个正式大版本，切换至独立 `gpui 0.3.0`，内置 75+ 文档化组件、AccessKit 无障碍支持、WebAssembly 编译、UI 集成测试驱动（`gpui_kit::driver`）与可选 JS 扩展宿主，同日登上 HN 首页（197 分）。
- **Show HN 开源后训练栈 `Gradiated/grad` ([GitHub](https://github.com/Gradiated/grad))**：MIT 协议，12 月 14 日连发 `v0.4.1`/`v0.4.2`（581★），主攻将线上生产 trace 蒸馏与微调为 100M–27B 专精小模型，提供 Python/TS/Go/Rust SDK 与 Postgres+S3+Redis 自托管方案。
- **本地算力硬件匹配工具 `AlexsJones/llmfit` ([GitHub](https://github.com/AlexsJones/llmfit))**：MIT 协议，12 月 14 日发布 `v1.1.26`（40,814★），一条命令根据本地硬件与多机集群拓扑匹配可运行量化权重与多模型编排方案，位列今日 GitHub Trending 榜前列。

## GitHub Trending（2026-12-15 日榜）

以下仅记录 2026-12-15 [GitHub Trending](https://github.com/trending)（[Python](https://github.com/trending/python) / [TypeScript](https://github.com/trending/typescript) 分榜）页面明确展示的 Star 与今日增量数据（连续两日霸榜且昨日已深挖的旧仓仅做状态衔接）：

| 仓库 | 语言 | 页面显示总 Stars / 今日新增 | 核心定位与核实动态 |
|---|---|---|---|
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | TypeScript | 104,411 ★ / +1,514 today | 开源 AI 视频编辑器（HTML 写画面、MP4 渲染，适配 Claude Code/Codex）；12-15 持续发布 `v0.10.45` |
| [mksglu/context-mode](https://github.com/mksglu/context-mode) | JavaScript | 40,368 ★ / +1,527 today | 编码 Agent 本地工具输出沙箱+SQLite FTS5 压缩插件（支持 Claude Code/Pi/OpenCode 等）；12-14 修复 retention 清理 `#1524` |
| [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) | TypeScript | 54,104 ★ / +673 today | 源码分析+真实漏洞利用验证的 AI Web/API 渗透测试代理（`v3.7.0` 12-02） |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | Python | 272,334 ★ / +671 today | 自我演进桌面/CLI 智能体；12-14 发布 [`v1.0.4`](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.4) |
| [AlexsJones/llmfit](https://github.com/AlexsJones/llmfit) | Rust | 40,784 ★ / +547 today | 硬件/显存匹配可运行大模型 CLI；12-14 发布 `v1.1.26` |
| [Alishahryar1/free-claude-code](https://github.com/Alishahryar1/free-claude-code) | Python | 80,052 ★ / +496 today | 多 Harness/免费额度聚合代理；12-14 发布 `v6.19.80`（聚合层属性，归入观察池） |
| [openai/skills](https://github.com/openai/skills) | Python | 29,892 ★ / +95 today | Codex 历史 Skills 目录；注意仓库已于 2026-06 标为 deprecated（`#496`），近期无更新 |
| [koala73/worldmonitor](https://github.com/koala73/worldmonitor) | TypeScript | 94,587 ★ / +604 today | 实时地缘与风险情报面板 + REST API / MCP Server（TS 榜） |
| [tashfeenahmed/freellmapi](https://github.com/tashfeenahmed/freellmapi) | TypeScript | 65,369 ★ / +366 today | 多免费 LLM 端点统一 `/v1` 聚合网关（TS 榜，最新 `v0.16.72` 12-11） |
| [MervinPraison/PraisonAI](https://github.com/MervinPraison/PraisonAI) | Python | 10,472 ★ / +312 today | 支持全离线运行与多聊天软件接入的 Python 多 Agent 框架；12-14 发布 `v4.9.1` |
| [CopilotKit/OpenBot](https://github.com/CopilotKit/OpenBot) | TypeScript | 15,746 ★ / +283 today | MIT 协议可自托管 AI Bot 底座；12-15 持续合入 replay 与 API 提交 |
| [k2-fsa/OmniVoice](https://github.com/k2-fsa/OmniVoice) | Python | 18,411 ★ / +229 today | 支持 600+ 语言的语音克隆 TTS 框架（Python 榜） |
| [lidge-jun/opencodex](https://github.com/lidge-jun/opencodex) | TypeScript | 19,044 ★ / +21 today | Codex & Claude Code 通用模型代理；12-14 发布 `v2.100.25` |
| [KnockOutEZ/wigolo](https://github.com/KnockOutEZ/wigolo) | TypeScript | 5,624 ★ / +15 today | 本地优先零密钥 MCP 搜索/抓取/研究工具；12-14 发布 `v0.4.0` |
| [simonlin1212/Vibe-Research](https://github.com/simonlin1212/Vibe-Research) | TypeScript | 4,289 ★ / +15 today | 支持 A/美/港股投研与回测的工作台（216 数据端点）；12-14 发布 `v2.3.0` |

## HN 讨论

过去 24 小时 [HN Front (12-14)](https://news.ycombinator.com/front) 与 [HN Front (12-15)](https://news.ycombinator.com/front?day=2026-12-15) 核心 AI/系统工程话题：

- **DeepSeek-v4.1-Flash-1214 发布与实战体感（[#50888693](https://news.ycombinator.com/item?id=50888693) / [#50890044](https://news.ycombinator.com/item?id=50890044)）**：官方公告贴飙升至 `1905–1921 分 / 819–823 评论`，OpenRouter 一小时实测贴获 `168 分 / 61 评论`、HF 权重贴 `72 分 / 15 评论`。开发者围绕“Flash 级小激活模型面向本地/墙钟时间优化”与并行工具调用规划展开讨论。
- **OpenAI Skydive 桌面语音实时接管（[#50895017](https://news.ycombinator.com/item?id=50895017)）**：`1016–1119 分 / 958–1015 评论`。官方桌面助手支持全程语音打断、实时屏幕视频流读取与跨应用键鼠接管；评论区集中于“键盘精确思维 vs 语音口述效率”、“开放办公噪声社交困境”以及企业 VDI 环境下个人版屏幕流的数据防泄漏风险。
- **Google Antigravity CLI 写日志磁盘放大 Bug（[#50888073](https://news.ycombinator.com/item?id=50888073)）**：`480–500 分 / 203–208 评论`，指向 `google-antigravity/antigravity-cli#1641`。用户排查发现仅 25 MB 的后台任务日志在 ~3.5 小时内通过每秒 `O_TRUNC` 全量重写产生了 287 GB 磁盘写入；讨论延伸至“AI 编程工具自身由 AI 生成后的代码质量退化与开发者心智负担”。
- **OSAI Defense 呼吁反对 TRACE Act（H.R. 11301）（[#50892409](https://news.ycombinator.com/item?id=50892409)）**：`441–443 分 / 91 评论`，原页面 [Stop the TRACE Act](https://osaidefense.org/campaigns/stop-the-trace-act/)（12-13）指出该美国法案拟要求托管特定海外开源模型及**其任何微调/量化衍生权重**的站点在下载前核验姓名、邮箱、手机号与 IP，上传者需提供政府身份证件。
- **MIT 检验 Alpöge–Anonymous–Claude 1457 万行 Lean 证明（[#50899093](https://news.ycombinator.com/item?id=50899093) / [#50897003](https://news.ycombinator.com/item?id=50897003)）**：MIT 数学系 Andrew Sutherland 于 `2026-12-14 16:28 UTC` 更新 [验证主页](https://math.mit.edu/~drew/alpoge-anon-claude/)，确认 15 个项目（100,327 个模块、14,577,554 行 Lean 代码）全部在沙箱中通过 Lean 内核对 41 项已发表定理语句的形式化校验，仅依赖三条标准公理；但页面及 HN 讨论同时明确两点边界——（1）“形式化语句本身是否忠实表达人类数学意图”不在此验证范围内；（2）多名数学家与社区成员批评交付代码中存在系统性标识符混淆，可读性与结构审查困难。
- **GPUI Kit 1.0（[#50890140](https://news.ycombinator.com/item?id=50890140)）**（`197 分 / 50 评论`）与 **Show HN: Grad（[#50893397](https://news.ycombinator.com/item?id=50893397)）**（`144–162 分 / 15–16 评论`）：前者肯定 retained-mode + AccessKit 在高性能桌面端的重要进展，后者聚焦生产 trace 自动蒸馏的评估闭环。
- **Sebastian Raschka 更新 LLM Memory Calculator（[#50891904](https://news.ycombinator.com/item?id=50891904)）**：`38 分 / 6 评论`，作者于 12 月 14 日发表 [Updated LLM Memory Calculator](https://sebastianraschka.com/blog/2026/updated-llm-memory-calculator.html)，改版可视化并支持选定模型时联动展示架构图与权重/KV cache 精确估算（提示开发者常忽略长上下文下 4-bit 模型 KV cache 体积反超权重本身的问题）。
- **Simon Willison 动态（12-13 / 12-14）**：12 月 14 日发布 [`sqlite-utils 4.4`](https://simonwillison.net/2026/Dec/14/sqlite-utils/)（新增由 GPT-6.3 Astra 建议的 `before_swap=` 回调钩子）并摘录 Sarah Drasner 观点（[WASM 沙箱再评估](https://simonwillison.net/2026/Dec/14/sarah-drasner/)：AI 正在吸收 FFI/工具链门槛，同时催生对轻量、可移植 Agent 代码沙箱的刚需）；前一日（12-13）其博文 `GPT-6.3 Astra is a beast at video creation and 3D modeling`（收录于 [Simon Willison GPT 标签页](https://simonwillison.net/tags/gpt/)）于 12 月 15 日再次冲上 HN 前列，汇总 GPT-6.3 Astra 的 `video_read_call` 抽帧理解接口与 `24h` 持久推理参数。

## 论文与研究

### arXiv `cs.AI` 周一最新批次（2026-12-14 公布）

核实 [arXiv cs.AI new listings](https://arxiv.org/list/cs.AI/new)（2026-12-14 批次共 381 篇，新提交 117 篇；另 `cs.CL` 最新停留于 12-11，`cs.SE` 停留于 12-09）：

1. **ToolVisor：面向 AI Agent 推测式工具执行的接口虚拟化（`arXiv:2612.17637`，Microsoft）**
   - **做了什么**：通过代理层截获写操作至会话私有日志，并将这些待生效变更动态合并进真实下游服务的读响应，使 Agent 无需真实落库或维护易漂移的 Mock 即可体验“写入已生效”的状态世界，再由提交编排器回放通过决策的序列。
   - **数据与生产验证**：已在微软 Copilot Tuning 生产环境虚拟化 26 个服务共 713 个工具（2026 年 11 月单租户处理 1,228 万次工具调用）；相比传统 Mock，模型与技能调优任务通过率分别从 `66.7% -> 83.3%`、`38.2% -> 48.0%`，600 题 AutomationBench 上树搜索 `pass@1` 从 `48.6%` 跃升至 `77.0%`；同时坦承 96.5% 工具可精确重构，剩余（主要为搜索接口）受限于上游未暴露的排序语义。
2. **MetaEnv：提升工具环境合成中的“世界复杂度”（`arXiv:2612.17495`）**
   - **做了什么**：由元智能体从 API 文档反推隐式状态转移与跨记录业务约束，再编排子智能体为每个服务定制合成可执行环境。共构建 779 个环境，平均强制执行 3.6 倍常规规则与 8.2 倍跨记录关联规则，使三款 LLM 骨干在 4 项有状态工具使用基准上平均提升至少 `+11.4` 分。
3. **When Should Agents Build Reusable Tools?（`arXiv:2612.17463`，CMU）**
   - **做了什么**：将 Agent 把已解任务沉淀为可复用工具建模为不确定重现率下的序贯投资问题，提出需求敏感获取控制器 `DSA`，在 108 个候选工具、200 条重尾 API 迁移任务序列中较“首次出现即构建”基线降低 `6.7%` 建模成本。
4. **Learning Reusable Partial-Order Skills from Agent Traces（`arXiv:2612.17451`）**
   - **做了什么**：提出概率模型 `RPOS`，从含重试与修复的轨迹中联合推断可重排、带局部偏序约束的技能模块；在 120 组配对零售任务上在保持非劣成功率的条件下削减 `86.97%` 在线 token 消耗。
5. **Auditing Semantic Fidelity in Autonomous Formalisation（`arXiv:2612.17398`，Jim Woodcock）**
   - **做了什么**：以 Anthropic 的费马大定理 Lean 形式化工程为样本，提出超越“内核类型检查通过”的五维**语义保真度审计协议**（语句、假设、定义、桥接、使用），发现 45 个样本均低于严重度 2 级，且在跨模型盲审（Claude/Gemini）中实现 9/10 阈值一致。
6. **Disentangling Answer Correctness and Evidence Provenance in RAG（`arXiv:2612.17422`）**
   - **做了什么**：2x2 对照实验发现：开启 RAG 后，域微调 Qwen3-14B 的答案严格正确率达 `80%`（基座 `83%`），但软件可校验的引用溯源成功率却暴跌至 `4%`（基座 `90%`），证明“答对内容”与“遵守引用 ID 协议”需彻底分层——模型仅输出本地证据包 ID，由确定性代码解析正式出处。
7. **OmniMemory（`arXiv:2612.17453`）**：免训练全模态流式记忆框架，分离持久化实体跟踪与可修正身份回溯审计，在声学/音乐与多模态长程记忆基准上优于基线。
8. **Proof-carrying hypothesis testing（`arXiv:2612.17446`）**：统计学家在隐藏样本数据前提下给定零假设与方差界，由 AI 推导有限样本 `p` 值/`e` 值并在 Lean 中附带可机检合法性证明。
9. **SwingState（`arXiv:2612.17741`，Chip Huyen 等）**：收集 7 款前沿模型在 2026 美国中期选举 506 个选区、5 周内生成的 121,236 次预测与 23,465 条搜索记录，发现“强制 Agent 再多搜一次”可平均降低 Brier 损失 0.92 点，但所有单模型均未跑赢 Polymarket 市场价。

### Hugging Face Daily Papers（12-14 精选推介）

- **[RSI-Compass (`arXiv:2612.18769`)](https://huggingface.co/papers/2612.18769)**（arXiv 原日期 12-10，HF 12-14 收录；开源仓库 [`hypervolve-ai/rsi-compass`](https://github.com/hypervolve-ai/rsi-compass)）：构建 5 类 10 项长期科研任务容器沙箱，分级评估零自改进（Tier 0）、外循环自改进（Tier 1）与递归加速（Tier 2）。实测外循环演化可令 GLM 5.3 Flash 等中等模型在部分任务超越静态前沿基线，但同时揭示“**近邻迁移悖论**”——激进更新在模型放大或跨环境迁移时反而造成 `-5%/-10%` 负迁移，轻量化 Skills Evolve 更稳健。
- **[Qwen-Image-2.1 (`arXiv:2612.18943`)](https://huggingface.co/papers/2612.18943)**（arXiv 12-10，HF 12-14 收录）：统一文生图、多图编辑与原生透明（RGBA）生成的开源基础模型；利用隐空间对齐的 RGB/RGBA VAE 与解耦蒸馏训练，并设计分块级（chunk-level）图像因果注意力掩码，将参考图与编辑指令预计算为跨去噪步复用的静态 KV 缓存，在 1024×1024 八图参考任务上实现 `6.70x` 端到端推理加速，在 LMArena 文生图与单图编辑榜单均列开源第一。
- **[Lento 1.0 (`arXiv:2612.18627`)](https://huggingface.co/papers/2612.18627)**（arXiv 12-10，HF 12-14 获 #3 Paper of the day）：基于 Qwen3.8-27B 开源 5 原语“最小完备智能体-机器人接口（Min ARI）”，仅用 ~6,600 条纯仿真闭环轨迹 SFT（零 RL、零真机数据）且去除显式 CoT，在 8 个仿真基准及 Franka FR3 等三台真机实现零样本部署，配合 RUAInfer 云边协同实现 `0.89s` 不含网络延迟的端到端动作周期。

## 旧文回热

- **旧文回热｜[`slatedb/slatedb`](https://news.ycombinator.com/item?id=50788156)（HN `#50788156`，121 分 / 25 评论）**：原帖提交于 8 天前并于 12 月 14 日再次进入 HN 首页，引发关于以对象存储上的 LSM-tree 替代 Etcd Raft 集群（`slatedb-etcd`）的吞吐、延迟与一致性模型取舍讨论。
- **旧文回热（非 AI 工程参考）｜[I cut GTA Online loading times by 70% (2021)](https://news.ycombinator.com/item?id=50893962)（HN `#50893962`，272 分 / 114 评论）**：2021 年利用逆向分析定位单线程 JSON `sscanf` 扫描 O(N²) 瓶颈的经典性能剖析旧文在 12-14 重登 HN 首页。
- **较旧背景｜[LangChain: Building a harness with Jev](https://www.langchain.com/blog/building-a-harness-with-jev)**：经核查正文原发表日期为 **2026-09-17**（系外部检索因侧栏关联推荐误标日期），故归入较旧背景，今日真正新发的 LangChain 长文已单独核实收录上文。

## 日期未确认

- **日期未确认｜Oathbreaker AI 的 `1214` HF 博文全文与未索引页**：社区贴中给出的 `huggingface.co/blog/Oathbreaker-AI/uncensored-deepseek-v4-1-flash-1214-api` 页面当前在 `google_search` 与 `google:browse` 均无法索引或访问；以下通过其 12 月 14 日已索引的 Reddit 公告与第三方镜像追踪。
- **日期未确认｜`AgnesAI-Labs/agnes-harness`（TypeScript Trending 榜）**：仓库 `pushed_at` 更新至 `2026-12-15T01:57:24Z`（4,527★），但最新可见主干代码提交停留在 12 月 10 日 `#876` 且未发布对应 Release 说明，今日增量改动内容尚无法确认。

## 观察池

- **观察池｜去审查微调权重与 API 路由（[r/opencode 公告](https://www.reddit.com/r/opencode/comments/1ykxnyn/deepseek_v41_flash_1214_abliterated_is_live_on/) / [BazaarLink 12-14](https://bazaarlink.ai/en/blog/deepseek-v4-1-flash-1214-abliterated-api-en) / [Oathbreaker Qwen4 12-14](https://huggingface.co/blog/Oathbreaker-AI/uncensored-qwen4-api)）**：多家商业聚合商同日上线 `DeepSeek V4.1 Flash 1214 Abliterated` 路由，Oathbreaker 亦发布 Qwen4-35B-A3B 消融权重与 OR-Bench-Hard 数据；商业营销属性较重，且 `r/opencode` 另有社区用户质疑会员“节假日免费额度”自动转按量扣费机制并反馈长上下文下出现循环，需谨慎独立验证。
- **观察池｜[`ds-kimi/keytremor`](https://github.com/ds-kimi/keytremor)（HN [#50896804](https://news.ycombinator.com/item?id=50896804)）**：12 月 14 日开源，MIT 协议，182★；演示 macOS 26 无需授权即可 800Hz 读取 Apple Silicon MacBook 运动传感器，借助小型神经网络在已知按键时间点条件下恢复 87.9% 字符（纯传感器盲测 39%），属终端侧信道安全研究警示。
- **观察池｜[`TMK-AI/SLM4ALL-v1`](https://huggingface.co/blog/TMK-AI/introducing-slm4all-v1-a-135m-parameter-open-weigh)（HF 12-14 社区文）**：134.5M 参数、约 257 MB 的端侧极小模型，采用 standard `LlamaForCausalLM` + GQA 结构便于本地路由，但缺乏独立权威基准对照。
- **观察池｜[`360-JEPA`](https://deepcybo-physai.github.io/360-JEPA/)（HN [#50897868](https://news.ycombinator.com/item?id=50897868)，28–38 分）**：面向等距圆柱全景图的潜在表征预测研究，HN 评论区对其“JEPA 命名及消融提升幅度”提出明显质疑。
- **观察池｜[`Launch HN: AgentJam`](https://news.ycombinator.com/item?id=50891739)（62 分 / 36 评论）**：早期 YC W25 跨网 Agent 发现与通信协议工具集，待进一步开放技术细节与开源代码。

## 来源链接

- https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214
- https://api-docs.deepseek.com/news/news261214/
- https://api-docs.deepseek.com/zh-cn/news/news261214/
- https://api-docs.deepseek.com/updates/
- https://api-docs.deepseek.com/guides/computer_use/
- https://zharf.ai/blog/deepseek-v4-1-flash-1214-weights-diff
- https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2
- https://github.com/deepseek-ai/deepseek-harness/discussions/15678
- https://github.com/deepseek-ai/deepseek-recipe
- https://github.com/earendil-works/pi
- https://pi.dev/changelog
- https://github.com/cline/cline
- https://github.com/anomalyco/opencode
- https://thenewstack.io/opencode-persistent-javascript-repl/
- https://opencode.ai/data/deepseek
- https://github.com/microsoft/FreeHand
- https://research.meta.ai/blog/code-proof-for-everybody
- https://github.com/facebookresearch/code-proof
- https://github.com/facebookresearch/leanified-hoare-logic
- https://github.com/facebookresearch/proofcert
- https://huggingface.co/blog/ibm-research/programmatic-inference
- https://github.com/generative-computing/mellea
- https://www.langchain.com/blog/how-we-rebuilt-langsmith-chat-into-a-persistent-agent
- https://www.harness.io/blog/opencode-hono-tests-harness-mutation-gate
- https://huggingface.co/blog/huggingface/forecasting-weather-with-transformers
- https://github.com/ggml-org/llama.cpp/releases/tag/b13304
- https://github.com/ollama/ollama/releases/tag/v0.40.23-rc0
- https://github.com/huggingface/trl
- https://github.com/longbridge/gpui-kit/releases/tag/v1.0.0
- https://github.com/Gradiated/grad
- https://github.com/AlexsJones/llmfit
- https://github.com/trending
- https://github.com/trending/python
- https://github.com/trending/typescript
- https://github.com/heygen-com/hyperframes
- https://github.com/mksglu/context-mode
- https://github.com/KeygraphHQ/shannon
- https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.4
- https://github.com/Alishahryar1/free-claude-code
- https://github.com/openai/skills
- https://github.com/koala73/worldmonitor
- https://github.com/tashfeenahmed/freellmapi
- https://github.com/MervinPraison/PraisonAI
- https://github.com/CopilotKit/OpenBot
- https://github.com/k2-fsa/OmniVoice
- https://github.com/lidge-jun/opencodex
- https://github.com/KnockOutEZ/wigolo
- https://github.com/simonlin1212/Vibe-Research
- https://news.ycombinator.com/front
- https://news.ycombinator.com/front?day=2026-12-15
- https://news.ycombinator.com/item?id=50888693
- https://news.ycombinator.com/item?id=50890044
- https://news.ycombinator.com/item?id=50895017
- https://news.ycombinator.com/item?id=50888073
- https://news.ycombinator.com/item?id=50892409
- https://osaidefense.org/campaigns/stop-the-trace-act/
- https://news.ycombinator.com/item?id=50899093
- https://news.ycombinator.com/item?id=50897003
- https://math.mit.edu/~drew/alpoge-anon-claude/
- https://news.ycombinator.com/item?id=50890140
- https://news.ycombinator.com/item?id=50893397
- https://news.ycombinator.com/item?id=50891904
- https://sebastianraschka.com/blog/2026/updated-llm-memory-calculator.html
- https://simonwillison.net/2026/Dec/14/sqlite-utils/
- https://simonwillison.net/2026/Dec/14/sarah-drasner/
- https://simonwillison.net/tags/gpt/
- https://arxiv.org/list/cs.AI/new
- https://huggingface.co/papers/2612.18769
- https://github.com/hypervolve-ai/rsi-compass
- https://huggingface.co/papers/2612.18943
- https://huggingface.co/papers/2612.18627
- https://news.ycombinator.com/item?id=50788156
- https://news.ycombinator.com/item?id=50893962
- https://www.langchain.com/blog/building-a-harness-with-jev
- https://www.reddit.com/r/opencode/comments/1ykxnyn/deepseek_v41_flash_1214_abliterated_is_live_on/
- https://bazaarlink.ai/en/blog/deepseek-v4-1-flash-1214-abliterated-api-en
- https://huggingface.co/blog/Oathbreaker-AI/uncensored-qwen4-api
- https://github.com/ds-kimi/keytremor
- https://news.ycombinator.com/item?id=50896804
- https://huggingface.co/blog/TMK-AI/introducing-slm4all-v1-a-135m-parameter-open-weigh
- https://deepcybo-physai.github.io/360-JEPA/
- https://news.ycombinator.com/item?id=50897868
- https://news.ycombinator.com/item?id=50891739

## 采集状态

- **已检查入口**：Coding Agent Tier 1（`cline/cline`、`cline.bot/blog`、`earendil-works/pi` 含 `pi-mono` 重定向验证、`pi.dev/changelog`、`deepseek-ai/deepseek-harness`、`orgs/deepseek-ai/repos`、`api-docs.deepseek.com`）、Tier 2 与生态（`anomalyco/opencode`、`opencode.ai/data`、`Aider-AI/aider`、`continuedev/continue`、`RooCodeInc/Roo-Code`、`QwenLM/qwen-code`、`can1357/oh-my-pi`、`NousResearch/hermes-agent`、`langchain-ai/deepagents`、`pydantic/pydantic-ai`、`openai/codex`、`google-gemini/gemini-cli`、`OpenHands/OpenHands`、`aaif-goose/goose`、`microsoft/FreeHand`）、推理训练基础设施（`vllm`、`sglang`、`llama.cpp`、`ollama`、`transformers`、`trl`、`unsloth`）、GitHub Trending（总榜 / Python / TypeScript）、Hacker News Front（12-14 / 12-15）、arXiv（`cs.AI` / `cs.CL` / `cs.SE`）、Hugging Face Blog / Papers、Meta AI Research、LangChain、Harness.io、Simon Willison 与 Sebastian Raschka。
- **失败或受限来源**：容器内直连外网 `curl` 存在 DNS 阻断（已全部改经 `gh api`、`google_search` 与 `google:browse` 验证）；`https://huggingface.co/blog/Oathbreaker-AI/uncensored-deepseek-v4-1-flash-1214-api` 经 `google:browse` 访问失败且未入搜索索引，已按规则通过 `r/opencode` 与第三方公告交叉标示为日期未确认/观察池；`https://arxiv.org/list/cs.SE/new` 当前最新条目仍停留在 `2026-12-09`；`https://github.com/cloudflare/vibe-eval` 返回 HTTP 404。
- **统计**：候选评估 78 条，去重及按时效/证据等级分层后保留 56 条规范来源；未触发二次补搜（`secondPass: false`）。

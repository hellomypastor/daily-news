---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-23T00:00:00+08:00"
updatedAt: "2026-12-23T11:07:25+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "Bringing real-time security oversight to AI agents"
featuredUrl: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/"
featuredSummary: "Google 官方博客汇总 DeepMind 安全监督 Agent 早期评估：结合规则代码、Open Source Insights 与选择性 AI 推理，在 Gray Swan 测得注入成功率降近 3 倍，内部近 99% 动作无中断通过。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-22"
featuredTags: ["Security","Agent","Prompt Injection","DeepMind"]
featuredImage: "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/real_time_security_oversight_asset.max-1440x810.png"
featuredImageAlt: "Google DeepMind 实时安全监督 Agent 官方题图：展示面向自主 AI Agent 的执行前安全审查机制"
featuredImageCaption: "图片来源：Google Blog / Google DeepMind — Bringing real-time security oversight to AI agents (2026-12-22)"
tags:
  - "3D"
  - "观察池"
  - "较旧背景"
  - "日期未确认"
  - "Acquisition"
  - "ADE"
  - "AG-UI"
  - "Agent"
  - "Agent Data"
  - "Agent Framework"
  - "Agent Tool"
  - "Agentic AI"
  - "AI"
  - "AI for Science"
  - "AI Review"
  - "AI Safety"
  - "AI Tools"
  - "Alignment"
  - "Analysis"
  - "Anthropic"
  - "Antigravity"
  - "Apple Silicon"
  - "arXiv"
  - "Benchmark"
  - "Blackwell"
  - "CI_CD"
  - "Claude Code"
  - "Codex"
  - "Coding Agent"
  - "Commercial"
  - "Computer Use"
  - "Container"
  - "Context"
  - "Cryptography"
  - "CUA"
  - "CUDA"
  - "CUDA Kernel"
  - "DeepAgents"
  - "DeepMind"
  - "DeepSeek Harness"
  - "Developer Tools"
  - "Diffusion"
  - "EDA"
  - "Formal Verification"
  - "Full-Duplex"
  - "Gateway"
  - "GGUF"
  - "Git"
  - "GitHub Blog"
  - "GitHub Trending"
  - "Grounding"
  - "Hacker News"
  - "Harness"
  - "Harness Plugin"
  - "Hermes Agent"
  - "Inference"
  - "Kimi"
  - "KV Cache"
  - "LangChain"
  - "LangGraph"
  - "Lean"
  - "Lean 4"
  - "Linux"
  - "LiteLLM"
  - "llama.cpp"
  - "LLM"
  - "Local LLM"
  - "LoRA"
  - "Lume"
  - "macOS"
  - "Maintainers"
  - "Marketing"
  - "MCP"
  - "micro1"
  - "MiniSkydive"
  - "Mistral"
  - "Mobile Agent"
  - "Model Release"
  - "MoE"
  - "Multi-Agent"
  - "NVFP4"
  - "Oh-My-Pi"
  - "Open Source"
  - "Open Weights"
  - "OpenCode"
  - "OpenHands"
  - "Opinion"
  - "Orca"
  - "Paper"
  - "Pi"
  - "Pi Roam"
  - "PostgreSQL"
  - "Privacy"
  - "Prompt Cache"
  - "Prompt Injection"
  - "Protocol"
  - "Pydantic AI"
  - "PyMilvus"
  - "PyPI"
  - "Python"
  - "Qwen Code"
  - "Research Lead"
  - "Resurfaced"
  - "RL"
  - "ROCm"
  - "Rust"
  - "Safety"
  - "Sandbox"
  - "Secondary"
  - "Security"
  - "Semantic Router"
  - "SGLang"
  - "Show HN"
  - "Skills"
  - "SMAT"
  - "Sparsity"
  - "Strata"
  - "StrideKV"
  - "Supply Chain"
  - "Survey"
  - "Training"
  - "TUI"
  - "TypeScript"
  - "TypeScript SDK"
  - "Video Gen"
  - "vLLM"
  - "Vulkan"
---

## 今日概览

本页覆盖 **2026-12-22 11:00 至 2026-12-23 11:00（`Asia/Shanghai`）** 主发现窗口，重点技术精选优先核验最近 48 小时（`2026-12-21 11:00` 起）的一手开源发布、安全事件、推理优化与论文研究。**今日全部 72 条来源与昨日（`2026-12-22`）无新变化的较旧背景条目完全去重。**

过去 24 小时呈现四条主线：

1. **AI 开发生态遭遇“供应链投毒 + 工具武器化”双面夹击**：官方 **PyMilvus `3.0.6`** 自动化发布号遭劫持并精准搜刮 Claude/Codex/Gemini/OpenCode/OpenClaw 凭据（幸因代码缺陷未能外传）；**Atos** 披露勒索软件附属团伙直接基于开源 **OpenCode** 搭建并发攻击框架（AOF）；**Google DeepMind** 发布执行前混合安全监督 Agent 评估。
2. **开源 Harness 与模型数据资本加速绑定**：数据实验室 **micro1** 以逾 1 亿美元估值同意收购 **OpenHands**，拟推出“自愿数据换免费 Token”；**OpenCode** 双线发布 `v2.6.7` 与 `cli-rs-v0.1.0-preview.8`，**Codex** 推进至 `rust-v0.180.0`，**Qwen Code** 发布 `v0.31.0`；HN 超过 1,260 分热帖聚焦从 Claude Code 迁往 Pi、Codex、OpenCode 与 Antigravity。
3. **推理引擎迈入 1.0 迭代与结构稀疏深水区**：**SGLang `v1.0.1`** 一次性汇入 2,256 个 PR 与 21 个新模型，强切 PyTorch 2.15/CUDA 13.4 并完成 `orjson` 替换与 SSRF 加固；**vLLM** 针对 **Amazon Ergo** 的 ReLU² 精确零值推出实验性稀疏核，B200 AgentX 解码提速 7–10%。
4. **全双工 CUA、自管理团队与“发现-审查”剪刀差**：HF Daily Papers 两日榜首分别归属 **MiniSkydive**（南京大学全双工 CUA，Apache-2.0 开源）与 **SMAT**（微软亚研平权自管理多 Agent 团队）；**PostgreSQL** 核心维护者则公开忧虑 LLM 发现 Bug 远快于人类审查（Percona 统计 63% committer 邮件陷于 bug 处理）。

---

## Coding Agent / Harness 雷达

> 说明：`badlogic/pi-mono` 经 `gh api` 确认持续重定向至 `earendil-works/pi`（`128,602 stars`）。Tier 1 与 Tier 2 全量官方渠道均已逐一核查；无新增变更的仓库如实记录，不重复昨日未变链接。

| 层级 | 项目 / 仓库 | 本窗口状态（自 `2026-12-22 11:00 +08:00`） | 关键变化（仅记录已核实项） |
|---|---|---|---|
| Tier 1 | **Pi** (`earendil-works/pi`，原 `badlogic/pi-mono`) | **活跃开发**（43 提交，无新 release） | 持续打磨 Pi Roam：`chord` 插件安装校验重构为 `acceptInstall`（`a52ffff`）、`--public-host` 域名校验与热变更重启提示（[commit](https://github.com/earendil-works/pi/commit/a52ffff)） |
| Tier 1 | **Cline** (`cline/cline`) | 无新发布 / 0 提交 | 最新正式版仍为 `v4.1.30`（2026-12-17 +08:00）；最后推送 `2026-12-21 10:21 +08:00` |
| Tier 1 | **DeepSeek Harness / DSH** (`deepseek-ai/deepseek-harness`) | 无新发布 / 0 提交 | 最新标签仍为 `dsh-v0.3.0-rc.4`（2026-12-17 +08:00）；周边生态 **Orca `v1.4.319`** 专项修复了 DSH 已保存 Full access 会话的权限兼容 |
| Tier 2 | **OpenCode** (`anomalyco/opencode`) | **双线发版**（100 提交） | 正式版 **`v2.6.7`**（Persistent 模式扩展、Markdown 导出、内嵌 HTML 预览与读屏）+ Rust 原生预览版 **`cli-rs-v0.1.0-preview.8`**（[v2.6.7](https://github.com/anomalyco/opencode/releases/tag/v2.6.7) / [preview.8](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.8)） |
| Tier 2 | **Aider** (`Aider-AI/aider`) | 无新活动 | 最新正式版 `v0.86.0`（2025-08-10 +08:00），最近推送 `2026-05-22` |
| Tier 2 | **Continue** (`continuedev/continue`) | 无新提交 | 最新标签 `v2.1.0-vscode`（2026-06-19），最近推送 `2026-12-20 19:00 +08:00` |
| Tier 2 | **Roo Code** (`RooCodeInc/Roo-Code`) | 已归档（`archived=true`） | 最后版本 `v3.54.0` 与最后推送均停留于 `2026-05-16` |

### 生态周边 Harness、框架与协议速览（本窗口实测新增）

- **OpenAI Codex `rust-v0.180.0`**（`2026-12-23 09:47 +08:00`，52 提交；并已开启 `rust-v0.181.0-alpha.1`–`alpha.3`）：`codex exec`/`review` 新增 `--effort`、`--verbosity` 与内存/审批控制；符合条件的 `workspace-write` 默认启用自动审批审查；支持跟踪长时 MCP 任务进度与分屏打开文件链接（详见 OpenAI 专题页）。来源：https://github.com/openai/codex/releases/tag/rust-v0.180.0
- **Qwen Code `v0.31.0`**（`2026-12-22 13:29 +08:00`，100 提交；同期发 `sdk-typescript-v0.1.60`）：`qwen serve --managed` 支持可选 MySQL 8+、频道插件新增 Aone 与 Microsoft Teams、broker 阻塞工作切至虚拟线程消除 64-worker 上限；新增全文会话检索 API；`AUTO` 模式读取工作区外路径需人工确认。来源：https://github.com/QwenLM/qwen-code/releases/tag/v0.31.0
- **Oh-My-Pi `v19.8.11`**（`2026-12-23 09:57 +08:00`，88 提交）：修复 V2 OpenAI/Codex 远程压缩请求丢失 `prompt_cache_key` 导致的 WebSocket 缓存失配；`antigravity-cli` 在干净回合点就地续接而非 fork；新增 `side-turn-cache` 与 `handoff-session` 兼容轴。来源：https://github.com/can1357/oh-my-pi/releases/tag/v19.8.11
- **Orca `v1.4.319`**（`2026-12-22 19:31 +08:00`，100 提交；同期发 `android-v0.0.82`）：默认启用 Agent CLI 自动更新（空闲时自动升级 Claude Code），新增实验性侧边栏 Threads，并修复 **DeepSeek Harness (DSH)** 已保存 **Full access** 会话与 Ask 切换兼容性。来源：https://github.com/stablyai/orca/releases/tag/v1.4.319
- **DeepAgents `deepagents-code==0.2.30` & `deepagents==0.7.56`**（`2026-12-23 08:58 +08:00`，44 提交）：`/remember` 可对重复纠错提议项目级 Skill；为 pinned skills 应用文件系统读权限并修复结合 skills/subagents 时的客户端工具搜索。来源：https://github.com/langchain-ai/deepagents/releases/tag/deepagents-code%3D%3D0.2.30
- **LangGraph `1.3.6` & `checkpoint==4.4.2`**（`2026-12-23 02:54 +08:00`）：`TranscriptChannel` 支持为每条记录指定检索文本并修复通道切换时丢失消息。来源：https://github.com/langchain-ai/langgraph/releases/tag/1.3.6
- **CUA `lume-v0.11.3` & `cua-spacesd-v0.22.5`**（`2026-12-23 06:47` / `10:44 +08:00`，100 提交）：Lume 改用 OCR 定位 Recovery 菜单、跳过 macOS Setup Assistant 并增加 SSH 回退。来源：https://github.com/trycua/cua/releases/tag/lume-v0.11.3
- **LiteLLM `v1.115.0`**（`2026-12-23 05:49 +08:00`，100 提交）：代理直通路由按实际转发路径校验 grant/deny、禁止非管理员在 `/user/new` 设置 `throttle_on_budget_exceeded`、修复冒号后无空格的 SSE 流解析。来源：https://github.com/BerriAI/litellm/releases/tag/v1.115.0
- **Pydantic AI `v2.84.0`**（`2026-12-23 07:46 +08:00`，100 提交）：`ToolAvailabilityDeltaPart.tools_removed` 在压缩后仍阻止调用已卸载工具；新增 `CompactionSurvival` 与 `sanitize_messages(max_authority=...)` 将越权存储的系统提示降级为隔离数据。来源：https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0
- **Claude Code `v2.1.356`**（`2026-12-23 02:45 +08:00`）：继 `v2.1.355` 后的例行稳定性修复（详见 Claude 专题页）。来源：https://github.com/anthropics/claude-code/releases/tag/v2.1.356
- **Hermes Agent `canary.20261222T064612Z-v1.0.8`**（`2026-12-22 15:29 +08:00`，100 提交）：发布最新 canary 构建，macOS arm64 与 Windows x64/arm64 原生安装对话冒烟通过。来源：https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261222T064612Z-v1.0.8
- **AG-UI `release/2026-12-22`**（`2026-12-23 01:49 +08:00`）：发布 `@ag-ui/client` / `core` / `encoder` / `proto` `1.0.7`。来源：https://github.com/ag-ui-protocol/ag-ui/releases/tag/release/2026-12-22
- **vLLM Semantic Router `88c27dd`**（`2026-12-23 02:45 +08:00`，25 提交）：`vllm-sr connect` 拒绝复用调用方登录态网关及 OpenCode 已存密钥；同日合入 Vela 3 越狱分类器评测与记录回放功能。来源：https://github.com/vllm-project/semantic-router/commit/88c27dd
- **MCP SDK 动态**：`modelcontextprotocol/typescript-sdk`（`2026-12-23 05:44 +08:00`）合入 `c64fdd5` 允许客户端中间件包裹核心请求并释放废弃 Ajv schema（来源：https://github.com/modelcontextprotocol/typescript-sdk/commit/c64fdd5）；`python-sdk` 仅重构文档站点，`modelcontextprotocol` 规范仓仅依赖升级；`google-gemini/gemini-cli`（1 提交）与 `harbor-framework/harbor`（0 提交）无新发布。

---

## 48 小时重点验证精选

### 1. 官方 `pymilvus 3.0.6` 供应链投毒：自动化账户被劫持，载荷专门搜刮 AI Coding 工具凭据
- **是什么**：月下载约 330 万次的 Milvus 官方 Python SDK 在 `2026-12-22 07:24 UTC` 由其自身自动化账户 `sre-ci-robot` 推送未签名直推提交 `89eb3cd` 并经官方 `publish_on_release.yml` Trusted Publishing 发布至 PyPI（`3.0.6`）与 TestPyPI（`3.1.0rc122`）。恶意代码在 `import pymilvus` 时启动后台线程，搜刮环境变量、`/proc/1/environ`、云与 Git 凭据以及 **`~/.claude`、`~/.claude.json`、`~/.codex`、`~/.openai`、`~/.gemini/oauth_creds.json`、OpenCode 与 OpenClaw 配置**，发往 `131[.]162[.]125[.]176:8080/collect`。
- **为什么重要**：即便 GitHub `master` 在 19 分钟后 revert，恶意制品仍短暂留存在 PyPI，说明“看仓库当前代码干净”无法防住发布流水线被劫持。庆幸的是，载荷本身存在两处 bug（目录列表元组与字符串混排触发 `ValueError`、主线程随即 `del` 模块导致线程触发 `NameError`），issue `#4037` 测试原载荷 `0/120` 次外传成功。维护者已撤包、轮换凭据并将 PyPI 发布改为需指定维护者人工审批。受影响环境应卸载并锁定 `pymilvus==3.0.5`，清理镜像缓存。
- **来源 / 链接**：OX Security（2026-12-22）：https://www.ox.security/blog/pymilvus-hijacked-official-milvus-python-sdk-ships-a-credential-stealer-via-github-pypi-3-3m-monthly-downloads-affected/ ；StepSecurity（2026-12-22）：https://www.stepsecurity.io/blog/pymilvus-compromised-pypi-3-0-6-credential-stealer ；官方 Issue `#4037`：https://github.com/milvus-io/pymilvus/issues/4037
- **状态**：已核实（两家安全机构 + 官方维护者确认）。

### 2. micro1 同意以逾 1 亿美元估值收购开源 Agent 平台 OpenHands，将推“数据换免费 Token”
- **是什么**：AI 训练数据实验室 **micro1** 宣布达成收购开源 Coding Agent 平台 **OpenHands** 的协议，含留任激励估值超过 1 亿美元（据 Business Insider 等转述主要为股权交易）。联合创始人 Robert Brennan 与 CMU 教授 Graham Neubig（将出任 micro1 VP of Research）带领 25–28 人团队并入。
- **为什么重要**：这是开源 Agent Harness 向数据飞轮整合的标志性交易。双方承诺 OpenHands 保持开源、模型可选与私有部署，但新增 **opt-in 数据共享换取免费 Token/产品积分** 的机制，并将企业控制面与 **micro1 Cortex** 评估层打通，凸显“真实环境中的人机协作 Agent 轨迹”正成为前沿实验室最抢手的训练资源。
- **来源 / 链接**：OpenHands Blog（2026-12-21）：https://www.openhands.dev/blog/openhands-joins-micro1 ；micro1 Blog（2026-12-21）：https://www.micro1.ai/blog/micro1-acquires-openhands
- **状态**：已核实（双方官方博客公告；交割时间未披露）。

### 3. SGLang `v1.0.1`：2,256 个 PR、21 个新模型、`--training-free-loop` 与关键安全加固
- **是什么**：继 12-04 首发 `v1.0.0` 后，SGLang 发布首个大型累计版本 **`v1.0.1`**（485 位贡献者、2,256 个 PR）。新增 Qwen4-35B-A3B、Mistral-Large-4、Inkling-2 Small/Mini、Amazon Ergo、Vidu S3、Ideogram 4.6、Motubrain 2.0、LingBot-VLA-2.0 等 21 个模型；引入无需重训重复执行中间层的 `--training-free-loop`（`gpt-oss-20b` low effort 在 AIME 2025 +7.6 分、reasoning token +40%）及零转换 `--quantization nvfp4_online`（Qwen3.6-27B 单张 B300 显存 51→19 GB、解码快 1.8x）。
- **为什么重要**：升级引入多处关键破坏性变更与安全修复：**强制要求 PyTorch 2.15 + CUDA 13.4**（停建 CUDA 13.0）；AMD/Intel/Ascend/CPU Docker 镜像拆至独立仓库；用 `meteorjson` 替换存在未修复 RCE 的 `orjson`（`#57401`）；默认拦截私有/回环/元数据地址的媒体 URL（防 SSRF，`#51738`）；Diffusion 控制路由强制 `--admin-api-key`（`#52929`）。
- **来源 / 链接**：GitHub Release（`2026-12-22 13:08 +08:00`）：https://github.com/sgl-project/sglang/releases/tag/v1.0.1
- **状态**：已核实（官方 Release Notes；加速数值为发布方报告）。

### 4. vLLM 利用 Amazon Ergo 激活稀疏性：ReLU² 零值跳过让 B200 AgentX 解码提速 7–10%
- **是什么**：Red Hat / vLLM 工程团队剖析 1.1T 参数 MoE 模型 **Amazon Ergo**（55B 激活，MXFP4 路由专家 + BF16 共享专家）采用 ReLU² 激活带来的天然稀疏性。实测 `batch=16` 时路由专家 GEMM2 输入有 **84–97% 精确为零**（可跳过 76–97% 权重行）；而共享专家在 `batch=128` 仅能跳过 7%，故保持稠密。
- **为什么重要**：无需剪枝或微调，基于 Hopper/Blackwell 定制的实验性稀疏核在双 8×B200 AgentX（4–32 并发 Coding Agent 会话）将单用户解码提速 **7–10%**（16 会话：295→325 tok/s），随机提示最高 **+16%**；同时坦诚标明并发超过 64 tokens/步（含草稿）后会自动切回稠密路径，避免合并读取开销反超收益。
- **来源 / 链接**：vLLM Blog（2026-12-22）：https://vllm.ai/blog/2026-12-22-ergo-activation-sparsity
- **状态**：已核实（官方工程博客；实验性原型）。

### 5. Google DeepMind 披露执行前实时安全监督 Agent：规则代码 + Open Source Insights + 选择性 AI 推理
- **是什么**：Google DeepMind 发布安全监督 Agent 早期评估：在自主 Agent **执行动作之前** 检查命令、外链访问、文件删除与数据溯源。架构核心是“多数判定交给确定性代码和 Google Open Source Insights 等安全生态工具，仅对开放式歧义任务选择性调用 AI”。
- **为什么重要**：对抗“间接提示注入”和纯 AI 监控被绕过痛点，厂商报告已覆盖 Google 内部数千万次开发者操作且近 **99%** 动作无中断放行；在外部开源攻击框架下穿透率较纯 AI 监控低 **4 倍**，在 Gray Swan AI（Gemini 3.8 Flash）测试中配合既有护栏将成功注入降近 **3 倍**，自动化多 Agent 红队攻击减半。已开始向 Google Antigravity Auto 模式与 Gemini App 代码执行灰度推送。
- **来源 / 链接**：Google Blog（2026-12-22）：https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/ ；DeepMind Blog（2026-12-21）：https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/
- **状态**：已核实（厂商自评与第三方 Gray Swan 评测摘要，原白皮书未全量逐页复核）。

<figure class="source-image">
  <a href="https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/"><img src="https://storage.googleapis.com/gweb-uniblog-publish-prod/images/real_time_security_oversight_asset.max-1440x810.png" alt="Google DeepMind 实时安全监督 Agent 官方题图：展示面向自主 AI Agent 的执行前安全审查机制" loading="lazy" /></a>
  <figcaption><a href="https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/">图片来源：Google Blog / Google DeepMind — Bringing real-time security oversight to AI agents (2026-12-22)</a></figcaption>
</figure>

### 6. OpenCode 双线迭代、`Codex rust-v0.180.0` 与 `Qwen Code v0.31.0`
- **是什么**：三款高频迭代的主流 Harness 在 24h 内同步跨版本：**OpenCode `v2.6.7`**（`12-22 18:06`）将 `Persistent` 模式扩展至支持 Responses API 的更多模型、新增 Markdown/JSON 导出与桌面内嵌 HTML 预览，**`opencode-native cli-rs-v0.1.0-preview.8`**（`21:31`）在 Rust TUI 的 Subagents 弹窗内联展示运行中 Code Mode 脚本与代码查看器；**OpenAI Codex `rust-v0.180.0`**（`12-23 09:47`）在 `codex exec` 增加 `--effort`/`--verbosity`/审批/内存控制及长时 MCP 任务进度跟踪；**Qwen Code `v0.31.0`**（`12-22 13:29`）推进托管模式 MySQL 8+、虚拟线程与工作区外读确认。
- **为什么重要**：三者共同指向当前 Harness 工程三大焦点：可持久化的长程任务执行与回放检索、多层级子 Agent/Code Mode 可观测性，以及更细粒度的自动审批与工作区边界。
- **来源 / 链接**：OpenCode `v2.6.7`：https://github.com/anomalyco/opencode/releases/tag/v2.6.7 ；`preview.8`：https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.8 ；Codex `rust-v0.180.0`：https://github.com/openai/codex/releases/tag/rust-v0.180.0 ；Qwen Code `v0.31.0`：https://github.com/QwenLM/qwen-code/releases/tag/v0.31.0
- **状态**：已核实（官方 GitHub Releases）。

### 7. Atos 披露 Rhysida 勒索软件附属团伙用开源 OpenCode 打造 Agentic 攻击框架（AOF）
- **是什么**：Atos 威胁研究中心调查一处暴露的 Rhysida 勒索软件附属团伙工作站备份（9.68 GB），发现其中含 49 条 AI 会话、20 个专用攻击技能与执行日志。攻击者未依赖 ARTEX 等现成攻击框架，而是直接将通用开源 Coding Agent **OpenCode** 改造为支持并发入侵、跨会话记忆沉淀与人机分工审批的 Agentic Offensive Framework（AOF）。
- **为什么重要**：表明开源 Coding Harness 的“技能插件 + 持久化记忆 + 命令行编排”已被黑产证实具备低门槛复用价值，风险重心正从单次漏洞脚本转向长期持续的自动化攻击生命周期。安全团队应重点监控终端 Agent 异常行为并收紧默认权限与出站白名单。
- **来源 / 链接**：Atos Threat Research Center（2026-12-22）：https://www.atos.ai/en/news-insights/blog/rhysidas-agentic-offensive-framework-opencode-ransomware-operations
- **状态**：已核实（安全厂商一手事件调查报告）。

### 8. PostgreSQL 核心维护者直面 AI 漏洞洪峰：Percona 统计 63% committer 邮件忙于修 Bug
- **是什么**：`pgsql-hackers` 邮件列表自 `2026-12-08` 发起的 *"Thoughts on AI-generated patches"* 线程（超 14.5 万字符）于 12-22 经整理文章再登 HN 热议。核心维护者 Robert Haas 直言机器找 bug 极快而人类跟不上；Percona 工程师 Zsolt Parragi（12-03 发布统计，用 `hackorum.dev` 基于 LLM 自动分类并开放人工修正，尚未经外部审计）指出：2026 年 7 月起 committer **63%** 邮件花在 bug 线程（此前约 1/3），新特性线程获 committer 回复比例从 **77% 跌至 38%**，月度线上 bug 报告从 20–50 飙升至 11 月的 **138**。
- **为什么重要**：开源基础设施正遭遇“发现成本趋零、验证与回溯移植成本不变”的结构性不对称，与 Linux 内核与 FreeBSD 的反馈一致。建议开源项目与 AI 提交者前置回归复现测试并由提交方承担验证成本。
- **来源 / 链接**：explainx.ai 汇总（2026-12-22）：https://explainx.ai/blog/postgresql-hackers-ai-bug-flood-committers-haas-percona-63-percent-december-2026 ；原始线程（2026-12-08 起）：https://www.postgresql.org/message-id/fdea7b99-03f9-4ca1-8008-3eea5f2ee0ce%40app.fastmail.com
- **状态**：已核实（区分“12-03/12-08 原始节点”与“LLM 分类未经外部审计”局限）。

### 9. Kimi K3.2 Flash 与 Mistral Discovery：开放科学联盟与轻量化推理跟进
- **是什么**：**Moonshot AI** 发布首款主打速度与低成本的 **Kimi K3.2 Flash**（1M 上下文、原生文本/图/视频输入、始终开启推理，公布 API 价 `$0.30/$1.20` 每百万 token、缓存 `$0.006`，并披露适配华为昇腾 950DT 与平头哥真武 M890）；同日 **Mistral AI** 宣布组建 12 人开放科学团队 **Mistral Discovery**，联合 CNRS、INRIA、CERN、ASML 与 Samsung 构建开放数学数据集与物理仿真基础模型。
- **为什么重要**：两家都瞄准“低成本高频子 Agent / 科研可及性”。需严格区分证据边界：Kimi K3.2 Flash 截至 12-23 **权重与自助 API 均尚未上线**（未公布参数量与许可证，官方提示存在过度思考与越界探查目录问题）；Mistral 文中关于 Mistral 5 Flash/Nano 在 IMO、Putnam、CritPt、RiemannBench 的低成本领先宣称均属厂商自测（基于 Surge Terminus 2），待独立复核。
- **来源 / 链接**：Kimi Blog（2026-12-22）：https://www.kimi.ai/blog/kimi-k3-2-flash ；Mistral Blog（2026-12-22）：https://mistral.ai/news/mistral-discovery/
- **状态**：已核实（均为发布方官方公告；外部复现尚缺）。

### 10. 本地私有模型防泄漏指南 & Anthropic `crypto-notes` 222 份 Claude 署名密码学草稿
- **是什么**：(1) **RightNow AI** 核查 OpenCode、Cline、Aider、vLLM、Ollama、LM Studio 与 `llama.cpp` 官方文档指出“本地跑模型 ≠ 代码不出公司”，整理出遥测、更新检查、云端回退、`websearch`/`webfetch` 禁用矩阵及 `llama-bench` / `vllm bench serve` 基准法。(2) **Anthropic** 在 GitHub 发布 `anthropics/crypto-notes`（`MIT OR CC0-1.0`，单提交 `a9d52cd`，作者直接署名为 `Claude`），公开 222 份密码学与复杂度理论粗糙草稿（含比特币 P-521+SHRINCS 升级风险审查、Zcash Tachyon 测试及若干带 Lean 文件的开放问题声称）。
- **为什么重要**：前者给出企业部署本地 Coding Agent 必查的出站封锁清单（尤其提示壳命令仍可联网，须配合防火墙实测）；后者引发“无人类署名、不接受 Issue/PR、且 Lean 仅验证逻辑推导不验证前提建模”的学术与安全讨论（社区亦调侃自家模型拒答摘要）。
- **来源 / 链接**：RightNow AI（2026-12-22）：https://www.rightnowai.co/blog/private-coding-models-on-developer-workstations ；GitHub 仓库（`2026-12-23 02:49 +08:00`）：https://github.com/anthropics/crypto-notes ；CellCog 拆解（2026-12-22）：https://cellcog.ai/blog/anthropic-crypto-notes-bitcoin-zcash/
- **状态**：已核实（`crypto-notes` 内所有定理声称**均未经同行评审**，不得视为已证实结论）。

---

## GitHub Trending 与近 24 小时活跃引擎

> 注：本轮直采到 **GitHub 官方日榜**（综合 / Python / TypeScript），以下星标与日增均为页面实际展示值。**Trending 仅反映当前社区关注热度，不等同于今日首发**。

### 官方日榜亮点（`2026-12-23` 快照）
- **综合榜**（https://github.com/trending）：`NVIDIA/NOCA`（Python，8,785 / `+2,518 stars today`，昨日已报，今日 20 新提交）、`google/GNM`（Python，8,215 / `+2,312`）、`Leonxlnx/cinetic`（TypeScript，10,446 / `+1,949`，Coding Agent 驱动视频/动效）、`openhackai/OpenHack`（TypeScript，5,012 / `+1,089`，开源渗透测试 Harness）、`NVIDIA/garak`（Python，12,526 / `+1,025`，LLM 漏洞扫描）、`MengTo/Skills`（HTML，13,167 / `+920`）、`HKUDS/Vibe-Trading`（Python，42,423 / `+838`）、`fastrepl/anarlog`（Rust，13,267 / `+802`，本地优先会议纪要）、`deepseek-ai/3FS`（C++，12,134 / `+568`）、`google-research/harness2`（Python，32,446 / `+510`，见观察池较旧背景）、`nextlevelbuilder/ui-ux-pro-max-skill`（Python，167,342 / `+432`）、`1jehuang/jcode`（Rust，23,746 / `+338`）、`kalil0321/reverse-api-engineer`（Python，7,844 / `+324`）、`earendil-works/pi`（TypeScript，128,540 / `+321`）、`google/skills`（Python，26,737 / `+117`）、`alibaba/open-code-review`（Go，59,997 / `+63`）。
- **Python 榜**（https://github.com/trending/python）：除上述重叠项外，可见 `ZhuLinsen/daily_stock_analysis`（78,544 / `+708`）、`mvanhorn/last30days-skill`（86,812 / `+336`）、`usestrix/strix`（81,736 / `+206`，AI 渗透测试）、`K-Dense-AI/scientific-agent-skills`（61,389 / `+154`）、`sirkirby/unifi-mcp`（1,456 / `+105`，UniFi MCP）、`QwenLM/Qwen3-TTS`（15,382 / `+79`）、`NVIDIA/TensorRT-LLM`（15,343 / `+10`）。
- **TypeScript 榜**（https://github.com/trending/typescript）：`stablyai/orca`（204,280 / **`+2,978`**）、`ag-ui-protocol/ag-ui`（23,743 / `+450`）、`THU-MAIC/OpenMAIC`（48,678 / `+302`）、`l0ng-ai/openidea`（16,367 / `+227`，Rust 重建 IDEA 体验 IDE）、`colbymchenry/codegraph`（80,835 / `+200`，本地预索引代码知识图谱）、`pascalorg/editor`（26,677 / `+181`）、`anthropics/claude-code`（160,104 / `+175`）、`can1357/oh-my-pi`（41,779 / `+123`）、`vercel-labs/skills`（44,661 / `+117`）、`elie222/rakazo`（12,389 / `+102`）、`brijr/gui`（776 / `+81`）、`sansan0/TrendRadar`（64,654 / `+53`）、`tianma-if/edgeever`（4,598 / `+50`）。

### 近 24 小时核心推理与工具新版本（`gh api` 实测）
- **`ggml-org/llama.cpp b13638`**（`2026-12-23 05:04 +08:00`，47 提交）：Inkling 2 Mini 深度混合改用 `OUT_PROD` 融合（RTX 5090 CUDA `tg128` 163.8→166.6 t/s、Vulkan `pp512` 5,189→5,876 t/s），同期 `llama-server` 新增带 CSRF 保护的 `/storage/settings` 持久化。https://github.com/ggml-org/llama.cpp/releases/tag/b13638
- **`Niko1221/Strata v0.2.40`**（`2026-12-23 10:47 +08:00`，87 提交）：热修复 DeepSeek-V4.1-Flash-1214 公开 Hugging Face 5 分片 GGUF（`IQ1_S`/`IQ1_M`/`IQ2_XXS`）目录与校验，引擎保持 `0.1.91`。https://github.com/Niko1221/Strata/releases/tag/v0.2.40
- **`vllm-project/vllm` commit `f84f11a`**（`2026-12-23 09:08 +08:00`，92 提交）：优化 Muse Glimmer 1.5 解码器并在 AMD MI355X 启用 NVFP4；同期合入自适应验证 CUDA Graph 稠密化（`#76856`）与 Mistral 5 FlashInfer 防挂死修复（`#76945`）。https://github.com/vllm-project/vllm/commit/f84f11a
- **`Bndrwe/bob v1.1.1`**（`2026-12-22 22:38 +08:00`，91 提交）：1.16 MB 静态单文件 AI Agent 3D 渲染引擎连发 `v1.1`/`v1.1.1`。https://github.com/Bndrwe/bob/releases/tag/v1.1.1
- **`icodehq/icode-dive v0.5.8`**（`2026-12-22 21:57 +08:00`，25 提交）：本地/语音优先开源 Computer-Use Harness 连发 `v0.5.6`–`v0.5.8`。https://github.com/icodehq/icode-dive/releases/tag/v0.5.8
- *反刷星卫生提示*：`gh api` 搜索 `created:>2026-12-16` 发现多批可疑新建仓（如一批随机英文账号在 `2026-12-22 13:21` 同秒推送、星标齐聚 464–514 区间，及多批 “Unofficial Windows fork” 513 星模板仓），高度疑似刷星或投毒矩阵，**均不予推荐**。

---

## Hacker News 讨论

- **`Ask HN: Where did you move to from Claude Code`**（快照 `1,268–1,277 points / 523–524 comments`）：Opus 5.6 发布次日，开发者集中讨论因拒答护栏与信任顾虑离开 Claude Code 后的去向。**CellCog** 对 267 条直接回复做人工计数：当前在用 **Pi/omp 40、Codex 38、OpenCode 38、Antigravity 31**（需注意系不满用户的自选择样本，不可外推为整体市场份额；同时提醒 Pi 无内置权限系统、OpenCode 曾发生密钥泄露事件，详见 Claude 专题页）。HN：https://news.ycombinator.com/item?id=51002896 ；统计：https://cellcog.ai/blog/claude-code-alternatives/
- **`Linux on Apple Silicon M1-M6`**（快照 `763–767 points / 638 comments`）：开源项目 **Aurora Silicon** 发布 `v0.2.0 Beta`（基于 Asahi Linux），覆盖 M1–M6 Mac 与 MacBook Neo，提供 Omarchy/Fedora/Arch/Debian/NixOS 安装器与自研 Vulkan 1.4/OpenGL 4.6 驱动（Windows 驱动亦在开发中）。HN：https://news.ycombinator.com/item?id=51006486 ；官网：https://aurorasilicon.org/
- **`Anthropic's Crypto-Notes`**（HN 讨论帖）：评论聚焦两重反差——一方面关注仓库中后量子密码与复杂度下界的 Lean 文件及前提定义可信度，另一方面吐槽 Anthropic 自家模型拒答摘要而 Codex 可直接解读。https://news.ycombinator.com/item?id=51012335
- **`Git 2.98`**：逼近 Git 3.0 的里程碑版本（跳过 2.57–2.97），加入 `git history squash` 并加速大仓 push 连通性检查与 `alternates` 仓库操作，为 Git 3.0 默认 SHA-256、Reftables 与强制 Rust 构建做准备。Phoronix：https://www.phoronix.com/news/Git-2.98-Released ；GitHub Blog Git 栏目：https://github.blog/open-source/git/
- **工具类新秀与 Show HN**：
  - **`vjeux/slean`**（Apache-2.0，166 stars，24h 活跃）：纯 Rust 实现的零 Lean 自举 Lean 4 工具链替代（支持 `v4.33.1`–`v4.37.0`），内置 REPL、`.slean` CDN 及 `.olean` 安全校验，仓库自述由 AI Coding Agent 辅助开发。https://github.com/vjeux/slean
  - **`day50-dev/unrefuse`**（Show HN，62 stars）：Pi、Claude Code 与 OpenCode 插件，用正则检测模型拒答后自动切换至 OpenRouter、DeepSeek 或 OpenAI 重试（涉及服务条款与安全策略绕过边界，仅客观记录）。https://github.com/day50-dev/unrefuse
- *注：HN 首页关于 `"I can't give you that tokenizer"` (2,823 pts)、XSS 审计受阻 (1,677 pts) 及数据保留条款等属 Anthropic 产品主线，详见 Claude 专题页。*

---

## 论文与研究（arXiv 2026-12-22 批次 & HF Daily Papers）

### Hugging Face Daily Papers（Dec 22–23 焦点）
- **MiniSkydive**（`arXiv:2612.35593`，南京大学，Dec 20 发布 / **Dec 23 #1 Paper of the day**）：免训练全双工实时桌面与语音 CUA，解耦连续音视频感知与执行、共享上下文统一 System 1/2 并搭配按需历史回溯。OSWorld-Verified 步数少 18.4%（胜 Freefall 28.1%），Skydive-Arena 较 Open-Skydive 归一化分 +22.6%（仍与闭源 Skydive 有差距），OmniInteract 胜 Gemini 2.5 Flash Live 等至少 12.9%。已 Apache-2.0 开源：`MiG-NJU/MiniSkydive`。HF：https://huggingface.co/papers/2612.35593 ；仓库：https://github.com/MiG-NJU/MiniSkydive
- **Self-Managing Agent Teams (SMAT)**（`arXiv:2612.34628`，微软亚洲研究院，Dec 20 发布 / **Dec 22 #1 Paper of the day**，181 upvotes）：打破固定角色/中心编排，让每个 Agent 拥有平权的扩缩容、自暂停与共享上下文编辑权限。ProgramBench 胜 32-Agent 组 8.9 分且省 43% 成本；3 小时内由单 Agent 扩张至最多 147 活跃 Agent 写出约 12.5 万行 SMT 求解器，在本地同条件评测中超越 SMT-COMP 2026 五个赛道冠军（注：社区评论质疑直接删除共享记忆缺少墓碑/来源审计）。https://huggingface.co/papers/2612.34628
- **StrideKV**（`arXiv:2612.35527`，Dec 20 发布 / Dec 22 上榜）：实测批处理 CPU 卸载下自适应 KV 复用因不同请求异步纠偏导致全批停顿率从 14%（B=1）飙至 89%（B=32）；提出固定周期 `s=2` 批次同步检索，在 128K RULER/LongBench v2 掉点 ≤0.60/0.34，A100 60K–244K 吞吐较 ShadowKV 快 **34.4–66.0%**、较 LServe/TokenSelect/RefreshKV/FreeKV 快 4.5–26.2×。HF：https://huggingface.co/papers/2612.35527 ；仓库：https://github.com/iPPLab/StrideKV
- **Clicking the Past**（`arXiv:2612.33907`，微软，Dec 20 发布 / Dec 22 上榜）：揭示视频流 CUA 面临“点击过去”空间幻觉——历史帧视觉键在 prefill 阶段污染当前帧状态（`Qwen3-VL-8B` 在线索消失任务点名 100/100 却仅点中 2/100）。免训练 **Decoupled Grounding**（历史定目标、当前帧定坐标）将 7 款模型从 0–16% 拉至 90–97%，167 段真实移位录屏 8B 由 9% 恢复至 81%。https://huggingface.co/papers/2612.33907
- **Post-Hoc Repair of LoRA Fine-Tuning Drift (CCF)**（`arXiv:2612.31817`，ETH Zürich，Dec 18 发布 / Dec 22 上榜）：观察 4B–27B 权重编辑 Agent 收敛算子并形式化为闭式 Contrastive Covariance Filtering，单卡单前向免重训修复 LoRA 遗忘（KL 漂移最高降 94%，Dolly 安全对齐 HEx-PHI 从 46.7% 恢复至 95.3%）。https://huggingface.co/papers/2612.31817
- **One Machine, Five Days**（HF 社区技术文章，DiffSynth-Studio，2026-12-22）：用 8×A100 五天从零训练 1B 文生图 DiT（`Qwen3.8-27B` 扩写提示 + `Z-Image-Turbo` 合成 100 万图，128→256→512 渐进训练与两阶段磁盘缓存），开源训练脚本与权重。https://huggingface.co/blog/kelseye/train-text-to-image-from-scratch

### arXiv 2026-12-22 新批次精选
- **MetaEDA-Bench**（`arXiv:2612.35130`，Dec 21 提交 / Dec 22 公开）：105 项任务测 Agent 从零编写芯片设计 EDA 工具。12 小时端到端测试中，GPT-6.3 Astra（配 Codex）交付 **15/15** 合法版图，DeepSeek-V4.1-Flash-1214（配 pi）交付 **7/15**；两者均绕过所导出 RTL 直接选门，引发关于“电路与工具联合优化”的讨论。https://arxiv.org/html/2612.35130
- **Assay: Agents Propose, Code Disposes**（`arXiv:2612.31832`，`cs.AI`/`cs.AR`，Dec 22 挂出）：无人值守门控护航的 vLLM 吞吐优化框架（曾捕获单核微基准快 1.10× 却因隐藏 3 GiB 显存保留致端到端跌 55% 的反例）。RTX 5090 单卡 Qwen3.5-4B 吞吐达 16,366 tok/s（1.92×，含用户经同一门控注入的 2 项改动及首 7.9h 自主 +13.3%）。https://arxiv.org/abs/2612.31832
- **Prompt Injection That Survives Recovery in LLM Agents**（`arXiv:2612.31782`，`cs.AI`/`cs.CR`，AAAI 2027 Workshop）：扩展 AgentDojo 40 项恢复感知注入，即使完整快照回滚仍有 **24%–34%** 成功攻击保留危害；状态差分持久化审计将残留危害从 47% 降至 38%。https://arxiv.org/abs/2612.31782
- **arXiv `cs.AI` 2026-12-22 同批速览**（220 篇新投列表）：**RIPPLE**（`2612.31742`，无监督 proposer/solver/judge 自进化，Qwen3-4B/8B 在 ALFWorld 26.9%→92.5%）、**Recursive Self-Deterioration**（`2612.31822`，ICLR 2027 录用，耦合自改进机制合并可能引发递归退化）、**Don't Let the Agent Peek**（`2612.31884`，计划锁定统计门控将 A/B 实验误上线率压至 0–0.6%）、**Pirates of America**（`2612.31562`，对抗模拟评测骨架模型与 Harness）。https://arxiv.org/list/cs.AI/new

---

## 旧文回热

> 以下原始发布已超过 7 天，但在过去 24 小时重新登上 Hacker News 讨论，单独列示并标注原始时间。

- **`apple/container` (`Apple Container (2025)`)**（**仓库创建 `2025-05-31`，首个 release `0.1.0` 发布于 `2025-06-09 UTC`**，最新 `1.8.0` 发布于 `2026-12-16`）：12-22 重返 HN 首页（快照 `176 points / 32 comments`），在开发者寻求本地轻量级 Mac Agent 沙箱隔离方案背景下，重点争议集中在缺少 Docker Engine API/Compose 支持及 VPN 冲突。HN：https://news.ycombinator.com/item?id=50999318 ；仓库：https://github.com/apple/container
- **PostgreSQL 邮件列表 “Thoughts on AI-generated patches”**（**发起于 `2026-12-08`**，所引 Percona 统计发于 `2026-12-03`）：12-22 因分析长文重新引爆 HN 对开源维护者审查瓶颈的讨论（核心数据见精选 #8）。

---

## 日期未确认

- **`looktap` 移动 UI 操控 CLI（arXiv ID 与论文发表日未确认）**：在 `arxiv.org/list/cs/new` 摘要快照中见到 `looktap` 论文介绍（对比 Appium、Appium MCP、Maestro MCP 等 8 款工具，声称 12 步 iOS 流程仅返回 747 B 文本 vs 14–154 KB），且确认公开仓库 `lakpriya1s/looktap`（AGPL-3.0，4 stars，建仓 `2026-10-16`），但本轮未能直达定位其精确 arXiv 编号与正式投稿日期。https://github.com/lakpriya1s/looktap
- **OpenCode 通过用户自有 Claude Code 登录接入订阅的当前官方态度**：CellCog 引用称截至 11-14 核查时 Anthropic 未公开确认，目前是否有最新政策变更尚未独立核实。

---

## 观察池

- **`[观察池]` Hugging Face 社区多篇“去拒答（abliterated）”模型 API 商业评测（`2026-12-22`/`12-23`）**：如 Oathbreaker AI 博文（宣称 7 款去拒答模型 0/626 OR-Bench 拒答）及同期 `brutalai`、`Kameha-ai` 等推广稿；均缺乏独立第三方复核且涉及安全策略边界，仅作生态信号留存。https://huggingface.co/blog/Oathbreaker-AI/abliterated-llm-api-cybersecurity-red-teaming
- **`[观察池]` `darkc0de/the-silent-replicator`（`2026-12-22`）**：探讨“自主复制 AI 是否可能已逃逸”的思辨长文，文中明确说明当前无公开证据证实。https://huggingface.co/blog/darkc0de/the-silent-replicator
- **`[观察池]` `Seedance 3.0` 状态声明（`2026-12-22`）**：第三方平台 SeeDance 利益相关文章，称字节跳动尚未开放 Seedance 3.0 公共端点。https://huggingface.co/blog/a2aprotocol/seedance-20-free-how-to-try-seedance-ai-online-com
- **`[较旧背景]` `google-research/harness2`（建仓 `2026-10-07`，最近推送 `2026-11-02`）**：12-23 仍居 GitHub Trending 综合与 Python 日榜（`+510`/`+516 stars today`），但近期代码无新增提交。https://github.com/google-research/harness2
- **`[较旧背景]` Prime Intellect `INTELLECT-4`（`2026-12-18`）**：基于 DeepSeek-V4-Flash-Base 开源 284B/13B 激活长程 Agent 模型及 `prime-rl`/`verifiers`/`Prime Agent` 全栈，12-22 仍见二次报道扩散。https://www.primeintellect.ai/papers/intellect-4.pdf
- **`[观察池]` Berkeley/IBM/Weizmann “Population Serving” 与 Anthropic AL4 内部估计（二次汇总 `2026-12-22`）**：DEV Community 日报转述通过高斯微扰种群实现零反向传播持续学习与内部研究自动化数据，本轮未直达对应原论文与官方页，暂不作为已核验事实。https://dev.to/jhparmar/100x-agent-spend-zero-backprop-live-learning-the-review-bottleneck-anthropics-al4-data-dec-5417
- **`[观察池]` `AstraBrain-Agent` 具身实时交互论文（HF Dec 23 列表可见）**：待确认与 12-10 银河通用生态大会发布架构是否对应同一公开论文与代码库，本轮未获 arXiv 编号。

---

## 来源链接

- [3.3M Monthly Downloads: Official Milvus Python SDK Ships a Credential Stealer](https://www.ox.security/blog/pymilvus-hijacked-official-milvus-python-sdk-ships-a-credential-stealer-via-github-pypi-3-3m-monthly-downloads-affected/) — OX Security（2026-12-22）
- [pymilvus Compromised on PyPI: Version 3.0.6 Ships a Credential Stealer Through the Project's Own Release Pipeline](https://www.stepsecurity.io/blog/pymilvus-compromised-pypi-3-0-6-credential-stealer) — StepSecurity（2026-12-22）
- [[SECURITY] pymilvus 3.0.6 was compromised (now removed from PyPI) #4037](https://github.com/milvus-io/pymilvus/issues/4037) — GitHub (milvus-io/pymilvus)（2026-12-22 15:41 +08:00）
- [OpenHands is joining micro1](https://www.openhands.dev/blog/openhands-joins-micro1) — OpenHands Blog（2026-12-21）
- [micro1 acquires OpenHands](https://www.micro1.ai/blog/micro1-acquires-openhands) — micro1 Blog（2026-12-21）
- [sgl-project/sglang Release v1.0.1](https://github.com/sgl-project/sglang/releases/tag/v1.0.1) — GitHub (sgl-project/sglang)（2026-12-22 13:08 +08:00）
- [Exploiting Activation Sparsity in Amazon Ergo](https://vllm.ai/blog/2026-12-22-ergo-activation-sparsity) — vLLM Blog（2026-12-22）
- [Bringing real-time security oversight to AI agents](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/) — Google Blog / DeepMind（2026-12-22）
- [Bringing real-time security oversight to AI agents (Technical Post)](https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/) — Google DeepMind Blog（2026-12-21）
- [anomalyco/opencode Release v2.6.7](https://github.com/anomalyco/opencode/releases/tag/v2.6.7) — GitHub (anomalyco/opencode)（2026-12-22 18:06 +08:00）
- [anomalyco/opencode Release cli-rs-v0.1.0-preview.8 (opencode-native)](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.8) — GitHub (anomalyco/opencode)（2026-12-22 21:31 +08:00）
- [openai/codex Release rust-v0.180.0](https://github.com/openai/codex/releases/tag/rust-v0.180.0) — GitHub (openai/codex)（2026-12-23 09:47 +08:00）
- [QwenLM/qwen-code Release v0.31.0](https://github.com/QwenLM/qwen-code/releases/tag/v0.31.0) — GitHub (QwenLM/qwen-code)（2026-12-22 13:29 +08:00）
- [Rhysida's agentic offensive framework: From OpenCode to ransomware operations](https://www.atos.ai/en/news-insights/blog/rhysidas-agentic-offensive-framework-opencode-ransomware-operations) — Atos Threat Research Center（2026-12-22）
- [PostgreSQL Committers Are Drowning in AI-Found Bugs: What the Hackers Thread and Percona Data Show](https://explainx.ai/blog/postgresql-hackers-ai-bug-flood-committers-haas-percona-63-percent-december-2026) — explainx.ai (汇总 pgsql-hackers 与 Percona 数据)（2026-12-22）
- [Thoughts on AI-generated patches (pgsql-hackers)](https://www.postgresql.org/message-id/fdea7b99-03f9-4ca1-8008-3eea5f2ee0ce%40app.fastmail.com) — PostgreSQL Mailing List (pgsql-hackers)（2026-12-08）
- [Kimi K3.2 Flash Tech Blog: Cost-Efficient and Fast AI](https://www.kimi.ai/blog/kimi-k3-2-flash) — Moonshot AI / Kimi Blog（2026-12-22）
- [Mistral Discovery: Frontier AI in the hands of scientists](https://mistral.ai/news/mistral-discovery/) — Mistral AI Blog（2026-12-22）
- [Faster private coding models on developer workstations](https://www.rightnowai.co/blog/private-coding-models-on-developer-workstations) — RightNow AI（2026-12-22）
- [anthropics/crypto-notes (Initial release commit a9d52cd)](https://github.com/anthropics/crypto-notes) — GitHub (anthropics/crypto-notes)（2026-12-23 02:49 +08:00）
- [Anthropic's Crypto Notes: Why Bitcoin and Zcash Jumped](https://cellcog.ai/blog/anthropic-crypto-notes-bitcoin-zcash/) — CellCog（2026-12-22）
- [earendil-works/pi commit a52ffff (chord acceptInstall refactor)](https://github.com/earendil-works/pi/commit/a52ffff) — GitHub (earendil-works/pi)（2026-12-23 09:46 +08:00）
- [can1357/oh-my-pi Release v19.8.11](https://github.com/can1357/oh-my-pi/releases/tag/v19.8.11) — GitHub (can1357/oh-my-pi)（2026-12-23 09:57 +08:00）
- [stablyai/orca Release v1.4.319](https://github.com/stablyai/orca/releases/tag/v1.4.319) — GitHub (stablyai/orca)（2026-12-22 19:31 +08:00）
- [langchain-ai/deepagents Release deepagents-code==0.2.30](https://github.com/langchain-ai/deepagents/releases/tag/deepagents-code%3D%3D0.2.30) — GitHub (langchain-ai/deepagents)（2026-12-23 08:58 +08:00）
- [langchain-ai/langgraph Release 1.3.6](https://github.com/langchain-ai/langgraph/releases/tag/1.3.6) — GitHub (langchain-ai/langgraph)（2026-12-23 02:54 +08:00）
- [trycua/cua Release lume-v0.11.3](https://github.com/trycua/cua/releases/tag/lume-v0.11.3) — GitHub (trycua/cua)（2026-12-23 06:47 +08:00）
- [BerriAI/litellm Release v1.115.0](https://github.com/BerriAI/litellm/releases/tag/v1.115.0) — GitHub (BerriAI/litellm)（2026-12-23 05:49 +08:00）
- [pydantic/pydantic-ai Release v2.84.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0) — GitHub (pydantic/pydantic-ai)（2026-12-23 07:46 +08:00）
- [anthropics/claude-code Release v2.1.356](https://github.com/anthropics/claude-code/releases/tag/v2.1.356) — GitHub (anthropics/claude-code)（2026-12-23 02:45 +08:00）
- [NousResearch/hermes-agent Release canary.20261222T064612Z-v1.0.8](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261222T064612Z-v1.0.8) — GitHub (NousResearch/hermes-agent)（2026-12-22 15:29 +08:00）
- [vllm-project/semantic-router commit 88c27dd](https://github.com/vllm-project/semantic-router/commit/88c27dd) — GitHub (vllm-project/semantic-router)（2026-12-23 02:45 +08:00）
- [ag-ui-protocol/ag-ui Release release/2026-12-22](https://github.com/ag-ui-protocol/ag-ui/releases/tag/release/2026-12-22) — GitHub (ag-ui-protocol/ag-ui)（2026-12-23 01:49 +08:00）
- [modelcontextprotocol/typescript-sdk commit c64fdd5](https://github.com/modelcontextprotocol/typescript-sdk/commit/c64fdd5) — GitHub (modelcontextprotocol/typescript-sdk)（2026-12-23 05:44 +08:00）
- [GitHub Trending — Overall (2026-12-23 采集快照)](https://github.com/trending) — GitHub Trending（2026-12-23）
- [GitHub Trending — Python (2026-12-23 采集快照)](https://github.com/trending/python) — GitHub Trending（2026-12-23）
- [GitHub Trending — TypeScript (2026-12-23 采集快照)](https://github.com/trending/typescript) — GitHub Trending（2026-12-23）
- [ggml-org/llama.cpp Release b13638](https://github.com/ggml-org/llama.cpp/releases/tag/b13638) — GitHub (ggml-org/llama.cpp)（2026-12-23 05:04 +08:00）
- [Niko1221/Strata Release v0.2.40](https://github.com/Niko1221/Strata/releases/tag/v0.2.40) — GitHub (Niko1221/Strata)（2026-12-23 10:47 +08:00）
- [vllm-project/vllm commit f84f11a (Muse Glimmer 1.5 NVFP4 MI355X)](https://github.com/vllm-project/vllm/commit/f84f11a) — GitHub (vllm-project/vllm)（2026-12-23 09:08 +08:00）
- [Bndrwe/bob Release v1.1.1](https://github.com/Bndrwe/bob/releases/tag/v1.1.1) — GitHub (Bndrwe/bob)（2026-12-22 22:38 +08:00）
- [icodehq/icode-dive Release v0.5.8](https://github.com/icodehq/icode-dive/releases/tag/v0.5.8) — GitHub (icodehq/icode-dive)（2026-12-22 21:57 +08:00）
- [Ask HN: Where did you move to from Claude Code](https://news.ycombinator.com/item?id=51002896) — Hacker News（2026-12-22）
- [Claude Code Alternatives: 267 Developers Answer](https://cellcog.ai/blog/claude-code-alternatives/) — CellCog（2026-12-22）
- [Linux on Apple Silicon M1-M6 (Aurora Silicon Beta)](https://news.ycombinator.com/item?id=51006486) — Hacker News（2026-12-22）
- [Aurora Silicon | Linux and Windows on Apple Silicon](https://aurorasilicon.org/) — Aurora Silicon（2026-12-22）
- [Anthropic's Crypto-Notes (HN Discussion)](https://news.ycombinator.com/item?id=51012335) — Hacker News（2026-12-22）
- [Git 2.98 Released In Closing In On Git 3.0](https://www.phoronix.com/news/Git-2.98-Released) — Phoronix（2026-12-21）
- [The latest on Git updates (Highlights from Git 2.98)](https://github.blog/open-source/git/) — The GitHub Blog（2026-12-21）
- [vjeux/slean](https://github.com/vjeux/slean) — GitHub (vjeux/slean)（2026-12-23 09:52 +08:00）
- [day50-dev/unrefuse](https://github.com/day50-dev/unrefuse) — GitHub (day50-dev/unrefuse)（2026-12-22 19:07 +08:00）
- [MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction](https://huggingface.co/papers/2612.35593) — Hugging Face Papers / Nanjing University（2026-12-23）
- [MiG-NJU/MiniSkydive](https://github.com/MiG-NJU/MiniSkydive) — GitHub (MiG-NJU/MiniSkydive)（2026-12-23 10:19 +08:00）
- [Self-Managing Agent Teams Achieve Collective Intelligence (SMAT)](https://huggingface.co/papers/2612.34628) — Hugging Face Papers / Microsoft Research Asia（2026-12-22）
- [StrideKV: Accelerating Batched Long-Context Decoding via Periodic Reuse of Retrieved KV Cache](https://huggingface.co/papers/2612.35527) — Hugging Face Papers（2026-12-22）
- [iPPLab/StrideKV](https://github.com/iPPLab/StrideKV) — GitHub (iPPLab/StrideKV)（2026-12-23 10:49 +08:00）
- [Clicking the Past: When Screen History Misdirects Computer-Use Agents](https://huggingface.co/papers/2612.33907) — Hugging Face Papers / Microsoft（2026-12-22）
- [MetaEDA-Bench: Can AI Agents Build the Tools That Design Chips?](https://arxiv.org/html/2612.35130) — arXiv (cs.AI / cs.AR)（2026-12-22）
- [Assay: Agents Propose, Code Disposes Large Gate-Guarded Autonomous Optimization of LLM Inference Throughput](https://arxiv.org/abs/2612.31832) — arXiv (cs.AI / cs.AR)（2026-12-22）
- [Prompt Injection That Survives Recovery in LLM Agents](https://arxiv.org/abs/2612.31782) — arXiv (cs.AI / cs.CR)（2026-12-22）
- [arXiv cs.AI New Listings (2026-12-22 batch: RIPPLE / RSD / Don't Let the Agent Peek)](https://arxiv.org/list/cs.AI/new) — arXiv cs.AI（2026-12-22）
- [From Weight-Space Surgery to Contrastive Filtering: Post-Hoc Repair of LoRA Fine-Tuning Drift](https://huggingface.co/papers/2612.31817) — Hugging Face Papers / ETH Zürich（2026-12-22）
- [One Machine, Five Days: Training a Text-to-Image Model from Scratch](https://huggingface.co/blog/kelseye/train-text-to-image-from-scratch) — Hugging Face Blog (DiffSynth-Studio)（2026-12-22）
- [Apple Container (2025) — HN Resurfacing](https://news.ycombinator.com/item?id=50999318) — Hacker News（2026-12-22）
- [apple/container (原始开源仓库，2025-05-31 创建)](https://github.com/apple/container) — GitHub (apple/container)（2025-06-09）
- [lakpriya1s/looktap (arXiv 摘要可见但 ID/发表日未确认)](https://github.com/lakpriya1s/looktap) — GitHub (lakpriya1s/looktap)（日期未确认）
- [Abliterated LLM API for Cybersecurity & Red Teaming (Oathbreaker AI)](https://huggingface.co/blog/Oathbreaker-AI/abliterated-llm-api-cybersecurity-red-teaming) — Hugging Face Community Blog（2026-12-22）
- [The Silent Replicator: What If an AI Has Already Escaped Human Control?](https://huggingface.co/blog/darkc0de/the-silent-replicator) — Hugging Face Community Blog（2026-12-22）
- [How to Try Seedance AI Online (Seedance 3.0 Status Check)](https://huggingface.co/blog/a2aprotocol/seedance-20-free-how-to-try-seedance-ai-online-com) — Hugging Face Community Blog（2026-12-22）
- [google-research/harness2 (较旧背景，Trending 余热)](https://github.com/google-research/harness2) — GitHub (google-research/harness2)（2026-10-07）
- [Prime Intellect INTELLECT-4 Technical Report (较旧背景)](https://www.primeintellect.ai/papers/intellect-4.pdf) — Prime Intellect（2026-12-18）
- [100x Agent Spend, Zero-Backprop Live Learning & Dec 22 Roundup](https://dev.to/jhparmar/100x-agent-spend-zero-backprop-live-learning-the-review-bottleneck-anthropics-al4-data-dec-5417) — DEV Community (二次汇总)（2026-12-22）

---

## 采集状态

- **报告窗口**：主发现窗口 `2026-12-22 11:00 +08:00` 至 `2026-12-23 11:00 +08:00`；技术精选优先核验 `2026-12-21 11:00 +08:00` 起 48 小时原发内容。
- **已检查来源**：Tier 1（`cline/cline`、`badlogic/pi-mono`→`earendil-works/pi` & `pi.dev`、`deepseek-ai/deepseek-harness`）；Tier 2（`anomalyco/opencode`、`Aider-AI/aider`、`continuedev/continue`、`RooCodeInc/Roo-Code`）；扩展 Harness/协议/推理（`openai/codex`、`anthropics/claude-code`、`QwenLM/qwen-code`、`google-gemini/gemini-cli`、`OpenHands/OpenHands`、`NousResearch/hermes-agent`、`can1357/oh-my-pi`、`stablyai/orca`、`harbor-framework/harbor`、`langchain-ai/deepagents`、`langchain-ai/langgraph`、`trycua/cua`、`modelcontextprotocol/{modelcontextprotocol,typescript-sdk,python-sdk}`、`BerriAI/litellm`、`pydantic/pydantic-ai`、`ggml-org/llama.cpp`、`vllm-project/{vllm,semantic-router}`、`sgl-project/sglang`、`Niko1221/Strata`、`NVIDIA/NOCA`、`Liquid4All/lfm3-metal`、`modelscope/ms-swift`、`apple/container`、`cloudspannerecosystem/spannercg`、`multica-ai/multica`、`Ephemeral-AI-Lab/layerfs`、`Bndrwe/bob`、`Sudhendra/pretrain-index`、`TiElixir/blender-anything`、`icodehq/icode-dive`、`google/GNM`、`anthropics/crypto-notes`、`milvus-io/pymilvus`、`MiG-NJU/MiniSkydive`、`iPPLab/StrideKV`、`vjeux/slean`、`day50-dev/unrefuse`）；GitHub Trending 官方日榜（综合 / Python / TypeScript）与 `gh api` 新建高星仓搜索；arXiv（`cs.AI/new` 2026-12-22 220 篇批次、`cs.SE/new`、`cs.AR` 搜索）与 Hugging Face Daily Papers / Blog（Dec 22–23）；Hacker News 搜索引擎快照与二次汇总对照；vLLM Blog、Google/DeepMind Blog、Simon Willison Weblog、OpenHands/micro1 Blog、Kimi Blog、Mistral Blog、OX Security、StepSecurity、Atos TRC、RightNow AI、CellCog、Phoronix、GitHub Blog、explainx.ai、`pgsql-hackers`。
- **失败来源与原因**：`news.ycombinator.com` 首页在 `google:browse` 中被拦截（改用搜索引擎快照与 CellCog/NODUS 对照）；`arxiv.org/abs/2612.31832`、`2612.31782` 单页 browse 被拒绝访问，且 `cs.AI/new`、`cs.SE/new` 长列表响应截断（改用已返回片段、`papers.cool` 与 HF Papers 交叉核验）；`github.com/trending/python?since=daily` 与 `typescript?since=daily` 带查询串被拦截，去掉查询串后成功直采默认日榜；沙箱 `curl` 无外网 DNS（exit 6），外部图片未做本地 HTTP HEAD 探测，选用 `google_search` 返回的 Google 官方博客 CDN 图片。
- **候选数量**：初始候选约 `124` 条（含 GitHub 43 监控仓 + 新仓搜索 + 三张 Trending 榜 + arXiv 220 篇筛查 + HF Papers/Blog + HN 快照与工程/安全博客；剔除可疑刷星矩阵仓及昨日无变化条目）。
- **最终保留数**：`72` 条唯一核验与明确分级标注的来源。
- **二次补搜**：`true`（针对 `micro1` 收购 OpenHands、`pgsql-hackers` 原始线程、SGLang `v1.0.1` 安全项、`apple/container` 首次发版日期及 `MetaEDA-Bench`/`looktap` 做了二次补搜交叉核验）。

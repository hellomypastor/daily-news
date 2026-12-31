---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-31T00:00:00+08:00"
updatedAt: "2026-12-31T11:06:00+08:00"
description: "OpenCode preview.11 与 full_codemode 白名单灰度、Pi 修复 macOS/Windows 后台限速 3×、ApeMind 10 万篇 RAG 复盘、Vibe-Trading 循环精简实测、Eve 压缩边界修复与 Cast 多 Agent 调度论文。"
featuredTitle: "anomalyco/opencode cli-rs-v0.1.0-preview.11"
featuredUrl: "https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.11"
featuredSummary: "Rust 原生客户端新预览版，改进设备登录/连接选择器、Claude Agent 设置向导与工具运行中先行输出。 OpenCode preview.11 与 full_codemode 白名单灰度、Pi 修复 macOS/Windows 后台限速 3×、ApeMind 10 万篇 RAG 复盘、Vibe-Trading 循环精简实测、Eve 压缩边界修复与 Cast 多 Agent 调度论文。"
featuredPublishedAt: "2026-12-31 05:05 +08:00"
featuredTags: ["OpenCode","Rust","Coding Agent","Prerelease"]
featuredImage: "https://opengraph.githubassets.com/3128fd4e5568e64ab6272d59ee1e44941b35cf0278dc51fb8b1f70c5cc082c26/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.11"
featuredImageAlt: "anomalyco/opencode cli-rs-v0.1.0-preview.11 GitHub Release 社交预览图"
featuredImageCaption: "图片来源：GitHub Release（anomalyco/opencode cli-rs-v0.1.0-preview.11，2026-12-31）"
tags:
  - "较旧背景"
  - "旧文回热"
  - "ACP"
  - "Agent"
  - "Agent Loop"
  - "AI"
  - "AI SDK"
  - "Apache 2.0"
  - "ASR"
  - "Audio AI"
  - "Benchmark"
  - "China"
  - "Cline"
  - "Code Mode"
  - "Coding Agent"
  - "Compaction"
  - "DSH"
  - "Engineering"
  - "Evaluation"
  - "eve"
  - "Firecrawl"
  - "Gemini CLI"
  - "Google"
  - "HN"
  - "Inference"
  - "INT8"
  - "Kimi Code"
  - "LibreChat"
  - "LLM"
  - "LLM-as-Judge"
  - "LoRA"
  - "MCP"
  - "MiniCPM-o"
  - "Multi-Agent"
  - "Multimodal"
  - "On-Device"
  - "Open Source"
  - "OpenAI Agents SDK"
  - "OpenCode"
  - "OpenSandbox"
  - "OS Scheduling"
  - "Paper"
  - "Performance"
  - "Pi"
  - "Prefix Cache"
  - "Prerelease"
  - "Qwen Code"
  - "RAG"
  - "Release"
  - "Reliability"
  - "Retrospective"
  - "RL"
  - "Rust"
  - "Sandbox"
  - "Security"
  - "Self-Improvement"
  - "Serving"
  - "Shell Policy"
  - "Skills"
  - "Swarm"
  - "TinyASR"
  - "Training"
  - "Tree Search"
  - "TTS"
  - "Unsloth"
  - "Vercel"
  - "Vibe-Trading"
  - "vLLM"
  - "Weight Editing"
---

## 今日概览

主发现窗口：**2026-12-29 11:00 至 2026-12-31 11:00 +08:00**（优先 `12-30 11:00` 后全新内容）。本期 Coding Agent / Harness 主轴亮点密集：**OpenCode** 发布 Rust 原生 `cli-rs-v0.1.0-preview.11` 并在 `dev` 分支默认开启带 6 大家族白名单的 `full_codemode`；**Pi**（`earendil-works/pi`）定位并修复 macOS `launchd` 与 Windows 计划任务悄悄限速 >3× 的后台调度陷阱；**ApeMind** 发表中文 10 万篇文档企业 RAG 复盘；**`HKUDS/Vibe-Trading#2744`**、**`Vercel Eve#8408`**、**`Firecrawl#6832`**、**`vLLM#68244`**、**`Unsloth#28858`** 与 KAIST **`Cast`** 论文给出扎实的配对实验、基准与真实线上故障修复。

## Coding Agent / Harness 雷达

| 分级 / 工具 | 官方仓库（核验重定向） | 24h 状态 | 最新版本 / 提交（+08:00） | 核心技术变化 |
| --- | --- | --- | --- | --- |
| Tier 1 Cline | [`cline/cline`](https://github.com/cline/cline/releases/tag/v4.1.30)（`72,458★`） | 无新增（main） | `v4.1.30`（12-17） | `main` 0 新提交；仅见开放 PR `#16295/#16294`（异步 teammate 排队与计费） |
| Tier 1 Pi | [`earendil-works/pi`](https://github.com/earendil-works/pi/commit/58ac65df2476a35430267a9d0c77fb9f9cb9a5a4)（`130,753★`，`badlogic/pi-mono` 重定向） | **有新增** | `58ac65d`（12-31 09:26），版本仍 `v1.12.0` | 修复 macOS `LaunchAgent` 锁死 priority 20（慢 >3×）与 Windows `Priority 7` 降频 |
| Tier 1 DSH | [`deepseek-ai/deepseek-harness`](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.1)（`303,043★`） | 无新增 | `dsh-v0.4.1-alpha.1`（12-29 21:06） | `master` 0 新提交（昨日已覆盖） |
| Tier 2 OpenCode | [`anomalyco/opencode`](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.11)（`238,054★`，`sst/opencode` 重定向） | **高活跃** | `cli-rs-v0.1.0-preview.11`（12-31 05:05） | Rust TUI 升级 + `dev` ≥30 提交：`full_codemode` 白名单默认开、MCP `408/429` 防误降级、冷读配置 |
| Tier 2 Aider | `Aider-AI/aider`（`50,656★`） | 无新增 | `v0.86.0`（2025-08-10） | 0 新提交 |
| Tier 2 Continue | `continuedev/continue`（`36,758★`） | 无新增 | `v2.1.0-vscode`（2026-06-19） | `main` 0 新提交 |
| Tier 2 Roo Code | `RooCodeInc/Roo-Code`（`24,212★`） | 已归档 | `v3.54.0`（2026-05-16） | `archived=True`，无新增 |

<figure class="source-image">
  <a href="https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.11"><img src="https://opengraph.githubassets.com/3128fd4e5568e64ab6272d59ee1e44941b35cf0278dc51fb8b1f70c5cc082c26/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.11" alt="anomalyco/opencode cli-rs-v0.1.0-preview.11 GitHub Release 社交预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.11">图片来源：GitHub Release（anomalyco/opencode cli-rs-v0.1.0-preview.11，2026-12-31）</a></figcaption>
</figure>

## 48h 已核实技术精选

1. **[ApeMind：2026 年底 RAG 实战复盘——10 万篇文档做到 96%](https://apemind.ai/blog/enterprise-rag-2026/zh)**（`2026-12-30`，中文工程博客）：关闭离线大模型建图与预摘要，在 10 万篇 BrowseComp-Plus（830 题）上以在线混合检索 + 分层 CLI + 断网代码沙箱达成 `96.14%`（`GPT-6.3-Astra` 单次）与 `96.27%`（`GPT-6.2-Sol` 定向复查），总 token 较逐轮 Tool Calling 省 `59%`（`294.0k → 120.0k`）；复盘 ES 5 秒硬超时静默退化只扫 `2%` 语料暗病及 4×4 向量库盈亏平衡线。
2. **[`HKUDS/Vibe-Trading#2744`：精简 Agent 研究循环与 21 组配对实测](https://github.com/HKUDS/Vibe-Trading/pull/2744)**（`2026-12-31 03:30 +08:00`）：缩短提示词与按 Skill 懒暴露工具、移除无效 mid-turn 催促、以新增唯一证据计数防空转、全量财报落盘仅回传 `fields` 投影预览。21 组配对实测（Doubao Seed 2.1 Pro）：请求 `140→86`、报错 `19→0`、输入 tokens `3.44M→2.20M`、通过 `161→171/171`，并诚实披露五轮对话中位成本反升（`¥1.45→¥1.71`）。
3. **[`anomalyco/opencode` `cli-rs-v0.1.0-preview.11`](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.11)**（`2026-12-31 05:05 +08:00`）与 [`#75816`](https://github.com/anomalyco/opencode/pull/75816) / [`#77612`](https://github.com/anomalyco/opencode/pull/77612) / [`#77608`](https://github.com/anomalyco/opencode/pull/77608) / [`#76523`](https://github.com/anomalyco/opencode/pull/76523)：`full_codemode` 默认开启但 Release 仅放行 6 大家族白名单（暂关 gemini/grok）；补丁阻止 MCP `server/discover` 把 HTTP `408`/`429` 误判 legacy server；`Automation.list()` 冷读配置避免拉起插件/MCP/FS watcher。
4. **[`earendil-works/pi` `58ac65d`](https://github.com/earendil-works/pi/commit/58ac65df2476a35430267a9d0c77fb9f9cb9a5a4)**（`2026-12-31 09:26 +08:00`）：Rust 守护进程修复 macOS `launchd` 缺失 `ProcessType=Interactive` 锁死 priority 20（CPU 任务慢 >3×）与 Windows 计划任务默认 `Priority 7` 降频（改设为 `Priority 4`，Windows 待实机复验）。
5. **[`vercel/eve` `eve@1.32.0`](https://github.com/vercel/eve/releases/tag/eve%401.32.0)**（`2026-12-31 03:36 +08:00`）、[`#8408`](https://github.com/vercel/eve/pull/8408) 与 [`vercel/ai#26923`](https://github.com/vercel/ai/pull/26923)：`casMany()` 批量落盘 + 正则编译预算封顶；`#8408`（配合 `#8411`）按出现序修复压缩/附件水合交错破坏 `tool_call`/`tool_result` 邻接导致的永久 `AI_MissingToolResultsError`；`vercel/ai#26923` 跨 worker 恢复改按事件序列号匹配 `session.step.started`。
6. **[`opensandbox-group/OpenSandbox` `release-1.3.2`](https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2)**（`2026-12-30 13:53 +08:00`）与 [`#3869`](https://github.com/opensandbox-group/OpenSandbox/pull/3869)：稳定版落地 `virtio-blk` 持久卷、`GHSA-c6x9-72gm-2jx9` `subPath` 修复及跨源头剥离；`#3869` 修复 ASGI 取消导致已创建沙箱泄漏的竞态。
7. **[`QwenLM/qwen-code` `v0.35.0`](https://github.com/QwenLM/qwen-code/releases/tag/v0.35.0) / [`v0.35.1`](https://github.com/QwenLM/qwen-code/releases/tag/v0.35.1) & [`#23409`](https://github.com/QwenLM/qwen-code/pull/23409)**（`2026-12-30` 至 `12-31`）：上线默认关闭的 daemon 级 Swarm 编排与可回滚 `SKILL.md` 草稿安装；`v0.35.1` 默认 `Ask Permissions`、Auto 跳过例行只读分类器调用；`#23409` 发布 `-Xmx512m` 降 PSS 但 GC 停顿 `2–3→21–25` 次的诚实压测报告。
8. **[`MoonshotAI/kimi-code` `2.12.0`](https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.12.0)**（`2026-12-30 19:00 +08:00`）：`kimi acp` 新增 `/undo` 应对拒答，上线简体中文 TUI 与启动预输入缓冲，同步发布桌面端 `1.9.0`。
9. **[`google-gemini/gemini-cli#31126`](https://github.com/google-gemini/gemini-cli/pull/31126)**（`2026-12-31 06:43 +08:00`）：补齐 ANSI-C 引号/CRLF/heredoc/嵌套命令替换检测，并联动 `#31123` 堵住无头模式 `exit_plan_mode` 提权至 `YOLO` 的安全漏洞。
10. **[`firecrawl/firecrawl#6832`](https://github.com/firecrawl/firecrawl/pull/6832)**（`2026-12-31 02:01 +08:00`）：Rust 零新依赖 100 树 GBDT 字节跨度 DOM 裁剪器，59 页实测 `transform_html` `p50` 从 `7.17 ms` 降至 `2.85 ms`（`p95` `38.00→11.01 ms`）。
11. **[`vllm-project/vllm#68244`](https://github.com/vllm-project/vllm/pull/68244)**（`2026-12-31 09:14 +08:00`）：`memoryview` + 线程池并行 SHA-256 释放 GIL，`prompt_embeds` 前缀哈希 `262k×4096 bf16` `1.17s→0.22s`（同日 `#71502` 引入 DeepSeek-V4.1 前缀缓存）。
12. **[`unslothai/unsloth#28858`](https://github.com/unslothai/unsloth/pull/28858)**（`2026-12-31 10:58 +08:00`）：2× RTX 3060 实测修复 TP=2 INT8 LoRA 舍入丢失，小更新保留率 `13%–14%→93%–97%`，耗时 `68.0→64.7 s`。
13. **[`openai-agents-python#7145`](https://github.com/openai/openai-agents-python/pull/7145)**（详见 OpenAI 专题页）：沙箱快照保存失败后阻塞暂停会话恢复（fail-closed）；同窗口 `bytedance/deer-flow#9389` 压缩去重过期注册表、`pydantic/pydantic-ai#16409` 统一 `Egress(proxy)`。
14. **[`OpenBMB/MiniCPM-o 5.5`](https://github.com/OpenBMB/MiniCPM-o)**（`2026-12-29`，12-30/31 补齐文档）与 **[`dkaraush/tinyasr`](https://github.com/dkaraush/tinyasr)**（`2026-12-29 20:33 +08:00`）：前者开源 35B-A3B Apache 2.0 原生全双工多模态权重；Telegram `TinyASR`（75 语种 ~30–38 MiB INT4 Zipformer）由 GPL-v3 切换至 **Apache 2.0**。
15. **博客与生态事件**：[Hugging Face Blog《Open audio AI 2026 in 42 releases》](https://huggingface.co/blog/bezzam/audio-2026)（`2026-12-30`）；[SerCe《The next wave of software innovation will come from removing layers》](https://serce.me/posts/2026-12-29-the-next-wave-of-software-innovation-will-come-from-removing-layers)（`12-29`，HN `414 pts / 278 评论`）；[LibreChat `v0.9.0` prerelease](https://github.com/LibreChat-AI/LibreChat/releases/tag/v0.9.0)（`12-30`）；[Google Blog：测试环境遭入侵窃取代码](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)（`12-29`，HN #1 `1,760 pts / 871 评论`）。

## GitHub Trending（overall，2026-12-31 11:02 +08:00）

仅记录页面实际展示数据（`/trending/python` 与 `/typescript` 受 `google:browse` 限制未取到）：

| 仓库 | 语言 | 总星标 | 今日新增 | 简介 |
| --- | --- | ---: | ---: | --- |
| `cursor/plugins` | TypeScript | 32,729 | +2,574 today | Cursor 插件规范与官方插件 |
| `0x0funky/agent-sprite-forge` | Python | 14,814 | +2,326 today | 生成 2D 游戏素材与可玩网页游戏的 Agent skills |
| `BitterSecurity/Decepticon` | Python | 32,141 | +2,052 today | 红队自主渗透 Agent（观察池） |
| `mattpocock/skills` | Shell | 362,427 | +1,689 today | `.agents` 工程 Skills 集 |
| `physicsdolphin/nv-uefi-unlocker` | Rust | 5,936 | +1,170 today | UEFI 驱动前 NVIDIA GPU 解锁 |
| `pbakaus/impeccable` | Rust | 134,035 | +1,065 today | Coding Agent 设计词汇表与审查工具 |
| `NousResearch/hermes-agent` | Python | 278,241 | +776 today | 持续成长型 Agent |
| `infiniflow/ragflow` | Go | 97,229 | +635 today | Agent-native RAG 基础设施 |
| `obra/superpowers` | Shell | 346,148 | +541 today | Agentic skills 框架 |
| `firecrawl/firecrawl` | TypeScript | 226,427 | +515 today | 网页与知识基础设施（见 `#6832`） |
| `OpenBMB/VoxCPM` | Python | 46,733 | +495 today | 无分词器多语种 TTS |
| `opendatalab/MinerU` | Python | 89,764 | +403 today | PDF/Office 转 LLM Markdown/JSON |

## 论文与研究（HF Daily Papers 2026-12-30 & arXiv）

- **[`Cast: Locality-Aware Co-location for Efficient Multi-Agent LLM Serving`（arXiv:2612.46239）](https://arxiv.org/html/2612.46239v1)**（KAIST，`12-29`，HF `10↑`）：联合建模 prefix 留存与 prefill 干扰分组共置 + Prefix Cache GC，vLLM 2 DP rank 平均/P99 延迟降 `11–44%` / `29–64%`，`>128s` 复用命中率 `8%→62%`。
- **[`When Agents Can Rewrite Model Weights`（arXiv:2612.44245）](https://arxiv.org/html/2612.44245v1)**（浙大/上海科大/MaxLoop，`12-28`，HF `#2` `87↑`）：证伪 MATH-500 `7.9%→48.1%` 编辑主因系修复截断死循环；验证规则编译（`95.6%`）、RL 损坏检查点修复（`78.2%` vs `23.5%`）与密转稀疏 MoE（`1.17×` 加速）有效。
- **[`LossSlice`（arXiv:2612.46746）](https://huggingface.co/papers/2612.46746)**（HF `16↑`）：多轮 Agent 训练仅 `8.86%–14.68%` token 贡献 loss，切片 SFT/GRPO 提速 `1.20–1.54×`。
- **[`Ruler-SI`（arXiv:2612.43788）](https://huggingface.co/papers/2612.43788)**（HF `#3` `45↑`）：噪声校准自适应验证节省 `35%` 评估 token。
- **[`SWE-Xplorer`（arXiv:2612.44936）](https://huggingface.co/papers/2612.44936)**（HF `10↑`）：迭代式树搜索在 SWE-bench Verified 达 `61.4%`（`$0.137`/题）。
- **[`SlopBench`（arXiv:2612.40127）](https://arxiv.org/abs/2612.40127)**（原发 `12-24`，**12-30/31 HN `90–102 pts` 边界回热**）：16 轮递归改稿后 Claude 评委 `98–100%`、GPT 评委 `69–86%` 偏好终稿，但盲评人类仅 `8.0%`。

## HN 讨论与旧文回热

- 主榜：`blog.google` 入侵披露 `1,760 pts / 871 评论`；`jonathanlhuang.com` 图解 LLM `710–746 pts`；`serce.me` 删抽象层 `414 pts / 278 评论`；`xraymemory/shrooms.md` 恶搞实验 `384–399 pts`（观察池）。
- Show HN：`Kanti TTS` `246 pts`、`Trapman` `190 pts`、`gpucc` `132 pts`；新面孔 `Refactory`（TypeScript + Lean 4）、`eisbaw/rustc-brr`。
- 明确 >7 天的 AI/Agent 旧文回热：本期无（边界 `12-24` 为 `SlopBench` 与 `Beating Neural Nets with Code`）。

## 日期未确认 / 观察池

- **日期未确认**：`Show HN: github.com/mishafyi`（200k UI 组件索引）在 GitHub 未匹配到公开同名仓；`MiniCPM-o 5.5` 媒体转述“37% 任务完成率”未直核模型卡原始表。
- **观察池**：`togg53192-cmd/jailbreaks`、`xraymemory/shrooms.md`、`BitterSecurity/Decepticon`、`yushui2022/Moltskin-Browser`（反指纹浏览器）、`thisnick/agent-wechat`（已标 Paused）。

## 来源链接

1. https://apemind.ai/blog/enterprise-rag-2026/zh
2. https://github.com/HKUDS/Vibe-Trading/pull/2744
3. https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.11
4. https://github.com/anomalyco/opencode/pull/75816
5. https://github.com/anomalyco/opencode/pull/77612
6. https://github.com/anomalyco/opencode/pull/77608
7. https://github.com/anomalyco/opencode/pull/76523
8. https://github.com/earendil-works/pi/commit/58ac65df2476a35430267a9d0c77fb9f9cb9a5a4
9. https://github.com/cline/cline/releases/tag/v4.1.30
10. https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.1
11. https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2
12. https://github.com/opensandbox-group/OpenSandbox/pull/3869
13. https://github.com/QwenLM/qwen-code/releases/tag/v0.35.1
14. https://github.com/QwenLM/qwen-code/releases/tag/v0.35.0
15. https://github.com/QwenLM/qwen-code/pull/23409
16. https://github.com/vercel/eve/releases/tag/eve%401.32.0
17. https://github.com/vercel/eve/pull/8408
18. https://github.com/vercel/ai/pull/26923
19. https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.12.0
20. https://github.com/google-gemini/gemini-cli/pull/31126
21. https://github.com/firecrawl/firecrawl/pull/6832
22. https://github.com/vllm-project/vllm/pull/68244
23. https://github.com/unslothai/unsloth/pull/28858
24. https://github.com/openai/openai-agents-python/pull/7145
25. https://github.com/OpenBMB/MiniCPM-o
26. https://github.com/dkaraush/tinyasr
27. https://huggingface.co/blog/bezzam/audio-2026
28. https://serce.me/posts/2026-12-29-the-next-wave-of-software-innovation-will-come-from-removing-layers
29. https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/
30. https://github.com/LibreChat-AI/LibreChat/releases/tag/v0.9.0
31. https://arxiv.org/html/2612.46239v1
32. https://arxiv.org/html/2612.44245v1
33. https://huggingface.co/papers/2612.46746
34. https://huggingface.co/papers/2612.43788
35. https://huggingface.co/papers/2612.44936
36. https://arxiv.org/abs/2612.40127

## 采集状态

- **已检查来源**：Tier 1/2 全部 7 款必查 Harness（含重定向核查）、累计 60 个唯一 GitHub 仓库、`github.com/trending`（overall）、HN（news/show/best）、HF Daily Papers `2026-12-30`、HF Blog、arXiv、ApeMind 工程博客、SerCe 博客、Google Blog 与中英文检索。
- **失败来源及原因**：`/trending/python` 与 `/typescript`、`huggingface.co/papers/date/2026-12-31`、`news.ycombinator.com/newest` 及部分 arXiv abs 页 browse 受限（已切 HTML v1 与检索补齐）；Shell 无法直连 `hn.algolia.com` 与 `opengraph.githubassets.com`。
- **候选数量 / 保留数量 / 二次补搜**：约 200 条初筛（60 仓 + Trending 16 + HN 90 + 论文 30+），去重保留 36 条；`secondPass=true`。

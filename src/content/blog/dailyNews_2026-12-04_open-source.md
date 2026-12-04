---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-04T00:00:00+08:00"
updatedAt: "2026-12-04T10:48:00+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "Introducing MolmoWeb 2: Advancing open visual web agents with reinforcement learning"
featuredUrl: "https://huggingface.co/blog/allenai/molmoweb2"
featuredSummary: "开放视觉网页 Agent 的模型、数据、训练代码、数据管线与评测 harness。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-02"
featuredTags: ["Web Agent","RL","Open Source"]
featuredImage: "https://cdn-uploads.huggingface.co/production/uploads/638e39b249de7ae552d977b5/Tb7Gm0zs0ibw3PsL9fTyU.png"
featuredImageAlt: "MolmoWeb 2 开放视觉网页 Agent 的项目示意图"
featuredImageCaption: "图片来源：Ai2 / Hugging Face 官方文章"
tags:
  - "3D"
  - "Agent"
  - "AI"
  - "ASR"
  - "Benchmark"
  - "Coding Agent"
  - "Evaluation"
  - "Harness"
  - "LLM"
  - "Multilingual"
  - "On-device"
  - "Open Source"
  - "Open Weights"
  - "OpenCode"
  - "Research Agent"
  - "RL"
  - "VLM"
  - "Voice Agent"
  - "Web Agent"
---

## 今日概览

本轮窗口截止 2026-12-04 10:48（Asia/Shanghai）。开源侧最值得关注的是开放网页 Agent 的训练与评测材料、OpenCode 的 harness/权限/远程 worker 更新，以及两组面向 Agent 的新评测。下列厂商自报成绩均按其公开评测口径转述，不据此推出‘追平’或‘超过’的泛化结论。

## Coding Agent / Harness 雷达

| 项目 | 状态 | 本轮结论 |
|---|---|---|
| Cline | 无新增 | 已检查 [官方仓库与 Releases](https://github.com/cline/cline/releases)；48 小时内未见新正式 release。 |
| Pi Coding Agent / Pi | 仓库迁移后持续提交 | 原 `badlogic/pi-mono` 已永久重定向至 [earendil-works/pi](https://github.com/earendil-works/pi)；窗口内有实现与测试提交，但未发现可独立核验的正式 release，故不作为版本新闻展开。 |
| DeepSeek Harness / DSH | 无新增 | 已检查 [官方 Releases](https://github.com/deepseek-ai/DeepSeek-Harness/releases)；最新可见 alpha 版本早于本轮 48 小时窗口。 |
| OpenCode | **正式更新** | [v2.4.4](https://github.com/anomalyco/opencode/releases/tag/v2.4.4) 于 2026-12-03 08:37（上海时间）发布，覆盖 HTTP hook 自定义模型响应、会话深链、权限策略、MCP 韧性、remote worker 更新和沙箱收紧等 harness 核心能力。 |
| Aider | 无新增 | 已检查 [官方 Releases](https://github.com/Aider-AI/aider/releases)，窗口内无新版本。 |
| Continue | 无新增 | 已检查 [官方 Releases](https://github.com/continuedev/continue/releases)，窗口内无新版本。 |
| Roo Code | 无新增 | 已检查 [官方 Releases](https://github.com/RooCodeInc/Roo-Code/releases)，窗口内无新版本。 |

## 已验证亮点

### 1. MolmoWeb 2 开放视觉网页 Agent 的训练配方

Ai2 在 [MolmoWeb 2 官方文章](https://huggingface.co/blog/allenai/molmoweb2) 中开放 4B、8B、27B 三档模型的权重、训练数据、数据生成管线、训练代码和评测 harness。文章称其异步强化学习设置让训练步骤约快 3 倍，并报告 27B 模型在 Online-Mind2Web 上从 SFT 后的 64.8% 提升到 RL 后的 75.3%。这些数值来自发布方评测；其价值在于可复现的长时程浏览训练与拒绝训练材料，而非跨系统的绝对排名。

<figure class="source-image">
  <a href="https://huggingface.co/blog/allenai/molmoweb2"><img src="https://cdn-uploads.huggingface.co/production/uploads/638e39b249de7ae552d977b5/Tb7Gm0zs0ibw3PsL9fTyU.png" alt="MolmoWeb 2 开放视觉网页 Agent 的项目示意图" loading="lazy" /></a>
  <figcaption><a href="https://huggingface.co/blog/allenai/molmoweb2">图片来源：Ai2 / Hugging Face 官方文章</a></figcaption>
</figure>

### 2. OpenCode v2.4.4 强化插件、权限和远程执行面

[OpenCode v2.4.4 发布说明](https://github.com/anomalyco/opencode/releases/tag/v2.4.4) 显示，插件可直接回答模型 HTTP 请求，桌面/TUI 可按 ID 跳转会话并使用深链；核心还加入 managed permission actions、remote worker 更新、MCP 韧性实验能力与更严格的 workspace sandbox 约束。对 Coding Agent harness 而言，这批变化同时触及模型路由、权限、MCP、会话和远程 worker 生命周期。

### 3. Molmo 3 开放 3D grounding 模型、数据与训练代码

Ai2 的 [Molmo 3 官方发布](https://huggingface.co/blog/allenai/molmo3) 开放 4B、8B 模型、训练数据和代码，把深度/表面方向估计、多视角对应、点选、分割与 3D 框等能力放进同一视觉语言家族。发布方给出了与闭源及开源模型的多项对比，但这些结果应结合其技术报告和统一评测设置阅读。

### 4. VisionPsy2 面向端侧视觉 Agent 的亚 10 亿参数模型

Tether AI Research 在 [VisionPsy2 官方文章](https://huggingface.co/blog/qvac/visionpsy2-blog) 发布 850M 与 490M 两档开放权重模型，并提供 Transformers、vLLM、llama.cpp 与 QVAC SDK 路径。其端侧延迟、内存和 26 项基准数字均为发布方测量；值得关注的是 Apache 2.0 权重与 GGUF 使本地视觉 Agent 的感知层更易部署。

## GitHub Trending

已检查 overall、Python、TypeScript 当日列表。由于分类页动态渲染且本轮无法稳定核对项目的逐日星数，没有记录易波动的 stars/day，也不把‘今日 Trending’误写为‘今日发布’。

## HN 讨论

HN newest / Algolia 窗口内出现多条 Agent 展示与评测提交，但多数互动很低。较有技术指向的是 FantasticML 论文的提交讨论；其正式证据以 arXiv 原文为准，见下一节。未使用低互动 Show HN 的营销表述作为已验证事实。

## 论文与研究

- [FantasticML](https://arxiv.org/abs/2612.03329) 于 2026-12-02 提交，提出由领域专家深度参与的 48 项前沿机器学习研究任务与评分方法。论文称前沿模型在多数任务上能找到超过既有人类 SOTA 的方法，但专家审查认为多数改进更偏广度、较少诊断既有方法为何不足；这为‘研究 Agent’提供了比自动生成题目更严格的验证框架。
- [EVA-Multilingual](https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual) 将 213 个企业语音 Agent 场景扩展到 9 种语言，并给出语言感知评测工具。发布方报告所有六个受测系统在非英语上的平均准确率与体验指标均下降，提醒语音 Agent 不应仅依赖英语榜单。
- [Voice Code Bench](https://huggingface.co/blog/voice-code-bench) 已加入 Hugging Face Open ASR Leaderboard，包含 300 段真人职场录音和 1,482 个关键实体，用 Entity Match 补足 WER 无法体现命令、路径、账号等精确值错误的问题。

## 较旧文章重新浮现

本轮未发现同时满足‘原文早于 7 天、过去 24 小时在 HN 明显重新升温’的可靠候选。

## 日期未确认

- Pi 当前仓库窗口内可见多笔实现和测试提交，但没有对应的稳定 release/changelog 日期可用于版本级总结；仅记录为仓库活跃信号。

## 观察池

- HN 上出现若干新 Agent benchmark 和 Show HN 项目，现阶段互动与独立复核不足，暂不转述其性能或安全结论。
- GitHub Trending 是当日热度快照，不等同于项目在当日发布；本轮未稳定取得分类页的可复核增星数据。

## 来源链接

正文已直接链接全部原始来源；同页 URL 已去重。

## 采集状态

- 检查窗口：2026-12-02 10:48 至 2026-12-04 10:48（Asia/Shanghai；技术亮点按 48 小时规范）。
- 已检查：七个 Coding Agent / Harness 的官方仓库与 release/changelog；GitHub Trending overall/Python/TypeScript；HN newest/Algolia；arXiv；Hugging Face Papers/Blog；Simon Willison。
- 失败/限制：Trending 动态页无法稳定复核日增星数；Pi 原 URL 已重定向；无正式发布说明的普通提交未包装成版本新闻。
- 初始候选 18 条，最终保留 7 个唯一来源；最终来源非 0，未触发二次补搜（`secondPass=false`）。

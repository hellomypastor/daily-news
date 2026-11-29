---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-11-29T00:00:00+08:00"
updatedAt: "2026-11-29T19:08:00+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "Code-driven AI illustrations are more useful than images from dedicated image models"
featuredUrl: "https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/"
featuredSummary: "讨论以代码生成可检查、可编辑和可版本控制的视觉产物这一 Coding Agent 输出方向。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-11-29 01:45 +08:00"
featuredTags: ["Technical Blog","Code Generation","Design"]
featuredImage: "https://static.simonwillison.net/static/2026/kakapo-design-card.webp"
featuredImageAlt: "由代码驱动的卡卡波鹦鹉信息图设计示例"
featuredImageCaption: "图片来源：Simon Willison 原文配图"
tags:
  - "观察池"
  - "日期未确认"
  - "Agent"
  - "AI"
  - "Code Generation"
  - "Coding Agent"
  - "Commit"
  - "Design"
  - "Extensions"
  - "GitHub Trending"
  - "Harness"
  - "HN"
  - "Inference"
  - "LLM"
  - "MCP"
  - "Memory"
  - "Open Source"
  - "Permissions"
  - "Pre-release"
  - "Session"
  - "Subagent"
  - "Technical Blog"
---

## 今日概览

采集窗口为 **2026-11-27 18:55 至 2026-11-29 18:55（Asia/Shanghai）**；开源/技术精选按规范优先核对最近 48 小时，HN 讨论窗口为最近 24 小时。本轮最明确的主轴是 Coding Agent/Harness：Pi 增强可恢复会话与配置保持，DSH 则把连接器、MCP、子智能体、工作树、权限与可观测性一起推进。

## Coding Agent / Harness 雷达

| 项目 | 状态 | 本轮结论 |
|---|---|---|
| Cline | 已检查，无新增 | 官方仓库、release 与 changelog 均已检查；最近 release 不在 48 小时窗口内，未把 11 月 28 日尚未合并的 PR 当作产品更新。 |
| Pi Coding Agent / pi-mono | **有更新** | [v1.7.0](https://github.com/earendil-works/pi/releases/tag/v1.7.0) 支持终端重启后恢复原会话，并把工具限制、技能和系统提示等启动参数带回恢复命令；同时移除新安装/升级路径中的安装遥测。随后主分支加入[无状态版本的 MCP 扩展钩子](https://github.com/earendil-works/pi/commit/57310f8ce8c74b65ce93af5e6825fcb4ad60c52a)。 |
| DeepSeek Harness / DSH | **有更新** | [v0.2.3-alpha.3](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.3) 新增连接器与自定义 MCP 管理、IM 下发任务、子智能体模型/附件支持、工作树暂存提交、远程 MCP 修复、实验性本地/SSH 执行环境接口等；这是预发布版，不能等同于稳定 GA。 |
| OpenCode | 已检查，无新增 | 官方仓库与 release 已检查；窗口内没有新 release。 |
| Aider | 已检查，无新增 | 官方仓库与 release 已检查；窗口内没有新 release。 |
| Continue | 已检查，无新增 | 官方仓库与 release 已检查；窗口内没有新 release。 |
| Roo Code | 已检查，无新增 | 官方仓库与 release 已检查；窗口内没有新 release。 |

## 已验证亮点

### 1. Pi 把“恢复会话”扩展到权限与配置语义

Pi [v1.7.0](https://github.com/earendil-works/pi/releases/tag/v1.7.0) 通过 OSC 7577 向兼容终端报告恢复命令，并在恢复时重放 `--tools`、`--no-extensions`、技能和系统提示等限制参数。它解决的不只是 UI 连续性，而是避免重启后的会话意外获得不同工具或更宽权限；release 还改善 GitHub Copilot 提示缓存与上下文估算。

### 2. DSH 预发布版同时推进 MCP、工作树与可观测性

DeepSeek Harness [v0.2.3-alpha.3](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.3) 把官方连接器、自定义 MCP 服务器、子智能体会话、Git 工作树审阅/提交、轨迹中的系统指令变化与工具增删集中到同一版本；还修复远程 MCP 流式会话过期后工具持续不可用的问题。对 Harness 设计而言，重点是工具生命周期、权限边界与执行轨迹开始形成一套连贯控制面。

### 3. Pi 主分支继续为 MCP 扩展铺接口

11 月 29 日的[官方提交](https://github.com/earendil-works/pi/commit/57310f8ce8c74b65ce93af5e6825fcb4ad60c52a) 为无状态版本加入 MCP 扩展钩子。它尚未构成单独 release，因此这里只记录为主分支工程信号，不宣称已向所有用户发布。

### 4. 代码驱动的视觉产物成为 Agent 可编辑输出

Simon Willison 在 11 月 28 日的[技术观察](https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/)中比较了 SVG/HTML/Three.js 等代码生成视觉物与专用图像模型输出：前者可继续检查、局部修改与版本控制。它不是基准测试，但为 Coding Agent 的输出形态提供了一个可复用的工程方向。

<figure class="source-image">
  <a href="https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/"><img src="https://static.simonwillison.net/static/2026/kakapo-design-card.webp" alt="由代码驱动的卡卡波鹦鹉信息图设计示例" loading="lazy" /></a>
  <figcaption><a href="https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/">图片来源：Simon Willison 原文配图</a></figcaption>
</figure>

## GitHub Trending

- [llm.asm](https://github.com/alesha-pro/llm.asm) 出现在当日 Trending 扫描中：项目以纯 x86-64 汇编实现 Qwen3-0.6B 推理、可启动系统和迷你 GPT 训练器。仓库创建于 11 月 25 日，因此这里把 Trending 视为当日热度信号，而不是当日发布证明。

## Hacker News 讨论

- [Dnote](https://github.com/dnote/dnote) 以“人和 Coding Agent 的共享记忆”在 HN newest 出现。仓库本身历史较长，本轮只确认当天讨论与项目当前定位，不把它描述为当天新发布。

## 论文与研究

本轮检查 arXiv 与 Hugging Face Papers 后，没有找到同时满足 48 小时日期窗口、主题相关性和可核验原始发布时间的新增论文；未用较旧论文填充。

## 旧文再热

最近 24 小时 HN 扫描未发现满足“原文超过 7 天且形成有效讨论数据”的高质量 Coding Agent 旧文再热条目。

## 日期未确认

- [Dnote](https://github.com/dnote/dnote) 的仓库历史较长，能确认本轮 HN 发现时间，但未确认与本轮讨论对应的项目原始发布日期；因此不把它列为当天发布。

## 观察池

- `llm.asm` 的技术范围鲜明，但本轮未独立复现实验结果，故只记录项目自述与 Trending 信号。
- Dnote 的“共享记忆”定位与 Agent session/memory 相关，但本轮没有发现当天 release，暂不进入“已验证亮点”。

## 来源链接

1. [Pi v1.7.0 release](https://github.com/earendil-works/pi/releases/tag/v1.7.0)
2. [Pi MCP 扩展钩子提交](https://github.com/earendil-works/pi/commit/57310f8ce8c74b65ce93af5e6825fcb4ad60c52a)
3. [DeepSeek Harness v0.2.3-alpha.3](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.3)
4. [Simon Willison：Code-driven AI illustrations](https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/)
5. [llm.asm](https://github.com/alesha-pro/llm.asm)
6. [Dnote](https://github.com/dnote/dnote)

## 采集状态

- **已检查来源**：Cline、Pi/pi-mono、DeepSeek Harness/DSH、OpenCode、Aider、Continue、Roo Code 的官方仓库/release/changelog；GitHub Trending overall/Python/TypeScript；HN newest 与 Algolia；arXiv；Hugging Face Papers/Blog；Simon Willison。
- **失败来源**：独立博客 `Building my AI harness in 2026` 返回 HTTP 403，未据其页面写入事实；X/Twitter 未登录公开检索不稳定。
- **初始候选数**：14。
- **保留来源数**：6。
- **二次补搜**：否；最终来源不为 0。

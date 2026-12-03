---
title: "Claude 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-03T00:00:00+08:00"
updatedAt: "2026-12-03T10:46:16+08:00"
description: "Claude 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "Claude Code v2.1.335"
featuredUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.335"
featuredSummary: "Claude Code 新增远程 MCP connector、cloud session 仓库 Skills/Mods、Linux Desktop、harness 审计及多项企业与可靠性改进。 Claude 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-03 08:17 +08:00"
featuredTags: ["Claude Code","Agent","MCP","Managed Agents"]
featuredImage: "https://opengraph.githubassets.com/2026-12-03/anthropics/claude-code/releases/tag/v2.1.335"
featuredImageAlt: "Anthropic Claude Code v2.1.335 官方 GitHub Release 的 OpenGraph 预览图"
featuredImageCaption: "图片来源：Anthropic Claude Code 官方 GitHub Release"
tags:
  - "观察池"
  - "较旧背景"
  - "社区信号"
  - "Agent"
  - "Anthropic"
  - "Claude"
  - "Claude Code"
  - "Enterprise"
  - "Managed Agents"
  - "MCP"
  - "Prompt Cache"
---

## 今日概览

采集窗口：**2026-12-02 10:46 至 2026-12-03 10:46（Asia/Shanghai）**。本轮确认 1 条窗口内官方更新：Claude Code v2.1.335，重点落在远程 MCP、仓库级 Skills/Mods、Linux Desktop 入口、Agent harness 审计和企业控制。未发现可核实的窗口内新模型发布；两条较早但仍在社区传播的工程与供应商风险信号保留在观察池，不把单方数据或指控写成 Anthropic 已确认事实。

## Tier 1

| 产品线 | 状态 | 本轮结论 |
|---|---|---|
| Claude Code CLI | **有更新** | [v2.1.335](https://github.com/anthropics/claude-code/releases/tag/v2.1.335) 于 2026-12-03 08:17（上海时间）发布，增加远程 MCP 注册、Linux `/desktop`、harness 审计、Interrupt hook，并修复多项 cloud/self-hosted/VS Code 问题。 |
| VS Code | **有更新** | 同一 release 增加 active editor group 打开会话等能力，并集中修复 Cloud tab、插件、后台任务、语音及多语言输入问题。 |
| JetBrains | 无新增 | 官方入口未见本窗口内可核实发布。 |
| Managed Agents | **有更新** | cloud sessions 可加载仓库 `.claude/skills` 中的 plugins/mods；self-hosted sessions 的调度、归档状态和 runner 行为有多项修复。 |
| Skills / marketplaces | **有更新** | cloud sessions 获得仓库 Skills/Mods 支持；企业可通过 `requiredByOrganization` 与本地 MCP 控制强化治理。 |
| Claude Developer Platform | **有更新** | 新增 `/claude-api harness-audit`，用于识别为旧模型设计的 loop、sub-agent、context 与 session-start 代码并提出 diff。 |
| Agent SDK | **有更新** | `/claude-api` 同步 SDK error/stream error 指引与重试、限流头说明；未见独立 SDK release。 |
| Cowork | 无新增 | 未发现本窗口内独立公告。 |
| Design | 无新增 | 未发现本窗口内独立公告；release 仅含 design-sync 修复。 |
| Tag / @Claude sessions | 无新增 | 未发现本窗口内独立公告。 |
| 当前 Sonnet / Opus / Haiku 编码模型 | 无新增 | 官方模型入口未见本窗口内新模型发布；不以搜索结果中的型号名称推断发布。 |

<figure class="source-image">
  <a href="https://github.com/anthropics/claude-code/releases/tag/v2.1.335"><img src="https://opengraph.githubassets.com/2026-12-03/anthropics/claude-code/releases/tag/v2.1.335" alt="Anthropic Claude Code v2.1.335 官方 GitHub Release 的 OpenGraph 预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/anthropics/claude-code/releases/tag/v2.1.335">图片来源：Anthropic Claude Code 官方 GitHub Release</a></figcaption>
</figure>

## Tier 2

| 产品线 | 状态 | 说明 |
|---|---|---|
| Chrome / browser agent | 修复 | v2.1.335 修复 Windows 非 ASCII 安装路径下 Claude in Chrome 无法连接。 |
| Desktop / Preview | **更新** | Linux 新增 `/desktop` 与 `claude --desktop`；Windows Arm 已在上一窗口发布，本轮不重复计为新增。 |
| Marketplace / Connectors / Plugins | **更新** | 可从终端用 `claude mcp add --web` 把远程 MCP 加为 claude.ai connector（付费计划）；同时强化企业必装插件和本地 MCP 策略。 |
| 创意 / 视频模型 | 无新增 | 未发现窗口内官方发布。 |
| Voice Mode | 修复 | VS Code 修复停止听写或发送前丢失最后几个词的问题。 |
| Microsoft 365 | 无新增 | 未发现窗口内官方发布。 |

## Tier 3

安全、科学、金融服务、生命科学、医疗、法律、政府、非营利、教育和客户支持页面均已检查。本窗口没有足够证据支持新增行业发布。Release 新增 `/access` 以查看 Cyber Verification Program 等验证项目，并更新 macOS computer use 安全规则；这属于产品安全控制变化，不等同于新的行业方案发布。

## 官方更新（按时间倒序）

### Claude Code v2.1.335：连接器、云端 Skills 与 harness 审计进入同一版本

[官方 release](https://github.com/anthropics/claude-code/releases/tag/v2.1.335) 的新增项横跨本地、云端和企业面：终端可注册远程 MCP connector；cloud sessions 可读仓库 `.claude/skills`；Linux 获得 Desktop 入口；`/claude-api harness-audit` 面向旧 harness 的 loop、sub-agent、context 和 session-start 设计做迁移审计。对团队而言，`requiredByOrganization`、本地 MCP 策略与 gateway 登录改进说明 Claude Code 正继续从个人 CLI 向受管 Agent 工作面扩展。

版本同时包含大量可靠性修复，涉及 self-hosted runner、并发 worktree Agent、cloud/Remote Control 恢复、MCP OAuth、VS Code Cloud tab 与后台任务。由于这些项目来自同一 release，本页只计作一个官方事件，避免把 changelog 拆成虚假新闻数量。

## Love

本轮没有可由公开原帖、时间和互动量同时核实的新增正向社区样本。官方公告不计作 Love。

## Hate

本轮没有可由公开原帖、时间和互动量同时核实的新增负向社区样本。两条仍在传播的工程/供应商风险讨论已放入观察池，并明确其证据边界。

## 情绪判断

**中性，低置信度。** 官方 release 的功能密度很高，但本轮缺少可稳定核对的 Reddit/X 原帖样本；不能把 release 本身当作用户好评，也不能用少数二手讨论外推整体口碑。

## 对比与生产力信号

v2.1.335 的 `/claude-api harness-audit` 明确把 Agent loop、sub-agent、context management 与 session-start code 视为需要随模型演进维护的工程层，这与 Codex、Cline、Pi Coding Agent、DeepSeek Harness/DSH 等工具正在竞争的 harness 能力面直接重合。它说明比较不应只看模型分数，还要看迁移审计、权限、云端 session、Skills/MCP 和企业治理；Cline、Pi 与 DSH 的完整版本扫描详见开源专题页。

## 日期未确认

- Anthropic News 列表在 12 月 2 日显示一个缺少可识别标题和落地页的顶端条目。由于无法确认内容，本页不创建来源条目，也不推断产品或事件。

## 观察池

- **较旧背景 / 第三方测量：** Requesty 在 12 月 1 日发布的[缓存成本分析](https://www.requesty.ai/blog/claude-5-minute-prompt-cache)称，其 30 天编码流量样本中，Claude 在超过 5 分钟停顿后的缓存重建占 Claude 账单 23.1%，并给出 live endpoint 与 replay 方法。文章早于主窗口，数据由服务商自行统计，故只作为可复核方法论线索，不代表 Anthropic 官方结论。
- **较旧背景 / 单方陈述：** Konvo AI 团队在 12 月 1 日的[原始博客](https://weli.dev/blog/anthropic-suspended-us-in-the-most-critical-time-of-the-year/)称，固定回归测试流量被其推理服务商标记后，组织的 Claude Opus 5.5 访问被暂停；作者披露了自动 fallback，但 Anthropic 尚无公开回应。该文在 HN 持续引发供应商风险讨论，但事件经过仍是单方叙述，不能据此认定 Anthropic 的判断或流程事实。

## 来源链接

1. [Anthropic Claude Code v2.1.335 release](https://github.com/anthropics/claude-code/releases/tag/v2.1.335)
2. [Requesty：Claude 5-minute prompt cache 分析](https://www.requesty.ai/blog/claude-5-minute-prompt-cache)
3. [Konvo AI 团队：Anthropic suspended us in the busiest week of the year](https://weli.dev/blog/anthropic-suspended-us-in-the-most-critical-time-of-the-year/)

## 采集状态

- 已检查：Anthropic News、Developer Platform 文档与 release notes、Claude Help Center、Claude Code GitHub releases/changelog、CLI/VS Code/JetBrains、Managed Agents、Agent SDK、Skills/marketplaces、Cowork、Design、Tag sessions、Chrome/Desktop、connectors/plugins、Voice、Microsoft 365、当前模型页、行业方案页，以及 Reddit、HN、X、YouTube 公开入口。
- 失败来源：X 未登录页不能稳定核对原帖与互动量；Reddit 公开索引未返回可稳定复核的本窗口样本；JetBrains Marketplace 未找到窗口内发布；Anthropic News 的 12 月 2 日无标题列表项无法确认内容。
- 初始候选：8；最终保留来源：3（窗口内官方 1，较旧观察 2）。
- 二次补搜：否（最终来源不为 0）。

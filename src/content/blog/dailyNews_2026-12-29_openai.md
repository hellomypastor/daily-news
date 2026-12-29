---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-29T00:00:00+08:00"
updatedAt: "2026-12-29T11:06:32+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "openai/codex release rust-v0.181.0-alpha.34"
featuredUrl: "https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.34"
featuredSummary: "Codex CLI 过去 24h 新增 alpha.33 与 alpha.34 两个预发布版（稳定版仍停于 0.180.0）。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-29 01:39 +08:00"
featuredTags: ["codex","cli","release","prerelease"]
featuredImage: "https://opengraph.githubassets.com/448838c4a45e833a937ce476ba77620fc493683fc6d83de5052ddbfec6a308a7/openai/codex/releases/tag/rust-v0.181.0-alpha.34"
featuredImageAlt: "openai/codex rust-v0.181.0-alpha.34 GitHub Release 社交预览图"
featuredImageCaption: "图片来源：GitHub（openai/codex 预发布版 rust-v0.181.0-alpha.34，2026-12-29）"
tags:
  - "额度重置"
  - "观察池"
  - "较旧背景"
  - "日期未确认"
  - "Agent"
  - "agents-api"
  - "agents-sdk"
  - "analysis"
  - "announcement"
  - "app-server"
  - "apple"
  - "audio"
  - "aws"
  - "bedrock"
  - "bug-report"
  - "ChatGPT"
  - "chatgpt-plus"
  - "chatgpt-work"
  - "claude"
  - "claude-code"
  - "cli"
  - "cloud-browser"
  - "codex"
  - "Codex"
  - "codex-cloud"
  - "compaction"
  - "comparison"
  - "cookbook"
  - "cost-control"
  - "cursor"
  - "demo"
  - "desktop"
  - "docs"
  - "dots"
  - "engineering-case"
  - "enterprise"
  - "evals"
  - "examples"
  - "extension"
  - "fix"
  - "governance"
  - "gpt-6"
  - "handoff"
  - "holiday-reset"
  - "ios"
  - "lawsuit"
  - "mcp"
  - "media"
  - "official"
  - "official-reply"
  - "OpenAI"
  - "openai-go"
  - "playbook"
  - "plugins"
  - "prerelease"
  - "preview"
  - "pro-100"
  - "python"
  - "quota"
  - "rate-limits"
  - "realtime"
  - "reasoning"
  - "reddit"
  - "release"
  - "responses-api"
  - "safety"
  - "sdk"
  - "security"
  - "sentiment"
  - "session"
  - "skills"
  - "telemetry"
  - "tracking"
  - "tui"
  - "twilio"
  - "typescript"
  - "voice"
  - "vscode"
  - "X"
---

## 今日概览

采集窗口：`2026-12-28 11:00` – `2026-12-29 11:00 +08:00`（UTC `2026-12-28T03:00:00Z` – `2026-12-29T03:00:00Z`）。过去 24 小时 OpenAI 生态迎多项重要平台与 SDK 更新，同时社区额度争议持续发酵：

1. **Codex Cloud 上线 iPhone / iPad 应用浏览器内实时预览**（Plus / Pro / Business，无需 Xcode 即可交互迭代 SwiftUI 子集原型，原生签名安装仍需 Mac + Xcode）。
2. **AWS 发布 Amazon Bedrock Managed Agents for OpenAI (BMA) 预览架构详文**（延续 9-29 DevDay / 12-01 re:Invent 预览），将 Codex harness 与客户算力解耦，使用 IAM + SigV4 与出站 `codex exec-server`。
3. **Python 与 TypeScript Agents SDK 同日合入原生 Skills（`SKILL.md`）与 Plugins**（`#7007` 141 文件 / `#3148`），并修复 MCP Streamable HTTP 断线恢复（`#7062`）、二次自动压缩失效（`#3177`）、未配对代理字符（`#7061`）与 Twilio 并发打断（`#3175`）。
4. **VS Code 扩展 `openai.chatgpt` 升至 `26.51218.102019`**，`openai/codex` 再发 `alpha.33` / `alpha.34`；而 `OpenAI_Support` 首次正面确认自动重置“99%→100%”会顺延 7 天刷新日，触发集中负面反馈。

## Tier 1 监测矩阵

| 监测项 | 状态 | 过去 24 小时核验进展 / 基线 |
| --- | --- | --- |
| Codex CLI | 有新增（2 个 alpha + 2 main 提交） | 发布 `alpha.33` 与 [`rust-v0.181.0-alpha.34`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.34)（稳定版仍为 `0.180.0`）。合入 [`#71323`](https://github.com/openai/codex/pull/71323)（迟到 `/rename` 保光标）与 [`cfbdbdcc4`](https://github.com/openai/codex/commit/cfbdbdcc4a6308425c91e70d30fca332f1bdd530)（非拉丁键盘 `Command+C` 复制）。新报 [`#71480`](https://github.com/openai/codex/issues/71480) 与 [`#71479`](https://github.com/openai/codex/issues/71479)。 |
| VS Code / JetBrains 集成 | VS Code 官方更新；JetBrains 无新增 | VS Code 扩展 [`openai.chatgpt`](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt) 更新至 `26.51218.102019`（`18,246,373` 安装）；JetBrains 官方插件无 12-28/29 更新。 |
| Codex cloud / remote tasks & PR agents | **重大官方新增** | 论坛 [`#1450446`](https://community.openai.com/t/build-and-preview-iphone-apps-from-your-iphone/1450446) 与 [Help Center `20001545`](https://help.openai.com/en/articles/20001545-using-codex-cloud) 宣布支持浏览器内实时预览 iPhone/iPad 应用。`codex-action` 无新发版。 |
| ChatGPT agentic mode（Work/Dots/Skydive） | 无新功能发布；**出现故障报告** | `status.openai.com` 全线 Operational；社区 [`#1450107`](https://community.openai.com/t/cloud-browser-fails-in-chatgpt-work-and-codex-and-dot-times-out-since-dec-27/1450107) 报自 12-27 起 Cloud Browser 失效致 Dot 超时。 |
| 官方 Agent 构建产品（Agents API / BMA） | **官方架构详文上线** | [AWS ML Blog](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/) 与 [OpenAI API Docs](https://developers.openai.com/api/docs/guides/agents-api/bedrock-managed-agents) 详解 BMA 预览架构与配套 [GitHub 实验仓](https://github.com/openai-on-aws/bedrock-managed-agents)。Cookbook 合并 [`#3941`](https://github.com/openai/openai-cookbook/pull/3941)、[`#3938`](https://github.com/openai/openai-cookbook/pull/3938)、[`#3925`](https://github.com/openai/openai-cookbook/pull/3925)。 |
| Responses API | Changelog 无新增；Cookbook 整合 | API changelog 停于 `12-21`；[`openai-cookbook#3934`](https://github.com/openai/openai-cookbook/pull/3934) 整合单次运行预算控制器；[`openai-go#1472`](https://github.com/openai/openai-go/pull/1472) 更新分页文档。 |
| Agents SDK Python / TypeScript | **重大主干新增**（未发新版） | 双端同日合入原生 **Skills & Plugins**：Python [`#7007`](https://github.com/openai/openai-agents-python/pull/7007) 与 JS [`#3148`](https://github.com/openai/openai-agents-js/pull/3148)；并合入 Python [`#7062`](https://github.com/openai/openai-agents-python/pull/7062)、[`#7061`](https://github.com/openai/openai-agents-python/pull/7061)、[`#7018`](https://github.com/openai/openai-agents-python/pull/7018)、[`#7015`](https://github.com/openai/openai-agents-python/pull/7015) 及 JS [`#3177`](https://github.com/openai/openai-agents-js/pull/3177)、[`#3176`](https://github.com/openai/openai-agents-js/pull/3176)。 |
| Assistants API 弃用/迁移状态 | 无新变化（已关停） | 已于 `2026-08-26` 关停并迁往 Responses API。注意即将关停的模型基线：`tts-1`/`gpt-4o-mini-tts`（`2027-01-06`）、`gpt-4o`/`gpt-4.1` 系列（`2027-01-14`）。 |
| Realtime API / GPT-Live | Demo 与 SDK 批量修复 | API 停于 `12-18 gpt-live-1.2`；JS [`#3175`](https://github.com/openai/openai-agents-js/pull/3175) 修 Twilio 并发打断；[`openai-realtime-agents`](https://github.com/openai/openai-realtime-agents/pull/184) 连合 13 个 PR（`#182`–`#194`）。 |
| 官方 GPT / 推理 / Codex 模型家族 | 无新模型发布 | 现行含 `gpt-6.3-astra`、`gpt-6.2-cyber`、`gpt-6-luna`；社区发酵 GPT-5.6 Sol 退场抗议与 [`#71482`](https://github.com/openai/codex/issues/71482) GPT-6 误拒反馈。 |

<figure class="source-image">
  <a href="https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.34"><img src="https://opengraph.githubassets.com/448838c4a45e833a937ce476ba77620fc493683fc6d83de5052ddbfec6a308a7/openai/codex/releases/tag/rust-v0.181.0-alpha.34" alt="openai/codex rust-v0.181.0-alpha.34 GitHub Release 社交预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.34">图片来源：GitHub（openai/codex 预发布版 rust-v0.181.0-alpha.34，2026-12-29）</a></figcaption>
</figure>

## Tier 2 监测矩阵

| 监测项 | 状态 | 备注 |
| --- | --- | --- |
| 浏览器 / Operator | 无官方新增；**Cloud Browser 故障报告** | `ChatGPT Atlas` 已停用；社区 [`#1450107`](https://community.openai.com/t/cloud-browser-fails-in-chatgpt-work-and-codex-and-dot-times-out-since-dec-27/1450107) 报 Work/Codex/Dot 内置 Cloud Browser 故障。 |
| Desktop apps | 版本随 VS Code 同步；遥测异常排查 | Windows 端出现 `26.1218.102019`；社区 [`#1450400`](https://community.openai.com/t/one-codex-turn-two-prediction-events-39-hours-apart-what-s-going-on/1450400) 基于 832 条日志实证重启后旧回合重发 prediction 事件。 |
| GPTs / GPT Store、Canvas、Sora/视频、GPT Image/DALL·E | 无新增 | GPTs 迁往 Plugins；Canvas/Sora/DALL·E 2&3 已退场；`gpt-image-2.6-sunburst` 无变更。 |
| Voice | 社区负面反对替换旧声线 | 论坛反对替换原 Arbor / Legacy Read Aloud；SDK/Demo 见 `#3175` 与 `openai-realtime-agents#184`。 |
| Connectors / MCP | **SDK 大幅增强** | [`#7062`](https://github.com/openai/openai-agents-python/pull/7062) 保持 Streamable HTTP 会话存活；Plugins 打包 MCP 声明；AWS BMA 支持 STDIO 与 AgentCore Gateway 远程 MCP。 |

## Tier 3（企业、科研、安全与行业）

- **企业 / 云**：[AWS BMA 预览架构博客](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/)（延续 9-29 DevDay / 12-01 re:Invent 预览）详述三重 IAM 隔离、KMS 加密、CloudTrail 审计与预览期无额外服务费。
- **科研**：`openai/math` 与 MIT BSD 验证页（停于 `12-27 17:27 UTC`）本窗口无新变化。
- **安全与治理**：`openai/codex-security` 活跃推进 20 个 open PR；[TechCrunch](https://techcrunch.com/2026/12/28/openai-thinks-perplexity-could-help-put-a-speed-limit-on-ai-researchers-see-some-blind-spots/) 重刊（原稿 `12-21`）分析 Perplexity 限速方案的盲区；四州总检察长诉讼宣誓书见观察池（[AI Weekly](https://aiweekly.co/alerts/openai-anthropic-researchers-allege-safety-cuts-in-court-filings)）。

## 官方更新（按时间倒序）

1. **`2026-12-29 10:52 +08:00`｜[`openai-cookbook#3941`](https://github.com/openai/openai-cookbook/pull/3941)** — 从项目 README 发布 4 篇 Codex 指南并保留 URL。
2. **`2026-12-29 10:27 +08:00`｜[`openai-agents-js#3177`](https://github.com/openai/openai-agents-js/pull/3177)** — 修复 `0.19.0` 起二次自动压缩失效回归（`#3167`）并记录跨模块失败用量。
3. **`2026-12-29 10:27 +08:00`｜[`openai-agents-js#3176`](https://github.com/openai/openai-agents-js/pull/3176)** — 修复 handoff 后未响应即中断时 `RunState.fromString()` 报错。
4. **`2026-12-29 10:27 +08:00`｜[`openai-agents-js#3175`](https://github.com/openai/openai-agents-js/pull/3175)** — 保护 Twilio 并发纯文本响应期间中断语音的响应 ID。
5. **`2026-12-29 10:26 +08:00`｜[`openai-agents-js#3148`](https://github.com/openai/openai-agents-js/pull/3148)** — 移植原生 Skills 与 Plugins 至 TypeScript SDK。
6. **`2026-12-29 08:15 +08:00`｜[`openai-agents-python#7062`](https://github.com/openai/openai-agents-python/pull/7062)** — `mcp 2.x` 下启用 `keep_open_on_network_error` 并脱敏含凭据异常堆栈（详见 Agent 工程实践专题）。
7. **`2026-12-29 08:15 +08:00`｜[`openai-agents-python#7061`](https://github.com/openai/openai-agents-python/pull/7061)** — 转义工具输出中未配对代理字符防会话崩溃。
8. **`2026-12-29 08:06 +08:00`｜[`openai-agents-python#7018`](https://github.com/openai/openai-agents-python/pull/7018)** — 推理期限过期恢复时校验新鲜续期。
9. **`2026-12-29 07:33 +08:00`｜[`openai-agents-python#7007`](https://github.com/openai/openai-agents-python/pull/7007)** — 141 文件大更新，引入原生 Skills 与 Plugins。
10. **`2026-12-29 04:54 +08:00`｜[`openai-cookbook#3938`](https://github.com/openai/openai-cookbook/pull/3938)** — Claude Managed Agents 迁移指南改用 Mermaid 时序图。
11. **`2026-12-29 04:16 +08:00`｜[论坛公告 `#1450446`](https://community.openai.com/t/build-and-preview-iphone-apps-from-your-iphone/1450446) & [Help Center `20001545`](https://help.openai.com/en/articles/20001545-using-codex-cloud)** — 宣布 Codex Cloud iPhone/iPad 应用实时预览（[9to5Mac](https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/)、[MACCUS](https://maccus.fr/en/codex-cloud-iphone-app-previews/)）。
12. **`2026-12-29 03:09 +08:00`｜[`openai-go#1472`](https://github.com/openai/openai-go/pull/1472)** — 更新模型列表分页文档。
13. **`2026-12-29 01:51 +08:00`｜[`openai-cookbook#3934`](https://github.com/openai/openai-cookbook/pull/3934)** — 整合单次运行预算控制器。
14. **`2026-12-29 01:39 +08:00`｜[`codex rust-v0.181.0-alpha.34`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.34)**（前序 `alpha.33` 为 `12-28 14:53 +08:00`）。
15. **`2026-12-29 01:22 +08:00`｜[`OpenAI_Support #1450061`](https://community.openai.com/t/resetting-99-to-100-and-restarting-the-seven-day-clock-seriously/1450061)** — 确认自动重置将额度补至 100% 且可能顺延原定周刷新日。
16. **`2026-12-29 00:19 +08:00`｜[`codex cfbdbdcc4`](https://github.com/openai/codex/commit/cfbdbdcc4a6308425c91e70d30fca332f1bdd530)** — 非拉丁键盘布局 `Command+C` TUI 选区复制。
17. **`2026-12-28`｜[VS Code 扩展 `26.51218.102019`](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt)**。
18. **`2026-12-28`｜[AWS BMA 预览架构详文](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/)**（配套 [OpenAI Docs](https://developers.openai.com/api/docs/guides/agents-api/bedrock-managed-agents) 与 [示例仓](https://github.com/openai-on-aws/bedrock-managed-agents)）。
19. **`2026-12-28 16:53 +08:00`｜[`openai-realtime-agents#184`](https://github.com/openai/openai-realtime-agents/pull/184)**（同批 `#182`–`#194` 共 13 PR）。
20. **`2026-12-28 16:47 +08:00`｜[`openai-cookbook#3925`](https://github.com/openai/openai-cookbook/pull/3925)** — 恢复 trace 驱动 Agent 改进闭环。
21. **`2026-12-28 14:58 +08:00`｜[`openai-agents-python#7015`](https://github.com/openai/openai-agents-python/pull/7015)** — 暂存推理续期兼容性校验。
22. **`2026-12-28 13:45 +08:00`｜[`codex#71323`](https://github.com/openai/codex/pull/71323)** — 迟到 `/rename` 保光标。

## 社区口碑：Love / Hate

### Love
- **Codex Cloud iPhone 实时预览**：论坛 [`#1450446`](https://community.openai.com/t/build-and-preview-iphone-apps-from-your-iphone/1450446) 下有开发者肯定免远程 Mac + Xcode 验证显著提速；[Lenny's Newsletter](https://www.lennysnewsletter.com/p/inside-looms-ai-playbook-codex-cursor) 分享 Loom 两人团队 6 周用 Codex 与 Grok Build 重写 Mac 应用实践。

### Hate
- **强制重置“99%→100%”顺延刷新日**：[`#1450061`](https://community.openai.com/t/resetting-99-to-100-and-restarting-the-seven-day-clock-seriously/1450061) 获客服确认；[`#1450455`](https://community.openai.com/t/does-openai-effectively-steal-usage-from-pro-plan-users-by-using-random-selective-resets/1450455) 晒出 ≥27h 周期偏差；[Reddit `r/codex 1yviw93`](https://www.reddit.com/r/codex/comments/1yviw93/after_recent_reset_the_usage_dropped/) 多人反馈重置后消耗加快。
- **共享池与对比劣势**：[`#1449944`](https://community.openai.com/t/chatgpt-plus-projects-are-becoming-unsustainable-under-the-new-unified-usage-limits/1449944) 称 Plus Projects 在统一池下迅速耗尽；[`codex#71479`](https://github.com/openai/codex/issues/71479) 对比同日产出约 Claude Code 一半却耗 85% 额度。
- **GPT-6 误拒、音频重发与稳定性**：[`codex#71482`](https://github.com/openai/codex/issues/71482)（误拒无害提示）、[`codex#71480`](https://github.com/openai/codex/issues/71480)（超 64 MiB 后每次 steer 重发 176.8 MB 音频）、[`#1450107`](https://community.openai.com/t/cloud-browser-fails-in-chatgpt-work-and-codex-and-dot-times-out-since-dec-27/1450107)（Cloud Browser 失效）。

### 总体情绪与置信度
- **判断**：**明显偏负**（功能端小幅好评难掩重置/共享池/退场/故障四重摩擦）。**置信度**：**高**（论坛、Reddit 与 GitHub Issues 交叉验证且获官方客服确认机制）。

## 竞品横向对比

- **移动端云端构建**（[MACCUS](https://maccus.fr/en/codex-cloud-iphone-app-previews/)）：Codex Cloud 为浏览器 SwiftUI 子集实时预览；Grok Build（12-18）提供带 Xcode 27.2 的虚拟 Mac；Devin mobile（12-22）偏重会话审批与 PR 合并；Antigravity mobile（12-21）偏重审批 diff 与命令。
- **Claude Code / Managed Agents**：`codex#71479` 反馈额度消耗偏高；`openai-cookbook#3938` 维护 Claude Managed Agents 迁移对比；AWS Bedrock 同时托管 BMA 与 Claude Managed Agents。Cline / Pi / DSH 本窗口无直接新评测。

## 日期未确认

- **[`X · @thsottiaux`](https://x.com/thsottiaux/status/2137685978311720999)**（按帖子 ID 估算 `2026-12-29 07:03:48 +08:00`，`oEmbed` 受阻，经 [NextReset](https://nextreset.org/) 与 Reddit 交叉核验）：调侃“spyware”并预告 12-28 16:00 PST 额度重置（属前置预告，非交付确认）。
- **VS Code 扩展 `26.51218.102019` 精确 UTC 时间**与 **Reddit `1yviw93` 精确发布时刻**均仅确认至 `2026-12-28`。

## 观察池

- **四州总检察长诉讼宣誓书**：[AI Weekly](https://aiweekly.co/alerts/openai-anthropic-researchers-allege-safety-cuts-in-court-filings) 转引 PYMNTS（原站受限，未直读法院卷宗 PDF）。
- **Perplexity 限速提案分析（旧文重刊）**：[TechCrunch](https://techcrunch.com/2026/12/28/openai-thinks-perplexity-could-help-put-a-speed-limit-on-ai-researchers-see-some-blind-spots/) 原稿 `12-21` 首发、`12-28` 重刊。
- **Apple 2.5.2 审核不确定性**：MACCUS 提醒浏览器预览能否长期合规仍待观察。

## 来源链接

- [openai-cookbook PR #3941](https://github.com/openai/openai-cookbook/pull/3941)
- [openai-agents-js PR #3177](https://github.com/openai/openai-agents-js/pull/3177)
- [openai-agents-js PR #3176](https://github.com/openai/openai-agents-js/pull/3176)
- [openai-agents-js PR #3175](https://github.com/openai/openai-agents-js/pull/3175)
- [openai-agents-js PR #3148](https://github.com/openai/openai-agents-js/pull/3148)
- [openai-agents-python PR #7062](https://github.com/openai/openai-agents-python/pull/7062)
- [openai-agents-python PR #7061](https://github.com/openai/openai-agents-python/pull/7061)
- [openai-agents-python PR #7018](https://github.com/openai/openai-agents-python/pull/7018)
- [openai-agents-python PR #7007](https://github.com/openai/openai-agents-python/pull/7007)
- [openai-cookbook PR #3938](https://github.com/openai/openai-cookbook/pull/3938)
- [OpenAI 论坛 #1450446](https://community.openai.com/t/build-and-preview-iphone-apps-from-your-iphone/1450446)
- [OpenAI Help Center 20001545](https://help.openai.com/en/articles/20001545-using-codex-cloud)
- [openai-go PR #1472](https://github.com/openai/openai-go/pull/1472)
- [9to5Mac](https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/)
- [MACCUS](https://maccus.fr/en/codex-cloud-iphone-app-previews/)
- [openai-cookbook PR #3934](https://github.com/openai/openai-cookbook/pull/3934)
- [codex rust-v0.181.0-alpha.34](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.34)
- [codex commit cfbdbdcc4](https://github.com/openai/codex/commit/cfbdbdcc4a6308425c91e70d30fca332f1bdd530)
- [VS Code Marketplace openai.chatgpt](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt)
- [AWS BMA Preview Blog](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/)
- [OpenAI Docs: Bedrock Managed Agents](https://developers.openai.com/api/docs/guides/agents-api/bedrock-managed-agents)
- [openai-on-aws/bedrock-managed-agents](https://github.com/openai-on-aws/bedrock-managed-agents)
- [openai-realtime-agents PR #184](https://github.com/openai/openai-realtime-agents/pull/184)
- [openai-cookbook PR #3925](https://github.com/openai/openai-cookbook/pull/3925)
- [openai-agents-python PR #7015](https://github.com/openai/openai-agents-python/pull/7015)
- [codex PR #71323](https://github.com/openai/codex/pull/71323)
- [OpenAI_Support #1450061](https://community.openai.com/t/resetting-99-to-100-and-restarting-the-seven-day-clock-seriously/1450061)
- [论坛 #1450455](https://community.openai.com/t/does-openai-effectively-steal-usage-from-pro-plan-users-by-using-random-selective-resets/1450455)
- [论坛 #1449944](https://community.openai.com/t/chatgpt-plus-projects-are-becoming-unsustainable-under-the-new-unified-usage-limits/1449944)
- [Reddit r/codex 1yviw93](https://www.reddit.com/r/codex/comments/1yviw93/after_recent_reset_the_usage_dropped/)
- [codex Issue #71479](https://github.com/openai/codex/issues/71479)
- [codex Issue #71482](https://github.com/openai/codex/issues/71482)
- [codex Issue #71480](https://github.com/openai/codex/issues/71480)
- [论坛 #1450107](https://community.openai.com/t/cloud-browser-fails-in-chatgpt-work-and-codex-and-dot-times-out-since-dec-27/1450107)
- [论坛 #1450400](https://community.openai.com/t/one-codex-turn-two-prediction-events-39-hours-apart-what-s-going-on/1450400)
- [Lenny's Newsletter: Loom AI Playbook](https://www.lennysnewsletter.com/p/inside-looms-ai-playbook-codex-cursor)
- [TechCrunch: Perplexity Pacing Plan](https://techcrunch.com/2026/12/28/openai-thinks-perplexity-could-help-put-a-speed-limit-on-ai-researchers-see-some-blind-spots/)
- [AI Weekly: Court filings](https://aiweekly.co/alerts/openai-anthropic-researchers-allege-safety-cuts-in-court-filings)
- [NextReset](https://nextreset.org/)
- [X · @thsottiaux/2137685978311720999](https://x.com/thsottiaux/status/2137685978311720999)

## 采集状态

- **已检查来源**：15 个 OpenAI 官方 GitHub 仓库 + `openai-on-aws/bedrock-managed-agents`、`openai.com/news`、`developers.openai.com`、`learn.chatgpt.com`、`help.openai.com`、`status.openai.com`、VS Code / JetBrains Marketplace、AWS ML Blog、MIT BSD 验证页、OpenAI 官方论坛、Reddit、9to5Mac、MACCUS、TechCrunch、AI Weekly、Lenny's Newsletter、NextReset 及 X 独立采集结果。
- **失败来源及原因**：`pymnts.com` 与 Reddit `1yviw93` 原页 browse 受限；`platform.openai.com` changelog 已迁移；`x.com`/`oEmbed` 无法直连；Shell 未校验 `opengraph.githubassets.com`。
- **候选与保留**：初筛 **218** 条候选，去重保留 **40** 条来源。
- **二次补搜**：已执行（`secondPass: true`），完成 BMA、Codex Cloud iOS 预览、VS Code 扩展及重刊/旧闻核验剔除。

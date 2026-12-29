---
title: "Claude 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-29T00:00:00+08:00"
updatedAt: "2026-12-29T11:06:32+08:00"
description: "Claude 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "anthropics/claude-code commit eef0ea50 (Check flag values in gh.sh #116004)"
featuredUrl: "https://github.com/anthropics/claude-code/commit/eef0ea50ba15195df025f50daacd2101719483bf"
featuredSummary: "向 scripts/gh.sh 添加参数值校验逻辑（+25/-0），补充 search issues 的 --comments 选项处理。 Claude 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-29 02:44 +08:00"
featuredTags: ["Claude Code","Official","Commit"]
featuredImage: "https://opengraph.githubassets.com/b0df614456134b98ac121b8f7ea067ac6887131368cdc80661e28404b57fd701/anthropics/claude-code/commit/eef0ea50ba15195df025f50daacd2101719483bf"
featuredImageAlt: "GitHub commit card for anthropics/claude-code eef0ea50 (Check flag values in gh.sh #116004)"
featuredImageCaption: "图片来源：GitHub（anthropics/claude-code 提交 eef0ea50，Check flag values in gh.sh #116004，2026-12-29）"
tags:
  - "观察池"
  - "官方FAQ"
  - "较旧背景"
  - "日期未确认"
  - "Agent"
  - "Analysis"
  - "Anthropic"
  - "AWS"
  - "China Media"
  - "Claude"
  - "Claude Agent SDK"
  - "Claude Code"
  - "Claude Code Action"
  - "Codex"
  - "Commit"
  - "Community"
  - "Comparison"
  - "CVE"
  - "Desktop"
  - "Education"
  - "Engineering"
  - "Fact Check"
  - "Hate"
  - "HN"
  - "IDE"
  - "Issue"
  - "JetBrains"
  - "Love"
  - "Managed Agents"
  - "Media"
  - "Memory"
  - "Mobile"
  - "Official"
  - "Official Advisory"
  - "OpenAI"
  - "PaperCut"
  - "Performance"
  - "Privacy"
  - "Reddit"
  - "Release"
  - "Reliability"
  - "Safety"
  - "Science"
  - "Security"
  - "Sentiment"
  - "Support"
  - "Tool"
  - "Umber Finch"
  - "Verification"
  - "VS Code"
  - "X"
---

## 今日概览

采集窗口：`2026-12-28 11:00` – `2026-12-29 11:00 +08:00`（UTC `2026-12-28T03:00:00Z` – `2026-12-29T03:00:00Z`）。过去 24 小时 Claude 生态由**隐私信任危机与防御性安全披露**主导：

1. **Anthropic 官方正式撤回 `Umber Finch` 反欺诈设备检测测试**：发布帮助中心说明，确认 12-15 至 12-27 在 `<10%` 个人桌面账号运行检测、承认代码“超出测试所需”、承诺删除所收集数据，并**首次披露 iOS / Android 应用也包含类似测试代码**（已关停待更新移除）；干净桌面版为 `20.3155.2`（stable）、`20.9373.0+`（latest）与 `19.39161.8+`（staggered）。
2. **PaperCut NG/MF 高危提权漏洞 `CVE-2026-160620`（CVSS 4.0 9.2）署名 Anthropic Threats 团队与 Claude 协助发现与复现**。
3. **生态与竞品动态**：JetBrains `ReSharper 2026.3.2.1` 新增 Claude/Codex/Junie 自带 API Key（BYOK）；AWS 发布 **Bedrock Managed Agents for OpenAI (BMA)** 官方架构详文（延续 9-29/12-01 预览），直接对标 Claude Managed Agents on Bedrock；开源侧 `pydantic/pydantic-ai#20705` 将 `ClaudeAgentModel` 单行结果缓冲区上限从 1 MiB 提至 256 MiB 以缓解双倍 base64 崩溃。
4. `anthropics/claude-code` 窗口内 3 条提交（含 `gh.sh` 参数校验）与 227 条新 Issue，`claude-code-action` 合入 PR `#2253`；无新模型、CLI、SDK 或 Cowork 版本发布。

## Tier 1 监测矩阵

| 监测项 | 状态 | 过去 24 小时核验进展 / 基线 |
| --- | --- | --- |
| Claude Code CLI | 无正式发版（3 条提交 + 227 新 Issue） | 最新正式版仍为 `v2.1.358`（`2026-12-24`）。主干合入 [`eef0ea50`](https://github.com/anthropics/claude-code/commit/eef0ea50ba15195df025f50daacd2101719483bf)（`gh.sh` 参数值校验 `#116004`）、[`12dbc9f8`](https://github.com/anthropics/claude-code/commit/12dbc9f800729ae3a7abff9066b2093f37cad645) 与 [`08bd28b3`](https://github.com/anthropics/claude-code/commit/08bd28b3ed83384be527538d2451e99cdc5db250)（`mods/easel` 更新）。终端 CLI 未含 Umber Finch 模块。 |
| VS Code / JetBrains 集成 | 第三方 IDE 集成新增（官方扩展无新版） | JetBrains 发布 [ReSharper 2026.3.2.1](https://blog.jetbrains.com/dotnet/2026/12/28/resharper-2026-3-2-1/) 支持 Claude/Codex/Junie BYOK。官方 VS Code 扩展 [`anthropic.claude-code`](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code) 仍为 `2.1.358`（`33,055,630` 安装量，较前日 `+54,594`）；JetBrains 官方插件 [`Claude Code [Beta]`](https://plugins.jetbrains.com/plugin/27310-claude-code-beta-) 仍为 `0.1.17-beta`（`2026-12-18`，`2.3` 分 / `492` 评价 / `6,623,281` 下载）。新报 [VS Code 动画抢占 ~40% GPU 时间](https://github.com/anthropics/claude-code/issues/121094)。 |
| Managed Agents (sessions/webhooks/environments/memory) | 无新增（竞品对标更新） | `platform.claude.com` 变更日志仍停于 `2026-12-22`。AWS 发布 [BMA 预览架构详文](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/)（托管 OpenAI Codex harness），直接对标 Claude Managed Agents on Bedrock。 |
| Skills 与市场 | 无新增官方规范发布（PR 活跃） | `anthropics/skills` 0 新提交（仅新开 PR `#2515`–`#2517`）；`claude.com/marketplace/plugins` 未检出 12-28/29 新上架插件；`claude-code#121222` 报 `/plugin` schema 错误。 |
| Claude Developer Platform | 无新增 | `platform.claude.com` 停于 `2026-12-22`；`status.claude.com` 12-28 全天无新事故（Operational）；Python/TS/Rust SDK 均 0 新提交。 |
| Agent SDK | 无新增官方发版（社区封装大修） | `claude-agent-sdk-python`（`v0.2.205`）与 `typescript`（`v0.3.358`）均 0 新提交；开源封装 [`pydantic/pydantic-ai#20705`](https://github.com/pydantic/pydantic-ai/pull/20705) 将 `ClaudeAgentModel` 单行缓冲上限从 1 MiB 提至 256 MiB。 |
| Cowork | 无新增功能发布 | 无功能更新，12-28 无新事故；随桌面端 `20.3155.2`/`19.39161.8` 更新移除 Umber Finch。 |
| Design | 无新增 | 独立版已于 `2026-12-14` 关闭，现整合于 Claude 主应用，24h 无新增。 |
| Tag / @Claude sessions | 无新增（CI Action 小更新） | Tag API 停于 `2026-12-22`；[`anthropics/claude-code-action`](https://github.com/anthropics/claude-code-action/commit/b4703608000d30d6a111cd21abd87d051ab75da9) 合并 PR `#2253`（Agent mode prompt 注入仓库上下文）。 |
| 当前官方 Sonnet / Opus / Haiku 编码模型 | 无新增发布 | 现行矩阵为 `Claude Opus 5.6` / `Sonnet 5.6` / `Haiku 5.5`；社区讨论聚焦 Opus 5.6 规则遵循争议与调试能力。 |

<figure class="source-image">
  <a href="https://github.com/anthropics/claude-code/commit/eef0ea50ba15195df025f50daacd2101719483bf"><img src="https://opengraph.githubassets.com/b0df614456134b98ac121b8f7ea067ac6887131368cdc80661e28404b57fd701/anthropics/claude-code/commit/eef0ea50ba15195df025f50daacd2101719483bf" alt="GitHub commit card for anthropics/claude-code eef0ea50 (Check flag values in gh.sh #116004)" loading="lazy" /></a>
  <figcaption><a href="https://github.com/anthropics/claude-code/commit/eef0ea50ba15195df025f50daacd2101719483bf">图片来源：GitHub（anthropics/claude-code 提交 eef0ea50，Check flag values in gh.sh #116004，2026-12-29）</a></figcaption>
</figure>

## Tier 2 监测矩阵

| 监测项 | 状态 | 备注 |
| --- | --- | --- |
| Desktop / Preview（含 Mobile 披露） | **重大官方隐私/安全回滚** | [Anthropic Help Center 公告](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)确认移除 12-15 至 12-27 运行的 `Umber Finch` 设备检测测试，并首次披露 iOS / Android 应用含类似测试代码（已关停、删除数据、待更新移除）。[LiteLoaderCC 报告](https://github.com/LiteLoaderCC/claude-risk-control-report)字节级确认 `20.3155.2` macOS/Windows 包均已移除。 |
| Chrome / 浏览器代理、Marketplace / Connectors / Plugins、创意/视频模型、Voice Mode、Microsoft 365 集成 | 无新增官方发布 | 均未见 12-28/29 官方更新或新发版。零星观察：`claude-plugins-official` 新增 `#7461`/`#7462`（安全扫描轮询与重复告警）；未见独立官方视频模型。 |

## Tier 3 垂直领域动态与观察

- **Security（已核验）**：[PaperCut NG/MF 安全公告](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/)发布 `26.0.8` / `25.0.15` 修复高危提权漏洞 [`CVE-2026-160620`](https://www.cve.org/CVERecord?id=CVE-2026-160620)（CVSS 4.0 `9.2 CRITICAL`，Unicode 规范化缺陷），官方致谢 **`Anthropic Threats team, assisted by Claude`**（[MACCUS 详解](https://maccus.fr/en/papercut-ai-attacks-claude/)）。`anthropics/oss-scanner` 新建 13 个 PR、0 合并、批量关闭多条未合并 PR。
- **Education / Government**：`support.claude.com` 明确 `Claude for Government` 未参与 Umber Finch 测试，但高校/企业员工若在办公设备登录个人计划则可能被纳入（[CASRAI 解析](https://casrai.org/news/anthropic-claude-device-test-phone-apps-data-deleted-2026)）。
- **Science / Healthcare / Life Sciences（舆论观察）**：首尔大学学者 Martin Steinegger 因邮件“显著重叠”停用 Claude 的报道在 HN 发酵（[`#51086611`](https://news.ycombinator.com/item?id=51086611)），[explainx.ai 事实核查](https://explainx.ai/blog/anthropic-claude-unpublished-research-emails-steinegger-claim-claimed-vs-verified-december-2026)指出“全球窃密/封号”无证据且本人未证因果（列观察池）。
- **Financial Services / Legal / Nonprofits / Customer Support**：无新增官方发布；客服自动回复模板被用户质疑未覆盖 Umber Finch（[Reddit `1yvu5bo`](https://www.reddit.com/r/ClaudeAI/comments/1yvu5bo/umber_finch_anthropic_response/)）。

## 官方与权威更新（按时间倒序）

1. **`2026-12-29`｜Anthropic Help Center**：[`Removing a fraud prevention test from Claude`](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude) — 确认移除 Umber Finch 测试（`<10%` 个人桌面账号，不含 Team/Enterprise/API/CLI/Gov），首次披露 iOS/Android 含类似测试代码并承诺删除所收集数据；给出干净桌面版 `20.3155.2` / `20.9373.0+` / `19.39161.8+`。
2. **`2026-12-29 09:25 +08:00`｜`anthropics/claude-code` commit `08bd28b3`**：[`chore: Update mods/`](https://github.com/anthropics/claude-code/commit/08bd28b3ed83384be527538d2451e99cdc5db250)（24 个 `mods/easel` 文件，+375/-35）。
3. **`2026-12-29 08:04 +08:00`｜`anthropics/claude-code-action` PR `#2253`**：[`b4703608`](https://github.com/anthropics/claude-code-action/commit/b4703608000d30d6a111cd21abd87d051ab75da9) — Agent mode prompts 增加仓库上下文（+34/-7）。
4. **`2026-12-29 07:08 +08:00`｜`pydantic/pydantic-ai` PR `#20705`**：[`ClaudeAgentModel` 单行缓冲上限提升至 256 MiB](https://github.com/pydantic/pydantic-ai/pull/20705) — 解决 Claude Code 同行双写 base64 截图撞破 1 MiB 限制崩溃，同时提示离线实测 `3x`（ASCII）/ `5x`（非拉丁）峰值内存放大（详见 Agent 工程实践专题）。
5. **`2026-12-29 07:00 +08:00`｜PaperCut 安全公告 & `CVE-2026-160620`**：[`PaperCut NG/MF 26.0.8 / 25.0.15`](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/) 与 [`CVE-2026-160620`](https://www.cve.org/CVERecord?id=CVE-2026-160620)（`2026-12-28` 发布），署名 `Anthropic Threats team, assisted by Claude`。
6. **`2026-12-29 02:44 +08:00`｜`anthropics/claude-code` commit `eef0ea50`**：[`Check flag values in gh.sh #116004`](https://github.com/anthropics/claude-code/commit/eef0ea50ba15195df025f50daacd2101719483bf) — 校验 `search issues` 参数值（+25/-0）。
7. **`2026-12-29 01:45 +08:00`｜`anthropics/claude-code` commit `12dbc9f8`**：[`chore: Update mods/`](https://github.com/anthropics/claude-code/commit/12dbc9f800729ae3a7abff9066b2093f37cad645)（`mods/easel` JSON 跨行值解析）。
8. **`2026-12-28`｜JetBrains Blog**：[`ReSharper 2026.3.2.1 Is Here!`](https://blog.jetbrains.com/dotnet/2026/12/28/resharper-2026-3-2-1/) — AI Chat 开放 Claude/Codex/Junie 自带 API Key（BYOK）。

*（官方公告、维护提交与安全通告不计入社区正面口碑。）*

## 社区口碑：Love / Hate

### Love（正面反馈，样本极少）
- 在 HN [`Time to DeClaude`（`#51093837`）](https://news.ycombinator.com/item?id=51093837) 中，个别开发者反馈 `Opus 5.6` 在复杂本地 TTS 幻觉 Bug 上两次尝试即稳定修复，而对比模型各自消耗约 200 加元仍未解决；亦有评论肯定 Claude Code harness 黏性。

### Hate / 问题与隐私反弹
- **Umber Finch 引发全网信任危机**：
  - HN [`#51080837`](https://news.ycombinator.com/item?id=51080837)（`2,838–2,936 pts` / `751–767 comments`；注意原标题 "trojan" 属社区定性，Addy 原帖未用该词）。
  - HN [`#51093837`](https://news.ycombinator.com/item?id=51093837)（*Time to DeClaude*，`1,302 pts` / `287 comments`）。
  - HN [`#51097445`](https://news.ycombinator.com/item?id=51097445)（`2026-12-29` 对官方移除公告的追问，质疑未单独通知受影响用户）。
  - Reddit `r/ClaudeAI` 三条热帖合计超 `10.8K` upvotes：[`1yvfv1d`](https://www.reddit.com/r/ClaudeAI/comments/1yvfv1d/umber_finch_claude_desktop_literally_installs/)（`7.6K` upvotes）、[`1yvha19`](https://www.reddit.com/r/ClaudeAI/comments/1yvha19/the_claude_desktop_trojan_thread_what_the/)（`2.4K` upvotes，传播 EU GDPR 模板）、[`1yvu5bo`](https://www.reddit.com/r/ClaudeAI/comments/1yvu5bo/umber_finch_anthropic_response/)（`826` upvotes，质疑客服自动回复敷衍）。
  - 科技与安全媒体集中跟进：[Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/anthropic-disables-hidden-claude-desktop-device-inspection-test-following-spyware-accusations-umber-finch-component-could-tally-keypresses-check-open-ports-and-scan-hardware-to-detect-misuse)、[SiliconANGLE](https://siliconangle.com/2026/12/28/anthropic-removes-claude-desktop-module-that-collected-user-device-data/)、[CASRAI](https://casrai.org/news/anthropic-claude-device-test-phone-apps-data-deleted-2026)；社区开源只读自检脚本 [`LayoutXML/Umber-Finch-check`](https://github.com/LayoutXML/Umber-Finch-check)（`163★`）。
- **GitHub 高影响 Bug（227 新 Issue 精选）**：[`#121066`](https://github.com/anthropics/claude-code/issues/121066)（要求公开 Umber Finch 字段/覆盖量/留存期）、[`#121042`](https://github.com/anthropics/claude-code/issues/121042)（Windows Git Bash 共享 `/tmp` 通配符 `rm` 误删文件）、[`#121094`](https://github.com/anthropics/claude-code/issues/121094)（VS Code 面板圆点动画抢占 ~40% GPU 时间）。

## 总体情绪与置信度

- **总体判断**：**强烈偏负（Strongly Negative）**（较昨日“明显偏负”进一步恶化）。
- **置信度**：**高**（HN 前排 4 帖 + Reddit 超万赞 + 多家权威媒体 + 官方撤回公告一致印证）。须严格区分已证实事实（加密模块、无个人开关、移动端亦含代码、官方关停并删数据）与社区夸大说法（无证据表明读取聊天内容或“全球窃密封号”）。

## 竞品横向对比

- **AWS BMA vs Claude Managed Agents on Bedrock**：[AWS ML Blog](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/) 详解托管 OpenAI Codex harness 的 BMA 架构（IAM/SigV4、`codex exec-server` 出站连接、4 区域、预览无附加费），与 Claude Managed Agents 正面竞争。
- **OpenAI Codex**：24h 内连发 `alpha.33` 与 [`alpha.34`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.34)（`140,464★`）；HN 讨论出现订阅额度与 Opus 5.6 调试能力双向对比。
- **JetBrains / Cline / Pi / DSH**：ReSharper 开放多厂商 BYOK；HN [`#51093837`](https://news.ycombinator.com/item?id=51093837) 多名开发者提及迁往 Pi 或 OpenCode 降低厂商绑定。完整仓库雷达见开源专题页。

## 日期未确认

- **X 二次表态与官方 FAQ 转发（`oEmbed` 受阻，时间按帖子 ID 估算，非产品发布日期）**：
  - [`X · @addyosmani`](https://x.com/addyosmani/status/2137628884996886744)（按 ID 估算 `2026-12-29 03:16:56 +08:00`）：称未参与设备检测改动，得知后立即推动关停。另注意 SteamDB JA 对其二次回复的日本时间标注与 Snowflake 估算存在出入，以交叉核验的[安全内参](https://www.secrss.com/articles/97057)和官方 FAQ 为准。
  - [`X · @dummerspast39`](https://x.com/dummerspast39/status/2137720601049469171)（按 ID 估算 `2026-12-29 09:21:22 +08:00`）：社区转发并扩散 Anthropic 官方帮助中心 FAQ。
- **移动端检测移除发版日与桌面精确推送时刻**：Anthropic 官方文档未列 iOS/Android 类似测试代码的具体字段与移除更新时间，亦未列 `20.3155.2`/`19.39161.8` 的精确 UTC 时刻。

## 观察池

- **首尔大学 Martin Steinegger 研究重叠争议**：[`HN #51086611`](https://news.ycombinator.com/item?id=51086611)（`1,842–1,870 pts`）热议 X 病毒帖，但 [explainx.ai 核查](https://explainx.ai/blog/anthropic-claude-unpublished-research-emails-steinegger-claim-claimed-vs-verified-december-2026)确认本人未证因果，无“全球窃密/封号”多源实锤。
- **EU GDPR / CFAA 投诉进展**：Reddit/HN 多名用户称已向隐私邮箱与监管机构申诉，尚待监管侧回应。

## 来源链接

- [Removing a fraud prevention test from Claude](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)
- [LiteLoaderCC/claude-risk-control-report](https://github.com/LiteLoaderCC/claude-risk-control-report)
- [LayoutXML/Umber-Finch-check](https://github.com/LayoutXML/Umber-Finch-check)
- [PaperCut NG/MF Security Bulletin (29 Dec 2026)](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/)
- [CVE-2026-160620](https://www.cve.org/CVERecord?id=CVE-2026-160620)
- [MACCUS: PaperCut flaw & Claude](https://maccus.fr/en/papercut-ai-attacks-claude/)
- [anthropics/claude-code commit eef0ea50](https://github.com/anthropics/claude-code/commit/eef0ea50ba15195df025f50daacd2101719483bf)
- [anthropics/claude-code commit 08bd28b3](https://github.com/anthropics/claude-code/commit/08bd28b3ed83384be527538d2451e99cdc5db250)
- [anthropics/claude-code commit 12dbc9f8](https://github.com/anthropics/claude-code/commit/12dbc9f800729ae3a7abff9066b2093f37cad645)
- [anthropics/claude-code-action PR #2253](https://github.com/anthropics/claude-code-action/commit/b4703608000d30d6a111cd21abd87d051ab75da9)
- [pydantic/pydantic-ai PR #20705](https://github.com/pydantic/pydantic-ai/pull/20705)
- [ReSharper 2026.3.2.1](https://blog.jetbrains.com/dotnet/2026/12/28/resharper-2026-3-2-1/)
- [Claude Code [Beta] JetBrains](https://plugins.jetbrains.com/plugin/27310-claude-code-beta-)
- [Claude Code for VS Code](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code)
- [AWS BMA Preview Architecture Blog](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/)
- [openai/codex rust-v0.181.0-alpha.34](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.34)
- [Tom's Hardware: Umber Finch](https://www.tomshardware.com/tech-industry/artificial-intelligence/anthropic-disables-hidden-claude-desktop-device-inspection-test-following-spyware-accusations-umber-finch-component-could-tally-keypresses-check-open-ports-and-scan-hardware-to-detect-misuse)
- [SiliconANGLE: Umber Finch](https://siliconangle.com/2026/12/28/anthropic-removes-claude-desktop-module-that-collected-user-device-data/)
- [CASRAI: Phone apps & data deletion](https://casrai.org/news/anthropic-claude-device-test-phone-apps-data-deleted-2026)
- [安全内参：Umber Finch 复盘与回应](https://www.secrss.com/articles/97057)
- [HN #51080837](https://news.ycombinator.com/item?id=51080837)
- [HN #51093837](https://news.ycombinator.com/item?id=51093837)
- [HN #51097445](https://news.ycombinator.com/item?id=51097445)
- [HN #51086611](https://news.ycombinator.com/item?id=51086611)
- [explainx.ai: Steinegger 核查](https://explainx.ai/blog/anthropic-claude-unpublished-research-emails-steinegger-claim-claimed-vs-verified-december-2026)
- [Reddit r/ClaudeAI 1yvfv1d](https://www.reddit.com/r/ClaudeAI/comments/1yvfv1d/umber_finch_claude_desktop_literally_installs/)
- [Reddit r/ClaudeAI 1yvha19](https://www.reddit.com/r/ClaudeAI/comments/1yvha19/the_claude_desktop_trojan_thread_what_the/)
- [Reddit r/ClaudeAI 1yvu5bo](https://www.reddit.com/r/ClaudeAI/comments/1yvu5bo/umber_finch_anthropic_response/)
- [claude-code Issue #121066](https://github.com/anthropics/claude-code/issues/121066)
- [claude-code Issue #121042](https://github.com/anthropics/claude-code/issues/121042)
- [claude-code Issue #121094](https://github.com/anthropics/claude-code/issues/121094)
- [X · @addyosmani/2137628884996886744](https://x.com/addyosmani/status/2137628884996886744)
- [X · @dummerspast39/2137720601049469171](https://x.com/dummerspast39/status/2137720601049469171)

## 采集状态

- **已检查来源**：Anthropic News/Engineering/Platform Release Notes/Status/Help Center、VS Code & JetBrains Marketplace、15+ Anthropic 官方 GitHub 仓库、外部对照与调查仓（LiteLoaderCC、Umber-Finch-check、pydantic-ai、mitnc、codex、pi、dsh、cline）、PaperCut/CVE.org/AWS ML Blog、HN、Reddit `r/ClaudeAI`、Tom's Hardware、SiliconANGLE、CASRAI、MACCUS、explainx.ai、安全内参及 X 独立采集结果。
- **失败来源及原因**：`x.com` 原帖与 `oEmbed` 无法直连；`anthropics/claude-code-plugins` API 404；`thezvi.substack.com` browse 受限；`claude.com/marketplace/plugins` 无 12-28/29 索引；Shell 仅连 `github.com` 未校验 `opengraph.githubassets.com`；Reddit 三热帖已锁定。
- **候选与保留**：初筛 **71** 条候选，去重保留 **33** 条来源。
- **二次补搜**：已执行（`secondPass: true`），完成官方 FAQ、X 交叉报道与 `pydantic-ai#20705` 工程细节核验。

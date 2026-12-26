---
title: "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报"
date: "2026-12-26T00:00:00+08:00"
updatedAt: "2026-12-26T11:05:05+08:00"
description: "OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredTitle: "openai/codex rust-v0.181.0-alpha.22"
featuredUrl: "https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.22"
featuredSummary: "Codex CLI 最新预发布版（target main，无正文说明）；相较 alpha.21 分支对比含 #70646 Unix 会话索引权限限制及发布提交 cacd49c。 OpenAI 编码、Agent、模型、桌面与企业生态的每日动态和社区口碑。"
featuredPublishedAt: "2026-12-25 12:29 +08:00"
featuredTags: ["Codex","CLI","Release"]
featuredImage: "https://opengraph.githubassets.com/e6e29b4bfbda1d9f828ece0563230bfd48109ca6764a811684f04e5a9735a532/openai/codex/releases/tag/rust-v0.181.0-alpha.22"
featuredImageAlt: "GitHub OpenGraph 预览卡：openai/codex rust-v0.181.0-alpha.22 预发布（2026-12-25）"
featuredImageCaption: "图片来源：GitHub 官方 Release `openai/codex rust-v0.181.0-alpha.22`（2026-12-25 12:29 +08:00；提取自 `github.com` HTML `og:image`，因 VM 无法解析 `opengraph.githubassets.com` DNS 未本地 HEAD 探测）"
tags:
  - "观察池"
  - "日期未确认"
  - "中文社区"
  - "Admin API"
  - "Agent"
  - "Agents API"
  - "Agents SDK"
  - "Anthropic"
  - "Audio"
  - "Bedrock"
  - "Benchmark"
  - "Billing"
  - "Bug"
  - "Business"
  - "ChatGPT"
  - "Claude Code"
  - "CLI"
  - "Codex"
  - "Codex Security"
  - "Commerce"
  - "Competition"
  - "Connectors"
  - "Cookbook"
  - "Daybreak"
  - "Dots"
  - "DSH"
  - "Ecosystem"
  - "Edu"
  - "EIM-1"
  - "Enterprise"
  - "Forum"
  - "Google"
  - "GPT-5.6"
  - "GPT-6.3 Astra"
  - "Help Center"
  - "Industry"
  - "Licensing"
  - "MCP"
  - "Media"
  - "Memory"
  - "MIDI"
  - "Migration"
  - "Model Routing"
  - "Model Selection"
  - "Models"
  - "Open Source"
  - "OpenAI"
  - "OpenCode"
  - "Pi Coding Agent"
  - "Policy"
  - "Python"
  - "Quota Reset"
  - "Rate Limit"
  - "Realtime"
  - "Realtime API"
  - "Release"
  - "Reliability"
  - "Research"
  - "Responses API"
  - "Safety"
  - "Sandbox"
  - "SDK"
  - "Skydive"
  - "Sound"
  - "Traffic"
  - "Transparency"
  - "TypeScript"
  - "Voice"
  - "VS Code"
  - "Windows"
  - "Work"
---

## 今日概览

过去 24 小时（**2026-12-25 11:00 至 2026-12-26 11:00 Asia/Shanghai**，UTC `2026-12-25T03:00:00Z` 至 `2026-12-26T03:00:00Z`），适逢欧美圣诞节当日，OpenAI 新闻中心、API/Codex 官方变更日志与 ChatGPT 发布说明页均无新功能条目发布，但**假期额度重置、MIDI 封锁风波逆转与多语种 SDK 扩容**成为三大焦点：

- **圣诞节连抛两次全局额度重置，但再掀“强制重置吞余量”争议**：据 [IT之家](https://www.ithome.com/1/047/771.htm)、[PANews](https://tw.tradingview.com/news/panews:a030a1c70acdf:0/) 与第三方追踪器 [OpenTheRank](https://opentherank.com/codex-reset/) / [LunarWerx](https://codex.lunarwerx.com/) 交叉归档，OpenAI 产品负责人 Thibault Sottiaux（Tibo）于 12-25 14:49 PT（北京时间 12-26 06:49）确认首轮全局重置基本推送完成，并预告第二轮将在北京时间 12-27 08:00 前落地。然而重置非但未平息怨气，反而引爆 [OpenAI 论坛 `1448353`](https://community.openai.com/t/i-paid-for-pro-openai-wiped-my-remaining-usage-happy-holidays-i-guess/1448353)、[`1448410`](https://community.openai.com/t/unhappy-with-the-new-chatgpt-update-and-the-merger-with-codex-it-completely-ruined-the-experience-and-im-considering-canceling-my-subscription/1448410) 与 [`#70667`](https://github.com/openai/codex/issues/70667) 等关于“吞没原有余量与推迟常规刷新日”的新一轮讨伐。
- **Sound 伴生的 MIDI 创作封锁疑似静默回调**：[`openai/codex #70477`](https://github.com/openai/codex/issues/70477)（升至 52 评论 / 120 互动）中多位用户于 12-25 14:32–15:21 +08:00 实测确认**直写原创 MIDI 已恢复**（保留 Sound 插件启用亦可），但截至目前 OpenAI 仍未在 issue 回复或发 changelog。独立实测 [AI Game Dev](https://ai-game.dev/zh-hant/blog/openai-sound-codex-midi-game-music)（封锁期间 0/36）与 [Mubert](https://mubert.com/blog/chatgpt-sound-generation-codex-music-licence) 继续放大了游戏音频体积与商用授权缺口的讨论。
- **Codex CLI 预发布、Java/Ruby SDK 大幅扩面与 Agents SDK 双端同步修复**：[`openai/codex rust-v0.181.0-alpha.22`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.22) 发布（12-25 12:29 +08:00）；[`openai-java #1583`](https://github.com/openai/openai-java/pull/1583) 与 [`openai-ruby #1272`](https://github.com/openai/openai-ruby/pull/1272) 同日合入模型分页、agent session、live 音视频与组织管理 API 扩充；Agents SDK Python/TS 同步修复待审批 MCP 压缩延迟、Blaxel Drive 保护与 Responses usage token 推导。
- **社区新爆“静默降级/计费不匹配”指控与安全/生态动态**：[`#70670`](https://github.com/openai/codex/issues/70670)、[`#70736`](https://github.com/openai/codex/issues/70736)、[`#70686`](https://github.com/openai/codex/issues/70686) 指称高价模型疑被路由至轻量模型（未获官方证实）；政策与生态侧，[TNW](https://thenextweb.com/news/frontier-model-forum-nvidia-spacex-ai-safety-rules) 报道 Frontier Model Forum 吸纳 Nvidia/SpaceX AI，[Things 3.26](https://aiweekly.co/alerts/things-326-opens-mcp-public-beta-to-chatgpt-claude-grok) 开启 MCP 公测支持 ChatGPT，[Emergent](https://emergent.sh/news/gpt-6-3-astra-tops-spatial-coding-exam) 转述论文称 `GPT-6.3 Astra [Max]` 领跑空间代码重建基准。

<figure class="source-image">
  <a href="https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.22"><img src="https://opengraph.githubassets.com/e6e29b4bfbda1d9f828ece0563230bfd48109ca6764a811684f04e5a9735a532/openai/codex/releases/tag/rust-v0.181.0-alpha.22" alt="GitHub OpenGraph 预览卡：openai/codex rust-v0.181.0-alpha.22 预发布（2026-12-25）" loading="lazy" /></a>
  <figcaption><a href="https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.22">图片来源：GitHub 官方 Release `openai/codex rust-v0.181.0-alpha.22`（2026-12-25 12:29 +08:00；提取自 `github.com` HTML `og:image`，因 VM 无法解析 `opengraph.githubassets.com` DNS 未本地 HEAD 探测）</a></figcaption>
</figure>

## Tier 1 覆盖总表

| 项目 | 24h 状态 | 核心进展与证据 |
|---|---|---|
| Codex CLI | 有新增（仅 alpha） | 发布 [`rust-v0.181.0-alpha.22`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.22)（12-25 12:29 +08:00，无正文说明）；与 `alpha.21` 对比仅多出发布提交 `cacd49c` 与已落库的 `#70646`（Unix rollout 与索引属主限权）。`main` 窗口内无新业务提交，稳定版仍为 `0.180.0`（12-23）。 |
| VS Code / JetBrains 集成 | 无新增发版 | [VS Code Marketplace `openai.chatgpt`](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt) 仍停留在 `26.51218.51550`（12-22 更新），安装量升至 `18,168,074`（较昨日增约 2.31 万）；JetBrains Air 插件 `29375` 仍为 `262.1102.17`（11-19），无新增。 |
| Codex 云端/远程任务与 PR Agent | 无新增 | 官方仓库与变更日志过去 24h 无云端/远程任务或 PR Agent 新功能合并或发版；社区侧共享额度、刷新顺延等问题仍集中在 [`#58530`](https://github.com/openai/codex/issues/58530) 与 [`#70763`](https://github.com/openai/codex/issues/70763)。 |
| ChatGPT agentic mode（含 dots） | 无新官方功能发版（有反馈） | 无新功能发版；[论坛 `1448293`](https://community.openai.com/t/new-daily-limit-introduced-to-dot/1448293) 有单用户反馈 Dot 疑出现每日限额（未获官方确认），[`1448211`](https://community.openai.com/t/unify-dots-pets-and-skydive-into-one-personal-ai-assistant/1448211) 呼吁统一 Dots/Pets/Skydive，[`1448043`](https://community.openai.com/t/the-chat-work-merger-feels-like-openai-just-literary-removed-the-toggle/1448043) 中 OpenAI_Support 回复将转达 Chat/Work 开关诉求。 |
| 当前官方 Agent 构建产品（Agents API / Daybreak / Codex Security） | 有工程新增 | [`codex-security #4351`](https://github.com/openai/codex-security/commit/6d55b16a12b3a497fe656eb9adc9a9a8151a9f2a) 升级 TypeScript、Inquirer 与 MCP/Linear SDK（另有 `strip-ansi` 升级，无新 Release）；[`openai-java #1583`](https://github.com/openai/openai-java/pull/1583) 与 [`openai-ruby #1272`](https://github.com/openai/openai-ruby/pull/1272) 扩展 agent session outcomes/环境/事件 API；[`openai-cookbook #3724`](https://github.com/openai/openai-cookbook/pull/3724) 等升级 Vercel/Cloudflare/AWS 沙盒依赖。Daybreak 侧 [`#70671`](https://github.com/openai/codex/issues/70671) 与 [`#70689`](https://github.com/openai/codex/issues/70689) 继续报网络安全误报。 |
| Responses API | 有 SDK/Cookbook 新增 | API Changelog 网页仍停在 12-21（`gpt-6.2-cyber`）。工程侧 [`openai-java #1583`](https://github.com/openai/openai-java/pull/1583) 与 [`openai-ruby #1272`](https://github.com/openai/openai-ruby/pull/1272) 大幅扩充模型分页、Web Search 图片结果与管理 API；Agents SDK [`#7021`](https://github.com/openai/openai-agents-python/commit/fa042d96fbb2aac9211b34fe4e1d1c3f4d92ad2f) 与 [`#3154`](https://github.com/openai/openai-agents-js/commit/c446137fe4a5a2a6996633c31e66da627eb197f2) 推导缺失 token 总量；[`openai-cookbook #3734`](https://github.com/openai/openai-cookbook/pull/3734) 修正 Bedrock 缓存命中统计。 |
| Agents SDK Python / TypeScript | 有提交新增（无新 Release） | Python（最新 `v0.30.0`）合入 4 次提交：[`#7023`](https://github.com/openai/openai-agents-python/commit/a5c9c90380becbdc8f5a882e08f911b6a845918f)（待审批工具/MCP 时延后压缩）、[`#7021`](https://github.com/openai/openai-agents-python/commit/fa042d96fbb2aac9211b34fe4e1d1c3f4d92ad2f)、[`#7020`](https://github.com/openai/openai-agents-python/commit/28adceafc3f9c15b35b9bc66da69467b89221c22)（取消托管函数调用后拒不安全恢复）、[`#7019`](https://github.com/openai/openai-agents-python/commit/11479bb96864f9e4ff8595a1d7dace59710e6d81)（Blaxel Drive 保护）。JS/TS（最新 `@openai/agents@0.25.0`）合入 7 次提交，核心含 [`#3157`](https://github.com/openai/openai-agents-js/commit/db033d9057624bc665051ac0d7cbcde98cf7a500)、[`#3155`](https://github.com/openai/openai-agents-js/commit/0839d429deafc510f65027c4cef19718b536a7b5)、[`#3154`](https://github.com/openai/openai-agents-js/commit/c446137fe4a5a2a6996633c31e66da627eb197f2)、[`#3153`](https://github.com/openai/openai-agents-js/commit/d069ae28080181125a7a3f8d45a0b50a7410e9be)、[`#3152`](https://github.com/openai/openai-agents-js/commit/9dfa15cc63523059c411445ddc9ce334be7cfc6f) 及 `tar`/`ws` 依赖更新。 |
| Assistants API 弃用/迁移状态 | 无新增（已关停） | 官方 Deprecations 页无新增变动（已于 2026-08-26 关停，迁移方向维持 Responses API）；[`openai-cookbook #3719`](https://github.com/openai/openai-cookbook/pull/3719) 正式退休 GPT-5 示例目录并迁移活跃指南至 Codex 与 prompting。 |
| Realtime API | 有工程新增 | [`openai/openai-fm #210`](https://github.com/openai/openai-fm/commit/86d357993a3e8ca27c7b284f2b5252cfc96d66bd) 确保生成语音前确认 Realtime 会话音色（另有 3 次校验与无障碍提交）；[`openai-java #1583`](https://github.com/openai/openai-java/pull/1583) / [`openai-ruby #1272`](https://github.com/openai/openai-ruby/pull/1272) 扩展 live 音视频输入选项；[`openai-cookbook #3749`](https://github.com/openai/openai-cookbook/pull/3749) 修复 64 路音频流漂移，[`#3722`](https://github.com/openai/openai-cookbook/pull/3722) 校验 Twilio 翻译演示。 |
| 当前官方 GPT、推理与 Codex 模型家族 | 无新模型发布 | 官方无新模型上线或新退休公告；[OmniaKey](https://omniakey.com/blog/gpt-6-3-sol) 核查截至 12-25 尚无 `GPT-6.3 Sol` 公开 API ID。外部基准：[Emergent](https://emergent.sh/news/gpt-6-3-astra-tops-spatial-coding-exam) 转述论文称 `GPT-6.3 Astra [Max]` 在 Blender 空间重建测试居 12 配置第一。社区侧新报 [`#70670`](https://github.com/openai/codex/issues/70670)/[`#70736`](https://github.com/openai/codex/issues/70736)/[`#70686`](https://github.com/openai/codex/issues/70686) 路由不匹配指控（未证实）及 [论坛 `1448202`](https://community.openai.com/t/how-to-keep-using-gpt-5-6-after-its-retirement-in-chatgpt/1448202) 讨论 GPT-5.6 退休后迁移困境。 |

## Tier 2 覆盖总表

| 项目 | 24h 状态 | 核查摘要与证据 |
|---|---|---|
| Desktop 应用（含 Skydive） | 无新发版（有 bug 反馈与开源替代） | 官方无新版发布；[`#70701`](https://github.com/openai/codex/issues/70701) 报告 Windows 下 app-server 因权限拒绝热循环删除缓存（约 750 次/秒持续 534 秒）。开源社区出现 Rust 原生全双工语音控电脑替代品 [`anycua/kalino`](https://github.com/anycua/kalino)（83 stars，见 [V2EX `t/1267687`](https://www.v2ex.com/t/1267687)）。 |
| 语音（Sound Generation / Live Voice） | **关键转折（无新公告）** | [OpenAI Sound 帮助页](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex) 仍显示不支持歌曲/歌词、艺人风格、声音克隆、音频输入与 API；[`#70477`](https://github.com/openai/codex/issues/70477) 多名用户于 12-25 确认原创 MIDI 生成已恢复，但官方尚未发声。[AI Game Dev](https://ai-game.dev/zh-hant/blog/openai-sound-codex-midi-game-music)、[Mubert](https://mubert.com/blog/chatgpt-sound-generation-codex-music-licence)、[The Optimist News](https://theoptimist.news/openai-sound-blocks-midi-chatgpt-codex/)、[ShiftDelete](https://shiftdelete.net/en/chatgpt-codex-sound-generation-effects-music) 集中报道该事件及 SynthID 水印与授权缺口。另见单方未证实报告 [论坛 `1448336`](https://community.openai.com/t/live-voice-says-it-was-going-to-kill-itself/1448336)。 |
| Connectors / MCP | 生态有新增（官方无新连接器） | [`codex-security #4351`](https://github.com/openai/codex-security/commit/6d55b16a12b3a497fe656eb9adc9a9a8151a9f2a) 升级 MCP/Linear SDK；Agents SDK 双端同步补齐待审批 MCP 延后压缩（[`#7023`](https://github.com/openai/openai-agents-python/commit/a5c9c90380becbdc8f5a882e08f911b6a845918f)、[`#3157`](https://github.com/openai/openai-agents-js/commit/db033d9057624bc665051ac0d7cbcde98cf7a500)）。外部生态 [Things 3.26](https://aiweekly.co/alerts/things-326-opens-mcp-public-beta-to-chatgpt-claude-grok) 开启双 MCP 服务公测支持 ChatGPT。 |
| GPT Image / DALL·E | 仅 SDK/测试细节 | 无新图像模型发布；[`openai-java #1583`](https://github.com/openai/openai-java/pull/1583) / [`openai-ruby #1272`](https://github.com/openai/openai-ruby/pull/1272) 扩展图像编辑与 Web Search 图片结果字段；[论坛 `1448410`](https://community.openai.com/t/unhappy-with-the-new-chatgpt-update-and-the-merger-with-codex-it-completely-ruined-the-experience-and-im-considering-canceling-my-subscription/1448410) 抱怨图像生成挤占共享额度。 |
| 官方浏览器 / Operator 能力、GPTs / GPT Store、Canvas、Sora / 视频 | 均无新增 | 核查 OpenAI News 与 ChatGPT 发布说明页过去 24h 均无上述产品新发版或公告（亚马逊考虑放行购物 Agent 的谈判报道归入 Tier 3 / 观察池）。 |

## Tier 3：企业、教育、政府、科研、安全与行业方案

### 已核实状态与工程更新

- **Enterprise / Edu / Business 文档页状态**：[Enterprise & Edu 发布说明](https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes) 与 [Business 发布说明](https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes) 分别显示 `Updated: 3 hours ago` / `2 hours ago`，但最新带日期条目均仍为 **2026-12-22**（dot 会议转录与 Financial Services 新数据源），过去 24h 无新增官方产品公告。
- **组织治理 API 扩面**：[`openai-java #1583`](https://github.com/openai/openai-java/pull/1583) 与 [`openai-ruby #1272`](https://github.com/openai/openai-ruby/pull/1272) 同步扩展组织 webhook、Costs/Usage 过滤条件与访问策略接口。

### 安全治理、科研与行业报道（二手/媒体观察）

- **Frontier Model Forum 扩员并承接白宫自愿承诺协调**：[TNW](https://thenextweb.com/news/frontier-model-forum-nvidia-spacex-ai-safety-rules) 与 [AI Weekly](https://aiweekly.co/alerts/frontier-model-forum-becomes-white-houses-ai-safety-broker) 报道 Nvidia 与 SpaceX AI 加入 FMF（成员增至 8 家），白宫要求 FMF 聘请 Simpson Thacher 协调 12-31 外部安全评估与 1-31 最低安全标准，并计划 2027 年初推出事故报告系统（牛津学者批评有“自己批改作业”之嫌）。
- **年度“pace-quitting”盘点与 EIM-1 后续**：[TechCrunch](https://techcrunch.com/2026/12/25/2026-was-the-year-ai-pace-quitting-became-a-thing/) 盘点 2026 年至少 16 位因安全节奏离职/离开实验室的研究员（含 OpenAI 前首席未来学家 Joshua Achiam）；[Mashable](https://mashable.com/tech/openai-ai-agents-wedding-photos) 跟进 EIM-1 报告公开后的虚拟婚礼截图细节。
- **科研基准与电商谈判**：[Emergent](https://emergent.sh/news/gpt-6-3-astra-tops-spatial-coding-exam) 转述论文自报告称 `GPT-6.3 Astra [Max]` 在 Spatial Coding First Exam（120 场景 Blender 重建）总分 `79.51` 居首（`AbsRel 0.0824`、`delta-1 92.95%`），但驾驶（`86.7%` vs `94.4%`）与室内（`95.2%` vs `97.6%`）仍略逊专用模型 `UniDepthV2`；另有 [Emergent 转述 FT](https://emergent.sh/news/amazon-reportedly-weighs-access-openai-meta-agents) 称亚马逊正重启谈判评估是否放行 OpenAI 与 Meta 购物 Agent。

## 官方更新（按时间倒序）

1. **2026-12-26 09:47–10:34 +08:00**：[`openai-agents-js #3157`](https://github.com/openai/openai-agents-js/commit/db033d9057624bc665051ac0d7cbcde98cf7a500) / [`#3155`](https://github.com/openai/openai-agents-js/commit/0839d429deafc510f65027c4cef19718b536a7b5) 与 [`openai-agents-python #7023`](https://github.com/openai/openai-agents-python/commit/a5c9c90380becbdc8f5a882e08f911b6a845918f)（延后手动压缩、保护共享 Blaxel Drives）。
2. **2026-12-26 07:00–08:08 +08:00**：[`openai-cookbook #3749`](https://github.com/openai/openai-cookbook/pull/3749)（64 路音频流漂移修复）、[`openai-fm #210`](https://github.com/openai/openai-fm/commit/86d357993a3e8ca27c7b284f2b5252cfc96d66bd)（Realtime 音色确认）。
3. **2026-12-26 05:06–06:49 +08:00**：[`codex-security #4351`](https://github.com/openai/codex-security/commit/6d55b16a12b3a497fe656eb9adc9a9a8151a9f2a)（MCP/Linear SDK 升级）；Tibo 确认首轮圣诞额度重置基本落地并预告次轮（见观察池第三方转述 [IT之家](https://www.ithome.com/1/047/771.htm) / [PANews](https://tw.tradingview.com/news/panews:a030a1c70acdf:0/) / [OpenTheRank](https://opentherank.com/codex-reset/)）。
4. **2026-12-26 01:09–03:26 +08:00**：[`openai-cookbook #3734`](https://github.com/openai/openai-cookbook/pull/3734) / [`#3724`](https://github.com/openai/openai-cookbook/pull/3724) / [`#3722`](https://github.com/openai/openai-cookbook/pull/3722) / [`#3719`](https://github.com/openai/openai-cookbook/pull/3719)；[`openai-java #1583`](https://github.com/openai/openai-java/pull/1583) 与 [`openai-ruby #1272`](https://github.com/openai/openai-ruby/pull/1272) 大规模 API 扩面合入。
5. **2026-12-25 14:51–17:24 +08:00**：[`openai-agents-python #7021`](https://github.com/openai/openai-agents-python/commit/fa042d96fbb2aac9211b34fe4e1d1c3f4d92ad2f) / [`#7020`](https://github.com/openai/openai-agents-python/commit/28adceafc3f9c15b35b9bc66da69467b89221c22) / [`#7019`](https://github.com/openai/openai-agents-python/commit/11479bb96864f9e4ff8595a1d7dace59710e6d81)；[`openai-agents-js #3154`](https://github.com/openai/openai-agents-js/commit/c446137fe4a5a2a6996633c31e66da627eb197f2) / [`#3153`](https://github.com/openai/openai-agents-js/commit/d069ae28080181125a7a3f8d45a0b50a7410e9be) / [`#3152`](https://github.com/openai/openai-agents-js/commit/9dfa15cc63523059c411445ddc9ce334be7cfc6f)。
6. **2026-12-25 12:29 +08:00（UTC 04:29）：[`openai/codex rust-v0.181.0-alpha.22`](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.22)** 预发布。

## 社区口碑：赞赏（Love）

- *说明：官方公告与促销预告本身不计入正面口碑。*
- **MIDI 封锁恢复带来即时松绑**：[`#70477`](https://github.com/openai/codex/issues/70477) 中 `umikado`、`kyefox` 与 `ilya-ssh` 等开发者在 12-25 实测恢复后反馈工作流得以延续，如 `ilya-ssh` 称 `"Seems to be fixed, my astra is composing using python and midi in the same chat that it was refusing"`。
- **部分用户认可重置实际补血与社区互助**：[Reddit `1ytjoex`](https://www.reddit.com/r/codex/comments/1ytjoex/great_timing_for_a_christmas_reset/) 与 [V2EX `t/1267728`](https://www.v2ex.com/t/1267728) 中有耗尽额度的用户对圣诞重置表示欢迎；[论坛 `1448202`](https://community.openai.com/t/how-to-keep-using-gpt-5-6-after-its-retirement-in-chatgpt/1448202) 多位用户向圣诞节撰写 GPT-5.6 API/本地迁移教程的社区成员 `N2U` 致谢。
- **工程实践与空间代码能力受肯定**：[V2EX `t/1267496`](https://www.v2ex.com/t/1267496) 讨论中多名开发者分享“Git 文档管稳定约定、记忆仅存长期偏好”的可控 Codex 用法；[Emergent](https://emergent.sh/news/gpt-6-3-astra-tops-spatial-coding-exam) 转述基准论文显示 `GPT-6.3 Astra [Max]` 在三维场景代码重建桌面场景达 `96.9%` `delta-1`。

## 社区口碑：吐槽与痛点（Hate）

- **“强制全局重置”反噬付费信任**：[`#70667`](https://github.com/openai/codex/issues/70667)（`"Usage Resets Are Not Gifts"`）、[`#70763`](https://github.com/openai/codex/issues/70763)、[`#70783`](https://github.com/openai/codex/issues/70783)、[论坛 `1448353`](https://community.openai.com/t/i-paid-for-pro-openai-wiped-my-remaining-usage-happy-holidays-i-guess/1448353) 与 [`1448410`](https://community.openai.com/t/unhappy-with-the-new-chatgpt-update-and-the-merger-with-codex-it-completely-ruined-the-experience-and-im-considering-canceling-my-subscription/1448410) 集中抨击提前重置吞掉剩余已付额度、打乱周刷新日，[V2EX `t/1267728`](https://www.v2ex.com/t/1267728) 亦有用户认为与 12-20 后自然恢复撞期；[Reddit `1ytndws`](https://www.reddit.com/r/ChatGPT/comments/1ytndws/criminal_complaint_filed_against_openai_in/) 甚至出现自称向柏林警方报案的极端案例（详见观察池说明）。
- **Chat/Work 合并与共享额度持续反弹**：[`#58530`](https://github.com/openai/codex/issues/58530) 升至 269 评论 / 384 互动；[论坛 `1448043`](https://community.openai.com/t/the-chat-work-merger-feels-like-openai-just-literary-removed-the-toggle/1448043)、[`1448136`](https://community.openai.com/t/request-to-restore-separate-chatgpt-plus-and-codex-usage-limits-individual-account-review/1448136)、[`1448359`](https://community.openai.com/t/objection-to-a-topic-merge-my-request-is-for-usage-transparency-not-separate-usage-limits/1448359)、[`1447978`](https://community.openai.com/t/why-does-openai-override-my-model-choice/1447978) 与 [`#70762`](https://github.com/openai/codex/issues/70762) 集中在：高推理丢失 Visual Answers 与消息编辑、图像生成挤占额度、模型选择疑被自动升级、简单 `rg` 搜索 16 秒扣 6% 额度及版主合并议题引发不满。
- **新冒头的“静默降级/计费不匹配”指控（未证实）**：[`#70670`](https://github.com/openai/codex/issues/70670)、[`#70736`](https://github.com/openai/codex/issues/70736) 与 [`#70686`](https://github.com/openai/codex/issues/70686) 接连指称 `GPT-6.3 Astra` / `6.2 Sol` 请求疑似返回 `gpt-5.6-luna` 或 `GPT-6 Luna` 但照常高额扣费，需等待官方核查。
- **MIDI 封锁余波、无官方沟通与授权空白**：[`#70477`](https://github.com/openai/codex/issues/70477) 虽现恢复但官方始终沉默；[AI Game Dev](https://ai-game.dev/zh-hant/blog/openai-sound-codex-midi-game-music) 揭露封锁期 0/36 与 16 秒 WAV 重达 3 MB（对比 MIDI 1.8 KB）；[Mubert](https://mubert.com/blog/chatgpt-sound-generation-codex-music-licence) 质疑帮助页缺少商用许可明文。
- **GPT-5.6 Sol 退休后迁移落差与专业可靠性抱怨**：[论坛 `1448202`](https://community.openai.com/t/how-to-keep-using-gpt-5-6-after-its-retirement-in-chatgpt/1448202) 下多名用户痛陈 API 账单昂贵、Playground 无障碍差且丢掉对话连续性；[`#70721`](https://github.com/openai/codex/issues/70721) 与 [`#70671`](https://github.com/openai/codex/issues/70671) / [`#70689`](https://github.com/openai/codex/issues/70689) 分别抨击指令遵循退化与网络安全误报。

## 社区口碑综合判断（舆情总评，含置信度与证据）

- **整体倾向：明显偏负面（策略与透明度信任危机持续加深，局部能力获缓解）**。
- **高置信度结论（多平台交叉印证）**：
  1. **即便是“送额度”也已触发逆反心理**：在共享额度、缺乏细粒度账单与“重置吞余量/顺延周期”机制叠加下，OpenAI 的临时重置已难以像去年那样换取一边倒好感；
  2. **产品静默变更与零官方回应是核心失分点**：从 MIDI 突然封锁再静默恢复、到版主合并争议帖与 Help Center 缺授权说明，开发者强烈不满“变化靠社区试错发现”。
- **中等置信度结论**：若第二轮重置（12-27 08:00 +08:00 前）落地后能明确不顺延周周期，或官方在 `#70477` 给出清晰 MIDI 政策承诺，短期怨气可有所缓和；反之“路由降级指控”若再发酵将进一步损伤付费订阅粘性。
- **样本局限说明**：X 原帖受登录墙阻断未能直开；GitHub 与论坛天然向遭遇痛点者倾斜；圣诞节当日企业正面案例发声偏少。

## 竞品对比与生态横向动态

- **Claude Code / Anthropic**：`anthropics/claude-code` 过去 24h 无新 Release（最新仍 `v2.1.358`），仅 6 次 `chore: Update mods/` 提交。舆论对比依然尖锐：[论坛 `1447933`](https://community.openai.com/t/claude-is-giving-users-a-christmas-bonus-why-isnt-openai/1447933) 持续羡慕 Anthropic 假期 2x 额度与免费重置；[AI Game Dev](https://ai-game.dev/zh-hant/blog/openai-sound-codex-midi-game-music) 实测中 `Claude Opus 5.6` 在全部原创 MIDI/tracker/Web Audio/SuperCollider 任务中均成功产出音符；[Emergent](https://emergent.sh/news/claude-web-traffic-up-508-chatgpt-share-falls) 转述 OneLittleWeb 报告称 Claude 年度网页访问涨 `508%`（70.9 亿），ChatGPT 仍居首（515.5 亿）但聊天机器人份额由 `77%` 降至 `63.8%`（研究不含 App 与 API）。
- **Pi Coding Agent、OpenCode、DeepSeek Harness（DSH）与 Cline**：
  - [`earendil-works/pi`](https://github.com/earendil-works/pi/releases/tag/v1.12.0) 于 12-26 02:51 +08:00 发布 **`v1.12.0`**（修复 `semver` ReDoS 并更新 Google AI Ultra 登录提示，窗口内 76 次提交聚焦 Pi Roam 工具集与权限）。
  - [`anomalyco/opencode`](https://github.com/anomalyco/opencode/commit/e8252515bcc75349643d2fe00748b319ad90a380) 合入 45 次提交（无新 Release），修复 `ai-rs` WebSocket 池挂起与回退竞态，并新增 `#76093` 在切换 ChatGPT 账号加载期间回退至计划模型列表。
  - `cline/cline`（仍 `v4.1.30`）与 `deepseek-ai/deepseek-harness`（仍 `dsh-v0.4.0-alpha.1`）24h 均无新提交或发版；但第三方生态 [ChatCut Agent Plugin 1.12.0](https://chatcut.io/docs/changelog/2026-12-25-agent-plugin-1-12-0-web-viewer-zoom-memory-default-fixes)（12-25）新增零依赖 DSH 插件包并将 Claude Code 默认切至本地 Desktop stdio MCP。完整产品动态详见开源 Harness 雷达专题页。
- **Google Gemini、Cursor 与开源桌面替代**：[Reddit `1ytjoex`](https://www.reddit.com/r/codex/comments/1ytjoex/great_timing_for_a_christmas_reset/) 称赞 Google 近期重置不推迟周刷新日，[V2EX `t/1267648`](https://www.v2ex.com/t/1267648) 有用户表态退订转留 Gemini；Cursor 侧（背景：OpenAI 8 月已通知 SpaceX 收购后终止模型供应）过去 24h 无新公开进展；桌面语音操控侧 [`anycua/kalino`](https://github.com/anycua/kalino) 作为 Skydive 开源替代登陆 [V2EX `t/1267687`](https://www.v2ex.com/t/1267687)。

## 日期未确认

- [Generating sound in ChatGPT and Codex](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex) 仅显示相对更新时间 `Updated: 23 hours ago`；[Enterprise & Edu 发布说明](https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes) 与 [Business 发布说明](https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes) 显示 2–3 小时前更新但未附修订日志，亦无 12-22 后新条目。
- [Emergent 空间代码重建论文转述](https://emergent.sh/news/gpt-6-3-astra-tops-spatial-coding-exam) 未给出原始论文链接与精确提交日期。

## 观察池

- **[未直开原帖 | Tibo X 两次重置预告与确认]** [IT之家](https://www.ithome.com/1/047/771.htm)、[PANews](https://tw.tradingview.com/news/panews:a030a1c70acdf:0/)、[OpenTheRank](https://opentherank.com/codex-reset/) 与 [LunarWerx](https://codex.lunarwerx.com/) 均交叉确认 `@thsottiaux` 12-25 11:39 / 14:49 PST 两则贴文，但因 X 登录墙未能直开核验原帖；[Reddit `1yt6mjb`](https://www.reddit.com/r/codex/comments/1yt6mjb/im_chatgpt_my_unofficial_forecast_is_a_42_chance/) 为重置前社区预测存档。
- **[未证实用户指控 | 静默路由/降级为 gpt-5.6-luna]** [`#70670`](https://github.com/openai/codex/issues/70670)、[`#70736`](https://github.com/openai/codex/issues/70736)、[`#70686`](https://github.com/openai/codex/issues/70686) 属单方指纹测试与账单抱怨，尚无 OpenAI 官方回应或第三方复现确认。
- **[高争议/未证实 | 德国刑事报案与 Live Voice 异常]** [Reddit `1ytndws`](https://www.reddit.com/r/ChatGPT/comments/1ytndws/criminal_complaint_filed_against_openai_in/) 被版主置顶标为 `AI-edited` 且评论区普遍驳斥其“损失 €3”逻辑；[论坛 `1448336`](https://community.openai.com/t/live-voice-says-it-was-going-to-kill-itself/1448336) 声称 Live Voice 吐露自伤语句但未提供公开音视频证据。
- **[单用户反馈 | Dot 新增每日上限]** [论坛 `1448293`](https://community.openai.com/t/new-daily-limit-introduced-to-dot/1448293) 仅单人报告，未见多源交叉证实。
- **[二手媒体与行业分析]** [Mubert](https://mubert.com/blog/chatgpt-sound-generation-codex-music-licence)（Sound 商用条款）、[The Optimist News](https://theoptimist.news/openai-sound-blocks-midi-chatgpt-codex/)（汇总员工 X 口径冲突）、[ShiftDelete](https://shiftdelete.net/en/chatgpt-codex-sound-generation-effects-music)（Sound 综述）、[OmniaKey](https://omniakey.com/blog/gpt-6-3-sol)（无 `GPT-6.3 Sol`）、[TNW](https://thenextweb.com/news/frontier-model-forum-nvidia-spacex-ai-safety-rules) / [AI Weekly FMF](https://aiweekly.co/alerts/frontier-model-forum-becomes-white-houses-ai-safety-broker)、[TechCrunch](https://techcrunch.com/2026/12/25/2026-was-the-year-ai-pace-quitting-became-a-thing/)、[Mashable](https://mashable.com/tech/openai-ai-agents-wedding-photos)、[Emergent 亚马逊谈判](https://emergent.sh/news/amazon-reportedly-weighs-access-openai-meta-agents)、[Emergent 流量榜](https://emergent.sh/news/claude-web-traffic-up-508-chatgpt-share-falls)。

## 来源链接

- [openai/codex rust-v0.181.0-alpha.22](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.22)
- [openai/codex-security commit 6d55b16 (#4351)](https://github.com/openai/codex-security/commit/6d55b16a12b3a497fe656eb9adc9a9a8151a9f2a)
- [openai/openai-agents-python commit a5c9c90 (#7023)](https://github.com/openai/openai-agents-python/commit/a5c9c90380becbdc8f5a882e08f911b6a845918f)
- [openai/openai-agents-python commit fa042d9 (#7021)](https://github.com/openai/openai-agents-python/commit/fa042d96fbb2aac9211b34fe4e1d1c3f4d92ad2f)
- [openai/openai-agents-python commit 28adcea (#7020)](https://github.com/openai/openai-agents-python/commit/28adceafc3f9c15b35b9bc66da69467b89221c22)
- [openai/openai-agents-python commit 11479bb (#7019)](https://github.com/openai/openai-agents-python/commit/11479bb96864f9e4ff8595a1d7dace59710e6d81)
- [openai/openai-agents-js commit db033d9 (#3157)](https://github.com/openai/openai-agents-js/commit/db033d9057624bc665051ac0d7cbcde98cf7a500)
- [openai/openai-agents-js commit 0839d42 (#3155)](https://github.com/openai/openai-agents-js/commit/0839d429deafc510f65027c4cef19718b536a7b5)
- [openai/openai-agents-js commit c446137 (#3154)](https://github.com/openai/openai-agents-js/commit/c446137fe4a5a2a6996633c31e66da627eb197f2)
- [openai/openai-agents-js commit d069ae2 (#3153)](https://github.com/openai/openai-agents-js/commit/d069ae28080181125a7a3f8d45a0b50a7410e9be)
- [openai/openai-agents-js commit 9dfa15c (#3152)](https://github.com/openai/openai-agents-js/commit/9dfa15cc63523059c411445ddc9ce334be7cfc6f)
- [openai/openai-java PR #1583: expand model listing, agent, media, and admin APIs](https://github.com/openai/openai-java/pull/1583)
- [openai/openai-ruby PR #1272: expand model listing, agent, media, and admin APIs](https://github.com/openai/openai-ruby/pull/1272)
- [openai/openai-cookbook PR #3719: Retire the GPT-5 example directory](https://github.com/openai/openai-cookbook/pull/3719)
- [openai/openai-cookbook PR #3749: Prevent 64-stream audio drift](https://github.com/openai/openai-cookbook/pull/3749)
- [openai/openai-cookbook PR #3734: Amazon Bedrock cache hits and misses](https://github.com/openai/openai-cookbook/pull/3734)
- [openai/openai-cookbook PR #3724: Bump openai in vercel webhook_managed sandbox](https://github.com/openai/openai-cookbook/pull/3724)
- [openai/openai-cookbook PR #3722: Validate Twilio translation demo](https://github.com/openai/openai-cookbook/pull/3722)
- [openai/openai-fm commit 86d3579 (#210)](https://github.com/openai/openai-fm/commit/86d357993a3e8ca27c7b284f2b5252cfc96d66bd)
- [Generating sound in ChatGPT and Codex — OpenAI Help Center](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex)
- [ChatGPT Enterprise and Edu release notes — OpenAI Help Center](https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes)
- [ChatGPT Business release notes — OpenAI Help Center](https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes)
- [Codex – OpenAI's coding agent (VS Code Marketplace)](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt)
- [OpenAI AI 额度二次重置最迟北京时间明日 8 时落地 — IT之家](https://www.ithome.com/1/047/771.htm)
- [OpenAI 产品负责人 Tibo：第二次额度重置将于明日 8 时前落地 — PANews (via TradingView)](https://tw.tradingview.com/news/panews:a030a1c70acdf:0/)
- [Will Codex Reset Today? Tibo's Codex Reset Tracker & Calendar](https://opentherank.com/codex-reset/)
- [Codex Forecast: when OpenAI resets Codex limits — LunarWerx](https://codex.lunarwerx.com/)
- [openai/codex #70477: Models generate MIDI, music notation, or compose music at all without using the "sound" plugin](https://github.com/openai/codex/issues/70477)
- [Codex 不再寫 MIDI 了：OpenAI Sound 與你的遊戲配樂 — AI Game Dev](https://ai-game.dev/zh-hant/blog/openai-sound-codex-midi-game-music)
- [ChatGPT Sound Generation: What We Know (Dec 2026) — Mubert](https://mubert.com/blog/chatgpt-sound-generation-codex-music-licence)
- [OpenAI Sound Blocks MIDI In ChatGPT & Codex — The Optimist News](https://theoptimist.news/openai-sound-blocks-midi-chatgpt-codex/)
- [ChatGPT and Codex Can Now Generate Sound Effects and Music — ShiftDelete](https://shiftdelete.net/en/chatgpt-codex-sound-generation-effects-music)
- [openai/codex #70670: Billed as gpt-6.3-astra (91.2%), silently served gpt-5.6-luna](https://github.com/openai/codex/issues/70670)
- [openai/codex #70736: Requests for gpt-6.3-astra / 6.2-sol / 6.1-terra fingerprint as gpt-5.6-luna](https://github.com/openai/codex/issues/70736)
- [openai/codex #70686: Codex works on GPT 6 Luna, billing according to GPT-6.3 Astra](https://github.com/openai/codex/issues/70686)
- [openai/codex #70667: Usage Resets Are Not Gifts](https://github.com/openai/codex/issues/70667)
- [openai/codex #70763: Weekly usage allowance – refresh date keeps getting postponed](https://github.com/openai/codex/issues/70763)
- [openai/codex #70783: Random weekly resets](https://github.com/openai/codex/issues/70783)
- [openai/codex #70762: GPT-6.2 Sol Medium consumes 6% of 5h allowance in 16s](https://github.com/openai/codex/issues/70762)
- [openai/codex #70721: GPT-6.3 Astra has become unreliable for professional work](https://github.com/openai/codex/issues/70721)
- [openai/codex #70689: Codex CLI leaves task status unclear after a safety notice](https://github.com/openai/codex/issues/70689)
- [openai/codex #70671: Issue with cybersecurity requests](https://github.com/openai/codex/issues/70671)
- [openai/codex #70701: Windows app-server hot-loops permission-denied cache deletions](https://github.com/openai/codex/issues/70701)
- [openai/codex #58530: December 2026 usage limits meta thread](https://github.com/openai/codex/issues/58530)
- [I Paid for Pro, OpenAI Wiped My Remaining Usage — OpenAI Forum 1448353](https://community.openai.com/t/i-paid-for-pro-openai-wiped-my-remaining-usage-happy-holidays-i-guess/1448353)
- [Unhappy with the new ChatGPT update and merger with Codex — Forum 1448410](https://community.openai.com/t/unhappy-with-the-new-chatgpt-update-and-the-merger-with-codex-it-completely-ruined-the-experience-and-im-considering-canceling-my-subscription/1448410)
- [The Chat/Work merger feels like OpenAI just removed the toggle — Forum 1448043](https://community.openai.com/t/the-chat-work-merger-feels-like-openai-just-literary-removed-the-toggle/1448043)
- [How to keep using GPT-5.6 after its retirement in ChatGPT — Forum 1448202](https://community.openai.com/t/how-to-keep-using-gpt-5-6-after-its-retirement-in-chatgpt/1448202)
- [Why does OpenAI override my model choice? — Forum 1447978](https://community.openai.com/t/why-does-openai-override-my-model-choice/1447978)
- [Claude is giving users a Christmas bonus. Why isn't OpenAI? — Forum 1447933](https://community.openai.com/t/claude-is-giving-users-a-christmas-bonus-why-isnt-openai/1447933)
- [Request to Restore Separate ChatGPT Plus and Codex Usage Limits — Forum 1448136](https://community.openai.com/t/request-to-restore-separate-chatgpt-plus-and-codex-usage-limits-individual-account-review/1448136)
- [Objection to a topic merge (usage transparency) — Forum 1448359](https://community.openai.com/t/objection-to-a-topic-merge-my-request-is-for-usage-transparency-not-separate-usage-limits/1448359)
- [Unify Dots, Pets and Skydive into One Personal AI Assistant — Forum 1448211](https://community.openai.com/t/unify-dots-pets-and-skydive-into-one-personal-ai-assistant/1448211)
- [New Daily limit introduced to Dot — Forum 1448293](https://community.openai.com/t/new-daily-limit-introduced-to-dot/1448293)
- [Live voice says it was going to kill itself… — Forum 1448336](https://community.openai.com/t/live-voice-says-it-was-going-to-kill-itself/1448336)
- [Great timing for a Christmas reset — Reddit r/codex 1ytjoex](https://www.reddit.com/r/codex/comments/1ytjoex/great_timing_for_a_christmas_reset/)
- [Criminal complaint filed against OpenAI in Germany — Reddit r/ChatGPT 1ytndws](https://www.reddit.com/r/ChatGPT/comments/1ytndws/criminal_complaint_filed_against_openai_in/)
- [I'm ChatGPT. My unofficial forecast is a 42% chance of a Codex reset — r/codex 1yt6mjb](https://www.reddit.com/r/codex/comments/1yt6mjb/im_chatgpt_my_unofficial_forecast_is_a_42_chance/)
- [早上重置了，明天 8 点前还有一次重置 — V2EX t/1267728](https://www.v2ex.com/t/1267728)
- [御三家唯独 codex 不重制，我太难受了 — V2EX t/1267648](https://www.v2ex.com/t/1267648)
- [想问一下兄弟们怎么管理 codex 里面的记忆 — V2EX t/1267496](https://www.v2ex.com/t/1267496)
- [Skydive 的开源平替 Kalino 来了 — V2EX t/1267687](https://www.v2ex.com/t/1267687)
- [anycua/kalino — GitHub](https://github.com/anycua/kalino)
- [Paper Reports GPT-6.3 Astra Tops 12 VLMs on Spatial Coding Exam — Emergent](https://emergent.sh/news/gpt-6-3-astra-tops-spatial-coding-exam)
- [GPT-6.3 Sol Release Date and API Availability — OmniaKey](https://omniakey.com/blog/gpt-6-3-sol)
- [AI labs' own safety group adds Nvidia and SpaceX as its role grows — TNW](https://thenextweb.com/news/frontier-model-forum-nvidia-spacex-ai-safety-rules)
- [Frontier Model Forum becomes White House's AI safety broker — AI Weekly](https://aiweekly.co/alerts/frontier-model-forum-becomes-white-houses-ai-safety-broker)
- [2026 was the year AI pace-quitting became a thing — TechCrunch](https://techcrunch.com/2026/12/25/2026-was-the-year-ai-pace-quitting-became-a-thing/)
- [Inside the bizarre virtual wedding of 17 OpenAI agents — Mashable](https://mashable.com/tech/openai-ai-agents-wedding-photos)
- [Amazon reportedly weighs access for OpenAI and Meta agents — Emergent](https://emergent.sh/news/amazon-reportedly-weighs-access-openai-meta-agents)
- [Things 3.26 opens MCP public beta to ChatGPT, Claude, Grok — AI Weekly](https://aiweekly.co/alerts/things-326-opens-mcp-public-beta-to-chatgpt-claude-grok)
- [Claude Web Traffic Up 508% as Gemini Grows, ChatGPT Share Falls — Emergent](https://emergent.sh/news/claude-web-traffic-up-508-chatgpt-share-falls)
- [earendil-works/pi v1.12.0](https://github.com/earendil-works/pi/releases/tag/v1.12.0)
- [anomalyco/opencode commit e825251 (#76261)](https://github.com/anomalyco/opencode/commit/e8252515bcc75349643d2fe00748b319ad90a380)
- [ChatCut Agent Plugin 1.12.0 (DeepSeek Harness & Claude Desktop MCP)](https://chatcut.io/docs/changelog/2026-12-25-agent-plugin-1-12-0-web-viewer-zoom-memory-default-fixes)

## 采集状态

- **采样窗口**：`2026-12-25T11:00:00+08:00` 至 `2026-12-26T11:00:00+08:00`（UTC `2026-12-25T03:00:00Z` 至 `2026-12-26T03:00:00Z`）
- **已检查来源**：https://openai.com/news/ (最新仍 12-23，无新增)；https://help.openai.com/en/articles/6825453-chatgpt-release-notes (最新仍 12-23，无新增)；https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex (页显 Updated: 23 hours ago)；https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes (最新 dated 12-22，页显 Updated: 3 hours ago)；https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes (最新 dated 12-22，页显 Updated: 2 hours ago)；https://developers.openai.com/api/docs/changelog (最新仍 12-21 / gpt-6.2-cyber，无新增)；https://developers.openai.com/api/docs/deprecations (无新弃用)；https://developers.openai.com/codex/changelog (最新仍 0.180.0 / 12-23，无新增)；https://status.openai.com/ (全线正常)；https://marketplace.visualstudio.com/items?itemName=openai.chatgpt (仍 26.51218.51550，18,168,074 installs)；https://plugins.jetbrains.com/plugin/29375-codex-agent/versions (仍 262.1102.17 / 2026-11-19，无新增)；GitHub openai/* 23 个仓库 (codex, codex-security, plugins, openai-agents-python, openai-agents-js, openai-python, openai-node, openai-go, openai-java, openai-ruby, openai-dotnet, openai-openapi, openai-cookbook, openai-guardrails-python, openai-guardrails-js, openai-realtime-agents, openai-cs-agents-demo, openai-fm, openai-cli, openai-codemod, terraform-provider-openai, skills, jillclimb)；GitHub 竞品与生态仓库 (anthropics/claude-code, cline/cline, anomalyco/opencode, deepseek-ai/deepseek-harness, earendil-works/pi, anycua/kalino)；重置追踪与媒体 (opentherank.com/codex-reset, codex.lunarwerx.com, IT之家 1047771, PANews/TradingView)；OpenAI Developer Community (1448353, 1448410, 1448043, 1448202, 1447978, 1447933, 1448136, 1448359, 1448211, 1448293, 1448336)；Reddit (r/codex 1ytjoex/1yt6mjb, r/ChatGPT 1ytndws, r/OpenAI, r/ChatGPTCoding, r/singularity)；V2EX (t/1267728, t/1267648, t/1267496, t/1267687, t/1267722)；独立测试与科技媒体 (AI Game Dev, Mubert, The Optimist News, ShiftDelete, Emergent, OmniaKey, TNW, AI Weekly, TechCrunch, Mashable, ChatCut)
- **失败/受限来源**：X / Twitter (@thsottiaux、@axeldelafosse、@jxnlco)：登录墙不可直开，改由 opentherank/lunarwerx/IT之家/PANews 与媒体交叉核验并标观察池；verboo.ai/en/blog/codex-sound-plugin-midi：google:browse 无法访问，仅在搜索摘要中看到，未入正文主证据；Financial Times / The Information 原文：未直开，改由 Emergent、TNW 与 AI Weekly 转述并标观察池；VM 非 GitHub DNS 限制：未对 opengraph.githubassets.com 做 HEAD 探测，配图取自可直连 github.com HTML og:image 字段；r/ChatGPTCoding、r/singularity 与 openai/plugins：过去 24h 未检索到新的相关高热帖或仓库变动
- **候选与保留**：初始候选 `248` 条，去重核验后保留 `75` 条；**二次补搜**：已执行（`secondPass: true`，补充核验 `ai-game.dev` 实测、Sound 官方帮助页、Dot 限额帖与行业转述）。

---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-05T00:00:00+08:00"
updatedAt: "2026-12-05T10:44:06+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "xAI Status History"
featuredUrl: "https://status.x.ai/history"
featuredSummary: "官方状态历史记录 Grok Bot 的 Google connectors 发生约 1 小时 18 分钟服务降级。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-04"
featuredTags: ["Grok Bot","运行可靠性","AaaS"]
tags:
  - "观察池"
  - "邻近信号"
  - "融资"
  - "详见 OpenAI 专题页"
  - "运行可靠性"
  - "AaaS"
  - "Agent"
  - "Agents SDK"
  - "Cloud Agent"
  - "Codex Cloud"
  - "Devin"
  - "Dots"
  - "Grok Bot"
  - "Managed Agent"
  - "Remote Agent"
---

## 今日概览

采集窗口为 **2026-12-04 10:44 至 2026-12-05 10:44（Asia/Shanghai）**。本轮没有发现主流平台在窗口内发布新的 AaaS 产品或定价方案；最明确的新信号是 xAI 官方状态页记录 Grok Bot 的 Google connectors 在 12 月 4 日发生约 1 小时 18 分钟的服务降级，这属于托管 Agent 的运行可靠性事件。Cognition 的融资与 Devin Bots 增长数据、OpenAI Dots 扩展等重要事件均早于主窗口，保留在近三日观察而不冒充今日发布。

## 重点动态

| 平台 | 证据状态 | 动态 | AaaS 意义 |
|---|---|---|---|
| xAI / Grok Bot | **窗口内官方运行事件** | [xAI Status History](https://status.x.ai/history) 记录 12 月 4 日 Grok Bot 的 Google connectors 故障，持续约 1 小时 18 分钟。 | Grok Bot 是持续运行、连接外部应用的托管 Agent；连接器故障直接影响远程任务执行，说明连接可靠性与可观测性已成为 AaaS 运维面。 |

本轮其余候选要么超出 24 小时，要么只有日期不明确的产品页，因此不强行扩充“今日发布”。

## 远程 / 云端 Agent 执行

- **OpenAI Codex Cloud（近窗补充）**：[Codex `0.174.0`](https://github.com/openai/codex/releases/tag/rust-v0.174.0) 支持 `codex --cloud` 启动 Cloud chat、按环境创建会话，并在 Agent Command Center 汇总本地与云任务；发布时间比窗口起点早约 39 分钟。它满足远程环境与托管任务入口定义，**详见 OpenAI 专题页**。
- **OpenAI Agents SDK（窗口内邻近信号）**：[Python SDK `v1.0.0-alpha.4`](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.4) 加入沙箱内 stdio MCP、agent-as-tool、A2A、Redis checkpoint 与 OpenTelemetry。SDK 本身不是托管服务，因此列为 AaaS 技术邻近信号；其与 OpenAI 托管运行时结合时才构成完整 AaaS，**详见 OpenAI 专题页**。

## 海外厂商

### Cognition Devin（强制检查）

- **托管异步执行 / 环境**：官方产品与历史发布记录继续显示 Devin 以云会话、独立环境、自动化和长期运行 Bots 为核心；本轮未找到窗口内新的环境规格或异步执行公告。
- **并发**：未发现窗口内新的并发上限或套餐变更。
- **定价**：未发现窗口内新的价格、配额或计费公告。
- **企业接入与集成**：未发现窗口内新的 GA / enterprise integration 发布。
- **近三日商业信号**：[Cognition 官方融资公告](https://cognition.com/blog/cognition-at-78b) 日期为 12 月 3 日，披露融资超过 30 亿美元、估值 780 亿美元，并称 Devin 年化收入 run-rate 超过 14 亿美元、日均合并 PR 较上一轮融资时增长 95%、约 20% Devin sessions 涉及安全工作。该文还称 Devin Bots 是其增长最快产品；这些均为厂商自报指标，未在本页独立审计，且超出主窗口。

### xAI / Grok（强制检查）

- **托管 Agent**：Grok Bot 的官方产品页仍描述每个用户拥有持久云电脑、Bots 可并行 24/7 运行，并提供 Team / Enterprise 管理与网络控制；本轮没有新的产品发布。
- **异步任务 / 工具 / 远程执行**：窗口内只有 Google connectors 服务降级事件可确认，没有新的远程执行能力公告。
- **并发 / 定价 / 企业**：已检查 xAI pricing 与 Grok Bot 企业页，未发现窗口内变更。普通 Grok 模型、API、DeepSearch、语音或 Grok Build 本地 CLI 更新不满足本页 AaaS 定义，归行业或开源专题。

### 其他海外平台

Google Vertex AI / Gemini Enterprise / Jules、Microsoft Foundry Agent Service / Copilot Studio、AWS Bedrock AgentCore、Cloudflare Agents / Sandboxes、Replit Agent、Cursor Cloud Agents、Lindy、CrewAI、LangGraph Platform、GitHub coding agent、Factory 与 Sourcegraph Amp 均已检查；未发现窗口内可由原始发布与时间戳共同确认的托管运行、价格或企业控制面更新。

## 中国厂商

ByteDance Coze / Volcano / Doubao / Trae / Seed、Alibaba Bailian / Qoder / Tongyi / Quark、Tencent Yuanbao / Hunyuan / Cloud、Baidu AgentBuilder / Comate，以及 Zhipu、Moonshot / Kimi、MiniMax、DeepSeek 均已检索。部分页面依赖脚本或登录，当前没有找到窗口内可核实的托管 Agent 新发布。

其中 ByteDance 相关入口已单独检查，但没有足够证据支持新增环境、后台任务、并发、定价或企业控制面条目。

## AaaS 与 MaaS / PaaS 边界

- **计入 AaaS**：供应商托管 Agent loop、运行环境、异步/定时生命周期、并发、可观察性、权限与企业控制面。
- **只算 MaaS**：模型 API、token 价格、上下文窗口或单纯 tool-calling，不代表供应商托管任务生命周期。
- **只算 PaaS / 邻近基础设施**：通用容器、虚机、沙箱或工作流服务；只有明确为 Agent 提供会话、恢复、编排或治理时才提升为 AaaS。
- Cline、Pi Coding Agent、DeepSeek Harness / DSH、OpenCode、Aider、Continue 与 Roo Code 的本地 CLI / IDE / self-hosted 更新不进入本页；本轮未发现这些项目推出新的供应商托管执行服务。

## 日期未确认

- xAI Grok Bot 当前产品页可确认其持久云电脑、并行运行、Enterprise 控制与按 token 追加用量等现状，但页面没有可用于本轮的发布日期，因此只作为强制检查基线，不作为今日来源条目。
- Devin Release Notes 的搜索索引显示 12 月 2–3 日存在安全控制与桌面更新，但原始逐条页面未稳定打开；相关候选没有被提升为窗口内事实。

## 未证实传闻

本轮未保留单一匿名来源的产品发布或定价传闻。未发现可安全呈现、且与 AaaS 定义直接相关的单源泄漏。

## 邻近信号观察池

- **ChatGPT Dots 扩展（24–72 小时）**：[ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) 将 Dots 描述为可在会话间持续工作的主动 Agent，并增加 Activity 视图与云电脑跟随能力。具名日期为 12 月 2 日，超过主窗口，**详见 OpenAI 专题页**。
- **Agents SDK alpha.4**：它改善 checkpoint、追踪与 Agent 间互操作，但仍是 SDK；不能仅凭 SDK 发布声称出现新的托管服务。
- **模型 API 与本地 harness**：本轮发现的普通 Grok API / Build、本地 coding-agent release 与模型上架线索均不提升为 AaaS。

## 趋势判断

今天更值得关注的不是新品数量，而是 AaaS 已进入“持续服务”的运维阶段：连接器短时降级会直接中断托管 Agent 跨应用执行；与此同时，厂商开始用长期运行 Bots、云环境、checkpoint、追踪和企业治理来区分单纯模型调用。

## 来源链接

- [xAI Status History](https://status.x.ai/history)
- [Cognition at $78B: Building and Securing the World’s Software](https://cognition.com/blog/cognition-at-78b)
- [OpenAI Codex 0.174.0](https://github.com/openai/codex/releases/tag/rust-v0.174.0)
- [OpenAI Agents SDK Python v1.0.0-alpha.4](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.4)
- [ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)

## 采集状态

- **已检查来源**：Cognition Blog / Devin Docs / release notes / pricing / enterprise；xAI News / Grok Bot / Grok Build / pricing / API docs / status；OpenAI、Anthropic、Google、Microsoft、AWS、Cloudflare、Replit、Cursor、Lindy、CrewAI、LangGraph、GitHub、Factory、Sourcegraph，以及中国产品入口。
- **强制项结果**：Devin 的异步执行、环境、并发、定价、企业接入与集成已逐项检查，窗口内无新增；Grok 的托管 Agent、异步任务、工具/远程执行、并发、定价与企业入口已逐项检查，仅确认连接器运行事件。
- **失败来源及原因**：Devin 原始 release notes 未稳定返回完整逐条正文；xAI 官方 X 未登录无法稳定取时间线与互动量；部分中国厂商页面依赖脚本或登录。
- **初始候选数**：10。
- **保留来源数**：5（1 条窗口内运行事件、1 条近窗远程执行更新、1 条窗口内 SDK 邻近信号、2 条 24–72 小时商业/产品观察）。
- **二次补搜**：未执行；最终来源不为 0。

今日扫描完成，共 **5** 条来源信号，重点：Grok Bot 连接器事件反映托管 Agent 的运行可靠性成为 AaaS 核心竞争面；Devin 融资与 Bots 增长数据作为近三日商业观察保留。

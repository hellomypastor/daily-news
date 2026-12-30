---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-30T00:00:00+08:00"
updatedAt: "2026-12-30T11:06:26+08:00"
description: "托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredTitle: "OpenSandbox release-1.3.2-rc.4"
featuredUrl: "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.4"
featuredSummary: "落地可选 Credential Vault AES-256-GCM 三路 AAD 信封加密、VAULT_IMPORT 回滚与 Docker Subpath 挂载修复。 托管 Agent、远程异步执行平台及其商业化与生态动态。"
featuredPublishedAt: "2026-12-29 19:04 +08:00"
featuredTags: ["AaaS","OpenSandbox","Sandbox","Security","Release"]
featuredImage: "https://opengraph.githubassets.com/16558bba3fb9926c97c4db39b00d589a09dc4ee55ccb41940607e47a4eb96b25/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.4"
featuredImageAlt: "opensandbox-group/OpenSandbox release-1.3.2-rc.4 GitHub Release 社交预览图"
featuredImageCaption: "图片来源：GitHub Release（opensandbox-group/OpenSandbox release-1.3.2-rc.4，2026-12-29）"
tags:
  - "360"
  - "观察池"
  - "日期未确认"
  - "AaaS"
  - "Agent"
  - "AgentCore"
  - "Alibaba"
  - "Alipay"
  - "Ant Group"
  - "Audit"
  - "AWS"
  - "Billing"
  - "ByteDance"
  - "Checkpoint"
  - "China"
  - "Cloud Agent"
  - "Concurrency"
  - "Cua"
  - "Dify"
  - "E2B"
  - "Finance"
  - "Governance"
  - "Grok"
  - "HarnessRouter"
  - "Hatchet"
  - "HITL"
  - "IBM"
  - "Identity"
  - "LangGraph"
  - "LobeHub"
  - "Managed Agent"
  - "MCP"
  - "MiniMax"
  - "Modal"
  - "OpenAI"
  - "OpenSandbox"
  - "Perplexity"
  - "Qwen"
  - "Release"
  - "Reliability"
  - "Sandbox"
  - "Science"
  - "Security"
  - "SPACE"
  - "Storage"
  - "Tencent"
  - "Vercel"
  - "Volcengine"
  - "WorkBuddy"
  - "Workflow"
  - "xAI"
  - "YC"
---

## 今日概览

主窗口：`2026-12-29 11:00` – `2026-12-30 11:00 +08:00`（UTC `2026-12-29T03:00:00Z` – `2026-12-30T03:00:00Z`）。过去 24 小时 AaaS（托管/远程执行 Agent 平台）焦点集中于**无人值守机器身份治理（AWS AgentCore M2M OAuth 2.0）、沙箱静态凭证加密与边界加固（OpenSandbox `1.3.2-rc.4` + `#4325/#4358/#4359`、E2B 磁盘持久性、Modal 令牌轮换），以及国内企业级 AaaS 的规模化商用与安全防御潮（腾讯 WorkBuddy 金融单应用破 6,200 万调用、火山引擎安全运营智能体与 `OpenViking #10132`、360 全自动防御体系与蚂蚁“灵光”接入支付宝）**。

> **必查厂商声明**：**Cognition Devin** 官方发布页、桌面/CLI changelog、博客与 `CognitionAI` GitHub 在本窗口**无新增**（最新仍停于 `12-23`/`12-25`）。**xAI / Grok** 确认发布 **`Grok Build 2.0.31`**（容量错误自动退避重试），同时论坛员工确认两项云端 Bot 计费显示缺陷。

## 核心头条

1. **AWS AgentCore 发布两篇无人值守身份与资产复用详文**（`2026-12-29`）：[`No human, no browser, no problem`](https://aws.amazon.com/blogs/machine-learning/no-human-no-browser-no-problem-governed-model-access-with-amazon-bedrock-agentcore/) 以 OAuth 2.0 `client_credentials` + `aws:CalledVia` 让容器内 Claude Code **零 Bedrock IAM 权限**且防 bash 直读密钥；[`Reuse Layer`](https://aws.amazon.com/blogs/machine-learning/reuse-layer-what-compounds-when-ai-engineers-leave-the-room/) 披露 API 层授权 + MCP 暴露 100+ 复用资产经验。
2. **腾讯 WorkBuddy 金融商用放量**（`2026-12-29`）：[`证券日报`](http://m.zqrb.cn/jrjg/zh/2026-12-29/A1798533407588.html) 报道易方达、中信建投、广发证券等近百家机构上线品牌化“Buddy 应用”（封装专家/Skills/MCP），通达信单应用 3 个月破 **6,200 万调用、30 万新增用户**。
3. **`OpenSandbox 1.3.2-rc.4` 与 4 项安全/竞态修复**（`2026-12-29`）：落地可选 Credential Vault `AES-256-GCM` 三路 AAD 信封加密与 `VAULT_IMPORT` 失败回滚，修复 Docker 挂载逃逸（`GHSA-c6x9-72gm-2jx9` 待公开顾问页）及 DNS 端口越界等 4 个 PR。

## 远程 / 云端 Agent 执行与沙箱运行时

| 平台 | 标题 / 变更 | 时间（+08:00） | AaaS 含义与要点 | 链接 |
| --- | --- | --- | --- | --- |
| OpenSandbox | `release-1.3.2-rc.4` + `#4325` / `#4359` / `#4358` | `2026-12-29 19:04`–`22:54` | Credential Vault 静态信封加密；[`#4325`](https://github.com/opensandbox-group/OpenSandbox/pull/4325) 收紧 `dns+nft` 非 853 端口越界；[`#4358`](https://github.com/opensandbox-group/OpenSandbox/pull/4358) 修 `Paused` 早报引发 checkpoint 竞态；[`#4359`](https://github.com/opensandbox-group/OpenSandbox/pull/4359) 防 FIFO 阻塞。 | https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.4 |
| E2B | `runtime` 3 项磁盘持久性与在线扩容提交 | `2026-12-30 09:22` | `70b7188` 允许保留未写全磁盘的沙箱防失状态；`c9cd754` 支持挂载态在线扩容；`181b629` 显式报错 sealed cache 折叠失败。 | https://github.com/e2b-dev/runtime/commit/70b7188b61e5d25df7e27eeeee8b17af9a90200b |
| Modal | 内部 API 暴露服务用户令牌轮换 | `2026-12-30 03:54` | 支持无人值守托管任务的服务身份轮换与退役标记。 | https://github.com/modal-labs/modal-client/commit/3aeb0a20c5f4b58b43df8400ca1edccf6dd675df |
| Vercel | `eve@1.31.0` & `@eve/self-improvement@0.10.0` | `2026-12-30 09:50` | 统一可恢复子会话委托工具并保持 pre-1.28 滚动升级兼容（详见开源专题页）。 | https://github.com/vercel/eve/releases/tag/eve%401.31.0 |
| Hatchet (YC W24) | `py/2.3.2` & `rb/0.15.2` | `2026-12-30 07:39` / `08:59` | 消除引擎 ack 丢失被捕获后的重放死锁，改显式抛错重试（详见开源/YC 专题页）。 | https://github.com/hatchet-dev/hatchet/releases/tag/py/2.3.2 |
| LangGraph | `checkpointpostgres==3.3.1` | `2026-12-29 13:17` | 支持裁剪 `DeltaChannel` 线程，控制长程托管会话 Postgres 膨胀（详见开源专题页）。 | https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1 |
| HarnessRouter (YC S23) | `v0.47.9`–`v0.47.13` | `2026-12-30 01:03`–`09:46` | 修复多组织限额队头阻塞、Responses API 失败归类、断流内存回收与环境连续构建竞态。 | https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.47.13 |
| Cua (YC) | `cua-spaces-v0.46.44`（24h 38 版） | `2026-12-30 10:59` | 强化秘密隔离、丢弃迟到响应并干净升级/卸载（详见 YC 专题页）。 | https://github.com/trycua/cua/releases/tag/cua-spaces-v0.46.44 |
| Perplexity SPACE | `PR #3937` & `#3907` | `12-29 13:11` / `12-30 05:55` | 将留存文件系统删除 6h 冷却改为可配置；SSH relay 关闭前补发 WS close frame。 | https://github.com/perplexityai/SPACE/pull/3937 |

<figure class="source-image">
  <a href="https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.4"><img src="https://opengraph.githubassets.com/16558bba3fb9926c97c4db39b00d589a09dc4ee55ccb41940607e47a4eb96b25/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.4" alt="opensandbox-group/OpenSandbox release-1.3.2-rc.4 GitHub Release 社交预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.4">图片来源：GitHub Release（opensandbox-group/OpenSandbox release-1.3.2-rc.4，2026-12-29）</a></figcaption>
</figure>

## 海外厂商

- **xAI / Grok（必查项新增）**：[`Grok Build 2.0.31`](https://grok.com/product/build/changelog)（`12-29`）遇临时容量错误自动等待重试；社区论坛 [`#181542`](https://forum.cursor.com/t/three-usage-tracking-bugs-in-the-grok-iphone-app-2/181542) 员工确认周配额误算 Bugbot 及 iPhone 漏显 on-demand 费用缺陷（另有 `#181553` 多空间绑定异常）。
- **OpenAI Agents SDK（交叉引用 OpenAI 专题页）**：[`python#6909`](https://github.com/openai/openai-agents-python/pull/6909) E2B 沙箱显式回收、`#7110` 审批暂停写入恢复、`#7111` 并发 Codex 会话去重与 `js#3227` 共享沙箱内存死锁修复（详见 OpenAI 专题页）。
- **LobeHub**：[`#26241`](https://github.com/lobehub/lobehub/pull/26241) 为直连运行加服务端 Redis FIFO 并发排队、`#26248` 托管云设备断连自愈看门狗、`#26270` Go 引擎计费校准。
- **Dify**：[`#49870`](https://github.com/langgenius/dify/pull/49870) 新增模型凭证 allowlist 审计日志并收紧脱敏，`#49871` 打通 Agent 反向调用父子关联。

## 中国厂商（重点：字节跳动）

- **字节跳动 / `deer-flow`（重点）**：[`#10013`](https://github.com/bytedance/deer-flow/pull/10013) 将审批人修改后的参数差异回传模型与评估器防幻觉；`#9872` 托管 Worker 跟进引入稳定重试 ID；`#9400` 增量推送 artifact handle（详见开源专题页）。
- **字节跳动 / 火山引擎 `OpenViking`（重点）**：[`#10132`（破坏性安全修复）](https://github.com/volcengine/OpenViking/pull/10132) 修复未配管理密钥时任意认证用户均可篡改账户共享 upstream 与 profile 的 fail-open 漏洞。
- **字节跳动 / 火山引擎安全运营智能体（重点）**：[`北京商报 / 东方财富`](https://emwap.eastmoney.com/a/202612293967227277.html)（`12-29`）报道免费开放三项 AI 安全服务（漏洞发现验证、暴露面梳理、攻击排查止损）。
- **腾讯 WorkBuddy**：近百家金融机构上线“Buddy 应用”（见核心头条）。
- **阿里云 / `qwen-code`**：[`v0.34.1-preview.0`](https://github.com/QwenLM/qwen-code/releases/tag/v0.34.1-preview.0) 集成授权 Git 发现与闲置 Worker 回收；`#23118` 提交跨 Workspace 委托**设计文档**（尚未实现）。
- **360 集团**：[`量子位`](https://www.qbitai.com/2026/12/520070.html)（`12-29 17:43 +08:00`）报道推出“图龙锋/破阵子/仪天阵”协同全自动防御智能体体系。
- **蚂蚁集团**：[`中国证券报`](https://jnzstatic.cs.com.cn/zzb/htmlInfo/141963.html)（`12-29`）确认“灵光”接入支付宝首页左滑入口，“阿宝”逐步升级。

## AaaS vs MaaS / PaaS 边界说明

- **排除出 AaaS 主榜**：`Grok 4.8` 传闻 / `Gemini` 月报属 **MaaS**；摩尔线程 S6000/T1000 属 **PaaS/IaaS**；`DSH 0.4.1-alpha.1`、`OpenCode v2.7.0` 与 `Pi`（自有 `Radius` relay）无厂商托管多租户控制面证据，归开源专题页。
- **交叉引用**：`OpenAI Agents SDK` 与 `Vercel Eve` / `OpenSandbox` 在本页仅聚焦其托管生命周期、隔离与并发控制语义（详见对应专题页）。

## 24–72h 新发现（未在昨日收录）

- **腾讯云「无境」AI 免费安全体检计划**（`2026-12-28`，[`品玩`](https://www.pingwest.com/w/321258)）：至 `2027-01-31` 限量 300 额度，厂商自报 1 小时完成深度渗透。
- **MiniMax 企业网络安全方案**（`12-28` 发布，`12-29` [`中国证券报`](https://www.cs.com.cn/ssgs/01/2026/12/29/detail_2026122910062785.html) 报道）。
- **火山引擎 × IBM 咨询备忘录**（`12-29 10:30`，[`电商派`](https://www.pai.com.cn/p/01mazsryee20ydkf40pvpz7p12) 转载，待官微核实）。
- **中国科大“灵境造物”科研智能体平台**（`12-29 07:54`，[`科技日报`](https://www.stdaily.com/web/gdxw/2026-12/29/content_637532.html)）。
- *(旧闻纠偏：部分文章提及 Anthropic 退役 `Dispatch`，经官网核实系 `2026-12-11` 旧动态。)*

## 日期未确认
- AWS ML Blog 两篇 `29 DEC 2026` 博文与 `Grok Build 2.0.31` 均无精确时分与时区；`forum.cursor.com#181542` 无时区标注；火山引擎安全运营智能体免费服务暂缺独立公告精确时分。

## 未证实传闻
- **`Grok 4.8` 预计 12-29 发布**（来源数：2 二手猜测，且属 MaaS 层，官方零发布）。
- **`OpenSandbox GHSA-c6x9-72gm-2jx9`**（来源数：1 官方 release 正文引用，但 GHSA API 返回 404 待公开）。

## 邻近信号观察池
- Anthropic 终止个人桌面 `Umber Finch` 测试（排除 Team/Enterprise/API，详见 Claude 专题页）；`CVE-2026-162071` 讯飞开源 `astron-rpa` 漏洞；`deepseek-harness#16954` Windows 本地环境变量事故（非托管 AaaS）。

## 趋势研判
托管 Agent 正经历三大收敛：**1）机器身份与零 IAM 权限网关化（AWS M2M + OpenViking fail-closed）；2）沙箱安全从进程隔离下沉至静态信封加密、DNS 端口与存储持久性；3）国内云与安全大厂以“安全运营智能体”和垂直行业应用市场（WorkBuddy）推进商业化落地。**

## 来源链接
- [AWS ML Blog: Governed model access with AgentCore](https://aws.amazon.com/blogs/machine-learning/no-human-no-browser-no-problem-governed-model-access-with-amazon-bedrock-agentcore/)
- [AWS ML Blog: Reuse Layer](https://aws.amazon.com/blogs/machine-learning/reuse-layer-what-compounds-when-ai-engineers-leave-the-room/)
- [证券日报：WorkBuddy 近百家金融机构接入](http://m.zqrb.cn/jrjg/zh/2026-12-29/A1798533407588.html)
- [OpenSandbox release-1.3.2-rc.4](https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.4)
- [OpenSandbox PR #4325](https://github.com/opensandbox-group/OpenSandbox/pull/4325)
- [OpenSandbox PR #4358](https://github.com/opensandbox-group/OpenSandbox/pull/4358)
- [OpenSandbox PR #4359](https://github.com/opensandbox-group/OpenSandbox/pull/4359)
- [e2b-dev/runtime commit 70b7188](https://github.com/e2b-dev/runtime/commit/70b7188b61e5d25df7e27eeeee8b17af9a90200b)
- [modal-labs/modal-client commit 3aeb0a20](https://github.com/modal-labs/modal-client/commit/3aeb0a20c5f4b58b43df8400ca1edccf6dd675df)
- [vercel/eve eve@1.31.0](https://github.com/vercel/eve/releases/tag/eve%401.31.0)
- [hatchet-dev/hatchet py/2.3.2](https://github.com/hatchet-dev/hatchet/releases/tag/py/2.3.2)
- [langchain-ai/langgraph checkpointpostgres==3.3.1](https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1)
- [HarnessRouter v0.47.13](https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.47.13)
- [trycua/cua cua-spaces-v0.46.44](https://github.com/trycua/cua/releases/tag/cua-spaces-v0.46.44)
- [perplexityai/SPACE PR #3937](https://github.com/perplexityai/SPACE/pull/3937)
- [Grok Build Changelog](https://grok.com/product/build/changelog)
- [Grok Forum #181542](https://forum.cursor.com/t/three-usage-tracking-bugs-in-the-grok-iphone-app-2/181542)
- [openai/openai-agents-python PR #6909](https://github.com/openai/openai-agents-python/pull/6909)
- [lobehub/lobehub PR #26241](https://github.com/lobehub/lobehub/pull/26241)
- [langgenius/dify PR #49870](https://github.com/langgenius/dify/pull/49870)
- [bytedance/deer-flow PR #10013](https://github.com/bytedance/deer-flow/pull/10013)
- [volcengine/OpenViking PR #10132](https://github.com/volcengine/OpenViking/pull/10132)
- [东方财富/北京商报：火山引擎免费安全服务](https://emwap.eastmoney.com/a/202612293967227277.html)
- [QwenLM/qwen-code v0.34.1-preview.0](https://github.com/QwenLM/qwen-code/releases/tag/v0.34.1-preview.0)
- [量子位：360 AI 全自动防御体系](https://www.qbitai.com/2026/12/520070.html)
- [中国证券报：蚂蚁“灵光”接入支付宝](https://jnzstatic.cs.com.cn/zzb/htmlInfo/141963.html)
- [品玩：腾讯云无境免费体检](https://www.pingwest.com/w/321258)
- [中国证券报：MiniMax 企业安全方案](https://www.cs.com.cn/ssgs/01/2026/12/29/detail_2026122910062785.html)
- [电商派：火山引擎 × IBM 合作](https://www.pai.com.cn/p/01mazsryee20ydkf40pvpz7p12)
- [科技日报：中科大“灵境造物”](https://www.stdaily.com/web/gdxw/2026-12/29/content_637532.html)

## 采集状态

- **已检查来源**：**Cognition Devin（必查）** 官方 release notes / desktop & CLI changelog / blog / `CognitionAI` GitHub（均无新增）；**xAI / Grok（必查）** Build/Bot/API changelog、status、`xai-org` 与论坛（确认 `Grok Build 2.0.31` 及两项计费缺陷）；海外 AWS/Anthropic/OpenAI/Google/Microsoft/OpenSandbox/E2B/Modal/Vercel/Hatchet/HarnessRouter/Cua/SPACE/LobeHub；中国 ByteDance/火山/腾讯/阿里/Dify/360/蚂蚁/MiniMax；7 款开源 Harness 云托管边界核查。
- **失败来源及原因**：`m.sohu.com` browse 受阻（改东方财富）；`GHSA-c6x9-72gm-2jx9` 与私有 `CognitionAI/devin*` 返回 404；Shell 外网仅限 `github.com`。
- **候选与保留**：初筛候选 **108** 条，去重保留 **30** 条来源。
- **二次补搜**：已执行（`secondPass: true`），完成 Devin/Grok 核验、AWS 两篇详文与国内媒体交叉核实。

今日扫描完成，共 30 条动态，重点：AWS AgentCore 无人值守 M2M 架构、腾讯 WorkBuddy 金融 6,200 万调用、`OpenSandbox 1.3.2-rc.4` 信封加密与 `OpenViking #10132` 权限修复。

---
title: "AaaS（Agent-as-a-Service）行业动态日报"
date: "2026-12-31T00:00:00+08:00"
updatedAt: "2026-12-31T11:06:00+08:00"
description: "腾讯云 AI Gateway 三网合一控制面、OpenSandbox 1.3.2 稳定版、AWS AgentCore/Quick 生产案例、Cloudflare agents@0.39.0 与 HarnessRouter /v1/mcp，字节海尔入驻豆包工作并推进 deer-flow/OpenViking。"
featuredTitle: "cloudflare/agents agents@0.39.0"
featuredUrl: "https://github.com/cloudflare/agents/releases/tag/agents%400.39.0"
featuredSummary: "支持 Pi 1.12、capnweb 0.13 与 Clef 2/Omni；同批 think@0.26.2 适配 computer 0.11、codemode@0.5.12 限制 24K 截断与结构化报错。 腾讯云 AI Gateway 三网合一控制面、OpenSandbox 1.3.2 稳定版、AWS AgentCore/Quick 生产案例、Cloudflare agents@0.39.0 与 HarnessRouter /v1/mcp，字节海尔入驻豆包工作并推进 deer-flow/OpenViking。"
featuredPublishedAt: "2026-12-30 22:50 +08:00"
featuredTags: ["AaaS","Cloudflare","Agents","Release"]
featuredImage: "https://opengraph.githubassets.com/fb1e8bd7be85f87358e54d0a6ac680dcada585325c77e6f7c963a1e60b109078/cloudflare/agents/releases/tag/agents%400.39.0"
featuredImageAlt: "cloudflare/agents agents@0.39.0 GitHub Release 社交预览图"
featuredImageCaption: "图片来源：GitHub Release（cloudflare/agents agents@0.39.0，2026-12-30）"
tags:
  - "360"
  - "观察池"
  - "日期未确认"
  - "A2A"
  - "AaaS"
  - "Agent"
  - "AgentCore"
  - "Agents"
  - "AI Gateway"
  - "Alibaba"
  - "AWS"
  - "AWS Quick"
  - "Baidu"
  - "Billing"
  - "ByteDance"
  - "China"
  - "Cloud Agent"
  - "Cloudflare"
  - "Community"
  - "Cua"
  - "Dify"
  - "Doubao"
  - "E2B"
  - "Ecosystem"
  - "Enterprise"
  - "Grok"
  - "HarnessRouter"
  - "Kingdee"
  - "LobeHub"
  - "M&A"
  - "Managed Agent"
  - "MCP"
  - "Modal"
  - "OpenAI"
  - "OpenSandbox"
  - "Performance"
  - "Perplexity"
  - "Qwen"
  - "Release"
  - "Reliability"
  - "Report"
  - "Sandbox"
  - "SDK"
  - "Security"
  - "SPACE"
  - "Storage"
  - "Tencent"
  - "Tencent Cloud"
  - "Vercel"
  - "Volcengine"
  - "WorkBuddy"
  - "Workflow"
  - "xAI"
  - "YC"
---

## 今日重点

主窗口：**2026-12-30 11:00 +08:00 至 2026-12-31 11:00 +08:00**（Asia/Shanghai）。三大主线落地：**腾讯云 AI Gateway 新版**合并 Model/MCP/Agent 三类网关并新增 AI Registry 与 KMS 托管密钥轮换；**OpenSandbox `release-1.3.2`** 从 `rc.4` 正式晋升稳定版；**AWS** 披露 Senpex（Bedrock AgentCore 托管 FastMCP）与 Dropbox（AWS Quick 全托管编排）两项生产案例。海外运行时端，**Cloudflare `agents@0.39.0`** 与 **HarnessRouter `/v1/mcp`** 密集迭代；中国端字节跳动在豆包工作、`deer-flow` 与 `OpenViking` 三线推进。

## 必查厂商：Cognition Devin 与 xAI / Grok

- **Cognition Devin（无新增）**：核查 `docs.devin.ai/release-notes`（停于 `12-23`）、`devin.ai/blog`（`12-21`）、桌面端 changelog（`12-25`）与 `CognitionAI` GitHub（最近推送 `12-25`），均无 12-30/31 新动态（按规则不重复昨日背景 URL）。
- **xAI / Grok（官方无新增；论坛确认 2 项托管 Bot 缺陷）**：`grok.com/product/build/changelog` 仍停于 `2.0.31`（`12-29`），`status.x.ai` 无活跃故障（90 天条仍标 Degraded）。论坛员工 `@Colin` 在 `2026-12-30` 确认两项已知问题：[`#181599`](https://forum.cursor.com/t/usage-and-billing-totals-disagree-across-apps/181599)（加入无套餐团队劫持个人 Grok Bot/Build 周配额且三端用量/重置日不一致）、[`#181582`](https://forum.cursor.com/t/grok-bot-unusable-follow-up/181582)（长对话安全误判拒绝日常任务且不支持回滚）；另有 24–72h 新发现的 [`Agent SDK 0.8.8`](https://docs.grok.com/build/agents-window/agent-sdk/changelog)（`12-28`）。

## 远程 / 云端 Agent 执行与沙箱运行时

- **OpenSandbox `release-1.3.2` 稳定版**（`2026-12-30 13:53 +08:00`）：[`GitHub Release`](https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2) — 覆盖镜像/Helm/Server/CLI 与五端 SDK，落地 `virtio-blk` 持久卷、独立 `pausedRetention`、Vault `AES-256-GCM` 信封加密与 Docker `subPath` 校验（详见开源专题页）。
- **Cloudflare `agents@0.39.0` 系列**（`2026-12-30 22:50 +08:00`）：[`agents@0.39.0`](https://github.com/cloudflare/agents/releases/tag/agents%400.39.0)（同批 `think@0.26.2`、`codemode@0.5.12` 24K 截断与错误结构化）；次日 [`bc8efd8`](https://github.com/cloudflare/agents/commit/bc8efd8a75034eca4a115c8e4d856b5193cd6d41) 长回合与子 Agent 改每 9s 单一 alarm 唤醒；[`computer#394`](https://github.com/cloudflare/computer/commit/58c48538cd05d8142b07db41846c7c91b5baf8ba) 显式失败无法恢复的挂起 run。
- **Vercel `eve@1.32.0`**（`2026-12-31 03:36 +08:00`）：[`eve@1.32.0`](https://github.com/vercel/eve/releases/tag/eve%401.32.0) — 新增 `casMany()` 批量落盘与 JSON Schema 正则预算限制（详见开源专题页）。
- **HarnessRouter（YC S23）`v0.47.14–v0.47.21`**（`2026-12-31 09:18 +08:00`）：[`v0.47.21`](https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.47.21) — 连发 8 版推出 `/v1/mcp` 控制面增删改工具并修复漏参误清空与 Vercel 插件项目隔离。
- **E2B / Modal / Cua / Perplexity SPACE**：[`e2b-dev/runtime 67320da`](https://github.com/e2b-dev/runtime/commit/67320daf8ee4284bed23026a31c4284d18ad2ea6) 调度沙箱数据清理；[`modal-client 50a6fc4`](https://github.com/modal-labs/modal-client/commit/50a6fc4f7aa80be9bbbda254e76ab8fa8821796c) 暴露活跃服务用户令牌创建时间；[`trycua/cua cua-spacesd-v0.28.9`](https://github.com/trycua/cua/releases/tag/cua-spacesd-v0.28.9) 隔离 daemon 密钥防泄漏给子进程；[`perplexityai/SPACE#3957`](https://github.com/perplexityai/SPACE/commit/077f55a7db954391e43fab32337c247b670b94b7) 原生支持 `from_oci_image` 模板构建。

<figure class="source-image">
  <a href="https://github.com/cloudflare/agents/releases/tag/agents%400.39.0"><img src="https://opengraph.githubassets.com/fb1e8bd7be85f87358e54d0a6ac680dcada585325c77e6f7c963a1e60b109078/cloudflare/agents/releases/tag/agents%400.39.0" alt="cloudflare/agents agents@0.39.0 GitHub Release 社交预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/cloudflare/agents/releases/tag/agents%400.39.0">图片来源：GitHub Release（cloudflare/agents agents@0.39.0，2026-12-30）</a></figcaption>
</figure>

## 海外厂商与生产案例

- **AWS Bedrock AgentCore（Senpex 案例）**（`2026-12-30`）：[AWS ML Blog](https://aws.amazon.com/blogs/machine-learning/how-senpex-built-a-logistics-mcp-server-on-amazon-bedrock-agentcore/) — 零运维托管 FastMCP 物流服务器，配合 Auth0 DCR 与 OTLP 将运营查数从 30–60 分钟压至 60 秒内。
- **AWS Quick（Dropbox 案例）**（`2026-12-30`）：[AWS ML Blog](https://aws.amazon.com/blogs/machine-learning/dropbox-transforms-product-launch-process-with-aws-quick/) — 聚合 20+ 系统文档自动生成发布材料（自报每次省约 40 工时）；另见 [Bengaluru 社区回顾](https://aws.amazon.com/blogs/machine-learning/from-first-sign-in-to-working-app-aws-quick-user-group-bengaluru/)。
- **OpenAI Agents SDK（交叉引用）**：[`openai-agents-python#7145`](https://github.com/openai/openai-agents-python/commit/e1fc984a8e041484a37b80a6507b96ae031162b9) 与 JS 侧同步阻塞沙箱保存失败后的 paused run 恢复并新增 `restoreOnCreate`（详见 OpenAI 专题页）。
- **LobeHub / Dify**：[`lobehub#26357`](https://github.com/lobehub/lobehub/commit/263fca9cd17596b1d6475db2c484fea54055f1fa) 批量读取长话题快照；[`dify#49829`](https://github.com/langgenius/dify/commit/75f8ec8ab6fbc3e1c32e477d582be1becfddf5f9) 修复 SSRF 代理隧道槽位泄漏与丢失挂载限制。

## 中国厂商（字节跳动突出）

- **字节跳动 / 豆包工作（重点）**：[新华网](http://www.news.cn/tech/20261230/3b352c1ce9a94e369ba1b8f0a1ce6f3e/c.html)（`2026-12-30 17:17 +08:00`）报道海尔品牌智能体于 12-29 正式入驻豆包工作插件技能，上线 50 余项功能并直连官方数据源。
- **字节跳动 / `deer-flow`（重点）**：[`PR #9761`](https://github.com/bytedance/deer-flow/commit/0fd130643cb3f45291bd679755b45f6e7403c) 统一进程级沙箱绑定与启动顺序（同窗口合入 `#9852` 防迟到响应覆盖 cron slot）。
- **字节跳动 / 火山引擎 `OpenViking`（重点）**：[`PR #10190`](https://github.com/volcengine/OpenViking/commit/b7f58ac3c6cc912b105635690ac0d4552b0cece1) 引入 Tokio 原生异步 FS 数据面绑定，另合入按需诊断回传与 S3FS 负缓存修复。
- **腾讯云 AI Gateway 新版**（`2026-12-30`）：[Tencent Cloud News](https://www.tencentcloud.com/dynamic/news-details/101669) — 三网合一托管 Model/MCP/Agent 网关 + AI Registry + KMS 轮换 + A2A 发布与按消费方配额计费。
- **腾讯 WorkBuddy 视频生态**：[时代财经 / 21 财经](https://m.21jingji.com/article/20261230/herald/4684b27af802141be9efbbef67bc7e02.html)（`2026-12-30 17:50 +08:00`）披露串入近 50 家创作工具，截至 12-21 LibTV 调用超 1,000 万次、Flova 去重超 280 万次。
- **阿里云 / `qwen-code`**：[`v0.35.1`](https://github.com/QwenLM/qwen-code/releases/tag/v0.35.1)（`12-31 09:38 +08:00`）与 `v0.35.0` 新增 Managed Agent 队列插队、本地 Daemon 资源回收与 OSS 加密备份（属开源代码层面托管能力，非阿里云百炼新定价；详见开源专题页）。
- **百度搭子**：[证券市场周刊](https://static.weeklyonstock.com/26/1230/qdy172227.html)（`12-30 17:20 +08:00`）披露服务 7,000+ 企业，定时任务居高频前四。
- **360 × 金蝶**：[证券市场周刊](https://static.weeklyonstock.com/26/1230/qdy205203.html)（`12-30 20:49 +08:00`）共建安全防护智能体。
- **行业报告**：[经济参考报 / 易观](http://jjckb.xinhuanet.com/20261230/43c5c2c6c85d496183b3b4f2442fc38a/c.html)（`12-30`）称 11 月国内 20 款 AI 原生办公智能体多端访问量达 7.73 亿次。

## 7 款开源 Harness 云托管边界核查

- **Cline**：2026-12-16 官宣加入 Replit 后已停新注册并弃用 Cline Cloud tasks（Credits/ClinePass `2027-01-15` 停用），24h 无新增，自营云托管正在退场。
- **Pi / DeepSeek Harness (DSH) / OpenCode / Aider / Continue / Roo Code**：均无新增厂商托管 SaaS 控制面证据（OpenCode Go/Zen 属 MaaS 模型订阅；Roo Code 已归档；详见开源专题页）。

## AaaS vs MaaS / PaaS 辨析与趋势

- **归入 AaaS**：腾讯云三网合一 AI Gateway、OpenSandbox 1.3.2、AWS AgentCore/Quick、Cloudflare Agents、HarnessRouter `/v1/mcp`、E2B/Modal/Cua/SPACE、海尔入驻豆包工作与百度搭子均托管或治理 Agent 运行生命周期。
- **趋势观察**：竞争焦点正从“单个沙箱拉起速度”全面转向**统一控制面（MCP/Agent 网关 + 身份凭证代理）**与**状态崩溃一致性（保存失败即阻塞恢复、独立暂停时钟、异步 FS 绑定）**。

## 日期未确认 / 24–72h 观察池

- **[Entrust 收购 PlainID](https://www.entrust.com/company/newsroom/entrust-acquires-plainid)**（页头 `2026-12-29` / 正文电头 `12-17` 日期冲突，据报道估价约 `$2.5 亿`）：补强 AgentCore/Copilot Studio 等运行时授权。
- **[Grok Build Agent SDK 0.8.8](https://docs.grok.com/build/agents-window/agent-sdk/changelog)**（`2026-12-28`，24–72h 新发现）：加固匿名 `serve` Host 头校验与托管 secret 加载时机。
- **[网易 LobsterAI 报告](https://www.stdaily.com/web/gdxw/2026-12/30/content_638700.html)**（`2026-12-30 20:44 +08:00`）：桌面级办公 Agent 边界参考（详见行业专题页）。

## 未证实传闻

- **Grok Bot `1.17.0` 云电脑 12-30 短暂宕机**（来源数 1：`forum.cursor.com#181595` 单用户报告后自愈，官方状态页无公告）。
- **`OpenSandbox GHSA-c6x9-72gm-2jx9`**（来源数 1：Release 正文引用但 Advisory API 仍 404 待公开）。
- **Seedance 3.0 春节强化 Agent 功能**（来源数 1：二手传闻，未获字节确认）。

## 邻近信号观察池

- **今日 `2026-12-31` 到期的 3 个既有历史关停/停更节点**（非今日新公告）：Google Jules 永久关停并入 Antigravity（10-29 公告）、Cloudflare 旧版 `Container`/`Sandbox` 类停更（09-30 公告）、字节扣子旧版企业套餐下线（10 月公告）。
- **端侧与 MaaS 信号**：中兴申启纪元确认推进豆包手机新终端；DeepSeek 12 月出现第 10 次 MaaS 服务性能波动（12-29 故障 12-30 报道）；Seedance 否认 `$45 亿` ARR 传闻（详见行业专题页）。

## 来源链接

1. https://www.tencentcloud.com/dynamic/news-details/101669
2. https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2
3. https://aws.amazon.com/blogs/machine-learning/how-senpex-built-a-logistics-mcp-server-on-amazon-bedrock-agentcore/
4. https://aws.amazon.com/blogs/machine-learning/dropbox-transforms-product-launch-process-with-aws-quick/
5. https://github.com/cloudflare/agents/releases/tag/agents%400.39.0
6. https://github.com/cloudflare/agents/commit/bc8efd8a75034eca4a115c8e4d856b5193cd6d41
7. https://github.com/cloudflare/computer/commit/58c48538cd05d8142b07db41846c7c91b5baf8ba
8. https://github.com/vercel/eve/releases/tag/eve%401.32.0
9. https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.47.21
10. https://github.com/e2b-dev/runtime/commit/67320daf8ee4284bed23026a31c4284d18ad2ea6
11. https://github.com/modal-labs/modal-client/commit/50a6fc4f7aa80be9bbbda254e76ab8fa8821796c
12. https://github.com/trycua/cua/releases/tag/cua-spacesd-v0.28.9
13. https://github.com/perplexityai/SPACE/commit/077f55a7db954391e43fab32337c247b670b94b7
14. https://github.com/openai/openai-agents-python/commit/e1fc984a8e041484a37b80a6507b96ae031162b9
15. https://forum.cursor.com/t/usage-and-billing-totals-disagree-across-apps/181599
16. https://forum.cursor.com/t/grok-bot-unusable-follow-up/181582
17. https://github.com/lobehub/lobehub/commit/263fca9cd17596b1d6475db2c484fea54055f1fa
18. https://github.com/langgenius/dify/commit/75f8ec8ab6fbc3e1c32e477d582be1becfddf5f9
19. http://www.news.cn/tech/20261230/3b352c1ce9a94e369ba1b8f0a1ce6f3e/c.html
20. https://github.com/bytedance/deer-flow/commit/0fd130643cb3f45291bd679755b45f6e7403c
21. https://github.com/volcengine/OpenViking/commit/b7f58ac3c6cc912b105635690ac0d4552b0cece1
22. https://m.21jingji.com/article/20261230/herald/4684b27af802141be9efbbef67bc7e02.html
23. https://github.com/QwenLM/qwen-code/releases/tag/v0.35.1
24. https://static.weeklyonstock.com/26/1230/qdy172227.html
25. https://static.weeklyonstock.com/26/1230/qdy205203.html
26. http://jjckb.xinhuanet.com/20261230/43c5c2c6c85d496183b3b4f2442fc38a/c.html
27. https://www.entrust.com/company/newsroom/entrust-acquires-plainid
28. https://docs.grok.com/build/agents-window/agent-sdk/changelog
29. https://aws.amazon.com/blogs/machine-learning/from-first-sign-in-to-working-app-aws-quick-user-group-bengaluru/
30. https://www.stdaily.com/web/gdxw/2026-12/30/content_638700.html

## 采集状态

- **已检查来源**：**Cognition Devin（必查）** 官方文档/博客/changelog/GitHub（无新增）；**xAI/Grok（必查）** changelog/docs/status/GitHub/论坛（官方无新增，论坛确认 2 项缺陷，24–72h 补录 Agent SDK `0.8.8`）；海外 AWS/Cloudflare/OpenSandbox/Vercel/HarnessRouter/E2B/Modal/Cua/SPACE/OpenAI/LobeHub/Dify/Entrust；中国字节/腾讯/阿里/百度/360/易观/网易；7 款开源 Harness 云托管边界核查。
- **失败来源及原因**：OpenSandbox `GHSA-c6x9-72gm-2jx9` Advisory API 404；`deepseek-harness` `/pulls` 404；部分长页 browse 截断（已检索补验）；Shell 无法对 `opengraph.githubassets.com` 做 HEAD 探测。
- **候选数量 / 保留数量 / 二次补搜**：初筛 165 条，去重保留 30 条；`secondPass=true`。

今日扫描完成，共 30 条动态，重点：腾讯云 AI Gateway 三网合一、OpenSandbox 1.3.2 稳定版、AWS AgentCore/Quick 生产案例、Cloudflare `agents@0.39.0`、HarnessRouter `/v1/mcp`、海尔品牌智能体入驻豆包工作。

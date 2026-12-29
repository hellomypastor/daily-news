---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-29T00:00:00+08:00"
updatedAt: "2026-12-29T11:06:32+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "FastMCP v4.2.12：修复 OAuth 刷新令牌绑定与 FastAPI Depends 越权暴露"
featuredUrl: "https://github.com/PrefectHQ/fastmcp/releases/tag/v4.2.12"
featuredSummary: "禁止 FastMCP 组件仅声明 FastAPI Depends()，防止认证依赖被暴露为客户端可传参数，并绑定 refresh token 至签发端点。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-29 06:05 +08:00"
featuredTags: ["MCP","Security","FastMCP","Release"]
featuredImage: "https://opengraph.githubassets.com/7c067c0e949b314edc6e2197bf5acc112b29a626e0f6dc4cd36087c29b16d15f/PrefectHQ/fastmcp/releases/tag/v4.2.12"
featuredImageAlt: "PrefectHQ/fastmcp v4.2.12 GitHub Release 社交预览图"
featuredImageCaption: "图片来源：GitHub Release（PrefectHQ/fastmcp v4.2.12，2026-12-29）"
tags:
  - "观察池"
  - "较旧背景"
  - "日期未确认"
  - "Agent"
  - "AI"
  - "AI4Science"
  - "Audio"
  - "Benchmark"
  - "Browser"
  - "Coding Agent"
  - "Compaction"
  - "Cua"
  - "CUDA"
  - "CVE"
  - "DeepSeek"
  - "DeerFlow"
  - "Durable Execution"
  - "Engineering"
  - "Essay"
  - "Eval"
  - "FastAPI"
  - "FastMCP"
  - "Harness"
  - "Hatchet"
  - "HITL"
  - "HN"
  - "Inference"
  - "Isolation"
  - "Kimi Code"
  - "LangGraph"
  - "LLM"
  - "Lume"
  - "Magnitude"
  - "MCP"
  - "Memory"
  - "Open Source"
  - "OpenCode"
  - "Paper"
  - "Performance"
  - "Permissions"
  - "Prerelease"
  - "Pydantic AI"
  - "Python"
  - "Quantization"
  - "Qwen Code"
  - "Release"
  - "Safety"
  - "Sandbox"
  - "Security"
  - "Self-Improvement"
  - "Show HN"
  - "Unsloth"
  - "Vercel"
  - "Vercel AI SDK"
  - "X"
  - "YC"
---

## 今日概览

主窗口：`2026-12-28 11:00` – `2026-12-29 11:00 +08:00`（精选兼顾近 48h 未重复验证项）。过去 24 小时开源 Agent 与 Harness 主轴迎来**安全性与冷启动性能双线突破**：**FastAPI 原生集成 `app.mcp()` 后 FastMCP 紧急修复 FastAPI `Depends()` 越权暴露与 OAuth refresh token 绑定**；**Vercel Eve `1.30.0`、AI SDK `7.1.22`、`Qwen Code v0.34.0` 与 `Kimi Code` canary 集中攻关异步惰性快照、O(n²) 回放扫描、单跳冷启动与无损压缩**；**DeerFlow `#9883` 修复 LangGraph 中断压缩静默覆盖 HITL 暂停**；YC 团队 **Unsloth 发布 Dynamic v3.5 GGUFs 与 `v0.1.943-beta`**，**Cua / Magnitude / Hatchet** 亦同步发版。

## Coding Agent / Harness 雷达

| 分级 / 工具 | 仓库 | 主窗口状态 | 最新动态与时间（+08:00） | 核心技术变化 | 链接 |
| --- | --- | --- | --- | --- | --- |
| **Tier 1** Cline | `cline/cline` | 无新增 | `v4.1.30`（`12-17`） | 0 新提交 | https://github.com/cline/cline/releases/tag/v4.1.30 |
| **Tier 1** Pi | `earendil-works/pi` | 无新增 | `v1.12.0`（`12-26`） | 主干 pushed `12-28 10:37`，11:00 后 0 新提交 | https://github.com/earendil-works/pi |
| **Tier 1** DSH | `deepseek-ai/deepseek-harness` | 无新增 | `dsh-v0.4.0-rc.1`（`12-27`） | 0 新提交 | https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1 |
| **Tier 2** OpenCode | `anomalyco/opencode` | **有新增** | `dev` 活跃（`12-29 10:33`） | `#75987` 先原子认领 pending permission 再广播 reply；`#77044`/`#76980` 加固权限门禁 | https://github.com/anomalyco/opencode/pull/75987 |
| **Tier 2** Aider | `Aider-AI/aider` | 无新增 | `v0.86.0`（`2025-08`） | 无变化 | https://github.com/Aider-AI/aider |
| **Tier 2** Continue | `continuedev/continue` | 无新增 | `main` 停于 `2026-07-21` | 无主干新提交 | https://github.com/continuedev/continue |
| **Tier 2** Roo Code | `RooCodeInc/Roo-Code` | 无新增（已归档） | `v3.54.0`（`2026-05`） | `archived=True` | https://github.com/RooCodeInc/Roo-Code |

## 已核验精选（24–48h）

1. **FastAPI 原生集成 MCP 与 FastMCP `v4.2.12` / `v3.4.18` 紧急安全修复**：[FastAPI `0.169.0`](https://github.com/fastapi/fastapi/releases/tag/0.169.0)（`12-27 20:53 +08:00`）新增 `app.mcp()`（后续 `12-29` 发 `0.170.0`/`0.170.1`）；[FastMCP `v4.2.12`](https://github.com/PrefectHQ/fastmcp/releases/tag/v4.2.12) 与 [`v3.4.18`](https://github.com/PrefectHQ/fastmcp/releases/tag/v3.4.18)（`12-29 06:05 +08:00`）禁止 FastMCP 组件仅声明 FastAPI `Depends()`（防认证参数暴露给客户端伪造）并绑定 OAuth refresh token 至签发方端点。
2. **Vercel Eve [`eve@1.30.0`](https://github.com/vercel/eve/releases/tag/eve%401.30.0) & [`#8336`](https://github.com/vercel/eve/pull/8336)**（`12-28 23:52` / `12-29 02:26 +08:00`）：将实验性 Harness 上下文快照转为惰性 async getter，消除串行屏障；`#8336` 将自改进循环升级为 Sentry 式 Top-10 多桶分诊与调查记忆。
3. **Qwen Code [`v0.34.0`](https://github.com/QwenLM/qwen-code/releases/tag/v0.34.0)、[`#22627`](https://github.com/QwenLM/qwen-code/pull/22627) 与 [`#22931`](https://github.com/QwenLM/qwen-code/pull/22931)**（`12-29 09:00–10:06 +08:00`）：合入子会话推理强度、单文件构建（`v0.33.1`）、单跳 `bootstrap-and-prompt` 与扩展包异步预热。
4. **Vercel AI SDK [`ai@7.1.22`](https://github.com/vercel/ai/releases/tag/ai%407.1.22) & [`#26855`](https://github.com/vercel/ai/pull/26855)**（`12-29 10:12` / `12-28 13:22 +08:00`）：在 `processUIMessageStream` 建立工具部件索引消除审批回放 O(n²) 扫描；修复 `HarnessAgent` V2 忽略更新的外部轮换 OAuth 凭证。
5. **Kimi Code [`2.12.0-canary`](https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.12.0-canary.20261229020126-ad911e3) & [`#6843`](https://github.com/MoonshotAI/kimi-code/pull/6843)**（`12-29 10:18` / `12-28 20:56 +08:00`）：不改持久化格式，在读取/请求层投影 `K=1` 切点原样保留最新闭合一步与工具输出。
6. **DeerFlow [`#9883`](https://github.com/bytedance/deer-flow/pull/9883)、[`#9971`](https://github.com/bytedance/deer-flow/pull/9971)、[`#9834`](https://github.com/bytedance/deer-flow/pull/9834)、[`#9404`](https://github.com/bytedance/deer-flow/pull/9404)**（`12-28 21:53` – `12-29 10:19 +08:00`）：`#9883` 按任务追踪 LangGraph 中断结算防手动压缩静默覆盖 HITL 暂停（详见 Agent 工程实践专题）；`#9971` 按文件版本做循环检测；`#9404` 复用单锁快照。
7. **Pydantic AI [`v2.85.0`](https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0)**（`12-29 01:07 +08:00`）：引入 `DurableTraits.deferred_replay_patches` 与 `RunContext.run_error`。
8. **Unsloth（YC S24）[`Dynamic 3.5 GGUFs`](https://unsloth.ai/docs/basics/dynamic-3.0-ggufs/unsloth-dynamic-3.5-ggufs) & [`v0.1.943-beta`](https://github.com/unslothai/unsloth/releases/tag/v0.1.943-beta)**（`12-28 23:48 +08:00`）：首发 Qwen4-35B-A3B UD3.5 量化并披露 `preserve_thinking=False` 导致跳过 `<think>` 飙升至 42% 及限时评测偏差；桌面版新增统一音视频创作页、token 上限与外网防火墙。
9. **YC 开源团队批量加固**：**Cua** [`lume-v0.11.17`](https://github.com/trycua/cua/releases/tag/lume-v0.11.17)（`12-29 06:40 +08:00`，24h 共发 29 版完成 bearer auth / loopback VNC / 密码不落盘加固）；**Magnitude** [`@magnitudedev/cli@0.3.58`](https://github.com/magnitudedev/magnitude/releases/tag/%40magnitudedev/cli%400.3.58)（`12-29 09:06 +08:00`，Pure Elastic `EQ1`–`EQ8` 与 CUDA prefill 修复）；**Hatchet** [`py/2.3.1`](https://github.com/hatchet-dev/hatchet/releases/tag/py/2.3.1)（`12-29 06:22 +08:00`，修 durable wait 卡死）。
10. **OpenSandbox [`#4170`](https://github.com/opensandbox-group/OpenSandbox/pull/4170) & [`#4294`](https://github.com/opensandbox-group/OpenSandbox/pull/4294)**（`12-28 19:59` / `19:13 +08:00`）：发布 JuiceFS 共享卷基准报告（详见 Agent 工程实践与 AaaS 专题页）及 `memfd` 会话级 `/etc/passwd` 合成隔离。
11. **Permit.io [`MCP Server CVEs Dec 2026`](https://www.permit.io/blog/mcp-server-cves-december-2026)**（`12-28` 更新）：补充分析 Apache IoTDB MCP、Google Agent Mesh、HKUDS DeepTutor 与 OpenCOOP `opencode-plugin` 四个安全漏洞（均为已有洞汇总更新）。

<figure class="source-image">
  <a href="https://github.com/PrefectHQ/fastmcp/releases/tag/v4.2.12"><img src="https://opengraph.githubassets.com/7c067c0e949b314edc6e2197bf5acc112b29a626e0f6dc4cd36087c29b16d15f/PrefectHQ/fastmcp/releases/tag/v4.2.12" alt="PrefectHQ/fastmcp v4.2.12 GitHub Release 社交预览图" loading="lazy" /></a>
  <figcaption><a href="https://github.com/PrefectHQ/fastmcp/releases/tag/v4.2.12">图片来源：GitHub Release（PrefectHQ/fastmcp v4.2.12，2026-12-29）</a></figcaption>
</figure>

## GitHub Trending 亮点（页面实时显示星标与当日增长）

- `Panniantong/Agent-Reach`（Python）：128,820★（`+2,232 stars today`）— 跨多平台零 API 费搜索 CLI
- `Thysrael/Horizon`（Python）：22,799★（`+1,853 today`）— 个人 AI 新闻雷达
- `BitterSecurity/Decepticon`（Python）：28,448★（`+1,546 today`）— 红队自主渗透测试 Agent
- `0x0funky/agent-sprite-forge`（Python）：11,058★（`+1,492 today`）— Agent 2D 游戏美术/整游生成 Skills
- `opendatalab/MinerU`（Python）：88,445★（`+1,071 today`）— PDF/Office 转 LLM Markdown/JSON
- `lusor-ai/lusor`（TS）：2,685★（`+920 today`）— 云端真机移动 Agent 基础设施
- `thisnick/agent-wechat`（Rust）：3,857★（`+841 today`）— 开源微信桌面/CLI/API 客户端
- `yushui2022/Moltskin-Browser`（Python）：1,767★（`+532 today`）— 反指纹隔离浏览器

## HN 讨论与工程博客

- **FastAPI now supports MCP**（HN `198 pts / 45 评论`）：[`#51086720`](https://news.ycombinator.com/item?id=51086720) — 聚焦默认鉴权依赖心智模型风险。
- **My Little Software Factory**（HN `144 pts / 69 评论`）：[`obryant.dev`](https://obryant.dev/p/little-software-factory/) — 单节点 k3s + 只读 Forgejo + Incus + ArgoCD 个人软件工厂。
- **Inside the Mind of a DeepSeek Engineer**（HN `320 pts / 180 评论`）：[`fredgao.com`](https://www.fredgao.com/p/inside-the-mind-of-a-deepseek-engineer) — 刘圣宇年终随笔英译。
- **Show HN: [`facebookresearch/stem-fission`](https://github.com/facebookresearch/stem-fission)**（HN `48 pts / 11 评论`）：Meta 开源 4 轨音乐分离模型。
- **[`Minitap: Sandboxes for AI agent evals`](https://www.minitap.ai/magazine/sandboxes-for-ai-agent-evals)**（`12-28` 更新）：对比评测沙箱快照重置、并发与出站隔离。
- **开放 CUDA 挑战 [`sokrypton/colabfold-agents`](https://github.com/sokrypton/colabfold-agents)**（核验纠偏）：GitHub README 实测 H100 SXM `WARP C343` 实现 **8-bit `3.316×` / 16-bit `2.440×`**（通过 6-seed DockQ 校验）；Reddit 标题所称“Anthropic 加速 3.25×”未经仓库证实。
- **旧文回热（>7 天）**：本期 HN 首页未见 >7 天 AI/Agent 强相关开源旧文回热。

## 论文与研究（HF Daily Papers `2026-12-28` 批）

- **[`Obs2Act`（arXiv:2612.40783）](https://huggingface.co/papers/2612.40783)**（`2026-12-23`）：共享 Blackboard 协同演化文本策略记忆与自校验感知工具（作者自报成功率 +40 pp、上下文 token 降 >80%）。
- **[`SteerGen`（arXiv:2612.39241）](https://huggingface.co/papers/2612.39241)**（`2026-12-22`）：UIUC 提出 WO-TDL 时序策略前瞻监控与可修正步骤（作者自报 τ²-bench 最高 +18.4 pp）。
- **[`BenchSage`（arXiv:2612.40707）](https://arxiv.org/abs/2612.40707)**（`2026-12-24`）：HKUST 蒸馏 269 个构建 Skills 自动生成 30 套可执行 Agent 基准，指出编码 Agent 常在旧测试通过后过早停机。

## 日期未确认

- **[`X · @dummerspast39`](https://x.com/dummerspast39/status/2137590819666169974)**（按帖子 ID 估算 `2026-12-29 00:45:40 +08:00`，`oEmbed` 受阻）：热议 `sokrypton/colabfold-agents` 挑战；仓库实测数字已通过 GitHub API 核验，但“Anthropic 3.25×”归因未证实。

## 观察池

- **`context-dot-dev/blood-browser` [`v0.1.12`](https://github.com/context-dot-dev/blood-browser/releases/tag/v0.1.12)**（`2026-12-28 13:07 +08:00`）：早期未审计 pre-alpha（新增有界 CDP virtual time），仅供隔离环境跟进。
- **`LayoutXML/Umber-Finch-check`**：社区应急检测脚本（详见 Claude 专题页）。

## 来源链接

- [FastAPI 0.169.0](https://github.com/fastapi/fastapi/releases/tag/0.169.0)
- [FastMCP v4.2.12](https://github.com/PrefectHQ/fastmcp/releases/tag/v4.2.12)
- [FastMCP v3.4.18](https://github.com/PrefectHQ/fastmcp/releases/tag/v3.4.18)
- [vercel/eve eve@1.30.0](https://github.com/vercel/eve/releases/tag/eve%401.30.0)
- [vercel/eve PR #8336](https://github.com/vercel/eve/pull/8336)
- [Qwen Code v0.34.0](https://github.com/QwenLM/qwen-code/releases/tag/v0.34.0)
- [qwen-code PR #22627](https://github.com/QwenLM/qwen-code/pull/22627)
- [qwen-code PR #22931](https://github.com/QwenLM/qwen-code/pull/22931)
- [vercel/ai ai@7.1.22](https://github.com/vercel/ai/releases/tag/ai%407.1.22)
- [vercel/ai PR #26855](https://github.com/vercel/ai/pull/26855)
- [Kimi Code 2.12.0-canary](https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.12.0-canary.20261229020126-ad911e3)
- [kimi-code PR #6843](https://github.com/MoonshotAI/kimi-code/pull/6843)
- [Pydantic AI v2.85.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0)
- [DeerFlow PR #9883](https://github.com/bytedance/deer-flow/pull/9883)
- [DeerFlow PR #9971](https://github.com/bytedance/deer-flow/pull/9971)
- [DeerFlow PR #9834](https://github.com/bytedance/deer-flow/pull/9834)
- [DeerFlow PR #9404](https://github.com/bytedance/deer-flow/pull/9404)
- [OpenSandbox PR #4170](https://github.com/opensandbox-group/OpenSandbox/pull/4170)
- [OpenSandbox PR #4294](https://github.com/opensandbox-group/OpenSandbox/pull/4294)
- [OpenCode PR #75987](https://github.com/anomalyco/opencode/pull/75987)
- [Unsloth Dynamic 3.5 GGUFs](https://unsloth.ai/docs/basics/dynamic-3.0-ggufs/unsloth-dynamic-3.5-ggufs)
- [unslothai/unsloth v0.1.943-beta](https://github.com/unslothai/unsloth/releases/tag/v0.1.943-beta)
- [trycua/cua lume-v0.11.17](https://github.com/trycua/cua/releases/tag/lume-v0.11.17)
- [magnitudedev/magnitude @0.3.58](https://github.com/magnitudedev/magnitude/releases/tag/%40magnitudedev/cli%400.3.58)
- [hatchet-dev/hatchet py/2.3.1](https://github.com/hatchet-dev/hatchet/releases/tag/py/2.3.1)
- [Permit.io MCP Server CVEs Dec 2026](https://www.permit.io/blog/mcp-server-cves-december-2026)
- [HN #51086720](https://news.ycombinator.com/item?id=51086720)
- [obryant.dev: My little software factory](https://obryant.dev/p/little-software-factory/)
- [Minitap: Sandboxes for AI agent evals](https://www.minitap.ai/magazine/sandboxes-for-ai-agent-evals)
- [fredgao.com: DeepSeek Engineer](https://www.fredgao.com/p/inside-the-mind-of-a-deepseek-engineer)
- [facebookresearch/stem-fission](https://github.com/facebookresearch/stem-fission)
- [sokrypton/colabfold-agents](https://github.com/sokrypton/colabfold-agents)
- [Obs2Act (HF Papers)](https://huggingface.co/papers/2612.40783)
- [SteerGen (HF Papers)](https://huggingface.co/papers/2612.39241)
- [BenchSage (arXiv)](https://arxiv.org/abs/2612.40707)
- [blood-browser v0.1.12](https://github.com/context-dot-dev/blood-browser/releases/tag/v0.1.12)
- [X · @dummerspast39/2137590819666169974](https://x.com/dummerspast39/status/2137590819666169974)

## 采集状态

- **已检查来源**：Tier 1/2 全部 7 款必查 Coding Agent/Harness 仓库、30+ 高信号 AI/Agent/MCP/Sandbox 开源仓、YC 活跃开源团队仓库、`github.com/trending`（overall/python/typescript）、Hacker News、HF Daily Papers（12-28 批）、arXiv `cs.AI/recent`、Permit.io、Minitap 与 X 独立采集结果。
- **失败来源及原因**：`huggingface.co/papers/date/2026-12-29` browse 受拒；`x.com`/`oEmbed` 无法直连；Shell 仅连 `github.com` 未校验 `opengraph.githubassets.com`。
- **候选与保留**：初筛 **68** 条候选，去重保留 **37** 条来源。
- **二次补搜**：已执行（`secondPass: true`），完成 FastMCP 安全修复、DeerFlow/Qwen/Eve/Kimi/OpenCode 合并 PR 与 `colabfold-agents` 实测数字二次核验。

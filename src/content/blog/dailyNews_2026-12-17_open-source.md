---
title: "今日 AI / Agent 开源项目与技术博客精选"
date: "2026-12-17T00:00:00+08:00"
updatedAt: "2026-12-17T11:09:00+08:00"
description: "经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredTitle: "TencentARC/JiT-World 开源代码仓（Apache-2.0）"
featuredUrl: "https://github.com/TencentARC/JiT-World"
featuredSummary: "开源完整世界规划、首帧生成与流式视频渲染流程，支持 DeepSeek 后端与 MiniMax-H3 Ref2VA 渲染。 经过时效验证的 AI、Agent、LLM 开源项目、技术博客与研究精选。"
featuredPublishedAt: "2026-12-16T05:10:52Z"
featuredTags: ["Open Source","Agent","World Model"]
featuredImage: "https://raw.githubusercontent.com/TencentARC/JiT-World/main/assets/teaser.png"
featuredImageAlt: "JiT-World 架构与场景生成示意图：编程 Agent 规划 3D 包围盒布局并由流式视频模型按需生成探索场景"
featuredImageCaption: "JiT-World（Apache-2.0，2026-12-16 开源并入选 Hugging Face Daily Papers）通过 3D 包围盒连接编程 Agent 与流式视频模型，随用户探索按需扩展并持久化世界状态。配图来自项目 README（assets/teaser.png）。"
tags:
  - "观察池"
  - "较旧上下文"
  - "旧文回热"
  - "日期未确认"
  - "Agent"
  - "AI"
  - "AMD"
  - "Benchmark"
  - "Coding Agent"
  - "Compiler"
  - "Compression"
  - "Computer Use"
  - "Context"
  - "Decision Model"
  - "Desktop"
  - "Engineering"
  - "Evaluation"
  - "Formal Verification"
  - "GPU"
  - "Harness"
  - "HN"
  - "IDE"
  - "Inference"
  - "Infrastructure"
  - "Java"
  - "LLM"
  - "Local LLM"
  - "MCP"
  - "Memory"
  - "Multi-Agent"
  - "Multimodal"
  - "Open Source"
  - "Paper"
  - "Policy"
  - "Post-Training"
  - "RAG"
  - "Release"
  - "Rust"
  - "Sandbox"
  - "Security"
  - "SGLang"
  - "Skills"
  - "Tools"
  - "Trending"
  - "Vision"
  - "vLLM"
  - "World Model"
---

## 今日概览

过去 24–48 小时（Asia/Shanghai `2026-12-15 11:00` 至 `2026-12-17 11:09`），开源 AI 与 Coding Agent Harness 领域集中出现多项高信号变更与基础设施发布：Coding Agent 一侧，**Cline 宣布加入 Replit** 并于同日起停用 Cline Cloud 与新账户注册，同时在 `v4.1.29` / `v4.1.30` 强化本地 Ollama/LM Studio 与 BYOK 工作流；**DeepSeek Harness（DSH）** 发布 `dsh-v0.3.0-rc.3` 默认启用 Computer Use 插件并修复跨平台窗口与按键释放问题；**Qwen Code `v0.30.5`**、**Pydantic AI `v2.82.0`**、**Zed `v1.33.0`** 与 **Gemini CLI nightly** 分别在应用内 PR 合并、`.env` 安全隔离、非闭合标签 fail-closed 与输出限制上落地新约束。

推理与底层基础设施方面，**`llama.cpp v1.2.0`** 正式上线多模态 Wuffs 解码与自带 MCP/自动压缩的 Llama Chat，**`tokenizers v1.0.0`** 正式登陆 PyPI；**vLLM** 发布基于 AMD MI355X 的 `Kimi K3.1 Pro` 多节点分离推理实践，学术界同期产出针对 SGLang 的 **`CoKV`**、免改 PyTorch `forward()` 的 **`InferGen`**、用 Lean 形式化验证 PTX/Triton GPU 内核的 **`Lachesis`** 与 **`VeriTile`**，以及纯 Rust 洁净室 CUDA-on-AMD 运行时 **`cleett/amda`**；工程安全与日志基础设施则聚焦 **Cloudflare 非提取式 OIDC/Federated Credential Worker 绑定**、**Google 托管 Harbor + ATIF 沙箱评估** 与 **Voyage AI `ilogs`** 26 倍加速压缩 Agent 轨迹日志。

---

## Coding Agent / Harness 雷达

### Tier 1 必检渠道

- **Cline（`cline/cline`）**：官网（https://cline.bot/）与文档首页（https://docs.cline.bot/joining-replit）于 `2026-12-16` 公布 **Cline 加入 Replit** 及托管服务退场时间表：12 月 16 日关闭新注册与 Cline Cloud 任务，2027 年 1 月 15 日终止 Cline credits/ClinePass 并停止 Desktop 连接器，2 月 12 日前删除账户数据；Apache-2.0 开源 VS Code/JetBrains/CLI/Desktop 将继续以本地与 BYOK 模式维护。同日发布 `v4.1.29`（https://github.com/cline/cline/releases/tag/v4.1.29）与 `v4.1.30`（https://github.com/cline/cline/releases/tag/v4.1.30），新增面向 Ollama/LM Studio 的 **Local Models** 管理面板（硬件检测、上下文滑块与 Hugging Face 下载），同步发布 `sdk/sdk/v0.2.3`、`desktop-v0.0.52` 与 `cli-v3.0.77`。（注意：`cline.bot/blog` 页面仍停留在 10 月旧文。）
- **Pi Coding Agent / Pi mono（`badlogic/pi-mono` -> `earendil-works/pi`）**：一手仓库已由 `badlogic/pi-mono` 重定向至 `earendil-works/pi`（https://github.com/earendil-works/pi ，`127,427★`）。正式版与官网 `pi.dev/changelog` 仍停留在 `v1.10.0`（2026-12-11），但过去 24 小时 `main` 分支持续落地 `p4` / `p4-mac` 提交（截至 `2026-12-17T02:58Z`）：包含会话设置内管理 MCP 服务器（`f0acb05`）、展示编程工具状态（`1562f3e`）、插件 manifest 固定图标（`cb14ce0`）、移动端可滚动会话标签（`1aaf171`）以及启动阶段 `plugin_failed` / worker 就绪度上报（`feb8935`、`c81d319`）。
- **DeepSeek Harness / DSH（`deepseek-ai/deepseek-harness`）**：于 `2026-12-16T08:22:41Z` 发布预发布版 **`dsh-v0.3.0-rc.3`**（https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.3），默认启用 Computer Use（CUA）插件并在录屏预览中叠加虚拟指针轨迹与点击指示，同时修复 Chat 模式误加载插件工具、macOS 录屏漏录提示框以及 Windows CUA 取消/失败未释放键鼠和 UWP 瞬态窗口捕获问题；`master` 分支合并 `#10100`（多步工具执行期间分享简短进度）。`api-docs.deepseek.com/updates/` 最新仍为 `2026-12-14` 的 `DeepSeek-V4.1-Flash-1214`，无更新。

### Tier 2 与外围 Harness 核查

- **OpenCode（`anomalyco/opencode`）**：官方 `opencode.ai/changelog` 与 Release 仍停留在 `v2.5.1`（12 月 9 日）与 `process-daemon-v0.6.1`（12 月 11 日），`dev` 分支在过去 24 小时合入多项界面与隔离改动（https://github.com/anomalyco/opencode），包括重构单导航侧边栏（`#71934`）、精简权限确认弹窗（`#71526`）、跨服务器隔离目录检索/会话引用（`#71931`）及排队草稿与撤销状态（`#71907`）。
- **Aider / Continue / Roo Code**：`Aider-AI/aider`（最新 `v0.86.0`）、`continuedev/continue`（最新 `v2.1.0-vscode`）过去 24 小时均无新提交与新发布；`RooCodeInc/Roo-Code` 仓库已归档，无变更。
- **生态重点增量**：
  - **OpenAI Codex（`openai/codex`）**：发布预发布版 `rust-v0.179.0-alpha.5.1`（https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5.1 ，`2026-12-17T02:05Z`）与 `rust-v0.180.0-alpha.2`，并在 `main` 推进增量工具窗口跳过顶层指令（`#68727`）、区分委派与自动化提示（`#68719`）、GCP Responses `incremental_tools`（`#68714`）及持久化 Guardian v3 影子审查（`#68695`）。
  - **Qwen Code（`QwenLM/qwen-code`）**：`2026-12-17T01:19Z` 发布 **`v0.30.5`**（https://github.com/QwenLM/qwen-code/releases/tag/v0.30.5）与 `sdk-typescript-v0.1.56`，新增应用内 PR 查看/合并/自动合并/草稿 PR 流程（`#20625`/`#20790`）、主动只读 Plan 模式（`#20716`）、`PostToolUse` 钩子输出 `llmContent` 字段（`#20848`）、MCP 分页 `nextCursor`（`#20417`）及 Web Shell 子会话分组。
  - **Gemini CLI（`google-gemini/gemini-cli`）**：`v0.76.0-nightly.20261217.g34a994f4e`（https://github.com/google-gemini/gemini-cli）合入 `#30870`（对未闭合的 `<untrusted_context>` 标签实行 fail-closed 并在截断时保留边界符）、`#30864` 扩展复制过滤与 `#30597` 幂等折叠旧工具响应。
  - **Pydantic AI（`pydantic/pydantic-ai`）**：`2026-12-16` 发布 **`v2.82.0`**（https://github.com/pydantic/pydantic-ai/releases/tag/v2.82.0），并在主干合入 `#18439`（禁止从 `.env` 向 `pax acp` 注入端点/代理/执行变量）与 `pax` 自动权限在未决工具调用时向当前运行模型复核。
  - **NousResearch Hermes Agent（`NousResearch/hermes-agent`）**：连续发布 `v1.0.5` 与 **`v1.0.6`**（https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.6 ，`2026-12-16T23:03Z`），新增中继模式移动端推送通知与桌面安装包。
  - **Zed（`zed-industries/zed`）**：`2026-12-16` 发布 **`v1.33.0`**（https://github.com/zed-industries/zed/releases/tag/v1.33.0），新增 `agent.terminal_output_limit_bytes` 限制、`zed://agent` 深度链接提示词防护及自动 npm 执行控制，主干合入 ACP v2 会话回退（`#68307`）。
  - **其他协作与评测框架**：`langchain-ai/deepagents`（https://github.com/langchain-ai/deepagents）合入 Harbor 运行 Antigravity CLI（`#8551`）与多 Agent 显式结果归属（`#8557`）；`aaif-goose/goose`（https://github.com/aaif-goose/goose）合入 GPT-6.3 Astra 路由与 `RegexSet` 安全预过滤；`SakanaAI/SakanaCode`（https://github.com/SakanaAI/SakanaCode）合入 Microsoft MXC Windows 沙箱（`#39`）与阻塞工具显式报错（`#36`）；`harbor-framework/harbor`（由 `laude-institute/harbor` 迁移，https://github.com/harbor-framework/harbor）持续提交；`mksglu/context-mode` 发布 **`v2.2.21`**（https://github.com/mksglu/context-mode/releases/tag/v2.2.21）；`openclaw/openclaw` 于 Dec 16 打标发布 **`v2026.12.13`**（https://github.com/openclaw/openclaw/releases/tag/v2026.12.13）。

---

## 已验证亮点

### 1. Cline 加入 Replit 并同步补齐本地模型闭环（`v4.1.29` / `v4.1.30`）
- **是什么**：Cline 团队于 `2026-12-16` 公布加入 Replit，即日起停止 Cline Cloud 任务、新注册与自动续费，并在 2027 年 1 月 15 日下线 Cline credits/ClinePass 与 Desktop connectors；同时发布 `v4.1.29` / `v4.1.30`，上线内置 Ollama/LM Studio 硬件检查与 Hugging Face 拉取的 **Local Models** 面板。
- **为什么重要**：头部开源 IDE Coding Agent 首次在“托管云服务退场 + Apache-2.0 客户端转向纯 BYOK/本地模型”之间画出清晰分界，减少商业账号迁移期间对开源生态用户的锁定风险。
- **来源**：Cline 官方文档 / GitHub Releases
- **原始 URL**：https://docs.cline.bot/joining-replit ， https://cline.bot/ ， https://github.com/cline/cline/releases/tag/v4.1.29 ， https://github.com/cline/cline/releases/tag/v4.1.30
- **已核实日期/状态**：2026-12-16（官方公告与正式 Release 已核实）

### 2. Coding Harness 集体补强提示边界隔离、环境变量防篡改与 PR/Plan 闭环
- **是什么**：过去 24 小时内，DeepSeek Harness `dsh-v0.3.0-rc.3` 启用带虚拟指针的 CUA 预览并修复跨平台工具泄露；`Gemini CLI` 对未闭合 `untrusted_context` 执行 fail-closed；`Pydantic AI v2.82.0` 与主干阻止 `.env` 注入代理/执行变量；`Qwen Code v0.30.5` 打通 CLI 内 PR 审查/合并与只读 Plan 模式；`Zed v1.33.0` 限制终端回传字节数并防护 `zed://agent` 链接注入。
- **为什么重要**：Coding Agent 正从“能调用 Shell/浏览器”快速收敛到“对上下文边界、环境变量、终端回灌量与权限确认做系统级安全约束”，减少恶意仓库或长日志导致的间接提示注入与凭据劫持。
- **来源**：GitHub Releases / 主干提交记录
- **原始 URL**：https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.3 ， https://github.com/QwenLM/qwen-code/releases/tag/v0.30.5 ， https://github.com/google-gemini/gemini-cli ， https://github.com/pydantic/pydantic-ai/releases/tag/v2.82.0 ， https://github.com/zed-industries/zed/releases/tag/v1.33.0
- **已核实日期/状态**：2026-12-16 至 2026-12-17（各仓库最新 Release/Nightly 与合并 PR 已核实）

### 3. `llama.cpp v1.2.0` 与 Hugging Face `tokenizers v1.0.0` 同步落地
- **是什么**：`llama.cpp` 正式发布 `v1.2.0`，新增 `clef-2`、Cohere Transcribe 2.0、Nemotron 3.5 Decision 8B BF16 支持、图内 MoE 缓存直读流水线 I/O、Wuffs 多模态图像解码及内置 MCP/自动压缩的重构版 Llama Chat；同日 Hugging Face 在 PyPI 正式发布 `tokenizers 1.0.0`（并用 64 字节 SIMD bitcannon 位流切分、线程局部词缓存与无分配无分支 BPE 合并循环实现 3–30 倍单线程编码提速且保持 Token ID 零差异）。
- **为什么重要**：本地推理与数据预处理链条的两大基石项目同日跨入大版本里程碑，显著缓解 Agent 大吞吐长上下文场景下 CPU 分词与多模态/MoE 访存瓶颈。
- **来源**：GitHub Releases / PyPI / Hugging Face Blog
- **原始 URL**：https://github.com/ggml-org/llama.cpp/releases/tag/v1.2.0 ， https://pypi.org/project/tokenizers/ ， https://huggingface.co/blog ， https://huggingface.co/blog/tokenizers-v1
- **已核实日期/状态**：2026-12-16（`llama.cpp v1.2.0`、`tokenizers 1.0.0` 登陆 PyPI 与 HF 首页发布；其中 `tokenizers-v1` 架构评测原博文发布于 2026-09-21）

### 4. vLLM 公布 MI355X 多节点分离推理方案，SGLang 提出 `CoKV` 多 Agent 页所有权调度
- **是什么**：vLLM 于 `2026-12-16` 公开 `Kimi K3.1 Pro` 在 AMD Instinct MI355X 上的 `1P1D`–`2P3D` 多节点分离推理工程方案（结合 MoRI-UMBP 约 1.8TB/节点 DRAM 缓存与 FlyDSL MonoKernels/RecoverSSM），在并发 `c64`/`c264` 对比单节点实现 `+21.9%` 至 `+48.4%` 的性价比提升；同期 `CoKV`（arXiv:2612.23532）针对数据并行 SGLang 提出“全局前缀目录 + 单页固定所有者 + NVLink 再分发”，在 8×B200 真实编码 Agent 轨迹上相比 SGLang HiCache 与模拟 LMCache 取得最高 `37%` Prefill 吞吐提升与 `5x` P95 TTFT 下降。
- **为什么重要**：两条路线分别从“多机 PD 解耦 + Host DRAM 池化”与“机内 DP 秩协同 KV 页所有权”解决了超长上下文与多 Agent 高共享前缀下的显存墙与 PCIe 单链路拥塞问题。
- **来源**：vLLM Engineering Blog / arXiv
- **原始 URL**：https://vllm.ai/blog/2026-12-16-kimi-k31-pro-di-mi355x ， https://arxiv.org/abs/2612.23532
- **已核实日期/状态**：2026-12-15 至 2026-12-16（已核实实测配置、实验硬件与局限说明）

### 5. `cleett/amda`（纯 Rust 洁净室 CUDA-on-AMD）与 `Lachesis`（Lean 形式化验证 PTX 内核）
- **是什么**：`cleett/amda`（Apache-2.0，`261216.42`）以纯 `std` Rust 实现不依赖 `/opt/rocm` 或 `nvcc` 的 ~7 MiB 洁净室 CUDA 运行时并直连 `/dev/kfd` HSA AQL（当前尚无 cuDNN/cuFFT/SASS，仅在 `gfx942` MI300X/MI325X 实测，HN 有用户在 7900 XT 遇到崩溃）；同期工程长文 `Lachesis`（Part 1）公开约 1,900 行 Lean PTX 形式化内存模型与 1,000+ 试金测试，实机捕获 FBGEMM、CUTLASS、FlashAttention、FlashInfer、SGLang 与 Triton 等项目中的 26 个并发/同步缺陷及 13 份 NVIDIA 问题报告。
- **为什么重要**：开源 GPU 栈正同步走向“极简去冗余重实现”与“定理证明级并发内存序验证”，对异构推理部署与算子正确性具有长期基建意义。
- **来源**：GitHub / Hacker News / Lachesis 博客
- **原始 URL**：https://github.com/cleett/amda/releases/tag/261216.42 ， https://news.ycombinator.com/item?id=50906026 ， https://p-b-p-b.github.io/blog/2026/lachesis-part-1/
- **已核实日期/状态**：2026-12-15 至 2026-12-16（已核实限制条件与 HN 实测反馈）

### 6. Voyage AI 开源 `ilogs`：协同微调 + 推测解压让 Agent 日志无损压缩提速 26 倍
- **是什么**：Voyage AI 开源 `voyage-ai/ilogs`（Apache-2.0，PyPI `ilogs`），针对开源 Agent 轨迹（PairLogs：OpenCode、Claude Code、Codex）与 enwik8 基准，对 `Qwen3-0.6B-Base` 剪枝重训并配合分块/并行推测解压引擎；在 Linux、macOS Apple Silicon 与 CPU 上实现字节一致的跨机无损还原，实测较 `paq8px -8` 提速 `26` 倍、压缩率提升 `1.4` 倍。
- **为什么重要**：随着编码与自主 Agent 生成 PB 级审计日志，把神经无损压缩从“小时/天级研究原型”压低到工程可用成本，为轨迹归档、安全审计与回放训练提供直接工具链。
- **来源**：Voyage AI Blog / GitHub / Hacker News
- **原始 URL**：https://blog.voyageai.com/2026/12/15/way-faster-lossless-compression-with-llms/ ， https://github.com/voyage-ai/ilogs ， https://news.ycombinator.com/item?id=50913660
- **已核实日期/状态**：2026-12-15 至 2026-12-16（博客、GitHub 与 PyPI 包已核实）

### 7. Google 公开 Harbor + ATIF 沙箱评估实践与 `ADK for Java 2.0` 图工作流
- **是什么**：Google Developers Blog 于 `2026-12-16` 连发两篇工程文章：其一宣布 Gemini 平台 Public Preview 托管运行开源 **Harbor**（Apache-2.0）与 **ATIF** 轨迹格式，通过 gVisor 沙箱同时对环境结果 `test.sh` 与过程轨迹打分，并展示 `SKILL.md` 消融实验（缺省技能时 36 次试验全部失败且输入 Token 消耗飙升 `30x` 以上）；其二正式公告开源 **ADK for Java 2.0**（`google/adk-java v2.0.0`，Apache-2.0），为 JVM 引入强类型图工作流 DSL、`ClassifierNode` 路由、人机暂停恢复及与 Spring AI/Boot 双向集成。
- **为什么重要**：前者证明“结果验证 + 轨迹裁判 + 技能消融”应作为 Agent 工程评测标准配置；后者补齐企业级 Java 生态的多智能体状态机与 MCP/A2A 集成短板。
- **来源**：Google Developers Blog / GitHub Releases
- **原始 URL**：https://developers.googleblog.com/evaluating-sandbox-agents-with-harbor-on-gemini-platform/ ， https://developers.googleblog.com/announcing-adk-for-java-20-graph-based-workflows-for-production-jvm-agents/ ， https://github.com/google/adk-java/releases/tag/v2.0.0
- **已核实日期/状态**：2026-12-14 至 2026-12-16（官方博客与 `v2.0.0` 发布已核实）

### 8. Cloudflare 推出非提取式 `federated_credentials` 与 `oidc_tokens` Worker 绑定
- **是什么**：Cloudflare 于 `2026-12-16` 面向 Workers 运行时开放 `federated_credentials`（支持 AWS、GCP、Anthropic、OpenAI）与 `oidc_tokens` 公测，将 OIDC JWT 签发、5 分钟短效令牌交换、SigV4 签名与防 `302` 重定向回放全部下沉至隔离运行时层，使应用或 Agent 沙箱代码内存中永不触及真实 API Key 或 Token。
- **为什么重要**：直击 Agent 沙箱中“恶意 MCP 工具、npm 供应链或提示词注入从环境变量/内存窃取凭证”的根本漏洞，给出零静态密钥且不可提取的代理边界范式。
- **来源**：Cloudflare Blog
- **原始 URL**：https://blog.cloudflare.com/oidc-workers-bindings/
- **已核实日期/状态**：2026-12-16（官方技术博客已核实）

### 9. NVIDIA `structured-data-models v0.4.0`、LiteRT `Qwen4-35B-A3B` 日期核实与 Datasette Enrichments
- **是什么**：`NVIDIA/structured-data-models` 于 `2026-12-16` 发布 `v0.4.0`，为 `KumoTabular`/`TabICLv2`/`TabFM` 加入 FP8 ICL 注意力/KV 缓存与 `torch.compile()` 加速；同时核实昨日“日期未确认”的 LiteRT 博文 `Qwen4-35B-A3B on 16GB/24GB Laptops` 实际发布于 `2026-12-15`（单文件 Q2/Q3 模型可离线驱动 Hermes Agent）；此外 Simon Willison 发布 Datasette Advent Day 16，让 Datasette Agent 直接建议并配置表行级转换（`datasette-enrichments`）。
- **为什么重要**：表格基础模型、端侧 MoE 量化与结构化数据 Agent 扩展正在同步追求更高显存利用率和更轻量的离线集成。
- **来源**：GitHub Releases / Hugging Face Blog / Simon Willison's Weblog
- **原始 URL**：https://github.com/NVIDIA/structured-data-models/releases/tag/v0.4.0 ， https://huggingface.co/blog/litert-community/qwen4-16gb-24gb-litertlm ， https://simonwillison.net/2026/Dec/16/datasette-enrichments/
- **已核实日期/状态**：2026-12-15 至 2026-12-16（已核实）

---

## GitHub Trending（2026-12-17 日榜）

> 注：**“今日上榜”代表当前榜单热度，并不等同于项目今日新发布**；下列数据采集自 `2026-12-17` GitHub Trending 榜单页，并剔除了不相关内容及已归入观察池的旧仓/废弃库。

### Overall / Python / TypeScript 焦点项目
- **`heygen-com/hyperframes`**（Overall & TS 榜前列，`108,744★` / 今日 `+2,118★`，Apache-2.0，2026-12-17 持续提交）：支持 Claude Code、Codex 与 Studio 编辑/渲染 HTML 为 MP4 的开源 AI 视频编辑器；https://github.com/heygen-com/hyperframes
- **`shanraisshan/claude-code-best-practice`**（Overall 上榜，`71,451★` / 今日 `+753★`，MIT，2026-12-17 持续更新）：社区整理的 Claude Code 工作流与工程实践合集；https://github.com/shanraisshan/claude-code-best-practice
- **`mattpocock/skills`**（Overall 上榜，`349,757★` / 今日 `+1,313★`，MIT，2026-12-16 更新）：面向软件工程师的 `.agents` 技能包合集；https://github.com/mattpocock/skills
- **`BitterSecurity/Decepticon`**（Overall 上榜，`18,089★` / 今日 `+2,614★`，Apache-2.0，2026-12-17 活跃）：面向红队测试的自主渗透/安全评估 Agent；https://github.com/BitterSecurity/Decepticon
- **`Zaneris/passenger`**（Overall 上榜，`1,924★` / 今日 `+523★`，MIT，2026-12-16 发布 `v0.5.7`）：基于 C#/.NET Avalonia 构建、内置编码 Agent MCP 服务器的跨平台 IDE；https://github.com/Zaneris/passenger/releases/tag/v0.5.7
- **`MervinPraison/PraisonAI`**（Python 上榜，`10,507★` / 今日 `+23★`，2026-12-16 发布 `v4.9.2`）：低代码多 Agent 编排框架；https://github.com/MervinPraison/PraisonAI/releases/tag/v4.9.2
- **持续上榜但昨日或此前已重点报道**：`openai/plugins`（`10,238★ / +620`）、`NousResearch/hermes-agent`（`273,245★ / +672`，见雷达 `v1.0.6`）、`vllm-project/vllm-ascend`（`3,386★ / +6`）、`microsoft/markitdown`（`202,357★ / +274`）、`promptfoo/promptfoo`（`28,524★ / +52`）；另有 `jamwithai/production-agentic-rag-course`、`google-research/harness2`、`Alishahryar1/free-claude-code`、`openai/skills`、`NextAgentX/qoder-trae-workbuddy-switch` 转入或延续于下方观察池。

### Rust 焦点项目
- **`ardia-browser/ardia`**（Rust 上榜，`4,476★` / 今日 `+166★`，GPL-3.0，2026-12-17 活跃）：自带 Agent 命令行接口的 Chromium 浏览器项目；https://github.com/ardia-browser/ardia
- **`t8y2/dbx`**（Rust 上榜，`33,614★` / 今日 `+191★`，Apache-2.0，2026-12-16 发布 `v0.6.83`）：内建 AI 与 MCP 服务器的现代数据库客户端；https://github.com/t8y2/dbx/releases/tag/v0.6.83
- **`AlexsJones/llmfit`**（Rust 上榜，`41,365★` / 今日 `+222★`，MIT，2026-12-16 活跃）：检测本地硬件并匹配可运行模型与推理后端的 CLI 工具；https://github.com/AlexsJones/llmfit
- **`max-sixty/worktrunk`**（Rust 上榜，`13,059★` / 今日 `+14★`，Apache-2.0，2026-12-16 活跃）：面向并行 AI Agent 的 Git worktree 管理 CLI；https://github.com/max-sixty/worktrunk

（榜单页面参考：https://github.com/trending ）

---

## HN 讨论

- **Open Intelligence Foundation 呼吁美国国会保护开源与开放权重 AI**（`1,168+` 分 / `393+` 评论，`2026-12-16`）：公开联署信反对以强制身份登记和分发管制限制开放权重模型获取的 TRACE Act（H.R. 11301），援引软件源码作为受宪法保护表达的判例呼吁立法按真实滥用风险而非权重本身设限；来源：https://openintelligence.foundation/protect-open-models/ ， HN 讨论：https://news.ycombinator.com/item?id=50913048
- **“I don't want your goddamn Claude output” 引发团队协作热议**（`940+` 分 / `430+` 评论，`2026-12-16`–`17`）：大量工程师吐槽协作者直接向文档、PR 与工单倾倒未经消化验证的 LLM 长文本，把审查与事实核对成本转嫁给团队；来源：https://news.ycombinator.com/item?id=50927814
- **`Opensky v0.8.0` 开源替代讨论与快速复刻质量争议**（`444` 分 / `116` 评论，`2026-12-16`）：MIT 协议的 `saadkamal/opensky`（`v0.8.0`）被社区视为实时语音互动开源尝试，但评论区聚焦其声学流式真实性与“两天高频 AI 生成提交”的工程质量，并将同期另一个 1.9 万星项目 `walidboulanouar/freefall` 一并推向审视（`freefall` 已单列观察池）；来源：https://github.com/saadkamal/opensky/releases/tag/v0.8.0
- **`AMDA` 纯 Rust AMD GPU CUDA 运行时讨论**（`198` 分 / `59` 评论，`2026-12-16`）：除关注其免 `/opt/rocm` 的轻量化思路外，有开发者实测在 RX 7900 XT 上触发内核崩溃并批评 README 具明显 LLM 生成腔；来源：https://news.ycombinator.com/item?id=50906026
- **`ilogs` LLM 日志无损压缩讨论**（`193` 分 / `101` 评论，`2026-12-16`）：热议神经网络无损压缩在百万行 Agent 日志归档场景下的真实 GPU/CPU 成本边界；来源：https://news.ycombinator.com/item?id=50913660

---

## 论文与研究

> 注：截至采集时间，`arXiv cs.SE` 最新批次仍停留在 `2026-12-09`，`cs.CL` 最新批次仍停留在 `2026-12-15`（昨日已覆盖）；以下集中汇总 `2026-12-16` Hugging Face Daily Papers 及 `arXiv cs.AI` / `cs.LG` 新批次中可核验的工作。

- **`360°-JEPA: Latent Prediction Is All You Need`**（`arXiv:2612.22573`，HF Daily Papers 12-16 #1，修订日期 `2026-12-15`）：利用 3D 球面旋转在隐空间预测几何一致表示，约 1.5 GPU 小时即可让标准视觉编码器在不改架构的情况下适配全景等距柱状投影畸变；https://arxiv.org/abs/2612.22573
- **`JiT-World: Just-in-Time Worlds`**（`arXiv:2612.22951`，`TencentARC/JiT-World` Apache-2.0，`2026-12-16`）：由 DeepSeek 等编程 Agent 在三维空间放置并持续更新 3D 包围盒布局，再经 2D 投影驱动流式视频生成模型按探索轨迹实时扩展并维持视野外状态一致；https://arxiv.org/abs/2612.22951 ， https://github.com/TencentARC/JiT-World
- **`Sage Evolve 1.0`**（`arXiv:2612.24800`，InternLM，`2026-12-16`）：双循环自演化后训练框架，以黑盒动态能力矩阵 `Sage Atlas` 防刷榜泄漏，并用实验树记忆驱动 `Sage-Evolve-35B-A3B` 在 RULER 128K（97.78）与 MRCR v2 256K（95.84）取得显著提升；https://arxiv.org/abs/2612.24800
- **`CertMem`**（`EonHao/CertMem`，MIT，`2026-12-15`）：聚焦存在相互冲突的长期 Agent 记忆条目时给出经证据验证的确定性回答机制；https://github.com/EonHao/CertMem
- **`VeriTile: Machine-Checked Verification of Triton Kernels with LLM Agents`**（`arXiv:2612.23724`，`2026-12-16`）：结合 LLM Agent 与 Lean 4 证明器对 Triton GPU 内核执行机器检验级别的形式化正确性验证，发布 TileProver 与 VeriTileBench；https://arxiv.org/abs/2612.23724
- **`PL-Bench`**（`arXiv:2612.24169`，`2026-12-16`）：包含 100 道 Rocq 类型系统机械化证明任务的新基准（报告中 GPT-6.2 Astra+Codex 达 99%、Opus 5.5+Claude Code 达 97%，属于社区/论文单方评测数据）；https://arxiv.org/abs/2612.24169
- **`More Agents, More Echo`**（`arXiv:2612.24280`，`2026-12-16`）：在 `HiddenBench` 揭示无回传信道条件下多智能体规模扩增至 17 个时准确率由 `30%` 塌缩至 `10.2%` 的回声室退化现象；https://arxiv.org/abs/2612.24280
- **`InferGen: No More Engine Support Required`**（`arXiv:2612.18018`，HF Papers `2026-12-16` 上榜，arXiv 提交 `2026-12-11`）：分析 PyTorch 训练前向 `forward()` 算子依赖并自动综合增量推理状态契约，直接降落至 vLLM、SGLang 与 Transformers，免手写模型推理代码达到 `1.00x` 原生 vLLM 几何均值吞吐；https://huggingface.co/papers/2612.18018
- **`MANTA`**（`arXiv:2612.23439`，`2026-12-14` / Dec 16 批次）：面向医疗多模态决策训练并开源 `MANTA-27B` 与可单卡 16GB 运行的 `MANTA-4B` 校准决策模型，接入十个医学 Agent 系统后在九个系统中降低最高 82% LLM 调用并提升 4–37 个百分点准确率；https://arxiv.org/abs/2612.23439
- **`FalseLead`**（`arXiv:2612.23467`，`2026-12-14` / Dec 16 批次）：使用真实大模型训练实验记录评测 Agent 审计研究结论中的误导性宣称，单次运行最高模型（Claude Opus 5.5 + Claude Code）平均仅检出 `38.9%` 参考问题；https://arxiv.org/abs/2612.23467

<figure class="source-image">
  <a href="https://github.com/TencentARC/JiT-World"><img src="https://raw.githubusercontent.com/TencentARC/JiT-World/main/assets/teaser.png" alt="JiT-World 架构与场景生成示意图：编程 Agent 规划 3D 包围盒布局并由流式视频模型按需生成探索场景" loading="lazy" /></a>
  <figcaption><a href="https://github.com/TencentARC/JiT-World">JiT-World（Apache-2.0，2026-12-16 开源并入选 Hugging Face Daily Papers）通过 3D 包围盒连接编程 Agent 与流式视频模型，随用户探索按需扩展并持久化世界状态。配图来自项目 README（assets/teaser.png）。</a></figcaption>
</figure>

---

## 旧文回热

- **`AI undermines decades of research on effective problem solving`**（fast.ai，原始发布日期：`2026-12-09`）：于 `2026-12-16`–`17` 在 Hacker News `#50921804` 重新登上高讨论热榜（`385` 分 / `174` 评论）。文章梳理几十年软件工程与科学问题求解文献，指出跳过“问题发现与边界建模”直接依赖 AI 生成解反而削弱真实难题的解决质量。注：作者已于 12 月 14/15 日追加后续第二篇（`2026-12-15-ai-miserable`）。来源：https://www.fast.ai/posts/2026-12-09-problem-finding/

---

## 日期未确认

- **`AgnesAI-Labs/agnes-harness`**（`日期未确认`）：延续昨日标注。仓库创建于 `2026-09-22`，截至 `2026-12-17T02:57:16Z` 仍有主干推送（`4,675★`），但 GitHub Releases 页面仍返回 404 且缺少正式版本发布日志，无法作为可确认时间线的新版发布；https://github.com/AgnesAI-Labs/agnes-harness
- **`SkillRefiner: Offline Skill Refinement from Historical Agent Traces`**（`arXiv:2612.22969`，`日期未确认`）：该论文现身 `arXiv cs.AI` 2026-12-16 新批次及 HF Papers（利用历史成功/失败轨迹离线提炼 Agent Skill 并号称减少 1.4–42 倍 Token），但其 HTML 论文页头标注 `30 Sep 2026`、配套 `OpenHands/SkillRefiner` 仓库建于 `2026-10-01` 且最后推送停在 `2026-10-17`，原始定稿日期与 arXiv 编目日期存在明显错位；https://arxiv.org/abs/2612.22969
- **`AS1Bench`**（`arXiv:2612.20089`，`日期未确认`）：公开讨论提到的开源仓库地址 `tencent/AS1Bench` 当前返回 404，开源发布状态与代码时间均无法证实，仅记录论文编号作后续追踪；https://arxiv.org/abs/2612.20089

---

## 观察池

- **`jamwithai/production-agentic-rag-course`**（`观察池`）：`2026-12-17` 重返 GitHub Trending Overall，但仓库最后提交停留在 `2026-06-05`，属于较旧教程仓库回榜；https://github.com/jamwithai/production-agentic-rag-course
- **`google-research/harness2`**（`观察池`）：`2026-12-17` 持续出现于 Trending Python（延续自 12-16 观察池，`pushed_at: 2026-11-02`），缺少近期更新说明；https://github.com/google-research/harness2
- **`Alishahryar1/free-claude-code`**（`观察池`）：`2026-12-17` 延续位居 Trending Python（`80,695★`），主打跨多款 Harness 免费聚合配额，涉及上游服务条款边界且偏代理包装，持续观察；https://github.com/Alishahryar1/free-claude-code
- **`openai/skills`**（`观察池`）：`2026-12-17` 仍居 Trending Python（`30,379★`），但仓库已停更迁移至 `openai/plugins`，避免误读为新发布；https://github.com/openai/skills
- **`NextAgentX/qoder-trae-workbuddy-switch`**（`观察池`）：`2026-12-17` 延续位居 Trending Rust（`648★`），为第三方桌面切号与积分工具，与核心 Agent 架构无关；https://github.com/NextAgentX/qoder-trae-workbuddy-switch
- **`walidboulanouar/freefall`**（`观察池`）：创建于 `2026-12-15` 并迅速冲至 `19,442★`，主打 MIT 开源语音视频实时模型替代，但 HN 社区集中质疑其两天高频 AI 生成提交与端到端全双工质量，待独立代码审查后再定论；https://github.com/walidboulanouar/freefall
- **`LangChain raven-1`（闭源相邻信号）**（`观察池`）：LangChain 于 `2026-12-16` 发布支持 5M 上下文与 ATIF 轨迹格式评估的 `raven-1`（年底前限免调用），因权重闭源不纳入开源精选，仅作为轨迹评测生态信号保留；https://docs.langchain.com/langsmith/trajectory-model-openrouter
- **`HarnessKG`（Show HN 早期概念）**（`观察池`）：HN `#50906326`（`57` 分 / `3` 评论）提出以演化超图记忆服务 LLM 上下文工程，当前讨论样本较小且缺独立复现对比；https://news.ycombinator.com/item?id=50906326
- **`Hugging Face Memo Series: Security`**（`观察池`）：Hugging Face 于 `2026-12-16` 针对开放权重与基础设施安全事件发布安全备忘录，偏生态治理讨论；https://huggingface.co/blog/huggingface/hugging-face-memo-series-security

---

## 来源链接

### Coding Agent / Harness 与核心发布
- https://docs.cline.bot/joining-replit
- https://cline.bot/
- https://github.com/cline/cline/releases/tag/v4.1.29
- https://github.com/cline/cline/releases/tag/v4.1.30
- https://github.com/earendil-works/pi
- https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.3
- https://github.com/anomalyco/opencode
- https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5.1
- https://github.com/QwenLM/qwen-code/releases/tag/v0.30.5
- https://github.com/google-gemini/gemini-cli
- https://github.com/pydantic/pydantic-ai/releases/tag/v2.82.0
- https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.6
- https://github.com/zed-industries/zed/releases/tag/v1.33.0
- https://github.com/langchain-ai/deepagents
- https://github.com/aaif-goose/goose
- https://github.com/SakanaAI/SakanaCode
- https://github.com/harbor-framework/harbor
- https://github.com/mksglu/context-mode/releases/tag/v2.2.21
- https://github.com/openclaw/openclaw/releases/tag/v2026.12.13

### 推理、硬件运行时、评测与工程博客
- https://github.com/ggml-org/llama.cpp/releases/tag/v1.2.0
- https://pypi.org/project/tokenizers/
- https://huggingface.co/blog
- https://huggingface.co/blog/tokenizers-v1
- https://vllm.ai/blog/2026-12-16-kimi-k31-pro-di-mi355x
- https://github.com/cleett/amda/releases/tag/261216.42
- https://p-b-p-b.github.io/blog/2026/lachesis-part-1/
- https://blog.voyageai.com/2026/12/15/way-faster-lossless-compression-with-llms/
- https://github.com/voyage-ai/ilogs
- https://developers.googleblog.com/evaluating-sandbox-agents-with-harbor-on-gemini-platform/
- https://developers.googleblog.com/announcing-adk-for-java-20-graph-based-workflows-for-production-jvm-agents/
- https://github.com/google/adk-java/releases/tag/v2.0.0
- https://blog.cloudflare.com/oidc-workers-bindings/
- https://github.com/NVIDIA/structured-data-models/releases/tag/v0.4.0
- https://huggingface.co/blog/litert-community/qwen4-16gb-24gb-litertlm
- https://simonwillison.net/2026/Dec/16/datasette-enrichments/

### GitHub Trending（2026-12-17）
- https://github.com/trending
- https://github.com/heygen-com/hyperframes
- https://github.com/shanraisshan/claude-code-best-practice
- https://github.com/mattpocock/skills
- https://github.com/BitterSecurity/Decepticon
- https://github.com/Zaneris/passenger/releases/tag/v0.5.7
- https://github.com/MervinPraison/PraisonAI/releases/tag/v4.9.2
- https://github.com/ardia-browser/ardia
- https://github.com/t8y2/dbx/releases/tag/v0.6.83
- https://github.com/AlexsJones/llmfit
- https://github.com/max-sixty/worktrunk

### HN 讨论与论文研究
- https://openintelligence.foundation/protect-open-models/
- https://news.ycombinator.com/item?id=50913048
- https://news.ycombinator.com/item?id=50927814
- https://github.com/saadkamal/opensky/releases/tag/v0.8.0
- https://news.ycombinator.com/item?id=50906026
- https://news.ycombinator.com/item?id=50913660
- https://arxiv.org/abs/2612.22573
- https://arxiv.org/abs/2612.22951
- https://github.com/TencentARC/JiT-World
- https://arxiv.org/abs/2612.24800
- https://github.com/EonHao/CertMem
- https://arxiv.org/abs/2612.23724
- https://arxiv.org/abs/2612.24169
- https://arxiv.org/abs/2612.24280
- https://arxiv.org/abs/2612.23532
- https://huggingface.co/papers/2612.18018
- https://arxiv.org/abs/2612.23439
- https://arxiv.org/abs/2612.23467

### 旧文回热、日期未确认与观察池
- https://www.fast.ai/posts/2026-12-09-problem-finding/
- https://github.com/AgnesAI-Labs/agnes-harness
- https://arxiv.org/abs/2612.22969
- https://arxiv.org/abs/2612.20089
- https://github.com/jamwithai/production-agentic-rag-course
- https://github.com/google-research/harness2
- https://github.com/Alishahryar1/free-claude-code
- https://github.com/openai/skills
- https://github.com/NextAgentX/qoder-trae-workbuddy-switch
- https://github.com/walidboulanouar/freefall
- https://docs.langchain.com/langsmith/trajectory-model-openrouter
- https://news.ycombinator.com/item?id=50906326
- https://huggingface.co/blog/huggingface/hugging-face-memo-series-security

---

## 采集状态

- **采集时间（Asia/Shanghai）**：`2026-12-17 11:09+08:00`
- **核心窗口**：`2026-12-15 11:00+08:00` 至 `2026-12-17 11:09+08:00`（已对照 `2026-12-16/open-source.json` 去重，延续项目均已显式标注）
- **Harness 雷达完成度**：Tier 1（`cline/cline` + `cline.bot` / `docs.cline.bot/joining-replit`、`badlogic/pi-mono` 重定向至 `earendil-works/pi` + `pi.dev/changelog`、`deepseek-ai/deepseek-harness` + `api-docs.deepseek.com/updates/`）与 Tier 2（`anomalyco/opencode` + `opencode.ai/changelog`、`Aider-AI/aider`、`continuedev/continue`、`RooCodeInc/Roo-Code`）已全部实测核查；其中 `Aider-AI/aider`、`continuedev/continue` 无新增，`RooCodeInc/Roo-Code` 已归档。
- **受限或无新批次渠道**：`news.ycombinator.com/newest` 与部分 `arxiv.org/abs/*` 单页直接抓取受阻，已通过列表页、HTML 全文与摘要交叉补全；`arXiv cs.SE` 最新批次仍停留在 `2026-12-09`，`cs.CL` 最新批次仍停留在 `2026-12-15`。

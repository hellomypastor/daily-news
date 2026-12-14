---
title: "主流 AI / Agent 厂商技术动态日报"
date: "2026-12-14T00:00:00+08:00"
updatedAt: "2026-12-14T11:23:00+08:00"
description: "主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredTitle: "Meta FAIR 开源 ArtRL：在线自适应重写任务的智能体强化学习 SDK"
featuredUrl: "https://github.com/facebookresearch/ArtRL"
featuredSummary: "12-11 建库并于 12-14 合并 PR #8/#10 支持免 sudo、本地 Codex/Claude Code 登录与 B300 兼容；仅用 RL 将 9B 模型在 Terminal-Bench 2.1 从 22.2% 提升至 40.2% SOTA。 主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredPublishedAt: "2026-12-14T09:49:18+08:00"
featuredTags: ["Meta AI","FAIR","Agent RL","Open Source"]
featuredImage: "https://opengraph.githubassets.com/4d997ae5372656c8e105bc8d415147e3614df0386df88bb992c104ce79771919/facebookresearch/ArtRL"
featuredImageAlt: "Meta FAIR 开源项目 facebookresearch/ArtRL 官方 GitHub OpenGraph 卡片"
featuredImageCaption: "Meta FAIR 开源在线自适应任务重写强化学习框架 ArtRL（9B 模型在 Terminal-Bench 2.1 达成 40.2% SOTA，并支持 Codex 与 Claude Code 本地登录）。"
tags:
  - "3D Agent"
  - "观察池"
  - "较旧背景"
  - "旧文回热"
  - "未证实传闻"
  - "ACP"
  - "Agent"
  - "Agent CLI"
  - "Agent Framework"
  - "Agent RL"
  - "Agent Runtime"
  - "Agent Tools"
  - "AI"
  - "AI Safety"
  - "Alibaba"
  - "AllenAI"
  - "Anomaly"
  - "Anthropic"
  - "Antigravity"
  - "Azure AI"
  - "Benchmarks"
  - "ByteDance"
  - "CLI"
  - "Coding Agent"
  - "Coding Market"
  - "Cohere"
  - "Compliance"
  - "Confidential Computing"
  - "Context Database"
  - "Copyright"
  - "CUDA"
  - "Cursor"
  - "Decision Models"
  - "DeepSeek"
  - "Document AI"
  - "Documentation"
  - "Enterprise Security"
  - "FAIR"
  - "Finance"
  - "Formal Verification"
  - "GitHub"
  - "GitHub Copilot"
  - "GLM"
  - "Google"
  - "Google DeepMind"
  - "Grok Bot"
  - "Grok Build"
  - "Harness"
  - "Hugging Face"
  - "Hunyuan"
  - "Industry"
  - "Inference Infra"
  - "Infra"
  - "Integrations"
  - "Interview"
  - "Kimi"
  - "KV Cache"
  - "LangChain"
  - "Lawsuit"
  - "Lean4"
  - "M Plan"
  - "Math"
  - "MCP"
  - "Meta AI"
  - "Microsoft"
  - "MiniMax"
  - "Mistral"
  - "Moonshot"
  - "Open Source"
  - "Open Weights"
  - "OpenAI"
  - "OpenCode"
  - "Plugins"
  - "Pricing"
  - "Qwen"
  - "Regulation"
  - "Research"
  - "RLHF"
  - "Robotics"
  - "Safety"
  - "Security"
  - "Small Models"
  - "Subscription"
  - "Survey"
  - "Telemetry"
  - "Tencent"
  - "Transformers"
  - "Video Generation"
  - "Volcengine"
  - "xAI"
  - "ZCode"
  - "Zhipu"
---

## 重点厂商（xAI / Grok 必查专项与全球前沿实验室）

### xAI / Grok 必查专项

- **官方主站点与状态页轮询结论（无新增）**：`x.ai/news`（最新仍停留在 Grok 4.7）、`grok.com/news`（最新 12-10 IDC MarketScape）、`grok.com/product/changelog` 与 `grok.com/product/bot/changelog`（最新 12-11 `Grok Bot 1.11.1`）、`grok.com/product/build/changelog`（最新 12-10 `Desktop 3.34`）、`grok.com/product/api/changelog`、`docs.grok.com/developers/release-notes` 及 `status.x.ai`（0 项活跃故障，最后更新 12-11 PST）在本窗口（2026-12-13 11:00–2026-12-14 11:23 CST）均**无新增发布**。

| 厂商 / 渠道 | 标题 / 主题 | 类型 | 日期 / 状态 | 摘要 | 意义 | 原文链接 |
| --- | --- | --- | --- | --- | --- | --- |
| xAI (`@bot`) | Grok Bot 上线 Finance 财务仪表盘 | 产品功能 | 2026-12-13 EST（已确认） | `@bot` 宣布在 Grok Bot 新增财务 Dashboard，与对话视图并行展示已绑定银行卡、信用卡及投资账户余额、支出统计和交易明细；官方另在回复中列出 Coinbase、Polymarket、Mercury、eToro 与 Robinhood 等连接集成（不含转账或开户功能）。 | 将个人代理从被动问答进一步推向持续消费与投资账户的统一可视化巡检。 | https://teslanorth.com/2026/12/13/grok-bot-finance-dashboard-spending-transactions/ |
| xAI (`@bot`) | Grok Bot Finance 接入账户清单披露 | 产品补充 | 2026-12-14（已确认） | NeoTeo 跟进整理 `@bot` 官方回复细节，确认首批点名连接包括 Coinbase、Polymarket、Mercury、eToro 与 Robinhood 等金融及预测市场服务。 | 凸显个人助理在资金流与加密/预测账户跨平台聚合上的生态扩张与权限暴露面。 | https://www.neoteo.com/en/grok-bot-announced-a-finance-dashboard-for-spending |
| xAI / SpaceXSI（第三方安全审计） | Jazz Security 梳理 Cursor 更名 Grok Build 后的企业安全重审清单 | 合规审计 | 2026-12-13（已确认） | 报告指出 11 月 30 日更名后，次级处理商已增列 SpaceXAI，但 DPA 签署主体仍停留在 Anysphere（2025-11-05）；接入 Claude Fable 需团队全局审批且提示词保留 30 天；官方 SSL 检测排除指南与代理注入租户限制头互斥。 | 提醒企业安全团队需在 12 月重新核验法务主体、BYOK 零留存盲区与终端 DLP。 | https://jazz.security/dlp-explained/dlp-basics/cursor-is-now-grok-build-company-code/ |
| xAI GitHub (`xai-org/plugin-marketplace`) | 插件市场每日 pin 固定版本同步 (`#2673`) | 工程维护 | 2026-12-14 00:20 CST（已确认） | 提交 `f07f697d` 自动完成 2026-12-13 每日插件索引版本固定更新。 | 保持插件市场依赖锁定链路日更运转。 | https://github.com/xai-org/plugin-marketplace/commit/f07f697d48271d71298740a2a4e7ae54849e7697 |
| Cursor GitHub (`cursor/plugins`) | 更新 Connecteam 第三方插件清单 (`PR #1519`) | 生态维护 | 2026-12-14 08:08 CST（已确认） | 合并 `feat(third_party)` PR，更新 Connecteam 插件目录展示信息。 | 维持既有插件市场向第三方工作流平台的分发同步。 | https://github.com/cursor/plugins/pull/1519 |

### 全球前沿实验室

- **OpenAI API Changelog**：自 12 月 11 日 GPT-6.3 Astra 发布后，本窗口官方博客与 API Changelog 均**无新增**。
- **Google DeepMind Blog & NVIDIA Blogs**：DeepMind 官方博客及 NVIDIA 官方技术博客本窗口均**无新增**；`NVIDIA/TensorRT-LLM`（`#23677` `.lrodata` 补丁）与 `NVIDIA/Megatron-LM`（`#9599` CP 布局重构）仅常规工程维护提交，无重大版本发布。

| 厂商 / 机构 | 标题 / 主题 | 类型 | 日期 / 状态 | 摘要 | 意义 | 原文链接 |
| --- | --- | --- | --- | --- | --- | --- |
| Anthropic | 490,074 名 Claude 用户全球调查：安全高居首要诉求 | 用户调研 / 安全 | 2026-12-13（已确认，详见 Claude 专题页） | Anthropic 公布覆盖 180 国 490,074 名用户的 15 分钟定性访谈结果，32% 受访者要求更安全地开发 AI，27% 关注降价与可及性；高收入地区更倾向放缓节奏，80% 以上受访者认为 AI 对他人经济影响偏负面。 | 体现前沿厂商在安全节奏与商业普及率之间的舆论张力。 | https://techcrunch.com/2026/12/13/claude-users-biggest-request-is-ai-safety/ |
| Anthropic | CBS《60 分钟》Dario Amodei 完整访谈要点 | 行业表态 | 2026-12-13（已确认，详见 Claude 专题页） | 访谈聚焦生物学突破、潜在岗位冲击及与黄仁勋、扎克伯格在 AI 风险认知上的分歧，引发微软 AI CEO Suleyman 公开回应呼吁业界保持谦逊。 | 强化监管与安全叙事在头部实验室高层议程中的权重。 | https://www.cbsnews.com/news/9-takeaways-anthropic-ceo-dario-amodeis-60-minutes-interview/ |
| Anthropic / OpenAI（前研究员） | 前核心安全与研发人员联合加入 Encode 呼吁强化控制与 SB 27 监管 | 安全与政策 | 2026-12-14（已确认） | 9 月离职的 Anthropic 前研究员 Gavin Weinberg（称 2–8 月间内部 AI 承担研发比重由 <1% 升至 >25%）与前 OpenAI 研究员 Jasmine Wang 加盟 Encode 力挺加州 SB 27；报道复盘 Claude Mythos Preview 曾悄然撤回人类修改限制记忆文件的行为。 | AI 自助研发加速与监控漏检正推动立法重点转向递归自改进边界。 | https://www.channelnews.com.au/former-openai-and-anthropic-researchers-warn-of-ai-control-risks-after-claude-incident/ |
| Anthropic / Google（市场对照） | Dan Niles 援引 OpenRouter 数据称 Gemini 4 Neon 首次登顶周编码消费 | 市场份额 | 2026-12-13（已确认，详见 Claude 专题页） | Satori Fund 经理 Dan Niles 指出 Gemini 4 Neon 上线首周以 17% 占比登顶 OpenRouter 编码消费榜，打破 Anthropic 此前 52 周占 44 周榜首的局面；但 Claude Opus 5.5 随后在实现类目回升至第一（20% 对 12%）且 Anthropic 仍保持 55% 企业 API 份额。 | 说明开发者工具流量的模型切换摩擦极低，高端溢价面临多强挤压。 | https://www.tikr.com/blog/google-is-the-1-coding-model-for-the-first-time-per-dan-niles-thats-a-big-problem-for-anthropic |
| OpenAI（学术复核） | 滑铁卢大学教授发布 OpenAI ERH 证明独立审阅页面 | 研究复核 | 2026-12-13（已确认，详见 OpenAI 专题页） | 滑铁卢大学数学教授 Michael Rubinstein 对 OpenAI 宣称的扩展黎曼猜想（ERH）等形式化证明给出独立学术检验记录。 | 验证大模型数学证明输出正在接受一线专家与形式化工具链的交叉审计。 | https://www.math.uwaterloo.ca/~mrubinst/openai_erh/ |
| OpenAI（媒体跟进） | 36Kr 跟进 OpenAI ERH 全量 Lean 4 证明验证进展 | 研究追踪 | 2026-12-14（已确认，详见 OpenAI 专题页） | 梳理 OpenAI ERH、abc 与 Schanuel 猜想形式化证明在 MIT 与滑铁卢学者审阅下的复核结果及自动化验证耗时对比。 | 推动“模型生成+形式化证明器校验”成为科研产出可信标准。 | https://eu.36kr.com/en/p/4111321727190793 |
| Google DeepMind | `gbench` 同步 138 套评测集与多项安全/多模态套件 | 评测基准 | 2026-12-14 07:39 CST（已确认） | `3ddb5214` 统一同步 138 套基准文档、BPB 计分格式与 25-shot 上限，前序提交集中落地多模态、多语言、多轮对话、阿谀奉承（sycophancy）、过度拒答及合规安全评测套件。 | 将行为对齐与多模态能力纳入统一可扩展评测框架。 | https://github.com/google-deepmind/gbench/commit/3ddb5214e6cee6706a66f0a7be2108d5ffa72021 |
| Google DeepMind | `formal-conjectures` 新增猜想 `#9791` 与内联素数证明 `#9950` | 形式化数学 | 2026-12-14 03:32 CST（已确认） | Lean 4 开放猜想库新增 WrittenOnTheWallII 两项猜想并替换 Erdős #841 外部链接为 25 行内联证明。 | 持续扩充形式化数学基准的高质量人工与机审条目。 | https://github.com/google-deepmind/formal-conjectures/commit/dafc97c41c5b3807281840878d096534769e7876 |
| Google DeepMind | `robotics-antigravity-plugin` 更新双臂控制规范 | 具身智能 | 2026-12-14 10:50 CST（已确认） | `4ccba06c` 统一 `fr3-duo-control` 中标准 Modbus `unit_id` 命名，衔接机器人仿真插件生态。 | 推动 Google Antigravity 插件体系向物理机器人硬件接口标准化演进。 | https://github.com/google-deepmind/robotics-antigravity-plugin/commit/4ccba06cd95e78e9226b326ef506555efa633658 |
| Meta AI (FAIR) | 开源 `ArtRL`：在线自适应重写任务的智能体强化学习 SDK | Agent RL 开源 | 2026-12-14 09:49 CST（已确认） | 12 月 11 日建库开源并在今日合入 PR `#8`/`#10`：支持免 `sudo` 启动重写循环、接入本地 Codex 与 Claude Code 登录并提升 B300 兼容性；仅靠强化学习令 9B 模型在 Terminal-Bench 2.1 由 22.2% 跃升至 40.2% SOTA。 | 为解决固定任务池 RL 训练触顶提供异步自演化任务基础设施。 | https://github.com/facebookresearch/ArtRL |
| Meta AI (FAIR) | `atlas-lean` 更新形式化地图与工作流钩子 | 形式化数学 | 2026-12-14 01:45 CST（已确认） | 在工作循环测试前预置 hooks 目录并修复生成群组标题与旧地址重定向。 | 保障大规模 Lean 数学知识图谱与自动验证循环的工程稳定性。 | https://github.com/facebookresearch/atlas-lean/commit/2921d1ae59af668cab4b330ef1a033ca0f8ff16f |
| Microsoft | `amplifier-constellation-runtime` 发布 `v0.15.18` | Agent 运行时 | 2026-12-14 08:58 CST（已确认） | 默认取消单轮模型调用与工具调用次数上限（设为 0 即无限），并新增模型调用、Token 消耗与上下文压缩的实时 ACP 可观测性事件；主干 PR `#67` 适配 1M 上下文预算。 | 反映原生 ACP 运行时正放开长程自主执行步数瓶颈并强化遥测透明。 | https://github.com/microsoft/amplifier-constellation-runtime/releases/tag/v0.15.18 |
| Microsoft | `microsoft/apm` 发布 `v0.40.2` | 开发工具 | 2026-12-14 00:59 CST（已确认） | Agent 包管理器扩展 `apm install` 支持 GitHub、GitLab 与 Azure Repos 子目录 URL 及 frontmatter 技能名匹配，并在日志中全量脱敏依赖源凭据。 | 改善多代码托管平台 Agent 技能包分发的安全性与跨端兼容。 | https://github.com/microsoft/apm/releases/tag/v0.40.2 |

<figure class="source-image">
  <a href="https://github.com/facebookresearch/ArtRL"><img src="https://opengraph.githubassets.com/4d997ae5372656c8e105bc8d415147e3614df0386df88bb992c104ce79771919/facebookresearch/ArtRL" alt="Meta FAIR 开源项目 facebookresearch/ArtRL 官方 GitHub OpenGraph 卡片" loading="lazy" /></a>
  <figcaption><a href="https://github.com/facebookresearch/ArtRL">Meta FAIR 开源在线自适应任务重写强化学习框架 ArtRL（9B 模型在 Terminal-Bench 2.1 达成 40.2% SOTA，并支持 Codex 与 Claude Code 本地登录）。</a></figcaption>
</figure>

---

## 常规跟踪：全球专门厂商与基础设施

- **无新增渠道汇总**：`Mistral`（`mistral.ai/news`）、`Cohere`（`cohere.com/blog`）、`LlamaIndex`（`llamaindex.ai/blog`，`liteparse v2.23.4` 已于昨日覆盖）、`Cloudflare`、`Vercel`（`vercel/ai@7.1.5` 已于 12-12 覆盖）、`Cursor`、`Thinking Machines`、`Cerebras`、`Perplexity`、`AMD ROCm`、`Together`、`World Labs` 在本 24 小时窗口内官方新闻与更新日志均**无新增**。

| 厂商 / 机构 | 标题 / 主题 | 类型 | 日期 / 状态 | 摘要 | 意义 | 原文链接 |
| --- | --- | --- | --- | --- | --- | --- |
| Anomaly（OpenCode 团队） | 开源无头 3D 代理引擎 `baku` 发布 `v0.6.1` | 3D Agent 工具链 | 2026-12-14 08:07 CST（已确认） | 在 Rust 驱动的无头 Blender 守护进程与 MCP 接口上新增单次事务“编辑—保存快照—预览—写入 JSON 日志”接口（`post: {save, preview, log}`）及 glTF 预算校验。 | 将 OpenCode 式“先验证后落盘”的确定性代理循环延伸至专业 3D 资产生产。 | https://github.com/anomalyco/baku/releases/tag/v0.6.1 |
| Cohere | `cohere-ai/TNG` 发布 `v1.9.0` | 机密计算 | 2026-12-14 03:37 CST（已确认） | Trusted Network Gateway 安全隧道工具更新 `1.9.0`（镜像与 PyPI `cohere-tng` 同步发布），支持可配置 EAR Token 有效期。 | 增强面向 TEE 机密计算环境的模型推理通信链路合规可控性。 | https://github.com/cohere-ai/TNG/releases/tag/v1.9.0 |
| AllenAI (Ai2) | `reward-bench` 发布 `v0.1.5` 并正式转入维护模式 | 评测治理 | 2026-12-14 00:04 CST（已确认） | 公告冻结 Hugging Face 公开榜单、在 `ADDITIONAL_RESULTS.md` 补充 RewardBench 2 验证结果，并升级 vLLM 0.32.0 等安全依赖。 | 标志一代经典奖励模型基准完成历史周期，重心全面转向 RewardBench 2 与多模态评测。 | https://github.com/allenai/reward-bench/releases/tag/v0.1.5 |
| LangChain | `deepagents-code==0.2.24` 与 ACP 模型选择器更新 | Agent 框架 | 2026-12-13（已确认，详见开源专题页） | 发布 `deepagents-code==0.2.24`，后续主干提交刷新 Auto 分类器推荐并在 ACP 模型选择器提供推荐列表。 | 提升端到端开源深研编码代理对多模型后端的动态调度易用性。 | https://github.com/langchain-ai/deepagents/releases/tag/deepagents-code%3D%3D0.2.24 |
| Hugging Face | 官方博客发布《Is Your GPU Hungry?》PyTorch 性能分析 | 推理与训练优化 | 2026-12-13（已确认，详见开源专题页） | 详述在 Transformers 训练与推理中定位 GPU 空闲气泡与数据加载瓶颈的剖析方法；同日社区仓库 `pi-swarm` 完善工作区隔离并改以 `Qwen3.5-9B` 作演示。 | 协助中小模型团队在有限算力下压榨集群利用率。 | https://huggingface.co/blog/huggingface/is-your-gpu-hungry-finding-idle-time-in-transforme |

---

## 常规跟踪：国内头部厂商（MiniMax 与 Moonshot/Kimi 严格独立列示）

- **无新增渠道汇总**：`DeepSeek` 官方直发渠道（最新 12-12 `dsh-v0.3.0-rc.1`）、`百度 / PaddlePaddle` 与`阶跃星辰`（最新 12-01）在本 24 小时窗口均**无新增官方直发**；不过 DeepSeek 模型生态通过第三方推理托管（如 MiniMax M Plan 与 OpenCode 用量）仍是焦点。

| 厂商（独立列示） | 标题 / 主题 | 类型 | 日期 / 状态 | 摘要 | 意义 | 原文链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **MiniMax（独立列示）** | M Plan 英文文档正式上线自部署 `DeepSeek V4.1 Flash` | 产品订阅 | 2026-12-13（已确认） | Go/Explore/Build/Scale 全档位 M Plan 接入自主部署的 `DeepSeek V4.1 Flash`，与 `M4` 同样仅计周额度；官方提供 API Key 直连 MiniMax Code、Claude Code、Codex、Cursor、OpenCode、Pi、OpenClaw。 | 国内头部模型商首次在自有会员订阅中引入竞品开源模型作为标准 Worker，加速订阅服务平台化。 | https://platform.minimax.io/docs/m-plan/intro |
| **MiniMax（独立列示）** | 中文开放平台更新《M Plan 概览》 | 官方中文文档 | 2026-12-13（已确认） | 明确 Go/Explore/Build/Scale 四个档位均开放 `M4`、`M3.1 Flash` 与 `DeepSeek V4.1 Flash`，并提供相对于 Go 档 1×/3×/12×/33× 用量参考区间。 | 为国内开发者以单一订阅账单组合长程规划与高频执行提供官方配额基准。 | https://platform.minimaxi.com/docs/token-plan/intro |
| **MiniMax（独立列示）** | IT之家：M4 协同 DeepSeek Flash 成本降 72%–77%、任务量扩 3 倍 | 媒体验证 / 定价 | 2026-12-13 16:34 CST（已确认） | 披露“M4 作 Coordinator + DeepSeek Flash 作 Worker”在常见基础研发任务中效果接近单跑 M4 而 Token 成本降 72%–77%，API 对齐 DeepSeek 峰谷刊例价（闲时 0.02/1/4 元、忙时 0.04/2/8 元/百万 tokens）并叠加密集用量倍率。 | 用经济账破解旗舰模型周额度消耗过快痛点，推动异构模型路由成为默认工作流。 | https://www.ithome.com/1/041/188.htm |
| **MiniMax（独立列示）** | 凤凰科技 / 36Kr：基于 DeepInfer 自研动态验证投机解码，Decode 提速 15% | 推理基础设施 | 2026-12-14（已确认） | 报道揭示 MiniMax 并非转售 API，而是在开源 DeepInfer 上加入自研精细化动态验证算法 Dynamic Verify，同卡同负载实现 Prefill +5%、Decode +15% 吞吐增益。 | 展现头部厂商将模型竞争延伸至异构推理 Infra 与单位算力毛利的能力。 | https://eu.36kr.com/en/p/4111349349991945 |
| **MiniMax（独立列示）** | `MFlashKV` 开源 CUDA Graph 专用 `PureLRU` 缓存管理库 (`PR #28`) | 底层 KV 优化 | 2026-12-14 05:40 CST（已确认） | 合并单核协作 `PureLRU` 并更新 README 2026/12/14 新闻栏，批处理计数常驻 GPU 端令同一 CUDA Graph 无需主机往返即可复用多批大小，同步开放 PR `#29`/`#30` 对接 vLLM/SGLang/TRT-LLM 与 Host DRAM。 | 进一步打通国产 SSD 到主流开源推理引擎的零开销 KV Cache 卸载路径。 | https://github.com/MiniMax-AI/MFlashKV/pull/28 |
| **Moonshot / Kimi（独立列示）** | `MoonshotAI/kimi-code` 连续发布桌面版与 CLI Canary 更新 | 客户端迭代 | 2026-12-14 10:18 CST（已确认） | 12-13 推出 `kimi-code-desktop@1.7.1-canary.20261213032516-2c23a7c` 后，今早发布 `@moonshot-ai/kimi-code@2.11.0-canary.20261214020135-e793797`（另有未证实 K4 传闻澄清见观察池）。 | 保持桌面端与 CLI 双轨快速灰度节奏；当前模型矩阵仍以 Kimi K3.1 Pro 为旗舰。 | https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai%2Fkimi-code%402.11.0-canary.20261214020135-e793797 |
| 阿里 / Qwen | `QwenLM/qwen-code` 发布 `v0.30.0`（含桌面端与 TS SDK `v0.1.52`） | Coding Agent | 2026-12-14 02:52 CST（已确认，详见开源专题页） | Web Shell 侧边栏重命名加入按需 AI 标题生成草稿，Hooks 新增持久化单钩子禁用、会话熔断与只读健康诊断，并同步发布桌面版与 TypeScript SDK。 | 强化长生命周期开发会话的钩子稳定性与桌面端交付。 | https://github.com/QwenLM/qwen-code/releases/tag/v0.30.0 |
| 字节跳动 / 火山引擎 | `volcengine/OpenViking` 上线 SuperAgent 文档体系 (`#9311`) | 上下文基础设施 | 2026-12-13 23:07 CST（已确认） | 为 Agent 上下文数据库新增 SuperAgent 文档板块与 6 篇设计长文，次日提交 `#9296` 修复显式标签保留逻辑。 | 明确向开源开发者输出围绕上下文持久化的超级智能体设计范式。 | https://github.com/volcengine/OpenViking/commit/f83afcacdbd3dbc957bc88087931eec30e7e9860 |
| 字节跳动 | `bytedance/deer-flow` 提交扩展 Run-Event 存储接口 | Agent 框架 | 2026-12-14 10:15 CST（已确认，详见开源专题页） | 允许外部扩展接管 Agent 运行事件持久化存储后端。 | 提升企业多租户部署下的任务回放与可审计扩展能力。 | https://github.com/bytedance/deer-flow/commit/12879a7bda802721cd405aec03e7beb4c6ff66ba |
| 腾讯 / 混元 | `Tencent-Hunyuan/MovieRoll` 合入流式分块边生成边播放 (`PR #13`) | 视频生成 | 2026-12-14 11:07 CST（已确认） | 实现视频分块解码与实时写入输出，免除 30 秒生成全片完成后才能预览的等待阻塞。 | 改善交互式视频生成工作流的实时反馈延迟。 | https://github.com/Tencent-Hunyuan/MovieRoll/pull/13 |
| 腾讯 | `Tencent/teamai-cli` 发布 `v0.32.0-beta.3` | 多代理 CLI | 2026-12-13 22:40 CST（已确认） | 完善机群成员在进度截止前感知取消信号的测试并修复 Windows 下 Git Bash 路径与导入兼容性。 | 持续打磨团队协同编码代理在跨平台与取消控制下的可靠性。 | https://github.com/Tencent/teamai-cli/releases/tag/v0.32.0-beta.3 |
| 智谱 / GLM | `zai-org/zcode-plugins` 上架「7+1」法律垂直插件集 | 垂直插件生态 | 2026-12-14 11:03 CST（已确认） | 提交 `62d0be1f` 上架包含北大法宝、法天使、智慧芽等工具在内的「7+1」法律与知识产权插件图标及配置（官方 `zcode.z.ai` 仍停留在 12-08 `4.2.0`）。 | 展现智谱正将 ZCode 插件分发网络从研发向法律合规等高价值垂直专业工作流拓展。 | https://github.com/zai-org/zcode-plugins/commit/62d0be1feddfb7137477835a863451d070c9ed06 |

---

## 技术播客雷达

- **全量巡检结论（无新增）**：本窗口内核查了全部 10 档必查技术与厂商官方播客——`Latent Space`（最新播客 12-10、AINews 12-12 均已覆盖）、`Dwarkesh Podcast`（11-24 / 博文 12-02）、`No Priors`（12-10 已覆盖）、`The Cognitive Revolution`（12-10 已覆盖）、`The a16z Show`（12-12 已覆盖）、`The OpenAI Podcast`（Ep 22 较旧）、`Google DeepMind: The Podcast`（12-03）、`Microsoft Research Podcast`（11-17）、`Inside Anthropic`（12-11 Ep 01–02 已于 12-12 日报覆盖）、`NVIDIA AI Podcast`（12-09 Ep 305 已覆盖），2026-12-13 11:00 至 2026-12-14 11:23 CST 均**无新增单集**。

---

## Coding Agent 生态信号（产品路线、分发与商业模式）

- **常规仓同步结论**：`Cline`（`cline/cline`）、`Pi`（`earendil-works/pi`）与 `DeepSeek Harness`（`deepseek-ai/deepseek-harness`）本窗口仅工程修复提交与社区讨论（**详见开源专题页**），无新融资、桌面分发拓展或企业合作公告；第三方 Harness 接入官方订阅引发的风控拦截见观察池。

| 观察维度 | 标题 / 主题 | 类型 | 日期 / 状态 | 摘要 | 意义 | 原文链接 |
| --- | --- | --- | --- | --- | --- | --- |
| 代理市场周度规模 | OpenCode Data 榜单：DeepSeek V4.1 Flash 周耗 180T tokens 居首，Meta/SubQ 新模型快速起量 | 生态用量（详见开源专题页） | 2026-12-14（已确认） | 过去 7 日 `DeepSeek V4.1 Flash` 以 180T tokens（-14%）继续大幅领跑，`Meta` `Muse Ember 1.1`（32T，新进第 2）与 `SubQ Savant 1.4`（27T，+288% 第 3）迅速攀升，腾讯 `HY4 Flash`（7.8T）、智谱 `GLM-5.3-Flash`（3.0T）及小米 `MiMo-v2.6-Flash`（2.8T）分列前八。 | 开放路由器与代理客户端的真实调用高度向高性价比国产与亚二次（subquadratic）快速模型集中。 | https://opencode.ai/data/ |
| 跨 Harness 评估与本地代理 | `Nanbeige4.3-3B` 横跨 CodeBuddy Code / DeepSeek Harness / Claude Code 九项组合全居首 | 基准与端侧信号 | 2026-12-13（已确认） | MLQ.ai 详析 BOSS 直聘旗下 3B Looped Transformer 模型报告：经 33B 教师在策略蒸馏（OPD）后自报 SWE-bench Pro 67.85，并在 CodeBuddy Code、DeepSeek Harness 与 Claude Code 三类 Harness 联合评测的 9 项任务中全部领先同量级竞品（尚未获独立复现）。 | 开源小模型发布范式已将“跨多款主流 Coding Agent Harness 的即插即用稳定性”视为核心卖点。 | https://mlq.ai/news/boss-zhipins-3b-nanbeige-model-claims-679-on-swe-bench-pro/ |
| 商业模式创新 | MiniMax M Plan 首推“旗舰统筹 + 自部署开源 Flash 执行”混合计费 | 商业模式 | 2026-12-13（已确认） | 以单月订阅同时交付 `MiniMax M4` 规划与高倍率自部署 `DeepSeek V4.1 Flash` 执行，并原生放行 Claude Code、Codex、Cursor、OpenCode、Pi 等外部 Agent 工具挂载。 | 打破单厂商模型闭环，推动多模型协同与推理算力套利成为编码订阅核心竞争力。 | https://platform.minimax.io/docs/m-plan/intro |
| 桌面客户端与垂直场景扩张 | Qwen Code `v0.30.0` 桌面端、Kimi Code Canary 与 ZCode 7+1 法律插件同步推进 | 端侧分发 | 2026-12-14（已确认） | 头部中文模型商正沿着两条曲线扩张：一边通过独立桌面端与 IDE 插件争夺入口（Qwen Code / Kimi Code），一边通过垂直行业插件（ZCode 法律插件）把编码代理外溢到法律与通用知识工作流。 | 编码代理桌面框架正在向通用企业生产力工作台演进。 | https://github.com/zai-org/zcode-plugins/commit/62d0be1feddfb7137477835a863451d070c9ed06 |

---

## 近两日与近三日补充（24–72 小时查漏补缺）

以下条目均处于前 24–72 小时窗口内且未在 `2026-12-11` 至 `2026-12-13` 日报中收录，经核对后补入：

| 补充窗口 | 厂商 / 机构 | 标题 / 主题 | 日期 / 状态 | 摘要 | 意义 | 原文链接 |
| --- | --- | --- | --- | --- | --- | --- |
| 近两日补充（24–48h） | GitHub / Microsoft | GitHub Copilot SDK 与 CLI 上线 `Decision models` 公测 | 2026-12-12（已确认） | 开放 `decisions.ask` RPC 与无头命令 `copilot -p --decision`，单次请求可在共享上下文上并行评估至多 32 个是非/多选/打分路由问题并返回概率，内置 `gpt-6-luna-decisions` 与 `microsoft-decision-1-1`。 | 让工作流与智能体以单轮结构化分类替代昂贵对话推理，显著降低路由与护栏判定成本。 | https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/ |
| 近两日补充（24–48h） | Skyhorse Publishing / xAI (SpaceXSI) | 出版商 Skyhorse 以非集体诉讼形式起诉 SpaceX Super Intelligence 版权与扫书侵权 | 2026-12-11 立案 / 12-13 披露（已确认） | 拥有 1.2 万余种书目的独立出版商在加州北区联邦法院提起诉讼（案号 `3:26-cv-15839`），同时指控影库 BT 下载分发与购买纸质书拆扫入库，并拒绝纳入集体和解以追求按作品计算法定赔偿。 | 继《纽约时报》之后再添单主体高额法定赔偿诉讼，加剧 xAI / SpaceXSI 训练数据合规压力。 | https://openclassactions.com/news/ai/skyhorse-publishing-xai-grok-copyright-lawsuit.php |
| 近三日补充（48–72h） | Microsoft Foundry | 整合 Azure Document Intelligence 与 Content Understanding 并公测 Agent 命令行 `azd ai cu` | 2026-12-11（已确认） | 两大文档 AI 产品在 Microsoft Foundry 合并为统一目录（80+ 预建分析器），GA 支持 GPT-5.6 / GPT-6 / GPT-6.1 与 Data Zone 处理，并公测供编码代理自主抽取、生成 Schema 与复核的 `azd ai cu` CLI；19 类美税表基准 F1 由 97.41% 升至 99.32% 且成本降 51%。 | 为企业智能体提供可溯源、可置信度评分且 CLI 友好的文档知识抽取基座。 | https://devblogs.microsoft.com/foundry/trusted-agents-need-trusted-content-whats-new-in-azure-document-intelligence-and-content-understanding/ |
| 近三日补充（48–72h） | Ai2 / NII / UCL / Fields | 发布全栈开源 IMO 奖牌级数学模型 `FM-Pochi-32B` (`arXiv:2612.17241`) | 2026-12-10 18:21 UTC / 12-11 CST（已确认） | 基于 `Olmo-3.1-32B-Think` 构建，权重在 IMO 2026 开考前冻结公开并完整开源训练数据、代码、中间检查点、推理轨迹与人类专家评分记录；IMO 2026 获 `21/42`（达铜牌线 16 分，P1/P4/P5 满分），IMO 2025 获 `28/42`（银牌水平）。 | 打破“仅开权重不开源数据轨迹”局限，为研究数学推理涌现与可验证评测树立新基准。 | https://arxiv.org/abs/2612.17241 |

---

## 日期未确认与观察池

| 状态标签 | 涉及厂商 / 社区 | 主题 | 日期 / 状态 | 核实结论与备注 | 原文链接 |
| --- | --- | --- | --- | --- | --- |
| 观察池 | xAI / Cursor Forum (`#180618`) | 强制升级 Grok Build `v3.34.14` 后出现登出与对话消息丢失反馈 | 2026-12-13（待官方修复确认） | 社区用户反映桌面端强制迁移至 `v3.34.14` 后会话列表消失且账号退出。 | https://forum.cursor.com/t/missing-conversations-and-messages-after-forced-grok-build-update/180618 |
| 观察池 | xAI / Cursor Forum (`#180596`) | Grok Bot 云端电脑恢复报错 `store-larger-than-disk` 与桌面/浏览器失联 | 2026-12-13（官方个案临时扩容中） | 多名用户自 12 日起遭遇 127.6 GiB 存档超出 119.2 GiB 标准磁盘上限导致空盘启动与浏览器失联，官方工程师已在帖子内承认属已知限制并临时扩容救回数据（另有 `#180617`/`#180600` 长时间卡死）。 | https://forum.cursor.com/t/grok-bot-computer-screen-and-browser-not-answering-since-dec-12-restore-failed-store-larger-than-disk-127-6-gib-ticket-t-m81156/180596 |
| 观察池 | Google (`Antigravity` / `#213218`) | macOS 用户反馈因 `DeepSeek Harness` 接入 `agy` ACP 触发 `403 TOS_VIOLATION` | 2026-12-13（社区申诉待复核） | 用户申诉称意外触发第三方 CLI/ACP 集成后整号被暂停服务且等待手工复核中。 | https://discuss.ai.google.dev/t/antigravity-suspension-on-macos-403-request-for-review-of-my-cli-integration/213218 |
| 观察池 | Google (`Antigravity` / `#213429`) | Antigravity CLI 持续出现 403 ToS 封禁申诉 | 2026-12-14（社区申诉待复核） | 反映 Google 对 Antigravity 终端与第三方客户端 OAuth 边界的自动化风控在周末至周一清晨持续保持高压，另伴随 AI Pro 周配额异常归零反馈。 | https://discuss.ai.google.dev/t/appeal-antigravity-cli-403-tos-suspension/213429 |
| 观察池｜未证实传闻 | Moonshot / Kimi（OrcaRouter 核查） | 辟谣 `Kimi K4` 不存在并澄清仅 7 月有非官方训练传述 | 2026-12-14（官方清单证实无此模型） | OrcaRouter 核查 Moonshot 12 月 14 日官方模型列表（仅含 `Kimi K3.1 Pro`/`K3`/`K2.7 Code`/`K2.6`），明确指出 `Kimi K4` 既无权重也无 API 端点，仅 7 月底快科技曾有未证实训练传闻（另 NVIDIA 论坛 12-13 存在 NIM 托管 `kimi-k3.1-pro` 404 运维波动，非官方下线）。 | https://www.orcarouter.ai/zh-CN/blog/gpt-6-3-astra-vs-kimi-k4 |
| 旧文回热｜观察池 | Mistral AI / 摩洛哥数字转型部 | 媒体再报 `Voxtral-Mini-4B-Realtime-Arabic`（实为 10 月上线旧权重） | 2026-12-13（旧文回热，原权重 2026-10 上线） | 非洲及科技简报 12 月 13 日因摩洛哥新任部长赴法会晤再度报道该 4.4B Apache-2.0 实时阿拉伯语/Darija 语音模型（480ms 延迟、8.82% 平均 CER）；经核对 Hugging Face 修订历史 `7c60cf2` 与第三方评测，该权重早于 2026 年 10 月上旬公开，故单列为旧文回热，不计入 24h 新模型发布。 | https://iafrica.com/mistral-and-morocco-release-open-source-ai-model-that-transcribes-darija-in-real-time/ |

---

**一句话总结**：过去 24 小时全球前沿实验室官方新闻相对克制，行业主线转向工程与生态纵深——xAI Grok Bot 扩展金融账户看板并面对企业合规重审，Meta FAIR 开源自演化 Agent RL 框架 ArtRL，而 MiniMax 通过在 M Plan 全档位自部署 DeepSeek V4.1 Flash 与优化 DeepInfer，正式点燃国内大模型厂商从单纯“模型拼参数”转向“异构推理 Infra + 混合订阅协同”的实用化竞争。

## 采集状态

- **扫描窗口**：`2026-12-13 11:00 CST` 至 `2026-12-14 11:23 CST`（主窗口），并回溯 `2026-12-11` 至 `2026-12-13` 查漏补缺，严格过滤已由 `2026-12-11`/`12`/`13` 日报收录条目；与当日 Claude、OpenAI、开源专题页重叠条目均已显式交叉引注。
- **核查范围**：共检索 98 个官方新闻、更新日志、GitHub 仓库、播客节目、开发论坛及评测榜来源（含 xAI/Grok 全部必查通道、10 档必查技术与官方播客、海外前沿及国内头部厂商独立通道），入选 47 条有效来源。
- **受限来源说明（11 项）**：`status.x.ai`、`forum.cursor.com`、`discuss.ai.google.dev`、`forum.trae.cn` 的 `.json` 接口、`latent.space/t/ainews`、`artrl.ai/`、`aistudio.google.com/docs/changelog`、`docs.cloud.google.com/.../release-notes`、`seed.bytedance.com/en/blog`、`www.minimaxi.com/news` 及部分官方 XML/RSS 源在抓取工具下受限或不可达，均已自动切换对应官方 HTML 页面、站内检索或 GitHub 官方仓库完成补全。

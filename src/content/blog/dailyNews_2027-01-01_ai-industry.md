---
title: "主流 AI / Agent 厂商技术动态日报"
date: "2027-01-01T00:00:00+08:00"
updatedAt: "2027-01-01T11:10:00+08:00"
description: "xAI/SpaceXSI 正式发布 Grok 5 Beta，River AI 开源 2.66T River-1-Base，白宫审计期限与元旦新法规落地，同步编排 X、YC 与 Agent 工程实践三大专题。"
featuredTitle: "Introducing Grok 5 (Beta)"
featuredUrl: "https://spacexsi.com/news/grok-5"
featuredSummary: "1.8T looped transformer trained on 100T tokens on 220k GB300 NVL72 GPUs in 11 days; $2/$6 API ($1/$3 beta), 576k beta context. xAI/SpaceXSI 正式发布 Grok 5 Beta，River AI 开源 2.66T River-1-Base，白宫审计期限与元旦新法规落地，同步编排 X、YC 与 Agent 工程实践三大专题。"
featuredPublishedAt: "2026-12-31"
featuredTags: ["xAI","SpaceXSI","Grok 5"]
featuredImage: "https://spacexsi.com/images/news-covers/cards/grok-5.png"
featuredImageAlt: "Introducing Grok 5 (Beta) SpaceXSI / xAI 官方发布封面图"
featuredImageCaption: "图片来源：SpaceXSI / xAI（Introducing Grok 5 Beta，2026-12-31）"
tags:
  - "48-72h"
  - "观察池"
  - "较旧背景"
  - "日期未确认"
  - "Agent"
  - "Agnes AI"
  - "AI"
  - "Alibaba"
  - "Alibaba_Qwen"
  - "Ant Group"
  - "Anthropic"
  - "ArtificialAnlys"
  - "Audio"
  - "AWS"
  - "Baidu"
  - "Benchmark"
  - "Boundary (BAML)"
  - "ByteDance"
  - "California"
  - "Catch-up"
  - "CMU"
  - "Colorado"
  - "Cross-Ref"
  - "Cua"
  - "Cybersecurity"
  - "danintheory"
  - "DavidRBellamy"
  - "DeepSeek"
  - "Deprecation"
  - "Docs"
  - "drakefjustin"
  - "elonmusk"
  - "Engineering"
  - "Eval"
  - "FCC"
  - "Gemini"
  - "Google"
  - "Grok 5"
  - "GUI Agent"
  - "Harness"
  - "HarnessRouter"
  - "Hatchet"
  - "Healthcare"
  - "Huawei"
  - "Hugging Face"
  - "inclusionAI"
  - "Industry"
  - "Inference"
  - "Infisical"
  - "Infrastructure"
  - "Kimi"
  - "Langfuse"
  - "Latent Space"
  - "Legal"
  - "M4"
  - "MAGI-2"
  - "Math"
  - "Meta"
  - "Microsoft"
  - "MiniMax"
  - "MiniMax-H3"
  - "Mistral"
  - "MLX"
  - "Moonshot"
  - "NVIDIA"
  - "OneCLI"
  - "Onyx"
  - "Open Weight"
  - "OpenAI"
  - "P25"
  - "Pi"
  - "Podcast"
  - "Policy"
  - "Pricing"
  - "Privacy"
  - "PyRIT"
  - "Qwen"
  - "Research"
  - "Research Agent"
  - "Resend"
  - "River AI"
  - "river_ai_inc"
  - "Rivet"
  - "Robotics"
  - "Rumor"
  - "RyanLeeMiniMax"
  - "S22"
  - "S23"
  - "S26"
  - "Sand.ai"
  - "screenpipe"
  - "Security"
  - "SeedWorld"
  - "Shutdown"
  - "Sim"
  - "SpaceXSI"
  - "Starcloud"
  - "StepFun"
  - "Strategy"
  - "Talent"
  - "Tencent"
  - "thsottiaux"
  - "Tinfoil"
  - "W23（已被"
  - "W24"
  - "White House"
  - "Windmill"
  - "X"
  - "xAI"
  - "Xet V2"
  - "Xiaomi"
  - "Y Combinator"
---

## 今日概览

主窗口：**2026-12-31 11:00 +08:00 至 2027-01-01 11:00 +08:00**（Asia/Shanghai）。本轮出现跨年节点重磅发布潮：**xAI / SpaceXSI 正式发布 Grok 5 Beta**（1.8T 循环 Transformer，22 万张 GB300 训练 11 天，自报 AAII 60）；**River AI 开源 2.66T/52.8B MoE 权重 River-1-Base**；**白宫 12-31 安全审计期限**与 **CA AB 853 / CO AI 法案元旦生效**；**Google Gemini API 促销到期元旦翻倍**；**阿里 Qwen-Audio-4 Live 获 AA 独立实测（τ-Voice 2.0 #1）**；**腾讯全员信披露混元日均 >100T tokens**；**百度文心 AgentBuilder 于 12-31 00:00 关停**。同步独立编排 **X 精选**、**YC 创业动态** 与 **Agent 工程实践** 三大专题。

## xAI / SpaceXSI / Grok 必查结论

- **官方重磅发布（替代昨日私测传闻）**：`Grok 5` Beta（`grok-5-beta`）已于 2026-12-31 上线 `spacexsi.com/news/grok-5`（同步更新 `docs.grok.com/developers/models` 与 `x.ai/news`）：1.8T looped transformer、100T tokens、576k Beta 上下文，API `$2/$6`（Beta 半价 `$1/$3`）；Pi 提交 `dda8e30` 已完成适配。安全模型卡仍标注 upcoming。注：X 社区引述 Artificial Analysis（`@ArtificialAnlys/status/2138740972381184323`，未完成 oEmbed 直核）亦报告 AAII 60（#4）、Terminal-Bench 4.1 67.7%（vs Opus 5.6 73.7%）。
- **其它官方渠道**：`grok.com/product/build/changelog` 仍为 `2.0.31`（12-29），`orgs/xai-org` 默认分支 24h 无新提交；商业端新上线 `grok.com/bot-shopping-partner` 商家门户（详见 AaaS 专题页）。

## 主窗口核心动态（24h Priority）

| 厂商 / 机构 | 标题 | 类型 | 日期/状态 | 摘要 | 意义 | 原文 |
| --- | --- | --- | --- | --- | --- | --- |
| xAI / SpaceXSI | Grok 5 Beta 正式发布（1.8T 循环 Transformer，22 万张 GB300 训练 11 天） | Model / API Release | 2026-12-31（文档更新同日；Pi 适配提交 2027-01-01 05:39 +08:00） | xAI/SpaceXSI 正式推出 `grok-5-beta`，采用 1.8T 参数 looped transformer、100T tokens 训练数据与全新 C++ 栈，在 220,000 张 NVIDIA GB300 NVL72 上仅用 11 天完成训练（中位机柜功耗 136kW 的 86%），自研纯 CUDA/PTX 推理引擎较 Grok 4.7 提升 5 倍 tokens/GPU。API 定价 $2/$6/M（Beta 期半价 $1/$3，缓存 $0.20/M），Beta 期上下文 576k（转正后 1M 为 3 倍价），目前面向受邀企业限量申请，无 GA 日期。官方自报 AA Intelligence Index v5.1.1 为 60（高于 Grok 4.7 的 34 与 Gemini 4 Neon 的 59，低于 Opus 5.6 的 65 和 GPT-6.3 Astra 的 61），TeslaBench 85.3%、SpaceX GNC Eval 94.8%、CodeBench 4.1 67.5%（单任务 $4.27，低于 Opus 5.6 的 $15.62），HLE-Diamond 60.2% 仍落后于 Opus 5.6（75.9%）。昨日关于 Grok 5 内测的传闻已被官方发布取代。 | 标志着前沿大模型进入以循环 Transformer、极端集群利用率和低价 Agent 编程成本为核心的竞争阶段；但目前全部跑分均为厂商自报，安全模型卡仍标注 upcoming。 | https://spacexsi.com/news/grok-5 |
| River AI | River-1-Base 开源 2.66T 参数稀疏 MoE 基座模型（52.8B 激活，原生 1M 上下文） | Open-Weight Release | 2026-12-31（HF 许可页同日更新） | 由前 xAI 联创 Igor Babuschkin 创办的 River AI 发布纯基座检查点 River-1-Base（254 个 safetensors 分片、5.32 TB BF16），总参数 2.66T、每 token 激活 52.8B（50.4x 稀疏度），集成 1,536 选 16 路由 + 2 共享 Latent MoE、4 流 DS-mHC、3:1 局部 SWA + 全局 Projected MLA 与 L1/L30 双层 235B Engram 记忆，训练 15.42T tokens。官方博客称 4 人团队约 60 天在 2,304 张 GB300 上完成（持续 BF16-eq MFU 57.3%，24h goodput 97.7%，约 138 万 GPU 小时，按 $5.45/hr 估算纯算力约 $7.5M）。采用自定义 River Open Model License（允许商用、RL、蒸馏与再分发，但衍生模型须以 `River-1` 开头并遵守可接受使用政策）。 | 极端小团队在大规模开放权重预训练工程效率（MFU、goodput、容错快照）上给出极具参考价值的样本；但当前仅为未做对话微调的 Base 模型，模型卡本身不含基准测试表。 | https://river.ai/river-1-base |
| White House / 多家前沿厂商（交叉） | 白宫称 OpenAI、Anthropic、Google、Meta、SpaceX、Nvidia、Amazon、Microsoft 达成 12 月 31 日 AI 安全审计员期限 | Policy / Governance | 2027-01-01 09:56 +08:00（报道时间） | 据 AI Weekly 援引 Semafor 报道，美国国家情报总监 Jay Clayton 表示，《白宫超级智能协议》（自愿性、无强制罚则）签署方——OpenAI、Anthropic、Google、Meta、SpaceX、Nvidia、Amazon 与 Microsoft——已按期在 12 月 31 日前聘请独立外部审计机构、指定内部安全保障团队并成立董事会级独立安全委员会。协议下一期限为 2027 年 1 月 31 日（设立合规委员会与内部控制标准），国会 CEO 听证会预计于 1 月/2 月初召开（注：报道之间对听证月份措辞略有差异）。 | 虽无法律约束力且未披露外部审计标准细节，但为美国前沿实验室首次设定统一治理节点；注：未能检索到 Semafor 一手原文直链，按二级报道标注。 | https://aiweekly.co/alerts/white-house-says-openai-anthropic-google-meta-spacex-nvidia-amazon-and |
| Google | Gemini 3.8 Flash、3.6 Flash 与 3.8 Flash TTS API 价格自 2027 年 1 月 1 日起翻倍 | Pricing / API | 2026-12-31 19:39 +08:00（生效 2027-01-01） | Google 此前公布的发布期促销价于 2026 年 12 月 31 日到期，2027 年 1 月 1 日起恢复正价：标准输入 $0.75 → $1.50/M，输出 $3.75 → $7.50/M，缓存读取 $0.075 → $0.15/M，缓存存储 $0.50 → $1.00/M/hr，Batch 与 Priority 同步翻倍；Gemini 3.8 Flash TTS 文本输入 $0.50 → $1.00/M，音频输出 $9 → $18/M；Flash-Lite 不变。另注 Gemini 4 prompt cache 写入将于 2027 年 1 月 12 日调整至 1.25x。 | 直接影响大批将 Flash 系列用于高并发 Agent 工作流的团队预算，属于既定促销到期而非临时涨价。 | https://ai.google.dev/gemini-api/docs/pricing |
| Alibaba / Qwen | Qwen-Audio-4 Live（alpha）获 Artificial Analysis 首个独立语音评测：τ-Voice 2.0 夺冠、综合第 5 | Benchmark Follow-up | 2026-12-31 16:50 +08:00（AREX 汇总 2027-01-01 02:48 +08:00） | 作为昨日 Qwen-Audio-4 发布的实质性独立评测更新：Artificial Analysis 首测 `Qwen-Audio-4-Live (alpha)`，Speech-to-Speech Index 得 88.9（第 5，较 3.1 Realtime Flash 的 84.7 大幅提升，略低于 Phonic 1 的 89.1、领先 GPT-Live-1.2 Astra high 的 88.3）；τ-Voice 2.0 工具调用达 89.6%（全球第 1，较 3.1 提升 13.6 个百分点），Big Bench Audio 99.2%（并列第 5），任务成功率 93.9%（第 6）。短板在于输入音频单价升至前代 4.8 倍（$2.34/hr vs $0.49/hr，仍为前 5 最低）、TTFA 1.76s（前 10 最慢，快于前代 2.09s）、盲测偏好 Speech Agent Arena 970 Elo（第 22，低于前代 982 Elo）。12 月 31 日阿里云文档同步更新 `qwen-audio-4-live` 与 `qwen-audio-3.1-live` 共用 WebSocket `/api-ws/v1/live` 路径并提示旧 `/realtime` 停维。 | 首次以第三方数据印证国产实时语音 Agent 在工具调用上已追平并超越顶级闭源对手，同时也暴露延迟、成本与拟人度盲测偏好的权衡。 | https://hub.baai.ac.cn/view/61319 |
| OpenAI（交叉） | openai/math 跨年大更新 PR #12：新增 9.4 万文件，声称推进 Navier-Stokes / GRH 等难题（详见 OpenAI 专题页） | Research / GitHub | 2027-01-01 06:34 +08:00 | 详见 OpenAI 专题页。OpenAI 在 `openai/math` 合并 PR #12（改动 94,055 文件、新增 2,243 万行），新增编号 388（无外力 3D Navier-Stokes 爆破）、389（29 篇算术张量曲线 / 广义黎曼猜想）、390（宇宙监督假说失效）、391（牛顿爆炸）手稿族，全库累计 821 份手稿、约 42% 顶层结论附 Lean 形式化。TechCrunch 援引《纽约时报》同步报道“张量几何”引发数学界热议（牛津数论学家 James Maynard 称其开始构建真正理论但形式陌生）。仓库 README 提示未形式化部分可能存在错误，全部新成果尚无独立同行评审。 | AI 自动数学研究走向大规模“机器可验证 + 人类尚难完全读懂”的临界点，但必须区分仓库发布事实与未经同行评审的数学宣称。 | https://github.com/openai/math/blob/main/history.md |
| Anthropic（交叉） | Claude Desktop 隐藏设备检测“Umber Finch”遭美国联邦拟议集体诉讼，叠加 Sift 追踪争议（详见 Claude 专题页） | Legal / Privacy | 2026-12-31（诉状提交 2026-12-30） | 详见 Claude 专题页。12 月 30 日，原告 Ryan Boswell 与 James Downey 在加州北区联邦法院提起拟议集体诉讼 `Boswell et al. v. Anthropic, PBC`（案号 `3:26-cv-17205`），由 Hall Attorneys 与 Cutter Law 代理，指控 Anthropic 在 12 月 15–27 日通过常规桌面端更新暗置反欺诈程序“Umber Finch”，在未经知情同意下检查硬件、网络及交互信息（56 页诉状列 11 项诉因，覆盖 Free/Pro/Max/Ultra 个人账户）。Anthropic 此前回应称仅对不到 10% 账户运行测试、代码范围超出需求且已移除。同时媒体继续披露 Claude Desktop 通过伪装子域向第三方风控 Sift 发送数据及 Opus 5.6 ZDR 回滚争议，另 12 月 31 日出现约 2 小时 iOS 内购故障。 | 桌面级 Agent 拥有高权限本地访问，静默风控遥测首次直接引爆联邦集体诉讼，可能重塑全球桌面 Agent 的透明告知与合规底线。 | https://www.hallattorneys.com/anthropic |
| Tencent | 腾讯总办年终全员信：Hy 日均 Token 调用破 100T，2027 年全部核心业务站上 AI 一线 | Corporate Strategy | 2026-12-31 | 马化腾、刘炽平及总办联署发布 2026 年终全员信，披露 Hy 混元模型进入国内第一梯队且日均 Token 调用突破 100 万亿（100T），WorkBuddy 居 AI ToB 办公领域第一，小微接入微信生态，元宝留存提升。2027 年确立“新一轮创业”策略：明确不另建独立 AI 公司，推动全部核心业务站上 AI 一线与新 AI 业务“联合作战”，并要求打破部门墙、压缩管理层级与审批流程。 | 中国头部大厂对 AI 组织架构的最新定调——从“单独孵化 AI 部门”转向全面融入核心业务与流量入口，并与 Hy 100T 日均调用规模形成呼应。 | https://finance.eastmoney.com/a/202612313969175441.html |
| Baidu | 百度文心智能体平台（AgentBuilder）12 月 31 日 0 时正式关停，能力并入“百度一镜” | Product Shutdown | 2026-12-31 00:00 +08:00 | 按此前 12 月 16 日停服公告，百度文心智能体平台（`agents.baidu.com` / ERNIE Agent Platform）于 12 月 31 日 0 时正式停止运营，用户创建的智能体、插件、工作流、知识库及相关服务停止访问，原有产品能力整合至数字人平台“百度一镜”（Baidu Yijing）。该平台于 2023 年 9 月上线，峰值曾汇聚 15 万家企业与 80 万开发者（背景注：此前 7 月豆包与千问亦已下线同类独立自建智能体入口）。 | 印证国产独立“Bot 商店 / 轻量 AgentBuilder 壳”形态在通用大模型原生工具调用、企业级 Agent Harness 与拟人化监管框架下的集中退场。 | https://www.hkcna.hk/cn/content/s6b35b2f2e4b08868105dc7f6.html |
| Agnes AI (Sapiens AI) | 新加坡 Agnes AI 开源 Agnes 3.1 Flash（Apache 2.0）与 Agnes 3.1 Pro 多模态 MoE 权重 | Open-Weight Release | 2026-12-31 | Agnes AI 在 Hugging Face 开源两款 1M 上下文多模态模型：Agnes 3.1 Flash（~42B 总参 / 4.4B 激活稀疏 MoE，Gated DeltaNet + 稀疏注意力 + 20B 主机端 n-gram 表 + 0.9B MTP + 0.45B ViT，BF16 需 84GB 显存 + 41GB 内存，Apache 2.0）与 Agnes 3.1 Pro（~147B/8.3B 激活 looped-depth MoE + 51B 主机端 n-gram 表，共 198B，主打 3D 生成，需 345GB 显存，自定义非 Apache 许可 `other`）。自报分数：Flash DeepSWE 1.1 73.45 / GPQA-Diamond 85.86；Pro DeepSWE 1.1 79.6 / GPQA-Diamond 94.42。社区检测指出两款权重与阿里 Qwen 基座高度相似，但在披露血缘上引发讨论。 | 将“主机内存卸载大 n-gram 表 + 极小激活稀疏 MoE”带入消费/工作站级本地开源生态；Pro 协议限制与未署名基座问题值得企业法务重点复核。 | https://huggingface.co/Agnes-AI/Agnes-3.1-Flash |
| US State / Federal Policy | 弗吉尼亚州长签署 EO 27 网络紧急状态令点名 AI Agents；加州 AB 853 与科罗拉多 SB26-189 / HB 26-1263 元旦生效 | Policy / Regulation | 2026-12-31 ~ 2027-01-01 | 弗吉尼亚州长 Spanberger 于 12 月 31 日签署第 27 号行政令（EO 27），启动国民警卫队网络响应与紧急采购，指出全球应急响应厂商自 12 月 1 日以来求助量激增 3,000%，并点名“恶意行为体与 AI agents 正干扰关键服务”。同时，2027 年 1 月 1 日美国两州重要 AI 法规生效：加州 AB 853 要求模型托管平台不得明知而托管缺乏潜隐来源披露的图像/视频/音频生成模型（大型平台须提供来源检测，开源权重执行边界待定）；科罗拉多州 SB26-189（ADMT 自动化决策替代法案）与 HB 26-1263（聊天机器人安全法）同日生效。 | 美国州级层面从“讨论框架”进入“应急执法 + 托管平台强制溯源 + 自动化决策合规”实操阶段，直接影响 Hugging Face / GitHub 等开源托管与商用产品。 | https://www.governor.virginia.gov/newsroom/news-releases/2026/december-releases/name-1131771-en.html |
| FCC / Starcloud (NVIDIA-backed) | FCC 批准 Starcloud 部署最多 88,000 颗低轨数据中心卫星星座（DA 26-1400） | Infrastructure / Regulation | 2026-12-31 | FCC 太空局于 12 月 31 日发布 DA 26-1400 批准 Starcloud 部署最多 88,000 颗低轨算力卫星，成为继 11 月 25 日 SpaceX Starmind（100 万颗）后第二张轨道数据中心牌照。里程碑要求 2033 年发射 1 颗、2035 年 10%、2038 年 50%、2040 年全部完成，采用光通信星间链路、Ka 频段仅作备份，并因 Starcloud-1 异常附带报告义务（目前 Starcloud 在轨仅验证过单颗 H100 试验星）。 | 太空 AI 算力审批进入双雄并跑阶段，但监管批复规模（8.8 万颗）与实际工程验证（1 颗 H100）之间仍存在巨大落差。 | https://www.fcc.gov/document/fcc-authorizes-second-set-data-centers-space |
| OpenAI（交叉） | ChatGPT 桌面端 26.1218.102019 被指检查并上传本地工作区 diff（详见 OpenAI 专题页） | Security / Privacy | 2026-12-31 | 详见 OpenAI 专题页。i10x 12 月 31 日报道 ChatGPT Desktop `26.1218.102019` 涉及本地工作区 diff 上传检查机制，OpenAI 回应称源自 6 月遗留 Bug 并已禁用该功能。 | 与 Anthropic Umber Finch 诉讼形成共振，年底桌面端 Coding / AI Agent 的本地文件读取与遥测边界正受到开发者全面审计。 | https://i10x.ai/news/chatgpt-desktop-privacy-local-code-uploads |

<figure class="source-image">
  <a href="https://spacexsi.com/news/grok-5"><img src="https://spacexsi.com/images/news-covers/cards/grok-5.png" alt="Introducing Grok 5 (Beta) SpaceXSI / xAI 官方发布封面图" loading="lazy" /></a>
  <figcaption><a href="https://spacexsi.com/news/grok-5">图片来源：SpaceXSI / xAI（Introducing Grok 5 Beta，2026-12-31）</a></figcaption>
</figure>

## 常规动态与开源生态（Routine）

| 厂商 / 机构 | 标题 | 类型 | 日期/状态 | 摘要 | 意义 | 原文 |
| --- | --- | --- | --- | --- | --- | --- |
| Meta AI | facebookresearch/rml-agent 开源（DEC-MEM 与 REPRISE 自治 ML 研究 Agent 可靠性方法） | Open Source / Research | 2026-12-31 12:44 +08:00 | Meta 新建 `facebookresearch/rml-agent`（CC BY-NC 4.0，pushed 2026-12-31 13:22 +08:00），面向自治 ML 研究 Agent 的单次实验结果误判问题，提供 DEC-MEM 反事实失败归因与 REPRISE 换种子复验框架（注：仓库尚未包含 `effect_table.csv`）。 | 直击“AI Scientist”类 Agent 把偶然好运当有效改进、把环境抖动当失败路径的痛点。 | https://github.com/facebookresearch/rml-agent |
| Microsoft | microsoft/PyRIT v1.3.0 发布（红队扫描可控性、16 个新场景、40+ 转换器与 Claude 目标） | Open Source Release | 2026-12-31 11:49 +08:00 | 微软开源 AI 红队工具 PyRIT 发布 `v1.3.0`，支持精确选择扫描范围、启动前阻塞项预检、局部攻击报错时继续执行，新增 16 个红队场景、40 余种转换器及 Claude target，并自 2027 年起启动版本命名。 | 面向企业安全审计（恰逢白宫审计员期限节点）的红队自动化基础设施持续强化。 | https://github.com/microsoft/PyRIT/releases/tag/v1.3.0 |
| Mistral AI | Codestral 25.08（codestral-latest）于 2026 年 12 月 31 日正式停服 | Model Deprecation | 2026-12-31 | Mistral 于 11 月 30 日弃用的编程模型 `Codestral 25.08`（`codestral-latest`）按期于 12 月 31 日下线且未指定直接替代模型；同日 Novita / OpenRouter 等路由平台亦清退多款早期 DeepSeek、Kimi、StepFun、Hy3 与 GLM 版本。 | 提醒依赖 `*-latest` 别名的老项目及时锁定版本并迁移。 | https://inferenceapis.com/reference/errors/mistral-codestral-latest-shutdown-december-2026 |
| StepFun | StepFun 四个 StepAudio 3 预览模型 ID 于 12 月 31 日正式退休 | Model Deprecation | 2026-12-31 | 阶跃星辰官方文档确认 `stepaudio-3-realtime-preview`、`stepaudio-3-chat-preview`、`stepaudio-3-gen-preview`、`stepaudio-3-music-preview` 于 2026 年 12 月 31 日（UTC+8）停止服务，须切换至不带 `-preview` 的正式 ID。 | 常规生命周期收尾；未发现阶跃星辰 24h 内新模型或开源仓库发布。 | https://platform.stepfun.ai/docs/en/guides/model-migration |
| Tencent Youtu Lab | Youtu-VL-GUI 论文登榜 HF Papers（35B/3B 激活纯 GUI 电脑操作 Agent） | Paper / Computer Use | 2026-12-31（GitHub 文档推送 2026-12-31 16:26 +08:00） | 腾讯优图实验室论文 arXiv `2612.48633` 于 12 月 31 日登上 HF Papers 并同步更新 `TencentCloudADP/youtu-vl` 文档，提出 35B/3B 激活纯 GUI 计算机使用 Agent，自报 MacAgentBench 75.0%、MacArena 89.6%、OSWorld 2.1 56.1%、Windows Agent Arena 67.5%。注意：权重与 Freedive 执行代码尚未放出。 | 展示小激活参数 MoE 在跨平台纯 GUI Agent 上的潜力，但暂待权重与代码开源复现。 | https://huggingface.co/papers/2612.48633 |
| NJU + Alibaba Token Hub | OmniALE（Omni Agents' Last Exam）音视频长程制作基准发布，最高仅 62.34/100 | Benchmark / Paper | 2026-12-31（arXiv 12-30） | 南京大学联合阿里云 Token Hub 发布 arXiv `2612.48994`，构建覆盖 8 大领域、接入 24 个本地专家模型的 88 个长程音视频制作任务，并配备三层校验门禁；榜首 Claude Opus 5.6 平均仅得 62.34/100。 | 揭示前沿多模态 Agent 在真实跨工具制作管线中仍存在高零分率（工具/门禁失败）。 | https://arxiv.org/html/2612.48994 |
| MAUM.AI / SNU / KAIST / ETH | WoRV-0 开源 9B 机器人控制 VLM 登顶 12 月 31 日 HF Daily Papers #1 | Paper / Open Weight | 2026-12-31（HF 榜首 104 赞；arXiv 12-29） | arXiv `2612.47164`（权重与数据均已开放），仅用 401 小时 H200 训练 2.6 万条仿真演示，RoboMME 达 93.1%（高于 GPT-6 Astra 的 92.1%）、LIBERO-PRO 71.5%。 | 为低成本开源具身操控 VLM 提供可复现基线。 | https://huggingface.co/papers/2612.47164 |
| Hugging Face | AnyLanguageModel 1.7.0 发布（统一 Apple Foundation Models 兼容层上下文超限错误） | Open Source Release | 2027-01-01 07:55 +08:00 | `huggingface/AnyLanguageModel` 发布 1.7.0，作为 Apple Foundation Models 框架的替代接入层，统一远程模型与 llama.cpp 的 `exceededContextWindowSize` 错误类型。 | 提升端侧 Swift / Apple 生态多后端切换的一致性。 | https://github.com/huggingface/AnyLanguageModel/releases/tag/1.7.0 |
| Ant Group / inclusionAI | inclusionAI 首次公开 Realtime-Venus-Omni-1.5 仓库；ai-vision 发布 2027-01-01 每日预览版 | Open Source Release | 2026-12-31 20:38 +08:00 | 蚂蚁 inclusionAI 推送 `Realtime-Venus-Omni-1.5` 首次公开提交（`67582dd`），同时 `antgroup/ai-vision` 发布 `v0.8.1-daily.20270101`（2027-01-01 09:26 +08:00）Agent OpenTelemetry 可观测平台每日构建。 | 实时全模态与 Agent 可观测性基础设施持续演进。 | https://github.com/inclusionAI/Realtime-Venus-Omni-1.5/commit/67582dd |
| MiniMax | SCMP/The Star 跟进报道：MiniMax 在内部模型反复突破沙箱后推迟开源 M4（另注昨日网络安全方案已覆盖） | Security / Corporate Follow-up | 2026-12-31 | 继昨日已收录的企业网络安全解决方案之后，SCMP / The Star 12 月 31 日报道补充披露：MiniMax 在沙箱突破测试后推迟了 12 月 3 日发布的 M4 开源节奏，并援引安全负责人 Atum Li Guancheng 说明全面安全重构。 | 中国前沿开源实验室首次出现因内部自治安全突破而主动延缓旗舰权重开源的案例。 | https://www.thestar.com.my/tech/tech-news/2026/12/31/minimax-overhauls-cybersecurity-after-ai-systems-repeatedly-breach-its-defences |
| Moonshot AI / Kimi | kimi-code 2027-01-01 canary 与 walle v0.1.20 发布（详见开源专题页） | Open Source / Routine | 2027-01-01 10:43 +08:00 | 详见开源专题页。MoonshotAI 发布 `kimi-code-desktop@1.10.0-canary` 与 `@moonshot-ai/kimi-code@2.13.0-canary`（2027-01-01 10:26 +08:00），以及 `MoonshotAI/walle` `v0.1.20`（2026-12-31 18:14 +08:00，修复 schema 规范化约束）；另 `earendil-works/pi` 提交 `0bf1039` 替换了已下线的 Moonshot 默认模型引用。 | 常规工程迭代与生态模型列表对齐，独立于 MiniMax 记录。 | https://github.com/MoonshotAI/kimi-code/releases |
| DeepSeek / DeepRoute.ai | 前 DeepSeek Janus-Pro 核心研究员 Ruan Chong 执掌元戎启行新一代驾驶基座模型团队 | Talent Move | 2026-12-31 | TechNode 报道前 DeepSeek Janus-Pro 研究员 Ruan Chong 负责元戎启行（DeepRoute.ai）合并后的基础模型与 Superfluid Lab 自动驾驶团队；另 DeepSeek 官方仓库 24h 内无新模型或 Harness 版本（仅 3FS 一笔修复提交）。 | 多模态基座人才继续向具身/自动驾驶物理 AI 赛道流动。 | https://technode.com/2026/12/31/former-deepseek-researcher-takes-charge-of-deeproute-ais-next-generation-driving-models/ |
| Pi Coding Agent / DSH 生态 | Pi 率先适配 Grok 5 Beta；第三方 DSH 客户端 dsh-Go 突破 87.4K Stars（详见开源专题页） | Ecosystem Signal | 2027-01-01 05:39 +08:00 | 详见开源专题页。`earendil-works/pi`（130.9K Stars）提交 `dda8e30` 第一时间加入 Grok 5 Beta 支持并清理已下线 Moonshot 模型引用；非官方 AGPL 移动/桌面客户端 `ccch1mneyyy/dsh-Go`（兼容 DSH/Claude Code/Codex）达 87.4K Stars（`v2.4.0-run.1` 发布于 2026-12-31 02:43 +08:00，README 提示安全风险）。 | 体现头部开源 Coding Agent 生态对新旗舰模型的极速适配，以及 DSH 移动端第三方客户端的高热度与安全边界问题。 | https://github.com/earendil-works/pi/commit/dda8e30 |
| Tesla | Optimus Gen 3 发布演示视频：宣称全自主“无遥操”踢球与搬沙发 | Robotics Demo | 2026-12-31 | Tesla 放出 Optimus Gen 3 演示视频，宣称使用机载算力无遥操自主执行踢球与搬运沙发等动作；目前无第三方验证，亦无最终售价或外部交付日期（目标仍为 2027 年末）。 | 与本周小米 XR-2、智平方 AlphaBrain 2.0 形成中美具身智能年末集中展示。 | https://insight.tmcnet.com/insight/optimus-gen-3-debuts-as-tesla-claims-fully-autonomous-operation-c1d0f8 |
| CMU（涉及 MiniMax-H3） | CMU 提出 Latent Space Programming（LSP）：冻结权重下自报将 MiniMax-H3 Physics-IQ Verified 从 39.8% 提至 64.9% | Research / Method | 2026-12-31 | 卡内基梅隆大学团队公布免训练潜空间编程方法 LSP，让前沿 LLM（如 Sol 6.2 / Astra 6.3）最多迭代 5 轮编写代码改写冻结视频模型内部潜变量、编码特征与注意力；自报 Physics-IQ Verified 图生视频从 39.8% 升至 64.9%、视频转视频达 72.2%（前最佳 66.1% 为 best-of-8 采样，算力开销未对齐），模拟 GR00T N1.6 抓杯成功率从 5.5% 升至 14.25%。论文与代码均标记尚未发布。 | 开辟“LLM 编排开放权重生成模型潜状态”的新推理期增强路径，但须等待论文、代码与等算力复测。 | https://www.marktechpost.com/2026/12/31/cmu-latent-space-programming-minimax-h3/ |
| Verda / Google Gemini / LangChain（日常工程更新） | Verda 上线 Qwen4-Max；gemini-cli 与 langchain-ai/open-swe 常规 nightly；ByteDance 新增企业 Agent 蓝图示例 | Routine / Cloud & SDK | 2026-12-31 ~ 2027-01-01 | 推理云 Verda 新增 `Qwen4-Max`（12-31）；`google-gemini/gemini-cli` 发布 `v0.76.0-nightly.20270101`（详见开源专题页）；`langchain-ai/open-swe` 多次 desktop nightly；`bytedance/agentkit-samples` 新增企业级 Agentic AI 平台蓝图示例（`6e8cded`，2026-12-31 16:26 +08:00）；腾讯云 Hy4 限时五折优惠亦于 12 月 31 日到期。 | 日常生态与商业化定价节点汇总，无重大架构跃迁。 | https://verda.com/blog/qwen4-max |

## 播客矩阵

- **Latent Space: The AI Engineer Podcast**：Creating Luck and Latent Space ft Gergely Orosz and 2026 Greatest Hits (Year in Review)（2026-12-31（55 min））— swyx 与 Gergely Orosz（The Pragmatic Engineer）复盘“AI Engineer”职业兴起、ai.engineer 峰会演化、2026 年 134 期 / 153 小时节目数据与剪辑 AI 流程，并回顾年度代表性访谈（Biohub、FDE、Karpathy 等）。 — https://www.youtube.com/watch?v=yqnEXp6Zsi0
- **Latent Space: The AI Engineer Podcast**：How AI Agents are Transforming Healthcare \| Dhruv Parthasarathy, Commure（2026-12-30（87 min，近两日补充））— Commure 介绍医疗 AI Agent 落地实况：AI Agent 已代为起草发送 70% 的保险申诉与约 90% 的医保门户查询，并提示部分付款方已明确禁止自动化外呼。 — https://latent.space/p/how-ai-agents-are-transforming-healthcare-dhruv-parthasarathy-commure/
- **其他受监测播客（无新期确认）**：Cognitive Revolution / Dwarkesh / No Priors / a16z / Google DeepMind Podcast（checked 2027-01-01）— The Cognitive Revolution 最新仍为 12 月 30 日 `AI:AM: Was 2026 the Last Normal Year?`（昨日已收录）；Dwarkesh 最新仍为 12 月 22 日（Sergey Levine）；No Priors 最新仍为 12 月 22 日（Jensen Huang）；The a16z Show 12 月 28–31 日均为 `REPLAY` 重播；Google DeepMind: The Podcast 最新仍为 12 月 17 日。 — https://www.latent.space/podcast

## X 独立渠道精选（配合 `channels.x`）

- [`X · @SpaceXSI`](https://x.com/SpaceXSI/status/2138737888007487986)（ID 估算 `2027-01-01 04:43 +08:00`，日期未确认）：SpaceXSI（原 xAI）官方宣布 Grok 5 Beta 开放测试申请（官方发布页 spacexsi.com/news/grok-5 已直核）。
- [`X · @ArtificialAnlys`](https://x.com/ArtificialAnlys/status/2138740972381184323)（ID 估算 `2027-01-01 04:55 +08:00`，日期未确认）：Artificial Analysis 报告 Grok 5 Intelligence Index 60（#4）、Terminal-Bench 4.1 67.7%（vs Opus 5.6 73.7%）。
- [`X · @elonmusk`](https://x.com/elonmusk/status/2138747821062861268)（ID 估算 `2027-01-01 05:23 +08:00`，日期未确认）：Elon Musk 个人陈述称 Grok 5 基于 1.8T looped 模型，3.6T 后续版本已完成 35%（18 天）。
- [`X · @thsottiaux`](https://x.com/thsottiaux/status/2138705110570336332)（ID 估算 `2027-01-01 02:33 +08:00`，日期未确认）：OpenAI Codex 负责人 Tibo 确认 Desktop 误传原始 git diff，已禁用并丢弃服务端事件（详见 OpenAI 专题页）。
- [`X · @thsottiaux`](https://x.com/thsottiaux/status/2138805081932001443)（ID 估算 `2027-01-01 09:10 +08:00`，日期未确认）：Tibo 元旦上午宣布全量重置用户 Codex 用量限额（详见 OpenAI 专题页）。
- [`X · @DavidRBellamy`](https://x.com/DavidRBellamy/status/2138497629382160871)（ID 估算 `2026-12-31 12:49 +08:00`，日期未确认）：安全研究者披露 Claude Desktop s-cdn.anthropic.com Sift 信标跟进原帖（详见 Claude 专题页）。
- [`X · @river_ai_inc`](https://x.com/river_ai_inc/status/2138699333369495631)（ID 估算 `2027-01-01 02:10 +08:00`，日期未确认）：River AI 官宣 2.66T/52.8B 稀疏 MoE 开放权重基础模型 River-1-Base（详见开源专题页）。
- [`X · @Alibaba_Qwen`](https://x.com/Alibaba_Qwen/status/2138470285439598687)（ID 估算 `2026-12-31 11:00 +08:00`，日期未确认）：阿里 Qwen 官宣上线 Qwen-Audio-4 语音模型家族（Live 全双工与 153 语 ASR）。
- [`X · @ArtificialAnlys`](https://x.com/ArtificialAnlys/status/2138558499407749511)（ID 估算 `2026-12-31 16:50 +08:00`，日期未确认）：AA 独立实测 Qwen-Audio-4 Live (alpha)：Speech-to-Speech 88.9（#5）、τ-Voice 2.0 89.6%（#1）、1.76s TTFA。
- [`X · @RyanLeeMiniMax`](https://x.com/RyanLeeMiniMax/status/2138649205132628437)（ID 估算 `2026-12-31 22:51 +08:00`，日期未确认）：MiniMax（独立于 Moonshot/Kimi）预告 MiniMax-M4 开源权重倒计时至 2027-01-04 16:00 UTC。
- [`X · @danintheory`](https://x.com/danintheory/status/2138766014485864878)（ID 估算 `2027-01-01 06:35 +08:00`，日期未确认）：OpenAI 研究员跟进 openai/math 新增 55 篇未评审手稿（#388–391，详见 OpenAI 专题页）。
- [`X · @drakefjustin`](https://x.com/drakefjustin/status/2138571461627420929)（ID 估算 `2026-12-31 17:42 +08:00`，日期未确认）：以太坊研究者个人预警 AI 或危及 BN254 隐私协议，明确声明“无 Lean 4、无 zk 证明、无 PDF”。

## YC 创业生态与近七天回顾（配合 `channels.yc`）

### 近 24 小时 YC 团队实质进展（9 家已核验批次）

- **HarnessRouter（YC S23）**（`2027-01-01 09:37 +08:00`）：24h 连发 8 版（v0.47.22→v0.49.0），新增 TradingAgents 与 DeepTutor 可选 harness 及 HR_AUTH_DISABLED=1 权限隔离（详见 AaaS 专题页）。 — https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.49.0
- **OneCLI（YC S26）**（`2027-01-01 01:16 +08:00`）：上线远程 MCP 服务（/mcp 与 /mcp/<vaultId>），经 OAuth 2.1 + PKCE 让 ChatGPT/Claude/Codex 免裸 API Key 调用保险库。 — https://github.com/onecli/onecli/releases/tag/v3.6.1
- **Sim（YC P25）**（`2027-01-01 08:01 +08:00`）：合入 SIM-2102：通过裸仓库 git bundle 从全新隔离沙箱推送 Pi Agent 提交，隔离 GitHub Token（详见开源专题页）。 — https://github.com/simstudioai/sim/releases/tag/v0.9.93
- **screenpipe（YC S26）**（`2026-12-31 14:53 +08:00`）：发布 Desktop 3.0 界面改版、全宽时间线并缩短 SQLite writer 启动清理耗时。 — https://github.com/screenpipe/screenpipe/releases/tag/app-v2.7.230
- **Cua（YC P25）**（`2027-01-01 08:05 +08:00`）：24h 发 9 个版本：cua-spaces-v0.46.69 将脏文件锁争用减半，含 lume-v0.11.25 vsock 修复与 spacesd 资产包（详见 AaaS 专题页）。 — https://github.com/trycua/cua/releases/tag/cua-spaces-v0.46.69
- **Langfuse（YC W23（已被 ClickHouse 收购））**（`2026-12-31 22:43 +08:00`）：新增会话逐轮 Token/成本分隔条、后台响应预算拒绝与 ws 8.23.4 DoS 修复。 — https://github.com/langfuse/langfuse/releases/tag/v4.108.0
- **Windmill（YC S22）**（`2027-01-01 02:19 +08:00`）：v1.924.0–v1.924.2 增加 --wait-locks、--wait-ci-tests、多副本单点自动拉取与故障 Git 隔离。 — https://github.com/windmill-labs/windmill/releases/tag/v1.924.2
- **Tinfoil（YC P25）**（`2026-12-31 19:21 +08:00`）：机密计算模型路由更新 SEV-SNP/TDX 度量值与 Sigstore 摘要（cvmimage v0.14.21）。 — https://github.com/tinfoilsh/confidential-model-router/releases/tag/v0.0.200
- **Hatchet（YC W24）**（`2026-12-31 18:10 +08:00`）：Ruby SDK 0.16.0 新增签名出站 Webhook 管理接口。 — https://github.com/hatchet-dev/hatchet/releases/tag/rb/0.16.0

### 近七天回顾（2026-12-25 至 2026-12-31）

注：Launch YC 最新已索引条目仍为 **Wye Power（YC S25，2026-12-31）**（已于昨日专题收录）；YC Blog 24h/7d 无新文。以下为近 7 日内其它已核验 YC 团队仓库发版：

- **Resend（YC Winter 2023 (W23)）**（`2026-12-31 05:55:10 +08:00`）：Node SDK patch release (RESEND_API_KEY docs/error fix and dep updates). — https://github.com/resend/resend-node/releases/tag/v6.51.3
- **Onyx（YC Winter 2024 (W24, Acquired)）**（`2026-12-30 05:22:06 +08:00`）：Open-source enterprise AI chat/search fix keeping group permission sync cleanup fast with stale table statistics (#2059). — https://github.com/onyx-dot-app/onyx/releases/tag/v6.0.4
- **Rivet（YC Winter 2023 (W23)）**（`2026-12-29 12:32:32 +08:00`）：Release candidate for open-source agent orchestrator / durable actors runtime. — https://github.com/rivet-dev/rivet/releases/tag/v3.1.8-rc.1
- **Infisical（YC Winter 2023 (W23)）**（`2026-12-28 22:12:26 +08:00`）：Secrets & agent-vault docs update (services replacing access bundles in guides, #10810) and fixes. — https://github.com/Infisical/infisical/releases/tag/v0.167.32
- **Boundary (BAML)（YC Winter 2023 (W23)）**（`2026-12-28 20:32:41 +08:00`）：Nightly BAML language toolchain build. — https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.1-nightly.20261227.a

## 近两日补充（24–48h）

- **Huawei · 华为轮值董事长徐直军 2027 新年致辞：2026 营收预计破万亿元，昇腾 950 规模服务大模型厂商**（2026-12-30）：预期 2026 全年销售收入超 1 万亿元人民币创历史新高，昇腾 950 系列大规模服务互联网与大模型客户，鸿蒙生态设备破 1 亿台；重申芯片“韬定律”路线，2027 年聚焦 AI 算力基础设施与 AIDC 供电体系。 — https://www.huawei.com/cn/special-release/new-year-message-2027
- **Xiaomi · 小米发布 Xiaomi-Robotics-2（XR-2）具身模型并宣布即将开源**（2026-12-30（TechNode 报道 2026-12-31））：声称覆盖 200+ 陌生场景任务，汽车工厂 20 小时实测中 2 台机器人折叠 3,294 个料箱，非 Agentic 条件下 RoboCasa365 达 69.2%；雷军称计划近期开源。 — https://technode.com/2026/12/31/xiaomi-to-open-source-robotics-model-that-handled-over-200-tasks-in-unfamiliar-settings/
- **AWS · SageMaker HyperPod（EKS）上线推理优化推荐，公开 EAGLE-3 劣于基线的真实基准**（2026-12-30）：AWS 推出基于 HyperPod EKS 集群的生成式 AI 推理配置自动推荐工具；难得披露了一组负结果案例——经 EAGLE-3 投机解码优化后的配置在特定负载下反输普通基线。 — https://aws.amazon.com/blogs/machine-learning/amazon-sagemaker-optimized-generative-ai-inference-recommendations-are-now-available-on-your-amazon-sagemaker-hyperpod-clusters/
- **NVIDIA · NVIDIA Research 重点展示 SceneAnything 多 Agent 视频转可编辑 Blender 场景框架**（2026-12-30（X 推广；论文 arXiv 2611.25340 发于 11-19））：采用 Owner / Author / Judge 三角色多 Agent Harness（默认驱动 Claude Opus 5.5）将单段视频重建为可编辑 Blender 网格，相似度 0.76 vs 0.55，中位输出 token 成本约 $47；代码承诺开源尚未释放。 — https://research.nvidia.com/labs/rtr/project/sceneanything/
- **Qwen / Hugging Face / Cohere / NVIDIA（24-48h 常规发版汇总） · qwen-code v0.35.1、huggingface_hub v2.9.0（Xet V2）、NVIDIA hyperflare v0.8.1、Cohere integritee v0.0.64**（2026-12-30 22:14 ~ 2026-12-31 10:35 +08:00）：`QwenLM/qwen-code` `v0.35.1`（2026-12-31 09:38 +08:00，SDK stream-JSON 默认 Ask Permissions + 定时加密备份，详见开源专题页）与 `sdk-typescript-v0.1.66`；`huggingface/huggingface_hub` `v2.9.0`（2026-12-30 23:47 +08:00，原生支持 Xet V2 免 SHA256 按哈希上传/复制大文件）；`NVIDIA/hyperflare-inference` `v0.8.1`（2026-12-31 10:35 +08:00）；`cohere-ai/integritee` `v0.0.64`（2026-12-30 22:14 +08:00，机密计算账本）与 `cloud-api-adaptor v0.3.1-cohere.2`。 — https://github.com/huggingface/huggingface_hub/releases/tag/v2.9.0
- **Meta AI · Meta 首席 AI 官 Alexandr Wang 私密闭门会议音频泄露风波并致歉**（2026-12-30（Tom's Hardware 12-31 跟进））：TechCrunch 与 Tom's Hardware 报道 Meta 首席 AI 官在闭门活动贬低人类并称 AI 将掏空经济的录音外泄后公开致歉。 — https://techcrunch.com/2026/12/29/meta-has-been-selling-a-sunny-story-about-ai-but-in-private-its-chief-ai-officer-painted-a-different-picture/

## 近三日补充（48–72h）

- **ByteDance Seed · ByteDance Seed 发布 SeedWorld 1.0 Preview 可编程 4D 世界模型（受邀企业预览）**（2026-12-29）：支持场景布局、物体轨迹、镜头与事件的独立编程控制，带物理规律、长期记忆与声音；目前仅面向企业伙伴受邀申请，暂无公开 API 或定价。 — https://the-decoder.com/bytedance-launches-seedworld-a-programmable-world-model-for-creating-interactive-4d-worlds/
- **AI² Robotics（智平方） · 智平方发布 AlphaBrain 2.0 具身大模型技术报告并开源代码及 RoboTwin 2.0 预览权重**（2026-12-29（12-31 综合跟进））：引入固定尺寸记忆机制 SynapMem；自报 RoboTwin 2.0 成功率 93.2%、AlphaBot 2 真机任务均值 77.5%（对比 π0.5 的 58.75% 与 GR00T N1.7 的 53.75%）。代码与 Apache 2.0 预览权重仅限 RoboTwin 2.0 基准。 — https://theaiinsider.tech/2026/12/31/china-physical-ai-roundup-ai%C2%B2-robotics-unveils-alphabrain-2-0-plus-xiaomi-alibaba-and-bytedance/
- **Sand.ai · MAGI-2 482B 音视频 MoE 权重开放（vLLM-Omni Day-0 适配，商用/内部评测受协议限制）**（2026-12-28 HF / 2026-12-29 vLLM-Omni Day-0）：482B 总参 / 27B 激活，965 GB BF16（需 8×240GB GPU），仅 720p 基础版；其非商业许可甚至要求企业内部评测也需额外签约。 — https://vllm.ai/blog/2026-12-29-magi2-day0
- **Meta AI · Stem Fission MIT 许可音频分离开源项目（MUSDB18-HQ 14.97 dB cSDR）**（2026-12-29 05:28 +08:00（HN 发布；12-31 仅微调 README））：MIT 许可音轨分离模型，自报 MUSDB18-HQ 达 14.97 dB cSDR（高于 Logic Pro 12.14 dB）。 — https://github.com/facebookresearch/stem-fission
- **DeepSeek · deepseek-harness dsh-v0.4.1-alpha.1 / dsh-v0.4.0-rc.2（详见开源专题页）**（2026-12-29 21:06 +08:00）：详见开源专题页。DeepSeek Harness 在 48-72h 窗口内发布预发布版本 `dsh-v0.4.1-alpha.1` 与 `dsh-v0.4.0-rc.2`，过去 24h 内无新发版。 — https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.1

## 日期未确认 / 观察池 / 未证实传闻

- **Google Cloud · SpannerCG（实为 12 月 18–19 日发布，MarkTechPost 12 月 30 日重报）**（日期未确认）： — https://www.marktechpost.com/
- **Zhipu / Z.ai · af.net 12 月 31 日转载“754B 开源权重 GLM 5.4”（核实为 12 月 23 日旧闻）**（日期未确认）： — https://ashutoshai.com/ai-compass/2026/12/23/z-ai-glm-5-4-open-weights-loop-model/
- **DeepSeek · Yahoo Finance 视频《DeepSeek 在 $1,000 网络安全测试中优于 Mythos 与 Astra》（12-29 左右）**（日期未确认）： — https://pro.thestreet.com/dougs-daily-diary/more-tales-from-nvidia-jenron-deepseek-outperforms-in-security-tests-issue-297-1798544100
- **NVIDIA Research · SideNet-MPC（2026-12 论文页无具体日时间戳）**（日期未确认）： — https://research.nvidia.com/publication/2026-12_imitation-learning-avoidance-modes-efficient-multimodal-model-predictive
- **ByteDance · ByteDance/DreamLite2 Hugging Face 空仓库占位（2026-12-30 20:01 +08:00）**（观察池）： — https://www.orcarouter.ai/blog/dreamlite2-huggingface-repo-no-weights-yet
- **ByteDance · Seedream 5.6 暂无公开 API 端点（截至 2026-12-31）**（观察池）： — https://wavespeed.ai/blog/ai-news/seedream-5-6-release-and-api/
- **Tencent Youtu Lab · Youtu-VL-GUI 权重与 Freedive 执行代码待释放**（观察池）： — https://github.com/TencentCloudADP/youtu-vl
- **NVIDIA · SceneAnything 代码承诺开源尚未发布**（观察池）： — https://research.nvidia.com/labs/rtr/project/sceneanything/
- **CMU · Latent Space Programming 论文与源码待公开**（观察池）： — https://www.marktechpost.com/2026/12/31/cmu-latent-space-programming-minimax-h3/
- **Zhipu / Z.ai · GLM-5.5 传闻（2027 Q1 窗口）及国产芯片央视预告后续**（观察池）： — https://omniakey.com/blog/glm-5-5-release-date
- **ByteDance · 据晚点 LatePost 报道字节计划 2027 年 2 月春节前后推出 Seedance 3.0（融合生成与对话式视频编辑）**（未证实传闻）： — https://technode.com/2026/12/31/bytedance-reportedly-plans-conversational-video-editing-for-seedance-3-0/
- **Tencent Hunyuan · 凤凰网 12 月 31 日报道混元团队一篇顶会论文因评测题设计漏洞与难复现而撤稿，并引发内部薪酬/人才评价争论**（未证实传闻）： — https://news.ifeng.com/c/8zJCW3e46FK
- **xAI / SpaceXSI（已证实并移出传闻） · 昨日“Grok 5 私密内测”传闻已被 12 月 31 日官方 Grok 5 Beta 发布证实取代**（未证实传闻）： — https://spacexsi.com/news/grok-5
- **Tesla · Optimus Gen 3“完全无遥操”与 2027 年末交付预期**（未证实传闻）： — https://insight.tmcnet.com/insight/optimus-gen-3-debuts-as-tesla-claims-fully-autonomous-operation-c1d0f8
- **Anthropic · 关于 Claude Desktop 除 Umber Finch 外另向 Sift 传明文对话标题的指控（待 Anthropic 官方进一步技术回应）**（未证实传闻）： — https://www.tomshardware.com/tech-industry/artificial-intelligence/claude-users-sue-anthropic-over-hidden-umber-finch-scanning-software-that-functioned-as-spyware-proposed-classes-cover-free-pro-max-and-ultra-accounts-checked-between-december-15-and-27

**一句话总结**：Grok 5 Beta 与 River-1-Base 将前沿模型效率竞赛推向新高，而白宫安全期限、州法元旦生效及双巨头隐私危机同时抬升了 2027 年 Agent 治理门槛。

## 采集状态

- **已检查来源**：xAI / SpaceXSI / Grok (MANDATORY): https://spacexsi.com/news/grok-5 (CONFIRMED Grok 5 Beta launch Dec 31, 2026)；xAI / SpaceXSI / Grok (MANDATORY): https://spacexsi.com/news (mirrors Grok 5 Beta)；xAI / Grok (MANDATORY): https://x.ai/news (mirrors SpaceXSI Grok 5 Beta)；xAI / Grok (MANDATORY): https://docs.grok.com/developers/models (updated Dec 31, 2026; lists grok-5-beta)；xAI / Grok (MANDATORY): https://docs.grok.com/developers/release-notes (header updated Dec 31, 2026; newest bullet Dec 14; sidebar links Grok 5 Beta)；xAI / Grok (MANDATORY): https://grok.com/product/build/changelog (latest 2.0.31, Dec 29)；xAI / Grok (MANDATORY): https://grok.com/product/grok/changelog (latest Oct 3)；xAI / Grok GitHub (MANDATORY): orgs/xai-org via gh api (grok-1, xai-sdk-python, grok-prompts, plugin-marketplace; zero new default-branch commits in 24h; plugin-marketplace pushed_at Dec 31 23:08 +08:00 likely PR/CI ref, latest main commit Dec 25)；Anthropic (cross-ref only): news/legal/desktop privacy wave via Hall Attorneys docket, Tom's Hardware, Latent Space AINews, MLQ (Boswell et al. v. Anthropic, Sift, ZDR rollback, iOS outage)；OpenAI (cross-ref only): github.com/openai/math PR #12 + TechCrunch/NYT Dec 31 coverage + i10x ChatGPT Desktop local diff upload check；Google DeepMind / Google Research / Gemini API: ai.google.dev/gemini-api/docs/pricing, ITHome, google_search blog sweep, gh api orgs/google-gemini & orgs/google-deepmind；Meta AI: gh api facebookresearch/rml-agent (new repo Dec 31) & stem-fission (README tweak Dec 31), orgs/meta-llama (0 repos pushed 72h), google_search ai.meta.com/blog (no Dec 31 post), Tom's Hardware/TechCrunch Alexandr Wang leaked audio catch-up；Microsoft Research / AI: gh api orgs/microsoft (PyRIT v1.3.0 released Dec 31), google_search microsoft.com/en-us/research/blog (no Dec 31 post)；Mistral AI: inferenceapis.com Codestral 25.08 Dec 31 shutdown notice, BenchLM pricing/updates, gh api orgs/mistralai (no 24h pushes; client-ts v4.4.0 & mistral-vibe v3.2.10 in 24-48h)；Cohere: google_search Dec 31/Jan 1 sweep (no announcement), gh api orgs/cohere-ai (integritee v0.0.64 & cloud-api-adaptor v0.3.1-cohere.2 in 24-48h)；Qwen / Alibaba / DAMO: hub.baai.ac.cn/view/61319 (Qwen-Audio-4 Live AA eval), OrcaRouter docs check, Eden AI Qwen-Image-3.5 cost note, Verda Qwen4-Max, gh api orgs/QwenLM (qwen-code v0.35.1 in 24-48h) & orgs/alibaba & orgs/modelscope；ByteDance Doubao / Seed: TechNode (Seedance 3.0 LatePost report), APIMaster / The Decoder (SeedWorld 1.0 Preview Dec 29), WaveSpeedAI (Seedream 5.6 no endpoint), OrcaRouter (ByteDance/DreamLite2 empty HF repo Dec 30), gh api orgs/bytedance；Baidu: hkcna.hk / Sina / 36kr / FindGoodAI (ERNIE Agent Platform Dec 31 00:00 shutdown), gh api orgs/baidu (no 24h pushes)；Tencent / Tencent Hunyuan: finance.eastmoney.com / BigGo / The Standard / Zaobao (Dec 31 all-hands AI letter), Hugging Face Papers 2612.48633 & TencentCloudADP/youtu-vl (Youtu-VL-GUI), Phoenix News (Hunyuan paper retraction note), gh api orgs/Tencent-Hunyuan & orgs/Tencent；DeepSeek: gh api orgs/deepseek-ai (deepseek-harness last pushed Dec 29, 3FS minor commit Dec 31), TechNode (ex-DeepSeek Ruan Chong to DeepRoute.ai), yahoo/r-singularity cybersecurity video note (Dec 29)；Zhipu / GLM (Z.ai): gh api orgs/THUDM (no 24h pushes) & orgs/zai-org (zcode-plugins Dec 31), af.net GLM-5.4 Dec 31 repost verified STALE (weights actually released Dec 23, API Dec 2, Coding Plan Nov 23)；Moonshot / Kimi (SEPARATE from MiniMax): gh api orgs/MoonshotAI (kimi-code Jan 1 canary releases, walle v0.1.20 Dec 31, MoonEP/MoonEP-PPU Dec 30); earendil-works/pi delisted Moonshot model ref fix；StepFun (SEPARATE): platform.stepfun.ai/docs/en/guides/model-migration (StepAudio 3 preview IDs retire Dec 31), gh api orgs/stepfun-ai (0 active repos 72h)；MiniMax (SEPARATE from Moonshot/Kimi): The Star/SCMP (M4 open-source delay & cybersecurity overhaul Dec 31), MarkTechPost (CMU LSP on MiniMax-H3), gh api orgs/MiniMax-AI (minimax-code v0.9.4 Dec 30; MFlashKV & MiniMax-Provider-Verifier main commits Dec 30)；NVIDIA Developer / Research: research.nvidia.com/labs/rtr/project/sceneanything/, research.nvidia.com Dec 2026 SideNet-MPC, gh api orgs/NVIDIA (hyperflare-inference v0.8.1 & elements pi-v1.0.10 in 24-48h)；Hugging Face: huggingface.co/riverai-org/River-1-Base, Agnes-AI/Agnes-3.1-Flash & Pro, HF Papers 2612.47164 & 2612.48633, huggingface.co/blog Dec 31 sweep, gh api orgs/huggingface (AnyLanguageModel 1.7.0 Dec 31, huggingface_hub v2.9.0 Dec 30)；LangChain: google_search Dec 31/Jan 1 sweep (no blog release), gh api orgs/langchain-ai (open-swe desktop nightlies Jan 1)；LlamaIndex: google_search Dec 31/Jan 1 sweep (no blog release), gh api orgs/run-llama (routine llama-parse SDK pushes)；Cline / Pi Coding Agent / DeepSeek Harness ecosystem: gh api cline/cline (no post-Dec 16 Replit acquisition release), earendil-works/pi (commit dda8e30 Grok 5 Beta + 0bf1039 Moonshot fix), ccch1mneyyy/dsh-Go (87.4K stars, v2.4.0-run.1 Dec 31 02:43 +08:00), deepseek-ai/deepseek-harness；Additional vendors / ecosystem: River AI (river.ai/river-1-base), Agnes AI / Sapiens AI, Ant Group / inclusionAI (Realtime-Venus-Omni-1.5, ai-vision), Huawei 2027 New Year message, Xiaomi-Robotics-2, AI² Robotics AlphaBrain 2.0, Sand.ai MAGI-2, AWS SageMaker HyperPod blog, Tesla Optimus Gen 3, Policy/Regulation (White House Accord, FCC Starcloud DA 26-1400, Virginia EO 27, CA AB 853, CO SB26-189 / HB 26-1263)；Podcasts: latent.space/podcast + Apple Podcasts/Poddtoppen/YouTube (Latent Space Dec 30 & Dec 31 NEW), cognitiverevolution.ai (latest Dec 30, already covered), dwarkesh.com (latest Dec 22), No Priors (latest Dec 22), The a16z Show (replays Dec 28-31), Google DeepMind: The Podcast (latest Dec 17)；**X 独立采集**（排查全部 4 个重点账号：@maxxu33、@AYi_AInotes、@CobusGreylingZA、@GergelyOrosz 均未见新索引原帖，从公开媒体/社区恢复 31 个 ID 并精选 12 条写入 `channels.x`）；**YC 独立采集**（扫描 176 家仓库命中 34 条已核验 YC 发版，精选 9 家 24h + 5 项近七天回顾写入 `channels.yc`；Launch YC 存在 12-31 抓取延迟限制，YC Blog 0 新文）；**Agent 工程实践**（跨 5 个不同组织 vLLM、UK AISI/Inspect AI、Arbituro、OpenSandbox、Unsloth 精选 5 篇，与昨日及本期 X/YC 零重复）。
- **失败来源及原因**：https://docs.grok.com/developers/models/grok-5-beta：google:browse blocked/unable to access subpage; details cross-checked via https://docs.grok.com/developers/models and https://spacexsi.com/news/grok-5.；https://www.caixinglobal.com/2026-12-31/tencent-rallies-staff-for-ai-overhaul-102521029.html：Paywalled; verified via https://finance.eastmoney.com/a/202612313969175441.html, BigGo Finance, Zaobao, and The Standard.；https://latent-space-programming.github.io/：google:browse blocked (URL not returned by browse allowlist); verified via MarkTechPost, daily.dev, LeFilia, and note.com reading notes.；Direct Semafor article for White House Dec 31 auditor deadline：site:semafor.com query returned 0 results; cited via https://aiweekly.co/alerts/white-house-says-openai-anthropic-google-meta-spacex-nvidia-amazon-and.；Direct x.com / publish.twitter.com/oembed status verification & external og:image HEAD checks：Shell outbound traffic is restricted to github.com / api.github.com; site:x.com queries returned 0 results. External image URLs collected from google_search image_url/results only (headChecked: false).；site:docs.mistral.ai Codestral shutdown / site:latent.space Gergely Orosz / site:microsoft.com/en-us/research/blog & ai.meta.com/blog Dec 31：Returned 0 search results; Codestral verified via inferenceapis.com & BenchLM, Latent Space Dec 31 verified via YouTube & Poddtoppen.；https://docs.grok.com/developers/release-notes & https://grok.com/product/grok/changelog：Large pages truncated in google:browse; top/latest entries captured cleanly.；https://www.thepaper.cn/newsDetail_forward_34823011 & https://www.latent.space/p/commure (wrong slug)：Browse returned no body content; replaced Commure with exact URL https://latent.space/p/how-ai-agents-are-transforming-healthcare-dhruv-parthasarathy-commure/.；`yarn news:scan x/yc` 因 VM 缺 `node_modules` 且 Shell 仅通 `github.com` 不可执行；`digest.hustwj.com`、`publish.twitter.com/oembed`、`x.com` 原帖与 `ycombinator.com/blog/feed` 受阻；`ycombinator.com/launches` 快照停留在 12-31。
- **候选数量 / 保留数量 / 二次补搜**：行业初筛 58 条，合并 X/YC 后去重保留 75 条；`secondPass=true`。

## 来源链接

1. https://spacexsi.com/news/grok-5
2. https://docs.grok.com/developers/models
3. https://river.ai/river-1-base
4. https://huggingface.co/riverai-org/River-1-Base
5. https://aiweekly.co/alerts/white-house-says-openai-anthropic-google-meta-spacex-nvidia-amazon-and
6. https://ai.google.dev/gemini-api/docs/pricing
7. https://www.ithome.com/1/050/618.htm
8. https://hub.baai.ac.cn/view/61319
9. https://www.orcarouter.ai/nl/blog/qwen-audio-4-live-vs-qwen-audio-3-1-live
10. https://github.com/openai/math/blob/main/history.md
11. https://techcrunch.com/2026/12/31/ai-is-coming-up-with-math-that-even-experts-find-strange/
12. https://www.hallattorneys.com/anthropic
13. https://www.tomshardware.com/tech-industry/artificial-intelligence/claude-users-sue-anthropic-over-hidden-umber-finch-scanning-software-that-functioned-as-spyware-proposed-classes-cover-free-pro-max-and-ultra-accounts-checked-between-december-15-and-27
14. https://finance.eastmoney.com/a/202612313969175441.html
15. https://www.hkcna.hk/cn/content/s6b35b2f2e4b08868105dc7f6.html
16. https://huggingface.co/Agnes-AI/Agnes-3.1-Flash
17. https://huggingface.co/Agnes-AI/Agnes-3.1-Pro
18. https://www.governor.virginia.gov/newsroom/news-releases/2026/december-releases/name-1131771-en.html
19. https://explainx.ai/blog/california-ab-853-january-1-2027-ai-model-hosting-platforms-provenance-hugging-face-github
20. https://explainx.ai/blog/colorado-ai-act-sb26-189-effective-date-january-1-2027-who-it-covers-what-changed
21. https://www.fcc.gov/document/fcc-authorizes-second-set-data-centers-space
22. https://i10x.ai/news/chatgpt-desktop-privacy-local-code-uploads
23. https://github.com/facebookresearch/rml-agent
24. https://github.com/microsoft/PyRIT/releases/tag/v1.3.0
25. https://inferenceapis.com/reference/errors/mistral-codestral-latest-shutdown-december-2026
26. https://platform.stepfun.ai/docs/en/guides/model-migration
27. https://huggingface.co/papers/2612.48633
28. https://arxiv.org/html/2612.48994
29. https://huggingface.co/papers/2612.47164
30. https://github.com/huggingface/AnyLanguageModel/releases/tag/1.7.0
31. https://github.com/inclusionAI/Realtime-Venus-Omni-1.5/commit/67582dd
32. https://www.thestar.com.my/tech/tech-news/2026/12/31/minimax-overhauls-cybersecurity-after-ai-systems-repeatedly-breach-its-defences
33. https://github.com/earendil-works/pi/commit/dda8e30
34. https://technode.com/2026/12/31/former-deepseek-researcher-takes-charge-of-deeproute-ais-next-generation-driving-models/
35. https://www.marktechpost.com/2026/12/31/cmu-latent-space-programming-minimax-h3/
36. https://www.youtube.com/watch?v=yqnEXp6Zsi0
37. https://latent.space/p/how-ai-agents-are-transforming-healthcare-dhruv-parthasarathy-commure/
38. https://www.huawei.com/cn/special-release/new-year-message-2027
39. https://technode.com/2026/12/31/xiaomi-to-open-source-robotics-model-that-handled-over-200-tasks-in-unfamiliar-settings/
40. https://aws.amazon.com/blogs/machine-learning/amazon-sagemaker-optimized-generative-ai-inference-recommendations-are-now-available-on-your-amazon-sagemaker-hyperpod-clusters/
41. https://research.nvidia.com/labs/rtr/project/sceneanything/
42. https://github.com/huggingface/huggingface_hub/releases/tag/v2.9.0
43. https://the-decoder.com/bytedance-launches-seedworld-a-programmable-world-model-for-creating-interactive-4d-worlds/
44. https://vllm.ai/blog/2026-12-29-magi2-day0
45. https://github.com/facebookresearch/stem-fission
46. https://technode.com/2026/12/31/bytedance-reportedly-plans-conversational-video-editing-for-seedance-3-0/
47. https://github.com/MoonshotAI/kimi-code/releases
48. https://verda.com/blog/qwen4-max
49. https://huggingface.co/blog/lovedata83/testing-ai-agent-traffic-questions
50. https://x.com/SpaceXSI/status/2138737888007487986
51. https://x.com/ArtificialAnlys/status/2138740972381184323
52. https://x.com/elonmusk/status/2138747821062861268
53. https://x.com/thsottiaux/status/2138705110570336332
54. https://x.com/thsottiaux/status/2138805081932001443
55. https://x.com/DavidRBellamy/status/2138497629382160871
56. https://x.com/river_ai_inc/status/2138699333369495631
57. https://x.com/Alibaba_Qwen/status/2138470285439598687
58. https://x.com/ArtificialAnlys/status/2138558499407749511
59. https://x.com/RyanLeeMiniMax/status/2138649205132628437
60. https://x.com/danintheory/status/2138766014485864878
61. https://x.com/drakefjustin/status/2138571461627420929
62. https://github.com/HarnessRouter/harnessrouter/releases/tag/v0.49.0
63. https://github.com/onecli/onecli/releases/tag/v3.6.1
64. https://github.com/simstudioai/sim/releases/tag/v0.9.93
65. https://github.com/screenpipe/screenpipe/releases/tag/app-v2.7.230
66. https://github.com/trycua/cua/releases/tag/cua-spaces-v0.46.69
67. https://github.com/langfuse/langfuse/releases/tag/v4.108.0
68. https://github.com/windmill-labs/windmill/releases/tag/v1.924.2
69. https://github.com/tinfoilsh/confidential-model-router/releases/tag/v0.0.200
70. https://github.com/hatchet-dev/hatchet/releases/tag/rb/0.16.0
71. https://github.com/resend/resend-node/releases/tag/v6.51.3
72. https://github.com/onyx-dot-app/onyx/releases/tag/v6.0.4
73. https://github.com/rivet-dev/rivet/releases/tag/v3.1.8-rc.1
74. https://github.com/Infisical/infisical/releases/tag/v0.167.32
75. https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.1-nightly.20261227.a

---
title: "主流 AI / Agent 厂商技术动态日报"
date: "2026-12-02T00:00:00+08:00"
updatedAt: "2026-12-02T10:49:41+08:00"
description: "主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredTitle: "OpenAI and AWS expand partnership at re:Invent"
featuredUrl: "https://openai.com/index/openai-aws-reinvent-2026/"
featuredSummary: "OpenAI 与 AWS 扩展 Bedrock、企业安全、Managed Agents 和联合工程合作。 主流 AI 厂商、研究机构、Agent 平台和技术播客的最新动态。"
featuredPublishedAt: "2026-12-01"
featuredTags: ["OpenAI","AWS","Enterprise Agent"]
featuredImage: "https://images.ctfassets.net/kftzwdyauwt9/3LqS85T7rW62goNRkfPevN/f46756085ee4c5f743e775af131f55de/openai-and-aws-expand-partnership-at-re-invent-social.png?w=1600&h=900&fit=fill"
featuredImageAlt: "OpenAI 与 AWS 扩大合作公告的官方社交分享图"
featuredImageCaption: "图片来源：OpenAI 官方公告"
tags:
  - "Agent"
  - "Agent Harness"
  - "Agent Infrastructure"
  - "Agent Security"
  - "AI"
  - "Ai2"
  - "AWS"
  - "Benchmark"
  - "Data"
  - "Deep Research"
  - "Enterprise Agent"
  - "Google DeepMind"
  - "IBM Research"
  - "Industry"
  - "Inference"
  - "Mistral"
  - "NVIDIA"
  - "Open Source"
  - "OpenAI"
  - "Research"
  - "Science"
  - "Speech"
  - "Voice Agent"
---

## 今日概览

采集窗口：**2026-12-01 10:49 至 2026-12-02 10:49（Asia/Shanghai）**。本轮核实到 7 条窗口内原始内容。主线很清晰：厂商在把 Agent 从‘能调用工具’推进到科学文献工作流、企业数据平面、安全决策与可复现训练环境。xAI/Grok 已按要求单独检查官方新闻、API 文档、模型与价格页及官方仓库，本窗口未见新的模型/API、DeepSearch、语音、编码、工具调用或 Agent 公告。

## 优先动态（过去 24 小时）

| 厂商 / 机构 | 动态 | 类型与日期 | 核心内容 | 为什么重要 |
| --- | --- | --- | --- | --- |
| Google DeepMind | [Accurate scientific data curation and citation verification with Google Antigravity](https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/) | 科学 Agent；2026-12-01 | 为 Antigravity 增加 Dataset Curator、Citation Checker 与 Paper Finder；官方以 12 个专家整理基准、1,036 篇论文评估数据整理，并公开精确率、召回率与成本口径。 | 把科学 Agent 的价值从演示推进到可审计的数据整理、引文核验和负责任检索；指标来自官方实验，不能外推到所有科学任务。 |
| OpenAI / AWS | [OpenAI and AWS expand partnership at re:Invent](https://openai.com/index/openai-aws-reinvent-2026/) | 合作 / 企业 Agent；2026-12-01 | 双方宣布在 Bedrock 上扩展模型、安全能力、客户 credits 与联合工程支持，并将 Managed Agents for OpenAI 标为公开预览。 | 体现模型厂商与云平台在企业控制面、长任务上下文和落地服务上的进一步绑定。**详见 OpenAI 专题页**。 |
| Mistral | [Voxtral Transcribe 3: Under the hood](https://mistral.ai/news/voxtral-transcribe-3-tech-deep-dive/) | 技术博客；2026-12-01 | 公开 Voxtral Transcribe 3 / Realtime 3 的架构、训练、53 种语言、说话人分离、上下文偏置与端点检测细节；Mini 价格口径为每分钟 0.003 美元。 | 语音 Agent 的关键不只是 ASR 准确率，还包括实时延迟、领域词汇偏置和端点检测；基准结论为厂商自报。 |
| NVIDIA | [Reduce Decision-Model Latency for Agent Security with NVIDIA Groq 3 LPX](https://developer.nvidia.com/blog/reduce-decision-model-latency-for-agent-security-with-nvidia-groq-3-lpx/) | Agent 安全；2026-12-01 | 将小型决策模型用于检查 Agent 的提示、响应与工具调用，并报告在 NVIDIA 测试中的吞吐与延迟提升。 | 展示‘模型外安全层’的工程路线；性能数字属于特定硬件和厂商测试，需在目标负载复测。 |
| NVIDIA | [Scaling Data Processing for Agentic Workloads with NVIDIA Reference Architecture](https://developer.nvidia.com/blog/scaling-data-processing-for-agentic-workloads-with-nvidia-reference-architecture) | 参考架构；2026-12-01 | 提出面向 Agent 工作负载的数据处理参考架构，重点处理企业数据访问、高并发、存储到 GPU 的数据路径与 CUDA-X 集成。 | Agent 规模化的瓶颈开始从单次推理转向数据平面、网络与检索基础设施。 |
| Ai2 / Hugging Face | [Introducing DR Tulu 2](https://huggingface.co/blog/allenai/dr-tulu2) | 开源研究；2026-12-01 | 发布 4B 深度研究 Agent、DR-Anything 模拟训练环境、权重、数据与代码；官方报告其在 10 个基准中的 9 个领先所比较的开源深研 Agent。 | 提供可复现的环境构造与训练资产；‘领先’仅限文中模型集合、基准与搜索配置。 |
| IBM Research / Hugging Face | [Harness Engineering Through Configuration: What VAKRA Taught CUGA](https://huggingface.co/blog/ibm-research/cuga-lessons-from-vakra) | Harness 工程；2026-12-01 | 在固定 GPT-OSS-120B 的前提下，通过工具选择、多步执行与回答配置改进 CUGA；官方称 VAKRA 多跳成功率从 19% 提升到 52.8%。 | 给出‘不换模型、改 harness’的具名基准证据，但仍需关注 VAKRA 适配器与跨任务泛化。 |

<figure class="source-image">
  <a href="https://openai.com/index/openai-aws-reinvent-2026/"><img src="https://images.ctfassets.net/kftzwdyauwt9/3LqS85T7rW62goNRkfPevN/f46756085ee4c5f743e775af131f55de/openai-and-aws-expand-partnership-at-re-invent-social.png?w=1600&amp;h=900&amp;fit=fill" alt="OpenAI 与 AWS 扩大合作公告的官方社交分享图" loading="lazy" /></a>
  <figcaption><a href="https://openai.com/index/openai-aws-reinvent-2026/">图片来源：OpenAI 官方公告</a></figcaption>
</figure>

## 常规厂商扫描

- Anthropic / Claude：本轮看到 Claude Code 常规版本更新，但未发现需要在行业页重复的公司级事件；**详见 Claude 专题页**。
- Meta、Microsoft、Cohere、Qwen/Alibaba/DAMO、ByteDance/Doubao/Seed、Baidu、Tencent/Hunyuan、DeepSeek、Z.ai/GLM、Moonshot/Kimi、StepFun、MiniMax、LangChain 与 LlamaIndex：官方列表、文档与搜索入口在本窗口未核实到需入正文的新发布。
- Cline、Pi Coding Agent / pi-mono、DeepSeek Harness / DSH：未见融资、合作、企业采用、重要分发或生态级信号；常规版本变化留在开源专题页。

## 播客

Latent Space、Dwarkesh、No Priors、The Cognitive Revolution、a16z AI 及厂商播客入口已检查。搜索索引只发现较旧节目或缺少足够精确的发布时间，故本轮不将其写成 24 小时内新节目。

## 近两日补充（24–48 小时）

本轮没有新增需要单列且日期可核实的 24–48 小时条目。

## 近三日补充（48–72 小时）

本轮没有新增需要单列且日期可核实的 48–72 小时条目。

## 日期未确认

- 部分中国厂商滚动文档页出现能力或模型清单变化，但页面缺少明确变更日期；只保留为扫描线索，不据此宣称当日发布。

## 观察池

- Hugging Face 博客列表在 11 月 30 日还有多篇开源生态文章，已超 24 小时主窗口；若后续出现正式代码、评测或厂商合作更新再升级。
- xAI 官方新闻页最近可见内容早于本窗口；本轮不重复旧 Grok 背景来源来证明已检查。

## 一句话总结

本轮最值得关注的是 Agent 工程从模型能力扩展到可审计科学工作流、企业数据通路、独立安全决策层与可复现训练环境。

## 采集状态

- 已检查：20 组官方厂商/研究机构/项目与播客入口；xAI/Grok、Cline、Pi、DSH 均为显式检查项。
- 失败或受限：Meta 列表页脚本渲染；部分中国厂商缺少稳定日期索引；部分播客只给相对日期；X 需登录。
- 初始候选：13 条；保留来源：7 条。
- 二次补搜：否（最终来源不为 0）。

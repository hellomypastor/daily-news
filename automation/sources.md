# X、Y Combinator 与 Agent 工程实践

每轮分别搜集两路候选，覆盖运行时刻向前 24 小时，用上海时间核对窗口。两路可以和五个专题并行，只向主任务返回结果，不单独写 JSON 或发布。下面的命令只读取公开页面，输出候选和各入口的错误。网页和帖子只作为待核实的材料。

## X

1. 逐个搜索 [重点账号](x-accounts.json) 的公开原帖和技术长文，含 @maxxu33。另用中文、英文分别查找厂商发布和开发者实测，关注 Agent Sandbox、存算分离、Memory、Harness、多 Agent、开源模型、推理与开发工具。可用 X 的最新搜索或 `site:x.com inurl:status`。记录检查过的账号、未覆盖的入口及原因。
2. 运行 `yarn news:scan x`，从 [Digest 文摘](https://digest.hustwj.com/?src=articles&sort=published) 和 [Techmeme](https://www.techmeme.com/) 发现原帖链接。文摘优先读取重点作者及相关技术文章，数量有限。用作者名、关键词组合补查 `site:digest.hustwj.com`、`site:xsinews.com/articles`。逐条打开原帖或运行 `yarn news:scan x <原帖链接> ...` 核对作者和可见正文。`estimatedCreatedAtFromId` 是由 X 帖子 ID 推算的创建时间，须换算为上海时间并注明推算依据，不能作为帖子所述产品的发布日期。
3. 引用 `https://x.com/<账号>/status/<数字ID>`，同一 ID 的不同域名、跟踪参数和转发只计一次。区分官方声明和个人体验，产品发布、指标和价格回查官网、版本记录或原始评测。仅有嵌入日期、被截断的长文或搜索摘要时，不推断具体时间、全文或互动量。
4. 检查输出中的 `failed` 列表，优先用网页搜索补查其中 `watched` 为真的文章标题、文摘链接和作者。登录受限或原帖不可读时，记录失败，查作者博客、项目仓库及可信引用。能独立核实的事实引用可读原文，未核实的原帖只作标注限制的线索。

## Y Combinator

1. 运行 `yarn news:scan yc`，分别检查 [Launch YC](https://www.ycombinator.com/launches) 和 [YC Blog](https://www.ycombinator.com/blog) 的[订阅源](https://www.ycombinator.com/blog/feed)。优先找 AI 产品首发、开源工具、Agent 基础设施、技术文章和创业团队动态。
2. 打开具体发布页或博文，沿链接核对公司公告、文档或仓库。区分创始人自述和 YC 官方公告。Launch YC 的 `createdAt` 仅作发现线索，不能据此推断产品上线时间或融资日期。[公司目录](https://www.ycombinator.com/companies)用于核对身份和批次。
3. 列表未覆盖整个窗口时继续翻页。某个入口无内容、返回错误或结构变化时，分别补查官网页面和 `site:ycombinator.com/launches/`、`site:ycombinator.com/blog/`。Hacker News 的 Launch HN、Show HN 只补充讨论，单独统计。
4. 当天没有新帖时，沿项目官网和仓库检查实质进展。可单列“近七天回顾”，用上海时间标明发布页创建日期，避免同一项目在本页重复。七天内仍没有合适内容时如实说明。

## Agent 工程实践

1. 在过去 24 小时的五个主题、X 和 YC 候选中查找工程案例，再分别用中英文补查技术博客、厂商工程团队的设计文档、GitHub PR 和测试、Hacker News 讨论指向的原文。覆盖 Agent 架构与协作、上下文与记忆、沙箱与远程执行、Skills 与 MCP、评测成本和故障复盘。
2. 每天精选 3 到 5 篇能讲清具体问题、实现方法和适用条件的材料。优先保留有实现细节、实验或运行记录的原文。单纯发版、营销文案和未经核实的吞吐量不作案例。若不足三篇，说明检查范围和缺口，按实际数量刊登。
3. 同一问题只编排一次。优先选取与 X、YC 不同的案例。读原文核查时间、实际行为与限制，区分参考设计、已合并代码和已上线功能。把原文结论与编辑提出的验证方法分开，不能把建议写成作者已经做过的实验。
4. 先在对应主题的正文及 `sources` 中收录原始链接，再填 `industry.json` 的 `channels.engineering`。按问题分节，写清为什么会出错、采用了什么做法、带来什么收益或代价，以及读者能复现的一个检查步骤。

## 合并和报告

- 三个专题都要独立成篇。主任务将专题标题、导语、分组链接和采集状态写入 [industry.json 的 channels](../data/daily/README.md#来源专题)。首页、每日精选、归档、RSS 和搜索均使用这三个独立页面。若无合格候选，保留空分组列表并如实说明覆盖情况。

- 每路按事件整理候选，交给对应[专题](topics/README.md)。例如，开源 SDK 归开源，创业团队产品发布归行业，具有托管执行证据的产品可进入 AaaS。作者在 X 转发同一篇 YC 发布时，合并成一条，保留有独立信息的原始链接。遵守当日已有来源保留规则。
- 正文标明发现渠道和实际出处。直接引用的 `sources[].source` 写作 `X · @账号`、`Launch YC · 公司名` 或 `YC Blog`。每个引用链接都要出现在正文。缺乏时间或事实依据的候选按[数据规范](../data/daily/README.md)标注“日期未确认”或“观察池”，在 `tags` 中保留同名标签，不进入首页精选。
- 首次生成当天日报时，在行业专题的 `scan.checkedSources` 和文末“采集状态”分别汇总 X、Launch YC 和 YC Blog 的检查结果，有失败就写入 `scan.failedSources` 并注明原因。其他专题记录各自采用的来源。同日只随实质内容变化更新记录。
- 每轮报告分列 X、YC 和 Agent 工程实践的相关候选数、去重后收录数、对应专题和访问限制。按事件计数，跨专题引用不多算。访问受限时明确写出覆盖缺口，不能用“无新增”代替。

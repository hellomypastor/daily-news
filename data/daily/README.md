# Daily source data

一个 Codex Scheduled Task 每天生成五份主题数据，发布器再自动生成第六篇每日精选文章：

| order | file | slug |
|---:|---|---|
| 10 | `claude.json` | `claude` |
| 20 | `openai.json` | `openai` |
| 30 | `open-source.json` | `open-source` |
| 40 | `industry.json` | `ai-industry` |
| 50 | `aaas.json` | `aaas` |

路径为 `data/daily/YYYY-MM-DD/<file>`。每份 JSON 对应一篇独立主题页，当天必须恰好五份；`yarn news:publish` 额外生成 `dailyNews_YYYY-MM-DD_daily-edition.md`，无需也不得创建 `daily-edition.json`。

## Schema

```json
{
  "slug": "openai",
  "title": "OpenAI / ChatGPT 全家桶过去 24 小时动态与口碑日报",
  "description": "页面摘要。",
  "tags": ["OpenAI", "ChatGPT", "Codex", "Agent"],
  "order": 20,
  "updatedAt": "2026-08-18T13:30:00+08:00",
  "image": {
    "url": "https://example.com/original-image.jpg",
    "alt": "图片所展示内容的准确描述",
    "sourceUrl": "https://example.com/original-article",
    "caption": "图片来源：发布方名称"
  },
  "scan": {
    "checkedSources": ["OpenAI News", "OpenAI GitHub", "Reddit r/OpenAI"],
    "failedSources": ["X 搜索：页面未登录不可访问"],
    "candidateCount": 12,
    "secondPass": false
  },
  "content": "## 今日概览\n\n完整 Markdown 正文……",
  "sources": [
    {
      "title": "原文标题",
      "url": "https://example.com/original",
      "source": "来源或厂商名称",
      "publishedAt": "2026-08-17 09:00 +08:00",
      "summary": "这条来源支持的核心事实。",
      "tags": ["Codex"]
    }
  ]
}
```

## 来源专题

每天在 `industry.json` 顶层填写以下 `channels`。每篇专题的 `headline` 是当天的具体标题，`description` 用一两句话概括本期，`status` 说明时间范围、核验方式和访问限制。用 `sections` 编排小节，按阅读顺序引用当天五份 JSON 中已收录的原文 URL。无合格内容时可用空数组，如实写出原因。以下是格式示例，示例链接需换成当天真实来源。

```json
{
  "channels": {
    "x": {
      "headline": "本期开发者讨论的关键问题",
      "description": "本期观点摘要。",
      "sections": [{ "heading": "工程实践", "urls": ["https://x.com/example/status/123"] }],
      "status": "说明检索范围和核验限制。"
    },
    "yc": {
      "headline": "本期创业团队的产品进展",
      "description": "区分当天进展与近七天回顾。",
      "sections": [{ "heading": "近七天回顾", "urls": ["https://www.ycombinator.com/launches/example"] }],
      "status": "分别说明新品和博客的检索结果。"
    },
    "engineering": {
      "headline": "Agent 在任务中断后如何继续执行？",
      "description": "本期工程问题和解决思路。",
      "sections": [{
        "heading": "进程退出后，哪些状态需要保留？",
        "insight": "概括原文方案、技术价值与适用条件。",
        "practice": "给出读者可以验证的一条具体建议。",
        "urls": ["https://example.com/engineering-note"]
      }],
      "status": "说明采集窗口、原文核验和限制。"
    }
  }
}
```

- 当天新增链接先写进所属主题的 `sources` 并在其正文引用。专题读取这些来源的标题、摘要、署名、时间和标签。跨主题重复链接优先采用 `industry.json` 中的版本。
- X 专题使用原帖永久链接，按帖子 ID 去重。YC 可以收录团队发布的版本记录或官方原文。近七天回顾单独成节并标注日期。观察池和背景条目不做首页头条。
- Agent 工程实践每天选 3 到 5 篇，证据不足时允许少选。每个案例单独一节，必填 `heading`、`insight`、`practice` 和已在五个主题中引用的 `urls`。按[选稿规范](../../automation/sources.md#agent-工程实践)分别撰写原文要点和实践建议。
- 发布器把三篇专题存入每日精选的元数据，构建出独立的 `/blog/dailynews_YYYY-MM-DD_x`、`/blog/dailynews_YYYY-MM-DD_yc` 和 `/blog/dailynews_YYYY-MM-DD_engineering`。同日更新保留已选来源，不额外创建 JSON 或手写 Markdown。

## Rules

- `content` 是最终页面正文，不包含 YAML frontmatter；可以使用 Markdown 表格和小节。
- `image` 对单页可选，但当天五篇不能全部省略。优先选择本页已引用的官方原文、论文或项目页面自带的题图/OpenGraph 图；`sourceUrl` 必须对应 `sources` 中的 URL，并出现在正文对应新闻条目里。发布器会把图片插到首次引用该来源的段落或表格之后，而不是作为页面题图或列表缩略图。必须填写准确 `alt` 和来源说明，禁止使用搜索结果缩略图、图库水印图、头像或无法确认出处的图片。单页没有合适图片时可以省略，但应尽量让每个主题拥有可靠图片。
- 首页精选只从最近三天且证据状态明确的来源中选择。带“较旧背景”“观察池”“日期未确认”“未证实传闻”“邻近信号”等标签的来源可以留在正文，但不得成为首页标题或首页图片；没有合格图片时首页宁可显示纯文字。
- 只引用公开可访问的 HTTP(S) 图片；不得使用登录态 URL、临时签名 URL、`data:` URL 或社交平台用户上传的争议图片。
- `updatedAt` 是本页发生实质内容变化的上海时间，格式固定为 `YYYY-MM-DDTHH:mm:ss+08:00`。仅推进扫描时间但内容无变化时不得改写它。
- `sources` 记录正文引用的来源；每个 URL 必须实际出现在 `content` 中，同一页面内 URL 唯一。
- 同一 URL 可以跨主题出现；行业与 AaaS 页面引用 Claude/OpenAI 来源时注明“详见专题页”。
- 优先使用可打开的原始来源；仅有可信二手来源或日期无法确认的候选也可收录，但必须放入“日期未确认”或“观察池”并清楚标注证据状态。
- `publishedAt` 无法确认时留空并标注，不得猜测。
- `scan` 记录已检查来源、失败来源、初始候选数量和是否完成二次补搜。最终来源为 0 时必须二次补搜并设置 `secondPass: true`。
- 当天无显著动态时仍可生成页面，但正文必须如实说明，`sources` 可以为空。
- 同一天重复运行采用“当天累积”：先读取已有 JSON，无条件保留已有 `sources`，再合并新条目并按规范化 URL/同一事件去重。向前 24 小时窗口只用于发现新候选，不用于删除当天已收录内容；跨日后创建新目录，历史页不改写。
- `yarn news:check YYYY-MM-DD` 会与 Git `HEAD` 中同日 JSON 比较并阻止来源减少。只有用户明确要求纠错时才可临时设置 `ALLOW_DAILY_SOURCE_REMOVAL=1`，且需说明删除原因。
- 禁止编造产品、版本、发布时间、指标、互动量、引文或趋势。

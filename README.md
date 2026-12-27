# Daily News

由 Codex Scheduled Task 研究五个主题，独立采集 X 和 Y Combinator，并选编 Agent 工程实践。读者可以浏览八篇专题与一篇每日精选。站点使用 Astro 构建，通过 Vercel Git 集成部署。

## 工作流

```text
Codex Scheduled Task（每 3 小时）
  ├─ 研究 5 个主题
  ├─ 分别搜集 X 原帖和 Y Combinator 新品及博客，核实并按事件去重
  ├─ 合并更新 5 个 data/daily/YYYY-MM-DD/*.json
  ├─ 生成 6 份 Markdown，构建时从每日精选派生 X、YC 和 Agent 工程实践页面
  ├─ 校验并构建
  └─ 有变化时单次 commit + push main
             ↓
      GitHub Actions 校验
             ↓
       Vercel 自动部署
```

GitHub Actions 不再负责定时采集，不需要 OpenAI/Gemini API Key，也不会自动修改仓库。

## 本地开发

需要 Node.js 22 和 Yarn 1.x。

```bash
corepack enable
yarn install --frozen-lockfile
yarn dev
```

## 手动生成一天的页面

先按照 [数据格式](data/daily/README.md)准备当天恰好五个 JSON 文件，然后执行：

```bash
yarn news:publish 2026-08-17
yarn news:check 2026-08-17
yarn build
```

五份 JSON 各对应一篇 `src/content/blog/dailyNews_YYYY-MM-DD_<slug>.md`。第六份 Markdown 为每日精选，其中的 `channels` 生成独立的 `/blog/dailynews_YYYY-MM-DD_x`、`/blog/dailynews_YYYY-MM-DD_yc` 和 `/blog/dailynews_YYYY-MM-DD_engineering`。往期日报保留原有页面。

## Scheduled Task

可直接粘贴的任务提示词见 [Codex Scheduled Task 配置](docs/scheduled-task.md)。每轮按[独立来源采集规范](automation/sources.md)单独搜集 X 和 Y Combinator，核实后归入[五个专题](automation/topics/README.md)。可用 `yarn news:scan x` 和 `yarn news:scan yc` 预览候选，命令只读，不会发布。

根据 OpenAI 官方说明，本地项目 Scheduled Task 依赖电脑开机且桌面应用运行。项目使用本地项目模式，以便五个主题在同一次运行中统一提交；任务执行前应避免在此 checkout 留下未提交改动。

## CI 与部署

每次 push 或 pull request 会执行：

```bash
yarn news:check:all
yarn check:type
yarn build
```

部署由 Vercel 的 Git 集成接管：连接本仓库并将 Production Branch 设为 `main`。推送成功后 Vercel 自动构建和发布。

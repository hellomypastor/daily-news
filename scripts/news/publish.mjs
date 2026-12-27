import fs from "node:fs";
import path from "node:path";
import { channelPosts, outputFiles, outputPath, readSources, ROOT, selectFeaturedSource, shanghaiDate } from "./lib.mjs";

const date = process.argv[2] ?? shanghaiDate();
const sources = readSources(date);
const channels = channelPosts(sources, date);
const editionSlug = "daily-edition";
const expectedFiles = [
	...sources.map((source) => path.basename(outputPath(date, source.slug))),
	path.basename(outputPath(date, editionSlug)),
].sort();
const staleFiles = outputFiles(date).filter((file) => !expectedFiles.includes(file));
if (staleFiles.length) {
	throw new Error(`发现当天不属于本次数据的旧页面，请人工确认后处理：${staleFiles.join(", ")}`);
}
const quote = (value) => JSON.stringify(value.replaceAll("/", "_"));
const escapeHtml = (value) => value
	.replaceAll("&", "&amp;")
	.replaceAll("<", "&lt;")
	.replaceAll(">", "&gt;")
	.replaceAll('"', "&quot;")
	.replaceAll("'", "&#39;");

const addInlineImage = (content, image) => {
	if (!image) return content;
	const sourcePosition = content.indexOf(image.sourceUrl);
	if (sourcePosition === -1) {
		throw new Error(`${image.sourceUrl}: 图片来源必须在正文对应条目中出现`);
	}
	const blockEnd = content.indexOf("\n\n", sourcePosition);
	const insertionPoint = blockEnd === -1 ? content.length : blockEnd;
	const figure = [
		'<figure class="source-image">',
		`  <a href="${escapeHtml(image.sourceUrl)}"><img src="${escapeHtml(image.url)}" alt="${escapeHtml(image.alt)}" loading="lazy" /></a>`,
		`  <figcaption><a href="${escapeHtml(image.sourceUrl)}">${escapeHtml(image.caption)}</a></figcaption>`,
		"</figure>",
	].join("\n");
	return `${content.slice(0, insertionPoint)}\n\n${figure}${content.slice(insertionPoint)}`;
};

for (const source of sources) {
	const featured = selectFeaturedSource(source, date);
	const featuredImage = source.image && featured?.url === source.image.sourceUrl ? source.image : null;
	const tags = [...new Set([...source.tags, ...source.sources.flatMap((item) => item.tags)])]
		.sort((a, b) => a.localeCompare(b, "zh-CN"));
	const description = source.description || `过去 24 小时精选，共 ${source.sources.length} 个来源。`;
	const frontmatter = [
		"---",
		`title: ${JSON.stringify(source.title)}`,
		`date: ${JSON.stringify(`${date}T00:00:00+08:00`)}`,
		`updatedAt: ${JSON.stringify(source.updatedAt || `${date}T11:00:00+08:00`)}`,
		`description: ${JSON.stringify(description)}`,
		...(featured ? [
			`featuredTitle: ${JSON.stringify(featured.title)}`,
			`featuredUrl: ${JSON.stringify(featured.url)}`,
			`featuredSummary: ${JSON.stringify(`${featured.summary} ${description}`)}`,
			...(featured.publishedAt ? [`featuredPublishedAt: ${JSON.stringify(featured.publishedAt)}`] : []),
			`featuredTags: ${JSON.stringify(featured.tags)}`,
		] : ["featuredTags: []"]),
		...(featuredImage ? [
			`featuredImage: ${JSON.stringify(featuredImage.url)}`,
			`featuredImageAlt: ${JSON.stringify(featuredImage.alt)}`,
			`featuredImageCaption: ${JSON.stringify(featuredImage.caption)}`,
		] : []),
		...(tags.length ? ["tags:", ...tags.map((tag) => `  - ${quote(tag)}`)] : ["tags: []"]),
		"---",
	].join("\n");
	const target = outputPath(date, source.slug);
	fs.mkdirSync(path.dirname(target), { recursive: true });
	fs.writeFileSync(target, `${frontmatter}\n\n${addInlineImage(source.content.trim(), source.image)}\n`);
	console.log(`已生成 ${path.relative(ROOT, target)}（${source.sources.length} 个来源）`);
}

const editionTitle = `Daily News 精选日报 · ${date}`;
const editionDescription = channels.length
	? `${date} 的 Claude、OpenAI、开源、AI 行业、AaaS、X 精选、YC 创业动态${channels.length === 3 ? "与 Agent 工程实践" : ""}。`
	: `${date} 的 Claude、OpenAI、开源、AI 行业与 AaaS 五大主题精选。`;
const editionTags = ["Daily Edition", "AI", "Agent", "每日精选"];
const editionSections = sources.map((source) => {
	const featured = selectFeaturedSource(source, date);
	const featuredImage = source.image && featured?.url === source.image.sourceUrl ? source.image : null;
	const lines = [
		`## ${source.title}`,
		"",
		featured ? `**[${featured.title}](${featured.url})**。${featured.summary} ${source.description}` : source.description,
	];
	if (featuredImage) {
		lines.push(
			"",
			'<figure class="source-image">',
			`  <a href="${escapeHtml(featuredImage.sourceUrl)}"><img src="${escapeHtml(featuredImage.url)}" alt="${escapeHtml(featuredImage.alt)}" loading="lazy" /></a>`,
			`  <figcaption><a href="${escapeHtml(featuredImage.sourceUrl)}">${escapeHtml(featuredImage.caption)}</a></figcaption>`,
			"</figure>",
		);
	}
	lines.push("", `[阅读完整专题日报](/blog/dailynews_${date}_${source.slug})`);
	return lines.join("\n");
});
for (const channel of channels) {
	editionSections.push(`## ${channel.title}\n\n${channel.description}\n\n[阅读完整专题](/blog/${channel.id})`);
}
const editionFrontmatter = [
	"---",
	`title: ${JSON.stringify(editionTitle)}`,
	`date: ${JSON.stringify(`${date}T00:00:00+08:00`)}`,
	`updatedAt: ${JSON.stringify(sources.map((source) => source.updatedAt).filter(Boolean).sort().at(-1) || `${date}T11:00:00+08:00`)}`,
	`description: ${JSON.stringify(editionDescription)}`,
	`featuredTitle: ${JSON.stringify(editionTitle)}`,
	`featuredUrl: ${JSON.stringify(sources.flatMap((source) => source.sources)[0]?.url ?? "https://github.com/hellomypastor/daily-news")}`,
	`featuredSummary: ${JSON.stringify(editionDescription)}`,
	`featuredTags: ${JSON.stringify(editionTags)}`,
	...(channels.length ? [`channels: ${JSON.stringify(channels)}`] : []),
	"tags:",
	...editionTags.map((tag) => `  - ${quote(tag)}`),
	"---",
].join("\n");
const editionTarget = outputPath(date, editionSlug);
fs.writeFileSync(editionTarget, `${editionFrontmatter}\n\n# ${editionTitle}\n\n${editionDescription}\n\n${editionSections.join("\n\n")}\n`);
console.log(`已生成 ${path.relative(ROOT, editionTarget)}（每日精选归档）`);

console.log(`发布完成：${date} 共 6 份 Markdown，${6 + channels.length} 篇页面`);

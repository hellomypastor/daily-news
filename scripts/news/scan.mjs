import { DomUtils, parseDocument, parseFeed } from "htmlparser2";
import { digest, digestUrl, postLink, prioritize, uniquePosts, watchAccounts } from "./x.mjs";

// Discovery only. The scheduled researcher verifies dates and relevance before publishing.
const [channel, ...links] = process.argv.slice(2);
const results = [];

async function collect(url, parse, source = url) {
	try {
		const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
		if (!response.ok) throw new Error(`HTTP ${response.status}`);
		const result = await parse(await response.text());
		results.push({ source, ...result });
		return true;
	} catch (error) {
		results.push({ source, error: error.cause?.code ?? error.message });
		return false;
	}
}

function ycCandidates(items) {
	const candidates = [];
	for (const item of items) {
		if (typeof item.title !== "string" || !item.title.trim()) continue;
		if (typeof item.url !== "string" || !item.url.trim()) continue;
		const url = URL.parse(item.url, "https://www.ycombinator.com");
		if (!url || !["https:", "http:"].includes(url.protocol)) continue;
		candidates.push({ ...item, url: url.href });
	}
	if (items.length && !candidates.length) throw new Error("YC 列表没有可读的标题和链接");
	return { candidates, skipped: items.length - candidates.length };
}

function launches(body) {
	const { hits } = JSON.parse(body);
	if (!Array.isArray(hits)) throw new Error("无法读取 Launch YC 列表");
	return ycCandidates(hits.map((item) => ({
		title: item?.title,
		tagline: item?.tagline,
		url: item?.search_path,
		createdAt: item?.created_at,
		website: item?.company?.url,
	})));
}

function blog(body) {
	const feed = parseFeed(body);
	if (!feed?.items) throw new Error("无法读取 YC Blog RSS");
	return ycCandidates(feed.items.map(({ title, link, pubDate }) => ({ title, url: link, publishedAt: pubDate })));
}

// Techmeme provides public links for discovery. Its headlines are not the posts' contents.
function discussions(body) {
	const items = DomUtils.findAll((el) => el.attribs.class?.split(/\s+/).includes("item"), parseDocument(body).children);
	const groups = [];
	for (const item of items) {
		const links = DomUtils.getElementsByTagName("a", item).map((a) => a.attribs.href);
		const posts = links.filter((link) => !/\/techmeme\/status\//i.test(link) && postLink(link));
		if (!posts.length) continue;
		const headline = DomUtils.getElementsByTagName("strong", item)[0];
		groups.push({ topic: headline && DomUtils.textContent(headline).trim(), links: posts });
	}
	if (!groups.length) throw new Error("未提取到 X 原帖链接，请用公开搜索补查");
	return { candidates: groups };
}

async function readPost({ id, url }) {
	const params = new URLSearchParams({ url, omit_script: "true", dnt: "true" });
	await collect(`https://publish.twitter.com/oembed?${params}`, (body) => {
		const embed = JSON.parse(body);
		const post = postLink(embed.url);
		if (post?.id !== id || !embed.html) throw new Error("无法核对 X 原帖");
		const doc = parseDocument(embed.html);
		const paragraph = DomUtils.getElementsByTagName("p", doc)[0];
		if (!paragraph) throw new Error("X 原帖正文不可读");
		const date = DomUtils.getElementsByTagName("a", doc).findLast((a) => postLink(a.attribs.href)?.id === id);
		const candidate = {
			url: post.url,
			author: embed.author_name,
			text: DomUtils.textContent(paragraph),
			dateLabel: date && DomUtils.textContent(date),
			estimatedCreatedAtFromId: post.estimatedCreatedAtFromId,
		};
		return { candidates: [candidate] };
	}, url);
}

if (channel === "yc" && !links.length) {
	await Promise.all([
		collect("https://www.ycombinator.com/launches", launches),
		collect("https://www.ycombinator.com/blog/feed", blog),
	]);
} else if (channel === "x" && !links.length) {
	const chinese = collect(digestUrl, digest);
	if (!await collect("https://techmeme.com/", discussions)) {
		await collect("https://www.techmeme.com/", discussions);
	}
	await chinese;
	results.sort((a, b) => Number(b.source === digestUrl) - Number(a.source === digestUrl));
	prioritize(results);
} else if (channel === "x" && links.every(postLink)) {
	for (const post of uniquePosts(links)) await readPost(post);
} else {
	console.error("用法：yarn news:scan yc 或 yarn news:scan x [原帖链接 ...]");
	process.exit(1);
}

console.log(JSON.stringify({ channel, watchAccounts: channel === "x" && !links.length ? watchAccounts : undefined, results }, null, 2));
if (results.every((result) => result.error)) process.exitCode = 1;

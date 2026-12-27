import { DomUtils, parseDocument } from "htmlparser2";
import accounts from "../../automation/x-accounts.json" with { type: "json" };

export const watchAccounts = Object.keys(accounts);
export const digestUrl = "https://digest.hustwj.com/?src=articles&sort=published";
const handles = new Set(watchAccounts.map((name) => name.toLowerCase()));
const authors = new Set(Object.values(accounts));
const watchFirst = (a, b) => Number(b.watched) - Number(a.watched);

// A Snowflake encodes the post's creation time, not the date of an event it discusses.
export function postLink(link) {
	const match = /^https?:\/\/(?:(?:www|mobile)\.)?(?:x|twitter)\.com\/(\w+|i\/web)\/status\/(\d{1,20})(?:[/?#]|$)/i.exec(link);
	if (!match) return null;
	const [, handle, id] = match;
	const post = { id, url: `https://x.com/${handle}/status/${id}`, watched: handles.has(handle.toLowerCase()) };
	if (id.length >= 15) {
		const ms = Number(BigInt(id) >> 22n) + 1288834974657;
		post.estimatedCreatedAtFromId = new Date(ms).toISOString();
	}
	return post;
}

export function uniquePosts(links, seen = new Set()) {
	const posts = [];
	for (const link of links) {
		const post = postLink(link);
		if (!post || seen.has(post.id)) continue;
		seen.add(post.id);
		posts.push(post);
	}
	return posts;
}

// Keep discovery links in groups, but prefer watched authors and deduplicate across feeds.
export function prioritize(results) {
	const seen = new Set();
	for (const result of results) {
		if (!result.candidates) continue;
		for (const group of result.candidates) {
			const posts = uniquePosts(group.links, seen).sort(watchFirst);
			group.links = posts.map((p) => p.url);
			group.watched = posts.some((p) => p.watched);
		}
		result.candidates = result.candidates.filter((group) => group.links.length).sort(watchFirst);
	}
}

// Read only the article metadata. Links in the body may point to unrelated or older posts.
async function originalLink(url) {
	const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	let head = "";
	for await (const part of response.body.pipeThrough(new TextDecoderStream())) {
		head += part;
		if (head.includes("</head>") || head.length >= 32_768) break;
	}
	const meta = DomUtils.findOne((el) => el.attribs.type === "application/ld+json", parseDocument(head).children);
	const link = meta && JSON.parse(DomUtils.textContent(meta)).isBasedOn;
	if (!link) throw new Error("未找到原文链接");
	return postLink(link);
}

export async function digest(body) {
	const titles = DomUtils.getElementsByTagName("a", parseDocument(body))
		.filter((a) => a.attribs.href?.startsWith("/articles/"));
	if (!titles.length) throw new Error("未读取到 Digest 文章列表");
	const matches = titles.map((a) => {
		const author = DomUtils.findOne((el) => el.attribs.class === "pub", a.parent.children);
		const watched = !!author && authors.has(DomUtils.textContent(author).trim());
		return { topic: DomUtils.textContent(a).trim(), url: new URL(a.attribs.href, digestUrl), watched };
	}).filter(({ topic, watched }) => watched || /Agent|沙箱|Sandbox|Codex|Claude|编程|模型|智能体|Harness|推理|评测|benchmark/i.test(topic));
	const articles = matches.sort(watchFirst).slice(0, 12);

	const candidates = [];
	const failed = [];
	for (let i = 0; i < articles.length; i += 3) {
		await Promise.all(articles.slice(i, i + 3).map(async ({ topic, url, watched }) => {
			try {
				const post = await originalLink(url).catch((error) => {
					// Retry a transient connection failure once for followed authors only.
					if (watched && (error.name === "TimeoutError" || error.cause?.code)) return originalLink(url);
					throw error;
				});
				if (post) candidates.push({ topic, links: [post.url], estimatedCreatedAtFromId: post.estimatedCreatedAtFromId });
			} catch (error) {
				failed.push({ topic, url: url.href, watched, error: error.message });
			}
		}));
	}
	if (articles.length && failed.length === articles.length) throw new Error(`Digest 详情均读取失败：${failed[0].error}`);
	candidates.sort((a, b) => (b.estimatedCreatedAtFromId ?? "").localeCompare(a.estimatedCreatedAtFromId ?? ""));
	return { candidates, matched: matches.length, checked: articles.length, failed };
}

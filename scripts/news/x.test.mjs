import assert from "node:assert/strict";
import test from "node:test";
import { digest, postLink, prioritize, uniquePosts } from "./x.mjs";

const timestamp = "2026-12-26T10:00:00.000Z";
const id = ((BigInt(Date.parse(timestamp)) - 1288834974657n) << 22n) + 123n;
const url = `https://x.com/maxxu33/status/${id}`;

test("preserves 64-bit IDs, estimates post time, and deduplicates links across domains", () => {
	const posts = uniquePosts([url, `https://mobile.twitter.com/MAXXU33/status/${id}?s=1`]);
	assert.equal(posts.length, 1);
	assert.equal(posts[0].id, String(id));
	assert.equal(posts[0].estimatedCreatedAtFromId, timestamp);
	assert.equal(postLink("https://x.com.invalid/maxxu33/status/1"), null);
	assert.equal(postLink("https://x.com/example/status/1").estimatedCreatedAtFromId, undefined);
});

test("prefers watched authors, reads only the original source, and reports failed details", async (t) => {
	let attempts = 0;
	t.mock.method(globalThis, "fetch", async (link) => {
		if (link.pathname === "/articles/failed") return new Response(null, { status: 503 });
		if (link.pathname === "/articles/watched" && attempts++ === 0) throw new DOMException("Timeout", "TimeoutError");
		const source = link.pathname === "/articles/watched" ? url : "https://example.org/";
		return new Response(`<head><script type="application/ld+json">{"isBasedOn":"${source}"}</script></head>
			<body><a href="https://x.com/comment/status/42">discussion</a></body>`);
	});
	const result = await digest(`
		<span><a href="/articles/other">开发 Agent</a></span>
		<span><a href="/articles/watched">存算分离</a><a class="pub">Max Xu</a></span>
		<span><a href="/articles/failed">模型评测</a></span>`);
	assert.equal(result.checked, 3);
	assert.equal(attempts, 2);
	assert.deepEqual(result.failed, [{
		topic: "模型评测", url: "https://digest.hustwj.com/articles/failed", watched: false, error: "HTTP 503",
	}]);
	assert.deepEqual(result.candidates.map((c) => c.links), [[url]]);
	const other = { candidates: [{ links: [url, "https://x.com/other/status/2"] }] };
	prioritize([result, other]);
	assert.equal(result.candidates[0].watched, true);
	assert.deepEqual(other.candidates[0].links, ["https://x.com/other/status/2"]);
});

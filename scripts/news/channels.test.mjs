import assert from "node:assert/strict";
import test from "node:test";
import { channelPosts } from "./lib.mjs";

const url = "https://x.com/example/status/123";
const story = { url, title: "原帖", tags: [], publishedAt: "2026-12-28" };
const channel = { headline: "标题", description: "导语", status: "采集状态", sections: [] };
const x = { ...channel, sections: [{ heading: "技术实践", urls: [url] }] };
const yc = { ...channel, sections: [{ heading: "回顾", urls: ["https://www.ycombinator.com/launches/example"] }] };
const example = { heading: "重试", insight: "调用超时可能已经生效。", practice: "先检查任务结果。", urls: [url] };
const engineering = { ...channel, sections: [example] };
const owner = {
	name: "industry.json",
	channels: { x, yc, engineering },
	sources: [{ ...story, url: yc.sections[0].urls[0], tags: ["较旧背景"] }],
};

test("keeps legacy issues intact and requires all channels on new issues", () => {
	assert.deepEqual(channelPosts([], "2026-12-26"), []);
	const original = [{ ...owner, channels: { x, yc } }, { sources: [story] }];
	assert.equal(channelPosts(original, "2026-12-27").length, 2);
	assert.throws(() => channelPosts(original, "2026-12-28"), /channels.engineering/);
	assert.throws(() => channelPosts([], "2026-12-28"), /缺少 channels/);
	assert.throws(() => channelPosts([{ ...owner, channels: { x: channel } }], "2026-12-28"), /channels.yc/);
});

test("uses cross-topic references without promoting older material", () => {
	const posts = channelPosts([owner, { sources: [story] }], "2026-12-28");
	assert.deepEqual(posts.map((p) => p.id), ["dailynews_2026-12-28_x", "dailynews_2026-12-28_yc", "dailynews_2026-12-28_engineering"]);
	assert.equal(posts[0].featuredUrl, url);
	assert.equal(posts[1].featuredUrl, undefined);
	assert.equal(posts[2].sections[0].practice, example.practice);
	assert.equal(posts[2].sections[0].items[0], story);
	assert.ok(!posts[2].tags.includes("Y Combinator"));
	assert.throws(() => channelPosts([owner], "2026-12-28"), /未收录/);
	const twice = { ...x, sections: [...x.sections, ...x.sections] };
	assert.throws(() => channelPosts([{ ...owner, channels: { x: twice, yc } }, { sources: [story] }], "2026-12-28"), /重复来源/);
});

test("requires a separate engineering insight and practice, with up to five cases", () => {
	const render = (sections) => channelPosts([
		{ ...owner, channels: { x, yc, engineering: { ...engineering, sections } } },
		{ sources: [story] },
	], "2026-12-28");
	assert.throws(() => render([{ ...example, insight: "" }]), /insight/);
	assert.throws(() => render([{ ...example, practice: " " }]), /practice/);
	assert.throws(() => render(Array(6).fill(example)), /最多选/);
	assert.throws(() => render([{ ...example, urls: ["https://example.org/missing"] }]), /未收录/);
	assert.equal(render([])[2].featuredUrl, undefined);
});

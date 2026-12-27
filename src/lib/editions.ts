import { getBlogPosts, type BlogPost } from "./blog";
import { getCalendarDateParts } from "../utils";

const topics = [
	{ key: "daily-edition", label: "每日精选" },
	{ key: "claude", label: "Claude" },
	{ key: "openai", label: "OpenAI" },
	{ key: "open-source", label: "开源项目" },
	{ key: "ai-industry", label: "AI 行业" },
	{ key: "aaas", label: "AaaS" },
	{ key: "x", label: "X 精选" },
	{ key: "yc", label: "YC 创业动态" },
	{ key: "engineering", label: "Agent 工程实践" },
];

export const topicFor = (id: string) =>
	topics.find(({ key }) => id.endsWith("_" + key)) ?? { key: "other", label: "文章" };

export interface Edition {
	date: string;
	posts: BlogPost[];
}

let editions: Edition[] | undefined;

export function getEditions(): Edition[] {
	if (editions) return editions;
	const byDate = new Map<string, BlogPost[]>();
	for (const post of getBlogPosts()) {
		// Publication dates already use the Asia/Shanghai calendar.
		const date = post.data.date.slice(0, 10);
		const posts = byDate.get(date) ?? [];
		posts.push(post);
		byDate.set(date, posts);
	}
	const rank = (post: BlogPost) => {
		const index = topics.indexOf(topicFor(post.id));
		return index < 0 ? topics.length : index;
	};
	editions = Array.from(byDate, ([date, posts]) => ({
		date,
		posts: posts.sort((a, b) => rank(a) - rank(b)),
	})).sort((a, b) => b.date.localeCompare(a.date));
	return editions;
}

export function formatDate(iso: string) {
	return `${getCalendarDateParts(iso).year} 年 ${shortDate(iso)}`;
}

export function shortDate(iso: string) {
	const { month, day } = getCalendarDateParts(iso);
	return `${month} 月 ${day} 日`;
}

export function postsByTag() {
	const tagged = new Map<string, BlogPost[]>();
	for (const { posts } of getEditions()) {
		for (const post of posts) {
			for (const tag of new Set(post.data.tags)) {
				const group = tagged.get(tag) ?? [];
				group.push(post);
				tagged.set(tag, group);
			}
		}
	}
	return tagged;
}

const clock = new Intl.DateTimeFormat("zh-CN", {
	timeZone: "Asia/Shanghai",
	hour: "2-digit",
	minute: "2-digit",
	hourCycle: "h23",
});

export const updateTime = (iso: string) => clock.format(new Date(iso));

export function previewText({ id, data, channelCount }: BlogPost) {
	if (topicFor(id).key === "daily-edition") {
		return {
			title: `${shortDate(data.date)}要闻速览`,
			summary: channelCount
				? `一页读完 ${5 + channelCount} 个专题的重点更新，从模型发布、开源项目到开发者的一线经验。`
				: "一页读完 Claude、OpenAI、开源项目、AI 行业和 AaaS 五个专题的重点更新。",
		};
	}
	let summary = data.featuredSummary?.trim();
	// The publisher appends the generic topic description to each featured item.
	if (summary && data.description && summary.endsWith(data.description)) {
		summary = summary.slice(0, -data.description.length).trim();
	}
	return { title: data.featuredTitle || data.title, summary: summary || data.description };
}

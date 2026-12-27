import fs from "node:fs";
import path from "node:path";

export const ROOT = path.resolve(import.meta.dirname, "../..");
export const DATA_ROOT = path.join(ROOT, "data", "daily");
export const BLOG_ROOT = path.join(ROOT, "src", "content", "blog");

const NON_FEATURED_TAGS = new Set([
	"较旧背景", "较旧上下文", "旧文回热", "观察池", "日期未确认", "未确认",
	"未证实", "未证实传闻", "邻近信号", "older context", "resurfaced", "watchlist",
	"date unconfirmed", "date unverified", "unverified date", "unverified", "rumor", "adjacent signal",
]);

export function isFeaturedCandidate(item, date) {
	if (item.tags.some((tag) => NON_FEATURED_TAGS.has(tag.trim().toLowerCase()))) return false;
	const publishedDate = item.publishedAt.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
	if (publishedDate) {
		const ageInDays = (Date.parse(`${date}T00:00:00Z`) - Date.parse(`${publishedDate}T00:00:00Z`)) / 86_400_000;
		if (ageInDays > 3 || ageInDays < -1) return false;
	}
	return true;
}

export function selectFeaturedSource(source, date) {
	const candidates = source.sources.filter((item) => isFeaturedCandidate(item, date));
	return candidates.find((item) => item.url === source.image?.sourceUrl) ?? candidates[0] ?? null;
}

export function shanghaiDate() {
	return new Intl.DateTimeFormat("en-CA", {
		timeZone: "Asia/Shanghai",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
	}).format(new Date());
}

export function assertDate(value) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
		throw new Error(`日期必须是 YYYY-MM-DD，收到：${value}`);
	}
	return value;
}

function requiredString(value, field, file) {
	if (typeof value !== "string" || value.trim() === "") {
		throw new Error(`${file}: ${field} 必须是非空字符串`);
	}
	return value.trim();
}

function optionalString(value, field, file) {
	if (value == null) return "";
	if (typeof value !== "string") {
		throw new Error(`${file}: ${field} 必须是字符串`);
	}
	return value.trim();
}

export function readSources(date) {
	const directory = path.join(DATA_ROOT, assertDate(date));
	if (!fs.existsSync(directory)) {
		throw new Error(`没有找到 ${path.relative(ROOT, directory)}；主题采集任务尚未产出数据`);
	}

	const files = fs
		.readdirSync(directory)
		.filter((file) => file.endsWith(".json"))
		.sort();
	if (files.length === 0) {
		throw new Error(`${path.relative(ROOT, directory)} 中没有 JSON 数据文件`);
	}
	if (files.length !== 5) {
		throw new Error(`${path.relative(ROOT, directory)} 必须恰好包含 5 个 JSON 数据文件，当前为 ${files.length} 个`);
	}

	const seenSlugs = new Set();
	const sources = files.map((name) => {
		const file = path.join(directory, name);
		let value;
		try {
			value = JSON.parse(fs.readFileSync(file, "utf8"));
		} catch (error) {
			throw new Error(`${path.relative(ROOT, file)}: JSON 解析失败：${error.message}`);
		}

		const displayFile = path.relative(ROOT, file);
		const slug = requiredString(value.slug, "slug", displayFile);
		if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
			throw new Error(`${displayFile}: slug 只能包含小写字母、数字和单个连字符`);
		}
		if (seenSlugs.has(slug)) {
			throw new Error(`${displayFile}: slug 重复：${slug}`);
		}
		seenSlugs.add(slug);
		const title = requiredString(value.title, "title", displayFile);
		if (title.length > 100) {
			throw new Error(`${displayFile}: title 不能超过 100 个字符`);
		}
		const description = optionalString(value.description, "description", displayFile);
		let image = null;
		if (value.image != null) {
			if (typeof value.image !== "object" || Array.isArray(value.image)) {
				throw new Error(`${displayFile}: image 必须是对象`);
			}
			image = {
				url: requiredString(value.image.url, "image.url", displayFile),
				alt: requiredString(value.image.alt, "image.alt", displayFile),
				sourceUrl: requiredString(value.image.sourceUrl, "image.sourceUrl", displayFile),
				caption: requiredString(value.image.caption, "image.caption", displayFile),
			};
			for (const [field, url] of [["image.url", image.url], ["image.sourceUrl", image.sourceUrl]]) {
				try {
					const parsed = new URL(url);
					if (!["http:", "https:"].includes(parsed.protocol)) throw new Error();
				} catch {
					throw new Error(`${displayFile}: ${field} 不是有效的 HTTP(S) URL`);
				}
			}
		}
		const updatedAt = optionalString(value.updatedAt, "updatedAt", displayFile);
		if (updatedAt && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+08:00$/.test(updatedAt)) {
			throw new Error(`${displayFile}: updatedAt 必须使用 YYYY-MM-DDTHH:mm:ss+08:00 格式`);
		}
		if (updatedAt && !updatedAt.startsWith(date)) {
			throw new Error(`${displayFile}: updatedAt 必须属于目录日期 ${date}`);
		}
		const content = requiredString(value.content, "content", displayFile);
		if (content.startsWith("---")) {
			throw new Error(`${displayFile}: content 不能包含 YAML frontmatter`);
		}
		const pageTags = value.tags ?? [];
		if (!Array.isArray(pageTags) || pageTags.some((tag) => typeof tag !== "string")) {
			throw new Error(`${displayFile}: tags 必须是字符串数组`);
		}
		const order = value.order == null ? 100 : Number(value.order);
		if (!Number.isFinite(order)) {
			throw new Error(`${displayFile}: order 必须是数字`);
		}
		if (!Array.isArray(value.sources)) {
			throw new Error(`${displayFile}: sources 必须是数组`);
		}
		const scan = value.scan ?? {};
		const checkedSources = scan.checkedSources ?? [];
		const failedSources = scan.failedSources ?? [];
		const candidateCount = scan.candidateCount == null ? value.sources.length : Number(scan.candidateCount);
		if (!Array.isArray(checkedSources) || checkedSources.some((item) => typeof item !== "string")) {
			throw new Error(`${displayFile}: scan.checkedSources 必须是字符串数组`);
		}
		if (!Array.isArray(failedSources) || failedSources.some((item) => typeof item !== "string")) {
			throw new Error(`${displayFile}: scan.failedSources 必须是字符串数组`);
		}
		if (!Number.isInteger(candidateCount) || candidateCount < 0) {
			throw new Error(`${displayFile}: scan.candidateCount 必须是非负整数`);
		}
		if (updatedAt && checkedSources.length === 0) {
			throw new Error(`${displayFile}: 更新后的页面必须记录 scan.checkedSources`);
		}
		if (candidateCount < value.sources.length) {
			throw new Error(`${displayFile}: scan.candidateCount 不能少于最终 sources 数量`);
		}
		const secondPass = scan.secondPass === true;
		if (updatedAt && value.sources.length === 0 && !secondPass) {
			throw new Error(`${displayFile}: 0 来源时必须完成二次补搜并设置 scan.secondPass=true`);
		}
		if (updatedAt && !content.includes("采集状态")) {
			throw new Error(`${displayFile}: 更新后的正文必须包含“采集状态”`);
		}

		const fileUrls = new Set();
		const sources = value.sources.map((item, index) => {
			const prefix = `sources[${index}]`;
			const title = requiredString(item.title, `${prefix}.title`, displayFile);
			const url = requiredString(item.url, `${prefix}.url`, displayFile);
			try {
				const parsed = new URL(url);
				if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error();
			} catch {
				throw new Error(`${displayFile}: ${prefix}.url 不是有效的 HTTP(S) URL`);
			}
			if (fileUrls.has(url)) {
				throw new Error(`${displayFile}: 页面内重复链接 ${url}`);
			}
			fileUrls.add(url);
			if (!content.includes(url)) {
				throw new Error(`${displayFile}: content 中没有引用 ${prefix}.url`);
			}

			const tags = item.tags ?? [];
			if (!Array.isArray(tags) || tags.some((tag) => typeof tag !== "string")) {
				throw new Error(`${displayFile}: ${prefix}.tags 必须是字符串数组`);
			}
			return {
				title,
				url,
				source: requiredString(item.source, `${prefix}.source`, displayFile),
				publishedAt: optionalString(item.publishedAt, `${prefix}.publishedAt`, displayFile),
				summary: requiredString(item.summary, `${prefix}.summary`, displayFile),
				tags: tags.map((tag) => tag.trim()).filter(Boolean),
			};
		});
		if (image && !sources.some((item) => item.url === image.sourceUrl)) {
			throw new Error(`${displayFile}: image.sourceUrl 必须对应 sources 中的一条原文 URL`);
		}

		return {
			slug,
			title,
			description,
			image,
			updatedAt,
			tags: pageTags.map((tag) => tag.trim()).filter(Boolean),
			content,
			order,
			name,
			channels: value.channels,
			sources,
			scan: {
				checkedSources: checkedSources.map((item) => item.trim()).filter(Boolean),
				failedSources: failedSources.map((item) => item.trim()).filter(Boolean),
				candidateCount,
				secondPass,
			},
		};
	});

	return sources.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}

// Channel pages are curated views of existing references. Keep one source of
// truth for each link and the same five input files / six Markdown artifacts.
export function channelPosts(sources, date) {
	const owner = sources.find((topic) => topic.name === "industry.json");
	// Dec 27 was first published without channels, then with just X and YC.
	if (!owner?.channels) {
		if (date <= "2026-12-27") return [];
		throw new Error(`${date} 的 industry.json 缺少 channels.x、channels.yc 和 channels.engineering`);
	}
	// When several beats cite a URL, use the channel editor's copy first.
	const references = new Map();
	for (const topic of [owner, ...sources]) {
		for (const item of topic.sources) {
			if (!references.has(item.url)) references.set(item.url, item);
		}
	}
	const channels = [["x", "X 精选", "X"], ["yc", "YC 创业动态", "Y Combinator"]];
	if (date > "2026-12-27" || owner.channels.engineering) {
		channels.push(["engineering", "Agent 工程实践", "Agent Engineering"]);
	}
	return channels.map(([key, label, tag]) => {
		const channel = owner.channels[key];
		const field = `channels.${key}`;
		const headline = requiredString(channel?.headline, `${field}.headline`, owner.name);
		const description = requiredString(channel.description, `${field}.description`, owner.name);
		const status = requiredString(channel.status, `${field}.status`, owner.name);
		if (!Array.isArray(channel.sections)) throw new Error(`${field}.sections 必须是数组`);
		if (key === "engineering" && channel.sections.length > 5) {
			throw new Error("Agent 工程实践每期最多选 5 篇");
		}
		const seen = new Set();
		const sections = channel.sections.map((section) => {
			const heading = requiredString(section.heading, `${field}.heading`, owner.name);
			if (!Array.isArray(section.urls) || !section.urls.length) throw new Error(`${field} 栏目缺少链接`);
			const items = section.urls.map((url) => {
				const item = references.get(url);
				if (!item) throw new Error(`${field} 引用未收录的来源：${url}`);
				const id = url.match(/^https:\/\/(?:x|twitter)\.com\/\w+\/status\/(\d+)$/i)?.[1];
				if (key === "x" && !id) throw new Error(`${field} 需要 X 原帖链接：${url}`);
				if (seen.has(id ?? url)) throw new Error(`${field} 重复来源：${url}`);
				seen.add(id ?? url);
				return item;
			});
			if (key === "engineering") {
				const insight = requiredString(section.insight, `${field}.insight`, owner.name);
				const practice = requiredString(section.practice, `${field}.practice`, owner.name);
				return { heading, items, insight, practice };
			}
			return { heading, items };
		});
		const lead = sections[0]?.items[0];
		return {
			id: `dailynews_${date}_${key}`,
			title: `${label} · ${headline}`,
			description,
			featuredTitle: headline,
			...(lead && isFeaturedCandidate(lead, date) ? { featuredUrl: lead.url } : {}),
			tags: [label, tag, "Agent"],
			sections,
			status,
		};
	});
}

export function outputPath(date, slug) {
	return path.join(BLOG_ROOT, `dailyNews_${assertDate(date)}_${slug}.md`);
}

export function outputFiles(date) {
	const prefix = `dailyNews_${assertDate(date)}_`;
	return fs
		.readdirSync(BLOG_ROOT)
		.filter((file) => file.startsWith(prefix) && file.endsWith(".md"))
		.sort();
}

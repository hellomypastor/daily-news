import type { MarkdownInstance } from "astro";

export interface BlogData {
	title: string;
	description?: string;
	tags: string[];
	date: string;
	updatedAt?: string;
	image?: string;
	author?: string;
	authorTwitter?: string;
	authorImage?: string;
	featuredTitle?: string;
	featuredUrl?: string;
	featuredSummary?: string;
	featuredPublishedAt?: string;
	featuredTags: string[];
	featuredImage?: string;
	featuredImageAlt?: string;
	featuredImageCaption?: string;
}

interface Channel {
	id: string;
	title: string;
	description: string;
	featuredTitle: string;
	featuredUrl?: string;
	tags: string[];
	status: string;
	sections: {
		heading: string;
		insight?: string;
		practice?: string;
		items: { title: string; url: string; source: string; summary: string; publishedAt: string; tags: string[] }[];
	}[];
}

type BlogModule = MarkdownInstance<BlogData & { channels?: Channel[] }>;

export interface BlogPost {
	id: string;
	data: BlogData;
	Content?: BlogModule["Content"];
	channel?: Channel;
	channelCount?: number;
}

const blogModules = import.meta.glob<BlogModule>(
	"../content/blog/**/*.{md,mdx}",
	{ eager: true },
);

export function getBlogPosts(): BlogPost[] {
	return Object.entries(blogModules).flatMap(([path, module]) => {
		const { channels = [], ...data } = module.frontmatter;
		const id = path.split("/").pop()!.replace(/\.(md|mdx)$/i, "").toLowerCase();
		const posts: BlogPost[] = [{
			id,
			data: { ...data, tags: data.tags ?? [], featuredTags: data.featuredTags ?? [] },
			Content: module.Content,
			channelCount: channels.length,
		}];
		for (const channel of channels) {
			const { id, sections, status, ...meta } = channel;
			posts.push({
				id, channel,
				data: { ...meta, date: data.date, updatedAt: data.updatedAt, featuredTags: [] },
			});
		}
		return posts;
	});
}

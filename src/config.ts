import config from "./config/config.json";

export const SITE = {
	// Your site's detail?
	name: config.name,
	title: config.name,
	description: "每天精选 Claude、OpenAI、开源项目、AI 行业、AaaS、X 开发者观点、YC 创业动态和 Agent 工程实践。",
	url: "https://ai.anchen.me",
	githubUrl: "https://github.com/hellomypastor/daily-news",
	profileUrl: "https://github.com/hellomypastor",
	listDrafts: true,
	image: "/android-chrome-512x512.png",
	// YT video channel Id (used in media.astro)
	ytChannelId: "",
	// Optional, user/author settings (example)
	// Author: name
	author: "安辰",
	// Author: Twitter handler
	authorTwitter: "", // Example: FredKSchott
	// Author: Image external source
	authorImage: "/anchen.jpg",
	// Author: Bio
	authorBio: "AI and Agent intelligence, curated daily.",
};

// Ink - Theme configuration
export const PAGE_SIZE = 9;
export const USE_POST_IMG_OVERLAY = false;
export const USE_MEDIA_THUMBNAIL = false;

export const USE_AUTHOR_CARD = true;
export const USE_SUBSCRIPTION = false; /* works only when USE_AUTHOR_CARD is true */

export const USE_VIEW_STATS = false;

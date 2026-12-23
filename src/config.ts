import config from "./config/config.json";

export const SITE = {
	// Your site's detail?
	name: config.name,
	title: "anchen's daily news",
	description: "每天精选 Claude、OpenAI、开源项目、AI 行业和 AaaS 五个专题的动态。",
	url: "https://ai.anchen.me",
	githubUrl: "https://github.com/hellomypastor/daily-news",
	listDrafts: true,
	image:
		"https://cdn.zhangferry.com/Images/moyuzai_alpha.png",
	// YT video channel Id (used in media.astro)
	ytChannelId: "",
	// Optional, user/author settings (example)
	// Author: name
	author: "anchen", // Example: Fred K. Schott
	// Author: Twitter handler
	authorTwitter: "", // Example: FredKSchott
	// Author: Image external source
	authorImage: "https://cdn.zhangferry.com/Images/moyuzai_alpha.png", // Example: https://pbs.twimg.com/profile_images/1272979356529221632/sxvncugt_400x400.jpg, https://abs.twimg.com/sticky/default_profile_images/default_profile_normal.png
	// Author: Bio
	authorBio: "AI and Agent intelligence, curated daily.",
};

// Ink - Theme configuration
export const PAGE_SIZE = 8;
export const USE_POST_IMG_OVERLAY = false;
export const USE_MEDIA_THUMBNAIL = false;

export const USE_AUTHOR_CARD = true;
export const USE_SUBSCRIPTION = false; /* works only when USE_AUTHOR_CARD is true */

export const USE_VIEW_STATS = false;

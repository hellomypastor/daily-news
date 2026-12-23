import rss from "@astrojs/rss";
import { getBlogPosts } from "../lib/blog";
import { SITE } from "../config";

const blogs = getBlogPosts();
const allPosts = [...blogs];
const sortedPosts = Object.values(allPosts).sort(
  (a, b) => new Date(b.data.date).valueOf() - new Date(a.data.date).valueOf()
);

export const GET = () =>
  rss({
    // `<title>` field in output xml
    title: `${SITE.name} | AI 与 Agent 日报`,
    // `<description>` field in output xml
    description: SITE.description,
    // base URL for RSS <item> links
    // SITE will use "site" from your project's astro.config.
    site: import.meta.env.SITE,
    // list of `<item>`s in output xml
    // simple example: generate items for every md file in /src/pages
    // see "Generating items" section for required frontmatter and advanced use cases
    items: sortedPosts.map((item) => ({
      title: item.data.title,
      description: item.data.description,
      link: `blog/${item.id}`,
      pubDate: new Date(item.data.date),
    })),
    // (optional) inject custom xml
    customData: `<language>zh-CN</language>`,
  });

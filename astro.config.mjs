import path, { dirname } from "path";
import { fileURLToPath } from "url";
import svelte from "@astrojs/svelte";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import { defineConfig, passthroughImageService } from "astro/config";
import vercel from "@astrojs/vercel";
import markdoc from "@astrojs/markdoc";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
import remarkCodeTitles from "remark-code-titles";
import rehypeExternalLinks from "rehype-external-links";

// Full Astro Configuration API Documentation:
// https://docs.astro.build/reference/configuration-reference

// https://astro.build/config
export default defineConfig(
  /** @type {import('astro').AstroUserConfig} */ {
    output: "server",
    site: "https://ai.anchen.me",
    // First paint should only depend on the document, even on a cold connection.
    build: { inlineStylesheets: "always" },
    // Warm internal links on hover or focus without intercepting native navigation.
    prefetch: { prefetchAll: true },
    server: {
      // port: 4321, // The port to run the dev server on.
    },
    markdown: {
      syntaxHighlight: "shiki",
      shikiConfig: {
        theme: "dracula",
        wrap: true,
      },
      remarkPlugins: [remarkCodeTitles],
      rehypePlugins: [
        [
          rehypeExternalLinks,
          {
            target: "_blank",
            ref: ["nofollow, noopener, noreferrer"],
          },
        ],
      ],
    },
    integrations: [
      mdx(),
      markdoc(),
      svelte(),
      tailwind({
        applyBaseStyles: false,
      }),
      sitemap(),
      // decapCmsOauth(),
    ],
    vite: {
      plugins: [],
      resolve: {
        alias: {
          $: path.resolve(__dirname, "./src"),
        },
      },
      optimizeDeps: {
        allowNodeBuiltins: true,
      },
    },
    adapter: vercel({
      webAnalytics: { enabled: true },
    }),
  }
);

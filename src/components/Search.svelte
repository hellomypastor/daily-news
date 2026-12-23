<script context="module" lang="ts">
  import type { SearchPost } from "./PostSearchPreview.svelte";

  // Load once on demand. Keep full articles out of the Lunr index.
  async function buildSearch() {
    const [{ default: lunr }, response] = await Promise.all([
      import("lunr"),
      fetch("/search-index.json"),
    ]);
    if (!response.ok) throw new Error("Search index unavailable");
    const data: (Omit<SearchPost, "date"> & { body?: string })[] = await response.json();
    const bodies = data.map(({ body }) => body?.toLowerCase() ?? "");
    const posts = data.map(({ slug, category, title, description, tags }) => ({
      slug: slug.toLowerCase(),
      date: slug.match(/\d{4}-\d{2}-\d{2}/)?.[0] ?? "",
      category,
      title,
      description,
      tags: tags ?? [],
    }));
    const index = lunr(function () {
      this.ref("slug");
      this.field("title");
      this.field("description");
      this.field("tags");
      for (const post of posts) this.add(post);
    });

    return (query: string) => {
      const term = query.toLowerCase();
      let results: SearchPost[] = [];
      if (term.length >= 3 && !/\p{Script=Han}/u.test(term) && !/^\d[\d-]*$/.test(term)) {
        try {
          const matches = new Set(index.search(query).map(({ ref }) => ref));
          results = posts.filter((post) => matches.has(post.slug));
        } catch {
          // A partially typed Lunr expression can still match a literal title.
        }
      }
      if (!results.length) {
        results = posts.filter((post) =>
          [post.date, post.title, post.description, ...post.tags]
            .some((field) => field?.toLowerCase().includes(term))
        );
      }
      // Featured headlines appear in the article body, outside the indexed title.
      if (!results.length) {
        results = posts.filter((_, i) => bodies[i].includes(term));
      }
      const titleMatch = (post: SearchPost) => Number(post.title.toLowerCase().includes(term));
      return results.sort((a, b) => b.date.localeCompare(a.date) || titleMatch(b) - titleMatch(a));
    };
  }

  let pending: ReturnType<typeof buildSearch> | undefined;
</script>

<script lang="ts">
  import { onMount } from "svelte";
  import SearchIcon from "./SearchIcon.svelte";
  import PostSearchPreview from "./PostSearchPreview.svelte";

  const pageSize = 20;
  let limit = pageSize;
  let input: HTMLInputElement;
  let query = "";
  let failed = false;
  let findPosts: ((query: string) => SearchPost[]) | undefined;

  async function load() {
    failed = false;
    try {
      pending ??= buildSearch();
      findPosts = await pending;
    } catch {
      pending = undefined;
      failed = true;
    }
  }

  onMount(() => {
    input.focus();
    load();
  });

  $: term = query.trim();
  $: results = findPosts && term.length >= 2 ? findPosts(term) : [];
</script>

<div class="search">
  <div class="controls">
    <label for="search"><SearchIcon /></label>
    <input
      id="search"
      aria-label="搜索标题、摘要、标签或日期"
      type="text"
      inputmode="search"
      autocomplete="off"
      placeholder="搜索标题、摘要、标签或日期"
      bind:this={input}
      bind:value={query}
      on:input={() => limit = pageSize}
    />
    <form method="dialog"><button type="submit">关闭</button></form>
  </div>
  <div class="status" role="status">
    {#if failed}
      搜索索引加载失败。<button type="button" on:click={load}>重试</button>
    {:else if !findPosts}
      正在加载搜索索引…
    {:else if term.length < 2}
      请输入至少两个字符
    {:else if results.length}
      共 {results.length} 篇，按日期从新到旧排列
    {:else}
      没有找到相关文章，试试其他关键词。
    {/if}
  </div>
  {#if results.length}
    <div class="results">
      {#each results.slice(0, limit) as post (post.slug)}
        <PostSearchPreview {post} />
      {/each}
      {#if results.length > limit}
        <button type="button" class="more" on:click={() => limit += pageSize}>显示更多</button>
      {/if}
    </div>
  {/if}
</div>

<style>
  .search {
    display: flex;
    flex-direction: column;
    max-height: 80dvh;
    padding: 8px var(--gutter) 12px;
    font: 14px/1.6 var(--font-body);
  }
  .controls {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 6px 0;
    border-bottom: 1px solid var(--line);
  }
  .controls:focus-within { border-color: var(--accent); }
  label { color: var(--muted); }
  input {
    flex: 1;
    min-width: 0;
    padding: 8px 0;
    border: none;
    background: transparent;
    color: var(--ink);
    font: inherit;
    font-size: 16px;
  }
  input:focus { outline: none; box-shadow: none; }
  input::placeholder { color: var(--muted); font-size: 14px; }
  .status { color: var(--muted); font-size: 13px; padding: 12px 0 4px; }
  .results {
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 0 6px;
    margin: 0 -6px;
  }
  button { color: var(--accent); font-size: 14px; min-height: 44px; }
  button:hover { text-decoration: underline; }
  .more { display: block; margin: 6px auto 0; }
  @media (max-width: 360px) {
    .controls { gap: 8px; }
    label { display: none; }
  }
</style>

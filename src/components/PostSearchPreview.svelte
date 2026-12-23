<script context="module" lang="ts">
  export type SearchPost = {
    slug: string;
    title: string;
    description?: string;
    category: string;
    tags: string[];
    date: string;
  };
</script>

<script lang="ts">
  export let post: SearchPost;
</script>

<article>
  {#if post.date}<time datetime={post.date}>{post.date}</time>{/if}
  <h3><a href={`/${post.category}/${post.slug}`}>{post.title}</a></h3>
  {#if post.description}<p>{post.description}</p>{/if}
  <ul>
    {#each post.tags.slice(0, 4) as tag}
      <li><a href={`/tags/${encodeURIComponent(tag)}`}>{tag}</a></li>
    {/each}
  </ul>
</article>

<style>
  article {
    padding: 16px 0;
    border-bottom: 1px solid var(--line);
    overflow-wrap: anywhere;
  }
  article:last-child { border-bottom: none; }
  time, ul { font-size: 12px; color: var(--muted); }
  time { font-variant-numeric: tabular-nums; }
  h3 {
    margin: 4px 0;
    color: var(--ink);
    font: 600 19px/1.4 var(--font-display);
  }
  p {
    color: var(--text);
    font: 16px/1.55 var(--font-display);
  }
  ul { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 8px; }
  a { color: inherit; }
  a:hover { color: var(--accent); }
</style>

<script lang="ts">
  import SearchIcon from "./SearchIcon.svelte";
  import { isSearchVisible } from "../store/search";
</script>

<button type="button" aria-haspopup="dialog" on:click={() => isSearchVisible.set(true)}>
  <SearchIcon />搜索
</button>

<style>
  button {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    position: relative;
    padding: 4px 10px;
    border: 1px solid color-mix(in srgb, var(--line), var(--muted) 23%);
    border-radius: 4px;
    color: var(--text);
    font: 500 13px/1.55 var(--font-body);
    white-space: nowrap;
  }
  button:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
  @media (max-width: 359px) {
    button { padding-inline: 6px; }
    button :global(svg) { display: none; }
  }
  @media (pointer: coarse) {
    button::after {
      content: "";
      position: absolute;
      inset: -7px 0;
    }
  }
</style>

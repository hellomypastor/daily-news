<script lang="ts">
  import { onMount } from "svelte";
  import { isSearchVisible } from "../store/search";
  import Search from "./Search.svelte";

  let dialog: HTMLDialogElement;

  $: if (dialog) {
    if ($isSearchVisible && !dialog.open) dialog.showModal();
    if (!$isSearchVisible && dialog.open) dialog.close();
  }

  // Clear the shared store when navigating directly from a search result.
  onMount(() => () => isSearchVisible.set(false));
</script>

<dialog
  bind:this={dialog}
  aria-label="站内搜索"
  on:close={() => isSearchVisible.set(false)}
  on:pointerdown={(event) => { if (event.target === dialog) dialog.close(); }}
>
  {#if $isSearchVisible}
    <Search />
  {/if}
</dialog>

<style>
  dialog {
    width: min(38rem, calc(100% - 2 * var(--gutter)));
    max-width: none;
    margin: auto;
    padding: 0;
    color: var(--ink);
    background: var(--paper);
    border: 1px solid var(--line);
    border-radius: 6px;
    box-shadow: 0 16px 64px rgb(15 12 9 / 18%);
  }
  dialog::backdrop { background: rgb(21 18 14 / 46%); }
  :global(html:has(dialog[open])) { overflow: hidden; }
</style>

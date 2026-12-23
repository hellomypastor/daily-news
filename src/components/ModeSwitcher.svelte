<script lang="ts">
  import { onMount } from "svelte";
  import { theme } from "../store/theme";

  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#201e1b" : "#fbf9f4");
    theme.set(dark ? "dark" : "light");
    try {
      localStorage.setItem("theme", $theme);
    } catch {
      // Switching still works when storage is disabled.
    }
  }

  onMount(() => {
    theme.set(document.documentElement.classList.contains("dark") ? "dark" : "light");
  });
</script>

<button type="button" on:click={toggleTheme} aria-label="深色模式" aria-pressed={$theme === "dark"}>
  <slot />
</button>

<style>
  button {
    display: grid;
    place-items: center;
    width: 34px;
    height: 42px;
  }
  button:hover { color: var(--accent); }
  :global(html.dark) button { transform: rotate(180deg); }
</style>

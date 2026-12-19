<script lang="ts">
  import { useUITheme } from '@ui-theme/svelte';

  const modes = [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'system', label: 'System' },
  ] as const;

  const theme = useUITheme();
  const nextPalette = $derived(
    theme.colorTheme === 'ocean' ? 'default' : 'ocean'
  );
</script>

<svelte:head>
  <title>UI-Theme with SvelteKit</title>
</svelte:head>

<main class="page">
  <h1>UI-Theme with SvelteKit</h1>
  <p class="status" data-testid="status">
    theme: {theme.theme} · resolvedTheme: {theme.resolvedTheme} · colorTheme:
    {theme.colorTheme}
  </p>
  <div class="row">
    {#each modes as mode (mode.value)}
      <button
        type="button"
        aria-pressed={theme.theme === mode.value}
        onclick={(event) => theme.switchTheme(mode.value, event)}
      >
        {mode.label}
      </button>
    {/each}
  </div>
  <button
    type="button"
    onclick={(event) => theme.switchColorTheme(nextPalette, event)}
  >
    Use the {nextPalette} palette
  </button>
</main>

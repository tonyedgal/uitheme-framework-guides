<script lang="ts">
  import { provideUITheme } from '@ui-theme/svelte';
  import { cookieStorage } from '@ui-theme/svelte/sveltekit';
  import '../app.css';

  let { data, children } = $props();

  provideUITheme(() => ({ ...data.uiTheme, storage: cookieStorage }));
</script>

{@render children()}

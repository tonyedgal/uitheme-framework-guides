<script lang="ts">
  import { provideUITheme } from '@ui-theme/svelte';
  import Page from './Page.svelte';
  import { themeOptions } from '../theme-options.mjs';

  provideUITheme(themeOptions);
</script>

<Page />

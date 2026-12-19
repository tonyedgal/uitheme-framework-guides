import { readUITheme } from '@ui-theme/svelte/sveltekit';
import { themeOptions } from '../theme-options';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ cookies }) => ({
  uiTheme: readUITheme(cookies, themeOptions),
});

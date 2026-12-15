import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { themeScript } from '@ui-theme/core/vite';
import { themeOptions } from './theme-options.mjs';

export default defineConfig({
  server: { port: 5192 },
  plugins: [svelte(), themeScript(themeOptions)],
});

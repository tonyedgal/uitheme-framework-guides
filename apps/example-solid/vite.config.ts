import { defineConfig } from 'vite';
import solid from '@solidjs/vite-plugin';
import { themeScript } from '@ui-theme/core/vite';
import { themeOptions } from './theme-options.mjs';

export default defineConfig({
  server: { port: 5194 },
  plugins: [solid(), themeScript(themeOptions)],
});

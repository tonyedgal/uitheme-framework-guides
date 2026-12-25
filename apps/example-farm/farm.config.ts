import { defineConfig } from '@farmfe/core';
import react from '@farmfe/plugin-react';
import { themeScript } from '@ui-theme/core/vite';
import { themeOptions } from './theme-options.mjs';

export default defineConfig({
  compilation: { input: { index: './index.html' }, output: { path: 'dist' } },
  server: { port: 5191 },
  plugins: [react()],
  vitePlugins: [themeScript(themeOptions)],
});

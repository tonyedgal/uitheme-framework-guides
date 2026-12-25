import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { themeScript } from '@ui-theme/core/vite';
import { themeOptions } from './theme-options.mjs';

export default defineConfig({
  server: { port: 5182 },
  plugins: [react(), themeScript(themeOptions)],
});

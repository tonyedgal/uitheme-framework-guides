import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { getThemeScript } from 'uitheme-web/core';
import { themeOptions } from './theme-options.mjs';

export default defineConfig({
  plugins: [pluginReact()],
  source: { entry: { index: './src/main.tsx' } },
  server: { port: 5186 },
  html: {
    template: './index.html',
    tags: [
      {
        tag: 'script',
        children: getThemeScript(themeOptions),
        head: true,
        append: false,
      },
    ],
  },
});

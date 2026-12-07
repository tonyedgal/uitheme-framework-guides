import { readFileSync } from 'node:fs';
import { rspack } from '@rspack/core';
import { getThemeScript } from 'uitheme-web/core';
import { themeOptions } from './theme-options.mjs';

export default {
  entry: './src/main.tsx',
  resolve: { extensions: ['.tsx', '.ts', '.mjs', '.js'] },
  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        loader: 'builtin:swc-loader',
        options: {
          detectSyntax: 'auto',
          jsc: { transform: { react: { runtime: 'automatic' } } },
        },
      },
    ],
  },
  devServer: { port: 5185 },
  plugins: [
    new rspack.HtmlRspackPlugin({
      templateContent: readFileSync('index.template.html', 'utf8').replace(
        '<!-- theme-script -->',
        `<script>${getThemeScript(themeOptions)}</script>`
      ),
    }),
  ],
};

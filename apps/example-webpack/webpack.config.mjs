import { readFileSync } from 'node:fs';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import { getThemeScript } from 'uitheme-web/core';
import { themeOptions } from './theme-options.mjs';

export default {
  entry: './src/main.tsx',
  resolve: { extensions: ['.tsx', '.ts', '.mjs', '.js'] },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'swc-loader',
          options: {
            jsc: {
              parser: { syntax: 'typescript', tsx: true },
              transform: { react: { runtime: 'automatic' } },
            },
          },
        },
      },
    ],
  },
  devServer: { port: 5187 },
  plugins: [
    new HtmlWebpackPlugin({
      templateContent: readFileSync('index.template.html', 'utf8').replace(
        '<!-- theme-script -->',
        `<script>${getThemeScript(themeOptions)}</script>`
      ),
    }),
  ],
};

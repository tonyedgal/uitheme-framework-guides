import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import * as esbuild from 'esbuild';
import { getThemeScript } from 'uitheme-web/core';
import { themeOptions } from './theme-options.mjs';

mkdirSync('dist', { recursive: true });
writeFileSync(
  'dist/index.html',
  readFileSync('index.template.html', 'utf8').replace(
    '<!-- theme-script -->',
    `<script>${getThemeScript(themeOptions)}</script>`
  )
);

const options = {
  entryPoints: ['src/main.tsx'],
  bundle: true,
  format: 'esm',
  jsx: 'automatic',
  outdir: 'dist',
};

if (process.argv.includes('--serve')) {
  const context = await esbuild.context(options);
  await context.watch();
  const { port } = await context.serve({ servedir: 'dist', port: 5189 });
  console.log(`http://localhost:${port}`);
} else {
  await esbuild.build(options);
}

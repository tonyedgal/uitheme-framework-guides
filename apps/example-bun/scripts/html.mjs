import { readFileSync, writeFileSync } from 'node:fs';
import { getThemeScript } from '@ui-theme/core';
import { themeOptions } from '../theme-options.mjs';

const template = readFileSync('index.template.html', 'utf8');

writeFileSync(
  'index.html',
  template.replace(
    '<!-- theme-script -->',
    `<script>${getThemeScript(themeOptions)}</script>`
  )
);

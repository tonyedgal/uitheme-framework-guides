import { execFileSync } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve } from 'node:path';
import { chromium } from 'playwright';

const tools = ['vite', 'farm', 'rsbuild', 'rspack', 'webpack', 'parcel', 'bun', 'ionify', 'esbuild', 'svelte', 'solid'];
const only = process.argv.slice(2);
const root = resolve(import.meta.dirname, '..');
const output = join(root, 'test-results', 'no-flash');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css' };

const expected = { classes: ['dark', 'theme-ocean'], colorScheme: 'dark', background: 'rgb(8, 47, 73)' };

const serve = (dir) =>
  new Promise((done) => {
    const server = createServer((request, response) => {
      const path = decodeURIComponent(new URL(request.url, 'http://x').pathname);
      let file = join(dir, path);

      if (!existsSync(file) || statSync(file).isDirectory()) file = join(dir, 'index.html');
      response.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
      createReadStream(file).pipe(response);
    });

    server.listen(0, '127.0.0.1', () => done(server));
  });

const readPage = (page) =>
  page.evaluate(() => ({
    classes: [...document.documentElement.classList].sort(),
    colorScheme: document.documentElement.style.colorScheme,
    background: getComputedStyle(document.body).backgroundColor,
    rendered: document.getElementById('root')?.childElementCount ?? 0,
  }));

mkdirSync(output, { recursive: true });
const browser = await chromium.launch();
const report = [];

for (const tool of only.length ? only : tools) {
  const app = join(root, 'apps', `example-${tool}`);
  execFileSync('pnpm', ['build'], { cwd: app, stdio: 'ignore' });
  const server = await serve(join(app, 'dist'));
  const url = `http://127.0.0.1:${server.address().port}/`;
  const page = await browser.newPage({ colorScheme: 'light' });

  await page.goto(url);
  await page.evaluate(() => {
    localStorage.setItem('theme', 'dark');
    localStorage.setItem('color-theme', 'ocean');
  });

  await page.route(/\.m?js(\?.*)?$/, (route) => route.abort());
  await page.reload();
  const withoutApp = await readPage(page);
  await page.screenshot({ path: join(output, `${tool}-without-app.png`) });

  await page.unroute(/\.m?js(\?.*)?$/);
  await page.reload();
  await page.getByTestId('status').waitFor();
  const withApp = await readPage(page);
  await page.screenshot({ path: join(output, `${tool}-with-app.png`) });

  const pass =
    withoutApp.rendered === 0 &&
    withApp.rendered > 0 &&
    JSON.stringify({ ...withoutApp, rendered: undefined }) === JSON.stringify({ ...expected, rendered: undefined }) &&
    JSON.stringify({ ...withApp, rendered: undefined }) === JSON.stringify({ ...expected, rendered: undefined });

  report.push({ tool, pass, withoutApp, withApp });
  console.log(`${pass ? 'pass' : 'FAIL'} ${tool}`);
  await page.close();
  server.close();
}

await browser.close();
writeFileSync(join(output, 'report.json'), `${JSON.stringify({ expected, report }, null, 2)}\n`);

if (report.some((entry) => !entry.pass)) {
  console.error(JSON.stringify(report.filter((entry) => !entry.pass), null, 2));
  process.exit(1);
}

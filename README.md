# UI-Theme framework guides

One small React app for each single-page app build tool. Each app shows how to set up [`uitheme-web`](https://www.npmjs.com/package/uitheme-web) without a light flash on load.

The setup guide is [React SPA build tools](https://www.ui-theme.dev/docs/guides/spa-build-tools).

## Examples

Every app uses `UIThemeProvider` and the same `src/App.tsx`. Only the way the theme script gets into `<head>` changes.

| Build tool | Folder                                         | How the script gets into `<head>`                      | Dev port |
| ---------- | ---------------------------------------------- | ------------------------------------------------------ | -------- |
| Vite       | [`apps/example-vite`](./apps/example-vite)       | `themeScript()` in `plugins`                           | 5182     |
| Ionify     | [`apps/example-ionify`](./apps/example-ionify)   | `scripts/html.mjs` writes `index.html` from a template | 5184     |
| Rspack     | [`apps/example-rspack`](./apps/example-rspack)   | `templateContent` of `HtmlRspackPlugin`                | 5185     |
| Rsbuild    | [`apps/example-rsbuild`](./apps/example-rsbuild) | `html.tags` in `rsbuild.config.ts`                     | 5186     |
| webpack    | [`apps/example-webpack`](./apps/example-webpack) | `templateContent` of `html-webpack-plugin`             | 5187     |
| Parcel     | [`apps/example-parcel`](./apps/example-parcel)   | `scripts/html.mjs` writes `index.html` from a template | 5188     |
| esbuild    | [`apps/example-esbuild`](./apps/example-esbuild) | `build.mjs` writes `dist/index.html`                   | 5189     |
| Bun        | [`apps/example-bun`](./apps/example-bun)         | `scripts/html.mjs` writes `index.html` from a template | 5190     |
| Farm       | [`apps/example-farm`](./apps/example-farm)       | `themeScript()` in `vitePlugins`                       | 5191     |

Each app keeps its theme options in `theme-options.mjs`. The provider and the script read that file, so they always use the same options.

## Run the examples

The repository is a pnpm workspace. The Bun example needs [Bun](https://bun.com) on your machine.

```sh
pnpm install
pnpm --filter example-vite dev
pnpm build
pnpm typecheck
```

## Check for a flash

```sh
pnpm check:no-flash
pnpm check:no-flash vite parcel
```

The check builds each app and saves a dark theme with the `ocean` palette. It then loads the page with all JavaScript blocked. `<html>` must already have the `dark` and `theme-ocean` classes and the dark background. Then it loads the page again with React. The values must not change.

The check writes `test-results/no-flash/report.json` and two screenshots for each tool.

## Local theme package

Until the next release, the workspace installs `uitheme-web` from the local branch at `../worktrees/ui-theme-spa-build-tools/packages/ui-theme`. See `overrides` in `pnpm-workspace.yaml`. Build the package first. Run `pnpm install` again after each rebuild. Remove the override after the release.

## Migration test bed

[`migration/`](./migration) keeps the two older apps on `@ui-theme/web`. They test `npx uitheme-web migrate`. Each app is standalone; run `npm install` in its folder.

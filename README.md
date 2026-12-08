# UI-Theme framework guides

Example apps for [`uitheme-web`](https://www.npmjs.com/package/uitheme-web) and [`uitheme-rn`](https://www.npmjs.com/package/uitheme-rn). There is one React app for each single-page app build tool, and one app for each supported framework.

The setup guides are on [ui-theme.dev](https://www.ui-theme.dev/docs).

## Build tool examples

The setup guide is [React SPA build tools](https://www.ui-theme.dev/docs/guides/spa-build-tools). Every app uses `UIThemeProvider` and the same `src/App.tsx`. Only the way the theme script gets into `<head>` changes.

| Build tool | Folder                                           | How the script gets into `<head>`                      | Dev port |
| ---------- | ------------------------------------------------ | ------------------------------------------------------ | -------- |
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

## Framework examples

| Framework            | Folder                                                     | Package                | Dev port |
| -------------------- | ---------------------------------------------------------- | ---------------------- | -------- |
| Next.js              | [`apps/example-next`](./apps/example-next)                 | `uitheme-web/react`    | 3000     |
| TanStack Start       | [`apps/example-tanstack`](./apps/example-tanstack)         | `uitheme-web/react`    | 3000     |
| TanStack Start (SSR) | [`apps/example-tanstack-ssr`](./apps/example-tanstack-ssr) | `uitheme-web/tanstack` | 3001     |
| Vue                  | [`apps/example-vue`](./apps/example-vue)                   | `uitheme-web/vue`      | 4180     |
| Nuxt                 | [`apps/example-nuxt`](./apps/example-nuxt)                 | `uitheme-web/nuxt`     | 4181     |
| Expo                 | [`apps/example-expo`](./apps/example-expo)                 | `uitheme-rn`           | Expo     |
| NativeWind           | [`apps/example-nativewind`](./apps/example-nativewind)     | `uitheme-rn`           | Expo     |
| Uniwind              | [`apps/example-uniwind`](./apps/example-uniwind)           | `uitheme-rn`           | Expo     |

The Vue and Nuxt apps share their screens from [`apps/vue-theme-demo`](./apps/vue-theme-demo). Each app has a README with its own commands.

The Expo, NativeWind, and Uniwind apps use the palettes of the Next.js app. After you change `apps/example-next/app/globals.css`, run:

```sh
pnpm --filter example-expo sync:colors
```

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

Until the next release, the workspace installs `uitheme-web` from the local branch at `../worktrees/ui-theme-spa-build-tools/packages/ui-theme`. See `overrides` in `pnpm-workspace.yaml`. Build the package first. Run `pnpm install` again after each rebuild. After the release, remove the override. Then change `uitheme-web` to `^2.3.0` in the build tool apps, because 2.2 has no `uitheme-web/vite` entry.

## Migration test bed

[`migration/`](./migration) keeps the two older apps on `@ui-theme/web`. They test `npx uitheme-cli migrate`. Each app is standalone; run `npm install` in its folder.

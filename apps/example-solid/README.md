# UI-Theme · Solid

Solid 2 with Vite, TypeScript, plain CSS, and `@ui-theme/solid`.

```sh
pnpm install --frozen-lockfile
pnpm --filter example-solid dev
```

Open http://localhost:5194. The page has light, dark, and system buttons and a palette button. `src/index.tsx` wraps the app in `UIThemeProvider`. The `themeScript()` plugin in `vite.config.ts` sets the saved theme before the first paint. Both read their options from `theme-options.mjs`.

```sh
pnpm --filter example-solid typecheck
pnpm --filter example-solid build
```

The setup steps are in the [Solid guide](https://www.ui-theme.dev/docs/guides/solid).

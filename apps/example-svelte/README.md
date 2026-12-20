# UI-Theme · Svelte

Svelte 5 with Vite, TypeScript, plain CSS, and `@ui-theme/svelte`.

```sh
pnpm install --frozen-lockfile
pnpm --filter example-svelte dev
```

Open http://localhost:5192. The page has light, dark, and system buttons and a palette button. `src/App.svelte` provides the theme. The `themeScript()` plugin in `vite.config.ts` sets the saved theme before the first paint. Both read their options from `theme-options.mjs`.

```sh
pnpm --filter example-svelte typecheck
pnpm --filter example-svelte build
```

The setup steps are in the [Svelte guide](https://www.ui-theme.dev/docs/guides/svelte).

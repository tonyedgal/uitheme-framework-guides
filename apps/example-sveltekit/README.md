# UI-Theme · SvelteKit

SvelteKit 2 with Svelte 5, TypeScript, plain CSS, and `@ui-theme/svelte/sveltekit`.

```sh
pnpm install --frozen-lockfile
pnpm --filter example-sveltekit dev
```

Open http://localhost:5193. The page has light, dark, and system buttons and a palette button. The browser saves each choice in a cookie, and the server renders the saved theme.

- `src/hooks.server.ts` adds the theme classes and the theme script to each page.
- `src/routes/+layout.server.ts` reads the cookies.
- `src/routes/+layout.svelte` provides the theme with cookie storage.

```sh
pnpm --filter example-sveltekit typecheck
pnpm --filter example-sveltekit build
pnpm --filter example-sveltekit start
```

`start` runs the production server on port 3000. Set `PORT` to change the port.

The setup steps are in the [SvelteKit guide](https://www.ui-theme.dev/docs/guides/sveltekit).

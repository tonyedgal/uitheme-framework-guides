# UI-Theme · Angular

Angular 22 with server rendering, TypeScript, plain CSS, and `@ui-theme/angular`.

```sh
pnpm install --frozen-lockfile
pnpm --filter example-angular dev
```

Open http://localhost:5195. The page has light, dark, and system buttons and a palette button. The browser saves each choice in a cookie, and the server renders the saved theme.

- `src/app/app.config.ts` provides the theme. It reads the cookies from the request.
- `src/server.ts` adds the theme classes and the theme script to each page.

```sh
pnpm --filter example-angular typecheck
pnpm --filter example-angular build
pnpm --filter example-angular start
```

`start` runs the production server on port 5195. Set `PORT` to change the port.

The setup steps are in the [Angular guide](https://www.ui-theme.dev/docs/guides/angular).

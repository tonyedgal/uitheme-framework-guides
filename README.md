# UI Theme Web Framework Guide

Two working examples of `@ui-theme/web`, an alias of the framework guides that
were written for `@space-man/react-theme-animation`.

This copy exists as a test bed for the migration command:

```bash
npx uitheme-web migrate
```

| Example | Stack |
| --- | --- |
| `example-tanstack` | TanStack Start, SSR |
| `example-vite` | Vite + React |

## Install

Each example is standalone.

```bash
cd example-vite
npm install
npm run dev
```

## Notes

- The examples pin `"@ui-theme/web": "^1.0.2"`. That version is deprecated, and npm prints a warning on install.
- `example-vite` needs `@source '../node_modules/@ui-theme/web/dist';` in `src/index.css`. The package ships no stylesheet, so Tailwind must be told to scan the installed package or the prebuilt controls render unstyled.
- `example-tanstack` uses local `ThemeSwitcher` and `ThemeSelector` components, so it does not need the `@source` directive.

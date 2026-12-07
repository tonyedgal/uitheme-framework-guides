import { useUITheme, type Theme } from 'uitheme-web/react';

const modes: { value: Theme; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
];

export function App({ tool }: { tool: string }) {
  const { theme, resolvedTheme, colorTheme, switchTheme, switchColorTheme } =
    useUITheme();
  const nextPalette = colorTheme === 'ocean' ? 'default' : 'ocean';

  return (
    <main className="page">
      <h1>UI-Theme with {tool}</h1>
      <p className="status" data-testid="status">
        theme: {theme} · resolvedTheme: {resolvedTheme} · colorTheme:{' '}
        {colorTheme}
      </p>
      <div className="row">
        {modes.map((mode) => (
          <button
            key={mode.value}
            type="button"
            aria-pressed={theme === mode.value}
            onClick={(event) =>
              void switchTheme(mode.value, { element: event.currentTarget })
            }
          >
            {mode.label}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={(event) =>
          void switchColorTheme(nextPalette, {
            element: event.currentTarget,
          })
        }
      >
        Use the {nextPalette} palette
      </button>
    </main>
  );
}

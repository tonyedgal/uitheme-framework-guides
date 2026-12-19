import { For } from 'solid-js';
import { useUITheme } from '@ui-theme/solid';

const modes = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
] as const;

export function App() {
  const theme = useUITheme();
  const nextPalette = () =>
    theme.colorTheme === 'ocean' ? 'default' : 'ocean';

  return (
    <main class="page">
      <h1>UI-Theme with Solid</h1>
      <p class="status" data-testid="status">
        theme: {theme.theme} · resolvedTheme: {theme.resolvedTheme} ·
        colorTheme: {theme.colorTheme}
      </p>
      <div class="row">
        <For each={modes}>
          {(mode) => (
            <button
              type="button"
              aria-pressed={theme.theme === mode.value ? 'true' : 'false'}
              onClick={(event) => theme.switchTheme(mode.value, event)}
            >
              {mode.label}
            </button>
          )}
        </For>
      </div>
      <button
        type="button"
        onClick={(event) => theme.switchColorTheme(nextPalette(), event)}
      >
        Use the {nextPalette()} palette
      </button>
    </main>
  );
}

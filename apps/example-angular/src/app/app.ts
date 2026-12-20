import { Component, computed } from '@angular/core';
import { injectUITheme } from '@ui-theme/angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly modes = [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'system', label: 'System' },
  ] as const;

  protected readonly theme = injectUITheme();

  protected readonly nextPalette = computed(() =>
    this.theme.colorTheme() === 'ocean' ? 'default' : 'ocean'
  );
}

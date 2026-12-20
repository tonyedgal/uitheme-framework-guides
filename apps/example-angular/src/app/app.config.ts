import { REQUEST, inject, type ApplicationConfig } from '@angular/core';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import { provideUITheme } from '@ui-theme/angular';
import { cookieStorage, readUITheme } from '@ui-theme/angular/ssr';
import { themeOptions } from './theme-options';

export const appConfig: ApplicationConfig = {
  providers: [
    provideClientHydration(withEventReplay()),
    provideUITheme(() => ({
      ...readUITheme(inject(REQUEST, { optional: true }), themeOptions),
      storage: cookieStorage,
    })),
  ],
};

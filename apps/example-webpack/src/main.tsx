import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { UIThemeProvider } from 'uitheme-web/react';
import { themeOptions } from '../theme-options.mjs';
import { App } from './App';

const root = document.getElementById('root');

if (!root) throw new Error('Missing #root element');

createRoot(root).render(
  <StrictMode>
    <UIThemeProvider {...themeOptions}>
      <App tool="webpack" />
    </UIThemeProvider>
  </StrictMode>
);

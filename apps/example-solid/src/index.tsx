import { render } from '@solidjs/web';
import { UIThemeProvider } from '@ui-theme/solid';
import { App } from './App';
import { themeOptions } from '../theme-options.mjs';
import './app.css';

const root = document.getElementById('root');

if (!root) throw new Error('Missing #root element');

render(
  () => (
    <UIThemeProvider {...themeOptions}>
      <App />
    </UIThemeProvider>
  ),
  root
);

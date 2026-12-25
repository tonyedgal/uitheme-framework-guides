import '../global.css';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Storage from '../storage';
import { UIThemeProvider, useUITheme } from '@ui-theme/react-native';
import { NativeWindTheme } from '@ui-theme/react-native/nativewind';
import { UIThemeTransitionProvider } from '@ui-theme/react-native/transitions';
import { palettes, scopes } from '../theme';

function Navigation() {
  const { colors, resolvedTheme } = useUITheme();

  return (
    <>
      <StatusBar style={resolvedTheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          title: 'nativewind',
          statusBarStyle: resolvedTheme === 'dark' ? 'light' : 'dark',
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: String(colors.text),
        }}
      />
    </>
  );
}

export default function Layout() {
  return (
    <UIThemeProvider
      palettes={palettes}
      defaultColorTheme="default"
      storage={Storage}
      storageKey="uitheme-nativewind"
      fallback={null}
    >
      <NativeWindTheme themes={scopes}>
        <UIThemeTransitionProvider>
          <Navigation />
        </UIThemeTransitionProvider>
      </NativeWindTheme>
    </UIThemeProvider>
  );
}

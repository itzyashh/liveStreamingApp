
import '../../global.css';

import { SplashScreen, Stack } from 'expo-router';
import { ThemeProvider,DarkTheme } from '@react-navigation/native';

export default function Layout() {
  SplashScreen.preventAutoHideAsync();
  return (
    <ThemeProvider value={DarkTheme}>
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}
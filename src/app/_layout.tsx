import '../../global.css';

import { ThemeProvider, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { AuthProvider } from '@/contexts/AuthContext';
import { Slot, Stack } from 'expo-router';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { Image } from 'expo-image';
import { useColorScheme } from 'react-native';
import colors from '@/constants/colors';

GoogleSignin.configure();
Image.prefetch(require('../assets/AuthBackground.jpg'), { cachePolicy: 'memory-disk' });


export default function Layout() {
  const colorScheme = useColorScheme();
  console.log('Color Scheme: ', colorScheme);

  DarkTheme.colors.primary = colors.dark.tint;
  DefaultTheme.colors.primary = colors.light.tint;

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AuthProvider>
        <Slot />
      </AuthProvider>
    </ThemeProvider>
  );
}

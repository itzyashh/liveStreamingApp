import '../../global.css';

import { ThemeProvider, DarkTheme } from '@react-navigation/native';
import { AuthProvider } from '@/contexts/AuthContext';
import { Slot } from 'expo-router';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { Image } from 'expo-image';

export default function Layout() {
  GoogleSignin.configure()

    Image.prefetch(require('../assets/AuthBackground.jpg'), { cachePolicy: 'memory-disk' });
  return (
    <ThemeProvider value={DarkTheme}>
      <AuthProvider>
        <Slot />
      </AuthProvider>
    </ThemeProvider>
  );
}
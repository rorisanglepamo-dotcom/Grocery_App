
import { Stack } from 'expo-router';

import { Appearance } from 'react-native';

import { Colors } from '@/constants/theme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = Appearance.getColorScheme()
  const theme = colorScheme ==='dark' ? Colors.dark : Colors.light;
  return (
      <Stack screenOptions={{headerStyle:{backgroundColor:theme.HeaderBackground},
      headerTintColor:theme.text,
      headerShadowVisible: false}}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="index" options={{ headerShown: false, title: 'Home' }} />
        <Stack.Screen name="about" options={{ headerShown: false, title: 'About' }} />
        <Stack.Screen name="menu" options={{ headerShown: false, title: 'Menu' }} />
        <Stack.Screen name="profile" options={{ headerShown: false, title: 'Profile' }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        <Stack.Screen name="receipt" options={{ headerShown: false, title: 'Receipt' }} />
        <Stack.Screen name="signin" options={{ headerShown: false, title: 'Signin' }} />
        <Stack.Screen name="login" options={{ headerShown: false, title: 'Login' }} />
        <Stack.Screen name="end" options={{ headerShown: false, title: 'End' }} />
      </Stack>
      
  );
}

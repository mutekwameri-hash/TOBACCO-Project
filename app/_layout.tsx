import React, { createContext, useState, useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Colors } from '../constants/theme';
import { useColorScheme } from 'react-native';

export const ThemeContext = createContext({
  isDarkMode: true,
  toggleTheme: () => {},
  theme: Colors.dark,
});

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function RootLayout() {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === 'dark');

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const theme = isDarkMode ? Colors.dark : Colors.light;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, theme }}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: theme.background },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="forecast" options={{ title: 'Price Forecast' }} />
        <Stack.Screen name="alerts" options={{ title: 'Market Alerts' }} />
        <Stack.Screen name="quality" options={{ title: 'Quality Estimates' }} />
        <Stack.Screen name="insights" options={{ title: 'Regional Insights' }} />
        <Stack.Screen name="advisory" options={{ title: 'Farmer Advisory' }} />
      </Stack>
    </ThemeContext.Provider>
  );
}

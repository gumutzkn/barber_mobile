import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar, Platform } from 'react-native';

import './global.css';

export default function RootLayout() {
  return (
    <>
      <StatusBar
        backgroundColor='transparent'
        translucent={true}
        barStyle='dark-content'
      />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
        <Stack.Screen
          name='barbershops'
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </>
  );
}

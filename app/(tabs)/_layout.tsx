import { Tabs } from 'expo-router';
import React, { useEffect } from 'react';
import * as SplashScreen from 'expo-splash-screen';

// Mantener visible la splash screen hasta que estemos listos
SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  useEffect(() => {
    // Simular carga inicial
    setTimeout(() => {
      SplashScreen.hideAsync();
    }, 2000);
  }, []);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#4A90E2',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
        },
        headerStyle: {
          backgroundColor: '#4A90E2',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'FitTracker - Rutinas',
          tabBarLabel: 'Rutinas',
          tabBarIcon: () => '💪',
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'FitTracker - Ejercicios',
          tabBarLabel: 'Ejercicios',
          tabBarIcon: () => '🏋️',
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'FitTracker - Perfil',
          tabBarLabel: 'Perfil',
          tabBarIcon: () => '👤',
        }}
      />
    </Tabs>
  );
}
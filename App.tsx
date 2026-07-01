import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { HistoryProvider } from './src/context/HistoryContext';
import ScanScreen from './src/screens/ScanScreen';
import GenerateScreen from './src/screens/GenerateScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import { theme } from './src/theme';

const Tab = createBottomTabNavigator();

const TAB_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  Scanner: 'scan-outline',
  Générer: 'qr-code-outline',
  Historique: 'time-outline',
};

export default function App() {
  return (
    <HistoryProvider>
      <StatusBar style="light" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerStyle: { backgroundColor: theme.card },
            headerTintColor: theme.text,
            tabBarStyle: { backgroundColor: theme.card, borderTopColor: theme.border },
            tabBarActiveTintColor: theme.accent,
            tabBarInactiveTintColor: theme.muted,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name={TAB_ICONS[route.name] ?? 'ellipse-outline'} size={size} color={color} />
            ),
          })}
        >
          <Tab.Screen name="Scanner" component={ScanScreen} />
          <Tab.Screen name="Générer" component={GenerateScreen} />
          <Tab.Screen name="Historique" component={HistoryScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </HistoryProvider>
  );
}

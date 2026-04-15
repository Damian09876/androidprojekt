import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { PointsProvider } from './src/context/PointsContext';

// Screens
import SplashScreen from './src/screens/SplashScreen';
import HomeScreen from './src/screens/HomeScreen';
import RewardsScreen from './src/screens/RewardsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import InfoScreen from './src/screens/InfoScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Karta') {
            iconName = focused ? 'card' : 'card-outline';
          } else if (route.name === 'Nagrody') {
            iconName = focused ? 'gift' : 'gift-outline';
          } else if (route.name === 'Ustawienia') {
            iconName = focused ? 'settings' : 'settings-outline';
          } else if (route.name === 'O Autorze') {
            iconName = focused ? 'information-circle' : 'information-circle-outline';
          }
          return <Ionicons name={iconName as any} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6366f1',
        tabBarInactiveTintColor: 'gray',
        headerStyle: {
          backgroundColor: '#ffffff',
        },
        headerTitleStyle: {
          fontWeight: 'bold',
          color: '#1e293b',
        },
      })}
    >
      <Tab.Screen name="Karta" component={HomeScreen} options={{ title: 'Moja Karta' }} />
      <Tab.Screen name="Nagrody" component={RewardsScreen} options={{ title: 'Nagrody' }} />
      <Tab.Screen name="Ustawienia" component={SettingsScreen} options={{ title: 'Ustawienia' }} />
      <Tab.Screen name="O Autorze" component={InfoScreen} options={{ title: 'Informacje' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <PointsProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="MainTabs" component={TabNavigator} />
        </Stack.Navigator>
      </NavigationContainer>
    </PointsProvider>
  );
}

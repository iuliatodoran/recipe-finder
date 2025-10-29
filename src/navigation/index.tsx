import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../screens/Home';
import Favorites from '../screens/Favorites';
import RecipeDetail from '../screens/RecipeDetail';
import Ionicons from '@expo/vector-icons/Ionicons';

export type RootStackParamList = {
  MainTabs: undefined;
  RecipeDetail: { recipe: any };
};

export type TabsParamList = {
  Home: undefined;
  Favorites: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator<TabsParamList>();

function MainTabs() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: { height: 64, borderTopWidth: 0, elevation: 6 },
        tabBarActiveTintColor: '#000',
        tabBarInactiveTintColor: '#9aa0a6',
        tabBarIcon: ({ color, size, focused }) => {
          const s = focused ? size + 2 : size;
          const name = route.name === 'Home' ? 'home' : 'heart';
          return <Ionicons name={name as any} size={s} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="Home" component={Home} />
      <Tabs.Screen name="Favorites" component={Favorites} />
    </Tabs.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen name="RecipeDetail" component={RecipeDetail} options={{ title: 'Recipe' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './src/navigation';
import { FavoritesProvider } from './src/store/favorites';
import { DislikedProvider } from './src/store/disliked';

export default function App() {
  return (
    <FavoritesProvider>
      <DislikedProvider>
        <SafeAreaProvider>
          <RootNavigator />
        </SafeAreaProvider>
      </DislikedProvider>
    </FavoritesProvider>
  );
}

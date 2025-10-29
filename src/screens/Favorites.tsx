import React from 'react';
import { SafeAreaView, View, Text, FlatList } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import RecipeCard from '../components/RecipeCard';
import { useFavorites } from '../store/favorites';

export default function Favorites() {
  const navigation = useNavigation<any>();
  const { items, isFavorite, toggle } = useFavorites();

  const arr = Object.values(items);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 48, gap: 16 }}>
        <Text style={{ fontSize: 32, fontWeight: '800', color: '#000000' }}>Favorites</Text>

        {arr.length === 0 ? (
          <Text style={{ color: '#6b7280', fontSize: 16 }}>No favorites yet.</Text>
        ) : (
          <FlatList
            data={arr}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ gap: 16, paddingBottom: 32 }}
            renderItem={({ item }) => (
              <RecipeCard
                item={item}
                onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
                isFavorite={isFavorite(item.id)}
                onToggleFavorite={() => toggle(item)}
                rightIcon={
                  <Ionicons
                    name={isFavorite(item.id) ? 'heart' : 'heart-outline'}
                    size={20}
                    color={isFavorite(item.id) ? '#65558F' : '#000000'}
                  />
                }
              />
            )}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
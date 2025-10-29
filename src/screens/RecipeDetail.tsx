import React from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, View, Text, Image, Pressable } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useFavorites } from '../store/favorites';

export default function RecipeDetail() {
  const { params } = useRoute<RouteProp<RootStackParamList, 'RecipeDetail'>>();
  const r = params.recipe;

  const { toggle, isFavorite } = useFavorites();
  const fav = isFavorite(r.id);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {r.image ? (
          <Image
            source={{ uri: r.image }}
            style={{
              width: '100%',
              height: 240,
              borderRadius: 16,
              marginBottom: 16,
            }}
          />
        ) : (
          <View
            style={{
              width: '100%',
              height: 240,
              borderRadius: 16,
              backgroundColor: '#e5e7eb',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}
          >
            <Ionicons name="image-outline" size={64} color="#9ca3af" />
          </View>
        )}

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 8,
          }}
        >
          <Text style={{ fontSize: 24, fontWeight: '700', flex: 1 }}>
            {r.title}
          </Text>

          <Pressable onPress={() => toggle(r)}
            style={{
              padding: 8,
              borderRadius: 20,
            }}
          >
            <Ionicons
              name={fav ? 'heart' : 'heart-outline'}
              size={22}
              color={fav ? '#65558F' : '#111827'}
            />
          </Pressable>
        </View>

        <View style={{ flexDirection: 'row', gap: 16, marginBottom: 16 }}>
          {!!r.prepTimeMinutes && (
            <Text style={{ color: '#374151' }}>Prep: {r.prepTimeMinutes}m</Text>
          )}
          {!!r.cookTimeMinutes && (
            <Text style={{ color: '#374151' }}>Cook: {r.cookTimeMinutes}m</Text>
          )}
        </View>

        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 4 }}>
            Ingredients:
          </Text>
          {Array.isArray(r.ingredients) && r.ingredients.length > 0 ? (
            r.ingredients.map((x: string, i: number) => (
              <Text key={i} style={{ color: '#4b5563', marginBottom: 2 }}>
                • {x}
              </Text>
            ))
          ) : (
            <Text style={{ color: '#9ca3af' }}>No ingredients listed.</Text>
          )}
        </View>

        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 4 }}>
            Intructions:
          </Text>
          {Array.isArray(r.steps) && r.steps.length > 0 ? (
            r.steps.map((x: string, i: number) => (
              <Text key={i} style={{ color: '#4b5563', marginBottom: 2 }}>
                {i + 1}. {x}
              </Text>
            ))
          ) : (
            <Text style={{ color: '#9ca3af' }}>No steps provided.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
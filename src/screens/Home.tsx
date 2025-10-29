import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {View, Text, TextInput, FlatList, Pressable, ActivityIndicator} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from '@expo/vector-icons/Ionicons';
import RecipeCard from '../components/RecipeCard';
import { generateRecipes } from "../api/gemini";
import { useFavorites } from '../store/favorites';
import { useDisliked } from '../store/disliked';

export default function Home() {
  const navigation = useNavigation<any>();

  const { isFavorite, toggle } = useFavorites();
  const disliked = useDisliked();
  const {addMany} = useDisliked();

  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchAndFilter = async (query: string) => {
    const newRecipes = await generateRecipes(query);
    const filtered = newRecipes.filter((r: any) => !disliked.has(r.id));
    setData(filtered);
  };

  const onSearch = async () => {
    if (!q.trim()) return;
    setLoading(true);
    setError(null);
    try {
      await fetchAndFilter(q.trim());
    } catch (e) {
      setError('Failed to fetch recipes.');
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
      <View style={{ padding: 16, gap: 16 }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#fff',
            borderRadius: 50,
            paddingHorizontal: 12,
            elevation: 8,
          }}
        >
          <TextInput
            value={q}
            onChangeText={(txt) => {
              setQ(txt);
            }}
            placeholder="What do you feel like eating?"
            style={{ flex: 1, paddingVertical: 12, marginLeft: 8 }}
            returnKeyType="search"
            onSubmitEditing={onSearch}
          />

          <Ionicons name="search" size={20} color="#1E1E1E" />

          {q.length > 0 && (
            <Pressable onPress={() => setQ('')} style={{ padding: 6 }}>
              <Ionicons name="close-circle" size={18} color="#9aa0a6" />
            </Pressable>
          )}
        </View>

        <Text style={{ fontSize: 30, fontWeight: '800' }}>Suggested recipes</Text>

        {loading ? (
          <View style={{ alignItems: 'center', marginTop: 24 }}>
            <ActivityIndicator />
            <Text style={{ color: '#6b7280', marginTop: 8 }}>
              Generating recipes…
            </Text>
          </View>
        ) : error ? (
          <Text style={{ color: 'red' }}>{error}</Text>
        ) : data.length === 0 ? (
          <Text style={{ color: '#6b7280' }}>
            Start by typing a short description above.
          </Text>
        ) : (
          <>
            <FlatList
              contentContainerStyle={{ gap: 12, paddingBottom: 24 }}
              data={data}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <RecipeCard
                  item={item}
                  onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
                  isFavorite={isFavorite(item.id)}
                  onToggleFavorite={() => toggle(item)}
                  rightIcon={undefined}
                />
              )}
            />
           <Pressable
              onPress={() => {
                addMany(data.map((x) => x.id));
                onSearch();
              }}
              style={{
                marginTop: 16,
                backgroundColor: '#65558F',
                borderRadius: 12,
                alignItems: 'center',
                paddingVertical: 14,
                width: 180,
                alignSelf: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontWeight: '700' }}>I don't like these</Text>
            </Pressable>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}
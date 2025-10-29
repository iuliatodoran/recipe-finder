import React from 'react';
import { Pressable, View, Text, Image } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

type Props = {
  item: any;
  onPress?: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  rightIcon?: React.ReactNode;
};

export default function RecipeCard({
  item,
  onPress,
  isFavorite,
  onToggleFavorite,
  rightIcon,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
        padding: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
      }}
    >
      {item.image ? (
        <Image
          source={{ uri: item.image }}
          style={{ width: 56, height: 56, borderRadius: 12, backgroundColor: '#eee' }}
        />
      ) : (
        <View style={{ width: 56, height: 56, borderRadius: 12, backgroundColor: '#eef1f5', alignItems:'center', justifyContent:'center' }}>
          <Ionicons name="image-outline" size={20} color="#9aa0a6" />
        </View>
      )}

      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827' }} numberOfLines={1}>
          {item.title}
        </Text>
        {!!item.cookTimeMinutes && (
          <Text style={{ color: '#6b7280', marginTop: 4 }}>{item.cookTimeMinutes} min.</Text>
        )}
      </View>

      {onToggleFavorite ? (
        <Pressable
          onPress={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          hitSlop={10}
          style={{ padding: 6 }}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={20}
            color={isFavorite ? '#65558F' : '#000000'}
          />
        </Pressable>
      ) : (
        rightIcon ?? <Ionicons name="chevron-forward" size={20} color="#9aa0a6" />
      )}
    </Pressable>
  );
}
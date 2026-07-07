// components/FavoriteButton.tsx

import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useFavorites } from '../context/FavoritesContext';

export default function FavoriteButton({ idMeal, size = 36 }: { idMeal: string; size?: number }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(idMeal);

  return (
    <TouchableOpacity
      style={[styles.heartBtn, { width: size, height: size, borderRadius: size / 2 }]}
      onPress={() => toggleFavorite(idMeal)}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      accessibilityRole="button"
      accessibilityLabel={active ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
      accessibilityState={{ selected: active }}
    >
      <Text style={[styles.heartIcon, { fontSize: size * 0.5 }]}>{active ? '♥' : '♡'}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  heartBtn: {
    borderWidth: 1.5,
    borderColor: '#e63946',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartIcon: {
    color: '#e63946',
  },
});
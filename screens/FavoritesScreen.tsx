// screens/FavoritesScreen.tsx

import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { fetchItalianMeals } from '../services/mealsApi';
import { useFavorites } from '../context/FavoritesContext';
import { MealSummary } from '../types/meal';
import { MealCard } from './MealsListScreen';

export default function FavoritesScreen({ navigation }: any) {
  const { favoriteIds, isLoading: favLoading } = useFavorites();
  const [allMeals, setAllMeals] = useState<MealSummary[]>([]);
  const [loadingMeals, setLoadingMeals] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const meals = await fetchItalianMeals();
        setAllMeals(meals);
      } catch (err) {
        console.error('❌ Errore caricamento piatti per Preferiti:', err);
      } finally {
        setLoadingMeals(false);
      }
    })();
  }, []);

  if (favLoading || loadingMeals) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#e63946" />
      </View>
    );
  }

  const favoriteMeals = allMeals.filter(meal => favoriteIds.includes(meal.idMeal));

  if (favoriteMeals.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>
          Nessun preferito ancora. Tocca ♡ su un piatto dalla lista.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={favoriteMeals}
      keyExtractor={(item) => item.idMeal}
      renderItem={({ item }) => (
        <MealCard
          item={item}
          onPress={() => navigation.navigate('MealDetail', { idMeal: item.idMeal })}
        />
      )}
      contentContainerStyle={{ padding: 12 }}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  emptyText: { fontSize: 16, color: '#555', textAlign: 'center', lineHeight: 22 },
});
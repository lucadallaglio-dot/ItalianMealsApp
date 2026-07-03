// screens/MealsListScreen.tsx

import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, Image,
  ActivityIndicator, TouchableOpacity, StyleSheet
} from 'react-native';
import { fetchItalianMeals } from '../services/mealsApi';
import { MealsListState, MealSummary } from '../types/meal';
import FavoriteButton from '../components/FavoriteButton';

export default function MealsListScreen({ navigation }: any) {

  const [state, setState] = useState<MealsListState>({
    status: 'loading',
    items: [],
    message: '',
  });

  const loadMeals = async () => {
    console.log('🍝 Inizio caricamento piatti...');
    setState({ status: 'loading', items: [], message: '' });
    try {
      const meals = await fetchItalianMeals();
      console.log('✅ Piatti caricati:', meals.length);
      if (meals.length === 0) {
        setState({ status: 'success', items: [], message: 'Nessun piatto italiano disponibile.' });
      } else {
        setState({ status: 'success', items: meals, message: '' });
      }
    } catch (err: any) {
      console.error('❌ Errore:', err);
      setState({ status: 'error', items: [], message: err.message ?? 'Errore sconosciuto' });
    }
  };

  useEffect(() => {
    console.log('📱 MealsListScreen montato');
    loadMeals();
  }, []);

  if (state.status === 'loading') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#e63946" />
        <Text style={styles.loadingText}>Caricamento piatti...</Text>
      </View>
    );
  }

  if (state.status === 'error') {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>⚠️ {state.message}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={loadMeals}>
          <Text style={styles.retryText}>Riprova</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (state.items.length === 0) {
    return (
      <View style={styles.center}>
        <Text>{state.message}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={state.items}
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

export function MealCard({ item, onPress }: { item: MealSummary; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: item.strMealThumb }} style={styles.thumb} />
      <Text style={styles.mealName}>{item.strMeal}</Text>
      <FavoriteButton idMeal={item.idMeal} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  loadingText: { marginTop: 12, color: '#555' },
  errorText: { fontSize: 16, color: '#c00', textAlign: 'center', marginBottom: 16 },
  retryBtn: { backgroundColor: '#e63946', paddingHorizontal: 28, paddingVertical: 12, borderRadius: 8 },
  retryText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  card: { flexDirection: 'row', alignItems: 'center', marginBottom: 12,
          backgroundColor: '#fff', borderRadius: 10, elevation: 2, overflow: 'hidden', paddingRight: 12 },
  thumb: { width: 80, height: 80 },
  mealName: { flex: 1, paddingHorizontal: 12, fontSize: 15, fontWeight: '600' },
});
// screens/MealDetailScreen.tsx

import React, { useEffect, useState } from 'react';
import {
  View, Text, Image, ScrollView,
  ActivityIndicator, TouchableOpacity, StyleSheet
} from 'react-native';
import { fetchMealById } from '../services/mealsApi';
import { MealDetailState } from '../types/meal';
import FavoriteButton from '../components/FavoriteButton';

export default function MealDetailScreen({ route }: any) {
  const { idMeal } = route.params;

  const [state, setState] = useState<MealDetailState>({
    status: 'loading',
    meal: null,
    message: '',
  });

  const loadDetail = async () => {
    setState({ status: 'loading', meal: null, message: '' });
    try {
      const meal = await fetchMealById(idMeal);
      if (!meal) {
        setState({ status: 'error', meal: null, message: 'Piatto non trovato.' });
      } else {
        setState({ status: 'success', meal, message: '' });
      }
    } catch (err: any) {
      setState({ status: 'error', meal: null, message: err.message ?? 'Errore sconosciuto' });
    }
  };

  useEffect(() => {
    loadDetail();
  }, [idMeal]);

  if (state.status === 'loading') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#e63946" />
      </View>
    );
  }

  if (state.status === 'error') {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>⚠️ {state.message}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={loadDetail}>
          <Text style={styles.retryText}>Riprova</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const { meal } = state;
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: meal!.strMealThumb }} style={styles.image} />
      <View style={styles.titleRow}>
        <Text style={styles.title}>{meal!.strMeal}</Text>
        <FavoriteButton idMeal={idMeal} size={40} />
      </View>
      <Text style={styles.sectionTitle}>Ingredienti principali</Text>
      {[meal!.strIngredient1, meal!.strIngredient2, meal!.strIngredient3]
        .filter(Boolean)
        .map((ing, i) => <Text key={i} style={styles.ingredient}>• {ing}</Text>)
      }
      <Text style={styles.sectionTitle}>Istruzioni</Text>
      <Text style={styles.instructions}>{meal!.strInstructions}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  errorText: { fontSize: 16, color: '#c00', textAlign: 'center', marginBottom: 16 },
  retryBtn: { backgroundColor: '#e63946', paddingHorizontal: 28, paddingVertical: 12, borderRadius: 8 },
  retryText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  container: { padding: 16 },
  image: { width: '100%', height: 220, borderRadius: 12, marginBottom: 16 },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: { flex: 1, fontSize: 22, fontWeight: 'bold', paddingRight: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginTop: 16, marginBottom: 6, color: '#e63946' },
  ingredient: { fontSize: 14, marginBottom: 4 },
  instructions: { fontSize: 14, lineHeight: 22, color: '#333' },
});
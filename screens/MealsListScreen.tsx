// screens/MealsListScreen.tsx

import React, { useEffect, useMemo, useState } from 'react';
import {
  View, Text, FlatList, Image, TextInput,
  ActivityIndicator, TouchableOpacity, StyleSheet
} from 'react-native';
import { fetchItalianMeals } from '../services/mealsApi';
import { MealsListState, MealSummary } from '../types/meal';
import FavoriteButton from '../components/FavoriteButton';
import { useTheme } from '../context/ThemeContext';

export default function MealsListScreen({ navigation }: any) {
  const { themeColors } = useTheme();

  const [state, setState] = useState<MealsListState>({
    status: 'loading',
    items: [],
    message: '',
  });
  const [query, setQuery] = useState('');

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

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return state.items;
    return state.items.filter((item: MealSummary) => item.strMeal.toLowerCase().includes(q));
  }, [query, state.items]);

  if (state.status === 'loading') {
    return (
      <View style={[styles.center, { backgroundColor: themeColors.background }]}> 
        <ActivityIndicator size="large" color="#e63946" />
        <Text style={[styles.loadingText, { color: themeColors.text }]}>Caricamento piatti...</Text>
      </View>
    );
  }

  if (state.status === 'error') {
    return (
      <View style={[styles.center, { backgroundColor: themeColors.background }]}> 
        <Text style={styles.errorText} accessibilityRole="alert">⚠️ {state.message}</Text>
        <TouchableOpacity
          style={styles.retryBtn}
          onPress={loadMeals}
          accessibilityRole="button"
          accessibilityLabel="Riprova a caricare i piatti"
        >
          <Text style={styles.retryText}>Riprova</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: themeColors.background }]}> 
      <TextInput
        style={[styles.searchInput, {
          borderColor: themeColors.border,
          backgroundColor: themeColors.card,
          color: themeColors.text,
        }]}
        placeholder="Cerca un piatto..."
        value={query}
        onChangeText={setQuery}
        accessibilityLabel="Campo di ricerca piatti"
        accessibilityHint="Filtra la lista dei piatti per nome"
        returnKeyType="search"
        clearButtonMode="while-editing"
      />

      {state.items.length === 0 ? (
        <View style={styles.center}>
          <Text style={{ color: themeColors.text }}>{state.message}</Text>
        </View>
      ) : filteredItems.length === 0 ? (
        <View style={styles.center}>
          <Text style={[styles.emptyText, { color: themeColors.text }]}>Nessun piatto corrisponde a "{query}".</Text>
        </View>
      ) : (
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.idMeal}
          renderItem={({ item }) => (
            <MealCard
              item={item}
              onPress={() => navigation.navigate('MealDetail', { idMeal: item.idMeal })}
            />
          )}
          contentContainerStyle={{ padding: 12 }}
        />
      )}
    </View>
  );
}

export function MealCard({ item, onPress }: { item: MealSummary; onPress: () => void }) {
  const { themeColors } = useTheme();

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Apri dettaglio di ${item.strMeal}`}
    >
      <Image source={{ uri: item.strMealThumb }} style={styles.thumb} />
      <Text style={[styles.mealName, { color: themeColors.text }]}>{item.strMeal}</Text>
      <FavoriteButton idMeal={item.idMeal} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  loadingText: { marginTop: 12, color: '#555' },
  errorText: { fontSize: 16, color: '#c00', textAlign: 'center', marginBottom: 16 },
  retryBtn: { backgroundColor: '#e63946', paddingHorizontal: 28, paddingVertical: 12, borderRadius: 8 },
  retryText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  searchInput: {
    margin: 12, marginBottom: 0, paddingHorizontal: 14, paddingVertical: 10,
    borderRadius: 10, borderWidth: 1, fontSize: 15,
  },
  emptyText: { fontSize: 15, color: '#555', textAlign: 'center' },
  card: { flexDirection: 'row', alignItems: 'center', marginBottom: 12,
          borderRadius: 10, elevation: 2, overflow: 'hidden', paddingRight: 12, borderWidth: 1 },
  thumb: { width: 80, height: 80 },
  mealName: { flex: 1, paddingHorizontal: 12, fontSize: 15, fontWeight: '600' },
});
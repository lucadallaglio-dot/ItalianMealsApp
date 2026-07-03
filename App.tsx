// App.tsx

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import MealsListScreen from './screens/MealsListScreen';
import MealDetailScreen from './screens/MealDetailScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import { FavoritesProvider } from './context/FavoritesContext';

const Stack = createNativeStackNavigator();

export default function App() {
  console.log('🚀 App L17 renderizzato');
  return (
    <View style={styles.container}>
      <FavoritesProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="MealsList">
            <Stack.Screen
              name="MealsList"
              component={MealsListScreen}
              options={({ navigation }) => ({
                title: '🍝 Piatti Italiani',
                headerRight: () => (
                  <TouchableOpacity onPress={() => navigation.navigate('Favorites')}>
                    <Text style={{ fontSize: 22, color: '#e63946' }}>♥</Text>
                  </TouchableOpacity>
                ),
              })}
            />
            <Stack.Screen
              name="MealDetail"
              component={MealDetailScreen}
              options={{ title: 'Dettaglio Piatto' }}
            />
            <Stack.Screen
              name="Favorites"
              component={FavoritesScreen}
              options={{ title: 'I tuoi preferiti' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </FavoritesProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
});
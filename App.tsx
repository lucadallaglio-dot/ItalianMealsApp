// App.tsx

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import MealsListScreen from './screens/MealsListScreen';
import MealDetailScreen from './screens/MealDetailScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import LoginScreen from './screens/LoginScreen';
import SettingsScreen from './screens/SettingsScreen';
import { FavoritesProvider } from './context/FavoritesContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { linking } from './navigation/linking';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  const { isLoggedIn } = useAuth();
  const { themeColors } = useTheme();

  if (!isLoggedIn) {
    return (
      <NavigationContainer>
        <View style={[styles.container, { backgroundColor: themeColors.background }]}> 
          <LoginScreen />
        </View>
      </NavigationContainer>
    );
  }

  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator initialRouteName="MealsList">
        <Stack.Screen
          name="MealsList"
          component={MealsListScreen}
          options={({ navigation }) => ({
            title: '🍝 Piatti Italiani',
            headerRight: () => (
              <View style={{ flexDirection: 'row', gap: 16 }}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Favorites')}
                  accessibilityRole="button"
                  accessibilityLabel="Vai ai preferiti"
                >
                  <Text style={{ fontSize: 22, color: '#e63946' }}>♥</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Settings')}
                  accessibilityRole="button"
                  accessibilityLabel="Vai alle impostazioni"
                >
                  <Text style={{ fontSize: 20 }}>⚙️</Text>
                </TouchableOpacity>
              </View>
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
          options={({ navigation }) => ({
            title: 'I tuoi preferiti',
            headerRight: () => (
              <TouchableOpacity
                onPress={() => navigation.navigate('MealsList')}
                accessibilityRole="button"
                accessibilityLabel="Torna alla lista completa"
              >
                <Text style={{ fontSize: 16, fontWeight: '600', color: '#e63946' }}>Lista</Text>
              </TouchableOpacity>
            ),
          })}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: 'Impostazioni' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function AppContent() {
  const { themeColors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: themeColors.background }]}> 
      <AuthProvider>
        <FavoritesProvider>
          <AppNavigator />
        </FavoritesProvider>
      </AuthProvider>
    </View>
  );
}

export default function App() {
  console.log('🚀 App renderizzato');
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
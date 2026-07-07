// screens/SettingsScreen.tsx
import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import ProfileHeader from '../components/ProfileHeader';

export default function SettingsScreen() {
  const { logout } = useAuth();
  const { isDarkTheme, toggleTheme, themeColors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: themeColors.background }]}> 
      <ProfileHeader size={64} />

      <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}> 
        <View style={styles.row}> 
          <View style={{ flex: 1 }}>
            <Text style={[styles.title, { color: themeColors.text }]}>Tema scuro</Text>
            <Text style={[styles.subtitle, { color: themeColors.text }]}>Attiva o disattiva il tema scuro</Text>
          </View>
          <TouchableOpacity
            style={[styles.toggleBtn, { backgroundColor: isDarkTheme ? themeColors.button : '#d1d5db' }]}
            onPress={toggleTheme}
            accessibilityRole="button"
            accessibilityLabel={isDarkTheme ? 'Disattiva tema scuro' : 'Attiva tema scuro'}
          >
            <Text style={[styles.toggleText, { color: isDarkTheme ? themeColors.buttonText : '#111827' }]}>
              {isDarkTheme ? 'Disattiva' : 'Attiva'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={logout}
        accessibilityRole="button"
        accessibilityLabel="Esci dall'account"
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  card: {
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: { fontSize: 16, fontWeight: '700' },
  subtitle: { marginTop: 4, fontSize: 13, opacity: 0.8 },
  toggleBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
  },
  toggleText: { fontWeight: '700' },
  logoutBtn: {
    marginTop: 32,
    backgroundColor: '#c00',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
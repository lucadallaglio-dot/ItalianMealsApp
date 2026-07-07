// screens/LoginScreen.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function LoginScreen() {
  const { login } = useAuth();
  const { themeColors } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    const ok = login(email, password);
    setError(ok ? '' : 'Credenziali non valide. Riprova.');
  };

  return (
    <View style={[styles.container, { backgroundColor: themeColors.background }]}> 
      <Text style={[styles.title, { color: themeColors.text }]} accessibilityRole="header">Accedi</Text>

      <TextInput
        style={[styles.input, {
          borderColor: themeColors.border,
          backgroundColor: themeColors.card,
          color: themeColors.text,
        }]}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        accessibilityLabel="Campo email"
      />
      <TextInput
        style={[styles.input, {
          borderColor: themeColors.border,
          backgroundColor: themeColors.card,
          color: themeColors.text,
        }]}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        accessibilityLabel="Campo password"
      />

      {error ? (
        <Text style={styles.errorText} accessibilityRole="alert">⚠️ {error}</Text>
      ) : null}

      <TouchableOpacity
        style={styles.loginBtn}
        onPress={handleLogin}
        accessibilityRole="button"
        accessibilityLabel="Accedi"
      >
        <Text style={styles.loginText}>Accedi</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 24, textAlign: 'center' },
  input: {
    borderWidth: 1, borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 12, marginBottom: 12, fontSize: 15,
  },
  errorText: { color: '#c00', marginBottom: 12, textAlign: 'center' },
  loginBtn: { backgroundColor: '#e63946', paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  loginText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
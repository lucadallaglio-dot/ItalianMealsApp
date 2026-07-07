// components/ProfileHeader.tsx
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function ProfileHeader({ size = 36 }: { size?: number }) {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <View style={styles.row} accessibilityLabel={`Utente loggato: ${user.name}`}>
      <View style={[styles.avatarWrap, { width: size, height: size, borderRadius: size / 2 }]}>
        <Image
          source={{ uri: user.avatarUri }}
          style={{ width: size, height: size }}
          accessibilityLabel="Avatar utente"
        />
      </View>
      <Text style={styles.username}>{user.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  avatarWrap: { overflow: 'hidden', backgroundColor: '#eee' },
  username: { fontSize: 15, fontWeight: '600', marginLeft: 10 },
});
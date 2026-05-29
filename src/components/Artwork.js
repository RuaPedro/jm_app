// Artwork image with a neon gradient placeholder fallback (DRY).
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients, radius } from '../theme';

export default function Artwork({ uri, size = 56, rounded = radius.md, style }) {
  const dims = { width: size, height: size, borderRadius: rounded };
  if (!uri) {
    return (
      <LinearGradient
        colors={gradients.card}
        style={[styles.placeholder, dims, style]}
      >
        <Ionicons name="musical-note" size={size * 0.4} color={colors.neon} />
      </LinearGradient>
    );
  }
  return (
    <View style={[dims, style, { overflow: 'hidden', backgroundColor: colors.surface }]}>
      <Image
        source={{ uri }}
        style={{ width: '100%', height: '100%' }}
        contentFit="cover"
        transition={250}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: { alignItems: 'center', justifyContent: 'center' },
});

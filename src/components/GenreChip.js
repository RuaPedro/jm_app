import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients, glow, radius, spacing, typography } from '../theme';

export default function GenreChip({ label, active, onPress }) {
  if (active) {
    return (
      <TouchableOpacity activeOpacity={0.85} onPress={onPress}>
        <LinearGradient
          colors={gradients.neon}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.chip, glow(colors.neon, 10, 0.6)]}
        >
          <Text style={[styles.text, styles.textActive]}>{label}</Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }
  return (
    <TouchableOpacity style={styles.chip} activeOpacity={0.7} onPress={onPress}>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  text: { ...typography.label, color: colors.textMuted, textTransform: 'capitalize' },
  textActive: { color: colors.black, fontWeight: '800' },
});

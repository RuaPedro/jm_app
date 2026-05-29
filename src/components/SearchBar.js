import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../theme';

export default function SearchBar({
  value,
  onChangeText,
  onSubmit,
  placeholder = 'Songs, artists, vibes…',
  autoFocus = false,
}) {
  return (
    <View style={styles.wrap}>
      <Ionicons name="search" size={20} color={colors.neon} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        placeholder={placeholder}
        placeholderTextColor={colors.textFaint}
        returnKeyType="search"
        autoFocus={autoFocus}
        autoCorrect={false}
        selectionColor={colors.neon}
      />
      {!!value && (
        <TouchableOpacity onPress={() => onChangeText('')} hitSlop={8}>
          <Ionicons name="close-circle" size={20} color={colors.textFaint} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    height: 48,
    marginHorizontal: spacing.lg,
  },
  input: { flex: 1, color: colors.text, ...typography.body, padding: 0 },
});

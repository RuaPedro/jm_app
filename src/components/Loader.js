import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { colors, spacing } from '../theme';

export default function Loader({ style }) {
  return (
    <View style={[styles.wrap, style]}>
      <ActivityIndicator color={colors.neon} size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingVertical: spacing.xxl, alignItems: 'center', justifyContent: 'center' },
});

// Shared screen wrapper: neon-to-black gradient background + safe area.
// Use on every screen so backgrounds stay consistent (DRY).
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme';

export default function ScreenContainer({ children, style, edges = true }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[colors.bgElevated, colors.bg]}
        style={StyleSheet.absoluteFill}
      />
      {/* Top neon glow accent */}
      <LinearGradient
        colors={['rgba(0,229,255,0.12)', 'transparent']}
        style={styles.topGlow}
        pointerEvents="none"
      />
      <View
        style={[
          styles.content,
          edges && { paddingTop: insets.top },
          style,
        ]}
      >
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { flex: 1 },
  topGlow: { position: 'absolute', top: 0, left: 0, right: 0, height: 220 },
});

// App logo. Drops in your image automatically when you add it, otherwise
// renders a neon vector fallback so the layout never breaks.
//
// To use a custom logo: save a PNG at assets/logo.png and uncomment the
// `LOGO_SOURCE` line below (see the README note printed by the assistant).
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients, glow, radius, spacing } from '../theme';

const LOGO_SOURCE = require('../../assets/logo.png');

export default function Logo({ size = 36, showWordmark = true }) {
  return (
    <View style={styles.row}>
      {LOGO_SOURCE ? (
        <Image
          source={LOGO_SOURCE}
          style={{ width: size, height: size, borderRadius: radius.md }}
          resizeMode="contain"
        />
      ) : (
        <LinearGradient
          colors={gradients.neon}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.mark,
            { width: size, height: size, borderRadius: radius.md },
            glow(colors.neon, 14, 0.7),
          ]}
        >
          <Ionicons name="pulse" size={size * 0.6} color={colors.black} />
        </LinearGradient>
      )}
      {showWordmark && (
        <Text style={styles.wordmark}>
          JAM<Text style={styles.wordmarkAccent}>MING</Text>
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  mark: { alignItems: 'center', justifyContent: 'center' },
  wordmark: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1,
  },
  wordmarkAccent: { color: colors.neon },
});

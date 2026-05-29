// Floating mini player shown above the tab bar whenever a track is loaded.
// Tap to open the full Player screen.
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Artwork from './Artwork';
import { usePlayer } from '../player/PlayerContext';
import { artworkOf } from '../utils/format';
import { colors, glow, radius, spacing, typography } from '../theme';

export const MINI_PLAYER_HEIGHT = 60;

export default function MiniPlayer({ bottomOffset = 0 }) {
  const navigation = useNavigation();
  const { current, isPlaying, isBuffering, togglePlay, next, position, duration } =
    usePlayer();

  if (!current) return null;

  const progress = duration ? Math.min(1, position / duration) : 0;

  return (
    <View style={[styles.wrap, { bottom: bottomOffset }]}>
      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.card}
        onPress={() => navigation.navigate('Player')}
      >
        <LinearGradient
          colors={['rgba(0,229,255,0.10)', 'rgba(45,123,255,0.06)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
        <Artwork uri={artworkOf(current)} size={44} rounded={radius.sm} />
        <View style={styles.meta}>
          <Text style={styles.title} numberOfLines={1}>
            {current.name}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {current.artist_name}
          </Text>
        </View>
        <TouchableOpacity onPress={togglePlay} hitSlop={10} style={styles.btn}>
          <Ionicons
            name={isBuffering ? 'sync' : isPlaying ? 'pause' : 'play'}
            size={22}
            color={colors.neon}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={next} hitSlop={10} style={styles.btn}>
          <Ionicons name="play-skip-forward" size={20} color={colors.text} />
        </TouchableOpacity>
      </TouchableOpacity>
      {/* progress line */}
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${progress * 100}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: spacing.sm,
    right: spacing.sm,
  },
  card: {
    height: MINI_PLAYER_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    ...glow(colors.neonBlue, 16, 0.35),
  },
  meta: { flex: 1 },
  title: { ...typography.label, color: colors.text },
  artist: { ...typography.caption, color: colors.textMuted, marginTop: 1 },
  btn: { padding: spacing.xs },
  track: {
    height: 2,
    marginHorizontal: spacing.md,
    backgroundColor: colors.divider,
    borderRadius: 2,
    overflow: 'hidden',
  },
  fill: { height: 2, backgroundColor: colors.neon },
});

// Vertical track card used in horizontal carousels (Spotify-style).
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Artwork from './Artwork';
import { usePlayer } from '../player/PlayerContext';
import { artworkOf } from '../utils/format';
import { colors, glow, radius, spacing, typography } from '../theme';

const SIZE = 150;

export default function TrackCard({ track, list, onPress }) {
  const { current, isPlaying } = usePlayer();
  const isCurrent = current?.id === track.id;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => onPress?.(track, list)}
    >
      <View>
        <Artwork uri={artworkOf(track)} size={SIZE} rounded={radius.md} />
        <View style={[styles.playBadge, isCurrent && glow(colors.neon, 10, 0.8)]}>
          <Ionicons
            name={isCurrent && isPlaying ? 'pause' : 'play'}
            size={18}
            color={colors.black}
          />
        </View>
      </View>
      <Text style={[styles.title, isCurrent && styles.titleActive]} numberOfLines={1}>
        {track.name}
      </Text>
      <Text style={styles.artist} numberOfLines={1}>
        {track.artist_name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { width: SIZE, marginRight: spacing.lg },
  playBadge: {
    position: 'absolute',
    right: spacing.sm,
    bottom: spacing.sm,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.neon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { ...typography.label, color: colors.text, marginTop: spacing.sm },
  titleActive: { color: colors.neon },
  artist: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
});

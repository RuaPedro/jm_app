// Horizontal track row for vertical lists (queue, search results, etc.).
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Artwork from './Artwork';
import { usePlayer } from '../player/PlayerContext';
import { artworkOf, formatDuration } from '../utils/format';
import { colors, radius, spacing, typography } from '../theme';

export default function TrackRow({ track, list, index, onPress }) {
  const { current, isPlaying } = usePlayer();
  const isCurrent = current?.id === track.id;

  return (
    <TouchableOpacity
      style={styles.row}
      activeOpacity={0.7}
      onPress={() => onPress?.(track, list)}
    >
      {typeof index === 'number' && !isCurrent && (
        <Text style={styles.index}>{index + 1}</Text>
      )}
      {isCurrent && (
        <Ionicons
          name={isPlaying ? 'volume-high' : 'pause'}
          size={18}
          color={colors.neon}
          style={styles.indexIcon}
        />
      )}
      <Artwork uri={artworkOf(track)} size={48} rounded={radius.sm} />
      <View style={styles.meta}>
        <Text style={[styles.title, isCurrent && styles.titleActive]} numberOfLines={1}>
          {track.name}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {track.artist_name}
        </Text>
      </View>
      <Text style={styles.duration}>{formatDuration(track.duration)}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  index: { width: 22, textAlign: 'center', ...typography.label, color: colors.textFaint },
  indexIcon: { width: 22, textAlign: 'center' },
  meta: { flex: 1 },
  title: { ...typography.body, color: colors.text },
  titleActive: { color: colors.neon },
  artist: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
  duration: { ...typography.caption, color: colors.textFaint },
});

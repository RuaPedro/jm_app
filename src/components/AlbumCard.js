// Album / playlist card for horizontal carousels.
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import Artwork from './Artwork';
import { artworkOf } from '../utils/format';
import { colors, radius, spacing, typography } from '../theme';

const SIZE = 160;

export default function AlbumCard({ item, subtitle, onPress }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={() => onPress?.(item)}>
      <Artwork uri={artworkOf(item)} size={SIZE} rounded={radius.lg} />
      <Text style={styles.title} numberOfLines={1}>
        {item.name}
      </Text>
      <Text style={styles.subtitle} numberOfLines={1}>
        {subtitle || item.artist_name || `${item.tracks?.length || ''} tracks`}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { width: SIZE, marginRight: spacing.lg },
  title: { ...typography.label, color: colors.text, marginTop: spacing.sm },
  subtitle: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
});

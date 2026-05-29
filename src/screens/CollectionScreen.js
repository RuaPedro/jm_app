// Collection — generic track list for an album, artist, or playlist.
// Reuses one screen for all three by switching the fetcher on `type`.
import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Artwork from '../components/Artwork';
import TrackRow from '../components/TrackRow';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { useJamendo } from '../hooks/useJamendo';
import { usePlayer } from '../player/PlayerContext';
import { getAlbumTracks, getArtistTracks, getPlaylistTracks } from '../api/jamendo';
import { colors, glow, gradients, radius, spacing, typography } from '../theme';
import { MINI_PLAYER_HEIGHT } from '../components/MiniPlayer';

const FETCHERS = {
  album: getAlbumTracks,
  artist: getArtistTracks,
  playlist: getPlaylistTracks,
};

export default function CollectionScreen({ route, navigation }) {
  const { type, id, title, subtitle, image } = route.params;
  const { playTrack, playQueue } = usePlayer();

  const { data, loading, error } = useJamendo(() => FETCHERS[type](id), [type, id]);

  // Album/playlist endpoints nest tracks under the parent; artist returns flat.
  const tracks = (data?.[0]?.tracks || data || []).filter((t) => t.audio);
  const cover = image || tracks[0]?.image || tracks[0]?.album_image;

  return (
    <View style={styles.root}>
      <FlatList
        data={tracks}
        keyExtractor={(t, i) => `${t.id}-${i}`}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: MINI_PLAYER_HEIGHT + spacing.xxxl }}
        renderItem={({ item, index }) => (
          <TrackRow track={item} list={tracks} index={index} onPress={playTrack} />
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <LinearGradient colors={gradients.card} style={StyleSheet.absoluteFill} />
            <TouchableOpacity
              style={styles.back}
              onPress={() => navigation.goBack()}
              hitSlop={10}
            >
              <Ionicons name="chevron-down" size={26} color={colors.text} />
            </TouchableOpacity>
            <Artwork uri={cover} size={170} rounded={radius.lg} style={glow(colors.neon, 24, 0.4)} />
            <Text style={styles.title} numberOfLines={2}>
              {title}
            </Text>
            <Text style={styles.subtitle}>
              {subtitle} · {tracks.length} tracks
            </Text>
            {tracks.length > 0 && (
              <TouchableOpacity
                style={styles.playAll}
                onPress={() => playQueue(tracks, 0)}
                activeOpacity={0.85}
              >
                <LinearGradient
                  colors={gradients.neon}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.playAllInner, glow(colors.neon, 14, 0.6)]}
                >
                  <Ionicons name="play" size={18} color={colors.black} />
                  <Text style={styles.playAllText}>Play all</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>
        }
        ListEmptyComponent={
          loading ? (
            <Loader />
          ) : error ? (
            <EmptyState icon="cloud-offline-outline" title="Couldn’t load" message={error} />
          ) : (
            <EmptyState title="No playable tracks here" />
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    alignItems: 'center',
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  back: { position: 'absolute', top: spacing.md, left: spacing.lg, zIndex: 2 },
  title: { ...typography.title, color: colors.text, marginTop: spacing.lg, textAlign: 'center' },
  subtitle: { ...typography.caption, color: colors.textMuted, marginTop: spacing.xs, textTransform: 'capitalize' },
  playAll: { marginTop: spacing.lg },
  playAllInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
  },
  playAllText: { ...typography.label, color: colors.black, fontWeight: '800' },
});

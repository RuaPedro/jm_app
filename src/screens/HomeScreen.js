// Home — Spotify-style discovery feed built entirely from Jamendo data.
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Logo from '../components/Logo';
import Carousel from '../components/Carousel';
import TrackCard from '../components/TrackCard';
import AlbumCard from '../components/AlbumCard';
import GenreChip from '../components/GenreChip';
import { useJamendo } from '../hooks/useJamendo';
import { usePlayer } from '../player/PlayerContext';
import {
  getTrendingTracks,
  getNewReleases,
  getTracksByTag,
  getAlbums,
  GENRES,
} from '../api/jamendo';
import { colors, spacing, typography } from '../theme';
import { MINI_PLAYER_HEIGHT } from '../components/MiniPlayer';

export default function HomeScreen({ navigation }) {
  const { playTrack } = usePlayer();
  const [genre, setGenre] = useState(GENRES[0]);

  const trending = useJamendo(() => getTrendingTracks({ limit: 15 }), []);
  const fresh = useJamendo(() => getNewReleases({ limit: 15 }), []);
  const albums = useJamendo(() => getAlbums({ limit: 15 }), []);
  const byGenre = useJamendo(() => getTracksByTag(genre, { limit: 15 }), [genre]);

  const onPlay = (track, list) => playTrack(track, list);
  const openAlbum = (album) =>
    navigation.navigate('Collection', {
      type: 'album',
      id: album.id,
      title: album.name,
      subtitle: album.artist_name,
      image: album.image,
    });

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  })();

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: MINI_PLAYER_HEIGHT + spacing.xxxl }}
    >
      <View style={styles.header}>
        <Logo size={40} showWordmark={false} />
        <Text style={styles.greeting}>{greeting}</Text>
      </View>

      <Carousel
        title="Trending now"
        subtitle="Hot this week on Jamendo"
        data={trending.data}
        loading={trending.loading}
        error={trending.error}
        keyExtractor={(t) => t.id}
        renderItem={({ item }) => (
          <TrackCard track={item} list={trending.data} onPress={onPlay} />
        )}
      />

      {/* Genre selector */}
      <View style={styles.genreSection}>
        <Text style={styles.genreTitle}>Browse by genre</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {GENRES.map((g) => (
            <GenreChip key={g} label={g} active={g === genre} onPress={() => setGenre(g)} />
          ))}
        </ScrollView>
      </View>

      <Carousel
        title={`${genre} picks`}
        data={byGenre.data}
        loading={byGenre.loading}
        error={byGenre.error}
        keyExtractor={(t) => t.id}
        renderItem={({ item }) => (
          <TrackCard track={item} list={byGenre.data} onPress={onPlay} />
        )}
      />

      <Carousel
        title="Fresh releases"
        subtitle="Just dropped"
        data={fresh.data}
        loading={fresh.loading}
        error={fresh.error}
        keyExtractor={(t) => t.id}
        renderItem={({ item }) => (
          <TrackCard track={item} list={fresh.data} onPress={onPlay} />
        )}
      />

      <Carousel
        title="Popular albums"
        subtitle="Full records to dive into"
        data={albums.data}
        loading={albums.loading}
        error={albums.error}
        keyExtractor={(a) => a.id}
        renderItem={({ item }) => <AlbumCard item={item} onPress={openAlbum} />}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greeting: { ...typography.caption, color: colors.textMuted },
  genreSection: { marginTop: spacing.xl },
  genreTitle: {
    ...typography.heading,
    color: colors.text,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  chips: { paddingHorizontal: spacing.lg, gap: spacing.sm },
});

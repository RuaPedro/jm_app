// Library — curated Jamendo playlists + featured artists.
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Carousel from '../components/Carousel';
import AlbumCard from '../components/AlbumCard';
import { useJamendo } from '../hooks/useJamendo';
import { getPlaylists, getArtists, getAlbums } from '../api/jamendo';
import { colors, spacing, typography } from '../theme';
import { MINI_PLAYER_HEIGHT } from '../components/MiniPlayer';

export default function LibraryScreen({ navigation }) {
  const playlists = useJamendo(() => getPlaylists({ limit: 15, order: 'popularity_total' }), []);
  const artists = useJamendo(() => getArtists({ limit: 15, order: 'popularity_total', imagesize: 300 }), []);
  const editors = useJamendo(() => getAlbums({ limit: 15, order: 'releasedate_desc' }), []);

  const openPlaylist = (pl) =>
    navigation.navigate('Collection', {
      type: 'playlist',
      id: pl.id,
      title: pl.name,
      subtitle: pl.user_name ? `by ${pl.user_name}` : 'Playlist',
    });

  const openArtist = (artist) =>
    navigation.navigate('Collection', {
      type: 'artist',
      id: artist.id,
      title: artist.name,
      subtitle: 'Artist',
      image: artist.image,
    });

  const openAlbum = (album) =>
    navigation.navigate('Collection', {
      type: 'album',
      id: album.id,
      title: album.name,
      subtitle: album.artist_name,
      image: album.image,
    });

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: MINI_PLAYER_HEIGHT + spacing.xxxl }}
    >
      <View style={styles.header}>
        <Text style={styles.h1}>Your Library</Text>
        <Text style={styles.sub}>Curated from Jamendo’s free catalog</Text>
      </View>

      <Carousel
        title="Featured playlists"
        data={playlists.data}
        loading={playlists.loading}
        error={playlists.error}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => (
          <AlbumCard item={item} subtitle="Playlist" onPress={openPlaylist} />
        )}
      />

      <Carousel
        title="Artists to follow"
        data={artists.data}
        loading={artists.loading}
        error={artists.error}
        keyExtractor={(a) => a.id}
        renderItem={({ item }) => (
          <AlbumCard item={item} subtitle="Artist" onPress={openArtist} />
        )}
      />

      <Carousel
        title="New albums"
        data={editors.data}
        loading={editors.loading}
        error={editors.error}
        keyExtractor={(a) => a.id}
        renderItem={({ item }) => <AlbumCard item={item} onPress={openAlbum} />}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm },
  h1: { ...typography.display, color: colors.text },
  sub: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
});

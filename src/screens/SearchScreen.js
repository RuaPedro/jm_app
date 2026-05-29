// Search — live track search against Jamendo /tracks (namesearch),
// with genre quick-filters when the query is empty.
import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import SearchBar from '../components/SearchBar';
import TrackRow from '../components/TrackRow';
import GenreChip from '../components/GenreChip';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { useJamendo } from '../hooks/useJamendo';
import { usePlayer } from '../player/PlayerContext';
import { searchTracks, getTracksByTag, GENRES } from '../api/jamendo';
import { colors, spacing, typography } from '../theme';
import { MINI_PLAYER_HEIGHT } from '../components/MiniPlayer';

export default function SearchScreen() {
  const { playTrack } = usePlayer();
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const [genre, setGenre] = useState(null);

  // Debounce typing so we don't fire a request on every keystroke.
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), 350);
    return () => clearTimeout(t);
  }, [query]);

  const hasQuery = debounced.length > 0;

  const { data, loading, error } = useJamendo(
    () =>
      hasQuery
        ? searchTracks(debounced, { limit: 40 })
        : genre
        ? getTracksByTag(genre, { limit: 40 })
        : Promise.resolve([]),
    [debounced, genre, hasQuery]
  );

  const results = data || [];
  const heading = useMemo(() => {
    if (hasQuery) return `Results for “${debounced}”`;
    if (genre) return `Top ${genre}`;
    return null;
  }, [hasQuery, debounced, genre]);

  return (
    <View style={styles.root}>
      <Text style={styles.h1}>Search</Text>
      <SearchBar value={query} onChangeText={setQuery} />

      {!hasQuery && (
        <View style={styles.genreWrap}>
          <Text style={styles.label}>Discover a genre</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chips}
          >
            {GENRES.map((g) => (
              <GenreChip
                key={g}
                label={g}
                active={g === genre}
                onPress={() => setGenre(g === genre ? null : g)}
              />
            ))}
          </ScrollView>
        </View>
      )}

      {!!heading && <Text style={styles.heading}>{heading}</Text>}

      {loading && <Loader />}
      {!loading && error && (
        <EmptyState icon="cloud-offline-outline" title="Couldn’t load" message={error} />
      )}
      {!loading && !error && (
        <FlatList
          data={results}
          keyExtractor={(t) => t.id}
          renderItem={({ item, index }) => (
            <TrackRow track={item} list={results} index={index} onPress={playTrack} />
          )}
          contentContainerStyle={{ paddingBottom: MINI_PLAYER_HEIGHT + spacing.xxxl }}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            hasQuery || genre ? (
              <EmptyState
                icon="search-outline"
                title="No tracks found"
                message="Try a different search or genre."
              />
            ) : (
              <EmptyState
                icon="search"
                title="Find your sound"
                message="Search songs and artists, or pick a genre above."
              />
            )
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  h1: { ...typography.display, color: colors.text, paddingHorizontal: spacing.lg, marginBottom: spacing.md, marginTop: spacing.sm },
  genreWrap: { marginTop: spacing.lg },
  label: { ...typography.label, color: colors.textMuted, paddingHorizontal: spacing.lg, marginBottom: spacing.sm },
  chips: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  heading: { ...typography.heading, color: colors.text, paddingHorizontal: spacing.lg, marginTop: spacing.xl, marginBottom: spacing.sm },
});

// Horizontal carousel rail with loading / error / empty handling (DRY).
// Renders any item via the provided `renderItem`.
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import SectionHeader from './SectionHeader';
import Loader from './Loader';
import { colors, spacing, typography } from '../theme';

export default function Carousel({
  title,
  subtitle,
  data,
  loading,
  error,
  renderItem,
  keyExtractor,
}) {
  return (
    <View>
      <SectionHeader title={title} subtitle={subtitle} />
      {loading && <Loader style={styles.loader} />}
      {!loading && error && <Text style={styles.error}>{error}</Text>}
      {!loading && !error && (
        <FlatList
          horizontal
          data={data}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: spacing.lg },
  loader: { height: 150 },
  error: { ...typography.caption, color: colors.neonPink, paddingHorizontal: spacing.lg },
});

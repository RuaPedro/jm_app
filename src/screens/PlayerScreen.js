// Full-screen now-playing view with neon artwork glow, seek bar and controls.
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Artwork from '../components/Artwork';
import EmptyState from '../components/EmptyState';
import { usePlayer } from '../player/PlayerContext';
import { artworkOf, formatDuration } from '../utils/format';
import { colors, glow, gradients, radius, spacing, typography } from '../theme';

export default function PlayerScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const {
    current,
    isPlaying,
    isBuffering,
    position,
    duration,
    togglePlay,
    next,
    prev,
    seekTo,
  } = usePlayer();

  // Local slider value so dragging feels smooth (decoupled from live position).
  const [seeking, setSeeking] = useState(false);
  const [seekValue, setSeekValue] = useState(0);

  useEffect(() => {
    if (!seeking) setSeekValue(position);
  }, [position, seeking]);

  if (!current) {
    return (
      <View style={[styles.root, styles.center]}>
        <EmptyState
          icon="musical-notes-outline"
          title="Nothing playing"
          message="Pick a track to start the vibe."
          actionLabel="Back"
          onAction={() => navigation.goBack()}
        />
      </View>
    );
  }

  const max = duration || current.duration || 1;

  return (
    <View style={styles.root}>
      <LinearGradient colors={gradients.player} style={StyleSheet.absoluteFill} />
      <View style={[styles.content, { paddingTop: insets.top + spacing.sm, paddingBottom: insets.bottom + spacing.xl }]}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
            <Ionicons name="chevron-down" size={28} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.topLabel}>NOW PLAYING</Text>
          <Ionicons name="ellipsis-horizontal" size={24} color={colors.text} />
        </View>

        {/* Artwork */}
        <View style={styles.artWrap}>
          <Artwork
            uri={artworkOf(current)}
            size={300}
            rounded={radius.xl}
            style={glow(colors.neon, 40, 0.5)}
          />
        </View>

        {/* Meta + seek + controls */}
        <View>
          <Text style={styles.title} numberOfLines={1}>
            {current.name}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {current.artist_name}
          </Text>

          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={max}
            value={Math.min(seekValue, max)}
            minimumTrackTintColor={colors.neon}
            maximumTrackTintColor={colors.divider}
            thumbTintColor={colors.neon}
            onSlidingStart={() => setSeeking(true)}
            onValueChange={setSeekValue}
            onSlidingComplete={(v) => {
              seekTo(v);
              setSeeking(false);
            }}
          />
          <View style={styles.times}>
            <Text style={styles.time}>{formatDuration(seekValue)}</Text>
            <Text style={styles.time}>{formatDuration(max)}</Text>
          </View>

          <View style={styles.controls}>
            <TouchableOpacity onPress={prev} hitSlop={10}>
              <Ionicons name="play-skip-back" size={34} color={colors.text} />
            </TouchableOpacity>

            <TouchableOpacity onPress={togglePlay} activeOpacity={0.85}>
              <LinearGradient
                colors={gradients.neon}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.playBtn, glow(colors.neon, 24, 0.7)]}
              >
                <Ionicons
                  name={isBuffering ? 'sync' : isPlaying ? 'pause' : 'play'}
                  size={36}
                  color={colors.black}
                />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={next} hitSlop={10}>
              <Ionicons name="play-skip-forward" size={34} color={colors.text} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  center: { alignItems: 'center', justifyContent: 'center' },
  content: { flex: 1, paddingHorizontal: spacing.xl, justifyContent: 'space-between' },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  topLabel: { ...typography.tiny, color: colors.textMuted, letterSpacing: 2 },
  artWrap: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  title: { ...typography.title, color: colors.text, textAlign: 'center' },
  artist: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginTop: spacing.xs },
  slider: { width: '100%', height: 40, marginTop: spacing.lg },
  times: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -spacing.xs },
  time: { ...typography.caption, color: colors.textFaint },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginTop: spacing.xl,
  },
  playBtn: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

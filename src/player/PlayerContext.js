// Global audio playback powered by expo-audio.
//
// Exposes a single hook `usePlayer()` so any component (mini player, full
// player, track rows) shares one queue + one underlying AudioPlayer.
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  useAudioPlayer,
  useAudioPlayerStatus,
  setAudioModeAsync,
} from 'expo-audio';

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  // One AudioPlayer for the whole app; we swap sources with player.replace().
  const player = useAudioPlayer(undefined, { updateInterval: 500 });
  const status = useAudioPlayerStatus(player);

  const [queue, setQueue] = useState([]);
  const [index, setIndex] = useState(-1);

  const current = index >= 0 ? queue[index] : null;

  // Allow playback in silent mode / keep playing in background where supported.
  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: true }).catch(
      () => {}
    );
  }, []);

  // Load a track into the player whenever the active index changes.
  useEffect(() => {
    if (!current?.audio) return;
    player.replace({ uri: current.audio });
    player.play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.id]);

  const playQueue = useCallback((tracks, startIndex = 0) => {
    const valid = (tracks || []).filter((t) => t && t.audio);
    if (!valid.length) return;
    setQueue(valid);
    setIndex(Math.min(startIndex, valid.length - 1));
  }, []);

  // Play a single track in the context of its list (so next/prev work).
  const playTrack = useCallback(
    (track, list) => {
      const source = list && list.length ? list : [track];
      const valid = source.filter((t) => t && t.audio);
      const startIndex = Math.max(
        0,
        valid.findIndex((t) => t.id === track.id)
      );
      setQueue(valid);
      setIndex(startIndex);
    },
    []
  );

  const togglePlay = useCallback(() => {
    if (!current) return;
    if (status.playing) player.pause();
    else player.play();
  }, [current, status.playing, player]);

  const next = useCallback(() => {
    setIndex((i) => (queue.length ? (i + 1) % queue.length : -1));
  }, [queue.length]);

  const prev = useCallback(() => {
    // Restart current track if we're past 3s, otherwise go to previous.
    if (status.currentTime > 3) {
      player.seekTo(0);
      return;
    }
    setIndex((i) => (queue.length ? (i - 1 + queue.length) % queue.length : -1));
  }, [queue.length, status.currentTime, player]);

  const seekTo = useCallback((seconds) => player.seekTo(seconds), [player]);

  // Auto-advance when a track finishes.
  useEffect(() => {
    if (status.didJustFinish) next();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status.didJustFinish]);

  const value = useMemo(
    () => ({
      current,
      queue,
      index,
      isPlaying: status.playing,
      isBuffering: status.isBuffering || (!!current && !status.isLoaded),
      position: status.currentTime || 0,
      duration: status.duration || current?.duration || 0,
      playQueue,
      playTrack,
      togglePlay,
      next,
      prev,
      seekTo,
    }),
    [
      current,
      queue,
      index,
      status.playing,
      status.isBuffering,
      status.isLoaded,
      status.currentTime,
      status.duration,
      playQueue,
      playTrack,
      togglePlay,
      next,
      prev,
      seekTo,
    ]
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used within a PlayerProvider');
  return ctx;
}

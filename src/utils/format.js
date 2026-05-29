// Small formatting helpers reused across the UI.

// Seconds -> "m:ss".
export function formatDuration(seconds = 0) {
  if (!seconds || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

// Picks the best available artwork from a Jamendo track/album object.
export function artworkOf(item) {
  return item?.image || item?.album_image || item?.artist_image || null;
}

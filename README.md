# 🎧 Jamming — a neon music app powered by the Jamendo API

A Spotify-inspired Expo (React Native) app that streams free, Creative-Commons
music from the [Jamendo API](https://developer.jamendo.com/v3.0). Neon-blue +
black theme, component-driven architecture, global audio player.

## ✨ Features

- **Home** — trending tracks, fresh releases, browse-by-genre, popular albums
- **Search** — live debounced track search + genre quick-filters
- **Library** — featured playlists, artists, and new albums
- **Collection** — album / artist / playlist track lists with "Play all"
- **Player** — full-screen now-playing with seek bar + a floating mini player
- Global audio playback via `expo-audio` (background + silent-mode capable)

## 🔑 Setup — get a free Jamendo Client ID (required)

The app talks to Jamendo read endpoints, which need a `client_id` (no user
login / OAuth needed for fetching music). Jamendo's old public *test* id is now
suspended, so grab your own — it's free and takes ~2 minutes:

1. Sign up at <https://devportal.jamendo.com>
2. Create an application and copy its **Client ID**
3. `cp .env.example .env` and paste the id into `EXPO_PUBLIC_JAMENDO_CLIENT_ID`

(Or edit the fallback in [src/api/config.js](src/api/config.js).)

## 🚀 Run

```bash
npm install
npx expo start        # then press i / a, or scan the QR with Expo Go
```

## 🗂 Architecture

```
src/
  api/         Jamendo client (config.js, jamendo.js) — one request() + helpers
  theme/       DRY design tokens: colors, spacing, typography, glow()
  hooks/       useJamendo() generic fetch hook (loading/error/refetch)
  player/      PlayerContext — one global expo-audio player + queue
  components/  Reusable UI: Artwork, TrackCard, TrackRow, MiniPlayer, Carousel…
  screens/     Home, Search, Library, Collection, Player
  navigation/  RootNavigator (bottom tabs + modal player + collection stack)
  utils/       formatting helpers
```

### DRY styling
All colors, spacing, radii, typography and the neon `glow()` shadow live in
`src/theme`. Components import tokens instead of hard-coding values, so
re-skinning the app is a one-file change (`src/theme/colors.js`).

## 🖼 App logo & icons — what to provide

Drop these PNGs into `assets/` (replace the placeholders):

| File | Size | Purpose |
|------|------|---------|
| `icon.png` | **1024×1024** | App store / launcher icon (no transparency, square) |
| `adaptive-icon.png` | **1024×1024** | Android adaptive icon foreground (keep art in centered ~66% safe zone, transparent bg) |
| `splash-icon.png` | **~1284×2778** or a centered logo on transparent | Splash screen image |
| `favicon.png` | **48×48** | Web tab icon |
| `logo.png` | **512×512** (transparent PNG) | In-app header logo |

To use an in-app logo, save `assets/logo.png` then uncomment the `LOGO_SOURCE`
line in [src/components/Logo.js](src/components/Logo.js). Until then a neon
vector wordmark ("JAMMING") is shown automatically.

Recommended: transparent-background PNGs, neon-blue (#00E5FF) artwork on a dark
canvas to match the theme. SVG works too if you add `react-native-svg`.

# 🎧 Jamming — app de música neón con la API de Jamendo

App estilo Spotify hecha con Expo (React Native) que reproduce música libre
(Creative Commons) desde la [API de Jamendo](https://developer.jamendo.com/v3.0).
Tema neón azul + negro, arquitectura por componentes y reproductor de audio global.

## ✨ Funciones

- **Inicio** — canciones en tendencia, novedades, explorar por género y álbumes populares
- **Buscar** — búsqueda de canciones en vivo (con _debounce_) + filtros rápidos por género
- **Biblioteca** — playlists destacadas, artistas y álbumes nuevos
- **Colección** — listas de canciones por álbum / artista / playlist con "Reproducir todo"
- **Reproductor** — pantalla completa de "reproduciendo ahora" con barra de progreso + mini reproductor flotante
- Reproducción de audio global con `expo-audio` (funciona en segundo plano y en modo silencio)

## 🔑 Configuración — Client ID de Jamendo (requerido)

La app usa los endpoints de lectura de Jamendo, que solo necesitan un `client_id`
(no hace falta login ni OAuth para obtener música). **Ya viene configurado un
Client ID** en el proyecto, así que funciona de inmediato.

Si quieres usar el tuyo (es gratis y toma ~2 minutos):

1. Regístrate en <https://devportal.jamendo.com>
2. Crea una aplicación y copia su **Client ID**
3. `cp .env.example .env` y pega el id en `EXPO_PUBLIC_JAMENDO_CLIENT_ID`

(O edita el valor por defecto en [src/api/config.js](src/api/config.js).)

> ℹ️ El `client_id` queda incluido en el bundle de la app (es normal en una API
> de solo lectura). Puedes regenerarlo desde el panel de Jamendo cuando quieras.

## 🚀 Ejecutar

```bash
npm install
npx expo start        # luego presiona i / a, o escanea el QR con Expo Go
```

## 🗂 Arquitectura

```
src/
  api/         Cliente de Jamendo (config.js, jamendo.js) — un request() + helpers
  theme/       Tokens de diseño DRY: colores, espaciado, tipografía, glow()
  hooks/       useJamendo() hook genérico de fetch (carga/error/refetch)
  player/      PlayerContext — un reproductor expo-audio global + cola
  components/  UI reutilizable: Artwork, TrackCard, TrackRow, MiniPlayer, Carousel…
  screens/     Inicio, Buscar, Biblioteca, Colección, Reproductor
  navigation/  RootNavigator (tabs inferiores + reproductor modal + stack de colección)
  utils/       funciones de formato
```

### Estilos DRY
Todos los colores, espaciados, radios, tipografía y la sombra neón `glow()` viven
en `src/theme`. Los componentes importan estos tokens en lugar de escribir valores
fijos, así que cambiar el aspecto de la app es modificar un solo archivo
(`src/theme/colors.js`).

## 🖼 Logo e íconos

El logo ya está integrado. La imagen maestra es `assets/image.png` (1024×1024,
con transparencia), y a partir de ella se generaron todos los tamaños:

| Archivo | Tamaño | Dónde se usa |
|---------|--------|--------------|
| `logo.png` | 1024×1024 | Logo en el encabezado (pantalla de Inicio) |
| `icon.png` | 1024×1024 | Ícono de la app / launcher |
| `adaptive-icon.png` | 1024×1024 | Ícono adaptativo de Android |
| `splash-icon.png` | 1284×1284 | Pantalla de carga (splash) |
| `favicon.png` | 48×48 | Ícono de la pestaña en web |

El logo del encabezado se activa con la línea `LOGO_SOURCE` en
[src/components/Logo.js](src/components/Logo.js). Para reemplazar el logo, sustituye
`assets/image.png` y vuelve a generar los tamaños (o reemplaza cada archivo a mano).

Recomendado: PNG con fondo transparente, arte en azul neón (#00E5FF) sobre un lienzo
oscuro para mantener el tema. También puedes usar SVG si agregas `react-native-svg`.

// Jamendo API client — one thin generic `request()` that every endpoint
// helper reuses (DRY). All helpers return the `results` array (or object).
import { BASE_URL, CLIENT_ID, DEFAULTS } from './config';

// Maps a JS params object to a query string, dropping undefined/null values.
function toQuery(params) {
  const search = new URLSearchParams();
  search.set('client_id', CLIENT_ID);
  search.set('format', DEFAULTS.format);
  Object.entries(params || {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    search.set(key, Array.isArray(value) ? value.join(' ') : String(value));
  });
  return search.toString();
}

// Generic request. Validates the Jamendo `headers` envelope and surfaces
// readable errors based on the documented response codes.
export async function request(path, params = {}) {
  const url = `${BASE_URL}/${path}?${toQuery(params)}`;
  let res;
  try {
    res = await fetch(url);
  } catch (e) {
    throw new Error('Network error — check your connection.');
  }
  if (!res.ok) throw new Error(`Request failed (HTTP ${res.status}).`);

  const json = await res.json();
  const headers = json.headers || {};
  if (headers.status === 'failed') {
    throw new Error(
      headers.error_message || `Jamendo error code ${headers.code}.`
    );
  }
  return json.results;
}

/* ------------------------------------------------------------------ */
/* Endpoint helpers                                                    */
/* ------------------------------------------------------------------ */

const withMedia = (params) => ({
  imagesize: DEFAULTS.imagesize,
  audioformat: DEFAULTS.audioformat,
  ...params,
});

// Tracks ----------------------------------------------------------------
export const getTracks = (params = {}) =>
  request('tracks', withMedia({ limit: 20, ...params }));

export const getTrendingTracks = (params = {}) =>
  getTracks({ order: 'popularity_week', limit: 20, ...params });

export const getNewReleases = (params = {}) =>
  getTracks({ order: 'releasedate_desc', limit: 20, ...params });

export const getTracksByTag = (tag, params = {}) =>
  getTracks({ fuzzytags: tag, order: 'popularity_month', limit: 20, ...params });

export const searchTracks = (query, params = {}) =>
  getTracks({ namesearch: query, order: 'popularity_total', limit: 30, ...params });

export const getTrackById = (id, params = {}) =>
  getTracks({ id, limit: 1, ...params });

export const getSimilarTracks = (id, params = {}) =>
  request('tracks/similar', withMedia({ id, limit: 20, ...params }));

// Albums ----------------------------------------------------------------
export const getAlbums = (params = {}) =>
  request('albums', withMedia({ order: 'popularity_week', limit: 20, ...params }));

export const getAlbumTracks = (id, params = {}) =>
  request('albums/tracks', withMedia({ id, ...params }));

// Artists ---------------------------------------------------------------
export const getArtists = (params = {}) =>
  request('artists', { limit: 20, ...params });

export const getArtistTracks = (id, params = {}) =>
  request('artists/tracks', withMedia({ id, limit: 30, ...params }));

// Playlists -------------------------------------------------------------
export const getPlaylists = (params = {}) =>
  request('playlists', { limit: 20, ...params });

export const getPlaylistTracks = (id, params = {}) =>
  request('playlists/tracks', withMedia({ id, ...params }));

// Autocomplete (search suggestions) ------------------------------------
export const autocomplete = (prefix, params = {}) =>
  request('autocomplete', { prefix, limit: 8, matchcount: 1, ...params });

// Curated genre tags used across the UI.
export const GENRES = [
  'electronic',
  'rock',
  'pop',
  'hiphop',
  'jazz',
  'lounge',
  'ambient',
  'classical',
  'metal',
  'chillout',
  'house',
  'indie',
];

// Jamendo API configuration.
//
// Every Jamendo read call only needs the `client_id` GET param — no OAuth /
// login required (see https://developer.jamendo.com/v3.0/authentication).
//
// `709fa152` is Jamendo's public TEST client_id for the read API. It works out
// of the box. For production, register a free app at
// https://devportal.jamendo.com and replace the value below (or set
// EXPO_PUBLIC_JAMENDO_CLIENT_ID in a .env file).

export const CLIENT_ID =
  process.env.EXPO_PUBLIC_JAMENDO_CLIENT_ID || 'b7a0ce43';

export const BASE_URL = 'https://api.jamendo.com/v3.0';

// Defaults applied to every request.
export const DEFAULTS = {
  format: 'json',
  imagesize: 400, // valid sizes: 25..600
  audioformat: 'mp32', // mp31 | mp32 | ogg | flac
};

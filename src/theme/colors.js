// Neon color palette — neon blue + black dominant.
// Single source of truth for every color in the app (DRY).

export const colors = {
  // Backgrounds (black-dominant)
  bg: '#05060A',
  bgElevated: '#0B0E15',
  surface: '#11151F',
  surfaceAlt: '#161B27',
  surfaceHover: '#1C2230',

  // Neon accents (blue-dominant)
  neon: '#00E5FF', // primary neon blue / cyan
  neonBlue: '#2D7BFF', // electric blue
  neonDeep: '#0A84FF',
  neonPurple: '#7C3AED',
  neonPink: '#FF2D9B',
  neonGreen: '#00FFA3',

  // Text
  text: '#F5F8FF',
  textMuted: '#8A93A6',
  textFaint: '#5A6275',

  // Lines / borders
  border: 'rgba(0, 229, 255, 0.14)',
  borderStrong: 'rgba(0, 229, 255, 0.35)',
  divider: 'rgba(255, 255, 255, 0.06)',

  // Utility
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(0, 0, 0, 0.55)',
  transparent: 'transparent',
};

// Reusable gradient stops.
export const gradients = {
  screen: ['#05060A', '#070B16', '#05060A'],
  neon: ['#00E5FF', '#2D7BFF'],
  neonPurple: ['#2D7BFF', '#7C3AED'],
  card: ['rgba(0,229,255,0.18)', 'rgba(124,58,237,0.10)'],
  player: ['#0A1430', '#05060A'],
  fade: ['transparent', '#05060A'],
};

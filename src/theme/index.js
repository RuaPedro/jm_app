// Central theme export + shared style helpers (DRY).
import { colors, gradients } from './colors';
import { spacing, radius } from './spacing';
import { typography } from './typography';

// Neon glow shadow factory — reuse everywhere instead of redefining shadows.
export const glow = (color = colors.neon, radiusValue = 16, opacity = 0.6) => ({
  shadowColor: color,
  shadowOffset: { width: 0, height: 0 },
  shadowOpacity: opacity,
  shadowRadius: radiusValue,
  elevation: 8,
});

export const theme = {
  colors,
  gradients,
  spacing,
  radius,
  typography,
  glow,
};

// React Navigation theme so navigator backgrounds match our dark neon look.
export const navTheme = {
  dark: true,
  colors: {
    primary: colors.neon,
    background: colors.bg,
    card: colors.bg,
    text: colors.text,
    border: colors.transparent,
    notification: colors.neonPink,
  },
  // RN Navigation v7 expects a fonts map.
  fonts: {
    regular: { fontFamily: 'System', fontWeight: '400' },
    medium: { fontFamily: 'System', fontWeight: '500' },
    bold: { fontFamily: 'System', fontWeight: '700' },
    heavy: { fontFamily: 'System', fontWeight: '800' },
  },
};

export { colors, gradients, spacing, radius, typography };
export default theme;

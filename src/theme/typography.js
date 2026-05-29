// Typography scale (DRY). System font keeps the bundle lean; swap `family`
// here later if you add a custom font via expo-font.

export const typography = {
  family: undefined, // system default
  display: { fontSize: 30, fontWeight: '800', letterSpacing: 0.2 },
  title: { fontSize: 22, fontWeight: '800', letterSpacing: 0.2 },
  heading: { fontSize: 18, fontWeight: '700' },
  body: { fontSize: 15, fontWeight: '500' },
  label: { fontSize: 13, fontWeight: '600' },
  caption: { fontSize: 12, fontWeight: '500' },
  tiny: { fontSize: 10, fontWeight: '600', letterSpacing: 0.5 },
};

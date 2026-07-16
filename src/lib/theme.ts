export type ColorScheme = 'light' | 'dark';

/**
 * Cores da marca, extraídas do logo (W em fita com gradiente azul → turquesa
 * que termina num pin de localização).
 */
export const brand = {
  blue: '#35AFC4',
  teal: '#46C6B3',
} as const;

/** Gradiente da marca por esquema — usado em botões, badges e no logo. */
export const brandGradient: Record<ColorScheme, [string, string]> = {
  light: ['#35B3CF', '#48C8B3'],
  dark: ['#59C5DC', '#5BD6C1'],
};

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  onPrimary: string;
  primarySoft: string;
  danger: string;
  warning: string;
  success: string;
  overlay: string;
  star: string;
}

export const palettes: Record<ColorScheme, ThemeColors> = {
  light: {
    background: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceAlt: '#F4F6F5',
    text: '#171717',
    textMuted: '#666A6D',
    border: '#E7E9E8',
    primary: '#2FAFC0',
    onPrimary: '#FFFFFF',
    primarySoft: '#DDF5F1',
    danger: '#D92D20',
    warning: '#B54708',
    success: '#16856F',
    overlay: 'rgba(5, 8, 10, 0.58)',
    star: '#EAAA08',
  },
  dark: {
    background: '#0B1218',
    surface: '#121C26',
    surfaceAlt: '#1A2632',
    text: '#F0F4F8',
    textMuted: '#93A4B5',
    border: '#233241',
    primary: '#5AA7EA',
    onPrimary: '#06121F',
    primarySoft: '#16293D',
    danger: '#F97066',
    warning: '#F7B27A',
    success: '#47CD89',
    overlay: 'rgba(0, 0, 0, 0.6)',
    star: '#FAC515',
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 17,
  xl: 20,
  full: 999,
} as const;

export const typography = {
  title: { fontSize: 30, fontWeight: '800' as const, lineHeight: 32 },
  heading: { fontSize: 21, fontWeight: '800' as const, lineHeight: 26 },
  subheading: { fontSize: 16, fontWeight: '700' as const, lineHeight: 21 },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 21 },
  caption: { fontSize: 12.5, fontWeight: '400' as const, lineHeight: 17 },
  label: { fontSize: 13, fontWeight: '700' as const, lineHeight: 18 },
} as const;

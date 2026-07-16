export type ColorScheme = 'light' | 'dark';

/**
 * Cores da marca, extraídas do logo (W em fita com gradiente azul → turquesa
 * que termina num pin de localização).
 */
export const brand = {
  blue: '#4A90D9',
  teal: '#46C4B2',
} as const;

/** Gradiente da marca por esquema — usado em botões, badges e no logo. */
export const brandGradient: Record<ColorScheme, [string, string]> = {
  light: ['#58A9EE', '#5AD7C5'],
  dark: ['#5AA7EA', '#4FD4C0'],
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
    background: '#F7FAFC',
    surface: '#FFFFFF',
    surfaceAlt: '#EDF3F8',
    text: '#0F1B26',
    textMuted: '#5B6B7A',
    border: '#E2EAF1',
    primary: '#2A72B5',
    onPrimary: '#071820',
    primarySoft: '#DCEBF8',
    danger: '#D92D20',
    warning: '#B54708',
    success: '#067647',
    overlay: 'rgba(10, 18, 26, 0.45)',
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
  lg: 16,
  xl: 24,
  full: 999,
} as const;

export const typography = {
  title: { fontSize: 28, fontWeight: '700' as const, lineHeight: 34 },
  heading: { fontSize: 20, fontWeight: '700' as const, lineHeight: 26 },
  subheading: { fontSize: 16, fontWeight: '600' as const, lineHeight: 22 },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 21 },
  caption: { fontSize: 12.5, fontWeight: '400' as const, lineHeight: 17 },
  label: { fontSize: 13, fontWeight: '600' as const, lineHeight: 18 },
} as const;

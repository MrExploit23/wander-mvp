import { useColorScheme } from 'react-native';

import { usePreferences } from '../stores/preferences';
import { brandGradient, palettes, type ColorScheme, type ThemeColors } from './theme';

export function useTheme(): {
  colors: ThemeColors;
  scheme: ColorScheme;
  /** gradiente da marca (azul → turquesa do logo) para o esquema ativo */
  gradient: [string, string];
} {
  const system = useColorScheme();
  const mode = usePreferences((s) => s.themeMode);
  const scheme: ColorScheme = mode === 'system' ? (system === 'dark' ? 'dark' : 'light') : mode;
  return { colors: palettes[scheme], scheme, gradient: brandGradient[scheme] };
}

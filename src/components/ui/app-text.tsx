import { Text, type TextProps } from 'react-native';

import { typography } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';

type Variant = keyof typeof typography;
type Tone = 'default' | 'muted' | 'primary' | 'onPrimary' | 'danger';

interface AppTextProps extends TextProps {
  variant?: Variant;
  tone?: Tone;
}

export function AppText({ variant = 'body', tone = 'default', style, ...rest }: AppTextProps) {
  const { colors } = useTheme();
  const color =
    tone === 'muted' ? colors.textMuted
    : tone === 'primary' ? colors.primary
    : tone === 'onPrimary' ? colors.onPrimary
    : tone === 'danger' ? colors.danger
    : colors.text;
  return <Text style={[typography[variant], { color }, style]} {...rest} />;
}

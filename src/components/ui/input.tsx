import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { radius, spacing, typography } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';

import { AppText } from './app-text';

interface InputProps extends TextInputProps {
  label?: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

export function Input({ label, icon, style, ...rest }: InputProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      {label ? <AppText variant="label">{label}</AppText> : null}
      <View style={[styles.inputShell, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {icon ? <Ionicons name={icon} size={19} color={colors.primary} /> : null}
        <TextInput
          placeholderTextColor={colors.textMuted}
          accessibilityLabel={label}
          style={[styles.input, typography.body, { color: colors.text }, style]}
          {...rest}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 6 },
  inputShell: {
    minHeight: 48,
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  input: { flex: 1, minHeight: 48 },
});

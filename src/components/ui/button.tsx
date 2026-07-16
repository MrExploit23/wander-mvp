import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { radius, spacing, typography } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';

import { AppText } from './app-text';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Button({ label, onPress, variant = 'primary', icon, disabled, style }: ButtonProps) {
  const { colors, gradient, scheme } = useTheme();

  const textColor =
    variant === 'primary' || variant === 'danger' ? colors.onPrimary
    : variant === 'secondary' ? colors.primary
    : colors.text;

  const content = (
    <View style={styles.content}>
      {icon ? <Ionicons name={icon} size={18} color={textColor} /> : null}
      <AppText style={[typography.label, { color: textColor, fontSize: 15 }]}>{label}</AppText>
    </View>
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [{ opacity: pressed || disabled ? 0.7 : 1 }, style]}>
      {variant === 'primary' ? (
        // gradiente da marca (logo): azul → turquesa
        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.base,
            {
              boxShadow:
                scheme === 'dark'
                  ? '0 8px 24px rgba(79,212,192,0.16)'
                  : '0 8px 24px rgba(42,114,181,0.18)',
            },
          ]}>
          {content}
        </LinearGradient>
      ) : (
        <View
          style={[
            styles.base,
            variant === 'secondary' && { backgroundColor: colors.primarySoft },
            variant === 'danger' && { backgroundColor: colors.danger },
            variant === 'outline' && { borderWidth: 1, borderColor: colors.border },
          ]}>
          {content}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 50,
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
});

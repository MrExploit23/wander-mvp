import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, BrandLogo, Button, TravelImage } from '@/components/ui';
import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import { usePreferences } from '@/stores/preferences';

export default function Welcome() {
  const { colors } = useTheme();
  const router = useRouter();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const setSignedIn = usePreferences((s) => s.setSignedIn);

  const quickSignIn = () => {
    setSignedIn(true);
    router.replace('/(tabs)/home');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TravelImage
        uri="https://picsum.photos/seed/wander-hero/900/1200"
        alt={t('auth.tagline')}
        palette={2}
        style={styles.hero}>
        <LinearGradient
          colors={['rgba(5,16,25,0.02)', 'rgba(5,16,25,0.64)']}
          start={{ x: 0.5, y: 0.2 }}
          end={{ x: 0.5, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.heroBadge}>
          <AppText variant="label" style={styles.heroBadgeText}>
            {t('auth.heroBadge')}
          </AppText>
        </View>
      </TravelImage>
      <View
        style={[
          styles.sheet,
          { backgroundColor: colors.background, paddingBottom: insets.bottom + spacing.xl },
        ]}>
        <View style={styles.brandRow}>
          <BrandLogo size={48} />
          <AppText variant="title" style={styles.brand}>
            Wander
          </AppText>
        </View>
        <AppText variant="title" style={styles.tagline}>
          {t('auth.tagline')}
        </AppText>
        <AppText tone="muted" style={styles.subtitle}>
          {t('auth.subtitle')}
        </AppText>

        <View style={styles.buttons}>
          <Button label={t('auth.signUp')} onPress={() => router.push('/(auth)/sign-up')} />
          <Button label={t('auth.signIn')} variant="secondary" onPress={() => router.push('/(auth)/sign-in')} />
          <View style={styles.socialRow}>
            <Button
              label="Google"
              variant="outline"
              style={styles.socialButton}
              onPress={quickSignIn}
            />
            <Button
              label="Apple"
              variant="outline"
              style={styles.socialButton}
              onPress={quickSignIn}
            />
          </View>
        </View>
        <AppText variant="caption" tone="muted" style={styles.terms}>
          {t('auth.terms')}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: { width: '100%', flex: 0.9, borderRadius: 0 },
  heroBadge: {
    position: 'absolute',
    left: spacing.xl,
    bottom: spacing.xxl,
    borderRadius: radius.full,
    backgroundColor: 'rgba(4,16,24,0.70)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  heroBadgeText: { color: '#FFFFFF' },
  sheet: {
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderCurve: 'continuous',
    marginTop: -radius.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    gap: spacing.sm,
    flex: 1.1,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  brand: { fontSize: 32 },
  tagline: { marginTop: spacing.xs, fontSize: 30, lineHeight: 35 },
  subtitle: { marginBottom: spacing.md },
  buttons: { gap: spacing.md },
  socialRow: { flexDirection: 'row', gap: spacing.md },
  socialButton: { flex: 1 },
  terms: { textAlign: 'center', marginTop: spacing.md },
});

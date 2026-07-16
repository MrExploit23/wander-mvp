import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, Button, Input, Screen } from '@/components/ui';
import { spacing } from '@/lib/theme';
import { usePreferences } from '@/stores/preferences';

export default function SignUp() {
  const router = useRouter();
  const { t } = useTranslation();
  const setSignedIn = usePreferences((s) => s.setSignedIn);

  const submit = () => {
    setSignedIn(true);
    router.replace('/(tabs)/home');
  };

  return (
    <Screen title={t('auth.signUp')} showBack>
      <View style={styles.form}>
        <Input label={t('auth.email')} placeholder="tu@exemplo.pt" keyboardType="email-address" autoCapitalize="none" />
        <Input label={t('auth.password')} placeholder="••••••••" secureTextEntry />
        <Input label={t('auth.confirmPassword')} placeholder="••••••••" secureTextEntry />
        <Button label={t('auth.signUp')} onPress={submit} style={styles.submit} />
        <AppText variant="caption" tone="muted" style={styles.terms}>
          {t('auth.terms')}
        </AppText>
        <View style={styles.footerRow}>
          <AppText tone="muted">{t('auth.hasAccount')}</AppText>
          <Pressable accessibilityRole="button" onPress={() => router.replace('/(auth)/sign-in')} hitSlop={8}>
            <AppText variant="label" tone="primary">
              {t('auth.signIn')}
            </AppText>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.lg, marginTop: spacing.md },
  submit: { marginTop: spacing.sm },
  terms: { textAlign: 'center' },
  footerRow: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
});

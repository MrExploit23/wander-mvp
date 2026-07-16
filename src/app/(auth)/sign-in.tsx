import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, Button, Input, Screen } from '@/components/ui';
import { spacing } from '@/lib/theme';
import { usePreferences } from '@/stores/preferences';

export default function SignIn() {
  const router = useRouter();
  const { t } = useTranslation();
  const setSignedIn = usePreferences((s) => s.setSignedIn);

  const submit = () => {
    setSignedIn(true);
    router.replace('/(tabs)/home');
  };

  return (
    <Screen title={t('auth.signIn')} showBack>
      <View style={styles.form}>
        <Input label={t('auth.email')} placeholder="tu@exemplo.pt" keyboardType="email-address" autoCapitalize="none" />
        <Input label={t('auth.password')} placeholder="••••••••" secureTextEntry />
        <Pressable accessibilityRole="button" onPress={() => router.push('/(auth)/forgot-password')} hitSlop={8}>
          <AppText variant="label" tone="primary">
            {t('auth.forgotPassword')}
          </AppText>
        </Pressable>
        <Button label={t('auth.signIn')} onPress={submit} style={styles.submit} />
        <View style={styles.footerRow}>
          <AppText tone="muted">{t('auth.noAccount')}</AppText>
          <Pressable accessibilityRole="button" onPress={() => router.replace('/(auth)/sign-up')} hitSlop={8}>
            <AppText variant="label" tone="primary">
              {t('auth.signUp')}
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
  footerRow: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: spacing.md },
});

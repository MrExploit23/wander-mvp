import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppText, Button, Input, Screen } from '@/components/ui';
import { spacing } from '@/lib/theme';

export default function ForgotPassword() {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);

  return (
    <Screen title={t('auth.resetTitle')} showBack>
      <View style={styles.form}>
        <AppText tone="muted">{t('auth.resetSubtitle')}</AppText>
        <Input label={t('auth.email')} placeholder="tu@exemplo.pt" keyboardType="email-address" autoCapitalize="none" />
        <Button label={t('auth.resetSend')} onPress={() => setSent(true)} />
        {sent && (
          <AppText tone="primary" style={styles.sent}>
            ✓ {t('auth.resetSent')}
          </AppText>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.lg, marginTop: spacing.md },
  sent: { textAlign: 'center' },
});

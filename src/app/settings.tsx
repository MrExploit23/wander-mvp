import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppText, Chip, ListItem, Screen } from '@/components/ui';
import i18n from '@/lib/i18n';
import { spacing } from '@/lib/theme';
import { usePreferences, type Language, type ThemeMode } from '@/stores/preferences';

export default function Settings() {
  const router = useRouter();
  const { t } = useTranslation();
  const { themeMode, setThemeMode, language, setLanguage, setSignedIn } = usePreferences();

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
  };

  const signOut = () => {
    setSignedIn(false);
    router.dismissAll();
    router.replace('/(auth)/welcome');
  };

  const themeOptions: { value: ThemeMode; label: string }[] = [
    { value: 'system', label: t('settings.themeSystem') },
    { value: 'light', label: t('settings.themeLight') },
    { value: 'dark', label: t('settings.themeDark') },
  ];

  return (
    <Screen title={t('settings.title')} showBack>
      <View style={styles.section}>
        <ListItem icon="person-outline" label={t('settings.editProfile')} onPress={() => {}} />
        <ListItem icon="lock-closed-outline" label={t('settings.privacy')} onPress={() => {}} />
        <ListItem icon="notifications-outline" label={t('settings.notifications')} onPress={() => {}} />
      </View>

      <AppText variant="label" style={styles.sectionTitle}>
        {t('settings.language')}
      </AppText>
      <View style={styles.chipRow}>
        <Chip label="Português" selected={language === 'pt'} onPress={() => changeLanguage('pt')} />
        <Chip label="English" selected={language === 'en'} onPress={() => changeLanguage('en')} />
      </View>

      <AppText variant="label" style={styles.sectionTitle}>
        {t('settings.theme')}
      </AppText>
      <View style={styles.chipRow}>
        {themeOptions.map((opt) => (
          <Chip key={opt.value} label={opt.label} selected={themeMode === opt.value} onPress={() => setThemeMode(opt.value)} />
        ))}
      </View>

      <AppText variant="label" style={styles.sectionTitle}>
        {t('settings.account')}
      </AppText>
      <View style={styles.section}>
        <ListItem icon="download-outline" label={t('settings.exportData')} onPress={() => {}} />
        <ListItem icon="trash-outline" label={t('settings.deleteAccount')} danger onPress={() => {}} />
        <ListItem icon="log-out-outline" label={t('settings.signOut')} onPress={signOut} showChevron={false} />
      </View>

    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm },
  sectionTitle: { marginTop: spacing.xl, marginBottom: spacing.sm },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});

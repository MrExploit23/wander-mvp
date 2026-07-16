import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Switch, View } from 'react-native';

import { AppText, Button, Chip, Input, Screen } from '@/components/ui';
import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';

function FilterSection({ label, options }: { label: string; options: string[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <View style={styles.field}>
      <AppText variant="label">{label}</AppText>
      <View style={styles.chipRow}>
        {options.map((opt) => (
          <Chip key={opt} label={opt} selected={selected === opt} onPress={() => setSelected(selected === opt ? null : opt)} />
        ))}
      </View>
    </View>
  );
}

export default function SearchFilters() {
  const { colors } = useTheme();
  const router = useRouter();
  const { t } = useTranslation();
  const [onlyVerified, setOnlyVerified] = useState(true);

  return (
    <Screen title={t('explore.filtersTitle')} showBack>
      <View style={styles.form}>
        <Input placeholder={t('explore.searchPlaceholder')} autoFocus />

        <FilterSection label={t('explore.budget')} options={['< 500 €', '500 – 1000 €', '1000 – 2000 €', '> 2000 €']} />
        <FilterSection label={t('explore.duration')} options={['1–3 dias', '4–7 dias', '1–2 semanas', '> 2 semanas']} />
        <FilterSection label={t('explore.season')} options={['Primavera', 'Verão', 'Outono', 'Inverno']} />
        <FilterSection
          label={t('explore.tripType')}
          options={['Praia', 'Cultura', 'Aventura', 'Família', 'Romântica', 'Económica']}
        />
        <FilterSection
          label={t('explore.style')}
          options={[t('explore.styleBudget'), t('explore.styleMid'), t('explore.styleLuxury')]}
        />
        <FilterSection label={t('explore.minRating')} options={['4,5+', '4,0+', '3,5+']} />

        <View style={[styles.switchRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <AppText style={styles.switchLabel}>{t('explore.onlyVerified')}</AppText>
          <Switch
            value={onlyVerified}
            onValueChange={setOnlyVerified}
            trackColor={{ true: colors.primary, false: colors.surfaceAlt }}
            accessibilityLabel={t('explore.onlyVerified')}
          />
        </View>

        <View style={styles.footer}>
          <Button label={t('explore.clear')} variant="outline" style={styles.footerButton} />
          <Button label={t('explore.apply')} onPress={() => router.back()} style={styles.footerButton} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.lg },
  field: { gap: spacing.sm },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
  },
  switchLabel: { flex: 1 },
  footer: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.sm },
  footerButton: { flex: 1 },
});

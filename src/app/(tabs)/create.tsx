import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Switch, View } from 'react-native';

import { AppText, Button, Chip, Input, Screen } from '@/components/ui';
import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';

const tripTypes = ['Lazer', 'Aventura', 'Praia', 'Cultura', 'Família', 'Romântica', 'Económica', 'Luxo'];
const currencies = ['EUR', 'USD', 'GBP'];

export default function CreateTrip() {
  const { colors } = useTheme();
  const router = useRouter();
  const { t } = useTranslation();

  const [step, setStep] = useState(1);
  const [travelers, setTravelers] = useState(2);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [style, setStyle] = useState('Intermédio');
  const [currency, setCurrency] = useState('EUR');
  const [visibility, setVisibility] = useState<'public' | 'followers' | 'private'>('private');
  const [allowCopy, setAllowCopy] = useState(false);

  const total = 3;
  const stepNames = [t('create.stepBasics'), t('create.stepBudget'), t('create.stepPrivacy')];

  const toggleType = (type: string) =>
    setSelectedTypes((prev) => (prev.includes(type) ? prev.filter((x) => x !== type) : [...prev, type]));

  const finish = () => {
    setStep(1);
    router.push('/trip/t-paris');
  };

  return (
    <Screen title={t('create.title')} scrollKey={step}>
      {/* indicador de progresso */}
      <View style={styles.progressRow}>
        {[1, 2, 3].map((s) => (
          <View
            key={s}
            style={[
              styles.progressBar,
              { backgroundColor: s <= step ? colors.primary : colors.surfaceAlt },
            ]}
          />
        ))}
      </View>
      <View style={styles.stepMeta}>
        <AppText variant="label" tone="primary">{stepNames[step - 1]}</AppText>
        <AppText variant="caption" tone="muted">{t('create.step', { current: step, total })}</AppText>
      </View>

      {step === 1 && (
        <View style={styles.form}>
          <AppText variant="heading">{t('create.step1Title')}</AppText>
          <Input icon="sparkles-outline" label={t('create.tripTitle')} placeholder={t('create.tripTitlePlaceholder')} />
          <Input icon="location-outline" label={t('create.destination')} placeholder={t('create.destinationPlaceholder')} />
          <Input icon="calendar-outline" label={t('create.dates')} placeholder={t('create.datesPlaceholder')} />
          <View style={styles.field}>
            <AppText variant="label">{t('create.travelers')}</AppText>
            <View style={styles.chipRow}>
              {[1, 2, 3, 4].map((n) => (
                <Chip key={n} label={n === 4 ? '4+' : String(n)} selected={travelers === n} onPress={() => setTravelers(n)} />
              ))}
            </View>
          </View>
        </View>
      )}

      {step === 2 && (
        <View style={styles.form}>
          <AppText variant="heading">{t('create.step2Title')}</AppText>
          <View style={styles.field}>
            <AppText variant="label">{t('create.type')}</AppText>
            <View style={styles.chipRow}>
              {tripTypes.map((type) => (
                <Chip key={type} label={type} selected={selectedTypes.includes(type)} onPress={() => toggleType(type)} />
              ))}
            </View>
          </View>
          <View style={styles.field}>
            <AppText variant="label">{t('create.style')}</AppText>
            <View style={styles.chipRow}>
              {[t('explore.styleBudget'), t('explore.styleMid'), t('explore.styleLuxury')].map((s) => (
                <Chip key={s} label={s} selected={style === s} onPress={() => setStyle(s)} />
              ))}
            </View>
          </View>
          <Input icon="wallet-outline" label={t('create.budget')} placeholder={t('create.budgetPlaceholder')} keyboardType="decimal-pad" />
          <View style={styles.field}>
            <AppText variant="label">{t('create.currency')}</AppText>
            <View style={styles.chipRow}>
              {currencies.map((c) => (
                <Chip key={c} label={c} selected={currency === c} onPress={() => setCurrency(c)} />
              ))}
            </View>
          </View>
        </View>
      )}

      {step === 3 && (
        <View style={styles.form}>
          <AppText variant="heading">{t('create.step3Title')}</AppText>
          {(
            [
              { value: 'public', label: t('create.visPublic'), hint: t('create.visPublicHint'), icon: 'earth-outline' },
              { value: 'followers', label: t('create.visFollowers'), hint: t('create.visFollowersHint'), icon: 'people-outline' },
              { value: 'private', label: t('create.visPrivate'), hint: t('create.visPrivateHint'), icon: 'lock-closed-outline' },
            ] as const
          ).map((opt) => (
            <Pressable
              key={opt.value}
              accessibilityRole="radio"
              accessibilityState={{ checked: visibility === opt.value }}
              onPress={() => setVisibility(opt.value)}
              style={[
                styles.visCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: visibility === opt.value ? colors.primary : colors.border,
                  borderWidth: visibility === opt.value ? 2 : 1,
                },
              ]}>
              <View style={[styles.visIcon, { backgroundColor: colors.primarySoft }]}>
                <Ionicons name={opt.icon} size={20} color={colors.primary} />
              </View>
              <View style={styles.visText}>
                <AppText variant="subheading">{opt.label}</AppText>
                <AppText variant="caption" tone="muted">
                  {opt.hint}
                </AppText>
              </View>
            </Pressable>
          ))}
          <View style={[styles.copyRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <AppText style={styles.copyLabel}>{t('create.allowCopy')}</AppText>
            <Switch
              value={allowCopy}
              onValueChange={setAllowCopy}
              trackColor={{ true: colors.primary, false: colors.surfaceAlt }}
              accessibilityLabel={t('create.allowCopy')}
            />
          </View>
        </View>
      )}

      <View style={styles.footer}>
        {step > 1 && (
          <Button label={t('common.back')} variant="outline" onPress={() => setStep(step - 1)} style={styles.footerButton} />
        )}
        {step < total ? (
          <Button label={t('common.continue')} onPress={() => setStep(step + 1)} style={styles.footerButton} />
        ) : (
          <Button label={t('create.createDraft')} onPress={finish} style={styles.footerButton} />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  progressRow: { flexDirection: 'row', gap: spacing.sm },
  progressBar: { flex: 1, height: 4, borderRadius: radius.full },
  stepMeta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.sm, marginBottom: spacing.xl },
  form: { gap: spacing.lg },
  field: { gap: spacing.sm },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  visCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    padding: spacing.md,
  },
  visIcon: { width: 42, height: 42, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },
  visText: { flex: 1, gap: 2 },
  copyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
  },
  copyLabel: { flex: 1 },
  footer: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xl },
  footerButton: { flex: 1 },
});

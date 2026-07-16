import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppText, Button, EmptyState } from '@/components/ui';
import { formatMoney, tripDurationDays } from '@/lib/format';
import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import type { MockTrip } from '@/mocks/types';

export function ExpensesTab({ trip, editable = false }: { trip: MockTrip; editable?: boolean }) {
  const { colors } = useTheme();
  const { t } = useTranslation();

  if (trip.spentMinor === 0 || trip.expenseBreakdown.length === 0) {
    return (
      <View style={styles.container}>
        <EmptyState
          icon="wallet-outline"
          title={t('trip.total') + ': ' + formatMoney(0, trip.currency)}
          body={t('trip.ofBudget', { budget: formatMoney(trip.budgetMinor, trip.currency) })}
          actionLabel={t('trip.addExpense')}
        />
      </View>
    );
  }

  const days = tripDurationDays(trip.startDate, trip.endDate);
  const perDay = Math.round(trip.spentMinor / days);
  const perPerson = Math.round(trip.spentMinor / trip.travelers);
  const budgetRatio = trip.budgetMinor > 0 ? trip.spentMinor / trip.budgetMinor : 0;
  const overBudget = budgetRatio > 1;
  const maxCategory = Math.max(...trip.expenseBreakdown.map((c) => c.amountMinor));

  return (
    <View style={styles.container}>
      {/* total e barra orçamento vs. real */}
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <AppText variant="caption" tone="muted">
          {t('trip.total')}
        </AppText>
        <AppText variant="title">{formatMoney(trip.spentMinor, trip.currency)}</AppText>
        {trip.budgetMinor > 0 && (
          <>
            <View style={[styles.progressTrack, { backgroundColor: colors.surfaceAlt }]}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${Math.min(budgetRatio, 1) * 100}%`,
                    backgroundColor: overBudget ? colors.danger : colors.primary,
                  },
                ]}
              />
            </View>
            <View style={styles.budgetRow}>
              <AppText variant="caption" tone="muted">
                {t('trip.ofBudget', { budget: formatMoney(trip.budgetMinor, trip.currency) })}
              </AppText>
              {overBudget && (
                <View style={styles.overRow}>
                  <Ionicons name="warning" size={13} color={colors.danger} />
                  <AppText variant="caption" tone="danger">
                    +{formatMoney(trip.spentMinor - trip.budgetMinor, trip.currency)}
                  </AppText>
                </View>
              )}
            </View>
          </>
        )}
      </View>

      {/* por dia / por pessoa */}
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <AppText variant="caption" tone="muted">
            {t('trip.perDayCost')}
          </AppText>
          <AppText variant="subheading">{formatMoney(perDay, trip.currency)}</AppText>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <AppText variant="caption" tone="muted">
            {t('trip.perPersonCost')}
          </AppText>
          <AppText variant="subheading">{formatMoney(perPerson, trip.currency)}</AppText>
        </View>
      </View>

      {/* distribuição por categoria */}
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <AppText variant="subheading">{t('trip.byCategory')}</AppText>
        <View style={styles.categories}>
          {trip.expenseBreakdown.map((cat) => (
            <View key={cat.key} style={styles.categoryRow}>
              <View style={[styles.categoryIcon, { backgroundColor: colors.surfaceAlt }]}>
                <Ionicons name={cat.icon as keyof typeof Ionicons.glyphMap} size={15} color={colors.primary} />
              </View>
              <View style={styles.categoryBody}>
                <View style={styles.categoryLabelRow}>
                  <AppText variant="label">{cat.label}</AppText>
                  <AppText variant="label">{formatMoney(cat.amountMinor, trip.currency)}</AppText>
                </View>
                <View style={[styles.barTrack, { backgroundColor: colors.surfaceAlt }]}>
                  <View
                    style={[
                      styles.barFill,
                      { width: `${(cat.amountMinor / maxCategory) * 100}%`, backgroundColor: colors.primary },
                    ]}
                  />
                </View>
              </View>
            </View>
          ))}
        </View>
        <AppText variant="caption" tone="muted">
          {t('trip.fxNote', { date: '14/07/2026' })}
        </AppText>
      </View>

      {editable ? <Button label={t('trip.addExpense')} variant="secondary" icon="add" /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.lg },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  progressTrack: {
    height: 8,
    borderRadius: radius.full,
    overflow: 'hidden',
    marginTop: spacing.sm,
  },
  progressFill: { height: '100%', borderRadius: radius.full },
  budgetRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  overRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  statsRow: { flexDirection: 'row', gap: spacing.md },
  statCard: {
    flex: 1,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    gap: 4,
  },
  categories: { gap: spacing.md, marginVertical: spacing.sm },
  categoryRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  categoryIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryBody: { flex: 1, gap: 4 },
  categoryLabelRow: { flexDirection: 'row', justifyContent: 'space-between' },
  barTrack: { height: 6, borderRadius: radius.full, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: radius.full },
});

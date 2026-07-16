import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppText, Button } from '@/components/ui';
import { formatMoney, tripDurationDays } from '@/lib/format';
import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import { getTrip, getUser } from '@/mocks/data';

export default function CopyTrip() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const router = useRouter();
  const { t } = useTranslation();

  const trip = getTrip(id);
  const author = trip ? getUser(trip.authorId) : undefined;
  const days = trip ? tripDurationDays(trip.startDate, trip.endDate) : 0;
  const activities = trip?.days.reduce((total, day) => total + day.items.length, 0) ?? 0;

  const confirm = () => {
    // no protótipo, "copiar" abre a cópia fictícia já existente
    router.dismiss();
    router.push('/trip/t-tailandia-copia');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.iconCircle, { backgroundColor: colors.primarySoft }]}>
        <Ionicons name="copy-outline" size={30} color={colors.primary} />
      </View>
      <AppText variant="heading" style={styles.center}>
        {t('trip.copyConfirmTitle')}
      </AppText>
      {trip && author && (
        <View style={[styles.tripBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <AppText variant="subheading" style={styles.center}>
            {trip.countryFlag} {trip.title}
          </AppText>
          <AppText variant="caption" tone="muted">
            @{author.username}
          </AppText>
        </View>
      )}
      {trip && (
        <View style={styles.summaryRow}>
          <View style={[styles.summaryItem, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <AppText variant="heading">{days}</AppText>
            <AppText variant="caption" tone="muted">{t('common.days')}</AppText>
          </View>
          <View style={[styles.summaryItem, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <AppText variant="heading">{activities}</AppText>
            <AppText variant="caption" tone="muted">{t('trip.activities')}</AppText>
          </View>
          <View style={[styles.summaryItem, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <AppText variant="heading">
              {formatMoney(trip.spentMinor || trip.budgetMinor, trip.currency, { compact: true })}
            </AppText>
            <AppText variant="caption" tone="muted">{t('trip.referenceCost')}</AppText>
          </View>
        </View>
      )}
      <AppText tone="muted" style={styles.center}>
        {t('trip.copyConfirmBody')}
      </AppText>
      <View style={styles.noteRow}>
        <Ionicons name="git-branch-outline" size={15} color={colors.textMuted} />
        <AppText variant="caption" tone="muted">
          {t('trip.copyConfirmAttribution')}
        </AppText>
      </View>
      <View style={styles.buttons}>
        <Button label={t('trip.copyConfirmCta')} icon="copy-outline" onPress={confirm} />
        <Button label={t('common.cancel')} variant="ghost" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.xl,
    paddingTop: spacing.xxl,
    alignItems: 'center',
    gap: spacing.lg,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: { textAlign: 'center' },
  tripBox: {
    alignSelf: 'stretch',
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    gap: 2,
    alignItems: 'center',
    borderCurve: 'continuous',
  },
  summaryRow: { alignSelf: 'stretch', flexDirection: 'row', gap: spacing.sm },
  summaryItem: {
    flex: 1,
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    borderWidth: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    gap: 2,
  },
  noteRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  buttons: { alignSelf: 'stretch', gap: spacing.sm, marginTop: 'auto' },
});

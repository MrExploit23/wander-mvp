import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { formatDate, formatMoney } from '@/lib/format';
import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import type { ItemKind, MockTrip } from '@/mocks/types';

const kindIcons: Record<ItemKind, keyof typeof Ionicons.glyphMap> = {
  activity: 'sparkles',
  food: 'restaurant',
  transport: 'bus',
  accommodation: 'bed',
  note: 'document-text',
};

export function ItineraryTab({ trip }: { trip: MockTrip }) {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      {trip.days.map((day) => (
        <View key={day.id} style={[styles.dayCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.dayHeader}>
            <View style={[styles.dayBadge, { backgroundColor: colors.primarySoft }]}>
              <AppText variant="label" tone="primary">
                {t('trip.dayN', { n: day.index })}
              </AppText>
            </View>
            <View style={styles.dayTitleCol}>
              <AppText variant="subheading">{day.title}</AppText>
              <AppText variant="caption" tone="muted">
                {formatDate(day.date, { weekday: 'short', day: 'numeric', month: 'short' })}
              </AppText>
            </View>
          </View>

          <View style={styles.items}>
            {day.items.map((item, idx) => (
              <View key={item.id} style={styles.itemRow}>
                <View style={styles.timeline}>
                  <View style={[styles.itemIcon, { backgroundColor: colors.surfaceAlt }]}>
                    <Ionicons name={kindIcons[item.kind]} size={15} color={colors.primary} />
                  </View>
                  {idx < day.items.length - 1 && <View style={[styles.line, { backgroundColor: colors.border }]} />}
                </View>
                <View style={styles.itemBody}>
                  <View style={styles.itemTitleRow}>
                    <AppText variant="label" style={styles.itemTitle}>
                      {item.title}
                    </AppText>
                    {item.costMinor !== undefined && (
                      <AppText variant="caption" tone="primary">
                        {formatMoney(item.costMinor, trip.currency)}
                      </AppText>
                    )}
                  </View>
                  <View style={styles.itemMetaRow}>
                    {item.time ? (
                      <AppText variant="caption" tone="muted">
                        {item.time}
                      </AppText>
                    ) : null}
                    <AppText variant="caption" tone="muted">
                      {t(`trip.kind.${item.kind}`)}
                    </AppText>
                    {item.place ? (
                      <AppText variant="caption" tone="muted" numberOfLines={1}>
                        · {item.place}
                      </AppText>
                    ) : null}
                  </View>
                  {item.note ? (
                    <AppText variant="caption" style={styles.note}>
                      💡 {item.note}
                    </AppText>
                  ) : null}
                </View>
              </View>
            ))}
          </View>
        </View>
      ))}

      {trip.checklist && trip.checklist.length > 0 && (
        <View style={[styles.dayCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <AppText variant="subheading">{t('trip.checklist')}</AppText>
          <View style={styles.checklist}>
            {trip.checklist.map((item) => (
              <View key={item.text} style={styles.checkRow}>
                <Ionicons
                  name={item.done ? 'checkbox' : 'square-outline'}
                  size={20}
                  color={item.done ? colors.primary : colors.textMuted}
                />
                <AppText tone={item.done ? 'muted' : 'default'} style={item.done && styles.done}>
                  {item.text}
                </AppText>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
  dayCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.md,
  },
  dayHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  dayBadge: {
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  dayTitleCol: { flex: 1, gap: 1 },
  items: { gap: 2 },
  itemRow: { flexDirection: 'row', gap: spacing.md },
  timeline: { alignItems: 'center' },
  itemIcon: {
    width: 30,
    height: 30,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: { width: 2, flex: 1, marginVertical: 2 },
  itemBody: { flex: 1, paddingBottom: spacing.md, gap: 2 },
  itemTitleRow: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
  itemTitle: { flex: 1 },
  itemMetaRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  note: { marginTop: 2 },
  checklist: { gap: spacing.sm },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  done: { textDecorationLine: 'line-through' },
});

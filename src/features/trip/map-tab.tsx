import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppText, Button, MapPlaceholder } from '@/components/ui';
import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import type { MockTrip } from '@/mocks/types';

export function MapTab({ trip }: { trip: MockTrip }) {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <MapPlaceholder pins={trip.pins} height={300} />

      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <AppText variant="subheading">{t('trip.dayRoute')}</AppText>
        <View style={styles.points}>
          {trip.pins.map((pin, index) => (
            <View key={pin.label} style={styles.pointRow}>
              <View style={[styles.pointNumber, { backgroundColor: colors.primary }]}>
                <AppText variant="caption" tone="onPrimary" style={styles.pointNumberText}>
                  {index + 1}
                </AppText>
              </View>
              <AppText style={styles.pointLabel}>{pin.label}</AppText>
              <Ionicons name="location-outline" size={16} color={colors.textMuted} />
            </View>
          ))}
        </View>
      </View>

      <Button label={t('trip.openInMaps')} variant="secondary" icon="navigate-outline" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.lg },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.md,
  },
  points: { gap: spacing.sm },
  pointRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  pointNumber: {
    width: 24,
    height: 24,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pointNumberText: { fontWeight: '700' },
  pointLabel: { flex: 1 },
});

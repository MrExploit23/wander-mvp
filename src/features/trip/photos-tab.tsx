import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppText, EmptyState, TravelImage } from '@/components/ui';
import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import type { MockTrip } from '@/mocks/types';

export function PhotosTab({ trip }: { trip: MockTrip }) {
  const { colors } = useTheme();
  const { t } = useTranslation();

  if (trip.photos.length === 0) {
    return <EmptyState icon="images-outline" title={t('saved.emptyFavTitle')} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {trip.photos.map((uri, index) => (
          <TravelImage
            key={uri}
            uri={uri}
            palette={index}
            alt={`${trip.destination} — ${t('trip.photos')} ${index + 1}`}
            style={styles.photo}
          />
        ))}
      </View>

      {trip.journal && trip.journal.length > 0 && (
        <View style={styles.journal}>
          <AppText variant="heading">{t('trip.journal')}</AppText>
          {trip.journal.map((entry) => (
            <View
              key={entry.dayIndex}
              style={[styles.entry, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <AppText variant="label" tone="primary">
                {t('trip.dayN', { n: entry.dayIndex })}
              </AppText>
              <AppText>{entry.text}</AppText>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xl },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  photo: {
    width: '31.5%',
    aspectRatio: 1,
    borderRadius: radius.md,
    flexGrow: 1,
  },
  journal: { gap: spacing.md },
  entry: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.sm,
  },
});

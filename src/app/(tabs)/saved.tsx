import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, EmptyState, Screen, Segmented, TripCard } from '@/components/ui';
import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import { collections, favoriteTripIds, getTrip, myTrips } from '@/mocks/data';

type Tab = 'mine' | 'favorites' | 'collections';

export default function Saved() {
  const { colors } = useTheme();
  const router = useRouter();
  const { t } = useTranslation();
  const [tab, setTab] = useState<Tab>('mine');

  const mine = myTrips();
  const favorites = favoriteTripIds.map(getTrip).filter((trip) => trip !== undefined);

  return (
    <Screen title={t('saved.title')} scrollKey={tab}>
      <Segmented<Tab>
        options={[
          { value: 'mine', label: t('saved.mine') },
          { value: 'favorites', label: t('saved.favorites') },
          { value: 'collections', label: t('saved.collections') },
        ]}
        value={tab}
        onChange={setTab}
      />

      <View style={styles.content}>
        {tab === 'mine' &&
          (mine.length === 0 ? (
            <EmptyState
              icon="airplane-outline"
              title={t('saved.emptyMineTitle')}
              body={t('saved.emptyMineBody')}
              actionLabel={t('create.title')}
              onAction={() => router.push('/(tabs)/create')}
            />
          ) : (
            mine.map((trip) => <TripCard key={trip.id} trip={trip} showStatus />)
          ))}

        {tab === 'favorites' &&
          (favorites.length === 0 ? (
            <EmptyState icon="heart-outline" title={t('saved.emptyFavTitle')} body={t('saved.emptyFavBody')} />
          ) : (
            favorites.map((trip) => <TripCard key={trip.id} trip={trip} />)
          ))}

        {tab === 'collections' && (
          <>
            {collections.map((collection) => {
              const cover = getTrip(collection.tripIds[0])?.cover;
              return (
                <Pressable
                  key={collection.id}
                  accessibilityRole="button"
                  accessibilityLabel={collection.name}
                  style={[styles.collectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  {cover ? <Image source={{ uri: cover }} style={styles.collectionCover} transition={200} /> : null}
                  <View style={styles.collectionBody}>
                    <AppText variant="subheading">{collection.name}</AppText>
                    <AppText variant="caption" tone="muted">
                      {t('saved.tripsCount', { count: collection.tripIds.length })}
                    </AppText>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                </Pressable>
              );
            })}
            <Pressable
              accessibilityRole="button"
              style={[styles.newCollection, { borderColor: colors.border }]}>
              <Ionicons name="add" size={20} color={colors.primary} />
              <AppText variant="label" tone="primary">
                {t('saved.newCollection')}
              </AppText>
            </Pressable>
          </>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg, marginTop: spacing.lg },
  collectionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.sm,
  },
  collectionCover: { width: 64, height: 64, borderRadius: radius.md },
  collectionBody: { flex: 1, gap: 2 },
  newCollection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 52,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
});

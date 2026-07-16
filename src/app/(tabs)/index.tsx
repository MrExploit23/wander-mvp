import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, BrandLogo, EmptyState, Screen, TripCard } from '@/components/ui';
import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import { feedTrips, notifications } from '@/mocks/data';

export default function Home() {
  const { colors } = useTheme();
  const router = useRouter();
  const { t } = useTranslation();
  const trips = feedTrips();
  const unread = notifications.filter((n) => n.unread).length;

  return (
    <Screen>
      <View style={styles.brandHeader}>
        <BrandLogo size={30} />
        <AppText variant="heading" style={styles.brandName}>
          {t('common.appName')}
        </AppText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('notifications.title')}
          onPress={() => router.push('/notifications')}
          hitSlop={8}>
          <View>
            <Ionicons name="notifications-outline" size={24} color={colors.text} />
            {unread > 0 && <View style={[styles.dot, { backgroundColor: colors.danger }]} />}
          </View>
        </Pressable>
      </View>
      <View style={styles.feedIntro}>
        <AppText variant="title">{t('home.feedTitle')}</AppText>
        <AppText tone="muted">{t('home.feedSubtitle')}</AppText>
      </View>
      {trips.length === 0 ? (
        <EmptyState
          icon="earth-outline"
          title={t('home.emptyTitle')}
          body={t('home.emptyBody')}
          actionLabel={t('home.emptyCta')}
          onAction={() => router.push('/(tabs)/explore')}
        />
      ) : (
        <View style={styles.list}>
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} social />
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  brandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  brandName: { flex: 1 },
  feedIntro: { gap: spacing.xs, marginBottom: spacing.xl },
  list: { gap: spacing.lg },
  dot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 9,
    height: 9,
    borderRadius: radius.full,
  },
});

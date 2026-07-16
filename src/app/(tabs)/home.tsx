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
  const unread = notifications.filter((notification) => notification.unread).length;

  return (
    <Screen>
      <View style={styles.brandHeader}>
        <BrandLogo size={34} />
        <View style={styles.headerSpacer} />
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
        <AppText variant="title" style={styles.feedTitle}>
          {t('home.feedTitle')}
        </AppText>
        <AppText tone="muted" style={styles.feedSubtitle}>
          {t('home.feedSubtitle')}
        </AppText>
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
    marginBottom: spacing.xl,
  },
  headerSpacer: { flex: 1 },
  feedIntro: { gap: spacing.xs, marginBottom: spacing.lg },
  feedTitle: { maxWidth: 310, letterSpacing: -0.7 },
  feedSubtitle: { maxWidth: 330, fontSize: 14, lineHeight: 20 },
  list: { gap: 14 },
  dot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 9,
    height: 9,
    borderRadius: radius.full,
  },
});

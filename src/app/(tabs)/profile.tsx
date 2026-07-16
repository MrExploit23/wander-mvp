import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, Avatar, Button, Chip, Screen, TripCard } from '@/components/ui';
import { spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import { currentUserId, getUser, myTrips } from '@/mocks/data';

export default function Profile() {
  const { colors } = useTheme();
  const router = useRouter();
  const { t } = useTranslation();
  const user = getUser(currentUserId);
  const trips = myTrips();

  return (
    <Screen
      title={user.username}
      headerRight={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('settings.title')}
          onPress={() => router.push('/settings')}
          hitSlop={8}>
          <Ionicons name="settings-outline" size={22} color={colors.text} />
        </Pressable>
      }>
      <View
        style={[
          styles.profileCard,
          { backgroundColor: colors.surface, borderColor: colors.border, boxShadow: '0 14px 34px rgba(24,53,75,0.10)' },
        ]}>
        <View style={styles.header}>
          <View style={[styles.avatarRing, { borderColor: colors.primarySoft }]}>
            <Avatar uri={user.avatar} size={84} />
          </View>
          <AppText variant="heading">{user.name}</AppText>
          <AppText tone="muted" style={styles.bio}>{user.bio}</AppText>
        </View>

        <View style={styles.statsRow}>
          {(
            [
              { value: user.countriesCount, label: t('profile.countries') },
              { value: user.tripsCount, label: t('profile.trips') },
              { value: user.followers, label: t('profile.followers') },
              { value: user.following, label: t('profile.followingStat') },
            ] as const
          ).map((stat) => (
            <View key={stat.label} style={styles.stat}>
              <AppText variant="heading">{stat.value}</AppText>
              <AppText variant="caption" tone="muted">{stat.label}</AppText>
            </View>
          ))}
        </View>
      </View>

      <Button label={t('profile.editProfile')} variant="secondary" icon="pencil-outline" />

      <AppText variant="label" style={styles.sectionTitle}>
        {t('profile.interests')}
      </AppText>
      <View style={styles.chips}>
        {user.interests.map((interest) => (
          <Chip key={interest} label={interest} />
        ))}
      </View>

      <AppText variant="label" style={styles.sectionTitle}>
        {t('profile.myTrips')}
      </AppText>
      <View style={styles.trips}>
        {trips.map((trip) => (
          <TripCard key={trip.id} trip={trip} showStatus />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileCard: { borderRadius: 24, borderCurve: 'continuous', borderWidth: 1, padding: spacing.xl },
  header: { alignItems: 'center', gap: spacing.sm },
  avatarRing: { borderWidth: 5, borderRadius: 999, padding: 3 },
  bio: { textAlign: 'center', paddingHorizontal: spacing.lg },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.xl,
  },
  stat: { alignItems: 'center', gap: 2 },
  sectionTitle: { marginTop: spacing.xl, marginBottom: spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  trips: { gap: spacing.lg },
});

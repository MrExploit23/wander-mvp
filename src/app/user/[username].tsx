import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppText, Avatar, Button, Chip, EmptyState, Screen, TripCard } from '@/components/ui';
import { spacing } from '@/lib/theme';
import { getUserByUsername, tripsByAuthor } from '@/mocks/data';

export default function UserProfile() {
  const { username } = useLocalSearchParams<{ username: string }>();
  const { t } = useTranslation();

  const user = getUserByUsername(username);
  const [following, setFollowing] = useState(user?.isFollowedByMe ?? false);

  if (!user) {
    return (
      <Screen showBack>
        <EmptyState icon="person-outline" title={t('states.errorTitle')} body={t('states.errorBody')} />
      </Screen>
    );
  }

  const trips = tripsByAuthor(user.id).filter((trip) => trip.visibility === 'public');
  const locked = user.isPrivate && !following;

  return (
    <Screen title={`@${user.username}`} showBack>
      <View style={styles.header}>
        <Avatar uri={user.avatar} size={84} />
        <AppText variant="heading">{user.name}</AppText>
        {!locked && (
          <AppText tone="muted" style={styles.bio}>
            {user.bio}
          </AppText>
        )}
      </View>

      <View style={styles.statsRow}>
        {(
          [
            { value: user.countriesCount, label: t('profile.countries') },
            { value: user.tripsCount, label: t('profile.trips') },
            { value: user.followers, label: t('profile.followers') },
          ] as const
        ).map((stat) => (
          <View key={stat.label} style={styles.stat}>
            <AppText variant="heading">{stat.value}</AppText>
            <AppText variant="caption" tone="muted">
              {stat.label}
            </AppText>
          </View>
        ))}
      </View>

      <Button
        label={following ? t('common.following') : t('common.follow')}
        variant={following ? 'secondary' : 'primary'}
        icon={following ? 'checkmark' : 'person-add-outline'}
        onPress={() => setFollowing(!following)}
      />

      {locked ? (
        <EmptyState icon="lock-closed-outline" title={t('profile.privateProfile')} body={t('profile.privateBody')} />
      ) : (
        <>
          {user.interests.length > 0 && (
            <>
              <AppText variant="label" style={styles.sectionTitle}>
                {t('profile.interests')}
              </AppText>
              <View style={styles.chips}>
                {user.interests.map((interest) => (
                  <Chip key={interest} label={interest} />
                ))}
              </View>
            </>
          )}

          <AppText variant="label" style={styles.sectionTitle}>
            {t('profile.publishedTrips')}
          </AppText>
          {trips.length === 0 ? (
            <EmptyState icon="airplane-outline" title={t('profile.noTrips')} />
          ) : (
            <View style={styles.trips}>
              {trips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </View>
          )}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', gap: spacing.sm, marginTop: spacing.sm },
  bio: { textAlign: 'center', paddingHorizontal: spacing.lg },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: spacing.xl,
  },
  stat: { alignItems: 'center', gap: 2 },
  sectionTitle: { marginTop: spacing.xl, marginBottom: spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  trips: { gap: spacing.lg },
});

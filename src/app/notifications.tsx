import type { TFunction } from 'i18next';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppText, Avatar, EmptyState, Screen } from '@/components/ui';
import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import { getUser, notifications } from '@/mocks/data';
import type { MockNotification } from '@/mocks/types';

function notificationText(n: MockNotification, t: TFunction): string {
  switch (n.type) {
    case 'follow':
      return t('notifications.follow');
    case 'like':
      return t('notifications.like', { title: n.tripTitle });
    case 'comment':
      return t('notifications.comment', { title: n.tripTitle });
    case 'rating':
      return t('notifications.rating', { title: n.tripTitle, stars: n.stars });
    case 'copy':
      return t('notifications.copy', { title: n.tripTitle });
  }
}

export default function Notifications() {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <Screen title={t('notifications.title')} showBack>
      {notifications.length === 0 ? (
        <EmptyState icon="notifications-outline" title={t('notifications.empty')} />
      ) : (
        <View style={styles.list}>
          {notifications.map((notification) => {
            const actor = getUser(notification.actorId);
            return (
              <View
                key={notification.id}
                style={[
                  styles.row,
                  { backgroundColor: notification.unread ? colors.primarySoft : colors.surface, borderColor: colors.border },
                ]}>
                <Avatar uri={actor.avatar} size={40} />
                <View style={styles.body}>
                  <AppText>
                    <AppText variant="label">{actor.username}</AppText> {notificationText(notification, t)}
                  </AppText>
                  <AppText variant="caption" tone="muted">
                    {notification.ago}
                  </AppText>
                </View>
                {notification.unread && <View style={[styles.dot, { backgroundColor: colors.primary }]} />}
              </View>
            );
          })}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
  },
  body: { flex: 1, gap: 2 },
  dot: { width: 9, height: 9, borderRadius: radius.full },
});

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { formatCompactCount, formatMoney, tripDurationDays } from '@/lib/format';
import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import { getUser } from '@/mocks/data';
import type { MockTrip } from '@/mocks/types';

import { AppText } from './app-text';
import { Avatar } from './avatar';
import { RatingStars } from './rating-stars';
import { TravelImage } from './travel-image';

interface TripCardProps {
  trip: MockTrip;
  /** variante estreita para carrosséis horizontais */
  compact?: boolean;
  /** mostra o estado (rascunho/planeada/…) em vez do autor — para as viagens próprias */
  showStatus?: boolean;
  /** variante editorial para o feed social */
  social?: boolean;
}

export function TripCard({ trip, compact, showStatus, social }: TripCardProps) {
  const { colors, gradient, scheme } = useTheme();
  const router = useRouter();
  const { t } = useTranslation();
  const author = getUser(trip.authorId);
  const days = tripDurationDays(trip.startDate, trip.endDate);
  const perDay = trip.spentMinor > 0 ? Math.round(trip.spentMinor / days / trip.travelers) : 0;
  const palette = trip.id.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={trip.title}
      onPress={() => router.push(`/trip/${trip.id}`)}
      style={({ pressed }) => [
        styles.card,
        compact && styles.compact,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? 0.92 : 1,
          boxShadow: scheme === 'dark' ? '0 12px 32px rgba(0,0,0,0.24)' : '0 12px 30px rgba(32,63,88,0.10)',
        },
      ]}>
      {social && (
        <View style={styles.socialHeader}>
          <Avatar uri={author.avatar} size={34} />
          <View style={styles.socialText}>
            <AppText variant="label">{author.username}</AppText>
            <AppText variant="caption" tone="muted">{t('home.sharedTrip')}</AppText>
          </View>
          <Ionicons name="ellipsis-horizontal" size={20} color={colors.textMuted} />
        </View>
      )}

      <TravelImage
        uri={trip.cover}
        alt={`${trip.destination} — ${trip.title}`}
        palette={palette}
        style={[styles.cover, compact && styles.coverCompact]}>
        <LinearGradient
          colors={['transparent', 'rgba(3,12,20,0.72)']}
          start={{ x: 0.5, y: 0.35 }}
          end={{ x: 0.5, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.destinationBadge}>
          <AppText variant="caption" style={styles.badgeText} numberOfLines={1}>
            {trip.countryFlag} {trip.destination}
          </AppText>
        </View>
        {trip.costVerified && (
          <LinearGradient
            colors={gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.verifiedBadge}>
            <Ionicons name="checkmark-circle" size={12} color={colors.onPrimary} />
            <AppText variant="caption" tone="onPrimary">
              {t('explore.verifiedCosts')}
            </AppText>
          </LinearGradient>
        )}
      </TravelImage>

      <View style={styles.body}>
        <AppText variant="subheading" numberOfLines={2}>
          {trip.title}
        </AppText>

        <View style={styles.metaRow}>
          {showStatus ? (
            <View style={[styles.statusBadge, { backgroundColor: colors.primarySoft }]}>
              <View style={[styles.statusDot, { backgroundColor: colors.primary }]} />
              <AppText variant="caption" tone="primary">
                {t(`trip.status.${trip.status}`)}
              </AppText>
            </View>
          ) : !social ? (
            <View style={styles.authorRow}>
              <Avatar uri={author.avatar} size={20} />
              <AppText variant="caption" tone="muted" numberOfLines={1}>
                {author.username}
              </AppText>
            </View>
          ) : <View />}
          <AppText variant="caption" tone="muted">
            {days} {t('common.days')} · {t('common.travelers', { count: trip.travelers })}
          </AppText>
        </View>

        <View style={styles.footerRow}>
          {perDay > 0 ? (
            <View>
              <AppText variant="subheading" tone="primary">
                {formatMoney(perDay, trip.currency, { compact: true })}
              </AppText>
              <AppText variant="caption" tone="muted">
                {t('common.perDay')} · {t('common.perPerson')}
              </AppText>
            </View>
          ) : trip.budgetMinor > 0 ? (
            <AppText variant="caption" tone="muted">
              {t('trip.budgetPlanned')}: {formatMoney(trip.budgetMinor, trip.currency, { compact: true })}
            </AppText>
          ) : (
            <View />
          )}
          <View style={styles.statsRow}>
            <RatingStars rating={trip.rating} compact />
            {trip.likes > 0 && (
              <View style={styles.likeRow}>
                <Ionicons name="heart" size={13} color={colors.textMuted} />
                <AppText variant="caption" tone="muted">
                  {formatCompactCount(trip.likes)}
                </AppText>
              </View>
            )}
          </View>
        </View>

        {social && !compact && (
          <View style={[styles.socialActions, { borderTopColor: colors.border }]}>
            <Ionicons name="heart-outline" size={19} color={colors.textMuted} />
            <Ionicons name="chatbubble-outline" size={18} color={colors.textMuted} />
            <View style={styles.actionSpacer} />
            <Ionicons name="bookmark-outline" size={19} color={colors.textMuted} />
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
    overflow: 'hidden',
  },
  compact: { width: 286 },
  socialHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md },
  socialText: { flex: 1, gap: 1 },
  cover: { width: '100%', height: 196, borderRadius: 0 },
  coverCompact: { height: 160 },
  destinationBadge: {
    position: 'absolute',
    left: spacing.md,
    bottom: spacing.md,
    maxWidth: '86%',
  },
  badgeText: { color: '#FFFFFF', fontWeight: '600' },
  verifiedBadge: {
    position: 'absolute',
    left: spacing.md,
    top: spacing.md,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  body: { padding: spacing.md, gap: spacing.sm },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 },
  statusBadge: {
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statusDot: { width: 6, height: 6, borderRadius: radius.full },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  statsRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  likeRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  socialActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    borderTopWidth: 1,
    paddingTop: spacing.sm,
    marginTop: spacing.xs,
  },
  actionSpacer: { flex: 1 },
});

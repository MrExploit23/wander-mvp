import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { formatDateRange, formatMoney } from '@/lib/format';
import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import { getUser } from '@/mocks/data';
import type { MockTrip } from '@/mocks/types';

import { AppText } from './app-text';
import { Avatar } from './avatar';
import { TravelImage } from './travel-image';

interface TripCardProps {
  trip: MockTrip;
  /** variante estreita para carrosséis horizontais */
  compact?: boolean;
  /** mostra o estado em vez do autor — para as viagens próprias */
  showStatus?: boolean;
  /** variante alta para o feed social */
  social?: boolean;
}

export function TripCard({ trip, compact, showStatus, social }: TripCardProps) {
  const { colors, scheme } = useTheme();
  const router = useRouter();
  const { t } = useTranslation();
  const author = getUser(trip.authorId);
  const palette = trip.id.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const referenceTotal = trip.spentMinor > 0 ? trip.spentMinor : trip.budgetMinor;
  const perPerson = referenceTotal > 0 ? Math.round(referenceTotal / Math.max(trip.travelers, 1)) : 0;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={trip.title}
      onPress={() => router.push(`/trip/${trip.id}`)}
      style={({ pressed }) => [
        styles.card,
        social && styles.socialCard,
        compact && styles.compactCard,
        {
          borderColor: scheme === 'dark' ? colors.border : 'transparent',
          opacity: pressed ? 0.94 : 1,
          transform: [{ scale: pressed ? 0.992 : 1 }],
          boxShadow: scheme === 'dark' ? '0 10px 24px rgba(0,0,0,0.30)' : '0 8px 22px rgba(17,24,28,0.14)',
        },
      ]}>
      <TravelImage
        uri={trip.cover}
        alt={`${trip.destination} — ${trip.title}`}
        palette={palette}
        style={StyleSheet.absoluteFill}>
        <LinearGradient
          colors={['rgba(4,8,10,0.28)', 'rgba(4,8,10,0.02)', 'rgba(4,8,10,0.90)']}
          locations={[0, 0.38, 1]}
          style={StyleSheet.absoluteFill}
        />

        <View style={styles.topRow}>
          {showStatus ? (
            <View style={styles.lightPill}>
              <View style={[styles.statusDot, { backgroundColor: colors.primary }]} />
              <AppText variant="caption" style={styles.darkPillText}>
                {t(`trip.status.${trip.status}`)}
              </AppText>
            </View>
          ) : (
            <View style={styles.authorPill}>
              <Avatar uri={author.avatar} size={28} />
              <AppText variant="label" style={styles.whiteText} numberOfLines={1}>
                {author.username}
              </AppText>
            </View>
          )}
        </View>

        <View style={styles.overlayContent}>
          <AppText
            variant="heading"
            style={[styles.title, social && styles.socialTitle]}
            numberOfLines={social ? 3 : 2}>
            {trip.title}
          </AppText>
          <AppText variant="caption" style={styles.meta} numberOfLines={1}>
            {trip.destination} · {formatDateRange(trip.startDate, trip.endDate)}
          </AppText>

          {perPerson > 0 && (
            <View style={styles.costPill}>
              <Ionicons
                name={trip.costVerified ? 'checkmark-circle' : 'wallet-outline'}
                size={13}
                color="#176B5A"
              />
              <AppText variant="caption" style={styles.costText} numberOfLines={1}>
                {trip.costVerified ? t('explore.verifiedCosts') : t('trip.budgetPlanned')}: {formatMoney(perPerson, trip.currency, { compact: true })} pp
              </AppText>
            </View>
          )}

          <View style={styles.footerRow}>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color="#FFD24D" />
              <AppText variant="caption" style={styles.whiteLabel}>
                {trip.rating.toFixed(1)}
              </AppText>
              <AppText variant="caption" style={styles.reviewText}>
                ({t('trip.ratings', { count: trip.ratingCount })})
              </AppText>
            </View>

            <View style={styles.actions}>
              <Ionicons name="heart-outline" size={19} color="#FFFFFF" />
              {!compact && <Ionicons name="chatbubble-outline" size={18} color="#FFFFFF" />}
              <Ionicons name="bookmark-outline" size={19} color="#FFFFFF" />
            </View>
          </View>
        </View>
      </TravelImage>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 292,
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    borderWidth: 1,
    overflow: 'hidden',
  },
  socialCard: { minHeight: 348 },
  compactCard: { width: 286, minHeight: 254 },
  topRow: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  authorPill: {
    maxWidth: '82%',
    minHeight: 36,
    paddingRight: spacing.md,
    paddingLeft: 4,
    paddingVertical: 4,
    borderRadius: radius.full,
    backgroundColor: 'rgba(8,12,14,0.42)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  lightPill: {
    minHeight: 32,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.94)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: { width: 7, height: 7, borderRadius: radius.full },
  whiteText: { color: '#FFFFFF' },
  darkPillText: { color: '#202426', fontWeight: '700' },
  overlayContent: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    bottom: spacing.md,
    gap: 5,
  },
  title: { color: '#FFFFFF', fontSize: 22, lineHeight: 23, fontWeight: '800' },
  socialTitle: { fontSize: 25, lineHeight: 26 },
  meta: { color: 'rgba(255,255,255,0.88)' },
  costPill: {
    alignSelf: 'flex-start',
    maxWidth: '92%',
    marginTop: 3,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    backgroundColor: '#DDF5E9',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  costText: { color: '#175F52', fontWeight: '700' },
  footerRow: {
    marginTop: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  ratingRow: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 4 },
  whiteLabel: { color: '#FFFFFF', fontWeight: '700' },
  reviewText: { color: 'rgba(255,255,255,0.72)' },
  actions: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
});

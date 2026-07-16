import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, Avatar, Button, EmptyState, RatingStars, Screen, Segmented, TravelImage } from '@/components/ui';
import { ExpensesTab } from '@/features/trip/expenses-tab';
import { ItineraryTab } from '@/features/trip/itinerary-tab';
import { MapTab } from '@/features/trip/map-tab';
import { PhotosTab } from '@/features/trip/photos-tab';
import { formatCompactCount, formatDateRange, formatMoney, tripDurationDays } from '@/lib/format';
import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import { currentUserId, getTrip, getUser } from '@/mocks/data';

type Tab = 'itinerary' | 'map' | 'photos' | 'expenses';

export default function TripDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, gradient } = useTheme();
  const router = useRouter();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>('itinerary');
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const trip = getTrip(id);
  if (!trip) {
    return (
      <Screen showBack>
        <EmptyState icon="compass-outline" title={t('states.errorTitle')} body={t('states.errorBody')} />
      </Screen>
    );
  }

  const author = getUser(trip.authorId);
  const isOwn = trip.authorId === currentUserId;
  const days = tripDurationDays(trip.startDate, trip.endDate);
  const perPerson = trip.spentMinor > 0 ? Math.round(trip.spentMinor / trip.travelers) : 0;

  return (
    <View style={[styles.fill, { backgroundColor: colors.background }]}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + (isOwn ? spacing.xxl : 110) }}>
        {/* capa com botão de voltar */}
        <View>
          <TravelImage uri={trip.cover} alt={`${trip.destination} — ${trip.title}`} palette={1} style={styles.cover}>
            <LinearGradient
              colors={['rgba(2,10,18,0.04)', 'rgba(2,10,18,0.68)']}
              start={{ x: 0.5, y: 0.2 }}
              end={{ x: 0.5, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
          </TravelImage>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('common.back')}
            onPress={() => router.back()}
            style={[styles.backButton, { top: insets.top + spacing.sm, backgroundColor: colors.overlay }]}>
            <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
          </Pressable>
          <View style={[styles.coverBadge, { backgroundColor: colors.overlay }]}>
            <AppText variant="caption" style={styles.coverBadgeText}>
              {trip.countryFlag} {trip.destination}
            </AppText>
          </View>
        </View>

        <View style={styles.content}>
          {/* estado + visibilidade */}
          <View style={styles.badgeRow}>
            <View style={[styles.badge, { backgroundColor: colors.primarySoft }]}>
              <AppText variant="caption" tone="primary">
                {t(`trip.status.${trip.status}`)}
              </AppText>
            </View>
            <View style={[styles.badge, { backgroundColor: colors.surfaceAlt }]}>
              <AppText variant="caption" tone="muted">
                {t(`trip.visibility.${trip.visibility}`)}
              </AppText>
            </View>
            {trip.costVerified && (
              <LinearGradient
                colors={gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.badge, styles.verifiedBadge]}>
                <Ionicons name="checkmark-circle" size={12} color={colors.onPrimary} />
                <AppText variant="caption" tone="onPrimary">
                  {t('trip.verifiedCosts')}
                </AppText>
              </LinearGradient>
            )}
          </View>

          <AppText variant="title">{trip.title}</AppText>

          {/* atribuição da cópia */}
          {trip.copiedFrom && (
            <Pressable
              accessibilityRole="link"
              onPress={() => router.push(`/trip/${trip.copiedFrom!.tripId}`)}
              style={[styles.attribution, { backgroundColor: colors.surfaceAlt }]}>
              <Ionicons name="git-branch-outline" size={14} color={colors.textMuted} />
              <AppText variant="caption" tone="muted" style={styles.attributionText}>
                {t('trip.copiedFrom', { title: trip.copiedFrom.title, author: trip.copiedFrom.author })}
              </AppText>
            </Pressable>
          )}

          {/* autor */}
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push(`/user/${author.username}`)}
            style={styles.authorRow}>
            <Avatar uri={author.avatar} size={40} />
            <View style={styles.authorText}>
              <AppText variant="label">{author.name}</AppText>
              <AppText variant="caption" tone="muted">
                @{author.username}
              </AppText>
            </View>
            {!isOwn && (
              <AppText variant="label" tone="primary">
                {author.isFollowedByMe ? t('common.following') : t('common.follow')}
              </AppText>
            )}
          </Pressable>

          {/* meta */}
          <View style={styles.metaRow}>
            <AppText variant="caption" tone="muted">
              📅 {formatDateRange(trip.startDate, trip.endDate)} · {days} {t('common.days')} ·{' '}
              {t('common.travelers', { count: trip.travelers })}
            </AppText>
          </View>
          <View style={styles.badgeRow}>
            {trip.types.map((type) => (
              <View key={type} style={[styles.badge, { backgroundColor: colors.surfaceAlt }]}>
                <AppText variant="caption">{type}</AppText>
              </View>
            ))}
          </View>

          {/* avaliação + estatísticas */}
          {(trip.rating > 0 || trip.copies > 0) && (
            <View style={styles.statsRow}>
              <RatingStars rating={trip.rating} count={trip.ratingCount} />
              {trip.copies > 0 && (
                <AppText variant="caption" tone="muted">
                  · {t('trip.copies', { count: trip.copies })}
                </AppText>
              )}
            </View>
          )}

          <AppText tone="muted">{trip.description}</AppText>

          {/* custos resumidos */}
          {(perPerson > 0 || trip.budgetMinor > 0) && (
          <View
            style={[
              styles.costStrip,
              { backgroundColor: colors.surface, borderColor: colors.border, boxShadow: '0 12px 30px rgba(28,59,82,0.09)' },
            ]}>
              <View style={styles.costItem}>
                <AppText variant="caption" tone="muted">
                  {trip.spentMinor > 0 ? t('trip.realCost') : t('trip.budgetPlanned')}
                </AppText>
                <AppText variant="subheading">
                  {formatMoney(trip.spentMinor > 0 ? trip.spentMinor : trip.budgetMinor, trip.currency, { compact: true })}
                </AppText>
              </View>
              {perPerson > 0 && (
                <View style={styles.costItem}>
                  <AppText variant="caption" tone="muted">
                    {t('common.perPerson')}
                  </AppText>
                  <AppText variant="subheading">{formatMoney(perPerson, trip.currency, { compact: true })}</AppText>
                </View>
              )}
              {trip.spentMinor > 0 && (
                <View style={styles.costItem}>
                  <AppText variant="caption" tone="muted">
                    {t('common.perDay')}
                  </AppText>
                  <AppText variant="subheading">
                    {formatMoney(Math.round(trip.spentMinor / days), trip.currency, { compact: true })}
                  </AppText>
                </View>
              )}
            </View>
          )}

          {/* ações */}
          <View style={[styles.actionsRow, { borderColor: colors.border }]}>
            <ActionButton
              icon={liked ? 'heart' : 'heart-outline'}
              label={formatCompactCount(trip.likes + (liked ? 1 : 0))}
              color={liked ? colors.danger : colors.text}
              onPress={() => setLiked(!liked)}
            />
            <ActionButton
              icon="chatbubble-outline"
              label={String(trip.commentsCount)}
              color={colors.text}
              onPress={() => router.push(`/trip/${trip.id}/comments`)}
            />
            <ActionButton
              icon={saved ? 'bookmark' : 'bookmark-outline'}
              label={t('trip.favorite')}
              color={saved ? colors.primary : colors.text}
              onPress={() => setSaved(!saved)}
            />
            <ActionButton icon="share-outline" label={t('trip.share')} color={colors.text} />
          </View>

          {/* separadores de conteúdo */}
          <Segmented<Tab>
            options={[
              { value: 'itinerary', label: t('trip.itinerary') },
              { value: 'map', label: t('trip.map') },
              { value: 'photos', label: t('trip.memories') },
              { value: 'expenses', label: t('trip.expenses') },
            ]}
            value={tab}
            onChange={setTab}
          />

          <View style={styles.tabContent}>
            {tab === 'itinerary' && <ItineraryTab trip={trip} />}
            {tab === 'map' && <MapTab trip={trip} />}
            {tab === 'photos' && <PhotosTab trip={trip} />}
            {tab === 'expenses' && <ExpensesTab trip={trip} editable={isOwn} />}
          </View>
        </View>
      </ScrollView>
      {!isOwn && (
        <View
          style={[
            styles.stickyCta,
            { paddingBottom: insets.bottom + spacing.sm, backgroundColor: colors.background, borderTopColor: colors.border },
          ]}>
          <Button
            label={t('trip.copyAndCustomize')}
            icon="copy-outline"
            onPress={() => router.push(`/trip/${trip.id}/copy`)}
          />
        </View>
      )}
    </View>
  );
}

function ActionButton({
  icon,
  label,
  color,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  color: string;
  onPress?: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.action} hitSlop={4}>
      <Ionicons name={icon} size={22} color={color} />
      <AppText variant="caption" style={{ color }} numberOfLines={1}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  cover: { width: '100%', height: 238, borderRadius: 0 },
  backButton: {
    position: 'absolute',
    left: spacing.md,
    width: 40,
    height: 40,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverBadge: {
    position: 'absolute',
    left: spacing.md,
    bottom: spacing.md,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
  },
  coverBadgeText: { color: '#FFFFFF' },
  content: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, gap: spacing.md },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  badge: {
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  verifiedBadge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  attribution: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radius.md,
    padding: spacing.sm,
  },
  attributionText: { flex: 1 },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  authorText: { flex: 1, gap: 1 },
  metaRow: { flexDirection: 'row' },
  statsRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  costStrip: {
    flexDirection: 'row',
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    borderCurve: 'continuous',
  },
  costItem: { flex: 1, alignItems: 'center', gap: 2 },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: spacing.md,
    marginVertical: spacing.sm,
  },
  action: { alignItems: 'center', gap: 3, minWidth: 52 },
  tabContent: { marginTop: spacing.md },
  stickyCta: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
});

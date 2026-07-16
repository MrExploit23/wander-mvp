import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText, Chip, Screen, SectionHeader, TripCard } from '@/components/ui';
import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import { exploreTrips } from '@/mocks/data';

const tripTypes = ['Praia', 'Cultura', 'Aventura', 'Família', 'Romântica', 'Económica', 'Luxo'];

export default function Explore() {
  const { colors } = useTheme();
  const router = useRouter();
  const { t } = useTranslation();
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const all = exploreTrips();
  const filtered = selectedType ? all.filter((trip) => trip.types.includes(selectedType)) : all;
  const popular = [...all].sort((a, b) => b.likes - a.likes);
  const verified = all.filter((trip) => trip.costVerified);

  return (
    <Screen title={t('explore.title')}>
      {/* barra de pesquisa → modal de filtros */}
      <Pressable
        accessibilityRole="search"
        accessibilityLabel={t('explore.searchPlaceholder')}
        onPress={() => router.push('/search')}
        style={[
          styles.searchBar,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            boxShadow: '0 8px 22px rgba(25,54,78,0.08)',
          },
        ]}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <AppText tone="muted" style={styles.searchText}>
          {t('explore.searchPlaceholder')}
        </AppText>
        <Ionicons name="options-outline" size={20} color={colors.primary} />
      </Pressable>

      {/* tipos de viagem */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {tripTypes.map((type) => (
          <Chip
            key={type}
            label={type}
            selected={selectedType === type}
            onPress={() => setSelectedType(selectedType === type ? null : type)}
          />
        ))}
      </ScrollView>

      {selectedType ? (
        <View style={styles.list}>
          {filtered.length === 0 ? (
            <AppText tone="muted" style={styles.noResults}>
              {t('states.errorBody')}
            </AppText>
          ) : (
            filtered.map((trip) => <TripCard key={trip.id} trip={trip} />)
          )}
        </View>
      ) : (
        <>
          <SectionHeader title={t('explore.mostCopied')} actionLabel={t('common.seeAll')} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.carousel}>
            {popular.slice(0, 4).map((trip) => (
              <TripCard key={trip.id} trip={trip} compact />
            ))}
          </ScrollView>

          <SectionHeader title={t('explore.budgetFriendly')} actionLabel={t('common.seeAll')} />
          <View style={styles.list}>
            {verified.slice(0, 3).map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </View>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 48,
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    borderWidth: 1,
    paddingHorizontal: spacing.md,
  },
  searchText: { flex: 1 },
  chips: { gap: spacing.sm, paddingVertical: spacing.md },
  carousel: { gap: spacing.md, paddingRight: spacing.xl, paddingBottom: spacing.sm },
  list: { gap: spacing.lg },
  noResults: { textAlign: 'center', paddingVertical: spacing.xl },
});

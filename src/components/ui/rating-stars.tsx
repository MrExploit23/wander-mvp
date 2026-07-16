import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/lib/useTheme';

import { AppText } from './app-text';

interface RatingStarsProps {
  rating: number;
  count?: number;
  compact?: boolean;
}

export function RatingStars({ rating, count, compact }: RatingStarsProps) {
  const { colors } = useTheme();
  if (rating <= 0) return null;
  return (
    <View style={styles.row} accessibilityLabel={`${rating.toFixed(1)} em 5`}>
      <Ionicons name="star" size={compact ? 13 : 15} color={colors.star} />
      <AppText variant={compact ? 'caption' : 'label'}>{rating.toFixed(1)}</AppText>
      {count !== undefined && (
        <AppText variant="caption" tone="muted">
          ({count})
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 3 },
});

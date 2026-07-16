import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { radius, spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import type { MockPin } from '@/mocks/types';

import { AppText } from './app-text';

interface MapPlaceholderProps {
  pins: MockPin[];
  height?: number;
}

/**
 * Representação estática do mapa para o protótipo.
 * Na versão final é substituída por react-native-maps (ver docs/02).
 */
export function MapPlaceholder({ pins, height = 260 }: MapPlaceholderProps) {
  const { colors, scheme } = useTheme();
  const gridColor = scheme === 'dark' ? '#243748' : '#D8E6F0';
  const waterColor = scheme === 'dark' ? '#14212E' : '#E9F2F8';

  return (
    <View>
      <View style={[styles.map, { height, backgroundColor: waterColor, borderColor: colors.border }]}>
        {/* linhas de grelha a sugerir um mapa */}
        {[0.25, 0.5, 0.75].map((p) => (
          <View key={`h${p}`} style={[styles.gridH, { top: `${p * 100}%`, backgroundColor: gridColor }]} />
        ))}
        {[0.25, 0.5, 0.75].map((p) => (
          <View key={`v${p}`} style={[styles.gridV, { left: `${p * 100}%`, backgroundColor: gridColor }]} />
        ))}
        {pins.map((pin, index) => (
          <View
            key={pin.label}
            style={[styles.pin, { left: `${pin.x * 100}%`, top: `${pin.y * 100}%` }]}
            accessibilityLabel={pin.label}>
            <View style={[styles.pinCircle, { backgroundColor: colors.primary }]}>
              <AppText variant="caption" tone="onPrimary" style={styles.pinNumber}>
                {index + 1}
              </AppText>
            </View>
          </View>
        ))}
      </View>
      <PlaceholderNote />
    </View>
  );
}

function PlaceholderNote() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  return (
    <View style={styles.noteRow}>
      <Ionicons name="information-circle-outline" size={14} color={colors.textMuted} />
      <AppText variant="caption" tone="muted">
        {t('trip.mapPlaceholderNote')}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    borderRadius: radius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  gridH: { position: 'absolute', left: 0, right: 0, height: 1 },
  gridV: { position: 'absolute', top: 0, bottom: 0, width: 1 },
  pin: {
    position: 'absolute',
    transform: [{ translateX: -14 }, { translateY: -14 }],
  },
  pinCircle: {
    width: 28,
    height: 28,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  pinNumber: { fontWeight: '700' },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: spacing.sm,
  },
});

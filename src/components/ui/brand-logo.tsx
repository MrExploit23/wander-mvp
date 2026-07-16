import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { radius } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';

interface BrandLogoProps {
  size?: number;
}

/**
 * Marca da app: badge com o gradiente do logo (azul → turquesa) e o "W".
 * Quando o ficheiro do logo estiver em assets/images/, substituir por <Image>.
 */
export function BrandLogo({ size = 56 }: BrandLogoProps) {
  const { gradient } = useTheme();
  return (
    <LinearGradient
      colors={gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.badge, { width: size, height: size, borderRadius: size * 0.3 }]}>
      <Text
        accessibilityLabel="Wander"
        style={[styles.letter, { fontSize: size * 0.58, lineHeight: size * 0.72 }]}>
        W
      </Text>
      <View style={[styles.pinDot, { width: size * 0.11, height: size * 0.11, borderRadius: radius.full, right: size * 0.16, top: size * 0.2 }]} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  letter: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  // alusão ao pin de localização do logo
  pinDot: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    opacity: 0.9,
  },
});

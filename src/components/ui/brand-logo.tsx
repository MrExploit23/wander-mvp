import { StyleSheet, Text, View } from 'react-native';

import { brand, radius } from '@/lib/theme';

interface BrandLogoProps {
  size?: number;
}

/**
 * Marca da app: badge com o gradiente do logo (azul → turquesa) e o "W".
 * Quando o ficheiro do logo estiver em assets/images/, substituir por <Image>.
 */
export function BrandLogo({ size = 56 }: BrandLogoProps) {
  return (
    <View style={[styles.mark, { width: size, height: size }]}>
      <Text
        accessibilityLabel="Wander"
        style={[styles.letter, { fontSize: size * 0.8, lineHeight: size * 0.9, letterSpacing: size * -0.09 }]}>
        W
      </Text>
      <View
        style={[
          styles.accent,
          {
            width: size * 0.2,
            height: size * 0.1,
            borderRadius: radius.full,
            right: size * 0.02,
            top: size * 0.2,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  mark: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  letter: {
    color: brand.blue,
    fontWeight: '900',
  },
  accent: {
    position: 'absolute',
    backgroundColor: brand.teal,
    transform: [{ rotate: '-38deg' }],
  },
});

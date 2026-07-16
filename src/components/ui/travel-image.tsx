import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { radius } from '@/lib/theme';

const blurhash = 'L6PZfSi_.AyE_3t7t7R**0o#DgR4';

const fallbackPalettes = [
  ['#16314A', '#235A70', '#4BB9A8'],
  ['#36264D', '#74475E', '#D28A5C'],
  ['#173D3B', '#2D7161', '#A4C785'],
  ['#2D314D', '#536D93', '#D8A763'],
] as const;

interface TravelImageProps {
  uri: string;
  alt?: string;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  palette?: number;
}

export function TravelImage({ uri, alt = '', children, style, palette = 0 }: TravelImageProps) {
  const colors = fallbackPalettes[Math.abs(palette) % fallbackPalettes.length];

  return (
    <View style={[styles.container, style]}>
      <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
      <View style={styles.glow} />
      <Image
        source={{ uri }}
        placeholder={{ blurhash }}
        placeholderContentFit="cover"
        contentFit="cover"
        cachePolicy="memory-disk"
        transition={350}
        accessibilityLabel={alt}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    borderRadius: radius.lg,
    borderCurve: 'continuous',
  },
  glow: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.10)',
    right: -45,
    top: -65,
  },
});

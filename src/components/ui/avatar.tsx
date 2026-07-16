import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { radius } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';

interface AvatarProps {
  uri: string;
  size?: number;
}

export function Avatar({ uri, size = 40 }: AvatarProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { width: size, height: size, borderRadius: radius.full, backgroundColor: colors.primarySoft },
      ]}>
      <Ionicons name="person" size={size * 0.48} color={colors.primary} />
      <Image
        source={{ uri }}
        placeholder={{ blurhash: 'L5H2EC=PM+yV0g-mq.wG9c010J}I' }}
        cachePolicy="memory-disk"
        contentFit="cover"
        style={StyleSheet.absoluteFill}
        accessibilityLabel=""
        transition={180}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

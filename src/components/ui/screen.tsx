import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { spacing } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';

import { AppText } from './app-text';

interface ScreenProps {
  children: ReactNode;
  /** título do cabeçalho simples; omitir para ecrãs com cabeçalho próprio */
  title?: string;
  showBack?: boolean;
  headerRight?: ReactNode;
  scroll?: boolean;
  padded?: boolean;
  scrollKey?: string | number;
}

export function Screen({ children, title, showBack, headerRight, scroll = true, padded = true, scrollKey }: ScreenProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (scrollKey !== undefined) {
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    }
  }, [scrollKey]);

  const header =
    title !== undefined || showBack || headerRight ? (
      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        {showBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Voltar"
            onPress={() => router.back()}
            style={styles.iconButton}
            hitSlop={8}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </Pressable>
        ) : (
          <View style={styles.iconButton} />
        )}
        <AppText variant="heading" style={styles.headerTitle} numberOfLines={1}>
          {title ?? ''}
        </AppText>
        <View style={styles.iconButton}>{headerRight}</View>
      </View>
    ) : null;

  const content = scroll ? (
    <ScrollView
      key={scrollKey}
      ref={scrollRef}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[
        padded && styles.padded,
        { paddingBottom: insets.bottom + spacing.xxl, paddingTop: header ? spacing.md : insets.top + spacing.md },
      ]}
      showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.fill, padded && styles.padded, { paddingTop: header ? spacing.md : insets.top }]}>
      {children}
    </View>
  );

  return (
    <View style={[styles.fill, { backgroundColor: colors.background }]}>
      {header}
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  padded: { paddingHorizontal: spacing.lg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingBottom: spacing.sm,
  },
  headerTitle: { flex: 1, textAlign: 'center' },
  iconButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

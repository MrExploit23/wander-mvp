import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, Avatar, EmptyState, Screen } from '@/components/ui';
import { radius, spacing, typography } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import { currentUserId, getTrip, getUser } from '@/mocks/data';
import type { MockComment } from '@/mocks/types';

export default function Comments() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();

  const trip = getTrip(id);
  const [comments, setComments] = useState<MockComment[]>(trip?.comments ?? []);
  const [draft, setDraft] = useState('');

  const send = () => {
    const body = draft.trim();
    if (!body) return;
    setComments((prev) => [
      { id: `local-${Date.now()}`, authorId: currentUserId, body, ago: 'agora' },
      ...prev,
    ]);
    setDraft('');
  };

  return (
    <Screen title={t('trip.commentsTitle')} showBack scroll={false} padded={false}>
      <View style={styles.fill}>
        {comments.length === 0 ? (
          <EmptyState icon="chatbubbles-outline" title={t('trip.commentsTitle')} body={t('trip.commentPlaceholder')} />
        ) : (
          <View style={styles.list}>
            {comments.map((comment) => {
              const author = getUser(comment.authorId);
              return (
                <View key={comment.id} style={styles.commentRow}>
                  <Avatar uri={author.avatar} size={36} />
                  <View style={[styles.bubble, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <View style={styles.bubbleHeader}>
                      <AppText variant="label">{author.username}</AppText>
                      <AppText variant="caption" tone="muted">
                        {comment.ago}
                      </AppText>
                    </View>
                    <AppText>{comment.body}</AppText>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </View>

      <View
        style={[
          styles.composer,
          { borderColor: colors.border, backgroundColor: colors.surface, paddingBottom: insets.bottom + spacing.sm },
        ]}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder={t('trip.commentPlaceholder')}
          placeholderTextColor={colors.textMuted}
          accessibilityLabel={t('trip.commentPlaceholder')}
          style={[styles.input, typography.body, { backgroundColor: colors.surfaceAlt, color: colors.text }]}
          onSubmitEditing={send}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('common.save')}
          onPress={send}
          style={[styles.sendButton, { backgroundColor: colors.primary }]}>
          <Ionicons name="arrow-up" size={20} color={colors.onPrimary} />
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  list: { gap: spacing.md, paddingHorizontal: spacing.lg },
  commentRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' },
  bubble: {
    flex: 1,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    gap: 4,
  },
  bubbleHeader: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderTopWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  input: {
    flex: 1,
    minHeight: 44,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

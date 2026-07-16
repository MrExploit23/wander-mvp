import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { EmptyState, Screen } from '@/components/ui';

export default function NotFound() {
  const router = useRouter();
  const { t } = useTranslation();
  return (
    <Screen showBack>
      <EmptyState
        icon="compass-outline"
        title={t('states.errorTitle')}
        body={t('states.errorBody')}
        actionLabel={t('common.back')}
        onAction={() => router.back()}
      />
    </Screen>
  );
}

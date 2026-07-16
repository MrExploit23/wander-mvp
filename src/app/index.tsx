import { Redirect } from 'expo-router';

import { usePreferences } from '@/stores/preferences';

export default function Index() {
  const signedIn = usePreferences((s) => s.signedIn);
  return <Redirect href={signedIn ? '/(tabs)' : '/(auth)/welcome'} />;
}

import { Alert } from 'react-native';

export const formatTimestamp = (value: number) =>
  new Date(value).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

export async function runWithAlert(action: () => Promise<void>) {
  try {
    await action();
  } catch (error) {
    Alert.alert('Action failed', error instanceof Error ? error.message : 'Unknown error');
  }
}

import { StyleSheet, View, type ViewStyle } from 'react-native';

import { ThemedText } from './themed-text';

import { Spacing } from '@/constants/theme';
import type { TaskStatus } from '@/store/types';

const COLORS: Record<TaskStatus, { bg: string; fg: string; label: string }> = {
  pending: { bg: '#FFF4D6', fg: '#7A5300', label: 'Pending' },
  completed: { bg: '#DCF5E2', fg: '#1B6B33', label: 'Completed' },
};

export function StatusPill({ status, style }: { status: TaskStatus; style?: ViewStyle }) {
  const c = COLORS[status];
  return (
    <View style={[styles.pill, { backgroundColor: c.bg }, style]}>
      <ThemedText type="small" style={{ color: c.fg }}>
        {c.label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.two,
    paddingVertical: 2,
    borderRadius: Spacing.three,
  },
});

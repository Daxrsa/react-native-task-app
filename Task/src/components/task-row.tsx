import { Pressable, StyleSheet, View } from 'react-native';

import { StatusPill } from './status-pill';
import { ThemedText } from './themed-text';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Task } from '@/store/types';

export type TaskRowProps = {
  task: Task;
  onPress: () => void;
  onToggle: () => void;
};

export function TaskRow({ task, onPress, onToggle }: TaskRowProps) {
  const theme = useTheme();
  const isDone = task.status === 'completed';

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Open task ${task.title}`}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: theme.backgroundElement },
        pressed && styles.pressed,
      ]}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: isDone }}
        accessibilityLabel={isDone ? 'Mark as not completed' : 'Mark as completed'}
        onPress={onToggle}
        hitSlop={10}
        style={[
          styles.checkbox,
          {
            borderColor: isDone ? '#1B6B33' : theme.textSecondary,
            backgroundColor: isDone ? '#1B6B33' : 'transparent',
          },
        ]}>
        {isDone ? <ThemedText style={styles.check}>✓</ThemedText> : null}
      </Pressable>

      <View style={styles.body}>
        <ThemedText
          type="default"
          numberOfLines={1}
          style={[isDone && styles.strike, { fontWeight: '600' }]}>
          {task.title}
        </ThemedText>
        {task.description ? (
          <ThemedText
            type="small"
            themeColor="textSecondary"
            numberOfLines={2}
            style={isDone && styles.strike}>
            {task.description}
          </ThemedText>
        ) : null}
        <View style={styles.meta}>
          <StatusPill status={task.status} />
          <ThemedText type="small" themeColor="textSecondary">
            {formatDate(task.createdAt)}
          </ThemedText>
        </View>
      </View>
    </Pressable>
  );
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.three,
    alignItems: 'flex-start',
  },
  pressed: {
    opacity: 0.85,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  check: {
    color: '#ffffff',
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '700',
  },
  body: {
    flex: 1,
    gap: Spacing.one,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  strike: {
    textDecorationLine: 'line-through',
    opacity: 0.7,
  },
});

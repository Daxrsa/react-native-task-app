import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/empty-state';
import { PrimaryButton } from '@/components/primary-button';
import { StatusPill } from '@/components/status-pill';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTasks } from '@/store/tasks';

export default function TaskDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTask, toggleStatus, deleteTask } = useTasks();
  const task = id ? getTask(id) : undefined;

  if (!task) {
    return (
      <ThemedView style={styles.container}>
        <Stack.Screen options={{ title: 'Task' }} />
        <EmptyState
          title="Task not found"
          description="It may have been deleted."
        />
        <View style={styles.notFoundActions}>
          <PrimaryButton
            variant="secondary"
            label="Back to tasks"
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          />
        </View>
      </ThemedView>
    );
  }

  const confirmDelete = () => {
    const onConfirm = () => {
      deleteTask(task.id);
      if (router.canGoBack()) router.back();
      else router.replace('/');
    };

    if (Platform.OS === 'web') {
      // RN Alert is no-op on web; fall back to confirm.
      if (typeof window !== 'undefined' && window.confirm('Delete this task?')) onConfirm();
      return;
    }

    Alert.alert('Delete task?', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: onConfirm },
    ]);
  };

  const isDone = task.status === 'completed';

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen options={{ title: 'Task' }} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <StatusPill status={task.status} />
          <ThemedText type="title" style={styles.title}>
            {task.title}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Created {formatDateTime(task.createdAt)}
          </ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText type="smallBold">Description</ThemedText>
          {task.description ? (
            <ThemedText style={styles.description}>{task.description}</ThemedText>
          ) : (
            <ThemedText themeColor="textSecondary">No description.</ThemedText>
          )}
        </View>

        <View style={styles.actions}>
          <PrimaryButton
            label={isDone ? 'Mark as not completed' : 'Mark as completed'}
            onPress={() => toggleStatus(task.id)}
          />
          <Pressable
            onPress={confirmDelete}
            accessibilityRole="button"
            style={({ pressed }) => [styles.deleteBtn, pressed && styles.pressed]}>
            <ThemedText type="smallBold" style={{ color: '#e5484d' }}>
              Delete task
            </ThemedText>
          </Pressable>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    padding: Spacing.three,
    gap: Spacing.four,
    maxWidth: MaxContentWidth,
    width: '100%',
    alignSelf: 'center',
  },
  header: {
    gap: Spacing.two,
  },
  title: {
    fontSize: 32,
    lineHeight: 38,
  },
  section: {
    gap: Spacing.two,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
  actions: {
    gap: Spacing.two,
    paddingTop: Spacing.two,
  },
  deleteBtn: {
    paddingVertical: Spacing.two + 2,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  notFoundActions: {
    paddingHorizontal: Spacing.four,
  },
});

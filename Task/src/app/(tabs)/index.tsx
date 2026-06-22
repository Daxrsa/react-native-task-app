import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { FilterChips } from '@/components/filter-chips';
import { TaskRow } from '@/components/task-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedTextInput } from '@/components/themed-text-input';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTasks } from '@/store/tasks';
import type { StatusFilter } from '@/store/types';

export default function TasksScreen() {
  const router = useRouter();
  const { tasks, loaded, toggleStatus } = useTasks();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tasks.filter((t) => {
      if (filter !== 'all' && t.status !== filter) return false;
      if (q && !t.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [tasks, query, filter]);

  const counts = useMemo(
    () => ({
      pending: tasks.filter((t) => t.status === 'pending').length,
      completed: tasks.filter((t) => t.status === 'completed').length,
    }),
    [tasks],
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.header}>
          <ThemedText type="title" style={styles.title}>
            Tasks
          </ThemedText>
          <ThemedText themeColor="textSecondary">
            {counts.pending} pending · {counts.completed} done
          </ThemedText>
        </View>

        <View style={styles.controls}>
          <ThemedTextInput
            placeholder="Search by title"
            value={query}
            onChangeText={setQuery}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
          />
          <FilterChips value={filter} onChange={setFilter} />
        </View>

        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={Separator}
          renderItem={({ item }) => (
            <TaskRow
              task={item}
              onPress={() => router.push({ pathname: '/task/[id]', params: { id: item.id } })}
              onToggle={() => toggleStatus(item.id)}
            />
          )}
          ListEmptyComponent={
            loaded ? (
              <EmptyState
                icon={tasks.length === 0 ? '✦' : '⌕'}
                title={tasks.length === 0 ? 'No tasks yet' : 'Nothing matches'}
                description={
                  tasks.length === 0
                    ? 'Tap the + button to add your first task, or grab an idea from the Ideas tab.'
                    : 'Try a different search or filter.'
                }
              />
            ) : null
          }
        />

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add new task"
          onPress={() => router.push('/task/new')}
          style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}>
          <ThemedText style={styles.fabPlus}>+</ThemedText>
        </Pressable>
      </SafeAreaView>
    </ThemedView>
  );
}

function Separator() {
  return <View style={{ height: Spacing.two }} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.three,
  },
  header: {
    paddingTop: Spacing.three,
    paddingBottom: Spacing.two,
    gap: Spacing.one,
  },
  title: {
    fontSize: 36,
    lineHeight: 40,
  },
  controls: {
    gap: Spacing.two,
    paddingBottom: Spacing.three,
  },
  listContent: {
    paddingBottom: BottomTabInset + Spacing.six,
    flexGrow: 1,
  },
  fab: {
    position: 'absolute',
    right: Spacing.four,
    bottom: BottomTabInset + Spacing.three,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3c87f7',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 6,
  },
  fabPressed: {
    opacity: 0.85,
  },
  fabPlus: {
    color: '#ffffff',
    fontSize: 28,
    lineHeight: 30,
    fontWeight: '600',
  },
});

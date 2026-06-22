import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { fetchSuggestions, type Suggestion } from '@/api/suggestions';
import { EmptyState } from '@/components/empty-state';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTasks } from '@/store/tasks';

export default function InspirationScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { addTask } = useTasks();
  const [items, setItems] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());

  const load = useCallback(async (signal?: AbortSignal) => {
    setError(null);
    try {
      const data = await fetchSuggestions(20, signal);
      setItems(data);
    } catch (e: unknown) {
      if ((e as { name?: string }).name === 'AbortError') return;
      setError(e instanceof Error ? e.message : 'Failed to load ideas');
    }
  }, []);

  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    load(ctrl.signal).finally(() => setLoading(false));
    return () => ctrl.abort();
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  const handleAdd = useCallback(
    (s: Suggestion) => {
      addTask({ title: s.todo, description: 'Added from Ideas' });
      setAddedIds((prev) => {
        const next = new Set(prev);
        next.add(s.id);
        return next;
      });
    },
    [addTask],
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.header}>
          <ThemedText type="title" style={styles.title}>
            Ideas
          </ThemedText>
          <ThemedText themeColor="textSecondary">
            Stuck for ideas? Pull a real-world todo from the cloud.
          </ThemedText>
        </View>

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator />
          </View>
        ) : error ? (
          <View style={styles.center}>
            <EmptyState
              icon="!"
              title="Couldn't load ideas"
              description={error}
            />
            <View style={{ width: 220 }}>
              <PrimaryButton label="Try again" onPress={onRefresh} />
            </View>
          </View>
        ) : (
          <FlatList
            data={items}
            keyExtractor={(item) => String(item.id)}
            onRefresh={onRefresh}
            refreshing={refreshing}
            contentContainerStyle={styles.listContent}
            ItemSeparatorComponent={() => <View style={{ height: Spacing.two }} />}
            renderItem={({ item }) => {
              const added = addedIds.has(item.id);
              return (
                <ThemedView type="backgroundElement" style={styles.card}>
                  <ThemedText style={styles.cardText}>{item.todo}</ThemedText>
                  <View style={styles.cardActions}>
                    <Pressable
                      onPress={() => handleAdd(item)}
                      disabled={added}
                      accessibilityRole="button"
                      style={({ pressed }) => [
                        styles.addBtn,
                        {
                          backgroundColor: added ? theme.backgroundSelected : '#3c87f7',
                        },
                        pressed && !added && styles.pressed,
                      ]}>
                      <ThemedText
                        type="smallBold"
                        style={{ color: added ? theme.textSecondary : '#ffffff' }}>
                        {added ? 'Added' : '+ Add task'}
                      </ThemedText>
                    </Pressable>
                  </View>
                </ThemedView>
              );
            }}
            ListEmptyComponent={
              <EmptyState title="No ideas right now" description="Pull down to try again." />
            }
            ListFooterComponent={
              addedIds.size > 0 ? (
                <View style={styles.footer}>
                  <PrimaryButton
                    variant="secondary"
                    label="Go to my tasks"
                    onPress={() => router.push('/')}
                  />
                </View>
              ) : null
            }
          />
        )}
      </SafeAreaView>
    </ThemedView>
  );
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
    paddingBottom: Spacing.three,
    gap: Spacing.one,
  },
  title: {
    fontSize: 36,
    lineHeight: 40,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
  },
  listContent: {
    paddingBottom: BottomTabInset + Spacing.four,
    flexGrow: 1,
  },
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two,
  },
  cardText: {
    fontSize: 16,
    lineHeight: 22,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  addBtn: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one + 2,
    borderRadius: Spacing.three,
  },
  pressed: {
    opacity: 0.85,
  },
  footer: {
    paddingTop: Spacing.three,
  },
});

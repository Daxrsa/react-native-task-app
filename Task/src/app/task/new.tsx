import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native';

import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedTextInput } from '@/components/themed-text-input';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTasks } from '@/store/tasks';

const TITLE_MAX = 100;
const DESCRIPTION_MAX = 500;

export default function NewTaskScreen() {
  const router = useRouter();
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const titleError = validateTitle(title);
  const descriptionError = validateDescription(description);
  const showTitleError = submitted && titleError;
  const showDescriptionError = submitted && descriptionError;

  const onSubmit = () => {
    setSubmitted(true);
    if (titleError || descriptionError) return;
    addTask({ title, description });
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen options={{ title: 'New Task', presentation: 'modal' }} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled">
          <View style={styles.field}>
            <ThemedText type="smallBold">Title</ThemedText>
            <ThemedTextInput
              value={title}
              onChangeText={setTitle}
              placeholder="e.g. Buy groceries"
              maxLength={TITLE_MAX}
              autoFocus
              returnKeyType="next"
              invalid={!!showTitleError}
            />
            <Hint
              error={showTitleError ? titleError : undefined}
              meta={`${title.length}/${TITLE_MAX}`}
            />
          </View>

          <View style={styles.field}>
            <ThemedText type="smallBold">Description</ThemedText>
            <ThemedTextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Optional details"
              maxLength={DESCRIPTION_MAX}
              multiline
              style={styles.multiline}
              invalid={!!showDescriptionError}
            />
            <Hint
              error={showDescriptionError ? descriptionError : undefined}
              meta={`${description.length}/${DESCRIPTION_MAX}`}
            />
          </View>

          <View style={styles.actions}>
            <PrimaryButton label="Create task" onPress={onSubmit} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

function Hint({ error, meta }: { error?: string | null; meta?: string }) {
  return (
    <View style={styles.hintRow}>
      <ThemedText type="small" style={{ color: error ? '#e5484d' : 'transparent' }}>
        {error ?? ' '}
      </ThemedText>
      {meta ? (
        <ThemedText type="small" themeColor="textSecondary">
          {meta}
        </ThemedText>
      ) : null}
    </View>
  );
}

function validateTitle(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return 'Title is required';
  if (trimmed.length < 2) return 'Title must be at least 2 characters';
  if (trimmed.length > TITLE_MAX) return `Title must be ${TITLE_MAX} characters or fewer`;
  return null;
}

function validateDescription(value: string): string | null {
  if (value.length > DESCRIPTION_MAX) return `Description must be ${DESCRIPTION_MAX} characters or fewer`;
  return null;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    padding: Spacing.three,
    gap: Spacing.three,
    maxWidth: MaxContentWidth,
    width: '100%',
    alignSelf: 'center',
  },
  field: {
    gap: Spacing.one,
  },
  multiline: {
    minHeight: 120,
    textAlignVertical: 'top',
    paddingTop: Spacing.two + 2,
  },
  hintRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actions: {
    paddingTop: Spacing.two,
  },
});

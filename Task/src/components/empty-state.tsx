import { StyleSheet, View, type ViewProps } from 'react-native';

import { ThemedText } from './themed-text';

import { Spacing } from '@/constants/theme';

export type EmptyStateProps = ViewProps & {
  title: string;
  description?: string;
  icon?: string;
};

export function EmptyState({ title, description, icon = '✦', style, ...rest }: EmptyStateProps) {
  return (
    <View style={[styles.container, style]} {...rest}>
      <ThemedText style={styles.icon} themeColor="textSecondary">
        {icon}
      </ThemedText>
      <ThemedText type="subtitle" style={styles.title}>
        {title}
      </ThemedText>
      {description ? (
        <ThemedText themeColor="textSecondary" style={styles.description}>
          {description}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
  },
  icon: {
    fontSize: 40,
    lineHeight: 48,
  },
  title: {
    textAlign: 'center',
    fontSize: 22,
    lineHeight: 28,
  },
  description: {
    textAlign: 'center',
  },
});

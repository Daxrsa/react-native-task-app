import { ActivityIndicator, Pressable, StyleSheet, View, type PressableProps } from 'react-native';

import { ThemedText } from './themed-text';

import { Spacing } from '@/constants/theme';

export const PrimaryButtonColor = '#3c87f7';

export type PrimaryButtonProps = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: 'primary' | 'secondary' | 'danger';
  loading?: boolean;
};

export function PrimaryButton({
  label,
  variant = 'primary',
  loading,
  disabled,
  style,
  ...rest
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading;
  const palette = variantPalette(variant);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!isDisabled, busy: !!loading }}
      disabled={isDisabled}
      style={(state) => [
        styles.base,
        { backgroundColor: palette.bg },
        isDisabled && styles.disabled,
        state.pressed && !isDisabled && styles.pressed,
        typeof style === 'function' ? style(state) : style,
      ]}
      {...rest}>
      <View style={styles.row}>
        {loading ? (
          <ActivityIndicator color={palette.fg} />
        ) : (
          <ThemedText style={{ color: palette.fg }} type="smallBold">
            {label}
          </ThemedText>
        )}
      </View>
    </Pressable>
  );
}

function variantPalette(variant: PrimaryButtonProps['variant']) {
  switch (variant) {
    case 'danger':
      return { bg: '#e5484d', fg: '#ffffff' };
    case 'secondary':
      return { bg: 'transparent', fg: PrimaryButtonColor };
    case 'primary':
    default:
      return { bg: PrimaryButtonColor, fg: '#ffffff' };
  }
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Spacing.three,
    paddingVertical: Spacing.two + 2,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.85,
  },
});

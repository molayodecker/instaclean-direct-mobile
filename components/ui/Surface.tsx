import { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { theme } from '@/constants/theme';

type SurfaceProps = {
  children: ReactNode;
  style?: ViewStyle;
  padded?: boolean;
};

/** Grouped content block — flat surface, no heavy border. */
export function Surface({ children, style, padded = true }: SurfaceProps) {
  return <View style={[styles.base, padded && styles.padded, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    overflow: 'hidden',
  },
  padded: {
    padding: theme.spacing.lg,
  },
});
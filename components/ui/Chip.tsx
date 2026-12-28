import { Pressable, StyleSheet, Text } from 'react-native';
import { theme } from '@/constants/theme';

type ChipProps = {
  label: string;
  active?: boolean;
  onPress?: () => void;
};

export function Chip({ label, active, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        active && styles.active,
        pressed && { opacity: 0.9 },
      ]}>
      <Text style={[styles.text, active && styles.activeText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.chipInactive,
    marginRight: theme.spacing.sm,
  },
  active: {
    backgroundColor: theme.colors.text,
  },
  text: {
    color: theme.colors.textMuted,
    fontSize: 13,
    fontWeight: '500',
  },
  activeText: {
    color: theme.colors.accentText,
    fontWeight: '600',
  },
});
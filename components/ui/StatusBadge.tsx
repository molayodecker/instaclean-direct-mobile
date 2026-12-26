import { StyleSheet, Text, View } from 'react-native';
import { theme } from '@/constants/theme';

export type BadgeTone = 'success' | 'warning' | 'muted' | 'danger' | 'info';

const tones: Record<BadgeTone, { bg: string; text: string }> = {
  success: { bg: theme.colors.successMuted, text: theme.colors.success },
  warning: { bg: theme.colors.warningMuted, text: theme.colors.warning },
  muted: { bg: theme.colors.borderMuted, text: theme.colors.textMuted },
  danger: { bg: theme.colors.dangerMuted, text: theme.colors.danger },
  info: { bg: theme.colors.infoMuted, text: theme.colors.info },
};

type StatusBadgeProps = {
  label: string;
  tone?: BadgeTone;
};

export function StatusBadge({ label, tone = 'muted' }: StatusBadgeProps) {
  const colors = tones[tone];
  return (
    <View style={[styles.badge, { backgroundColor: colors.bg }]}>
      <Text style={[styles.text, { color: colors.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.radius.sm,
  },
  text: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
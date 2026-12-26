import { Pressable, StyleSheet } from 'react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import type { AppIconName } from '@/constants/appIcons';
import { theme } from '@/constants/theme';

type IconButtonProps = {
  name: AppIconName;
  onPress?: () => void;
};

export function IconButton({ name, onPress }: IconButtonProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.btn, pressed && { opacity: 0.65 }]}>
      <AppIcon name={name} size={22} color={theme.colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
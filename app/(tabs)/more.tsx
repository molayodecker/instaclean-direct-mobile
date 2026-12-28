import { AppIcon } from '@/components/ui/AppIcon';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader, ScreenHeaderActions } from '@/components/ui/ScreenHeader';
import { AppText } from '@/components/ui/Typography';
import { useAuth } from '@/context/AuthContext';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import type { MoreMenuItem } from '@/constants/moreMenu';
import { moreSections } from '@/constants/moreMenu';
import { moreMenuIconAccents } from '@/constants/moreMenuIconColors';
import { theme } from '@/constants/theme';

export default function MoreScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const { gridTileWidth, isTablet } = useResponsiveLayout();
  const tileWidth = gridTileWidth();

  return (
    <Screen>
      <ScreenHeader title="More" right={<ScreenHeaderActions icon="search" />} />

      <Pressable style={styles.profile} onPress={() => router.push('/settings')}>
        <View style={styles.avatar}>
          <AppText style={styles.avatarText}>{profileInitials(user?.name ?? user?.email)}</AppText>
        </View>
        <View style={styles.profileText}>
          <AppText variant="subtitle">{user?.name ?? user?.email ?? 'Team member'}</AppText>
          <AppText variant="caption">
            {[user?.admin ? 'Admin' : null, user?.reviewer ? 'Reviewer' : null].filter(Boolean).join(' · ') || 'Staff'}
            {user?.email ? ` · ${user.email}` : ''}
          </AppText>
        </View>
        <AppIcon name="chevron-forward" size={20} color={theme.colors.textDim} />
      </Pressable>

      {moreSections.map((section) => (
        <View key={section.title}>
          <AppText variant="section">{section.title}</AppText>
          <View style={styles.grid}>
            {section.items.map((item) => (
              <MoreMenuTile
                key={item.label}
                item={item}
                width={tileWidth}
                isTablet={isTablet}
                onPress={() => item.href && router.push(item.href)}
              />
            ))}
          </View>
        </View>
      ))}
    </Screen>
  );
}

function MoreMenuTile({
  item,
  width,
  isTablet,
  onPress,
}: {
  item: MoreMenuItem;
  width: number;
  isTablet: boolean;
  onPress: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const accent = moreMenuIconAccents[item.icon];

  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      style={({ pressed }) => [
        styles.tile,
        { width, minHeight: isTablet ? 96 : undefined },
        (pressed || hovered) && styles.tileActive,
      ]}>
      {({ pressed }) => {
        const active = pressed || hovered;
        return (
          <>
            <View
              style={[
                styles.tileIcon,
                active && { backgroundColor: accent.iconBg },
              ]}>
              <AppIcon
                name={item.icon}
                size={20}
                color={active ? accent.icon : theme.colors.textMuted}
              />
            </View>
            <AppText
              variant="caption"
              style={[styles.tileLabel, active && { color: accent.icon }]}>
              {item.label}
            </AppText>
          </>
        );
      }}
    </Pressable>
  );
}

function profileInitials(label?: string | null) {
  if (!label) return '?';
  const parts = label.includes('@') ? [label.split('@')[0]] : label.split(/\s+/);
  return (
    parts
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? '')
      .join('') || '?'
  );
}

const styles = StyleSheet.create({
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: theme.colors.accentText, fontWeight: '700', fontSize: 16 },
  profileText: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
  tile: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    alignItems: 'flex-start',
  },
  tileActive: {
    backgroundColor: theme.colors.backgroundElevated,
  },
  tileIcon: {
    width: 32,
    height: 32,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.chipInactive,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.sm,
  },
  tileLabel: { fontSize: 12, lineHeight: 16 },
});

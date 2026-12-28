import { AppIcon } from '@/components/ui/AppIcon';
import { Tabs } from 'expo-router';
import { Platform, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { theme } from '@/constants/theme';

const ANDROID_TAB_BOTTOM_PADDING = 14;

export default function TabLayout() {
  const { isTablet } = useResponsiveLayout();
  const insets = useSafeAreaInsets();
  const bottomPadding =
    Platform.OS === 'android'
      ? Math.max(insets.bottom, ANDROID_TAB_BOTTOM_PADDING)
      : insets.bottom;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.tabBar,
          borderTopColor: theme.colors.borderMuted,
          borderTopWidth: Platform.OS === 'ios' ? StyleSheet.hairlineWidth : 1,
          paddingTop: Platform.OS === 'android' ? 10 : 8,
          paddingBottom: bottomPadding,
          paddingHorizontal: isTablet ? 12 : 0,
        },
        tabBarItemStyle: {
          paddingVertical: Platform.OS === 'android' ? 2 : 0,
        },
        tabBarActiveTintColor: theme.colors.tabActive,
        tabBarInactiveTintColor: theme.colors.tabInactive,
        tabBarLabelStyle: {
          fontSize: isTablet ? 10 : 9,
          fontWeight: '500',
          marginTop: Platform.OS === 'android' ? 2 : 0,
          marginBottom: Platform.OS === 'android' ? 2 : 0,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <AppIcon name="home" size={size ?? 24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="bookings"
        options={{
          title: 'Booking',
          tabBarIcon: ({ color, size }) => <AppIcon name="calendar" size={size ?? 24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="billing"
        options={{
          title: 'Billing',
          tabBarIcon: ({ color, size }) => <AppIcon name="dollar" size={size ?? 24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="contracts"
        options={{
          title: 'Contract',
          tabBarIcon: ({ color, size }) => <AppIcon name="suitcase" size={size ?? 24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="inbox"
        options={{
          title: 'Inbox',
          tabBarIcon: ({ color, size }) => <AppIcon name="chat" size={size ?? 24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: 'More',
          tabBarIcon: ({ color, size }) => <AppIcon name="grid" size={size ?? 24} color={color} />,
        }}
      />
    </Tabs>
  );
}
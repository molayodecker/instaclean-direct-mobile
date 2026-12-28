import type { AppIconName } from '@/constants/appIcons';
import type { Href } from 'expo-router';

export type MoreMenuItem = {
  label: string;
  icon: AppIconName;
  href?: Href;
};

export type MoreMenuSection = {
  title: string;
  items: MoreMenuItem[];
};

/** Static navigation only — every linked screen loads data from Mithril. */
export const moreSections: MoreMenuSection[] = [
  {
    title: 'OPERATIONS',
    items: [
      { label: 'Bookings', icon: 'calendar', href: '/(tabs)/bookings' },
      { label: 'Concierge', icon: 'bolt', href: '/concierge' },
      { label: 'New booking', icon: 'add-circle', href: '/assisted-booking' },
      { label: 'WhatsApp', icon: 'whatsapp', href: '/whatsapp' },
      { label: 'Live jobs', icon: 'radio', href: '/live' },
      { label: 'Dispatch map', icon: 'map', href: '/dispatch-map' },
      { label: 'Placements', icon: 'home', href: '/placements' },
    ],
  },
  {
    title: 'PEOPLE',
    items: [
      { label: 'Customers', icon: 'users', href: '/customers' },
      { label: 'Customer trust', icon: 'shield', href: '/customer-trust' },
      { label: 'Workers', icon: 'wrench', href: '/workers' },
      { label: 'Worker health', icon: 'heart', href: '/worker-health' },
      { label: 'Reviews', icon: 'star', href: '/reviews' },
    ],
  },
  {
    title: 'MONEY & GROWTH',
    items: [
      { label: 'Payments & payouts', icon: 'dollar', href: '/payouts' },
      { label: 'Billing', icon: 'document-text', href: '/(tabs)/billing' },
      { label: 'Contracts', icon: 'suitcase', href: '/(tabs)/contracts' },
      { label: 'Worker loans', icon: 'wallet', href: '/finance/loans' },
      { label: 'Services & pricing', icon: 'tag-price', href: '/services' },
      { label: 'Promo codes', icon: 'ticket', href: '/promo-codes' },
      { label: 'Service areas', icon: 'map-point', href: '/service-areas' },
      { label: 'Reports', icon: 'chart', href: '/reports' },
    ],
  },
  {
    title: 'ADMIN',
    items: [
      { label: 'Team & roles', icon: 'user-circle', href: '/team' },
      { label: 'Notifications', icon: 'bell', href: '/notifications' },
      { label: 'Merge accounts', icon: 'merge', href: '/users/merge' },
      { label: 'App update policy', icon: 'smartphone', href: '/app-update-policy' },
      { label: 'Settings', icon: 'settings', href: '/settings' },
    ],
  },
];
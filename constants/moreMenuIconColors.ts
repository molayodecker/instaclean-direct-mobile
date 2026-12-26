import type { AppIconName } from '@/constants/appIcons';
import { theme } from '@/constants/theme';

export type MoreMenuIconAccent = {
  icon: string;
  iconBg: string;
};

/** Distinct accent when a More menu tile is pressed or hovered. */
export const moreMenuIconAccents: Record<AppIconName, MoreMenuIconAccent> = {
  home: { icon: theme.colors.accent, iconBg: 'rgba(201, 162, 39, 0.16)' },
  calendar: { icon: theme.colors.info, iconBg: theme.colors.infoMuted },
  radio: { icon: '#A78BFA', iconBg: 'rgba(167, 139, 250, 0.16)' },
  chat: { icon: theme.colors.info, iconBg: theme.colors.infoMuted },
  grid: { icon: theme.colors.primary, iconBg: theme.colors.border },
  'chevron-forward': { icon: theme.colors.textMuted, iconBg: theme.colors.chipInactive },
  'chevron-back': { icon: theme.colors.textMuted, iconBg: theme.colors.chipInactive },
  search: { icon: theme.colors.primary, iconBg: theme.colors.border },
  refresh: { icon: theme.colors.info, iconBg: theme.colors.infoMuted },
  add: { icon: theme.colors.success, iconBg: theme.colors.successMuted },
  map: { icon: '#60A5FA', iconBg: 'rgba(96, 165, 250, 0.14)' },
  shuffle: { icon: theme.colors.warning, iconBg: theme.colors.warningMuted },
  alert: { icon: theme.colors.danger, iconBg: theme.colors.dangerMuted },
  eye: { icon: theme.colors.primary, iconBg: theme.colors.border },
  'eye-off': { icon: theme.colors.textMuted, iconBg: theme.colors.chipInactive },
  bolt: { icon: theme.colors.warning, iconBg: theme.colors.warningMuted },
  'add-circle': { icon: theme.colors.success, iconBg: theme.colors.successMuted },
  whatsapp: { icon: '#25D366', iconBg: 'rgba(37, 211, 102, 0.16)' },
  users: { icon: theme.colors.info, iconBg: theme.colors.infoMuted },
  shield: { icon: theme.colors.success, iconBg: theme.colors.successMuted },
  wrench: { icon: '#FDBA74', iconBg: 'rgba(253, 186, 116, 0.16)' },
  heart: { icon: '#F472B6', iconBg: 'rgba(244, 114, 182, 0.14)' },
  star: { icon: theme.colors.warning, iconBg: theme.colors.warningMuted },
  dollar: { icon: theme.colors.success, iconBg: theme.colors.successMuted },
  'document-text': { icon: '#93C5FD', iconBg: theme.colors.infoMuted },
  suitcase: { icon: '#C4B5FD', iconBg: 'rgba(196, 181, 253, 0.14)' },
  wallet: { icon: theme.colors.accent, iconBg: 'rgba(201, 162, 39, 0.16)' },
  'tag-price': { icon: '#FCD34D', iconBg: theme.colors.warningMuted },
  ticket: { icon: '#F9A8D4', iconBg: 'rgba(249, 168, 212, 0.14)' },
  'map-point': { icon: '#34D399', iconBg: theme.colors.successMuted },
  chart: { icon: '#67E8F9', iconBg: 'rgba(103, 232, 249, 0.12)' },
  'user-circle': { icon: theme.colors.info, iconBg: theme.colors.infoMuted },
  bell: { icon: theme.colors.warning, iconBg: theme.colors.warningMuted },
  merge: { icon: '#A5B4FC', iconBg: 'rgba(165, 180, 252, 0.14)' },
  smartphone: { icon: theme.colors.primary, iconBg: theme.colors.border },
  settings: { icon: theme.colors.primaryMuted, iconBg: theme.colors.border },
  logout: { icon: theme.colors.danger, iconBg: theme.colors.dangerMuted },
  sparkles: { icon: theme.colors.accent, iconBg: 'rgba(201, 162, 39, 0.16)' },
  'record-circle': { icon: theme.colors.danger, iconBg: theme.colors.dangerMuted },
};
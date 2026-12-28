import { Ionicons } from '@expo/vector-icons';
import type { IconProps } from '@solar-icons/react-native/lib/types';
import { AddCircleIcon } from '@solar-icons/react-native/linear/add-circle';
import { AddIcon } from '@solar-icons/react-native/linear/add';
import { AltArrowLeftIcon } from '@solar-icons/react-native/linear/alt-arrow-left';
import { AltArrowRightIcon } from '@solar-icons/react-native/linear/alt-arrow-right';
import { BellIcon } from '@solar-icons/react-native/linear/bell';
import { BoltIcon } from '@solar-icons/react-native/linear/bolt';
import { CalendarIcon } from '@solar-icons/react-native/linear/calendar';
import { ChartIcon } from '@solar-icons/react-native/linear/chart';
import { ChatRoundDotsIcon } from '@solar-icons/react-native/linear/chat-round-dots';
import { DangerCircleIcon } from '@solar-icons/react-native/linear/danger-circle';
import { DocumentTextIcon } from '@solar-icons/react-native/linear/document-text';
import { DollarIcon } from '@solar-icons/react-native/linear/dollar';
import { EyeClosedIcon } from '@solar-icons/react-native/linear/eye-closed';
import { EyeIcon } from '@solar-icons/react-native/linear/eye';
import { HeartIcon } from '@solar-icons/react-native/linear/heart';
import { HomeSmileIcon } from '@solar-icons/react-native/linear/home-smile';
import { LogoutIcon } from '@solar-icons/react-native/linear/logout';
import { MagnifierIcon } from '@solar-icons/react-native/linear/magnifier';
import { MapIcon } from '@solar-icons/react-native/linear/map';
import { MapPointIcon } from '@solar-icons/react-native/linear/map-point';
import { RadioIcon } from '@solar-icons/react-native/linear/radio';
import { RecordCircleIcon } from '@solar-icons/react-native/linear/record-circle';
import { RefreshIcon } from '@solar-icons/react-native/linear/refresh';
import { RoundTransferHorizontalIcon } from '@solar-icons/react-native/linear/round-transfer-horizontal';
import { SettingsIcon } from '@solar-icons/react-native/linear/settings';
import { ShieldIcon } from '@solar-icons/react-native/linear/shield';
import { ShuffleIcon } from '@solar-icons/react-native/linear/shuffle';
import { SmartphoneIcon } from '@solar-icons/react-native/linear/smartphone';
import { SparklesIcon } from '@solar-icons/react-native/linear/sparkles';
import { StarIcon } from '@solar-icons/react-native/linear/star';
import { SuitcaseLinesIcon } from '@solar-icons/react-native/linear/suitcase-lines';
import { TagPriceIcon } from '@solar-icons/react-native/linear/tag-price';
import { TicketIcon } from '@solar-icons/react-native/linear/ticket';
import { UserCircleIcon } from '@solar-icons/react-native/linear/user-circle';
import { UsersGroupRoundedIcon } from '@solar-icons/react-native/linear/users-group-rounded';
import { WalletIcon } from '@solar-icons/react-native/linear/wallet';
import { WidgetIcon } from '@solar-icons/react-native/linear/widget';
import { WrenchIcon } from '@solar-icons/react-native/linear/wrench';
import type { ComponentType } from 'react';
import type { ColorValue } from 'react-native';
import type { AppIconName } from '@/constants/appIcons';

const SOLAR_ICONS: Record<Exclude<AppIconName, 'whatsapp'>, ComponentType<IconProps>> = {
  home: HomeSmileIcon,
  calendar: CalendarIcon,
  radio: RadioIcon,
  chat: ChatRoundDotsIcon,
  grid: WidgetIcon,
  'chevron-forward': AltArrowRightIcon,
  'chevron-back': AltArrowLeftIcon,
  search: MagnifierIcon,
  refresh: RefreshIcon,
  add: AddIcon,
  map: MapIcon,
  shuffle: ShuffleIcon,
  alert: DangerCircleIcon,
  eye: EyeIcon,
  'eye-off': EyeClosedIcon,
  bolt: BoltIcon,
  'add-circle': AddCircleIcon,
  users: UsersGroupRoundedIcon,
  shield: ShieldIcon,
  wrench: WrenchIcon,
  heart: HeartIcon,
  star: StarIcon,
  dollar: DollarIcon,
  'document-text': DocumentTextIcon,
  suitcase: SuitcaseLinesIcon,
  wallet: WalletIcon,
  'tag-price': TagPriceIcon,
  ticket: TicketIcon,
  'map-point': MapPointIcon,
  chart: ChartIcon,
  'user-circle': UserCircleIcon,
  bell: BellIcon,
  merge: RoundTransferHorizontalIcon,
  smartphone: SmartphoneIcon,
  settings: SettingsIcon,
  logout: LogoutIcon,
  sparkles: SparklesIcon,
  'record-circle': RecordCircleIcon,
};

export type AppIconProps = {
  name: AppIconName;
  size?: number;
  color?: ColorValue;
};

export function AppIcon({ name, size = 24, color }: AppIconProps) {
  const resolvedColor = typeof color === 'string' ? color : undefined;

  if (name === 'whatsapp') {
    return <Ionicons name="logo-whatsapp" size={size} color={resolvedColor ?? color} />;
  }

  const Icon = SOLAR_ICONS[name];
  return <Icon size={size} color={resolvedColor} isolated strokeWidth={1.5} />;
}
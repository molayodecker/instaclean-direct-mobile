/** Operations admin — neutral dark UI (avoid heavy navy + gold “dashboard” chrome). */
export const theme = {
  colors: {
    background: '#111113',
    backgroundElevated: '#18181B',
    card: '#1C1C1F',
    cardBorder: 'rgba(255, 255, 255, 0.07)',
    border: 'rgba(255, 255, 255, 0.1)',
    borderMuted: 'rgba(255, 255, 255, 0.05)',
    text: '#FAFAFA',
    textMuted: '#A1A1AA',
    textDim: '#71717A',
    /** Brand gold — use sparingly (logo, one highlight stat). */
    accent: '#C9A227',
    accentText: '#141414',
    /** Interactive / links */
    primary: '#FAFAFA',
    primaryMuted: '#D4D4D8',
    success: '#4ADE80',
    successMuted: 'rgba(74, 222, 128, 0.14)',
    warning: '#FBBF24',
    warningMuted: 'rgba(251, 191, 36, 0.14)',
    danger: '#F87171',
    dangerMuted: 'rgba(248, 113, 113, 0.12)',
    info: '#93C5FD',
    infoMuted: 'rgba(147, 197, 253, 0.12)',
    chipInactive: '#27272A',
    inputBg: '#141416',
    tabBar: '#111113',
    tabActive: '#FAFAFA',
    tabInactive: '#71717A',
  },
  radius: {
    sm: 6,
    md: 10,
    lg: 12,
    xl: 16,
    pill: 999,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
  },
} as const;

export type Theme = typeof theme;
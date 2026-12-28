/** Shared breakpoints — width in logical pixels (portrait/landscape via useWindowDimensions). */
export const layout = {
  tabletMinWidth: 768,
  largeTabletMinWidth: 1024,
  /** Primary content column on iPad — same layout as phone, slightly wider */
  contentMaxWidth: 560,
  /** Large iPad (More grid, etc.) */
  wideContentMaxWidth: 600,
  /** Sign-in on phone */
  formMaxWidth: 440,
  /** Same layout as phone sign-in, scaled up on iPad */
  formMaxWidthTablet: 520,
  formMaxWidthLargeTablet: 560,
  /** WhatsApp thread reading width */
  chatMaxWidth: 640,
} as const;

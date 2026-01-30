/**
 * Splunk UI Design System Color Palette
 *
 * This color palette is inspired by Splunk's design language, featuring:
 * - Professional dark/light themes optimized for data-intensive applications
 * - Green accent colors reflecting Splunk's brand identity
 * - Comprehensive gray scale for enterprise UI hierarchy
 * - Semantic colors for status indicators and alerts
 *
 * Colors are organized following Splunk's Prisma design system patterns.
 */

// =============================================================================
// BRAND COLORS
// =============================================================================

export const splunkBrand = {
  /** Splunk primary green - used for primary actions and brand identity */
  green: '#65A637',
  /** Splunk light green - for hover states and highlights */
  greenLight: '#7BB647',
  /** Splunk dark green - for pressed states and emphasis */
  greenDark: '#4A8829',
  /** Splunk brand black */
  black: '#000000',
  /** Splunk white */
  white: '#FFFFFF',
} as const;

// =============================================================================
// GRAY SCALE - Prisma Design System
// =============================================================================

export const splunkGrays = {
  // Light theme grays (from lightest to darkest)
  gray25: '#FCFCFC',
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',
  gray950: '#030712',

  // Enterprise dark theme specific
  darkBg: '#171D21',
  darkBgElevated: '#1E262C',
  darkBgSurface: '#252F38',
  darkBgHover: '#2D3843',
  darkBorder: '#3C4A57',
  darkBorderSubtle: '#2D3843',
} as const;

// =============================================================================
// SEMANTIC COLORS - Status & Feedback
// =============================================================================

export const splunkSemanticLight = {
  // Success - Green tones
  success: '#059669',
  successLight: '#D1FAE5',
  successDark: '#047857',

  // Warning - Amber/Orange tones
  warning: '#D97706',
  warningLight: '#FEF3C7',
  warningDark: '#B45309',

  // Error - Red tones
  error: '#DC2626',
  errorLight: '#FEE2E2',
  errorDark: '#B91C1C',

  // Info - Blue tones
  info: '#2563EB',
  infoLight: '#DBEAFE',
  infoDark: '#1D4ED8',
} as const;

export const splunkSemanticDark = {
  // Success - Green tones (adjusted for dark backgrounds)
  success: '#10B981',
  successLight: '#064E3B',
  successDark: '#34D399',

  // Warning - Amber/Orange tones
  warning: '#F59E0B',
  warningLight: '#78350F',
  warningDark: '#FBBF24',

  // Error - Red tones
  error: '#EF4444',
  errorLight: '#7F1D1D',
  errorDark: '#F87171',

  // Info - Blue tones
  info: '#3B82F6',
  infoLight: '#1E3A8A',
  infoDark: '#60A5FA',
} as const;

// =============================================================================
// ACCENT COLORS - Data Visualization & Categories
// =============================================================================

export const splunkAccents = {
  // Primary accent palette for data visualization
  teal: '#14B8A6',
  cyan: '#06B6D4',
  sky: '#0EA5E9',
  blue: '#3B82F6',
  indigo: '#6366F1',
  violet: '#8B5CF6',
  purple: '#A855F7',
  fuchsia: '#D946EF',
  pink: '#EC4899',
  rose: '#F43F5E',
  orange: '#F97316',
  amber: '#F59E0B',
  lime: '#84CC16',
  emerald: '#10B981',
} as const;

// Categorical colors for charts and visualizations
export const splunkCategorical = [
  '#3B82F6', // Blue
  '#10B981', // Emerald
  '#F59E0B', // Amber
  '#EF4444', // Red
  '#8B5CF6', // Violet
  '#06B6D4', // Cyan
  '#F97316', // Orange
  '#EC4899', // Pink
  '#14B8A6', // Teal
  '#84CC16', // Lime
] as const;

// Sequential colors for heat maps and gradients
export const splunkSequential = {
  green: ['#D1FAE5', '#A7F3D0', '#6EE7B7', '#34D399', '#10B981', '#059669', '#047857', '#065F46', '#064E3B'],
  blue: ['#DBEAFE', '#BFDBFE', '#93C5FD', '#60A5FA', '#3B82F6', '#2563EB', '#1D4ED8', '#1E40AF', '#1E3A8A'],
  gray: ['#F9FAFB', '#F3F4F6', '#E5E7EB', '#D1D5DB', '#9CA3AF', '#6B7280', '#4B5563', '#374151', '#1F2937'],
} as const;

// Divergent colors for showing positive/negative values
export const splunkDivergent = {
  redGreen: ['#DC2626', '#EF4444', '#F87171', '#FCA5A5', '#E5E7EB', '#A7F3D0', '#6EE7B7', '#34D399', '#059669'],
  blueOrange: ['#1D4ED8', '#3B82F6', '#60A5FA', '#93C5FD', '#E5E7EB', '#FDBA74', '#FB923C', '#F97316', '#EA580C'],
} as const;

// =============================================================================
// NAVIGATION COLORS
// =============================================================================

export const splunkNavigationLight = {
  background: '#1F2937',
  indicator: '#65A637',
  color: '#E5E7EB',
  selectedColor: '#FFFFFF',
  navItem: {
    hoverBackground: '#374151',
  },
  submenu: {
    background: '#374151',
  },
} as const;

export const splunkNavigationDark = {
  background: '#0D1117',
  indicator: '#65A637',
  color: '#9CA3AF',
  selectedColor: '#FFFFFF',
  navItem: {
    hoverBackground: '#171D21',
  },
  submenu: {
    background: '#171D21',
  },
} as const;

// =============================================================================
// COMPLETE THEME PALETTES
// =============================================================================

export const splunkLightPalette = {
  type: 'light' as const,

  // Core colors
  primary: {
    main: splunkBrand.green,
    light: splunkBrand.greenLight,
    dark: splunkBrand.greenDark,
    contrastText: splunkBrand.white,
  },
  secondary: {
    main: splunkGrays.gray700,
    light: splunkGrays.gray500,
    dark: splunkGrays.gray900,
    contrastText: splunkBrand.white,
  },

  // Semantic colors
  error: {
    main: splunkSemanticLight.error,
    light: splunkSemanticLight.errorLight,
    dark: splunkSemanticLight.errorDark,
  },
  warning: {
    main: splunkSemanticLight.warning,
    light: splunkSemanticLight.warningLight,
    dark: splunkSemanticLight.warningDark,
  },
  info: {
    main: splunkSemanticLight.info,
    light: splunkSemanticLight.infoLight,
    dark: splunkSemanticLight.infoDark,
  },
  success: {
    main: splunkSemanticLight.success,
    light: splunkSemanticLight.successLight,
    dark: splunkSemanticLight.successDark,
  },

  // Backgrounds
  background: {
    default: splunkGrays.gray50,
    paper: splunkBrand.white,
  },

  // Text
  text: {
    primary: splunkGrays.gray900,
    secondary: splunkGrays.gray600,
    disabled: splunkGrays.gray400,
  },

  // Dividers and borders
  divider: splunkGrays.gray200,

  // Action colors
  action: {
    active: splunkGrays.gray600,
    hover: 'rgba(0, 0, 0, 0.04)',
    selected: 'rgba(101, 166, 55, 0.08)',
    disabled: splunkGrays.gray400,
    disabledBackground: splunkGrays.gray100,
  },

  // Backstage-specific
  navigation: splunkNavigationLight,
  banner: {
    info: splunkSemanticLight.info,
    error: splunkSemanticLight.error,
    warning: splunkSemanticLight.warning,
    text: splunkGrays.gray900,
    link: splunkBrand.green,
  },
  bursts: {
    fontColor: splunkBrand.white,
    slackChannelText: splunkGrays.gray700,
    backgroundColor: {
      default: splunkBrand.green,
    },
    gradient: {
      linear: `linear-gradient(135deg, ${splunkBrand.green} 0%, ${splunkBrand.greenDark} 100%)`,
    },
  },
  errorBackground: splunkSemanticLight.errorLight,
  warningBackground: splunkSemanticLight.warningLight,
  infoBackground: splunkSemanticLight.infoLight,
  status: {
    ok: splunkSemanticLight.success,
    warning: splunkSemanticLight.warning,
    error: splunkSemanticLight.error,
    running: splunkSemanticLight.info,
    pending: splunkGrays.gray400,
    aborted: splunkGrays.gray500,
  },
};

export const splunkDarkPalette = {
  type: 'dark' as const,

  // Core colors
  primary: {
    main: splunkBrand.green,
    light: splunkBrand.greenLight,
    dark: splunkBrand.greenDark,
    contrastText: splunkBrand.white,
  },
  secondary: {
    main: splunkGrays.gray300,
    light: splunkGrays.gray100,
    dark: splunkGrays.gray500,
    contrastText: splunkGrays.gray900,
  },

  // Semantic colors
  error: {
    main: splunkSemanticDark.error,
    light: splunkSemanticDark.errorLight,
    dark: splunkSemanticDark.errorDark,
  },
  warning: {
    main: splunkSemanticDark.warning,
    light: splunkSemanticDark.warningLight,
    dark: splunkSemanticDark.warningDark,
  },
  info: {
    main: splunkSemanticDark.info,
    light: splunkSemanticDark.infoLight,
    dark: splunkSemanticDark.infoDark,
  },
  success: {
    main: splunkSemanticDark.success,
    light: splunkSemanticDark.successLight,
    dark: splunkSemanticDark.successDark,
  },

  // Backgrounds
  background: {
    default: splunkGrays.darkBg,
    paper: splunkGrays.darkBgElevated,
  },

  // Text
  text: {
    primary: splunkGrays.gray100,
    secondary: splunkGrays.gray400,
    disabled: splunkGrays.gray600,
  },

  // Dividers and borders
  divider: splunkGrays.darkBorder,

  // Action colors
  action: {
    active: splunkGrays.gray300,
    hover: 'rgba(255, 255, 255, 0.08)',
    selected: 'rgba(101, 166, 55, 0.16)',
    disabled: splunkGrays.gray600,
    disabledBackground: splunkGrays.darkBgSurface,
  },

  // Backstage-specific
  navigation: splunkNavigationDark,
  banner: {
    info: splunkSemanticDark.info,
    error: splunkSemanticDark.error,
    warning: splunkSemanticDark.warning,
    text: splunkGrays.gray100,
    link: splunkBrand.greenLight,
  },
  bursts: {
    fontColor: splunkBrand.white,
    slackChannelText: splunkGrays.gray300,
    backgroundColor: {
      default: splunkBrand.greenDark,
    },
    gradient: {
      linear: `linear-gradient(135deg, ${splunkBrand.greenDark} 0%, ${splunkBrand.green} 100%)`,
    },
  },
  errorBackground: splunkSemanticDark.errorLight,
  warningBackground: splunkSemanticDark.warningLight,
  infoBackground: splunkSemanticDark.infoLight,
  status: {
    ok: splunkSemanticDark.success,
    warning: splunkSemanticDark.warning,
    error: splunkSemanticDark.error,
    running: splunkSemanticDark.info,
    pending: splunkGrays.gray500,
    aborted: splunkGrays.gray600,
  },
};

// =============================================================================
// EXPORTS
// =============================================================================

export const splunkColors = {
  brand: splunkBrand,
  grays: splunkGrays,
  semantic: {
    light: splunkSemanticLight,
    dark: splunkSemanticDark,
  },
  accents: splunkAccents,
  categorical: splunkCategorical,
  sequential: splunkSequential,
  divergent: splunkDivergent,
  navigation: {
    light: splunkNavigationLight,
    dark: splunkNavigationDark,
  },
  palettes: {
    light: splunkLightPalette,
    dark: splunkDarkPalette,
  },
} as const;

export default splunkColors;

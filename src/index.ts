/**
 * @backstage-community/theme-splunk
 *
 * A Spotify Backstage theme using Splunk UI design language and styles.
 *
 * This package provides complete light and dark themes that follow Splunk's
 * design language, including:
 * - Splunk brand colors (green accent, professional grays)
 * - Enterprise-optimized typography
 * - Component style overrides for Backstage and Material-UI
 * - Custom icons matching Splunk's visual identity
 * - Data visualization color palettes
 *
 * @example Basic Usage
 * ```tsx
 * import { createApp } from '@backstage/app-defaults';
 * import { UnifiedThemeProvider } from '@backstage/theme';
 * import { splunkLightTheme, splunkDarkTheme, LightThemeIcon, DarkThemeIcon } from '@backstage-community/theme-splunk';
 *
 * const app = createApp({
 *   themes: [
 *     {
 *       id: 'splunk-light',
 *       title: 'Splunk Light',
 *       variant: 'light',
 *       icon: <LightThemeIcon />,
 *       Provider: ({ children }) => (
 *         <UnifiedThemeProvider theme={splunkLightTheme} children={children} />
 *       ),
 *     },
 *     {
 *       id: 'splunk-dark',
 *       title: 'Splunk Dark',
 *       variant: 'dark',
 *       icon: <DarkThemeIcon />,
 *       Provider: ({ children }) => (
 *         <UnifiedThemeProvider theme={splunkDarkTheme} children={children} />
 *       ),
 *     },
 *   ],
 * });
 * ```
 *
 * @packageDocumentation
 */

// =============================================================================
// THEMES
// =============================================================================

export { splunkLightTheme, default as splunkLightThemeDefault } from './lightTheme';
export { splunkDarkTheme, default as splunkDarkThemeDefault } from './darkTheme';

// =============================================================================
// COLORS
// =============================================================================

export {
  // Brand colors
  splunkBrand,

  // Gray scale
  splunkGrays,

  // Semantic colors
  splunkSemanticLight,
  splunkSemanticDark,

  // Accent colors for data visualization
  splunkAccents,
  splunkCategorical,
  splunkSequential,
  splunkDivergent,

  // Navigation colors
  splunkNavigationLight,
  splunkNavigationDark,

  // Complete palettes
  splunkLightPalette,
  splunkDarkPalette,

  // All colors export
  splunkColors,
  default as splunkColorsDefault,
} from './colors';

// =============================================================================
// TYPOGRAPHY
// =============================================================================

export {
  splunkFontFamily,
  splunkFontWeights,
  splunkFontSizes,
  splunkLineHeights,
  splunkLetterSpacing,
  splunkTypography,
  default as splunkTypographyDefault,
} from './typography';

// =============================================================================
// COMPONENT OVERRIDES
// =============================================================================

export {
  splunkLightOverrides,
  splunkDarkOverrides,
  default as splunkOverrides,
} from './overrides';

// =============================================================================
// PAGE THEMES
// =============================================================================

export {
  splunkLightPageThemes,
  splunkDarkPageThemes,
  default as splunkPageThemes,
} from './pageThemes';

// =============================================================================
// ICONS
// =============================================================================

export {
  SplunkIcon,
  LightThemeIcon,
  DarkThemeIcon,
  DashboardIcon,
  SearchIcon,
  AnalyticsIcon,
  DataIcon,
  AlertIcon,
  ReportIcon,
  SettingsIcon,
  CatalogIcon,
  ApiIcon,
  TechDocsIcon,
  splunkIcons,
  default as splunkIconsDefault,
} from './icons';

// =============================================================================
// THEME CONFIGURATION HELPERS
// =============================================================================

import React from 'react';
import { UnifiedThemeProvider } from '@backstage/theme';
import { splunkLightTheme } from './lightTheme';
import { splunkDarkTheme } from './darkTheme';
import { LightThemeIcon, DarkThemeIcon } from './icons';

/**
 * Pre-configured theme options for Backstage createApp
 *
 * @example
 * ```tsx
 * import { createApp } from '@backstage/app-defaults';
 * import { splunkThemeConfigs } from '@backstage-community/theme-splunk';
 *
 * const app = createApp({
 *   themes: [splunkThemeConfigs.light, splunkThemeConfigs.dark],
 * });
 * ```
 */
export const splunkThemeConfigs = {
  light: {
    id: 'splunk-light',
    title: 'Splunk Light',
    variant: 'light' as const,
    icon: React.createElement(LightThemeIcon),
    Provider: ({ children }: { children: React.ReactNode }) =>
      React.createElement(UnifiedThemeProvider, {
        theme: splunkLightTheme,
        children,
      }),
  },
  dark: {
    id: 'splunk-dark',
    title: 'Splunk Dark',
    variant: 'dark' as const,
    icon: React.createElement(DarkThemeIcon),
    Provider: ({ children }: { children: React.ReactNode }) =>
      React.createElement(UnifiedThemeProvider, {
        theme: splunkDarkTheme,
        children,
      }),
  },
};

/**
 * Array of both Splunk theme configurations
 *
 * @example
 * ```tsx
 * import { createApp } from '@backstage/app-defaults';
 * import { splunkThemes } from '@backstage-community/theme-splunk';
 *
 * const app = createApp({
 *   themes: splunkThemes,
 * });
 * ```
 */
export const splunkThemes = [splunkThemeConfigs.light, splunkThemeConfigs.dark];

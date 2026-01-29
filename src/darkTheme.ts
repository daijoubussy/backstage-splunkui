/**
 * Splunk Dark Theme for Backstage
 *
 * A dark theme variant using Splunk's design language, featuring:
 * - Splunk green as the primary accent color
 * - Deep, professional dark backgrounds (similar to Splunk Enterprise)
 * - Enterprise-grade typography and spacing
 * - Optimized contrast for extended viewing sessions
 */

import {
  createBaseThemeOptions,
  createUnifiedTheme,
  palettes,
} from '@backstage/theme';
import { splunkDarkPalette } from './colors';
import { splunkTypography } from './typography';
import { splunkDarkOverrides } from './overrides';
import { splunkDarkPageThemes } from './pageThemes';

/**
 * Splunk Dark Theme
 *
 * Use this theme for a dark-mode Backstage experience with Splunk styling.
 * This is the recommended theme for most Splunk-style deployments, as Splunk
 * Enterprise predominantly uses dark themes.
 *
 * @example
 * ```tsx
 * import { splunkDarkTheme } from '@backstage-community/theme-splunk';
 * import { UnifiedThemeProvider } from '@backstage/theme';
 *
 * <UnifiedThemeProvider theme={splunkDarkTheme}>
 *   <App />
 * </UnifiedThemeProvider>
 * ```
 */
export const splunkDarkTheme = createUnifiedTheme({
  ...createBaseThemeOptions({
    palette: {
      ...palettes.dark,
      ...splunkDarkPalette,
    },
  }),

  // Font configuration
  fontFamily: splunkTypography.fontFamily,

  // Default page theme
  defaultPageTheme: 'home',

  // Page-specific themes (header gradients)
  pageTheme: splunkDarkPageThemes,

  // Component style overrides
  components: splunkDarkOverrides,
});

export default splunkDarkTheme;

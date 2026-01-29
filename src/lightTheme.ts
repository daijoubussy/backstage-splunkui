/**
 * Splunk Light Theme for Backstage
 *
 * A light theme variant using Splunk's design language, featuring:
 * - Splunk green as the primary accent color
 * - Clean, professional gray backgrounds
 * - Enterprise-grade typography and spacing
 * - Optimized contrast for readability
 */

import {
  createBaseThemeOptions,
  createUnifiedTheme,
  palettes,
} from '@backstage/theme';
import { splunkLightPalette } from './colors';
import { splunkTypography } from './typography';
import { splunkLightOverrides } from './overrides';
import { splunkLightPageThemes } from './pageThemes';

/**
 * Splunk Light Theme
 *
 * Use this theme for a light-mode Backstage experience with Splunk styling.
 *
 * @example
 * ```tsx
 * import { splunkLightTheme } from '@backstage-community/theme-splunk';
 * import { UnifiedThemeProvider } from '@backstage/theme';
 *
 * <UnifiedThemeProvider theme={splunkLightTheme}>
 *   <App />
 * </UnifiedThemeProvider>
 * ```
 */
export const splunkLightTheme = createUnifiedTheme({
  ...createBaseThemeOptions({
    palette: {
      ...palettes.light,
      ...splunkLightPalette,
    },
  }),

  // Font configuration
  fontFamily: splunkTypography.fontFamily,

  // Default page theme
  defaultPageTheme: 'home',

  // Page-specific themes (header gradients)
  pageTheme: splunkLightPageThemes,

  // Component style overrides
  components: splunkLightOverrides,
});

export default splunkLightTheme;

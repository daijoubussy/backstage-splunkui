/**
 * Splunk UI Page Themes
 *
 * Page themes define the header gradient colors for different sections
 * of the Backstage application. These use Splunk's color palette to
 * create a consistent, professional appearance.
 */

import { genPageTheme, shapes } from '@backstage/theme';
import { splunkBrand, splunkGrays, splunkAccents } from './colors';

// =============================================================================
// LIGHT THEME PAGE THEMES
// =============================================================================

export const splunkLightPageThemes = {
  /** Home page - Primary Splunk green gradient */
  home: genPageTheme({
    colors: [splunkBrand.green, splunkBrand.greenDark],
    shape: shapes.wave,
  }),

  /** Documentation pages - Professional gray gradient */
  documentation: genPageTheme({
    colors: [splunkGrays.gray700, splunkGrays.gray900],
    shape: shapes.wave2,
  }),

  /** Tool/utility pages - Teal accent */
  tool: genPageTheme({
    colors: [splunkAccents.teal, '#0D9488'],
    shape: shapes.round,
  }),

  /** Service catalog pages - Blue accent */
  service: genPageTheme({
    colors: [splunkAccents.blue, '#1D4ED8'],
    shape: shapes.wave,
  }),

  /** Website/external pages - Indigo accent */
  website: genPageTheme({
    colors: [splunkAccents.indigo, '#4338CA'],
    shape: shapes.wave2,
  }),

  /** Library/package pages - Violet accent */
  library: genPageTheme({
    colors: [splunkAccents.violet, '#6D28D9'],
    shape: shapes.round,
  }),

  /** Other/miscellaneous pages - Cyan accent */
  other: genPageTheme({
    colors: [splunkAccents.cyan, '#0891B2'],
    shape: shapes.wave,
  }),

  /** Application pages - Emerald accent */
  app: genPageTheme({
    colors: [splunkAccents.emerald, '#059669'],
    shape: shapes.wave2,
  }),

  /** API pages - Sky blue accent */
  apis: genPageTheme({
    colors: [splunkAccents.sky, '#0284C7'],
    shape: shapes.round,
  }),

  /** Card type for catalog items */
  card: genPageTheme({
    colors: [splunkBrand.green, splunkBrand.greenDark],
    shape: shapes.wave,
  }),
};

// =============================================================================
// DARK THEME PAGE THEMES
// =============================================================================

export const splunkDarkPageThemes = {
  /** Home page - Muted Splunk green gradient */
  home: genPageTheme({
    colors: [splunkBrand.greenDark, splunkGrays.gray900],
    shape: shapes.wave,
  }),

  /** Documentation pages - Deep dark gradient */
  documentation: genPageTheme({
    colors: [splunkGrays.gray800, splunkGrays.gray950],
    shape: shapes.wave2,
  }),

  /** Tool/utility pages - Deep teal */
  tool: genPageTheme({
    colors: ['#0D9488', '#115E59'],
    shape: shapes.round,
  }),

  /** Service catalog pages - Deep blue */
  service: genPageTheme({
    colors: ['#1D4ED8', '#1E3A8A'],
    shape: shapes.wave,
  }),

  /** Website/external pages - Deep indigo */
  website: genPageTheme({
    colors: ['#4338CA', '#312E81'],
    shape: shapes.wave2,
  }),

  /** Library/package pages - Deep violet */
  library: genPageTheme({
    colors: ['#6D28D9', '#4C1D95'],
    shape: shapes.round,
  }),

  /** Other/miscellaneous pages - Deep cyan */
  other: genPageTheme({
    colors: ['#0891B2', '#164E63'],
    shape: shapes.wave,
  }),

  /** Application pages - Deep emerald */
  app: genPageTheme({
    colors: ['#059669', '#064E3B'],
    shape: shapes.wave2,
  }),

  /** API pages - Deep sky blue */
  apis: genPageTheme({
    colors: ['#0284C7', '#0C4A6E'],
    shape: shapes.round,
  }),

  /** Card type for catalog items */
  card: genPageTheme({
    colors: [splunkBrand.greenDark, splunkGrays.gray900],
    shape: shapes.wave,
  }),
};

export default {
  light: splunkLightPageThemes,
  dark: splunkDarkPageThemes,
};

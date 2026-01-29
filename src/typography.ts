/**
 * Splunk UI Typography System
 *
 * Splunk uses "Splunk Data Sans" as their primary typeface - a screen-optimized
 * system font designed for viewing data across all mediums. Since that font is
 * proprietary, this configuration uses similar open alternatives:
 *
 * - Primary: Inter - A highly legible, modern sans-serif optimized for screens
 * - Monospace: JetBrains Mono / SF Mono - Clean monospace for code and data
 *
 * The typography scale follows Splunk's patterns for enterprise UI readability.
 */

// =============================================================================
// FONT FAMILIES
// =============================================================================

export const splunkFontFamily = {
  /** Primary font stack - optimized for data-intensive UI */
  primary: '"Inter", "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif',

  /** Monospace font stack - for code, SPL queries, and technical data */
  monospace: '"JetBrains Mono", "SF Mono", "Fira Code", "Consolas", "Monaco", monospace',

  /** Display font stack - for headlines and marketing */
  display: '"Inter", "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif',
} as const;

// =============================================================================
// FONT WEIGHTS
// =============================================================================

export const splunkFontWeights = {
  light: 300,
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

// =============================================================================
// FONT SIZES (rem-based for accessibility)
// =============================================================================

export const splunkFontSizes = {
  // Text sizes
  xs: '0.75rem',     // 12px - Small labels, captions
  sm: '0.8125rem',   // 13px - Secondary text
  base: '0.875rem',  // 14px - Body text (Splunk default)
  md: '1rem',        // 16px - Large body
  lg: '1.125rem',    // 18px - Subheadings
  xl: '1.25rem',     // 20px - Section headers

  // Display sizes
  '2xl': '1.5rem',   // 24px - Card titles
  '3xl': '1.875rem', // 30px - Page titles
  '4xl': '2.25rem',  // 36px - Large headers
  '5xl': '3rem',     // 48px - Hero text
} as const;

// =============================================================================
// LINE HEIGHTS
// =============================================================================

export const splunkLineHeights = {
  none: 1,
  tight: 1.25,
  snug: 1.375,
  normal: 1.5,
  relaxed: 1.625,
  loose: 2,
} as const;

// =============================================================================
// LETTER SPACING
// =============================================================================

export const splunkLetterSpacing = {
  tighter: '-0.05em',
  tight: '-0.025em',
  normal: '0',
  wide: '0.025em',
  wider: '0.05em',
  widest: '0.1em',
} as const;

// =============================================================================
// TYPOGRAPHY VARIANTS (MUI-compatible)
// =============================================================================

export const splunkTypography = {
  fontFamily: splunkFontFamily.primary,
  fontSize: 14, // Base font size in px

  // Headlines
  h1: {
    fontFamily: splunkFontFamily.display,
    fontSize: splunkFontSizes['4xl'],
    fontWeight: splunkFontWeights.bold,
    lineHeight: splunkLineHeights.tight,
    letterSpacing: splunkLetterSpacing.tight,
  },
  h2: {
    fontFamily: splunkFontFamily.display,
    fontSize: splunkFontSizes['3xl'],
    fontWeight: splunkFontWeights.semibold,
    lineHeight: splunkLineHeights.tight,
    letterSpacing: splunkLetterSpacing.tight,
  },
  h3: {
    fontFamily: splunkFontFamily.display,
    fontSize: splunkFontSizes['2xl'],
    fontWeight: splunkFontWeights.semibold,
    lineHeight: splunkLineHeights.snug,
    letterSpacing: splunkLetterSpacing.normal,
  },
  h4: {
    fontFamily: splunkFontFamily.display,
    fontSize: splunkFontSizes.xl,
    fontWeight: splunkFontWeights.medium,
    lineHeight: splunkLineHeights.snug,
    letterSpacing: splunkLetterSpacing.normal,
  },
  h5: {
    fontFamily: splunkFontFamily.display,
    fontSize: splunkFontSizes.lg,
    fontWeight: splunkFontWeights.medium,
    lineHeight: splunkLineHeights.normal,
    letterSpacing: splunkLetterSpacing.normal,
  },
  h6: {
    fontFamily: splunkFontFamily.display,
    fontSize: splunkFontSizes.md,
    fontWeight: splunkFontWeights.medium,
    lineHeight: splunkLineHeights.normal,
    letterSpacing: splunkLetterSpacing.normal,
  },

  // Subtitles
  subtitle1: {
    fontFamily: splunkFontFamily.primary,
    fontSize: splunkFontSizes.md,
    fontWeight: splunkFontWeights.medium,
    lineHeight: splunkLineHeights.normal,
    letterSpacing: splunkLetterSpacing.normal,
  },
  subtitle2: {
    fontFamily: splunkFontFamily.primary,
    fontSize: splunkFontSizes.base,
    fontWeight: splunkFontWeights.medium,
    lineHeight: splunkLineHeights.normal,
    letterSpacing: splunkLetterSpacing.normal,
  },

  // Body text
  body1: {
    fontFamily: splunkFontFamily.primary,
    fontSize: splunkFontSizes.base,
    fontWeight: splunkFontWeights.regular,
    lineHeight: splunkLineHeights.normal,
    letterSpacing: splunkLetterSpacing.normal,
  },
  body2: {
    fontFamily: splunkFontFamily.primary,
    fontSize: splunkFontSizes.sm,
    fontWeight: splunkFontWeights.regular,
    lineHeight: splunkLineHeights.normal,
    letterSpacing: splunkLetterSpacing.normal,
  },

  // UI elements
  button: {
    fontFamily: splunkFontFamily.primary,
    fontSize: splunkFontSizes.base,
    fontWeight: splunkFontWeights.medium,
    lineHeight: splunkLineHeights.normal,
    letterSpacing: splunkLetterSpacing.wide,
    textTransform: 'none' as const,
  },
  caption: {
    fontFamily: splunkFontFamily.primary,
    fontSize: splunkFontSizes.xs,
    fontWeight: splunkFontWeights.regular,
    lineHeight: splunkLineHeights.normal,
    letterSpacing: splunkLetterSpacing.normal,
  },
  overline: {
    fontFamily: splunkFontFamily.primary,
    fontSize: splunkFontSizes.xs,
    fontWeight: splunkFontWeights.semibold,
    lineHeight: splunkLineHeights.normal,
    letterSpacing: splunkLetterSpacing.wider,
    textTransform: 'uppercase' as const,
  },
} as const;

// =============================================================================
// EXPORTS
// =============================================================================

export default splunkTypography;

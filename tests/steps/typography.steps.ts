import { loadFeature, defineFeature } from 'jest-cucumber';
import {
  splunkTypography,
  splunkFontFamily,
  splunkFontWeights,
  splunkFontSizes,
} from '../../src';

const feature = loadFeature('./tests/features/typography.feature');

defineFeature(feature, (test) => {
  test('Font families are defined', ({ given, then }) => {
    let fontFamily: typeof splunkFontFamily;

    given('I have the typography configuration', () => {
      fontFamily = splunkFontFamily;
    });

    then('font families should include Inter and JetBrains Mono with fallbacks', () => {
      expect(fontFamily.primary).toContain('Inter');
      expect(fontFamily.monospace).toContain('JetBrains Mono');
      expect(fontFamily.primary).toMatch(/sans-serif/i);
      expect(fontFamily.monospace).toMatch(/monospace/i);
    });
  });

  test('Font weights are defined', ({ given, then }) => {
    let fontWeights: typeof splunkFontWeights;

    given('I have the font weight configuration', () => {
      fontWeights = splunkFontWeights;
    });

    then('all standard font weights should be defined', () => {
      expect(fontWeights.light).toBe(300);
      expect(fontWeights.regular).toBe(400);
      expect(fontWeights.medium).toBe(500);
      expect(fontWeights.semibold).toBe(600);
      expect(fontWeights.bold).toBe(700);
    });
  });

  test('Font sizes follow a scale', ({ given, then }) => {
    let fontSizes: typeof splunkFontSizes;

    given('I have the font size configuration', () => {
      fontSizes = splunkFontSizes;
    });

    then('sizes should form a progressive scale', () => {
      // Should have range of sizes
      expect(fontSizes).toHaveProperty('xs');
      expect(fontSizes).toHaveProperty('sm');
      expect(fontSizes).toHaveProperty('base');
      expect(fontSizes).toHaveProperty('lg');
      expect(fontSizes).toHaveProperty('xl');

      // Each size should be a valid CSS value
      Object.values(fontSizes).forEach(size => {
        expect(typeof size).toBe('string');
        expect(size).toMatch(/^\d+(\.\d+)?(rem|px|em)$/);
      });

      // Sizes should increase progressively
      const sizeOrder = ['xs', 'sm', 'base', 'lg', 'xl'];
      const parsedSizes = sizeOrder
        .filter(key => key in fontSizes)
        .map(key => parseFloat((fontSizes as Record<string, string>)[key]));

      for (let i = 1; i < parsedSizes.length; i++) {
        expect(parsedSizes[i]).toBeGreaterThanOrEqual(parsedSizes[i - 1]);
      }
    });
  });

  test('Typography variants are Material-UI compatible', ({ given, then }) => {
    let typography: typeof splunkTypography;

    given('I have the typography variants', () => {
      typography = splunkTypography;
    });

    then('all Material-UI variants should be defined with required properties', () => {
      // Headings
      const headings = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
      headings.forEach(heading => {
        expect(typography).toHaveProperty(heading);
      });

      // Body text
      expect(typography).toHaveProperty('body1');
      expect(typography).toHaveProperty('body2');

      // Other variants
      expect(typography).toHaveProperty('subtitle1');
      expect(typography).toHaveProperty('subtitle2');
      expect(typography).toHaveProperty('button');
      expect(typography).toHaveProperty('caption');

      // Check that variants have required properties
      const variantsToCheck = ['h1', 'h2', 'body1', 'body2'];
      variantsToCheck.forEach(variant => {
        const v = (typography as Record<string, Record<string, unknown>>)[variant];
        if (v && typeof v === 'object') {
          expect(v).toHaveProperty('fontSize');
          expect(v).toHaveProperty('fontWeight');
        }
      });
    });
  });
});

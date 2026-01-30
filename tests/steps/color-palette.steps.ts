import { loadFeature, defineFeature } from 'jest-cucumber';
import {
  splunkBrand,
  splunkGrays,
  splunkLightPalette,
  splunkDarkPalette,
  splunkNavigationLight,
  splunkNavigationDark,
  splunkCategorical,
  splunkSequential,
  splunkDivergent,
} from '../../src';

const feature = loadFeature('./tests/features/color-palette.feature');

defineFeature(feature, (test) => {
  test('Brand colors are correct', ({ given, then }) => {
    let brandColors: typeof splunkBrand;

    given('I have the Splunk brand colors', () => {
      brandColors = splunkBrand;
    });

    then('all brand colors should have correct hex values', () => {
      expect(brandColors.green).toBe('#65A637');
      expect(brandColors.greenLight).toBe('#7BB647');
      expect(brandColors.greenDark).toBe('#4A8829');
      expect(brandColors.black).toBe('#000000');
      expect(brandColors.white).toBe('#FFFFFF');
    });
  });

  test('Gray scale is complete', ({ given, then }) => {
    let grays: typeof splunkGrays;

    given('I have the Splunk gray scale', () => {
      grays = splunkGrays;
    });

    then('it should have all required light and dark theme grays', () => {
      // Light theme grays
      const lightGrays = ['gray25', 'gray50', 'gray100', 'gray200', 'gray300', 'gray400', 'gray500', 'gray600', 'gray700', 'gray800', 'gray900', 'gray950'];
      lightGrays.forEach(gray => {
        expect(grays).toHaveProperty(gray);
      });

      // Dark theme specific colors
      expect(grays).toHaveProperty('darkBg');
      expect(grays).toHaveProperty('darkBgElevated');
      expect(grays).toHaveProperty('darkBgSurface');
      expect(grays.darkBg).toBe('#171D21');
      expect(grays.darkBgElevated).toBe('#1E262C');
    });
  });

  test('Light palette has required Backstage properties', ({ given, then }) => {
    let palette: typeof splunkLightPalette;

    given('I have the light color palette', () => {
      palette = splunkLightPalette;
    });

    then('it should have all required Backstage palette properties', () => {
      // Primary and secondary
      expect(palette.primary).toHaveProperty('main');
      expect(palette.primary).toHaveProperty('light');
      expect(palette.primary).toHaveProperty('dark');
      expect(palette.primary).toHaveProperty('contrastText');
      expect(palette.secondary).toHaveProperty('main');

      // Semantic colors
      expect(palette).toHaveProperty('error');
      expect(palette).toHaveProperty('warning');
      expect(palette).toHaveProperty('info');
      expect(palette).toHaveProperty('success');

      // Background
      expect(palette.background).toHaveProperty('default');
      expect(palette.background).toHaveProperty('paper');

      // Text
      expect(palette.text).toHaveProperty('primary');
      expect(palette.text).toHaveProperty('secondary');
      expect(palette.text).toHaveProperty('disabled');

      // Navigation
      expect(palette.navigation).toHaveProperty('background');
      expect(palette.navigation).toHaveProperty('indicator');
      expect(palette.navigation).toHaveProperty('color');
      expect(palette.navigation).toHaveProperty('selectedColor');
    });
  });

  test('Dark palette has required Backstage properties', ({ given, then }) => {
    let palette: typeof splunkDarkPalette;

    given('I have the dark color palette', () => {
      palette = splunkDarkPalette;
    });

    then('it should have all required Backstage palette properties', () => {
      // Primary and secondary
      expect(palette.primary).toHaveProperty('main');
      expect(palette.primary).toHaveProperty('light');
      expect(palette.primary).toHaveProperty('dark');
      expect(palette.primary).toHaveProperty('contrastText');
      expect(palette.secondary).toHaveProperty('main');

      // Semantic colors
      expect(palette).toHaveProperty('error');
      expect(palette).toHaveProperty('warning');
      expect(palette).toHaveProperty('info');
      expect(palette).toHaveProperty('success');

      // Background
      expect(palette.background).toHaveProperty('default');
      expect(palette.background).toHaveProperty('paper');

      // Text
      expect(palette.text).toHaveProperty('primary');
      expect(palette.text).toHaveProperty('secondary');
      expect(palette.text).toHaveProperty('disabled');

      // Navigation
      expect(palette.navigation).toHaveProperty('background');
      expect(palette.navigation).toHaveProperty('indicator');
      expect(palette.navigation).toHaveProperty('color');
      expect(palette.navigation).toHaveProperty('selectedColor');
    });
  });

  test('Navigation colors meet Backstage requirements', ({ given, then }) => {
    let lightNav: typeof splunkNavigationLight;
    let darkNav: typeof splunkNavigationDark;

    given('I have the navigation colors', () => {
      lightNav = splunkNavigationLight;
      darkNav = splunkNavigationDark;
    });

    then('both light and dark navigation should have required properties', () => {
      // Light navigation
      expect(lightNav).toHaveProperty('background');
      expect(lightNav).toHaveProperty('indicator');
      expect(lightNav).toHaveProperty('color');
      expect(lightNav).toHaveProperty('selectedColor');

      // Dark navigation
      expect(darkNav).toHaveProperty('background');
      expect(darkNav).toHaveProperty('indicator');
      expect(darkNav).toHaveProperty('color');
      expect(darkNav).toHaveProperty('selectedColor');
    });
  });

  test('Data visualization colors are available', ({ given, then }) => {
    given('I have the data visualization colors', () => {
      // Colors are imported at top
    });

    then('categorical sequential and divergent palettes should be available', () => {
      // Categorical - at least 10 colors
      expect(splunkCategorical.length).toBeGreaterThanOrEqual(10);

      // Sequential - has scales
      expect(splunkSequential).toHaveProperty('green');
      expect(splunkSequential).toHaveProperty('blue');
      expect(splunkSequential).toHaveProperty('gray');

      // Divergent - has scales
      expect(splunkDivergent).toHaveProperty('redGreen');
      expect(splunkDivergent).toHaveProperty('blueOrange');
    });
  });
});

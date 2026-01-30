import { loadFeature, defineFeature } from 'jest-cucumber';
import * as themeExports from '../../src';

const feature = loadFeature('./tests/features/theme-exports.feature');

defineFeature(feature, (test) => {
  let imports: typeof themeExports;

  test('Package exports light and dark themes', ({ given, then }) => {
    given('I import from the theme package', () => {
      imports = themeExports;
    });

    then('both light and dark themes should be exported and valid', () => {
      // Check exports exist
      expect(imports).toHaveProperty('splunkLightTheme');
      expect(imports).toHaveProperty('splunkDarkTheme');
      expect(imports.splunkLightTheme).toBeDefined();
      expect(imports.splunkDarkTheme).toBeDefined();

      // Check they are valid UnifiedTheme objects
      expect(typeof imports.splunkLightTheme.getTheme).toBe('function');
      expect(typeof imports.splunkDarkTheme.getTheme).toBe('function');
    });
  });

  test('Package exports pre-configured theme arrays', ({ given, then }) => {
    given('I import from the theme package', () => {
      imports = themeExports;
    });

    then('splunkThemes and splunkThemeConfigs should be properly configured', () => {
      // Check splunkThemes array
      expect(imports).toHaveProperty('splunkThemes');
      expect(Array.isArray(imports.splunkThemes)).toBe(true);
      expect(imports.splunkThemes.length).toBe(2);

      // Check splunkThemeConfigs object
      expect(imports).toHaveProperty('splunkThemeConfigs');
      expect(imports.splunkThemeConfigs).toHaveProperty('light');
      expect(imports.splunkThemeConfigs).toHaveProperty('dark');
    });
  });

  test('Package exports color palettes', ({ given, then }) => {
    given('I import from the theme package', () => {
      imports = themeExports;
    });

    then('all color palette exports should be available', () => {
      expect(imports).toHaveProperty('splunkBrand');
      expect(imports).toHaveProperty('splunkGrays');
      expect(imports).toHaveProperty('splunkLightPalette');
      expect(imports).toHaveProperty('splunkDarkPalette');
      expect(imports).toHaveProperty('splunkCategorical');
      expect(imports).toHaveProperty('splunkSequential');
      expect(imports).toHaveProperty('splunkDivergent');
    });
  });

  test('Package exports typography configuration', ({ given, then }) => {
    given('I import from the theme package', () => {
      imports = themeExports;
    });

    then('all typography exports should be available', () => {
      expect(imports).toHaveProperty('splunkTypography');
      expect(imports).toHaveProperty('splunkFontFamily');
      expect(imports).toHaveProperty('splunkFontWeights');
      expect(imports).toHaveProperty('splunkFontSizes');
    });
  });

  test('Package exports custom icons', ({ given, then }) => {
    given('I import from the theme package', () => {
      imports = themeExports;
    });

    then('all icon components should be exported as functions', () => {
      const iconNames = [
        'SplunkIcon',
        'LightThemeIcon',
        'DarkThemeIcon',
        'DashboardIcon',
        'SearchIcon',
        'AnalyticsIcon',
        'DataIcon',
        'AlertIcon',
        'ReportIcon',
        'SettingsIcon',
        'CatalogIcon',
        'ApiIcon',
        'TechDocsIcon',
      ];

      iconNames.forEach((iconName) => {
        expect(imports).toHaveProperty(iconName);
        const icon = (imports as Record<string, unknown>)[iconName];
        // React components can be functions or objects (forwardRef creates objects)
        expect(['function', 'object'].includes(typeof icon)).toBe(true);
        expect(icon).toBeDefined();
      });
    });
  });
});

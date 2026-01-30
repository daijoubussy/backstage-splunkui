import { loadFeature, defineFeature } from 'jest-cucumber';
import {
  splunkLightTheme,
  splunkDarkTheme,
  splunkThemeConfigs,
  splunkThemes,
} from '../../src';

const feature = loadFeature('./tests/features/theme-creation.feature');

defineFeature(feature, (test) => {
  test('Light theme is a valid UnifiedTheme', ({ given, then }) => {
    let theme: typeof splunkLightTheme;

    given('I have the Splunk light theme', () => {
      theme = splunkLightTheme;
    });

    then('it should be a valid UnifiedTheme with getTheme method', () => {
      expect(theme).toBeDefined();
      expect(typeof theme).toBe('object');
      expect(typeof theme.getTheme).toBe('function');

      const result = theme.getTheme('v5');
      expect(result).toBeDefined();
      expect(typeof result).toBe('object');
      expect(result).toHaveProperty('palette');
    });
  });

  test('Dark theme is a valid UnifiedTheme', ({ given, then }) => {
    let theme: typeof splunkDarkTheme;

    given('I have the Splunk dark theme', () => {
      theme = splunkDarkTheme;
    });

    then('it should be a valid UnifiedTheme with getTheme method', () => {
      expect(theme).toBeDefined();
      expect(typeof theme).toBe('object');
      expect(typeof theme.getTheme).toBe('function');

      const result = theme.getTheme('v5');
      expect(result).toBeDefined();
      expect(typeof result).toBe('object');
      expect(result).toHaveProperty('palette');
    });
  });

  test('Theme configs are ready for Backstage createApp', ({ given, then }) => {
    let configs: typeof splunkThemeConfigs;

    given('I have the splunkThemeConfigs', () => {
      configs = splunkThemeConfigs;
    });

    then('both light and dark configs should have all required properties', () => {
      // Light config
      expect(configs.light.id).toBe('splunk-light');
      expect(configs.light.title).toBe('Splunk Light');
      expect(configs.light.variant).toBe('light');
      expect(configs.light.icon).toBeDefined();
      expect(typeof configs.light.Provider).toBe('function');

      // Dark config
      expect(configs.dark.id).toBe('splunk-dark');
      expect(configs.dark.title).toBe('Splunk Dark');
      expect(configs.dark.variant).toBe('dark');
      expect(configs.dark.icon).toBeDefined();
      expect(typeof configs.dark.Provider).toBe('function');
    });
  });

  test('Theme array is ready for direct use', ({ given, then }) => {
    let themes: typeof splunkThemes;

    given('I have the splunkThemes array', () => {
      themes = splunkThemes;
    });

    then('it should contain valid light and dark theme configurations', () => {
      expect(Array.isArray(themes)).toBe(true);
      expect(themes.length).toBe(2);

      // First element is light
      expect(themes[0].id).toBe('splunk-light');
      expect(themes[0].variant).toBe('light');

      // Second element is dark
      expect(themes[1].id).toBe('splunk-dark');
      expect(themes[1].variant).toBe('dark');

      // Both have required properties
      themes.forEach(themeConfig => {
        expect(themeConfig).toHaveProperty('id');
        expect(themeConfig).toHaveProperty('title');
        expect(themeConfig).toHaveProperty('variant');
        expect(themeConfig).toHaveProperty('icon');
        expect(themeConfig).toHaveProperty('Provider');
        expect(typeof themeConfig.Provider).toBe('function');
      });
    });
  });
});

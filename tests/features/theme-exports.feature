Feature: Theme Package Exports
  As a Backstage developer
  I want to import theme components from the package
  So that I can apply Splunk styling to my Backstage instance

  Scenario: Package exports light and dark themes
    Given I import from the theme package
    Then both light and dark themes should be exported and valid

  Scenario: Package exports pre-configured theme arrays
    Given I import from the theme package
    Then splunkThemes and splunkThemeConfigs should be properly configured

  Scenario: Package exports color palettes
    Given I import from the theme package
    Then all color palette exports should be available

  Scenario: Package exports typography configuration
    Given I import from the theme package
    Then all typography exports should be available

  Scenario: Package exports custom icons
    Given I import from the theme package
    Then all icon components should be exported as functions

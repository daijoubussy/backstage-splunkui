Feature: Theme Creation and Validation
  As a Backstage developer
  I want valid Backstage themes
  So that my portal renders correctly without errors

  Scenario: Light theme is a valid UnifiedTheme
    Given I have the Splunk light theme
    Then it should be a valid UnifiedTheme with getTheme method

  Scenario: Dark theme is a valid UnifiedTheme
    Given I have the Splunk dark theme
    Then it should be a valid UnifiedTheme with getTheme method

  Scenario: Theme configs are ready for Backstage createApp
    Given I have the splunkThemeConfigs
    Then both light and dark configs should have all required properties

  Scenario: Theme array is ready for direct use
    Given I have the splunkThemes array
    Then it should contain valid light and dark theme configurations

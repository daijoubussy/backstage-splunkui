Feature: Splunk Color Palette
  As a Backstage developer
  I want consistent Splunk brand colors
  So that my portal matches Splunk's design language

  Scenario: Brand colors are correct
    Given I have the Splunk brand colors
    Then all brand colors should have correct hex values

  Scenario: Gray scale is complete
    Given I have the Splunk gray scale
    Then it should have all required light and dark theme grays

  Scenario: Light palette has required Backstage properties
    Given I have the light color palette
    Then it should have all required Backstage palette properties

  Scenario: Dark palette has required Backstage properties
    Given I have the dark color palette
    Then it should have all required Backstage palette properties

  Scenario: Navigation colors meet Backstage requirements
    Given I have the navigation colors
    Then both light and dark navigation should have required properties

  Scenario: Data visualization colors are available
    Given I have the data visualization colors
    Then categorical sequential and divergent palettes should be available

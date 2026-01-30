Feature: Typography Configuration
  As a Backstage developer
  I want consistent typography settings
  So that text displays correctly across the portal

  Scenario: Font families are defined
    Given I have the typography configuration
    Then font families should include Inter and JetBrains Mono with fallbacks

  Scenario: Font weights are defined
    Given I have the font weight configuration
    Then all standard font weights should be defined

  Scenario: Font sizes follow a scale
    Given I have the font size configuration
    Then sizes should form a progressive scale

  Scenario: Typography variants are Material-UI compatible
    Given I have the typography variants
    Then all Material-UI variants should be defined with required properties

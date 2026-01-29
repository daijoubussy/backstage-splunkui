# @backstage-community/theme-splunk

A Spotify Backstage theme using Splunk UI design language and styles.

![Splunk Theme Preview](https://img.shields.io/badge/Backstage-Theme-65A637?style=for-the-badge&logo=backstage&logoColor=white)
![License](https://img.shields.io/badge/License-Unlicense-blue?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

## Overview

This package provides complete light and dark themes for Spotify Backstage that follow Splunk's UI design language. It includes:

- **Splunk Brand Colors** - Green accent colors reflecting Splunk's visual identity
- **Professional Gray Palette** - Enterprise-grade backgrounds and surfaces
- **Enterprise Typography** - Screen-optimized fonts for data-intensive applications
- **Component Overrides** - Styled Backstage and Material-UI components
- **Custom Icons** - SVG icons matching Splunk's visual style
- **Data Visualization Colors** - Categorical, sequential, and divergent color palettes

## Installation

```bash
# Using npm
npm install @backstage-community/theme-splunk

# Using yarn
yarn add @backstage-community/theme-splunk
```

### Peer Dependencies

This package requires the following peer dependencies:

```json
{
  "@backstage/theme": "^0.5.0 || ^0.6.0",
  "@material-ui/core": "^4.12.0",
  "@material-ui/icons": "^4.11.0",
  "react": "^17.0.0 || ^18.0.0"
}
```

## Quick Start

### Using Pre-configured Themes (Recommended)

The easiest way to use Splunk themes in your Backstage app:

```tsx
// packages/app/src/App.tsx
import { createApp } from '@backstage/app-defaults';
import { splunkThemes } from '@backstage-community/theme-splunk';

const app = createApp({
  // ... other config
  themes: splunkThemes,
});
```

### Using Individual Theme Configs

If you want more control over which themes to include:

```tsx
import { createApp } from '@backstage/app-defaults';
import { splunkThemeConfigs } from '@backstage-community/theme-splunk';

const app = createApp({
  themes: [
    splunkThemeConfigs.dark,  // Dark theme only
    // Or include both:
    // splunkThemeConfigs.light,
    // splunkThemeConfigs.dark,
  ],
});
```

### Manual Theme Configuration

For full control over theme setup:

```tsx
import { createApp } from '@backstage/app-defaults';
import { UnifiedThemeProvider } from '@backstage/theme';
import {
  splunkLightTheme,
  splunkDarkTheme,
  LightThemeIcon,
  DarkThemeIcon,
} from '@backstage-community/theme-splunk';

const app = createApp({
  themes: [
    {
      id: 'splunk-light',
      title: 'Splunk Light',
      variant: 'light',
      icon: <LightThemeIcon />,
      Provider: ({ children }) => (
        <UnifiedThemeProvider theme={splunkLightTheme} children={children} />
      ),
    },
    {
      id: 'splunk-dark',
      title: 'Splunk Dark',
      variant: 'dark',
      icon: <DarkThemeIcon />,
      Provider: ({ children }) => (
        <UnifiedThemeProvider theme={splunkDarkTheme} children={children} />
      ),
    },
  ],
});
```

## Color Palette

### Brand Colors

The theme uses Splunk's signature green as the primary accent color:

| Color | Hex | Usage |
|-------|-----|-------|
| Splunk Green | `#65A637` | Primary actions, links, accents |
| Green Light | `#7BB647` | Hover states |
| Green Dark | `#4A8829` | Pressed states, emphasis |

### Semantic Colors

| Type | Light Theme | Dark Theme |
|------|-------------|------------|
| Success | `#059669` | `#10B981` |
| Warning | `#D97706` | `#F59E0B` |
| Error | `#DC2626` | `#EF4444` |
| Info | `#2563EB` | `#3B82F6` |

### Using Colors in Custom Components

```tsx
import { splunkBrand, splunkGrays, splunkSemanticLight } from '@backstage-community/theme-splunk';

const MyComponent = styled.div`
  background-color: ${splunkGrays.gray50};
  border-left: 4px solid ${splunkBrand.green};
  color: ${splunkGrays.gray900};
`;
```

## Data Visualization

The package includes optimized color palettes for charts and visualizations:

### Categorical Colors

```tsx
import { splunkCategorical } from '@backstage-community/theme-splunk';

// 10 distinct colors for categorical data
const chartColors = splunkCategorical;
// ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', ...]
```

### Sequential Colors

```tsx
import { splunkSequential } from '@backstage-community/theme-splunk';

// For heat maps and gradients
const greenScale = splunkSequential.green;
const blueScale = splunkSequential.blue;
const grayScale = splunkSequential.gray;
```

### Divergent Colors

```tsx
import { splunkDivergent } from '@backstage-community/theme-splunk';

// For positive/negative value visualization
const redGreenScale = splunkDivergent.redGreen;
const blueOrangeScale = splunkDivergent.blueOrange;
```

## Custom Icons

The package includes Splunk-style icons that can be used throughout your application:

```tsx
import {
  SplunkIcon,
  DashboardIcon,
  SearchIcon,
  AnalyticsIcon,
  DataIcon,
  AlertIcon,
  ReportIcon,
  SettingsIcon,
  CatalogIcon,
  ApiIcon,
  TechDocsIcon,
} from '@backstage-community/theme-splunk';

// Use in your components
<SplunkIcon color="primary" />
<DashboardIcon fontSize="large" />
```

## Typography

The theme uses Inter as the primary font (a modern, screen-optimized sans-serif) with JetBrains Mono for code:

```tsx
import { splunkTypography, splunkFontFamily } from '@backstage-community/theme-splunk';

// Font families
console.log(splunkFontFamily.primary);    // '"Inter", "Segoe UI", ...'
console.log(splunkFontFamily.monospace);  // '"JetBrains Mono", ...'

// Typography variants
console.log(splunkTypography.h1);         // { fontFamily, fontSize, fontWeight, ... }
```

### Including Fonts

Add Inter and JetBrains Mono to your app's `index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

## Customizing the Theme

### Extending Colors

```tsx
import { createUnifiedTheme, createBaseThemeOptions } from '@backstage/theme';
import { splunkLightPalette, splunkTypography, splunkLightOverrides } from '@backstage-community/theme-splunk';

const myCustomTheme = createUnifiedTheme({
  ...createBaseThemeOptions({
    palette: {
      ...splunkLightPalette,
      primary: {
        main: '#YOUR_COLOR',
      },
    },
  }),
  fontFamily: splunkTypography.fontFamily,
  components: splunkLightOverrides,
});
```

### Adding Component Overrides

```tsx
import { splunkLightOverrides } from '@backstage-community/theme-splunk';

const customOverrides = {
  ...splunkLightOverrides,
  MuiButton: {
    ...splunkLightOverrides.MuiButton,
    root: {
      ...splunkLightOverrides.MuiButton?.root,
      borderRadius: 8, // More rounded buttons
    },
  },
};
```

## API Reference

### Themes

| Export | Description |
|--------|-------------|
| `splunkLightTheme` | Complete light theme for Backstage |
| `splunkDarkTheme` | Complete dark theme for Backstage |
| `splunkThemes` | Array of both theme configurations |
| `splunkThemeConfigs` | Object with `light` and `dark` theme configs |

### Colors

| Export | Description |
|--------|-------------|
| `splunkBrand` | Brand colors (green, black, white) |
| `splunkGrays` | Gray scale palette |
| `splunkSemanticLight` | Semantic colors for light theme |
| `splunkSemanticDark` | Semantic colors for dark theme |
| `splunkAccents` | Accent colors for data viz |
| `splunkCategorical` | Categorical color array |
| `splunkSequential` | Sequential color scales |
| `splunkDivergent` | Divergent color scales |
| `splunkLightPalette` | Complete light palette |
| `splunkDarkPalette` | Complete dark palette |

### Typography

| Export | Description |
|--------|-------------|
| `splunkTypography` | Complete typography configuration |
| `splunkFontFamily` | Font family definitions |
| `splunkFontWeights` | Font weight values |
| `splunkFontSizes` | Font size scale |
| `splunkLineHeights` | Line height values |

### Icons

| Export | Description |
|--------|-------------|
| `SplunkIcon` | Splunk logo icon |
| `LightThemeIcon` | Sun icon for theme toggle |
| `DarkThemeIcon` | Moon icon for theme toggle |
| `DashboardIcon` | Dashboard grid icon |
| `SearchIcon` | Search magnifying glass |
| `AnalyticsIcon` | Bar chart icon |
| `DataIcon` | Database icon |
| `AlertIcon` | Notification bell |
| `ReportIcon` | Document icon |
| `SettingsIcon` | Gear icon |
| `CatalogIcon` | Software catalog icon |
| `ApiIcon` | API/integration icon |
| `TechDocsIcon` | Documentation book icon |

## Browser Support

This theme supports all modern browsers:

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## License

This project is released into the public domain under the [Unlicense](LICENSE).

## Acknowledgments

- [Spotify Backstage](https://backstage.io/) - The developer portal platform
- [Splunk](https://www.splunk.com/) - Design language inspiration
- [Material-UI](https://material-ui.com/) - Component library

---

**Note:** This theme is a community project and is not officially affiliated with or endorsed by Splunk, Inc. or Spotify AB.

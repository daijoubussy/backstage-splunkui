/**
 * Splunk UI Component Style Overrides
 *
 * These overrides customize Backstage and Material-UI components to match
 * Splunk's design language, including:
 * - Softer border radius (Splunk uses subtle rounding)
 * - Consistent spacing and padding
 * - Enterprise-appropriate button and input styles
 * - Sidebar and navigation styling
 */

import { splunkBrand, splunkGrays, splunkSemanticLight, splunkSemanticDark } from './colors';
import type { BackstageOverrides } from '@backstage/theme';

// =============================================================================
// SHARED OVERRIDES (Both themes)
// =============================================================================

const sharedShape = {
  borderRadius: 4, // Splunk uses subtle rounding
};

// =============================================================================
// LIGHT THEME COMPONENT OVERRIDES
// =============================================================================

export const splunkLightOverrides: BackstageOverrides = {
  // Backstage Header
  BackstageHeader: {
    header: {
      backgroundImage: `linear-gradient(135deg, ${splunkGrays.gray800} 0%, ${splunkGrays.gray900} 100%)`,
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    },
    title: {
      color: splunkBrand.white,
      fontWeight: 600,
    },
    subtitle: {
      color: splunkGrays.gray300,
    },
  },

  // Backstage Header Tabs
  BackstageHeaderTabs: {
    defaultTab: {
      color: splunkGrays.gray300,
      fontWeight: 500,
      fontSize: '0.875rem',
      textTransform: 'none',
      padding: '12px 16px',
      '&:hover': {
        color: splunkBrand.white,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
      },
    },
    selected: {
      color: splunkBrand.white,
    },
    tabsWrapper: {
      backgroundColor: 'transparent',
    },
  },

  // Backstage Sidebar
  BackstageSidebar: {
    drawer: {
      backgroundColor: splunkGrays.gray800,
    },
  },

  BackstageSidebarItem: {
    root: {
      color: splunkGrays.gray300,
      '&:hover': {
        backgroundColor: splunkGrays.gray700,
        color: splunkBrand.white,
      },
    },
    selected: {
      backgroundColor: `${splunkBrand.green}20`,
      color: splunkBrand.white,
      borderLeft: `3px solid ${splunkBrand.green}`,
      '&:hover': {
        backgroundColor: `${splunkBrand.green}30`,
      },
    },
    label: {
      fontWeight: 500,
    },
  },

  // Backstage Content
  BackstageContent: {
    root: {
      backgroundColor: splunkGrays.gray50,
    },
  },

  // Backstage Page
  BackstagePage: {
    root: {
      backgroundColor: splunkGrays.gray50,
    },
  },

  // Backstage Item Cards
  BackstageItemCardHeader: {
    root: {
      backgroundImage: `linear-gradient(135deg, ${splunkBrand.green} 0%, ${splunkBrand.greenDark} 100%)`,
    },
  },

  // Backstage Table
  BackstageTable: {
    root: {
      backgroundColor: splunkBrand.white,
      borderRadius: sharedShape.borderRadius,
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
    },
  },

  // Backstage Info Card
  BackstageInfoCard: {
    root: {
      backgroundColor: splunkBrand.white,
      borderRadius: sharedShape.borderRadius,
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
    },
  },

  // Material-UI overrides
  MuiButton: {
    root: {
      borderRadius: sharedShape.borderRadius,
      textTransform: 'none',
      fontWeight: 500,
      padding: '8px 16px',
    },
    contained: {
      boxShadow: 'none',
      '&:hover': {
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.15)',
      },
    },
    containedPrimary: {
      backgroundColor: splunkBrand.green,
      '&:hover': {
        backgroundColor: splunkBrand.greenDark,
      },
    },
    outlined: {
      borderWidth: '1.5px',
      '&:hover': {
        borderWidth: '1.5px',
      },
    },
    outlinedPrimary: {
      borderColor: splunkBrand.green,
      color: splunkBrand.green,
      '&:hover': {
        borderColor: splunkBrand.greenDark,
        backgroundColor: `${splunkBrand.green}10`,
      },
    },
  },

  MuiCard: {
    root: {
      borderRadius: sharedShape.borderRadius,
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
      border: `1px solid ${splunkGrays.gray200}`,
    },
  },

  MuiPaper: {
    root: {
      backgroundImage: 'none',
    },
    rounded: {
      borderRadius: sharedShape.borderRadius,
    },
    elevation1: {
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
    },
    elevation2: {
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
    },
  },

  MuiTextField: {
    root: {
      '& .MuiOutlinedInput-root': {
        borderRadius: sharedShape.borderRadius,
        '& fieldset': {
          borderColor: splunkGrays.gray300,
        },
        '&:hover fieldset': {
          borderColor: splunkGrays.gray400,
        },
        '&.Mui-focused fieldset': {
          borderColor: splunkBrand.green,
          borderWidth: '2px',
        },
      },
    },
  },

  MuiOutlinedInput: {
    root: {
      borderRadius: sharedShape.borderRadius,
    },
  },

  MuiChip: {
    root: {
      borderRadius: sharedShape.borderRadius,
      fontWeight: 500,
    },
    colorPrimary: {
      backgroundColor: `${splunkBrand.green}15`,
      color: splunkBrand.greenDark,
    },
  },

  MuiTab: {
    root: {
      textTransform: 'none',
      fontWeight: 500,
      fontSize: '0.875rem',
      minWidth: 'auto',
      padding: '12px 16px',
    },
  },

  MuiTabs: {
    indicator: {
      height: 3,
      borderRadius: '3px 3px 0 0',
      backgroundColor: splunkBrand.green,
    },
  },

  MuiTableHead: {
    root: {
      '& th': {
        fontWeight: 600,
        backgroundColor: splunkGrays.gray50,
        borderBottom: `2px solid ${splunkGrays.gray200}`,
      },
    },
  },

  MuiTableCell: {
    root: {
      borderBottom: `1px solid ${splunkGrays.gray200}`,
      padding: '12px 16px',
    },
  },

  MuiTableRow: {
    root: {
      '&:hover': {
        backgroundColor: splunkGrays.gray50,
      },
    },
  },

  MuiAlert: {
    root: {
      borderRadius: sharedShape.borderRadius,
    },
    standardSuccess: {
      backgroundColor: splunkSemanticLight.successLight,
      color: splunkSemanticLight.successDark,
    },
    standardWarning: {
      backgroundColor: splunkSemanticLight.warningLight,
      color: splunkSemanticLight.warningDark,
    },
    standardError: {
      backgroundColor: splunkSemanticLight.errorLight,
      color: splunkSemanticLight.errorDark,
    },
    standardInfo: {
      backgroundColor: splunkSemanticLight.infoLight,
      color: splunkSemanticLight.infoDark,
    },
  },

  MuiSwitch: {
    switchBase: {
      '&.Mui-checked': {
        color: splunkBrand.green,
        '& + .MuiSwitch-track': {
          backgroundColor: splunkBrand.green,
        },
      },
    },
  },

  MuiLink: {
    root: {
      color: splunkBrand.green,
      '&:hover': {
        color: splunkBrand.greenDark,
      },
    },
  },

  MuiBreadcrumbs: {
    li: {
      '& a': {
        color: splunkBrand.green,
        '&:hover': {
          color: splunkBrand.greenDark,
        },
      },
    },
  },
};

// =============================================================================
// DARK THEME COMPONENT OVERRIDES
// =============================================================================

export const splunkDarkOverrides: BackstageOverrides = {
  // Backstage Header
  BackstageHeader: {
    header: {
      backgroundImage: `linear-gradient(135deg, ${splunkGrays.darkBgSurface} 0%, ${splunkGrays.darkBg} 100%)`,
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
      borderBottom: `1px solid ${splunkGrays.darkBorder}`,
    },
    title: {
      color: splunkGrays.gray100,
      fontWeight: 600,
    },
    subtitle: {
      color: splunkGrays.gray400,
    },
  },

  // Backstage Header Tabs
  BackstageHeaderTabs: {
    defaultTab: {
      color: splunkGrays.gray400,
      fontWeight: 500,
      fontSize: '0.875rem',
      textTransform: 'none',
      padding: '12px 16px',
      '&:hover': {
        color: splunkGrays.gray100,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
      },
    },
    selected: {
      color: splunkGrays.gray100,
    },
    tabsWrapper: {
      backgroundColor: 'transparent',
    },
  },

  // Backstage Sidebar
  BackstageSidebar: {
    drawer: {
      backgroundColor: '#0D1117',
    },
  },

  BackstageSidebarItem: {
    root: {
      color: splunkGrays.gray400,
      '&:hover': {
        backgroundColor: splunkGrays.darkBgSurface,
        color: splunkGrays.gray100,
      },
    },
    selected: {
      backgroundColor: `${splunkBrand.green}20`,
      color: splunkGrays.gray100,
      borderLeft: `3px solid ${splunkBrand.green}`,
      '&:hover': {
        backgroundColor: `${splunkBrand.green}30`,
      },
    },
    label: {
      fontWeight: 500,
    },
  },

  // Backstage Content
  BackstageContent: {
    root: {
      backgroundColor: splunkGrays.darkBg,
    },
  },

  // Backstage Page
  BackstagePage: {
    root: {
      backgroundColor: splunkGrays.darkBg,
    },
  },

  // Backstage Item Cards
  BackstageItemCardHeader: {
    root: {
      backgroundImage: `linear-gradient(135deg, ${splunkBrand.greenDark} 0%, ${splunkBrand.green} 100%)`,
    },
  },

  // Backstage Table
  BackstageTable: {
    root: {
      backgroundColor: splunkGrays.darkBgElevated,
      borderRadius: sharedShape.borderRadius,
      border: `1px solid ${splunkGrays.darkBorder}`,
    },
  },

  // Backstage Info Card
  BackstageInfoCard: {
    root: {
      backgroundColor: splunkGrays.darkBgElevated,
      borderRadius: sharedShape.borderRadius,
      border: `1px solid ${splunkGrays.darkBorder}`,
    },
  },

  // Material-UI overrides
  MuiButton: {
    root: {
      borderRadius: sharedShape.borderRadius,
      textTransform: 'none',
      fontWeight: 500,
      padding: '8px 16px',
    },
    contained: {
      boxShadow: 'none',
      '&:hover': {
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
      },
    },
    containedPrimary: {
      backgroundColor: splunkBrand.green,
      color: splunkBrand.white,
      '&:hover': {
        backgroundColor: splunkBrand.greenLight,
      },
    },
    outlined: {
      borderWidth: '1.5px',
      '&:hover': {
        borderWidth: '1.5px',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
      },
    },
    outlinedPrimary: {
      borderColor: splunkBrand.green,
      color: splunkBrand.green,
      '&:hover': {
        borderColor: splunkBrand.greenLight,
        backgroundColor: `${splunkBrand.green}15`,
      },
    },
    text: {
      '&:hover': {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
      },
    },
  },

  MuiCard: {
    root: {
      borderRadius: sharedShape.borderRadius,
      backgroundColor: splunkGrays.darkBgElevated,
      border: `1px solid ${splunkGrays.darkBorder}`,
      boxShadow: 'none',
    },
  },

  MuiPaper: {
    root: {
      backgroundImage: 'none',
      backgroundColor: splunkGrays.darkBgElevated,
    },
    rounded: {
      borderRadius: sharedShape.borderRadius,
    },
    elevation1: {
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.3)',
    },
    elevation2: {
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.4)',
    },
  },

  MuiTextField: {
    root: {
      '& .MuiOutlinedInput-root': {
        borderRadius: sharedShape.borderRadius,
        '& fieldset': {
          borderColor: splunkGrays.darkBorder,
        },
        '&:hover fieldset': {
          borderColor: splunkGrays.gray500,
        },
        '&.Mui-focused fieldset': {
          borderColor: splunkBrand.green,
          borderWidth: '2px',
        },
      },
    },
  },

  MuiOutlinedInput: {
    root: {
      borderRadius: sharedShape.borderRadius,
    },
  },

  MuiChip: {
    root: {
      borderRadius: sharedShape.borderRadius,
      fontWeight: 500,
    },
    colorPrimary: {
      backgroundColor: `${splunkBrand.green}25`,
      color: splunkBrand.greenLight,
    },
  },

  MuiTab: {
    root: {
      textTransform: 'none',
      fontWeight: 500,
      fontSize: '0.875rem',
      minWidth: 'auto',
      padding: '12px 16px',
    },
  },

  MuiTabs: {
    indicator: {
      height: 3,
      borderRadius: '3px 3px 0 0',
      backgroundColor: splunkBrand.green,
    },
  },

  MuiTableHead: {
    root: {
      '& th': {
        fontWeight: 600,
        backgroundColor: splunkGrays.darkBgSurface,
        borderBottom: `2px solid ${splunkGrays.darkBorder}`,
        color: splunkGrays.gray200,
      },
    },
  },

  MuiTableCell: {
    root: {
      borderBottom: `1px solid ${splunkGrays.darkBorderSubtle}`,
      padding: '12px 16px',
    },
  },

  MuiTableRow: {
    root: {
      '&:hover': {
        backgroundColor: splunkGrays.darkBgHover,
      },
    },
  },

  MuiAlert: {
    root: {
      borderRadius: sharedShape.borderRadius,
    },
    standardSuccess: {
      backgroundColor: splunkSemanticDark.successLight,
      color: splunkSemanticDark.successDark,
    },
    standardWarning: {
      backgroundColor: splunkSemanticDark.warningLight,
      color: splunkSemanticDark.warningDark,
    },
    standardError: {
      backgroundColor: splunkSemanticDark.errorLight,
      color: splunkSemanticDark.errorDark,
    },
    standardInfo: {
      backgroundColor: splunkSemanticDark.infoLight,
      color: splunkSemanticDark.infoDark,
    },
  },

  MuiSwitch: {
    switchBase: {
      '&.Mui-checked': {
        color: splunkBrand.green,
        '& + .MuiSwitch-track': {
          backgroundColor: splunkBrand.green,
        },
      },
    },
    track: {
      backgroundColor: splunkGrays.gray600,
    },
  },

  MuiLink: {
    root: {
      color: splunkBrand.greenLight,
      '&:hover': {
        color: splunkBrand.green,
      },
    },
  },

  MuiBreadcrumbs: {
    li: {
      '& a': {
        color: splunkBrand.greenLight,
        '&:hover': {
          color: splunkBrand.green,
        },
      },
    },
  },

  MuiDivider: {
    root: {
      backgroundColor: splunkGrays.darkBorder,
    },
  },

  MuiListItem: {
    root: {
      '&:hover': {
        backgroundColor: splunkGrays.darkBgHover,
      },
    },
  },

  MuiMenu: {
    paper: {
      backgroundColor: splunkGrays.darkBgElevated,
      border: `1px solid ${splunkGrays.darkBorder}`,
    },
  },

  MuiMenuItem: {
    root: {
      '&:hover': {
        backgroundColor: splunkGrays.darkBgHover,
      },
    },
  },

  MuiDialog: {
    paper: {
      backgroundColor: splunkGrays.darkBgElevated,
      border: `1px solid ${splunkGrays.darkBorder}`,
    },
  },

  MuiTooltip: {
    tooltip: {
      backgroundColor: splunkGrays.darkBgSurface,
      border: `1px solid ${splunkGrays.darkBorder}`,
      color: splunkGrays.gray100,
    },
  },
};

export default {
  light: splunkLightOverrides,
  dark: splunkDarkOverrides,
};

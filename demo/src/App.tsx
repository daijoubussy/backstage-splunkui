import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@material-ui/core/styles';
import CssBaseline from '@material-ui/core/CssBaseline';

import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import TeamsPage from './pages/TeamsPage';
import TeamDetailPage from './pages/TeamDetailPage';

// Create a dark theme based on Splunk colors
const splunkDarkTheme = createTheme({
  palette: {
    type: 'dark',
    primary: {
      main: '#65A637',
      light: '#7BB647',
      dark: '#4A8829',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#3B82F6',
      light: '#60A5FA',
      dark: '#1D4ED8',
    },
    error: {
      main: '#EF4444',
      light: '#FCA5A5',
      dark: '#DC2626',
    },
    warning: {
      main: '#F59E0B',
      light: '#FCD34D',
      dark: '#D97706',
    },
    info: {
      main: '#3B82F6',
      light: '#93C5FD',
      dark: '#1D4ED8',
    },
    success: {
      main: '#10B981',
      light: '#6EE7B7',
      dark: '#059669',
    },
    background: {
      default: '#171D21',
      paper: '#1E262C',
    },
    text: {
      primary: '#F3F4F6',
      secondary: '#9CA3AF',
      disabled: '#6B7280',
    },
    divider: '#3C4A57',
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif',
    fontSize: 14,
    h1: {
      fontSize: '2.25rem',
      fontWeight: 700,
    },
    h2: {
      fontSize: '1.875rem',
      fontWeight: 600,
    },
    h3: {
      fontSize: '1.5rem',
      fontWeight: 600,
    },
    h4: {
      fontSize: '1.25rem',
      fontWeight: 500,
    },
    h5: {
      fontSize: '1.125rem',
      fontWeight: 500,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 500,
    },
    body1: {
      fontSize: '0.875rem',
    },
    body2: {
      fontSize: '0.8125rem',
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 4,
  },
  overrides: {
    MuiCssBaseline: {
      '@global': {
        '*': {
          boxSizing: 'border-box',
        },
        html: {
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
        body: {
          backgroundColor: '#171D21',
          color: '#F3F4F6',
        },
        '::-webkit-scrollbar': {
          width: 8,
          height: 8,
        },
        '::-webkit-scrollbar-track': {
          background: '#1E262C',
        },
        '::-webkit-scrollbar-thumb': {
          background: '#3C4A57',
          borderRadius: 4,
          '&:hover': {
            background: '#4B5563',
          },
        },
      },
    },
    MuiButton: {
      root: {
        borderRadius: 4,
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
        backgroundColor: '#65A637',
        '&:hover': {
          backgroundColor: '#4A8829',
        },
      },
      outlined: {
        borderWidth: '1.5px',
        '&:hover': {
          borderWidth: '1.5px',
        },
      },
      outlinedPrimary: {
        borderColor: '#65A637',
        color: '#65A637',
        '&:hover': {
          borderColor: '#7BB647',
          backgroundColor: 'rgba(101, 166, 55, 0.1)',
        },
      },
    },
    MuiCard: {
      root: {
        backgroundColor: '#1E262C',
        border: '1px solid #3C4A57',
        borderRadius: 4,
      },
    },
    MuiPaper: {
      root: {
        backgroundImage: 'none',
        backgroundColor: '#1E262C',
      },
    },
    MuiChip: {
      root: {
        borderRadius: 4,
        fontWeight: 500,
      },
    },
    MuiTab: {
      root: {
        textTransform: 'none',
        fontWeight: 500,
        fontSize: '0.875rem',
        minWidth: 'auto',
      },
    },
    MuiTabs: {
      indicator: {
        height: 3,
        borderRadius: '3px 3px 0 0',
        backgroundColor: '#65A637',
      },
    },
    MuiTableHead: {
      root: {
        '& th': {
          fontWeight: 600,
          backgroundColor: '#252F38',
          borderBottom: '2px solid #3C4A57',
          color: '#9CA3AF',
        },
      },
    },
    MuiTableCell: {
      root: {
        borderBottom: '1px solid #2D3843',
        padding: '12px 16px',
      },
    },
    MuiTableRow: {
      root: {
        '&:hover': {
          backgroundColor: '#252F38',
        },
      },
    },
    MuiTextField: {
      root: {
        '& .MuiOutlinedInput-root': {
          '& fieldset': {
            borderColor: '#3C4A57',
          },
          '&:hover fieldset': {
            borderColor: '#4B5563',
          },
          '&.Mui-focused fieldset': {
            borderColor: '#65A637',
          },
        },
      },
    },
    MuiTooltip: {
      tooltip: {
        backgroundColor: '#252F38',
        border: '1px solid #3C4A57',
        color: '#F3F4F6',
        fontSize: '0.75rem',
      },
      arrow: {
        color: '#252F38',
      },
    },
    MuiDivider: {
      root: {
        backgroundColor: '#3C4A57',
      },
    },
  },
});

const App: React.FC = () => {
  return (
    <ThemeProvider theme={splunkDarkTheme}>
      <CssBaseline />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/teams" element={<TeamsPage />} />
            <Route path="/teams/:teamId" element={<TeamDetailPage />} />
            <Route path="/schedules" element={<DashboardPage />} />
            <Route path="/incidents" element={<DashboardPage />} />
            <Route path="/settings" element={<DashboardPage />} />
            <Route path="/help" element={<DashboardPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;

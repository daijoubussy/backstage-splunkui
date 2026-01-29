import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Box from '@material-ui/core/Box';
import Drawer from '@material-ui/core/Drawer';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';
import IconButton from '@material-ui/core/IconButton';
import Tooltip from '@material-ui/core/Tooltip';
import { makeStyles } from '@material-ui/core/styles';
import DashboardIcon from '@material-ui/icons/Dashboard';
import GroupIcon from '@material-ui/icons/Group';
import EventIcon from '@material-ui/icons/Event';
import WarningIcon from '@material-ui/icons/Warning';
import SettingsIcon from '@material-ui/icons/Settings';
import HelpOutlineIcon from '@material-ui/icons/HelpOutline';
import Brightness4Icon from '@material-ui/icons/Brightness4';
import NotificationsIcon from '@material-ui/icons/Notifications';
import PersonIcon from '@material-ui/icons/Person';

const DRAWER_WIDTH = 240;

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    minHeight: '100vh',
  },
  drawer: {
    width: DRAWER_WIDTH,
    flexShrink: 0,
  },
  drawerPaper: {
    width: DRAWER_WIDTH,
    backgroundColor: '#0D1117',
    borderRight: '1px solid #252F38',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '20px 16px',
  },
  logoIcon: {
    width: 32,
    height: 32,
    backgroundColor: '#65A637',
    borderRadius: 4,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#FFFFFF',
    fontWeight: 700,
    fontSize: '1.125rem',
  },
  logoText: {
    color: '#F3F4F6',
    fontSize: '1.125rem',
    fontWeight: 600,
  },
  logoSubtext: {
    color: '#6B7280',
    fontSize: '0.6875rem',
  },
  navSection: {
    padding: '8px 0',
  },
  navSectionTitle: {
    color: '#6B7280',
    fontSize: '0.6875rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    padding: '12px 16px 8px',
  },
  navItem: {
    padding: '8px 16px',
    margin: '2px 8px',
    borderRadius: 4,
    color: '#9CA3AF',
    '&:hover': {
      backgroundColor: '#171D21',
      color: '#F3F4F6',
    },
  },
  navItemActive: {
    backgroundColor: 'rgba(101, 166, 55, 0.15)',
    color: '#F3F4F6',
    borderLeft: '3px solid #65A637',
    marginLeft: 5,
    paddingLeft: 13,
    '&:hover': {
      backgroundColor: 'rgba(101, 166, 55, 0.2)',
    },
  },
  navItemIcon: {
    minWidth: 36,
    color: 'inherit',
  },
  navItemText: {
    '& .MuiListItemText-primary': {
      fontSize: '0.875rem',
      fontWeight: 500,
    },
  },
  divider: {
    backgroundColor: '#252F38',
    margin: '8px 16px',
  },
  content: {
    flexGrow: 1,
    backgroundColor: '#171D21',
    minHeight: '100vh',
  },
  topBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: '12px 24px',
    backgroundColor: '#0D1117',
    borderBottom: '1px solid #252F38',
    gap: 8,
  },
  topBarButton: {
    color: '#9CA3AF',
    '&:hover': {
      color: '#F3F4F6',
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
  },
  userButton: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '6px 12px',
    borderRadius: 4,
    color: '#E5E7EB',
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
  },
  userAvatar: {
    width: 28,
    height: 28,
    borderRadius: '50%',
    backgroundColor: '#65A637',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#FFFFFF',
    fontSize: '0.75rem',
    fontWeight: 600,
  },
  userName: {
    fontSize: '0.875rem',
    fontWeight: 500,
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: '#EF4444',
  },
}));

interface LayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { path: '/', label: 'Dashboard', icon: <DashboardIcon /> },
  { path: '/teams', label: 'Teams', icon: <GroupIcon /> },
  { path: '/schedules', label: 'Schedules', icon: <EventIcon /> },
  { path: '/incidents', label: 'Incidents', icon: <WarningIcon /> },
];

const bottomNavItems = [
  { path: '/settings', label: 'Settings', icon: <SettingsIcon /> },
  { path: '/help', label: 'Help', icon: <HelpOutlineIcon /> },
];

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const classes = useStyles();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string): boolean => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <Box className={classes.root}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        className={classes.drawer}
        classes={{ paper: classes.drawerPaper }}
      >
        {/* Logo */}
        <Box className={classes.logo}>
          <Box className={classes.logoIcon}>&gt;</Box>
          <Box>
            <Typography className={classes.logoText}>OnCall</Typography>
            <Typography className={classes.logoSubtext}>Splunk Theme Demo</Typography>
          </Box>
        </Box>

        <Divider className={classes.divider} />

        {/* Main Navigation */}
        <Box className={classes.navSection}>
          <Typography className={classes.navSectionTitle}>Main</Typography>
          <List>
            {navItems.map(item => (
              <ListItem
                button
                key={item.path}
                className={`${classes.navItem} ${isActive(item.path) ? classes.navItemActive : ''}`}
                onClick={() => navigate(item.path)}
              >
                <ListItemIcon className={classes.navItemIcon}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.label} className={classes.navItemText} />
              </ListItem>
            ))}
          </List>
        </Box>

        <Box style={{ flexGrow: 1 }} />

        {/* Bottom Navigation */}
        <Box className={classes.navSection}>
          <List>
            {bottomNavItems.map(item => (
              <ListItem
                button
                key={item.path}
                className={`${classes.navItem} ${isActive(item.path) ? classes.navItemActive : ''}`}
                onClick={() => navigate(item.path)}
              >
                <ListItemIcon className={classes.navItemIcon}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.label} className={classes.navItemText} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box className={classes.content}>
        {/* Top Bar */}
        <Box className={classes.topBar}>
          <Tooltip title="Toggle Dark Mode">
            <IconButton className={classes.topBarButton} size="small">
              <Brightness4Icon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Notifications">
            <IconButton className={classes.topBarButton} size="small" style={{ position: 'relative' }}>
              <NotificationsIcon />
              <Box className={classes.badge} />
            </IconButton>
          </Tooltip>
          <Box className={classes.userButton}>
            <Box className={classes.userAvatar}>AC</Box>
            <Typography className={classes.userName}>Alice Chen</Typography>
          </Box>
        </Box>

        {/* Page Content */}
        {children}
      </Box>
    </Box>
  );
};

export default Layout;

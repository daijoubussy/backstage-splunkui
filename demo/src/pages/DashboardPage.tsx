import React from 'react';
import Box from '@material-ui/core/Box';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import { makeStyles } from '@material-ui/core/styles';
import GroupIcon from '@material-ui/icons/Group';
import PersonIcon from '@material-ui/icons/Person';
import WarningIcon from '@material-ui/icons/Warning';
import AccessTimeIcon from '@material-ui/icons/AccessTime';
import TrendingUpIcon from '@material-ui/icons/TrendingUp';
import CheckCircleIcon from '@material-ui/icons/CheckCircle';
import AddIcon from '@material-ui/icons/Add';

import StatCard from '../components/StatCard';
import IncidentTable from '../components/IncidentTable';
import ScheduleCalendar from '../components/ScheduleCalendar';
import {
  mockDashboardStats,
  mockIncidents,
  mockEvents,
  mockTeams,
  getCurrentOnCall,
} from '../data/mockData';
import OnCallBadge from '../components/OnCallBadge';

const useStyles = makeStyles(theme => ({
  root: {
    padding: '24px 32px',
    minHeight: '100vh',
    backgroundColor: '#171D21',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  headerLeft: {},
  title: {
    color: '#F3F4F6',
    fontSize: '1.75rem',
    fontWeight: 600,
    marginBottom: 4,
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: '0.875rem',
  },
  headerActions: {
    display: 'flex',
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#65A637',
    color: '#FFFFFF',
    '&:hover': {
      backgroundColor: '#4A8829',
    },
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#F3F4F6',
    fontSize: '1.125rem',
    fontWeight: 600,
  },
  sectionLink: {
    color: '#65A637',
    fontSize: '0.875rem',
    cursor: 'pointer',
    '&:hover': {
      textDecoration: 'underline',
    },
  },
  onCallGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: 16,
  },
  onCallCard: {
    backgroundColor: '#1E262C',
    border: '1px solid #3C4A57',
    borderRadius: 4,
    padding: 16,
  },
  onCallTeamName: {
    color: '#9CA3AF',
    fontSize: '0.75rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: 12,
  },
  onCallList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
}));

export const DashboardPage: React.FC = () => {
  const classes = useStyles();

  const activeIncidents = mockIncidents.filter(i => i.status !== 'resolved');

  return (
    <Box className={classes.root}>
      {/* Header */}
      <Box className={classes.header}>
        <Box className={classes.headerLeft}>
          <Typography className={classes.title}>OnCall Dashboard</Typography>
          <Typography className={classes.subtitle}>
            Monitor on-call schedules, incidents, and team coverage
          </Typography>
        </Box>
        <Box className={classes.headerActions}>
          <Button
            variant="contained"
            className={classes.primaryButton}
            startIcon={<AddIcon />}
          >
            Create Incident
          </Button>
        </Box>
      </Box>

      {/* Stats Grid */}
      <Box className={classes.section}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              label="Total Teams"
              value={mockDashboardStats.totalTeams}
              icon={<GroupIcon />}
              iconColor="blue"
              trend={{
                value: '+2',
                direction: 'up',
                description: 'from last month',
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              label="Active Users"
              value={mockDashboardStats.totalUsers}
              icon={<PersonIcon />}
              iconColor="green"
              trend={{
                value: '+5',
                direction: 'up',
                description: 'from last month',
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              label="Active Incidents"
              value={mockDashboardStats.activeIncidents}
              icon={<WarningIcon />}
              iconColor="red"
              trend={{
                value: '-12%',
                direction: 'down',
                description: 'from yesterday',
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              label="Avg. Response Time"
              value={`${mockDashboardStats.mttrHours}h`}
              icon={<AccessTimeIcon />}
              iconColor="amber"
              trend={{
                value: '-0.5h',
                direction: 'down',
                description: 'improvement',
              }}
            />
          </Grid>
        </Grid>
      </Box>

      {/* Currently On-Call Section */}
      <Box className={classes.section}>
        <Box className={classes.sectionHeader}>
          <Typography className={classes.sectionTitle}>Currently On-Call</Typography>
          <Typography className={classes.sectionLink}>View all teams</Typography>
        </Box>
        <Box className={classes.onCallGrid}>
          {mockTeams.slice(0, 4).map(team => {
            const onCall = getCurrentOnCall(team.id);
            return (
              <Box key={team.id} className={classes.onCallCard}>
                <Typography className={classes.onCallTeamName}>{team.name}</Typography>
                <Box className={classes.onCallList}>
                  <OnCallBadge user={onCall.primary} role="primary" label="Primary" />
                  <OnCallBadge user={onCall.secondary} role="secondary" label="Secondary" />
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* Schedule Overview */}
      <Box className={classes.section}>
        <Box className={classes.sectionHeader}>
          <Typography className={classes.sectionTitle}>Schedule Overview</Typography>
          <Typography className={classes.sectionLink}>Manage schedules</Typography>
        </Box>
        <ScheduleCalendar events={mockEvents} />
      </Box>

      {/* Active Incidents */}
      <Box className={classes.section}>
        <Box className={classes.sectionHeader}>
          <Typography className={classes.sectionTitle}>
            Active Incidents ({activeIncidents.length})
          </Typography>
          <Typography className={classes.sectionLink}>View all incidents</Typography>
        </Box>
        <IncidentTable incidents={activeIncidents} />
      </Box>
    </Box>
  );
};

export default DashboardPage;

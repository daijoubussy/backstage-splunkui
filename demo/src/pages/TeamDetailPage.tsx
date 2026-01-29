import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Box from '@material-ui/core/Box';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Card from '@material-ui/core/Card';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Chip from '@material-ui/core/Chip';
import IconButton from '@material-ui/core/IconButton';
import Tooltip from '@material-ui/core/Tooltip';
import Divider from '@material-ui/core/Divider';
import { makeStyles } from '@material-ui/core/styles';
import ArrowBackIcon from '@material-ui/icons/ArrowBack';
import EditIcon from '@material-ui/icons/Edit';
import AddIcon from '@material-ui/icons/Add';
import DeleteIcon from '@material-ui/icons/Delete';
import ScheduleIcon from '@material-ui/icons/Schedule';
import PersonAddIcon from '@material-ui/icons/PersonAdd';

import ScheduleCalendar from '../components/ScheduleCalendar';
import IncidentTable from '../components/IncidentTable';
import OnCallBadge from '../components/OnCallBadge';
import UserAvatar from '../components/UserAvatar';
import StatusChip from '../components/StatusChip';
import {
  getTeamById,
  getRostersByTeam,
  getSchedulesByTeam,
  getEventsByTeam,
  getCurrentOnCall,
  getUserById,
  mockIncidents,
} from '../data/mockData';

const useStyles = makeStyles(theme => ({
  root: {
    padding: '24px 32px',
    minHeight: '100vh',
    backgroundColor: '#171D21',
  },
  backButton: {
    color: '#9CA3AF',
    marginBottom: 16,
    '&:hover': {
      color: '#E5E7EB',
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
  },
  header: {
    background: 'linear-gradient(135deg, #4A8829 0%, #65A637 100%)',
    borderRadius: 4,
    padding: '24px 32px',
    marginBottom: 24,
  },
  headerTop: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  title: {
    color: '#FFFFFF',
    fontSize: '1.75rem',
    fontWeight: 600,
    marginBottom: 8,
  },
  description: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: '0.9375rem',
    marginBottom: 16,
  },
  headerMeta: {
    display: 'flex',
    gap: 24,
    flexWrap: 'wrap',
  },
  metaItem: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: '0.8125rem',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  metaLabel: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  headerActions: {
    display: 'flex',
    gap: 8,
  },
  editButton: {
    color: '#FFFFFF',
    borderColor: 'rgba(255, 255, 255, 0.5)',
    '&:hover': {
      borderColor: '#FFFFFF',
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
  },
  tabs: {
    borderBottom: '1px solid #3C4A57',
    marginBottom: 24,
    '& .MuiTabs-indicator': {
      backgroundColor: '#65A637',
      height: 3,
    },
  },
  tab: {
    color: '#9CA3AF',
    textTransform: 'none',
    fontSize: '0.9375rem',
    fontWeight: 500,
    minWidth: 100,
    '&.Mui-selected': {
      color: '#F3F4F6',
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
  addButton: {
    color: '#65A637',
    borderColor: '#65A637',
    '&:hover': {
      backgroundColor: 'rgba(101, 166, 55, 0.1)',
      borderColor: '#7BB647',
    },
  },
  card: {
    backgroundColor: '#1E262C',
    border: '1px solid #3C4A57',
    borderRadius: 4,
    padding: 20,
    marginBottom: 16,
  },
  rosterHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  rosterName: {
    color: '#F3F4F6',
    fontSize: '1rem',
    fontWeight: 600,
  },
  rosterActions: {
    display: 'flex',
    gap: 4,
  },
  iconButton: {
    color: '#6B7280',
    padding: 6,
    '&:hover': {
      color: '#65A637',
      backgroundColor: 'rgba(101, 166, 55, 0.1)',
    },
  },
  deleteButton: {
    color: '#6B7280',
    padding: 6,
    '&:hover': {
      color: '#EF4444',
      backgroundColor: 'rgba(239, 68, 68, 0.1)',
    },
  },
  userList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  userRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '8px 12px',
    backgroundColor: '#252F38',
    borderRadius: 4,
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  userName: {
    color: '#E5E7EB',
    fontSize: '0.875rem',
    fontWeight: 500,
  },
  userEmail: {
    color: '#6B7280',
    fontSize: '0.75rem',
  },
  scheduleCard: {
    backgroundColor: '#1E262C',
    border: '1px solid #3C4A57',
    borderRadius: 4,
    padding: 16,
  },
  scheduleHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  scheduleName: {
    color: '#F3F4F6',
    fontSize: '0.9375rem',
    fontWeight: 600,
  },
  scheduleDetails: {
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap',
  },
  scheduleDetail: {
    color: '#9CA3AF',
    fontSize: '0.8125rem',
  },
  scheduleDetailLabel: {
    color: '#6B7280',
  },
  onCallSection: {
    display: 'flex',
    gap: 16,
    marginBottom: 24,
  },
  onCallCard: {
    flex: 1,
    backgroundColor: '#1E262C',
    border: '1px solid #3C4A57',
    borderRadius: 4,
    padding: 16,
  },
  onCallTitle: {
    color: '#9CA3AF',
    fontSize: '0.75rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: 12,
  },
  notFound: {
    textAlign: 'center',
    padding: '64px 32px',
  },
  notFoundTitle: {
    color: '#E5E7EB',
    fontSize: '1.25rem',
    fontWeight: 600,
    marginBottom: 8,
  },
  notFoundDescription: {
    color: '#6B7280',
    marginBottom: 24,
  },
}));

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => {
  return (
    <div hidden={value !== index}>
      {value === index && <Box>{children}</Box>}
    </div>
  );
};

export const TeamDetailPage: React.FC = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const { teamId } = useParams<{ teamId: string }>();
  const [tabValue, setTabValue] = useState(0);

  const team = getTeamById(teamId || '');
  const rosters = getRostersByTeam(teamId || '');
  const schedules = getSchedulesByTeam(teamId || '');
  const events = getEventsByTeam(teamId || '');
  const onCall = getCurrentOnCall(teamId || '');
  const teamIncidents = mockIncidents.filter(i => i.teamId === teamId);

  if (!team) {
    return (
      <Box className={classes.root}>
        <Button
          className={classes.backButton}
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/teams')}
        >
          Back to Teams
        </Button>
        <Box className={classes.notFound}>
          <Typography className={classes.notFoundTitle}>Team not found</Typography>
          <Typography className={classes.notFoundDescription}>
            The team you're looking for doesn't exist or has been deleted.
          </Typography>
          <Button
            variant="contained"
            style={{ backgroundColor: '#65A637', color: '#fff' }}
            onClick={() => navigate('/teams')}
          >
            View All Teams
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box className={classes.root}>
      {/* Back Button */}
      <Button
        className={classes.backButton}
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/teams')}
      >
        Back to Teams
      </Button>

      {/* Header */}
      <Box className={classes.header}>
        <Box className={classes.headerTop}>
          <Box>
            <Typography className={classes.title}>{team.name}</Typography>
            <Typography className={classes.description}>{team.description}</Typography>
            <Box className={classes.headerMeta}>
              <Box className={classes.metaItem}>
                <span className={classes.metaLabel}>Timezone:</span>
                <span>{team.timezone}</span>
              </Box>
              {team.slack && (
                <Box className={classes.metaItem}>
                  <span className={classes.metaLabel}>Slack:</span>
                  <span>{team.slack}</span>
                </Box>
              )}
              {team.email && (
                <Box className={classes.metaItem}>
                  <span className={classes.metaLabel}>Email:</span>
                  <span>{team.email}</span>
                </Box>
              )}
            </Box>
          </Box>
          <Box className={classes.headerActions}>
            <Button
              variant="outlined"
              className={classes.editButton}
              startIcon={<EditIcon />}
            >
              Edit Team
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Current On-Call */}
      <Box className={classes.onCallSection}>
        <Box className={classes.onCallCard}>
          <Typography className={classes.onCallTitle}>Primary On-Call</Typography>
          <OnCallBadge user={onCall.primary} role="primary" />
        </Box>
        <Box className={classes.onCallCard}>
          <Typography className={classes.onCallTitle}>Secondary On-Call</Typography>
          <OnCallBadge user={onCall.secondary} role="secondary" />
        </Box>
      </Box>

      {/* Tabs */}
      <Tabs
        value={tabValue}
        onChange={(_, newValue) => setTabValue(newValue)}
        className={classes.tabs}
      >
        <Tab label="Schedule" className={classes.tab} />
        <Tab label="Rosters" className={classes.tab} />
        <Tab label="Schedules" className={classes.tab} />
        <Tab label="Incidents" className={classes.tab} />
      </Tabs>

      {/* Schedule Tab */}
      <TabPanel value={tabValue} index={0}>
        <Box className={classes.section}>
          <Box className={classes.sectionHeader}>
            <Typography className={classes.sectionTitle}>Weekly Schedule</Typography>
            <Button
              variant="outlined"
              size="small"
              className={classes.addButton}
              startIcon={<AddIcon />}
            >
              Add Override
            </Button>
          </Box>
          <ScheduleCalendar events={events} teamId={team.id} />
        </Box>
      </TabPanel>

      {/* Rosters Tab */}
      <TabPanel value={tabValue} index={1}>
        <Box className={classes.section}>
          <Box className={classes.sectionHeader}>
            <Typography className={classes.sectionTitle}>
              Rosters ({rosters.length})
            </Typography>
            <Button
              variant="outlined"
              size="small"
              className={classes.addButton}
              startIcon={<AddIcon />}
            >
              Create Roster
            </Button>
          </Box>

          {rosters.map(roster => (
            <Card key={roster.id} className={classes.card} elevation={0}>
              <Box className={classes.rosterHeader}>
                <Typography className={classes.rosterName}>{roster.name}</Typography>
                <Box className={classes.rosterActions}>
                  <Tooltip title="Add User">
                    <IconButton className={classes.iconButton} size="small">
                      <PersonAddIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Edit Roster">
                    <IconButton className={classes.iconButton} size="small">
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete Roster">
                    <IconButton className={classes.deleteButton} size="small">
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              </Box>

              <Box className={classes.userList}>
                {roster.users.map(user => (
                  <Box key={user.id} className={classes.userRow}>
                    <Box className={classes.userInfo}>
                      <UserAvatar user={user} size="small" />
                      <Box>
                        <Typography className={classes.userName}>{user.name}</Typography>
                        <Typography className={classes.userEmail}>{user.email}</Typography>
                      </Box>
                    </Box>
                    <Box style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {roster.outOfRotation.includes(user.id) && (
                        <StatusChip label="Out of Rotation" variant="inactive" />
                      )}
                      <Tooltip title="Remove from Roster">
                        <IconButton className={classes.deleteButton} size="small">
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Card>
          ))}
        </Box>
      </TabPanel>

      {/* Schedules Tab */}
      <TabPanel value={tabValue} index={2}>
        <Box className={classes.section}>
          <Box className={classes.sectionHeader}>
            <Typography className={classes.sectionTitle}>
              Schedule Templates ({schedules.length})
            </Typography>
            <Button
              variant="outlined"
              size="small"
              className={classes.addButton}
              startIcon={<AddIcon />}
            >
              Create Schedule
            </Button>
          </Box>

          <Grid container spacing={2}>
            {schedules.map(schedule => {
              const roster = rosters.find(r => r.id === schedule.rosterId);
              return (
                <Grid item xs={12} md={6} key={schedule.id}>
                  <Card className={classes.scheduleCard} elevation={0}>
                    <Box className={classes.scheduleHeader}>
                      <Box style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <ScheduleIcon style={{ color: '#65A637', fontSize: 20 }} />
                        <Typography className={classes.scheduleName}>
                          {schedule.name}
                        </Typography>
                      </Box>
                      <StatusChip
                        label={schedule.isActive ? 'Active' : 'Inactive'}
                        variant={schedule.isActive ? 'active' : 'inactive'}
                      />
                    </Box>
                    <Box className={classes.scheduleDetails}>
                      <Box className={classes.scheduleDetail}>
                        <span className={classes.scheduleDetailLabel}>Rotation: </span>
                        {schedule.rotationType}
                      </Box>
                      <Box className={classes.scheduleDetail}>
                        <span className={classes.scheduleDetailLabel}>Roster: </span>
                        {roster?.name || 'Unknown'}
                      </Box>
                      <Box className={classes.scheduleDetail}>
                        <span className={classes.scheduleDetailLabel}>Handoff: </span>
                        {schedule.handoffTime}
                      </Box>
                      <Box className={classes.scheduleDetail}>
                        <span className={classes.scheduleDetailLabel}>Timezone: </span>
                        {schedule.timezone}
                      </Box>
                    </Box>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </TabPanel>

      {/* Incidents Tab */}
      <TabPanel value={tabValue} index={3}>
        <Box className={classes.section}>
          <Box className={classes.sectionHeader}>
            <Typography className={classes.sectionTitle}>
              Incidents ({teamIncidents.length})
            </Typography>
          </Box>
          <IncidentTable incidents={teamIncidents} showTeam={false} />
        </Box>
      </TabPanel>
    </Box>
  );
};

export default TeamDetailPage;

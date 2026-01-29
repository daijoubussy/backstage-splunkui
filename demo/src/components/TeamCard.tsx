import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardActions from '@material-ui/core/CardActions';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Box from '@material-ui/core/Box';
import Chip from '@material-ui/core/Chip';
import Divider from '@material-ui/core/Divider';
import { makeStyles } from '@material-ui/core/styles';
import GroupIcon from '@material-ui/icons/Group';
import ScheduleIcon from '@material-ui/icons/Schedule';
import { Team, getCurrentOnCall, getUserById } from '../data/mockData';
import UserAvatar from './UserAvatar';

const useStyles = makeStyles(theme => ({
  card: {
    backgroundColor: '#1E262C',
    border: '1px solid #3C4A57',
    borderRadius: 4,
    transition: 'border-color 0.2s, box-shadow 0.2s',
    '&:hover': {
      borderColor: '#65A637',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
    },
  },
  header: {
    background: 'linear-gradient(135deg, #4A8829 0%, #65A637 100%)',
    padding: '16px 20px',
    marginBottom: 0,
  },
  title: {
    color: '#FFFFFF',
    fontWeight: 600,
    fontSize: '1.125rem',
  },
  description: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: '0.8125rem',
    marginTop: 4,
  },
  content: {
    padding: '16px 20px',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#9CA3AF',
    fontSize: '0.75rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: 8,
  },
  onCallRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  onCallLabel: {
    color: '#6B7280',
    fontSize: '0.75rem',
    width: 70,
  },
  onCallName: {
    color: '#F3F4F6',
    fontSize: '0.8125rem',
    fontWeight: 500,
  },
  noOnCall: {
    color: '#6B7280',
    fontSize: '0.8125rem',
    fontStyle: 'italic',
  },
  stats: {
    display: 'flex',
    gap: 16,
    marginTop: 12,
  },
  stat: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    color: '#9CA3AF',
    fontSize: '0.8125rem',
  },
  statIcon: {
    fontSize: '1rem',
    color: '#6B7280',
  },
  services: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  serviceChip: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    color: '#60A5FA',
    fontSize: '0.75rem',
    height: 24,
  },
  actions: {
    padding: '12px 20px',
    borderTop: '1px solid #2D3843',
    justifyContent: 'flex-end',
  },
  viewButton: {
    color: '#65A637',
    '&:hover': {
      backgroundColor: 'rgba(101, 166, 55, 0.1)',
    },
  },
  divider: {
    backgroundColor: '#2D3843',
    margin: '12px 0',
  },
}));

interface TeamCardProps {
  team: Team;
}

export const TeamCard: React.FC<TeamCardProps> = ({ team }) => {
  const classes = useStyles();
  const navigate = useNavigate();
  const onCall = getCurrentOnCall(team.id);

  return (
    <Card className={classes.card} elevation={0}>
      <Box className={classes.header}>
        <Typography className={classes.title}>{team.name}</Typography>
        <Typography className={classes.description}>{team.description}</Typography>
      </Box>

      <CardContent className={classes.content}>
        <Box className={classes.section}>
          <Typography className={classes.sectionTitle}>Currently On-Call</Typography>

          <Box className={classes.onCallRow}>
            <Typography className={classes.onCallLabel}>Primary:</Typography>
            {onCall.primary ? (
              <>
                <UserAvatar user={onCall.primary} size="small" />
                <Typography className={classes.onCallName}>{onCall.primary.name}</Typography>
              </>
            ) : (
              <Typography className={classes.noOnCall}>Not assigned</Typography>
            )}
          </Box>

          <Box className={classes.onCallRow}>
            <Typography className={classes.onCallLabel}>Secondary:</Typography>
            {onCall.secondary ? (
              <>
                <UserAvatar user={onCall.secondary} size="small" />
                <Typography className={classes.onCallName}>{onCall.secondary.name}</Typography>
              </>
            ) : (
              <Typography className={classes.noOnCall}>Not assigned</Typography>
            )}
          </Box>
        </Box>

        <Divider className={classes.divider} />

        <Box className={classes.stats}>
          <Box className={classes.stat}>
            <GroupIcon className={classes.statIcon} />
            <span>{team.rostersCount} rosters</span>
          </Box>
          <Box className={classes.stat}>
            <ScheduleIcon className={classes.statIcon} />
            <span>{team.schedulesCount} schedules</span>
          </Box>
        </Box>

        {team.services.length > 0 && (
          <Box className={classes.services}>
            {team.services.slice(0, 4).map(service => (
              <Chip
                key={service}
                label={service}
                size="small"
                className={classes.serviceChip}
              />
            ))}
            {team.services.length > 4 && (
              <Chip
                label={`+${team.services.length - 4}`}
                size="small"
                className={classes.serviceChip}
              />
            )}
          </Box>
        )}
      </CardContent>

      <CardActions className={classes.actions}>
        <Button
          size="small"
          className={classes.viewButton}
          onClick={() => navigate(`/teams/${team.id}`)}
        >
          View Team
        </Button>
      </CardActions>
    </Card>
  );
};

export default TeamCard;

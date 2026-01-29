import React from 'react';
import Box from '@material-ui/core/Box';
import Typography from '@material-ui/core/Typography';
import { makeStyles } from '@material-ui/core/styles';
import { User } from '../data/mockData';
import UserAvatar from './UserAvatar';
import StatusChip from './StatusChip';

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '12px 16px',
    backgroundColor: 'rgba(101, 166, 55, 0.1)',
    borderRadius: 4,
    border: '1px solid rgba(101, 166, 55, 0.3)',
  },
  userInfo: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontWeight: 600,
    color: '#F3F4F6',
    fontSize: '0.875rem',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  contact: {
    color: '#9CA3AF',
    fontSize: '0.75rem',
  },
  empty: {
    padding: '12px 16px',
    backgroundColor: 'rgba(156, 163, 175, 0.1)',
    borderRadius: 4,
    border: '1px dashed #4B5563',
  },
  emptyText: {
    color: '#6B7280',
    fontSize: '0.875rem',
    fontStyle: 'italic',
  },
}));

interface OnCallBadgeProps {
  user?: User;
  role: 'primary' | 'secondary' | 'shadow';
  label?: string;
}

export const OnCallBadge: React.FC<OnCallBadgeProps> = ({
  user,
  role,
  label,
}) => {
  const classes = useStyles();

  if (!user) {
    return (
      <Box className={classes.empty}>
        <Typography className={classes.emptyText}>
          No {label || role} on-call assigned
        </Typography>
      </Box>
    );
  }

  return (
    <Box className={classes.root}>
      <UserAvatar user={user} size="medium" />
      <Box className={classes.userInfo}>
        <Typography className={classes.name}>{user.name}</Typography>
        <Typography className={classes.contact}>{user.email}</Typography>
      </Box>
      <StatusChip label={label || role} variant={role} />
    </Box>
  );
};

export default OnCallBadge;

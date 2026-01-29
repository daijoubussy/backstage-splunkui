import React from 'react';
import Avatar from '@material-ui/core/Avatar';
import Tooltip from '@material-ui/core/Tooltip';
import { makeStyles } from '@material-ui/core/styles';
import { User } from '../data/mockData';

const useStyles = makeStyles(theme => ({
  avatar: {
    width: 36,
    height: 36,
    fontSize: '0.875rem',
    fontWeight: 600,
    backgroundColor: '#65A637',
    color: '#FFFFFF',
  },
  avatarSmall: {
    width: 28,
    height: 28,
    fontSize: '0.75rem',
  },
  avatarLarge: {
    width: 48,
    height: 48,
    fontSize: '1rem',
  },
  inactive: {
    backgroundColor: '#4B5563',
    opacity: 0.7,
  },
}));

interface UserAvatarProps {
  user: User;
  size?: 'small' | 'medium' | 'large';
  showTooltip?: boolean;
}

const getInitials = (name: string): string => {
  const parts = name.split(' ');
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
};

// Generate consistent color from name
const getColorFromName = (name: string): string => {
  const colors = [
    '#65A637', // Splunk green
    '#3B82F6', // Blue
    '#8B5CF6', // Violet
    '#06B6D4', // Cyan
    '#F59E0B', // Amber
    '#10B981', // Emerald
    '#EC4899', // Pink
    '#F97316', // Orange
  ];

  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

export const UserAvatar: React.FC<UserAvatarProps> = ({
  user,
  size = 'medium',
  showTooltip = true,
}) => {
  const classes = useStyles();

  const sizeClass = size === 'small'
    ? classes.avatarSmall
    : size === 'large'
      ? classes.avatarLarge
      : '';

  const avatar = (
    <Avatar
      className={`${classes.avatar} ${sizeClass} ${!user.isActive ? classes.inactive : ''}`}
      style={{ backgroundColor: getColorFromName(user.name) }}
    >
      {getInitials(user.name)}
    </Avatar>
  );

  if (showTooltip) {
    return (
      <Tooltip title={`${user.name}${!user.isActive ? ' (Inactive)' : ''}`} arrow>
        {avatar}
      </Tooltip>
    );
  }

  return avatar;
};

export default UserAvatar;

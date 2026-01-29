import React from 'react';
import Chip from '@material-ui/core/Chip';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles(theme => ({
  critical: {
    backgroundColor: '#7F1D1D',
    color: '#FCA5A5',
    fontWeight: 600,
  },
  high: {
    backgroundColor: '#7F1D1D',
    color: '#FCA5A5',
  },
  medium: {
    backgroundColor: '#78350F',
    color: '#FCD34D',
  },
  low: {
    backgroundColor: '#064E3B',
    color: '#6EE7B7',
  },
  triggered: {
    backgroundColor: '#7F1D1D',
    color: '#FCA5A5',
    animation: '$pulse 2s infinite',
  },
  acknowledged: {
    backgroundColor: '#78350F',
    color: '#FCD34D',
  },
  resolved: {
    backgroundColor: '#064E3B',
    color: '#6EE7B7',
  },
  primary: {
    backgroundColor: 'rgba(101, 166, 55, 0.2)',
    color: '#7BB647',
    fontWeight: 600,
  },
  secondary: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    color: '#60A5FA',
  },
  shadow: {
    backgroundColor: 'rgba(156, 163, 175, 0.2)',
    color: '#9CA3AF',
  },
  active: {
    backgroundColor: '#064E3B',
    color: '#6EE7B7',
  },
  inactive: {
    backgroundColor: 'rgba(156, 163, 175, 0.2)',
    color: '#9CA3AF',
  },
  '@keyframes pulse': {
    '0%, 100%': {
      opacity: 1,
    },
    '50%': {
      opacity: 0.7,
    },
  },
}));

type ChipVariant =
  | 'critical'
  | 'high'
  | 'medium'
  | 'low'
  | 'triggered'
  | 'acknowledged'
  | 'resolved'
  | 'primary'
  | 'secondary'
  | 'shadow'
  | 'active'
  | 'inactive';

interface StatusChipProps {
  label: string;
  variant: ChipVariant;
  size?: 'small' | 'medium';
}

export const StatusChip: React.FC<StatusChipProps> = ({
  label,
  variant,
  size = 'small',
}) => {
  const classes = useStyles();

  return (
    <Chip
      label={label}
      size={size}
      className={classes[variant]}
    />
  );
};

export default StatusChip;

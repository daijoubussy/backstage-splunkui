import React from 'react';
import Card from '@material-ui/core/Card';
import Box from '@material-ui/core/Box';
import Typography from '@material-ui/core/Typography';
import { makeStyles } from '@material-ui/core/styles';
import TrendingUpIcon from '@material-ui/icons/TrendingUp';
import TrendingDownIcon from '@material-ui/icons/TrendingDown';

const useStyles = makeStyles(theme => ({
  card: {
    backgroundColor: '#1E262C',
    border: '1px solid #3C4A57',
    borderRadius: 4,
    padding: '20px 24px',
    height: '100%',
  },
  header: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 4,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconGreen: {
    backgroundColor: 'rgba(101, 166, 55, 0.2)',
    color: '#65A637',
  },
  iconBlue: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    color: '#3B82F6',
  },
  iconRed: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    color: '#EF4444',
  },
  iconAmber: {
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    color: '#F59E0B',
  },
  iconCyan: {
    backgroundColor: 'rgba(6, 182, 212, 0.2)',
    color: '#06B6D4',
  },
  label: {
    color: '#9CA3AF',
    fontSize: '0.8125rem',
    fontWeight: 500,
    marginBottom: 4,
  },
  value: {
    color: '#F3F4F6',
    fontSize: '2rem',
    fontWeight: 700,
    lineHeight: 1.2,
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    marginTop: 12,
  },
  trend: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    fontSize: '0.8125rem',
  },
  trendUp: {
    color: '#10B981',
  },
  trendDown: {
    color: '#EF4444',
  },
  trendNeutral: {
    color: '#9CA3AF',
  },
  trendIcon: {
    fontSize: '1rem',
  },
  description: {
    color: '#6B7280',
    fontSize: '0.75rem',
    marginLeft: 8,
  },
}));

type IconColor = 'green' | 'blue' | 'red' | 'amber' | 'cyan';
type TrendDirection = 'up' | 'down' | 'neutral';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  iconColor?: IconColor;
  trend?: {
    value: string;
    direction: TrendDirection;
    description?: string;
  };
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  iconColor = 'green',
  trend,
}) => {
  const classes = useStyles();

  const getIconColorClass = (color: IconColor): string => {
    switch (color) {
      case 'green':
        return classes.iconGreen;
      case 'blue':
        return classes.iconBlue;
      case 'red':
        return classes.iconRed;
      case 'amber':
        return classes.iconAmber;
      case 'cyan':
        return classes.iconCyan;
      default:
        return classes.iconGreen;
    }
  };

  const getTrendClass = (direction: TrendDirection): string => {
    switch (direction) {
      case 'up':
        return classes.trendUp;
      case 'down':
        return classes.trendDown;
      default:
        return classes.trendNeutral;
    }
  };

  return (
    <Card className={classes.card} elevation={0}>
      <Box className={classes.header}>
        <Box>
          <Typography className={classes.label}>{label}</Typography>
          <Typography className={classes.value}>{value}</Typography>
        </Box>
        <Box className={`${classes.iconWrapper} ${getIconColorClass(iconColor)}`}>
          {icon}
        </Box>
      </Box>

      {trend && (
        <Box className={classes.footer}>
          <Box className={`${classes.trend} ${getTrendClass(trend.direction)}`}>
            {trend.direction === 'up' && <TrendingUpIcon className={classes.trendIcon} />}
            {trend.direction === 'down' && <TrendingDownIcon className={classes.trendIcon} />}
            <span>{trend.value}</span>
          </Box>
          {trend.description && (
            <Typography className={classes.description}>{trend.description}</Typography>
          )}
        </Box>
      )}
    </Card>
  );
};

export default StatCard;

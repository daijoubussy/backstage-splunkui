import React from 'react';
import Box from '@material-ui/core/Box';
import Typography from '@material-ui/core/Typography';
import Tooltip from '@material-ui/core/Tooltip';
import { makeStyles } from '@material-ui/core/styles';
import { OnCallEvent, getUserById } from '../data/mockData';

const useStyles = makeStyles(theme => ({
  root: {
    backgroundColor: '#1E262C',
    border: '1px solid #3C4A57',
    borderRadius: 4,
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    backgroundColor: '#252F38',
    borderBottom: '1px solid #3C4A57',
  },
  dayHeader: {
    flex: 1,
    padding: '12px 8px',
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: '0.75rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    '&:not(:last-child)': {
      borderRight: '1px solid #3C4A57',
    },
  },
  todayHeader: {
    backgroundColor: 'rgba(101, 166, 55, 0.15)',
    color: '#7BB647',
  },
  body: {
    display: 'flex',
    minHeight: 200,
  },
  dayColumn: {
    flex: 1,
    borderRight: '1px solid #2D3843',
    padding: 4,
    '&:last-child': {
      borderRight: 'none',
    },
  },
  todayColumn: {
    backgroundColor: 'rgba(101, 166, 55, 0.05)',
  },
  dateLabel: {
    textAlign: 'center',
    padding: '8px 4px',
    color: '#6B7280',
    fontSize: '0.8125rem',
  },
  todayDate: {
    color: '#7BB647',
    fontWeight: 600,
  },
  eventsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    padding: '0 4px',
  },
  event: {
    padding: '6px 8px',
    borderRadius: 4,
    fontSize: '0.75rem',
    cursor: 'pointer',
    transition: 'transform 0.1s, box-shadow 0.1s',
    '&:hover': {
      transform: 'scale(1.02)',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
    },
  },
  primaryEvent: {
    backgroundColor: 'rgba(101, 166, 55, 0.25)',
    borderLeft: '3px solid #65A637',
    color: '#A7F3D0',
  },
  secondaryEvent: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    borderLeft: '3px solid #3B82F6',
    color: '#93C5FD',
  },
  shadowEvent: {
    backgroundColor: 'rgba(156, 163, 175, 0.15)',
    borderLeft: '3px solid #6B7280',
    color: '#9CA3AF',
  },
  overrideEvent: {
    backgroundColor: 'rgba(249, 115, 22, 0.2)',
    borderLeft: '3px solid #F97316',
    color: '#FDBA74',
  },
  eventRole: {
    fontWeight: 600,
    textTransform: 'uppercase',
    fontSize: '0.625rem',
    letterSpacing: '0.05em',
    marginBottom: 2,
  },
  eventUser: {
    fontWeight: 500,
  },
  eventTime: {
    fontSize: '0.625rem',
    opacity: 0.8,
    marginTop: 2,
  },
  legend: {
    display: 'flex',
    gap: 16,
    padding: '12px 16px',
    borderTop: '1px solid #3C4A57',
    backgroundColor: '#252F38',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    fontSize: '0.75rem',
    color: '#9CA3AF',
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 2,
  },
}));

interface ScheduleCalendarProps {
  events: OnCallEvent[];
  teamId?: string;
}

const getDaysOfWeek = (): Date[] => {
  const today = new Date();
  const days: Date[] = [];

  // Start from 3 days ago
  for (let i = -3; i <= 3; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    days.push(d);
  }

  return days;
};

const formatDayName = (date: Date): string => {
  return date.toLocaleDateString('en-US', { weekday: 'short' });
};

const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const isToday = (date: Date): boolean => {
  const today = new Date();
  return date.toDateString() === today.toDateString();
};

const getEventsForDay = (events: OnCallEvent[], day: Date): OnCallEvent[] => {
  return events.filter(event => {
    const dayStart = new Date(day);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(day);
    dayEnd.setHours(23, 59, 59, 999);

    return event.start <= dayEnd && event.end >= dayStart;
  });
};

export const ScheduleCalendar: React.FC<ScheduleCalendarProps> = ({
  events,
  teamId,
}) => {
  const classes = useStyles();
  const days = getDaysOfWeek();

  const filteredEvents = teamId
    ? events.filter(e => e.teamId === teamId)
    : events;

  const getEventClass = (event: OnCallEvent): string => {
    if (event.isOverride) return classes.overrideEvent;
    switch (event.role) {
      case 'primary':
        return classes.primaryEvent;
      case 'secondary':
        return classes.secondaryEvent;
      case 'shadow':
        return classes.shadowEvent;
      default:
        return classes.primaryEvent;
    }
  };

  return (
    <Box className={classes.root}>
      {/* Header */}
      <Box className={classes.header}>
        {days.map(day => (
          <Box
            key={day.toISOString()}
            className={`${classes.dayHeader} ${isToday(day) ? classes.todayHeader : ''}`}
          >
            {formatDayName(day)}
          </Box>
        ))}
      </Box>

      {/* Body */}
      <Box className={classes.body}>
        {days.map(day => {
          const dayEvents = getEventsForDay(filteredEvents, day);

          return (
            <Box
              key={day.toISOString()}
              className={`${classes.dayColumn} ${isToday(day) ? classes.todayColumn : ''}`}
            >
              <Typography
                className={`${classes.dateLabel} ${isToday(day) ? classes.todayDate : ''}`}
              >
                {formatDate(day)}
              </Typography>

              <Box className={classes.eventsContainer}>
                {dayEvents.map(event => {
                  const user = getUserById(event.userId);
                  const tooltipContent = (
                    <>
                      <div><strong>{user?.name || 'Unknown'}</strong></div>
                      <div>{event.role} on-call</div>
                      {event.note && <div style={{ marginTop: 4, fontStyle: 'italic' }}>{event.note}</div>}
                    </>
                  );

                  return (
                    <Tooltip key={event.id} title={tooltipContent} arrow placement="top">
                      <Box className={`${classes.event} ${getEventClass(event)}`}>
                        <div className={classes.eventRole}>
                          {event.isOverride ? 'Override' : event.role}
                        </div>
                        <div className={classes.eventUser}>
                          {user?.name?.split(' ')[0] || 'Unknown'}
                        </div>
                      </Box>
                    </Tooltip>
                  );
                })}
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* Legend */}
      <Box className={classes.legend}>
        <Box className={classes.legendItem}>
          <Box className={classes.legendDot} style={{ backgroundColor: '#65A637' }} />
          <span>Primary</span>
        </Box>
        <Box className={classes.legendItem}>
          <Box className={classes.legendDot} style={{ backgroundColor: '#3B82F6' }} />
          <span>Secondary</span>
        </Box>
        <Box className={classes.legendItem}>
          <Box className={classes.legendDot} style={{ backgroundColor: '#6B7280' }} />
          <span>Shadow</span>
        </Box>
        <Box className={classes.legendItem}>
          <Box className={classes.legendDot} style={{ backgroundColor: '#F97316' }} />
          <span>Override</span>
        </Box>
      </Box>
    </Box>
  );
};

export default ScheduleCalendar;

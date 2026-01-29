import React from 'react';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import Paper from '@material-ui/core/Paper';
import IconButton from '@material-ui/core/IconButton';
import Tooltip from '@material-ui/core/Tooltip';
import { makeStyles } from '@material-ui/core/styles';
import CheckCircleIcon from '@material-ui/icons/CheckCircle';
import VisibilityIcon from '@material-ui/icons/Visibility';
import { Incident, getUserById, getTeamById } from '../data/mockData';
import StatusChip from './StatusChip';
import UserAvatar from './UserAvatar';

const useStyles = makeStyles(theme => ({
  container: {
    backgroundColor: '#1E262C',
    border: '1px solid #3C4A57',
    borderRadius: 4,
  },
  table: {
    minWidth: 650,
  },
  headerCell: {
    backgroundColor: '#252F38',
    color: '#9CA3AF',
    fontWeight: 600,
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    borderBottom: '2px solid #3C4A57',
    padding: '12px 16px',
  },
  cell: {
    borderBottom: '1px solid #2D3843',
    color: '#E5E7EB',
    padding: '12px 16px',
  },
  titleCell: {
    maxWidth: 300,
  },
  title: {
    fontWeight: 500,
    color: '#F3F4F6',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  teamName: {
    color: '#9CA3AF',
    fontSize: '0.75rem',
  },
  assignee: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  assigneeName: {
    fontSize: '0.8125rem',
  },
  timestamp: {
    color: '#9CA3AF',
    fontSize: '0.8125rem',
  },
  duration: {
    color: '#6B7280',
    fontSize: '0.75rem',
  },
  actions: {
    display: 'flex',
    gap: 4,
  },
  actionButton: {
    color: '#9CA3AF',
    padding: 6,
    '&:hover': {
      color: '#65A637',
      backgroundColor: 'rgba(101, 166, 55, 0.1)',
    },
  },
  resolveButton: {
    color: '#9CA3AF',
    padding: 6,
    '&:hover': {
      color: '#10B981',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
    },
  },
  emptyRow: {
    textAlign: 'center',
    color: '#6B7280',
    padding: '32px 16px',
    fontStyle: 'italic',
  },
}));

interface IncidentTableProps {
  incidents: Incident[];
  showTeam?: boolean;
}

const formatTime = (date: Date): string => {
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const getTimeSince = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
};

export const IncidentTable: React.FC<IncidentTableProps> = ({
  incidents,
  showTeam = true,
}) => {
  const classes = useStyles();

  return (
    <TableContainer component={Paper} className={classes.container} elevation={0}>
      <Table className={classes.table}>
        <TableHead>
          <TableRow>
            <TableCell className={classes.headerCell}>Severity</TableCell>
            <TableCell className={classes.headerCell}>Status</TableCell>
            <TableCell className={classes.headerCell}>Title</TableCell>
            {showTeam && <TableCell className={classes.headerCell}>Team</TableCell>}
            <TableCell className={classes.headerCell}>Assigned To</TableCell>
            <TableCell className={classes.headerCell}>Created</TableCell>
            <TableCell className={classes.headerCell} align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {incidents.length === 0 ? (
            <TableRow>
              <TableCell colSpan={showTeam ? 7 : 6} className={classes.emptyRow}>
                No incidents found
              </TableCell>
            </TableRow>
          ) : (
            incidents.map(incident => {
              const assignee = getUserById(incident.assignedTo);
              const team = getTeamById(incident.teamId);

              return (
                <TableRow key={incident.id} hover>
                  <TableCell className={classes.cell}>
                    <StatusChip label={incident.severity} variant={incident.severity} />
                  </TableCell>
                  <TableCell className={classes.cell}>
                    <StatusChip label={incident.status} variant={incident.status} />
                  </TableCell>
                  <TableCell className={`${classes.cell} ${classes.titleCell}`}>
                    <div className={classes.title}>{incident.title}</div>
                  </TableCell>
                  {showTeam && (
                    <TableCell className={classes.cell}>
                      <span className={classes.teamName}>{team?.name || 'Unknown'}</span>
                    </TableCell>
                  )}
                  <TableCell className={classes.cell}>
                    {assignee ? (
                      <div className={classes.assignee}>
                        <UserAvatar user={assignee} size="small" />
                        <span className={classes.assigneeName}>{assignee.name}</span>
                      </div>
                    ) : (
                      <span className={classes.teamName}>Unassigned</span>
                    )}
                  </TableCell>
                  <TableCell className={classes.cell}>
                    <div className={classes.timestamp}>{formatTime(incident.createdAt)}</div>
                    <div className={classes.duration}>{getTimeSince(incident.createdAt)}</div>
                  </TableCell>
                  <TableCell className={classes.cell} align="right">
                    <div className={classes.actions}>
                      <Tooltip title="View Details">
                        <IconButton className={classes.actionButton} size="small">
                          <VisibilityIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      {incident.status !== 'resolved' && (
                        <Tooltip title="Resolve">
                          <IconButton className={classes.resolveButton} size="small">
                            <CheckCircleIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default IncidentTable;

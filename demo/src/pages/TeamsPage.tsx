import React, { useState } from 'react';
import Box from '@material-ui/core/Box';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import InputAdornment from '@material-ui/core/InputAdornment';
import { makeStyles } from '@material-ui/core/styles';
import AddIcon from '@material-ui/icons/Add';
import SearchIcon from '@material-ui/icons/Search';

import TeamCard from '../components/TeamCard';
import { mockTeams } from '../data/mockData';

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
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  searchField: {
    width: 320,
    '& .MuiOutlinedInput-root': {
      backgroundColor: '#1E262C',
      borderRadius: 4,
      '& fieldset': {
        borderColor: '#3C4A57',
      },
      '&:hover fieldset': {
        borderColor: '#4B5563',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#65A637',
      },
    },
    '& .MuiOutlinedInput-input': {
      color: '#E5E7EB',
      padding: '10px 14px',
      fontSize: '0.875rem',
      '&::placeholder': {
        color: '#6B7280',
        opacity: 1,
      },
    },
    '& .MuiInputAdornment-root': {
      color: '#6B7280',
    },
  },
  filterChips: {
    display: 'flex',
    gap: 8,
  },
  filterChip: {
    backgroundColor: '#252F38',
    color: '#9CA3AF',
    border: '1px solid #3C4A57',
    borderRadius: 4,
    padding: '6px 12px',
    fontSize: '0.8125rem',
    cursor: 'pointer',
    transition: 'all 0.2s',
    '&:hover': {
      borderColor: '#65A637',
      color: '#E5E7EB',
    },
  },
  filterChipActive: {
    backgroundColor: 'rgba(101, 166, 55, 0.2)',
    borderColor: '#65A637',
    color: '#7BB647',
  },
  teamCount: {
    color: '#9CA3AF',
    fontSize: '0.875rem',
    marginBottom: 16,
  },
  emptyState: {
    textAlign: 'center',
    padding: '64px 32px',
    backgroundColor: '#1E262C',
    borderRadius: 4,
    border: '1px dashed #3C4A57',
  },
  emptyTitle: {
    color: '#E5E7EB',
    fontSize: '1.125rem',
    fontWeight: 600,
    marginBottom: 8,
  },
  emptyDescription: {
    color: '#6B7280',
    fontSize: '0.875rem',
    marginBottom: 24,
  },
}));

export const TeamsPage: React.FC = () => {
  const classes = useStyles();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredTeams = mockTeams.filter(team => {
    const matchesSearch = team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      team.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeFilter === 'all') return matchesSearch;
    // Add more filters as needed
    return matchesSearch;
  });

  return (
    <Box className={classes.root}>
      {/* Header */}
      <Box className={classes.header}>
        <Box className={classes.headerLeft}>
          <Typography className={classes.title}>Teams</Typography>
          <Typography className={classes.subtitle}>
            Manage on-call teams, rosters, and schedules
          </Typography>
        </Box>
        <Box className={classes.headerActions}>
          <Button
            variant="contained"
            className={classes.primaryButton}
            startIcon={<AddIcon />}
          >
            Create Team
          </Button>
        </Box>
      </Box>

      {/* Toolbar */}
      <Box className={classes.toolbar}>
        <TextField
          className={classes.searchField}
          placeholder="Search teams..."
          variant="outlined"
          size="small"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
        <Box className={classes.filterChips}>
          <Box
            className={`${classes.filterChip} ${activeFilter === 'all' ? classes.filterChipActive : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Teams
          </Box>
          <Box
            className={`${classes.filterChip} ${activeFilter === 'my' ? classes.filterChipActive : ''}`}
            onClick={() => setActiveFilter('my')}
          >
            My Teams
          </Box>
          <Box
            className={`${classes.filterChip} ${activeFilter === 'active' ? classes.filterChipActive : ''}`}
            onClick={() => setActiveFilter('active')}
          >
            Active Incidents
          </Box>
        </Box>
      </Box>

      {/* Team Count */}
      <Typography className={classes.teamCount}>
        Showing {filteredTeams.length} of {mockTeams.length} teams
      </Typography>

      {/* Teams Grid */}
      {filteredTeams.length === 0 ? (
        <Box className={classes.emptyState}>
          <Typography className={classes.emptyTitle}>No teams found</Typography>
          <Typography className={classes.emptyDescription}>
            {searchQuery
              ? `No teams match "${searchQuery}". Try a different search term.`
              : 'Get started by creating your first team.'}
          </Typography>
          <Button
            variant="contained"
            className={classes.primaryButton}
            startIcon={<AddIcon />}
          >
            Create Team
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filteredTeams.map(team => (
            <Grid item xs={12} sm={6} lg={4} key={team.id}>
              <TeamCard team={team} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default TeamsPage;

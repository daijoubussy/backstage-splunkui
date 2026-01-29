# OnCall Demo - Splunk Theme for Backstage

This demo application showcases the Splunk UI theme for Spotify Backstage, implemented as an on-call scheduling and incident management application inspired by [LinkedIn's Oncall](https://github.com/linkedin/oncall).

## Features

### Dashboard
- Real-time metrics and KPIs (teams, users, incidents, MTTR)
- Currently on-call personnel display
- Weekly schedule calendar view
- Active incidents table

### Teams Management
- Team listing with search and filters
- Team cards showing current on-call status
- Service tags and roster counts

### Team Detail
- **Schedule Tab**: Interactive weekly calendar with on-call assignments
- **Rosters Tab**: Manage team rosters and user assignments
- **Schedules Tab**: Configure rotation templates
- **Incidents Tab**: Team-specific incident history

### Components Demonstrated

| Component | Description |
|-----------|-------------|
| `StatCard` | Metric display with trends |
| `TeamCard` | Team overview with on-call status |
| `ScheduleCalendar` | Weekly on-call calendar |
| `IncidentTable` | Incident listing with severity/status |
| `OnCallBadge` | Current on-call user display |
| `StatusChip` | Colored status indicators |
| `UserAvatar` | User avatar with initials |
| `Layout` | App shell with sidebar navigation |

## Splunk Theme Features

This demo showcases:

- **Splunk Brand Colors**: Green (#65A637) primary accent
- **Dark Theme**: Professional dark backgrounds (#171D21, #1E262C)
- **Enterprise Typography**: Inter font family for readability
- **Component Styling**: Cards, tables, buttons, chips
- **Data Visualization**: Status indicators and calendar views
- **Navigation**: Sidebar with Splunk-style active states

## Running the Demo

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

The app will open at `http://localhost:3000`.

## Screenshots

### Dashboard
The dashboard provides an at-a-glance view of:
- Key metrics (teams, users, incidents, response time)
- Currently on-call personnel across teams
- Weekly schedule overview
- Active incident list

### Teams
Browse and search all on-call teams with:
- Team cards showing services and on-call status
- Filter by "All Teams", "My Teams", or "Active Incidents"
- Quick navigation to team details

### Team Detail
Comprehensive team management with:
- Current primary/secondary on-call display
- Interactive schedule calendar
- Roster management with out-of-rotation support
- Schedule template configuration
- Team-specific incident history

## Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Material-UI v4** - Component library (matching Backstage)
- **React Router v6** - Navigation
- **Vite** - Build tool

## Relation to Backstage

This demo shows how the Splunk theme would look in a real Backstage plugin. The component patterns and styling follow Backstage conventions while applying Splunk's design language.

To use this theme in an actual Backstage app:

```tsx
import { createApp } from '@backstage/app-defaults';
import { splunkThemes } from '@backstage-community/theme-splunk';

const app = createApp({
  themes: splunkThemes,
});
```

## License

Public Domain (Unlicense)

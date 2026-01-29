/**
 * Mock data for the OnCall demo application
 * Based on LinkedIn's Oncall calendar tool
 */

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  timezone: string;
  isActive: boolean;
}

export interface Roster {
  id: string;
  name: string;
  teamId: string;
  users: User[];
  outOfRotation: string[]; // user IDs
}

export interface Schedule {
  id: string;
  name: string;
  teamId: string;
  rosterId: string;
  timezone: string;
  rotationType: 'daily' | 'weekly' | 'biweekly' | 'custom';
  startTime: string;
  endTime: string;
  handoffTime: string;
  isActive: boolean;
}

export interface OnCallEvent {
  id: string;
  teamId: string;
  scheduleId: string;
  userId: string;
  role: 'primary' | 'secondary' | 'shadow';
  start: Date;
  end: Date;
  isOverride: boolean;
  note?: string;
}

export interface Team {
  id: string;
  name: string;
  description: string;
  slack?: string;
  email?: string;
  timezone: string;
  admins: string[]; // user IDs
  rostersCount: number;
  schedulesCount: number;
  services: string[];
}

export interface Incident {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'triggered' | 'acknowledged' | 'resolved';
  teamId: string;
  assignedTo: string;
  createdAt: Date;
  acknowledgedAt?: Date;
  resolvedAt?: Date;
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Alice Chen',
    email: 'alice.chen@example.com',
    phone: '+1-555-0101',
    timezone: 'America/Los_Angeles',
    isActive: true,
  },
  {
    id: 'u2',
    name: 'Bob Martinez',
    email: 'bob.martinez@example.com',
    phone: '+1-555-0102',
    timezone: 'America/New_York',
    isActive: true,
  },
  {
    id: 'u3',
    name: 'Carol Williams',
    email: 'carol.williams@example.com',
    phone: '+1-555-0103',
    timezone: 'Europe/London',
    isActive: true,
  },
  {
    id: 'u4',
    name: 'David Kim',
    email: 'david.kim@example.com',
    phone: '+1-555-0104',
    timezone: 'Asia/Tokyo',
    isActive: true,
  },
  {
    id: 'u5',
    name: 'Emma Johnson',
    email: 'emma.johnson@example.com',
    phone: '+1-555-0105',
    timezone: 'America/Chicago',
    isActive: true,
  },
  {
    id: 'u6',
    name: 'Frank Lee',
    email: 'frank.lee@example.com',
    phone: '+1-555-0106',
    timezone: 'America/Los_Angeles',
    isActive: false,
  },
  {
    id: 'u7',
    name: 'Grace Patel',
    email: 'grace.patel@example.com',
    phone: '+1-555-0107',
    timezone: 'Europe/Berlin',
    isActive: true,
  },
  {
    id: 'u8',
    name: 'Henry Zhang',
    email: 'henry.zhang@example.com',
    phone: '+1-555-0108',
    timezone: 'Asia/Singapore',
    isActive: true,
  },
];

// Mock Teams
export const mockTeams: Team[] = [
  {
    id: 't1',
    name: 'Platform Infrastructure',
    description: 'Core platform services, Kubernetes, and cloud infrastructure',
    slack: '#platform-oncall',
    email: 'platform-oncall@example.com',
    timezone: 'America/Los_Angeles',
    admins: ['u1', 'u2'],
    rostersCount: 2,
    schedulesCount: 3,
    services: ['kubernetes', 'terraform', 'vault', 'consul'],
  },
  {
    id: 't2',
    name: 'Data Pipeline',
    description: 'Real-time and batch data processing systems',
    slack: '#data-oncall',
    email: 'data-oncall@example.com',
    timezone: 'America/New_York',
    admins: ['u3'],
    rostersCount: 1,
    schedulesCount: 2,
    services: ['kafka', 'spark', 'airflow', 'splunk'],
  },
  {
    id: 't3',
    name: 'API Gateway',
    description: 'External and internal API management and security',
    slack: '#api-oncall',
    email: 'api-oncall@example.com',
    timezone: 'Europe/London',
    admins: ['u4', 'u5'],
    rostersCount: 2,
    schedulesCount: 2,
    services: ['kong', 'nginx', 'oauth-service'],
  },
  {
    id: 't4',
    name: 'Observability',
    description: 'Monitoring, logging, tracing, and alerting systems',
    slack: '#observability-oncall',
    email: 'observability@example.com',
    timezone: 'America/Chicago',
    admins: ['u7'],
    rostersCount: 1,
    schedulesCount: 1,
    services: ['prometheus', 'grafana', 'splunk', 'jaeger'],
  },
  {
    id: 't5',
    name: 'Security Operations',
    description: 'Security incident response and vulnerability management',
    slack: '#secops-oncall',
    email: 'secops@example.com',
    timezone: 'UTC',
    admins: ['u8'],
    rostersCount: 2,
    schedulesCount: 2,
    services: ['siem', 'vulnerability-scanner', 'waf'],
  },
];

// Mock Rosters
export const mockRosters: Roster[] = [
  {
    id: 'r1',
    name: 'Primary Rotation',
    teamId: 't1',
    users: [mockUsers[0], mockUsers[1], mockUsers[4]],
    outOfRotation: [],
  },
  {
    id: 'r2',
    name: 'Secondary Rotation',
    teamId: 't1',
    users: [mockUsers[2], mockUsers[3]],
    outOfRotation: ['u4'],
  },
  {
    id: 'r3',
    name: 'Data Engineers',
    teamId: 't2',
    users: [mockUsers[1], mockUsers[6], mockUsers[7]],
    outOfRotation: [],
  },
  {
    id: 'r4',
    name: 'API Primary',
    teamId: 't3',
    users: [mockUsers[3], mockUsers[4], mockUsers[0]],
    outOfRotation: [],
  },
  {
    id: 'r5',
    name: 'API Secondary',
    teamId: 't3',
    users: [mockUsers[2], mockUsers[6]],
    outOfRotation: [],
  },
];

// Mock Schedules
export const mockSchedules: Schedule[] = [
  {
    id: 's1',
    name: 'Weekday Primary',
    teamId: 't1',
    rosterId: 'r1',
    timezone: 'America/Los_Angeles',
    rotationType: 'weekly',
    startTime: '09:00',
    endTime: '09:00',
    handoffTime: '09:00',
    isActive: true,
  },
  {
    id: 's2',
    name: 'Weekend Coverage',
    teamId: 't1',
    rosterId: 'r2',
    timezone: 'America/Los_Angeles',
    rotationType: 'weekly',
    startTime: '09:00',
    endTime: '09:00',
    handoffTime: '09:00',
    isActive: true,
  },
  {
    id: 's3',
    name: 'Follow the Sun',
    teamId: 't1',
    rosterId: 'r1',
    timezone: 'UTC',
    rotationType: 'daily',
    startTime: '00:00',
    endTime: '12:00',
    handoffTime: '12:00',
    isActive: true,
  },
  {
    id: 's4',
    name: 'Data On-Call',
    teamId: 't2',
    rosterId: 'r3',
    timezone: 'America/New_York',
    rotationType: 'weekly',
    startTime: '08:00',
    endTime: '08:00',
    handoffTime: '08:00',
    isActive: true,
  },
];

// Helper to generate dates
const today = new Date();
const getDate = (daysOffset: number, hours: number = 9) => {
  const d = new Date(today);
  d.setDate(d.getDate() + daysOffset);
  d.setHours(hours, 0, 0, 0);
  return d;
};

// Mock OnCall Events (current week and next week)
export const mockEvents: OnCallEvent[] = [
  // Platform Infrastructure - this week
  {
    id: 'e1',
    teamId: 't1',
    scheduleId: 's1',
    userId: 'u1',
    role: 'primary',
    start: getDate(-3),
    end: getDate(4),
    isOverride: false,
  },
  {
    id: 'e2',
    teamId: 't1',
    scheduleId: 's1',
    userId: 'u2',
    role: 'secondary',
    start: getDate(-3),
    end: getDate(4),
    isOverride: false,
  },
  // Platform Infrastructure - next week
  {
    id: 'e3',
    teamId: 't1',
    scheduleId: 's1',
    userId: 'u5',
    role: 'primary',
    start: getDate(4),
    end: getDate(11),
    isOverride: false,
  },
  {
    id: 'e4',
    teamId: 't1',
    scheduleId: 's1',
    userId: 'u1',
    role: 'secondary',
    start: getDate(4),
    end: getDate(11),
    isOverride: false,
  },
  // Data Pipeline
  {
    id: 'e5',
    teamId: 't2',
    scheduleId: 's4',
    userId: 'u7',
    role: 'primary',
    start: getDate(-2),
    end: getDate(5),
    isOverride: false,
  },
  // Override example
  {
    id: 'e6',
    teamId: 't1',
    scheduleId: 's1',
    userId: 'u3',
    role: 'primary',
    start: getDate(1),
    end: getDate(2),
    isOverride: true,
    note: 'Covering for Alice during conference',
  },
];

// Mock Incidents
export const mockIncidents: Incident[] = [
  {
    id: 'inc1',
    title: 'High CPU usage on k8s-prod-node-07',
    severity: 'high',
    status: 'acknowledged',
    teamId: 't1',
    assignedTo: 'u1',
    createdAt: getDate(0, 14),
    acknowledgedAt: getDate(0, 14),
  },
  {
    id: 'inc2',
    title: 'Kafka consumer lag increasing',
    severity: 'medium',
    status: 'triggered',
    teamId: 't2',
    assignedTo: 'u7',
    createdAt: getDate(0, 15),
  },
  {
    id: 'inc3',
    title: 'API Gateway 5xx errors spike',
    severity: 'critical',
    status: 'resolved',
    teamId: 't3',
    assignedTo: 'u4',
    createdAt: getDate(-1, 10),
    acknowledgedAt: getDate(-1, 10),
    resolvedAt: getDate(-1, 12),
  },
  {
    id: 'inc4',
    title: 'Prometheus storage nearly full',
    severity: 'low',
    status: 'resolved',
    teamId: 't4',
    assignedTo: 'u7',
    createdAt: getDate(-2, 9),
    acknowledgedAt: getDate(-2, 9),
    resolvedAt: getDate(-2, 11),
  },
  {
    id: 'inc5',
    title: 'Suspicious login attempts detected',
    severity: 'high',
    status: 'acknowledged',
    teamId: 't5',
    assignedTo: 'u8',
    createdAt: getDate(0, 8),
    acknowledgedAt: getDate(0, 8),
  },
];

// Dashboard stats
export interface DashboardStats {
  totalTeams: number;
  totalUsers: number;
  activeIncidents: number;
  currentlyOnCall: number;
  incidentsToday: number;
  mttrHours: number;
  coveragePercent: number;
}

export const mockDashboardStats: DashboardStats = {
  totalTeams: mockTeams.length,
  totalUsers: mockUsers.filter(u => u.isActive).length,
  activeIncidents: mockIncidents.filter(i => i.status !== 'resolved').length,
  currentlyOnCall: 8,
  incidentsToday: mockIncidents.filter(i => {
    const incDate = new Date(i.createdAt);
    return incDate.toDateString() === today.toDateString();
  }).length,
  mttrHours: 2.4,
  coveragePercent: 98.5,
};

// Get user by ID helper
export const getUserById = (id: string): User | undefined =>
  mockUsers.find(u => u.id === id);

// Get team by ID helper
export const getTeamById = (id: string): Team | undefined =>
  mockTeams.find(t => t.id === id);

// Get rosters for team
export const getRostersByTeam = (teamId: string): Roster[] =>
  mockRosters.filter(r => r.teamId === teamId);

// Get schedules for team
export const getSchedulesByTeam = (teamId: string): Schedule[] =>
  mockSchedules.filter(s => s.teamId === teamId);

// Get events for team
export const getEventsByTeam = (teamId: string): OnCallEvent[] =>
  mockEvents.filter(e => e.teamId === teamId);

// Get current on-call for team
export const getCurrentOnCall = (teamId: string): { primary?: User; secondary?: User } => {
  const now = new Date();
  const events = mockEvents.filter(e =>
    e.teamId === teamId &&
    e.start <= now &&
    e.end > now
  );

  const primaryEvent = events.find(e => e.role === 'primary');
  const secondaryEvent = events.find(e => e.role === 'secondary');

  return {
    primary: primaryEvent ? getUserById(primaryEvent.userId) : undefined,
    secondary: secondaryEvent ? getUserById(secondaryEvent.userId) : undefined,
  };
};

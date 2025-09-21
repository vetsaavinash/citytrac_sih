import type { IncidentReport } from './types';

export type Bus = {
  id: string;
  routeId: string;
  routeName: string;
  location: {
    lat: number;
    lng: number;
  };
  status: 'On Time' | 'Delayed' | 'Maintenance';
  etaMinutes: number;
  nextStop: string;
};

export const mockBuses: Bus[] = [
  {
    id: 'BUS-001',
    routeId: 'R1',
    routeName: 'City Center Loop',
    location: { lat: 30.7333, lng: 76.7794 },
    status: 'On Time',
    etaMinutes: 5,
    nextStop: 'Sector 17 Plaza',
  },
  {
    id: 'BUS-002',
    routeId: 'R2',
    routeName: 'Tech Park Express',
    location: { lat: 30.735, lng: 76.776 },
    status: 'Delayed',
    etaMinutes: 12,
    nextStop: 'DLF IT Park',
  },
  {
    id: 'BUS-003',
    routeId: 'R1',
    routeName: 'City Center Loop',
    location: { lat: 30.73, lng: 76.782 },
    status: 'On Time',
    etaMinutes: 8,
    nextStop: 'Rose Garden',
  },
  {
    id: 'BUS-004',
    routeId: 'R3',
    routeName: 'University Line',
    location: { lat: 30.74, lng: 76.785 },
    status: 'On Time',
    etaMinutes: 3,
    nextStop: 'Panjab University',
  },
  {
    id: 'BUS-005',
    routeId: 'R2',
    routeName: 'Tech Park Express',
    location: { lat: 30.738, lng: 76.772 },
    status: 'Maintenance',
    etaMinutes: 99,
    nextStop: 'Depot',
  },
];

export const mockRoutes: string[] = [
  'City Center Loop',
  'Tech Park Express',
  'University Line',
  'Hospital Connect',
  'Airport Shuttle',
];

export const incidentTypes: string[] = [
  'Breakdown',
  'Accident',
  'Overcrowding',
  'Heavy Traffic',
  'Road Closure',
  'Other',
];

// In a real app, this data would come from a database.
// For now, we use mock data that can be updated.
export const mockReports: IncidentReport[] = [
  {
    busRoute: 'Tech Park Express',
    location: 'Near City Center Plaza',
    incidentType: 'Heavy Traffic',
    details:
      'Bus BUS-002 on Tech Park Express is delayed by 15 minutes due to heavy traffic near City Center Plaza.',
    timestamp: new Date().toLocaleString(),
    status: 'Pending',
  },
  {
    busRoute: 'Tech Park Express',
    location: 'Depot',
    incidentType: 'Breakdown',
    details:
      'Breakdown reported for BUS-005. It is currently at the depot for maintenance.',
    timestamp: new Date().toLocaleString(),
    status: 'In Review',
  },
  {
    busRoute: 'City Center Loop',
    location: 'Evening peak hours',
    incidentType: 'Overcrowding',
    details:
      'Overcrowding reported on the City Center Loop (BUS-001) during evening peak hours.',
    timestamp: new Date().toLocaleString(),
    status: 'Pending',
  },
  {
    busRoute: 'University Line',
    location: 'University Road',
    incidentType: 'Road Closure',
    details:
      'Road closure on University Line affecting BUS-004. Rerouting may be necessary.',
    timestamp: new Date().toLocaleString(),
    status: 'Resolved',
  },
];

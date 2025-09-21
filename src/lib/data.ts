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
  stops: string[];
};

// Locations: Kakinada (16.9891, 82.2475), Rajahmundry (17.0005, 81.8040), Amalapuram (16.5779, 82.0064), Tuni (17.3551, 82.5492)
export const mockBuses: Bus[] = [
  {
    id: 'BUS-101',
    routeId: 'R1',
    routeName: 'Kakinada - Rajahmundry',
    location: { lat: 16.99, lng: 82.24 }, // Near Kakinada
    status: 'On Time',
    etaMinutes: 15,
    nextStop: 'Samalkot',
    stops: ['Kakinada', 'Samalkot', 'Peddapuram', 'Rangampeta', 'Rajahmundry'],
  },
  {
    id: 'BUS-102',
    routeId: 'R1',
    routeName: 'Kakinada - Rajahmundry',
    location: { lat: 17.04, lng: 82.18 }, // Near Peddapuram
    status: 'Delayed',
    etaMinutes: 25,
    nextStop: 'Rangampeta',
    stops: ['Kakinada', 'Samalkot', 'Peddapuram', 'Rangampeta', 'Rajahmundry'],
  },
  {
    id: 'BUS-201',
    routeId: 'R2',
    routeName: 'Kakinada - Amalapuram',
    location: { lat: 16.83, lng: 82.24 }, // Near Korangi
    status: 'On Time',
    etaMinutes: 10,
    nextStop: 'Yanam',
    stops: ['Kakinada', 'Korangi', 'Yanam', 'Mummidivaram', 'Amalapuram'],
  },
  {
    id: 'BUS-202',
    routeId: 'R2',
    routeName: 'Kakinada - Amalapuram',
    location: { lat: 16.65, lng: 82.15 }, // Near Mummidivaram
    status: 'On Time',
    etaMinutes: 20,
    nextStop: 'Amalapuram',
    stops: ['Kakinada', 'Korangi', 'Yanam', 'Mummidivaram', 'Amalapuram'],
  },
  {
    id: 'BUS-301',
    routeId: 'R3',
    routeName: 'Rajahmundry - Tuni',
    location: { lat: 17.01, lng: 81.82 }, // Near Diwancheruvu
    status: 'Maintenance',
    etaMinutes: 99,
    nextStop: 'Depot',
    stops: ['Rajahmundry', 'Diwancheruvu', 'Rajanagaram', 'Jaggampeta', 'Tuni'],
  },
  {
    id: 'BUS-302',
    routeId: 'R3',
    routeName: 'Rajahmundry - Tuni',
    location: { lat: 17.2, lng: 82.1 }, // Near Calacheruvu
    status: 'On Time',
    etaMinutes: 30,
    nextStop: 'Moranpudi Jn.',
    stops: [
      'Rajahmundry',
      'Diwancheruvu',
      'Rajanagaram',
      'Moranpudi Jn.',
      'Jaggampeta',
      'Tuni',
    ],
  },
];

export const mockRoutes: string[] = [
  'Kakinada - Rajahmundry',
  'Kakinada - Amalapuram',
  'Rajahmundry - Tuni',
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
    busRoute: 'Kakinada - Rajahmundry',
    location: 'Near Peddapuram',
    incidentType: 'Heavy Traffic',
    details:
      'Bus BUS-102 on Kakinada - Rajahmundry route is delayed by 10 minutes due to heavy traffic.',
    timestamp: new Date().toLocaleString(),
    status: 'Pending',
  },
  {
    busRoute: 'Rajahmundry - Tuni',
    location: 'Depot',
    incidentType: 'Breakdown',
    details:
      'Breakdown reported for BUS-301. It is currently at the depot for maintenance.',
    timestamp: new Date().toLocaleString(),
    status: 'In Review',
  },
];

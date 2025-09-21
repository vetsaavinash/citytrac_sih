export type IncidentReport = {
  busRoute: string;
  location: string;
  incidentType: string;
  details: string;
  timestamp: string;
  status: 'Pending' | 'In Review' | 'Resolved';
};

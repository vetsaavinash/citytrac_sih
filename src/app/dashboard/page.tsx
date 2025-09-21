'use client';

import { OverviewStats } from '@/components/dashboard/overview-stats';
import { IncidentSummary } from '@/components/dashboard/incident-summary';
import { DepotStatus } from '@/components/dashboard/depot-status';
import type { IncidentReport } from '@/lib/types';
import { useState } from 'react';

// In a real app, this data would come from a database.
// For now, we use mock data that can be updated.
const mockReports: IncidentReport[] = [
    {
    busRoute: 'Tech Park Express',
    location: 'Near City Center Plaza',
    incidentType: 'Heavy Traffic',
    details: 'Bus BUS-002 on Tech Park Express is delayed by 15 minutes due to heavy traffic near City Center Plaza.',
    timestamp: new Date().toLocaleString(),
    status: 'Pending',
  },
  {
    busRoute: 'Tech Park Express',
    location: 'Depot',
    incidentType: 'Breakdown',
    details: 'Breakdown reported for BUS-005. It is currently at the depot for maintenance.',
    timestamp: new Date().toLocaleString(),
    status: 'In Review',
  },
  {
    busRoute: 'City Center Loop',
    location: 'Evening peak hours',
    incidentType: 'Overcrowding',
    details: 'Overcrowding reported on the City Center Loop (BUS-001) during evening peak hours.',
    timestamp: new Date().toLocaleString(),
    status: 'Pending',
  },
  {
    busRoute: 'University Line',
    location: 'University Road',
    incidentType: 'Road Closure',
    details: 'Road closure on University Line affecting BUS-004. Rerouting may be necessary.',
    timestamp: new Date().toLocaleString(),
    status: 'Resolved',
  },
];


export default function DashboardPage() {
  const [reports, setReports] = useState<IncidentReport[]>(mockReports);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>
      <div className="space-y-4">
        <OverviewStats />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <div className="col-span-4">
            <IncidentSummary reports={reports.map(r => r.details)} />
          </div>
          <div className="col-span-4 md:col-span-3">
            <DepotStatus />
          </div>
        </div>
      </div>
    </div>
  );
}

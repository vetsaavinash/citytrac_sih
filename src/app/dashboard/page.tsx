'use client';

import { OverviewStats } from '@/components/dashboard/overview-stats';
import { IncidentSummary } from '@/components/dashboard/incident-summary';
import { DepotStatus } from '@/components/dashboard/depot-status';
import { mockReports } from '@/lib/data';

export default function DashboardPage() {
  // In a real app, this data would come from a database.
  // For now, we use the mock data directly which can be updated by the main page.
  const reports = mockReports.map((r) => r.details);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>
      <div className="space-y-4">
        <OverviewStats />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <div className="col-span-4">
            <IncidentSummary reports={reports} />
          </div>
          <div className="col-span-4 md:col-span-3">
            <DepotStatus />
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { OverviewStats } from '@/components/dashboard/overview-stats';
import { IncidentSummary } from '@/components/dashboard/incident-summary';
import { DepotStatus } from '@/components/dashboard/depot-status';
import { mockReports as initialReports } from '@/lib/data';
import { ActiveBuses } from '@/components/dashboard/active-buses';

export default function DashboardPage() {
  const [reports, setReports] = useState<string[]>([]);

  useEffect(() => {
    // Load mock reports on the client side to avoid hydration issues
    setReports(initialReports.map((r) => r.details));
  }, []);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>
      <div className="space-y-4">
        <OverviewStats />
        <div className="grid gap-4">
          <IncidentSummary reports={reports} />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <ActiveBuses />
          <DepotStatus />
        </div>
      </div>
    </div>
  );
}

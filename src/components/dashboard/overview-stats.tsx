'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Bus, Warehouse } from 'lucide-react';
import { mockBuses } from '@/lib/data';

export function OverviewStats() {
  const liveBuses = mockBuses.filter(
    (bus) => bus.status !== 'Maintenance' && bus.etaMinutes !== 99
  ).length;
  const depotBuses = mockBuses.length - liveBuses;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Buses</CardTitle>
          <Bus className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{liveBuses}</div>
          <p className="text-xs text-muted-foreground">
            Buses currently on route
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Buses at Depot</CardTitle>
          <Warehouse className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{depotBuses}</div>
          <p className="text-xs text-muted-foreground">
            Buses under maintenance or idle
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { mockBuses } from '@/lib/data';
import type { Bus } from '@/lib/data';

export function ActiveBuses() {
  const activeBuses = mockBuses.filter(
    (bus) => bus.status !== 'Maintenance' && bus.etaMinutes !== 99
  );

  const getStatusVariant = (
    status: Bus['status']
  ): 'default' | 'destructive' | 'secondary' => {
    switch (status) {
      case 'On Time':
        return 'default';
      case 'Delayed':
        return 'destructive';
      case 'Maintenance':
        return 'secondary';
      default:
        return 'secondary';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Buses</CardTitle>
        <CardDescription>
          Live status of all buses currently on route.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Bus ID</TableHead>
              <TableHead>Route Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">ETA (mins)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activeBuses.length > 0 ? (
              activeBuses.map((bus) => (
                <TableRow key={bus.id}>
                  <TableCell className="font-medium">{bus.id}</TableCell>
                  <TableCell>{bus.routeName}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(bus.status)}>
                      {bus.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{bus.etaMinutes}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center">
                  No active buses on route.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

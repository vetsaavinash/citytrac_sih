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

export function DepotStatus() {
  const depotBuses = mockBuses.filter(
    (bus) => bus.status === 'Maintenance' || bus.etaMinutes === 99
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
        <CardTitle>Depot Status</CardTitle>
        <CardDescription>
          Detailed information about buses currently at the depot.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Bus ID</TableHead>
              <TableHead>Route Name</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {depotBuses.length > 0 ? (
              depotBuses.map((bus) => (
                <TableRow key={bus.id}>
                  <TableCell className="font-medium">{bus.id}</TableCell>
                  <TableCell>{bus.routeName}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(bus.status)}>
                      {bus.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center">
                  No buses currently at the depot.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

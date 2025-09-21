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
import type { IncidentReport } from '@/lib/types';
import { ScrollArea } from './ui/scroll-area';

type SubmittedReportsProps = {
  reports: IncidentReport[];
};

export function SubmittedReports({ reports }: SubmittedReportsProps) {
  const getStatusVariant = (
    status: IncidentReport['status']
  ): 'default' | 'destructive' | 'secondary' => {
    switch (status) {
      case 'Resolved':
        return 'default';
      case 'In Review':
        return 'secondary';
      case 'Pending':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submitted Reports</CardTitle>
        <CardDescription>
          Here are the incidents you've recently reported.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Incident</TableHead>
                <TableHead>Route</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.length > 0 ? (
                reports.map((report, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div className="font-medium">{report.incidentType}</div>
                      <div className="text-sm text-muted-foreground truncate">
                        {report.location}
                      </div>
                    </TableCell>
                    <TableCell>{report.busRoute}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(report.status)}>
                        {report.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="text-center h-24">
                    No reports submitted yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

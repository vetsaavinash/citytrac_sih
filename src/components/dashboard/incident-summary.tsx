'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { summarizeReportsAction } from '@/app/actions';
import { Loader2, AlertTriangle } from 'lucide-react';

const mockReports = [
  'Bus BUS-002 on Tech Park Express is delayed by 15 minutes due to heavy traffic near City Center Plaza.',
  'Breakdown reported for BUS-005. It is currently at the depot for maintenance.',
  'Overcrowding reported on the City Center Loop (BUS-001) during evening peak hours.',
  'Road closure on University Line affecting BUS-004. Rerouting may be necessary.',
];

export function IncidentSummary() {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSummarize = async () => {
    setIsLoading(true);
    const result = await summarizeReportsAction(mockReports);
    setSummary(result);
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Incident Report Summary</CardTitle>
          <CardDescription>
            An AI-generated overview of current incidents.
          </CardDescription>
        </div>
        <Button onClick={handleSummarize} disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isLoading ? 'Generating...' : 'Generate Summary'}
        </Button>
      </CardHeader>
      <CardContent>
        {summary ? (
          <div className="text-sm text-muted-foreground">{summary}</div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center text-sm text-muted-foreground h-32">
            <AlertTriangle className="w-8 h-8 mb-2" />
            <p>
              No summary generated. Click the button to get an AI-powered
              overview of all active incident reports.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

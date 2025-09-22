'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { summarizeReportsAction } from '@/app/actions';
import { Loader2, AlertTriangle, RefreshCw } from 'lucide-react';

type IncidentSummaryProps = {
  reports: string[];
};

export function IncidentSummary({ reports }: IncidentSummaryProps) {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const handleSummarize = async () => {
    if (reports.length === 0) {
      setSummary('There are no incident reports to summarize.');
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    const result = await summarizeReportsAction(reports);
    setSummary(result);
    setIsLoading(false);
  };

  useEffect(() => {
    handleSummarize();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reports]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Incident Report Summary</CardTitle>
          <CardDescription>
            An AI-generated overview of current incidents.
          </CardDescription>
        </div>
        <Button
          onClick={handleSummarize}
          disabled={isLoading}
          size="icon"
          variant="outline"
        >
          {isLoading ? (
            <RefreshCw className="h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="h-4 w-4" />
          )}
          <span className="sr-only">Refresh Summary</span>
        </Button>
      </CardHeader>
      <CardContent className="min-h-[120px] flex items-center justify-center">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center text-center text-sm text-muted-foreground">
            <Loader2 className="w-8 h-8 mb-2 animate-spin" />
            <p>Generating AI summary...</p>
          </div>
        ) : summary ? (
          <div className="text-sm text-muted-foreground">{summary}</div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center text-sm text-muted-foreground">
            <AlertTriangle className="w-8 h-8 mb-2" />
            <p>
              No summary could be generated. This may be because there are no
              reports.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

'use client';

import { useState } from 'react';
import { AppHeader } from '@/components/app-header';
import { LiveTracking } from '@/components/live-tracking';
import { NearbyBuses } from '@/components/nearby-buses';
import { IncidentReporting } from '@/components/incident-reporting';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { summarizeReportsAction } from '@/app/actions';
import { Loader2, Map } from 'lucide-react';
import type { IncidentReport } from '@/lib/types';
import { MapProvider, useMapContext } from '@/context/map-context';
import dynamic from 'next/dynamic';
import { cn } from '@/lib/utils';

const MapView = dynamic(() => import('@/components/map-view'), {
  ssr: false,
  loading: () => <div className="h-96 w-full bg-muted animate-pulse" />,
});

function PageContent() {
  const [reports, setReports] = useState<IncidentReport[]>([]);
  const [summary, setSummary] = useState('');
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [activeTab, setActiveTab] = useState('live-tracking');
  const { isMapVisible } = useMapContext();

  const handleAddReport = async (report: IncidentReport) => {
    const updatedReports = [...reports, report];
    setReports(updatedReports);

    setIsSummarizing(true);
    try {
      const reportTexts = updatedReports.map(
        (r) =>
          `On route ${r.busRoute} at ${r.location}, a user reported: ${r.incidentType} - ${r.details} on ${r.timestamp}`
      );
      const result = await summarizeReportsAction(reportTexts);
      setSummary(result);
    } catch (error) {
      console.error('Failed to summarize reports:', error);
      // Optionally, show a toast notification here
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1 p-4 md:p-8">
        <Tabs
          defaultValue="live-tracking"
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full max-w-6xl mx-auto"
        >
          <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 h-auto sm:h-10">
            <TabsTrigger id="tabs-trigger-live-tracking" value="live-tracking">
              Route Search
            </TabsTrigger>
            <TabsTrigger value="nearby-buses">Nearby Buses</TabsTrigger>
            <TabsTrigger value="incident-reporting">
              Report Incident
            </TabsTrigger>
          </TabsList>

          <TabsContent value="live-tracking">
            <LiveTracking />
          </TabsContent>

          <TabsContent value="nearby-buses">
            <NearbyBuses />
          </TabsContent>

          <TabsContent value="incident-reporting">
            <div className="grid gap-8 md:grid-cols-2">
              <IncidentReporting onAddReport={handleAddReport} />
              <Card>
                <CardHeader>
                  <CardTitle>Incident Summary</CardTitle>
                  <CardDescription>
                    An AI-powered summary of all submitted reports.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isSummarizing ? (
                    <div className="flex items-center justify-center h-40">
                      <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground h-40 overflow-y-auto">
                      {summary ||
                        'No reports submitted yet. The summary will appear here once reports are made.'}
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <div
          className={cn(
            'w-full max-w-6xl mx-auto mt-6 transition-all duration-500 ease-in-out',
            isMapVisible
              ? 'opacity-100 max-h-[1000px]'
              : 'opacity-0 max-h-0 overflow-hidden'
          )}
        >
          <Card>
            <CardContent className="p-0">
              <div className="flex items-center gap-2 p-3 bg-blue-50 border-b border-blue-200 text-blue-800 rounded-t-lg dark:bg-blue-900/20 dark:text-blue-200 dark:border-blue-800">
                <Map className="h-5 w-5" />
                <p className="text-sm font-medium">Live Bus Locations</p>
              </div>
              <div className="relative w-full aspect-video bg-muted">
                <MapView />
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <MapProvider>
      <PageContent />
    </MapProvider>
  );
}

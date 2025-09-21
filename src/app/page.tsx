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
import { Loader2 } from 'lucide-react';
import type { IncidentReport } from '@/lib/types';
import { useMapContext } from '@/context/map-context';
import dynamic from 'next/dynamic';
import { cn } from '@/lib/utils';

// Dynamically import MapView to prevent SSR issues with Leaflet
const MapView = dynamic(() => import('@/components/map-view'), { ssr: false });

function PageContent() {
  const [reports, setReports] = useState<IncidentReport[]>([]);
  const [summary, setSummary] = useState('');
  const [isSummarizing, setIsSummarizing] = useState(false);
  const { setIsMapVisible } = useMapContext();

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
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleTabChange = (value: string) => {
    if (value === 'live-tracking' || value === 'nearby-buses') {
      setIsMapVisible(true);
    } else {
      setIsMapVisible(false);
    }
  };

  return (
    <main className="flex-1 p-4 md:p-8">
      <Tabs
        defaultValue="live-tracking"
        onValueChange={handleTabChange}
        className="w-full max-w-6xl mx-auto"
      >
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 h-auto sm:h-10">
          <TabsTrigger id="tabs-trigger-live-tracking" value="live-tracking">
            Route Search
          </TabsTrigger>
          <TabsTrigger value="nearby-buses">Nearby Buses</TabsTrigger>
          <TabsTrigger value="incident-reporting">Report Incident</TabsTrigger>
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
    </main>
  );
}

export default function Home() {
  const { isMapVisible } = useMapContext();
  return (
    <div className="flex flex-col h-screen">
      <AppHeader />
      <div className="flex flex-1 overflow-hidden">
        <PageContent />
        <div
          className={cn(
            'w-0 md:w-[40%] transition-all duration-500 ease-in-out',
            { 'w-full md:w-[40%]': isMapVisible, 'w-0': !isMapVisible }
          )}
        >
          <div className="h-full w-full p-4 md:p-8">
            <Card
              className={cn(
                'h-full w-full transition-opacity duration-500 ease-in-out',
                {
                  'opacity-100': isMapVisible,
                  'opacity-0': !isMapVisible,
                }
              )}
            >
              <CardContent className="h-full w-full p-0">
                {isMapVisible && <MapView />}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

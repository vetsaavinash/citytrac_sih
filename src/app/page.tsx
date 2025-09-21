'use client';

import { useState } from 'react';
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
import { Badge } from '@/components/ui/badge';
import type { IncidentReport } from '@/lib/types';
import { useMapContext } from '@/context/map-context';
import dynamic from 'next/dynamic';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { mockReports } from '@/lib/data'; // Import mockReports

// Dynamically import MapView to prevent SSR issues with Leaflet
const MapView = dynamic(() => import('@/components/map-view'), { ssr: false });

function PageContent() {
  const [reports, setReports] = useState<IncidentReport[]>(mockReports);
  const { isMapVisible, setIsMapVisible } = useMapContext();
  const [activeTab, setActiveTab] = useState('live-tracking');

  const handleAddReport = (report: IncidentReport) => {
    // Add the new report to the mockReports array to make it accessible to the dashboard
    mockReports.unshift(report);
    const updatedReports = [...mockReports];
    setReports(updatedReports);
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    if (value === 'live-tracking' || value === 'nearby-buses') {
      setIsMapVisible(true);
    } else {
      setIsMapVisible(false);
    }
  };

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

  const showMap = activeTab === 'live-tracking' || activeTab === 'nearby-buses';

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8">
      <Tabs
        defaultValue="live-tracking"
        onValueChange={handleTabChange}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 h-auto sm:h-10">
          <TabsTrigger id="tabs-trigger-live-tracking" value="live-tracking">
            Route Search
          </TabsTrigger>
          <TabsTrigger value="nearby-buses">Nearby Buses</TabsTrigger>
          <TabsTrigger value="incident-reporting">Report Incident</TabsTrigger>
        </TabsList>

        <TabsContent value="live-tracking">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             <div className="lg:col-span-2">
              <LiveTracking />
             </div>
             <div
                className={cn(
                  'relative transition-all duration-500 ease-in-out lg:col-span-1',
                   isMapVisible ? 'h-[50vh] md:h-full w-full' : 'h-0 w-0'
                )}
              >
                <div
                  className={cn(
                    'h-full w-full transition-opacity duration-500 ease-in-out',
                    isMapVisible ? 'opacity-100' : 'opacity-0'
                  )}
                >
                  {showMap && (
                    <Card className="h-full w-full">
                      <CardContent className="h-full w-full p-0">
                        <MapView />
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
          </div>
        </TabsContent>

        <TabsContent value="nearby-buses">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <NearbyBuses />
            </div>
            <div
              className={cn(
                'relative transition-all duration-500 ease-in-out lg:col-span-1',
                isMapVisible ? 'h-[50vh] md:h-full w-full' : 'h-0 w-0'
              )}
            >
              <div
                className={cn(
                  'h-full w-full transition-opacity duration-500 ease-in-out',
                  isMapVisible ? 'opacity-100' : 'opacity-0'
                )}
              >
                {showMap && (
                  <Card className="h-full w-full">
                    <CardContent className="h-full w-full p-0">
                      <MapView />
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="incident-reporting">
          <div className="grid gap-8 md:grid-cols-2">
            <IncidentReporting onAddReport={handleAddReport} />
            <Card>
              <CardHeader>
                <CardTitle>Submitted Reports</CardTitle>
                <CardDescription>
                  Live track the status of all submitted incident reports.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[450px]">
                  {reports.length === 0 ? (
                    <div className="flex items-center justify-center h-full">
                      <p className="text-sm text-muted-foreground">
                        No reports submitted yet.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {reports.map((report, index) => (
                        <div
                          key={index}
                          className="p-4 border rounded-lg bg-card"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold">{report.incidentType}</p>
                              <p className="text-sm text-muted-foreground">
                                Route: {report.busRoute} | At: {report.location}
                              </p>
                            </div>
                            <Badge variant={getStatusVariant(report.status)}>
                              {report.status}
                            </Badge>
                          </div>
                          <p className="text-sm mt-2">{report.details}</p>
                          <p className="text-xs text-muted-foreground mt-2 text-right">
                            {report.timestamp}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="w-full overflow-y-auto">
        <PageContent />
      </div>
    </div>
  );
}

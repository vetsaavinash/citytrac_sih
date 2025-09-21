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
import { ScrollArea } from '@/components/ui/scroll-area';
import { mockBuses, mockReports } from '@/lib/data';
import type { Bus } from '@/lib/data';
import dynamic from 'next/dynamic';
import { LatLngExpression } from 'leaflet';
import { Skeleton } from '@/components/ui/skeleton';

// Dynamically import the MapView component to avoid SSR issues with Leaflet
const MapView = dynamic(() => import('@/components/map-view'), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full" />,
});

function PageContent() {
  const [reports, setReports] = useState<IncidentReport[]>(mockReports);
  const [activeTab, setActiveTab] = useState('live-tracking');
  const [mapBuses, setMapBuses] = useState<Bus[]>(mockBuses.slice(0, 3));
  const [focusedBus, setFocusedBus] = useState<Bus | null>(null);
  const [mapView, setMapView] = useState({
    center: [16.9891, 82.2475] as LatLngExpression,
    zoom: 11,
  });

  const handleAddReport = (report: IncidentReport) => {
    mockReports.unshift(report);
    const updatedReports = [...mockReports];
    setReports(updatedReports);
  };

  const handleShowBusOnMap = (bus: Bus) => {
    setFocusedBus(bus);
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

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8">
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full flex flex-col"
      >
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 h-auto sm:h-10">
          <TabsTrigger value="live-tracking">Route Search</TabsTrigger>
          <TabsTrigger value="nearby-buses">Nearby Buses</TabsTrigger>
          <TabsTrigger value="incident-reporting">Report Incident</TabsTrigger>
        </TabsList>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4 flex-1">
          <div
            className={
              activeTab !== 'incident-reporting'
                ? 'md:col-span-1'
                : 'md:col-span-2'
            }
          >
            <TabsContent value="live-tracking">
              <LiveTracking
                onSearchResults={setMapBuses}
                onShowBusOnMap={handleShowBusOnMap}
              />
            </TabsContent>

            <TabsContent value="nearby-buses">
              <NearbyBuses
                onBusesFound={setMapBuses}
                onShowBusOnMap={handleShowBusOnMap}
              />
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
                                  <p className="font-semibold">
                                    {report.incidentType}
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    Route: {report.busRoute} | At:{' '}
                                    {report.location}
                                  </p>
                                </div>
                                <Badge
                                  variant={getStatusVariant(report.status)}
                                >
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
          </div>
          {activeTab !== 'incident-reporting' && (
            <div className="hidden md:block md:col-span-1 rounded-lg overflow-hidden h-full">
              <MapView buses={mapBuses} view={mapView} focusedBus={focusedBus} />
            </div>
          )}
        </div>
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
'use client';

import { useState } from 'react';
import type { Bus, IncidentReport } from '@/lib/data';
import { mockBuses, mockReports as initialReports } from '@/lib/data';
import type { LatLngExpression } from 'leaflet';
import { Skeleton } from '@/components/ui/skeleton';
import dynamic from 'next/dynamic';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LiveTracking } from '@/components/live-tracking';
import { NearbyBuses } from '@/components/nearby-buses';
import { IncidentReporting } from '@/components/incident-reporting';
import { ScrollArea } from '@/components/ui/scroll-area';
import { List, Map, FileText } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

// Dynamically import the MapView component to avoid SSR issues with Leaflet
const MapView = dynamic(() => import('@/components/map-view'), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full" />,
});

export default function Home() {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [view, setView] = useState({
    center: [16.9891, 82.2475] as LatLngExpression,
    zoom: 11,
  });
  const [focusedBus, setFocusedBus] = useState<Bus | null>(null);
  const [mockReports, setMockReports] = useState<IncidentReport[]>(initialReports);

  const handleAddReport = (report: IncidentReport) => {
    setMockReports((prevReports) => [report, ...prevReports]);
  };

  const handleSearchResults = (results: Bus[]) => {
    setBuses(results);
    if (results.length === 0) {
      // Reset view if no buses are found
      setView({ center: [16.9891, 82.2475], zoom: 11 });
    }
    setFocusedBus(null); // Clear focused bus on new search
  };
  
  const handleShowBusOnMap = (bus: Bus) => {
    setFocusedBus(bus);
  };

  return (
    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-4">
      <div className="md:col-span-1 lg:col-span-1 xl:col-span-1 h-full">
        <Tabs defaultValue="live-tracking" className="h-full flex flex-col">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="live-tracking">
              <Map className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Live Tracking</span>
            </TabsTrigger>
            <TabsTrigger value="nearby">
              <List className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Nearby</span>
            </TabsTrigger>
            <TabsTrigger value="reporting">
              <FileText className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Report</span>
            </TabsTrigger>
          </TabsList>
          <ScrollArea className="flex-1 mt-4">
            <TabsContent value="live-tracking">
              <LiveTracking
                onSearchResults={handleSearchResults}
                onShowBusOnMap={handleShowBusOnMap}
              />
            </TabsContent>
            <TabsContent value="nearby">
              <NearbyBuses
                onBusesFound={handleSearchResults}
                onShowBusOnMap={handleShowBusOnMap}
              />
            </TabsContent>
            <TabsContent value="reporting">
              <IncidentReporting onAddReport={handleAddReport} />
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </div>
      <div className="md:col-span-2 lg:col-span-3 xl:col-span-4 rounded-lg overflow-hidden h-[calc(100vh-5rem)] md:h-auto">
        <MapView buses={buses} view={view} focusedBus={focusedBus} />
      </div>
    </div>
  );
}

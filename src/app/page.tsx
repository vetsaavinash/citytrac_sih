'use client';

import { useState, useEffect } from 'react';
import type { Bus, IncidentReport } from '@/lib/data';
import { mockReports as initialReports } from '@/lib/data';
import type { LatLngExpression } from 'leaflet';
import { Skeleton } from '@/components/ui/skeleton';
import dynamic from 'next/dynamic';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LiveTracking } from '@/components/live-tracking';
import { NearbyBuses } from '@/components/nearby-buses';
import { IncidentReporting } from '@/components/incident-reporting';
import { ScrollArea } from '@/components/ui/scroll-area';
import { List, Map, FileText } from 'lucide-react';
import { SubmittedReports } from '@/components/submitted-reports';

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
  const [mockReports, setMockReports] = useState<IncidentReport[]>([]);
  const [activeTab, setActiveTab] = useState('live-tracking');

  // Load mock reports on the client side to avoid hydration issues
  useEffect(() => {
    setMockReports(initialReports);
  }, []);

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
    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      <div
        className={
          activeTab === 'reporting'
            ? 'md:col-span-2 h-full'
            : 'md:col-span-1 h-full'
        }
      >
        <Tabs
          defaultValue="live-tracking"
          className="h-full flex flex-col"
          onValueChange={setActiveTab}
        >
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <IncidentReporting onAddReport={handleAddReport} />
                <SubmittedReports reports={mockReports} />
              </div>
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </div>
      {activeTab !== 'reporting' && (
        <div className="hidden md:block md:col-span-1 rounded-lg overflow-hidden h-[calc(100vh-5rem)] md:h-auto">
          <MapView buses={buses} view={view} focusedBus={focusedBus} />
        </div>
      )}
    </div>
  );
}

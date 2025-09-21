'use client';

import { useState } from 'react';
import type { Bus } from '@/lib/data';
import { mockBuses } from '@/lib/data';
import type { LatLngExpression } from 'leaflet';
import { Skeleton } from '@/components/ui/skeleton';
import dynamic from 'next/dynamic';

// Dynamically import the MapView component to avoid SSR issues with Leaflet
const MapView = dynamic(() => import('@/components/map-view'), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full" />,
});

export default function Home() {
  const [buses] = useState<Bus[]>(mockBuses);
  const [view, setView] = useState({
    center: [16.9891, 82.2475] as LatLngExpression,
    zoom: 11,
  });

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 relative">
        <MapView buses={buses} view={view} focusedBus={null} />
      </div>
    </div>
  );
}

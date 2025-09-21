'use client';

import type { Bus } from '@/lib/data';
import type { LatLngExpression } from 'leaflet';
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
} from 'react';

interface MapContextType {
  buses: Bus[];
  setBuses: (buses: Bus[]) => void;
  mapView: {
    center: LatLngExpression;
    zoom: number;
  };
  setView: (center: LatLngExpression, zoom: number) => void;
  isMapVisible: boolean;
  setIsMapVisible: Dispatch<SetStateAction<boolean>>;
}

const MapContext = createContext<MapContextType | undefined>(undefined);

export function MapProvider({ children }: { children: ReactNode }) {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [mapView, setMapView] = useState({
    center: [30.7333, 76.7794] as LatLngExpression,
    zoom: 13,
  });
  const [isMapVisible, setIsMapVisible] = useState(false);

  const setView = (center: LatLngExpression, zoom: number) => {
    setMapView({ center, zoom });
  };

  return (
    <MapContext.Provider
      value={{
        buses,
        setBuses,
        mapView,
        setView,
        isMapVisible,
        setIsMapVisible,
      }}
    >
      {children}
    </MapContext.Provider>
  );
}

export function useMapContext() {
  const context = useContext(MapContext);
  if (context === undefined) {
    throw new Error('useMapContext must be used within a MapProvider');
  }
  return context;
}

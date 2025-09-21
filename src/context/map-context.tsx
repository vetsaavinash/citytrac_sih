'use client';

import type { Bus } from '@/lib/data';
import type { LatLngExpression, Map as LeafletMap } from 'leaflet';
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
  useEffect,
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
  mapInstance: LeafletMap | null;
  setMapInstance: (map: LeafletMap | null) => void;
}

const MapContext = createContext<MapContextType | undefined>(undefined);

export function MapProvider({ children }: { children: ReactNode }) {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [mapView, setMapView] = useState({
    center: [30.7333, 76.7794] as LatLngExpression,
    zoom: 13,
  });
  const [isMapVisible, setIsMapVisible] = useState(true);
  const [mapInstance, setMapInstance] = useState<LeafletMap | null>(null);

  const setView = (center: LatLngExpression, zoom: number) => {
    setMapView({ center, zoom });
    if (mapInstance) {
      mapInstance.setView(center, zoom);
    }
  };

  useEffect(() => {
    if (mapInstance) {
      // Set the initial view of the map when the instance is ready
      mapInstance.setView(mapView.center, mapView.zoom);
    }
  }, [mapInstance]); // Only run when mapInstance is set

  return (
    <MapContext.Provider
      value={{
        buses,
        setBuses,
        mapView,
        setView,
        isMapVisible,
        setIsMapVisible,
        mapInstance,
        setMapInstance,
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

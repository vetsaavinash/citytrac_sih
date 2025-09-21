'use client';

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from 'react-leaflet';
import { useMapContext } from '@/context/map-context';
import { icon, Map as LeafletMap, layerGroup } from 'leaflet';
import { Bus } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';
import { useEffect, useRef } from 'react';

const BusIcon = () => (
  <div className="bg-primary p-1 rounded-full shadow-lg">
    <Bus className="h-5 w-5 text-primary-foreground" />
  </div>
);

const busIcon = icon({
  iconUrl: `data:image/svg+xml;base64,${btoa(renderToStaticMarkup(<BusIcon />))}`,
  iconSize: [24, 24],
});

function MapController() {
  const map = useMap();
  const { mapView, isMapVisible } = useMapContext();

  useEffect(() => {
    if (map) {
      map.setView(mapView.center, mapView.zoom);
    }
  }, [map, mapView]);

  useEffect(() => {
    if (isMapVisible && map) {
      // Invalidate map size to fix rendering issues when container resizes
      const timer = setTimeout(() => {
        map.invalidateSize();
      }, 500); // Should match the transition duration
      return () => clearTimeout(timer);
    }
  }, [isMapVisible, map]);

  return null;
}

export default function MapView() {
  const { buses, mapInstance, setMapInstance } = useMapContext();
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Imperatively create the map instance only once
    if (mapRef.current && !mapInstance) {
      const map = new LeafletMap(mapRef.current, {
        center: [30.7333, 76.7794],
        zoom: 13,
        scrollWheelZoom: true,
      });

      setMapInstance(map);
    }
  }, [mapInstance, setMapInstance]);

  // When map is created, add tile layer and markers
  useEffect(() => {
    if (mapInstance) {
      // Add tile layer
      const tileLayer = new (TileLayer as any)(
        'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }
      ).addTo(mapInstance);

      // Add bus markers
      const markerGroup = layerGroup(
        buses.map((bus) =>
          new (Marker as any)([bus.location.lat, bus.location.lng], {
            icon: busIcon,
          }).bindPopup(
            `<b>${bus.routeName}</b> (ID: ${bus.id})<br />Status: ${bus.status}<br />Next Stop: ${bus.nextStop}`
          )
        )
      ).addTo(mapInstance);

      return () => {
        // Cleanup on unmount or when buses change
        mapInstance.removeLayer(tileLayer);
        mapInstance.removeLayer(markerGroup);
      };
    }
  }, [mapInstance, buses]);

  const { mapView, isMapVisible } = useMapContext();

  useEffect(() => {
    if (mapInstance) {
      mapInstance.setView(mapView.center, mapView.zoom);
    }
  }, [mapInstance, mapView]);

  useEffect(() => {
    if (isMapVisible && mapInstance) {
      const timer = setTimeout(() => {
        mapInstance.invalidateSize();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isMapVisible, mapInstance]);

  // This ensures the MapContainer is only rendered on the client
  if (typeof window === 'undefined') {
    return null;
  }

  // The div that will hold the map
  return <div ref={mapRef} className="h-full w-full" />;
}

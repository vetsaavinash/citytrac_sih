'use client';

import { useEffect, useRef } from 'react';
import L, { type LatLngExpression, type Map } from 'leaflet';
import 'leaflet-defaulticon-compatibility';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';
import type { Bus } from '@/lib/data';
import { createBusIcon } from './bus-icon';

type MapViewProps = {
  buses: Bus[];
  view: {
    center: LatLngExpression;
    zoom: number;
  };
  focusedBus: Bus | null;
};

export default function MapView({
  buses = [],
  view,
  focusedBus,
}: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<Map | null>(null);
  const markers = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (mapRef.current && !mapInstance.current) {
      // Create map instance
      mapInstance.current = L.map(mapRef.current, {
        center: view.center,
        zoom: view.zoom,
        scrollWheelZoom: false,
      });

      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(mapInstance.current);
    }

    // Cleanup function to run when component unmounts
    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []); // Only runs once on mount

  useEffect(() => {
    if (mapInstance.current) {
      // Clear existing markers
      markers.current.forEach((marker) => marker.remove());
      markers.current = [];

      // Add new markers
      const busIcon = createBusIcon();
      buses.forEach((bus) => {
        const marker = L.marker([bus.location.lat, bus.location.lng], {
          icon: busIcon,
        }).addTo(mapInstance.current!);
        marker.bindPopup(
          `<b>${bus.routeName}</b> (ID: ${bus.id})<br />Status: ${bus.status} <br />ETA: ${bus.etaMinutes} mins`
        );
        markers.current.push(marker);
      });

      // Fit map to markers if there are any buses, otherwise use default view
      if (!focusedBus && buses.length > 0) {
        const bounds = L.latLngBounds(
          buses.map((bus) => [bus.location.lat, bus.location.lng])
        );
        mapInstance.current.fitBounds(bounds, { padding: [50, 50] });
      } else if (buses.length === 0) {
        mapInstance.current.setView(view.center, view.zoom);
      }
    }
  }, [buses, focusedBus, view]); // Rerun when buses, focusedBus or view changes

  useEffect(() => {
    if (mapInstance.current && focusedBus) {
      const { lat, lng } = focusedBus.location;
      mapInstance.current.setView([lat, lng], 15); // Zoom in on the focused bus
    }
  }, [focusedBus]);

  return <div ref={mapRef} className="h-full w-full" />;
}

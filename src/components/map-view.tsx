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
};

export default function MapView({ buses = [], view }: MapViewProps) {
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
    // Update map view if it changes and there are no buses
    if (mapInstance.current && buses.length === 0) {
      mapInstance.current.setView(view.center, view.zoom);
    }
  }, [view, buses.length]);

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

      // Fit map to markers if there are any
      if (buses.length > 0) {
        const bounds = L.latLngBounds(
          buses.map((bus) => [bus.location.lat, bus.location.lng])
        );
        mapInstance.current.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [buses]);

  return <div ref={mapRef} className="h-full w-full" />;
}

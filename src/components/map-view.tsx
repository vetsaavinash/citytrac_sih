'use client';

import { useMapContext } from '@/context/map-context';
import {
  icon,
  Map as LeafletMap,
  Marker,
  tileLayer,
} from 'leaflet';
import { Bus } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';
import { useEffect, useRef } from 'react';

const BusIcon = () => (
  <svg
    width="32"
    height="44"
    viewBox="0 0 32 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M16 0C7.163 0 0 7.163 0 16C0 24.837 16 44 16 44C16 44 32 24.837 32 16C32 7.163 24.837 0 16 0Z"
      fill="hsl(var(--primary))"
    />
    <circle cx="16" cy="16" r="12" fill="hsl(var(--primary-foreground))" />
    <g transform="translate(8, 8)">
      <Bus className="h-8 w-8 text-primary" strokeWidth="1.5" />
    </g>
  </svg>
);


const busIcon = icon({
  iconUrl: `data:image/svg+xml;base64,${btoa(renderToStaticMarkup(<BusIcon />))}`,
  iconSize: [32, 44],
  iconAnchor: [16, 44], // Point of the icon which will correspond to marker's location
  popupAnchor: [0, -44] // Point from which the popup should open relative to the iconAnchor
});

export default function MapView() {
  const { buses, mapInstance, setMapInstance, mapView, isMapVisible } =
    useMapContext();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletMap | null>(null);

  // This useEffect now correctly handles initialization and cleanup
  useEffect(() => {
    if (mapRef.current && !mapInstanceRef.current) {
      const map = new LeafletMap(mapRef.current, {
        center: [30.7333, 76.7794],
        zoom: 13,
        scrollWheelZoom: false, // Disable scroll wheel zoom by default
      });

      tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      mapInstanceRef.current = map;
      setMapInstance(map);
    }

    // Crucial cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        // Also update the context to reflect the removal
        if (mapInstance) {
          setMapInstance(null);
        }
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // When mapInstance or buses change, update markers
  useEffect(() => {
    if (mapInstance) {
      // Clear existing markers
      mapInstance.eachLayer((layer) => {
        if (layer instanceof Marker) {
          mapInstance.removeLayer(layer);
        }
      });

      // Add new bus markers
      buses.forEach((bus) =>
        new Marker([bus.location.lat, bus.location.lng], {
          icon: busIcon,
        })
          .bindPopup(
            `<b>${bus.routeName}</b> (ID: ${bus.id})<br />Status: ${bus.status}<br />Next Stop: ${bus.nextStop}`
          )
          .addTo(mapInstance)
      );
    }
  }, [mapInstance, buses]);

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

  // The div that will hold the map
  return <div ref={mapRef} className="h-full w-full" />;
}

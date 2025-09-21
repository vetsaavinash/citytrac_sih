'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import type { LatLngExpression, Map } from 'leaflet';
import 'leaflet-defaulticon-compatibility';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';
import type { Bus } from '@/lib/data';

// Custom hook to update map view
function ChangeView({
  center,
  zoom,
}: {
  center: LatLngExpression;
  zoom: number;
}) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);
  return null;
}

type MapViewProps = {
  buses: Bus[];
  view: {
    center: LatLngExpression;
    zoom: number;
  };
};

export default function MapView({ buses = [], view }: MapViewProps) {
  const [map, setMap] = useState<Map | null>(null);

  return (
    <MapContainer
      center={view.center}
      zoom={view.zoom}
      scrollWheelZoom={false}
      style={{ height: '100%', width: '100%' }}
      whenCreated={setMap}
      placeholder={
        <div className="h-full w-full bg-muted animate-pulse" />
      }
    >
      {map && <ChangeView center={view.center} zoom={view.zoom} />}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {buses.map((bus) => (
        <Marker key={bus.id} position={[bus.location.lat, bus.location.lng]}>
          <Popup>
            <b>{bus.routeName}</b> (ID: {bus.id})<br />
            Status: {bus.status} <br />
            ETA: {bus.etaMinutes} mins
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

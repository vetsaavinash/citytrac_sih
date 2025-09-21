'use client';

import { useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from 'react-leaflet';
import type { LatLngExpression } from 'leaflet';
import L from 'leaflet';
import type { Bus } from '@/lib/data';

// Custom hook to update map view
function ChangeView({ center, zoom }: { center: LatLngExpression; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);
  return null;
}

// Fix for default icon issue with webpack
const DefaultIcon = L.icon({
  iconUrl: '/marker-icon.png',
  iconRetinaUrl: '/marker-icon-2x.png',
  shadowUrl: '/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

type MapViewProps = {
  buses: Bus[];
  view: {
    center: LatLngExpression;
    zoom: number;
  };
};

export default function MapView({ buses = [], view }: MapViewProps) {
  if (typeof window === 'undefined') {
    return null;
  }

  return (
    <MapContainer
      center={view.center}
      zoom={view.zoom}
      scrollWheelZoom={false}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ChangeView center={view.center} zoom={view.zoom} />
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

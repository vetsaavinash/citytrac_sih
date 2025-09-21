'use client';

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from 'react-leaflet';
import { useMapContext } from '@/context/map-context';
import { icon } from 'leaflet';
import { Bus } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';
import { useEffect } from 'react';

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
    if (isMapVisible && map) {
      map.setView(mapView.center, mapView.zoom);
      // Invalidate map size to fix rendering issues when container appears
      setTimeout(() => map.invalidateSize(), 200);
    }
  }, [map, mapView, isMapVisible]);

  return null;
}

export default function MapView() {
  const { buses, setMapInstance } = useMapContext();

  return (
    <MapContainer
      center={[30.7333, 76.7794]}
      zoom={13}
      scrollWheelZoom={true}
      className="h-full w-full"
      whenCreated={setMapInstance}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapController />
      {buses.map((bus) => (
        <Marker
          key={bus.id}
          position={[bus.location.lat, bus.location.lng]}
          icon={busIcon}
        >
          <Popup>
            <b>{bus.routeName}</b> (ID: {bus.id})<br />
            Status: {bus.status}
            <br />
            Next Stop: {bus.nextStop}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

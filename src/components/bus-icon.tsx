import L from 'leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import { Bus } from 'lucide-react';

export const createBusIcon = () => {
  const iconMarkup = renderToStaticMarkup(
    <div className="bg-primary p-1 rounded-full shadow-lg">
      <Bus className="h-4 w-4 text-primary-foreground" />
    </div>
  );

  return L.divIcon({
    html: iconMarkup,
    className: 'bus-icon', // Custom class for styling if needed, e.g., removing default divIcon background
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });
};

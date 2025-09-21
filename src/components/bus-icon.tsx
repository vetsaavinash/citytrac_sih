import L from 'leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import { Bus } from 'lucide-react';

export const createBusIcon = () => {
  const iconMarkup = renderToStaticMarkup(
    <div className="bg-primary p-2 rounded-full shadow-lg">
      <Bus className="h-5 w-5 text-primary-foreground" />
    </div>
  );

  return L.divIcon({
    html: iconMarkup,
    className: 'bus-icon', // Custom class for styling if needed, e.g., removing default divIcon background
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
  });
};

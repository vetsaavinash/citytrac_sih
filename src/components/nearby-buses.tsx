'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { mockBuses } from '@/lib/data';
import type { Bus } from '@/lib/data';
import {
  LocateFixed,
  Clock,
  Route,
  AlertCircle,
  RefreshCw,
  Loader2,
  Map,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useMapContext } from '@/context/map-context';

export function NearbyBuses() {
  const [nearbyBuses, setNearbyBuses] = useState<Bus[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const { setBuses, setView, setIsMapVisible } = useMapContext();

  const findNearbyBuses = () => {
    setIsLoading(true);
    setError(null);
    setNearbyBuses([]);
    // Ensure map is visible when this tab is active
    setIsMapVisible(true);
    setTimeout(() => {
      try {
        const shuffled = [...mockBuses].sort(() => 0.5 - Math.random());
        const foundBuses = shuffled.slice(0, 3);
        setNearbyBuses(foundBuses);
        setBuses(foundBuses); // Update buses on map
        if (foundBuses.length > 0) {
          // Center map on the first bus
          setView([foundBuses[0].location.lat, foundBuses[0].location.lng], 14);
        }
      } catch (e) {
        setError('Could not fetch nearby buses. Please try again.');
        setBuses([]);
      } finally {
        setIsLoading(false);
      }
    }, 1500);
  };

  useEffect(() => {
    findNearbyBuses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleViewOnMap = (bus: Bus) => {
    setView([bus.location.lat, bus.location.lng], 15);
    setIsMapVisible(true);
    toast({
      title: 'Centering Map',
      description: `Showing location for bus ${bus.id}.`,
    });
  };

  const getStatusVariant = (
    status: Bus['status']
  ): 'default' | 'destructive' | 'secondary' => {
    switch (status) {
      case 'On Time':
        return 'default';
      case 'Delayed':
        return 'destructive';
      case 'Maintenance':
        return 'secondary';
      default:
        return 'secondary';
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>Buses Near You</CardTitle>
            <CardDescription>
              Live status of buses within your vicinity.
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={findNearbyBuses}
            disabled={isLoading}
          >
            {isLoading ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <LocateFixed className="h-4 w-4" />
            )}
            <span className="sr-only">Refresh</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-center py-10 flex flex-col items-center gap-2">
            <Loader2 className="h-6 w-6 animate-spin" />
            <p className="text-muted-foreground">
              Finding buses near your location...
            </p>
          </div>
        ) : error ? (
          <div className="text-center py-10 text-destructive flex flex-col items-center gap-2">
            <AlertCircle />
            <p>{error}</p>
          </div>
        ) : nearbyBuses.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {nearbyBuses.map((bus) => (
              <Card key={bus.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="font-headline text-lg">
                      {bus.routeName}
                    </CardTitle>
                    <Badge variant={getStatusVariant(bus.status)}>
                      {bus.status}
                    </Badge>
                  </div>
                  <CardDescription>Bus ID: {bus.id}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>
                      ETA:{' '}
                      <span className="font-semibold">
                        {bus.etaMinutes} min
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Route className="w-4 h-4 text-muted-foreground" />
                    <span>
                      Next Stop:{' '}
                      <span className="font-semibold">{bus.nextStop}</span>
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="secondary"
                    className="w-full"
                    onClick={() => handleViewOnMap(bus)}
                  >
                    <Map className="mr-2 h-4 w-4" />
                    Show on Map
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-muted-foreground">
              No buses found nearby. Try refreshing.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

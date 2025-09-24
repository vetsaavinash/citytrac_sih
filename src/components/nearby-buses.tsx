'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { mockBuses } from '@/lib/data';
import type { Bus } from '@/lib/data';
import {
  LocateFixed,
  AlertCircle,
  RefreshCw,
  Loader2,
  MapPin,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { Skeleton } from './ui/skeleton';

type NearbyBusesProps = {
  onBusesFound: (buses: Bus[]) => void;
  onShowBusOnMap: (bus: Bus) => void;
};

export function NearbyBuses({
  onBusesFound,
  onShowBusOnMap,
}: NearbyBusesProps) {
  const [nearbyBuses, setNearbyBuses] = useState<Bus[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    findNearbyBuses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const findNearbyBuses = () => {
    setIsLoading(true);
    setError(null);
    setNearbyBuses([]);

    setTimeout(() => {
      try {
        const shuffled = [...mockBuses].sort(() => 0.5 - Math.random());
        const foundBuses = shuffled.slice(0, 3);
        setNearbyBuses(foundBuses);
        onBusesFound(foundBuses);
      } catch (e) {
        setError('Could not fetch nearby buses. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }, 1500);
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

  const renderContent = () => {
    if (!isClient || isLoading) {
      return (
        <div className="text-center py-10 flex flex-col items-center gap-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <p className="text-muted-foreground">
            Finding buses near your location...
          </p>
        </div>
      );
    }
    if (error) {
      return (
        <div className="text-center py-10 text-destructive flex flex-col items-center gap-2">
          <AlertCircle />
          <p>{error}</p>
        </div>
      );
    }
    if (nearbyBuses.length > 0) {
      return (
        <Accordion type="single" collapsible className="w-full space-y-4">
          {nearbyBuses.map((bus) => (
            <AccordionItem
              value={bus.id}
              key={bus.id}
              className="border rounded-lg"
            >
              <AccordionTrigger className="p-4 hover:no-underline">
                <div className="w-full">
                  <div className="flex justify-between items-start">
                    <CardTitle className="font-headline text-lg">
                      {bus.routeName}
                    </CardTitle>
                    <Badge variant={getStatusVariant(bus.status)}>
                      {bus.status}
                    </Badge>
                  </div>
                  <CardDescription>Bus ID: {bus.id}</CardDescription>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mt-1">
                    <p>Next Stop: {bus.nextStop}</p>
                    <p>ETA: {bus.etaMinutes} minutes</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-4 pt-0">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Stops:</h4>
                    <ol className="relative border-l border-gray-200 dark:border-gray-700 ml-2">
                      {bus.stops.map((stop, index) => (
                        <li key={index} className="mb-4 ml-4">
                          <div
                            className={cn(
                              'absolute w-3 h-3 bg-gray-200 rounded-full mt-1.5 -left-1.5 border border-white dark:border-gray-900 dark:bg-gray-700',
                              bus.nextStop === stop && 'bg-primary'
                            )}
                          ></div>
                          <p
                            className={cn(
                              'text-sm',
                              bus.nextStop === stop && 'font-bold text-primary'
                            )}
                          >
                            {stop}
                            {bus.nextStop === stop && ' (Next Stop)'}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => onShowBusOnMap(bus)}
                  >
                    <MapPin className="mr-2 h-4 w-4" />
                    Show in map
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      );
    }

    return (
      <div className="text-center py-10">
        <p className="text-muted-foreground">
          No nearby buses found. Try refreshing.
        </p>
      </div>
    );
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
            disabled={isLoading || !isClient}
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
      <CardContent>{renderContent()}</CardContent>
    </Card>
  );
}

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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Search, Loader2, Lightbulb, MapPin } from 'lucide-react';
import { suggestRoutesAction } from '@/app/actions';
import type { GenerateBusRouteSuggestionsOutput } from '@/ai/flows/generate-bus-route-suggestions';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { mockBuses, mockReports } from '@/lib/data';
import type { Bus } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { Skeleton } from './ui/skeleton';

type LiveTrackingProps = {
  onSearchResults: (buses: Bus[]) => void;
  onShowBusOnMap: (bus: Bus) => void;
};

export function LiveTracking({
  onSearchResults,
  onShowBusOnMap,
}: LiveTrackingProps) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<Bus[]>([]);
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const [suggestions, setSuggestions] =
    useState<GenerateBusRouteSuggestionsOutput | null>(null);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSearch = () => {
    if (!from || !to) return;
    setIsSearching(true);
    setSearchResults([]);
    setTimeout(() => {
      // In a real app, you would filter buses based on the route.
      // For this demo, we'll just show a random subset of mock buses.
      const shuffled = [...mockBuses].sort(() => 0.5 - Math.random());
      const busesToShow = shuffled.slice(0, 5);
      setSearchResults(busesToShow);
      onSearchResults(busesToShow);
      if (busesToShow.length > 0) {
      }
      setIsSearching(false);
      toast({
        title: 'Search Complete',
        description: `Found ${busesToShow.length} buses for your route.`,
      });
    }, 1500);
  };

  const handleGetSuggestions = async () => {
    if (!from || !to) return;
    setIsSuggesting(true);
    // Use the real incident reports for suggestions
    const incidents = mockReports.map(
      (r) => `${r.incidentType} at ${r.location}: ${r.details}`
    );
    const result = await suggestRoutesAction({
      startLocation: from,
      destination: to,
      currentRoute: 'Any available route',
      incidents,
    });
    setSuggestions(result);
    setIsSuggesting(false);
    setShowSuggestions(true);
  };

  if (!isClient) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div className="space-y-2">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-10 w-full" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-10 w-full" />
              </div>
              <div className="flex gap-2 flex-col sm:flex-row">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Route Search</CardTitle>
            <CardDescription>
              Find buses by searching for your start and end points.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="from">From</Label>
                <Input
                  id="from"
                  placeholder="e.g., Kakinada"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="to">To</Label>
                <Input
                  id="to"
                  placeholder="e.g., Rajahmundry"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                />
              </div>
              <div className="flex gap-2 flex-col sm:flex-row">
                <Button
                  onClick={handleSearch}
                  disabled={isSearching || !from || !to}
                  className="w-full"
                >
                  {isSearching ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Search className="mr-2 h-4 w-4" />
                  )}
                  Search
                </Button>
                <Button
                  variant="outline"
                  onClick={handleGetSuggestions}
                  disabled={isSuggesting || !from || !to}
                  className="w-full"
                >
                  {isSuggesting ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Lightbulb className="mr-2 h-4 w-4" />
                  )}
                  Suggestions
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {searchResults.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Search Results</CardTitle>
              <CardDescription>
                Buses available for your selected route.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion
                type="single"
                collapsible
                className="w-full space-y-4"
              >
                {searchResults.map((bus) => (
                  <AccordionItem
                    value={bus.id}
                    key={bus.id}
                    className="border rounded-lg"
                  >
                    <AccordionTrigger className="p-4 hover:no-underline">
                      <div className="w-full">
                        <div className="flex items-center justify-between">
                          <p className="font-bold">{bus.routeName}</p>
                          <p className="text-sm text-muted-foreground">
                            Bus ID: {bus.id}
                          </p>
                        </div>
                        <div className="flex items-center justify-between text-sm text-muted-foreground mt-1">
                          <p>Status: {bus.status}</p>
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
                                    bus.nextStop === stop &&
                                      'font-bold text-primary'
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
            </CardContent>
          </Card>
        )}
      </div>

      <AlertDialog open={showSuggestions} onOpenChange={setShowSuggestions}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              <div className="flex items-center gap-2">
                <Lightbulb className="text-amber-500" />
                Alternative Route Suggestions
              </div>
            </AlertDialogTitle>
            <AlertDialogDescription>
              Based on current incidents, here are some alternative routes for
              your trip from <span className="font-bold">{from}</span> to{' '}
              <span className="font-bold">{to}</span>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="max-h-[40vh] overflow-y-auto pr-2">
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">
                Suggested Routes:
              </h4>
              {suggestions?.alternativeRoutes &&
              suggestions.alternativeRoutes.length > 0 ? (
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  {suggestions.alternativeRoutes.map((route, index) => (
                    <li key={index}>{route}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No alternative routes could be generated at this time.
                </p>
              )}

              <h4 className="font-semibold text-foreground mt-4">
                Reasoning:
              </h4>
              <p className="text-sm text-muted-foreground">
                {suggestions?.reasoning}
              </p>
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowSuggestions(false)}>
              Got it!
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

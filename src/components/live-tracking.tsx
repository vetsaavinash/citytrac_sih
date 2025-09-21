'use client';

import { useState } from 'react';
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
import { Search, Loader2, Lightbulb, Route } from 'lucide-react';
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
import { mockBuses } from '@/lib/data';
import type { Bus } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { useMapContext } from '@/context/map-context';

export function LiveTracking() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<Bus[]>([]);
  const { toast } = useToast();
  const { setBuses, setView, setIsMapVisible } = useMapContext();

  const [suggestions, setSuggestions] =
    useState<GenerateBusRouteSuggestionsOutput | null>(null);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSearch = () => {
    if (!from || !to) return;
    setIsSearching(true);
    setSearchResults([]);
    setIsMapVisible(true);
    setTimeout(() => {
      // In a real app, you would filter buses based on the route.
      // For this demo, we'll just show a random subset of mock buses.
      const shuffled = [...mockBuses].sort(() => 0.5 - Math.random());
      const busesToShow = shuffled.slice(0, 5);
      setSearchResults(busesToShow);
      setBuses(busesToShow); // Update buses on the map
      if (busesToShow.length > 0) {
        // Center map on the first bus
        setView(
          [busesToShow[0].location.lat, busesToShow[0].location.lng],
          14
        );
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
    const result = await suggestRoutesAction({
      startLocation: from,
      destination: to,
      currentRoute: 'Any available route',
      incidents: [
        'Heavy traffic reported near City Center Plaza',
        'Bus breakdown on Tech Park Express route',
      ],
    });
    setSuggestions(result);
    setIsSuggesting(false);
    setShowSuggestions(true);
  };
  
  const handleViewOnMap = (bus: Bus) => {
    setView([bus.location.lat, bus.location.lng], 15);
    setIsMapVisible(true);
  };


  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Route Search</CardTitle>
          <CardDescription>
            Find buses by searching for your start and end points.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 items-end">
            <div className="space-y-2">
              <Label htmlFor="from">From</Label>
              <Input
                id="from"
                placeholder="e.g., Central Station"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="to">To</Label>
              <Input
                id="to"
                placeholder="e.g., Tech Park"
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
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Search Results</CardTitle>
            <CardDescription>
              Buses available for your selected route.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {searchResults.map((bus) => (
                <Card key={bus.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {bus.routeName}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleViewOnMap(bus)}
                      >
                        <Route className="h-5 w-5" />
                      </Button>
                    </CardTitle>
                    <CardDescription>Bus ID: {bus.id}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>Status: {bus.status}</p>
                    <p>Next Stop: {bus.nextStop}</p>
                    <p>ETA: {bus.etaMinutes} minutes</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <AlertDialog open={showSuggestions} onOpenChange={setShowSuggestions}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Lightbulb className="text-amber-500" />
              Alternative Route Suggestions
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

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
import { Search, Map, Bus, Loader2, Lightbulb } from 'lucide-react';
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
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const MapPlaceholder = () => {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'map-background');

  return (
    <div className="relative w-full aspect-[16/9] bg-muted rounded-lg overflow-hidden mt-6">
      <Image
        src={mapImage?.imageUrl || 'https://picsum.photos/seed/citymap/1200/800'}
        alt={mapImage?.description || 'City map'}
        fill
        className="object-cover"
        data-ai-hint={mapImage?.imageHint || 'city map'}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Example buses */}
        <div className="absolute top-[20%] left-[30%]">
          <Bus className="h-8 w-8 text-white bg-primary p-1 rounded-full shadow-lg animate-pulse" />
        </div>
        <div className="absolute top-[50%] left-[60%]">
          <Bus className="h-8 w-8 text-white bg-primary p-1 rounded-full shadow-lg" />
        </div>
        <div className="absolute top-[70%] left-[40%]">
          <Bus className="h-8 w-8 text-white bg-destructive p-1 rounded-full shadow-lg" />
        </div>
      </div>
      <div className="absolute bottom-4 right-4 bg-background/80 p-2 rounded-md shadow-lg text-xs">
        <p>Map is for demonstration purposes only.</p>
      </div>
    </div>
  );
};

export function LiveTracking() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const [suggestions, setSuggestions] =
    useState<GenerateBusRouteSuggestionsOutput | null>(null);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSearch = () => {
    if (!from || !to) return;
    setIsSearching(true);
    setTimeout(() => {
      setShowMap(true);
      setIsSearching(false);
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

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Live Bus Tracking</CardTitle>
          <CardDescription>
            Find your bus in real-time by searching for your route.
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
          {showMap && (
            <div className="mt-6 animate-in fade-in-50 duration-500">
              <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 text-blue-800 rounded-lg dark:bg-blue-900/20 dark:text-blue-200 dark:border-blue-800">
                <Map className="h-5 w-5" />
                <p className="text-sm font-medium">
                  Showing available buses for your route
                </p>
              </div>
              <MapPlaceholder />
            </div>
          )}
        </CardContent>
      </Card>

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

              <h4 className="font-semibold text-foreground mt-4">Reasoning:</h4>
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

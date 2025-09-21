import { Bus, BarChart } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';

export function AppHeader() {
  return (
    <header className="bg-card border-b sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-md">
              <Bus className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground font-headline">
              CityTrak
            </h1>
          </div>
          <div className="flex items-center">
            <Button asChild variant="ghost" size="icon">
              <Link href="/dashboard">
                <BarChart className="h-5 w-5" />
                <span className="sr-only">Dashboard</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

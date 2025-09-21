import { SidebarTrigger } from '@/components/ui/sidebar';

export function AppHeader() {
  return (
    <header className="bg-card border-b sticky top-0 z-10 p-2 sm:p-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:hidden">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-foreground font-headline">
              CityTrak
            </h1>
          </div>
          <SidebarTrigger />
        </div>
      </div>
    </header>
  );
}

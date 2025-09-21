"use client";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  useSidebar,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { Bus, LayoutGrid, BarChart3 } from "lucide-react";
import Link from "next/link";

function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { open, setOpen } = useSidebar();

  return (
    <>
      <Sidebar open={open} onOpenChange={setOpen}>
        <SidebarHeader>
          <SidebarTrigger asChild>
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="bg-primary p-2 rounded-md">
                <Bus className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="group-data-[state=expanded]:opacity-100 opacity-0 transition-opacity duration-200">
                <h1 className="text-2xl font-bold text-foreground font-headline">
                  CityTrak
                </h1>
              </div>
            </div>
          </SidebarTrigger>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/"}
                tooltip={{ children: "CityTrak" }}
              >
                <Link href="/">
                  <LayoutGrid />
                  <span>CityTrak</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/dashboard"}
                tooltip={{ children: "Dashboard" }}
              >
                <Link href="/dashboard">
                  <BarChart3 />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter />
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </>
  );
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider defaultOpen={false}>
      <AppLayoutContent>{children}</AppLayoutContent>
    </SidebarProvider>
  );
}


'use client';

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { mockUser } from "@/lib/data";
import { Bell, Cog, DollarSign, Home, Package, LogOut } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";

export default function SellerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo />
            <Badge />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/seller/dashboard" legacyBehavior passHref>
                <SidebarMenuButton isActive={pathname === '/seller/dashboard'}>
                  <Home />
                  Dashboard
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/seller/dashboard/products" legacyBehavior passHref>
                <SidebarMenuButton isActive={pathname === '/seller/dashboard/products'}>
                  <Package />
                  Productos
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/seller/dashboard/payments" legacyBehavior passHref>
                <SidebarMenuButton isActive={pathname === '/seller/dashboard/payments'}>
                  <DollarSign />
                  Pagos y Retiros
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton><Cog/>Configuración</SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton><LogOut/>Cerrar Sesión</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-background/95 px-6">
            <SidebarTrigger className="md:hidden" />
            <div className="flex-1 text-lg font-headline">Panel de Vendedor</div>
            <Button variant="ghost" size="icon">
                <Bell />
            </Button>
            <Avatar className="h-9 w-9">
                <AvatarImage src="https://picsum.photos/seed/user-avatar/100/100" alt={mockUser.name} />
                <AvatarFallback>{mockUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
        </header>
        <main className="flex-1 p-6 bg-muted/40">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

function Badge() {
  return (
    <span className="ml-auto rounded-lg bg-sidebar-primary px-2 py-1 text-xs text-sidebar-primary-foreground">
      Seller
    </span>
  );
}

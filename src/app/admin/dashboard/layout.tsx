
'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Bell, Home, Users, Shield, Flag, Settings, LogOut, Package, ChevronDown, Menu } from "lucide-react";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const NavLink = ({ href, children, active }: { href: string; children: React.ReactNode; active: boolean }) => {
    return (
        <Link href={href} className={cn("flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground transition-all hover:text-primary", active && "bg-muted text-primary")}>
            {children}
        </Link>
    );
};

const DropdownNavLink = ({ href, children }: { href: string; children: React.ReactNode; }) => {
    return (
        <DropdownMenuItem asChild>
            <Link href={href} className="flex items-center gap-2">
                {children}
            </Link>
        </DropdownMenuItem>
    );
};

const navItems = [
    { href: "/admin/dashboard", label: "Dashboard", icon: Home },
    { href: "/admin/dashboard/users", label: "Gestión de Usuarios", icon: Users },
    { href: "#", label: "Moderación", icon: Shield },
    { href: "#", label: "Actividad Sospechosa", icon: Flag },
    { href: "#", label: "Parámetros de App", icon: Settings },
]


export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
    const pathname = usePathname();

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:px-6">
            
            {/* Mobile Menu */}
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className="shrink-0 md:hidden">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left">
                    <nav className="grid gap-6 text-lg font-medium">
                        <Link href="/admin/dashboard" className="flex items-center gap-2 text-lg font-semibold mb-4">
                            <Logo />
                        </Link>
                        {navItems.map(item => (
                            <NavLink key={item.label} href={item.href} active={pathname === item.href}>
                                <item.icon className="h-5 w-5"/>
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>
                </SheetContent>
            </Sheet>

             {/* Desktop Header */}
             <div className="hidden md:flex items-center gap-4">
                <Link href="/admin/dashboard"><Logo /></Link>
             </div>

            <nav className="hidden items-center gap-2 text-sm font-medium md:flex ml-6">
                <NavLink href="/admin/dashboard" active={pathname === '/admin/dashboard'}>
                    <Home className="h-4 w-4" />
                    Dashboard
                </NavLink>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className={cn("flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors", (pathname.startsWith('/admin/dashboard/users')) ? "bg-muted text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
                            <Package className="h-4 w-4" />
                            Gestión
                            <ChevronDown className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                        <DropdownNavLink href="/admin/dashboard/users">
                            <Users className="h-4 w-4" />
                            Gestión de Usuarios
                        </DropdownNavLink>
                        <DropdownNavLink href="#">
                            <Shield className="h-4 w-4" />
                            Moderación
                        </DropdownNavLink>
                         <DropdownNavLink href="#">
                            <Flag className="h-4 w-4" />
                            Actividad Sospechosa
                        </DropdownNavLink>
                    </DropdownMenuContent>
                </DropdownMenu>

                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
                            <Settings className="h-4 w-4" />
                            Configuración
                            <ChevronDown className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                        <DropdownNavLink href="#">
                            Parámetros de App
                        </DropdownNavLink>
                    </DropdownMenuContent>
                </DropdownMenu>
            </nav>
            
            <div className="ml-auto flex items-center gap-4">
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Bell className="h-5 w-5" />
                    <span className="sr-only">Notificaciones</span>
                </Button>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                         <Button variant="secondary" size="icon" className="rounded-full">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src="https://picsum.photos/seed/admin-avatar/100/100" alt="Admin" />
                                <AvatarFallback>A</AvatarFallback>
                            </Avatar>
                            <span className="sr-only">Menú de usuario</span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <Link href="/admin" className="flex items-center gap-2">
                               <LogOut className="h-4 w-4" />
                               Cerrar Sesión
                            </Link>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8 md:p-8">
            {children}
        </main>
    </div>
  );
}

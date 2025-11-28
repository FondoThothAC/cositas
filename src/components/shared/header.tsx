
"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CreditCard, LogOut, Settings, User, Home, Map, Search, MessageCircle, LogIn, Bell, PlusCircle, Store, List, Compass, Shield } from "lucide-react";
import { Logo } from "../logo";
import { useAuth, useUser } from "@/firebase";
import { cn } from "@/lib/utils";
import { signOut } from "firebase/auth";
import { Skeleton } from "../ui/skeleton";

const navItems = [
    { href: "/dashboard", icon: Home, label: "Inicio" },
    { href: "/map", icon: Compass, label: "Explorar" },
    { href: "/chat", icon: MessageCircle, label: "Chat" },
    { href: "/profile", icon: User, label: "Perfil" },
];

export function AppHeader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/dashboard'); // Go to public dashboard after logout
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/dashboard" className="w-1/4">
          <Logo />
        </Link>
        
        <nav className="flex-1 flex justify-center">
            <div className="flex items-center gap-8">
                {navItems.map((item) => {
                    const isActive = pathname.startsWith(item.href);

                    const effectiveHref = (item.href === '/profile' || item.href === '/chat') && !user
                        ? `/login?redirectedFrom=${item.href}`
                        : item.href;
                    
                    return (
                        <Link key={item.label} href={effectiveHref}>
                          <div className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                            <item.icon className={cn("h-6 w-6", isActive && "text-primary")} />
                            <span className={cn("text-xs font-medium", isActive && "text-primary")}>{item.label}</span>
                          </div>
                        </Link>
                    );
                })}
            </div>
        </nav>

        <div className="flex w-1/4 justify-end items-center gap-2">
            <Button variant="ghost" size="icon">
                <Search className="h-6 w-6" />
                <span className="sr-only">Buscar</span>
            </Button>
            
            <Button variant="ghost" size="icon" onClick={() => user ? router.push('/notifications') : router.push('/login?redirectedFrom=/notifications')}>
                <Bell className="h-6 w-6" />
                <span className="sr-only">Notificaciones</span>
            </Button>
            
            {isUserLoading && <Skeleton className="h-9 w-9 rounded-full" />}

            {!isUserLoading && user && (
              <DropdownMenu>
              <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-9 w-9">
                      <AvatarImage src={user.photoURL || `https://avatar.vercel.sh/${user.uid}.png`} alt={user.email || ''} />
                      <AvatarFallback>{user.email?.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.displayName || 'Usuario'}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                  </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile"><User className="mr-2" /> Perfil</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/wallet"><CreditCard className="mr-2" /> Billetera</Link>
                  </DropdownMenuItem>
                   <DropdownMenuItem asChild>
                    <Link href="/deposit"><PlusCircle className="mr-2" /> Depositar</Link>
                  </DropdownMenuItem>
                   <DropdownMenuItem asChild>
                    <Link href="/my-business"><Store className="mr-2" /> Mi Negocio</Link>
                  </DropdownMenuItem>
                  {user.email === 'software@fondothoth.com' && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin/dashboard"><Shield className="mr-2" /> Admin</Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem>
                    <Settings className="mr-2" />
                    Configuración
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2" /> Cerrar Sesión
                  </DropdownMenuItem>
              </DropdownMenuContent>
              </DropdownMenu>
            )}
             {!isUserLoading && !user && (
                <Button asChild>
                  <Link href="/login">
                    <LogIn className="mr-2"/>
                    Entrar
                  </Link>
                </Button>
             )}
        </div>
      </div>
    </header>
  );
}

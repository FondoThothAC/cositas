
"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, CreditCard, Loader2, PlusCircle, Shield, Store, User, LayoutDashboard } from "lucide-react";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

export default function ProfilePage() {
  const { user, isUserLoading: isAuthLoading } = useUser();
  const firestore = useFirestore();

  const userProfileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'usuarios', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userProfileRef);

  const isLoading = isAuthLoading || isProfileLoading;

  if (isLoading) {
    return (
      <div className="container py-8 flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !userProfile) {
    return (
      <div className="container py-8 text-center">
        <p className="text-lg">No se pudo cargar el perfil.</p>
        <p className="text-muted-foreground mb-4">Es posible que necesites iniciar sesión.</p>
        <Button asChild>
          <Link href="/login">Iniciar Sesión</Link>
        </Button>
      </div>
    );
  }

  const isSeller = userProfile.tipo_usuario === 'vendedor';
  const isAdmin = user.email === 'admin@cositas.app';

  return (
    <div className="container py-8">
      <div className="mx-auto max-w-2xl space-y-8">
        <header className="flex flex-col items-center gap-4">
          <Avatar className="h-24 w-24 border-2 border-primary">
            <AvatarImage src={userProfile.foto_perfil_url} alt={userProfile.nombre_responsable || ""} />
            <AvatarFallback className="text-3xl">{userProfile.nombre_responsable?.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="text-center">
            <h1 className="text-3xl font-headline">{userProfile.nombre_responsable || "Bienvenido"}</h1>
            <p className="text-muted-foreground">{user.email}</p>
          </div>
        </header>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><CreditCard />Billetera</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Balance Actual</p>
              <p className="text-2xl font-bold text-primary">
                ${(userProfile.saldo_mxn || 0).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })}
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/wallet">Ver Historial</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><User />Información Personal</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium">Nombre Completo</p>
              <p className="text-muted-foreground">{userProfile.nombre_responsable || "No establecido"}</p>
            </div>
            <div>
              <p className="text-sm font-medium">CURP</p>
              <p className="text-muted-foreground">{userProfile.curp_responsable || "No establecido"}</p>
            </div>
             <div>
              <p className="text-sm font-medium">Email</p>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><CreditCard />Métodos de Pago</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="24" viewBox="0 0 36 24"><path fill="#2566AF" d="M31.623 3.232H4.377a2.58 2.58 0 0 0-2.58 2.58v12.376a2.58 2.58 0 0 0 2.58 2.58h27.246a2.58 2.58 0 0 0 2.58-2.58V5.812a2.58 2.58 0 0 0-2.58-2.58z"/><path fill="#E6A540" d="M12.445 16.03a4.349 4.349 0 0 1-3.232-1.332l.872-.942a3.141 3.141 0 0 0 2.378 1.01c.783 0 1.252-.4 1.252-.977 0-.5-.367-.82-.99-1.077l-1.092-.435c-1.3-.517-2.155-1.15-2.155-2.54 0-1.42 1.058-2.486 2.688-2.486a4.133 4.133 0 0 1 2.94 1.14l-.82 1.008a2.91 2.91 0 0 0-2.137-.92c-.675 0-1.09.35-1.09.87 0 .47.367.75.92 .976l1.092.435c1.472.586 2.225 1.246 2.225 2.61 0 1.54-1.166 2.63-2.923 2.63zM21.572 6.89l-2.072 8.87h1.96l.4-1.79h2.36l.24 1.79h1.83l-2.07-8.87h-2.658zm.98 5.617l.79-3.8.773 3.8h-1.563zM28.89 12.39l.862-5.5h1.9l-.862 5.5zM17.414 6.89l-1.57 6.36-1.554-6.36h-1.9L14.7 15.76h1.93l2.3-8.87h-1.516z"/></svg>
                <div className="font-medium">Visa terminada en 4242</div>
              </div>
              <Button variant="ghost" size="sm">Quitar</Button>
            </div>
            <Button variant="outline" className="w-full">
              <PlusCircle className="mr-2 h-4 w-4" />
              Añadir nuevo método de pago
            </Button>
          </CardContent>
        </Card>

        {isSeller ? (
            <Card className="bg-secondary text-secondary-foreground">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><LayoutDashboard />Panel de Vendedor</CardTitle>
                    <CardDescription className="text-secondary-foreground/80">
                        Gestiona tus productos, ventas y perfil de negocio.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild variant="default" className="w-full bg-primary text-primary-foreground">
                        <Link href="/seller/dashboard">
                            Ir a mi Panel <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        ) : (
            <Card className="bg-accent text-accent-foreground">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Store/>Conviértete en Vendedor</CardTitle>
                    <CardDescription className="text-accent-foreground/80">
                    ¿Quieres vender tus productos en Cositas? Inicia el proceso de verificación.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild variant="secondary" className="w-full">
                    <Link href="/seller/verify">
                        Empezar Verificación <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                    </Button>
                </CardContent>
            </Card>
        )}
        
        {isAdmin && (
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Shield />Acceso de Administrador</CardTitle>
                    <CardDescription>
                        Accede al panel para gestionar la plataforma.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild variant="destructive" className="w-full">
                    <Link href="/admin/dashboard">
                        Ir al Panel de Admin <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                    </Button>
                </CardContent>
            </Card>
        )}

      </div>
    </div>
  );
}

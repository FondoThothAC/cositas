
"use client";

import { LoginForm, DemoUser } from "@/components/auth/login-form";
import { Logo } from "@/components/logo";
import { useUser } from "@/firebase";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2, Shield, Store, User as UserIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const demoUsers: DemoUser[] = [
  { 
    email: 'admin@cositas.app', 
    password: 'password123', 
    role: 'Admin', 
    description: 'Accede al panel para gestionar usuarios y parámetros.',
    icon: <Shield className="h-5 w-5" />
  },
  { 
    email: 'vendedor@cositas.app', 
    password: 'password123', 
    role: 'Vendedor', 
    description: 'Accede al panel para gestionar productos y ventas.',
    icon: <Store className="h-5 w-5" />
  },
  { 
    email: 'comprador@cositas.app', 
    password: 'password123', 
    role: 'Comprador',
    description: 'Explora la app como un cliente estándar.',
    icon: <UserIcon className="h-5 w-5" />
  },
]

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isUserLoading } = useUser();
  const [selectedDemoUser, setSelectedDemoUser] = useState<DemoUser | null>(null);

  useEffect(() => {
    // Si el usuario ya está logueado y no estamos en proceso de carga, lo redirigimos.
    if (!isUserLoading && user) {
      const redirectedFrom = searchParams.get('redirectedFrom');
      router.replace(redirectedFrom || "/dashboard");
    }
  }, [user, isUserLoading, router, searchParams]);

  // Muestra un loader mientras se verifica el estado de autenticación.
  // O mientras se redirige si el usuario ya existe.
  if (isUserLoading || user) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </main>
    );
  }

  // Si no está cargando y no hay usuario, muestra el formulario de login.
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <Logo className="mx-auto text-center text-4xl mb-8" />
        <LoginForm demoUser={selectedDemoUser}/>

        <Card className="mt-6">
            <CardHeader className="pb-4">
                <CardTitle className="text-lg">Acceso de Demostración</CardTitle>
                <CardDescription>Haz clic para iniciar sesión como un usuario de prueba.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-2">
                {demoUsers.map(demoUser => (
                    <Button 
                        key={demoUser.role} 
                        variant="outline" 
                        className="h-auto text-left justify-start"
                        onClick={() => setSelectedDemoUser(demoUser)}
                    >
                        <div className="p-2 mr-3 bg-muted rounded-md">
                            {demoUser.icon}
                        </div>
                        <div>
                            <p className="font-semibold">{demoUser.role}</p>
                            <p className="text-xs text-muted-foreground font-normal">{demoUser.description}</p>
                        </div>
                    </Button>
                ))}
            </CardContent>
        </Card>
      </div>
    </main>
  );
}

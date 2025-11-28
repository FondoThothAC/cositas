import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/logo";
import { CheckCircle, ShieldCheck, Users } from "lucide-react";
import Link from "next/link";

export default function SellerVerifyPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <div className="w-full max-w-2xl space-y-8">
        <Link href="/dashboard" className="w-fit mx-auto block"><Logo className="text-center text-4xl" /></Link>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-3xl text-center">Proceso de Verificación para Vendedores</CardTitle>
            <CardDescription className="text-center">
              Para garantizar la seguridad y confianza en nuestra comunidad, los vendedores de Cositas deben completar un proceso de verificación.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-start gap-4">
              <ShieldCheck className="h-8 w-8 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">1. Verificación de Identidad</h3>
                <p className="text-muted-foreground">
                  Primero, necesitamos confirmar tu identidad. Este es un paso automático que se realiza con tu CURP al registrarte.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Users className="h-8 w-8 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">2. Aprobación por un Embajador</h3>
                <p className="text-muted-foreground">
                  Un "Embajador" de Cositas en tu localidad se pondrá en contacto contigo para una breve verificación en persona o por videollamada. Esto nos ayuda a construir una red de vendedores confiables.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="h-8 w-8 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">3. Acceso al Panel de Vendedor</h3>
                <p className="text-muted-foreground">
                  Una vez aprobado, tendrás acceso a una interfaz web dedicada para gestionar tus productos, ubicaciones y finanzas.
                </p>
              </div>
            </div>
          </CardContent>
          <CardContent className="text-center">
            <p className="text-sm text-muted-foreground mb-4">
              El proceso puede tardar unos días. Te notificaremos en cada paso.
            </p>
            <Link href="/dashboard">
              <Button>Entendido, volver al inicio</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

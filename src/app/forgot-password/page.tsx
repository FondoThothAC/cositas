import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";
import { Mail, MessageCircle, Send, Smartphone } from "lucide-react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <Logo className="mx-auto text-center text-4xl mb-8" />
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Recuperar Contraseña</CardTitle>
            <CardDescription>
              Ingresa tu CURP y elige un método para recibir las instrucciones de recuperación.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="curp">CURP</Label>
              <Input id="curp" placeholder="Tu CURP de 18 caracteres" />
            </div>
            <div className="grid grid-cols-1 gap-4">
                <Button variant="outline"><Smartphone className="mr-2"/> Vía SMS</Button>
                <Button variant="outline"><MessageCircle className="mr-2"/> Vía WhatsApp</Button>
                <Button variant="outline"><Send className="mr-2"/> Vía Telegram</Button>
                <Button variant="outline"><Mail className="mr-2"/> Vía Email</Button>
            </div>
          </CardContent>
          <CardContent>
            <div className="text-center text-sm">
                <Link href="/login" passHref>
                    <span className="cursor-pointer font-medium text-primary hover:underline">
                    Volver a inicio de sesión
                    </span>
                </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

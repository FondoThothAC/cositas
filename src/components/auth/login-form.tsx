
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Fingerprint, Loader2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth, useFirestore } from "@/firebase";
import React, { useEffect, useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

const formSchema = z.object({
  email: z.string().email("Por favor, introduce un correo electrónico válido."),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres."),
});

export type DemoUser = {
  email: string;
  password: string;
  role: string;
  description: string;
  icon: React.ReactNode;
}

interface LoginFormProps {
  demoUser?: DemoUser | null;
}

export function LoginForm({ demoUser }: LoginFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    if (demoUser) {
      form.setValue('email', demoUser.email);
      form.setValue('password', demoUser.password);
    }
  }, [demoUser, form]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, values.email, values.password);
      // Dejar que la redirección de la página maneje el éxito
    } catch (error: any) {
      // Si el usuario no existe, intentar crearlo (para propósitos de demostración)
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        if (values.email.endsWith('@cositas.app')) { // Solo para usuarios demo
          try {
            await createUserWithEmailAndPassword(auth, values.email, values.password);
            // Ahora intentar iniciar sesión de nuevo
            await signInWithEmailAndPassword(auth, values.email, values.password);
          } catch (creationError: any) {
            toast({
              variant: "destructive",
              title: "Error de Demo",
              description: "No se pudo crear o iniciar sesión con el usuario de demostración.",
            });
          }
        } else {
          toast({
            variant: "destructive",
            title: "Credenciales Incorrectas",
            description: "El correo o la contraseña no son correctos. Por favor, verifica tus datos.",
          });
        }
      } else {
        console.error("Login failed", error);
        toast({
          variant: "destructive",
          title: "Error al iniciar sesión",
          description: error.message || "Ocurrió un error inesperado.",
        });
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Iniciar Sesión</CardTitle>
        <CardDescription>Accede a tu cuenta para continuar.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="tu@correo.com" {...field} disabled={isLoading} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contraseña</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} disabled={isLoading} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="animate-spin mr-2" />}
              {isLoading ? "Entrando..." : "Entrar"}
            </Button>
          </form>
        </Form>
        <Separator className="my-6" />
        <div className="space-y-4">
          <p className="text-center text-sm text-muted-foreground">O entra rápidamente con</p>
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline"><ShieldCheck /> PIN de 6 dígitos</Button>
            <Button variant="outline"><Fingerprint /> Huella Digital</Button>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex-col items-start gap-4">
        <div className="text-sm">
          <Link href="/forgot-password" passHref>
            <span className="cursor-pointer font-medium text-primary hover:underline">
              ¿Olvidaste tu contraseña?
            </span>
          </Link>
        </div>
        <div className="text-sm text-muted-foreground">
          ¿No tienes cuenta?{' '}
          <Link href="/signup" passHref>
            <span className="cursor-pointer font-medium text-primary hover:underline">
              Regístrate
            </span>
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}

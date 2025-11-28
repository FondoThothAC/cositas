'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Camera, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import React, { useEffect, useState } from 'react';
import { Logo } from '@/components/logo';

export default function MyBusinessPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const [isSaving, setIsSaving] = useState(false);

  const userProfileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'usuarios', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userProfileRef);
  
  const [formData, setFormData] = useState({
      nombre_negocio: '',
      descripcion_corta: '',
      giro: ''
  });

  useEffect(() => {
    if (userProfile) {
        setFormData({
            nombre_negocio: userProfile.nombre_negocio || '',
            descripcion_corta: userProfile.descripcion_corta || '',
            giro: userProfile.giro || ''
        });
    }
  }, [userProfile]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSaveChanges = async () => {
    if (!userProfileRef) return;
    setIsSaving(true);
    try {
      await updateDoc(userProfileRef, {
        nombre_negocio: formData.nombre_negocio,
        descripcion_corta: formData.descripcion_corta,
        giro: formData.giro,
      });
      toast({
        title: '¡Éxito!',
        description: 'La información de tu negocio ha sido actualizada.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo actualizar la información. Inténtalo de nuevo.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const isLoading = isUserLoading || isProfileLoading;

  if (isLoading) {
    return (
      <div className="container py-8 flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  
  if (!userProfile) {
      return (
           <div className="container py-8 text-center">
             <p>No se encontró el perfil del negocio.</p>
           </div>
      )
  }

  return (
    <div className="container max-w-2xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Mi Negocio</CardTitle>
          <CardDescription>Gestiona la información pública de tu negocio.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            {/* Logo Section */}
            <div className="flex flex-col items-center gap-4">
                <div className="relative">
                    <div className="h-32 w-32 border-4 border-muted rounded-lg flex items-center justify-center bg-card">
                         <Logo />
                    </div>
                    <Button variant="outline" size="icon" className="absolute bottom-1 right-1 rounded-full h-8 w-8" asChild>
                       <label htmlFor="logo-upload">
                          <Camera className="h-4 w-4" />
                          <span className="sr-only">Cambiar logo</span>
                       </label>
                    </Button>
                    <input id="logo-upload" type="file" className="hidden" accept="image/png, image/jpeg"/>
                </div>
                 <div className="text-center p-4 bg-muted/50 rounded-lg border border-dashed">
                    <p className="text-sm font-semibold text-foreground">¿Cómo cambiar tu logo?</p>
                    <p className="text-xs text-muted-foreground mt-1">
                        Para cambiar la imagen, reemplaza el archivo <code className="bg-muted px-1 py-0.5 rounded text-xs">public/images/logo.png</code> en tu proyecto y luego haz clic en "Guardar Cambios".
                    </p>
                 </div>
            </div>

            {/* Form Section */}
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="nombre_negocio">Nombre del Negocio</Label>
                    <Input id="nombre_negocio" value={formData.nombre_negocio} onChange={handleInputChange} placeholder="Ej. Taquería El Sol" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="descripcion_corta">Descripción Corta</Label>
                    <Textarea id="descripcion_corta" value={formData.descripcion_corta} onChange={handleInputChange} placeholder="Ej. Los mejores tacos de la ciudad" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="giro">Giro del Negocio</Label>
                    <Input id="giro" value={formData.giro} onChange={handleInputChange} placeholder="Ej. Puesto de Comida" />
                </div>
            </div>
        </CardContent>
        <CardFooter>
            <Button onClick={handleSaveChanges} disabled={isSaving}>
                {isSaving && <Loader2 className="animate-spin mr-2"/>}
                Guardar Cambios
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

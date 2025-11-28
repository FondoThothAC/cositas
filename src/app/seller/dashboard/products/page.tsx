
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, PlusCircle, Loader2 } from "lucide-react";
import Image from "next/image";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, doc } from "firebase/firestore";

// Definimos el tipo de producto según nuestro backend.json
type Producto = {
  id: string;
  nombre: string;
  precio: number;
  stock: number;
  status: "active" | "inactive";
  imageUrl: string;
};

export default function SellerProductsPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const productsCollectionRef = useMemoFirebase(() => {
        if (!user) return null;
        return collection(doc(firestore, 'usuarios', user.uid), 'productos');
    }, [firestore, user]);

    const { data: products, isLoading: areProductsLoading } = useCollection<Producto>(productsCollectionRef);

    const isLoading = isUserLoading || areProductsLoading;

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Productos</CardTitle>
                    <CardDescription>Gestiona tu inventario y precios.</CardDescription>
                </div>
                <Button>
                    <PlusCircle className="mr-2" />
                    Añadir Producto
                </Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[80px]">Imagen</TableHead>
                            <TableHead>Nombre</TableHead>
                            <TableHead>Estado</TableHead>
                            <TableHead>Inventario</TableHead>
                            <TableHead className="text-right">Precio</TableHead>
                            <TableHead className="w-[50px]"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center">
                                    <Loader2 className="mx-auto my-8 h-8 w-8 animate-spin text-primary" />
                                </TableCell>
                            </TableRow>
                        ) : products && products.length > 0 ? (
                            products.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell>
                                        <Image 
                                            src={product.imageUrl || 'https://placehold.co/64x64/EEE/31343C?text=?'} 
                                            alt={product.nombre} 
                                            width={64} 
                                            height={64}
                                            className="rounded-md object-cover"
                                        />
                                    </TableCell>
                                    <TableCell className="font-medium">{product.nombre}</TableCell>
                                    <TableCell>
                                        <Badge variant={product.status === 'active' ? 'default' : 'outline'}>
                                            {product.status === 'active' ? 'Activo' : 'Inactivo'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{product.stock}</TableCell>
                                    <TableCell className="text-right">${product.precio.toFixed(2)}</TableCell>
                                    <TableCell>
                                        <Button variant="ghost" size="icon">
                                            <MoreHorizontal />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                             <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center">
                                    Aún no has añadido ningún producto.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}

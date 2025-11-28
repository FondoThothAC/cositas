
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Loader2, Users, MoreHorizontal } from "lucide-react";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import { Button } from "@/components/ui/button";

type Usuario = {
    id: string;
    nombre_responsable: string;
    email: string;
    tipo_usuario: 'comprador' | 'vendedor' | 'admin';
    saldo_mxn: number;
    activo: boolean;
    fecha_registro: { seconds: number; nanoseconds: number; } | null;
};

const formatCurrency = (amount: number) => {
    return amount.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
}

const formatDate = (timestamp: { seconds: number; nanoseconds: number; } | null) => {
    if (!timestamp) return 'Fecha desconocida';
    const date = new Date(timestamp.seconds * 1000);
    return formatDistanceToNow(date, { addSuffix: true, locale: es });
};

export default function UserManagementPage() {
    const firestore = useFirestore();
    const usersCollectionRef = useMemoFirebase(() => collection(firestore, 'usuarios'), [firestore]);
    const { data: users, isLoading } = useCollection<Usuario>(usersCollectionRef);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Users /> Gestión de Usuarios</CardTitle>
                <CardDescription>Explora y administra los usuarios de la plataforma.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Nombre</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Rol</TableHead>
                            <TableHead>Estatus</TableHead>
                            <TableHead>Registrado</TableHead>
                            <TableHead className="text-right">Saldo</TableHead>
                            <TableHead className="w-[50px]"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={7} className="text-center">
                                    <Loader2 className="mx-auto my-8 h-8 w-8 animate-spin text-primary" />
                                </TableCell>
                            </TableRow>
                        ) : users && users.length > 0 ? (
                            users.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell className="font-medium">{user.nombre_responsable}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>
                                        <Badge variant={user.tipo_usuario === 'admin' ? 'destructive' : user.tipo_usuario === 'vendedor' ? 'secondary' : 'outline'}>
                                            {user.tipo_usuario}
                                        </Badge>
                                    </TableCell>
                                     <TableCell>
                                        <Badge variant={user.activo ? 'default' : 'destructive'} className={user.activo ? 'bg-green-500' : ''}>
                                            {user.activo ? 'Activo' : 'Inactivo'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{formatDate(user.fecha_registro)}</TableCell>
                                    <TableCell className="text-right font-mono">{formatCurrency(user.saldo_mxn)}</TableCell>
                                    <TableCell>
                                        <Button variant="ghost" size="icon">
                                            <MoreHorizontal />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                             <TableRow>
                                <TableCell colSpan={7} className="h-24 text-center">
                                    No se encontraron usuarios.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}

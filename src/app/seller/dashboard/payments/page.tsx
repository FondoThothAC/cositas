
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowDownLeft, ArrowUpRight, DollarSign, PlusCircle } from "lucide-react";
import { mockSellerData, mockTransactions } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function SellerPaymentsPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2"><DollarSign />Pagos y Retiros</CardTitle>
                        <CardDescription>Consulta tu balance y gestiona tus retiros.</CardDescription>
                    </div>
                    <Button>
                        <PlusCircle className="mr-2" />
                        Retirar Fondos
                    </Button>
                </CardHeader>
                <CardContent>
                     <p className="text-sm text-muted-foreground">Balance Disponible</p>
                    <p className="text-4xl font-bold text-primary">
                        ${(mockSellerData.balance || 0).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MXN
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Historial de Movimientos</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Descripción</TableHead>
                                <TableHead>Tipo</TableHead>
                                <TableHead className="text-right">Monto</TableHead>
                                <TableHead>Fecha</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockTransactions.map((tx) => (
                                <TableRow key={tx.id}>
                                    <TableCell className="font-medium">{tx.description}</TableCell>
                                    <TableCell>
                                        <Badge variant={tx.type === 'deposit' ? 'default' : 'secondary'}>
                                            {tx.type === 'deposit' ? 'Depósito' : tx.type === 'payment' ? 'Venta' : 'Retiro'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className={cn("text-right font-semibold", tx.amount > 0 ? "text-green-600" : "text-red-600")}>
                                        {tx.amount > 0 ? '+' : ''}${tx.amount.toFixed(2)}
                                    </TableCell>
                                    <TableCell>{tx.date}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}

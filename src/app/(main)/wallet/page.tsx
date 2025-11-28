
'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowDownLeft, ArrowUpRight, Loader2, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { doc } from "firebase/firestore";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import Link from "next/link";
import { mockTransactions, Transaction } from "@/lib/data";

export default function WalletPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userProfileRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'usuarios', user.uid);
  }, [user, firestore]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userProfileRef);

  const isLoading = isUserLoading || isProfileLoading;

  const formatCurrency = (amount: number) => {
    return `${amount < 0 ? "-" : ""}$${Math.abs(amount).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  const formatDate = (dateString: string) => {
    // Nota: Los datos de prueba usan una cadena 'YYYY-MM-DD', pero Firestore usaría un Timestamp.
    // Esta función está adaptada para los datos de prueba.
    const date = new Date(dateString + 'T00:00:00'); // Añadir hora para evitar problemas de zona horaria
    return format(date, "d 'de' MMMM 'de' yyyy", { locale: es });
  };

  // Usando datos de prueba para demostración
  const allTransactions: Transaction[] = mockTransactions;

  if (isLoading) {
    return <div className="container py-8 flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="container py-8">
      <div className="space-y-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-1.5">
              <CardTitle className="font-headline text-2xl">Billetera</CardTitle>
              <CardDescription>Tu balance e historial de transacciones.</CardDescription>
            </div>
            <Button asChild>
              <Link href="/deposit">
                <PlusCircle className="mr-2 h-4 w-4" /> Depositar
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Balance Actual</p>
            <p className="text-4xl font-bold text-primary">
              ${(userProfile?.saldo_mxn || 0).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MXN
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Historial de Transacciones</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Descripción</TableHead>
                  <TableHead className="text-right">Monto</TableHead>
                  <TableHead className="hidden md:table-cell text-center">Estado</TableHead>
                  <TableHead className="hidden md:table-cell text-right">Fecha</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allTransactions.length > 0 ? allTransactions.map((tx) => {
                  const isDeposit = tx.type === 'deposit';
                  const amount = tx.type === 'withdrawal' ? -tx.amount : tx.amount;
                  return (
                    <TableRow key={tx.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "p-1 rounded-full",
                            isDeposit ? "bg-green-100 dark:bg-green-900" : "bg-red-100 dark:bg-red-900"
                          )}>
                            {isDeposit ?
                              <ArrowDownLeft className="h-4 w-4 text-green-600 dark:text-green-400" /> :
                              <ArrowUpRight className="h-4 w-4 text-red-600 dark:text-red-400" />}
                          </span>
                          <div>
                            <p className="font-medium">{tx.description}</p>
                            <p className="md:hidden text-xs text-muted-foreground">{formatDate(tx.date)}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className={cn(
                        "text-right font-medium",
                        isDeposit ? "text-green-600 dark:text-green-400" : ""
                      )}>
                        {isDeposit ? '+' : ''}{formatCurrency(amount)}
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-center">
                        <Badge variant={tx.status === 'Completed' ? 'default' : 'secondary'}>
                          {tx.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-right">{formatDate(tx.date)}</TableCell>
                    </TableRow>
                  )
                }) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                      No tienes transacciones todavía.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { mockSellerData, mockUser } from "@/lib/data";
import { DollarSign, Package, ShoppingCart, TrendingUp, Users, UserPlus, Repeat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

const chartConfig = {
  ventas: {
    label: "Ventas",
    color: "hsl(var(--primary))",
  },
};

export default function SellerDashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-headline">Bienvenido, {mockUser.name}</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Balance Total</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${mockSellerData.balance.toLocaleString('en-US')}</div>
            <p className="text-xs text-muted-foreground">
              Disponible para retiro
            </p>
            <Button size="sm" className="mt-4">Retirar fondos</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ventas (últimos 30 días)</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{mockSellerData.totalSales}</div>
            <p className="text-xs text-muted-foreground">
              +5% que el mes pasado
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Productos Activos</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockSellerData.totalProducts}</div>
            <p className="text-xs text-muted-foreground">
              Gestiona tu inventario
            </p>
          </CardContent>
        </Card>
      </div>

       {/* Customer Metrics */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Clientes Totales</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">152</div>
                <p className="text-xs text-muted-foreground">Clientes que te han comprado</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Clientes Nuevos</CardTitle>
                <UserPlus className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">+18</div>
                <p className="text-xs text-muted-foreground">En los últimos 30 días</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Clientes Recurrentes</CardTitle>
                <Repeat className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">41</div>
                <p className="text-xs text-muted-foreground">Compraron más de una vez</p>
            </CardContent>
        </Card>
      </div>


       <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><TrendingUp/>Rendimiento de Ventas</CardTitle>
            <CardDescription>Evolución de tus ventas en los últimos 6 meses.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={mockSellerData.salesByMonth}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                        />
                        <YAxis
                            tickFormatter={(value) => `$${value}`}
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            width={50}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Line
                            dataKey="ventas"
                            type="monotone"
                            stroke="var(--color-ventas)"
                            strokeWidth={3}
                            dot={{
                                fill: "var(--color-ventas)",
                                r: 5,
                            }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

       <Card>
          <CardHeader>
            <CardTitle>Comisiones y Retenciones Fiscales</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Para mantener la plataforma, Cositas aplica una pequeña comisión sobre cada transacción. Además, de acuerdo con la regulación fiscal vigente en México para plataformas digitales, estamos obligados a retener y enterar al SAT un porcentaje de ISR e IVA sobre tus ventas. Estas retenciones se calculan antes de nuestra comisión.
            </p>
          </CardContent>
        </Card>
    </div>
  );
}

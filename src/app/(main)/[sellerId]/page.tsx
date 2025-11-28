
'use client';

import Image from "next/image";
import { notFound, useRouter, useParams } from "next/navigation";
import { mockSellers, type MenuItem as MenuItemType, type Seller } from "@/lib/data";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Info, Star, MessageSquare, Plus, Minus, Bell, Contact } from "lucide-react";
import { PaymentDialog } from "@/components/payment/payment-dialog";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser } from "@/firebase";
import { RestaurantMenu } from "@/components/restaurant/restaurant-menu";
import React, { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { MovieShowtimes } from "@/components/cinema/movie-showtimes";

type OrderItem = MenuItemType & { quantity: number };

export default function SellerPage() {
  const router = useRouter();
  const params = useParams();
  const sellerId = params.sellerId as string;
  const { user } = useUser();
  const seller = mockSellers.find((s) => s.id === sellerId);

  const [order, setOrder] = useState<Record<string, OrderItem>>({});
  const [isOrderSheetOpen, setIsOrderSheetOpen] = useState(false);

  if (!seller) {
    notFound();
  }

  const addToOrder = (item: MenuItemType) => {
    setOrder(prevOrder => {
      const existingItem = prevOrder[item.id];
      if (existingItem) {
        return { ...prevOrder, [item.id]: { ...existingItem, quantity: existingItem.quantity + 1 } };
      } else {
        return { ...prevOrder, [item.id]: { ...item, quantity: 1 } };
      }
    });
  };

  const updateOrderItemQuantity = (itemId: string, quantity: number) => {
    setOrder(prevOrder => {
      const updatedOrder = { ...prevOrder };
      if (quantity <= 0) {
        delete updatedOrder[itemId];
      } else {
        updatedOrder[itemId].quantity = quantity;
      }
      return updatedOrder;
    });
  };

  const clearOrder = () => {
    setOrder({});
  }

  const orderItems = Object.values(order);
  const orderTotal = orderItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const totalItems = orderItems.reduce((total, item) => total + item.quantity, 0);


  const handlePurchaseClick = (e: React.MouseEvent) => {
    if (!user) {
      e.preventDefault();
      router.push('/login');
    }
  }

  const daysOfWeek = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
  
  const getVisibleTabs = () => {
    switch (seller.sellerType) {
      case 'restaurant':
        return ['menu', 'info', 'reseñas'];
      case 'cinema':
        return ['cartelera', 'info', 'reseñas'];
      case 'service':
        return ['servicios', 'info', 'reseñas'];
      default:
        return ['productos', 'info', 'reseñas'];
    }
  };

  const visibleTabs = getVisibleTabs();
  const defaultTab = visibleTabs[0];

  return (
    <div className="container py-8">
      {/* 1. Cabecera del Perfil */}
      <header className="flex flex-col items-center text-center mb-8">
        <Image
          src={seller.logoUrl}
          alt={seller.name}
          width={128}
          height={128}
          className="rounded-full mx-auto mb-4 border-4 border-background shadow-lg"
        />
        <div className="flex items-center gap-2">
          <h1 className="text-4xl font-headline">{seller.name}</h1>
          <Badge className={cn(
            "text-sm",
            seller.status === 'abierto' ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-500 hover:bg-gray-600'
          )}>
            {seller.status === 'abierto' ? 'Disponible' : 'No Disponible'}
          </Badge>
        </div>
        <p className="text-muted-foreground mt-2 max-w-md">{seller.tagline}</p>
        {user && (
            <div className="flex gap-2 mt-4">
                <Button>Seguir</Button>
                <Button variant="outline">Contactar</Button>
                <Button variant="outline" size="icon"><Bell className="h-4 w-4" /></Button>
            </div>
        )}
      </header>

      {/* 2. Navegación por Pestañas */}
      <Tabs defaultValue={defaultTab} className="w-full">
        <TabsList className={cn("grid w-full mx-auto max-w-md", `grid-cols-${visibleTabs.length}`)}>
          {visibleTabs.includes('menu') && <TabsTrigger value="menu">Menú</TabsTrigger>}
          {visibleTabs.includes('cartelera') && <TabsTrigger value="cartelera">Cartelera</TabsTrigger>}
          {visibleTabs.includes('productos') && <TabsTrigger value="productos">Productos</TabsTrigger>}
          {visibleTabs.includes('servicios') && <TabsTrigger value="servicios">Servicios</TabsTrigger>}
          <TabsTrigger value="info">Información</TabsTrigger>
          <TabsTrigger value="reseñas">Reseñas</TabsTrigger>
        </TabsList>

        {/* 3. Contenido de las Pestañas */}

        {/* Contenido para Restaurante */}
        {seller.sellerType === 'restaurant' && (
            <TabsContent value="menu" className="mt-6">
                <RestaurantMenu menu={seller.restaurantMenu!} onAddItem={addToOrder} />
            </TabsContent>
        )}
        
        {/* Contenido para Cine */}
        {seller.sellerType === 'cinema' && (
            <TabsContent value="cartelera" className="mt-6">
                <MovieShowtimes seller={seller} showtimes={seller.cinemaShowtimes!} />
            </TabsContent>
        )}

        {/* Contenido para Vendedor de Servicios */}
        {seller.sellerType === 'service' && (
            <TabsContent value="servicios" className="mt-6 max-w-2xl mx-auto">
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Contact className="h-5 w-5"/>
                        Servicios Ofrecidos
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-center py-12 text-muted-foreground">
                    <p className="mb-4">Contacta para discutir tus necesidades y obtener una cotización.</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {seller.terminos_busqueda.map(tag => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                </CardContent>
            </Card>
            </TabsContent>
        )}

        {/* Contenido para Vendedor Estándar */}
        {(seller.sellerType === 'standard') && (
            <TabsContent value="productos" className="mt-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {seller.products.length > 0 ? (
                seller.products.map((product) => (
                    <Card key={product.id} className="overflow-hidden flex flex-col">
                    <CardHeader className="p-0">
                        <Image
                        src={product.imageUrl}
                        alt={product.name}
                        width={600}
                        height={600}
                        className="aspect-square object-cover"
                        data-ai-hint={product.imageHint}
                        />
                    </CardHeader>
                    <CardContent className="p-4 flex-grow">
                        <h3 className="font-semibold">{product.name}</h3>
                    </CardContent>
                    <CardFooter className="p-4 pt-0 flex justify-between items-center">
                        <p className="font-bold text-lg text-primary">${product.price.toFixed(2)}</p>
                        <PaymentDialog
                            seller={seller}
                            amount={product.price}
                            concepto={`${product.name}`}
                            imageUrl={product.imageUrl}
                        >
                        <Button size="icon" aria-label={`Comprar ${product.name}`} onClick={handlePurchaseClick}>
                            <ShoppingCart className="h-4 w-4" />
                        </Button>
                        </PaymentDialog>
                    </CardFooter>
                    </Card>
                ))
                ) : (
                    <div className="col-span-full text-center py-12 text-muted-foreground">
                        <p>Este vendedor aún no ha agregado productos.</p>
                    </div>
                )}
            </div>
            </TabsContent>
        )}

        <TabsContent value="info" className="mt-6 max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Info className="h-5 w-5"/>
                        Información del Negocio
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 text-sm">
                    <div className="flex items-start gap-3">
                        <span className="text-muted-foreground mt-0.5">🛍️</span>
                        <div>
                            <h4 className="font-semibold">Giro del Negocio</h4>
                            <p className="text-muted-foreground">{seller.giro}</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-3">
                        <span className="text-muted-foreground mt-0.5">🕒</span>
                        <div>
                            <h4 className="font-semibold mb-2">Horario de Operación</h4>
                            <ul className="space-y-1 text-muted-foreground">
                                {daysOfWeek.map(day => (
                                    <li key={day} className="flex justify-between w-64">
                                        <span>{day}</span>
                                        <span className="font-medium text-foreground">{seller.schedule[day as keyof typeof seller.schedule] || 'No especificado'}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <span className="text-muted-foreground mt-0.5">📶</span>
                        <div>
                            <h4 className="font-semibold">Modo de pago sin conexión</h4>
                            <p className="text-muted-foreground">Sí, aceptado. Tu pago se procesará al recuperar la conexión.</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
        
        <TabsContent value="reseñas" className="mt-6 max-w-2xl mx-auto">
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Star className="h-5 w-5"/>
                        Reseñas
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-center py-12 text-muted-foreground">
                    <MessageSquare className="mx-auto h-12 w-12 mb-4" />
                    <p>La función de reseñas estará disponible próximamente.</p>
                    <p className="text-xs">¡Vuelve pronto para ver lo que opinan otros compradores!</p>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>

       {/* Botón flotante para ver la orden (solo para restaurantes) */}
       {seller.sellerType === 'restaurant' && orderItems.length > 0 && (
        <Sheet open={isOrderSheetOpen} onOpenChange={setIsOrderSheetOpen}>
          <SheetTrigger asChild>
            <Button className="fixed bottom-6 right-6 h-16 rounded-full shadow-lg text-lg animate-in fade-in zoom-in-95">
                <ShoppingCart className="mr-3" />
                Ver Pedido ({totalItems}) - ${orderTotal.toFixed(2)}
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
                <SheetTitle>Tu Pedido en {seller.name}</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col h-full">
                <div className="flex-1 overflow-y-auto -mx-6 px-6 divide-y">
                    {orderItems.map(item => (
                        <div key={item.id} className="py-4 flex items-center gap-4">
                            <div className="flex-1">
                                <p className="font-semibold">{item.name}</p>
                                <p className="text-muted-foreground">${item.price.toFixed(2)}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateOrderItemQuantity(item.id, item.quantity - 1)}>
                                    <Minus className="h-4 w-4"/>
                                </Button>
                                <span className="font-bold w-5 text-center">{item.quantity}</span>
                                <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateOrderItemQuantity(item.id, item.quantity + 1)}>
                                    <Plus className="h-4 w-4"/>
                                </Button>
                            </div>
                            <p className="font-semibold w-16 text-right">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                    ))}
                </div>
                <div className="border-t pt-6 space-y-4">
                     <div className="flex justify-between font-bold text-xl">
                        <span>Total:</span>
                        <span>${orderTotal.toFixed(2)}</span>
                     </div>
                     <PaymentDialog
                        seller={seller}
                        amount={orderTotal}
                        concepto={`Pedido en ${seller.name}`}
                        onSuccess={() => {
                            clearOrder();
                            setIsOrderSheetOpen(false);
                        }}
                     >
                        <Button className="w-full text-lg py-6" size="lg" onClick={handlePurchaseClick}>
                            Confirmar Pedido
                        </Button>
                     </PaymentDialog>
                </div>
            </div>
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
}

    
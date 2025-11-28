
'use client';

import { CinemaShowtimes, Movie, Seller, Showtime } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Ticket } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { PaymentDialog } from "../payment/payment-dialog";
import { useRouter } from "next/navigation";
import { useUser } from "@/firebase";
import React from "react";

interface MovieShowtimesProps {
    showtimes: CinemaShowtimes;
    seller: Seller;
}

export function MovieShowtimes({ showtimes, seller }: MovieShowtimesProps) {
    const router = useRouter();
    const { user } = useUser();

    const handlePurchaseClick = (e: React.MouseEvent) => {
        if (!user) {
            e.preventDefault();
            router.push('/login');
        }
    }

    if (!showtimes || showtimes.length === 0) {
        return (
            <div className="text-center py-12 text-muted-foreground">
                <Ticket className="mx-auto h-12 w-12 mb-4" />
                <p>No hay funciones disponibles en este momento.</p>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {showtimes.map((movie) => (
                <Card key={movie.id} className="overflow-hidden md:flex">
                    <div className="md:w-1/3 flex-shrink-0">
                        <Image
                            src={movie.posterUrl}
                            alt={`Póster de ${movie.title}`}
                            width={400}
                            height={600}
                            className="w-full h-auto object-cover"
                        />
                    </div>
                    <div className="flex-1 p-6">
                        <h2 className="text-2xl font-headline mb-2">{movie.title}</h2>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                            <Badge variant="outline">{movie.rating}</Badge>
                            <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                <span>{movie.duration}</span>
                            </div>
                        </div>
                        <p className="text-sm mb-6">{movie.synopsis}</p>

                        <div className="space-y-3">
                            <h3 className="font-semibold">Horarios de Hoy</h3>
                            <div className="flex flex-wrap gap-2">
                                {movie.showtimes.map(showtime => (
                                    <PaymentDialog
                                        key={showtime.id}
                                        seller={seller}
                                        amount={movie.price}
                                        concepto={`Boleto para ${movie.title} a las ${showtime.time}`}
                                        imageUrl={movie.posterUrl}
                                    >
                                        <Button
                                            variant={showtime.isAvailable ? "outline" : "secondary"}
                                            disabled={!showtime.isAvailable}
                                            className="flex flex-col h-auto p-2"
                                            onClick={handlePurchaseClick}
                                        >
                                            <span className="font-bold text-lg">{showtime.time}</span>
                                            <Badge variant="secondary" className={cn(showtime.isAvailable ? "" : "text-muted-foreground")}>{showtime.format}</Badge>
                                        </Button>
                                    </PaymentDialog>
                                ))}
                            </div>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    );
}

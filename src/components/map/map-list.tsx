
'use client';

import { Seller, mockSellers } from "@/lib/data";
import { Card, CardContent, CardHeader } from "../ui/card";
import Link from "next/link";
import { ScrollArea } from "../ui/scroll-area";
import Image from "next/image";

interface MapListProps {
    sellers: Seller[];
}

export function MapList({ sellers }: MapListProps) {
    return (
        <ScrollArea className="h-full">
            {sellers.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-4">
                    {sellers.map((seller, index) => (
                        <Card key={`${seller.id}-${index}`} className="overflow-hidden">
                            <Link href={`/${seller.id}`}>
                                <CardHeader className="p-0">
                                    <Image 
                                        src={seller.logoUrl} 
                                        alt={seller.name}
                                        width={200}
                                        height={200}
                                        className="w-full h-32 object-cover"
                                    />
                                </CardHeader>
                                <CardContent className="p-3">
                                    <p className="font-semibold text-sm truncate">{seller.name}</p>
                                    <p className="text-xs text-muted-foreground truncate">{seller.giro}</p>
                                </CardContent>
                            </Link>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
                    <p className="text-lg font-semibold">No se encontraron resultados</p>
                    <p className="text-sm">Intenta ajustar tus filtros o término de búsqueda.</p>
                </div>
            )}
        </ScrollArea>
    )
}

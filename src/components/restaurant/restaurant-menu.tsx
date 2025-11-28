
'use client';

import { RestaurantMenu as RestaurantMenuType, MenuCategory, MenuItem } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlusCircle } from "lucide-react";
import Image from "next/image";

interface RestaurantMenuProps {
    menu: RestaurantMenuType;
    onAddItem: (item: MenuItem) => void;
}

export function RestaurantMenu({ menu, onAddItem }: RestaurantMenuProps) {
    return (
        <div className="space-y-8">
            {menu.map(category => (
                <div key={category.title}>
                    <h2 className="text-2xl font-headline mb-4">{category.title}</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {category.items.map(item => (
                             <Card key={item.id} className="flex gap-4">
                                {item.imageUrl && (
                                    <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0">
                                        <Image
                                            src={item.imageUrl}
                                            alt={item.name}
                                            width={128}
                                            height={128}
                                            className="w-full h-full object-cover rounded-l-lg"
                                        />
                                    </div>
                                )}
                                <CardHeader className="flex-1 p-4">
                                    <CardTitle className="text-lg">{item.name}</CardTitle>
                                    <CardDescription className="text-sm">{item.description}</CardDescription>
                                    <div className="flex items-center justify-between mt-2">
                                        <p className="text-md font-bold text-primary">${item.price.toFixed(2)}</p>
                                        {item.isAvailable ? (
                                            <Button size="sm" onClick={() => onAddItem(item)}>
                                                <PlusCircle className="h-4 w-4 mr-2" />
                                                Agregar
                                            </Button>
                                        ) : (
                                            <Badge variant="outline">No disponible</Badge>
                                        )}
                                    </div>
                                </CardHeader>
                            </Card>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}


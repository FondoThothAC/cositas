
'use client';

import dynamic from 'next/dynamic';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { List, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { Skeleton } from '@/components/ui/skeleton';
import { useMemo, useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { MapList } from '@/components/map/map-list';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { mockSellers } from '@/lib/data';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const Map = dynamic(() => import('@/components/map/map'), {
  ssr: false,
  loading: () => <Skeleton className="h-[60vh] w-full" />,
});

export default function MapPage() {
  const [view, setView] = useState<'map' | 'list'>('map');

  // Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'todos' | 'abierto' | 'cerrado'>('todos');
  const [giroFilters, setGiroFilters] = useState<string[]>([]);
  
  const allGiros = useMemo(() => {
    const giros = new Set(mockSellers.map(s => s.giro));
    return Array.from(giros);
  }, []);

  const handleGiroChange = (giro: string, checked: boolean | 'indeterminate') => {
    setGiroFilters(prev => 
      checked ? [...prev, giro] : prev.filter(g => g !== giro)
    );
  };
  
  const filteredSellers = useMemo(() => {
    return mockSellers.filter(seller => {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      
      const matchesSearchTerm = lowerCaseSearchTerm === '' || 
        seller.name.toLowerCase().includes(lowerCaseSearchTerm) ||
        seller.giro.toLowerCase().includes(lowerCaseSearchTerm) ||
        (seller.terminos_busqueda && seller.terminos_busqueda.some(tag => tag.toLowerCase().includes(lowerCaseSearchTerm)));
      
      const matchesStatus = statusFilter === 'todos' || seller.status === statusFilter;

      const matchesGiro = giroFilters.length === 0 || giroFilters.includes(seller.giro);

      return matchesSearchTerm && matchesStatus && matchesGiro;
    });
  }, [searchTerm, statusFilter, giroFilters]);


  return (
    <div className="container py-8">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start gap-4">
            <div>
              <CardTitle className="flex items-center gap-2 text-2xl font-headline">
                {view === 'map' ? <MapPin /> : <List />}
                {view === 'map' ? 'Mapa de Negocios' : 'Lista de Negocios'}
              </CardTitle>
              <CardDescription>
                Explora negocios locales en Hermosillo, Sonora.
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Label htmlFor="view-switch">{view === 'map' ? 'Mapa' : 'Lista'}</Label>
              <Switch
                id="view-switch"
                checked={view === 'list'}
                onCheckedChange={(checked) => setView(checked ? 'list' : 'map')}
              />
            </div>
          </div>
          
          <div className="flex gap-2 pt-2">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                  placeholder="Buscar por nombre, giro o producto..." 
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon">
                        <SlidersHorizontal className="h-4 w-4" />
                    </Button>
                </SheetTrigger>
                <SheetContent>
                    <SheetHeader>
                        <SheetTitle>Filtros</SheetTitle>
                        <SheetDescription>
                            Refina tu búsqueda de negocios locales.
                        </SheetDescription>
                    </SheetHeader>
                    <div className="space-y-6 py-6">
                        {/* Status Filter */}
                        <div className="space-y-3">
                            <Label className="text-base font-semibold">Estado</Label>
                            <RadioGroup value={statusFilter} onValueChange={(value) => setStatusFilter(value as any)}>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="todos" id="status-all" />
                                    <Label htmlFor="status-all">Todos</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="abierto" id="status-open" />
                                    <Label htmlFor="status-open">Abierto Ahora</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="cerrado" id="status-closed" />
                                    <Label htmlFor="status-closed">Cerrado</Label>
                                </div>
                            </RadioGroup>
                        </div>
                        
                        {/* Category (Giro) Filter */}
                        <Accordion type="single" collapsible className="w-full">
                          <AccordionItem value="giro">
                            <AccordionTrigger>
                               <Label className="text-base font-semibold">Giro del Negocio</Label>
                            </AccordionTrigger>
                            <AccordionContent>
                              <div className="space-y-2 pl-1">
                                {allGiros.map(giro => (
                                    <div key={giro} className="flex items-center space-x-2">
                                        <Checkbox 
                                            id={`giro-${giro}`}
                                            checked={giroFilters.includes(giro)}
                                            onCheckedChange={(checked) => handleGiroChange(giro, checked)}
                                        />
                                        <Label htmlFor={`giro-${giro}`} className="font-normal">{giro}</Label>
                                    </div>
                                ))}
                               </div>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                    </div>
                </SheetContent>
            </Sheet>

          </div>
        </CardHeader>
        <CardContent>
           <div className="h-[60vh] w-full rounded-lg overflow-hidden">
            {view === 'map' ? <Map sellers={filteredSellers} /> : <MapList sellers={filteredSellers} />}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

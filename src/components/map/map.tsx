
'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Seller, mockSellers } from '@/lib/data';
import './custom-map-pin.css';

interface MapProps {
  sellers: Seller[];
}

// --- El Componente del Mapa (Versión Final con Arreglo de Ícono y Pines Personalizados) ---
export default function Map({ sellers }: MapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    // Inicializar el mapa solo una vez
    if (mapContainerRef.current && !mapInstanceRef.current) {
        
      (async () => {
          delete (L.Icon.Default.prototype as any)._getIconUrl;
          L.Icon.Default.mergeOptions({
            iconRetinaUrl: (await import('leaflet/dist/images/marker-icon-2x.png')).default.src,
            iconUrl: (await import('leaflet/dist/images/marker-icon.png')).default.src,
            shadowUrl: (await import('leaflet/dist/images/marker-shadow.png')).default.src,
          });
      })();

      const initialPosition: [number, number] = [29.0729, -110.9559];
      const map = L.map(mapContainerRef.current).setView(initialPosition, 13);
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);
    }

    // Función de limpieza para destruir la instancia del mapa al desmontar el componente
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []); // El array vacío asegura que la inicialización del mapa solo se ejecute una vez.

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // 1. Limpiar marcadores antiguos
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // 2. Añadir nuevos marcadores basados en los sellers filtrados
    const initialPosition: [number, number] = [29.0729, -110.9559];
    sellers.forEach((seller) => {
        const position: [number, number] = [
            initialPosition[0] + (Math.random() - 0.5) * 0.1,
            initialPosition[1] + (Math.random() - 0.5) * 0.1,
        ];

        const estadoColor = seller.status === 'abierto' ? '#2ecc71' : '#95a5a6';

        const customIcon = L.divIcon({
          className: '', 
          html: `
            <div style="position: relative; width: 44px; height: 44px; transition: transform 0.2s ease-in-out;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
              <a href="/${seller.id}">
                <img src="${seller.logoUrl}" alt="${seller.name}" style="width: 100%; height: 100%; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 5px rgba(0, 0, 0, 0.3); object-fit: cover; background-color: #eee;">
                <div style="position: absolute; bottom: -2px; left: 50%; transform: translateX(-50%); width: 14px; height: 14px; border-radius: 50%; border: 2px solid white; box-shadow: 0 1px 2px rgba(0,0,0,0.2); background-color: ${estadoColor};"></div>
              </a>
            </div>
          `,
          iconSize: [44, 44],
          iconAnchor: [22, 44],
        });
        
        const popupContent = `<b><a href="/${seller.id}">${seller.name}</a></b><br>${seller.tagline}`;

        const marker = L.marker(position, { icon: customIcon })
          .addTo(map)
          .bindPopup(popupContent);
        
        markersRef.current.push(marker);
      });
  }, [sellers]); // Re-ejecutar este efecto cuando la lista de sellers cambie


  return (
    <div ref={mapContainerRef} style={{ height: '100%', width: '100%' }} />
  );
}

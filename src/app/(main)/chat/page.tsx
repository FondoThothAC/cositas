
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/firebase";

// Mock data, in a real app this would come from Firestore
const mockChats = [
    { id: '1', name: "Taquería 'El Chino'", lastMessage: "¡Claro! Tu pedido está en camino.", time: "5m", unread: 2, avatarUrl: 'https://picsum.photos/seed/chino-tacos/100/100', sellerId: 'taqueria-el-chino' },
    { id: '2', name: "Reparaciones 'Cel-Fix'", lastMessage: "Sí, la pieza llega mañana. Puedes pasar por la tarde.", time: "1h", unread: 0, avatarUrl: 'https://picsum.photos/seed/celfix/100/100', sellerId: 'cel-fix' },
    { id: '3', name: "Bazar 'Tu Estilo'", lastMessage: "Te la aparto, no te preocupes.", time: "3h", unread: 0, avatarUrl: 'https://picsum.photos/seed/bazar/100/100', sellerId: 'bazar-tu-estilo' },
    { id: '4', name: "Doña Gaby (Elotes)", lastMessage: "Con todo, por favor :)", time: "ayer", unread: 1, avatarUrl: 'https://picsum.photos/seed/gaby-elotes/100/100', sellerId: 'elotes-dona-gaby' },
    { id: '5', name: "Admin - Soporte Cositas", lastMessage: "Tu caso ha sido resuelto. Gracias por contactarnos.", time: "2d", unread: 0, avatarUrl: 'https://picsum.photos/seed/cositas-support/100/100', sellerId: 'support' },
];

export default function ChatListPage() {
  const { user } = useUser();
  
  // Genera un chat ID predecible para que el enlace funcione
  const getChatID = (sellerId: string) => {
    return user ? [user.uid, sellerId].sort().join('_') : '';
  };

  return (
    <div className="container max-w-md mx-auto py-4 h-full">
      <Card className="h-full flex flex-col">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Chat</CardTitle>
          <div className="relative mt-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Buscar en conversaciones..." className="pl-9" />
          </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-auto p-0">
          <div className="divide-y">
            {mockChats.map((chat) => (
                <Link key={chat.id} href={`/chat/${getChatID(chat.sellerId)}`} className="block hover:bg-muted/50">
                    <div className="flex items-center gap-4 p-4">
                        <Avatar className="h-12 w-12">
                        <AvatarImage src={chat.avatarUrl} alt={chat.name} />
                        <AvatarFallback>{chat.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                        <div className="flex justify-between items-start">
                            <p className="font-semibold">{chat.name}</p>
                            <p className="text-xs text-muted-foreground">{chat.time}</p>
                        </div>
                        <div className="flex justify-between items-end mt-1">
                            <p className="text-sm text-muted-foreground truncate max-w-[180px]">{chat.lastMessage}</p>
                            {chat.unread > 0 && (
                            <span className="flex items-center justify-center bg-primary text-primary-foreground text-xs rounded-full h-5 w-5">
                                {chat.unread}
                            </span>
                            )}
                        </div>
                        </div>
                    </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

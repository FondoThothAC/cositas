
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { ArrowLeft, Send } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";


const mockChat = {
    userName: "Taquería 'El Chino'",
    userAvatar: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&h=100&q=80",
    messages: [
        { id: '1', sender: 'other', text: '¡Claro! Tu pedido está en camino.', time: '10:35 AM' },
        { 
            id: '2', 
            sender: 'system', 
            text: 'Recibo de Compra - Pedido en Taquería \'El Chino\'',
            time: '10:30 AM',
            isReceipt: true,
            receipt: {
                qrUrl: "https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=txn_12345",
                transactionId: "txn_f4k-p2x-9yz",
                total: "95.00",
                items: "Pedido en Taquería 'El Chino'",
            }
        },
        { id: '3', sender: 'me', text: '¡Gracias! Ya realicé el pago.', time: '10:29 AM' },
    ]
}

export default function ChatPage() {
    const params = useParams();
    const chatId = params.chatId;

  return (
    <div className="container max-w-lg mx-auto py-4 h-[calc(100vh-80px)]">
      <div className="border rounded-lg h-full flex flex-col">
        {/* Header */}
        <header className="flex items-center p-4 border-b">
            <Button asChild variant="ghost" size="icon" className="mr-2">
                <Link href="/chat"><ArrowLeft /></Link>
            </Button>
          <Avatar className="h-10 w-10">
            <AvatarImage src={mockChat.userAvatar} alt={mockChat.userName} />
            <AvatarFallback>{mockChat.userName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="ml-4">
            <p className="font-semibold">{mockChat.userName}</p>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {mockChat.messages.map(msg => {
                if (msg.isReceipt && msg.receipt) {
                    return (
                        <div key={msg.id} className="flex justify-center">
                            <div className="p-4 rounded-lg bg-card border shadow-sm w-full max-w-sm">
                                <p className="font-semibold text-center text-sm mb-3">{msg.text}</p>
                                <div className="flex flex-col items-center space-y-3">
                                    <Image src={msg.receipt.qrUrl} alt="QR de Recibo" width={120} height={120} />
                                    <div className="text-center text-xs">
                                        <p className="text-muted-foreground">ID de Transacción</p>
                                        <p className="font-mono">{msg.receipt.transactionId}</p>
                                    </div>
                                    <div className="border-t w-full my-2"></div>
                                    <div className="w-full flex justify-between text-sm">
                                        <span className="text-muted-foreground">Total Pagado:</span>
                                        <span className="font-bold">${msg.receipt.total}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                }

                return (
                    <div key={msg.id} className={cn("flex", msg.sender === 'me' ? "justify-end" : "justify-start")}>
                        <div className={cn(
                            "max-w-[75%] rounded-lg px-4 py-2",
                            msg.sender === 'me' ? "bg-primary text-primary-foreground" : "bg-muted"
                        )}>
                            <p>{msg.text}</p>
                            <p className={cn("text-xs mt-1", msg.sender === 'me' ? "text-primary-foreground/70" : "text-muted-foreground")}>{msg.time}</p>
                        </div>
                    </div>
                );
            })}
        </div>

        {/* Input */}
        <div className="p-4 border-t">
          <div className="relative">
            <Input placeholder="Escribe un mensaje..." className="pr-12" />
            <Button size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

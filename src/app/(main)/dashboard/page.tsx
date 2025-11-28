
"use client";

import { mockSellers } from "@/lib/data";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import Link from "next/link";
import { Heart, MessageCircle, Send } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { useUser } from "@/firebase";

const StoryCarousel = () => {
    const { user } = useUser();
    
    const storySellers = mockSellers.slice(0, 10);

    return (
         <Card className="mb-6">
            <CardContent className="p-4">
                <Carousel opts={{ align: "start", dragFree: true }}>
                    <CarouselContent>
                        {storySellers.map((seller) => (
                        <CarouselItem key={seller.id} className="basis-auto">
                           <Link href={user ? `/${seller.id}`: '/login'} className="group">
                               <div className="flex flex-col items-center gap-2">
                                  <div className="relative">
                                      <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full blur-sm opacity-75 group-hover:opacity-100 transition duration-200"></div>
                                      <Avatar className="h-16 w-16 border-2 border-background relative">
                                          <AvatarImage src={seller.logoUrl} alt={seller.name} />
                                          <AvatarFallback>{seller.name.charAt(0)}</AvatarFallback>
                                      </Avatar>
                                  </div>
                                  <p className="text-xs text-center truncate w-20">{seller.name}</p>
                              </div>
                           </Link>
                        </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
            </CardContent>
        </Card>
    )
}


export default function FeedPage() {

  // Duplicate sellers to simulate a long feed
  const feedItems = [...mockSellers, ...mockSellers.slice().reverse(), ...mockSellers];

  return (
    <div className="container max-w-md mx-auto py-4">
      <StoryCarousel />
      <div className="space-y-6">
        {feedItems.map((seller, index) => (
          <Card key={`${seller.id}-${index}`} className="overflow-hidden">
            <CardHeader className="p-3">
              <div className="flex items-center gap-3">
                <Link href={`/${seller.id}`}>
                  <Avatar>
                    <AvatarImage src={seller.logoUrl} alt={seller.name} />
                    <AvatarFallback>{seller.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </Link>
                <div className="flex-grow">
                  <Link href={`/${seller.id}`} className="font-semibold text-sm hover:underline">
                    {seller.name}
                  </Link>
                  <p className="text-xs text-muted-foreground">{seller.giro}</p>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="p-0">
              {seller.textPost ? (
                <div 
                  className="aspect-square w-full flex items-center justify-center p-8 text-center"
                  style={{ backgroundColor: seller.textPost.bgColor, color: seller.textPost.textColor || 'white' }}
                >
                  <p className="text-2xl font-bold">{seller.textPost.text}</p>
                </div>
              ) : seller.products && seller.products.length > 0 ? (
                <Image
                  src={seller.products[0].imageUrl}
                  alt={seller.products[0].name}
                  width={640}
                  height={640}
                  className="aspect-square object-cover w-full"
                  data-ai-hint={seller.products[0].imageHint}
                />
              ) : (
                 <Image
                  src={seller.logoUrl}
                  alt={seller.name}
                  width={640}
                  height={640}
                  className="aspect-square object-cover w-full"
                />
              )}
            </CardContent>

            <div className="p-3">
                <div className="flex gap-4 mb-2">
                    <Heart className="h-6 w-6 cursor-pointer hover:text-red-500"/>
                    <MessageCircle className="h-6 w-6 cursor-pointer hover:text-primary"/>
                    <Send className="h-6 w-6 cursor-pointer hover:text-primary"/>
                </div>
                <p className="text-sm">
                    <Link href={`/${seller.id}`} className="font-bold hover:underline">
                        {seller.name}
                    </Link>
                    <span className="ml-2">{seller.tagline}</span>
                </p>
                 <p className="text-xs text-muted-foreground mt-1">Hace {index + 1} horas</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

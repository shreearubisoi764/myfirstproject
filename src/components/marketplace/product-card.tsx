'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { GlassCard, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/glass-card';
import { Banknote } from 'lucide-react';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';

type Product = {
    id: string;
    name: string;
    price: number;
    image?: ImagePlaceholder;
}

export function ProductCard({ product }: { product: Product }) {
  const { toast } = useToast();

  const handleBuyNow = () => {
    toast({
        title: 'Proceeding to UPI Payment',
        description: `You are about to pay ₹${product.price.toFixed(2)} for ${product.name}.`,
    });
    // In a real app, this would redirect to a UPI payment gateway.
  }

  return (
    <GlassCard className="overflow-hidden flex flex-col">
      <CardHeader className="p-0">
        <div className="relative w-full h-48">
            {product.image && (
                <Image
                    src={product.image.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover"
                    data-ai-hint={product.image.imageHint}
                />
            )}
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg font-semibold">{product.name}</CardTitle>
        <p className="text-xl font-bold mt-2 text-primary">₹{product.price.toFixed(2)}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full" onClick={handleBuyNow}>
          <Banknote className="mr-2 h-4 w-4" /> Buy Now with UPI
        </Button>
      </CardFooter>
    </GlassCard>
  );
}

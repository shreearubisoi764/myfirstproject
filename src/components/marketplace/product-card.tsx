
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { GlassCard, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/glass-card';
import { Banknote } from 'lucide-react';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/language-provider';

type Product = {
    id: string;
    name: string;
    price: number;
    image?: ImagePlaceholder;
}

export function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const { t } = useLanguage();

  const handleBuyNow = () => {
    // Redirect to a dedicated payment page with product info in query params
    const params = new URLSearchParams({
      name: product.name,
      price: product.price.toFixed(2),
    });
    router.push(`/payment?${params.toString()}`);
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
          <Banknote className="mr-2 h-4 w-4" /> {t.marketplace.buyNow}
        </Button>
      </CardFooter>
    </GlassCard>
  );
}

    
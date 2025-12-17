
'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { GlassCard, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/context/language-provider';

function OrderConfirmationContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { t } = useLanguage();

    const orderId = searchParams.get('orderId');
    const productName = searchParams.get('name');
    const productPrice = searchParams.get('price');

    if (!orderId || !productName || !productPrice) {
        // Redirect if params are missing
        if (typeof window !== 'undefined') {
            router.replace('/marketplace');
        }
        return null;
    }

    const viewOrderDetailsUrl = `/orders/${encodeURIComponent(orderId)}?name=${encodeURIComponent(productName)}&price=${encodeURIComponent(productPrice)}`;

    return (
        <div className="flex items-center justify-center min-h-full">
            <GlassCard className="w-full max-w-md text-center">
                <CardHeader>
                    <div className="flex justify-center items-center mb-4">
                        <CheckCircle className="w-16 h-16 text-green-500" />
                    </div>
                    <CardTitle className="text-2xl">{t.orderConfirmation.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-left">
                    <p className="text-center">{t.orderConfirmation.thankYou}</p>
                    <div className="border-t border-white/20 pt-4">
                        <p className="font-semibold">{t.orderConfirmation.orderId} <span className="font-mono text-primary">{orderId}</span></p>
                        <div className="mt-2">
                            <h4 className="font-semibold">{t.orderConfirmation.item}</h4>
                            <div className="flex justify-between">
                                <span>{productName}</span>
                                <span>₹{productPrice}</span>
                            </div>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex-col space-y-4">
                    <Link href={viewOrderDetailsUrl} passHref className="w-full">
                         <Button className="w-full">
                            {t.orderConfirmation.viewOrderDetails} <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                    <Button variant="ghost" onClick={() => router.push('/marketplace')}>
                        {t.orderConfirmation.continueShopping}
                    </Button>
                </CardFooter>
            </GlassCard>
        </div>
    );
}

export default function OrderConfirmationPage() {
    const { t } = useLanguage();
    return (
        <Suspense fallback={<div>{t.orderConfirmation.loading}</div>}>
            <OrderConfirmationContent />
        </Suspense>
    )
}

    

'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { GlassCard, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle, QrCode } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/context/language-provider';

function PaymentPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();
  const { t } = useLanguage();

  const productName = searchParams.get('name');
  const productPrice = searchParams.get('price');

  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'processing' | 'success'>('pending');

  useEffect(() => {
    if (!productName || !productPrice) {
      router.replace('/marketplace');
      return;
    }

    setPaymentStatus('processing');
    const timer = setTimeout(() => {
      setPaymentStatus('success');
    }, 4000); // 4-second delay

    return () => clearTimeout(timer);
  }, [productName, productPrice, router]);

  useEffect(() => {
    if (paymentStatus === 'success') {
      const orderId = `SPRT-${Date.now()}`;
      toast({
        title: t.payment.paymentSuccessfulToast,
        description: t.payment.orderPlacedToast.replace('{productName}', productName!).replace('{orderId}', orderId),
        className: 'bg-green-500/80 text-white backdrop-blur-md',
      });
      const timer = setTimeout(() => {
        const params = new URLSearchParams({
          orderId,
          name: productName!,
          price: productPrice!,
        });
        router.push(`/orders/confirmation?${params.toString()}`);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [paymentStatus, router, toast, productName, productPrice, t]);

  if (!productName || !productPrice) {
      return null;
  }

  return (
    <div className="flex items-center justify-center min-h-full">
      <GlassCard className="w-full max-w-sm text-center">
        <CardHeader>
          <CardTitle className="text-2xl">{t.payment.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="font-semibold text-lg">{productName}</p>
          <p className="text-4xl font-bold text-primary">₹{productPrice}</p>
          <div className="flex justify-center p-4 bg-white rounded-lg">
            <QrCode className="w-40 h-40" />
          </div>
          <p className="text-sm text-foreground/70">{t.payment.scanQr}</p>
        </CardContent>
        <CardFooter className="flex flex-col items-center justify-center p-6">
          {paymentStatus === 'processing' && (
            <div className="flex items-center text-lg font-semibold">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              {t.payment.waiting}
            </div>
          )}
          {paymentStatus === 'success' && (
            <div className="flex items-center text-lg font-semibold text-green-500">
              <CheckCircle className="mr-2 h-5 w-5" />
              {t.payment.success}
            </div>
          )}
          <Button variant="ghost" className="mt-4 text-sm" onClick={() => router.push('/marketplace')}>
            {t.payment.cancel}
          </Button>
        </CardFooter>
      </GlassCard>
    </div>
  );
}


export default function PaymentPage() {
    const { t } = useLanguage();
    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>}>
            <PaymentPageContent />
        </Suspense>
    );
}

    
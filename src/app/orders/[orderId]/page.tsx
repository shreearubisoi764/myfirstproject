
'use client';
import { GlassCard, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/glass-card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { PackageCheck, Calendar, MapPin } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-provider';
import { useEffect, useState } from 'react';


// This is mock data. In a real app, you'd fetch this from a database.
const getOrderDetails = async (orderId: string, searchParams: { [key: string]: string | string[] | undefined }) => {
    const mockOrders: any[] = [
        {
            id: 'SPRT-1699898263744',
            date: '2024-07-20',
            status: 'Delivered',
            total: 49.99,
            items: [{ name: 'Gardening Tools Set', quantity: 1, price: 49.99, imageId: 'gardening-tools' }],
            shippingAddress: '123 Farm Lane, Pune, Maharashtra, 411001',
            paymentMethod: 'UPI',
        },
        {
            id: 'SPRT-1699898103112',
            date: '2024-07-18',
            status: 'Shipped',
            total: 15.99,
            items: [{ name: 'Wheat Seeds', quantity: 1, price: 15.99, imageId: 'wheat-seeds' }],
            shippingAddress: '456 Agri Road, Pune, Maharashtra, 411007',
            paymentMethod: 'UPI',
        },
    ];

    // Find if the order is a pre-existing mock order
    const existingOrder = mockOrders.find(o => o.id === orderId);
    if (existingOrder) {
        return existingOrder;
    }

    // If not, check if it's a new order being passed from the confirmation page
    const name = searchParams?.name as string;
    const price = searchParams?.price as string;

    if (orderId && name && price) {
        return {
            id: orderId,
            date: new Date().toISOString().split('T')[0],
            status: 'Processing',
            total: parseFloat(price),
            items: [{ name, quantity: 1, price: parseFloat(price), imageId: 'pesticide-sprayer' }], // Assuming an image
            shippingAddress: '789 Farmer Circle, Pune, Maharashtra, 411011',
            paymentMethod: 'UPI',
        };
    }
    
    return null;
};


export default function OrderDetailsPage({ params, searchParams }: { params: { orderId: string }, searchParams: { [key: string]: string | string[] | undefined } }) {
    const { t } = useLanguage();
    const [order, setOrder] = useState<any>(null);

    useEffect(() => {
        getOrderDetails(params.orderId, searchParams).then(setOrder);
    }, [params.orderId, searchParams]);


    if (!order) {
        return (
            <div className="text-center">
                <h1 className="text-2xl font-bold">{t.orderDetails.orderNotFound}</h1>
                <p>{t.orderDetails.orderNotFoundDescription}</p>
                <Link href="/orders">
                    <Button className="mt-4">{t.orderDetails.backToOrders}</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto">
            <GlassCard>
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <div>
                            <CardTitle className="text-2xl">{t.orderDetails.title}</CardTitle>
                            <p className="font-mono text-sm text-primary">{order.id}</p>
                        </div>
                        <Badge
                            className={
                                order.status === 'Delivered' ? 'bg-green-500/80 text-white' :
                                order.status === 'Shipped' ? 'bg-blue-500/80 text-white' :
                                'bg-amber-500/80 text-white'
                            }
                        >
                            {order.status}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-center gap-3">
                            <Calendar className="w-5 h-5 text-foreground/80" />
                            <div>
                                <p className="font-semibold">{t.orderDetails.orderDate}</p>
                                <p className="text-foreground/80">{new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <PackageCheck className="w-5 h-5 text-foreground/80" />
                            <div>
                                <p className="font-semibold">{t.orderDetails.paymentMethod}</p>
                                <p className="text-foreground/80">{order.paymentMethod}</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2 flex items-center gap-2"><MapPin className="w-5 h-5" /> {t.orderDetails.shippingAddress}</h3>
                        <p className="text-foreground/80">{order.shippingAddress}</p>
                    </div>

                    <Separator className="bg-white/20" />
                    
                    <div>
                        <h3 className="font-semibold mb-2">{t.orderDetails.orderSummary}</h3>
                        <div className="space-y-2">
                        {order.items.map((item:any) => (
                            <div key={item.name} className="flex justify-between items-center">
                                <p>{item.name} x {item.quantity}</p>
                                <p>₹{item.price.toFixed(2)}</p>
                            </div>
                        ))}
                         <Separator className="bg-white/20" />
                         <div className="flex justify-between font-bold text-lg">
                            <p>{t.orderDetails.total}</p>
                            <p>₹{order.total.toFixed(2)}</p>
                        </div>
                        </div>
                    </div>
                </CardContent>
                 <CardFooter>
                    <Link href="/marketplace">
                        <Button variant="outline" className="bg-transparent hover:bg-white/10">{t.orderDetails.continueShopping}</Button>
                    </Link>
                </CardFooter>
            </GlassCard>
        </div>
    );
}

    
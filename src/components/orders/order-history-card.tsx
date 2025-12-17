
'use client';

import Link from 'next/link';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Calendar, Hash, Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/language-provider';

type Order = {
  id: string;
  date: string;
  status: string;
  total: number;
  items: { name: string }[];
};

export function OrderHistoryCard({ order }: { order: Order }) {
  const { t } = useLanguage();
  return (
    <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center gap-2 font-mono text-sm text-foreground/80">
            <Hash className="h-4 w-4" />
            {order.id}
        </div>
        <Badge
            variant={order.status === 'Delivered' ? 'default' : 'secondary'}
            className={cn(
                order.status === 'Delivered' && 'bg-green-500/80 text-white',
                order.status === 'Shipped' && 'bg-blue-500/80 text-white',
                 'backdrop-blur-md'
            )}
        >
          {order.status}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-foreground/80" />
            <p className="text-sm text-foreground/80">
                {new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
        </div>
        <div className="mt-2 flex items-center gap-2">
            <Package className="h-4 w-4 text-foreground/80" />
             <p className="font-semibold">{order.items.map(item => item.name).join(', ')}</p>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <p className="text-xl font-bold text-primary">₹{order.total.toFixed(2)}</p>
        <Link href={`/orders/${order.id}`} passHref>
          <Button variant="ghost">
            {t.orders.viewDetails} <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

    